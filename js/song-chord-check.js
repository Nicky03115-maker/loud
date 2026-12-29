// Song page "Check these chords" panel. Runs the song's chart chords through
// the shared Chord check session, one string at a time, low E to high E.
// In memory only: no storage writes, no points, no new keys.

import { chordDiagram } from './diagrams.js';
import { icon } from './icons.js';
import { esc } from './ui.js';
import {
  chordCheckPrompt,
  CHORD_CHECK_STRING_LABELS,
  CHORD_CHECK_STRING_TITLES
} from './chord-check.js';
import { createChordCheckSession } from './chord-check-session.js';
import { diagramForShape, shapeIsSaved, shapeLabel } from './chord-switch.js';

function stepText(index, count, name) {
  return `${index + 1} of ${count}: ${name}`;
}

function dotMarkup() {
  return CHORD_CHECK_STRING_LABELS.map((label, index) => `<span class="cc-dot" data-sc-dot="${index}" data-state="pending" title="${esc(label)} string"></span>`).join('');
}

export function songChordCheckMarkup(data) {
  const steps = data && Array.isArray(data.steps) ? data.steps : [];
  if (!steps.length) return '';
  const total = data.total || steps.length;
  const limited = Boolean(data.limited);
  const heading = limited ? 'First 6 chords' : 'Check these chords';
  const lede = limited
    ? `This song has ${total} chords. Checking the first ${steps.length} in chart order.`
    : `Checking ${steps.length === 1 ? 'this chord' : `these ${steps.length} chords`} in chart order.`;
  return `
    <div class="song-chord-check" data-song-chord-check data-sc-open="false">
      <button type="button" class="btn btn-secondary btn-block song-chord-check-btn" data-song-check-chords aria-expanded="false" aria-controls="song-chord-check-panel">${icon('check')}<span>Check these chords</span></button>
      <p class="song-chord-check-help">Use the mic. LOUD checks up to 6 chords from this song's chart, one string at a time.</p>
      <section class="song-chord-check-panel cc-panel" id="song-chord-check-panel" data-song-chord-check-panel data-sc-phase="idle" data-sc-mic="off" aria-labelledby="song-chord-check-title" hidden>
        <div class="sc-head">
          <div>
            <p class="eyebrow">Mic check</p>
            <h3 class="sc-title" id="song-chord-check-title" data-sc-title>${esc(heading)}</h3>
          </div>
          <span class="cc-mic-chip" data-sc-mic-chip>MIC OFF</span>
        </div>
        <p class="sc-lede">${esc(lede)}</p>
        <div class="sc-steps-wrap">
          <p class="sc-steps-label">Chords in order</p>
          <ol class="sc-steps" data-sc-steps>
            ${steps.map((step, index) => `<li class="sc-chord-step" data-sc-chord-step="${index + 1}" data-state="pending">${esc(stepText(index, steps.length, step.name))}</li>`).join('')}
          </ol>
        </div>
        <div class="sc-stage-grid">
          <div class="cc-diagram-card sc-diagram-card">
            <div class="cc-diagram" data-sc-diagram></div>
            <p class="cc-diagram-caption" data-sc-diagram-caption></p>
          </div>
          <div class="cc-guide">
            <div class="cc-guide-top">
              <span class="cc-step" data-sc-step-now>Ready</span>
            </div>
            <h4 class="cc-string-title sc-string-title" data-sc-string-title>Ready to check</h4>
            <p class="cc-ask" data-sc-ask>Tap Start to check these chords.</p>
            <div class="cc-note-row" data-sc-note-row hidden>
              <span class="cc-note-label">Play this note</span>
              <strong class="cc-note-name" data-sc-note></strong>
            </div>
            <p class="cc-result" data-sc-result role="status" aria-live="polite"></p>
            <div class="cc-dots" data-sc-dots aria-hidden="true">${dotMarkup()}</div>
            <p class="cc-summary" data-sc-summary role="status" aria-live="polite" hidden></p>
          </div>
        </div>
        <div class="cc-actions sc-actions" role="group" aria-label="Song chord check controls">
          <button type="button" class="btn btn-primary cc-btn sc-btn-start" data-sc-start>${icon('play')}<span>Start</span></button>
          <button type="button" class="btn btn-secondary cc-btn" data-sc-next disabled>${icon('arrowRight')}<span>Next chord</span></button>
          <button type="button" class="btn btn-secondary cc-btn" data-sc-skip disabled>${icon('arrowRight')}<span>Skip this string</span></button>
          <button type="button" class="btn btn-secondary cc-btn" data-sc-again disabled>${icon('reset')}<span>Try again</span></button>
          <button type="button" class="btn btn-secondary cc-btn" data-sc-done disabled>${icon('check')}<span>Done</span></button>
        </div>
        <p class="cc-status" data-sc-status role="status" aria-live="polite">Mic is off. Tap Start to check these chords.</p>
        <p class="fineprint sc-footnote">Uses the same pitch detection and in-tune range as the tuner. Nothing here is saved.</p>
      </section>
    </div>`;
}

