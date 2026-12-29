// Chords that go with this chord. Builds three short progressions for any
// chord in the 228-chord library, links real songs whose charts use those
// chords, and plays each row with the existing chord sound. All state is in
// memory only. No storage keys, coins or badges are added here.

import { CHORD_LIBRARY } from './chord-library.js';
import { canonicalLibraryChordName } from './find-progression.js';
import { playHearChord, stopHearChord } from './chord-preview.js';
import { store } from './store.js';
import { esc } from './ui.js';

const LIB_BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));
const BY_ROOT_TYPE = new Map(CHORD_LIBRARY.map((chord) => [`${chord.rootPc}:${chord.type}`, chord]));
const SONG_MATCH_CACHE = new Map();
let songIndexPromise = null;
let activePlayback = null;

function mod(value, base = 12) {
  return ((value % base) + base) % base;
}

function chordNameAt(rootPc, type = 'major') {
  const chord = BY_ROOT_TYPE.get(`${mod(rootPc)}:${type}`);
  return chord ? chord.name : '';
}

export function resolveGoesWithChord(ref) {
  const raw = String(ref == null ? '' : ref).trim();
  if (!raw) return null;
  if (LIB_BY_NAME.has(raw)) return LIB_BY_NAME.get(raw);
  const byId = CHORD_LIBRARY.find((chord) => chord.id === raw);
  if (byId) return byId;
  const lower = raw.toLowerCase();
  const byName = CHORD_LIBRARY.find((chord) => chord.name.toLowerCase() === lower);
  if (byName) return byName;
  if (raw.includes('/')) {
    const base = raw.split('/')[0].trim();
    if (LIB_BY_NAME.has(base)) return LIB_BY_NAME.get(base);
    const baseLower = base.toLowerCase();
    return CHORD_LIBRARY.find((chord) => chord.name.toLowerCase() === baseLower) || null;
  }
  return null;
}

// Three short progressions (3 or 4 chords each) that fit the chord's role.
// Every progression starts with the open chord and uses only library names.
export function goesWithProgressions(chordRef) {
  const chord = resolveGoesWithChord(chordRef);
  if (!chord) return null;
  const pc = Number(chord.rootPc) || 0;
  const root = chord.name;
  const major = (offset) => chordNameAt(pc + offset, 'major');
  const minor = (offset) => chordNameAt(pc + offset, 'minor');
  const power = (offset) => chordNameAt(pc + offset, 'power');
  let lists;
  switch (chord.type) {
    case 'minor':
    case 'm7':
    case 'm9':
    case 'm6':
    case 'mmaj7':
      // Minor role: relative major (III), VI and VII.
      lists = [
        [root, major(3), major(10)],
        [root, major(8), major(3)],
        [root, major(3), major(10), major(8)]
      ];
      break;
    case 'dom7':
    case 'nine':
      // Dominant role: IV and bVII partners.
      lists = [
        [root, major(5), major(7)],
        [root, major(10), major(5)],
        [root, major(5), major(7), major(5)]
      ];
      break;
    case 'power':
      // Power chords: IV and V, or classic rock bVII / vi partners.
      lists = [
        [root, power(5), power(7)],
        [root, major(10), major(5)],
        [root, minor(9), major(5)]
      ];
      break;
    case 'dim':
    case 'dim7':
      // Leading-tone role: resolves up a half step to the tonic.
      lists = [
        [root, major(1), major(6)],
        [root, major(1), minor(10)],
        [root, major(1), major(8), minor(10)]
      ];
      break;
    case 'm7b5':
      // Half-diminished role: ii in a minor key, then V and i.
      lists = [
        [root, major(5), minor(10)],
        [root, major(5), minor(10), major(6)],
        [root, major(5), minor(10), major(5)]
      ];
      break;
    case 'aug':
      // Augmented role: moves to IV and V or vi.
      lists = [
        [root, major(5), major(7)],
        [root, major(5), minor(9)],
        [root, major(5), major(7), minor(9)]
      ];
      break;
    default:
      // Major role, plus major 7, maj9, 6, add9, sus2 and sus4 colors.
      // The example for G is G-C-D, G-Em-C and G-D-Em-C.
      lists = [
        [root, major(5), major(7)],
        [root, minor(9), major(5)],
        [root, major(7), minor(9), major(5)]
      ];
  }
  const progressions = lists
    .map((chords) => chords.filter(Boolean))
    .filter((chords) => chords.length >= 3 && chords.length <= 4 && chords[0] === root && chords.every((name) => LIB_BY_NAME.has(name)))
    .map((chords, index) => ({ id: `${chord.id}:${index + 1}`, chords }));
  return { chord, progressions };
}

