// Strumming helper: pick a pattern, watch the arrows, and play along.
// Uses the shared metronome tempo, the shared tap tempo and the shared click.
// No guitar and no microphone are needed.

import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { playClick } from '../metronome.js';
import { setupTapTempo } from '../tap-tempo.js';
import {
  STRUM_HELPER_BPM,
  STRUM_HELPER_PATTERNS,
  beatInfo
} from '../strumming-patterns.js';

// Pattern choice stays in memory for this visit only. It is never saved.
let visitPatternId = STRUM_HELPER_PATTERNS[0].id;

function pad(number) {
  return String(number).padStart(2, '0');
}

function clampBpm(value) {
  const number = Math.round(Number(value));
  if (!Number.isFinite(number)) return STRUM_HELPER_BPM.default;
  return Math.min(STRUM_HELPER_BPM.max, Math.max(STRUM_HELPER_BPM.min, number));
}

function arrowMarkup(stroke) {
  if (stroke === 'up') {
    return `<span class="strum-arrow strum-arrow-up" data-arrow="up" aria-hidden="true"><svg class="strum-arrow-svg" viewBox="0 0 24 32" focusable="false"><path d="M9.5 29 L12.5 12" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M12.5 3.5 L5.5 15 L19.5 15 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg></span>`;
  }
  return `<span class="strum-arrow strum-arrow-down" data-arrow="down" aria-hidden="true"><svg class="strum-arrow-svg" viewBox="0 0 24 32" focusable="false"><path d="M14 3 L11.5 19" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/><path d="M4.5 17 L11.5 29 L18.5 17 Z" fill="currentColor"/></svg></span>`;
}

function legendMarkup() {
  return `
    <span class="strum-legend-item">${arrowMarkup('down')} down</span>
    <span class="strum-legend-item">${arrowMarkup('up')} up</span>
    <span class="strum-legend-item"><span class="strum-rest-mark" aria-hidden="true">·</span> rest</span>`;
}

function patternListMarkup(selectedIndex) {
  return STRUM_HELPER_PATTERNS.map((pattern, index) => `
    <button type="button" class="strum-pick${index === selectedIndex ? ' is-active' : ''}" data-strum-pick="${index}" data-pattern-id="${esc(pattern.id)}" aria-pressed="${index === selectedIndex ? 'true' : 'false'}">
      <span class="strum-pick-num" aria-hidden="true">${pad(index + 1)}</span>
      <span class="strum-pick-copy">
        <strong class="strum-pick-name">${esc(pattern.name)}</strong>
        <span class="strum-pick-where">${esc(pattern.where)}</span>
      </span>
    </button>`).join('');
}

function arrowsMarkup(pattern) {
  return pattern.strokes.map((stroke, index) => {
    const content = stroke === 'rest'
      ? '<span class="strum-rest-mark" aria-hidden="true">·</span>'
      : arrowMarkup(stroke);
    return `
      <span class="strum-cell is-${stroke}" data-strum-step="${index}" data-stroke="${stroke}">
        ${content}
      </span>`;
  }).join('');
}

function beatLabelsMarkup(pattern) {
  return pattern.strokes.map((_, index) => {
    const info = beatInfo(pattern, index);
    return `<span class="strum-beat-label${info.isBeat ? ' is-beat' : ''}" data-strum-label="${index}" data-beat="${info.beat}">${info.isBeat ? info.beat : 'and'}</span>`;
  }).join('');
}

function patternAriaText(pattern) {
  return pattern.strokes.map((stroke, index) => {
    const info = beatInfo(pattern, index);
    const place = info.isBeat ? `${info.beat}` : 'and';
    return `beat ${place}: ${stroke === 'rest' ? 'rest' : stroke}`;
  }).join(', ');
}

function strumCount(pattern) {
  return pattern.strokes.filter((stroke) => stroke !== 'rest').length;
}

function initialBpmFrom(options) {
  const raw = options && options.bpm !== undefined && options.bpm !== null && options.bpm !== ''
    ? Number(options.bpm)
    : NaN;
  if (Number.isFinite(raw) && raw > 0) return { bpm: clampBpm(raw), fromUrl: true };
  return { bpm: store.getMetronomeBpm(), fromUrl: false };
}

