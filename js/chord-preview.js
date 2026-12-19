// Plays a chord shape with a short strum or one note at a time, and turns its
// frets into note names. Used by the chord library, chord of the day and the
// chord listener fallback. No audio files.

import { LIBRARY_TYPES } from './chord-library.js';
import { NOTE_NAMES } from './tuner-engine.js';
import { primeAudio } from './mic.js';
import { store } from './store.js';

// Open string notes from thick string 6 to thin string 1 (standard tuning).
const OPEN_MIDI = [40, 45, 50, 55, 59, 64];
const FLAT_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const TYPE_BY_ID = Object.fromEntries(LIBRARY_TYPES.map((type) => [type.id, type]));
const SLOW_STEP_SECONDS = 0.5;
const SLOW_NOTE_SECONDS = 0.42;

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

function frequencyForMidi(midi) {
  return 440 * 2 ** ((midi - 69) / 12);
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
      pluck(audio, frequencyForMidi(note.midi), now + index * 0.03);
    });
    return true;
  } catch {
    return false;
  }
}

let activeSlow = null;

function disconnectSlowEntry(entry) {
  if (!entry) return;
  try { entry.osc.disconnect(); } catch { /* already gone */ }
  try { entry.gain.disconnect(); } catch { /* already gone */ }
  if (entry.filter) {
    try { entry.filter.disconnect(); } catch { /* already gone */ }
  }
}

function slowTone(audio, frequency, start) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  let filter = null;
  if (typeof audio.createBiquadFilter === 'function') {
    filter = audio.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.max(900, Math.min(3200, frequency * 8)), start);
    filter.Q.setValueAtTime(0.7, start);
  }
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(frequency, start);
  const end = start + SLOW_NOTE_SECONDS;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(0.16, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, end);
  if (filter) {
    osc.connect(gain);
    gain.connect(filter);
    filter.connect(audio.destination);
  } else {
    osc.connect(gain);
    gain.connect(audio.destination);
  }
  osc.start(start);
  osc.stop(end + 0.04);
  const entry = { osc, gain, filter };
  osc.addEventListener('ended', () => disconnectSlowEntry(entry), { once: true });
  return entry;
}

// Stop the slow chord run now. Safe to call when nothing is playing.
export function stopSlowChord() {
  const session = activeSlow;
  if (!session) return false;
  activeSlow = null;
  if (session.timer) window.clearTimeout(session.timer);
  const now = typeof session.audio.currentTime === 'number' ? session.audio.currentTime : 0;
  session.entries.forEach((entry) => {
    try {
      const gainParam = entry.gain.gain;
      if (typeof gainParam.cancelAndHoldAtTime === 'function') gainParam.cancelAndHoldAtTime(now);
      else gainParam.cancelScheduledValues(now);
      const level = Math.max(Number(gainParam.value) || 0, 0.0001);
      gainParam.setValueAtTime(level, now);
      gainParam.exponentialRampToValueAtTime(0.0001, now + 0.04);
    } catch { /* stop below is enough */ }
    try { entry.osc.stop(now + 0.06); } catch { /* already stopped */ }
    window.setTimeout(() => disconnectSlowEntry(entry), 90);
  });
  try {
    if (typeof session.onDone === 'function') session.onDone();
  } catch { /* UI cleanup must not break the page */ }
  return true;
}

// Play the shape from the lowest string to the highest string, about 0.5s apart.
// Returns false and does nothing when sound is off or audio is not available.
export function playChordSlowly(diagram, options = {}) {
  stopSlowChord();
  if (!store.getSoundOn()) return false;
  const notes = shapeNotes(diagram);
  if (!notes.length) return false;
  const audio = primeAudio();
  if (!audio
    || typeof audio.createOscillator !== 'function'
    || typeof audio.createGain !== 'function'
    || typeof audio.destination === 'undefined') return false;
  const entries = [];
  try {
    if (audio.state === 'suspended' && typeof audio.resume === 'function') {
      const resumed = audio.resume();
      if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
    }
    const now = typeof audio.currentTime === 'number' ? audio.currentTime : 0;
    const base = now + 0.03;
    notes.forEach((note, index) => {
      entries.push(slowTone(audio, frequencyForMidi(note.midi), base + index * SLOW_STEP_SECONDS));
    });
    const lastEnd = base + ((notes.length - 1) * SLOW_STEP_SECONDS) + SLOW_NOTE_SECONDS + 0.08;
    const delayMs = Math.max(0, (lastEnd - now) * 1000);
    const session = {
      audio,
      entries,
      onDone: typeof options.onDone === 'function' ? options.onDone : null,
      timer: 0
    };
    session.timer = window.setTimeout(() => {
      if (activeSlow !== session) return;
      activeSlow = null;
      session.timer = 0;
      try {
        if (typeof session.onDone === 'function') session.onDone();
      } catch { /* UI cleanup must not break the page */ }
      entries.forEach(disconnectSlowEntry);
    }, delayMs);
    activeSlow = session;
    return true;
  } catch {
    entries.forEach((entry) => {
      try { entry.osc.stop(); } catch { /* not started */ }
      disconnectSlowEntry(entry);
    });
    return false;
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', () => {
    stopSlowChord();
  });
}
