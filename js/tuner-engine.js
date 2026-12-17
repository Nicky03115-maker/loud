// Pure pitch detection and note maths. No DOM here, so it can be checked on its own.
// Uses the YIN method, with an extra check for a weak low E fundamental under a
// stronger octave harmonic. The thumb also has to work on low notes, so the
// search range goes down to 50 Hz.

export const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

// Standard tuning, thick string to thin string.
export const STANDARD_STRINGS = [
  { string: 6, name: 'E', octave: 2, midi: 40, frequency: 82.4069, tag: 'low' },
  { string: 5, name: 'A', octave: 2, midi: 45, frequency: 110.0, tag: '' },
  { string: 4, name: 'D', octave: 3, midi: 50, frequency: 146.8324, tag: '' },
  { string: 3, name: 'G', octave: 3, midi: 55, frequency: 195.9977, tag: '' },
  { string: 2, name: 'B', octave: 3, midi: 59, frequency: 246.9417, tag: '' },
  { string: 1, name: 'E', octave: 4, midi: 64, frequency: 329.6276, tag: 'high' }
];

// Guided order: string 1 (thin high E) first, string 6 (low E) last.
export const GUIDED_STRINGS = STANDARD_STRINGS
  .map((item) => ({ ...item, number: item.string }))
  .sort((a, b) => a.number - b.number);

// The app's tunings. Standard stays first and stays the default.
// Each list runs from the thick string (6) to the thin string (1).
const TUNING_PCS = {
  C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5,
  'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11
};

function buildTuning(id, name, description, notes) {
  const strings = notes.map(([noteName, octave], index) => {
    const pc = TUNING_PCS[noteName];
    const midi = (octave + 1) * 12 + pc;
    const string = 6 - index;
    return {
      string,
      name: noteName,
      octave,
      midi,
      frequency: Math.round(440 * 2 ** ((midi - 69) / 12) * 10000) / 10000,
      tag: string === 6 ? 'low' : string === 1 ? 'high' : ''
    };
  });
  return { id, name, description, strings };
}

export const TUNINGS = [
  {
    id: 'standard',
    name: 'Standard',
    description: 'The normal tuning. The thick string is low E and the thin string is high E.',
    strings: STANDARD_STRINGS
  },
  buildTuning('drop-d', 'Drop D', 'Drop only the thick string from E to D. Good for heavy rock riffs.', [
    ['D', 2], ['A', 2], ['D', 3], ['G', 3], ['B', 3], ['E', 4]
  ]),
  buildTuning('half-step-down', 'Half step down (Eb)', 'Every string goes down one half step (one fret lower). The same shapes sound a little lower.', [
    ['Eb', 2], ['Ab', 2], ['Db', 3], ['Gb', 3], ['Bb', 3], ['Eb', 4]
  ]),
  buildTuning('full-step-down', 'Full step down (D)', 'Every string goes down two half steps (two frets lower). The same shapes sound lower and heavier.', [
    ['D', 2], ['G', 2], ['C', 3], ['F', 3], ['A', 3], ['D', 4]
  ]),
  buildTuning('dadgad', 'DADGAD', 'An open tuning with a big ringing sound. Strum the open strings and they sound good together.', [
    ['D', 2], ['A', 2], ['D', 3], ['G', 3], ['A', 3], ['D', 4]
  ]),
  buildTuning('open-g', 'Open G', 'Strum all six open strings to hear a G chord. Good for slide and rolling rock.', [
    ['D', 2], ['G', 2], ['D', 3], ['G', 3], ['B', 3], ['D', 4]
  ]),
  buildTuning('drop-c', 'Drop C', 'The thick string drops from E to C, and the whole guitar goes down two half steps (two frets lower). Deep and heavy.', [
    ['C', 2], ['G', 2], ['C', 3], ['F', 3], ['A', 3], ['D', 4]
  ])
];

export function getTuning(id) {
  return TUNINGS.find((item) => item.id === id) || TUNINGS[0];
}

