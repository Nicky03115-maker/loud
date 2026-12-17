// Listening engine for lessons and the scrolling lane.
// It uses the tuner's pitch detector for single notes and a wider harmonic-aware
// spectral detector for chords (several notes sounding together).

import { detectPitch, frequencyToNote, NOTE_NAMES } from './tuner-engine.js';
import { store } from './store.js';

export const DEFAULT_HOLD_MS = 500;
export const DEFAULT_TOLERANCE_CENTS = 18;
export const DEFAULT_CHORD_TOLERANCE_CENTS = 38;
export const DEFAULT_HOLD_GRACE_MS = 320;
export const DEFAULT_CHORD_MEMORY_MS = 480;
export const MIDI_LOW = 40; // low E
export const MIDI_HIGH = 84; // C6

// A quiet phone mic and a noisy room both need their own thresholds.
// The noise floor is measured for the first half second of listening.
export function listeningThresholds(noiseFloorRms = 0) {
  const floor = Math.max(0, Number(noiseFloorRms) || 0);
  return {
    gateRms: Math.max(0.0032, floor * 1.55),
    acquireRms: Math.max(0.006, floor * 2.0),
    keepRms: Math.max(0.0022, floor * 1.12),
    chordGateRms: Math.max(0.0032, floor * 1.5),
    chordMinAmplitude: Math.max(0.0018, floor * 0.1)
  };
}

export function bufferRms(buffer) {
  if (!buffer || !buffer.length) return 0;
  let sum = 0;
  for (let i = 0; i < buffer.length; i += 1) {
    const value = buffer[i];
    sum += value * value;
  }
  return Math.sqrt(sum / buffer.length);
}

const PC = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
const OPEN_MIDI = { 6: 40, 5: 45, 4: 50, 3: 55, 2: 59, 1: 64 };
const STANDARD_STRING_NAMES = { 6: 'E', 5: 'A', 4: 'D', 3: 'G', 2: 'B', 1: 'E' };

export function midiToFrequency(midi) {
  return 440 * 2 ** ((midi - 69) / 12);
}

export function pitchClassOf(name) {
  return PC[name] ?? null;
}

export function pitchClassName(pc) {
  return NOTE_NAMES[((pc % 12) + 12) % 12];
}

