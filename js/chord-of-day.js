// Chord of the Day: one chord from the chord library per day.
// The library order is fixed. Each day moves one step through the chords that
// have a diagram. Known chords are skipped unless every library chord is known.
// The pick saves on this phone in loud.chordOfDay.v1, the existing key, with a
// short history so the card can say when a chord has been seen before.

import { CHORD_LIBRARY } from './chord-library.js';
import { SONGS } from './song-data.js';
import { chordKnownInList, readSavedKnownChordList } from './known-chords-filter.js';

const COTD_KEY = 'loud.chordOfDay.v1';
const HISTORY_LIMIT = 7;
const CHORD_BY_ID = new Map(CHORD_LIBRARY.map((chord) => [chord.id, chord]));
const CHORD_BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));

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

function dateKeyFromDayNumber(number) {
  const d = new Date(number * 86400000);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
}

function isDateKey(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(dayNumberFromKey(value));
}

function resolveHistoryChord(value) {
  if (typeof value !== 'string') return null;
  const raw = value.trim();
  if (!raw) return null;
  return CHORD_BY_ID.get(raw) || CHORD_BY_NAME.get(raw) || null;
}

function normalizeHistory(raw) {
  if (!Array.isArray(raw)) return [];
  const byDate = new Map();
  raw.forEach((entry) => {
    if (!entry || typeof entry !== 'object') return;
    if (!isDateKey(entry.date)) return;
    const chord = resolveHistoryChord(entry.chord);
    if (!chord) return;
    if (!byDate.has(entry.date)) byDate.set(entry.date, { date: entry.date, chord: chord.name });
  });
  return [...byDate.values()]
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, HISTORY_LIMIT);
}

function addHistoryEntry(history, date, chord) {
  const next = normalizeHistory(history).filter((entry) => entry.date !== date);
  next.push({ date, chord: chord.name });
  return next
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, HISTORY_LIMIT);
}

export function historyStreak(history, lastSeenDate = '') {
  const dates = [...new Set(normalizeHistory(history).map((entry) => entry.date))]
    .sort()
    .reverse();
  if (!dates.length) return 0;
  const anchor = isDateKey(lastSeenDate) && dates.includes(lastSeenDate) ? lastSeenDate : dates[0];
  const dateSet = new Set(dates);
  let count = 0;
  let cursor = dayNumberFromKey(anchor);
  while (dateSet.has(dateKeyFromDayNumber(cursor))) {
    count += 1;
    cursor -= 1;
  }
  return count;
}

function historyForCard(history) {
  return normalizeHistory(history).map((entry) => {
    const chord = resolveHistoryChord(entry.chord);
    if (!chord) return null;
    return { date: entry.date, chord: entry.chord, chordId: chord.id, name: chord.name, shapeCount: chord.shapes.length };
  }).filter(Boolean);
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

// Read-only helper for the Daily check-in. Uses the existing loud.chordOfDay.v1
// value without writing, without changing the daily pick, and without a new key.
export function readSavedChordOfDay() {
  const missing = { status: 'missing', chord: null, shape: null };
  try {
    if (typeof window === 'undefined' || !window.localStorage) return missing;
    const raw = window.localStorage.getItem(COTD_KEY);
    if (!raw) return missing;
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object' || typeof data.id !== 'string') return missing;
    const chord = CHORD_BY_ID.get(data.id) || CHORD_BY_NAME.get(data.id) || null;
    if (!chord) return missing;
    const shape = pickShape(chord);
    if (!shape) return { status: 'no-shape', chord, shape: null };
    return { status: 'ready', chord, shape };
  } catch {
    return missing;
  }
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
    const history = normalizeHistory(data.history);
    const lastSeenDate = isDateKey(data.lastSeenDate) ? data.lastSeenDate : (history[0] ? history[0].date : '');
    return { day: data.day, id: data.id, seen, history, lastSeenDate };
  } catch {
    return null;
  }
}

function readStoredRaw() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(COTD_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    return data && typeof data === 'object' && !Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

function writeState(state) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    const existing = readStoredRaw();
    window.localStorage.setItem(COTD_KEY, JSON.stringify({ ...(existing || {}), ...state }));
    return true;
  } catch {
    return false;
  }
}

function stateMatchesRaw(raw, state) {
  if (!raw) return false;
  if (raw.day !== state.day || raw.id !== state.id || raw.lastSeenDate !== state.lastSeenDate) return false;
  if (!Array.isArray(raw.seen) || JSON.stringify(raw.seen) !== JSON.stringify(state.seen)) return false;
  if (!Array.isArray(raw.history) || JSON.stringify(raw.history) !== JSON.stringify(state.history)) return false;
  return true;
}

function buildResult({ day, chord, shape, seen, song, history, lastSeenDate }) {
  const cleanHistory = normalizeHistory(history);
  return {
    day,
    chord,
    shape,
    seen,
    song,
    history: historyForCard(cleanHistory),
    streak: historyStreak(cleanHistory, lastSeenDate),
    lastSeenDate: isDateKey(lastSeenDate) ? lastSeenDate : ''
  };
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
      const history = addHistoryEntry(saved.history, today, chord);
      const lastSeenDate = today;
      const nextState = { ...saved, day: saved.day, id: saved.id, seen: saved.seen, history, lastSeenDate };
      if (!stateMatchesRaw(readStoredRaw(), nextState)) writeState(nextState);
      return buildResult({ day: today, chord, shape, seen: saved.seen.includes(chord.id), song: songForChord(chord), history, lastSeenDate });
    }
  }

  const chord = pickChordForDay(now);
  const shape = pickShape(chord);
  if (!chord || !shape) return { day: today, chord: null, shape: null, seen: false, song: null, history: [], streak: 0, lastSeenDate: '' };
  const priorSeen = new Set(saved ? saved.seen : []);
  if (saved && saved.day < today && saved.id) priorSeen.add(saved.id);
  const seen = priorSeen.has(chord.id);
  const history = addHistoryEntry(saved ? saved.history : [], today, chord);
  const lastSeenDate = today;
  writeState({ ...(saved || {}), day: today, id: chord.id, seen: [...priorSeen], history, lastSeenDate });
  return buildResult({ day: today, chord, shape, seen, song: songForChord(chord), history, lastSeenDate });
}
