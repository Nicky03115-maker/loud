// Helpers for Find Songs by Progression (#/find-progression, #/learn/find-progression).
// Chords only. Matches a run of up to four library chords anywhere in a song chart,
// in order. All caches and results stay in memory. No storage is read or written here.

import { CHORD_LIBRARY, LIBRARY_ROOTS } from './chord-library.js';

export const PROGRESSION_MAX_SLOTS = 4;
export const PROGRESSION_PAGE_SIZE = 10;
export const PROGRESSION_EXAMPLE = Object.freeze(['G', 'D', 'Em', 'C']);
export const PROGRESSION_EMPTY_MESSAGE = 'No song in the library has that chord run yet.';

const LIB_BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));
const ROOT_ALIASES = { 'D#': 'Eb', 'G#': 'Ab', 'Db': 'C#', 'Gb': 'F#', 'A#': 'Bb' };
const CHART_INFO_CACHE = new WeakMap();

// Pickers offer every chord in the library, grouped by root in library root order.
export const PROGRESSION_CHORD_GROUPS = Object.freeze(
  LIBRARY_ROOTS.map((root) => Object.freeze({
    root: root.name,
    label: root.label,
    chords: Object.freeze(
      CHORD_LIBRARY.filter((chord) => chord.root === root.name).map((chord) => chord.name)
    )
  }))
);

