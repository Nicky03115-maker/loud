// Chords by Ear data: five listening levels, fair chord choices and 10 questions a round.
// Every chord comes from the chord library, so names, notes and diagrams match the rest of the app.
// No audio files. The view makes all sounds with Web Audio.

import { CHORD_LIBRARY, LIBRARY_TYPES } from './chord-library.js';

export const CHORDS_BY_EAR_TOTAL = 10;
export const CHORDS_BY_EAR_IDS = [1, 2, 3, 4, 5];
export const CHORDS_BY_EAR_BASE_LEVELS = [1, 2, 3, 4];

export const CHORDS_BY_EAR_LEVELS = [
  {
    id: 1,
    name: 'Em or Am',
    short: 'Two minor open chords',
    help: 'Listen to one chord. Is it Em or Am?',
    tag: '2 answers'
  },
  {
    id: 2,
    name: 'Major or minor',
    short: 'C or Am · G or Em · D or Bm · A or F#m',
    help: 'Listen to one chord. Pick the chord you hear. Major sounds bright. Minor sounds sad.',
    tag: '2 answers'
  },
  {
    id: 3,
    name: 'Open chords',
    short: 'Em, C, Am, G, A, D, E, F, Bm, Dm, B7, Cadd9',
    help: 'Listen to one chord. Pick its name from 4 answers. Tap Replay to hear it again.',
    tag: '4 answers'
  },
  {
    id: 4,
    name: 'Power chords',
    short: 'E5, A5, D5, G5, C5, B5, F5',
    help: 'Listen to one power chord. Pick its name from 4 answers. Tap Replay to hear it again.',
    tag: '4 answers'
  },
  {
    id: 5,
    name: 'Up or down',
    short: 'Two chords in a row',
    help: 'Listen to two chords. Is the second one higher or lower?',
    tag: 'Higher or lower'
  }
];

export const CHORDS_BY_EAR_POOLS = {
  1: ['Em', 'Am'],
  2: ['C', 'Am', 'G', 'Em', 'D', 'Bm', 'A', 'F#m'],
  3: ['Em', 'C', 'Am', 'G', 'A', 'D', 'E', 'F', 'Bm', 'Dm', 'B7', 'Cadd9'],
  4: ['E5', 'A5', 'D5', 'G5', 'C5', 'B5', 'F5']
};

export const CHORDS_BY_EAR_PAIRS = [
  ['C', 'Am'],
  ['G', 'Em'],
  ['D', 'Bm'],
  ['A', 'F#m']
];

const BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));
const TYPE_BY_ID = Object.fromEntries(LIBRARY_TYPES.map((type) => [type.id, type]));
const CHORD_INFO = new Map();

function toChordInfo(name) {
  const chord = BY_NAME.get(name);
  if (!chord) return null;
  const type = TYPE_BY_ID[chord.type];
  const intervals = type ? [...new Set(type.intervals || [])].sort((a, b) => a - b) : [];
  const rootMidi = 48 + chord.rootPc;
  const tones = intervals.map((interval) => {
    const midi = rootMidi + interval;
    return {
      interval,
      midi,
      freq: 440 * (2 ** ((midi - 69) / 12)),
      pc: (chord.rootPc + interval) % 12
    };
  });
  const shape = chord.shapes && chord.shapes[0];
  const diagram = shape ? {
    ...shape.diagram,
    name: chord.name,
    frets: shape.frets,
    fingers: shape.fingers,
    barre: shape.barre || null,
    startFret: shape.startFret
  } : null;
  return {
    name: chord.name,
    full: chord.full,
    type: chord.type,
    rootPc: chord.rootPc,
    rootMidi,
    tones,
    diagram
  };
}

function chordFor(name) {
  if (!CHORD_INFO.has(name)) CHORD_INFO.set(name, toChordInfo(name));
  return CHORD_INFO.get(name);
}

export function chordsByEarLevel(id) {
  const number = Number(id);
  return CHORDS_BY_EAR_LEVELS.find((item) => item.id === number) || CHORDS_BY_EAR_LEVELS[0];
}

export function chordsByEarPool(baseLevel) {
  const id = CHORDS_BY_EAR_BASE_LEVELS.includes(Number(baseLevel)) ? Number(baseLevel) : 3;
  return CHORDS_BY_EAR_POOLS[id].map(chordFor).filter(Boolean);
}

function shuffle(list, random) {
  const out = list.slice();
  for (let index = out.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    [out[index], out[swap]] = [out[swap], out[index]];
  }
  return out;
}

function pickCorrects(pool, total, random) {
  const out = [];
  let bag = [];
  while (out.length < total) {
    if (!bag.length) bag = shuffle(pool, random);
    const last = out.length ? out[out.length - 1].name : '';
    let index = bag.findIndex((item) => item.name !== last);
    if (index < 0) {
      bag = shuffle(pool, random);
      index = bag.findIndex((item) => item.name !== last);
    }
    if (index < 0) index = 0;
    out.push(bag.splice(index, 1)[0]);
  }
  return out;
}

