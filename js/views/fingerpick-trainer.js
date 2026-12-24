// Fingerpicking Pattern Trainer (#/learn/fingerpick, #/fingerpick):
// three patterns, easy to hard. Steps show finger names and beat numbers,
// with fixed-pitch metronome clicks, a four-beat count-in, and a plain status line.
// Saves only tempo in the existing loud.metronome.v1 key through store.setMetronomeBpm.

import { getSong } from '../song-data.js';
import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { playClick } from '../metronome.js';
import {
  FINGERPICK_TRAINER_BPM,
  FINGERPICK_TRAINER_COUNT_IN,
  FINGERPICK_TRAINER_PATTERNS,
  fingerpickTrainerBeatInfo,
  fingerpickTrainerFingerWord,
  fingerpickTrainerStringName
} from '../fingerpick-trainer-patterns.js';

function clampBpm(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return FINGERPICK_TRAINER_BPM.default;
  const stepped = Math.round(number / FINGERPICK_TRAINER_BPM.step) * FINGERPICK_TRAINER_BPM.step;
  return Math.min(FINGERPICK_TRAINER_BPM.max, Math.max(FINGERPICK_TRAINER_BPM.min, stepped));
}

function patternListMarkup(selectedIndex) {
  return FINGERPICK_TRAINER_PATTERNS.map((pattern, index) => `
    <button type="button" class="fp-pattern-btn${index === selectedIndex ? ' is-active' : ''}" data-fp-pick="${index}" data-pattern-id="${esc(pattern.id)}" aria-pressed="${index === selectedIndex ? 'true' : 'false'}">
      <span class="fp-pick-num" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
      <span class="fp-pick-copy">
        <strong class="fp-pick-name">${esc(pattern.name)}</strong>
        <span class="fp-pick-meta">${esc(pattern.level)} · ${pattern.steps.length} steps · ${esc(pattern.steps.map((step) => step.finger).join(', '))}</span>
      </span>
    </button>`).join('');
}

function stepsMarkup(pattern) {
  return pattern.steps.map((step, index) => {
    const info = fingerpickTrainerBeatInfo(step.slot);
    const beatText = info.isAnd ? `${info.beat}&` : String(info.beat);
    return `
      <span class="fp-step" data-fp-step data-step-index="${index}" data-slot="${step.slot}" data-finger="${esc(step.finger)}" data-string="${esc(step.string)}" data-beat="${info.beat}" data-and="${info.isAnd ? 'true' : 'false'}" aria-hidden="true">
        <span class="fp-step-beat">${beatText}</span>
        <span class="fp-step-finger">${esc(step.finger)}</span>
        <span class="fp-step-string">${esc(step.string)}</span>
      </span>`;
  }).join('');
}

function patternAriaText(pattern) {
  return pattern.steps.map((step, index) => {
    const info = fingerpickTrainerBeatInfo(step.slot);
    return `step ${index + 1}, beat ${info.beat}${info.isAnd ? ' and' : ''}: ${fingerpickTrainerFingerWord(step.finger)} on string ${step.string}, ${fingerpickTrainerStringName(step.string)}`;
  }).join('; ');
}

function countDotsMarkup() {
  return Array.from({ length: FINGERPICK_TRAINER_COUNT_IN }, (_, index) => (
    `<span class="fp-countin-dot" data-fp-count-dot="${index + 1}" aria-hidden="true">${index + 1}</span>`
  )).join('');
}

function songsMarkup(pattern) {
  const rows = pattern.songs.map((entry) => {
    const song = getSong(entry.id);
    if (!song) return '';
    return `
      <a class="fp-song-link" href="#/songs/${encodeURIComponent(song.id)}" data-fp-song="${esc(song.id)}" data-fp-song-style="${esc(entry.style)}">
        <strong class="fp-song-title">${esc(song.title)}</strong>
        <span class="fp-song-meta">${esc(song.artist)} · ${esc(entry.style)}</span>
      </a>`;
  }).filter(Boolean);
  return rows.length ? rows.join('') : '<p class="fp-empty">No song links here yet.</p>';
}