// Chart spellings such as D#5, A/C# or C/E map to their library chord name.
// An unknown spelling keeps its base name so it can never create a false match.
export function canonicalLibraryChordName(raw) {
  const value = typeof raw === 'string'
    ? raw.trim()
    : (raw && raw.name ? String(raw.name).trim() : '');
  if (!value) return '';
  const exact = LIB_BY_NAME.get(value);
  if (exact) return exact.name;
  const base = value.split('/')[0].trim();
  if (!base) return '';
  const baseExact = LIB_BY_NAME.get(base);
  if (baseExact) return baseExact.name;
  const match = base.match(/^([A-G][#b]?)(.*)$/);
  if (!match) return base;
  const root = ROOT_ALIASES[match[1]] || match[1];
  const mapped = LIB_BY_NAME.get(`${root}${match[2] || ''}`);
  return mapped ? mapped.name : base;
}

// Compacted run of library chords in slot order. Slot 1 is required; empty
// optional slots after it are skipped.
export function normalizeProgressionRun(slots) {
  if (!Array.isArray(slots)) return [];
  const first = slots[0];
  if (first === null || first === undefined || first === '') return [];
  const out = [];
  for (let index = 0; index < PROGRESSION_MAX_SLOTS; index += 1) {
    const raw = slots[index];
    if (raw === null || raw === undefined || raw === '') continue;
    const name = canonicalLibraryChordName(raw);
    if (!name || !LIB_BY_NAME.has(name)) continue;
    out.push(name);
  }
  return out;
}

// Flattened chart chords in real playing order. Section repeats are expanded,
// and repeats are followed by the next section, so a run can cross a boundary.
export function chartProgressionInfo(chart) {
  if (!chart || typeof chart !== 'object') {
    return { sequence: [], distinct: [], chordCount: 0 };
  }
  const cached = CHART_INFO_CACHE.get(chart);
  if (cached) return cached;

  const sequence = [];
  const add = (raw) => {
    const name = canonicalLibraryChordName(raw);
    if (name) sequence.push(name);
  };
  const sections = Array.isArray(chart.sections) ? chart.sections : [];
  if (sections.length) {
    for (const section of sections) {
      if (!section) continue;
      const repeat = Math.max(1, Number(section.repeat) || 1);
      const once = [];
      for (const bar of section.bars || []) {
        if (!Array.isArray(bar)) continue;
        for (const raw of bar) {
          const name = canonicalLibraryChordName(raw);
          if (name) once.push(name);
        }
      }
      if (!once.length) continue;
      for (let pass = 0; pass < repeat; pass += 1) {
        for (const name of once) sequence.push(name);
      }
    }
  } else if (Array.isArray(chart.progression) && chart.progression.length) {
    for (const bar of chart.progression) {
      if (Array.isArray(bar)) bar.forEach(add);
      else add(bar);
    }
  } else if (Array.isArray(chart.chords)) {
    chart.chords.forEach(add);
  }

  const distinct = [...new Set(sequence)];
  const info = { sequence, distinct, chordCount: distinct.length };
  CHART_INFO_CACHE.set(chart, info);
  return info;
}

// Count every matching start position, including overlapping starts.
export function countChordRun(sequence, run) {
  if (!Array.isArray(sequence) || !Array.isArray(run) || !run.length || sequence.length < run.length) {
    return { occurrences: 0, firstIndex: -1 };
  }
  let occurrences = 0;
  let firstIndex = -1;
  const lastStart = sequence.length - run.length;
  for (let start = 0; start <= lastStart; start += 1) {
    let matches = true;
    for (let offset = 0; offset < run.length; offset += 1) {
      if (sequence[start + offset] !== run[offset]) {
        matches = false;
        break;
      }
    }
    if (!matches) continue;
    if (firstIndex < 0) firstIndex = start;
    occurrences += 1;
  }
  return { occurrences, firstIndex };
}

// Only-these-chords songs first (fewest chords first), then all other matches
// (fewest chords first, then title, artist and id).
export function compareProgressionMatches(a, b) {
  if (a.onlyRunChords !== b.onlyRunChords) return a.onlyRunChords ? -1 : 1;
  if (a.chordCount !== b.chordCount) return a.chordCount - b.chordCount;
  return a.song.title.localeCompare(b.song.title, undefined, { sensitivity: 'base' })
    || a.song.artist.localeCompare(b.song.artist, undefined, { sensitivity: 'base' })
    || String(a.song.id).localeCompare(String(b.song.id));
}

function progressionMatchForSong(song, fullCharts, run, runSet) {
  if (!song) return null;
  const chart = (fullCharts && fullCharts[song.id]) || song;
  const info = chartProgressionInfo(chart);
  if (!info.sequence.length || info.sequence.length < run.length) return null;
  const { occurrences, firstIndex } = countChordRun(info.sequence, run);
  if (!occurrences) return null;
  const onlyRunChords = info.distinct.every((name) => runSet.has(name));
  return {
    song,
    chordCount: info.chordCount,
    occurrences,
    firstIndex,
    onlyRunChords
  };
}

// Synchronous search for tests and small libraries.
export function findSongsByProgression(songs, fullCharts, slots) {
  const run = normalizeProgressionRun(slots);
  if (!run.length || !Array.isArray(songs)) {
    return { run, matches: [], total: 0 };
  }
  const runSet = new Set(run);
  const matches = [];
  for (const song of songs) {
    const entry = progressionMatchForSong(song, fullCharts, run, runSet);
    if (entry) matches.push(entry);
  }
  matches.sort(compareProgressionMatches);
  return { run, matches, total: matches.length };
}

// Chunked search for the page. Yields between chunks so the loading line paints
// and the page stays responsive while the large library is scanned.
export async function findSongsByProgressionAsync({
  songs,
  fullCharts,
  slots,
  run: runInput,
  chunkSize = 300,
  onProgress = null,
  isCancelled = null
} = {}) {
  const run = normalizeProgressionRun(Array.isArray(runInput) ? runInput : slots);
  if (!run.length || !Array.isArray(songs)) {
    return { run, matches: [], total: 0, scanned: 0, canceled: false };
  }
  const runSet = new Set(run);
  const matches = [];
  const size = Math.max(1, Math.trunc(Number(chunkSize)) || 300);
  const cancel = typeof isCancelled === 'function' ? isCancelled : () => false;
  let scanned = 0;
  for (let start = 0; start < songs.length; start += size) {
    if (cancel()) return { run, matches: [], total: 0, scanned, canceled: true };
    const end = Math.min(songs.length, start + size);
    for (let index = start; index < end; index += 1) {
      const entry = progressionMatchForSong(songs[index], fullCharts, run, runSet);
      if (entry) matches.push(entry);
    }
    scanned = end;
    if (typeof onProgress === 'function') onProgress({ scanned, total: songs.length });
    if (end < songs.length) {
      await new Promise((resolve) => setTimeout(resolve, 0));
      if (cancel()) return { run, matches: [], total: 0, scanned, canceled: true };
    }
  }
  matches.sort(compareProgressionMatches);
  return { run, matches, total: matches.length, scanned, canceled: false };
}
