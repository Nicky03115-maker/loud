// Sing it back (#/tools/sing-it-back, alias #/sing-it-back).
// In-memory only: reads the saved tuner range, calibration and handedness,
// and never writes storage. Reuses the tuner reference tone through
// createReferenceNotes, plus detectPitch, createPitchTracker and the shared pitch tracker.

import { icon } from '../icons.js';
import { detailTopbar } from '../ui.js';
import { store } from '../store.js';
import { startMic } from '../mic.js';
import { detectPitch, createPitchTracker } from '../tuner-engine.js';
import { createReferenceNotes } from '../tuner.js';
import {
  SING_IT_BACK_NOTES,
  SING_IT_BACK_TOTAL,
  SING_IT_BACK_TONE_MS,
  SING_IT_BACK_HINT,
  judgeSingPitch,
  singSummary,
  singMicMessage
} from '../sing-it-back.js';

const PITCH_OPTIONS = { minFreq: 65, maxFreq: 800, minRms: 0.006 };
const DETECT_EVERY_MS = 80;
const HOLD_MS = 650;
const SAMPLE_SIZE = 4096;

function currentNoteOf(index) {
  return SING_IT_BACK_NOTES[index] || SING_IT_BACK_NOTES[0];
}

export function renderSingItBack(root) {
  let noteIndex = 0;
  let phase = 'ready';
  let results = SING_IT_BACK_NOTES.map(() => null);
  let playedThisNote = false;
  let toneButton = null;
  let toneTimer = 0;
  let mic = null;
  let starting = false;
  let destroyed = false;
  let sessionToken = 0;
  let rafId = 0;
  let lastDetectAt = 0;
  let holdSince = 0;
  let holdCents = 0;
  const tracker = createPitchTracker({ strings: SING_IT_BACK_NOTES });

  root.innerHTML = `
    ${detailTopbar('#/sing', 'Sing', `<span class="tag tag-yellow">${icon('wave')} Sing it back</span>`)}
    <div class="sib-page" data-sing-it-back data-sib-phase="ready" data-sib-current="C3" data-sib-index="0" data-sib-mic="off" data-sib-tone="off" data-sib-result="" data-sib-matched="0" data-handed="${store.getLeftHanded() ? 'left' : 'right'}">
      <header class="page-head sib-head">
        <p class="eyebrow">Sing · Sing it back</p>
        <h1 class="page-title sib-title">Sing it back</h1>
        <p class="page-lede">Hear one note. Sing it back. LOUD tells you if you matched it. Keep your voice soft and easy.</p>
      </header>

      <section class="sheet sib-panel" aria-labelledby="sib-step">
        <div class="sib-top">
          <span class="sib-step" id="sib-step" data-sib-step>Note 1 of 6</span>
          <span class="sib-mic-chip" data-sib-mic-chip data-state="off"><span class="sib-mic-dot" aria-hidden="true"></span><span data-sib-mic-text>MIC OFF</span></span>
        </div>

        <div class="sib-stage" data-sib-stage>
          <div class="sib-note-row">
            <div class="sib-note-copy">
              <p class="sib-label">Sing this note</p>
              <div class="sib-note" data-sib-note aria-label="Note C3">C3</div>
            </div>
            <p class="sib-ask" data-sib-ask>Tap Play the note. Then tap Sing it and sing it back.</p>
          </div>

          <ol class="sib-rail" data-sib-rail aria-label="Six notes, low to high">
            ${SING_IT_BACK_NOTES.map((item) => `<li class="sib-rail-note" data-sib-rail-note="${item.note}" data-state="pending">${item.note}</li>`).join('')}
          </ol>
          <p class="sib-handed-note" data-sib-handed-note>Right-handed view: low notes on the left.</p>

          <p class="sib-status" data-sib-status role="status" aria-live="polite">Tap Play the note to hear C3. Then tap Sing it and sing it back.</p>

          <div class="sib-readout" data-sib-readout hidden>
            <p class="sib-line" data-sib-line role="status" aria-live="polite"></p>
            <p class="sib-cents" data-sib-cents hidden></p>
          </div>

          <div class="sib-summary" data-sib-summary hidden>
            <p class="sib-summary-line" data-sib-summary-line role="status" aria-live="polite"></p>
            <p class="sib-hint" data-sib-hint>${SING_IT_BACK_HINT}</p>
          </div>
        </div>

        <div class="sib-actions" role="group" aria-label="Sing it back controls">
          <button type="button" class="btn btn-secondary sib-btn" data-sib-play>${icon('wave')}<span data-sib-play-label>Play the note</span></button>
          <button type="button" class="btn btn-primary sib-btn" data-sib-sing>Sing it</button>
          <button type="button" class="btn btn-secondary sib-btn" data-sib-try hidden>Try again</button>
          <button type="button" class="btn btn-primary sib-btn" data-sib-next hidden>Next note</button>
          <button type="button" class="btn btn-secondary sib-btn" data-sib-skip>Skip this note</button>
          <button type="button" class="btn btn-secondary sib-btn" data-sib-done>Done</button>
          <button type="button" class="btn btn-primary sib-btn" data-sib-again hidden>Run again</button>
        </div>

        <p class="sib-footnote">Uses the same pitch detection, in-tune range and tuner calibration as the tuner. Nothing on this page is saved.</p>

        <div class="sib-tone-host" data-sib-tone-host hidden aria-hidden="true">
          <span data-reference-status>Ready</span>
          ${SING_IT_BACK_NOTES.map((item) => `<button type="button" data-reference-note="${item.note}" data-ref-string="${item.number}" data-note="${item.note}" data-note-name="${item.note}" data-frequency="${item.frequency}">${item.note}</button>`).join('')}
        </div>
      </section>
    </div>`;

  const pageEl = root.querySelector('[data-sing-it-back]');
  const stepEl = root.querySelector('[data-sib-step]');
  const micChipEl = root.querySelector('[data-sib-mic-chip]');
  const micTextEl = root.querySelector('[data-sib-mic-text]');
  const stageEl = root.querySelector('[data-sib-stage]');
  const noteEl = root.querySelector('[data-sib-note]');
  const askEl = root.querySelector('[data-sib-ask]');
  const railNotes = [...root.querySelectorAll('[data-sib-rail-note]')];
  const handedNoteEl = root.querySelector('[data-sib-handed-note]');
  const statusEl = root.querySelector('[data-sib-status]');
  const readoutEl = root.querySelector('[data-sib-readout]');
  const lineEl = root.querySelector('[data-sib-line]');
  const centsEl = root.querySelector('[data-sib-cents]');
  const summaryEl = root.querySelector('[data-sib-summary]');
  const summaryLineEl = root.querySelector('[data-sib-summary-line]');
  const hintEl = root.querySelector('[data-sib-hint]');
  const playBtn = root.querySelector('[data-sib-play]');
  const playLabel = root.querySelector('[data-sib-play-label]');
  const singBtn = root.querySelector('[data-sib-sing]');
  const tryBtn = root.querySelector('[data-sib-try]');
  const nextBtn = root.querySelector('[data-sib-next]');
  const skipBtn = root.querySelector('[data-sib-skip]');
  const doneBtn = root.querySelector('[data-sib-done]');
  const againBtn = root.querySelector('[data-sib-again]');
  const toneHostEl = root.querySelector('[data-sib-tone-host]');
  const toneButtons = Object.fromEntries(SING_IT_BACK_NOTES.map((item) => [item.note, root.querySelector(`[data-reference-note="${item.note}"]`)]));
  const tonePlayer = createReferenceNotes(toneHostEl);

  function setText(el, text) {
    if (el) el.textContent = text || '';
  }

  function setStatus(text) {
    setText(statusEl, text);
  }

  function currentNote() {
    return currentNoteOf(noteIndex);
  }

  function matchedCount() {
    return results.filter((item) => item && item.kind === 'in-tune').length;
  }

  function stopLoop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastDetectAt = 0;
  }

  function stopTone() {
    if (toneTimer) {
      window.clearTimeout(toneTimer);
      toneTimer = 0;
    }
    const button = toneButton;
    toneButton = null;
    if (!button) return;
    // createReferenceNotes stops the active tone when its button is pressed again.
    if (button.getAttribute('aria-pressed') === 'true') {
      try { button.click(); } catch { /* already stopped */ }
    }
  }

  function closeMic() {
    stopLoop();
    if (!mic) return;
    const old = mic;
    mic = null;
    try { old.close(); } catch { /* already stopped */ }
  }

  function stopAllAudio() {
    stopTone();
    closeMic();
    starting = false;
    holdSince = 0;
    holdCents = 0;
  }

  function applyHanded() {
    const left = store.getLeftHanded();
    if (pageEl) pageEl.dataset.handed = left ? 'left' : 'right';
    setText(handedNoteEl, left
      ? 'Left-handed view: high notes on the left.'
      : 'Right-handed view: low notes on the left.');
  }

  function paintRail() {
    railNotes.forEach((el, index) => {
      const result = results[index];
      let state = 'pending';
      if (phase === 'summary' || index < noteIndex) {
        state = result ? (result.kind === 'in-tune' ? 'matched' : 'off') : (index < noteIndex || phase === 'summary' ? 'skipped' : 'pending');
      } else if (index === noteIndex) {
        if (phase === 'result') state = result && result.kind === 'in-tune' ? 'matched' : 'off';
        else if (phase !== 'ready') state = 'current';
        else state = 'current';
      }
      el.dataset.state = state;
      if (index === noteIndex && phase !== 'summary') el.setAttribute('aria-current', 'step');
      else el.removeAttribute('aria-current');
    });
  }

  function paint() {
    const note = currentNote();
    const result = results[noteIndex];
    const micState = starting || phase === 'starting' ? 'starting' : (mic && phase === 'listening' ? 'on' : 'off');
    pageEl.dataset.sibPhase = phase;
    pageEl.dataset.sibCurrent = note.note;
    pageEl.dataset.sibIndex = String(noteIndex);
    pageEl.dataset.sibMic = micState;
    pageEl.dataset.sibTone = toneButton ? 'on' : 'off';
    pageEl.dataset.sibMatched = String(matchedCount());
    pageEl.dataset.sibResult = phase === 'result' && result ? result.kind : '';

    setText(stepEl, phase === 'summary' ? 'All six notes done' : `Note ${noteIndex + 1} of ${SING_IT_BACK_TOTAL}`);
    if (micChipEl) micChipEl.dataset.state = micState;
    setText(micTextEl, micState === 'on' ? 'MIC ON' : micState === 'starting' ? 'STARTING' : 'MIC OFF');
    setText(noteEl, note.note);
    if (noteEl) noteEl.setAttribute('aria-label', `Note ${note.note}`);

    paintRail();

    if (stageEl) stageEl.hidden = phase === 'summary';
    if (summaryEl) summaryEl.hidden = phase !== 'summary';
    if (readoutEl) readoutEl.hidden = phase !== 'result';
    if (phase === 'result' && result) {
      setText(lineEl, result.line);
      setText(centsEl, result.centsLine);
      if (centsEl) centsEl.hidden = !result.centsLine;
    } else {
      setText(lineEl, '');
      setText(centsEl, '');
      if (centsEl) centsEl.hidden = true;
    }
    if (phase === 'summary') {
      setText(summaryLineEl, singSummary(matchedCount()));
      setText(hintEl, SING_IT_BACK_HINT);
    }

    let ask = 'Tap Play the note. Then tap Sing it and sing it back.';
    if (phase === 'playing' || phase === 'ready') ask = playedThisNote ? 'Tap Play again, or tap Sing it and sing it back.' : 'Tap Play the note. Then tap Sing it and sing it back.';
    else if (phase === 'starting' || phase === 'listening') ask = `Sing ${note.note} and hold it steady.`;
    else if (phase === 'result') ask = `Tap Try again for ${note.note}, or Next note.`;
    setText(askEl, ask);

    if (playBtn) playBtn.hidden = phase === 'summary' || phase === 'result';
    if (singBtn) singBtn.hidden = phase === 'summary' || phase === 'result';
    if (tryBtn) tryBtn.hidden = phase !== 'result';
    if (nextBtn) nextBtn.hidden = phase !== 'result';
    if (skipBtn) skipBtn.hidden = phase === 'summary' || phase === 'result';
    if (againBtn) againBtn.hidden = phase !== 'summary';
    if (doneBtn) doneBtn.hidden = false;
    if (playBtn) playBtn.disabled = phase === 'listening' || phase === 'starting';
    if (singBtn) singBtn.disabled = phase === 'listening' || phase === 'starting';
    if (skipBtn) skipBtn.disabled = phase === 'starting' || starting;
    setText(playLabel, playedThisNote ? 'Play again' : 'Play the note');
  }

  function showSummary(statusText) {
    sessionToken += 1;
    stopAllAudio();
    phase = 'summary';
    setStatus(statusText || 'Mic is off.');
    paint();
  }

  function finishResult(snap) {
    if (destroyed || phase !== 'listening') return;
    results[noteIndex] = judgeSingPitch(snap);
    sessionToken += 1;
    closeMic();
    starting = false;
    holdSince = 0;
    holdCents = 0;
    phase = 'result';
    setStatus('Mic is off. Tap Try again or Next note.');
    paint();
  }

  function loop(now) {
    rafId = 0;
    if (destroyed || phase !== 'listening' || !mic) return;
    rafId = window.requestAnimationFrame(loop);
    if (now - lastDetectAt < DETECT_EVERY_MS) return;
    lastDetectAt = now;
    const note = currentNote();
    const pitch = detectPitch(mic.read(), mic.sampleRate, PITCH_OPTIONS);
    const snap = tracker.update(
      pitch,
      now,
      store.getTunerOffset(note.calibrationString),
      store.getTunerInTuneRange()
    );
    if (!snap.locked || snap.wrong) {
      holdSince = 0;
      holdCents = 0;
      return;
    }
    const cents = Math.round(snap.cents);
    if (!holdSince || Math.abs(cents - holdCents) > 12) holdSince = now;
    holdCents = cents;
    if (now - holdSince >= HOLD_MS) finishResult(snap);
  }

  function playTone() {
    if (destroyed || phase === 'summary' || phase === 'result' || phase === 'listening' || phase === 'starting') return;
    const note = currentNote();
    stopTone();
    const button = toneButtons[note.note];
    if (button) button.click();
    if (!button || button.getAttribute('aria-pressed') !== 'true') {
      phase = 'ready';
      setStatus('The note did not play. Tap Play again.');
      paint();
      return;
    }
    toneButton = button;
    playedThisNote = true;
    phase = 'playing';
    setStatus(`Playing ${note.note}...`);
    paint();
    toneTimer = window.setTimeout(() => {
      toneTimer = 0;
      if (destroyed || toneButton !== button) return;
      stopTone();
      if (phase === 'playing') {
        phase = 'ready';
        setStatus(`Tone done. Tap Sing it and sing ${note.note}.`);
        paint();
      }
    }, SING_IT_BACK_TONE_MS);
  }

  async function startSinging() {
    if (destroyed || starting || phase === 'listening' || phase === 'starting' || phase === 'summary' || phase === 'result') return;
    const note = currentNote();
    stopTone();
    const token = ++sessionToken;
    starting = true;
    phase = 'starting';
    setStatus('Opening the mic. Tap Allow when your browser asks.');
    paint();
    try {
      const opened = await startMic({ fftSize: SAMPLE_SIZE });
      if (destroyed || token !== sessionToken) {
        try { opened.close(); } catch { /* already stopped */ }
        return;
      }
      mic = opened;
      starting = false;
      phase = 'listening';
      tracker.setTarget(note.number);
      tracker.reset();
      lastDetectAt = 0;
      holdSince = 0;
      holdCents = 0;
      setStatus(`Listening... Sing ${note.note} and hold it.`);
      paint();
      rafId = window.requestAnimationFrame(loop);
    } catch (error) {
      if (destroyed || token !== sessionToken) return;
      starting = false;
      mic = null;
      phase = 'ready';
      setStatus(singMicMessage(error));
      paint();
    }
  }

  function skipNote() {
    if (destroyed || starting || phase === 'summary' || phase === 'result' || phase === 'starting') return;
    const skipped = currentNote();
    sessionToken += 1;
    stopAllAudio();
    results[noteIndex] = null;
    if (noteIndex >= SING_IT_BACK_TOTAL - 1) {
      showSummary(`Skipped ${skipped.note}. Mic is off.`);
      return;
    }
    noteIndex += 1;
    phase = 'ready';
    playedThisNote = false;
    tracker.setTarget(currentNote().number);
    tracker.reset();
    setStatus(`Skipped ${skipped.note}. Next up: ${currentNote().note}. Tap Play the note or Sing it.`);
    paint();
  }

  function tryAgain() {
    if (destroyed || phase !== 'result') return;
    sessionToken += 1;
    stopAllAudio();
    results[noteIndex] = null;
    phase = 'ready';
    playedThisNote = false;
    tracker.setTarget(currentNote().number);
    tracker.reset();
    setStatus(`Try ${currentNote().note} again. Tap Play the note or Sing it.`);
    paint();
  }

  function nextNote() {
    if (destroyed || phase !== 'result') return;
    sessionToken += 1;
    stopAllAudio();
    if (noteIndex >= SING_IT_BACK_TOTAL - 1) {
      showSummary('All six notes done. Mic is off.');
      return;
    }
    noteIndex += 1;
    phase = 'ready';
    playedThisNote = false;
    tracker.setTarget(currentNote().number);
    tracker.reset();
    setStatus(`Next note: ${currentNote().note}. Tap Play the note or Sing it.`);
    paint();
  }

  function resetToStart(statusText) {
    sessionToken += 1;
    stopAllAudio();
    noteIndex = 0;
    results = SING_IT_BACK_NOTES.map(() => null);
    phase = 'ready';
    playedThisNote = false;
    tracker.setTarget(currentNote().number);
    tracker.reset();
    setStatus(statusText || `Tap Play the note to hear ${currentNote().note}. Then tap Sing it and sing it back.`);
    paint();
  }

  function runAgain() {
    if (destroyed || phase !== 'summary') return;
    resetToStart(`Tap Play the note to hear ${currentNote().note}. Then tap Sing it and sing it back.`);
  }

  function done() {
    if (destroyed) return;
    resetToStart('Done. Mic is off.');
  }

  function stopForInterruption() {
    if (destroyed) return;
    const prior = phase;
    const active = prior === 'playing' || prior === 'starting' || prior === 'listening';
    if (active) {
      sessionToken += 1;
      stopAllAudio();
      phase = 'ready';
      setStatus(prior === 'playing'
        ? 'Tone stopped. Tap Play again when you are ready.'
        : 'Mic is off. Tap Sing it when you are ready.');
      paint();
      return;
    }
    sessionToken += 1;
    stopAllAudio();
  }

  function onClick(event) {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    const button = target.closest('[data-sib-play], [data-sib-sing], [data-sib-try], [data-sib-next], [data-sib-skip], [data-sib-done], [data-sib-again]');
    if (!button || !root.contains(button)) return;
    if (button.hasAttribute('data-sib-play')) playTone();
    else if (button.hasAttribute('data-sib-sing')) startSinging();
    else if (button.hasAttribute('data-sib-try')) tryAgain();
    else if (button.hasAttribute('data-sib-next')) nextNote();
    else if (button.hasAttribute('data-sib-skip')) skipNote();
    else if (button.hasAttribute('data-sib-again')) runAgain();
    else if (button.hasAttribute('data-sib-done')) done();
  }

  function onVisibility() {
    if (document.hidden || document.visibilityState === 'hidden') stopForInterruption();
  }

  function onPageLeave() {
    stopForInterruption();
  }

  function onRouteLeave() {
    stopForInterruption();
  }

  root.addEventListener('click', onClick);
  window.addEventListener('loud:left-handed', applyHanded);
  window.addEventListener('hashchange', onRouteLeave);
  window.addEventListener('pagehide', onPageLeave);
  window.addEventListener('beforeunload', onPageLeave);
  document.addEventListener('visibilitychange', onVisibility);

  applyHanded();
  paint();

  return function cleanupSingItBack() {
    destroyed = true;
    sessionToken += 1;
    stopAllAudio();
    tracker.reset();
    tonePlayer.destroy();
    root.removeEventListener('click', onClick);
    window.removeEventListener('loud:left-handed', applyHanded);
    window.removeEventListener('hashchange', onRouteLeave);
    window.removeEventListener('pagehide', onPageLeave);
    window.removeEventListener('beforeunload', onPageLeave);
    document.removeEventListener('visibilitychange', onVisibility);
  };
}
