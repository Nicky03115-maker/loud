// Ear Training: hear one chord, then tap its name.
// Questions come from the starter known chords, the marked known chords, or
// every chord in the app. Easy chord shapes come from the chord library.

import { CHORD_LIBRARY } from './chord-library.js';
import {
  chordIdForKnown,
  readSavedKnownChordList,
  STARTER_KNOWN_CHORDS
} from './known-chords-filter.js';

export const EAR_CHOICES = [3, 4, 6];
export const EAR_DEFAULT_CHOICES = 4;
export const EAR_DEFAULT_POOL = 'known';
export const EAR_POOLS = [
  { id: 'known', label: 'All known chords' },
  { id: 'marked', label: 'Only chords marked as known' },
  { id: 'all', label: 'All chords in the app' }
];

const BY_ID = new Map(CHORD_LIBRARY.map((chord) => [chord.id, chord]));
const BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));
const EAR_CHORD_CACHE = new Map();

function chordForRef(ref) {
  const id = chordIdForKnown(ref);
  if (id && BY_ID.has(id)) return BY_ID.get(id);
  const value = typeof ref === 'string' ? ref.trim() : '';
  return value ? BY_NAME.get(value) || null : null;
}

function easyShape(chord) {
  return (chord.shapes && chord.shapes.find((shape) => shape.isEasy)) || chord.shapes[0];
}

function earChord(chord) {
  if (EAR_CHORD_CACHE.has(chord.name)) return EAR_CHORD_CACHE.get(chord.name);
  const shape = easyShape(chord);
  const made = {
    id: chord.id,
    name: chord.name,
    full: chord.full || chord.name,
    type: chord.type || '',
    rootPc: chord.rootPc,
    diagram: {
      ...shape.diagram,
      name: chord.name,
      frets: shape.frets,
      fingers: shape.fingers,
      barre: shape.barre || null,
      startFret: shape.startFret
    }
  };
  EAR_CHORD_CACHE.set(chord.name, made);
  return made;
}

function uniqueByLibrary(refs) {
  const out = [];
  const seen = new Set();
  refs.forEach((ref) => {
    const chord = chordForRef(ref);
    if (!chord || seen.has(chord.name)) return;
    seen.add(chord.name);
    out.push(earChord(chord));
  });
  return out;
}

function starterChords() {
  return uniqueByLibrary(STARTER_KNOWN_CHORDS);
}

function savedChords() {
  return uniqueByLibrary(readSavedKnownChordList());
}

function knownChords() {
  const out = [];
  const seen = new Set();
  [...starterChords(), ...savedChords()].forEach((chord) => {
    if (seen.has(chord.name)) return;
    seen.add(chord.name);
    out.push(chord);
  });
  return out.length ? out : starterChords();
}

function allChords() {
  return CHORD_LIBRARY.map(earChord);
}

export function earPoolInfo(poolId = EAR_DEFAULT_POOL) {
  const mode = EAR_POOLS.some((pool) => pool.id === poolId) ? poolId : EAR_DEFAULT_POOL;
  if (mode === 'all') {
    const chords = allChords();
    return {
      id: 'all',
      chords,
      fallback: chords,
      fallbackUsed: false,
      note: `All ${chords.length} chords in the chord library.`
    };
  }
  const known = knownChords();
  if (mode === 'marked') {
    const marked = savedChords();
    if (marked.length) {
      return {
        id: 'marked',
        chords: marked,
        fallback: known,
        fallbackUsed: false,
        note: `${marked.length} marked known ${marked.length === 1 ? 'chord' : 'chords'}.`
      };
    }
    return {
      id: 'marked',
      chords: known,
      fallback: allChords(),
      fallbackUsed: true,
      note: 'No marked chords yet. Using starter known chords for now.'
    };
  }
  return {
    id: 'known',
    chords: known,
    fallback: allChords(),
    fallbackUsed: false,
    note: `${known.length} known ${known.length === 1 ? 'chord' : 'chords'}: ${known.map((chord) => chord.name).join(', ')}.`
  };
}

function shuffled(items, random) {
  const list = items.slice();
  for (let index = list.length - 1; index > 0; index -= 1) {
    const swap = Math.min(index, Math.floor(random() * (index + 1)));
    [list[index], list[swap]] = [list[swap], list[index]];
  }
  return list;
}

export function buildChordQuestion({ poolId = EAR_DEFAULT_POOL, choices = EAR_DEFAULT_CHOICES, random = Math.random } = {}) {
  const info = earPoolInfo(poolId);
  const optionCount = EAR_CHOICES.includes(Number(choices)) ? Number(choices) : EAR_DEFAULT_CHOICES;
  const pick = typeof random === 'function' ? random : Math.random;
  const pool = info.chords.length ? info.chords : allChords();
  const correct = pool[Math.min(pool.length - 1, Math.max(0, Math.floor(pick() * pool.length)))];
  const chosen = [correct];
  const used = new Set([correct.name]);

  const addFrom = (list) => {
    const candidates = list
      .filter((chord) => chord && !used.has(chord.name))
      .map((chord) => ({
        chord,
        score: (chord.type === correct.type ? 100 : 0) + (chord.rootPc === correct.rootPc ? 8 : 0),
        tie: pick()
      }))
      .sort((left, right) => (right.score - left.score) || (left.tie - right.tie));
    for (const entry of candidates) {
      if (chosen.length >= optionCount) break;
      if (used.has(entry.chord.name)) continue;
      used.add(entry.chord.name);
      chosen.push(entry.chord);
    }
  };

  addFrom(pool);
  if (chosen.length < optionCount) addFrom(info.fallback || []);
  if (chosen.length < optionCount) addFrom(allChords());

  const fromPoolOnly = chosen.every((chord) => pool.some((item) => item.name === chord.name));
  return {
    correct,
    options: shuffled(chosen, pick),
    choices: optionCount,
    poolId: info.id,
    poolSize: pool.length,
    poolNote: info.note,
    fallbackUsed: info.fallbackUsed || !fromPoolOnly
  };
}
