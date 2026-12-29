// Daily check-in on Home: tune all six strings low E first, then check today's
// chord with the shared Chord check session. Reuses the tuner detectPitch and
// pitch tracker plus the existing chord-of-day value. In memory only.

import { icon } from './icons.js';
import { esc } from './ui.js';
import { store } from './store.js';
import { startMic, micErrorMessage } from './mic.js';
import { STANDARD_STRINGS, detectPitch, createPitchTracker, frequencyToNote } from './tuner-engine.js';
import { createChordCheckSession } from './chord-check-session.js';
import { chordCheckPrompt, CHORD_CHECK_STRING_LABELS, CHORD_CHECK_STRING_TITLES } from './chord-check.js';
import { readSavedChordOfDay } from './chord-of-day.js';
import { diagramForShape, shapeLabel } from './chord-switch.js';
import { chordDiagram } from './diagrams.js';

const TUNE_ORDER = STANDARD_STRINGS.map((item) => ({ ...item, number: item.string }));
const PITCH_OPTIONS = { minFreq: 50, maxFreq: 1200 };
const DETECT_EVERY_MS = 80;
const TUNE_HOLD_MS = 650;
const TUNE_ADVANCE_MS = 380;
const SKIP_ADVANCE_MS = 240;
const MIC_NEEDED_MESSAGE = 'The mic is needed for the daily check-in. Allow the microphone in your browser settings, then try again.';

function tuneStringName(item) {
  if (item.number === 6) return 'Low E';
  if (item.number === 1) return 'High E';
  return item.name;
}

function tuneStringSay(item) {
  if (item.number === 6) return 'low E';
  if (item.number === 1) return 'high E';
  return item.name;
}

function tuneLineSummary(results) {
  const right = results.filter((status) => status === 'right').length;
  return right === 6 ? 'Guitar tuned.' : `Tuning done. ${right} of 6 strings right.`;
}

function dailyMicMessage(error) {
  const name = error && error.name ? error.name : '';
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') return MIC_NEEDED_MESSAGE;
  return micErrorMessage(error);
}

function dotsMarkup(attr) {
  return CHORD_CHECK_STRING_LABELS.map((label, index) => (
    `<span class="dci-dot" ${attr}="${index}" data-state="pending" title="${esc(label)} string"></span>`
  )).join('');
}

function previewMarkup(info) {
  if (!info || info.status === 'missing') {
    return '<p class="dci-no-chord" data-dci-no-chord>No chord of the day is saved yet.</p>';
  }
  if (info.status === 'no-shape') {
    return `<p class="dci-no-chord" data-dci-no-chord>${esc(info.chord.name)} has no shape to check.</p>`;
  }
  const diagram = diagramForShape(info.chord, info.shape);
  return `
    <div class="dci-diagram" data-dci-diagram>${diagram ? chordDiagram(diagram) : ''}</div>
    <p class="dci-chord-meta"><strong data-dci-chord-name>${esc(info.chord.name)}</strong><span data-dci-chord-shape>${esc(shapeLabel(info.shape, 0))}</span></p>`;
}

