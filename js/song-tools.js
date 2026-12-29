// Helpers for finding songs and fitting them to Nicky's voice and hands.
// Chord names, keys, difficulty reasons and the capo finder all live here so
// the song list and every song page use the same simple rules.

import { CHORD_LIBRARY } from './chord-library.js';
import { CHORDS, EASY_SHAPES, resolveChord } from './core-data.js';

const LIB_BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));
const ROOT_PC = {
  C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5,
  'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11
};
// Canonical chord names match the chord library (C#, Eb, F#, Ab, Bb).
const CHORD_ROOTS = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
const SPOKEN_ROOTS = ['C', 'C sharp', 'D', 'E flat', 'E', 'F', 'F sharp', 'G', 'A flat', 'A', 'B flat', 'B'];
// Common key spellings. Major keys use flats where guitar books often do.
const MAJOR_KEYS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
const MINOR_KEYS = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'G#', 'A', 'Bb', 'B'];
const SUFFIX_WORDS = {
  '': 'major',
  m: 'minor',
  '5': 'power chord',
  '7': 'seven',
  maj7: 'major seven',
  m7: 'minor seven',
  '6': 'six'
};

function mod(value, base = 12) {
  return ((value % base) + base) % base;
}

function noteToPc(note) {
  return ROOT_PC[String(note || '').trim()] ?? null;
}

