// One-Minute Chord Change Challenge data and small helpers.
// Eight practice pairs Nicky is learning, six quick pairs, and any two chords
// from the chord library. Tap only.
// Only the best clean-change score for each pair, the last pair used, and the
// last 10 drills are saved inside loud.chordChanges.v1. Best speed and the next
// target are read from that saved best. No other key is used.

import { CHORD_LIBRARY } from './chord-library.js';

export const CHORD_CHANGES_ROUND_MS = 60000;
export const CHORD_CHANGES_COUNTDOWN_MS = 700;
export const CHORD_CHANGES_HISTORY_LIMIT = 10;
export const CHORD_CHANGES_TARGET_LINE = 'A good goal for a beginner is about 40 to 60 clean changes in one minute.';
export const CHORD_CHANGES_GOAL_LINE = 'The goal is changing chords cleanly, not fast and sloppy.';
export const CHORD_CHANGES_NEXT_TARGET_STEP = 5;
export const CHORD_CHANGES_WORK_LIMIT = 3;

export const CHORD_CHANGES_PAIRS = Object.freeze([
  { id: 'em-c', a: 'Em', b: 'C', label: 'Em → C', difficulty: 'Easy', difficultyClass: 'easy' },
  { id: 'am-c', a: 'Am', b: 'C', label: 'Am → C', difficulty: 'Easy', difficultyClass: 'easy' },
  { id: 'g-c', a: 'G', b: 'C', label: 'G → C', difficulty: 'Medium', difficultyClass: 'medium' },
  { id: 'g-d', a: 'G', b: 'D', label: 'G → D', difficulty: 'Medium', difficultyClass: 'medium' },
  { id: 'd-a', a: 'D', b: 'A', label: 'D → A', difficulty: 'Easy', difficultyClass: 'easy' },
  { id: 'em-g', a: 'Em', b: 'G', label: 'Em → G', difficulty: 'Easy', difficultyClass: 'easy' },
  { id: 'am-em', a: 'Am', b: 'Em', label: 'Am → Em', difficulty: 'Medium', difficultyClass: 'medium' },
  { id: 'c-am', a: 'C', b: 'Am', label: 'C → Am', difficulty: 'Easy', difficultyClass: 'easy' },
  { id: 'random', a: '', b: '', label: 'Random pair', difficulty: 'Mixed', difficultyClass: 'mixed', random: true }
]);

export const CHORD_CHANGE_PRACTICE_PAIRS = CHORD_CHANGES_PAIRS.filter((pair) => !pair.random);

// Quick pairs Nicky is learning, in the order shown on the drill page.
export const CHORD_CHANGES_QUICK_PAIRS = Object.freeze([
  { id: 'em-c', a: 'Em', b: 'C', label: 'Em → C' },
  { id: 'c-am', a: 'C', b: 'Am', label: 'C → Am' },
  { id: 'am-g', a: 'Am', b: 'G', label: 'Am → G' },
  { id: 'g-a', a: 'G', b: 'A', label: 'G → A' },
  { id: 'a-d', a: 'A', b: 'D', label: 'A → D' },
  { id: 'd-e', a: 'D', b: 'E', label: 'D → E' }
]);

const LIBRARY_NAMES = new Set(CHORD_LIBRARY.map((chord) => chord.name));
const LIBRARY_BY_SLUG = new Map(CHORD_LIBRARY.map((chord) => [chordSlug(chord.name), chord.name]));