function buildChoiceRound(levelId, poolNames, optionCount, count, random) {
  const pool = poolNames.map(chordFor).filter(Boolean);
  const safeCount = Math.max(2, Math.min(pool.length, optionCount));
  return pickCorrects(pool, count, random).map((correct, index) => {
    const others = shuffle(pool.filter((item) => item.name !== correct.name), random).slice(0, safeCount - 1);
    return {
      id: `cbe-${levelId}-${index + 1}`,
      level: levelId,
      kind: 'single',
      correct,
      options: shuffle([correct, ...others], random)
    };
  });
}

// Level 2 uses the four major and minor pairs. Each question plays one chord
// from one pair and gives the two chords of that pair as answers.
function buildPairRound(count, random) {
  const wantsMajor = shuffle(Array.from({ length: count }, (_, index) => index < Math.ceil(count / 2)), random);
  const questions = [];
  let pairBag = [];
  for (let index = 0; index < count; index += 1) {
    if (!pairBag.length) pairBag = shuffle(CHORDS_BY_EAR_PAIRS, random);
    const pair = pairBag.pop();
    const major = chordFor(pair[0]);
    const minor = chordFor(pair[1]);
    if (!major || !minor) continue;
    const correct = wantsMajor[index] ? major : minor;
    questions.push({
      id: `cbe-2-${index + 1}`,
      level: 2,
      kind: 'single',
      pair,
      correct,
      options: shuffle([major, minor], random)
    });
  }
  return questions;
}

// Level 5 uses two different chords from the chosen chord set.
// The root notes are compared, so "higher" always means the second chord sounds higher.
function buildUpDownRound(baseLevel, count, random) {
  const base = CHORDS_BY_EAR_BASE_LEVELS.includes(Number(baseLevel)) ? Number(baseLevel) : 3;
  const pool = chordsByEarPool(base);
  const directions = shuffle(
    Array.from({ length: count }, (_, index) => (index < Math.ceil(count / 2) ? 'higher' : 'lower')),
    random
  );
  let lastKey = '';
  const questions = [];
  directions.forEach((direction, index) => {
    const pairs = [];
    for (const first of pool) {
      for (const second of pool) {
        if (first.name === second.name) continue;
        const diff = second.rootPc - first.rootPc;
        if (direction === 'higher' && diff > 0) pairs.push({ first, second, gap: diff });
        if (direction === 'lower' && diff < 0) pairs.push({ first, second, gap: Math.abs(diff) });
      }
    }
    const big = pairs.filter((pair) => pair.gap >= 3);
    const source = big.length ? big : pairs;
    const usable = source.filter((pair) => `${pair.first.name}>${pair.second.name}` !== lastKey);
    const pickFrom = usable.length ? usable : source;
    const chosen = pickFrom[Math.floor(random() * pickFrom.length)] || pairs[0];
    if (!chosen) return;
    lastKey = `${chosen.first.name}>${chosen.second.name}`;
    questions.push({
      id: `cbe-5-${index + 1}`,
      level: 5,
      kind: 'updown',
      baseLevel: base,
      first: chosen.first,
      second: chosen.second,
      answer: direction,
      options: [
        { name: 'higher', label: 'Higher', arrow: '↑' },
        { name: 'lower', label: 'Lower', arrow: '↓' }
      ]
    });
  });
  return questions;
}

// Build a full round of 10 questions for one level.
export function buildChordsByEarRound({ level = 1, baseLevel = 3, total = CHORDS_BY_EAR_TOTAL, random = Math.random } = {}) {
  const levelId = CHORDS_BY_EAR_IDS.includes(Number(level)) ? Number(level) : 1;
  const count = Math.max(1, Math.min(50, Math.floor(Number(total)) || CHORDS_BY_EAR_TOTAL));
  const safeBase = CHORDS_BY_EAR_BASE_LEVELS.includes(Number(baseLevel)) ? Number(baseLevel) : 3;
  let questions = [];
  let usedBase = safeBase;

  if (levelId === 1) questions = buildChoiceRound(1, CHORDS_BY_EAR_POOLS[1], 2, count, random);
  else if (levelId === 2) questions = buildPairRound(count, random);
  else if (levelId === 3) questions = buildChoiceRound(3, CHORDS_BY_EAR_POOLS[3], 4, count, random);
  else if (levelId === 4) questions = buildChoiceRound(4, CHORDS_BY_EAR_POOLS[4], 4, count, random);
  else {
    usedBase = safeBase;
    questions = buildUpDownRound(usedBase, count, random);
  }

  return {
    level: levelId,
    baseLevel: levelId === 5 ? usedBase : levelId,
    total: questions.length,
    questions
  };
}
