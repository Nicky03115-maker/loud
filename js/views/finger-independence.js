// Finger independence (#/learn/finger-independence, #/finger-independence):
// three short drills on the low E string, frets 1 to 5.
// Reuses the shared tempo in loud.metronome.v1 and the shared left-handed
// setting in loud.leftHanded.v1. No new storage keys.
// Every timer, visual timeout and audio context stops when the page is left.

import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { playClick } from '../metronome.js';

export const FINGER_INDEPENDENCE_BPM = { min: 40, max: 80, step: 5, default: 60 };
export const FINGER_INDEPENDENCE_FRETS = [1, 2, 3, 4, 5];

export const FINGER_INDEPENDENCE_DRILLS = [
  {
    id: 'spider-walk',
    name: 'Spider walk',
    summary: 'Fingers 1-2-3-4 up one string, then back down.',
    steps: [
      { finger: 1, fret: 1, action: 'press', tip: 'Press finger 1 on fret 1. Keep the hand relaxed.' },
      { finger: 2, fret: 2, action: 'press', tip: 'Press finger 2 on fret 2. Keep finger 1 down.' },
      { finger: 3, fret: 3, action: 'press', tip: 'Press finger 3 on fret 3. Keep fingers 1 and 2 down.' },
      { finger: 4, fret: 4, action: 'press', tip: 'Press finger 4 on fret 4. Now turn back down the string.' },
      { finger: 4, fret: 4, action: 'press', tip: 'Finger 4 on fret 4. Start back down toward fret 1.' },
      { finger: 3, fret: 3, action: 'press', tip: 'Finger 3 on fret 3. Lift finger 4.' },
      { finger: 2, fret: 2, action: 'press', tip: 'Finger 2 on fret 2. Lift finger 3.' },
      { finger: 1, fret: 1, action: 'press', tip: 'Finger 1 on fret 1. Lift finger 2 and relax.' }
    ]
  },
  {
    id: 'two-finger-walk',
    name: 'Two finger walk',
    summary: 'Fingers 1 and 3 first, then fingers 2 and 4.',
    steps: [
      { finger: 1, fret: 1, action: 'press', tip: 'Press finger 1 on fret 1.' },
      { finger: 3, fret: 3, action: 'press', tip: 'Press finger 3 on fret 3. Keep finger 1 down.' },
      { finger: 1, fret: 2, action: 'press', tip: 'Move finger 1 to fret 2.' },
      { finger: 3, fret: 4, action: 'press', tip: 'Move finger 3 to fret 4.' },
      { finger: 2, fret: 2, action: 'press', tip: 'Now use fingers 2 and 4. Press finger 2 on fret 2.' },
      { finger: 4, fret: 4, action: 'press', tip: 'Press finger 4 on fret 4. Keep finger 2 down.' },
      { finger: 2, fret: 3, action: 'press', tip: 'Move finger 2 to fret 3.' },
      { finger: 4, fret: 5, action: 'press', tip: 'Move finger 4 to fret 5. Keep it slow and even.' }
    ]
  },
  {
    id: 'one-finger-at-a-time',
    name: 'One finger at a time',
    summary: 'Press each finger and lift it on its own.',
    steps: [
      { finger: 1, fret: 1, action: 'press', tip: 'Press finger 1 on fret 1. Keep the other fingers off the string.' },
      { finger: 1, fret: 1, action: 'lift', tip: 'Lift finger 1. Let the string rest.' },
      { finger: 2, fret: 2, action: 'press', tip: 'Press finger 2 on fret 2 on its own.' },
      { finger: 2, fret: 2, action: 'lift', tip: 'Lift finger 2. Keep the hand loose.' },
      { finger: 3, fret: 3, action: 'press', tip: 'Press finger 3 on fret 3 on its own.' },
      { finger: 3, fret: 3, action: 'lift', tip: 'Lift finger 3. Keep the other fingers relaxed.' },
      { finger: 4, fret: 4, action: 'press', tip: 'Press finger 4 on fret 4 on its own.' },
      { finger: 4, fret: 4, action: 'lift', tip: 'Lift finger 4. Shake the hand loose if it feels tight.' }
    ]
  }
];

export function clampFingerIndependenceBpm(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return FINGER_INDEPENDENCE_BPM.default;
  const limited = Math.min(FINGER_INDEPENDENCE_BPM.max, Math.max(FINGER_INDEPENDENCE_BPM.min, number));
  const stepped = Math.round(limited / FINGER_INDEPENDENCE_BPM.step) * FINGER_INDEPENDENCE_BPM.step;
  return Math.min(FINGER_INDEPENDENCE_BPM.max, Math.max(FINGER_INDEPENDENCE_BPM.min, stepped));
}

