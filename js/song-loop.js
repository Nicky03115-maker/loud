// Section loop for song pages (v383, v419, v421, v427).
// Loaded only when "Loop a section" is pressed.
// Uses the per-song speed saved in loud.songPractice.v1 and saves a speed change
// there too. v421 adds "Speed up each pass": each full pass adds 5 percent up
// to 100 percent, never below the saved speed. The saved speed does not change
// because of the ramp. Stopping or leaving resets to saved speed. v427 follows the
// current chord in the main chart, inside the looped section only. Chords only.
// v519 turns the old fixed 2-beat count-in into a saved Count-in control
// (Off / 1 bar). One bar is 4 clicks at the section tempo, first click accented.

import { store } from './store.js';
import { icon } from './icons.js';
import { chordDiagram } from './diagrams.js';
import { resolveChord, easyChordFor } from './core-data.js';
import { CHORD_LIBRARY } from './chord-library.js';
import { playClick } from './metronome.js';

const BEATS_PER_BAR = 4;
const COUNT_IN_BEATS = BEATS_PER_BAR;
const MIN_SPEED = 50;
const MAX_SPEED = 100;
const RAMP_STEP = 5;
const LIB_BY_NAME = new Map(CHORD_LIBRARY.map((shape) => [shape.name, shape]));