function chordSlug(name) {
  return String(name).toLowerCase().replace(/#/g, 'x');
}

export function isLibraryChordName(name) {
  return LIBRARY_NAMES.has(String(name || ''));
}

export function chordChangesPairLabel(a, b) {
  return `${a} → ${b}`;
}

// Build a pair from two chord library names. Known pairs keep their short id.
// Any other library pair gets a stable id like x-c-g (max 24 characters).
export function chordChangesPairFromNames(a, b) {
  const nameA = String(a || '');
  const nameB = String(b || '');
  if (!isLibraryChordName(nameA) || !isLibraryChordName(nameB) || nameA === nameB) return null;
  const known = [...CHORD_CHANGE_PRACTICE_PAIRS, ...CHORD_CHANGES_QUICK_PAIRS]
    .find((pair) => pair.a === nameA && pair.b === nameB);
  const id = known ? known.id : `x-${chordSlug(nameA)}-${chordSlug(nameB)}`;
  return { id, a: nameA, b: nameB, label: `${nameA} → ${nameB}` };
}

// Find a pair by id. Custom library pairs use x-<slugA>-<slugB>.
export function chordChangesPairForId(id, records = []) {
  const wanted = String(id || '').trim();
  if (!wanted) return null;
  const fromRecords = (Array.isArray(records) ? records : [])
    .filter((row) => row && row.a && row.b)
    .map((row) => ({ id: row.pairId, a: row.a, b: row.b }));
  const hit = [...CHORD_CHANGE_PRACTICE_PAIRS, ...CHORD_CHANGES_QUICK_PAIRS, ...fromRecords]
    .find((pair) => pair.id === wanted && isLibraryChordName(pair.a) && isLibraryChordName(pair.b) && pair.a !== pair.b);
  if (hit) return { id: hit.id, a: hit.a, b: hit.b, label: `${hit.a} → ${hit.b}` };
  if (wanted.startsWith('x-')) {
    const parts = wanted.split('-');
    if (parts.length === 3) {
      const a = LIBRARY_BY_SLUG.get(parts[1]);
      const b = LIBRARY_BY_SLUG.get(parts[2]);
      if (a && b && a !== b) return { id: wanted, a, b, label: `${a} → ${b}` };
    }
  }
  return null;
}

// A history row has a recorded pair only when both chord names were saved.
export function chordChangesHistoryPair(entry) {
  if (!entry || typeof entry !== 'object') return null;
  return chordChangesPairFromNames(entry.a, entry.b);
}

// Pair with the lowest average changes per minute in the saved history.
// Rows without a recorded pair are ignored. Needs at least two different pairs.
export function hardestChordChangePair(history) {
  const rows = (Array.isArray(history) ? history : []).filter((row) => (
    row && isLibraryChordName(row.a) && isLibraryChordName(row.b) && row.a !== row.b
    && Number.isFinite(Number(row.count)) && Number(row.at) > 0
  ));
  const groups = new Map();
  rows.forEach((row) => {
    const key = `${row.a}|${row.b}`;
    if (!groups.has(key)) groups.set(key, { a: row.a, b: row.b, total: 0, rounds: 0 });
    const group = groups.get(key);
    group.total += Math.max(0, Math.floor(Number(row.count) || 0));
    group.rounds += 1;
  });
  if (groups.size < 2) return null;
  const ranked = [...groups.values()].map((group) => ({
    ...group,
    changesPerMinute: Math.round(group.total / group.rounds)
  }));
  ranked.sort((x, y) => x.changesPerMinute - y.changesPerMinute);
  const slowest = ranked[0];
  const pair = chordChangesPairFromNames(slowest.a, slowest.b);
  if (!pair) return null;
  return {
    ...pair,
    changesPerMinute: slowest.changesPerMinute,
    rounds: slowest.rounds
  };
}

// Best speed is stored as clean changes in one minute, which is changes per
// minute. The next target is always 5 above the saved best.
export function chordChangesBestSpeed(value) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(0, Math.min(999, Math.floor(number))) : 0;
}

export function chordChangesNextTarget(best) {
  return chordChangesBestSpeed(best) + CHORD_CHANGES_NEXT_TARGET_STEP;
}

// Plain pair name in the form "Em to C".
export function chordChangesPairName(pair) {
  if (!pair || !pair.a || !pair.b) return '';
  return `${pair.a} to ${pair.b}`;
}

// Plain best line, for example "Em to C: best 48".
export function chordChangesBestLine(pair, best) {
  const name = chordChangesPairName(pair);
  if (!name) return '';
  return `${name}: best ${chordChangesBestSpeed(best)}`;
}

// Plain target line, for example "Next target: 53".
export function chordChangesTargetLine(best) {
  return `Next target: ${chordChangesNextTarget(best)}`;
}

// Up to three drilled pairs with the lowest saved best speed, so slow pairs
// come first. Pairs with no saved best are left out.
export function slowestChordChangePairs(best, records = [], limit = CHORD_CHANGES_WORK_LIMIT) {
  const scores = best && typeof best === 'object' && !Array.isArray(best) ? best : {};
  const order = [];
  const seen = new Set();
  const add = (pair) => {
    if (!pair || seen.has(pair.id)) return;
    seen.add(pair.id);
    order.push(pair);
  };
  CHORD_CHANGE_PRACTICE_PAIRS.forEach(add);
  CHORD_CHANGES_QUICK_PAIRS.forEach((pair) => add(chordChangesPairForId(pair.id, records)));
  Object.keys(scores).forEach((id) => add(chordChangesPairForId(id, records)));
  const max = Math.max(0, Math.floor(Number(limit) || 0));
  return order
    .map((pair, index) => {
      const speed = chordChangesBestSpeed(scores[pair.id]);
      return { ...pair, best: speed, target: chordChangesNextTarget(speed), index };
    })
    .filter((row) => row.best > 0)
    .sort((x, y) => x.best - y.best || x.index - y.index)
    .slice(0, max)
    .map(({ index, ...row }) => row);
}

export function chordChangesPair(id) {
  return CHORD_CHANGES_PAIRS.find((pair) => pair.id === id) || CHORD_CHANGES_PAIRS[0];
}

