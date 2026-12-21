// Loose chord matching for the "Chords I know" song filter.
// Reads loud.knownChords.v1, falls back to the starter open chords, and checks
// the chords in the main chart (or the easy version when asked).
// Saved chord ids use the Chords page format (root:type, like E:minor) and
// older saved chord names (like Em) still work.

import { CHORD_LIBRARY } from './chord-library.js';

export const STARTER_KNOWN_CHORDS = ['Em', 'C', 'Am', 'G', 'A', 'D', 'E'];
const KNOWN_CHORDS_KEY = 'loud.knownChords.v1';
const CHORD_BY_ID = new Map(CHORD_LIBRARY.map((chord) => [chord.id, chord]));
const CHORD_BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));

export function chordIdForKnown(raw) {
  const value = typeof raw === 'string' ? raw.trim() : '';
  if (!value) return '';
  if (CHORD_BY_ID.has(value)) return value;
  const chord = CHORD_BY_NAME.get(value);
  return chord ? chord.id : '';
}

export function chordNameForKnown(raw) {
  const value = typeof raw === 'string' ? raw.trim() : '';
  if (!value) return '';
  const id = chordIdForKnown(value);
  return id ? CHORD_BY_ID.get(id).name : value;
}

export function chordKnownInList(chordOrRef, entries) {
  const list = Array.isArray(entries) ? entries : readKnownChordList();
  const ref = chordOrRef && typeof chordOrRef === 'object' ? chordOrRef : null;
  const rawRef = ref ? (ref.id || ref.name || '') : chordOrRef;
  const targetId = chordIdForKnown(rawRef);
  const targetName = targetId ? CHORD_BY_ID.get(targetId).name : chordNameForKnown(rawRef);
  if (!targetName) return false;
  return list.some((raw) => {
    const id = chordIdForKnown(raw);
    if (id) return targetId ? id === targetId : CHORD_BY_ID.get(id).name === targetName;
    return chordNameForKnown(raw) === targetName;
  });
}

const ROOT_CANON = {
  C: 'C', 'C#': 'C#', Db: 'C#',
  D: 'D', 'D#': 'Eb', Eb: 'Eb',
  E: 'E', F: 'F', 'F#': 'F#', Gb: 'F#',
  G: 'G', 'G#': 'Ab', Ab: 'Ab',
  A: 'A', 'A#': 'Bb', Bb: 'Bb', B: 'B'
};

// Loose name: slash bass ignored (D/F# -> D), extensions ignored (Cadd9 -> C),
// minor quality kept (Em7 -> Em), N.C. ignored.
export function looseChordName(name) {
  const raw = chordNameForKnown(name);
  if (!raw || /^(n\.?c\.?|no ?chord)$/i.test(raw)) return '';
  const base = raw.split('/')[0].trim();
  const match = base.match(/^([A-G][#b]?)(.*)$/);
  if (!match) return base;
  const root = ROOT_CANON[match[1]] || match[1];
  const suffix = match[2] || '';
  const minor = /^m(?!aj)/.test(suffix);
  return `${root}${minor ? 'm' : ''}`;
}

function cleanKnownList(value) {
  const source = Array.isArray(value) ? value : (value && Array.isArray(value.chords) ? value.chords : []);
  const out = [];
  for (const raw of source) {
    const name = chordNameForKnown(raw);
    if (!name || name.length > 16 || out.includes(name)) continue;
    out.push(name);
    if (out.length >= CHORD_LIBRARY.length) break;
  }
  return out;
}

// Read only the chords Nicky saved. Returns an empty list when none are saved.
export function readSavedKnownChordList() {
  try {
    const raw = window.localStorage.getItem(KNOWN_CHORDS_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return cleanKnownList(parsed);
  } catch {
    return [];
  }
}

// Read straight from localStorage so a chord picker change is seen at once.
// Falls back to the starter open chords when nothing is saved yet.
export function readKnownChordList() {
  const list = readSavedKnownChordList();
  if (list.length) return list;
  return STARTER_KNOWN_CHORDS.slice();
}

// Chords page known list: use the saved list when the key exists (even when
// the list is empty), and the starter open chords when no list is saved yet.
export function readActiveKnownChordList() {
  try {
    if (window.localStorage.getItem(KNOWN_CHORDS_KEY) === null) return STARTER_KNOWN_CHORDS.slice();
  } catch {
    return STARTER_KNOWN_CHORDS.slice();
  }
  return readSavedKnownChordList();
}

export function knownChordSet(names) {
  const set = new Set();
  const list = Array.isArray(names) ? names : STARTER_KNOWN_CHORDS;
  list.forEach((name) => {
    const clean = looseChordName(name);
    if (clean) set.add(clean);
  });
  return set;
}

function easyChordNames(song) {
  const out = [];
  const seen = new Set();
  const add = (raw) => {
    const name = typeof raw === 'string' ? raw : (raw && raw.name);
    const clean = looseChordName(name);
    if (!clean || seen.has(clean)) return;
    seen.add(clean);
    out.push(clean);
  };
  const list = song && song.easyVersion && Array.isArray(song.easyVersion.chords) ? song.easyVersion.chords : [];
  list.forEach(add);
  return out;
}

export function chartChordDetails(song) {
  const loose = [];
  const seen = new Set();
  const bases = new Set();
  const add = (raw) => {
    const name = typeof raw === 'string' ? raw.trim() : (raw && raw.name ? String(raw.name).trim() : '');
    if (!name) return;
    const base = name.split('/')[0].trim();
    if (base) bases.add(base.toUpperCase());
    const clean = looseChordName(name);
    if (!clean || seen.has(clean)) return;
    seen.add(clean);
    loose.push(clean);
  };
  if (song && Array.isArray(song.sections) && song.sections.length) {
    song.sections.forEach((section) => {
      (section.bars || []).forEach((bar) => {
        (bar || []).forEach(add);
      });
    });
  } else if (song && Array.isArray(song.progression) && song.progression.length) {
    song.progression.forEach((bar) => (bar || []).forEach(add));
  } else if (song && Array.isArray(song.chords)) {
    song.chords.forEach((chord) => add(chord));
  }
  return { loose, bases };
}

export function chartChordNames(song) {
  return chartChordDetails(song).loose;
}

// Build the chord index once, then cache the matching ids for the active set.
export function createKnownChordsMatcher(songs) {
  let index = null;
  let cacheKey = '';
  let cache = { list: STARTER_KNOWN_CHORDS.slice(), allowed: knownChordSet(STARTER_KNOWN_CHORDS), ids: new Set() };

  function ensureIndex() {
    if (index) return index;
    index = new Map();
    (Array.isArray(songs) ? songs : []).forEach((song) => {
      if (!song || !song.id) return;
      index.set(song.id, {
        main: chartChordNames(song),
        easy: easyChordNames(song)
      });
    });
    return index;
  }

  return {
    prepare(names, options = {}) {
      const list = Array.isArray(names) ? names.slice() : STARTER_KNOWN_CHORDS.slice();
      const easy = Boolean(options.easy);
      const key = `${easy ? 'easy' : 'main'}|${list.join('\u0001')}`;
      if (key === cacheKey) return cache;
      const allowed = knownChordSet(list);
      const ids = new Set();
      ensureIndex().forEach((entry, id) => {
        const chords = easy ? entry.easy : entry.main;
        if (!chords.length) return;
        if (chords.every((name) => allowed.has(name))) ids.add(id);
      });
      cache = { list, allowed, ids };
      cacheKey = key;
      return cache;
    }
  };
}
