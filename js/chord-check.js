// Pure helpers for Chord Check (#/tools/chord-check, alias #/chord-check).
// No DOM, audio or storage. Reads chord and tuner data only and works in memory.

import { CHORD_LIBRARY, LIBRARY_TYPES } from './chord-library.js';
import { STANDARD_STRINGS, NOTE_NAMES, frequencyToNote } from './tuner-engine.js';

export const CHORD_CHECK_DEFAULT_CHORD = 'C';
export const CHORD_CHECK_STRING_LABELS = Object.freeze(['low E', 'A', 'D', 'G', 'B', 'high E']);
export const CHORD_CHECK_STRING_TITLES = Object.freeze(['Low E string', 'A string', 'D string', 'G string', 'B string', 'High E string']);

export function chordHasShape(chord) {
  return Boolean(chord && Array.isArray(chord.shapes) && chord.shapes.some((shape) =>
    shape && Array.isArray(shape.frets) && shape.frets.length === 6));
}

export function chordCheckChords() {
  return CHORD_LIBRARY.filter(chordHasShape);
}

// Only chords in the 228-chord library with at least one shape, grouped by type.
export function chordCheckGroups() {
  const choices = chordCheckChords();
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

export function chordCheckChord(name) {
  const raw = String(name == null ? '' : name).trim();
  if (!raw) return null;
  const found = CHORD_LIBRARY.find((chord) => chord.name === raw)
    || CHORD_LIBRARY.find((chord) => chord.id === raw)
    || CHORD_LIBRARY.find((chord) => chord.name.toLowerCase() === raw.toLowerCase());
  return found && chordHasShape(found) ? found : null;
}

export function chordCheckDefaultChord() {
  const preferred = chordCheckChord(CHORD_CHECK_DEFAULT_CHORD);
  if (preferred) return preferred;
  const choices = chordCheckChords();
  return choices[0] || null;
}

// One string in low E to high E order. Muted frets (-1 or less) have no note.
export function expectedForString(shape, stringIndex) {
  const index = Number(stringIndex);
  const string = STANDARD_STRINGS[index];
  if (!string) return null;
  const seconds = {
    index,
    stringNumber: string.string,
    label: CHORD_CHECK_STRING_LABELS[index],
    title: CHORD_CHECK_STRING_TITLES[index]
  };
  const frets = shape && Array.isArray(shape.frets) ? shape.frets : null;
  const rawFret = frets ? Number(frets[index]) : NaN;
  if (!Number.isFinite(rawFret) || rawFret < 0) {
    return { ...seconds, muted: true, fret: null, name: '', octave: null, midi: null, frequency: 0 };
  }
  const fret = Math.round(rawFret);
  const midi = string.midi + fret;
  return {
    ...seconds,
    muted: false,
    fret,
    name: NOTE_NAMES[((midi % 12) + 12) % 12],
    octave: Math.floor(midi / 12) - 1,
    midi,
    frequency: 440 * 2 ** ((midi - 69) / 12)
  };
}

export function chordCheckPrompt(expected) {
  if (!expected) return 'Pick a chord and shape, then press Start.';
  if (expected.muted) return 'This string is muted in this shape. Tap Skip this string.';
  return `Play the ${expected.label} string. Note: ${expected.name}.`;
}

// Reuses the tuner note maths and the tuner's in-tune leeway setting.
export function judgeChordCheck({ expected, frequency, leewayCents = 5, centsOffset = 0 } = {}) {
  if (!expected || expected.muted) return null;
  if (!Number.isFinite(frequency) || frequency <= 0) return null;
  const range = Number.isFinite(Number(leewayCents)) ? Math.max(0, Number(leewayCents)) : 5;
  const offset = Number.isFinite(Number(centsOffset)) ? Number(centsOffset) : 0;
  const cents = Math.round(1200 * Math.log2(frequency / expected.frequency) + offset);
  const heard = frequencyToNote(frequency);
  const right = heard.midi === expected.midi && Math.abs(cents) <= range;
  return {
    verdict: right ? 'right' : 'off',
    right,
    text: right ? 'Right' : `Off, that sounded like ${heard.name}.`,
    heard: heard.name,
    heardMidi: heard.midi,
    cents,
    leewayCents: range,
    frequency,
    expectedName: expected.name,
    expectedMidi: expected.midi
  };
}

function listWords(labels) {
  if (labels.length === 0) return '';
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) return `${labels[0]} and ${labels[1]}`;
  return `${labels.slice(0, -1).join(', ')} and ${labels[labels.length - 1]}`;
}

function stringNoun(labels) {
  return labels.length === 1 ? 'string' : 'strings';
}

export function summarizeChordCheck(results = []) {
  const rows = [];
  for (let index = 0; index < 6; index += 1) {
    const row = results[index] || { status: 'off', label: CHORD_CHECK_STRING_LABELS[index] };
    rows.push(row);
  }
  const right = rows.filter((row) => row.status === 'right').length;
  const wrong = rows.filter((row) => row.status === 'off').map((row) => row.label || CHORD_CHECK_STRING_LABELS[rows.indexOf(row)]);
  const skipped = rows.filter((row) => row.status === 'skipped').map((row) => row.label || CHORD_CHECK_STRING_LABELS[rows.indexOf(row)]);
  if (right === 6) return { right, text: 'All six strings are right.' };
  let text = `${right} of 6 strings right.`;
  if (wrong.length) {
    text += ` Check the ${listWords(wrong)} ${stringNoun(wrong)}.`;
  }
  if (skipped.length) {
    text += skipped.length === 1
      ? ` The ${skipped[0]} string was skipped.`
      : ` The ${listWords(skipped)} strings were skipped.`;
  }
  return { right, text };
}

// One song chord is right when every unmuted string was played right.
// A skipped or missing unmuted string means the chord still needs work.
export function chordCheckChordVerdict(results = [], shape = null) {
  let hasUnmuted = false;
  for (let index = 0; index < 6; index += 1) {
    const expected = expectedForString(shape, index);
    if (!expected || expected.muted) continue;
    hasUnmuted = true;
    if (!results[index] || results[index].status !== 'right') return 'needsWork';
  }
  return hasUnmuted ? 'right' : 'needsWork';
}

// Plain named summary for a song chord check, for example
// "G, D and Em are right. A needs work."
export function summarizeChordCheckChords(chords = []) {
  const rows = Array.isArray(chords) ? chords.filter((row) => row && row.name) : [];
  const right = rows.filter((row) => row.status === 'right').map((row) => row.name);
  const work = rows.filter((row) => row.status !== 'right').map((row) => row.name);
  let text = '';
  if (right.length) {
    text += `${listWords(right)} ${right.length === 1 ? 'is' : 'are'} right.`;
  }
  if (work.length) {
    if (text) text += ' ';
    text += `${listWords(work)} ${work.length === 1 ? 'needs' : 'need'} work.`;
  }
  if (!text) text = 'No chords to check.';
  return {
    right: right.length,
    needsWork: work.length,
    rightNames: right,
    needsWorkNames: work,
    text
  };
}