export function dailyCheckInHTML() {
  const info = readSavedChordOfDay();
  return `
    <section class="sheet dci-card" aria-label="Daily check-in" data-daily-check-in data-dci-phase="closed">
      <div class="dci-launch" data-dci-launch>
        <button type="button" class="btn btn-primary btn-block dci-open" data-dci-open>${icon('wave')} <span>Daily check-in</span></button>
        <p class="dci-copy">Tune all six strings and check today's chord in about a minute. Nothing is saved.</p>
      </div>
      <div class="dci-panel" data-dci-panel hidden>
        <div class="dci-head">
          <div>
            <p class="eyebrow">Daily check-in</p>
            <h2 class="dci-title" data-dci-heading>Ready to start</h2>
          </div>
          <span class="dci-mic" data-dci-mic data-state="off" data-dci-mic-text>MIC OFF</span>
        </div>
        <p class="dci-status" data-dci-status role="status" aria-live="polite">Mic is off. Tap Start to tune and check one chord.</p>
        <div class="dci-preview" data-dci-preview>${previewMarkup(info)}</div>

        <div class="dci-stage" data-dci-tune-stage hidden>
          <p class="dci-step" data-dci-tunestep>String 1 of 6</p>
          <h3 class="dci-string" data-dci-string>Low E</h3>
          <p class="dci-ask" data-dci-ask>Play the low E string.</p>
          <p class="dci-line" data-dci-result role="status" aria-live="polite"></p>
          <div class="dci-dots" data-dci-tune-dots aria-hidden="true">${dotsMarkup('data-dci-tune-dot')}</div>
        </div>

        <div class="dci-stage" data-dci-chord-stage hidden>
          <p class="dci-step" data-dci-chordstep>String 1 of 6</p>
          <h3 class="dci-string" data-dci-chord-title>Low E string</h3>
          <p class="dci-ask" data-dci-chord-ask>Play the low E string. Note: E.</p>
          <div class="dci-note-row" data-dci-note-row hidden>
            <span class="dci-note-label">Play this note</span>
            <strong class="dci-note-name" data-dci-note></strong>
          </div>
          <p class="dci-line" data-dci-chord-result role="status" aria-live="polite"></p>
          <div class="dci-dots" data-dci-chord-dots aria-hidden="true">${dotsMarkup('data-dci-chord-dot')}</div>
        </div>

        <div class="dci-result-screen" data-dci-result-screen hidden>
          <p class="dci-result-line" data-dci-result-tuned></p>
          <p class="dci-result-line" data-dci-result-chord></p>
        </div>

        <div class="dci-actions" role="group" aria-label="Daily check-in controls">
          <button type="button" class="btn btn-primary dci-btn" data-dci-start>${icon('play')}<span>Start</span></button>
          <button type="button" class="btn btn-secondary dci-btn" data-dci-skip hidden disabled>${icon('arrowRight')}<span>Skip this string</span></button>
          <button type="button" class="btn btn-secondary dci-btn" data-dci-try-again hidden disabled>${icon('reset')}<span>Try again</span></button>
          <button type="button" class="btn btn-secondary dci-btn" data-dci-run-again hidden disabled>${icon('reset')}<span>Run again</span></button>
          <button type="button" class="btn btn-secondary dci-btn" data-dci-done hidden disabled>${icon('check')}<span>Done</span></button>
        </div>
        <p class="fineprint dci-note">Uses the same tuner and Chord check as the rest of LOUD. Nothing is saved.</p>
      </div>
    </section>`;
}