function readLeftHandedSetting() {
  try {
    const raw = window.localStorage.getItem('loud.leftHanded.v1');
    if (raw) {
      const saved = JSON.parse(raw);
      if (saved && typeof saved.leftHanded === 'boolean') return saved.leftHanded;
    }
  } catch {
    // Fall back to the shared store when storage is blocked.
  }
  return store.getLeftHanded();
}

function hasStoredMetronome() {
  try {
    return window.localStorage.getItem('loud.metronome.v1') !== null;
  } catch {
    return false;
  }
}

function handedNoteText(leftHanded) {
  return leftHanded
    ? 'Left-handed view: the low E string is on the left and the fret numbers are on the right.'
    : 'Right-handed view: the low E string is on the right and the fret numbers are on the left.';
}

function drillButtonsMarkup(selectedIndex) {
  return FINGER_INDEPENDENCE_DRILLS.map((drill, index) => {
    const on = index === selectedIndex;
    return `<button type="button" class="fi-drill-btn${on ? ' is-active' : ''}" data-fi-drill="${esc(drill.id)}" aria-pressed="${on ? 'true' : 'false'}">
        <span class="fi-drill-num" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
        <span class="fi-drill-copy">
          <strong>${esc(drill.name)}</strong>
          <span>${esc(drill.summary)}</span>
        </span>
        <span class="fi-drill-count">${drill.steps.length} steps</span>
      </button>`;
  }).join('');
}

function boardMarkup(leftHanded, activeStep) {
  const handed = leftHanded ? 'left' : 'right';
  const activeFret = activeStep ? activeStep.fret : 0;
  const activeFinger = activeStep ? activeStep.finger : 0;
  const headRail = '<span class="fi-head-rail" aria-hidden="true">Fret</span>';
  const headString = '<span class="fi-head-string" aria-hidden="true"><b>6</b><small>low E</small></span>';
  const headRow = `<div class="fi-neck-row fi-head-row">${leftHanded ? headString + headRail : headRail + headString}</div>`;
  const rows = FINGER_INDEPENDENCE_FRETS.map((fret) => {
    const on = Boolean(activeStep) && fret === activeFret;
    const lift = on && activeStep.action === 'lift';
    const rail = `<span class="fi-fret-num" aria-hidden="true">${fret}</span>`;
    const cell = `<div class="fi-cell${on ? ' is-active' : ''}" data-fi-cell data-fret="${fret}">
        <span class="fi-string" aria-hidden="true"></span>
        <span class="fi-dot${on ? ' is-active' : ''}${lift ? ' is-lift' : ''}" data-fi-dot${on ? '' : ' hidden'} aria-hidden="true">${on ? activeFinger : ''}</span>
      </div>`;
    return `<div class="fi-neck-row fi-fret-row" data-fi-fret-row="${fret}">${leftHanded ? cell + rail : rail + cell}</div>`;
  }).join('');
  const activeText = activeStep
    ? ` Finger ${activeFinger}, fret ${activeFret}${activeStep.action === 'lift' ? ', lift.' : '.'}`
    : '';
  const label = `Low E string fretboard, frets 1 to 5. ${leftHanded ? 'Left-handed view.' : 'Right-handed view.'}${activeText}`;
  return `<div class="fi-neck" data-fi-board data-handed="${handed}" data-active-fret="${activeFret || ''}" data-active-finger="${activeFinger || ''}" role="img" aria-label="${esc(label)}">
      ${headRow}
      ${rows}
    </div>`;
}