function addChartChord(set, raw) {
  const name = canonicalLibraryChordName(raw);
  if (name && LIB_BY_NAME.has(name)) set.add(name);
}

function chartChordSet(chart) {
  const set = new Set();
  if (!chart || typeof chart !== 'object') return set;
  const sections = Array.isArray(chart.sections) ? chart.sections : [];
  if (sections.length) {
    for (const section of sections) {
      for (const bar of (section && section.bars) || []) {
        if (Array.isArray(bar)) bar.forEach((raw) => addChartChord(set, raw));
        else addChartChord(set, bar);
      }
    }
    return set;
  }
  if (Array.isArray(chart.progression)) {
    for (const bar of chart.progression) {
      if (Array.isArray(bar)) bar.forEach((raw) => addChartChord(set, raw));
      else addChartChord(set, bar);
    }
    return set;
  }
  if (Array.isArray(chart.chords)) chart.chords.forEach((raw) => addChartChord(set, raw));
  return set;
}

function loadSongIndex() {
  if (songIndexPromise) return songIndexPromise;
  songIndexPromise = Promise.all([
    import('./song-data.js'),
    import('./song-full-charts.js')
  ]).then(([data, charts]) => {
    const index = [];
    const songs = Array.isArray(data.SONGS) ? data.SONGS : [];
    for (const song of songs) {
      const set = chartChordSet(charts.FULL_CHARTS[song.id] || song);
      if (set.size) index.push({ song, set, chordCount: set.size });
    }
    return index;
  }).catch(() => {
    songIndexPromise = null;
    return [];
  });
  return songIndexPromise;
}

function matchesForProgressions(progressions) {
  return loadSongIndex().then((index) => progressions.map((progression) => {
    const key = progression.chords.join('|');
    if (SONG_MATCH_CACHE.has(key)) return SONG_MATCH_CACHE.get(key);
    if (!index.length) {
      SONG_MATCH_CACHE.set(key, []);
      return [];
    }
    const required = [...new Set(progression.chords)];
    const candidates = [];
    for (const entry of index) {
      let hasAll = true;
      for (const name of required) {
        if (!entry.set.has(name)) {
          hasAll = false;
          break;
        }
      }
      if (hasAll) candidates.push(entry);
    }
    candidates.sort((a, b) => {
      const aOnly = a.chordCount === required.length;
      const bOnly = b.chordCount === required.length;
      if (aOnly !== bOnly) return aOnly ? -1 : 1;
      if (a.chordCount !== b.chordCount) return a.chordCount - b.chordCount;
      return a.song.title.localeCompare(b.song.title, undefined, { sensitivity: 'base' })
        || a.song.artist.localeCompare(b.song.artist, undefined, { sensitivity: 'base' })
        || String(a.song.id).localeCompare(String(b.song.id));
    });
    const picks = candidates.slice(0, 2).map((entry) => entry.song);
    SONG_MATCH_CACHE.set(key, picks);
    return picks;
  }));
}