// Essential notes for a chord. A power chord has two notes (root and fifth).
// Major and minor triads have three. Seven chords add the flat seventh.
export function chordTonePcs(chordName) {
  const match = String(chordName || '').trim().replace(/\/[A-G][#b]?$/, '').match(/^([A-G][#b]?)(.*)$/);
  if (!match) return [];
  const rootName = match[1];
  const root = PC[rootName];
  if (root === undefined) return [];
  const rest = match[2];
  if (rest === '5') return [root, (root + 7) % 12];
  if (rest === 'm' || rest === 'min') return [root, (root + 3) % 12, (root + 7) % 12];
  if (rest === '7') return [root, (root + 4) % 12, (root + 7) % 12, (root + 10) % 12];
  if (rest === 'dim') return [root, (root + 3) % 12, (root + 6) % 12];
  return [root, (root + 4) % 12, (root + 7) % 12];
}

export function chordToneNames(chordName) {
  return chordTonePcs(chordName).map(pitchClassName);
}

// Note data for a fret on a standard-tuned string.
export function noteAt(stringNumber, fret) {
  const open = OPEN_MIDI[Number(stringNumber)];
  if (open === undefined || !Number.isFinite(Number(fret))) return null;
  const midi = open + Number(fret);
  const pc = ((midi % 12) + 12) % 12;
  const octave = Math.floor(midi / 12) - 1;
  return {
    string: Number(stringNumber),
    fret: Number(fret),
    midi,
    name: pitchClassName(pc),
    octave,
    label: `${pitchClassName(pc)}${octave}`
  };
}

export function noteLabelFromMidi(midi) {
  const pc = ((midi % 12) + 12) % 12;
  return `${pitchClassName(pc)}${Math.floor(midi / 12) - 1}`;
}

// ---------------------------------------------------------------------------
// FFT and polyphonic note detection
// ---------------------------------------------------------------------------

function fft(real, imag) {
  const n = real.length;
  for (let i = 1, j = 0; i < n; i += 1) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      let temp = real[i];
      real[i] = real[j];
      real[j] = temp;
      temp = imag[i];
      imag[i] = imag[j];
      imag[j] = temp;
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const angle = (-2 * Math.PI) / len;
    const wRe = Math.cos(angle);
    const wIm = Math.sin(angle);
    for (let i = 0; i < n; i += len) {
      let curRe = 1;
      let curIm = 0;
      for (let j = 0; j < len / 2; j += 1) {
        const uRe = real[i + j];
        const uIm = imag[i + j];
        const bRe = real[i + j + len / 2];
        const bIm = imag[i + j + len / 2];
        const vRe = bRe * curRe - bIm * curIm;
        const vIm = bRe * curIm + bIm * curRe;
        real[i + j] = uRe + vRe;
        imag[i + j] = uIm + vIm;
        real[i + j + len / 2] = uRe - vRe;
        imag[i + j + len / 2] = uIm - vIm;
        const nextRe = curRe * wRe - curIm * wIm;
        curIm = curRe * wIm + curIm * wRe;
        curRe = nextRe;
      }
    }
  }
}

const FFT_SIZE = 16384;

function magnitudeSpectrum(buffer, sampleRate) {
  const n = buffer.length;
  let mean = 0;
  for (let i = 0; i < n; i += 1) mean += buffer[i];
  mean /= n || 1;

  const size = FFT_SIZE;
  const real = new Float64Array(size);
  const imag = new Float64Array(size);
  let weightSum = 0;
  for (let i = 0; i < n; i += 1) {
    const weight = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / Math.max(1, n - 1));
    real[i] = (buffer[i] - mean) * weight;
    weightSum += weight;
  }
  fft(real, imag);
  const half = size / 2;
  const mag = new Float32Array(half + 1);
  const norm = weightSum > 0 ? 2 / weightSum : 1;
  for (let k = 0; k <= half; k += 1) {
    mag[k] = Math.sqrt(real[k] * real[k] + imag[k] * imag[k]) * norm;
  }
  return mag;
}

function suppressAround(mag, size, sampleRate, frequency, widthBins) {
  const center = (frequency * size) / sampleRate;
  const lo = Math.max(1, Math.floor(center - widthBins));
  const hi = Math.min(mag.length - 1, Math.ceil(center + widthBins));
  for (let k = lo; k <= hi; k += 1) mag[k] = 0;
}