export function renderFingerIndependence(view) {
  let selectedIndex = 0;
  let leftHanded = readLeftHandedSetting();
  let bpm = clampFingerIndependenceBpm(store.getMetronomeBpm());
  let stepIndex = 0;
  let playing = false;
  let ctx = null;
  let schedulerId = 0;
  let fallbackTimer = 0;
  let runToken = 0;
  let nextTime = 0;
  let nextStep = 0;
  const visualTimers = new Set();

  const initialDrill = FINGER_INDEPENDENCE_DRILLS[selectedIndex];

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('pick')} 3 drills</span>`)}
    <div class="fi-page" data-finger-independence-page>
      <header class="page-head fi-head">
        <p class="eyebrow">Finger independence · Short drills</p>
        <h1 class="page-title">Wake up each <span class="hero-hot">finger.</span></h1>
        <p class="page-lede">Three short drills on the low E string. Watch the next spot light with a slow click. Start on fret 1 and work up to fret 5.</p>
      </header>

      <p class="fi-safety" data-fi-safety role="note"><strong>Safety:</strong> Stop if your hand hurts.</p>

      <section class="sheet fi-pick-card" aria-labelledby="fi-pick-title">
        <div class="section-head fi-section-head">
          <div>
            <p class="eyebrow">Step 1 · Pick a drill</p>
            <h2 id="fi-pick-title">Three short drills</h2>
          </div>
          <span class="tag tag-ghost">${FINGER_INDEPENDENCE_DRILLS.length} drills</span>
        </div>
        <div class="fi-drill-list" data-fi-drills role="group" aria-label="Finger independence drills">
          ${drillButtonsMarkup(selectedIndex)}
        </div>
      </section>

      <section class="sheet fi-stage" data-fi-stage data-fi-drill-id="${esc(initialDrill.id)}" data-fi-phase="idle" data-fi-bpm="${bpm}" aria-labelledby="fi-stage-title">
        <div class="section-head fi-section-head">
          <div>
            <p class="eyebrow" data-fi-position>Drill 1 of ${FINGER_INDEPENDENCE_DRILLS.length}</p>
            <h2 id="fi-stage-title" data-fi-name>${esc(initialDrill.name)}</h2>
          </div>
          <span class="tag tag-ghost" data-fi-count>${initialDrill.steps.length} steps</span>
        </div>
        <p class="fi-summary" data-fi-summary>${esc(initialDrill.summary)}</p>
        <p class="fi-handed-note" data-fi-handed-note>${esc(handedNoteText(leftHanded))}</p>

        <div class="fi-board-wrap" data-fi-board-wrap></div>

        <p class="fi-status" data-fi-status role="status" aria-live="polite"></p>
        <p class="fi-tip" data-fi-tip></p>

        <div class="fi-actions">
          <button type="button" class="btn btn-primary fi-start" data-fi-start aria-label="Start the finger independence drill">Start</button>
          <button type="button" class="btn btn-secondary fi-stop" data-fi-stop aria-label="Stop the finger independence drill" aria-disabled="true">Stop</button>
        </div>

        <div class="fi-controls">
          <div class="fi-tempo">
            <span class="eyebrow">Tempo</span>
            <div class="fi-tempo-row">
              <button type="button" class="fi-step-btn" data-fi-minus aria-label="Slower, 5 BPM less">−</button>
              <span class="fi-bpm-readout" role="status" aria-live="polite"><strong data-fi-bpm-readout>${bpm}</strong> BPM</span>
              <button type="button" class="fi-step-btn" data-fi-plus aria-label="Faster, 5 BPM more">+</button>
            </div>
            <label class="fi-speed">
              <input class="range" type="range" min="${FINGER_INDEPENDENCE_BPM.min}" max="${FINGER_INDEPENDENCE_BPM.max}" step="${FINGER_INDEPENDENCE_BPM.step}" value="${bpm}" data-fi-speed aria-label="Tempo, ${FINGER_INDEPENDENCE_BPM.min} to ${FINGER_INDEPENDENCE_BPM.max} beats per minute in ${FINGER_INDEPENDENCE_BPM.step} BPM steps">
              <span class="range-ends" aria-hidden="true"><span>${FINGER_INDEPENDENCE_BPM.min} · Slow</span><span>${FINGER_INDEPENDENCE_BPM.max} · Faster</span></span>
            </label>
          </div>
        </div>
        <p class="fineprint fi-hint" data-fi-hint></p>
      </section>

      <p class="page-note">No guitar is needed. The click and tempo use the metronome setting. Nothing new is saved on this page.</p>
    </div>`;

  const drillList = view.querySelector('[data-fi-drills]');
  const pickButtons = Array.from(drillList.querySelectorAll('[data-fi-drill]'));
  const stage = view.querySelector('[data-fi-stage]');
  const positionEl = view.querySelector('[data-fi-position]');
  const nameEl = view.querySelector('[data-fi-name]');
  const countEl = view.querySelector('[data-fi-count]');
  const summaryEl = view.querySelector('[data-fi-summary]');
  const handedNoteEl = view.querySelector('[data-fi-handed-note]');
  const boardWrap = view.querySelector('[data-fi-board-wrap]');
  const statusEl = view.querySelector('[data-fi-status]');
  const tipEl = view.querySelector('[data-fi-tip]');
  const startBtn = view.querySelector('[data-fi-start]');
  const stopBtn = view.querySelector('[data-fi-stop]');
  const speedInput = view.querySelector('[data-fi-speed]');
  const bpmEl = view.querySelector('[data-fi-bpm-readout]');
  const minusBtn = view.querySelector('[data-fi-minus]');
  const plusBtn = view.querySelector('[data-fi-plus]');
  const hintEl = view.querySelector('[data-fi-hint]');

  function currentDrill() {
    return FINGER_INDEPENDENCE_DRILLS[selectedIndex] || FINGER_INDEPENDENCE_DRILLS[0];
  }

  function updateHint() {
    hintEl.textContent = store.getSoundOn()
      ? 'The click uses the fixed-pitch metronome click. Its pitch stays the same at every speed.'
      : 'Sound is off in Me. The finger spots still change on the beat.';
  }

  function paintControlState() {
    stage.dataset.fiPhase = playing ? 'playing' : 'idle';
    startBtn.setAttribute('aria-disabled', playing ? 'true' : 'false');
    stopBtn.setAttribute('aria-disabled', playing ? 'false' : 'true');
    startBtn.classList.toggle('is-running', playing);
    stopBtn.classList.toggle('is-ready', playing);
  }

  function paintStep(index) {
    const drill = currentDrill();
    const safeIndex = ((index % drill.steps.length) + drill.steps.length) % drill.steps.length;
    stepIndex = safeIndex;
    const step = drill.steps[safeIndex];
    stage.dataset.fiStep = String(safeIndex + 1);
    stage.dataset.fiStepTotal = String(drill.steps.length);
    stage.dataset.fiFinger = String(step.finger);
    stage.dataset.fiFret = String(step.fret);
    stage.dataset.fiAction = step.action || 'press';
    boardWrap.innerHTML = boardMarkup(leftHanded, step);
    statusEl.textContent = `${drill.name}, step ${safeIndex + 1} of ${drill.steps.length}`;
    tipEl.textContent = step.tip;
  }

  function paintDrill() {
    const drill = currentDrill();
    pickButtons.forEach((button) => {
      const on = button.dataset.fiDrill === drill.id;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    stage.dataset.fiDrillId = drill.id;
    positionEl.textContent = `Drill ${selectedIndex + 1} of ${FINGER_INDEPENDENCE_DRILLS.length}`;
    nameEl.textContent = drill.name;
    summaryEl.textContent = drill.summary;
    countEl.textContent = `${drill.steps.length} steps`;
    paintStep(stepIndex);
  }

  function paintLeftHanded() {
    leftHanded = readLeftHandedSetting();
    handedNoteEl.textContent = handedNoteText(leftHanded);
    paintStep(stepIndex);
  }

  function setBpm(value, persist = true) {
    bpm = clampFingerIndependenceBpm(value);
    speedInput.value = String(bpm);
    const span = FINGER_INDEPENDENCE_BPM.max - FINGER_INDEPENDENCE_BPM.min;
    const fill = ((bpm - FINGER_INDEPENDENCE_BPM.min) / span) * 100;
    speedInput.style.setProperty('--fill', `${fill}%`);
    speedInput.setAttribute('aria-valuetext', `${bpm} beats per minute`);
    bpmEl.textContent = String(bpm);
    stage.dataset.fiBpm = String(bpm);
    // Reuse loud.metronome.v1 when it already exists. Do not create a new key.
    if (persist && hasStoredMetronome()) store.setMetronomeBpm(bpm);
  }

  function scheduleVisual(fn, when, token) {
    if (!ctx) return;
    const delay = Math.max(0, (when - ctx.currentTime) * 1000);
    const id = window.setTimeout(() => {
      visualTimers.delete(id);
      if (playing && token === runToken) fn();
    }, delay);
    visualTimers.add(id);
  }

  function scheduleAudio(token) {
    if (!playing || !ctx || token !== runToken) return;
    const horizon = ctx.currentTime + 0.14;
    let guard = 0;
    while (nextTime < horizon && guard < 64) {
      guard += 1;
      const index = nextStep;
      const when = nextTime;
      if (store.getSoundOn()) playClick(ctx, when, index === 0);
      scheduleVisual(() => paintStep(index), when, token);
      nextStep = (index + 1) % currentDrill().steps.length;
      nextTime += 60 / bpm;
    }
    schedulerId = window.setTimeout(() => scheduleAudio(token), 25);
  }

  function startFallback(token) {
    const step = () => {
      if (!playing || token !== runToken) return;
      paintStep(nextStep);
      nextStep = (nextStep + 1) % currentDrill().steps.length;
      fallbackTimer = window.setTimeout(step, 60000 / bpm);
    };
    fallbackTimer = window.setTimeout(step, 60000 / bpm);
  }

  async function start() {
    if (playing) return;
    const token = ++runToken;
    playing = true;
    nextStep = 1 % currentDrill().steps.length;
    paintStep(0);
    paintControlState();

    if (!ctx) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (AudioCtor) {
        try { ctx = new AudioCtor(); } catch { ctx = null; }
      }
    }
    const audio = ctx;
    if (!audio) {
      startFallback(token);
      return;
    }
    try {
      await audio.resume();
    } catch {
      // Some browsers wait for the first tap. The scheduler still tries.
    }
    if (!playing || token !== runToken) return;
    if (audio.state !== 'running') {
      startFallback(token);
      return;
    }
    const firstAt = audio.currentTime + 0.05;
    if (store.getSoundOn()) playClick(audio, firstAt, true);
    nextTime = firstAt + 60 / bpm;
    scheduleAudio(token);
  }

  function stopPlayback() {
    runToken += 1;
    playing = false;
    nextStep = 0;
    window.clearTimeout(schedulerId);
    schedulerId = 0;
    window.clearTimeout(fallbackTimer);
    fallbackTimer = 0;
    visualTimers.forEach((id) => window.clearTimeout(id));
    visualTimers.clear();
    if (ctx) {
      const old = ctx;
      ctx = null;
      if (typeof old.close === 'function') old.close().catch(() => {});
    }
    paintControlState();
    paintStep(0);
  }

  function onStart() {
    if (playing) return;
    start();
  }

  function onStop() {
    stopPlayback();
  }

  function onDrillClick(event) {
    const button = event.target instanceof Element ? event.target.closest('[data-fi-drill]') : null;
    if (!button || !drillList.contains(button)) return;
    const index = FINGER_INDEPENDENCE_DRILLS.findIndex((item) => item.id === button.dataset.fiDrill);
    if (index < 0 || index === selectedIndex) return;
    if (playing) stopPlayback();
    selectedIndex = index;
    stepIndex = 0;
    paintDrill();
  }

  function onSpeed() {
    setBpm(Number(speedInput.value), true);
  }

  function onMinus() {
    setBpm(bpm - FINGER_INDEPENDENCE_BPM.step, true);
  }

  function onPlus() {
    setBpm(bpm + FINGER_INDEPENDENCE_BPM.step, true);
  }

  function onLeftHandedChange(event) {
    if (event && event.type === 'loud:left-handed' && event.detail && typeof event.detail.leftHanded === 'boolean') {
      leftHanded = event.detail.leftHanded;
      handedNoteEl.textContent = handedNoteText(leftHanded);
      paintStep(stepIndex);
      return;
    }
    paintLeftHanded();
  }

  function onStorage(event) {
    if (event.key !== null && event.key !== 'loud.leftHanded.v1') return;
    paintLeftHanded();
  }

  drillList.addEventListener('click', onDrillClick);
  startBtn.addEventListener('click', onStart);
  stopBtn.addEventListener('click', onStop);
  speedInput.addEventListener('input', onSpeed);
  speedInput.addEventListener('change', onSpeed);
  minusBtn.addEventListener('click', onMinus);
  plusBtn.addEventListener('click', onPlus);
  window.addEventListener('loud:left-handed', onLeftHandedChange);
  window.addEventListener('storage', onStorage);

  setBpm(bpm, false);
  updateHint();
  paintDrill();
  paintControlState();

  return () => {
    runToken += 1;
    playing = false;
    window.clearTimeout(schedulerId);
    schedulerId = 0;
    window.clearTimeout(fallbackTimer);
    fallbackTimer = 0;
    visualTimers.forEach((id) => window.clearTimeout(id));
    visualTimers.clear();
    if (ctx) {
      const old = ctx;
      ctx = null;
      if (typeof old.close === 'function') old.close().catch(() => {});
    }
    drillList.removeEventListener('click', onDrillClick);
    startBtn.removeEventListener('click', onStart);
    stopBtn.removeEventListener('click', onStop);
    speedInput.removeEventListener('input', onSpeed);
    speedInput.removeEventListener('change', onSpeed);
    minusBtn.removeEventListener('click', onMinus);
    plusBtn.removeEventListener('click', onPlus);
    window.removeEventListener('loud:left-handed', onLeftHandedChange);
    window.removeEventListener('storage', onStorage);
  };
}
