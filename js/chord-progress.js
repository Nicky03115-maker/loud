// Chord progress for the chord library page.
// Reads only loud.knownChords.v1 and stores nothing. No new storage key.
// Tolerates missing, empty, malformed or old saved values without throwing.

import { CHORD_LIBRARY } from './chord-library.js';

export const KNOWN_CHORDS_KEY = 'loud.knownChords.v1';
const SIMPLE_TYPES = new Set(['major', 'minor', 'dom7', 'power']);
const CHORD_BY_ID = new Map(CHORD_LIBRARY.map((chord) => [chord.id, chord]));
const CHORD_BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));
const LIBRARY_INDEX = new Map(CHORD_LIBRARY.map((chord, index) => [chord.id, index]));

function cleanSavedEntry(entry) {
  if (typeof entry === 'string') return entry.trim();
  if (entry && typeof entry === 'object') {
    if (typeof entry.id === 'string') return entry.id.trim();
    if (typeof entry.name === 'string') return entry.name.trim();
  }
  return '';
}

// Read only the saved known-chord ids. Accepts old arrays, the current object
// shape, chord ids and old chord names. Unknown or odd entries are skipped.
export function readSavedKnownChordIds() {
  let raw = null;
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    raw = window.localStorage.getItem(KNOWN_CHORDS_KEY);
  } catch {
    return [];
  }
  if (raw === null || raw === '') return [];
  let parsed = null;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return [];
  }
  const source = Array.isArray(parsed)
    ? parsed
    : (parsed && typeof parsed === 'object' && Array.isArray(parsed.chords) ? parsed.chords : []);
  const seen = new Set();
  const ids = [];
  for (const entry of source) {
    if (ids.length >= CHORD_LIBRARY.length) break;
    const value = cleanSavedEntry(entry);
    if (!value || value.length > 32) continue;
    const chord = CHORD_BY_ID.get(value) || CHORD_BY_NAME.get(value);
    if (!chord || seen.has(chord.id)) continue;
    seen.add(chord.id);
    ids.push(chord.id);
  }
  return ids;
}

function fingerLabels(shape) {
  const labels = Array.isArray(shape && shape.fingers) ? shape.fingers : [];
  return labels.map((finger) => String(finger == null ? '' : finger).trim()).filter((label) => label && label !== '0');
}

function uniqueFingerCount(labels) {
  return new Set(labels).size;
}

// Lower is easier. Uses the shape data already in the chord library: open
// strings, first-position frets, few fingers, small hand shapes and no barre.
function shapeDifficulty(shape) {
  if (!shape || !Array.isArray(shape.frets)) return 999;
  const frets = shape.frets;
  const pressed = frets.filter((fret) => Number.isInteger(fret) && fret > 0);
  const open = frets.filter((fret) => fret === 0).length;
  const labels = fingerLabels(shape);
  const fingers = uniqueFingerCount(labels);
  const thumb = labels.includes('T');
  const span = pressed.length ? Math.max(...pressed) - Math.min(...pressed) : 0;
  const maxFret = pressed.length ? Math.max(...pressed) : 0;
  const barreLen = shape.barre ? Math.abs(shape.barre.from - shape.barre.to) + 1 : 0;
  const startFret = Number.isFinite(Number(shape.startFret)) ? Number(shape.startFret) : 1;
  let score = 0;
  if (open > 0) score -= 24 + open * 2;
  if (open > 0 && maxFret <= 3 && !shape.barre) score -= 14;
  if (shape.smallHand) score -= 4;
  if (!shape.barre) score -= 10;
  else score += 36 + barreLen * 6;
  score += fingers * 4;
  if (thumb) score += 6;
  score += span * 8;
  score += Math.max(0, maxFret - 3) * 3;
  score += Math.max(0, startFret - 1) * 4;
  return score;
}

// Simple major, minor, dominant 7 and power chords come first. Extended
// chords come next, and slash chords come last.
export function chordEaseTier(chord) {
  if (!chord) return 3;
  if (String(chord.name || '').includes('/')) return 2;
  return SIMPLE_TYPES.has(chord.type) ? 0 : 1;
}

export function chordEaseScore(chord) {
  if (!chord) return 999;
  const shapes = Array.isArray(chord.shapes) ? chord.shapes : [];
  let bestShape = 999;
  for (const shape of shapes) bestShape = Math.min(bestShape, shapeDifficulty(shape));
  const open = Boolean(chord.easyOpen || chord.hasOpen)
    || shapes.some((shape) => Array.isArray(shape.frets) && shape.frets.includes(0));
  const small = shapes.some((shape) => Boolean(shape.smallHand));
  let score = bestShape;
  if (open) score -= 16;
  if (chord.easyOpen || chord.hasOpen) score -= 8;
  if (small) score -= 2;
  return score;
}

export function rankChordsByEase(chords = CHORD_LIBRARY) {
  const list = Array.isArray(chords) ? chords.filter(Boolean) : [];
  return list.slice().sort((a, b) => {
    const tierDiff = chordEaseTier(a) - chordEaseTier(b);
    if (tierDiff) return tierDiff;
    const scoreDiff = chordEaseScore(a) - chordEaseScore(b);
    if (scoreDiff) return scoreDiff;
    return (LIBRARY_INDEX.get(a.id) ?? 0) - (LIBRARY_INDEX.get(b.id) ?? 0);
  });
}

function canonicalKnownSet(knownIds) {
  const set = new Set();
  const list = Array.isArray(knownIds) ? knownIds : [];
  for (const raw of list) {
    const value = cleanSavedEntry(raw);
    if (!value) continue;
    const chord = CHORD_BY_ID.get(value) || CHORD_BY_NAME.get(value);
    if (chord) set.add(chord.id);
  }
  return set;
}

export function nextChordsToLearn(knownIds = readSavedKnownChordIds(), limit = 5) {
  const known = canonicalKnownSet(knownIds);
  const count = Math.max(0, Math.floor(Number(limit) || 0));
  if (!count) return [];
  return rankChordsByEase(CHORD_LIBRARY).filter((chord) => !known.has(chord.id)).slice(0, count);
}

export function chordProgressState(knownIds = readSavedKnownChordIds()) {
  const knownSet = canonicalKnownSet(knownIds);
  const total = CHORD_LIBRARY.length;
  const knownCount = knownSet.size;
  const percent = total ? (knownCount / total) * 100 : 0;
  const next = rankChordsByEase(CHORD_LIBRARY).filter((chord) => !knownSet.has(chord.id)).slice(0, 5);
  return {
    total,
    knownIds: [...knownSet],
    knownSet,
    knownCount,
    percent,
    next,
    allKnown: knownCount >= total
  };
}
