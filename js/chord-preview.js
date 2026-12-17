// Plays a chord shape with a short strum and turns its frets into note names.
// Used by the chord library and the chord listener fallback. No audio files.

import { LIBRARY_TYPES } from './chord-library.js';
import { NOTE_NAMES } from './tuner-engine.js';
import { primeAudio } from './mic.js';
import { store } from './store.js';

// Open string notes from thick string 6 to thin string 1 (standard tuning).
const OPEN_MIDI = [40, 45, 50, 55, 59, 64];
const FLAT_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const TYPE_BY_ID = Object.fromEntries(LIBRARY_TYPES.map((type) => [type.id, type]));

export function shapeNotes(diagram) {
  const frets = (diagram && diagram.frets) || [];
  const notes = [];
  frets.forEach((fret, index) => {
    const value = Number(fret);
    if (!Number.isFinite(value) || value < 0) return;
    const midi = OPEN_MIDI[index] + value;
    const pc = ((midi % 12) + 12) % 12;
    notes.push({
      string: 6 - index,
      midi,
      pc,
      name: NOTE_NAMES[pc],
      octave: Math.floor(midi / 12) - 1
    });
  });
  return notes;
}

export function chordTypeNoteNames(chord) {
  const type = chord && TYPE_BY_ID[chord.type];
  if (!type) return [];
  const useFlats = /b/.test(String(chord.root || '')) || chord.root === 'F';
  const names = useFlats ? FLAT_NAMES : NOTE_NAMES;
  const pcs = (type.intervals || []).map((step) => (chord.rootPc + step) % 12);
  return [...new Set(pcs)].map((pc) => names[pc]);
}

function pluck(audio, frequency, start) {
  const nodes = [];
  const make = (type, gainValue, offset) => {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, start + offset);
    gain.gain.setValueAtTime(0.0001, start + offset);
    gain.gain.exponentialRampToValueAtTime(gainValue, start + offset + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + offset + 1.05);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(start + offset);
    osc.stop(start + offset + 1.08);
    osc.addEventListener('ended', () => {
      try { gain.disconnect(); } catch { /* already gone */ }
    });
    nodes.push(osc);
  };
  make('triangle', 0.05, 0);
  make('sine', 0.022, 0);
  return nodes;
}

export function playChordShape(diagram) {
  if (!store.getSoundOn()) return false;
  const notes = shapeNotes(diagram);
  if (!notes.length) return false;
  const audio = primeAudio();
  if (!audio) return false;
  try {
    if (audio.state === 'suspended' && typeof audio.resume === 'function') audio.resume().catch(() => {});
    const now = audio.currentTime + 0.02;
    notes.forEach((note, index) => {
      const frequency = 440 * 2 ** ((note.midi - 69) / 12);
      pluck(audio, frequency, now + index * 0.03);
    });
    return true;
  } catch {
    return false;
  }
}
