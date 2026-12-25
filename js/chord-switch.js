// Pure helpers for the Chord Switch Helper page (#/tools/chord-switch).
// No DOM, audio or storage. Reads chord data only and works in memory.

import { CHORD_LIBRARY, LIBRARY_TYPES } from './chord-library.js';

export const CHORD_SWITCH_FOCUS = Object.freeze(['Em', 'C', 'Am', 'G', 'A', 'D', 'E']);
export const CHORD_SWITCH_PAIRS = Object.freeze([
  Object.freeze(['Em', 'C']),
  Object.freeze(['C', 'Am']),
  Object.freeze(['Am', 'G']),
  Object.freeze(['G', 'A']),
  Object.freeze(['A', 'D']),
  Object.freeze(['D', 'E'])
]);
export const CHORD_SWITCH_DEFAULT_FROM = 'Em';
export const CHORD_SWITCH_DEFAULT_TO = 'C';

// Strings run low E to thin e, matching frets and fingers in the library.
const STRING_NAMES = ['low E', 'A', 'D', 'G', 'B', 'thin e'];
const FINGER_ORDER = ['T', '1', '2', '3', '4'];

export function chordHasDiagram(chord) {
  return Boolean(chord && Array.isArray(chord.shapes) && chord.shapes.some((shape) => shape && shape.diagram));
}

export function chordSwitchChords() {
  return CHORD_LIBRARY.filter(chordHasDiagram);
}

// Only chords in the 228-chord library with at least one diagram, grouped by type.
export function chordSwitchGroups() {
  const choices = chordSwitchChords();
  const groups = [];
  const used = new Set();
  for (const type of LIBRARY_TYPES) {
    const chords = choices.filter((chord) => chord.type === type.id);
    if (!chords.length) continue;
    groups.push({ id: type.id, label: type.label, chords });
    chords.forEach((chord) => used.add(chord));
  }
  const rest = choices.filter((chord) => !used.has(chord));
  if (rest.length) groups.push({ id: 'other', label: 'Other', chords: rest });
  return groups;
}

export function chordSwitchChord(name) {
  const raw = String(name == null ? '' : name).trim();
  if (!raw) return null;
  const found = CHORD_LIBRARY.find((chord) => chord.name === raw)
    || CHORD_LIBRARY.find((chord) => chord.id === raw)
    || CHORD_LIBRARY.find((chord) => chord.name.toLowerCase() === raw.toLowerCase());
  return found && chordHasDiagram(found) ? found : null;
}

export function shapeList(chord) {
  const shapes = chord && Array.isArray(chord.shapes) ? chord.shapes : [];
  return shapes.filter((shape) => shape
    && shape.diagram
    && Array.isArray(shape.frets)
    && shape.frets.length === 6);
}

export function shapeId(shape) {
  return shape && Array.isArray(shape.frets) ? shape.frets.join(',') : '';
}

export function shapeIsSaved(shape, savedShapeId) {
  const raw = String(savedShapeId == null ? '' : savedShapeId).trim();
  if (!raw || !shape) return false;
  return shapeId(shape) === raw || shape.id === raw;
}

export function shapeLabel(shape, index = 0) {
  const raw = shape && (shape.position || shape.label || shape.name);
  return raw ? String(raw) : `Shape ${index + 1}`;
}

// His saved shape wins. Otherwise use the easy way, then the first shape.
export function defaultShapeIndex(chord, savedShapeId = '') {
  const shapes = shapeList(chord);
  if (!shapes.length) return 0;
  const saved = shapes.findIndex((shape) => shapeIsSaved(shape, savedShapeId));
  if (saved >= 0) return saved;
  const easy = shapes.findIndex((shape) => Boolean(shape.isEasy)
    || /^easy/i.test(String(shape.position || shape.label || '')));
  return easy >= 0 ? easy : 0;
}

export function diagramForShape(chord, shape) {
  if (!chord || !shape) return null;
  const source = shape.diagram && typeof shape.diagram === 'object' ? shape.diagram : {};
  const frets = Array.isArray(shape.frets)
    ? shape.frets.slice()
    : (Array.isArray(source.frets) ? source.frets.slice() : []);
  const fingers = Array.isArray(shape.fingers)
    ? shape.fingers.slice()
    : (Array.isArray(source.fingers) ? source.fingers.slice() : []);
  const diagram = {
    ...source,
    name: chord.name,
    frets,
    fingers,
    variant: source.variant || (shape.isEasy ? 'Easy' : '')
  };
  const barre = shape.barre || source.barre;
  if (barre) diagram.barre = barre;
  else delete diagram.barre;
  const startFret = shape.startFret || source.startFret;
  if (startFret) diagram.startFret = startFret;
  else delete diagram.startFret;
  return diagram;
}

function normalizeFinger(raw) {
  const text = raw == null ? '' : String(raw).trim();
  if (!text || text === '0' || text === '-1') return '';
  return text.toUpperCase() === 'T' ? 'T' : text;
}

