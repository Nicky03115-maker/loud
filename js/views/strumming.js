// Strumming Patterns: pick a pattern, watch the arrows, and play along.
// Uses the shared metronome click. No guitar and no microphone are needed.

import { getSong } from '../song-data.js';
import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { playClick } from '../metronome.js';
import {
  COUNT_IN_BEATS,
  STRUM_BPM,
  STRUM_PATTERNS,
  beatInfo,
  patternAria,
  patternStrumCount,
  strokeSymbol
} from '../strumming-patterns.js';

const LEGEND = `
  <span><b>↓</b> down</span>
  <span><b>↑</b> up</span>
  <span><b>×</b> muted chug</span>
  <span><b>·</b> rest</span>`;

function pad(number) {
  return String(number).padStart(2, '0');
}

function patternListMarkup() {
  return STRUM_PATTERNS.map((pattern, index) => `
    <button type="button" class="strum-pick${index === 0 ? ' is-active' : ''}" data-strum-pick="${index}" aria-pressed="${index === 0 ? 'true' : 'false'}">
      <span class="strum-pick-num" aria-hidden="true">${pad(index + 1)}</span>
      <span class="strum-pick-copy">
        <strong class="strum-pick-name">${esc(pattern.name)}</strong>
        <span class="strum-pick-where">${esc(pattern.where)}</span>
      </span>
    </button>`).join('');
}

function arrowsMarkup(pattern) {
  return pattern.strokes.map((stroke, index) => {
    const pick = pattern.picks && pattern.picks[index]
      ? `<span class="strum-pick-string" aria-hidden="true">${esc(pattern.picks[index])}</span>`
      : '';
    return `
      <span class="strum-cell is-${stroke}" data-strum-step="${index}" data-stroke="${stroke}">
        <span class="strum-arrow" aria-hidden="true">${strokeSymbol(stroke)}</span>
        ${pick}
      </span>`;
  }).join('');
}

function beatLabelsMarkup(pattern) {
  return pattern.strokes.map((_, index) => {
    const info = beatInfo(pattern, index);
    return `<span class="strum-beat-label${info.isBeat ? ' is-beat' : ''}" data-strum-label="${index}">${info.isBeat ? info.beat : info.sub}</span>`;
  }).join('');
}