// Guided order for a tuning: string 1 (thin) first, string 6 (thick) last.
export function guidedStringsForTuning(value = 'standard') {
  const tuning = typeof value === 'string'
    ? getTuning(value)
    : (value && Array.isArray(value.strings) ? value : TUNINGS[0]);
  return tuning.strings
    .map((item) => ({ ...item, number: item.string }))
    .sort((a, b) => a.number - b.number);
}

export function frequencyToNote(frequency) {
  const midi = Math.round(69 + 12 * Math.log2(frequency / 440));
  const targetFrequency = 440 * 2 ** ((midi - 69) / 12);
  const cents = Math.round(1200 * Math.log2(frequency / targetFrequency));
  return {
    name: NOTE_NAMES[((midi % 12) + 12) % 12],
    octave: Math.floor(midi / 12) - 1,
    midi,
    cents,
    targetFrequency
  };
}

export function nearestOpenString(midi, strings = STANDARD_STRINGS) {
  const list = Array.isArray(strings) && strings.length ? strings : STANDARD_STRINGS;
  return list.find((item) => item.midi === midi) || null;
}

// Measures how much of one exact frequency sits in the samples.
// A Hann window keeps nearby notes out of the result.
function spectralAmplitude(samples, sampleRate, frequency) {
  const n = samples.length;
  if (!n || frequency <= 0) return 0;
  let real = 0;
  let imag = 0;
  let weightSum = 0;
  const omega = (2 * Math.PI * frequency) / sampleRate;
  for (let i = 0; i < n; i += 1) {
    const weight = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (n - 1));
    const value = samples[i] * weight;
    real += value * Math.cos(omega * i);
    imag -= value * Math.sin(omega * i);
    weightSum += weight;
  }
  return weightSum ? (2 * Math.sqrt(real * real + imag * imag)) / weightSum : 0;
}