// Returns notes that are really sounding, low to high. Overtones are removed
// after each note is found, so one ringing open string cannot fake a chord.
export function detectPolyphonic(buffer, sampleRate, options = {}) {
  if (!buffer || buffer.length < 512 || !sampleRate) return [];
  const relative = options.relativeAmplitude ?? 0.055;
  const minAmplitude = options.minAmplitude ?? 0.0022;
  const maxNotes = options.maxNotes ?? 8;
  const gateRms = options.gateRms ?? 0.0032;
  const baseMag = magnitudeSpectrum(buffer, sampleRate);
  const work = new Float32Array(baseMag);
  const size = FFT_SIZE;
  const notes = [];
  const usedMidi = new Set();

  // Overall signal level, so silence and hiss do not produce notes.
  let rms = 0;
  for (let i = 0; i < buffer.length; i += 1) rms += buffer[i] * buffer[i];
  rms = Math.sqrt(rms / buffer.length);
  if (rms < gateRms) return [];

  // Window mainlobe width in zero-padded bins (Hann mainlobe is +/- 2 real bins).
  const zeroPad = size / buffer.length;
  const mainWidth = Math.max(3, 2 * zeroPad);
  const fMin = midiToFrequency(MIDI_LOW) * 2 ** (-60 / 1200);
  const fMax = midiToFrequency(MIDI_HIGH) * 2 ** (60 / 1200);
  const binMin = Math.max(2, Math.floor((fMin * size) / sampleRate));
  const binMax = Math.min(work.length - 2, Math.ceil((fMax * size) / sampleRate));

  const initialMax = Math.max(...work.subarray(binMin, binMax + 1));
  if (initialMax < minAmplitude) return [];
  const absFloor = Math.max(minAmplitude, initialMax * relative);

  for (let found = 0; found < maxNotes; found += 1) {
    // Find the strongest remaining spectral peak in the guitar note range.
    let bestBin = -1;
    let bestAmp = 0;
    for (let k = binMin; k <= binMax; k += 1) {
      if (work[k] > bestAmp) {
        bestAmp = work[k];
        bestBin = k;
      }
    }
    if (bestBin < 0 || bestAmp < absFloor) break;

    // Refine the peak frequency with log-magnitude interpolation.
    const y0 = Math.log(work[bestBin - 1] + 1e-12);
    const y1 = Math.log(work[bestBin] + 1e-12);
    const y2 = Math.log(work[bestBin + 1] + 1e-12);
    const denom = y0 - 2 * y1 + y2;
    let delta = Math.abs(denom) > 1e-12 ? 0.5 * (y0 - y2) / denom : 0;
    delta = Math.max(-0.5, Math.min(0.5, delta));
    const frequency = ((bestBin + delta) * sampleRate) / size;
    if (frequency < fMin || frequency > fMax) {
      suppressAround(work, size, sampleRate, frequency, mainWidth);
      continue;
    }
    const midi = Math.round(69 + 12 * Math.log2(frequency / 440));
    const nominal = midiToFrequency(midi);
    const cents = Math.round(1200 * Math.log2(frequency / nominal));
    const pc = ((midi % 12) + 12) % 12;
    if (Math.abs(cents) <= 55 && !usedMidi.has(midi) && midi >= MIDI_LOW && midi <= MIDI_HIGH) {
      notes.push({
        midi,
        pc,
        name: pitchClassName(pc),
        octave: Math.floor(midi / 12) - 1,
        cents,
        frequency,
        amplitude: bestAmp
      });
      usedMidi.add(midi);
    }
    // Remove this note and its overtones (and their main lobes) before the next pick.
    for (let harmonic = 1; harmonic <= 9; harmonic += 1) {
      const hf = frequency * harmonic;
      if (hf > sampleRate * 0.48) break;
      suppressAround(work, size, sampleRate, hf, mainWidth);
    }
  }
  notes.sort((a, b) => a.midi - b.midi);
  return notes;
}

// ---------------------------------------------------------------------------
// Chord matching
// ---------------------------------------------------------------------------

// A chroma profile is 12 weights, one per pitch class, scaled so the loudest
// class is 1. Chord calibration saves this profile as the learned sound.
export function chromaProfileFromNotes(notes) {
  const profile = new Array(12).fill(0);
  for (const note of notes || []) {
    if (!note) continue;
    const pc = note.pc ?? pitchClassOf(note.name);
    if (!Number.isInteger(pc) || pc < 0 || pc > 11) continue;
    const raw = Number(note.amplitude);
    const weight = Number.isFinite(raw) && raw > 0 ? raw : 1;
    profile[pc] += weight;
  }
  const max = Math.max(...profile);
  if (max > 0) {
    for (let pc = 0; pc < 12; pc += 1) profile[pc] /= max;
  }
  return profile;
}

// The pitch classes that carry the chord sound, strongest first.
export function learnedPcsFromProfile(profile) {
  if (!Array.isArray(profile) || profile.length !== 12) return [];
  const max = Math.max(...profile.map((value) => Number(value) || 0));
  if (!(max > 0)) return [];
  return profile
    .map((value, pc) => ({ pc, weight: (Number(value) || 0) / max }))
    .filter((item) => item.weight >= 0.3)
    .sort((a, b) => b.weight - a.weight || a.pc - b.pc)
    .map((item) => item.pc);
}