export function renderStrumming(view) {
  let selectedIndex = 0;
  let bpm = STRUM_BPM.default;
  let playing = false;
  let phase = 'idle';
  let ctx = null;
  let schedulerId = 0;
  let fallbackTimer = 0;
  let runToken = 0;
  let nextTime = 0;
  let countinLeft = 0;
  let stepIndex = 0;
  let activeStep = -1;
  let arrowEls = [];
  let labelEls = [];
  let tapTimes = [];
  const visualTimers = new Set();

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('bolt')} No guitar needed</span>`)}
    <header class="page-head strum-head">
      <p class="eyebrow">Strumming Patterns</p>
      <h1 class="page-title">Strum on the <span class="hero-hot">beat.</span></h1>
      <p class="page-lede">Pick a pattern and watch the arrows. Play along with the clicks. No guitar or microphone needed.</p>
    </header>

    <p class="strum-lefty-note">
      <span class="strum-lefty-icon" aria-hidden="true">${icon('info')}</span>
      <span>You strum with your left hand. Down means toward the floor.</span>
    </p>

    <section class="sheet strum-stage" data-strum-stage data-phase="idle" data-bpm="${STRUM_BPM.default}" aria-labelledby="strum-current-name">
      <div class="section-head strum-stage-head">
        <div>
          <p class="eyebrow" data-strum-position>Pattern 1 of ${STRUM_PATTERNS.length}</p>
          <h2 id="strum-current-name" data-strum-name></h2>
        </div>
        <span class="tag tag-ghost" data-strum-count-label></span>
      </div>
      <p class="strum-where" data-strum-where></p>

      <div class="strum-board">
        <div class="strum-countin" data-strum-countin>
          <span class="strum-countin-label" aria-hidden="true">Count in</span>
          <span class="strum-count-dots" aria-hidden="true">
            ${Array.from({ length: COUNT_IN_BEATS }, (_, index) => (
              `<span class="strum-count-dot" data-strum-count-dot="${index + 1}">${index + 1}</span>`
            )).join('')}
          </span>
        </div>
        <div class="strum-graphic" data-strum-graphic role="img" aria-label="">
          <div class="strum-arrows" data-strum-arrows aria-hidden="true"></div>
          <div class="strum-beats" data-strum-beats aria-hidden="true"></div>
        </div>
        <div class="strum-legend" aria-hidden="true">${LEGEND}</div>
      </div>

      <p class="strum-status" data-strum-status role="status" aria-live="polite">Ready. Tap Play to start.</p>
      <button type="button" class="btn btn-primary btn-block strum-play" data-strum-play aria-pressed="false">
        <span class="toggle-icon toggle-play" aria-hidden="true"></span> Play
      </button>

      <div class="strum-controls">
        <label class="strum-speed">
          <span class="strum-control-head">
            <span class="eyebrow">Speed</span>
            <strong><span data-strum-bpm>${STRUM_BPM.default}</span> BPM</strong>
          </span>
          <input class="range" type="range" min="${STRUM_BPM.min}" max="${STRUM_BPM.max}" step="1" value="${STRUM_BPM.default}" data-strum-speed aria-label="Speed, ${STRUM_BPM.min} to ${STRUM_BPM.max} beats per minute">
          <span class="range-ends" aria-hidden="true"><span>${STRUM_BPM.min} · Slow</span><span>${STRUM_BPM.max} · Fast</span></span>
        </label>
        <div class="strum-tap-row">
          <button type="button" class="btn btn-secondary strum-tap" data-strum-tap>Tap tempo</button>
          <span class="strum-tap-readout" data-strum-tap-readout aria-live="polite">Tap 3 or 4 times</span>
        </div>
      </div>
      <p class="fineprint strum-hint" data-strum-hint></p>
    </section>

    <section class="sheet strum-songs-card" aria-labelledby="strum-songs-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Try it on a song</p>
          <h2 id="strum-songs-title">Use it on a real song.</h2>
        </div>
      </div>
      <div class="strum-song-links" data-strum-songs></div>
      <p class="fineprint">Tap a song to open it. Use the back arrow to come back here.</p>
    </section>

    <section class="sheet strum-pick-card" aria-labelledby="strum-pick-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Pattern list</p>
          <h2 id="strum-pick-title">Pick a pattern</h2>
        </div>
        <span class="tag tag-ghost">${STRUM_PATTERNS.length} patterns</span>
      </div>
      <p class="section-copy">Start at the top. They get a little harder as you go down.</p>
      <div class="strum-list" data-strum-list role="group" aria-label="Strumming patterns">
        ${patternListMarkup()}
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
  const countDots = Array.from(view.querySelectorAll('[data-strum-count-dot]'));
  const statusEl = view.querySelector('[data-strum-status]');
  const playBtn = view.querySelector('[data-strum-play]');
  const speedInput = view.querySelector('[data-strum-speed]');
  const bpmEl = view.querySelector('[data-strum-bpm]');
  const tapBtn = view.querySelector('[data-strum-tap]');
  const tapReadout = view.querySelector('[data-strum-tap-readout]');
  const hintEl = view.querySelector('[data-strum-hint]');
  const songsEl = view.querySelector('[data-strum-songs]');
  const listEl = view.querySelector('[data-strum-list]');
  const pickButtons = Array.from(view.querySelectorAll('[data-strum-pick]'));

  function currentPattern() {
    return STRUM_PATTERNS[selectedIndex] || STRUM_PATTERNS[0];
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
  }

  function paintStep(step) {
    if (activeStep >= 0) {
      if (arrowEls[activeStep]) arrowEls[activeStep].classList.remove('is-active');
      if (labelEls[activeStep]) labelEls[activeStep].classList.remove('is-active');
    }
    activeStep = step;
    if (arrowEls[step]) arrowEls[step].classList.add('is-active');
    if (labelEls[step]) labelEls[step].classList.add('is-active');
    stage.dataset.activeStep = String(step);
  }

  function clearCountDots() {
    countDots.forEach((dot) => dot.classList.remove('is-on'));
  }

  function paintCountinBeat(count) {
    if (!playing || stage.dataset.phase !== 'countin') return;
    countDots.forEach((dot, index) => dot.classList.toggle('is-on', index < count));
    stage.dataset.countin = String(count);
    statusEl.textContent = `Count in: ${count} of ${COUNT_IN_BEATS}`;
  }

  function enterPlayingUi() {
    if (!playing) return;
    phase = 'playing';
    stage.dataset.phase = 'playing';
    delete stage.dataset.countin;
    clearCountDots();
    statusEl.textContent = 'Playing. Follow the arrows.';
  }

  function paintPlayingUi() {
    playBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    playBtn.classList.toggle('btn-primary', !playing);
    playBtn.classList.toggle('btn-stop', playing);
    playBtn.innerHTML = playing
      ? '<span class="toggle-icon" aria-hidden="true"><span></span><span></span></span> Stop'
      : '<span class="toggle-icon toggle-play" aria-hidden="true"></span> Play';
  }

  function setBpm(value) {
    const number = Math.round(Number(value));
    const safe = Number.isFinite(number) ? number : STRUM_BPM.default;
    bpm = Math.min(STRUM_BPM.max, Math.max(STRUM_BPM.min, safe));
    speedInput.value = String(bpm);
    const fill = ((bpm - STRUM_BPM.min) / (STRUM_BPM.max - STRUM_BPM.min)) * 100;
    speedInput.style.setProperty('--fill', `${fill}%`);
    speedInput.setAttribute('aria-valuetext', `${bpm} beats per minute`);
    bpmEl.textContent = String(bpm);
    stage.dataset.bpm = String(bpm);
  }

  function updateHint() {
    const pattern = currentPattern();
    const bits = [];
    if (pattern.picks) bits.push('Pick strings 6, 4, 3, 2, 1, 2, 3, 4 in this order.');
    bits.push(store.getSoundOn()
      ? 'Count in: 4 louder clicks, then the pattern starts.'
      : 'Sound is off in Me. The arrows still move, but the clicks are off.');
    hintEl.textContent = bits.join(' ');
  }

  function renderPattern(index) {
    selectedIndex = Math.max(0, Math.min(STRUM_PATTERNS.length - 1, Number(index) || 0));
    const pattern = currentPattern();
    clearActiveStep();
    clearCountDots();
    stage.dataset.phase = 'idle';
    delete stage.dataset.countin;
    stage.dataset.pattern = pattern.id;
    stage.dataset.steps = String(pattern.strokes.length);
    stage.dataset.stepsPerBeat = String(pattern.stepsPerBeat);
    playBtn.setAttribute('aria-label', `Play ${pattern.name}`);

    nameEl.textContent = pattern.name;
    positionEl.textContent = `Pattern ${selectedIndex + 1} of ${STRUM_PATTERNS.length}`;
    countLabelEl.textContent = `${patternStrumCount(pattern)} ${pattern.id === 'arpeggio' ? 'picks' : 'strums'}`;
    whereEl.textContent = pattern.where;

    arrowsEl.style.setProperty('--steps', String(pattern.strokes.length));
    beatsEl.style.setProperty('--steps', String(pattern.strokes.length));
    graphicEl.classList.toggle('is-dense', pattern.strokes.length >= 12);
    graphicEl.classList.toggle('is-ultra', pattern.strokes.length >= 16);
    graphicEl.setAttribute('aria-label', `${pattern.name}. ${patternAria(pattern)}.`);
    arrowsEl.innerHTML = arrowsMarkup(pattern);
    beatsEl.innerHTML = beatLabelsMarkup(pattern);
    arrowEls = Array.from(arrowsEl.querySelectorAll('[data-strum-step]'));
    labelEls = Array.from(beatsEl.querySelectorAll('[data-strum-label]'));

    songsEl.innerHTML = pattern.songs.map((songId) => {
      const song = getSong(songId);
      if (!song) return '';
      return `
        <a class="strum-song-link" href="#/songs/${encodeURIComponent(song.id)}">
          <strong class="strum-song-title">${esc(song.title)}</strong>
          <span class="strum-song-artist">${esc(song.artist)}</span>
        </a>`;
    }).join('');

    paintPicked();
    paintPlayingUi();
    updateHint();
    statusEl.textContent = 'Ready. Tap Play to start.';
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
      if (phase === 'countin') {
        const count = COUNT_IN_BEATS - countinLeft + 1;
        const when = nextTime;
        if (store.getSoundOn()) playClick(ctx, when, true);
        scheduleVisual(() => paintCountinBeat(count), when);
        nextTime += 60 / bpm;
        countinLeft -= 1;
        if (countinLeft === 0) {
          phase = 'playing';
          scheduleVisual(enterPlayingUi, nextTime);
        }
      } else {
        const pattern = currentPattern();
        const total = pattern.strokes.length;
        const step = stepIndex % total;
        const when = nextTime;
        if (step % pattern.stepsPerBeat === 0 && store.getSoundOn()) playClick(ctx, when, false);
        scheduleVisual(() => paintStep(step), when);
        nextTime += 60 / bpm / pattern.stepsPerBeat;
        stepIndex = (stepIndex + 1) % total;
      }
    }
    schedulerId = window.setTimeout(schedule, 25);
  }

  function startFallback(token) {
    clearCountDots();
    let count = 1;
    const beatMs = () => 60000 / bpm;
    const countStep = () => {
      if (!playing || token !== runToken) return;
      paintCountinBeat(count);
      if (count < COUNT_IN_BEATS) {
        count += 1;
        fallbackTimer = window.setTimeout(countStep, beatMs());
        return;
      }
      fallbackTimer = window.setTimeout(() => {
        if (!playing || token !== runToken) return;
        enterPlayingUi();
        stepIndex = 0;
        const patternStep = () => {
          if (!playing || token !== runToken) return;
          const pattern = currentPattern();
          const step = stepIndex % pattern.strokes.length;
          paintStep(step);
          stepIndex = (stepIndex + 1) % pattern.strokes.length;
          fallbackTimer = window.setTimeout(patternStep, beatMs() / pattern.stepsPerBeat);
        };
        patternStep();
      }, beatMs());
    };
    countStep();
  }

  async function start() {
    if (playing) return;
    const token = ++runToken;
    playing = true;
    phase = 'countin';
    stepIndex = 0;
    countinLeft = COUNT_IN_BEATS;
    clearActiveStep();
    clearCountDots();
    stage.dataset.phase = 'countin';
    stage.dataset.countin = '0';
    paintPlayingUi();
    statusEl.textContent = `Get ready. Count in: ${COUNT_IN_BEATS} clicks.`;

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
    nextTime = audio.currentTime + 0.08;
    schedule();
  }

  function stopPlayback(message) {
    runToken += 1;
    playing = false;
    phase = 'idle';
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
    clearCountDots();
    stage.dataset.phase = 'idle';
    delete stage.dataset.countin;
    paintPlayingUi();
    statusEl.textContent = message || 'Stopped. Tap Play to try again.';
  }

  function onPlay() {
    if (playing) stopPlayback();
    else start();
  }

  function onSpeed() {
    tapTimes = [];
    tapReadout.textContent = 'Tap 3 or 4 times';
    setBpm(speedInput.value);
  }

  function onTap() {
    const now = performance.now();
    if (tapTimes.length && now - tapTimes[tapTimes.length - 1] > 2200) tapTimes = [];
    tapTimes.push(now);
    if (tapTimes.length > 6) tapTimes.shift();
    if (tapTimes.length < 2) {
      tapReadout.textContent = 'Tap again on the next beat.';
      return;
    }
    let total = 0;
    for (let i = 1; i < tapTimes.length; i += 1) total += tapTimes[i] - tapTimes[i - 1];
    const raw = 60000 / (total / (tapTimes.length - 1));
    if (raw > STRUM_BPM.max) {
      setBpm(STRUM_BPM.max);
      tapReadout.textContent = `Too slow. Set to ${STRUM_BPM.max} BPM.`;
      return;
    }
    if (raw < STRUM_BPM.min) {
      setBpm(STRUM_BPM.min);
      tapReadout.textContent = `Too fast. Set to ${STRUM_BPM.min} BPM.`;
      return;
    }
    const next = Math.round(raw);
    setBpm(next);
    tapReadout.textContent = `${next} BPM`;
  }

  function onPick(event) {
    const button = event.target && event.target.closest ? event.target.closest('[data-strum-pick]') : null;
    if (!button || !listEl.contains(button)) return;
    const index = Number(button.dataset.strumPick);
    if (!Number.isFinite(index) || index === selectedIndex) return;
    if (playing) stopPlayback('Ready. Tap Play to start.');
    renderPattern(index);
    if (stage && typeof stage.scrollIntoView === 'function') {
      const reduce = typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      stage.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  }

  playBtn.addEventListener('click', onPlay);
  speedInput.addEventListener('input', onSpeed);
  tapBtn.addEventListener('click', onTap);
  listEl.addEventListener('click', onPick);

  setBpm(STRUM_BPM.default);
  renderPattern(0);

  return () => {
    stopPlayback('Stopped.');
    playBtn.removeEventListener('click', onPlay);
    speedInput.removeEventListener('input', onSpeed);
    tapBtn.removeEventListener('click', onTap);
    listEl.removeEventListener('click', onPick);
  };
}