// Pick one of the eight practice pairs. When possible, avoid the pair just used.
export function randomChordPair(excludeId = '', random = Math.random) {
  const skip = CHORD_CHANGE_PRACTICE_PAIRS.some((pair) => pair.id === excludeId);
  const pool = skip
    ? CHORD_CHANGE_PRACTICE_PAIRS.filter((pair) => pair.id !== excludeId)
    : CHORD_CHANGE_PRACTICE_PAIRS;
  const index = Math.min(pool.length - 1, Math.max(0, Math.floor((Number(random()) || 0) * pool.length)));
  return pool[index];
}

// Short tip tied to the score. US spelling. Simple English.
export function chordChangesTip(score) {
  const count = Math.max(0, Number(score) || 0);
  if (count <= 10) return 'Slow it down. Make one clean change and let both chords ring. Speed comes later.';
  if (count <= 20) return 'Keep going. Your hands are finding the shapes. One more round can lift your score.';
  return 'Try the next pair. You have a steady change now. Pick a new pair and build on it.';
}

// Changes in one minute shown as changes per second. Trim extra zeros.
export function formatChangesPerSecond(score) {
  const count = Math.max(0, Number(score) || 0);
  if (count === 0) return '0';
  const rate = count / 60;
  return rate.toFixed(2).replace(/\.?0+$/, '');
}

// One plain sentence that compares this score with the best before this round.
export function compareChangesToBest(score, previousBest) {
  const count = Math.max(0, Math.round(Number(score) || 0));
  const prior = Math.max(0, Math.round(Number(previousBest) || 0));
  if (prior <= 0) {
    return count > 0 ? 'That is your first score for this pair.' : 'No clean changes counted yet. Tap once for each clean change.';
  }
  if (count === prior) return 'That matches your best.';
  if (count > prior) return `That is ${count - prior} more than your best.`;
  return `That is ${prior - count} less than your best.`;
}

// Short date for the history table, for example "Dec 22".
export function formatChordChangesDate(at) {
  const date = new Date(Number(at));
  if (!Number.isFinite(Number(at)) || Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

const KEEP_FINGER_ORDER = ['1', '2', '3', '4', 'T'];
const KEEP_FINGER_WORDS = { 1: '1st finger', 2: '2nd finger', 3: '3rd finger', 4: '4th finger', T: 'thumb' };
const KEEP_FINGER_LABELS = new Set(['T', '1', '2', '3', '4']);

function keepFingerLabel(value) {
  if (typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 4) return String(value);
  const text = String(value ?? '').trim().toUpperCase();
  return KEEP_FINGER_LABELS.has(text) ? text : '';
}

function keepFingerShape(name) {
  const chord = CHORD_LIBRARY.find((item) => item.name === String(name || ''));
  if (!chord || !Array.isArray(chord.shapes) || !chord.shapes.length) return null;
  return chord.shapes.find((shape) => shape && shape.isEasy) || chord.shapes[0] || null;
}

function shapeHasFingerLabels(shape) {
  if (!shape || !Array.isArray(shape.frets) || !Array.isArray(shape.fingers)) return false;
  if (shape.frets.length !== 6 || shape.fingers.length !== 6) return false;
  return shape.frets.every((fret, index) => Number(fret) <= 0 || Boolean(keepFingerLabel(shape.fingers[index])));
}

// Plain hint for the Change drill. Use the displayed shape for each chord and
// name the lowest numbered finger that frets the same string at the same fret
// in both shapes. A shared thumb is used only when no numbered finger works.
// Missing finger labels fall back to the lift-all line.
export function chordChangesKeepFingerHint(a, b, shapeA, shapeB) {
  const nameA = String(a || 'chord 1');
  const nameB = String(b || 'chord 2');
  const first = shapeA === undefined ? keepFingerShape(nameA) : shapeA;
  const second = shapeB === undefined ? keepFingerShape(nameB) : shapeB;
  if (!shapeHasFingerLabels(first) || !shapeHasFingerLabels(second)) {
    return 'Lift all fingers between chords';
  }
  const shared = new Set();
  for (let stringIndex = 0; stringIndex < 6; stringIndex += 1) {
    const fretA = Number(first.frets[stringIndex]);
    const fretB = Number(second.frets[stringIndex]);
    if (!(fretA > 0) || fretA !== fretB) continue;
    const fingerA = keepFingerLabel(first.fingers[stringIndex]);
    const fingerB = keepFingerLabel(second.fingers[stringIndex]);
    if (fingerA && fingerA === fingerB) shared.add(fingerA);
  }
  const picked = KEEP_FINGER_ORDER.find((finger) => shared.has(finger));
  if (!picked) return 'Lift all fingers between chords';
  return `Keep your ${KEEP_FINGER_WORDS[picked]} down between ${nameA} and ${nameB}`;
}