export function learnedChordFromNotes(notes) {
  const profile = chromaProfileFromNotes(notes);
  const pcs = learnedPcsFromProfile(profile);
  const heard = pcs.slice().sort((a, b) => a - b).map(pitchClassName);
  return { profile, pcs, heard };
}

function cosineSimilarity(a, b) {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < 12; i += 1) {
    const av = Number(a && a[i]) || 0;
    const bv = Number(b && b[i]) || 0;
    dot += av * bv;
    normA += av * av;
    normB += bv * bv;
  }
  if (!(normA > 0) || !(normB > 0)) return 0;
  return dot / Math.sqrt(normA * normB);
}

function evaluateLearnedChord(heardNotes, chordName, calibration) {
  const auto = calibration.auto;
  const learnedProfile = auto.profile;
  const learnedPcs = learnedPcsFromProfile(learnedProfile);
  const tolerance = Number.isFinite(Number(calibration.tolerance))
    ? Number(calibration.tolerance)
    : DEFAULT_CHORD_TOLERANCE_CENTS;
  const shift = Number.isFinite(Number(calibration.centsShift)) ? Number(calibration.centsShift) : 0;
  const essentialNames = learnedPcs.map(pitchClassName);
  const byPc = new Map();
  for (const note of heardNotes || []) {
    const pc = note && (note.pc ?? pitchClassOf(note.name));
    if (!Number.isInteger(pc) || pc < 0 || pc > 11) continue;
    const cents = Number.isFinite(Number(note.cents)) ? Number(note.cents) : 0;
    const current = byPc.get(pc);
    if (!current || Math.abs(cents - shift) < Math.abs(current.cents - shift)) {
      byPc.set(pc, { ...note, pc, cents });
    }
  }
  const currentProfile = chromaProfileFromNotes(heardNotes);
  const similarity = cosineSimilarity(currentProfile, learnedProfile);
  // A wider tolerance also makes the learned-sound match a little looser.
  const threshold = Math.max(0.5, Math.min(0.92, 0.9 - tolerance * 0.004));
  const missing = learnedPcs.filter((pc) => !byPc.has(pc));
  const outOfTune = [];
  for (const pc of learnedPcs) {
    if (!byPc.has(pc)) continue;
    const note = byPc.get(pc);
    const diff = Math.round(note.cents - shift);
    if (Math.abs(diff) > tolerance) {
      outOfTune.push({ pc, name: pitchClassName(pc), cents: diff });
    }
  }
  const topCount = Math.min(2, learnedPcs.length);
  const topPresent = learnedPcs.slice(0, topCount).filter((pc) => byPc.has(pc)).length;
  const coverage = learnedPcs.length ? (learnedPcs.length - missing.length) / learnedPcs.length : 0;
  const closeEnough = similarity >= threshold && topPresent >= topCount && coverage >= 0.75;
  const accepted = learnedPcs.length > 0 && closeEnough && outOfTune.length === 0;
  const heardEssential = essentialNames.filter((name) => byPc.has(PC[name]));
  const extras = [];
  for (const pc of byPc.keys()) {
    if (!learnedPcs.includes(pc)) extras.push(pitchClassName(pc));
  }
  extras.sort((a, b) => PC[a] - PC[b]);
  const heardNames = [...heardEssential, ...extras];
  const missingNames = missing.map(pitchClassName);
  let missingText = 'missing none';
  if (missingNames.length) missingText = `missing ${missingNames.join(', ')}`;
  else if (!closeEnough) missingText = `sound is not close to your ${chordName} yet`;
  return {
    chord: chordName,
    accepted,
    essential: learnedPcs,
    essentialNames,
    heard: heardNames,
    missing: missingNames,
    outOfTune,
    heardText: heardNames.length ? `hearing ${heardNames.join(', ')}` : 'hearing nothing yet',
    missingText,
    tuneText: outOfTune.length
      ? `tune ${outOfTune.map((item) => `${item.name} (${Math.abs(item.cents)} cents ${item.cents > 0 ? 'sharp' : 'flat'})`).join(', ')}`
      : '',
    learned: true,
    similarity: Math.round(similarity * 100) / 100,
    tolerance,
    centsShift: shift
  };
}

