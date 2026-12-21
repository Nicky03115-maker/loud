// Chord matching for "Songs I can play now".
// Every song is reduced to the base chord names used in its full chart.
// Chord roots use the same spelling rules as the rest of the app.
// Slash chords count as their base chord (C/E counts as C). N.C. is ignored.

import { SONGS } from './song-data.js';
import { CHORD_LIBRARY } from './chord-library.js';
import { baseChordName, normalizeChordName, songChordNames } from './song-tools.js';

export const KNOWN_CHORD_PRESET = ['Em', 'C', 'Am', 'G'];

// Open and basic chords come first, in the order a beginner meets them.
const BASIC_ORDER = ['Em', 'C', 'Am', 'G', 'A', 'D', 'E', 'Dm', 'F', 'B7', 'Em7', 'Gmaj7', 'F6'];

// Power chords and barre shapes come after the open and basic chords.
const OTHER_ORDER = [
  'G5', 'A5', 'F5', 'D5', 'C5', 'E5', 'B5', 'Bb5', 'Ab5', 'F#5', 'Eb5', 'C#5',
  'Bm', 'F#m', 'C#m', 'Gm', 'Cm', 'Abm', 'Fm', 'Bb', 'B', 'Eb', 'F#'
];

const LIB_BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));
const RANK = new Map();
BASIC_ORDER.forEach((name, index) => RANK.set(name, index));
OTHER_ORDER.forEach((name, index) => RANK.set(name, BASIC_ORDER.length + index));

export function normalizeFinderChord(name) {
  const raw = String(name || '').trim();
  if (!raw || /^(n\.?c\.?|no ?chord)$/i.test(raw)) return '';
  const normalized = normalizeChordName(raw);
  const base = baseChordName(normalized).trim();
  if (!base || /^(n\.?c\.?|no ?chord)$/i.test(base)) return '';
  return base;
}

export function finderSongChords(song) {
  const names = [];
  const seen = new Set();
  const add = (name) => {
    const clean = normalizeFinderChord(name);
    if (!clean || seen.has(clean)) return;
    seen.add(clean);
    names.push(clean);
  };
  if (song && Array.isArray(song.sections) && song.sections.length) {
    song.sections.forEach((section) => {
      (section.bars || []).forEach((bar) => {
        (bar || []).forEach(add);
      });
    });
  } else if (song) {
    songChordNames(song).forEach(add);
  }
  return names;
}

const SONG_DATA = [];
const CHORD_COUNTS = new Map();
SONGS.forEach((song) => {
  const chords = finderSongChords(song);
  if (!chords.length) return;
  SONG_DATA.push({ song, chords });
  chords.forEach((name) => CHORD_COUNTS.set(name, (CHORD_COUNTS.get(name) || 0) + 1));
});

const chordRank = (name) => (RANK.has(name) ? RANK.get(name) : 10000);

export const FINDER_CHORDS = [...CHORD_COUNTS.keys()]
  .filter((name) => LIB_BY_NAME.has(name))
  .sort((a, b) => {
    const rank = chordRank(a) - chordRank(b);
    if (rank !== 0) return rank;
    return a.localeCompare(b);
  })
  .map((name) => ({
    name,
    group: BASIC_ORDER.includes(name) ? 'basic' : 'other',
    songCount: CHORD_COUNTS.get(name) || 0
  }));

export const FINDER_CHORD_NAMES = FINDER_CHORDS.map((chord) => chord.name);
export const FINDER_CHORD_SET = new Set(FINDER_CHORD_NAMES);
export const PRESET_KNOWN_CHORDS = KNOWN_CHORD_PRESET.filter((name) => FINDER_CHORD_SET.has(name));

function sortResults(a, b) {
  return a.song.artist.localeCompare(b.song.artist)
    || a.song.title.localeCompare(b.song.title)
    || a.song.id.localeCompare(b.song.id);
}

export function findSongsForChords(selectedNames, includeOneNew = false) {
  const selected = new Set(
    (Array.isArray(selectedNames) ? selectedNames : []).filter((name) => FINDER_CHORD_SET.has(name))
  );
  const playable = [];
  const extras = [];
  let extraTotal = 0;
  SONG_DATA.forEach((entry) => {
    const missing = entry.chords.filter((name) => !selected.has(name));
    if (!missing.length) {
      playable.push(entry);
    } else if (missing.length === 1) {
      extraTotal += 1;
      if (includeOneNew) extras.push({ ...entry, newChord: missing[0] });
    }
  });
  playable.sort(sortResults);
  extras.sort(sortResults);
  return { playable, extras, extraTotal };
}
