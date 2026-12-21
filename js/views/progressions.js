// Rock Progressions: pick a famous chord loop, see the chords, and play along.
// Uses the shared metronome click. No guitar and no microphone are needed.

import { getSong } from '../song-data.js';
import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { playClick } from '../metronome.js';
import { drumGuideFor, scheduleDrumBeat } from '../drum-beat.js';
import { chordDiagram } from '../diagrams.js';
import { trainerChordByName } from '../chord-trainer.js';
import {
  COUNT_IN_BEATS,
  STRUM_PATTERNS,
  strokeSymbol
} from '../strumming-patterns.js';
import {
  PROG_BEATS,
  PROG_BPM,
  PROG_COUNT_IN,
  PROG_PATTERN_IDS,
  PROGRESSIONS
} from '../rock-progressions.js';

const PROG_PATTERNS = PROG_PATTERN_IDS
  .map((id) => STRUM_PATTERNS.find((pattern) => pattern.id === id))
  .filter(Boolean);

function pad(number) {
  return String(number).padStart(2, '0');
}

function progressionListMarkup() {
  return PROGRESSIONS.map((progression, index) => `
    <button type="button" class="prog-pick${index === 0 ? ' is-active' : ''}" data-prog-pick="${index}" aria-pressed="${index === 0 ? 'true' : 'false'}">
      <span class="prog-pick-num" aria-hidden="true">${pad(index + 1)}</span>
      <span class="prog-pick-copy">
        <span class="prog-pick-top">
          <strong class="prog-pick-name">${esc(progression.name)}</strong>
          <span class="prog-pick-chords">${esc(progression.chords.join(' · '))}</span>
        </span>
        <span class="prog-pick-note">${esc(progression.note)}</span>
      </span>
    </button>`).join('');
}

function patternListMarkup() {
  return PROG_PATTERNS.map((pattern, index) => `
    <button type="button" class="prog-pattern${index === 0 ? ' is-active' : ''}" data-prog-pattern="${index}" aria-pressed="${index === 0 ? 'true' : 'false'}">
      <span class="prog-pattern-name">${esc(pattern.name)}</span>
      <span class="prog-pattern-code" aria-hidden="true">${pattern.strokes.map(strokeSymbol).join('')}</span>
    </button>`).join('');
}

function arrowsMarkup(pattern) {
  return pattern.strokes.map((stroke, index) => `
    <span class="prog-arrow${stroke === 'rest' ? ' is-rest' : ''}" data-prog-arrow="${index}" data-stroke="${stroke}" aria-hidden="true">${strokeSymbol(stroke)}</span>`).join('');
}

function chordShapeFor(name) {
  const quick = trainerChordByName(name);
  return quick && quick.name === name && quick.diagram ? quick.diagram : null;
}

function chordsMarkup(progression) {
  return progression.chords.map((name, index) => {
    const shape = chordShapeFor(name);
    const diagram = shape ? chordDiagram(shape) : '';
    return `
      <article class="prog-chord" data-prog-chord="${index}" data-chord="${esc(name)}" aria-label="Chord ${index + 1}: ${esc(name)}">
        <strong class="prog-chord-name" data-prog-chord-name>${esc(name)}</strong>
        <div class="prog-diagram" data-prog-diagram>${diagram}</div>
      </article>`;
  }).join('');
}

function songsMarkup(progression) {
  const songs = progression.songs.map((id) => getSong(id)).filter(Boolean);
  if (!songs.length) return '';
  return `
    <p class="eyebrow">Songs that use this</p>
    <div class="prog-song-links">
      ${songs.map((song) => `
        <a class="prog-song-link" href="#/songs/${encodeURIComponent(song.id)}" data-prog-song="${esc(song.id)}">
          <strong class="prog-song-title">${esc(song.title)}</strong>
          <span class="prog-song-artist">${esc(song.artist)}</span>
        </a>`).join('')}
    </div>`;
}