export function evaluateChord(heardNotes, chordName, toleranceCents = DEFAULT_CHORD_TOLERANCE_CENTS, options = {}) {
  const calibration = options && options.calibration ? options.calibration : store.getChordCalibration(chordName);
  if (calibration && calibration.auto && calibration.auto.profile) {
    return evaluateLearnedChord(heardNotes, chordName, calibration);
  }
  const essential = chordTonePcs(chordName);
  const byPc = new Map();
  for (const note of heardNotes || []) {
    const pc = note.pc ?? pitchClassOf(note.name);
    if (pc === null || pc === undefined) continue;
    const current = byPc.get(pc);
    if (!current || Math.abs(note.cents) < Math.abs(current.cents)) byPc.set(pc, note);
  }
  const missing = essential.filter((pc) => !byPc.has(pc));
  const outOfTune = essential
    .filter((pc) => byPc.has(pc) && Math.abs(byPc.get(pc).cents) > toleranceCents)
    .map((pc) => ({ pc, name: pitchClassName(pc), cents: byPc.get(pc).cents }));
  const essentialNames = essential.map(pitchClassName);
  const heardEssential = essentialNames.filter((name) => byPc.has(PC[name]));
  const extras = [];
  for (const pc of byPc.keys()) {
    if (!essential.includes(pc)) extras.push(pitchClassName(pc));
  }
  extras.sort((a, b) => PC[a] - PC[b]);
  const heardNames = [...heardEssential, ...extras];
  const missingNames = missing.map(pitchClassName);
  return {
    chord: chordName,
    accepted: essential.length > 0 && missing.length === 0 && outOfTune.length === 0,
    essential,
    essentialNames,
    heard: heardNames,
    missing: missingNames,
    outOfTune,
    heardText: heardNames.length ? `hearing ${heardNames.join(', ')}` : 'hearing nothing yet',
    missingText: missingNames.length ? `missing ${missingNames.join(', ')}` : 'missing none',
    tuneText: outOfTune.length
      ? `tune ${outOfTune.map((item) => `${item.name} (${Math.abs(item.cents)} cents ${item.cents > 0 ? 'sharp' : 'flat'})`).join(', ')}`
      : ''
  };
}

// One frame of a single note target (uses the same YIN detector as the tuner).
export function evaluateNoteBuffer(buffer, sampleRate, target, toleranceCents = DEFAULT_TOLERANCE_CENTS, options = {}) {
  const thresholds = listeningThresholds(options.noiseFloorRms);
  const level = bufferRms(buffer);
  const gateRms = options.gateRms ?? thresholds.gateRms;
  const result = detectPitch(buffer, sampleRate, {
    minFreq: 50,
    maxFreq: 1200,
    minRms: gateRms,
    // Stricter octave check than the tuner, so room noise cannot pull a
    // higher note down by an octave. The tuner keeps its own settings.
    subharmonicRatio: options.subharmonicRatio ?? 0.09,
    subharmonicRms: options.subharmonicRms ?? 0.045,
    minClarity: options.minClarity ?? 0.54
  });
  const targetMidi = Number(target.midi);
  const targetName = target.name || noteLabelFromMidi(targetMidi);
  if (!result) {
    return {
      accepted: false,
      heard: [],
      missing: [targetName],
      heardText: 'hearing nothing yet',
      missingText: `missing ${targetName}`,
      tuneText: '',
      pitch: null,
      rms: level
    };
  }
  const note = frequencyToNote(result.frequency);
  const pc = ((note.midi % 12) + 12) % 12;
  const heardName = `${pitchClassName(pc)}${note.octave}`;
  const samePitch = note.midi === targetMidi;
  const inTune = samePitch && Math.abs(note.cents) <= toleranceCents;
  const shortName = pitchClassName(pc);
  return {
    accepted: inTune,
    heard: [shortName],
    missing: samePitch ? [] : [targetName],
    heardText: `hearing ${heardName}`,
    missingText: samePitch ? 'missing none' : `missing ${targetName}`,
    tuneText: samePitch && !inTune
      ? `tune ${shortName} (${Math.abs(note.cents)} cents ${note.cents > 0 ? 'sharp' : 'flat'})`
      : '',
    pitch: { ...note, frequency: result.frequency, pc, name: shortName, octave: note.octave },
    rms: result.rms,
    clarity: result.clarity
  };
}

