// Small helper for the Capo Helper page: shape to sound names, chord diagrams
// and the I, IV, V, vi chords for a home shape at a chosen capo fret.

import { libraryChord } from './chord-library.js';
import { parseChordName, simpleKeyLabel, transposeChordName } from './song-tools.js';

export const CAPO_MIN = 0;
export const CAPO_MAX = 7;
export const CAPO_SHAPES = ['Em', 'C', 'Am', 'G', 'A', 'D', 'E', 'F', 'Bm', 'Dm'];
export const HOME_SHAPES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

const KEY_DEGREES = [
  { roman: 'I', semitones: 0, minor: false },
  { roman: 'IV', semitones: 5, minor: false },
  { roman: 'V', semitones: 7, minor: false },
  { roman: 'vi', semitones: 9, minor: true }
];

export function clampCapo(value) {
  const fret = Math.round(Number(value) || 0);
  return Math.max(CAPO_MIN, Math.min(CAPO_MAX, fret));
}

export function capoLabel(capo) {
  const fret = clampCapo(capo);
  return fret === 0 ? 'No capo' : `Capo ${fret}`;
}

export function soundingChord(shape, capo) {
  return transposeChordName(shape, clampCapo(capo));
}

export function diagramChordFor(chordName) {
  const parsed = parseChordName(chordName);
  if (!parsed) return null;
  const type = parsed.suffix === 'm' ? 'minor' : 'major';
  const lib = libraryChord(`${parsed.root}:${type}`);
  if (!lib || !lib.shapes || !lib.shapes.length) return null;
  const shape = lib.shapes[0];
  return {
    id: `${lib.id}:capo-helper`,
    name: chordName,
    full: lib.full,
    frets: shape.frets.slice(),
    fingers: shape.fingers.slice(),
    barre: shape.barre || null,
    startFret: shape.startFret,
    tip: shape.position || ''
  };
}

export function capoShapeCards(capo) {
  const fret = clampCapo(capo);
  return CAPO_SHAPES.map((shape) => {
    const sounding = soundingChord(shape, fret);
    return {
      shape,
      sounding,
      holdHear: `Hold ${shape}, hear ${sounding}`,
      diagram: diagramChordFor(sounding)
    };
  });
}

export function keyToolResult(homeShape, capo) {
  const home = HOME_SHAPES.includes(homeShape) ? homeShape : 'G';
  const fret = clampCapo(capo);
  const key = soundingChord(home, fret);
  const chords = KEY_DEGREES.map((degree) => {
    const shape = transposeChordName(degree.minor ? `${home}m` : home, degree.semitones);
    const sounding = transposeChordName(shape, fret);
    return {
      roman: degree.roman,
      shape,
      sounding,
      holdHear: `Hold ${shape}, hear ${sounding}`
    };
  });
  return {
    capo: fret,
    home,
    key,
    keyFull: `${simpleKeyLabel(key)} major`,
    chords
  };
}