// Returns { frequency, clarity, rms } or null when there is no clear pitched sound.
export function detectPitch(buffer, sampleRate, options = {}) {
  const minFreq = options.minFreq || 50;
  const maxFreq = options.maxFreq || 1200;
  const threshold = options.threshold || 0.15;
  const minRms = options.minRms || 0.008;
  const subharmonicRatio = options.subharmonicRatio ?? 0.01;
  const subharmonicRms = options.subharmonicRms ?? 0.003;
  const minClarity = options.minClarity ?? 0.65;

  if (!buffer || buffer.length < 512 || !sampleRate) return null;

  // Bring the sample rate down to about 16-22 kHz. This keeps low notes accurate and saves work.
  const factor = Math.max(1, Math.round(sampleRate / 18000));
  const length = Math.floor(buffer.length / factor);
  if (length < 512) return null;

  const samples = new Float32Array(length);
  let mean = 0;
  for (let i = 0; i < length; i += 1) {
    let sum = 0;
    const start = i * factor;
    for (let k = 0; k < factor; k += 1) sum += buffer[start + k];
    const value = sum / factor;
    samples[i] = value;
    mean += value;
  }
  mean /= length;

  let energy = 0;
  for (let i = 0; i < length; i += 1) {
    samples[i] -= mean;
    energy += samples[i] * samples[i];
  }
  const rms = Math.sqrt(energy / length);
  if (rms < minRms) return null;

  const sr = sampleRate / factor;
  const minTau = Math.max(2, Math.floor(sr / maxFreq));
  const maxTau = Math.min(Math.floor(sr / minFreq), Math.floor(length / 2) - 2);
  if (maxTau <= minTau + 2) return null;

  // Difference function
  const windowSize = length - maxTau;
  const yin = new Float32Array(maxTau + 1);
  for (let tau = 1; tau <= maxTau; tau += 1) {
    let sum = 0;
    for (let j = 0; j < windowSize; j += 1) {
      const delta = samples[j] - samples[j + tau];
      sum += delta * delta;
    }
    yin[tau] = sum;
  }

  // Cumulative mean normalisation
  let running = 0;
  yin[0] = 1;
  for (let tau = 1; tau <= maxTau; tau += 1) {
    running += yin[tau];
    yin[tau] = running > 0 ? (yin[tau] * tau) / running : 1;
  }

  // First dip below the threshold is a strong pitch candidate.
  let tauEstimate = -1;
  for (let tau = minTau; tau <= maxTau; tau += 1) {
    if (yin[tau] < threshold) {
      while (tau + 1 <= maxTau && yin[tau + 1] < yin[tau]) tau += 1;
      tauEstimate = tau;
      break;
    }
  }

  if (tauEstimate === -1) {
    let best = -1;
    for (let tau = minTau; tau <= maxTau; tau += 1) {
      if (best === -1 || yin[tau] < yin[best]) best = tau;
    }
    if (best === -1 || yin[best] > 0.3) return null;
    tauEstimate = best;
  }

  const clarity = 1 - yin[tauEstimate];
  if (clarity < minClarity) return null;

  // Parabolic interpolation for a smoother, more exact period.
  let betterTau = tauEstimate;
  if (tauEstimate > 1 && tauEstimate < maxTau) {
    const s0 = yin[tauEstimate - 1];
    const s1 = yin[tauEstimate];
    const s2 = yin[tauEstimate + 1];
    const denom = 2 * (s0 - 2 * s1 + s2);
    if (Math.abs(denom) > 1e-12) betterTau = tauEstimate + (s0 - s2) / denom;
  }

  let frequency = sr / betterTau;
  if (!Number.isFinite(frequency) || frequency < minFreq || frequency > maxFreq) return null;

  // Low E can be heard as its octave harmonic when the phone mic cuts deep bass.
  // If there is real energy at the fundamental below the detected harmonic,
  // report the fundamental. The 70 Hz floor keeps pure higher notes safe.
  if (frequency / 2 >= Math.max(minFreq, 70)) {
    const mainAmp = spectralAmplitude(samples, sr, frequency);
    for (const divisor of [4, 3, 2]) {
      const candidate = frequency / divisor;
      if (candidate < Math.max(minFreq, 70)) continue;
      const amp = spectralAmplitude(samples, sr, candidate);
      if (amp > mainAmp * subharmonicRatio && amp > rms * subharmonicRms) {
        frequency = candidate;
        break;
      }
    }
  }

  if (!Number.isFinite(frequency) || frequency < minFreq || frequency > maxFreq) return null;
  return { frequency, clarity, rms };
}

