// Chord Progression Trainer (#/learn/progressions): pick a common rock loop,
// see one chord per bar, and keep a steady click. Chords only.

import { getSong } from '../song-data.js';
import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { playClick } from '../metronome.js';
import { drumGuideFor, scheduleDrumBeat } from '../drum-beat.js';
import { chordDiagram } from '../diagrams.js';
import { CHORD_LIBRARY } from '../chord-library.js';
import {
  STRUM_PATTERNS,
  strokeSymbol
} from '../strumming-patterns.js';
import {
  PROG_BPM,
  PROG_COUNT_IN,
  PROG_PATTERN_IDS,
  PROGRESSIONS
} from '../rock-progressions.js';

const PROG_PATTERNS = PROG_PATTERN_IDS
  .map((id) => STRUM_PATTERNS.find((pattern) => pattern.id === id))
  .filter(Boolean);
const CHORD_BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));

function pad(number) {
  return String(number).padStart(2, '0');
}

function clampBpm(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return PROG_BPM.default;
  const stepped = Math.round(number / PROG_BPM.step) * PROG_BPM.step;
  return Math.min(PROG_BPM.max, Math.max(PROG_BPM.min, stepped));
}

function chordShapeFor(name) {
  const chord = CHORD_BY_NAME.get(name) || null;
  const shapes = chord && Array.isArray(chord.shapes) ? chord.shapes : [];
  const shape = shapes.find((item) => item.isEasy)
    || shapes.find((item) => item.label === 'Easy')
    || shapes[0]
    || null;
  return {
    chord,
    shape,
    label: shape ? (shape.isEasy ? 'Easy shape' : (shape.label || 'Shape')) : 'Shape'
  };
}

function leftyMessage(leftHanded) {
  return leftHanded
    ? 'You play left-handed. The chord diagrams are mirrored for you.'
    : 'You play right-handed. The chord diagrams are shown the right-handed way. Change this in Me.';
}

