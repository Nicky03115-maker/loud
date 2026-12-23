// Strum Pattern Trainer (#/learn/strum, #/strum): four patterns, easy to hard.
// One row of arrows with beats 1 2 3 4 and "and" marks, fixed-pitch metronome clicks,
// a four-beat count-in, and a status line in plain words.
// Saves only tempo and last pattern in the existing loud.metronome.v1 key.

import { getSong } from '../song-data.js';
import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { playClick } from '../metronome.js';
import {
  STRUM_TRAINER_BPM,
  STRUM_TRAINER_COUNT_IN,
  STRUM_TRAINER_PATTERNS,
  strumTrainerBeatInfo
} from '../strum-trainer-patterns.js';

function clampBpm(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return STRUM_TRAINER_BPM.default;
  const stepped = Math.round(number / STRUM_TRAINER_BPM.step) * STRUM_TRAINER_BPM.step;
  return Math.min(STRUM_TRAINER_BPM.max, Math.max(STRUM_TRAINER_BPM.min, stepped));
}

function arrowMarkup(stroke, slot, beat, isAnd) {
  const glyph = stroke === 'up' ? '↑' : '↓';
  return `<span class="st-arrow st-arrow-${stroke}" data-strum-trainer-arrow data-slot="${slot}" data-stroke="${stroke}" data-beat="${beat}" data-and="${isAnd ? 'true' : 'false'}" aria-hidden="true">${glyph}</span>`;
}

function arrowsMarkup(pattern) {
  return [1, 2, 3, 4].map((beat, index) => {
    const onSlot = index * 2;
    const andSlot = onSlot + 1;
    const onStroke = pattern.slots[onSlot];
    const andStroke = pattern.slots[andSlot];
    const onMarkup = onStroke
      ? arrowMarkup(onStroke, onSlot, beat, false)
      : '<span class="st-beat-empty" aria-hidden="true"></span>';
    const andMarkup = andStroke
      ? `<span class="st-and-label" aria-hidden="true">and</span>${arrowMarkup(andStroke, andSlot, beat, true)}`
      : '';
    return `
      <div class="st-beat-column" data-strum-trainer-beat-col="${beat}">
        <span class="st-beat-number" data-strum-trainer-beat="${beat}" aria-hidden="true">${beat}</span>
        <div class="st-beat-slot">${onMarkup}</div>
        <div class="st-and-slot">${andMarkup}</div>
      </div>`;
  }).join('');
}

function patternAriaText(pattern) {
  return pattern.slots.map((stroke, slot) => {
    if (!stroke) return null;
    const info = strumTrainerBeatInfo(slot);
    const word = stroke === 'up' ? 'up' : 'down';
    return `beat ${info.beat}${info.isAnd ? ' and' : ''}: ${word}`;
  }).filter(Boolean).join(', ');
}

function patternListMarkup(selectedIndex) {
  return STRUM_TRAINER_PATTERNS.map((pattern, index) => `
    <button type="button" class="st-pattern-btn${index === selectedIndex ? ' is-active' : ''}" data-strum-trainer-pick="${index}" data-pattern-id="${esc(pattern.id)}" aria-pressed="${index === selectedIndex ? 'true' : 'false'}">
      <span class="st-pick-num" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
      <span class="st-pick-copy">
        <strong class="st-pick-name">${esc(pattern.name)}</strong>
        <span class="st-pick-meta">${esc(pattern.level)} · ${esc(pattern.strokes.join(', '))}</span>
      </span>
    </button>`).join('');
}

function countDotsMarkup() {
  return Array.from({ length: STRUM_TRAINER_COUNT_IN }, (_, index) => (
    `<span class="st-countin-dot" data-strum-trainer-count-dot="${index + 1}" aria-hidden="true">${index + 1}</span>`
  )).join('');
}

function songsMarkup(pattern) {
  const songs = pattern.songs.map((id) => getSong(id)).filter(Boolean);
  if (!songs.length) return '<p class="st-empty">No song links here yet.</p>';
  return songs.map((song) => `
    <a class="st-song-link" href="#/songs/${encodeURIComponent(song.id)}" data-strum-trainer-song="${esc(song.id)}">
      <strong class="st-song-title">${esc(song.title)}</strong>
      <span class="st-song-artist">${esc(song.artist)}</span>
    </a>`).join('');
}

function initialPatternIndex(savedId) {
  const index = STRUM_TRAINER_PATTERNS.findIndex((pattern) => pattern.id === savedId);
  return index >= 0 ? index : 0;
}

