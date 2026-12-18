// Scale Explorer data and fretboard helpers. Standard tuning, no capo.
// Reuses the same note map and string order as the Fretboard map page.

import { FRETBOARD_STRINGS, NOTE_NAMES, noteAt, stringName } from './fretboard.js';

export { FRETBOARD_STRINGS, NOTE_NAMES, noteAt, stringName };

export const SCALE_ROOTS = [...NOTE_NAMES];
export const MAX_SCALE_FRET = 12;

export const SCALES = [
  {
    id: 'minor-pentatonic',
    name: 'Minor Pentatonic',
    intervals: [0, 3, 5, 7, 10],
    formula: '1 b3 4 5 b7'
  },
  {
    id: 'major-pentatonic',
    name: 'Major Pentatonic',
    intervals: [0, 2, 4, 7, 9],
    formula: '1 2 3 5 6'
  },
  {
    id: 'blues',
    name: 'Blues',
    intervals: [0, 3, 5, 6, 7, 10],
    formula: '1 b3 4 b5 5 b7'
  },
  {
    id: 'major',
    name: 'Major',
    intervals: [0, 2, 4, 5, 7, 9, 11],
    formula: '1 2 3 4 5 6 7'
  },
  {
    id: 'natural-minor',
    name: 'Natural Minor',
    intervals: [0, 2, 3, 5, 7, 8, 10],
    formula: '1 2 b3 4 5 b6 b7'
  },
  {
    id: 'dorian',
    name: 'Dorian',
    intervals: [0, 2, 3, 5, 7, 9, 10],
    formula: '1 2 b3 4 5 6 b7'
  },
  {
    id: 'mixolydian',
    name: 'Mixolydian',
    intervals: [0, 2, 4, 5, 7, 9, 10],
    formula: '1 2 3 4 5 6 b7'
  }
];

export function scaleById(scaleId) {
  return SCALES.find((scale) => scale.id === scaleId) || SCALES[0];
}

export function rootNote(root) {
  return SCALE_ROOTS.includes(root) ? root : 'A';
}

export function scaleNoteNames(root, scaleId) {
  const rootName = rootNote(root);
  const rootPc = NOTE_NAMES.indexOf(rootName);
  return scaleById(scaleId).intervals.map((steps) => NOTE_NAMES[(rootPc + steps) % 12]);
}

// Fret on the low E string where the root note sits.
export function rootLowEFret(root) {
  const rootPc = NOTE_NAMES.indexOf(rootNote(root));
  return ((rootPc - 4) % 12 + 12) % 12;
}

// Fret where box 1 starts for the scale.
export function boxOneFret(root, scaleId) {
  const scale = scaleById(scaleId);
  if (scale.id === 'major-pentatonic') {
    // Major pentatonic shares its notes with its relative minor pentatonic.
    const relativeMinorPc = (NOTE_NAMES.indexOf(rootNote(root)) + 9) % 12;
    return ((relativeMinorPc - 4) % 12 + 12) % 12;
  }
  return rootLowEFret(root);
}

function fretWords(fret) {
  return fret === 0 ? 'the open position' : `fret ${fret}`;
}

export function scaleTip(root, scaleId) {
  const rootName = rootNote(root);
  const scale = scaleById(scaleId);
  const box = boxOneFret(rootName, scale.id);

  if (scale.id === 'minor-pentatonic') {
    return `${rootName} minor pentatonic is the classic rock solo shape. Box 1 sits at ${fretWords(box)}.`;
  }
  if (scale.id === 'major-pentatonic') {
    return `${rootName} major pentatonic is a bright five-note scale. Box 1 sits at ${fretWords(box)}.`;
  }
  if (scale.id === 'blues') {
    return `${rootName} blues adds the blue note to the minor pentatonic. Box 1 sits at ${fretWords(box)}.`;
  }
  if (scale.id === 'major') {
    return `${rootName} major is the bright parent scale. Start on the low E string at ${fretWords(box)}.`;
  }
  if (scale.id === 'natural-minor') {
    return `${rootName} natural minor is the darker partner to ${rootName} major. Start on the low E string at ${fretWords(box)}.`;
  }
  if (scale.id === 'dorian') {
    return `${rootName} Dorian is a minor scale with a bright sixth. Start on the low E string at ${fretWords(box)}.`;
  }
  if (scale.id === 'mixolydian') {
    return `${rootName} Mixolydian is a major scale with a flat seventh. Start on the low E string at ${fretWords(box)}.`;
  }
  return `${rootName} ${scale.name.toLowerCase()} starts on the low E string at ${fretWords(box)}.`;
}

export function scaleRows(root, scaleId, leftHanded = true) {
  const rootName = rootNote(root);
  const notes = new Set(scaleNoteNames(rootName, scaleId));
  const order = leftHanded ? [1, 2, 3, 4, 5, 6] : [6, 5, 4, 3, 2, 1];

  return order.map((number) => ({
    number,
    openName: stringName(number),
    cells: Array.from({ length: MAX_SCALE_FRET + 1 }, (_, fret) => {
      const note = noteAt(number, fret);
      return {
        string: number,
        fret,
        note: note.name,
        inScale: notes.has(note.name),
        isRoot: note.name === rootName
      };
    })
  }));
}
