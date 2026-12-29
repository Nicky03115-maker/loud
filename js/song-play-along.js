// Play-along chord timeline for song pages. Loaded only when Nicky presses
// Play along. Uses the existing song chart, diagrams, click, tap tempo and
// metronome tempo setting. Play position stays in memory for this visit only.
// v419 adds a 50 to 100 percent speed slider, minus and plus buttons, a count
// in toggle, and saved per-song speed and count-in in loud.songPractice.v1.

import { store } from './store.js';
import { esc } from './ui.js';
import { icon } from './icons.js';
import { chordDiagram } from './diagrams.js';
import { resolveChord, easyChordFor } from './core-data.js';
import { CHORD_LIBRARY } from './chord-library.js';
import { playClick } from './metronome.js';
import { setupTapTempo } from './tap-tempo.js';

const MIN_BPM = 20;
const MAX_BPM = 240;
const BEATS_PER_BAR = 4;
const SPEED_MIN = 50;
const SPEED_MAX = 100;
const SPEED_STEP = 5;
const LIB_BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));

function clampBpm(value) {
  const number = Math.round(Number(value));
  if (!Number.isFinite(number)) return 90;
  return Math.min(MAX_BPM, Math.max(MIN_BPM, number));
}

function snapSpeed(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return SPEED_MAX;
  return Math.min(SPEED_MAX, Math.max(SPEED_MIN, Math.round(number / SPEED_STEP) * SPEED_STEP));
}

function percentFill(percent) {
  return `${((percent - SPEED_MIN) / (SPEED_MAX - SPEED_MIN)) * 100}%`;
}

function beatWord(count) {
  return `${count} ${count === 1 ? 'beat' : 'beats'}`;
}

// One block per bar, in song order. Repeat marks are expanded just like the
// Follow the chords chart. A bar can hold more than one chord.
export function buildPlayAlongBars(song) {
  if (song && song.fullSong && Array.isArray(song.sections) && song.sections.length) {
    const bars = [];
    song.sections.forEach((section, sectionIndex) => {
      const repeat = Math.max(1, Math.round(Number(section.repeat) || 1));
      const sectionBars = Array.isArray(section.bars) ? section.bars : [];
      for (let repeatIndex = 0; repeatIndex < repeat; repeatIndex += 1) {
        sectionBars.forEach((bar, barIndex) => {
          const chords = Array.isArray(bar) ? bar.slice() : [];
          if (!chords.length) return;
          bars.push({
            chords,
            sectionName: section.name || 'Song',
            sectionIndex,
            repeat,
            repeatIndex,
            barIndex,
            isSectionStart: repeatIndex === 0 && barIndex === 0
          });
        });
      }
    });
    if (bars.length) return bars;
  }
  const fallback = (song && Array.isArray(song.progression) ? song.progression : [])
    .filter((bar) => bar && bar.length)
    .map((bar) => bar.slice());
  const chords = song && Array.isArray(song.chords)
    ? song.chords.map((chord) => (chord && chord.name ? chord.name : String(chord || ''))).filter(Boolean)
    : [];
  const source = fallback.length ? fallback : (chords.length ? [chords] : [['C']]);
  const total = Math.max(BEATS_PER_BAR, source.length);
  return Array.from({ length: total }, (_, index) => ({
    chords: source[index % source.length].slice(),
    sectionName: 'Song',
    sectionIndex: 0,
    repeat: 1,
    repeatIndex: 0,
    barIndex: index,
    isSectionStart: index === 0
  }));
}

function chordShapeFor(song, name) {
  const rawList = song && Array.isArray(song.chords) ? song.chords : [];
  const raw = rawList.find((chord) => chord && chord.name === name) || resolveChord(name) || null;
  const isTuned = Boolean(raw && raw.tuning && raw.tuningLabel);
  const lib = !isTuned ? LIB_BY_NAME.get(name) : null;
  const libShape = lib && Array.isArray(lib.shapes) && lib.shapes.length ? lib.shapes[0] : null;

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

  if (!raw) {
    return { name, full: name, diagram: null, label: '', tip: '' };
  }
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
    label: easy ? 'Easy shape' : (raw.full || 'Shape'),
    tip: shape.tip || raw.tip || ''
  };
}

function speedFill(bpm) {
  return `${((bpm - MIN_BPM) / (MAX_BPM - MIN_BPM)) * 100}%`;
}