export function renderStrumTrainer(view) {
  const saved = store.getStrumTrainerSettings();
  let selectedIndex = initialPatternIndex(saved && saved.strumPattern ? saved.strumPattern : '');
  let bpm = clampBpm(saved && saved.bpm !== undefined ? saved.bpm : STRUM_TRAINER_BPM.default);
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
  const visualTimers = new Set();

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('bolt')} No guitar needed</span>`)}
    <div class="st-page" data-strum-trainer-page>
      <header class="page-head st-head">
        <p class="eyebrow">Strum Pattern Trainer</p>
        <h1 class="page-title">Strum in <span class="hero-hot">time.</span></h1>
        <p class="page-lede">Pick one pattern. Watch the arrows light on the beat. Start slow, then raise the tempo in steps of 5. No guitar needed.</p>
      </header>

      <p class="st-handed-line" data-strum-trainer-handed-line>
        <span class="st-handed-icon" aria-hidden="true">${icon('info')}</span>
        <span>Both hands strum the same way. The arrows are not mirrored. Left-handed and right-handed players follow the same arrows.</span>
      </p>

      <section class="sheet st-pattern-card" aria-labelledby="st-pattern-title">
        <div class="section-head st-section-head">
          <div>
            <p class="eyebrow">Step 1 · Pick a pattern</p>
            <h2 id="st-pattern-title">Four patterns, easy to hard</h2>
          </div>
          <span class="tag tag-ghost">${STRUM_TRAINER_PATTERNS.length} patterns</span>
        </div>
        <p class="section-copy">Start at the top. Pick a new pattern when you are ready.</p>
        <div class="st-pattern-list" data-strum-trainer-patterns role="group" aria-label="Strum patterns">
          ${patternListMarkup(selectedIndex)}
        </div>
      </section>

      <section class="sheet st-stage" data-strum-trainer-stage data-phase="idle" data-bpm="${bpm}" data-pattern="${esc(STRUM_TRAINER_PATTERNS[selectedIndex].id)}" data-countin-on="${countInOn ? 'true' : 'false'}" aria-labelledby="st-current-name">
        <div class="section-head st-section-head">
          <div>
            <p class="eyebrow" data-strum-trainer-position>Pattern ${selectedIndex + 1} of ${STRUM_TRAINER_PATTERNS.length} · ${esc(STRUM_TRAINER_PATTERNS[selectedIndex].level)}</p>
            <h2 id="st-current-name" data-strum-trainer-name>${esc(STRUM_TRAINER_PATTERNS[selectedIndex].name)}</h2>
          </div>
          <span class="tag tag-ghost" data-strum-trainer-arrow-count></span>
        </div>

        <div class="st-board">
          <div class="st-countin" data-strum-trainer-countin>
            <span class="st-countin-label">Count in</span>
            <span class="st-countin-dots" data-strum-trainer-countin-dots>${countDotsMarkup()}</span>
          </div>
          <div class="st-arrows" data-strum-trainer-arrows data-handed="same" role="img" aria-label=""></div>
        </div>

        <p class="st-status" data-strum-trainer-status data-strum-status role="status" aria-live="polite">Ready. Tap Start.</p>

        <div class="st-actions">
          <button type="button" class="btn btn-primary st-start" data-strum-trainer-start data-strum-start aria-label="Start the strum pattern">Start</button>
          <button type="button" class="btn btn-secondary st-stop" data-strum-trainer-stop data-strum-stop aria-label="Stop the strum pattern" aria-disabled="true">Stop</button>
        </div>

        <div class="st-controls">
          <div class="st-tempo">
            <span class="eyebrow">Tempo</span>
            <div class="st-tempo-row">
              <button type="button" class="st-step-btn" data-strum-trainer-minus aria-label="Slower, 5 BPM less">−</button>
              <span class="st-bpm-readout" role="status" aria-live="polite"><strong data-strum-trainer-bpm>${bpm}</strong> BPM</span>
              <button type="button" class="st-step-btn" data-strum-trainer-plus aria-label="Faster, 5 BPM more">+</button>
            </div>
            <label class="st-speed">
              <input class="range" type="range" min="${STRUM_TRAINER_BPM.min}" max="${STRUM_TRAINER_BPM.max}" step="${STRUM_TRAINER_BPM.step}" value="${bpm}" data-strum-trainer-speed aria-label="Tempo, ${STRUM_TRAINER_BPM.min} to ${STRUM_TRAINER_BPM.max} beats per minute">
              <span class="range-ends" aria-hidden="true"><span>${STRUM_TRAINER_BPM.min} · Slow</span><span>${STRUM_TRAINER_BPM.max} · Fast</span></span>
            </label>
          </div>

          <label class="switch-row st-countin-switch" for="st-countin-toggle">
            <span class="switch-copy">
              <span class="switch-title">Four-beat count-in</span>
              <span class="switch-sub">Four clicks before the pattern starts.</span>
            </span>
            <input id="st-countin-toggle" type="checkbox" role="switch" data-strum-trainer-countin-toggle checked>
            <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
          </label>
        </div>
        <p class="fineprint st-hint" data-strum-trainer-hint></p>
      </section>

      <section class="sheet st-tips-card" aria-labelledby="st-tips-title">
        <div class="section-head st-section-head">
          <div>
            <p class="eyebrow">Tips</p>
            <h2 id="st-tips-title">Three short tips</h2>
          </div>
          <span class="tag tag-ghost">3 tips</span>
        </div>
        <ul class="st-tips" data-strum-trainer-tips></ul>
      </section>

      <section class="sheet st-songs-card" aria-labelledby="st-songs-title">
        <div class="section-head st-section-head">
          <div>
            <p class="eyebrow">Songs that fit</p>
            <h2 id="st-songs-title">Try it with a song</h2>
          </div>
          <span class="tag tag-ghost" data-strum-trainer-song-count></span>
        </div>
        <div class="st-songs" data-strum-trainer-songs></div>
        <p class="fineprint">Each link opens the song page. Chords only.</p>
      </section>
    </div>`;

  const stage = view.querySelector('[data-strum-trainer-stage]');
  const positionEl = view.querySelector('[data-strum-trainer-position]');
  const nameEl = view.querySelector('[data-strum-trainer-name]');
  const arrowCountEl = view.querySelector('[data-strum-trainer-arrow-count]');
  const arrowsEl = view.querySelector('[data-strum-trainer-arrows]');
  const countWrap = view.querySelector('[data-strum-trainer-countin]');
  const countDots = Array.from(view.querySelectorAll('[data-strum-trainer-count-dot]'));
  const statusEl = view.querySelector('[data-strum-trainer-status]');
  const startBtn = view.querySelector('[data-strum-trainer-start]');
  const stopBtn = view.querySelector('[data-strum-trainer-stop]');
  const speedInput = view.querySelector('[data-strum-trainer-speed]');
  const bpmEl = view.querySelector('[data-strum-trainer-bpm]');
  const minusBtn = view.querySelector('[data-strum-trainer-minus]');
  const plusBtn = view.querySelector('[data-strum-trainer-plus]');
  const countInInput = view.querySelector('[data-strum-trainer-countin-toggle]');
  const hintEl = view.querySelector('[data-strum-trainer-hint]');
  const tipsEl = view.querySelector('[data-strum-trainer-tips]');
  const songsEl = view.querySelector('[data-strum-trainer-songs]');
  const songCountEl = view.querySelector('[data-strum-trainer-song-count]');
  const listEl = view.querySelector('[data-strum-trainer-patterns]');
  const pickButtons = Array.from(view.querySelectorAll('[data-strum-trainer-pick]'));
  let arrowEls = [];
  let beatEls = [];

  function currentPattern() {
    return STRUM_TRAINER_PATTERNS[selectedIndex] || STRUM_TRAINER_PATTERNS[0];
  }

  function saveTrainerSettings() {
    store.setStrumTrainerSettings({ strumPattern: currentPattern().id, bpm });
  }

  function updateHint() {
    hintEl.textContent = store.getSoundOn()
      ? 'The click is the fixed-pitch metronome click. Its pitch stays the same at every speed.'
      : 'Sound is off in Me. The arrows still light up on the beat.';
  }

  function paintPicked() {
    pickButtons.forEach((button) => {
      const on = Number(button.dataset.strumTrainerPick) === selectedIndex;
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
    arrowEls.forEach((el) => el.classList.remove('is-active', 'is-done'));
    beatEls.forEach((el) => el.classList.remove('is-active'));
    activeSlot = -1;
    delete stage.dataset.activeSlot;
    delete stage.dataset.activeBeat;
    delete stage.dataset.activeStroke;
  }

  function clearCountIn() {
    countDots.forEach((dot) => dot.classList.remove('is-active'));
    delete stage.dataset.countinBeat;
  }

  function paintCountIn(beat) {
    countDots.forEach((dot) => {
      dot.classList.toggle('is-active', Number(dot.dataset.strumTrainerCountDot) === beat);
    });
    stage.dataset.countinBeat = String(beat);
    stage.dataset.phase = 'countin';
    statusEl.textContent = `Count in, beat ${beat}`;
  }

  function paintArrow(slotIndex) {
    const pattern = currentPattern();
    const stroke = pattern.slots[slotIndex];
    if (!stroke) return;
    const info = strumTrainerBeatInfo(slotIndex);
    arrowEls.forEach((el) => {
      const elSlot = Number(el.dataset.slot);
      el.classList.toggle('is-active', elSlot === slotIndex);
      el.classList.toggle('is-done', elSlot < slotIndex);
    });
    beatEls.forEach((el) => {
      el.classList.toggle('is-active', Number(el.dataset.strumTrainerBeat) === info.beat);
    });
    countDots.forEach((dot) => dot.classList.remove('is-active'));
    activeSlot = slotIndex;
    stage.dataset.phase = 'playing';
    stage.dataset.activeSlot = String(slotIndex);
    stage.dataset.activeBeat = String(info.beat);
    stage.dataset.activeStroke = stroke;
    statusEl.textContent = `${stroke === 'up' ? 'Up' : 'Down'}, beat ${info.beat}${info.isAnd ? ' and' : ''}`;
  }

  function setBpm(value, persist = true) {
    bpm = clampBpm(value);
    speedInput.value = String(bpm);
    const fill = ((bpm - STRUM_TRAINER_BPM.min) / (STRUM_TRAINER_BPM.max - STRUM_TRAINER_BPM.min)) * 100;
    speedInput.style.setProperty('--fill', `${fill}%`);
    speedInput.setAttribute('aria-valuetext', `${bpm} beats per minute`);
    bpmEl.textContent = String(bpm);
    stage.dataset.bpm = String(bpm);
    if (persist) saveTrainerSettings();
  }

  function renderPattern(index, persist = false) {
    selectedIndex = Math.max(0, Math.min(STRUM_TRAINER_PATTERNS.length - 1, Number(index) || 0));
    const pattern = currentPattern();
    clearActive();
    clearCountIn();
    stage.dataset.pattern = pattern.id;
    stage.dataset.arrowTotal = String(pattern.strokes.length);
    nameEl.textContent = pattern.name;
    positionEl.textContent = `Pattern ${selectedIndex + 1} of ${STRUM_TRAINER_PATTERNS.length} · ${pattern.level}`;
    arrowCountEl.textContent = `${pattern.strokes.length} arrows`;
    arrowsEl.innerHTML = arrowsMarkup(pattern);
    arrowsEl.dataset.handed = 'same';
    arrowsEl.setAttribute('aria-label', `${pattern.name}. ${patternAriaText(pattern)}.`);
    arrowsEl.classList.toggle('has-no-and', !pattern.slots.some((stroke, slotIndex) => slotIndex % 2 === 1 && stroke));
    arrowEls = Array.from(arrowsEl.querySelectorAll('[data-strum-trainer-arrow]'));
    beatEls = Array.from(arrowsEl.querySelectorAll('[data-strum-trainer-beat]'));
    tipsEl.innerHTML = pattern.tips.map((tip) => `<li>${esc(tip)}</li>`).join('');
    songsEl.innerHTML = songsMarkup(pattern);
    const songLinks = Array.from(songsEl.querySelectorAll('[data-strum-trainer-song]'));
    songCountEl.textContent = `${songLinks.length} ${songLinks.length === 1 ? 'song' : 'songs'}`;
    paintPicked();
    paintControlState();
    updateHint();
    statusEl.textContent = 'Ready. Tap Start.';
    delete stage.dataset.activeSlot;
    delete stage.dataset.activeBeat;
    delete stage.dataset.activeStroke;
    if (persist) saveTrainerSettings();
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
        if (countBeat > STRUM_TRAINER_COUNT_IN) {
          phase = 'play';
          slot = 0;
        }
        nextTime += 60 / bpm;
      } else {
        const pattern = currentPattern();
        const index = slot;
        const when = nextTime;
        const isBeat = index % 2 === 0;
        if (isBeat && store.getSoundOn()) playClick(ctx, when, index === 0);
        if (pattern.slots[index]) scheduleVisual(() => paintArrow(index), when, token);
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
        if (countBeat > STRUM_TRAINER_COUNT_IN) {
          phase = 'play';
          slot = 0;
        }
      } else {
        const pattern = currentPattern();
        const index = slot;
        if (pattern.slots[index]) paintArrow(index);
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
    statusEl.textContent = phase === 'countin' ? 'Count in, beat 1' : 'Playing. Follow the arrows.';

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
    setBpm(bpm - STRUM_TRAINER_BPM.step, true);
  }

  function onPlus() {
    setBpm(bpm + STRUM_TRAINER_BPM.step, true);
  }

  function onCountIn() {
    countInOn = Boolean(countInInput.checked);
    stage.dataset.countinOn = countInOn ? 'true' : 'false';
    countWrap.classList.toggle('is-off', !countInOn);
    if (playing) stopPlayback('Stopped. Tap Start to try again.');
  }

  function onPick(event) {
    const button = event.target && event.target.closest ? event.target.closest('[data-strum-trainer-pick]') : null;
    if (!button || !listEl.contains(button)) return;
    const index = Number(button.dataset.strumTrainerPick);
    if (!Number.isFinite(index)) return;
    if (index === selectedIndex) {
      saveTrainerSettings();
      return;
    }
    if (playing) stopPlayback('Stopped. Tap Start to try again.');
    renderPattern(index, true);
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
  renderPattern(selectedIndex, false);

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