function fingerPositions(shape) {
  const map = new Map();
  if (!shape) return map;
  const frets = Array.isArray(shape.frets) ? shape.frets : [];
  const fingers = Array.isArray(shape.fingers) ? shape.fingers : [];
  for (let index = 0; index < 6; index += 1) {
    const fret = Number(frets[index]);
    const finger = normalizeFinger(fingers[index]);
    if (!finger || !Number.isFinite(fret) || fret <= 0) continue;
    if (!map.has(finger)) map.set(finger, []);
    map.get(finger).push({
      stringIndex: index,
      stringNumber: 6 - index,
      stringName: STRING_NAMES[index],
      fret
    });
  }
  for (const positions of map.values()) {
    positions.sort((a, b) => b.stringNumber - a.stringNumber);
  }
  return map;
}

function samePositions(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
  for (let index = 0; index < a.length; index += 1) {
    if (a[index].stringIndex !== b[index].stringIndex || a[index].fret !== b[index].fret) return false;
  }
  return true;
}

function stringList(positions) {
  const names = positions.map((item) => item.stringName);
  if (!names.length) return '';
  if (names.length === 1) return `${names[0]} string`;
  if (names.length === 2) return `${names[0]} and ${names[1]} strings`;
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]} strings`;
}

function fretText(positions) {
  const frets = [...new Set(positions.map((item) => item.fret))];
  return frets.length === 1 ? `fret ${frets[0]}` : frets.map((fret) => `fret ${fret}`).join(' and ');
}

function yourFinger(finger) {
  return finger === 'T' ? 'your thumb' : `your ${finger} finger`;
}

function keepSentence(finger, positions) {
  if (positions.length === 1) {
    return `Keep ${yourFinger(finger)} on the ${positions[0].stringName} string.`;
  }
  return `Keep ${yourFinger(finger)} on the ${stringList(positions)}.`;
}

function moveSentence(finger, fromPositions, toPositions) {
  const from = fromPositions[0];
  const to = toPositions[0];
  if (fromPositions.length === 1 && toPositions.length === 1 && from.fret === to.fret) {
    return `Move ${yourFinger(finger)} to the ${stringList(toPositions)}.`;
  }
  if (fromPositions.length === 1 && toPositions.length === 1 && from.stringIndex === to.stringIndex) {
    return `Move ${yourFinger(finger)} to fret ${to.fret} on the ${stringList(toPositions)}.`;
  }
  return `Move ${yourFinger(finger)} to the ${stringList(toPositions)}, ${fretText(toPositions)}.`;
}

function placeSentence(finger, positions) {
  return `Place ${yourFinger(finger)} on the ${stringList(positions)}, ${fretText(positions)}.`;
}

function liftSentence(finger, positions) {
  return `Lift ${yourFinger(finger)} off the ${stringList(positions)}.`;
}

// Plain words for what stays and what moves between two chord shapes.
export function switchWords(fromChord, fromShape, toChord, toShape) {
  const fromName = fromChord && fromChord.name ? String(fromChord.name) : '';
  const toName = toChord && toChord.name ? String(toChord.name) : '';
  if (fromName && toName && fromName.toLowerCase() === toName.toLowerCase()) {
    return `Both chords are ${fromName}. That is the same chord, so no fingers need to move.`;
  }

  const fromMap = fingerPositions(fromShape);
  const toMap = fingerPositions(toShape);
  const fingers = [...new Set([...fromMap.keys(), ...toMap.keys()])].sort((a, b) => {
    const ai = FINGER_ORDER.indexOf(a);
    const bi = FINGER_ORDER.indexOf(b);
    if (ai >= 0 || bi >= 0) return (ai >= 0 ? ai : 99) - (bi >= 0 ? bi : 99);
    return a.localeCompare(b);
  });

  const keeps = [];
  const actions = [];
  for (const finger of fingers) {
    const fromPositions = fromMap.get(finger) || [];
    const toPositions = toMap.get(finger) || [];
    if (fromPositions.length && toPositions.length && samePositions(fromPositions, toPositions)) {
      keeps.push(keepSentence(finger, fromPositions));
    } else if (fromPositions.length && toPositions.length) {
      actions.push(moveSentence(finger, fromPositions, toPositions));
    } else if (toPositions.length) {
      actions.push(placeSentence(finger, toPositions));
    } else if (fromPositions.length) {
      actions.push(liftSentence(finger, fromPositions));
    }
  }

  if (!keeps.length && !actions.length) {
    return 'No fingers stay down between these two chords.';
  }
  if (!keeps.length) {
    return ['No fingers stay down between these two chords.', ...actions].join(' ');
  }
  return [...keeps, ...actions].join(' ');
}

function pairKey(a, b) {
  return [String(a || '').toLowerCase(), String(b || '').toLowerCase()].sort().join('|');
}

// Next focus pair, skipping the current pair in either order.
export function nextFocusPair(fromName, toName) {
  const current = pairKey(fromName, toName);
  const lookup = new Map(CHORD_SWITCH_PAIRS.map((pair, index) => [pairKey(pair[0], pair[1]), index]));
  const start = lookup.has(current) ? lookup.get(current) : -1;
  for (let step = 1; step <= CHORD_SWITCH_PAIRS.length; step += 1) {
    const index = (start + step + CHORD_SWITCH_PAIRS.length) % CHORD_SWITCH_PAIRS.length;
    const pair = CHORD_SWITCH_PAIRS[index];
    if (pairKey(pair[0], pair[1]) !== current) {
      return { from: pair[0], to: pair[1] };
    }
  }
  return { from: CHORD_SWITCH_DEFAULT_FROM, to: CHORD_SWITCH_DEFAULT_TO };
}
