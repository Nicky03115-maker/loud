// Songs that use a chord. Uses the same loose chord names as the
// "Chords I know" filter and builds the lookup once for the session.
// v509 adds exact library-chord matches for the shared chord shapes panel.
// Chart spellings and slash chords fall back to their library base chord,
// and each matching song counts its other not-yet-known chords.

import { SONGS } from './song-data.js';
import { chartChordDetails, looseChordName, readSavedKnownChordList } from './known-chords-filter.js';
import { canonicalLibraryChordName, chartProgressionInfo } from './find-progression.js';
import { CHORD_LIBRARY } from './chord-library.js';

export const CHORD_SONG_LIMIT = 10;
export const PANEL_SONG_LIMIT = 8;
export const PANEL_SONG_MORE = 10;

const LIB_NAMES = new Set(CHORD_LIBRARY.map((chord) => chord.name));
let index = null;

function pushSong(map, key, song) {
  let list = map.get(key);
  if (!list) {
    list = [];
    map.set(key, list);
  }
  list.push(song);
}

export function buildChordSongsIndex(songs = SONGS) {
  const byChord = new Map();
  const byExact = new Map();
  const byCanonical = new Map();
  const exactSets = new WeakMap();
  (Array.isArray(songs) ? songs : []).forEach((song) => {
    if (!song || !song.id) return;
    const { loose, bases } = chartChordDetails(song);
    loose.forEach((name) => pushSong(byChord, name, song));
    bases.forEach((base) => pushSong(byExact, base, song));
    const exact = chartProgressionInfo(song).distinct.filter((name) => LIB_NAMES.has(name));
    exactSets.set(song, new Set(exact));
    exact.forEach((name) => pushSong(byCanonical, name, song));
  });
  return { byChord, byExact, byCanonical, exactSets };
}

export function preloadChordSongs(songs = SONGS) {
  if (!index) index = buildChordSongsIndex(songs);
  return index;
}

export function songsForChord(name, limit = CHORD_SONG_LIMIT) {
  const key = looseChordName(name);
  if (!key) return { key: '', songs: [], total: 0, more: 0 };
  const data = preloadChordSongs();
  const list = data.byChord.get(key) || [];
  const cap = Math.max(0, Number(limit) || 0);
  const rawBase = String(name || '').split('/')[0].trim().toUpperCase();
  const songs = [];
  const seen = new Set();
  const add = (song) => {
    if (!song || songs.length >= cap || seen.has(song.id)) return;
    seen.add(song.id);
    songs.push(song);
  };
  // Show songs with the exact chord first, then the base major/minor chord,
  // then any other loose matches (for example C5 when looking up Cadd9).
  (data.byExact.get(rawBase) || []).forEach(add);
  (data.byExact.get(key.toUpperCase()) || []).forEach(add);
  list.forEach(add);
  const total = list.length;
  return { key, songs, total, more: Math.max(0, total - songs.length) };
}

function normalizeKnownChordSet(knownList) {
  const source = Array.isArray(knownList) ? knownList : readSavedKnownChordList();
  const set = new Set();
  source.forEach((raw) => {
    const name = canonicalLibraryChordName(raw);
    if (name && LIB_NAMES.has(name)) set.add(name);
  });
  return set;
}

// Exact library-chord matches for the chord shapes panel. A song uses a chord
// when its chart has that exact library chord, after the existing base-chord
// fallback for slash chords and chart spellings. Rows sort by fewest other
// unknown chords, then by title and artist. Reads loud.knownChords.v1 only.
export function songsUsingChord(name, options = {}) {
  const chordName = canonicalLibraryChordName(name);
  if (!chordName || !LIB_NAMES.has(chordName)) {
    return { chordName: chordName || '', songs: [], total: 0 };
  }
  const data = preloadChordSongs();
  const matches = data.byCanonical.get(chordName) || [];
  const knownSet = normalizeKnownChordSet(options && options.knownList);
  const songs = matches.map((song) => {
    const set = data.exactSets.get(song) || new Set();
    let unknownCount = 0;
    set.forEach((other) => {
      if (other !== chordName && !knownSet.has(other)) unknownCount += 1;
    });
    return { song, unknownCount };
  }).sort((a, b) => (
    a.unknownCount - b.unknownCount
    || a.song.title.localeCompare(b.song.title, undefined, { sensitivity: 'base' })
    || a.song.artist.localeCompare(b.song.artist, undefined, { sensitivity: 'base' })
    || String(a.song.id).localeCompare(String(b.song.id))
  ));
  return { chordName, songs, total: songs.length };
}
