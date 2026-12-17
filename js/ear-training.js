// Ear Training data: two short listening games.
// Higher or Lower plays two single notes. Hear the chord plays real chord tones.
// All sounds are made in the browser with Web Audio. No audio files.

import { CHORD_LIBRARY, LIBRARY_TYPES } from './chord-library.js';

export const EAR_GAME_IDS = ['higher', 'chord'];

export const EAR_TOTALS = {
  higher: 12,
  chord: 10
};

export const EAR_GAMES = [
  {
    id: 'higher',
    label: 'Higher or Lower',
    short: 'Two notes',
    total: EAR_TOTALS.higher,
    turnsLabel: '12 turns',
    help: 'Listen to two notes. Was the second note higher or lower?',
    answerHelp: 'Was the second note higher or lower?'
  },
  {
    id: 'chord',
    label: 'Hear the chord',
    short: 'One chord',
    total: EAR_TOTALS.chord,
    turnsLabel: '10 turns',
    help: 'Listen to one chord. Tap its name.'
  }
];

export const EAR_EASY_NAMES = ['Em', 'C', 'Am', 'G', 'A', 'D', 'E'];

// Both Higher or Lower notes stay between C4 and C6.
export const EAR_RANGE = {
  minMidi: 60,
  maxMidi: 84,
  minLabel: 'C4',
  maxLabel: 'C6',
  minGap: 2
};

const SHARP_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const TYPE_BY_ID = Object.fromEntries(LIBRARY_TYPES.map((type) => [type.id, type]));

export function getEarGame(id) {
  return EAR_GAMES.find((game) => game.id === id) || EAR_GAMES[0];
}

export function midiToFreq(midi) {
  return 440 * (2 ** ((midi - 69) / 12));
}

export function noteLabel(midi) {
  const value = Math.round(Number(midi) || 0);
  const name = SHARP_NAMES[((value % 12) + 12) % 12];
  const octave = Math.floor(value / 12) - 1;
  return `${name}${octave}`;
}

function noteAt(midi) {
  return {
    midi,
    freq: midiToFreq(midi),
    name: noteLabel(midi)
  };
}

export function chordToneMidis(chord) {
  const type = TYPE_BY_ID[chord.type];
  if (!type) return [];
  const rootMidi = 48 + chord.rootPc;
  const intervals = [...new Set(type.intervals || [])].sort((a, b) => a - b);
  return intervals.map((interval) => rootMidi + interval);
}

// Real chord tones from the chord library, low to high, starting around C3 to B3.
export function chordTones(chord) {
  const type = TYPE_BY_ID[chord.type];
  if (!type) return [];
  const intervals = [...new Set(type.intervals || [])].sort((a, b) => a - b);
  return intervals.map((interval) => {
    const midi = 48 + chord.rootPc + interval;
    return {
      interval,
      midi,
      freq: midiToFreq(midi),
      pc: (chord.rootPc + interval) % 12,
      name: noteLabel(midi)
    };
  });
}

function toneKey(chord) {
  return chordTones(chord).map((tone) => tone.pc).sort((a, b) => a - b).join(',');
}

const BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));

export const EAR_EASY_CHORDS = EAR_EASY_NAMES
  .map((name) => BY_NAME.get(name))
  .filter(Boolean);

export const EAR_ALL_CHORDS = CHORD_LIBRARY.slice();

export const EAR_POOL_COUNTS = {
  easy: EAR_EASY_CHORDS.length,
  all: EAR_ALL_CHORDS.length
};

function shuffle(list, random) {
  const out = list.slice();
  for (let index = out.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    [out[index], out[swap]] = [out[swap], out[index]];
  }
  return out;
}

function randomInt(min, max, random) {
  return min + Math.floor(random() * (max - min + 1));
}

// One pair of notes inside C4 to C6, at least 2 semitones apart.
function notePair(direction, random) {
  const span = randomInt(EAR_RANGE.minGap, 12, random);
  const maxLow = EAR_RANGE.maxMidi - span;
  const low = randomInt(EAR_RANGE.minMidi, maxLow, random);
  const high = low + span;
  const firstMidi = direction === 'higher' ? low : high;
  const secondMidi = direction === 'higher' ? high : low;
  return {
    first: noteAt(firstMidi),
    second: noteAt(secondMidi),
    answer: direction,
    gap: span
  };
}

// A balanced round: half higher, half lower, mixed order.
export function buildHigherRound({ total = EAR_TOTALS.higher, random = Math.random } = {}) {
  const count = Math.max(1, Math.min(50, Math.floor(Number(total)) || EAR_TOTALS.higher));
  const higherCount = Math.ceil(count / 2);
  const lowerCount = count - higherCount;
  const directions = shuffle([
    ...Array.from({ length: higherCount }, () => 'higher'),
    ...Array.from({ length: lowerCount }, () => 'lower')
  ], random);
  return directions.map((direction, index) => {
    const pair = notePair(direction, random);
    return {
      id: `higher-${index + 1}`,
      game: 'higher',
      ...pair,
      first: { ...pair.first, label: pair.first.name },
      second: { ...pair.second, label: pair.second.name }
    };
  });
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

function pickDistractors(correct, pool, count, random) {
  const correctKey = toneKey(correct);
  const used = new Set([correctKey]);
  const scored = pool
    .filter((item) => item.name !== correct.name && toneKey(item) !== correctKey)
    .map((item) => {
      let score = 0;
      if (item.type === correct.type) score += 100;
      if (chordTones(item).length === chordTones(correct).length) score += 10;
      return { item, score, tie: random() };
    })
    .sort((a, b) => (b.score - a.score) || (a.tie - b.tie));

  const chosen = [];
  for (const entry of scored) {
    if (chosen.length >= count) break;
    const key = toneKey(entry.item);
    if (used.has(key)) continue;
    used.add(key);
    chosen.push(entry.item);
  }

  // Safety fill from all chords, so every question always has 4 options.
  for (const item of shuffle(CHORD_LIBRARY, random)) {
    if (chosen.length >= count) break;
    if (item.name === correct.name) continue;
    const key = toneKey(item);
    if (used.has(key)) continue;
    used.add(key);
    chosen.push(item);
  }
  return chosen;
}

function optionFor(chord) {
  return {
    name: chord.name,
    full: chord.full,
    type: chord.type,
    rootPc: chord.rootPc
  };
}

// 10 turns. Each turn has 4 chord name options and one correct chord.
export function buildChordRound({ allChords = false, total = EAR_TOTALS.chord, random = Math.random } = {}) {
  const pool = allChords ? EAR_ALL_CHORDS : EAR_EASY_CHORDS;
  const safePool = pool.length ? pool : EAR_EASY_CHORDS;
  const count = Math.max(1, Math.min(50, Math.floor(Number(total)) || EAR_TOTALS.chord));
  const corrects = pickCorrects(safePool, count, random);
  return corrects.map((correct, index) => {
    const correctOption = optionFor(correct);
    const distractors = pickDistractors(correct, safePool, 3, random).map(optionFor);
    return {
      id: `chord-${index + 1}`,
      game: 'chord',
      correct: correctOption,
      answer: correct.name,
      tones: chordTones(correct),
      options: shuffle([correctOption, ...distractors], random).map((option) => ({ ...option }))
    };
  });
}

export function buildEarRound(game, options = {}) {
  return game === 'chord' ? buildChordRound(options) : buildHigherRound(options);
}
