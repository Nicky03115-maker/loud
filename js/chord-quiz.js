// Chord Quiz data: real chords from the chord library, fair wrong answers,
// and a round of 10 questions.

import { CHORD_LIBRARY } from './chord-library.js';

export const QUIZ_TOTAL = 10;
export const QUIZ_EASY_NAMES = ['Em', 'C', 'Am', 'G', 'A', 'D', 'E'];
export const QUIZ_MODES = [
  { id: 'name', label: 'Name the chord', help: 'See a chord shape. Tap its name.' },
  { id: 'find', label: 'Find the chord', help: 'See a chord name. Tap its shape.' }
];

const BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));

function shapeKey(diagram) {
  return diagram && Array.isArray(diagram.frets) ? diagram.frets.join(',') : '';
}

function toQuizChord(chord) {
  const shape = chord.shapes && chord.shapes[0];
  if (!shape) return null;
  return {
    name: chord.name,
    full: chord.full,
    type: chord.type,
    hasOpen: Boolean(chord.hasOpen),
    hasBarre: Boolean(chord.hasBarre),
    easyOpen: Boolean(chord.easyOpen),
    shapeLabel: shape.position || shape.label || '',
    diagram: {
      ...shape.diagram,
      name: chord.name,
      frets: shape.frets,
      fingers: shape.fingers,
      barre: shape.barre || null,
      startFret: shape.startFret
    }
  };
}

const EASY_CHORDS = QUIZ_EASY_NAMES
  .map((name) => BY_NAME.get(name))
  .filter(Boolean)
  .map(toQuizChord)
  .filter(Boolean);
const ALL_CHORDS = CHORD_LIBRARY.map(toQuizChord).filter(Boolean);

export const QUIZ_EASY_COUNT = EASY_CHORDS.length;
export const QUIZ_ALL_COUNT = ALL_CHORDS.length;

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

// Pick wrong answers from the same type and the same open or barre level first.
function pickDistractors(correct, pool, count, random) {
  const correctShape = shapeKey(correct.diagram);
  const used = new Set([correctShape]);
  const scored = pool
    .filter((item) => item.name !== correct.name && shapeKey(item.diagram) !== correctShape)
    .map((item) => {
      let score = 0;
      if (item.type === correct.type) score += 100;
      if (item.hasOpen === correct.hasOpen) score += 20;
      if (item.easyOpen === correct.easyOpen) score += 10;
      if (item.hasBarre === correct.hasBarre) score += 4;
      return { item, score, tie: random() };
    })
    .sort((a, b) => (b.score - a.score) || (a.tie - b.tie));

  const chosen = [];
  for (const entry of scored) {
    if (chosen.length >= count) break;
    const key = shapeKey(entry.item.diagram);
    if (used.has(key)) continue;
    used.add(key);
    chosen.push(entry.item);
  }

  // Safety fill, so every question always has enough different shapes.
  for (const extraPool of [pool, ALL_CHORDS]) {
    for (const item of shuffle(extraPool, random)) {
      if (chosen.length >= count) break;
      if (item.name === correct.name) continue;
      const key = shapeKey(item.diagram);
      if (used.has(key)) continue;
      used.add(key);
      chosen.push(item);
    }
  }
  return chosen;
}

export function buildQuizRound({ allChords = false, total = QUIZ_TOTAL, random = Math.random } = {}) {
  const pool = allChords ? ALL_CHORDS : EASY_CHORDS;
  const safePool = pool.length ? pool : ALL_CHORDS;
  const count = Math.max(1, Math.min(50, Math.floor(Number(total)) || QUIZ_TOTAL));
  const corrects = pickCorrects(safePool, count, random);
  return corrects.map((correct) => {
    const distractors = pickDistractors(correct, safePool, 3, random);
    return {
      correct,
      options: shuffle([correct, ...distractors], random)
    };
  });
}