export function hydrateGoesWithSongs(root) {
  if (!root) return;
  const sections = [];
  if (root.matches && root.matches('[data-goes-with]')) sections.push(root);
  if (root.querySelectorAll) root.querySelectorAll('[data-goes-with]').forEach((section) => {
    if (section !== root) sections.push(section);
  });
  for (const section of sections) {
    if (!section || section.dataset.goesWithSongsState !== 'loading') continue;
    const data = goesWithProgressions(section.dataset.goesWithChord || '');
    if (!data || !data.progressions.length) {
      section.dataset.goesWithSongsState = 'ready';
      continue;
    }
    const token = String((Number(section.dataset.goesWithToken) || 0) + 1);
    section.dataset.goesWithToken = token;
    matchesForProgressions(data.progressions).then((matches) => {
      if (!section.isConnected || section.dataset.goesWithToken !== token) return;
      let found = 0;
      data.progressions.forEach((progression, index) => {
        const picks = matches[index] || [];
        const slot = section.querySelector(`[data-goes-with-songs-slot="${index}"]`);
        if (!slot) return;
        if (!picks.length) {
          slot.hidden = true;
          slot.innerHTML = '';
          slot.dataset.goesWithSongsCount = '0';
          return;
        }
        found += picks.length;
        const links = picks.map((song) => `<span class="goes-with-song-item"><a class="goes-with-song-link" href="#/songs/${encodeURIComponent(song.id)}" data-goes-with-song="${esc(song.id)}" aria-label="Try a song: ${esc(song.title)} by ${esc(song.artist)}">${esc(song.title)}</a><span class="goes-with-song-artist"> by ${esc(song.artist)}</span></span>`).join('<span class="goes-with-song-sep" aria-hidden="true">, </span>');
        slot.innerHTML = `<span class="goes-with-songs-label">Try a song:</span> ${links}`;
        slot.hidden = false;
        slot.dataset.goesWithSongsCount = String(picks.length);
      });
      section.dataset.goesWithSongsState = 'ready';
      section.dataset.goesWithSongsFound = String(found);
    }).catch(() => {
      if (!section.isConnected || section.dataset.goesWithToken !== token) return;
      section.dataset.goesWithSongsState = 'ready';
      section.dataset.goesWithSongsFound = '0';
    });
  }
}

export function goesWithMarkup(chordRef, options = {}) {
  const data = goesWithProgressions(chordRef);
  if (!data || !data.progressions.length) return '';
  const { chord, progressions } = data;
  const surface = options.surface === 'panel' ? 'panel' : 'page';
  const capo = Math.max(0, Number(options.capo) || 0);
  const rows = progressions.map((progression, index) => {
    const buttons = progression.chords.map((name, chordIndex) => `${chordIndex ? '<span class="goes-with-sep" aria-hidden="true">-</span>' : ''}<button type="button" class="goes-with-chord-btn" data-goes-with-chord-btn="${esc(name)}" data-goes-with-open-chord data-chord-name="${esc(name)}" aria-label="Open ${esc(name)} shapes">${esc(name)}</button>`).join('');
    const label = progression.chords.join(', ');
    return `<li class="goes-with-row" data-goes-with-row data-goes-with-index="${index}" data-goes-with-progression="${esc(progression.chords.join(','))}" data-goes-with-open="${esc(chord.name)}">
      <div class="goes-with-sequence" role="group" aria-label="Progression ${index + 1}: ${esc(label)}">${buttons}</div>
      <div class="goes-with-actions">
        <button type="button" class="goes-with-play" data-goes-with-play="${index}" data-goes-with-play-chords="${esc(progression.chords.join(','))}" aria-pressed="false" aria-label="Play ${esc(label)}">Play</button>
        <span class="goes-with-status" data-goes-with-status role="status" aria-live="polite"></span>
      </div>
      <p class="goes-with-songs" data-goes-with-songs-slot="${index}" data-goes-with-songs-count="0" hidden></p>
    </li>`;
  }).join('');
  return `<section class="goes-with${surface === 'panel' ? ' goes-with--panel' : ' sheet'}" data-goes-with data-goes-with-surface="${surface}" data-goes-with-chord="${esc(chord.name)}" data-goes-with-chord-id="${esc(chord.id)}" data-goes-with-capo="${capo}" data-goes-with-songs-state="loading" aria-label="Goes with ${esc(chord.name)}">
    <div class="section-head goes-with-head">
      <div>
        <p class="eyebrow">Chords that go with this chord</p>
        <h2 class="goes-with-title">Goes with</h2>
      </div>
      <span class="tag tag-ghost goes-with-open-tag">${esc(chord.name)}</span>
    </div>
    <p class="goes-with-note" data-goes-with-note>These chords go well together. Start on the first one.</p>
    <ol class="goes-with-list">${rows}</ol>
  </section>`;
}

