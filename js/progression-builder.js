// Chord Progression Builder: keys, styles, and diatonic chord theory.
// Every progression uses chords from the chosen key. No lyrics or audio files.

import { libraryChord } from './chord-library.js';

const ROOTS = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
const MAJOR_STEPS = [0, 2, 4, 5, 7, 9, 11];
const MINOR_STEPS = [0, 2, 3, 5, 7, 8, 10];
const DEGREE_INDEX = { I: 0, II: 1, III: 2, IV: 3, V: 4, VI: 5, VII: 6 };

export const PROGRESSION_KEYS = [
  { id: 'C', label: 'C', mode: 'major', root: 'C', full: 'C major' },
  { id: 'G', label: 'G', mode: 'major', root: 'G', full: 'G major' },
  { id: 'D', label: 'D', mode: 'major', root: 'D', full: 'D major' },
  { id: 'A', label: 'A', mode: 'major', root: 'A', full: 'A major' },
  { id: 'E', label: 'E', mode: 'major', root: 'E', full: 'E major' },
  { id: 'F', label: 'F', mode: 'major', root: 'F', full: 'F major' },
  { id: 'Bb', label: 'Bb', mode: 'major', root: 'Bb', full: 'Bb major' },
  { id: 'Eb', label: 'Eb', mode: 'major', root: 'Eb', full: 'Eb major' },
  { id: 'Am', label: 'Am', mode: 'minor', root: 'A', full: 'A minor' },
  { id: 'Em', label: 'Em', mode: 'minor', root: 'E', full: 'E minor' },
  { id: 'Dm', label: 'Dm', mode: 'minor', root: 'D', full: 'D minor' },
  { id: 'Bm', label: 'Bm', mode: 'minor', root: 'B', full: 'B minor' },
  { id: 'F#m', label: 'F#m', mode: 'minor', root: 'F#', full: 'F# minor' },
  { id: 'Gm', label: 'Gm', mode: 'minor', root: 'G', full: 'G minor' },
  { id: 'Cm', label: 'Cm', mode: 'minor', root: 'C', full: 'C minor' }
];

export const PROGRESSION_STYLES = [
  { id: 'punk', name: 'Punk', bpm: 160, tip: 'Fast downstrokes. Keep your wrist loose and hit every beat.' },
  { id: 'rock', name: 'Rock', bpm: 120, tip: 'Steady downstrokes with a strong backbeat. Let each chord ring.' },
  { id: 'metal', name: 'Metal', bpm: 140, tip: 'Tight palm-muted chugs. Keep the low strings short and even.' },
  { id: 'ballad', name: 'Ballad', bpm: 76, tip: 'Slow down down up up down. Let each chord ring.' },
  { id: 'blues', name: 'Blues', bpm: 100, tip: 'Slow shuffle feel. Strum each 7th chord with a relaxed swing.' }
];

const BLUES_CARDS_MAJOR = ['I7', 'IV7', 'I7', 'V7'];
const BLUES_CARDS_MINOR = ['i7', 'iv7', 'i7', 'v7'];
const BLUES_BARS_MAJOR = ['I7', 'I7', 'I7', 'I7', 'IV7', 'IV7', 'I7', 'I7', 'V7', 'IV7', 'I7', 'V7'];
const BLUES_BARS_MAJOR_QUICK = ['I7', 'IV7', 'I7', 'I7', 'IV7', 'IV7', 'I7', 'I7', 'V7', 'IV7', 'I7', 'V7'];
const BLUES_BARS_MINOR = ['i7', 'i7', 'i7', 'i7', 'iv7', 'iv7', 'i7', 'i7', 'v7', 'iv7', 'i7', 'v7'];
const BLUES_BARS_MINOR_QUICK = ['i7', 'iv7', 'i7', 'i7', 'iv7', 'iv7', 'i7', 'i7', 'v7', 'iv7', 'i7', 'v7'];
const BLUES_BAR_CARDS = [0, 0, 0, 0, 1, 1, 2, 2, 3, 1, 2, 3];
const BLUES_BAR_CARDS_QUICK = [0, 1, 2, 2, 1, 1, 2, 2, 3, 1, 2, 3];

