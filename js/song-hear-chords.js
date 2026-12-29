// Hear the chords on a song page. Plays every chart chord in order with the
// shared Hear it / Strum chord sound. Each chord gets its own bar slot, or an
// equal part of the bar when a bar has more than one chord. The speed comes
// from the saved Play along speed in loud.songPractice.v1. The Follow the
// chords chart lights the current chord and dims earlier ones.

import { store } from './store.js';
import { resolveChord, easyChordFor } from './core-data.js';
import { CHORD_LIBRARY } from './chord-library.js';
import { playHearChord, stopHearChord } from './chord-preview.js';
import { buildPlayAlongBars } from './song-play-along.js';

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
  const snapped = Math.round(number / SPEED_STEP) * SPEED_STEP;
  return Math.min(SPEED_MAX, Math.max(SPEED_MIN, snapped));
}

function capoFretForSong(song) {
  const text = String((song && song.capo) || '');
  const match = text.match(/capo\s+(?:on\s+)?fret\s*(\d+)|capo\s*(\d+)/i);
  const fret = match ? Number(match[1] || match[2]) : 0;
  return Number.isFinite(fret) && fret > 0 ? Math.min(12, Math.round(fret)) : 0;
}

function chordDiagramFor(song, name, runtimeCapo = 0) {
  const lib = LIB_BY_NAME.get(name);
  const rawList = song && Array.isArray(song.chords) ? song.chords : [];
  const raw = rawList.find((chord) => chord && chord.name === name) || resolveChord(name) || null;
  const liveCapo = Number(runtimeCapo);
  const capo = Number.isFinite(liveCapo) && liveCapo > 0
    ? Math.min(12, Math.round(liveCapo))
    : capoFretForSong(song);
  let diagram = null;

  if (lib && Array.isArray(lib.shapes) && lib.shapes.length) {
    const shape = lib.shapes.find((item) => item.isEasy) || lib.shapes[0];
    const source = shape && (shape.diagram || shape);
    if (source && Array.isArray(source.frets)) {
      diagram = {
        ...source,
        name,
        variant: shape.isEasy ? 'Easy' : (shape.label || 'Shape'),
        frets: source.frets.slice(),
        fingers: Array.isArray(source.fingers) ? source.fingers.slice() : [],
        barre: source.barre || shape.barre || null,
        startFret: source.startFret || shape.startFret,
        ...(capo ? { capo } : {})
      };
    }
  }

  if (!diagram && raw) {
    const easy = easyChordFor(raw);
    const shape = easy || raw;
    const source = shape && Array.isArray(shape.frets) ? shape : (shape && shape.diagram ? shape.diagram : null);
    if (source && Array.isArray(source.frets)) {
      diagram = {
        ...source,
        name,
        variant: easy ? 'Easy' : (source.variant || ''),
        frets: source.frets.slice(),
        fingers: Array.isArray(source.fingers) ? source.fingers.slice() : [],
        barre: source.barre || null,
        startFret: source.startFret,
        ...(capo ? { capo } : {})
      };
    }
  }

  return diagram;
}

