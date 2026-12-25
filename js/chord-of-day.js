// Chord of the Day: one chord from the chord library per day.
// The library order is fixed. Each day moves one step through the chords that
// have a diagram. Known chords are skipped unless every library chord is known.
// The pick saves on this phone in loud.chordOfDay.v1, the existing key, with a
// short history so the card can say when a chord has been seen before.

import { CHORD_LIBRARY } from './chord-library.js';
import { SONGS } from './song-data.js';
import { chordKnownInList, readSavedKnownChordList } from './known-chords-filter.js';

const COTD_KEY = 'loud.chordOfDay.v1';
const CHORD_BY_ID = new Map(CHORD_LIBRARY.map((chord) => [chord.id, chord]));

export { isSmallHandChord } from './small-hand.js';

let songsByChord = null;

function dateKey(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function dayNumber(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
}

function dayNumberFromKey(key) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(key || ''));
  if (!match) return NaN;
  return Math.floor(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])) / 86400000);
}

function positiveMod(value, base) {
  return ((value % base) + base) % base;
}

function shapeHasDiagram(shape) {
  if (!shape) return false;
  const source = shape.diagram || shape;
  return Array.isArray(source.frets) && source.frets.length > 0;
}

export function chordHasDiagram(chord) {
  return Boolean(chord && Array.isArray(chord.shapes) && chord.shapes.some(shapeHasDiagram));
}

export function pickShape(chord) {
  if (!chord || !Array.isArray(chord.shapes) || !chord.shapes.length) return null;
  return chord.shapes.find((shape) => (shape.isEasy || shape.isDefault) && shapeHasDiagram(shape))
    || chord.shapes.find(shapeHasDiagram)
    || null;
}

export function shapeLabel(shape) {
  if (!shape) return '';
  if (shape.isEasy || shape.isDefault) return 'Easiest shape';
  if (shape.smallHand) return 'Small-hand shape';
  if (shape.label === 'Open') return 'Open shape';
  return shape.position || shape.label || 'Shape';
}

export function chordTip(shape) {
  if (shape && shape.tip) return shape.tip;
  if (shape && shape.barre) return 'Press finger 1 across the barre. Keep your other fingers curved.';
  return 'Press just behind the fret wire. Keep your fingers curved.';
}

function buildSongIndex() {
  const map = new Map();
  for (const song of SONGS) {
    const names = new Set((song.chords || []).map((chord) => chord && chord.name).filter(Boolean));
    for (const name of names) {
      if (!map.has(name)) map.set(name, []);
      map.get(name).push(song);
    }
  }
  songsByChord = map;
  return map;
}

function isStandardTuning(song) {
  return song && (song.tuneKey === 'standard' || /standard/i.test(String(song.tuning && song.tuning.name)));
}

export function songForChord(chord) {
  if (!chord) return null;
  const map = songsByChord || buildSongIndex();
  const list = map.get(chord.name);
  if (!list || !list.length) return null;
  return list.slice().sort((a, b) => (
    Number(isStandardTuning(b)) - Number(isStandardTuning(a))
    || (Number(a.difficulty && a.difficulty.level) || 9) - (Number(b.difficulty && b.difficulty.level) || 9)
    || a.title.localeCompare(b.title)
    || a.id.localeCompare(b.id)
  ))[0];
}

function readState() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(COTD_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') return null;
    if (typeof data.day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(data.day)) return null;
    if (typeof data.id !== 'string' || !CHORD_BY_ID.has(data.id)) return null;
    const seen = [];
    if (Array.isArray(data.seen)) {
      data.seen.forEach((id) => {
        if (typeof id === 'string' && CHORD_BY_ID.has(id) && !seen.includes(id)) seen.push(id);
      });
    }
    return { day: data.day, id: data.id, seen };
  } catch {
    return null;
  }
}

function writeState(state) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.setItem(COTD_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function eligibleChords() {
  return CHORD_LIBRARY.filter(chordHasDiagram);
}

function rotationPool(knownList) {
  const eligible = eligibleChords();
  if (!eligible.length) return [];
  const known = Array.isArray(knownList) ? knownList : readSavedKnownChordList();
  const wholeLibraryKnown = CHORD_LIBRARY.length > 0
    && CHORD_LIBRARY.every((chord) => chordKnownInList(chord, known));
  if (wholeLibraryKnown) return eligible;
  const unknown = eligible.filter((chord) => !chordKnownInList(chord, known));
  return unknown.length ? unknown : eligible;
}

// Fixed library order, one step per calendar day. The pool cycles all eligible
// chords before any chord comes back, and a known chord is skipped unless every
// chord in the library is known.
export function pickChordForDay(now = new Date(), knownList = null) {
  const pool = rotationPool(knownList);
  if (!pool.length) return null;
  const day = dayNumber(now);
  const today = dateKey(now);
  const saved = readState();
  const position = positiveMod(day, pool.length);
  let chord = pool[position];
  if (saved && saved.day !== today && pool.length > 1 && chord && saved.id === chord.id) {
    const previousDay = dayNumberFromKey(saved.day);
    if (Number.isFinite(previousDay) && day - previousDay === 1) {
      chord = pool[(position + 1) % pool.length];
    }
  }
  return chord || null;
}

export function getChordOfDay(now = new Date()) {
  const today = dateKey(now);
  const saved = readState();
  if (saved && saved.day === today) {
    const chord = CHORD_BY_ID.get(saved.id);
    const shape = pickShape(chord);
    if (chord && shape) {
      return { day: today, chord, shape, seen: saved.seen.includes(chord.id), song: songForChord(chord) };
    }
  }

  const chord = pickChordForDay(now);
  const shape = pickShape(chord);
  if (!chord || !shape) return { day: today, chord: null, shape: null, seen: false, song: null };
  const priorSeen = new Set(saved ? saved.seen : []);
  if (saved && saved.day < today && saved.id) priorSeen.add(saved.id);
  const seen = priorSeen.has(chord.id);
  writeState({ day: today, id: chord.id, seen: [...priorSeen] });
  return { day: today, chord, shape, seen, song: songForChord(chord) };
}
