// Small-hand mark for a chord card, kept small so the Chords page does not
// load song data just to check a chord shape.

import { CHORD_LIBRARY } from './chord-library.js';

const SMALL_HAND_IDS = new Set(
  CHORD_LIBRARY.filter((chord) => chord.shapes.some((shape) => shape.smallHand)).map((chord) => chord.id)
);

export function isSmallHandChord(chord) {
  return Boolean(chord && SMALL_HAND_IDS.has(chord.id));
}
