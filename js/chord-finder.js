// Shape matching helpers for Find a Chord by Shape (#/learn/find-chord).
// Standard tuning only. State runs from string 6 (low E) to string 1 (high e):
// null = not set, -1 = muted, 0 = open, 1 to 5 = fretted.

import { CHORD_LIBRARY, libraryChord } from './chord-library.js';
import { STANDARD_TUNING } from './core-data.js';

export const FIND_CHORD_FRETS = Object.freeze([0, 1, 2, 3, 4, 5]);
export const FIND_CHORD_MIN_SET = 2;
export const FIND_CHORD_MAX_CLOSEST = 24;
export const FIND_CHORD_STRING_NAMES = Object.freeze(STANDARD_TUNING.slice());
const LONG_NAMES = ['low E', 'A', 'D', 'G', 'B', 'high e'];

export const FIND_CHORD_EXAMPLES = Object.freeze([
  { id: 'e-minor', label: 'E minor', title: 'E minor', chordId: 'E:minor', frets: Object.freeze([0, 2, 2, 0, 0, 0]) },
  { id: 'c-major', label: 'C', title: 'C major', chordId: 'C:major', frets: Object.freeze([-1, 3, 2, 0, 1, 0]) },
  { id: 'g-major', label: 'G', title: 'G major', chordId: 'G:major', frets: Object.freeze([3, 2, 0, 0, 0, 3]) },
  { id: 'd-major', label: 'D', title: 'D major', chordId: 'D:major', frets: Object.freeze([-1, -1, 0, 2, 3, 2]) }
]);

export function emptyChordState() {
  return [null, null, null, null, null, null];
}

export function stringIndexForNumber(number) {
  return 6 - Number(number);
}

export function stringStateAt(state, number) {
  const index = stringIndexForNumber(number);
  if (!Array.isArray(state) || index < 0 || index > 5) return null;
  return state[index] === undefined ? null : state[index];
}

export function chordStateFromFrets(frets) {
  return Array.from({ length: 6 }, (_, index) => {
    const raw = Array.isArray(frets) ? frets[index] : null;
    if (raw === null || raw === undefined || raw === '') return null;
    const value = Number(raw);
    if (!Number.isFinite(value)) return null;
    if (value === -1 || value === 0) return value;
    if (Number.isInteger(value) && value >= 1 && value <= 5) return value;
    return null;
  });
}

// Tap the same fret, open mark or muted mark again to take it off.
export function toggleStringSetting(state, number, value) {
  const next = Array.isArray(state) ? state.slice(0, 6) : emptyChordState();
  while (next.length < 6) next.push(null);
  const index = stringIndexForNumber(number);
  if (index < 0 || index > 5) return next;
  const numeric = Number(value);
  const isOpen = numeric === 0;
  const isMuted = numeric === -1;
  const isFret = Number.isInteger(numeric) && numeric >= 1 && numeric <= 5;
  if (!isOpen && !isMuted && !isFret) return next;
  next[index] = next[index] === numeric ? null : numeric;
  return next;
}

export function stringStateText(value) {
  if (value === null || value === undefined) return 'Not set';
  if (value === -1) return 'Muted';
  if (value === 0) return 'Open';
  return `Fret ${value}`;
}

// Visual columns left to right. Left-handed view puts string 6 (low E) on the right.
export function stringOrderForHanded(leftHanded) {
  return leftHanded ? [1, 2, 3, 4, 5, 6] : [6, 5, 4, 3, 2, 1];
}

export function stringNameForNumber(number) {
  const index = stringIndexForNumber(number);
  return index >= 0 && index < 6 ? FIND_CHORD_STRING_NAMES[index] : '';
}

export function stringLongNameForNumber(number) {
  const index = stringIndexForNumber(number);
  return index >= 0 && index < 6 ? LONG_NAMES[index] : '';
}

export function handedHintText(leftHanded) {
  return leftHanded
    ? 'Left-handed view: string 6 (low E) is on the right.'
    : 'Right-handed view: string 6 (low E) is on the left.';
}

export function chordPageHref(chord) {
  if (!chord || !chord.id) return '';
  const page = libraryChord(chord.id);
  return page ? `#/tools/chords/${encodeURIComponent(page.id)}` : '';
}

