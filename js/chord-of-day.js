// Chord of the Day: one chord from the chord library per day.
// Every third day picks a chord that has a small-hand shape, rotating through
// all 17. Other days rotate through the remaining 199 library chords in order,
// so the card cycles the whole library instead of repeating a small set.
// The pick saves on this phone in loud.chordOfDay.v1 and never repeats the
// chord from the last saved day.

import { CHORD_LIBRARY } from './chord-library.js';
import { SONGS } from './song-data.js';
import { isSmallHandChord } from './small-hand.js';

const COTD_KEY = 'loud.chordOfDay.v1';
const SMALL_EVERY = 3;
const CHORD_BY_ID = new Map(CHORD_LIBRARY.map((chord) => [chord.id, chord]));
const SMALL_HAND_CHORDS = CHORD_LIBRARY.filter((chord) => chord.shapes.some((shape) => shape.smallHand));
const SMALL_HAND_IDS = new Set(SMALL_HAND_CHORDS.map((chord) => chord.id));
const REGULAR_CHORDS = CHORD_LIBRARY.filter((chord) => !SMALL_HAND_IDS.has(chord.id));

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

function positiveMod(value, base) {
  return ((value % base) + base) % base;
}

function pickChordForDay(day) {
  if (!CHORD_LIBRARY.length) return null;
  if (!SMALL_HAND_CHORDS.length || !REGULAR_CHORDS.length) {
    return CHORD_LIBRARY[positiveMod(day, CHORD_LIBRARY.length)];
  }
  const position = positiveMod(day, SMALL_EVERY);
  const group = Math.floor(day / SMALL_EVERY);
  if (position === 0) return SMALL_HAND_CHORDS[positiveMod(group, SMALL_HAND_CHORDS.length)];
  const regularIndex = group * (SMALL_EVERY - 1) + (position - 1);
  return REGULAR_CHORDS[positiveMod(regularIndex, REGULAR_CHORDS.length)];
}

function readState() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(COTD_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') return null;
    if (typeof data.day !== 'string' || !data.day) return null;
    if (typeof data.id !== 'string' || !CHORD_BY_ID.has(data.id)) return null;
    return { day: data.day, id: data.id };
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

export function pickShape(chord) {
  if (!chord || !chord.shapes || !chord.shapes.length) return null;
  return chord.shapes.find((shape) => shape.smallHand)
    || chord.shapes.find((shape) => shape.isDefault)
    || chord.shapes[0];
}

export function shapeLabel(shape) {
  if (!shape) return '';
  if (shape.smallHand) return 'Small-hand shape';
  if (shape.label === 'Open') return 'Open shape';
  if (shape.isDefault) return 'Easiest shape';
  return shape.position || 'Shape';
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

export function getChordOfDay(now = new Date()) {
  const today = dateKey(now);
  const day = dayNumber(now);
  const saved = readState();
  if (saved && saved.day === today) {
    const chord = CHORD_BY_ID.get(saved.id);
    if (chord) {
      const shape = pickShape(chord);
      return { day: today, chord, shape, song: songForChord(chord) };
    }
  }

  let chord = pickChordForDay(day);
  if (chord && saved && saved.id === chord.id) {
    const next = pickChordForDay(day + 1);
    if (next && next.id !== chord.id) chord = next;
  }
  if (!chord) return { day: today, chord: null, shape: null, song: null };
  writeState({ day: today, id: chord.id });
  return { day: today, chord, shape: pickShape(chord), song: songForChord(chord) };
}