export function renderFingerpickTrainer(view) {
  const savedBpm = store.getMetronomeBpm();
  let selectedIndex = 0;
  let bpm = clampBpm(savedBpm !== undefined ? savedBpm : FINGERPICK_TRAINER_BPM.default);
  let countInOn = true;
  let playing = false;
  let phase = 'idle';
  let ctx = null;
  let schedulerId = 0;
  let fallbackTimer = 0;
  let runToken = 0;
  let nextTime = 0;
  let countBeat = 1;
  let slot = 0;
  let activeSlot = -1;
  let activeStep = -1;
  let stepIndexBySlot = new Array(8).fill(-1);
  const visualTimers = new Set();

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('bolt')} No guitar needed</span>`)}
    <div class="fp-page" data-fingerpick-trainer-page>
      <header class="page-head fp-head">
        <p class="eyebrow">Fingerpicking Pattern Trainer</p>
        <h1 class="page-title">Pick with your <span class="hero-hot">fingers.</span></h1>
        <p class="page-lede">Pick one pattern. Watch each step light on the beat. Start slow, then raise the tempo in steps of 5. No guitar needed.</p>
      </header>

      <p class="fp-handed-line" data-fp-handed-line>
        <span class="fp-handed-icon" aria-hidden="true">${icon('info')}</span>
        <span>This is your picking hand pattern. Left-handed mode does not change the order. Right-handed and left-handed players follow the same steps.</span>
      </p>

      <section class="sheet fp-pattern-card" aria-labelledby="fp-pattern-title">
        <div class="section-head fp-section-head">
          <div>
            <p class="eyebrow">Step 1 · Pick a pattern</p>
            <h2 id="fp-pattern-title">Three patterns, easy to hard</h2>
          </div>
          <span class="tag tag-ghost">${FINGERPICK_TRAINER_PATTERNS.length} patterns</span>
        </div>
        <p class="section-copy">Start at the top. Pick a new pattern when you are ready.</p>
        <div class="fp-pattern-list" data-fp-patterns role="group" aria-label="Fingerpicking patterns">
          ${patternListMarkup(selectedIndex)}
        </div>
      </section>

      <section class="sheet fp-stage" data-fp-stage data-phase="idle" data-bpm="${bpm}" data-pattern="${esc(FINGERPICK_TRAINER_PATTERNS[selectedIndex].id)}" data-countin-on="${countInOn ? 'true' : 'false'}" aria-labelledby="fp-current-name">
        <div class="section-head fp-section-head">
          <div>
            <p class="eyebrow" data-fp-position>Pattern ${selectedIndex + 1} of ${FINGERPICK_TRAINER_PATTERNS.length} · ${esc(FINGERPICK_TRAINER_PATTERNS[selectedIndex].level)}</p>
            <h2 id="fp-current-name" data-fp-name>${esc(FINGERPICK_TRAINER_PATTERNS[selectedIndex].name)}</h2>
          </div>
          <span class="tag tag-ghost" data-fp-step-count></span>
        </div>

        <p class="fp-pattern-line" data-fp-summary>${esc(FINGERPICK_TRAINER_PATTERNS[selectedIndex].summary)}</p>

        <div class="fp-board">
          <div class="fp-countin" data-fp-countin>
            <span class="fp-countin-label">Count in</span>
            <span class="fp-countin-dots" data-fp-countin-dots>${countDotsMarkup()}</span>
          </div>
          <div class="fp-steps" data-fp-steps data-handed="same" role="img" aria-label=""></div>
          <p class="fp-legend" aria-hidden="true">
            <span><strong>T</strong> thumb</span>
            <span><strong>1</strong> index</span>
            <span><strong>6</strong> low E</span>
            <span><strong>5</strong> A</span>
            <span><strong>3</strong> G</span>
            <span><strong>2</strong> B</span>
          </p>
        </div>

        <p class="fp-status" data-fp-status role="status" aria-live="polite">Ready. Tap Start.</p>

        <div class="fp-actions">
          <button type="button" class="btn btn-primary fp-start" data-fp-start aria-label="Start the picking pattern">Start</button>
          <button type="button" class="btn btn-secondary fp-stop" data-fp-stop aria-label="Stop the picking pattern" aria-disabled="true">Stop</button>
        </div>

        <div class="fp-controls">
          <div class="fp-tempo">
            <span class="eyebrow">Tempo</span>
            <div class="fp-tempo-row">
              <button type="button" class="fp-step-btn" data-fp-minus aria-label="Slower, 5 BPM less">−</button>
              <span class="fp-bpm-readout" role="status" aria-live="polite"><strong data-fp-bpm>${bpm}</strong> BPM</span>
              <button type="button" class="fp-step-btn" data-fp-plus aria-label="Faster, 5 BPM more">+</button>
            </div>
            <label class="fp-speed">
              <input class="range" type="range" min="${FINGERPICK_TRAINER_BPM.min}" max="${FINGERPICK_TRAINER_BPM.max}" step="${FINGERPICK_TRAINER_BPM.step}" value="${bpm}" data-fp-speed aria-label="Tempo, ${FINGERPICK_TRAINER_BPM.min} to ${FINGERPICK_TRAINER_BPM.max} beats per minute">
              <span class="range-ends" aria-hidden="true"><span>${FINGERPICK_TRAINER_BPM.min} · Slow</span><span>${FINGERPICK_TRAINER_BPM.max} · Fast</span></span>
            </label>
          </div>

          <label class="switch-row fp-countin-switch" for="fp-countin-toggle">
            <span class="switch-copy">
              <span class="switch-title">Four-beat count-in</span>
              <span class="switch-sub">Four clicks before the pattern starts.</span>
            </span>
            <input id="fp-countin-toggle" type="checkbox" role="switch" data-fp-countin-toggle checked>
            <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
          </label>
        </div>
        <p class="fineprint fp-hint" data-fp-hint></p>
      </section>

      <section class="sheet fp-tips-card" aria-labelledby="fp-tips-title">
        <div class="section-head fp-section-head">
          <div>
            <p class="eyebrow">Tips</p>
            <h2 id="fp-tips-title">Three short tips</h2>
          </div>
          <span class="tag tag-ghost">3 tips</span>
        </div>
        <ul class="fp-tips" data-fp-tips></ul>
      </section>

      <section class="sheet fp-songs-card" aria-labelledby="fp-songs-title">
        <div class="section-head fp-section-head">
          <div>
            <p class="eyebrow">Songs that fit</p>
            <h2 id="fp-songs-title">Try it with a song</h2>
          </div>
          <span class="tag tag-ghost" data-fp-song-count></span>
        </div>
        <div class="fp-songs" data-fp-songs></div>
        <p class="fineprint">Each link opens the song page. Chords only.</p>
      </section>
    </div>`;

  const stage = view.querySelector('[data-fp-stage]');
  const positionEl = view.querySelector('[data-fp-position]');
  const nameEl = view.querySelector('[data-fp-name]');
  const summaryEl = view.querySelector('[data-fp-summary]');
  const stepCountEl = view.querySelector('[data-fp-step-count]');
  const stepsEl = view.querySelector('[data-fp-steps]');
  const countWrap = view.querySelector('[data-fp-countin]');
  const countDots = Array.from(view.querySelectorAll('[data-fp-count-dot]'));
  const statusEl = view.querySelector('[data-fp-status]');
  const startBtn = view.querySelector('[data-fp-start]');
  const stopBtn = view.querySelector('[data-fp-stop]');
  const speedInput = view.querySelector('[data-fp-speed]');
  const bpmEl = view.querySelector('[data-fp-bpm]');
  const minusBtn = view.querySelector('[data-fp-minus]');
  const plusBtn = view.querySelector('[data-fp-plus]');
  const countInInput = view.querySelector('[data-fp-countin-toggle]');
  const hintEl = view.querySelector('[data-fp-hint]');
  const tipsEl = view.querySelector('[data-fp-tips]');
  const songsEl = view.querySelector('[data-fp-songs]');
  const songCountEl = view.querySelector('[data-fp-song-count]');
  const listEl = view.querySelector('[data-fp-patterns]');
  const pickButtons = Array.from(view.querySelectorAll('[data-fp-pick]'));
  let stepEls = [];

  function currentPattern() {
    return FINGERPICK_TRAINER_PATTERNS[selectedIndex] || FINGERPICK_TRAINER_PATTERNS[0];
  }

  function updateHint() {
    hintEl.textContent = store.getSoundOn()
      ? 'The click is the fixed-pitch metronome click. Its pitch stays the same at every speed.'
      : 'Sound is off in Me. The steps still light up on the beat.';
  }

  function paintPicked() {
    pickButtons.forEach((button) => {
      const on = Number(button.dataset.fpPick) === selectedIndex;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function paintControlState() {
    stage.dataset.phase = playing ? (phase === 'countin' ? 'countin' : 'playing') : 'idle';
    startBtn.setAttribute('aria-disabled', playing ? 'true' : 'false');
    stopBtn.setAttribute('aria-disabled', playing ? 'false' : 'true');
    startBtn.classList.toggle('is-running', playing);
    stopBtn.classList.toggle('is-ready', playing);
  }

  function clearActive() {
    stepEls.forEach((el) => el.classList.remove('is-active', 'is-done'));
    activeSlot = -1;
    activeStep = -1;
    delete stage.dataset.activeSlot;
    delete stage.dataset.activeBeat;
    delete stage.dataset.activeStep;
    delete stage.dataset.activeFinger;
    delete stage.dataset.activeString;
  }

  function clearCountIn() {
    countDots.forEach((dot) => dot.classList.remove('is-active'));
    delete stage.dataset.countinBeat;
  }

  function paintCountIn(beat) {
    countDots.forEach((dot) => {
      dot.classList.toggle('is-active', Number(dot.dataset.fpCountDot) === beat);
    });
    stage.dataset.countinBeat = String(beat);
    stage.dataset.phase = 'countin';
    statusEl.textContent = `Count in, beat ${beat}`;
  }

  function paintStep(stepIndex) {
    const pattern = currentPattern();
    const step = pattern.steps[stepIndex];
    if (!step) return;
    const info = fingerpickTrainerBeatInfo(step.slot);
    stepEls.forEach((el, index) => {
      el.classList.toggle('is-active', index === stepIndex);
      el.classList.toggle('is-done', index < stepIndex);
    });
    countDots.forEach((dot) => dot.classList.remove('is-active'));
    activeSlot = step.slot;
    activeStep = stepIndex;
    stage.dataset.phase = 'playing';
    stage.dataset.activeSlot = String(step.slot);
    stage.dataset.activeBeat = String(info.beat);
    stage.dataset.activeStep = String(stepIndex + 1);
    stage.dataset.activeFinger = step.finger;
    stage.dataset.activeString = step.string;
    statusEl.textContent = `Beat ${info.beat} of 4, step ${stepIndex + 1} of ${pattern.steps.length}`;
  }

  function paintRest(slotIndex, beat) {
    const pattern = currentPattern();
    stepEls.forEach((el, index) => {
      el.classList.remove('is-active');
      el.classList.toggle('is-done', pattern.steps[index].slot < slotIndex);
    });
    countDots.forEach((dot) => dot.classList.remove('is-active'));
    activeSlot = slotIndex;
    activeStep = -1;
    stage.dataset.phase = 'playing';
    stage.dataset.activeSlot = String(slotIndex);
    stage.dataset.activeBeat = String(beat);
    delete stage.dataset.activeStep;
    delete stage.dataset.activeFinger;
    delete stage.dataset.activeString;
  }

  function setBpm(value, persist = true) {
    bpm = clampBpm(value);
    speedInput.value = String(bpm);
    const fill = ((bpm - FINGERPICK_TRAINER_BPM.min) / (FINGERPICK_TRAINER_BPM.max - FINGERPICK_TRAINER_BPM.min)) * 100;
    speedInput.style.setProperty('--fill', `${fill}%`);
    speedInput.setAttribute('aria-valuetext', `${bpm} beats per minute`);
    bpmEl.textContent = String(bpm);
    stage.dataset.bpm = String(bpm);
    if (persist) store.setMetronomeBpm(bpm);
  }

  function renderPattern(index) {
    selectedIndex = Math.max(0, Math.min(FINGERPICK_TRAINER_PATTERNS.length - 1, Number(index) || 0));
    const pattern = currentPattern();
    clearActive();
    clearCountIn();
    stepIndexBySlot = new Array(8).fill(-1);
    pattern.steps.forEach((step, stepIndex) => {
      stepIndexBySlot[step.slot] = stepIndex;
    });
    stage.dataset.pattern = pattern.id;
    stage.dataset.stepTotal = String(pattern.steps.length);
    nameEl.textContent = pattern.name;
    positionEl.textContent = `Pattern ${selectedIndex + 1} of ${FINGERPICK_TRAINER_PATTERNS.length} · ${pattern.level}`;
    summaryEl.textContent = pattern.summary;
    stepCountEl.textContent = `${pattern.steps.length} steps`;
    stepsEl.innerHTML = stepsMarkup(pattern);
    stepsEl.style.setProperty('--fp-cols', String(pattern.steps.length));
    stepsEl.dataset.handed = 'same';
    stepsEl.setAttribute('aria-label', `${pattern.name}. ${patternAriaText(pattern)}.`);
    stepEls = Array.from(stepsEl.querySelectorAll('[data-fp-step]'));
    tipsEl.innerHTML = pattern.tips.map((tip) => `<li>${esc(tip)}</li>`).join('');
    songsEl.innerHTML = songsMarkup(pattern);
    const songLinks = Array.from(songsEl.querySelectorAll('[data-fp-song]'));
    songCountEl.textContent = `${songLinks.length} ${songLinks.length === 1 ? 'song' : 'songs'}`;
    countWrap.classList.toggle('is-off', !countInOn);
    paintPicked();
    paintControlState();
    updateHint();
    statusEl.textContent = 'Ready. Tap Start.';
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
      if (phase === 'countin') {
        const beat = countBeat;
        const when = nextTime;
        if (store.getSoundOn()) playClick(ctx, when, beat === 1);
        scheduleVisual(() => paintCountIn(beat), when, token);
        countBeat += 1;
        if (countBeat > FINGERPICK_TRAINER_COUNT_IN) {
          phase = 'play';
          slot = 0;
        }
        nextTime += 60 / bpm;
      } else {
        const index = slot;
        const when = nextTime;
        const isBeat = index % 2 === 0;
        const beat = Math.floor(index / 2) + 1;
        if (isBeat && store.getSoundOn()) playClick(ctx, when, index === 0);
        const stepIndex = stepIndexBySlot[index];
        if (stepIndex >= 0) scheduleVisual(() => paintStep(stepIndex), when, token);
        else scheduleVisual(() => paintRest(index, beat), when, token);
        slot = (index + 1) % 8;
        nextTime += 30 / bpm;
      }
    }
    schedulerId = window.setTimeout(() => scheduleAudio(token), 25);
  }

  function startFallback(token) {
    const step = () => {
      if (!playing || token !== runToken) return;
      let delay = 60000 / bpm;
      if (phase === 'countin') {
        const beat = countBeat;
        paintCountIn(beat);
        countBeat += 1;
        if (countBeat > FINGERPICK_TRAINER_COUNT_IN) {
          phase = 'play';
          slot = 0;
        }
      } else {
        const index = slot;
        const stepIndex = stepIndexBySlot[index];
        if (stepIndex >= 0) paintStep(stepIndex);
        else paintRest(index, Math.floor(index / 2) + 1);
        slot = (index + 1) % 8;
        delay = 30000 / bpm;
      }
      fallbackTimer = window.setTimeout(step, delay);
    };
    fallbackTimer = window.setTimeout(step, 20);
  }

  async function start() {
    if (playing) return;
    const token = ++runToken;
    playing = true;
    phase = countInOn ? 'countin' : 'play';
    countBeat = 1;
    slot = 0;
    clearActive();
    clearCountIn();
    paintControlState();
    statusEl.textContent = phase === 'countin' ? 'Count in, beat 1' : 'Playing. Follow the steps.';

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
    nextTime = audio.currentTime + 0.05;
    scheduleAudio(token);
  }

  function stopPlayback(message) {
    runToken += 1;
    playing = false;
    phase = 'idle';
    slot = 0;
    countBeat = 1;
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
    clearActive();
    clearCountIn();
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
    setBpm(speedInput.value, true);
  }

  function onMinus() {
    setBpm(bpm - FINGERPICK_TRAINER_BPM.step, true);
  }

  function onPlus() {
    setBpm(bpm + FINGERPICK_TRAINER_BPM.step, true);
  }

  function onCountIn() {
    countInOn = Boolean(countInInput.checked);
    stage.dataset.countinOn = countInOn ? 'true' : 'false';
    countWrap.classList.toggle('is-off', !countInOn);
    if (playing) stopPlayback('Stopped. Tap Start to try again.');
  }

  function onPick(event) {
    const button = event.target && event.target.closest ? event.target.closest('[data-fp-pick]') : null;
    if (!button || !listEl.contains(button)) return;
    const index = Number(button.dataset.fpPick);
    if (!Number.isFinite(index)) return;
    if (index === selectedIndex) return;
    if (playing) stopPlayback('Stopped. Tap Start to try again.');
    renderPattern(index);
  }

  startBtn.addEventListener('click', onStart);
  stopBtn.addEventListener('click', onStop);
  speedInput.addEventListener('input', onSpeed);
  speedInput.addEventListener('change', onSpeed);
  minusBtn.addEventListener('click', onMinus);
  plusBtn.addEventListener('click', onPlus);
  countInInput.addEventListener('change', onCountIn);
  listEl.addEventListener('click', onPick);

  setBpm(bpm, false);
  renderPattern(selectedIndex);

  return () => {
    stopPlayback('Stopped.');
    startBtn.removeEventListener('click', onStart);
    stopBtn.removeEventListener('click', onStop);
    speedInput.removeEventListener('input', onSpeed);
    speedInput.removeEventListener('change', onSpeed);
    minusBtn.removeEventListener('click', onMinus);
    plusBtn.removeEventListener('click', onPlus);
    countInInput.removeEventListener('change', onCountIn);
    listEl.removeEventListener('click', onPick);
  };
}