function esc(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function snapSpeed(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return MAX_SPEED;
  return clamp(Math.round(number / 5) * 5, MIN_SPEED, MAX_SPEED);
}

function cleanChords(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((chord) => {
      if (typeof chord === 'string') return chord.trim();
      if (chord && typeof chord.name === 'string') return chord.name.trim();
      return '';
    })
    .filter(Boolean);
}

function fallbackSections(song) {
  const progression = Array.isArray(song.progression) ? cleanChords(song.progression) : [];
  const chords = cleanChords(song.chords);
  const source = progression.length ? progression : chords;
  if (!source.length) return [];
  const bars = [];
  for (let index = 0; index < source.length; index += BEATS_PER_BAR) {
    bars.push(source.slice(index, index + BEATS_PER_BAR));
  }
  return [{ name: 'Whole song', bars, repeat: 1 }];
}

export function buildLoopSections(song) {
  const songBpm = clamp(Number(song?.bpm) || 100, 40, 220);
  const source = Array.isArray(song?.sections) && song.sections.length
    ? song.sections
    : fallbackSections(song || {});
  const sections = [];
  source.forEach((raw, sourceIndex) => {
    if (!raw || typeof raw !== 'object') return;
    const name = String(raw.name || `Part ${sourceIndex + 1}`).trim() || `Part ${sourceIndex + 1}`;
    const baseBars = (Array.isArray(raw.bars) ? raw.bars : [])
      .map((bar) => cleanChords(bar))
      .filter((bar) => bar.length);
    if (!baseBars.length) return;
    const repeat = clamp(Math.round(Number(raw.repeat) || 1), 1, 16);
    const bars = [];
    for (let repeatIndex = 0; repeatIndex < repeat; repeatIndex += 1) {
      baseBars.forEach((chords, barIndex) => {
        bars.push({ chords: chords.slice(), barIndex, repeatIndex });
      });
    }
    const chordCount = bars.reduce((total, bar) => total + bar.chords.length, 0);
    sections.push({
      index: sections.length,
      sourceIndex,
      name,
      bpm: songBpm,
      repeat,
      baseBarCount: baseBars.length,
      barCount: bars.length,
      chordCount,
      bars
    });
  });
  return sections;
}

function chordShapeFor(song, rawName) {
  const name = String(rawName || '').trim() || 'C';
  const rawList = song && Array.isArray(song.chords) ? song.chords : [];
  const raw = rawList.find((chord) => chord && chord.name === name) || resolveChord(name) || null;
  const isTuned = Boolean(raw && raw.tuning && raw.tuningLabel);
  const lib = !isTuned ? LIB_BY_NAME.get(name) : null;
  const libShapes = lib && Array.isArray(lib.shapes) ? lib.shapes : [];
  const libShape = libShapes.find((item) => item.isEasy) || libShapes[0] || null;
  if (libShape) {
    return {
      name,
      full: lib.full || (raw && raw.full) || name,
      diagram: {
        ...libShape.diagram,
        name,
        variant: libShape.isEasy ? 'Easy' : libShape.label || '',
        frets: libShape.frets,
        fingers: libShape.fingers,
        barre: libShape.barre || null,
        startFret: libShape.startFret
      },
      label: libShape.isEasy ? 'Easy shape' : (libShape.position || 'Shape'),
      tip: libShape.tip || ''
    };
  }
  if (!raw) return { name, full: name, diagram: null, label: '', tip: '' };
  const easy = easyChordFor(raw);
  const shape = easy || raw;
  return {
    name,
    full: raw.full || name,
    diagram: {
      ...shape,
      name,
      variant: shape.variant || (easy ? 'Easy' : ''),
      tuning: raw.tuning || shape.tuning
    },
    label: easy ? 'Easy shape' : 'Shape',
    tip: shape.tip || raw.tip || ''
  };
}

function diagramMarkup(shape) {
  const art = shape.diagram ? chordDiagram(shape.diagram) : '';
  return `
    <figure class="section-loop-diagram">
      <div class="section-loop-diagram-head">
        <strong class="section-loop-diagram-name">${esc(shape.name)}</strong>
        ${shape.label ? `<span class="section-loop-diagram-label">${esc(shape.label)}</span>` : ''}
      </div>
      <div class="chord-diagram">${art}</div>
      <figcaption class="section-loop-diagram-tip">${esc(shape.tip || shape.full || shape.name)}</figcaption>
    </figure>
  `;
}

export function mountSectionLoop(container, song, options = {}) {
  const noop = () => {};
  if (!container) return Object.assign(noop, { setChords: noop });
  const sections = buildLoopSections(song);
  if (!sections.length) {
    container.innerHTML = '<section class="sheet song-section song-section-loop"><p class="section-copy">No chart sections are saved for this song yet.</p></section>';
    return Object.assign(noop, { setChords: noop });
  }

  const songBpm = clamp(Number(song?.bpm) || 100, 40, 220);
  const savedSettings = store.getSongPlayAlong(song && song.id);
  const onClose = typeof options.onClose === 'function' ? options.onClose : noop;
  const followChart = options.followChart && typeof options.followChart === 'object' ? options.followChart : null;
  let mapChord = typeof options.mapChord === 'function' ? options.mapChord : (name) => name;

  let disposed = false;
  let phase = 'pick';
  let pausedFrom = '';
  let selectedIndex = -1;
  let section = null;
  let bars = [];
  let activeBar = -1;
  let currentBeat = 0;
  let countInBeat = 0;
  let passes = 0;
  let savedSpeedPercent = snapSpeed(savedSettings && savedSettings.speed);
  let speedPercent = savedSpeedPercent;
  let rampOn = Boolean(savedSettings && savedSettings.speedRamp);
  let followOn = !savedSettings || savedSettings.followChords !== false;
  let countInOn = Boolean(savedSettings && savedSettings.loopCountIn === true);
  let beatTimer = 0;
  let nextBeatAt = 0;
  let runToken = 0;
  let audio = null;
  let blockEls = [];
  let followOwner = null;
  let followTimer = 0;
  let beatStartedAt = performance.now();
  let lastFollowKey = '';
  const shapeCache = new Map();

  container.innerHTML = `
    <section class="sheet song-section song-section-loop" data-section-loop-stage data-loop-stage
      data-phase="pick" data-section-index="-1" data-section-name="" data-active-index="0" data-active-chords=""
      data-passes="0" data-bpm="${songBpm}" data-song-bpm="${songBpm}" data-speed="${savedSpeedPercent}" data-saved-speed="${savedSpeedPercent}"
      data-ramp="${rampOn ? 'on' : 'off'}" data-ramp-pass="1" data-ramp-speed="${savedSpeedPercent}" data-at-full-speed="false"
      data-countin="0" data-countin-option="${countInOn ? '1' : '0'}" data-beat="1"
      aria-labelledby="section-loop-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Section loop</p>
          <h2 id="section-loop-title">Loop a section</h2>
        </div>
        <button type="button" class="btn btn-ghost section-loop-done" data-loop-done data-section-loop-done>Done</button>
      </div>
      <div class="section-loop-picker" data-loop-picker data-section-loop-picker>
        <p class="section-copy">Pick a part of the song. With Count-in on, LOUD plays one bar of clicks first. Then it loops those chords at the song tempo. Chords only.</p>
        <ul class="section-loop-list">
          ${sections.map((item) => `
            <li>
              <button type="button" class="section-loop-pick" data-loop-pick="${item.index}" data-section-loop-pick
                aria-label="Loop ${esc(item.name)}, ${item.chordCount} ${item.chordCount === 1 ? 'chord' : 'chords'}">
                <span class="section-loop-pick-copy">
                  <strong class="section-loop-pick-name">${esc(item.name)}</strong>
                  <span class="section-loop-pick-meta">${item.chordCount} ${item.chordCount === 1 ? 'chord' : 'chords'} · ${item.barCount} ${item.barCount === 1 ? 'bar' : 'bars'}</span>
                </span>
                <span class="section-loop-pick-action">Loop</span>
              </button>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="section-loop-player" data-loop-player data-section-loop-player hidden>
        <div class="section-loop-top">
          <div class="section-loop-title-wrap">
            <p class="eyebrow">Now looping</p>
            <h3 class="section-loop-name" data-loop-name></h3>
            <p class="section-loop-sub" data-loop-sub></p>
          </div>
          <div class="section-loop-passes-box" role="status" aria-live="polite">
            <span class="section-loop-passes-label">Full passes</span>
            <strong class="section-loop-passes" data-loop-passes data-section-loop-passes aria-label="Full passes: 0">0</strong>
          </div>
        </div>
        <div class="section-loop-countin" data-loop-countin data-section-loop-countin hidden>
          <div class="section-loop-countin-copy">
            <p class="eyebrow">Count-in</p>
            <p class="section-loop-countin-text" data-loop-countin-text>1 bar before each pass</p>
          </div>
          <strong class="section-loop-countin-num" data-loop-countin-num aria-hidden="true">1</strong>
        </div>
        <div class="section-loop-now" data-loop-now>
          <div class="section-loop-now-top">
            <div class="section-loop-now-copy">
              <p class="eyebrow">Current chord</p>
              <p class="section-loop-current-name" data-loop-current-name></p>
              <p class="section-loop-current-full" data-loop-current-full></p>
              <p class="section-loop-current-where" data-loop-current-where></p>
            </div>
            <div class="section-loop-beat-box">
              <span class="section-loop-beat-label">Beat</span>
              <span class="section-loop-beat" data-loop-beat>Beat 1 of 4</span>
              <span class="section-loop-beat-dots" data-loop-beat-dots aria-hidden="true">
                ${Array.from({ length: BEATS_PER_BAR }, (_, index) => `<span class="section-loop-beat-dot" data-loop-beat-dot="${index}"></span>`).join('')}
              </span>
            </div>
          </div>
          <div class="section-loop-diagrams" data-loop-diagrams></div>
        </div>
        <div class="section-loop-next">
          <div class="section-loop-next-copy">
            <p class="eyebrow">Next chord</p>
            <strong data-loop-next-name></strong>
            <span class="section-loop-next-meta" data-loop-next-meta></span>
          </div>
          <span class="section-loop-next-arrow" aria-hidden="true">${icon('arrowRight')}</span>
        </div>
        <div class="section-loop-strip-wrap">
          <div class="section-loop-strip-head">
            <p class="eyebrow">Chords in this section</p>
            <span class="section-loop-strip-count" data-loop-strip-count></span>
          </div>
          <ol class="section-loop-strip" data-loop-strip></ol>
        </div>
        <div class="section-loop-actions">
          <button type="button" class="btn btn-primary section-loop-pause" data-loop-pause data-section-loop-pause>Pause</button>
        </div>
        <div class="section-loop-countin-control" data-loop-countin-control>
          <span class="eyebrow" id="section-loop-countin-label">Count-in</span>
          <div class="section-loop-countin-group" role="group" aria-labelledby="section-loop-countin-label" data-loop-countin-group>
            <button type="button" class="section-loop-countin-btn${countInOn ? '' : ' is-active'}" data-loop-countin-option="0" aria-pressed="${countInOn ? 'false' : 'true'}">Off</button>
            <button type="button" class="section-loop-countin-btn${countInOn ? ' is-active' : ''}" data-loop-countin-option="1" aria-pressed="${countInOn ? 'true' : 'false'}">1 bar</button>
          </div>
        </div>
        <label class="section-loop-speed" for="section-loop-speed">
          <span class="section-loop-speed-head">
            <span class="eyebrow">Speed</span>
            <strong class="section-loop-speed-value" data-loop-speed-label>100% · ${Math.round(songBpm)} BPM</strong>
          </span>
          <input id="section-loop-speed" class="range section-loop-speed-range" type="range" min="${MIN_SPEED}" max="${MAX_SPEED}" step="5" value="${savedSpeedPercent}"
            data-loop-speed data-section-loop-speed aria-label="Loop speed, 50 to 100 percent of song tempo in 5 percent steps">
          <span class="section-loop-speed-ends"><span>50% · Slow</span><span>100% · Song tempo</span></span>
        </label>
        <div class="section-loop-ramp" data-loop-ramp-box>
          <button type="button" class="btn btn-secondary section-loop-ramp-toggle" data-loop-ramp-toggle data-section-loop-ramp-toggle aria-pressed="${rampOn ? 'true' : 'false'}">Speed up each pass: ${rampOn ? 'on' : 'off'}</button>
          <p class="section-loop-ramp-line" data-loop-ramp-line role="status" aria-live="polite">Ramp off · Saved speed ${savedSpeedPercent}%</p>
        </div>
        <p class="section-loop-status fineprint" data-loop-status role="status" aria-live="polite"></p>
      </div>
    </section>
  `;

  const stage = container.querySelector('[data-section-loop-stage]');
  const picker = container.querySelector('[data-loop-picker]');
  const player = container.querySelector('[data-loop-player]');
  const pickBtns = [...container.querySelectorAll('[data-loop-pick]')];
  const doneBtn = container.querySelector('[data-loop-done]');
  const pauseBtn = container.querySelector('[data-loop-pause]');
  const countInOptionBtns = [...container.querySelectorAll('[data-loop-countin-option]')];
  const speedInput = container.querySelector('[data-loop-speed]');
  const speedLabel = container.querySelector('[data-loop-speed-label]');
  const rampToggleBtn = container.querySelector('[data-loop-ramp-toggle]');
  const rampLineEl = container.querySelector('[data-loop-ramp-line]');
  const passesEl = container.querySelector('[data-loop-passes]');
  const countInBox = container.querySelector('[data-loop-countin]');
  const countInNum = container.querySelector('[data-loop-countin-num]');
  const countInText = container.querySelector('[data-loop-countin-text]');
  const nameEl = container.querySelector('[data-loop-name]');
  const subEl = container.querySelector('[data-loop-sub]');
  const currentNameEl = container.querySelector('[data-loop-current-name]');
  const currentFullEl = container.querySelector('[data-loop-current-full]');
  const currentWhereEl = container.querySelector('[data-loop-current-where]');
  const beatEl = container.querySelector('[data-loop-beat]');
  const beatDots = [...container.querySelectorAll('[data-loop-beat-dot]')];
  const diagramsEl = container.querySelector('[data-loop-diagrams]');
  const nextNameEl = container.querySelector('[data-loop-next-name]');
  const nextMetaEl = container.querySelector('[data-loop-next-meta]');
  const stripEl = container.querySelector('[data-loop-strip]');
  const stripCountEl = container.querySelector('[data-loop-strip-count]');
  const statusEl = container.querySelector('[data-loop-status]');

  function effectiveBpm() {
    return songBpm * (speedPercent / 100);
  }

  function beatDuration() {
    return (60 / effectiveBpm()) * 1000;
  }

  function mappedName(raw) {
    const mapped = mapChord(raw);
    return String(mapped || raw || '').trim() || 'C';
  }

  function clearFollowTimer() {
    if (followTimer) {
      clearTimeout(followTimer);
      followTimer = 0;
    }
  }

  function currentFollowChordIndex(bar) {
    const count = bar && Array.isArray(bar.chords) ? bar.chords.length : 0;
    if (count <= 1) return 0;
    const elapsed = Math.max(0, Math.min(1, (performance.now() - beatStartedAt) / Math.max(1, beatDuration())));
    const progress = Math.max(0, currentBeat) + elapsed;
    return Math.min(count - 1, Math.max(0, Math.floor((progress * count) / BEATS_PER_BAR)));
  }

  function updateFollowChart() {
    if (!followChart || !followOwner || !followOn || phase !== 'playing' || disposed || !section || activeBar < 0) return;
    const bar = bars[activeBar];
    if (!bar || !Array.isArray(bar.chords) || !bar.chords.length) return;
    const chordIndex = currentFollowChordIndex(bar);
    const chordName = mappedName(bar.chords[chordIndex]);
    const key = `${activeBar}:${chordIndex}:${chordName}`;
    if (key === lastFollowKey) return;
    lastFollowKey = key;
    followChart.update(followOwner, { index: activeBar, chordIndex, chordName });
  }

  function scheduleFollowChord() {
    clearFollowTimer();
    if (!followChart || !followOwner || !followOn || phase !== 'playing' || disposed || !section || activeBar < 0) return;
    const bar = bars[activeBar];
    const count = bar && Array.isArray(bar.chords) ? bar.chords.length : 0;
    if (!bar || count <= 1) return;
    const ms = Math.max(1, beatDuration());
    const elapsed = Math.max(0, Math.min(1, (performance.now() - beatStartedAt) / ms));
    const progress = Math.max(0, currentBeat) + elapsed;
    const chordBeats = BEATS_PER_BAR / count;
    const nextBoundary = (Math.floor((progress / chordBeats) + 1e-6) + 1) * chordBeats;
    let remaining = nextBoundary - progress;
    if (remaining <= 0.001) remaining = chordBeats;
    const delay = Math.max(12, remaining * ms);
    const token = runToken;
    followTimer = setTimeout(() => {
      followTimer = 0;
      if (disposed || phase !== 'playing' || token !== runToken) return;
      updateFollowChart();
      scheduleFollowChord();
    }, delay);
  }

  function startFollowChart() {
    if (!followChart || !followOn || disposed || phase !== 'playing' || !section || activeBar < 0) return;
    followOwner = followChart.start({
      mode: 'loop',
      sectionIndex: section.sourceIndex !== undefined ? section.sourceIndex : section.index
    });
    lastFollowKey = '';
    updateFollowChart();
    scheduleFollowChord();
  }

  function clearFollow(reset = false, stopOwner = false) {
    clearFollowTimer();
    const owner = followOwner;
    if (followChart && owner) {
      if (stopOwner) followChart.stop(owner);
      else followChart.clear(owner, { reset });
    }
    followOwner = null;
    lastFollowKey = '';
  }

  function pulseFollowClock() {
    beatStartedAt = performance.now();
    lastFollowKey = '';
    if (!followOn || !followChart || phase !== 'playing') return;
    if (!followOwner) {
      startFollowChart();
      return;
    }
    updateFollowChart();
    scheduleFollowChord();
  }

  function shapeForMapped(name) {
    if (!shapeCache.has(name)) shapeCache.set(name, chordShapeFor(song, name));
    return shapeCache.get(name);
  }

  function setPhase(nextPhase) {
    phase = nextPhase;
    stage.dataset.phase = phase;
    stage.dataset.pausedFrom = pausedFrom || '';
    stage.dataset.activeIndex = String(Math.max(0, activeBar));
    player.hidden = phase === 'pick';
    picker.hidden = phase !== 'pick';
    doneBtn.disabled = false;
    pauseBtn.textContent = phase === 'paused' ? 'Resume' : 'Pause';
    pauseBtn.setAttribute('aria-label', phase === 'paused' ? 'Resume section loop' : 'Pause section loop');
    pauseBtn.disabled = phase === 'pick';
    if (statusEl) {
      if (phase === 'pick') {
        statusEl.textContent = 'Pick a section to loop.';
      } else if (phase === 'countin') {
        statusEl.textContent = passes === 0
          ? 'Count in. The section starts after 1 bar.'
          : `Count in. Pass ${passes + 1} starts after 1 bar.`;
      } else if (phase === 'playing') {
        statusEl.textContent = `Looping ${section.name}. Follow the chord blocks.`;
      } else {
        statusEl.textContent = pausedFrom === 'countin'
          ? 'Paused. Press Resume to finish the count in.'
          : 'Paused. Press Resume to pick up in the same place.';
      }
    }
  }

  function renderBars() {
    stripEl.innerHTML = bars.map((bar, index) => {
      const chordText = bar.chords.map(mappedName).join(' · ');
      return `
        <li class="section-loop-block" data-loop-block="${index}" data-section-loop-block="${index}"
          data-chords="${esc(chordText)}"
          aria-label="Bar ${index + 1} of ${bars.length}, ${esc(section.name)}, ${esc(chordText)}">
          <span class="section-loop-block-section">${esc(section.name)}</span>
          <strong class="section-loop-block-chord">${esc(chordText)}</strong>
          <span class="section-loop-block-bar">Bar ${index + 1}</span>
        </li>
      `;
    }).join('');
    blockEls = [...stripEl.querySelectorAll('[data-loop-block]')];
    stripCountEl.textContent = `${bars.length} ${bars.length === 1 ? 'bar' : 'bars'} · ${section.chordCount} ${section.chordCount === 1 ? 'chord' : 'chords'}`;
  }

  function paintPasses() {
    passesEl.textContent = String(passes);
    passesEl.setAttribute('aria-label', `Full passes: ${passes}`);
    stage.dataset.passes = String(passes);
  }

  function paintCountInOption() {
    stage.dataset.countinOption = countInOn ? '1' : '0';
    countInOptionBtns.forEach((button) => {
      const selected = (button.dataset.loopCountinOption === '1') === countInOn;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
  }

  function paintRamp() {
    const fullSpeed = rampOn && speedPercent >= MAX_SPEED;
    if (rampToggleBtn) {
      rampToggleBtn.textContent = `Speed up each pass: ${rampOn ? 'on' : 'off'}`;
      rampToggleBtn.setAttribute('aria-pressed', rampOn ? 'true' : 'false');
    }
    if (rampLineEl) {
      if (!rampOn) rampLineEl.textContent = `Ramp off · Saved speed ${savedSpeedPercent}%`;
      else if (fullSpeed) rampLineEl.textContent = `Pass ${passes + 1}, ${speedPercent}% · Reached full speed`;
      else rampLineEl.textContent = `Pass ${passes + 1}, ${speedPercent}%`;
    }
    stage.dataset.ramp = rampOn ? 'on' : 'off';
    stage.dataset.rampPass = String(passes + 1);
    stage.dataset.rampSpeed = String(speedPercent);
    stage.dataset.savedSpeed = String(savedSpeedPercent);
    stage.dataset.atFullSpeed = fullSpeed ? 'true' : 'false';
  }

  function paintSpeed() {
    const bpm = effectiveBpm();
    const rounded = Math.round(bpm * 10) / 10;
    if (speedInput) {
      speedInput.value = String(speedPercent);
      speedInput.setAttribute('aria-valuetext', `${speedPercent} percent, ${Math.round(bpm)} beats per minute`);
      const fill = ((speedPercent - MIN_SPEED) / (MAX_SPEED - MIN_SPEED)) * 100;
      speedInput.style.setProperty('--range-fill', `${fill}%`);
    }
    if (speedLabel) speedLabel.textContent = `${speedPercent}% · ${Math.round(bpm)} BPM`;
    stage.dataset.speed = String(speedPercent);
    stage.dataset.bpm = String(rounded);
    paintRamp();
  }

  function paintBeat() {
    const inCountIn = phase === 'countin' || (phase === 'paused' && pausedFrom === 'countin');
    const showCountIn = inCountIn;
    countInBox.hidden = !showCountIn;
    if (showCountIn) {
      const beat = clamp(countInBeat || 1, 1, COUNT_IN_BEATS);
      countInNum.textContent = String(beat);
      countInText.textContent = `1 bar before each pass · Beat ${beat} of ${COUNT_IN_BEATS}`;
      stage.dataset.countin = String(beat);
      stage.dataset.beat = String(beat);
      beatEl.textContent = `Beat ${beat} of ${COUNT_IN_BEATS}`;
      beatDots.forEach((dot, index) => {
        dot.classList.toggle('is-current', index + 1 === beat);
        dot.classList.toggle('is-past', index + 1 < beat);
      });
    } else {
      const beat = clamp(currentBeat + 1, 1, BEATS_PER_BAR);
      stage.dataset.countin = '0';
      stage.dataset.beat = String(beat);
      beatEl.textContent = `Beat ${beat} of ${BEATS_PER_BAR}`;
      beatDots.forEach((dot, index) => {
        dot.classList.toggle('is-current', index + 1 === beat);
        dot.classList.toggle('is-past', index + 1 < beat);
      });
    }
  }

  function paintActive() {
    if (!section) return;
    const inCountIn = phase === 'countin' || (phase === 'paused' && pausedFrom === 'countin');
    const hasActive = !inCountIn && activeBar >= 0;
    const displayIndex = hasActive ? activeBar : 0;
    const bar = bars[displayIndex];
    if (!bar) return;
    const chordText = bar.chords.map(mappedName).join(' · ');
    const shapes = bar.chords.map((chord) => shapeForMapped(mappedName(chord)));
    stage.dataset.activeIndex = String(displayIndex);
    stage.dataset.activeChords = chordText;
    stage.dataset.sectionName = section.name;
    currentNameEl.textContent = chordText;
    currentFullEl.textContent = shapes.map((shape) => shape.full || shape.name).filter(Boolean).join(' · ');
    currentWhereEl.textContent = `Bar ${displayIndex + 1} of ${bars.length} · ${section.name}`;
    diagramsEl.innerHTML = shapes.map(diagramMarkup).join('');
    let nextIndex = displayIndex + 1;
    let nextMeta = '';
    if (hasActive && nextIndex >= bars.length) {
      nextIndex = 0;
      nextMeta = `Next pass · Bar 1 of ${bars.length} · ${section.name}`;
    } else if (!hasActive) {
      nextMeta = `After count in · Bar ${displayIndex + 1} of ${bars.length} · ${section.name}`;
    } else {
      nextMeta = `Bar ${nextIndex + 1} of ${bars.length} · ${section.name}`;
    }
    const nextBar = bars[nextIndex] || bars[0];
    nextNameEl.textContent = nextBar.chords.map(mappedName).join(' · ');
    nextMetaEl.textContent = nextMeta;
    blockEls.forEach((el, index) => {
      const isActive = hasActive && index === activeBar;
      const isDone = hasActive && index < activeBar;
      const isNext = hasActive && activeBar + 1 < bars.length && index === activeBar + 1;
      el.classList.toggle('is-active', isActive);
      el.classList.toggle('is-done', isDone);
      el.classList.toggle('is-next', isNext);
      if (isActive) el.setAttribute('aria-current', 'true');
      else el.removeAttribute('aria-current');
    });
    if (hasActive) {
      const activeEl = blockEls[activeBar];
      if (activeEl && typeof activeEl.scrollIntoView === 'function') {
        activeEl.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'auto' });
      }
    }
  }

  function paintAll() {
    setPhase(phase);
    paintPasses();
    paintSpeed();
    paintCountInOption();
    paintBeat();
    paintActive();
  }

  function clearBeatTimer() {
    if (beatTimer) {
      clearTimeout(beatTimer);
      beatTimer = 0;
    }
  }

  function closeAudio() {
    if (audio) {
      try {
        const ctx = audio;
        audio = null;
        if (typeof ctx.close === 'function') ctx.close().catch(() => {});
      } catch {
        audio = null;
      }
    }
  }

  async function ensureAudio() {
    if (audio && audio.state !== 'closed') {
      if (audio.state === 'suspended' && typeof audio.resume === 'function') {
        try { await audio.resume(); } catch { /* audio can stay suspended */ }
      }
      return audio;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audio = new Ctx();
    if (audio.state === 'suspended') {
      try { await audio.resume(); } catch { /* audio can stay suspended */ }
    }
    return audio;
  }

  function clickBeat(accent, medium = false) {
    if (!store.getSoundOn() || !audio || audio.state === 'closed') return;
    try {
      playClick(audio, audio.currentTime + 0.01, accent, medium);
    } catch {
      // The click is a bonus; the loop must keep running without audio.
    }
  }

  function scheduleNextBeat() {
    clearBeatTimer();
    if (disposed) return;
    const token = runToken;
    const delay = Math.max(0, nextBeatAt - performance.now());
    beatTimer = setTimeout(() => {
      beatTimer = 0;
      if (disposed || token !== runToken) return;
      onBeatTick();
    }, delay);
  }

  function startCountIn() {
    runToken += 1;
    const token = runToken;
    clearBeatTimer();
    clearFollow(false, true);
    closeAudio();
    phase = 'countin';
    pausedFrom = '';
    countInBeat = 1;
    currentBeat = 0;
    activeBar = -1;
    setPhase(phase);
    paintActive();
    paintBeat();
    stage.dataset.countin = '1';
    ensureAudio().then(() => {
      if (disposed || token !== runToken || phase !== 'countin') return;
      clickBeat(true, false);
      nextBeatAt = performance.now() + beatDuration();
      scheduleNextBeat();
    });
  }

  function startLoopNow() {
    runToken += 1;
    const token = runToken;
    clearBeatTimer();
    clearFollow(false, true);
    closeAudio();
    phase = 'playing';
    pausedFrom = '';
    countInBeat = 0;
    currentBeat = 0;
    activeBar = 0;
    setPhase(phase);
    paintActive();
    paintBeat();
    ensureAudio().then(() => {
      if (disposed || token !== runToken || phase !== 'playing') return;
      beatStartedAt = performance.now();
      clickBeat(true, false);
      pulseFollowClock();
      nextBeatAt = performance.now() + beatDuration();
      scheduleNextBeat();
    });
  }

  function beginPass() {
    phase = 'playing';
    pausedFrom = '';
    activeBar = 0;
    currentBeat = 0;
    countInBeat = 0;
    setPhase(phase);
    paintActive();
    paintBeat();
  }

  function onBeatTick() {
    if (disposed) return;
    if (phase === 'countin') {
      if (countInBeat < COUNT_IN_BEATS) {
        countInBeat += 1;
        paintBeat();
        if (statusEl && passes > 0) statusEl.textContent = `Count in. Pass ${passes + 1} starts after 1 bar.`;
        clickBeat(false, false);
      } else {
        beginPass();
        clickBeat(true, false);
      }
    } else if (phase === 'playing') {
      if (currentBeat < BEATS_PER_BAR - 1) {
        currentBeat += 1;
        paintBeat();
        clickBeat(false, currentBeat === 2);
      } else if (activeBar + 1 < bars.length) {
        activeBar += 1;
        currentBeat = 0;
        paintActive();
        paintBeat();
        clickBeat(true, false);
      } else {
        passes += 1;
        paintPasses();
        if (rampOn) {
          speedPercent = Math.max(savedSpeedPercent, Math.min(MAX_SPEED, speedPercent + RAMP_STEP));
          paintSpeed();
        } else {
          paintRamp();
        }
        clearFollow(false, true);
        if (countInOn) {
          phase = 'countin';
          pausedFrom = '';
          countInBeat = 1;
          activeBar = -1;
          currentBeat = 0;
          setPhase(phase);
          paintActive();
          paintBeat();
          clickBeat(true, false);
        } else {
          phase = 'playing';
          pausedFrom = '';
          countInBeat = 0;
          activeBar = 0;
          currentBeat = 0;
          setPhase(phase);
          paintActive();
          paintBeat();
          clickBeat(true, false);
        }
      }
    } else {
      return;
    }
    if (phase === 'playing') pulseFollowClock();
    nextBeatAt = Math.max(nextBeatAt + beatDuration(), performance.now() + 4);
    scheduleNextBeat();
  }

  function pausePlayback() {
    if (phase !== 'countin' && phase !== 'playing') return;
    pausedFrom = phase;
    phase = 'paused';
    runToken += 1;
    clearBeatTimer();
    clearFollow(true, false);
    closeAudio();
    setPhase(phase);
    paintBeat();
    paintActive();
    resetRampSpeed();
  }

  function resumePlayback() {
    if (phase !== 'paused') return;
    runToken += 1;
    const token = runToken;
    phase = pausedFrom === 'countin' ? 'countin' : 'playing';
    pausedFrom = '';
    setPhase(phase);
    paintBeat();
    paintActive();
    ensureAudio().then(() => {
      if (disposed || token !== runToken || phase === 'paused' || phase === 'pick') return;
      if (phase === 'playing') {
        beatStartedAt = performance.now();
        startFollowChart();
      }
      if (phase === 'countin') clickBeat(countInBeat === 1, false);
      else clickBeat(currentBeat === 0, currentBeat === 2);
      nextBeatAt = performance.now() + beatDuration();
      scheduleNextBeat();
    });
  }

  function togglePause() {
    if (phase === 'paused') resumePlayback();
    else if (phase === 'countin' || phase === 'playing') pausePlayback();
  }

  function setSpeed(rawValue) {
    const next = snapSpeed(rawValue);
    if (next === speedPercent) return;
    speedPercent = next;
    savedSpeedPercent = next;
    if (song && song.id) store.setSongPlayAlong(song.id, { speed: speedPercent });
    paintSpeed();
    if (!disposed && beatTimer && (phase === 'countin' || phase === 'playing')) {
      clearBeatTimer();
      nextBeatAt = performance.now() + beatDuration();
      scheduleNextBeat();
      if (phase === 'playing') pulseFollowClock();
    }
  }

  function resetRampSpeed() {
    if (speedPercent === savedSpeedPercent) {
      paintRamp();
      return;
    }
    speedPercent = savedSpeedPercent;
    paintSpeed();
  }

  function setRamp(next) {
    const value = next === true;
    if (value === rampOn) {
      paintRamp();
      return;
    }
    rampOn = value;
    if (song && song.id) store.setSongPlayAlong(song.id, { speedRamp: rampOn });
    if (!rampOn) speedPercent = savedSpeedPercent;
    paintSpeed();
    if (!disposed && beatTimer && (phase === 'countin' || phase === 'playing')) {
      clearBeatTimer();
      nextBeatAt = performance.now() + beatDuration();
      scheduleNextBeat();
      if (phase === 'playing') pulseFollowClock();
    }
  }

  function startSection(index) {
    const picked = sections[index];
    if (!picked) return;
    runToken += 1;
    clearBeatTimer();
    closeAudio();
    selectedIndex = picked.index;
    section = picked;
    bars = picked.bars;
    passes = 0;
    activeBar = -1;
    currentBeat = 0;
    countInBeat = 0;
    pausedFrom = '';
    const sectionSettings = store.getSongPlayAlong(song && song.id);
    savedSpeedPercent = snapSpeed(sectionSettings && sectionSettings.speed);
    rampOn = Boolean(sectionSettings && sectionSettings.speedRamp);
    followOn = sectionSettings.followChords !== false;
    speedPercent = savedSpeedPercent;
    shapeCache.clear();
    picker.hidden = true;
    player.hidden = false;
    nameEl.textContent = section.name;
    subEl.textContent = `${section.chordCount} ${section.chordCount === 1 ? 'chord' : 'chords'} · ${section.barCount} ${section.barCount === 1 ? 'bar' : 'bars'} · ${Math.round(songBpm)} BPM song tempo`;
    stage.dataset.sectionIndex = String(section.index);
    stage.dataset.sectionName = section.name;
    stage.dataset.activeIndex = '0';
    stage.dataset.activeChords = bars[0].chords.map(mappedName).join(' · ');
    renderBars();
    paintPasses();
    paintSpeed();
    paintCountInOption();
    if (countInOn) startCountIn();
    else startLoopNow();
    if (typeof stage.scrollIntoView === 'function') {
      try { stage.scrollIntoView({ block: 'start', behavior: 'auto' }); } catch { /* ignore scroll */ }
    }
  }

  function onPickClick(event) {
    const btn = event.currentTarget;
    const index = Number(btn.dataset.loopPick);
    if (!Number.isFinite(index)) return;
    startSection(index);
  }

  function onDoneClick() {
    if (disposed) return;
    resetRampSpeed();
    clearFollow(false, true);
    onClose();
  }

  function onPauseClick() {
    togglePause();
  }

  function onSpeedInput() {
    setSpeed(speedInput.value);
  }

  function onRampClick() {
    setRamp(!rampOn);
  }

  function setCountInOn(next) {
    const value = next === true;
    if (value === countInOn) {
      paintCountInOption();
      return;
    }
    countInOn = value;
    if (song && song.id) store.setSongPlayAlong(song.id, { loopCountIn: countInOn });
    paintCountInOption();
    if (disposed) return;
    if (!countInOn && (phase === 'countin' || (phase === 'paused' && pausedFrom === 'countin'))) {
      runToken += 1;
      const token = runToken;
      clearBeatTimer();
      clearFollow(false, true);
      closeAudio();
      beginPass();
      ensureAudio().then(() => {
        if (disposed || token !== runToken || phase !== 'playing') return;
        beatStartedAt = performance.now();
        clickBeat(true, false);
        pulseFollowClock();
        nextBeatAt = performance.now() + beatDuration();
        scheduleNextBeat();
      });
    }
  }

  function onCountInOptionClick(event) {
    setCountInOn(event.currentTarget.dataset.loopCountinOption === '1');
  }

  function onVisibilityChange() {
    if (document.visibilityState === 'hidden') pausePlayback();
  }

  function onPageHide() {
    pausePlayback();
  }

  function onBeforeUnload() {
    pausePlayback();
  }

  function onRouteChange() {
    pausePlayback();
  }

  function onLeftHandedChange() {
    if (disposed) return;
    shapeCache.clear();
    if (!section) return;
    renderBars();
    paintActive();
  }

  pickBtns.forEach((btn) => btn.addEventListener('click', onPickClick));
  doneBtn.addEventListener('click', onDoneClick);
  pauseBtn.addEventListener('click', onPauseClick);
  speedInput.addEventListener('input', onSpeedInput);
  speedInput.addEventListener('change', onSpeedInput);
  if (rampToggleBtn) rampToggleBtn.addEventListener('click', onRampClick);
  countInOptionBtns.forEach((button) => button.addEventListener('click', onCountInOptionClick));
  window.addEventListener('loud:left-handed', onLeftHandedChange);
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('pagehide', onPageHide);
  window.addEventListener('beforeunload', onBeforeUnload);
  window.addEventListener('hashchange', onRouteChange);

  paintAll();

  function cleanup() {
    if (disposed) return;
    disposed = true;
    speedPercent = savedSpeedPercent;
    runToken += 1;
    clearBeatTimer();
    clearFollow(false, true);
    closeAudio();
    pickBtns.forEach((btn) => btn.removeEventListener('click', onPickClick));
    doneBtn.removeEventListener('click', onDoneClick);
    pauseBtn.removeEventListener('click', onPauseClick);
    speedInput.removeEventListener('input', onSpeedInput);
    speedInput.removeEventListener('change', onSpeedInput);
    if (rampToggleBtn) rampToggleBtn.removeEventListener('click', onRampClick);
    countInOptionBtns.forEach((button) => button.removeEventListener('click', onCountInOptionClick));
    window.removeEventListener('loud:left-handed', onLeftHandedChange);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    window.removeEventListener('pagehide', onPageHide);
    window.removeEventListener('beforeunload', onBeforeUnload);
    window.removeEventListener('hashchange', onRouteChange);
    if (container.contains(stage)) container.innerHTML = '';
  }

  cleanup.setChords = (map) => {
    mapChord = typeof map === 'function' ? map : (name) => name;
    shapeCache.clear();
    if (disposed || !section) return;
    renderBars();
    paintActive();
    if (phase === 'playing' && followOwner && followOn) {
      lastFollowKey = '';
      updateFollowChart();
    }
  };
  return cleanup;
}