export function bindDailyCheckIn(view) {
  const root = view && view.querySelector ? view.querySelector('[data-daily-check-in]') : null;
  if (!root) return () => {};

  const panel = root.querySelector('[data-dci-panel]');
  const launch = root.querySelector('[data-dci-launch]');
  const heading = root.querySelector('[data-dci-heading]');
  const micEl = root.querySelector('[data-dci-mic]');
  const statusEl = root.querySelector('[data-dci-status]');
  const previewEl = root.querySelector('[data-dci-preview]');
  const tuneStage = root.querySelector('[data-dci-tune-stage]');
  const chordStage = root.querySelector('[data-dci-chord-stage]');
  const resultScreen = root.querySelector('[data-dci-result-screen]');
  const tuneStepEl = root.querySelector('[data-dci-tunestep]');
  const tuneStringEl = root.querySelector('[data-dci-string]');
  const tuneAskEl = root.querySelector('[data-dci-ask]');
  const tuneResultEl = root.querySelector('[data-dci-result]');
  const chordStepEl = root.querySelector('[data-dci-chordstep]');
  const chordTitleEl = root.querySelector('[data-dci-chord-title]');
  const chordAskEl = root.querySelector('[data-dci-chord-ask]');
  const noteRowEl = root.querySelector('[data-dci-note-row]');
  const noteEl = root.querySelector('[data-dci-note]');
  const chordResultEl = root.querySelector('[data-dci-chord-result]');
  const resultTunedEl = root.querySelector('[data-dci-result-tuned]');
  const resultChordEl = root.querySelector('[data-dci-result-chord]');
  const startBtn = root.querySelector('[data-dci-start]');
  const skipBtn = root.querySelector('[data-dci-skip]');
  const tryAgainBtn = root.querySelector('[data-dci-try-again]');
  const runAgainBtn = root.querySelector('[data-dci-run-again]');
  const doneBtn = root.querySelector('[data-dci-done]');

  let phase = 'closed';
  let chordInfo = readSavedChordOfDay();
  let session = null;
  let destroyed = false;

  let tuneMic = null;
  let tracker = null;
  let tuneRafId = 0;
  let tuneAdvanceTimer = 0;
  let tuneToken = 0;
  let tuneIndex = 0;
  let tuneResults = [];
  let tuneHoldStart = 0;
  let tuneLastDetect = 0;
  let tuneAdvancing = false;

  function setText(el, text) {
    if (el) el.textContent = text == null ? '' : String(text);
  }

  function setMic(label) {
    if (!micEl) return;
    setText(micEl, label);
    micEl.dataset.state = label === 'MIC ON' ? 'on' : label === 'STARTING' ? 'starting' : 'off';
  }

  function setStatus(text) {
    setText(statusEl, text);
  }

  function setTuneResult(text) {
    if (!tuneResultEl) return;
    tuneResultEl.textContent = text || '';
    if (/^Right$/.test(text || '')) tuneResultEl.dataset.tone = 'right';
    else if (/^Off/.test(text || '')) tuneResultEl.dataset.tone = 'off';
    else if (/^Skipped$/.test(text || '')) tuneResultEl.dataset.tone = 'skipped';
    else delete tuneResultEl.dataset.tone;
  }

  function setChordResult(text, tone = '') {
    if (!chordResultEl) return;
    chordResultEl.textContent = text || '';
    if (tone) chordResultEl.dataset.tone = tone;
    else delete chordResultEl.dataset.tone;
  }

  function paintPreview(info) {
    if (!previewEl) return;
    previewEl.innerHTML = previewMarkup(info);
  }

  function refreshPreview() {
    chordInfo = readSavedChordOfDay();
    paintPreview(chordInfo);
  }

  function paintTuneDots() {
    if (!root) return;
    root.querySelectorAll('[data-dci-tune-dot]').forEach((dot) => {
      const index = Number(dot.dataset.dciTuneDot);
      let state = 'pending';
      if (tuneResults[index]) state = tuneResults[index];
      else if (phase === 'tune' && index === tuneIndex) state = 'current';
      dot.dataset.state = state;
    });
  }

  function paintChordDots() {
    if (!root) return;
    const st = session ? session.getState() : { phase: 'idle', results: [], currentIndex: 0 };
    root.querySelectorAll('[data-dci-chord-dot]').forEach((dot) => {
      const index = Number(dot.dataset.dciChordDot);
      let state = 'pending';
      if (st.results && st.results[index]) state = st.results[index].status;
      else if ((st.phase === 'listening' || st.phase === 'starting') && index === st.currentIndex) state = 'current';
      dot.dataset.state = state;
    });
  }

  function paintTuneStep() {
    const item = TUNE_ORDER[tuneIndex];
    if (!item) return;
    setText(tuneStepEl, `String ${tuneIndex + 1} of 6`);
    setText(tuneStringEl, tuneStringName(item));
    setText(tuneAskEl, `Play the ${tuneStringSay(item)} string.`);
    paintTuneDots();
  }

  function paintChordStep(info) {
    const index = info && Number.isInteger(info.stringIndex) ? info.stringIndex : 0;
    const expected = info && info.expected ? info.expected : null;
    setText(chordStepEl, `String ${index + 1} of 6`);
    setText(chordTitleEl, CHORD_CHECK_STRING_TITLES[index] || '');
    setText(chordAskEl, chordCheckPrompt(expected));
    if (noteRowEl) noteRowEl.hidden = !expected || expected.muted;
    setText(noteEl, expected && !expected.muted ? expected.name : '');
    setChordResult('');
    root.dataset.dciChordString = String(index + 1);
    root.dataset.dciChordMuted = expected && expected.muted ? 'true' : 'false';
    paintChordDots();
  }

  function paintButtons() {
    const open = phase !== 'closed';
    const st = session ? session.getState() : null;
    const tuneListening = phase === 'tune' && Boolean(tuneMic) && !tuneAdvancing;
    const chordListening = phase === 'chord' && st && st.phase === 'listening' && !st.advancing;
    const showStart = phase === 'ready';
    const showSkip = phase === 'tune' || phase === 'chord';
    const showTry = phase === 'chord';
    const showRun = phase === 'result';
    const showDone = open;
    if (startBtn) {
      startBtn.hidden = !showStart;
      startBtn.disabled = !showStart;
    }
    if (skipBtn) {
      skipBtn.hidden = !showSkip;
      skipBtn.disabled = !(tuneListening || chordListening);
    }
    if (tryAgainBtn) {
      tryAgainBtn.hidden = !showTry;
      tryAgainBtn.disabled = !(phase === 'chord' && st && ['listening', 'starting', 'summary', 'done'].includes(st.phase));
    }
    if (runAgainBtn) {
      runAgainBtn.hidden = !showRun;
      runAgainBtn.disabled = !showRun;
    }
    if (doneBtn) {
      doneBtn.hidden = !showDone;
      doneBtn.disabled = !showDone;
    }
  }

  function setPhase(next) {
    phase = next;
    root.dataset.dciPhase = next;
    const open = next !== 'closed';
    if (panel) panel.hidden = !open;
    if (launch) launch.hidden = open;
    if (tuneStage) tuneStage.hidden = next !== 'tune';
    if (chordStage) chordStage.hidden = next !== 'chord';
    if (resultScreen) resultScreen.hidden = next !== 'result';
    if (previewEl) previewEl.hidden = next === 'result' || next === 'closed';
    if (heading) {
      if (next === 'tune') heading.textContent = 'Step 1 of 3 · Tune';
      else if (next === 'chord') heading.textContent = 'Step 2 of 3 · Check one chord';
      else if (next === 'result') heading.textContent = 'Step 3 of 3 · Result';
      else if (next === 'ready') heading.textContent = 'Ready to start';
      else heading.textContent = 'Daily check-in';
    }
    paintButtons();
  }

  function clearTuneTimer() {
    if (tuneAdvanceTimer) {
      window.clearTimeout(tuneAdvanceTimer);
      tuneAdvanceTimer = 0;
    }
  }

  function stopTuneLoop() {
    if (tuneRafId) {
      window.cancelAnimationFrame(tuneRafId);
      tuneRafId = 0;
    }
    tuneLastDetect = 0;
  }

  function closeTuneMic() {
    if (tuneMic) {
      const old = tuneMic;
      tuneMic = null;
      try { old.close(); } catch { /* already stopped */ }
    }
  }

  function resetTune() {
    tuneToken += 1;
    clearTuneTimer();
    stopTuneLoop();
    closeTuneMic();
    tracker = null;
    tuneIndex = 0;
    tuneHoldStart = 0;
    tuneAdvancing = false;
    setTuneResult('');
  }

  function stopSession({ keepSummary = false } = {}) {
    if (!session) return;
    const old = session;
    session = null;
    try {
      if (keepSummary) old.stop({ keepSummary: true });
      else old.destroy();
    } catch { /* already stopped */ }
  }

  function stopEverything() {
    resetTune();
    stopSession();
    setMic('MIC OFF');
  }

  function handleMicDenied(errorOrText) {
    if (destroyed) return;
    const message = typeof errorOrText === 'string' ? MIC_NEEDED_MESSAGE : dailyMicMessage(errorOrText);
    stopEverything();
    setPhase('ready');
    setStatus(message);
  }

  function startTuneLoop() {
    stopTuneLoop();
    const mine = tuneToken;
    const tick = (now) => {
      if (destroyed || phase !== 'tune' || mine !== tuneToken || !tuneMic || !tracker) {
        tuneRafId = 0;
        return;
      }
      tuneRafId = window.requestAnimationFrame(tick);
      if (now - tuneLastDetect < DETECT_EVERY_MS) return;
      tuneLastDetect = now;
      const item = TUNE_ORDER[tuneIndex];
      if (!item || tuneAdvancing) return;
      const pitch = detectPitch(tuneMic.read(), tuneMic.sampleRate, PITCH_OPTIONS);
      const snap = tracker.update(pitch, now, store.getTunerOffset(item.number), store.getTunerInTuneRange());
      if (snap.wrong) {
        tuneHoldStart = 0;
        const heard = pitch ? frequencyToNote(pitch.frequency).name : snap.wrong.name;
        setTuneResult(`Off, that sounded like ${heard}.`);
        return;
      }
      if (!snap.locked) {
        tuneHoldStart = 0;
        return;
      }
      if (snap.inTune) {
        setTuneResult('Right');
        if (!tuneHoldStart) tuneHoldStart = now;
        if (now - tuneHoldStart >= TUNE_HOLD_MS) finishTuneString('right', 'Right');
        return;
      }
      tuneHoldStart = 0;
      const cents = Math.round(snap.cents);
      const amount = Math.abs(cents);
      const side = cents < 0 ? 'flat' : 'sharp';
      setTuneResult(`Off, ${amount} ${amount === 1 ? 'cent' : 'cents'} ${side}.`);
    };
    tuneRafId = window.requestAnimationFrame(tick);
  }

  function finishTuneString(status, text) {
    if (destroyed || phase !== 'tune' || tuneAdvancing) return;
    if (!tuneMic) return;
    tuneAdvancing = true;
    tuneHoldStart = 0;
    stopTuneLoop();
    tuneResults[tuneIndex] = status;
    paintTuneDots();
    if (text) setTuneResult(text);
    paintButtons();
    const mine = tuneToken;
    clearTuneTimer();
    tuneAdvanceTimer = window.setTimeout(() => {
      tuneAdvanceTimer = 0;
      if (destroyed || mine !== tuneToken || phase !== 'tune') return;
      tuneAdvancing = false;
      if (tuneIndex >= TUNE_ORDER.length - 1) {
        finishTunePhase();
        return;
      }
      tuneIndex += 1;
      if (tracker) {
        tracker.setTarget(TUNE_ORDER[tuneIndex].number);
        tracker.reset();
      }
      paintTuneStep();
      setTuneResult('');
      setStatus('Play the string and hold it for a moment.');
      paintButtons();
      startTuneLoop();
    }, status === 'skipped' ? SKIP_ADVANCE_MS : TUNE_ADVANCE_MS);
  }

  function skipTuneString() {
    if (phase !== 'tune' || tuneAdvancing || !tuneMic) return;
    finishTuneString('skipped', 'Skipped');
  }

  function finishTunePhase() {
    resetTune();
    setMic('MIC OFF');
    if (!chordInfo) chordInfo = readSavedChordOfDay();
    paintPreview(chordInfo);
    if (!chordInfo || chordInfo.status !== 'ready') {
      const line = !chordInfo || chordInfo.status === 'missing'
        ? 'No chord of the day is saved.'
        : `${chordInfo.chord.name} has no shape to check.`;
      showResult(line);
      return;
    }
    startChordCheck();
  }

  function showResult(chordLine) {
    setText(resultTunedEl, tuneLineSummary(tuneResults));
    setText(resultChordEl, chordLine);
    setMic('MIC OFF');
    setPhase('result');
    setStatus('Mic is off. Tap Run again to repeat, or Done to close.');
  }

  function handleChordSummary(text) {
    if (destroyed || phase !== 'chord' || !chordInfo || !chordInfo.chord) return;
    const line = `${chordInfo.chord.name}: ${text}`;
    // Close the mic as soon as the result shows. Keep the summary text in memory.
    if (session) {
      const current = session;
      try { current.done(); } catch { /* already stopped */ }
    }
    showResult(line);
    window.setTimeout(() => {
      if (!destroyed && phase === 'result') setStatus('Mic is off. Tap Run again to repeat, or Done to close.');
    }, 0);
  }

  function startChordCheck() {
    stopSession();
    setPhase('chord');
    setMic('STARTING');
    setStatus('Opening the mic. Tap Allow when your browser asks.');
    setChordResult('');
    paintChordDots();
    session = createChordCheckSession({
      mode: 'single',
      getShape: () => (chordInfo && chordInfo.shape ? chordInfo.shape : null),
      onPhase: (next) => {
        root.dataset.dciSessionPhase = next;
        paintButtons();
      },
      onMic: (label) => setMic(label),
      onStatus: (text) => {
        if (/^The mic is needed/i.test(text || '')) {
          handleMicDenied(text || '');
          return;
        }
        if (phase === 'chord') setStatus(text || '');
      },
      onStep: (info) => {
        if (phase !== 'chord') return;
        paintChordStep(info);
      },
      onResult: ({ result }) => {
        if (phase !== 'chord') return;
        setChordResult(result.text, result.status === 'right' ? 'right' : result.status === 'skipped' ? 'skipped' : 'off');
        paintChordDots();
      },
      onClearResult: () => setChordResult(''),
      onClearSummary: () => {},
      onSummary: ({ text }) => handleChordSummary(text),
      onReset: () => {},
      onControls: () => paintButtons()
    });
    session.start();
  }

  async function startRoutine() {
    if (destroyed || phase === 'tune' || phase === 'chord') return;
    stopEverything();
    tuneResults = [];
    tuneIndex = 0;
    tuneAdvancing = false;
    tuneHoldStart = 0;
    chordInfo = readSavedChordOfDay();
    paintPreview(chordInfo);
    setTuneResult('');
    setChordResult('');
    setText(resultTunedEl, '');
    setText(resultChordEl, '');
    paintTuneDots();
    paintChordDots();
    setPhase('tune');
    paintTuneStep();
    setMic('STARTING');
    setStatus('Opening the mic. Tap Allow when your browser asks.');
    const token = ++tuneToken;
    try {
      const opened = await startMic({ fftSize: 4096 });
      if (destroyed || token !== tuneToken || phase !== 'tune') {
        try { opened.close(); } catch { /* already stopped */ }
        return;
      }
      tuneMic = opened;
      tracker = createPitchTracker({ strings: TUNE_ORDER });
      tracker.setTarget(TUNE_ORDER[tuneIndex].number);
      tracker.reset();
      tuneLastDetect = 0;
      tuneAdvancing = false;
      tuneHoldStart = 0;
      setMic('MIC ON');
      setStatus('Play the string and hold it for a moment.');
      paintTuneStep();
      paintButtons();
      startTuneLoop();
    } catch (error) {
      if (destroyed || token !== tuneToken || phase !== 'tune') return;
      handleMicDenied(error);
    }
  }

  function openPanel() {
    if (destroyed || phase !== 'closed') return;
    stopEverything();
    refreshPreview();
    tuneResults = [];
    tuneIndex = 0;
    setTuneResult('');
    setChordResult('');
    setText(resultTunedEl, '');
    setText(resultChordEl, '');
    paintTuneDots();
    paintChordDots();
    setPhase('ready');
    setStatus('Mic is off. Tap Start to tune and check one chord.');
  }

  function closeRoutine() {
    stopEverything();
    setPhase('closed');
  }

  function stopForInterruption(message = 'Mic is off. Tap Start to run the daily check-in again.') {
    if (destroyed) return;
    if (phase === 'closed' || phase === 'ready' || phase === 'result') {
      if (phase !== 'closed') setMic('MIC OFF');
      return;
    }
    stopEverything();
    setPhase('ready');
    setStatus(message);
  }

  function onClick(event) {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    const button = target.closest('[data-dci-open], [data-dci-start], [data-dci-skip], [data-dci-try-again], [data-dci-run-again], [data-dci-done]');
    if (!button || !root.contains(button)) return;
    if (button.hasAttribute('data-dci-open')) openPanel();
    else if (button.hasAttribute('data-dci-start')) {
      if (phase === 'ready') startRoutine();
    } else if (button.hasAttribute('data-dci-skip')) {
      if (phase === 'tune') skipTuneString();
      else if (phase === 'chord' && session) session.skip();
    } else if (button.hasAttribute('data-dci-try-again')) {
      if (phase === 'chord' && session) session.tryAgain();
    } else if (button.hasAttribute('data-dci-run-again')) {
      if (phase === 'result') startRoutine();
    } else if (button.hasAttribute('data-dci-done')) {
      closeRoutine();
    }
  }

  function onLeftHanded() {
    paintPreview(chordInfo);
  }

  function onStorage(event) {
    if (event.key !== 'loud.leftHanded.v1' && event.key !== null) return;
    onLeftHanded();
  }

  function onVisibility() {
    if (document.hidden || document.visibilityState === 'hidden') stopForInterruption();
  }

  function onRouteChange() {
    stopForInterruption('Mic is off. Tap Start to run the daily check-in again.');
  }

  function onPageExit() {
    stopForInterruption('Mic is off. Tap Start to run the daily check-in again.');
  }

  root.addEventListener('click', onClick);
  window.addEventListener('loud:left-handed', onLeftHanded);
  window.addEventListener('storage', onStorage);
  window.addEventListener('hashchange', onRouteChange);
  window.addEventListener('pagehide', onPageExit);
  window.addEventListener('beforeunload', onPageExit);
  document.addEventListener('visibilitychange', onVisibility);

  paintPreview(chordInfo);
  setPhase('closed');

  return function cleanupDailyCheckIn() {
    if (destroyed) return;
    destroyed = true;
    stopEverything();
    root.removeEventListener('click', onClick);
    window.removeEventListener('loud:left-handed', onLeftHanded);
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('hashchange', onRouteChange);
    window.removeEventListener('pagehide', onPageExit);
    window.removeEventListener('beforeunload', onPageExit);
    document.removeEventListener('visibilitychange', onVisibility);
  };
}
