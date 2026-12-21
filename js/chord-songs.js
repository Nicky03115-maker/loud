// Songs that use a chord. Uses the same loose chord names as the
// "Chords I know" filter and builds the lookup once for the session.

import { SONGS } from './song-data.js';
import { chartChordDetails, looseChordName } from './known-chords-filter.js';

export const CHORD_SONG_LIMIT = 10;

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
  (Array.isArray(songs) ? songs : []).forEach((song) => {
    if (!song || !song.id) return;
    const { loose, bases } = chartChordDetails(song);
    loose.forEach((name) => pushSong(byChord, name, song));
    bases.forEach((base) => pushSong(byExact, base, song));
  });
  return { byChord, byExact };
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