// Steady pitch reader for the guided tuner.
// It ignores quiet or unclear input, waits until a note is held for a few
// frames, smooths the cents value, and locks onto the target string.
// A different open string only shows after it is played clearly and steadily.
// A 12th fret harmonic (one octave up) counts as the target string too.
export function createPitchTracker(options = {}) {
  const cfg = {
    acquireFrames: 4,
    spreadLimitCents: 35,
    smoothAlpha: 0.22,
    jumpCents: 55,
    tuneInCents: 4,
    tuneOutCents: 7,
    acquireRms: 0.012,
    keepRms: 0.006,
    acquireClarity: 0.78,
    keepClarity: 0.68,
    targetZoneCents: 350,
    harmonicZoneCents: 90,
    wrongTolCents: 35,
    wrongFrames: 4,
    signalLostMs: 650,
    ...options
  };
  let strings = (cfg.strings || GUIDED_STRINGS).slice().sort((a, b) => a.number - b.number);
  let targetNumber = strings[0].number;
  let locked = false;
  let recent = [];
  let smoothCents = 0;
  let inTune = false;
  let harmonic = false;
  let lastSignalAt = 0;
  let hasSignal = false;
  let wrongKey = '';
  let wrongCount = 0;
  let wrongString = null;

  function target() {
    return strings.find((item) => item.number === targetNumber) || strings[0];
  }

  function resetReading() {
    locked = false;
    recent = [];
    smoothCents = 0;
    inTune = false;
    harmonic = false;
    wrongKey = '';
    wrongCount = 0;
    wrongString = null;
  }

  function snapshot() {
    return { target: target(), locked, cents: smoothCents, inTune, wrong: wrongString, harmonic };
  }

  function setTarget(number) {
    if (number === targetNumber) return;
    targetNumber = number;
    resetReading();
    hasSignal = false;
    lastSignalAt = 0;
  }

  function setStrings(nextStrings) {
    if (!Array.isArray(nextStrings) || !nextStrings.length) return;
    strings = nextStrings.slice().sort((a, b) => a.number - b.number);
    targetNumber = strings[0].number;
    reset();
  }

  function reset() {
    resetReading();
    hasSignal = false;
    lastSignalAt = 0;
  }

  function update(result, now, centsOffset = 0, tuneRangeCents = null) {
    const t = target();
    const cal = Number.isFinite(centsOffset) ? centsOffset : 0;
    const customRange = Number.isFinite(Number(tuneRangeCents)) ? Math.max(1, Number(tuneRangeCents)) : null;
    const tuneIn = customRange !== null ? customRange : cfg.tuneInCents;
    const tuneOut = customRange !== null ? customRange : cfg.tuneOutCents;
    const valid = result && Number.isFinite(result.frequency) && result.frequency > 0;
    const keepOk = valid && result.rms >= cfg.keepRms && result.clarity >= cfg.keepClarity;

    if (!keepOk) {
      if (locked || wrongString || hasSignal) {
        if (!hasSignal || now - lastSignalAt > cfg.signalLostMs) {
          resetReading();
          hasSignal = false;
        }
      }
      return snapshot();
    }

    hasSignal = true;
    lastSignalAt = now;

    let rawCents = 1200 * Math.log2(result.frequency / t.frequency) + cal;
    let isHarmonic = false;
    if (Math.abs(rawCents) > cfg.targetZoneCents) {
      const octaveCents = 1200 * Math.log2(result.frequency / (t.frequency * 2)) + cal;
      if (Math.abs(octaveCents) <= cfg.harmonicZoneCents) {
        rawCents = octaveCents;
        isHarmonic = true;
      }
    }
    const note = frequencyToNote(result.frequency);
    const open = nearestOpenString(note.midi, strings);
    const withinTarget = Math.abs(rawCents) <= cfg.targetZoneCents;

    // A clearly played, different open string. Wait until it is steady before showing it.
    if (!isHarmonic && open && open.midi !== t.midi && !withinTarget && Math.abs(note.cents) <= cfg.wrongTolCents) {
      const key = String(open.string);
      if (key !== wrongKey) {
        wrongKey = key;
        wrongCount = 1;
        wrongString = null;
      } else {
        wrongCount += 1;
        if (wrongCount >= cfg.wrongFrames) {
          wrongString = open;
          // The old reading is dropped only after the new note proves steady.
          locked = false;
          recent = [];
          smoothCents = 0;
          inTune = false;
          harmonic = false;
        }
      }
      return snapshot();
    }
    wrongKey = '';
    wrongCount = 0;
    wrongString = null;

    if (!withinTarget) {
      // Too far away to be this string. Keep the old reading until signal is lost.
      return snapshot();
    }

    // A new reading needs a louder, cleaner input than a reading that is already locked.
    if (!locked && (result.rms < cfg.acquireRms || result.clarity < cfg.acquireClarity)) {
      return snapshot();
    }

    // A sudden big jump starts a fresh lock instead of yanking the display.
    if (locked && Math.abs(rawCents - smoothCents) > cfg.jumpCents) {
      locked = false;
      recent = [rawCents];
      inTune = false;
      harmonic = isHarmonic;
      return snapshot();
    }

    recent.push(rawCents);
    if (recent.length > cfg.acquireFrames) recent.shift();

    if (!locked) {
      if (recent.length >= cfg.acquireFrames) {
        const spread = Math.max(...recent) - Math.min(...recent);
        if (spread <= cfg.spreadLimitCents) {
          locked = true;
          smoothCents = recent.reduce((sum, value) => sum + value, 0) / recent.length;
          inTune = Math.abs(smoothCents) <= tuneIn;
          harmonic = isHarmonic;
        }
      }
    } else {
      smoothCents += cfg.smoothAlpha * (rawCents - smoothCents);
      if (inTune) {
        if (Math.abs(smoothCents) > tuneOut) inTune = false;
      } else if (Math.abs(smoothCents) <= tuneIn) {
        inTune = true;
      }
      // Once the lock is with the fundamental, a weak harmonic frame must not flip it.
      if (!isHarmonic) harmonic = false;
    }

    return snapshot();
  }

  return {
    get strings() { return strings; },
    setStrings,
    setTarget,
    getTarget: () => targetNumber,
    reset,
    update
  };
}

