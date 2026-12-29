// Chord Change Trainer data and small helpers.
// Two chords, one steady click, and 60 seconds to practise the change.

import { CHORDS, EASY_SHAPES } from './core-data.js';
import { CHORD_LIBRARY } from './chord-library.js';

export const TRAINER_ROUND_MS = 60000;
export const TRAINER_COUNTDOWN_MS = 700;
export const TRAINER_QUICK = ['Em', 'C', 'Am', 'G', 'A', 'D', 'E'];
export const TRAINER_SPEEDS = [
  { id: 'slow', label: 'Slow', bpm: 40 },
  { id: 'medium', label: 'Medium', bpm: 60 },
  { id: 'fast', label: 'Fast', bpm: 80 }
];
export const TRAINER_BEATS = [1, 2, 4];

const LIB_BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));

function libraryShapeChord(chord) {
  const shape = chord && chord.shapes && chord.shapes[0];
  if (!shape) return null;
  return {
    id: chord.id,
    name: chord.name,
    full: chord.full,
    shapeLabel: shape.position || shape.label || 'Shape',
    diagram: shape.diagram,
    isEasy: false,
    source: 'library'
  };
}

function quickChord(name) {
  const base = CHORDS[name];
  if (!base) {
    const chord = LIB_BY_NAME.get(String(name));
    return chord ? libraryShapeChord(chord) : null;
  }
  const easy = EASY_SHAPES[name];
  return {
    id: base.id,
    name: base.name,
    full: base.full,
    shapeLabel: easy ? 'Easy shape' : 'Open shape',
    diagram: easy
      ? { ...base, ...easy, name: base.name, variant: 'Easy' }
      : { ...base, name: base.name },
    isEasy: Boolean(easy),
    source: 'quick'
  };
}

export function trainerChordByName(name) {
  return quickChord(name) || quickChord('Em');
}

function nameOf(value) {
  if (typeof value === 'string') return value;
  return value && typeof value.name === 'string' ? value.name : '';
}

// Best scores are saved per unordered pair, so Em → C and C → Em share one best.
export function pairKey(a, b) {
  return [nameOf(a), nameOf(b)].filter(Boolean).sort().join('|');
}

function fingerPositions(chord) {
  const map = new Map();
  const diagram = chord && chord.diagram ? chord.diagram : chord;
  if (!diagram || !Array.isArray(diagram.frets) || !Array.isArray(diagram.fingers)) return map;
  diagram.frets.forEach((fret, index) => {
    const finger = diagram.fingers[index];
    if (!finger || fret <= 0) return;
    const key = String(finger);
    if (!map.has(key)) map.set(key, `${index}:${fret}`);
  });
  return map;
}

function sortFingers(list) {
  return list.slice().sort((a, b) => {
    if (a === 'T') return -1;
    if (b === 'T') return 1;
    return Number(a) - Number(b);
  });
}

function fingerLabel(finger) {
  return finger === 'T' ? 'your thumb' : `finger ${finger}`;
}

function fingerList(list) {
  const fingers = sortFingers(list);
  if (!fingers.length) return '';
  if (fingers.length === 1) return fingerLabel(fingers[0]);
  const labels = fingers.map((finger) => (finger === 'T' ? 'thumb' : `finger ${finger}`));
  if (fingers.length === 2) return `${labels[0]} and ${labels[1]}`;
  if (!fingers.includes('T')) return `fingers ${fingers.slice(0, -1).join(', ')} and ${fingers[fingers.length - 1]}`;
  return `${labels.slice(0, -1).join(', ')} and ${labels[labels.length - 1]}`;
}

// Short tip for moving between two shapes. Shared fingers stay put.
export function changeTip(a, b) {
  const key = pairKey(a, b);
  if (key === 'Am|C') return 'Fingers 1 and 2 stay still. Let the A string ring for Am and skip it for C.';
  if (key === 'E|Em') return 'Fingers 2 and 3 stay still. Add finger 1 on the G string for E.';

  const posA = fingerPositions(a);
  const posB = fingerPositions(b);
  const all = new Set([...posA.keys(), ...posB.keys()]);
  const shared = [];
  all.forEach((finger) => {
    if (posA.has(finger) && posB.has(finger) && posA.get(finger) === posB.get(finger)) shared.push(finger);
  });
  if (shared.length) {
    return `Keep ${fingerList(shared)} still. Move the other fingers together.`;
  }
  if (all.size) {
    return `Move ${fingerList([...all])} together. Lift a little and land the new shape.`;
  }
  return 'Move together. Lift your fingers a little and land the new shape at the same time.';
}

export function estimateChanges(bpm, beatsPerChord) {
  const bpmValue = Math.max(1, Number(bpm) || 60);
  const beatsValue = Math.max(1, Number(beatsPerChord) || 2);
  return Math.max(1, Math.round(bpmValue / beatsValue));
}