// One frame of a chord target (several notes together).
export function evaluateChordBuffer(buffer, sampleRate, chordName, toleranceCents = DEFAULT_CHORD_TOLERANCE_CENTS, options = {}) {
  const thresholds = listeningThresholds(options.noiseFloorRms);
  const notes = detectPolyphonic(buffer, sampleRate, {
    gateRms: options.gateRms ?? thresholds.chordGateRms,
    minAmplitude: options.minAmplitude ?? thresholds.chordMinAmplitude,
    relativeAmplitude: options.relativeAmplitude
  });
  const evaluation = evaluateChord(notes, chordName, toleranceCents, options);
  return { ...evaluation, notes, rms: bufferRms(buffer) };
}

// A compact live reading for the "hearing:" line on the mic screens.
export function describeBuffer(buffer, sampleRate, options = {}) {
  const thresholds = listeningThresholds(options.noiseFloorRms);
  const rms = bufferRms(buffer);
  const gate = options.gateRms ?? Math.max(thresholds.keepRms, 0.0025);
  if (rms < gate) return { rms, text: 'nothing yet', note: null };
  const result = detectPitch(buffer, sampleRate, { minFreq: 50, maxFreq: 1200, minRms: gate });
  if (!result) return { rms, text: 'sound, no clear note', note: null };
  const note = frequencyToNote(result.frequency);
  const cents = Math.round(note.cents);
  return {
    rms,
    text: `${note.name}${note.octave} ${cents > 0 ? '+' : ''}${cents}c`,
    note
  };
}

// ---------------------------------------------------------------------------
// Steady task tracker (note, chord, or ordered chord change)
// ---------------------------------------------------------------------------

function trimTask(task) {
  return task || { kind: 'note', midi: 60, name: 'C' };
}