// Steady pitch reader for auto mode. It finds the nearest note name for any
// pitch, smooths the cents value and reports when the note is in tune.
export function createAutoTracker(options = {}) {
  const cfg = {
    acquireFrames: 4,
    spreadLimitCents: 35,
    smoothAlpha: 0.22,
    tuneInCents: 4,
    tuneOutCents: 7,
    acquireRms: 0.012,
    keepRms: 0.006,
    acquireClarity: 0.78,
    keepClarity: 0.68,
    signalLostMs: 650,
    ...options
  };
  let locked = false;
  let recent = [];
  let smoothCents = 0;
  let inTune = false;
  let note = null;
  let lastSignalAt = 0;
  let hasSignal = false;

  function resetReading() {
    locked = false;
    recent = [];
    smoothCents = 0;
    inTune = false;
    note = null;
  }

  function snapshot() {
    return { locked, note, cents: smoothCents, inTune };
  }

  function reset() {
    resetReading();
    hasSignal = false;
    lastSignalAt = 0;
  }

  function update(result, now, centsOffset = 0, tuneRangeCents = null) {
    const cal = Number.isFinite(centsOffset) ? centsOffset : 0;
    const customRange = Number.isFinite(Number(tuneRangeCents)) ? Math.max(1, Number(tuneRangeCents)) : null;
    const tuneIn = customRange !== null ? customRange : cfg.tuneInCents;
    const tuneOut = customRange !== null ? customRange : cfg.tuneOutCents;
    const valid = result && Number.isFinite(result.frequency) && result.frequency > 0;
    const keepOk = valid && result.rms >= cfg.keepRms && result.clarity >= cfg.keepClarity;

    if (!keepOk) {
      if (locked || hasSignal) {
        if (!hasSignal || now - lastSignalAt > cfg.signalLostMs) {
          resetReading();
          hasSignal = false;
        }
      }
      return snapshot();
    }

    hasSignal = true;
    lastSignalAt = now;

    const found = frequencyToNote(result.frequency);
    const rawCents = 1200 * Math.log2(result.frequency / found.targetFrequency) + cal;

    // A new note starts a fresh lock so the name and cents never mix.
    if (locked && note && found.midi !== note.midi) {
      locked = false;
      recent = [];
      smoothCents = 0;
      inTune = false;
    }

    if (!locked && (result.rms < cfg.acquireRms || result.clarity < cfg.acquireClarity)) {
      return snapshot();
    }

    recent.push(rawCents);
    if (recent.length > cfg.acquireFrames) recent.shift();

    if (!locked) {
      if (recent.length >= cfg.acquireFrames) {
        const spread = Math.max(...recent) - Math.min(...recent);
        if (spread <= cfg.spreadLimitCents) {
          locked = true;
          note = found;
          smoothCents = recent.reduce((sum, value) => sum + value, 0) / recent.length;
          inTune = Math.abs(smoothCents) <= tuneIn;
        }
      }
    } else {
      note = found;
      smoothCents += cfg.smoothAlpha * (rawCents - smoothCents);
      if (inTune) {
        if (Math.abs(smoothCents) > tuneOut) inTune = false;
      } else if (Math.abs(smoothCents) <= tuneIn) {
        inTune = true;
      }
    }

    return snapshot();
  }

  return { reset, update };
}