function leftyNoteMarkup() {
  const leftHanded = store.getLeftHanded();
  const message = leftHanded
    ? 'You play left-handed. The chord diagrams are mirrored for you.'
    : 'You play right-handed. The chord diagrams are shown the right-handed way. Change this in Me.';
  return `
    <p class="prog-lefty-note" data-prog-lefty-note>
      <span class="prog-lefty-icon" aria-hidden="true">${icon('info')}</span>
      <span>${message}</span>
    </p>`;
}

function beatsMarkup() {
  return Array.from({ length: PROG_BEATS }, (_, index) => {
    const beat = index + 1;
    return `<span class="prog-beat" data-prog-beat="${beat}" aria-label="Beat ${beat}">${beat}</span>`;
  }).join('');
}

export function renderProgressions(view) {
  let selectedProgression = 0;
  let selectedPattern = 0;
  let bpm = PROG_BPM.default;
  let clickOn = true;
  let drumOn = store.getDrumBeatOn();
  let playing = false;
  let phase = 'idle';
  let ctx = null;
  let schedulerId = 0;
  let fallbackTimer = 0;
  let runToken = 0;
  let nextTime = 0;
  let countinLeft = 0;
  let globalStep = 0;
  let chordCards = [];
  let arrowEls = [];
  const visualTimers = new Set();

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('bolt')} No guitar needed</span>`)}
    <div class="prog-page" data-prog-page>
      <header class="page-head prog-head">
        <p class="eyebrow">Rock Progressions</p>
        <h1 class="page-title">Play real <span class="hero-hot">chord loops.</span></h1>
        <p class="page-lede">Pick a famous progression and play along. One chord per bar. Four clicks count you in. No guitar or microphone needed.</p>
      </header>

      ${leftyNoteMarkup()}

      <section class="sheet prog-stage" data-prog-stage data-phase="idle" data-bpm="${PROG_BPM.default}" data-progression="${PROGRESSIONS[0].id}" aria-labelledby="prog-current-name">
        <div class="section-head prog-stage-head">
          <div>
            <p class="eyebrow" data-prog-position>Progression 1 of ${PROGRESSIONS.length}</p>
            <h2 id="prog-current-name" data-prog-name></h2>
          </div>
          <span class="tag tag-ghost" data-prog-chords-label></span>
        </div>
        <p class="prog-note" data-prog-note></p>

        <div class="prog-board">
          <div class="prog-countin" data-prog-countin>
            <span class="prog-countin-label" aria-hidden="true">Count in</span>
            <span class="prog-count-dots" aria-hidden="true">
              ${Array.from({ length: PROG_COUNT_IN }, (_, index) => (
                `<span class="prog-count-dot" data-prog-count-dot="${index + 1}">${index + 1}</span>`
              )).join('')}
            </span>
          </div>

          <div class="prog-chords" data-prog-chords></div>

          <div class="prog-beat-row">
            <span class="prog-beat-label" aria-hidden="true">Beats</span>
            <div class="prog-beats" data-prog-beats role="group" aria-label="Beats in the bar">
              ${beatsMarkup()}
            </div>
          </div>

          <div class="prog-follow" data-prog-follow hidden>
            <div class="prog-follow-head">
              <span class="prog-follow-tag">
                <span class="eyebrow">Now</span>
                <strong data-prog-follow-chord></strong>
              </span>
              <span class="prog-follow-copy" data-prog-follow-copy></span>
            </div>
            <div class="prog-arrows" data-prog-arrows aria-hidden="true"></div>
          </div>
        </div>

        <p class="prog-status" data-prog-status role="status" aria-live="polite">Ready. Tap Play to start.</p>
        <button type="button" class="btn btn-primary btn-block prog-play" data-prog-play aria-pressed="false">
          <span class="toggle-icon toggle-play" aria-hidden="true"></span> Play
        </button>

        <div class="prog-controls">
          <label class="prog-speed">
            <span class="prog-control-head">
              <span class="eyebrow">Speed</span>
              <strong><span data-prog-bpm>${PROG_BPM.default}</span> BPM</strong>
            </span>
            <input class="range" type="range" min="${PROG_BPM.min}" max="${PROG_BPM.max}" step="1" value="${PROG_BPM.default}" data-prog-speed aria-label="Speed, ${PROG_BPM.min} to ${PROG_BPM.max} beats per minute">
            <span class="range-ends" aria-hidden="true"><span>${PROG_BPM.min} · Slow</span><span>${PROG_BPM.max} · Fast</span></span>
          </label>
          <div class="drum-controls prog-drum-controls" data-prog-audio-controls>
            <label class="switch-row drum-switch-row" for="prog-click-switch">
              <span class="switch-copy">
                <span class="switch-title">Metronome click</span>
                <span class="switch-sub">Click on each beat. Count-in stays click only.</span>
              </span>
              <input id="prog-click-switch" type="checkbox" role="switch" data-prog-click checked>
              <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
            </label>
            <label class="switch-row drum-switch-row" for="prog-drum-switch">
              <span class="switch-copy">
                <span class="switch-title">Drum beat</span>
                <span class="switch-sub">A built-in rock beat. Starts after the count-in.</span>
              </span>
              <input id="prog-drum-switch" type="checkbox" role="switch" data-prog-drums${drumOn ? ' checked' : ''}>
              <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
            </label>
            <p class="drum-guide" data-prog-drum-guide>${esc(drumGuideFor('4/4'))}</p>
          </div>
        </div>
        <p class="fineprint prog-hint" data-prog-hint></p>
        <div class="prog-songs" data-prog-songs hidden></div>
      </section>

      <section class="sheet prog-pattern-card" aria-labelledby="prog-pattern-title">
        <div class="section-head">
          <div>
            <p class="eyebrow">Strum pattern</p>
            <h2 id="prog-pattern-title">Pick a strum</h2>
          </div>
          <span class="tag tag-ghost">${PROG_PATTERNS.length} patterns</span>
        </div>
        <p class="section-copy">Arrows show under the chords while you play. Start with 4 Down Strums.</p>
        <div class="prog-pattern-list" data-prog-pattern-list role="group" aria-label="Strum patterns">
          ${patternListMarkup()}
        </div>
        <p class="prog-pattern-where" data-prog-pattern-where></p>
        <p class="prog-legend" aria-hidden="true">
          <span><b>↓</b> down</span>
          <span><b>↑</b> up</span>
          <span><b>·</b> rest</span>
        </p>
      </section>

      <section class="sheet prog-list-card" aria-labelledby="prog-list-title">
        <div class="section-head">
          <div>
            <p class="eyebrow">Progression list</p>
            <h2 id="prog-list-title">Pick a progression</h2>
          </div>
          <span class="tag tag-ghost">${PROGRESSIONS.length} progressions</span>
        </div>
        <p class="section-copy">Start at the top. They get a little harder as you go down.</p>
        <div class="prog-list" data-prog-list role="group" aria-label="Rock progressions">
          ${progressionListMarkup()}
        </div>
      </section>
    </div>`;

  const stage = view.querySelector('[data-prog-stage]');
  const positionEl = view.querySelector('[data-prog-position]');
  const nameEl = view.querySelector('[data-prog-name]');
  const chordsLabelEl = view.querySelector('[data-prog-chords-label]');
  const noteEl = view.querySelector('[data-prog-note]');
  const chordsEl = view.querySelector('[data-prog-chords]');
  const countDots = Array.from(view.querySelectorAll('[data-prog-count-dot]'));
  const beatEls = Array.from(view.querySelectorAll('[data-prog-beat]'));
  const followEl = view.querySelector('[data-prog-follow]');
  const followChordEl = view.querySelector('[data-prog-follow-chord]');
  const followCopyEl = view.querySelector('[data-prog-follow-copy]');
  const arrowsEl = view.querySelector('[data-prog-arrows]');
  const statusEl = view.querySelector('[data-prog-status]');
  const playBtn = view.querySelector('[data-prog-play]');
  const speedInput = view.querySelector('[data-prog-speed]');
  const clickInput = view.querySelector('[data-prog-click]');
  const drumInput = view.querySelector('[data-prog-drums]');
  const bpmEl = view.querySelector('[data-prog-bpm]');
  const hintEl = view.querySelector('[data-prog-hint]');
  const songsEl = view.querySelector('[data-prog-songs]');
  const patternListEl = view.querySelector('[data-prog-pattern-list]');
  const patternWhereEl = view.querySelector('[data-prog-pattern-where]');
  const patternButtons = Array.from(view.querySelectorAll('[data-prog-pattern]'));
  const listEl = view.querySelector('[data-prog-list]');
  const pickButtons = Array.from(view.querySelectorAll('[data-prog-pick]'));

  function currentProgression() {
    return PROGRESSIONS[selectedProgression] || PROGRESSIONS[0];
  }

  function currentPattern() {
    return PROG_PATTERNS[selectedPattern] || PROG_PATTERNS[0];
  }

  function clearActive() {
    chordCards.forEach((card) => {
      card.classList.remove('is-active');
      card.removeAttribute('aria-current');
    });
    arrowEls.forEach((el) => el.classList.remove('is-on'));
    beatEls.forEach((el) => el.classList.remove('is-on'));
    delete stage.dataset.activeChord;
    delete stage.dataset.beat;
    delete stage.dataset.activeStep;
    delete stage.dataset.bar;
    delete stage.dataset.chordIndex;
  }

  function clearCountDots() {
    countDots.forEach((dot) => dot.classList.remove('is-on'));
  }

  function hideFollow() {
    followEl.hidden = true;
    followChordEl.textContent = '';
    followCopyEl.textContent = '';
  }

  function paintPlayingUi() {
    playBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    playBtn.classList.toggle('btn-primary', !playing);
    playBtn.classList.toggle('btn-stop', playing);
    playBtn.innerHTML = playing
      ? '<span class="toggle-icon" aria-hidden="true"><span></span><span></span></span> Stop'
      : '<span class="toggle-icon toggle-play" aria-hidden="true"></span> Play';
    playBtn.setAttribute('aria-label', playing ? `Stop ${currentProgression().name}` : `Play ${currentProgression().name}`);
  }

  function setBpm(value) {
    const number = Math.round(Number(value));
    const safe = Number.isFinite(number) ? number : PROG_BPM.default;
    bpm = Math.min(PROG_BPM.max, Math.max(PROG_BPM.min, safe));
    speedInput.value = String(bpm);
    const fill = ((bpm - PROG_BPM.min) / (PROG_BPM.max - PROG_BPM.min)) * 100;
    speedInput.style.setProperty('--fill', `${fill}%`);
    speedInput.setAttribute('aria-valuetext', `${bpm} beats per minute`);
    bpmEl.textContent = String(bpm);
    stage.dataset.bpm = String(bpm);
  }

  function updateHint() {
    if (!store.getSoundOn()) {
      hintEl.textContent = 'Sound is off in Me. The chords still move, but clicks and drums are off.';
      return;
    }
    if (!clickOn && !drumOn) {
      hintEl.textContent = 'Clicks and drums are off. The chords still move with no sound.';
      return;
    }
    if (!clickOn && drumOn) {
      hintEl.textContent = 'Clicks are off. The drum beat keeps time after a silent count-in.';
      return;
    }
    if (clickOn && drumOn) {
      hintEl.textContent = `Count in: ${PROG_COUNT_IN} clicks. Then each chord gets one bar of ${PROG_BEATS} beats with the drum beat.`;
      return;
    }
    hintEl.textContent = `Count in: ${PROG_COUNT_IN} louder clicks. Then each chord gets one bar of ${PROG_BEATS} beats.`;
  }

  function paintPicked() {
    pickButtons.forEach((button) => {
      const on = Number(button.dataset.progPick) === selectedProgression;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function paintPickedPattern() {
    patternButtons.forEach((button) => {
      const on = Number(button.dataset.progPattern) === selectedPattern;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function paintCountinBeat(count) {
    if (!playing || stage.dataset.phase !== 'countin') return;
    countDots.forEach((dot, index) => dot.classList.toggle('is-on', index < count));
    stage.dataset.countin = String(count);
    statusEl.textContent = `Count in: ${count} of ${PROG_COUNT_IN}`;
  }

  function enterPlayingUi() {
    if (!playing) return;
    phase = 'playing';
    stage.dataset.phase = 'playing';
    delete stage.dataset.countin;
    clearCountDots();
    statusEl.textContent = 'Playing. One chord per bar.';
  }

  function paintPlayingStep(stepNumber) {
    if (!playing) return;
    const pattern = currentPattern();
    const progression = currentProgression();
    const total = pattern.strokes.length;
    if (!total) return;
    const bar = Math.floor(stepNumber / total);
    const step = stepNumber % total;
    const chordIndex = bar % progression.chords.length;
    const beat = Math.min(PROG_BEATS, Math.floor(step / pattern.stepsPerBeat) + 1);

    chordCards.forEach((card, index) => {
      const on = index === chordIndex;
      card.classList.toggle('is-active', on);
      if (on) card.setAttribute('aria-current', 'true');
      else card.removeAttribute('aria-current');
    });
    arrowEls.forEach((el, index) => el.classList.toggle('is-on', index === step));
    beatEls.forEach((el, index) => el.classList.toggle('is-on', index === beat - 1));

    followEl.hidden = false;
    followChordEl.textContent = progression.chords[chordIndex];
    followCopyEl.textContent = `Beat ${beat} of ${PROG_BEATS}`;

    stage.dataset.activeChord = progression.chords[chordIndex];
    stage.dataset.beat = String(beat);
    stage.dataset.activeStep = String(step);
    stage.dataset.bar = String(bar);
    stage.dataset.chordIndex = String(chordIndex);
  }

  function renderPattern(index) {
    if (playing) stopPlayback('Ready. Tap Play to start.');
    selectedPattern = Math.max(0, Math.min(PROG_PATTERNS.length - 1, Number(index) || 0));
    const pattern = currentPattern();
    stage.dataset.pattern = pattern.id;
    stage.dataset.steps = String(pattern.strokes.length);
    stage.dataset.stepsPerBeat = String(pattern.stepsPerBeat);
    paintPickedPattern();
    patternWhereEl.textContent = pattern.where;

    arrowsEl.style.setProperty('--steps', String(pattern.strokes.length));
    arrowsEl.classList.toggle('is-dense', pattern.strokes.length >= 8);
    arrowsEl.innerHTML = arrowsMarkup(pattern);
    arrowEls = Array.from(arrowsEl.querySelectorAll('[data-prog-arrow]'));

    clearActive();
    clearCountDots();
    hideFollow();
    stage.dataset.phase = 'idle';
    delete stage.dataset.countin;
    paintPlayingUi();
    updateHint();
    statusEl.textContent = 'Ready. Tap Play to start.';
  }

  function renderProgression(index, options = {}) {
    if (playing) stopPlayback('Ready. Tap Play to start.');
    selectedProgression = Math.max(0, Math.min(PROGRESSIONS.length - 1, Number(index) || 0));
    const progression = currentProgression();
    positionEl.textContent = `Progression ${selectedProgression + 1} of ${PROGRESSIONS.length}`;
    nameEl.textContent = progression.name;
    chordsLabelEl.textContent = progression.chords.join(' · ');
    noteEl.textContent = progression.note;
    stage.dataset.progression = progression.id;
    stage.dataset.bars = String(progression.chords.length);
    chordsEl.innerHTML = chordsMarkup(progression);
    chordCards = Array.from(chordsEl.querySelectorAll('[data-prog-chord]'));
    songsEl.innerHTML = songsMarkup(progression);
    songsEl.hidden = !songsEl.innerHTML;
    paintPicked();
    clearActive();
    clearCountDots();
    hideFollow();
    stage.dataset.phase = 'idle';
    delete stage.dataset.countin;
    paintPlayingUi();
    updateHint();
    statusEl.textContent = 'Ready. Tap Play to start.';

    if (options.scroll && typeof stage.scrollIntoView === 'function') {
      const reduce = typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      stage.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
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
        const count = PROG_COUNT_IN - countinLeft + 1;
        const when = nextTime;
        if (store.getSoundOn() && clickOn) playClick(ctx, when, true);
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
        if (!total) break;
        const stepNumber = globalStep;
        const stepInBar = stepNumber % total;
        const beat = Math.min(PROG_BEATS, Math.floor(stepInBar / pattern.stepsPerBeat) + 1);
        const when = nextTime;
        const isBeatStart = stepInBar % pattern.stepsPerBeat === 0;
        if (isBeatStart && store.getSoundOn()) {
          if (clickOn) {
            try { playClick(ctx, when, beat === 1); } catch { /* keep the chords moving */ }
          }
          if (drumOn) {
            try { scheduleDrumBeat(ctx, '4/4', beat - 1, when, 60 / bpm); } catch { /* keep the chords moving */ }
          }
        }
        scheduleVisual(() => paintPlayingStep(stepNumber), when);
        nextTime += 60 / bpm / pattern.stepsPerBeat;
        globalStep += 1;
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
      stage.dataset.phase = 'countin';
      paintCountinBeat(count);
      if (count < PROG_COUNT_IN) {
        count += 1;
        fallbackTimer = window.setTimeout(countStep, beatMs());
        return;
      }
      fallbackTimer = window.setTimeout(() => {
        if (!playing || token !== runToken) return;
        globalStep = 0;
        enterPlayingUi();
        const patternStep = () => {
          if (!playing || token !== runToken) return;
          const pattern = currentPattern();
          const stepNumber = globalStep;
          paintPlayingStep(stepNumber);
          const delay = (60000 / bpm) / pattern.stepsPerBeat;
          globalStep += 1;
          fallbackTimer = window.setTimeout(patternStep, delay);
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
    globalStep = 0;
    countinLeft = COUNT_IN_BEATS;
    clearActive();
    clearCountDots();
    hideFollow();
    stage.dataset.phase = 'countin';
    stage.dataset.countin = '0';
    paintPlayingUi();
    statusEl.textContent = clickOn && store.getSoundOn()
      ? `Get ready. Count in: ${PROG_COUNT_IN} clicks.`
      : 'Get ready. Count in.';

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
      if (typeof old.close === 'function') {
        try {
          const closed = old.close();
          if (closed && typeof closed.catch === 'function') closed.catch(() => {});
        } catch {
          // Closing an old audio context should never block the page.
        }
      }
    }
    clearActive();
    clearCountDots();
    hideFollow();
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
    setBpm(speedInput.value);
  }

  function onClickChange() {
    clickOn = clickInput.checked;
    updateHint();
  }

  function onDrumChange() {
    drumOn = drumInput.checked;
    store.setDrumBeatOn(drumOn);
    updateHint();
  }

  function scrollToStage() {
    if (!stage || typeof stage.scrollIntoView !== 'function') return;
    const reduce = typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    stage.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }

  function onPattern(event) {
    const button = event.target && event.target.closest ? event.target.closest('[data-prog-pattern]') : null;
    if (!button || !patternListEl.contains(button)) return;
    const index = Number(button.dataset.progPattern);
    if (!Number.isFinite(index) || index === selectedPattern) return;
    renderPattern(index);
    scrollToStage();
  }

  function onPick(event) {
    const button = event.target && event.target.closest ? event.target.closest('[data-prog-pick]') : null;
    if (!button || !listEl.contains(button)) return;
    const index = Number(button.dataset.progPick);
    if (!Number.isFinite(index) || index === selectedProgression) return;
    renderProgression(index, { scroll: true });
  }

  playBtn.addEventListener('click', onPlay);
  speedInput.addEventListener('input', onSpeed);
  clickInput.addEventListener('change', onClickChange);
  drumInput.addEventListener('change', onDrumChange);
  patternListEl.addEventListener('click', onPattern);
  listEl.addEventListener('click', onPick);

  setBpm(PROG_BPM.default);
  renderPattern(0);
  renderProgression(0);

  return () => {
    stopPlayback('Stopped.');
    playBtn.removeEventListener('click', onPlay);
    speedInput.removeEventListener('input', onSpeed);
    clickInput.removeEventListener('change', onClickChange);
    drumInput.removeEventListener('change', onDrumChange);
    patternListEl.removeEventListener('click', onPattern);
    listEl.removeEventListener('click', onPick);
  };
}