export function findChordMatches(state, options = {}) {
  const library = Array.isArray(options.library) ? options.library : CHORD_LIBRARY;
  const rawLimit = options.closestLimit === undefined ? FIND_CHORD_MAX_CLOSEST : Number(options.closestLimit);
  const closestLimit = Number.isFinite(rawLimit) ? Math.max(0, rawLimit) : Infinity;
  const safe = Array.from({ length: 6 }, (_, index) => {
    const value = Array.isArray(state) && state[index] !== undefined ? state[index] : null;
    if (value === null) return null;
    const numeric = Number(value);
    if (numeric === -1 || numeric === 0) return numeric;
    if (Number.isInteger(numeric) && numeric >= 1 && numeric <= 5) return numeric;
    return null;
  });
  const setCount = safe.filter((value) => value !== null).length;
  const soundingCount = safe.filter((value) => value !== null && value >= 0).length;

  if (setCount < FIND_CHORD_MIN_SET) {
    return {
      setCount,
      soundingCount,
      status: 'need-more',
      message: 'Set at least 2 strings to find a chord.',
      exact: [],
      closest: [],
      exactTotal: 0,
      closestTotal: 0,
      closestShown: 0
    };
  }

  if (soundingCount === 0) {
    return {
      setCount,
      soundingCount,
      status: 'none',
      message: 'No chord found. Try moving one finger or tapping Clear.',
      exact: [],
      closest: [],
      exactTotal: 0,
      closestTotal: 0,
      closestShown: 0
    };
  }

  const exact = [];
  const closest = [];
  for (const chord of library) {
    const shapes = chord && Array.isArray(chord.shapes) ? chord.shapes : [];
    shapes.forEach((shape, shapeIndex) => {
      const frets = shape && Array.isArray(shape.frets) ? shape.frets : [];
      if (frets.length !== 6) return;
      let missing = 0;
      let compatible = true;
      for (let index = 0; index < 6; index += 1) {
        const input = safe[index];
        const fret = Number(frets[index]);
        if (input === null) {
          if (fret >= 0) missing += 1;
          continue;
        }
        if (input === -1) {
          if (fret !== -1) {
            compatible = false;
            break;
          }
          continue;
        }
        if (fret !== input) {
          compatible = false;
          break;
        }
      }
      if (!compatible) return;
      const missingStrings = [];
      for (let index = 0; index < 6; index += 1) {
        if (safe[index] === null && Number(frets[index]) >= 0) missingStrings.push(6 - index);
      }
      const entry = {
        key: `${chord.id}:${shapeIndex}`,
        chord,
        shape,
        shapeIndex,
        chordId: chord.id,
        chordName: chord.name,
        label: shape.label || shape.position || 'Shape',
        frets: frets.slice(),
        missing,
        missingStrings
      };
      if (missing === 0) exact.push(entry);
      else if (missing <= 2) closest.push(entry);
    });
  }

  const byName = (a, b) => a.chord.name.localeCompare(b.chord.name) || a.shapeIndex - b.shapeIndex;
  exact.sort(byName);
  closest.sort((a, b) => a.missing - b.missing || byName(a, b));

  if (exact.length) {
    return {
      setCount,
      soundingCount,
      status: 'exact',
      message: `Found ${exact.length} chord ${exact.length === 1 ? 'shape' : 'shapes'}.`,
      exact,
      closest: [],
      exactTotal: exact.length,
      closestTotal: 0,
      closestShown: 0
    };
  }

  if (closest.length) {
    const shown = closest.slice(0, closestLimit);
    return {
      setCount,
      soundingCount,
      status: 'closest',
      message: 'No exact match. These fit the notes you tapped.',
      exact: [],
      closest: shown,
      exactTotal: 0,
      closestTotal: closest.length,
      closestShown: shown.length
    };
  }

  return {
    setCount,
    soundingCount,
    status: 'none',
    message: 'No chord found. Try moving one finger or tapping Clear.',
    exact: [],
    closest: [],
    exactTotal: 0,
    closestTotal: 0,
    closestShown: 0
  };
}