export function mountSongChordCheck(root, data) {
  if (!root) return () => {};
  const steps = data && Array.isArray(data.steps) ? data.steps : [];
  if (!steps.length) return () => {};

  const openBtn = root.querySelector('[data-song-check-chords]');
  const panelEl = root.querySelector('[data-song-chord-check-panel]');
  const micChipEl = root.querySelector('[data-sc-mic-chip]');
  const stepNowEl = root.querySelector('[data-sc-step-now]');
  const stringTitleEl = root.querySelector('[data-sc-string-title]');
  const askEl = root.querySelector('[data-sc-ask]');
  const noteRowEl = root.querySelector('[data-sc-note-row]');
  const noteEl = root.querySelector('[data-sc-note]');
  const resultEl = root.querySelector('[data-sc-result]');
  const dotsEl = root.querySelector('[data-sc-dots]');
  const summaryEl = root.querySelector('[data-sc-summary]');
  const statusEl = root.querySelector('[data-sc-status]');
  const stepsEl = root.querySelector('[data-sc-steps]');
  const diagramEl = root.querySelector('[data-sc-diagram]');
  const diagramCaptionEl = root.querySelector('[data-sc-diagram-caption]');
  const startBtn = root.querySelector('[data-sc-start]');
  const nextBtn = root.querySelector('[data-sc-next]');
  const skipBtn = root.querySelector('[data-sc-skip]');
  const againBtn = root.querySelector('[data-sc-again]');
  const doneBtn = root.querySelector('[data-sc-done]');

  let session = null;
  let diagramIndex = 0;

  function setStatus(text) {
    if (statusEl) statusEl.textContent = text || '';
  }

  function setResult(text, tone = '') {
    if (!resultEl) return;
    resultEl.textContent = text || '';
    if (tone) resultEl.dataset.tone = tone;
    else delete resultEl.dataset.tone;
  }

  function setMicChip(text) {
    if (micChipEl) micChipEl.textContent = text;
    if (panelEl) {
      panelEl.dataset.scMic = text === 'MIC ON' ? 'on' : text === 'STARTING' ? 'starting' : 'off';
    }
  }

  function paintDiagramForStep(index) {
    const step = steps[index] || steps[0];
    if (!step || !step.chord || !step.shape) {
      if (diagramEl) diagramEl.innerHTML = '<p class="cc-no-shape">No shape for this chord.</p>';
      if (diagramCaptionEl) diagramCaptionEl.textContent = '';
      return;
    }
    diagramIndex = index;
    const diagram = diagramForShape(step.chord, step.shape);
    if (diagramEl) diagramEl.innerHTML = diagram ? chordDiagram(diagram) : '<p class="cc-no-shape">No shape for this chord.</p>';
    const yours = shapeIsSaved(step.shape, step.savedShapeId);
    if (diagramCaptionEl) {
      diagramCaptionEl.textContent = `Shape: ${shapeLabel(step.shape, step.shapeIndex)}${yours ? ' · your shape' : ''}`;
    }
  }

  function paintSteps(chordResults = [], activeIndex = -1, active = false) {
    if (!stepsEl) return;
    stepsEl.querySelectorAll('[data-sc-chord-step]').forEach((item) => {
      const index = Number(item.dataset.scChordStep) - 1;
      const entry = chordResults[index];
      let state = 'pending';
      if (entry && entry.status === 'right') state = 'right';
      else if (entry && entry.status !== 'right') state = 'needs-work';
      else if (active && index === activeIndex) state = 'current';
      item.dataset.state = state;
    });
  }

  function updateDots(st) {
    if (!dotsEl) return;
    dotsEl.querySelectorAll('[data-sc-dot]').forEach((dot) => {
      const index = Number(dot.dataset.scDot);
      let state = 'pending';
      if (st.results[index]) state = st.results[index].status;
      else if (st.phase === 'listening' && index === st.currentIndex) state = 'current';
      dot.dataset.state = state;
    });
  }

  function paintReady() {
    diagramIndex = 0;
    paintDiagramForStep(0);
    paintSteps([], -1, false);
    setResult('');
    if (summaryEl) {
      summaryEl.textContent = '';
      summaryEl.hidden = true;
    }
    if (stepNowEl) stepNowEl.textContent = 'Ready';
    if (stringTitleEl) stringTitleEl.textContent = 'Ready to check';
    if (askEl) askEl.textContent = 'Tap Start to check these chords.';
    if (noteRowEl) noteRowEl.hidden = true;
    if (noteEl) noteEl.textContent = '';
    if (dotsEl) dotsEl.querySelectorAll('[data-sc-dot]').forEach((dot) => { dot.dataset.state = 'pending'; });
    if (panelEl) {
      panelEl.dataset.scMic = 'off';
      panelEl.dataset.scPhase = 'idle';
    }
    if (micChipEl) micChipEl.textContent = 'MIC OFF';
  }

  function paintControls() {
    const st = session ? session.getState() : { phase: 'idle', advancing: false, chordIndex: 0 };
    if (startBtn) startBtn.disabled = !(st.phase === 'idle' || st.phase === 'done');
    if (nextBtn) nextBtn.disabled = !(st.phase === 'listening' && st.chordIndex < steps.length - 1);
    if (skipBtn) skipBtn.disabled = st.phase !== 'listening' || st.advancing;
    if (againBtn) againBtn.disabled = !(st.phase === 'listening' || st.phase === 'summary' || st.phase === 'done' || st.phase === 'starting');
    if (doneBtn) doneBtn.disabled = !(st.phase === 'starting' || st.phase === 'listening' || st.phase === 'summary');
  }

  session = createChordCheckSession({
    mode: 'song',
    steps,
    onPhase: (next) => {
      if (panelEl) panelEl.dataset.scPhase = next;
    },
    onMic: (label) => setMicChip(label),
    onStatus: (text) => setStatus(text),
    onStep: (info) => {
      const st = session.getState();
      paintSteps(st.chordResults, info.chordIndex, true);
      setResult('');
      if (summaryEl) {
        summaryEl.textContent = '';
        summaryEl.hidden = true;
      }
      if (stepNowEl) stepNowEl.textContent = info.stepLabel;
      if (stringTitleEl) stringTitleEl.textContent = CHORD_CHECK_STRING_TITLES[info.stringIndex] || '';
      if (askEl) askEl.textContent = chordCheckPrompt(info.expected);
      if (noteRowEl) noteRowEl.hidden = !info.expected || info.expected.muted;
      if (noteEl) noteEl.textContent = info.expected && !info.expected.muted ? info.expected.name : '';
      paintDiagramForStep(info.chordIndex);
      updateDots(st);
    },
    onResult: ({ result }) => {
      setResult(result.text, result.status === 'right' ? 'right' : result.status === 'skipped' ? 'skipped' : 'off');
      updateDots(session.getState());
    },
    onClearResult: () => setResult(''),
    onClearSummary: () => {
      if (summaryEl) {
        summaryEl.textContent = '';
        summaryEl.hidden = true;
      }
    },
    onChordDone: () => {
      const st = session.getState();
      paintSteps(st.chordResults, st.chordIndex, true);
      updateDots(st);
    },
    onSummary: ({ text, chordResults }) => {
      paintSteps(chordResults, -1, false);
      if (summaryEl) {
        summaryEl.textContent = text;
        summaryEl.hidden = false;
      }
      if (stepNowEl) stepNowEl.textContent = 'All chords checked';
      if (stringTitleEl) stringTitleEl.textContent = 'Chord check complete';
      if (askEl) askEl.textContent = 'Tap Try again to check these chords again, or tap Done.';
      if (noteRowEl) noteRowEl.hidden = true;
      updateDots(session.getState());
    },
    onReset: () => paintReady(),
    onControls: () => paintControls()
  });

  const onRootClick = (event) => {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    const open = target.closest('[data-song-check-chords]');
    if (open) {
      if (panelEl && panelEl.hidden) {
        panelEl.hidden = false;
        root.dataset.scOpen = 'true';
        open.setAttribute('aria-expanded', 'true');
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
        if (typeof panelEl.scrollIntoView === 'function') panelEl.scrollIntoView({ block: 'start', behavior: motion });
        if (startBtn && typeof startBtn.focus === 'function') startBtn.focus({ preventScroll: true });
      } else if (panelEl && typeof panelEl.scrollIntoView === 'function') {
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
        panelEl.scrollIntoView({ block: 'start', behavior: motion });
      }
      return;
    }
    const button = target.closest('[data-sc-start], [data-sc-next], [data-sc-skip], [data-sc-again], [data-sc-done]');
    if (!button) return;
    if (button.hasAttribute('data-sc-start')) session.start();
    else if (button.hasAttribute('data-sc-next')) session.nextChord();
    else if (button.hasAttribute('data-sc-skip')) session.skip();
    else if (button.hasAttribute('data-sc-again')) session.tryAgain();
    else session.done();
  };

  const onLeftHanded = () => {
    paintDiagramForStep(diagramIndex);
  };

  const onHashChange = () => {
    if (session) session.stop();
  };

  const onPageHide = () => {
    if (session) session.stop();
  };

  const onBeforeUnload = () => {
    if (session) session.stop();
  };

  const onVisibility = () => {
    if (document.hidden || document.visibilityState === 'hidden') {
      if (session) session.stop({ keepSummary: true });
    }
  };

  root.addEventListener('click', onRootClick);
  window.addEventListener('loud:left-handed', onLeftHanded);
  window.addEventListener('hashchange', onHashChange);
  window.addEventListener('pagehide', onPageHide);
  window.addEventListener('beforeunload', onBeforeUnload);
  document.addEventListener('visibilitychange', onVisibility);

  paintReady();
  paintControls();

  return function cleanupSongChordCheck() {
    if (session) session.destroy();
    root.removeEventListener('click', onRootClick);
    window.removeEventListener('loud:left-handed', onLeftHanded);
    window.removeEventListener('hashchange', onHashChange);
    window.removeEventListener('pagehide', onPageHide);
    window.removeEventListener('beforeunload', onBeforeUnload);
    document.removeEventListener('visibilitychange', onVisibility);
  };
}