export function createTaskTracker(taskInput, options = {}) {
  const task = trimTask(taskInput);
  const holdMs = options.holdMs ?? DEFAULT_HOLD_MS;
  const toleranceCents = options.toleranceCents ?? DEFAULT_TOLERANCE_CENTS;
  const chordToleranceCents = options.chordToleranceCents ?? DEFAULT_CHORD_TOLERANCE_CENTS;
  const holdGraceMs = options.holdGraceMs ?? DEFAULT_HOLD_GRACE_MS;
  const chordMemoryMs = options.chordMemoryMs ?? DEFAULT_CHORD_MEMORY_MS;
  const silenceResetMs = options.silenceResetMs ?? 1400;
  let noiseFloorRms = Math.max(0, Number(options.noiseFloorRms) || 0);
  let sequenceIndex = 0;
  let holdStart = 0;
  let lastAcceptedAt = 0;
  let lastGood = null;
  let lastHeardAt = 0;
  let done = false;
  let frames = 0;
  let lastResult = null;
  let recentNotes = [];
  let memoryChord = '';

  function thresholds() {
    return listeningThresholds(noiseFloorRms);
  }

  function clearHold() {
    holdStart = 0;
    lastAcceptedAt = 0;
    lastGood = null;
  }

  function clearNotes() {
    recentNotes = [];
    memoryChord = '';
  }

  function finishResult(evaluation, extra = {}) {
    return {
      kind: task.kind,
      done,
      holdProgress: 0,
      ...evaluation,
      ...extra
    };
  }

  function holdReached(realAccepted, now) {
    if (realAccepted) {
      if (!holdStart) holdStart = now;
      lastAcceptedAt = now;
    } else if (holdStart && (!lastAcceptedAt || now - lastAcceptedAt > holdGraceMs)) {
      clearHold();
    }
    // Only finish on a frame that really hears the note. A brief dip keeps
    // the hold alive, but silence alone must never tick the step.
    return realAccepted && holdStart > 0 && now - holdStart >= holdMs;
  }

  function progressAt(now) {
    if (!holdStart) return 0;
    return Math.min(1, Math.max(0, (now - holdStart) / holdMs));
  }

  function bridged(evaluation, now, realAccepted = false) {
    if (realAccepted) return evaluation;
    if (holdStart && lastGood && lastAcceptedAt && now - lastAcceptedAt <= holdGraceMs) {
      return { ...lastGood, accepted: true, bridged: true };
    }
    return evaluation;
  }

  // Strummed chords arrive one string at a time. Keep recent notes for a
  // short window so a late string still completes the same chord.
  function evaluateChordWithMemory(chordName, buffer, sampleRate, now) {
    const t = thresholds();
    const raw = evaluateChordBuffer(buffer, sampleRate, chordName, chordToleranceCents, {
      noiseFloorRms,
      gateRms: t.chordGateRms,
      minAmplitude: t.chordMinAmplitude
    });
    if (memoryChord !== chordName) {
      recentNotes = [];
      memoryChord = chordName;
    }
    recentNotes = recentNotes.filter((entry) => now - entry.at <= chordMemoryMs);
    for (const note of raw.notes || []) {
      const found = recentNotes.find((entry) => entry.note.midi === note.midi);
      if (found) {
        found.note = note;
        found.at = now;
      } else {
        recentNotes.push({ note, at: now });
      }
    }
    const byPc = new Map();
    for (const entry of recentNotes) {
      const prev = byPc.get(entry.note.pc);
      if (!prev || Math.abs(entry.note.cents) < Math.abs(prev.cents)) byPc.set(entry.note.pc, entry.note);
    }
    const merged = Array.from(byPc.values()).sort((a, b) => a.midi - b.midi);
    const evaluation = evaluateChord(merged, chordName, chordToleranceCents);
    return { ...evaluation, notes: raw.notes || [], rms: raw.rms };
  }

  function levelAccepted(evaluation, t) {
    const level = Number.isFinite(evaluation.rms) ? evaluation.rms : 0;
    return evaluation.accepted && level >= (holdStart ? t.keepRms : t.acquireRms);
  }

  function update(buffer, sampleRate, now) {
    if (done) return lastResult ? { ...lastResult, done: true } : finishResult({}, { done: true });
    const time = Number.isFinite(now) ? now : Date.now();
    const t = thresholds();
    frames += 1;

    if (task.kind === 'chord') {
      const rawEval = evaluateChordWithMemory(task.chord, buffer, sampleRate, time);
      const realAccepted = levelAccepted(rawEval, t);
      if (realAccepted) lastGood = rawEval;

      if (holdReached(realAccepted, time)) {
        done = true;
        lastResult = finishResult(rawEval, {
          accepted: true,
          done: true,
          holdProgress: 1,
          progress: { index: 1, total: 1, chords: [task.chord], completed: [task.chord] }
        });
        return lastResult;
      }
      const shown = bridged(rawEval, time, realAccepted);
      const acceptedForUi = realAccepted || Boolean(shown.bridged);
      lastResult = finishResult(shown, {
        accepted: acceptedForUi,
        holdProgress: acceptedForUi ? progressAt(time) : 0,
        progress: { index: 0, total: 1, chords: [task.chord], completed: [] },
        statusText: acceptedForUi
          ? 'Hold it steady...'
          : shown.missing.length
            ? `Play ${shown.missing.join(', ')} too.`
            : shown.tuneText || 'Hold the chord.'
      });
      return lastResult;
    }

    if (task.kind === 'change') {
      const chords = task.chords || [];
      const current = chords[sequenceIndex];
      if (!current) {
        done = true;
        lastResult = finishResult(
          { heard: [], missing: [], heardText: 'hearing nothing yet', missingText: 'missing none', tuneText: '', rms: 0 },
          { done: true, progress: { index: chords.length, total: chords.length, chords, completed: chords.slice() } }
        );
        return lastResult;
      }
      const rawEval = evaluateChordWithMemory(current, buffer, sampleRate, time);
      if ((rawEval.notes || []).length) lastHeardAt = time;
      const realAccepted = levelAccepted(rawEval, t);
      if (realAccepted) lastGood = rawEval;

      if (holdReached(realAccepted, time)) {
        clearHold();
        sequenceIndex += 1;
        clearNotes();
        if (sequenceIndex >= chords.length) {
          done = true;
          lastResult = finishResult(rawEval, {
            accepted: true,
            done: true,
            holdProgress: 1,
            progress: { index: chords.length, total: chords.length, chords, completed: chords.slice() }
          });
          return lastResult;
        }
        lastResult = finishResult(rawEval, {
          accepted: true,
          holdProgress: 0,
          progress: { index: sequenceIndex, total: chords.length, chords, completed: chords.slice(0, sequenceIndex) },
          statusText: `Next: play ${chords[sequenceIndex]}.`
        });
        return lastResult;
      }

      if (!(rawEval.notes || []).length && !holdStart && lastHeardAt && time - lastHeardAt > silenceResetMs) {
        sequenceIndex = 0;
        clearNotes();
      }

      const shown = bridged(rawEval, time, realAccepted);
      const acceptedForUi = realAccepted || Boolean(shown.bridged);
      lastResult = finishResult(shown, {
        accepted: acceptedForUi,
        holdProgress: acceptedForUi ? progressAt(time) : 0,
        progress: { index: sequenceIndex, total: chords.length, chords, completed: chords.slice(0, sequenceIndex) },
        statusText: acceptedForUi
          ? `Hold ${current} steady...`
          : shown.missing.length
            ? `Play ${current}. ${shown.missingText}.`
            : shown.tuneText || `Play ${current}.`
      });
      return lastResult;
    }

    // Single note. While holding, let the gate follow the decaying note.
    const gateRms = holdStart ? t.keepRms : t.gateRms;
    const evaluation = evaluateNoteBuffer(buffer, sampleRate, task, toleranceCents, { noiseFloorRms, gateRms });
    const level = Number.isFinite(evaluation.rms) ? evaluation.rms : 0;
    const realAccepted = evaluation.accepted && level >= (holdStart ? t.keepRms : t.acquireRms);
    if (realAccepted) lastGood = evaluation;
    if (holdReached(realAccepted, time)) {
      done = true;
      lastResult = finishResult(evaluation, {
        accepted: true,
        done: true,
        holdProgress: 1,
        progress: { index: 1, total: 1, chords: [], completed: [] }
      });
      return lastResult;
    }
    const shown = bridged(evaluation, time, realAccepted);
    const acceptedForUi = realAccepted || Boolean(shown.bridged);
    const targetLabel = task.name || noteLabelFromMidi(task.midi);
    lastResult = finishResult(shown, {
      accepted: acceptedForUi,
      holdProgress: acceptedForUi ? progressAt(time) : 0,
      progress: { index: 0, total: 1, chords: [], completed: [] },
      statusText: acceptedForUi
        ? `Hold ${targetLabel} steady...`
        : shown.pitch
          ? shown.tuneText || `Play ${targetLabel}.`
          : `Play ${targetLabel} and hold it.`
    });
    return lastResult;
  }

  return {
    update,
    reset() {
      sequenceIndex = 0;
      clearHold();
      clearNotes();
      lastHeardAt = 0;
      done = false;
      lastResult = null;
    },
    setNoiseFloor(rms) {
      noiseFloorRms = Math.max(0, Number(rms) || 0);
    },
    getNoiseFloor() {
      return noiseFloorRms;
    },
    snapshot() {
      return { done, sequenceIndex, holdProgress: 0, noiseFloorRms };
    },
    get frames() { return frames; }
  };
}

export { STANDARD_STRING_NAMES };
