// Chord Check (#/tools/chord-check, alias #/chord-check).
// In-memory only: reads his saved chord shape and tuner settings, never writes storage.

import { chordDiagram } from '../diagrams.js';
import { icon } from '../icons.js';
import { detailTopbar, esc } from '../ui.js';
import { store } from '../store.js';
import { startMic, micErrorMessage } from '../mic.js';
import { detectPitch, frequencyToNote } from '../tuner-engine.js';
import {
  chordCheckChord,
  chordCheckDefaultChord,
  chordCheckGroups,
  expectedForString,
  chordCheckPrompt,
  judgeChordCheck,
  summarizeChordCheck,
  CHORD_CHECK_STRING_LABELS,
  CHORD_CHECK_STRING_TITLES
} from '../chord-check.js';
import {
  shapeList,
  shapeLabel,
  shapeIsSaved,
  shapeId,
  defaultShapeIndex,
  diagramForShape
} from '../chord-switch.js';

const DETECT_EVERY_MS = 70;
const STABLE_FRAMES = 3;
const RESULT_HOLD_MS = 650;
const SKIP_HOLD_MS = 260;
const SAMPLE_SIZE = 4096;

function chordOptionsMarkup(selected) {
  return chordCheckGroups().map((group) => `
    <optgroup label="${esc(group.label)}">
      ${group.chords.map((chord) => `<option value="${esc(chord.name)}"${chord.name === selected ? ' selected' : ''}>${esc(chord.name)} · ${esc(chord.full)}</option>`).join('')}
    </optgroup>`).join('');
}

function dotMarkup() {
  return CHORD_CHECK_STRING_LABELS.map((label, index) => `<span class="cc-dot" data-cc-dot="${index}" data-state="pending" title="${esc(label)} string"></span>`).join('');
}