// Build the chord order, bar timing and section chord numbering for one run.
// This uses the same bars and speed as Play along, so both modes stay in step.
export function buildHearChordsPlan(song) {
  const saved = store.getSongPlayAlong(song && song.id);
  const speedPercent = snapSpeed(saved && saved.speed);
  const songBpm = clampBpm(song && song.bpm);
  const bpm = clampBpm(Math.round((songBpm * speedPercent) / 100));
  const bars = buildPlayAlongBars(song);
  const barMs = (BEATS_PER_BAR * 60000) / bpm;

  const groups = new Map();
  bars.forEach((bar, barIndex) => {
    const key = `${bar.sectionIndex}|${bar.repeatIndex}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(barIndex);
  });
  const chordStart = new Array(bars.length).fill(1);
  const chordTotals = new Array(bars.length).fill(1);
  groups.forEach((indices) => {
    let nextNumber = 1;
    indices.forEach((barIndex) => {
      chordStart[barIndex] = nextNumber;
      nextNumber += bars[barIndex].chords.length;
    });
    const total = Math.max(1, nextNumber - 1);
    indices.forEach((barIndex) => { chordTotals[barIndex] = total; });
  });

  const segments = [];
  let elapsedMs = 0;
  bars.forEach((bar, barIndex) => {
    const chords = Array.isArray(bar.chords) ? bar.chords.filter(Boolean) : [];
    if (!chords.length) return;
    const segmentMs = barMs / chords.length;
    chords.forEach((rawName, chordIndex) => {
      segments.push({
        barIndex,
        chordIndex,
        rawName,
        startMs: elapsedMs + chordIndex * segmentMs,
        durationMs: segmentMs,
        sectionName: bar.sectionName || 'Song',
        chordNumber: chordStart[barIndex] + chordIndex,
        chordTotal: chordTotals[barIndex],
        barNumber: barIndex + 1,
        barTotal: bars.length
      });
    });
    elapsedMs += barMs;
  });

  return { bars, segments, totalMs: elapsedMs, barMs, bpm, speedPercent };
}

export function mountSongHearChords(container, song, options = {}) {
  const noop = () => {};
  if (!container) return Object.assign(noop, { start: () => false, stop: noop, isPlaying: () => false, setChords: noop });
  const button = container.querySelector('[data-hear-chords-btn]');
  const statusEl = container.querySelector('[data-hear-chords-status]');
  const followChart = options.followChart && typeof options.followChart === 'object' ? options.followChart : null;
  const beforeStart = typeof options.onBeforeStart === 'function' ? options.onBeforeStart : null;

  let mapChord = typeof options.mapChord === 'function' ? options.mapChord : (name) => name;
  let getCapo = typeof options.getCapo === 'function' ? options.getCapo : () => 0;
  const shapeCache = new Map();
  let bars = [];
  try { bars = buildPlayAlongBars(song); } catch { bars = []; }
  let playing = false;
  let disposed = false;
  let runToken = 0;
  let nextTimer = 0;
  let endTimer = 0;
  let followOwner = null;
  let currentPlan = null;
  let currentIndex = -1;
  let clockStart = 0;

  function mapName(raw) {
    if (!raw) return 'C';
    const mapped = mapChord(raw);
    return String(mapped || raw || '').trim() || 'C';
  }

  function setStatus(text) {
    if (statusEl) statusEl.textContent = text || '';
  }

  function clearTimers() {
    if (nextTimer) {
      window.clearTimeout(nextTimer);
      nextTimer = 0;
    }
    if (endTimer) {
      window.clearTimeout(endTimer);
      endTimer = 0;
    }
  }

  function paintButton() {
    if (button) {
      button.textContent = playing ? 'Stop' : 'Hear the chords';
      button.classList.toggle('btn-stop', playing);
      button.classList.toggle('is-playing', playing);
      button.setAttribute('aria-pressed', playing ? 'true' : 'false');
      button.setAttribute('aria-label', playing ? 'Stop' : 'Hear the chords');
    }
    container.dataset.hearChordsState = playing ? 'playing' : 'idle';
  }

  function clearFollow(reset = true) {
    const owner = followOwner;
    followOwner = null;
    if (!followChart || !owner) return;
    try {
      if (typeof followChart.stop === 'function') followChart.stop(owner);
      else if (typeof followChart.clear === 'function') followChart.clear(owner, { reset });
    } catch { /* the chart must not block stopping sound */ }
  }

  function clearCurrentMarks() {
    delete container.dataset.hearChordsBar;
    delete container.dataset.hearChordsChordIndex;
    delete container.dataset.hearChordsChord;
  }

  function finish(reason = 'ended') {
    if (!playing) return;
    playing = false;
    runToken += 1;
    clearTimers();
    stopHearChord();
    clearFollow(true);
    currentIndex = -1;
    clearCurrentMarks();
    paintButton();
    if (reason === 'stopped') setStatus('Stopped.');
    else if (reason === 'ended') setStatus('End of song.');
  }

  function stop(reason = 'stopped') {
    if (!playing) return false;
    finish(reason === 'silent' ? 'silent' : reason);
    return true;
  }

  function runSegment(index, token) {
    if (!playing || disposed || token !== runToken) return;
    const plan = currentPlan;
    const segment = plan && plan.segments[index];
    if (!segment) return;
    currentIndex = index;
    const chordName = mapName(segment.rawName);

    if (followChart && typeof followChart.start === 'function' && typeof followChart.update === 'function') {
      if (!followOwner) {
        try { followOwner = followChart.start({ mode: 'song' }); } catch { followOwner = null; }
      }
      if (followOwner) {
        try {
          followChart.update(followOwner, {
            lineIndex: segment.barIndex,
            chordIndex: segment.chordIndex,
            chordName
          });
        } catch { /* keep the sound and status going */ }
      }
    }

    container.dataset.hearChordsBar = String(segment.barIndex);
    container.dataset.hearChordsChordIndex = String(segment.chordIndex);
    container.dataset.hearChordsChord = chordName;
    setStatus(`${segment.sectionName}, chord ${segment.chordNumber} of ${segment.chordTotal}: ${chordName} · Bar ${segment.barNumber} of ${segment.barTotal}`);

    const runtimeCapo = Number(getCapo()) || 0;
    const cacheKey = `${chordName}|${runtimeCapo}`;
    let diagram = shapeCache.get(cacheKey);
    if (diagram === undefined) {
      diagram = chordDiagramFor(song, chordName, runtimeCapo);
      shapeCache.set(cacheKey, diagram || null);
    }
    if (diagram) {
      const holdSeconds = Math.min(12, Math.max(0.2, segment.durationMs / 1000));
      let played = false;
      try {
        played = playHearChord(diagram, {
          holdSeconds,
          onDone: (info) => {
            if (!playing || token !== runToken || index !== currentIndex) return;
            if (info && info.reason === 'blocked') {
              finish('blocked');
              setStatus('Tap Hear the chords again to allow sound on this phone.');
            }
          },
          onBlocked: () => {
            if (!playing || token !== runToken || index !== currentIndex) return;
            finish('blocked');
            setStatus('Tap Hear the chords again to allow sound on this phone.');
          }
        });
      } catch {
        played = false;
      }
      if (!played && index === 0) {
        finish('blocked');
        if (!store.getSoundOn()) setStatus('Sound is off. Turn it on in Me to hear chords.');
        else setStatus('Tap Hear the chords again to allow sound on this phone.');
        return;
      }
    }

    const nextIndex = index + 1;
    if (nextIndex < plan.segments.length) {
      const delay = Math.max(0, plan.segments[nextIndex].startMs - (performance.now() - clockStart));
      nextTimer = window.setTimeout(() => {
        nextTimer = 0;
        runSegment(nextIndex, token);
      }, delay);
    } else {
      const delay = Math.max(0, plan.totalMs - (performance.now() - clockStart));
      endTimer = window.setTimeout(() => {
        endTimer = 0;
        if (playing && token === runToken) finish('ended');
      }, delay);
    }
  }

  function start() {
    if (disposed || playing) return false;
    if (!store.getSoundOn()) {
      setStatus('Sound is off. Turn it on in Me to hear chords.');
      return false;
    }
    if (beforeStart) {
      try { beforeStart(); } catch { /* keep the button usable */ }
    }
    if (disposed || playing) return false;
    stopHearChord();
    clearFollow(true);

    let plan = null;
    try { plan = buildHearChordsPlan(song); } catch { plan = null; }
    if (!plan || !plan.segments.length) {
      setStatus('This song has no chords to play.');
      return false;
    }

    currentPlan = plan;
    bars = plan.bars;
    shapeCache.clear();
    playing = true;
    runToken += 1;
    const token = runToken;
    currentIndex = -1;
    clockStart = performance.now();
    container.dataset.hearChordsSpeed = String(plan.speedPercent);
    container.dataset.hearChordsBpm = String(plan.bpm);
    container.dataset.hearChordsTotalBars = String(plan.bars.length);
    container.dataset.hearChordsBarMs = String(Math.round(plan.barMs));
    paintButton();
    runSegment(0, token);
    return true;
  }

  const onButtonClick = () => {
    if (disposed) return;
    if (playing) stop('stopped');
    else start();
  };

  const onLeave = () => {
    if (playing) finish('silent');
  };

  if (button) button.addEventListener('click', onButtonClick);
  window.addEventListener('pagehide', onLeave);
  window.addEventListener('beforeunload', onLeave);
  window.addEventListener('hashchange', onLeave);

  paintButton();
  if (statusEl) setStatus(bars.length ? `Bar 1 of ${bars.length}` : 'This song has no chords to play.');
  container.dataset.hearChordsTotalBars = String(bars.length);

  function cleanup() {
    if (disposed) return;
    if (playing) finish('silent');
    disposed = true;
    runToken += 1;
    clearTimers();
    stopHearChord();
    clearFollow(true);
    if (button) button.removeEventListener('click', onButtonClick);
    window.removeEventListener('pagehide', onLeave);
    window.removeEventListener('beforeunload', onLeave);
    window.removeEventListener('hashchange', onLeave);
  }
  cleanup.start = start;
  cleanup.stop = () => stop('stopped');
  cleanup.isPlaying = () => playing;
  cleanup.setChords = (next) => {
    mapChord = typeof next === 'function' ? next : (name) => name;
    shapeCache.clear();
  };
  cleanup.setCapo = (next) => {
    getCapo = typeof next === 'function' ? next : () => 0;
    shapeCache.clear();
  };
  return cleanup;
}