export function parseChordName(name) {
  const raw = String(name || '').trim();
  if (!raw) return null;
  const parts = raw.split('/');
  const match = parts[0].match(/^([A-G][#b]?)(.*)$/);
  if (!match || ROOT_PC[match[1]] === undefined) return null;
  const bass = parts[1] || '';
  return {
    root: match[1],
    rootPc: ROOT_PC[match[1]],
    suffix: match[2],
    bass,
    bassPc: bass && ROOT_PC[bass] !== undefined ? ROOT_PC[bass] : null
  };
}

export function baseChordName(name) {
  return String(name || '').split('/')[0].trim();
}

// Move a chord name by whole half steps (frets). Zero keeps the song's own
// spelling so existing chart text does not change at all.
export function transposeChordName(name, semitones) {
  const steps = Math.round(Number(semitones) || 0);
  if (steps === 0) return name;
  const parsed = parseChordName(name);
  if (!parsed) return name;
  const root = CHORD_ROOTS[mod(parsed.rootPc + steps)];
  if (parsed.bassPc !== null) {
    const bass = CHORD_ROOTS[mod(parsed.bassPc + steps)];
    if (bass !== root) return `${root}${parsed.suffix}/${bass}`;
  }
  return `${root}${parsed.suffix}`;
}

// Spell a chord name with the same root names the chord library uses.
export function normalizeChordName(name) {
  const parsed = parseChordName(name);
  if (!parsed) return name;
  const root = CHORD_ROOTS[parsed.rootPc];
  if (parsed.bassPc !== null) {
    const bass = CHORD_ROOTS[parsed.bassPc];
    if (bass !== root) return `${root}${parsed.suffix}/${bass}`;
  }
  return `${root}${parsed.suffix}`;
}

export function transposeKeyLabel(key, semitones) {
  const steps = Math.round(Number(semitones) || 0);
  const raw = String(key || '').trim();
  if (!raw || steps === 0) return raw;
  return raw.split('/').map((part) => {
    const trimmed = part.trim();
    const match = trimmed.match(/^([A-G][#b]?)(.*)$/);
    if (!match || ROOT_PC[match[1]] === undefined) return trimmed;
    const rest = match[2];
    const minorish = /minor|dorian|phrygian|aeolian/i.test(rest);
    const table = minorish ? MINOR_KEYS : MAJOR_KEYS;
    return `${table[mod(ROOT_PC[match[1]] + steps)]}${rest}`;
  }).join(' / ');
}

export function simpleKeyLabel(key) {
  return String(key || '')
    .replace(/([A-G])#/g, '$1 sharp')
    .replace(/([A-G])b(?=\s|$)/g, '$1 flat');
}

export function transposeWords(semitones) {
  const steps = Math.round(Number(semitones) || 0);
  if (!steps) return 'no change';
  const size = Math.abs(steps);
  return `${steps > 0 ? 'up' : 'down'} ${size} half ${size === 1 ? 'step' : 'steps'} (${size} ${size === 1 ? 'fret' : 'frets'})`;
}

function transposeRoot(root, semitones) {
  const pc = ROOT_PC[root];
  if (pc === undefined) return root;
  return CHORD_ROOTS[mod(pc + Math.round(Number(semitones) || 0))];
}

export function songChordNames(song) {
  const names = [];
  const seen = new Set();
  const add = (name) => {
    const text = String(name || '').trim();
    if (!text || seen.has(text)) return;
    seen.add(text);
    names.push(text);
  };
  (song && song.chords ? song.chords : []).forEach((chord) => add(typeof chord === 'string' ? chord : chord.name));
  if (!names.length) {
    const bars = (song && song.progression && song.progression.length) ? song.progression : [];
    bars.forEach((bar) => (bar || []).forEach(add));
  }
  return names;
}

export function easyChordNames(song) {
  return (song && song.easyVersion && song.easyVersion.chords ? song.easyVersion.chords : [])
    .map((chord) => (typeof chord === 'string' ? chord : chord && chord.name))
    .filter(Boolean);
}

// Some charts use capo shapes below the capo. Read the fret from the song's
// own capo note only when it says to play the same shapes below the capo.
export function chartCapoFor(song) {
  const note = String((song && song.capo) || '');
  if (!/play the same chord shapes below the capo/i.test(note)) return 0;
  const match = note.match(/capo on fret\s*(\d+)/i);
  const fret = match ? Number(match[1]) : 0;
  return Number.isFinite(fret) && fret >= 0 && fret <= 12 ? fret : 0;
}

// Smallest capo from 1 to 7 that lets the player use the chart's own shapes
// when the key has been moved up. Standard tuning only.
export function capoForOriginalShapes(song, semitones = 0) {
  const steps = Math.round(Number(semitones) || 0);
  if (steps <= 0 || !isStandardTuning(song)) return 0;
  const fret = chartCapoFor(song) + steps;
  if (!Number.isInteger(fret) || fret < 1 || fret > 7) return 0;
  return fret;
}

export function keyInfo(song, semitones = 0) {
  const steps = Math.round(Number(semitones) || 0);
  const rawKey = String((song && song.key) || '').trim();
  const names = songChordNames(song);
  const firstChord = names[0] || '';
  const baseCapo = chartCapoFor(song);
  const derived = !rawKey;
  const originalSimple = derived ? 'not noted' : simpleKeyLabel(rawKey);
  let compact = '';
  let words = '';
  let originalCompact = '';
  let originalWords = '';
  if (!derived) {
    compact = transposeKeyLabel(rawKey, steps);
    words = simpleKeyLabel(compact);
    originalCompact = rawKey;
    originalWords = originalSimple;
  } else {
    const first = parseChordName(firstChord);
    if (first) {
      originalCompact = transposeRoot(first.root, baseCapo);
      originalWords = `${simpleKeyLabel(originalCompact)}${first.suffix === 'm' ? ' minor' : ''}`;
      compact = transposeRoot(first.root, steps + baseCapo);
      words = `${simpleKeyLabel(compact)}${first.suffix === 'm' ? ' minor' : ''}`;
    } else {
      compact = '';
      words = 'Key not noted';
    }
  }
  return {
    original: rawKey,
    originalSimple,
    originalCompact,
    originalWords,
    derived,
    firstChord,
    baseCapo,
    compact,
    words,
    simple: words,
    moved: steps !== 0,
    moveWords: steps === 0 ? '' : `Moved ${transposeWords(steps)}`
  };
}

// Short difficulty badge text with a plain reason. The badge label stays
// Easy, Medium or Hard on every card and every song page.
export function difficultyInfo(song) {
  const level = Number(song && song.difficulty && song.difficulty.level) || 1;
  const label = (song && song.difficulty && song.difficulty.bucket)
    || (level <= 2 ? 'Easy' : level === 3 ? 'Medium' : 'Hard');
  const chords = (song && song.chords) || [];
  let power = 0;
  let open = 0;
  let barre = 0;
  chords.forEach((chord) => {
    if (chord.group === 'power') power += 1;
    else if (chord.group === 'barre') barre += 1;
    else open += 1;
  });
  const total = Math.max(1, chords.length);
  const onlyPower = chords.length > 0 && power === total;
  const hasBarre = barre > 0;
  const bpm = Number(song && song.bpm) || 0;
  let reason;
  if (label === 'Easy') {
    if (onlyPower) reason = 'power chords only';
    else if (!hasBarre) reason = power > 0 ? 'open and power chords' : 'open chords only';
    else if (barre * 3 <= total) reason = 'mostly open chords';
    else reason = 'simple chords and a slow beat';
  } else if (label === 'Medium') {
    if (hasBarre) reason = 'a few barre chords';
    else if (onlyPower) reason = bpm >= 140 ? 'power chords at a fast speed' : 'power chords at a steady speed';
    else if (bpm >= 140) reason = 'quick chord changes';
    else reason = 'chord changes at a steady speed';
  } else if (hasBarre && bpm >= 130) {
    reason = 'fast changes and barre chords';
  } else if (onlyPower && bpm >= 140) {
    reason = 'fast power chords and tight timing';
  } else if (hasBarre) {
    reason = 'barre chords and tight timing';
  } else if (bpm >= 140) {
    reason = 'fast changes and tight timing';
  } else if (onlyPower) {
    reason = 'power chords and tight timing';
  } else {
    reason = 'fast changes and tight timing';
  }
  return { label, reason, text: `${label}: ${reason}` };
}

export function isStandardTuning(song) {
  return String((song && song.tuning && song.tuning.name) || '').trim().toLowerCase() === 'standard';
}

function tuningPcs(song) {
  const notes = String((song && song.tuning && song.tuning.notes) || '').trim().split(/\s+/).filter(Boolean);
  if (notes.length !== 6) return [];
  return notes.map(noteToPc);
}

// Standard-shaped tunings tuned evenly down (Eb, D, C# standard) use the same
// chord shapes, moved up by the tuning drop.
function uniformDrop(song) {
  const pcs = tuningPcs(song);
  if (pcs.length !== 6 || pcs.some((pc) => pc === null)) return null;
  const intervals = [5, 5, 5, 4, 5];
  for (let index = 0; index < intervals.length; index += 1) {
    if (mod(pcs[index + 1] - pcs[index]) !== intervals[index]) return null;
  }
  return mod(4 - pcs[0]);
}

export function chordFullWords(name) {
  const parsed = parseChordName(name);
  if (!parsed) return String(name || '');
  const suffix = SUFFIX_WORDS[parsed.suffix] ?? parsed.suffix;
  let text = `${SPOKEN_ROOTS[parsed.rootPc]} ${suffix}`;
  if (parsed.bassPc !== null) text += ` over ${SPOKEN_ROOTS[parsed.bassPc]}`;
  return text;
}

function libraryShapeObject(name) {
  const lib = LIB_BY_NAME.get(baseChordName(name));
  if (!lib) return null;
  const shape = lib.shapes[0];
  return {
    id: `${lib.id}:capo`,
    name: lib.name,
    full: lib.full,
    group: lib.type === 'power' ? 'power' : (shape.barre ? 'barre' : 'open'),
    frets: shape.frets.slice(),
    fingers: shape.fingers.slice(),
    barre: shape.barre || null,
    startFret: shape.startFret,
    tip: `${shape.position} shape.`
  };
}

function baseShape(name) {
  const clean = baseChordName(name);
  if (CHORDS[clean] && !CHORDS[clean].tuning) return CHORDS[clean];
  return LIB_BY_NAME.has(clean) ? libraryShapeObject(clean) : null;
}

function namedShape(targetName, shapeSource = baseChordName(targetName)) {
  const base = baseShape(shapeSource);
  if (!base) return null;
  return {
    ...base,
    name: targetName,
    full: chordFullWords(targetName),
    frets: base.frets.slice(),
    fingers: base.fingers.slice()
  };
}

function playableStandardChord(targetName) {
  if (CHORDS[targetName] && !CHORDS[targetName].tuning) return CHORDS[targetName];
  if (!LIB_BY_NAME.has(targetName)) return null;
  return namedShape(targetName, targetName);
}

// A moved chord name that has no exact shape in the library. The chart shows
// the name plainly and the chord panel uses the existing no-shape message.
function missingShapeChord(original, targetName) {
  return {
    id: original && original.id ? `${original.id}:transposed` : `key:${targetName}`,
    name: targetName,
    full: chordFullWords(targetName),
    group: (original && original.group) || 'open',
    tuning: original && original.tuning,
    tuningLabel: original && original.tuningLabel,
    frets: null,
    fingers: [],
    noShape: true,
    tip: ''
  };
}

function dropPowerChord(song, targetName, rootPc) {
  const pcs = tuningPcs(song);
  if (pcs.length !== 6 || pcs.some((pc) => pc === null)) return null;
  const candidates = [];
  // Drop shape across the 3 thickest strings: root, fifth, octave.
  if (mod(pcs[1] - pcs[0]) === 7 && mod(pcs[2] - pcs[0]) === 0) {
    const fret = mod(rootPc - pcs[0]);
    candidates.push({
      frets: [fret, fret, fret, -1, -1, -1],
      fingers: fret === 0 ? [0, 0, 0, 0, 0, 0] : [1, 1, 1, 0, 0, 0],
      barre: fret > 0 ? { fret, from: 6, to: 4, finger: 1 } : null,
      startFret: fret >= 2 ? fret : undefined,
      maxFret: fret,
      tip: fret === 0 ? 'All 3 thickest strings open.' : `Lay one finger across the 3 thickest strings at fret ${fret}.`
    });
  }
  // Root on string 6, shape like E5.
  if (mod(pcs[1] - pcs[0]) === 5 && mod(pcs[2] - pcs[0]) === 10) {
    const fret = mod(rootPc - pcs[0]);
    if (fret <= 10) {
      candidates.push({
        frets: [fret, fret + 2, fret + 2, -1, -1, -1],
        fingers: fret === 0 ? [0, 1, 3, 0, 0, 0] : [1, 3, 4, 0, 0, 0],
        barre: null,
        startFret: fret >= 2 ? fret : undefined,
        maxFret: fret + 2,
        tip: fret === 0 ? 'Play only the 3 thickest strings.' : `Same power chord shape at fret ${fret}.`
      });
    }
  }
  // Root on string 5, shape like A5.
  if (mod(pcs[2] - pcs[1]) === 5 && mod(pcs[3] - pcs[1]) === 10) {
    const fret = mod(rootPc - pcs[1]);
    if (fret <= 10) {
      candidates.push({
        frets: [-1, fret, fret + 2, fret + 2, -1, -1],
        fingers: fret === 0 ? [0, 0, 1, 3, 0, 0] : [0, 1, 3, 4, 0, 0],
        barre: null,
        startFret: fret >= 2 ? fret : undefined,
        maxFret: fret + 2,
        tip: fret === 0 ? 'Start on the open string and play 3 strings.' : `Power chord shape at fret ${fret}.`
      });
    }
  }
  if (!candidates.length) return null;
  candidates.sort((a, b) => a.maxFret - b.maxFret || a.frets.join('').localeCompare(b.frets.join('')));
  const best = candidates[0];
  return {
    id: `${song.id}:key:${targetName}`,
    name: targetName,
    full: `${SPOKEN_ROOTS[rootPc]} power chord in ${song.tuning.name}`,
    group: 'power',
    tuning: song.tuning.notes,
    tuningLabel: song.tuning.name,
    frets: best.frets,
    fingers: best.fingers,
    barre: best.barre,
    startFret: best.startFret,
    tip: best.tip
  };
}

export function transposedChordForSong(song, originalChord, semitones) {
  const original = resolveChord(originalChord) || originalChord;
  if (!original) return original;
  const steps = Math.round(Number(semitones) || 0);
  if (steps === 0) return original;
  const targetName = transposeChordName(original.name, steps);
  if (isStandardTuning(song)) {
    return playableStandardChord(targetName) || missingShapeChord(original, targetName);
  }
  const drop = uniformDrop(song);
  if (drop !== null && LIB_BY_NAME.has(targetName)) {
    const shapeName = transposeChordName(targetName, drop);
    const built = namedShape(targetName, baseChordName(shapeName));
    if (built) {
      return {
        ...built,
        tuning: original.tuning || song.tuning.notes,
        tuningLabel: original.tuningLabel || song.tuning.name
      };
    }
  }
  const parsed = parseChordName(targetName);
  if (parsed && parsed.suffix === '5' && parsed.bassPc === null) {
    const power = dropPowerChord(song, targetName, parsed.rootPc);
    if (power) return power;
  }
  const fallback = playableStandardChord(targetName);
  if (fallback) {
    return {
      ...fallback,
      name: targetName,
      full: `${chordFullWords(targetName)} in ${song.tuning.name}`,
      tuning: original.tuning || song.tuning.notes,
      tuningLabel: original.tuningLabel || song.tuning.name
    };
  }
  return missingShapeChord(original, targetName);
}

export function transposedChordsForSong(song, semitones = 0) {
  const steps = Math.round(Number(semitones) || 0);
  if (steps === 0) return (song.chords || []).map(resolveChord).filter(Boolean);
  return (song.chords || []).map((chord) => transposedChordForSong(song, chord, steps)).filter(Boolean);
}

export function transposedEasyNames(song, semitones = 0) {
  const steps = Math.round(Number(semitones) || 0);
  return easyChordNames(song).map((name) => (steps === 0 ? name : transposeChordName(name, steps)));
}

export function transposedEasyChordsForSong(song, semitones = 0) {
  const steps = Math.round(Number(semitones) || 0);
  if (steps === 0) {
    return (song.easyVersion && song.easyVersion.chords ? song.easyVersion.chords : [])
      .map(resolveChord)
      .filter(Boolean);
  }
  return transposedEasyNames(song, steps)
    .map((name) => playableStandardChord(name))
    .filter(Boolean);
}

// Fingering difficulty used by the capo finder and the song page:
// easy shapes first, then open shapes, power chords, barre chords and high shapes.
export function chordFingeringCost(rawName) {
  const name = String(rawName || '').trim();
  const normalized = normalizeChordName(name);
  if (EASY_SHAPES[normalized]) return 0;
  const legacy = CHORDS[name] || CHORDS[normalized];
  if (legacy && legacy.group === 'barre') return 2.4;
  let lib = LIB_BY_NAME.get(normalized);
  if (!lib) {
    const base = normalizeChordName(baseChordName(normalized));
    if (EASY_SHAPES[base]) return 0;
    lib = LIB_BY_NAME.get(base);
  }
  if (!lib) return 10;
  if (lib.type === 'power') {
    const hasOpen = lib.shapes.some((shape) => shape.frets.some((fret) => fret === 0));
    return hasOpen ? 0.4 : 1.2;
  }
  if (lib.easyOpen) return 0;
  if (lib.hasOpen) return 1.1;
  if (lib.hasBarre) return 2.4;
  return 1.8;
}

function shapeCost(name) {
  return chordFingeringCost(name);
}

function capoShapeRef(name) {
  const lib = LIB_BY_NAME.get(name);
  if (!lib) return null;
  const shape = lib.shapes[0];
  return {
    id: `${lib.id}:capo`,
    name: lib.name,
    full: lib.full,
    group: lib.type === 'power' ? 'power' : (shape.barre ? 'barre' : 'open'),
    frets: shape.frets.slice(),
    fingers: shape.fingers.slice(),
    barre: shape.barre || null,
    startFret: shape.startFret,
    tip: ''
  };
}

// Find the lowest capo fret (0 to 7) that turns the chart into easy shapes.
// The shapes shown are the shapes to play below the capo.
export function capoFinderFor(song, semitones = 0) {
  if (!isStandardTuning(song)) {
    return {
      supported: false,
      tuningName: song.tuning.name,
      tuningNotes: song.tuning.notes,
      message: `Capo finder is for standard tuning only. This song is in ${song.tuning.name} tuning (${song.tuning.notes}).`
    };
  }
  const steps = Math.round(Number(semitones) || 0);
  const baseCapo = chartCapoFor(song);
  const targets = [];
  const seen = new Set();
  songChordNames(song).forEach((name) => {
    const moved = normalizeChordName(transposeChordName(name, steps + baseCapo));
    const base = baseChordName(moved);
    if (!base || seen.has(base)) return;
    seen.add(base);
    targets.push(base);
  });
  if (!targets.length) {
    return { supported: false, message: 'This song has no chords to check for a capo.' };
  }
  let best = null;
  for (let capo = 0; capo <= 7; capo += 1) {
    const shapes = [];
    const shapeSeen = new Set();
    let valid = true;
    targets.forEach((target) => {
      const shape = normalizeChordName(transposeChordName(target, -capo));
      if (!LIB_BY_NAME.has(shape)) {
        valid = false;
        return;
      }
      if (!shapeSeen.has(shape)) {
        shapeSeen.add(shape);
        shapes.push(shape);
      }
    });
    if (!valid) continue;
    const cost = shapes.reduce((sum, name) => sum + shapeCost(name), 0);
    const score = cost + capo * 0.0001;
    if (!best || score < best.score - 1e-9) best = { capo, shapes, score, cost };
  }
  if (!best) {
    return {
      supported: true,
      capo: 0,
      shapes: targets.map(normalizeChordName),
      shapeRefs: targets.map((name) => capoShapeRef(normalizeChordName(name))).filter(Boolean),
      line: 'No easy capo spot found. Play these shapes as written.',
      fretLabel: 'No capo needed',
      easy: false
    };
  }
  const shapeRefs = best.shapes.map(capoShapeRef).filter(Boolean);
  return {
    supported: true,
    capo: best.capo,
    shapes: best.shapes,
    shapeRefs,
    line: best.capo > 0
      ? `Play these shapes with capo on ${best.capo}.`
      : 'No capo needed. Play these shapes.',
    fretLabel: best.capo > 0 ? `Capo on ${best.capo}` : 'No capo needed',
    easy: best.cost <= 0.01
  };
}