function shapeDiagramFor(name, capo = 0) {
  const chord = LIB_BY_NAME.get(name);
  if (!chord || !Array.isArray(chord.shapes) || !chord.shapes.length) return null;
  const shape = chord.shapes.find((item) => item.isEasy || item.isDefault) || chord.shapes[0];
  const source = shape.diagram || shape;
  if (!source || !Array.isArray(source.frets)) return null;
  const diagram = {
    ...source,
    name,
    frets: source.frets.slice(),
    fingers: Array.isArray(source.fingers) ? source.fingers.slice() : (Array.isArray(shape.fingers) ? shape.fingers.slice() : []),
    barre: source.barre || shape.barre || null,
    startFret: source.startFret || shape.startFret || 1
  };
  if (capo > 0) diagram.capo = capo;
  return diagram;
}

export function stopGoesWithPlayback(reason = 'stopped') {
  if (!activePlayback) return false;
  const playback = activePlayback;
  playback.stop(reason);
  return true;
}

function startPlayback(row, playBtn, chords, capo) {
  const statusEl = row.querySelector('[data-goes-with-status]');
  if (!store.getSoundOn()) {
    if (statusEl) statusEl.textContent = 'Sound is off. Turn it on in Me to hear chords.';
    return false;
  }
  const diagrams = chords.map((name) => shapeDiagramFor(name, capo));
  if (diagrams.some((diagram) => !diagram)) {
    if (statusEl) statusEl.textContent = 'This progression is not ready to play.';
    return false;
  }
  const settings = store.getMetronomeSettings();
  const rawBpm = Number(settings && settings.bpm);
  const bpm = Number.isFinite(rawBpm) ? Math.min(220, Math.max(40, Math.round(rawBpm))) : 100;
  const beatMs = 60000 / bpm;
  const holdSeconds = Math.max(0.2, Math.min(12, (beatMs / 1000) * 0.82));
  const chordButtons = Array.from(row.querySelectorAll('[data-goes-with-chord-btn]'));
  const timers = { next: 0, end: 0 };
  let beatSeq = 0;
  let finished = false;

  const playback = {
    playBtn,
    stop(reason = 'stopped') {
      if (finished) return;
      finished = true;
      beatSeq += 1;
      if (activePlayback === playback) activePlayback = null;
      window.clearTimeout(timers.next);
      window.clearTimeout(timers.end);
      timers.next = 0;
      timers.end = 0;
      stopHearChord();
      chordButtons.forEach((button) => {
        button.classList.remove('is-playing');
        button.removeAttribute('aria-current');
      });
      row.dataset.goesWithPlaying = 'false';
      delete row.dataset.goesWithPlayingIndex;
      playBtn.classList.remove('is-playing');
      playBtn.setAttribute('aria-pressed', 'false');
      playBtn.textContent = 'Play';
      playBtn.setAttribute('aria-label', `Play ${chords.join(', ')} at ${bpm} BPM`);
      if (statusEl) statusEl.textContent = reason === 'ended' ? 'Done.' : 'Stopped.';
    }
  };
  activePlayback = playback;
  row.dataset.goesWithPlaying = 'true';
  row.dataset.goesWithBpm = String(bpm);
  playBtn.classList.add('is-playing');
  playBtn.setAttribute('aria-pressed', 'true');
  playBtn.setAttribute('aria-label', `Stop ${chords.join(', ')}`);
  playBtn.textContent = 'Stop';

  function finishSoon() {
    if (finished || activePlayback !== playback) return;
    playback.stop('ended');
  }

  function playBeat(index) {
    if (finished || activePlayback !== playback) return;
    beatSeq += 1;
    const token = beatSeq;
    chordButtons.forEach((button, buttonIndex) => {
      const on = buttonIndex === index;
      button.classList.toggle('is-playing', on);
      if (on) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    row.dataset.goesWithPlayingIndex = String(index);
    if (statusEl) statusEl.textContent = `Playing chord ${index + 1} of ${chords.length}: ${chords[index]} at ${bpm} BPM.`;
    const played = playHearChord(diagrams[index], {
      holdSeconds,
      onDone: (info) => {
        if (finished || activePlayback !== playback || token !== beatSeq) return;
        if (info && info.reason === 'stopped') playback.stop('stopped');
      },
      onBlocked: () => {
        if (finished || activePlayback !== playback || token !== beatSeq) return;
        playback.stop('stopped');
        if (statusEl) statusEl.textContent = 'Tap Play again to allow sound on this phone.';
      }
    });
    if (!played) {
      if (finished || activePlayback !== playback) return;
      playback.stop('stopped');
      if (statusEl) statusEl.textContent = 'Tap Play again to allow sound on this phone.';
      return;
    }
    if (index + 1 < chords.length) {
      timers.next = window.setTimeout(() => {
        timers.next = 0;
        playBeat(index + 1);
      }, beatMs);
    } else {
      timers.end = window.setTimeout(() => {
        timers.end = 0;
        finishSoon();
      }, beatMs);
    }
  }

  playBeat(0);
  return true;
}

export function bindGoesWith(root, options = {}) {
  if (!root) return () => {};
  const onOpenChord = typeof options.onOpenChord === 'function' ? options.onOpenChord : null;
  const getCapo = typeof options.getCapo === 'function'
    ? options.getCapo
    : (section) => Number(section && section.dataset ? section.dataset.goesWithCapo : 0) || 0;

  function onClick(event) {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    const playBtn = target.closest('[data-goes-with-play]');
    if (playBtn && root.contains(playBtn)) {
      event.preventDefault();
      const row = playBtn.closest('[data-goes-with-row]');
      const section = playBtn.closest('[data-goes-with]');
      if (!row || !section) return;
      if (activePlayback && activePlayback.playBtn === playBtn) {
        stopGoesWithPlayback('stopped');
        return;
      }
      stopGoesWithPlayback('stopped');
      const chords = String(row.dataset.goesWithProgression || '').split(',').map((name) => name.trim()).filter(Boolean);
      if (!chords.length) return;
      const capo = Math.max(0, Number(getCapo(section)) || 0);
      startPlayback(row, playBtn, chords, capo);
      return;
    }
    const chordBtn = target.closest('[data-goes-with-chord-btn]');
    if (chordBtn && root.contains(chordBtn)) {
      event.preventDefault();
      stopGoesWithPlayback('stopped');
      const name = chordBtn.dataset.goesWithChordBtn || '';
      if (!name) return;
      if (typeof onOpenChord === 'function') onOpenChord(name, chordBtn);
    }
  }

  root.addEventListener('click', onClick);
  hydrateGoesWithSongs(root);
  return () => {
    root.removeEventListener('click', onClick);
    stopGoesWithPlayback('stopped');
  };
}

if (typeof window !== 'undefined') {
  window.addEventListener('hashchange', () => { stopGoesWithPlayback('stopped'); });
  window.addEventListener('pagehide', () => { stopGoesWithPlayback('stopped'); });
  window.addEventListener('beforeunload', () => { stopGoesWithPlayback('stopped'); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopGoesWithPlayback('stopped');
  });
}