function progressionListMarkup(selectedProgression) {
  return PROGRESSIONS.map((progression, index) => `
    <button type="button" class="prog-pick${index === selectedProgression ? ' is-active' : ''}" data-prog-pick="${index}" data-prog-id="${esc(progression.id)}" data-prog-roman="${esc(progression.roman || '')}" aria-pressed="${index === selectedProgression ? 'true' : 'false'}">
      <span class="prog-pick-num" aria-hidden="true">${pad(index + 1)}</span>
      <span class="prog-pick-copy">
        <span class="prog-pick-top">
          <strong class="prog-pick-name">${esc(progression.name)}</strong>
          <span class="prog-pick-chords">${esc(progression.chords.join(' · '))}</span>
        </span>
        <span class="prog-pick-note">${esc(`${progression.roman ? `${progression.roman}. ` : ''}${progression.note}`)}</span>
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

function chordsMarkup(progression) {
  return progression.chords.map((name, index) => {
    const info = chordShapeFor(name);
    const diagram = info.shape ? chordDiagram(info.shape.diagram) : '';
    return `
      <article class="prog-chord" data-prog-chord="${index}" data-prog-bar="${index + 1}" data-chord="${esc(name)}" data-prog-shape="${esc(info.label)}" aria-label="Bar ${index + 1}: ${esc(name)}">
        <strong class="prog-chord-name" data-prog-chord-name>${esc(name)}</strong>
        <div class="prog-diagram" data-prog-diagram>${diagram}</div>
        <span class="prog-chord-full">${esc(info.label)}</span>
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

function beatsMarkup(count) {
  return Array.from({ length: count }, (_, index) => {
    const beat = index + 1;
    return `<span class="prog-beat" data-prog-beat="${beat}" aria-label="Beat ${beat}">${beat}</span>`;
  }).join('');
}

function gridCols(count) {
  if (count <= 2) return count;
  if (count === 3) return 3;
  if (count > 4) return 3;
  return 4;
}

export function renderProgressions(view) {
  const saved = store.getProgressionTrainerSettings();
  const savedIndex = saved ? PROGRESSIONS.findIndex((progression) => progression.id === saved.id) : -1;
  let selectedProgression = savedIndex >= 0 ? savedIndex : 0;
  let selectedPattern = 0;
  let bpm = clampBpm(saved && saved.bpm !== undefined ? saved.bpm : PROG_BPM.default);
  let beatsPerChord = saved && Number(saved.beatsPerChord) === 2 ? 2 : 4;
  let countInOn = true;
  let clickOn = true;
  let drumOn = store.getDrumBeatOn();
  let leftHanded = store.getLeftHanded();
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
  let beatEls = [];
  const visualTimers = new Set();

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('bolt')} No guitar needed</span>`)}
    <div class="prog-page" data-prog-page>
      <header class="page-head prog-head">
        <p class="eyebrow">Chord Progression Trainer</p>
        <h1 class="page-title">Keep the beat. <span class="hero-hot">Change chords.</span></h1>
        <p class="page-lede">Pick a common progression. One bar per chord, a steady click, four beats to count you in, and clear chord shapes for small hands. Chords only. No singing.</p>
      </header>

      <p class="prog-lefty-note" data-prog-lefty-banner>
        <span class="prog-lefty-icon" aria-hidden="true">${icon('info')}</span>
        <span data-prog-lefty-note>${esc(leftyMessage(leftHanded))}</span>
      </p>

      <section class="sheet prog-list-card" aria-labelledby="prog-list-title">
        <div class="section-head">
          <div>
            <p class="eyebrow">Step 1 · Pick a progression</p>
            <h2 id="prog-list-title">Common rock loops</h2>
          </div>
          <span class="tag tag-ghost">${PROGRESSIONS.length} progressions</span>
        </div>
        <p class="section-copy">Start at the top with the two-chord loops. Each bar shows one chord and its easy shape.</p>
        <div class="prog-list" data-prog-list role="group" aria-label="Chord progressions">
          ${progressionListMarkup(selectedProgression)}
        </div>
      </section>

      <section class="sheet prog-stage" data-prog-stage data-phase="idle" data-bpm="${bpm}" data-progression="${esc(PROGRESSIONS[selectedProgression].id)}" data-prog-bars="${PROGRESSIONS[selectedProgression].chords.length}" data-prog-beats-per-chord="${beatsPerChord}" data-prog-countin-on="${countInOn ? 'true' : 'false'}" aria-labelledby="prog-current-name">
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
            <div class="prog-beats" data-prog-beats role="group" aria-label="Beats for each chord">
              ${beatsMarkup(beatsPerChord)}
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

        <p class="prog-status" data-prog-status role="status" aria-live="polite">Ready. Tap Start to play.</p>
        <button type="button" class="btn btn-primary btn-block prog-play" data-prog-play data-prog-start-stop aria-pressed="false">
          <span class="toggle-icon toggle-play" aria-hidden="true"></span> Start
        </button>

        <div class="prog-controls">
          <div class="prog-tempo">
            <span class="eyebrow">Tempo</span>
            <div class="prog-tempo-row">
              <button type="button" class="prog-step-btn" data-prog-minus aria-label="Slower, 5 BPM less">−</button>
              <span class="prog-bpm-readout" data-prog-bpm-readout role="status" aria-live="polite"><strong data-prog-bpm>${bpm}</strong> BPM</span>
              <button type="button" class="prog-step-btn" data-prog-plus aria-label="Faster, 5 BPM more">+</button>
            </div>
            <label class="prog-speed">
              <input class="range" type="range" min="${PROG_BPM.min}" max="${PROG_BPM.max}" step="${PROG_BPM.step}" value="${bpm}" data-prog-speed aria-label="Tempo, ${PROG_BPM.min} to ${PROG_BPM.max} beats per minute">
              <span class="range-ends" aria-hidden="true"><span>${PROG_BPM.min} · Slow</span><span>${PROG_BPM.max} · Fast</span></span>
            </label>
          </div>

          <div class="prog-switches">
            <label class="switch-row prog-switch-row" for="prog-countin-switch">
              <span class="switch-copy">
                <span class="switch-title">Count-in</span>
                <span class="switch-sub">Four clicks before the loop starts.</span>
              </span>
              <input id="prog-countin-switch" type="checkbox" role="switch" data-prog-countin-toggle checked>
              <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
            </label>
            <label class="switch-row prog-switch-row" for="prog-two-beats-switch">
              <span class="switch-copy">
                <span class="switch-title">Two beats per chord</span>
                <span class="switch-sub">Change chords faster without raising the tempo.</span>
              </span>
              <input id="prog-two-beats-switch" type="checkbox" role="switch" data-prog-two-beats${beatsPerChord === 2 ? ' checked' : ''}>
              <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
            </label>
            <label class="switch-row prog-switch-row" for="prog-lefty-switch">
              <span class="switch-copy">
                <span class="switch-title">Left-handed diagrams</span>
                <span class="switch-sub">Mirror every chord diagram for left-handed play.</span>
              </span>
              <input id="prog-lefty-switch" type="checkbox" role="switch" data-prog-lefty${leftHanded ? ' checked' : ''}>
              <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
            </label>
            <label class="switch-row prog-switch-row" for="prog-click-switch">
              <span class="switch-copy">
                <span class="switch-title">Metronome click</span>
                <span class="switch-sub">Click on each beat. Count-in stays click only.</span>
              </span>
              <input id="prog-click-switch" type="checkbox" role="switch" data-prog-click checked>
              <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
            </label>
            <label class="switch-row prog-switch-row" for="prog-drum-switch">
              <span class="switch-copy">
                <span class="switch-title">Drum beat</span>
                <span class="switch-sub">A built-in rock beat. Starts after the count-in.</span>
              </span>
              <input id="prog-drum-switch" type="checkbox" role="switch" data-prog-drums${drumOn ? ' checked' : ''}>
              <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
            </label>
          </div>

          <p class="drum-guide" data-prog-drum-guide>${esc(drumGuideFor('4/4'))}</p>
          <p class="prog-finger-legend">Finger marks: T thumb · 1 index · 2 middle · 3 ring · 4 pinky. All shapes are the easy library shapes.</p>
        </div>
        <p class="fineprint prog-hint" data-prog-hint></p>
        <div class="prog-songs" data-prog-songs hidden></div>
      </section>

      <section class="sheet prog-pattern-card" aria-labelledby="prog-pattern-title">
        <div class="section-head">
          <div>
            <p class="eyebrow">Optional · Strum pattern</p>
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
    </div>`;

  const stage = view.querySelector('[data-prog-stage]');
  const positionEl = view.querySelector('[data-prog-position]');
  const nameEl = view.querySelector('[data-prog-name]');
  const chordsLabelEl = view.querySelector('[data-prog-chords-label]');
  const noteEl = view.querySelector('[data-prog-note]');
  const chordsEl = view.querySelector('[data-prog-chords]');
  const beatsEl = view.querySelector('[data-prog-beats]');
  const countDots = Array.from(view.querySelectorAll('[data-prog-count-dot]'));
  const followEl = view.querySelector('[data-prog-follow]');
  const followChordEl = view.querySelector('[data-prog-follow-chord]');
  const followCopyEl = view.querySelector('[data-prog-follow-copy]');
  const arrowsEl = view.querySelector('[data-prog-arrows]');
  const statusEl = view.querySelector('[data-prog-status]');
  const playBtn = view.querySelector('[data-prog-play]');
  const speedInput = view.querySelector('[data-prog-speed]');
  const bpmEl = view.querySelector('[data-prog-bpm]');
  const minusBtn = view.querySelector('[data-prog-minus]');
  const plusBtn = view.querySelector('[data-prog-plus]');
  const countInInput = view.querySelector('[data-prog-countin-toggle]');
  const twoBeatsInput = view.querySelector('[data-prog-two-beats]');
  const leftyInput = view.querySelector('[data-prog-lefty]');
  const leftyNoteEl = view.querySelector('[data-prog-lefty-note]');
  const clickInput = view.querySelector('[data-prog-click]');
  const drumInput = view.querySelector('[data-prog-drums]');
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

  function saveSettings() {
    store.setProgressionTrainerSettings({
      id: currentProgression().id,
      bpm,
      beatsPerChord
    });
  }

  function refreshHint() {
    if (!store.getSoundOn()) {
      hintEl.textContent = 'Sound is off in Me. The chords still move, but clicks and drums are off.';
      return;
    }
    if (!clickOn && !drumOn) {
      hintEl.textContent = 'Clicks and drums are off. The chords still move with no sound.';
      return;
    }
    if (!countInOn) {
      hintEl.textContent = clickOn && drumOn
        ? `Count-in is off. Each chord gets ${beatsPerChord} beats with the drum beat.`
        : `Count-in is off. Each chord gets ${beatsPerChord} beats.`;
      return;
    }
    if (!clickOn && drumOn) {
      hintEl.textContent = `Count-in: ${PROG_COUNT_IN} silent beats. Then each chord gets ${beatsPerChord} beats with the drum beat.`;
      return;
    }
    if (clickOn && drumOn) {
      hintEl.textContent = `Count-in: ${PROG_COUNT_IN} clicks. Then each chord gets ${beatsPerChord} beats with the drum beat.`;
      return;
    }
    hintEl.textContent = `Count-in: ${PROG_COUNT_IN} clicks. Then each chord gets ${beatsPerChord} beats.`;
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

  function refreshPlayingStatus() {
    if (!playing) return;
    const progression = currentProgression();
    if (stage.dataset.phase === 'countin') {
      const count = Number(stage.dataset.countin || 0);
      statusEl.textContent = count > 0
        ? `Count-in, beat ${count} of ${PROG_COUNT_IN}`
        : `Get ready. Count-in: ${PROG_COUNT_IN} clicks.`;
      return;
    }
    const chordIndex = Math.max(0, Math.min(progression.chords.length - 1, Number(stage.dataset.chordIndex || 0)));
    const chord = progression.chords[chordIndex];
    statusEl.textContent = `Playing, bar ${chordIndex + 1} of ${progression.chords.length}: ${chord}, ${bpm} BPM`;
  }

  function updateTempoUi() {
    bpmEl.textContent = String(bpm);
    if (speedInput) {
      speedInput.value = String(bpm);
      const fill = ((bpm - PROG_BPM.min) / (PROG_BPM.max - PROG_BPM.min)) * 100;
      speedInput.style.setProperty('--fill', `${fill}%`);
      speedInput.setAttribute('aria-valuetext', `${bpm} beats per minute`);
    }
    if (minusBtn) minusBtn.disabled = bpm <= PROG_BPM.min;
    if (plusBtn) plusBtn.disabled = bpm >= PROG_BPM.max;
    stage.dataset.bpm = String(bpm);
  }

  function setBpm(value, persist = false) {
    bpm = clampBpm(value);
    updateTempoUi();
    if (persist) saveSettings();
    refreshPlayingStatus();
  }

  function renderBeats(count) {
    if (!beatsEl) return;
    beatsEl.innerHTML = beatsMarkup(count);
    beatEls = Array.from(beatsEl.querySelectorAll('[data-prog-beat]'));
    beatsEl.setAttribute('aria-label', `${count} ${count === 1 ? 'beat' : 'beats'} for each chord`);
  }

  function clearActive() {
    chordCards.forEach((card) => {
      card.classList.remove('is-active');
      card.classList.remove('is-dim');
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
      : '<span class="toggle-icon toggle-play" aria-hidden="true"></span> Start';
    playBtn.setAttribute('aria-label', playing ? `Stop ${currentProgression().name}` : `Start ${currentProgression().name}`);
  }

  function paintCountinBeat(count) {
    if (!playing) return;
    stage.dataset.phase = 'countin';
    stage.dataset.countin = String(count);
    countDots.forEach((dot, index) => dot.classList.toggle('is-on', index < count));
    statusEl.textContent = `Count-in, beat ${count} of ${PROG_COUNT_IN}`;
  }

  function enterPlayingUi() {
    if (!playing) return;
    phase = 'playing';
    stage.dataset.phase = 'playing';
    delete stage.dataset.countin;
    clearCountDots();
  }

  function paintPlayingStep(stepNumber) {
    if (!playing) return;
    if (stage.dataset.phase !== 'playing') {
      stage.dataset.phase = 'playing';
      clearCountDots();
    }
    const pattern = currentPattern();
    const progression = currentProgression();
    const total = pattern.strokes.length;
    if (!total) return;
    const stepsPerBeat = Math.max(1, Number(pattern.stepsPerBeat) || 1);
    const beatIndex = Math.floor(stepNumber / stepsPerBeat);
    const chordIndex = Math.floor(beatIndex / beatsPerChord) % progression.chords.length;
    const beatInChord = beatIndex % beatsPerChord;
    const chordName = progression.chords[chordIndex];

    chordCards.forEach((card, index) => {
      const on = index === chordIndex;
      card.classList.toggle('is-active', on);
      card.classList.toggle('is-dim', !on);
      if (on) card.setAttribute('aria-current', 'true');
      else card.removeAttribute('aria-current');
    });
    arrowEls.forEach((el, index) => el.classList.toggle('is-on', index === (stepNumber % total)));
    beatEls.forEach((el, index) => el.classList.toggle('is-on', index === beatInChord));

    followEl.hidden = false;
    followChordEl.textContent = chordName;
    followCopyEl.textContent = `Beat ${beatInChord + 1} of ${beatsPerChord}`;

    stage.dataset.activeChord = chordName;
    stage.dataset.beat = String(beatInChord + 1);
    stage.dataset.activeStep = String(stepNumber % total);
    stage.dataset.bar = String(chordIndex);
    stage.dataset.chordIndex = String(chordIndex);
    statusEl.textContent = `Playing, bar ${chordIndex + 1} of ${progression.chords.length}: ${chordName}, ${bpm} BPM`;
  }

  function refreshDiagrams() {
    chordCards.forEach((card) => {
      const slot = card.querySelector('[data-prog-diagram]');
      if (!slot) return;
      const info = chordShapeFor(card.dataset.chord);
      if (info.shape) slot.innerHTML = chordDiagram(info.shape.diagram);
    });
  }

  function applyLeftHanded(next) {
    leftHanded = Boolean(next);
    if (leftyInput) leftyInput.checked = leftHanded;
    if (leftyNoteEl) leftyNoteEl.textContent = leftyMessage(leftHanded);
    refreshDiagrams();
  }

  function renderPattern(index) {
    if (playing) stopPlayback('Ready. Tap Start to play.');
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
    refreshHint();
    statusEl.textContent = 'Ready. Tap Start to play.';
  }

  function renderProgression(index) {
    if (playing) stopPlayback('Ready. Tap Start to play.');
    selectedProgression = Math.max(0, Math.min(PROGRESSIONS.length - 1, Number(index) || 0));
    const progression = currentProgression();
    positionEl.textContent = `Progression ${selectedProgression + 1} of ${PROGRESSIONS.length}`;
    nameEl.textContent = progression.name;
    chordsLabelEl.textContent = progression.chords.join(' · ');
    noteEl.textContent = `${progression.roman ? `${progression.roman}. ` : ''}${progression.note}`;
    stage.dataset.progression = progression.id;
    stage.dataset.progBars = String(progression.chords.length);
    stage.dataset.bars = String(progression.chords.length);
    stage.dataset.progRomans = progression.roman || '';
    chordsEl.style.setProperty('--prog-cols', String(gridCols(progression.chords.length)));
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
    refreshHint();
    statusEl.textContent = 'Ready. Tap Start to play.';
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
        if (store.getSoundOn() && clickOn) {
          try { playClick(ctx, when, true); } catch { /* keep the chords moving */ }
        }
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
        const stepsPerBeat = Math.max(1, Number(pattern.stepsPerBeat) || 1);
        const stepNumber = globalStep;
        const sub = stepNumber % stepsPerBeat;
        const when = nextTime;
        const isBeatStart = sub === 0;
        if (isBeatStart && store.getSoundOn()) {
          const beatIndex = Math.floor(stepNumber / stepsPerBeat);
          if (clickOn) {
            try { playClick(ctx, when, beatIndex % 4 === 0); } catch { /* keep the chords moving */ }
          }
          if (drumOn) {
            try { scheduleDrumBeat(ctx, '4/4', beatIndex % 4, when, 60 / bpm); } catch { /* keep the chords moving */ }
          }
        }
        scheduleVisual(() => paintPlayingStep(stepNumber), when);
        nextTime += (60 / bpm) / stepsPerBeat;
        globalStep += 1;
      }
    }
    schedulerId = window.setTimeout(schedule, 25);
  }

  function startFallback(token) {
    let stepsPlayed = 0;
    let count = 0;
    const beatMs = () => 60000 / bpm;
    const playStep = () => {
      if (!playing || token !== runToken) return;
      paintPlayingStep(stepsPlayed);
      const stepsPerBeat = Math.max(1, Number(currentPattern().stepsPerBeat) || 1);
      stepsPlayed += 1;
      fallbackTimer = window.setTimeout(playStep, beatMs() / stepsPerBeat);
    };
    const countStep = () => {
      if (!playing || token !== runToken) return;
      count += 1;
      paintCountinBeat(count);
      if (count < PROG_COUNT_IN) {
        fallbackTimer = window.setTimeout(countStep, beatMs());
        return;
      }
      fallbackTimer = window.setTimeout(() => {
        if (!playing || token !== runToken) return;
        enterPlayingUi();
        paintPlayingStep(0);
        const stepsPerBeat = Math.max(1, Number(currentPattern().stepsPerBeat) || 1);
        stepsPlayed = 1;
        fallbackTimer = window.setTimeout(playStep, beatMs() / stepsPerBeat);
      }, beatMs());
    };
    if (countInOn) {
      phase = 'countin';
      fallbackTimer = window.setTimeout(countStep, 0);
    } else {
      phase = 'playing';
      enterPlayingUi();
      paintPlayingStep(0);
      const stepsPerBeat = Math.max(1, Number(currentPattern().stepsPerBeat) || 1);
      stepsPlayed = 1;
      fallbackTimer = window.setTimeout(playStep, beatMs() / stepsPerBeat);
    }
  }

  async function start() {
    if (playing) return;
    const token = ++runToken;
    playing = true;
    phase = countInOn ? 'countin' : 'playing';
    globalStep = 0;
    countinLeft = countInOn ? PROG_COUNT_IN : 0;
    clearActive();
    clearCountDots();
    hideFollow();
    stage.dataset.phase = countInOn ? 'countin' : 'playing';
    delete stage.dataset.countin;
    paintPlayingUi();
    statusEl.textContent = countInOn
      ? (clickOn && store.getSoundOn()
        ? `Get ready. Count-in: ${PROG_COUNT_IN} clicks.`
        : 'Get ready. Count-in.')
      : `Playing, bar 1 of ${currentProgression().chords.length}: ${currentProgression().chords[0]}, ${bpm} BPM`;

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
    if (!countInOn) paintPlayingStep(0);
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
    statusEl.textContent = message || 'Stopped. Tap Start to try again.';
  }

  function onPlay() {
    if (playing) stopPlayback();
    else start();
  }

  function onSpeed() {
    setBpm(speedInput.value, true);
  }

  function onMinus() {
    if (bpm <= PROG_BPM.min) return;
    setBpm(bpm - PROG_BPM.step, true);
  }

  function onPlus() {
    if (bpm >= PROG_BPM.max) return;
    setBpm(bpm + PROG_BPM.step, true);
  }

  function onCountInChange() {
    countInOn = Boolean(countInInput && countInInput.checked);
    stage.dataset.progCountinOn = countInOn ? 'true' : 'false';
    refreshHint();
  }

  function onTwoBeatsChange() {
    beatsPerChord = twoBeatsInput && twoBeatsInput.checked ? 2 : 4;
    stage.dataset.progBeatsPerChord = String(beatsPerChord);
    renderBeats(beatsPerChord);
    refreshHint();
    saveSettings();
    refreshPlayingStatus();
  }

  function onLeftHandedInput() {
    const next = Boolean(leftyInput && leftyInput.checked);
    store.setLeftHanded(next);
    applyLeftHanded(next);
  }

  function onLeftHandedEvent(event) {
    const next = event && event.detail && typeof event.detail.leftHanded === 'boolean'
      ? event.detail.leftHanded
      : store.getLeftHanded();
    if (store.getLeftHanded() !== next) {
      store.setLeftHanded(next);
      return;
    }
    applyLeftHanded(next);
  }

  function onClickChange() {
    clickOn = Boolean(clickInput && clickInput.checked);
    refreshHint();
  }

  function onDrumChange() {
    drumOn = Boolean(drumInput && drumInput.checked);
    store.setDrumBeatOn(drumOn);
    refreshHint();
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
    renderProgression(index);
    saveSettings();
    scrollToStage();
  }

  playBtn.addEventListener('click', onPlay);
  speedInput.addEventListener('input', onSpeed);
  minusBtn.addEventListener('click', onMinus);
  plusBtn.addEventListener('click', onPlus);
  countInInput.addEventListener('change', onCountInChange);
  twoBeatsInput.addEventListener('change', onTwoBeatsChange);
  leftyInput.addEventListener('change', onLeftHandedInput);
  clickInput.addEventListener('change', onClickChange);
  drumInput.addEventListener('change', onDrumChange);
  patternListEl.addEventListener('click', onPattern);
  listEl.addEventListener('click', onPick);
  window.addEventListener('loud:left-handed', onLeftHandedEvent);

  updateTempoUi();
  renderBeats(beatsPerChord);
  renderPattern(0);
  renderProgression(selectedProgression);
  applyLeftHanded(store.getLeftHanded());

  return () => {
    stopPlayback('Stopped.');
    playBtn.removeEventListener('click', onPlay);
    speedInput.removeEventListener('input', onSpeed);
    minusBtn.removeEventListener('click', onMinus);
    plusBtn.removeEventListener('click', onPlus);
    countInInput.removeEventListener('change', onCountInChange);
    twoBeatsInput.removeEventListener('change', onTwoBeatsChange);
    leftyInput.removeEventListener('change', onLeftHandedInput);
    clickInput.removeEventListener('change', onClickChange);
    drumInput.removeEventListener('change', onDrumChange);
    patternListEl.removeEventListener('click', onPattern);
    listEl.removeEventListener('click', onPick);
    window.removeEventListener('loud:left-handed', onLeftHandedEvent);
  };
}