const PROGRESSION_DEFS = {
  punk: {
    major: [
      { id: 'punk-1451', name: 'I-IV-V-I', romans: ['I', 'IV', 'V', 'I'] },
      { id: 'punk-1645', name: 'I-vi-IV-V', romans: ['I', 'vi', 'IV', 'V'] }
    ],
    minor: [
      { id: 'punk-i-iv-v-i', name: 'i-iv-v-i', romans: ['i', 'iv', 'v', 'i'] },
      { id: 'punk-i-VII-VI-VII', name: 'i-VII-VI-VII', romans: ['i', 'VII', 'VI', 'VII'] }
    ]
  },
  rock: {
    major: [
      { id: 'rock-1564', name: 'I-V-vi-IV', romans: ['I', 'V', 'vi', 'IV'] },
      { id: 'rock-1451', name: 'I-IV-V-I', romans: ['I', 'IV', 'V', 'I'] }
    ],
    minor: [
      { id: 'rock-i-VI-VII-i', name: 'i-VI-VII-i', romans: ['i', 'VI', 'VII', 'i'] },
      { id: 'rock-i-iv-VI-VII', name: 'i-iv-VI-VII', romans: ['i', 'iv', 'VI', 'VII'] }
    ]
  },
  metal: {
    major: [
      { id: 'metal-1564', name: 'I-V-vi-IV', romans: ['I', 'V', 'vi', 'IV'] },
      { id: 'metal-1645', name: 'I-vi-IV-V', romans: ['I', 'vi', 'IV', 'V'] }
    ],
    minor: [
      { id: 'metal-i-VI-III-VII', name: 'i-VI-III-VII', romans: ['i', 'VI', 'III', 'VII'] },
      { id: 'metal-i-VII-VI-VII', name: 'i-VII-VI-VII', romans: ['i', 'VII', 'VI', 'VII'] }
    ]
  },
  ballad: {
    major: [
      { id: 'ballad-vi-IV-I-V', name: 'vi-IV-I-V', romans: ['vi', 'IV', 'I', 'V'] },
      { id: 'ballad-IV-V-I-vi', name: 'IV-V-I-vi', romans: ['IV', 'V', 'I', 'vi'] }
    ],
    minor: [
      { id: 'ballad-i-VI-iv-v', name: 'i-VI-iv-v', romans: ['i', 'VI', 'iv', 'v'] },
      { id: 'ballad-i-VI-III-VII', name: 'i-VI-III-VII', romans: ['i', 'VI', 'III', 'VII'] }
    ]
  },
  blues: {
    major: [
      {
        id: 'blues-12bar',
        name: '12-bar blues',
        romans: ['I7', 'IV7', 'V7'],
        cards: BLUES_CARDS_MAJOR,
        bars: BLUES_BARS_MAJOR,
        barCards: BLUES_BAR_CARDS
      },
      {
        id: 'blues-12bar-quick',
        name: '12-bar blues · quick change',
        romans: ['I7', 'IV7', 'V7'],
        cards: BLUES_CARDS_MAJOR,
        bars: BLUES_BARS_MAJOR_QUICK,
        barCards: BLUES_BAR_CARDS_QUICK
      }
    ],
    minor: [
      {
        id: 'blues-minor-12bar',
        name: '12-bar minor blues',
        romans: ['i7', 'iv7', 'v7'],
        cards: BLUES_CARDS_MINOR,
        bars: BLUES_BARS_MINOR,
        barCards: BLUES_BAR_CARDS
      },
      {
        id: 'blues-minor-12bar-quick',
        name: '12-bar minor blues · quick change',
        romans: ['i7', 'iv7', 'v7'],
        cards: BLUES_CARDS_MINOR,
        bars: BLUES_BARS_MINOR_QUICK,
        barCards: BLUES_BAR_CARDS_QUICK
      }
    ]
  }
};

function parseRoman(roman) {
  const match = /^(vii|vi|iv|v|iii|ii|i)(7?)$/i.exec(String(roman));
  if (!match) throw new Error(`Unknown roman numeral: ${roman}`);
  const token = match[1];
  const degree = DEGREE_INDEX[token.toUpperCase()];
  return {
    degree,
    isMinor: token === token.toLowerCase(),
    isSeventh: match[2] === '7'
  };
}

function pickShape(chord) {
  if (!chord || !Array.isArray(chord.shapes) || !chord.shapes.length) return null;
  return chord.shapes.find((shape) => shape.smallHand)
    || chord.shapes.find((shape) => shape.isDefault)
    || chord.shapes[0];
}

export function getKey(keyId) {
  return PROGRESSION_KEYS.find((key) => key.id === keyId) || PROGRESSION_KEYS[0];
}

export function getStyle(styleId) {
  return PROGRESSION_STYLES.find((style) => style.id === styleId) || PROGRESSION_STYLES[0];
}

export function chordForRoman(roman, key) {
  const { degree, isMinor, isSeventh } = parseRoman(roman);
  const steps = key.mode === 'minor' ? MINOR_STEPS : MAJOR_STEPS;
  const rootPc = (ROOTS.indexOf(key.root) + steps[degree]) % 12;
  const root = ROOTS[rootPc];
  let typeId;
  let name;
  if (isSeventh) {
    if (isMinor) {
      typeId = 'm7';
      name = `${root}m7`;
    } else {
      typeId = 'dom7';
      name = `${root}7`;
    }
  } else if (isMinor) {
    typeId = 'minor';
    name = `${root}m`;
  } else {
    typeId = 'major';
    name = root;
  }
  const chord = libraryChord(`${root}:${typeId}`);
  const shape = pickShape(chord);
  return {
    roman,
    degree,
    root,
    rootPc,
    typeId,
    name,
    chord,
    shape,
    shapeLabel: shape ? shape.label : '',
    shapePosition: shape ? shape.position : '',
    diagram: shape ? shape.diagram : null,
    full: chord ? chord.full : name
  };
}

export function getProgressions(keyId, styleId) {
  const key = getKey(keyId);
  const style = getStyle(styleId);
  const defs = (PROGRESSION_DEFS[style.id] && PROGRESSION_DEFS[style.id][key.mode]) || [];
  return defs.map((def) => {
    const cardRomans = def.cards || def.romans;
    const barRomans = def.bars || def.romans;
    const cards = cardRomans.map((roman) => chordForRoman(roman, key));
    const bars = barRomans.map((roman) => chordForRoman(roman, key));
    const barCards = def.barCards || barRomans.map((_, index) => index);
    return {
      id: def.id,
      name: def.name,
      keyId: key.id,
      keyLabel: key.label,
      keyFull: key.full,
      mode: key.mode,
      styleId: style.id,
      styleName: style.name,
      tip: style.tip,
      bpm: style.bpm,
      romans: def.romans.slice(),
      cards,
      bars,
      barCards: barCards.slice(),
      isBlues: Boolean(def.bars),
      barCount: bars.length
    };
  });
}