export function renderChordCheck(root) {
  let chord = chordCheckDefaultChord();
  let shapes = chord ? shapeList(chord) : [];
  let savedShapeId = chord ? store.getChordShape(chord.name) : '';
  let shapeIndex = chord ? defaultShapeIndex(chord, savedShapeId) : 0;

  root.innerHTML = `
    ${detailTopbar('#/tools/chords', 'Chords', `<span class="tag tag-yellow">${icon('wave')} Chord check</span>`)}
    <div class="cc-page" data-chord-check data-cc-phase="idle" data-cc-picked-chord="${esc(chord ? chord.name : '')}" data-cc-shape-index="${shapeIndex}" data-cc-mic="off" data-cc-string="">
      <header class="page-head cc-head">
        <p class="eyebrow">Tools · Chord check</p>
        <h1 class="page-title cc-title">Chord check</h1>
        <p class="page-lede">Pick a chord. Press Start and play one string at a time. LOUD listens and tells you if each string is right.</p>
      </header>

      <section class="sheet cc-panel cc-pickers" aria-label="Pick a chord">
        <div class="cc-picker-grid">
          <label class="cc-field">
            <span class="cc-field-label">Chord</span>
            <select class="cc-select" data-cc-chord aria-label="Chord to check">${chordOptionsMarkup(chord ? chord.name : '')}</select>
          </label>
          <label class="cc-field">
            <span class="cc-field-label">Shape</span>
            <select class="cc-select" data-cc-shape aria-label="Chord shape"></select>
          </label>
        </div>
        <p class="cc-chord-line"><strong data-cc-chord-name>${esc(chord ? chord.name : '')}</strong><span data-cc-full>${esc(chord ? chord.full : '')}</span><span class="cc-your-shape" data-cc-your-shape hidden>Your shape</span></p>
      </section>

      <section class="sheet cc-panel cc-stage" aria-label="Chord check">
        <div class="cc-stage-grid">
          <div class="cc-diagram-card">
            <div class="cc-diagram" data-cc-diagram></div>
            <p class="cc-diagram-caption" data-cc-diagram-caption></p>
          </div>
          <div class="cc-guide">
            <div class="cc-guide-top">
              <span class="cc-step" data-cc-step>Ready</span>
              <span class="cc-mic-chip" data-cc-mic-chip>MIC OFF</span>
            </div>
            <h2 class="cc-string-title" data-cc-string-title>Ready to check</h2>
            <p class="cc-ask" data-cc-ask>Pick a chord and shape, then press Start.</p>
            <div class="cc-note-row" data-cc-note-row hidden>
              <span class="cc-note-label">Play this note</span>
              <strong class="cc-note-name" data-cc-note></strong>
            </div>
            <p class="cc-result" data-cc-result role="status" aria-live="polite"></p>
            <div class="cc-dots" data-cc-dots aria-hidden="true">${dotMarkup()}</div>
            <p class="cc-summary" data-cc-summary role="status" aria-live="polite" hidden></p>
          </div>
        </div>
        <div class="cc-actions" role="group" aria-label="Chord check controls">
          <button type="button" class="btn btn-primary cc-btn" data-cc-start>${icon('play')}<span>Start</span></button>
          <button type="button" class="btn btn-secondary cc-btn" data-cc-skip disabled>${icon('arrowRight')}<span>Skip this string</span></button>
          <button type="button" class="btn btn-secondary cc-btn" data-cc-again disabled>${icon('reset')}<span>Try again</span></button>
          <button type="button" class="btn btn-secondary cc-btn" data-cc-done disabled>${icon('check')}<span>Done</span></button>
        </div>
        <p class="cc-status" data-cc-status role="status" aria-live="polite">Mic is off. Pick a chord and press Start.</p>
      </section>

      <p class="page-note cc-footnote">Uses the same pitch detection and in-tune range as the tuner. Nothing on this page is saved.</p>
    </div>`;

  const pageEl = root.querySelector('[data-chord-check]');
  const chordSelect = root.querySelector('[data-cc-chord]');
  const shapeSelect = root.querySelector('[data-cc-shape]');
  const chordNameEl = root.querySelector('[data-cc-chord-name]');
  const fullEl = root.querySelector('[data-cc-full]');
  const yourShapeEl = root.querySelector('[data-cc-your-shape]');
  const diagramEl = root.querySelector('[data-cc-diagram]');
  const diagramCaptionEl = root.querySelector('[data-cc-diagram-caption]');
  const stepEl = root.querySelector('[data-cc-step]');
  const micChipEl = root.querySelector('[data-cc-mic-chip]');
  const stringTitleEl = root.querySelector('[data-cc-string-title]');
  const askEl = root.querySelector('[data-cc-ask]');
  const noteRowEl = root.querySelector('[data-cc-note-row]');
  const noteEl = root.querySelector('[data-cc-note]');
  const resultEl = root.querySelector('[data-cc-result]');
  const dotsEl = root.querySelector('[data-cc-dots]');
  const summaryEl = root.querySelector('[data-cc-summary]');
  const statusEl = root.querySelector('[data-cc-status]');
  const startBtn = root.querySelector('[data-cc-start]');
  const skipBtn = root.querySelector('[data-cc-skip]');
  const againBtn = root.querySelector('[data-cc-again]');
  const doneBtn = root.querySelector('[data-cc-done]');

  let phase = 'idle';
  let mic = null;
  let starting = false;
  let destroyed = false;
  let sessionToken = 0;
  let rafId = 0;
  let advanceTimer = 0;
  let advancing = false;
  let lastDetectAt = 0;
  let stable = { midi: null, cents: 0, count: 0 };
  let results = [];
  let currentIndex = 0;

  function selectedShape() {
    if (!shapes.length) return null;
    if (shapeIndex < 0 || shapeIndex >= shapes.length) shapeIndex = 0;
    return shapes[shapeIndex] || shapes[0] || null;
  }

  function setPhase(next) {
    phase = next;
    if (pageEl) pageEl.dataset.ccPhase = next;
  }

  function setStatus(text) {
    if (statusEl) statusEl.textContent = text || '';
  }

  function setMicChip(text) {
    if (micChipEl) micChipEl.textContent = text;
    if (pageEl) {
      pageEl.dataset.ccMic = text === 'MIC ON' ? 'on' : text === 'STARTING' ? 'starting' : 'off';
    }
  }

  function setResult(text, tone = '') {
    if (!resultEl) return;
    resultEl.textContent = text || '';
    if (tone) resultEl.dataset.tone = tone;
    else delete resultEl.dataset.tone;
  }

  function resetStable() {
    stable = { midi: null, cents: 0, count: 0 };
  }

  function stopLoop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastDetectAt = 0;
  }

  function clearAdvanceTimer() {
    if (advanceTimer) {
      window.clearTimeout(advanceTimer);
      advanceTimer = 0;
    }
  }

  function closeMic() {
    if (mic) {
      const old = mic;
      mic = null;
      try { old.close(); } catch { /* already stopped */ }
    }
    setMicChip('MIC OFF');
  }

  function updateDots() {
    if (!dotsEl) return;
    dotsEl.querySelectorAll('[data-cc-dot]').forEach((dot) => {
      const index = Number(dot.dataset.ccDot);
      let state = 'pending';
      if (results[index]) state = results[index].status;
      else if ((phase === 'listening' || phase === 'starting') && index === currentIndex) state = 'current';
      dot.dataset.state = state;
    });
  }

  function paintDiagram() {
    const shape = selectedShape();
    if (!shape || !chord) {
      if (diagramEl) diagramEl.innerHTML = '<p class="cc-no-shape">No shape for this chord.</p>';
      if (diagramCaptionEl) diagramCaptionEl.textContent = '';
      return;
    }
    const diagram = diagramForShape(chord, shape);
    if (diagramEl) diagramEl.innerHTML = diagram ? chordDiagram(diagram) : '<p class="cc-no-shape">No shape for this chord.</p>';
    const yours = shapeIsSaved(shape, savedShapeId);
    if (diagramCaptionEl) diagramCaptionEl.textContent = `Shape: ${shapeLabel(shape, shapeIndex)}${yours ? ' · your shape' : ''}`;
  }

  function paintShapePicker() {
    if (!shapeSelect) return;
    shapeSelect.innerHTML = shapes
      .map((shape, index) => `<option value="${index}">${index + 1}. ${esc(shapeLabel(shape, index))}</option>`)
      .join('');
    shapeSelect.value = String(shapeIndex);
    shapeSelect.disabled = shapes.length < 2;
    shapeSelect.setAttribute('aria-label', chord ? `Shape for ${chord.name}` : 'Chord shape');
  }

  function paintChordInfo() {
    const shape = selectedShape();
    const yours = shape ? shapeIsSaved(shape, savedShapeId) : false;
    if (chordSelect) chordSelect.value = chord ? chord.name : '';
    if (chordNameEl) chordNameEl.textContent = chord ? chord.name : '';
    if (fullEl) fullEl.textContent = chord ? (chord.full || '') : '';
    if (yourShapeEl) yourShapeEl.hidden = !yours;
    if (pageEl) {
      pageEl.dataset.ccPickedChord = chord ? chord.name : '';
      pageEl.dataset.ccShapeIndex = String(shapeIndex);
      pageEl.dataset.ccShapeId = shape ? shapeId(shape) : '';
      pageEl.dataset.ccShapeSaved = yours ? 'true' : 'false';
    }
    paintShapePicker();
    paintDiagram();
  }

  function paintReady() {
    setResult('');
    if (summaryEl) {
      summaryEl.textContent = '';
      summaryEl.hidden = true;
    }
    if (stepEl) stepEl.textContent = 'Ready';
    if (micChipEl) micChipEl.textContent = 'MIC OFF';
    if (pageEl) {
      pageEl.dataset.ccMic = 'off';
      pageEl.dataset.ccString = '';
      pageEl.dataset.ccMuted = '';
    }
    if (stringTitleEl) stringTitleEl.textContent = 'Ready to check';
    if (askEl) askEl.textContent = 'Pick a chord and shape, then press Start.';
    if (noteRowEl) noteRowEl.hidden = true;
    if (noteEl) noteEl.textContent = '';
    updateDots();
  }

  function paintStep() {
    const expected = expectedForString(selectedShape(), currentIndex);
    if (summaryEl) {
      summaryEl.textContent = '';
      summaryEl.hidden = true;
    }
    setResult('');
    if (stepEl) stepEl.textContent = `String ${currentIndex + 1} of 6`;
    if (stringTitleEl) stringTitleEl.textContent = CHORD_CHECK_STRING_TITLES[currentIndex] || '';
    if (askEl) askEl.textContent = chordCheckPrompt(expected);
    if (noteRowEl) noteRowEl.hidden = !expected || expected.muted;
    if (noteEl) noteEl.textContent = expected && !expected.muted ? expected.name : '';
    if (pageEl) {
      pageEl.dataset.ccString = String(currentIndex + 1);
      pageEl.dataset.ccMuted = expected && expected.muted ? 'true' : 'false';
    }
    updateDots();
  }

  function paintControls() {
    if (startBtn) startBtn.disabled = !(phase === 'idle' || phase === 'done');
    if (skipBtn) skipBtn.disabled = phase !== 'listening' || advancing;
    if (againBtn) againBtn.disabled = !(phase === 'listening' || phase === 'summary' || phase === 'done' || phase === 'starting');
    if (doneBtn) doneBtn.disabled = !(phase === 'starting' || phase === 'listening' || phase === 'summary');
  }

  function clearSessionState() {
    clearAdvanceTimer();
    advancing = false;
    stopLoop();
    resetStable();
    results = [];
    currentIndex = 0;
  }

  // Stops mic and listening. Keeps a finished summary on Done or a hidden tab.
  function stopSession({ keepSummary = false } = {}) {
    const wasSummary = phase === 'summary' || phase === 'done';
    sessionToken += 1;
    starting = false;
    clearSessionState();
    closeMic();
    if (keepSummary && wasSummary) {
      setPhase('done');
      paintControls();
      updateDots();
      setStatus('Mic is off. Tap Try again to check this chord.');
      return;
    }
    clearSessionState();
    setPhase('idle');
    paintReady();
    paintControls();
    setStatus('Mic is off. Pick a chord and press Start.');
  }

  function startLoop() {
    stopLoop();
    const mine = sessionToken;
    const tick = () => {
      if (destroyed || mine !== sessionToken || phase !== 'listening' || !mic) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(tick);
      const now = performance.now();
      if (now - lastDetectAt < DETECT_EVERY_MS) return;
      lastDetectAt = now;

      const expected = expectedForString(selectedShape(), currentIndex);
      if (!expected || expected.muted) {
        resetStable();
        return;
      }
      const pitch = detectPitch(mic.read(), mic.sampleRate);
      if (!pitch) {
        resetStable();
        return;
      }
      const heard = frequencyToNote(pitch.frequency);
      if (stable.midi === heard.midi && Math.abs(stable.cents - heard.cents) <= 45) {
        stable.count += 1;
      } else {
        stable.midi = heard.midi;
        stable.cents = heard.cents;
        stable.count = 1;
      }
      if (stable.count < STABLE_FRAMES) return;

      const verdict = judgeChordCheck({
        expected,
        frequency: pitch.frequency,
        leewayCents: store.getTunerInTuneRange(),
        centsOffset: store.getTunerOffset(expected.stringNumber)
      });
      if (!verdict) return;
      finishString(verdict.verdict, verdict.text, verdict.heard);
    };
    rafId = window.requestAnimationFrame(tick);
  }

  function beginListening() {
    if (!mic || destroyed) return;
    clearSessionState();
    setPhase('listening');
    if (summaryEl) {
      summaryEl.textContent = '';
      summaryEl.hidden = true;
    }
    setMicChip('MIC ON');
    paintStep();
    paintControls();
    setStatus('Listening. Play the string and hold it for a moment.');
    startLoop();
  }

  function nextString() {
    advancing = false;
    clearAdvanceTimer();
    if (destroyed || phase !== 'listening') return;
    if (currentIndex >= 5) {
      showSummary();
      return;
    }
    currentIndex += 1;
    resetStable();
    paintStep();
    paintControls();
    setStatus('Listening. Play the string and hold it for a moment.');
    startLoop();
  }

  function finishString(status, text, heard = '') {
    if (destroyed || phase !== 'listening' || advancing) return;
    const expected = expectedForString(selectedShape(), currentIndex);
    stopLoop();
    advancing = true;
    results[currentIndex] = {
      index: currentIndex,
      stringNumber: expected ? expected.stringNumber : 6 - currentIndex,
      label: CHORD_CHECK_STRING_LABELS[currentIndex],
      status,
      text,
      heard
    };
    setResult(text, status === 'right' ? 'right' : status === 'skipped' ? 'skipped' : 'off');
    updateDots();
    paintControls();
    const mine = sessionToken;
    advanceTimer = window.setTimeout(() => {
      advanceTimer = 0;
      if (destroyed || mine !== sessionToken || phase !== 'listening') return;
      if (currentIndex >= 5) showSummary();
      else nextString();
    }, status === 'skipped' ? SKIP_HOLD_MS : RESULT_HOLD_MS);
  }

  function skipCurrent() {
    if (destroyed || phase !== 'listening' || advancing) return;
    finishString('skipped', 'Skipped');
  }

  function showSummary() {
    stopLoop();
    clearAdvanceTimer();
    advancing = false;
    resetStable();
    setPhase('summary');
    const summary = summarizeChordCheck(results);
    if (summaryEl) {
      summaryEl.textContent = summary.text;
      summaryEl.hidden = false;
    }
    if (stepEl) stepEl.textContent = 'All six strings checked';
    if (stringTitleEl) stringTitleEl.textContent = 'Chord check complete';
    if (askEl) askEl.textContent = 'Tap Try again to check this chord again, or pick another chord.';
    if (noteRowEl) noteRowEl.hidden = true;
    if (pageEl) {
      pageEl.dataset.ccString = '6';
      pageEl.dataset.ccMuted = '';
    }
    updateDots();
    paintControls();
    setStatus(mic ? 'All six strings checked. Tap Try again or Done.' : 'All six strings checked.');
  }

  async function startCheck() {
    if (destroyed || starting || phase === 'starting' || phase === 'listening') return;
    if (mic) {
      beginListening();
      return;
    }
    const token = ++sessionToken;
    starting = true;
    setPhase('starting');
    clearSessionState();
    setPhase('starting');
    setMicChip('STARTING');
    setResult('');
    if (summaryEl) {
      summaryEl.textContent = '';
      summaryEl.hidden = true;
    }
    paintControls();
    setStatus('Opening the mic. Tap Allow when your browser asks.');
    try {
      const opened = await startMic({ fftSize: SAMPLE_SIZE });
      if (destroyed || token !== sessionToken) {
        try { opened.close(); } catch { /* already stopped */ }
        return;
      }
      mic = opened;
      starting = false;
      setMicChip('MIC ON');
      beginListening();
    } catch (error) {
      if (destroyed || token !== sessionToken) return;
      starting = false;
      mic = null;
      setPhase('idle');
      setMicChip('MIC OFF');
      paintControls();
      setStatus(micErrorMessage(error));
    }
  }

  function tryAgain() {
    if (destroyed || starting) return;
    if (mic) beginListening();
    else startCheck();
  }

  function done() {
    if (destroyed) return;
    stopSession({ keepSummary: true });
  }

  function pickChord(name) {
    const next = chordCheckChord(name);
    if (!next && name !== undefined) {
      paintChordInfo();
      return;
    }
    stopSession();
    chord = next || chordCheckDefaultChord();
    shapes = chord ? shapeList(chord) : [];
    savedShapeId = chord ? store.getChordShape(chord.name) : '';
    shapeIndex = chord ? defaultShapeIndex(chord, savedShapeId) : 0;
    paintChordInfo();
    paintReady();
    paintControls();
    setStatus('Mic is off. Pick a chord and press Start.');
  }

  function pickShape(value) {
    const index = Number(value);
    if (!Number.isInteger(index) || index < 0 || index >= shapes.length) {
      paintChordInfo();
      return;
    }
    stopSession();
    shapeIndex = index;
    paintChordInfo();
    paintReady();
    paintControls();
    setStatus('Mic is off. Pick a chord and press Start.');
  }

  function refreshLeftHanded() {
    paintDiagram();
  }

  const onClick = (event) => {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    const button = target.closest('[data-cc-start], [data-cc-skip], [data-cc-again], [data-cc-done]');
    if (!button) return;
    if (button.hasAttribute('data-cc-start')) startCheck();
    else if (button.hasAttribute('data-cc-skip')) skipCurrent();
    else if (button.hasAttribute('data-cc-again')) tryAgain();
    else done();
  };

  const onChange = (event) => {
    const target = event.target;
    if (!target || typeof target.matches !== 'function') return;
    if (target.matches('[data-cc-chord]')) pickChord(target.value);
    else if (target.matches('[data-cc-shape]')) pickShape(target.value);
  };

  const onHashChange = () => {
    stopSession();
  };

  const onPageHide = () => {
    stopSession();
  };

  const onBeforeUnload = () => {
    stopSession();
  };

  const onVisibility = () => {
    if (document.hidden || document.visibilityState === 'hidden') stopSession({ keepSummary: true });
  };

  root.addEventListener('click', onClick);
  root.addEventListener('change', onChange);
  window.addEventListener('loud:left-handed', refreshLeftHanded);
  window.addEventListener('hashchange', onHashChange);
  window.addEventListener('pagehide', onPageHide);
  window.addEventListener('beforeunload', onBeforeUnload);
  document.addEventListener('visibilitychange', onVisibility);

  paintChordInfo();
  paintReady();
  paintControls();

  return function cleanupChordCheck() {
    destroyed = true;
    sessionToken += 1;
    clearSessionState();
    closeMic();
    root.removeEventListener('click', onClick);
    root.removeEventListener('change', onChange);
    window.removeEventListener('loud:left-handed', refreshLeftHanded);
    window.removeEventListener('hashchange', onHashChange);
    window.removeEventListener('pagehide', onPageHide);
    window.removeEventListener('beforeunload', onBeforeUnload);
    document.removeEventListener('visibilitychange', onVisibility);
  };
}
