// Vocal sirens session: Start, Stop, Try again, Hear it first, and the live
// pitch marker. Everything stays in memory. The mic stops on Stop, route
// change, hidden tab, pagehide and beforeunload.

import { startMic } from './mic.js';
import { detectPitch } from './tuner-engine.js';
import { store } from './store.js';
import {
  VOCAL_SIREN_LEVELS,
  SIREN_DURATION_MS,
  sirenLevel,
  sirenTargetAt,
  sirenProgress,
  sirenChartGeometry,
  nearestCalibrationString,
  centsFromTarget,
  sirenNearLeeway,
  summarizeSiren,
  sirenMicMessage
} from './vocal-sirens.js';
import { playSirenReference, stopSirenReference } from './vocal-sirens-audio.js';

const PITCH_OPTIONS = { minFreq: 65, maxFreq: 800, minRms: 0.006 };
const DETECT_EVERY_MS = 80;
const SAMPLE_SIZE = 4096;

const READY_LINE = 'Ready to follow the line.';
const READY_STATUS = 'Ready. Tap Start when you want to follow the line.';

export function bindVocalSirens(root) {
  const page = root.querySelector('[data-vs-page]');
  if (!page) return () => {};
  const lineEl = page.querySelector('[data-vs-line]');
  const statusEl = page.querySelector('[data-vs-status]');
  const stepEl = page.querySelector('[data-vs-step]');
  const micChip = page.querySelector('[data-vs-mic-chip]');
  const micText = page.querySelector('[data-vs-mic-text]');
  const chartEl = page.querySelector('[data-vs-chart]');
  const targetLine = page.querySelector('[data-vs-target-line]');
  const highLabel = page.querySelector('[data-vs-high-label]');
  const lowLabel = page.querySelector('[data-vs-low-label]');
  const markerEl = page.querySelector('[data-vs-marker]');
  const startBtn = page.querySelector('[data-vs-start]');
  const stopBtn = page.querySelector('[data-vs-stop]');
  const tryBtn = page.querySelector('[data-vs-try]');
  const hearBtn = page.querySelector('[data-vs-hear]');
  const levelBtns = [...page.querySelectorAll('[data-vs-level-btn]')];

  let destroyed = false;
  let phase = 'ready';
  let levelId = 'small';
  let chart = sirenChartGeometry(sirenLevel(levelId));
  let result = null;
  let tone = null;
  let toneTimer = 0;
  let mic = null;
  let starting = false;
  let sessionToken = 0;
  let rafId = 0;
  let runStartedAt = 0;
  let lastDetectElapsed = -DETECT_EVERY_MS;
  let frames = [];
  let marker = null;
  let nearCents = sirenNearLeeway(store.getTunerInTuneRange());
  let handed = Boolean(store.getLeftHanded());
  let line = READY_LINE;
  let status = READY_STATUS;

  function level() {
    return sirenLevel(levelId);
  }

  function hideMarker() {
    marker = null;
    if (!markerEl) return;
    markerEl.hidden = true;
    markerEl.dataset.state = 'quiet';
  }

  function syncChart() {
    const item = level();
    chart = sirenChartGeometry(item);
    if (targetLine) targetLine.setAttribute('d', chart.path);
    if (highLabel) highLabel.textContent = item.high;
    if (lowLabel) lowLabel.textContent = item.low;
    if (chartEl) chartEl.setAttribute('aria-label', `Target line for ${item.label} from ${item.low} up to ${item.high} and back`);
    hideMarker();
  }

  function drawMarker(elapsed) {
    if (!markerEl) return;
    if (phase !== 'running' || !marker) {
      markerEl.hidden = true;
      markerEl.dataset.state = 'quiet';
      return;
    }
    const x = chart.xForProgress(sirenProgress(elapsed));
    const y = Math.max(chart.plotTop, Math.min(chart.plotBottom, marker.y));
    markerEl.hidden = false;
    markerEl.setAttribute('cx', x.toFixed(1));
    markerEl.setAttribute('cy', y.toFixed(1));
    markerEl.dataset.state = marker.state;
  }

  function paint() {
    if (!page) return;
    const startingNow = phase === 'starting';
    const running = phase === 'running';
    const micState = running ? 'on' : startingNow ? 'starting' : 'off';
    page.dataset.vsPhase = phase;
    page.dataset.vsLevel = levelId;
    page.dataset.vsMic = micState;
    page.dataset.vsTone = tone ? 'on' : 'off';
    page.dataset.vsResult = result ? result.kind : '';
    page.dataset.vsHanded = handed ? 'left' : 'right';
    if (lineEl) lineEl.textContent = line;
    if (statusEl) {
      statusEl.textContent = status;
      statusEl.hidden = !status;
    }
    if (stepEl) stepEl.textContent = level().label;
    if (micChip) micChip.dataset.state = micState;
    if (micText) micText.textContent = running ? 'MIC ON' : startingNow ? 'MIC STARTING' : 'MIC OFF';
    startBtn.disabled = phase === 'tone' || startingNow || running;
    stopBtn.disabled = !(phase === 'tone' || startingNow || running);
    tryBtn.disabled = !(phase === 'result' || phase === 'stopped');
    hearBtn.disabled = startingNow || running;
    hearBtn.setAttribute('aria-pressed', tone ? 'true' : 'false');
    for (const btn of levelBtns) {
      const selected = btn.dataset.vsLevelBtn === levelId;
      btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
      btn.disabled = startingNow || running;
    }
    if (!running) drawMarker(0);
  }

  function cancelLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function closeMic() {
    if (mic) {
      try { mic.close(); } catch { /* already gone */ }
      mic = null;
    }
  }

  function stopTone() {
    if (toneTimer) {
      clearTimeout(toneTimer);
      toneTimer = 0;
    }
    if (tone) {
      try { stopSirenReference(tone); } catch { /* already stopped */ }
      tone = null;
    }
  }

  function stopAudioOnly() {
    cancelLoop();
    stopTone();
    closeMic();
    starting = false;
    hideMarker();
  }

  function finishRun() {
    if (destroyed || phase !== 'running') return;
    const finalResult = summarizeSiren(frames, nearCents);
    stopAudioOnly();
    result = finalResult;
    phase = 'result';
    line = finalResult.line;
    status = 'Mic is off. Tap Try again or Start when you are ready.';
    paint();
  }

  function loop(now) {
    rafId = 0;
    if (destroyed || phase !== 'running' || !mic) return;
    const elapsed = Math.max(0, now - runStartedAt);
    if (elapsed - lastDetectElapsed >= DETECT_EVERY_MS) {
      lastDetectElapsed = elapsed;
      const item = level();
      const target = sirenTargetAt(item, elapsed);
      const pitch = detectPitch(mic.read(), mic.sampleRate, PITCH_OPTIONS);
      if (pitch && Number.isFinite(pitch.frequency)) {
        const calibration = store.getTunerOffset(nearestCalibrationString(target.midi));
        const cents = centsFromTarget(pitch.frequency, target.freq, calibration);
        frames.push({ cents: Number.isFinite(cents) ? cents : null, lift: target.lift });
        marker = {
          y: chart.yForFrequency(pitch.frequency),
          state: Number.isFinite(cents) && Math.abs(cents) <= nearCents ? 'near' : 'off'
        };
      } else {
        frames.push({ cents: null, lift: target.lift });
        marker = null;
      }
    }
    drawMarker(elapsed);
    if (elapsed >= SIREN_DURATION_MS) {
      finishRun();
      return;
    }
    rafId = requestAnimationFrame(loop);
  }

  async function startRun() {
    if (destroyed || phase === 'starting' || phase === 'running') return;
    sessionToken += 1;
    const token = sessionToken;
    stopAudioOnly();
    result = null;
    frames = [];
    nearCents = sirenNearLeeway(store.getTunerInTuneRange());
    phase = 'starting';
    line = READY_LINE;
    status = 'Opening the mic. Tap Allow when your browser asks.';
    paint();
    try {
      const opened = await startMic({ fftSize: SAMPLE_SIZE });
      if (destroyed || token !== sessionToken) {
        try { opened.close(); } catch { /* already closed */ }
        return;
      }
      mic = opened;
      starting = false;
      phase = 'running';
      line = 'Follow the line';
      status = 'Listening...';
      runStartedAt = performance.now();
      lastDetectElapsed = -DETECT_EVERY_MS;
      hideMarker();
      paint();
      rafId = requestAnimationFrame(loop);
    } catch (error) {
      if (destroyed || token !== sessionToken) return;
      starting = false;
      mic = null;
      phase = 'ready';
      result = null;
      line = sirenMicMessage(error);
      status = '';
      hideMarker();
      paint();
    }
  }

  function stopRun() {
    if (destroyed) return;
    if (!(phase === 'tone' || phase === 'starting' || phase === 'running')) return;
    const prior = phase;
    sessionToken += 1;
    stopAudioOnly();
    result = null;
    phase = 'stopped';
    line = 'Stopped. Tap Start or Try again.';
    status = prior === 'tone' ? 'Tone is off.' : 'Mic is off.';
    paint();
  }

  function tryAgain() {
    if (destroyed) return;
    if (phase === 'result' || phase === 'stopped') startRun();
  }

  function startTone() {
    if (destroyed) return;
    if (phase === 'tone') {
      stopTone();
      phase = 'ready';
      line = READY_LINE;
      status = 'Tone stopped. Tap Hear it first or Start when you are ready.';
      paint();
      return;
    }
    if (phase === 'starting' || phase === 'running') return;
    sessionToken += 1;
    stopAudioOnly();
    result = null;
    const played = playSirenReference(level(), SIREN_DURATION_MS);
    if (!played) {
      phase = 'ready';
      line = READY_LINE;
      status = 'This browser could not play the tone. You can still tap Start and follow the line.';
      paint();
      return;
    }
    tone = played;
    phase = 'tone';
    line = 'Listen to the shape.';
    status = 'Playing the siren. Tap Stop to end the tone.';
    toneTimer = setTimeout(() => {
      toneTimer = 0;
      if (destroyed || phase !== 'tone') return;
      stopTone();
      phase = 'ready';
      line = READY_LINE;
      status = 'Tone done. Tap Start when you are ready.';
      paint();
    }, SIREN_DURATION_MS + 80);
    paint();
  }

  function chooseLevel(nextId) {
    if (destroyed || phase === 'starting' || phase === 'running') return;
    if (!VOCAL_SIREN_LEVELS.some((item) => item.id === nextId)) return;
    sessionToken += 1;
    stopAudioOnly();
    levelId = nextId;
    result = null;
    phase = 'ready';
    line = READY_LINE;
    status = READY_STATUS;
    syncChart();
    paint();
  }

  function stopForInterruption() {
    if (destroyed) return;
    const prior = phase;
    const active = prior === 'tone' || prior === 'starting' || prior === 'running';
    sessionToken += 1;
    stopAudioOnly();
    if (!active) return;
    result = null;
    phase = 'ready';
    line = READY_LINE;
    status = prior === 'tone'
      ? 'Tone stopped. Tap Hear it first or Start when you are ready.'
      : 'Mic is off. Tap Start when you are ready.';
    paint();
  }

  function applyHanded() {
    if (destroyed) return;
    handed = Boolean(store.getLeftHanded());
    if (page) page.dataset.vsHanded = handed ? 'left' : 'right';
  }

  function onClick(event) {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    const button = target.closest('[data-vs-start], [data-vs-stop], [data-vs-try], [data-vs-hear], [data-vs-level-btn]');
    if (!button || !root.contains(button)) return;
    if (button.hasAttribute('data-vs-start')) startRun();
    else if (button.hasAttribute('data-vs-stop')) stopRun();
    else if (button.hasAttribute('data-vs-try')) tryAgain();
    else if (button.hasAttribute('data-vs-hear')) startTone();
    else if (button.dataset.vsLevelBtn) chooseLevel(button.dataset.vsLevelBtn);
  }

  function onVisibility() {
    if (document.hidden || document.visibilityState === 'hidden') stopForInterruption();
  }

  function onPageLeave() {
    stopForInterruption();
  }

  root.addEventListener('click', onClick);
  window.addEventListener('loud:left-handed', applyHanded);
  window.addEventListener('hashchange', stopForInterruption);
  window.addEventListener('pagehide', onPageLeave);
  window.addEventListener('beforeunload', onPageLeave);
  document.addEventListener('visibilitychange', onVisibility);

  syncChart();
  paint();

  return function cleanupVocalSirens() {
    destroyed = true;
    sessionToken += 1;
    stopAudioOnly();
    root.removeEventListener('click', onClick);
    window.removeEventListener('loud:left-handed', applyHanded);
    window.removeEventListener('hashchange', stopForInterruption);
    window.removeEventListener('pagehide', onPageLeave);
    window.removeEventListener('beforeunload', onPageLeave);
    document.removeEventListener('visibilitychange', onVisibility);
  };
}