export function renderStrumming(view, options = {}) {
  let selectedIndex = STRUM_HELPER_PATTERNS.findIndex((pattern) => pattern.id === visitPatternId);
  if (selectedIndex < 0) selectedIndex = 0;
  const startTempo = initialBpmFrom(options);
  let bpm = startTempo.bpm;
  const leftHanded = store.getLeftHanded();
  const handed = leftHanded ? 'left' : 'right';

  let playing = false;
  let ctx = null;
  let schedulerId = 0;
  let fallbackTimer = 0;
  let runToken = 0;
  let nextTime = 0;
  let stepIndex = 0;
  let activeStep = -1;
  let arrowEls = [];
  let labelEls = [];
  const visualTimers = new Set();

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('bolt')} No guitar needed</span>`)}
    <header class="page-head strum-head">
      <p class="eyebrow">Strumming helper</p>
      <h1 class="page-title">Strum on the <span class="hero-hot">beat.</span></h1>
      <p class="page-lede">Pick a pattern and watch the arrows. Filled arrows are down. Open arrows are up. No guitar or microphone needed.</p>
    </header>

    ${leftHanded ? `
    <p class="strum-lefty-note" data-strum-lefty-note>
      <span class="strum-lefty-icon" aria-hidden="true">${icon('info')}</span>
      <span>Left-handed view. The arrows are mirrored for your left hand.</span>
    </p>` : ''}

    <section class="sheet strum-stage" data-strum-stage data-phase="idle" data-bpm="${bpm}" data-handed="${handed}" aria-labelledby="strum-current-name">
      <div class="section-head strum-stage-head">
        <div>
          <p class="eyebrow" data-strum-position>Pattern ${selectedIndex + 1} of ${STRUM_HELPER_PATTERNS.length}</p>
          <h2 id="strum-current-name" data-strum-name></h2>
        </div>
        <span class="tag tag-ghost" data-strum-count-label></span>
      </div>
      <p class="strum-where" data-strum-where></p>

      <div class="strum-board">
        <p class="strum-beat-line" data-strum-beat-count>Count: 1 and 2 and 3 and 4</p>
        <div class="strum-graphic" data-strum-graphic data-handed="${handed}" role="img" aria-label="">
          <div class="strum-arrows" data-strum-arrows data-handed="${handed}" aria-hidden="true"></div>
          <div class="strum-beats" data-strum-beats aria-hidden="true"></div>
        </div>
        <div class="strum-legend" aria-hidden="true">${legendMarkup()}</div>
      </div>

      <p class="strum-status" data-strum-status role="status" aria-live="polite">Ready. Tap Start.</p>
      <div class="strum-actions">
        <button type="button" class="btn btn-primary strum-start" data-strum-start data-strum-play aria-label="Start the strum pattern">Start</button>
        <button type="button" class="btn btn-secondary strum-stop" data-strum-stop aria-label="Stop the strum pattern">Stop</button>
      </div>

      <div class="strum-controls">
        <label class="strum-speed">
          <span class="strum-control-head">
            <span class="eyebrow">Tempo</span>
            <strong><span data-strum-bpm>${bpm}</span> BPM</strong>
          </span>
          <input class="range" type="range" min="${STRUM_HELPER_BPM.min}" max="${STRUM_HELPER_BPM.max}" step="1" value="${bpm}" data-strum-speed aria-label="Tempo, ${STRUM_HELPER_BPM.min} to ${STRUM_HELPER_BPM.max} beats per minute">
          <span class="range-ends" aria-hidden="true"><span>${STRUM_HELPER_BPM.min} · Slow</span><span>${STRUM_HELPER_BPM.max} · Fast</span></span>
        </label>
        <div class="strum-tap-box" data-tap-tempo>
          <div class="strum-tap-row">
            <button type="button" class="btn btn-secondary strum-tap" data-tap-pad aria-label="Tap tempo: tap in time to set the tempo">Tap tempo</button>
            <button type="button" class="btn btn-ghost strum-tap-reset" data-tap-reset aria-label="Clear tap tempo taps">Reset taps</button>
          </div>
          <p class="strum-tap-readout" data-tap-status aria-live="polite">Tap in time with the song.</p>
        </div>
      </div>
      <p class="fineprint strum-hint" data-strum-hint></p>
    </section>

    <section class="sheet strum-pick-card" aria-labelledby="strum-pick-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Pattern list</p>
          <h2 id="strum-pick-title">Pick a pattern</h2>
        </div>
        <span class="tag tag-ghost">${STRUM_HELPER_PATTERNS.length} patterns</span>
      </div>
      <p class="section-copy">Start at the top. Pick a pattern and it stays for this visit.</p>
      <div class="strum-list" data-strum-list role="group" aria-label="Strumming patterns">
        ${patternListMarkup(selectedIndex)}
      </div>
    </section>`;

  const stage = view.querySelector('[data-strum-stage]');
  const positionEl = view.querySelector('[data-strum-position]');
  const nameEl = view.querySelector('[data-strum-name]');
  const countLabelEl = view.querySelector('[data-strum-count-label]');
  const whereEl = view.querySelector('[data-strum-where]');
  const graphicEl = view.querySelector('[data-strum-graphic]');
  const arrowsEl = view.querySelector('[data-strum-arrows]');
  const beatsEl = view.querySelector('[data-strum-beats]');
  const statusEl = view.querySelector('[data-strum-status]');
  const startBtn = view.querySelector('[data-strum-start]');
  const stopBtn = view.querySelector('[data-strum-stop]');
  const speedInput = view.querySelector('[data-strum-speed]');
  const bpmEl = view.querySelector('[data-strum-bpm]');
  const hintEl = view.querySelector('[data-strum-hint]');
  const listEl = view.querySelector('[data-strum-list]');
  const pickButtons = Array.from(view.querySelectorAll('[data-strum-pick]'));

  function currentPattern() {
    return STRUM_HELPER_PATTERNS[selectedIndex] || STRUM_HELPER_PATTERNS[0];
  }

  function paintPicked() {
    pickButtons.forEach((button) => {
      const on = Number(button.dataset.strumPick) === selectedIndex;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function clearActiveStep() {
    arrowEls.forEach((el) => el.classList.remove('is-active'));
    labelEls.forEach((el) => el.classList.remove('is-active'));
    activeStep = -1;
    delete stage.dataset.activeStep;
    delete stage.dataset.activeBeat;
  }

  function paintStep(step) {
    if (activeStep >= 0) {
      if (arrowEls[activeStep]) arrowEls[activeStep].classList.remove('is-active');
      if (labelEls[activeStep]) labelEls[activeStep].classList.remove('is-active');
    }
    activeStep = step;
    const pattern = currentPattern();
    const info = beatInfo(pattern, step);
    if (arrowEls[step]) arrowEls[step].classList.add('is-active');
    if (labelEls[step]) labelEls[step].classList.add('is-active');
    stage.dataset.activeStep = String(step);
    stage.dataset.activeBeat = String(info.beat);
  }

  function paintControlState() {
    stage.dataset.phase = playing ? 'playing' : 'idle';
    startBtn.setAttribute('aria-disabled', playing ? 'true' : 'false');
    stopBtn.setAttribute('aria-disabled', playing ? 'false' : 'true');
    startBtn.classList.toggle('is-running', playing);
    stopBtn.classList.toggle('is-ready', playing);
  }

  function setBpm(value, persist = true) {
    bpm = clampBpm(value);
    speedInput.value = String(bpm);
    const fill = ((bpm - STRUM_HELPER_BPM.min) / (STRUM_HELPER_BPM.max - STRUM_HELPER_BPM.min)) * 100;
    speedInput.style.setProperty('--fill', `${fill}%`);
    speedInput.setAttribute('aria-valuetext', `${bpm} beats per minute`);
    bpmEl.textContent = String(bpm);
    stage.dataset.bpm = String(bpm);
    if (persist) store.setMetronomeBpm(bpm);
  }

  function updateHint() {
    hintEl.textContent = store.getSoundOn()
      ? 'The click uses the metronome sound. The arrows move at the same tempo as the metronome.'
      : 'Sound is off in Me. The arrows still move at the same tempo as the metronome.';
  }

  function renderPattern(index) {
    selectedIndex = Math.max(0, Math.min(STRUM_HELPER_PATTERNS.length - 1, Number(index) || 0));
    const pattern = currentPattern();
    visitPatternId = pattern.id;
    clearActiveStep();
    stage.dataset.pattern = pattern.id;
    stage.dataset.steps = String(pattern.strokes.length);
    stage.dataset.stepsPerBeat = String(pattern.stepsPerBeat);
    nameEl.textContent = pattern.name;
    positionEl.textContent = `Pattern ${selectedIndex + 1} of ${STRUM_HELPER_PATTERNS.length}`;
    countLabelEl.textContent = `${strumCount(pattern)} strums`;
    whereEl.textContent = pattern.where;

    arrowsEl.style.setProperty('--steps', String(pattern.strokes.length));
    beatsEl.style.setProperty('--steps', String(pattern.strokes.length));
    graphicEl.classList.toggle('is-dense', pattern.strokes.length >= 12);
    graphicEl.classList.toggle('is-ultra', pattern.strokes.length >= 16);
    graphicEl.setAttribute('aria-label', `${pattern.name}. ${patternAriaText(pattern)}.`);
    arrowsEl.innerHTML = arrowsMarkup(pattern);
    beatsEl.innerHTML = beatLabelsMarkup(pattern);
    arrowEls = Array.from(arrowsEl.querySelectorAll('[data-strum-step]'));
    labelEls = Array.from(beatsEl.querySelectorAll('[data-strum-label]'));

    paintPicked();
    paintControlState();
    updateHint();
    stage.dataset.phase = 'idle';
    statusEl.textContent = 'Ready. Tap Start.';
  }

  function scheduleVisual(fn, when) {
    if (!ctx) return;
    const delay = Math.max(0, (when - ctx.currentTime) * 1000);
    const id = window.setTimeout(() => {
      visualTimers.delete(id);
      if (playing) fn();
    }, delay);
    visualTimers.add(id);
  }

  function schedule() {
    if (!playing || !ctx) return;
    const horizon = ctx.currentTime + 0.14;
    let guard = 0;
    while (nextTime < horizon && guard < 64) {
      guard += 1;
      const pattern = currentPattern();
      const total = pattern.strokes.length;
      const step = stepIndex % total;
      const when = nextTime;
      const onBeat = step % pattern.stepsPerBeat === 0;
      if (store.getSoundOn() && onBeat) playClick(ctx, when, step === 0);
      scheduleVisual(() => paintStep(step), when);
      nextTime += 60 / bpm / pattern.stepsPerBeat;
      stepIndex = (step + 1) % total;
    }
    schedulerId = window.setTimeout(schedule, 25);
  }

  function startFallback(token) {
    const pattern = currentPattern();
    paintStep(0);
    stepIndex = pattern.strokes.length > 1 ? 1 : 0;
    const tick = () => {
      if (!playing || token !== runToken) return;
      const nextPattern = currentPattern();
      const total = nextPattern.strokes.length;
      const step = stepIndex % total;
      paintStep(step);
      stepIndex = (step + 1) % total;
      fallbackTimer = window.setTimeout(tick, 60000 / bpm / nextPattern.stepsPerBeat);
    };
    fallbackTimer = window.setTimeout(tick, 60000 / bpm / pattern.stepsPerBeat);
  }

  async function start() {
    if (playing) return;
    const token = ++runToken;
    playing = true;
    stepIndex = 0;
    clearActiveStep();
    paintControlState();
    statusEl.textContent = 'Playing. Follow the arrows.';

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
      // Some browsers wait for the first click. The scheduler still tries.
    }
    if (!playing || token !== runToken) return;
    if (audio.state !== 'running') {
      startFallback(token);
      return;
    }
    const pattern = currentPattern();
    const total = pattern.strokes.length;
    const firstWhen = audio.currentTime + 0.03;
    if (store.getSoundOn() && pattern.strokes[0] !== 'rest') playClick(audio, firstWhen, true);
    paintStep(0);
    stepIndex = total > 1 ? 1 : 0;
    nextTime = firstWhen + 60 / bpm / pattern.stepsPerBeat;
    schedule();
  }

  function stopPlayback(message) {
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
    clearActiveStep();
    stepIndex = 0;
    paintControlState();
    stage.dataset.phase = 'idle';
    statusEl.textContent = message || 'Stopped. Tap Start to try again.';
  }

  function onStart() {
    if (playing) return;
    start();
  }

  function onStop() {
    if (!playing) {
      statusEl.textContent = 'Stopped. Tap Start to try again.';
      return;
    }
    stopPlayback('Stopped. Tap Start to try again.');
  }

  function onSpeed() {
    setBpm(speedInput.value);
  }

  function onPick(event) {
    const button = event.target && event.target.closest ? event.target.closest('[data-strum-pick]') : null;
    if (!button || !listEl.contains(button)) return;
    const index = Number(button.dataset.strumPick);
    if (!Number.isFinite(index) || index === selectedIndex) return;
    if (playing) stopPlayback('Stopped. Tap Start to try again.');
    renderPattern(index);
  }

  const cleanupTap = setupTapTempo(view, {
    onBpm: (nextBpm) => {
      setBpm(nextBpm);
    }
  });

  startBtn.addEventListener('click', onStart);
  stopBtn.addEventListener('click', onStop);
  speedInput.addEventListener('input', onSpeed);
  listEl.addEventListener('click', onPick);

  setBpm(startTempo.bpm, startTempo.fromUrl);
  renderPattern(selectedIndex);

  return () => {
    stopPlayback('Stopped.');
    cleanupTap();
    startBtn.removeEventListener('click', onStart);
    stopBtn.removeEventListener('click', onStop);
    speedInput.removeEventListener('input', onSpeed);
    listEl.removeEventListener('click', onPick);
  };
}