export function mountSongPlayAlong(container, song, options = {}) {
  const noop = () => {};
  if (!container) return Object.assign(noop, { setChords: noop });
  const bars = buildPlayAlongBars(song);
  const songBpm = clampBpm(song && song.bpm);
  const savedSettings = store.getSongPlayAlong(song && song.id);
  const chordCache = new Map();
  const followChart = options.followChart && typeof options.followChart === 'object' ? options.followChart : null;

  let mapChord = typeof options.mapChord === 'function' ? options.mapChord : (name) => name;
  let speedPercent = snapSpeed(savedSettings && savedSettings.speed);
  let countInOn = !savedSettings || savedSettings.countIn !== false;
  let followOn = !savedSettings || savedSettings.followChords !== false;
  let bpm = clampBpm(Math.round((songBpm * speedPercent) / 100));
  let phase = 'idle';
  let pausedFrom = 'playing';
  let activeIndex = 0;
  let currentBeat = 0;
  let countInBeat = 0;
  let runToken = 0;
  let beatTimer = 0;
  let nextBeatAt = 0;
  let followOwner = null;
  let followTimer = 0;
  let beatStartedAt = performance.now();
  let lastFollowKey = '';
  let audio = null;
  let disposed = false;

  function mapName(raw) {
    const mapped = mapChord(raw);
    return String(mapped || raw || '').trim() || 'C';
  }

  function mappedChords(bar) {
    return bar.chords.map(mapName);
  }

  function shapesForBar(bar) {
    return mappedChords(bar).map((name) => {
      if (!chordCache.has(name)) chordCache.set(name, chordShapeFor(song, name));
      return chordCache.get(name);
    });
  }

  function blockMarkup(bar, index) {
    const chordText = mappedChords(bar).join(' · ');
    const label = `Bar ${index + 1} of ${bars.length}, ${bar.sectionName}, ${chordText}`;
    return `
      <li class="play-along-block" data-play-along-block="${index}" data-section="${esc(bar.sectionName)}" data-chords="${esc(chordText)}" aria-label="${esc(label)}">
        <span class="play-along-block-section">${esc(bar.sectionName)}</span>
        <strong class="play-along-block-chord">${esc(chordText)}</strong>
        <span class="play-along-block-bar">Bar ${index + 1}</span>
      </li>`;
  }

  const firstBar = bars[0];
  const firstChords = mappedChords(firstBar);
  const firstShapes = shapesForBar(firstBar);
  const firstNext = bars[1] || null;
  const firstNextChords = firstNext ? mappedChords(firstNext) : [];

  container.innerHTML = `
    <section class="sheet song-section song-play-along" data-play-along-stage data-phase="idle" data-active-index="0" data-bpm="${bpm}" data-song-bpm="${songBpm}" data-speed="${speedPercent}" data-countin-on="${countInOn ? 'true' : 'false'}" data-follow-chords="${followOn ? 'on' : 'off'}" data-total-bars="${bars.length}" data-beat="1" data-countin="0" aria-labelledby="song-play-along-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Play along</p>
          <h2 id="song-play-along-title">Play along</h2>
        </div>
        <span class="tag tag-yellow song-play-along-total">${bars.length} ${bars.length === 1 ? 'bar' : 'bars'}</span>
      </div>
      <p class="section-copy">Follow the chord blocks in song order. One bar per block, 4 beats each. Press Pause to stop and Resume to pick up in the same place.</p>

      <div class="play-along-countin" data-play-along-countin hidden>
        <div class="play-along-countin-copy">
          <p class="eyebrow">Count in</p>
          <p class="play-along-countin-text" data-play-along-countin-text>4 beats · Beat 1 of 4</p>
        </div>
        <strong class="play-along-countin-num" data-play-along-countin-num aria-hidden="true">1</strong>
      </div>

      <div class="play-along-now" data-play-along-now>
        <div class="play-along-now-top">
          <div class="play-along-now-copy">
            <p class="eyebrow" data-play-along-status-label>Ready</p>
            <p class="play-along-now-chord" data-play-along-current-name>${esc(firstChords.join(' · '))}</p>
            <p class="play-along-now-full" data-play-along-current-full>${esc(firstShapes.map((shape) => shape.full).join(' · '))}</p>
            <p class="play-along-now-where" data-play-along-current-where>Bar 1 of ${bars.length} · ${esc(firstBar.sectionName)}</p>
          </div>
          <div class="play-along-beat-box">
            <span class="play-along-beat-label">Beat count</span>
            <strong class="play-along-beat" data-play-along-beat>Beat 1 of ${BEATS_PER_BAR}</strong>
            <div class="play-along-beat-dots" data-play-along-beat-dots aria-hidden="true">
              ${Array.from({ length: BEATS_PER_BAR }, () => '<span class="play-along-beat-dot"></span>').join('')}
            </div>
          </div>
        </div>

        <div class="play-along-diagrams" data-play-along-diagrams>
          ${firstShapes.map((shape) => `
            <figure class="play-along-diagram" data-play-along-diagram="${esc(shape.name)}">
              <div class="play-along-diagram-head">
                <strong class="play-along-diagram-name">${esc(shape.name)}</strong>
                ${shape.label ? `<span class="play-along-diagram-label">${esc(shape.label)}</span>` : ''}
              </div>
              ${shape.diagram ? `<div class="chord-diagram">${chordDiagram(shape.diagram)}</div>` : ''}
              ${shape.tip ? `<figcaption class="play-along-diagram-tip">${esc(shape.tip)}</figcaption>` : ''}
            </figure>`).join('')}
        </div>

        <div class="play-along-next" data-play-along-next data-next-index="${firstNext ? 1 : 'none'}">
          <div class="play-along-next-copy">
            <p class="eyebrow">Next chord</p>
            <strong data-play-along-next-name>${esc(firstNext ? firstNextChords.join(' · ') : 'End of song')}</strong>
            <span class="play-along-next-meta" data-play-along-next-meta>${esc(firstNext ? `Bar 2 of ${bars.length} · ${firstNext.sectionName}` : 'Last bar')}</span>
          </div>
          <span class="play-along-next-arrow" aria-hidden="true">${icon('arrowRight')}</span>
        </div>
      </div>

      <div class="play-along-actions" role="group" aria-label="Play along controls">
        <button type="button" class="btn btn-primary play-along-toggle" data-play-along-toggle aria-label="Pause play along">Pause</button>
        <button type="button" class="btn btn-secondary play-along-step" data-play-along-prev aria-label="Previous chord">Previous chord</button>
        <button type="button" class="btn btn-secondary play-along-step" data-play-along-next aria-label="Next chord">Next chord</button>
        <button type="button" class="btn btn-secondary play-along-step play-along-follow-toggle" data-play-along-follow-toggle aria-pressed="${followOn ? 'true' : 'false'}">Follow the chords: ${followOn ? 'on' : 'off'}</button>
      </div>

      <div class="play-along-speed-box" data-play-along-speed-control>
        <div class="play-along-speed-head">
          <div class="play-along-speed-readout">
            <p class="eyebrow">Speed</p>
            <strong class="play-along-speed-value" data-play-along-speed-value>${speedPercent}%</strong>
          </div>
          <button type="button" class="btn btn-secondary play-along-countin-toggle" data-play-along-countin-toggle aria-pressed="${countInOn ? 'true' : 'false'}">Count in: ${countInOn ? 'on' : 'off'}</button>
        </div>
        <div class="play-along-speed-row">
          <button type="button" class="btn btn-secondary play-along-speed-step" data-play-along-speed-down aria-label="Slower, minus 5 percent"${speedPercent <= SPEED_MIN ? ' disabled' : ''}>-</button>
          <div class="play-along-speed-slider">
            <input class="range play-along-speed-range" type="range" min="${SPEED_MIN}" max="${SPEED_MAX}" step="${SPEED_STEP}" value="${speedPercent}" data-play-along-percent aria-label="Speed, ${SPEED_MIN} to ${SPEED_MAX} percent in 5 percent steps" aria-valuetext="${speedPercent} percent">
          </div>
          <button type="button" class="btn btn-secondary play-along-speed-step" data-play-along-speed-up aria-label="Faster, plus 5 percent"${speedPercent >= SPEED_MAX ? ' disabled' : ''}>+</button>
        </div>
        <p class="fineprint play-along-pitch-note" data-play-along-pitch-note>Slower speeds keep the pitch the same.</p>
      </div>

      <div class="play-along-strip-wrap">
        <div class="play-along-strip-head">
          <p class="eyebrow">Song order</p>
          <span class="play-along-strip-count">One block per bar</span>
        </div>
        <ol class="play-along-strip" data-play-along-strip aria-label="Chord blocks in song order">
          ${bars.map(blockMarkup).join('')}
        </ol>
      </div>

      <div class="strum-controls play-along-tempo">
        <label class="strum-speed">
          <span class="strum-control-head">
            <span class="eyebrow">Tempo</span>
            <strong><span data-play-along-bpm>${bpm}</span> BPM</strong>
          </span>
          <input class="range" type="range" min="${MIN_BPM}" max="${MAX_BPM}" step="1" value="${bpm}" data-play-along-speed aria-label="Tempo, ${MIN_BPM} to ${MAX_BPM} beats per minute">
          <span class="range-ends" aria-hidden="true"><span>${MIN_BPM} · Slow</span><span>${MAX_BPM} · Fast</span></span>
        </label>
        <div class="strum-tap-box" data-tap-tempo>
          <div class="strum-tap-row">
            <button type="button" class="btn btn-secondary strum-tap" data-tap-pad aria-label="Tap tempo: tap in time to set the tempo">Tap tempo</button>
            <button type="button" class="btn btn-ghost strum-tap-reset" data-tap-reset aria-label="Clear tap tempo taps">Reset taps</button>
          </div>
          <p class="strum-tap-readout" data-tap-status aria-live="polite">Tap in time with the song.</p>
        </div>
      </div>
      <p class="fineprint play-along-status" data-play-along-status role="status" aria-live="polite">Ready. Press Play along to start.</p>
    </section>`;

  const stage = container.querySelector('[data-play-along-stage]');
  const toggleBtn = container.querySelector('[data-play-along-toggle]');
  const prevBtn = container.querySelector('[data-play-along-prev]');
  const nextBtn = container.querySelector('[data-play-along-next]');
  const strip = container.querySelector('[data-play-along-strip]');
  let blockEls = Array.from(container.querySelectorAll('[data-play-along-block]'));
  const statusEl = container.querySelector('[data-play-along-status]');
  const statusLabelEl = container.querySelector('[data-play-along-status-label]');
  const countInEl = container.querySelector('[data-play-along-countin]');
  const countInNumEl = container.querySelector('[data-play-along-countin-num]');
  const countInTextEl = container.querySelector('[data-play-along-countin-text]');
  const currentNameEl = container.querySelector('[data-play-along-current-name]');
  const currentFullEl = container.querySelector('[data-play-along-current-full]');
  const currentWhereEl = container.querySelector('[data-play-along-current-where]');
  const diagramsEl = container.querySelector('[data-play-along-diagrams]');
  const beatEl = container.querySelector('[data-play-along-beat]');
  const beatDotsEl = container.querySelector('[data-play-along-beat-dots]');
  const nextEl = container.querySelector('[data-play-along-next]');
  const nextNameEl = container.querySelector('[data-play-along-next-name]');
  const nextMetaEl = container.querySelector('[data-play-along-next-meta]');
  const speedInput = container.querySelector('[data-play-along-speed]');
  const bpmEl = container.querySelector('[data-play-along-bpm]');
  const percentInput = container.querySelector('[data-play-along-percent]');
  const percentValueEl = container.querySelector('[data-play-along-speed-value]');
  const speedDownBtn = container.querySelector('[data-play-along-speed-down]');
  const speedUpBtn = container.querySelector('[data-play-along-speed-up]');
  const countInToggleBtn = container.querySelector('[data-play-along-countin-toggle]');
  const followToggleBtn = container.querySelector('[data-play-along-follow-toggle]');

  function beatMs() {
    return (60 / bpm) * 1000;
  }

  function currentBar() {
    return bars[activeIndex] || bars[0];
  }

  function clearBeatTimer() {
    if (beatTimer) {
      window.clearTimeout(beatTimer);
      beatTimer = 0;
    }
  }

  function clearFollowTimer() {
    if (followTimer) {
      window.clearTimeout(followTimer);
      followTimer = 0;
    }
  }

  function currentChordIndexFor(bar) {
    const count = bar && Array.isArray(bar.chords) ? bar.chords.length : 0;
    if (count <= 1) return 0;
    const elapsed = Math.max(0, Math.min(1, (performance.now() - beatStartedAt) / Math.max(1, beatMs())));
    const progress = Math.max(0, currentBeat) + elapsed;
    return Math.min(count - 1, Math.max(0, Math.floor((progress * count) / BEATS_PER_BAR)));
  }

  function updateFollowNow() {
    if (!followChart || !followOwner || !followOn || phase !== 'playing' || disposed) return;
    const bar = currentBar();
    if (!bar || !Array.isArray(bar.chords) || !bar.chords.length) return;
    const chordIndex = currentChordIndexFor(bar);
    const chordName = mapName(bar.chords[chordIndex]);
    const key = `${activeIndex}:${chordIndex}:${chordName}`;
    if (key === lastFollowKey) return;
    lastFollowKey = key;
    followChart.update(followOwner, { lineIndex: activeIndex, chordIndex, chordName });
  }

  function scheduleFollowChord() {
    clearFollowTimer();
    if (!followChart || !followOwner || !followOn || phase !== 'playing' || disposed) return;
    const bar = currentBar();
    const count = bar && Array.isArray(bar.chords) ? bar.chords.length : 0;
    if (!bar || count <= 1) return;
    const ms = Math.max(1, beatMs());
    const elapsed = Math.max(0, Math.min(1, (performance.now() - beatStartedAt) / ms));
    const progress = Math.max(0, currentBeat) + elapsed;
    const chordBeats = BEATS_PER_BAR / count;
    const nextBoundary = (Math.floor((progress / chordBeats) + 1e-6) + 1) * chordBeats;
    let remaining = nextBoundary - progress;
    if (remaining <= 0.001) remaining = chordBeats;
    const delay = Math.max(12, remaining * ms);
    const token = runToken;
    followTimer = window.setTimeout(() => {
      followTimer = 0;
      if (disposed || phase !== 'playing' || token !== runToken) return;
      updateFollowNow();
      scheduleFollowChord();
    }, delay);
  }

  function startFollowChart() {
    if (!followChart || !followOn || disposed || phase !== 'playing') return;
    followOwner = followChart.start({ mode: 'song' });
    lastFollowKey = '';
    updateFollowNow();
    scheduleFollowChord();
  }

  function clearFollowChart(reset = false, stopOwner = false) {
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
    updateFollowNow();
    scheduleFollowChord();
  }

  function closeAudio() {
    if (!audio) return;
    const old = audio;
    audio = null;
    try {
      if (typeof old.close === 'function') {
        const result = old.close();
        if (result && typeof result.catch === 'function') result.catch(() => {});
      }
    } catch {
      // Ignore an audio context that is already closed.
    }
  }

  async function ensureAudio() {
    if (audio) {
      try {
        if (audio.state === 'suspended') await audio.resume();
      } catch {
        // The visual timeline still runs without sound.
      }
      return audio;
    }
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    let next = null;
    try {
      next = new Ctor();
      audio = next;
      if (next.state === 'suspended') await next.resume();
    } catch {
      if (audio === next) audio = null;
      try {
        if (next && typeof next.close === 'function') next.close().catch(() => {});
      } catch {
        // Ignore.
      }
      return null;
    }
    return audio;
  }

  function clickBeat(accent, medium = false) {
    if (!store.getSoundOn() || !audio) return;
    try {
      playClick(audio, audio.currentTime + 0.01, accent, medium);
    } catch {
      // Audio errors must never stop the visual timeline.
    }
  }

  function paintBeat() {
    const onCountIn = phase === 'countin' || (phase === 'paused' && pausedFrom === 'countin');
    const beatNumber = onCountIn
      ? Math.max(1, Math.min(BEATS_PER_BAR, countInBeat || 1))
      : phase === 'ended'
        ? BEATS_PER_BAR
        : currentBeat + 1;
    const text = `Beat ${beatNumber} of ${BEATS_PER_BAR}`;
    if (beatEl) beatEl.textContent = text;
    stage.dataset.beat = String(beatNumber);
    stage.dataset.countin = phase === 'countin' ? String(countInBeat) : '0';
    if (countInNumEl) countInNumEl.textContent = String(beatNumber);
    if (countInTextEl) countInTextEl.textContent = `4 beats · ${text}`;
    if (countInEl) countInEl.hidden = phase !== 'countin';
    if (beatDotsEl) {
      Array.from(beatDotsEl.children).forEach((dot, index) => {
        const beat = index + 1;
        dot.classList.toggle('is-current', beat === beatNumber);
        dot.classList.toggle('is-past', beat < beatNumber);
      });
    }
  }

  function paintTempoControls() {
    if (speedInput) {
      speedInput.value = String(bpm);
      speedInput.style.setProperty('--fill', speedFill(bpm));
      speedInput.setAttribute('aria-valuetext', `${bpm} beats per minute`);
    }
    if (bpmEl) bpmEl.textContent = String(bpm);
    if (stage) stage.dataset.bpm = String(bpm);
  }

  function paintSpeedControls() {
    if (percentInput) {
      percentInput.value = String(speedPercent);
      percentInput.style.setProperty('--range-fill', percentFill(speedPercent));
      percentInput.setAttribute('aria-valuetext', `${speedPercent} percent`);
    }
    if (percentValueEl) percentValueEl.textContent = `${speedPercent}%`;
    if (speedDownBtn) speedDownBtn.disabled = speedPercent <= SPEED_MIN;
    if (speedUpBtn) speedUpBtn.disabled = speedPercent >= SPEED_MAX;
    if (stage) stage.dataset.speed = String(speedPercent);
  }

  function paintCountInToggle() {
    if (countInToggleBtn) {
      countInToggleBtn.textContent = `Count in: ${countInOn ? 'on' : 'off'}`;
      countInToggleBtn.setAttribute('aria-pressed', countInOn ? 'true' : 'false');
    }
    if (stage) stage.dataset.countinOn = countInOn ? 'true' : 'false';
  }

  function paintFollowToggle() {
    if (followToggleBtn) {
      followToggleBtn.textContent = `Follow the chords: ${followOn ? 'on' : 'off'}`;
      followToggleBtn.setAttribute('aria-pressed', followOn ? 'true' : 'false');
    }
    if (stage) stage.dataset.followChords = followOn ? 'on' : 'off';
  }

  function setFollow(next, persist = true) {
    const value = next !== false;
    if (value === followOn) {
      paintFollowToggle();
      return;
    }
    followOn = value;
    paintFollowToggle();
    if (persist && song && song.id) store.setSongPlayAlong(song.id, { followChords: followOn });
    clearFollowChart(false, true);
    if (followOn && phase === 'playing') startFollowChart();
  }

  function renderBlocks() {
    if (!strip) return;
    strip.innerHTML = bars.map(blockMarkup).join('');
    blockEls = Array.from(strip.querySelectorAll('[data-play-along-block]'));
  }

  function paintActive() {
    const bar = currentBar();
    const nextBar = activeIndex + 1 < bars.length ? bars[activeIndex + 1] : null;
    const barChords = mappedChords(bar);
    const nextChords = nextBar ? mappedChords(nextBar) : [];
    const shapes = shapesForBar(bar);
    stage.dataset.activeIndex = String(activeIndex);
    stage.dataset.activeChords = barChords.join(' · ');
    stage.dataset.activeSection = bar.sectionName;
    if (currentNameEl) currentNameEl.textContent = barChords.join(' · ');
    if (currentFullEl) currentFullEl.textContent = shapes.map((shape) => shape.full).join(' · ');
    if (currentWhereEl) currentWhereEl.textContent = `Bar ${activeIndex + 1} of ${bars.length} · ${bar.sectionName}`;
    if (diagramsEl) {
      diagramsEl.innerHTML = shapes.map((shape) => `
        <figure class="play-along-diagram" data-play-along-diagram="${esc(shape.name)}">
          <div class="play-along-diagram-head">
            <strong class="play-along-diagram-name">${esc(shape.name)}</strong>
            ${shape.label ? `<span class="play-along-diagram-label">${esc(shape.label)}</span>` : ''}
          </div>
          ${shape.diagram ? `<div class="chord-diagram">${chordDiagram(shape.diagram)}</div>` : ''}
          ${shape.tip ? `<figcaption class="play-along-diagram-tip">${esc(shape.tip)}</figcaption>` : ''}
        </figure>`).join('');
    }
    if (nextEl) nextEl.dataset.nextIndex = nextBar ? String(activeIndex + 1) : 'none';
    if (nextNameEl) nextNameEl.textContent = nextBar ? nextChords.join(' · ') : 'End of song';
    if (nextMetaEl) {
      nextMetaEl.textContent = nextBar
        ? `Bar ${activeIndex + 2} of ${bars.length} · ${nextBar.sectionName}`
        : `${bars.length} ${bars.length === 1 ? 'bar' : 'bars'} complete`;
    }
    const inCountIn = phase === 'countin' || (phase === 'paused' && pausedFrom === 'countin');
    blockEls.forEach((el, index) => {
      const isActive = index === activeIndex;
      const isNext = nextBar && index === activeIndex + 1;
      const isDone = !inCountIn && index < activeIndex;
      el.classList.toggle('is-active', isActive && !inCountIn);
      el.classList.toggle('is-next', Boolean(isNext) && !inCountIn);
      el.classList.toggle('is-done', isDone);
      if (isActive && !inCountIn) el.setAttribute('aria-current', 'true');
      else el.removeAttribute('aria-current');
    });
    if (prevBtn) prevBtn.disabled = activeIndex <= 0;
    if (nextBtn) nextBtn.disabled = activeIndex >= bars.length - 1;
    const activeEl = blockEls[activeIndex];
    if (activeEl && strip) {
      const target = strip.scrollLeft + (activeEl.getBoundingClientRect().left - strip.getBoundingClientRect().left) - 8;
      strip.scrollTo({ left: Math.max(0, target), behavior: 'auto' });
    }
  }

  function paintPhase() {
    if (!stage) return;
    stage.dataset.phase = phase;
    let label = 'Ready';
    let status = 'Ready. Press Play along to start.';
    let toggleText = 'Pause';
    let toggleAria = 'Pause play along';
    if (phase === 'countin') {
      label = 'Count in';
      status = 'Count in. Get ready for bar 1.';
      toggleText = 'Pause';
      toggleAria = 'Pause play along';
    } else if (phase === 'playing') {
      label = 'Playing';
      status = 'Playing. Follow the chord blocks.';
      toggleText = 'Pause';
      toggleAria = 'Pause play along';
    } else if (phase === 'paused') {
      label = 'Paused';
      status = activeIndex === 0 && currentBeat === 0 && pausedFrom === 'playing'
        ? 'Paused. Press Resume to play from here.'
        : 'Paused. Press Resume to pick up in the same place.';
      toggleText = 'Resume';
      toggleAria = 'Resume play along';
    } else if (phase === 'ended') {
      label = 'End of song';
      status = 'End of song. Press Start over to play again.';
      toggleText = 'Start over';
      toggleAria = 'Start play along again';
    }
    if (statusLabelEl) statusLabelEl.textContent = label;
    if (statusEl) statusEl.textContent = status;
    if (toggleBtn) {
      toggleBtn.textContent = toggleText;
      toggleBtn.setAttribute('aria-label', toggleAria);
    }
    if (countInEl) countInEl.hidden = phase !== 'countin';
    stage.dataset.countin = phase === 'countin' ? String(countInBeat) : '0';
  }

  function setBpm(value, persist = true) {
    bpm = clampBpm(value);
    speedPercent = snapSpeed(Math.round((bpm / Math.max(1, songBpm)) * 100));
    paintTempoControls();
    paintSpeedControls();
    if (persist) store.setMetronomeBpm(bpm);
    // Keep the current block and beat. The next beat comes at the new tempo.
    if ((phase === 'playing' || phase === 'countin') && beatTimer) {
      clearBeatTimer();
      nextBeatAt = performance.now() + beatMs();
      scheduleNextBeat();
      if (phase === 'playing') pulseFollowClock();
    }
  }

  function setSpeedPercent(value, persist = true) {
    const next = snapSpeed(value);
    const nextBpm = clampBpm(Math.round((songBpm * next) / 100));
    const changed = next !== speedPercent || nextBpm !== bpm;
    speedPercent = next;
    bpm = nextBpm;
    paintTempoControls();
    paintSpeedControls();
    if (persist && song && song.id) store.setSongPlayAlong(song.id, { speed: speedPercent });
    // Keep playing and keep the place. Only the next beat uses the new speed.
    if (changed && (phase === 'playing' || phase === 'countin') && beatTimer) {
      clearBeatTimer();
      nextBeatAt = performance.now() + beatMs();
      scheduleNextBeat();
      if (phase === 'playing') pulseFollowClock();
    }
  }

  function setCountIn(next, persist = true) {
    const value = next !== false;
    if (value === countInOn) {
      paintCountInToggle();
      return;
    }
    countInOn = value;
    paintCountInToggle();
    if (persist && song && song.id) store.setSongPlayAlong(song.id, { countIn: countInOn });
    if (!countInOn && phase === 'countin') {
      activeIndex = 0;
      currentBeat = 0;
      countInBeat = 0;
      pausedFrom = 'playing';
      phase = 'playing';
      restartPlayingAtCurrentBar();
    } else if (!countInOn && phase === 'paused' && pausedFrom === 'countin') {
      pausedFrom = 'playing';
      currentBeat = 0;
      countInBeat = 0;
      paintActive();
      paintPhase();
      paintBeat();
    }
  }

  function startPlayback() {
    if (countInOn) {
      startCountIn();
      return;
    }
    activeIndex = 0;
    currentBeat = 0;
    countInBeat = 0;
    pausedFrom = 'playing';
    phase = 'playing';
    restartPlayingAtCurrentBar();
  }

  function finish() {
    phase = 'ended';
    runToken += 1;
    clearBeatTimer();
    clearFollowChart(false, true);
    closeAudio();
    currentBeat = BEATS_PER_BAR - 1;
    paintActive();
    paintPhase();
    paintBeat();
  }

  function onBeatTick() {
    if (disposed) return;
    if (phase === 'countin') {
      if (countInBeat < BEATS_PER_BAR) {
        countInBeat += 1;
        paintBeat();
        clickBeat(false, countInBeat === 3);
      } else {
        phase = 'playing';
        countInBeat = 0;
        currentBeat = 0;
        paintActive();
        paintPhase();
        paintBeat();
        clickBeat(true, false);
      }
    } else if (phase === 'playing') {
      if (currentBeat < BEATS_PER_BAR - 1) {
        currentBeat += 1;
        paintBeat();
        clickBeat(currentBeat === 0, currentBeat === 2);
      } else if (activeIndex + 1 >= bars.length) {
        finish();
        return;
      } else {
        activeIndex += 1;
        currentBeat = 0;
        paintActive();
        paintBeat();
        clickBeat(true, false);
      }
    } else {
      return;
    }
    if (phase === 'playing') pulseFollowClock();
    const now = performance.now();
    let nextDue = nextBeatAt + beatMs();
    if (nextDue < now - 50) nextDue = now + beatMs();
    nextBeatAt = nextDue;
    scheduleNextBeat();
  }

  function scheduleNextBeat() {
    clearBeatTimer();
    const token = runToken;
    const delay = Math.max(0, nextBeatAt - performance.now());
    beatTimer = window.setTimeout(() => {
      beatTimer = 0;
      if (token !== runToken || disposed) return;
      onBeatTick();
    }, delay);
  }

  async function resumeFromPause() {
    if (phase !== 'paused' || disposed) return;
    const token = ++runToken;
    phase = pausedFrom === 'countin' ? 'countin' : 'playing';
    paintPhase();
    paintBeat();
    await ensureAudio();
    if (disposed || token !== runToken || phase === 'paused' || phase === 'ended') return;
    if (phase === 'playing') {
      beatStartedAt = performance.now();
      startFollowChart();
    }
    if (phase === 'countin') clickBeat(countInBeat === 1, countInBeat === 3);
    else clickBeat(currentBeat === 0, currentBeat === 2);
    nextBeatAt = performance.now() + beatMs();
    scheduleNextBeat();
  }

  function startCountIn() {
    runToken += 1;
    const token = runToken;
    clearBeatTimer();
    clearFollowChart(false, true);
    closeAudio();
    phase = 'countin';
    countInBeat = 1;
    currentBeat = 0;
    paintActive();
    paintPhase();
    paintBeat();
    ensureAudio().then(() => {
      if (disposed || token !== runToken || phase !== 'countin') return;
      clickBeat(true, false);
      nextBeatAt = performance.now() + beatMs();
      scheduleNextBeat();
    });
  }

  function pausePlayback() {
    if (phase !== 'playing' && phase !== 'countin') return;
    pausedFrom = phase === 'countin' ? 'countin' : 'playing';
    phase = 'paused';
    runToken += 1;
    clearBeatTimer();
    clearFollowChart(true, false);
    closeAudio();
    paintPhase();
    paintBeat();
  }

  function restartPlayingAtCurrentBar() {
    runToken += 1;
    const token = runToken;
    clearBeatTimer();
    clearFollowChart(false, false);
    paintActive();
    paintPhase();
    paintBeat();
    ensureAudio().then(() => {
      if (disposed || token !== runToken || phase !== 'playing') return;
      beatStartedAt = performance.now();
      startFollowChart();
      clickBeat(true, false);
      nextBeatAt = performance.now() + beatMs();
      scheduleNextBeat();
    });
  }

  function step(delta) {
    if (disposed) return;
    const target = Math.max(0, Math.min(bars.length - 1, activeIndex + delta));
    if (target === activeIndex) return;
    const wasPlaying = phase === 'playing';
    const wasCountin = phase === 'countin';
    const wasEnded = phase === 'ended';
    activeIndex = target;
    currentBeat = 0;
    countInBeat = 0;
    if (wasPlaying) {
      phase = 'playing';
      restartPlayingAtCurrentBar();
    } else if (wasCountin) {
      runToken += 1;
      clearBeatTimer();
      closeAudio();
      phase = 'paused';
      pausedFrom = 'playing';
      paintActive();
      paintPhase();
      paintBeat();
    } else if (wasEnded) {
      phase = 'paused';
      pausedFrom = 'playing';
      paintActive();
      paintPhase();
      paintBeat();
    } else {
      if (phase === 'paused') pausedFrom = 'playing';
      paintActive();
      paintPhase();
      paintBeat();
    }
  }

  function onToggle() {
    if (phase === 'playing' || phase === 'countin') {
      pausePlayback();
    } else if (phase === 'paused') {
      resumeFromPause();
    } else if (phase === 'ended') {
      activeIndex = 0;
      startPlayback();
    } else {
      startPlayback();
    }
  }

  function onPrev() {
    step(-1);
  }

  function onNext() {
    step(1);
  }

  function onSpeedInput() {
    setBpm(speedInput ? speedInput.value : bpm, true);
  }

  function onPercentInput() {
    setSpeedPercent(percentInput ? percentInput.value : speedPercent, true);
  }

  function onSpeedDown() {
    setSpeedPercent(speedPercent - SPEED_STEP, true);
  }

  function onSpeedUp() {
    setSpeedPercent(speedPercent + SPEED_STEP, true);
  }

  function onCountInToggle() {
    setCountIn(!countInOn, true);
  }

  function onFollowToggle() {
    setFollow(!followOn, true);
  }

  function onLeftHandedChange() {
    if (disposed) return;
    paintActive();
  }

  function applyChordMap(next) {
    mapChord = typeof next === 'function' ? next : (name) => name;
    chordCache.clear();
    if (disposed) return;
    renderBlocks();
    paintActive();
    if (phase === 'playing' && followOwner && followOn) {
      lastFollowKey = '';
      updateFollowNow();
    }
  }

  const cleanupTap = setupTapTempo(stage, {
    onBpm: (nextBpm) => {
      setBpm(nextBpm, true);
    }
  });

  toggleBtn.addEventListener('click', onToggle);
  prevBtn.addEventListener('click', onPrev);
  nextBtn.addEventListener('click', onNext);
  speedInput.addEventListener('input', onSpeedInput);
  speedInput.addEventListener('change', onSpeedInput);
  percentInput.addEventListener('input', onPercentInput);
  percentInput.addEventListener('change', onPercentInput);
  speedDownBtn.addEventListener('click', onSpeedDown);
  speedUpBtn.addEventListener('click', onSpeedUp);
  countInToggleBtn.addEventListener('click', onCountInToggle);
  followToggleBtn.addEventListener('click', onFollowToggle);
  window.addEventListener('loud:left-handed', onLeftHandedChange);

  paintTempoControls();
  paintSpeedControls();
  paintCountInToggle();
  paintFollowToggle();
  paintActive();
  paintPhase();
  paintBeat();
  container.dataset.playAlongMounted = 'true';

  // Start at once. With count in on, the first block lights after 4 beats.
  startPlayback();

  function cleanupSongPlayAlong() {
    disposed = true;
    runToken += 1;
    clearBeatTimer();
    clearFollowChart(false, true);
    closeAudio();
    cleanupTap();
    toggleBtn.removeEventListener('click', onToggle);
    prevBtn.removeEventListener('click', onPrev);
    nextBtn.removeEventListener('click', onNext);
    speedInput.removeEventListener('input', onSpeedInput);
    speedInput.removeEventListener('change', onSpeedInput);
    percentInput.removeEventListener('input', onPercentInput);
    percentInput.removeEventListener('change', onPercentInput);
    speedDownBtn.removeEventListener('click', onSpeedDown);
    speedUpBtn.removeEventListener('click', onSpeedUp);
    countInToggleBtn.removeEventListener('click', onCountInToggle);
    followToggleBtn.removeEventListener('click', onFollowToggle);
    window.removeEventListener('loud:left-handed', onLeftHandedChange);
  }
  cleanupSongPlayAlong.setChords = applyChordMap;
  return cleanupSongPlayAlong;
}
