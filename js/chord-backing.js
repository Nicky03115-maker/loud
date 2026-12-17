// Rock-style chord backing for Practice mode. Builds chord voicings from the
// chart chord names and strums them with Web Audio. No audio files, no words.

const PC = {
  C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5,
  'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11
};

// Longest suffixes must be checked before short ones such as "m" and "7".
const TYPE_INTERVALS = [
  ['maj7', [0, 4, 7, 11]],
  ['m7b5', [0, 3, 6, 10]],
  ['dim7', [0, 3, 6, 9]],
  ['m7', [0, 3, 7, 10]],
  ['m6', [0, 3, 7, 9]],
  ['add9', [0, 2, 4, 7]],
  ['sus2', [0, 2, 7]],
  ['sus4', [0, 5, 7]],
  ['dim', [0, 3, 6]],
  ['aug', [0, 4, 8]],
  ['maj', [0, 4, 7]],
  ['m', [0, 3, 7]],
  ['5', [0, 7]],
  ['7', [0, 4, 7, 10]],
  ['6', [0, 4, 7, 9]],
  ['9', [0, 2, 4, 7, 10]],
  ['', [0, 4, 7]]
];

export const BACKING_LEVELS = Object.freeze({
  chord: 0.72,
  accent: 1,
  reStrum: 0.68,
  upStroke: 0.5
});

const WAVE_CURVES = new WeakMap();

function normaliseNote(text) {
  if (!text) return '';
  const value = String(text).trim();
  return value ? value[0].toUpperCase() + value.slice(1) : '';
}

function intervalsFor(quality) {
  const match = TYPE_INTERVALS.find(([suffix]) => suffix === quality);
  return match ? match[1] : [0, 4, 7];
}

export function parseChordName(name) {
  const text = String(name || '').trim();
  const match = text.match(/^([A-Ga-g][#b]?)(.*)$/);
  if (!match) return null;
  const root = normaliseNote(match[1]);
  if (!(root in PC)) return null;
  let rest = (match[2] || '').replace(/\s+/g, '');
  let bass = null;
  const slash = rest.lastIndexOf('/');
  if (slash >= 0) {
    const bassMatch = rest.slice(slash + 1).match(/^([A-Ga-g][#b]?)$/);
    if (!bassMatch) return null;
    bass = normaliseNote(bassMatch[1]);
    if (!(bass in PC)) return null;
    rest = rest.slice(0, slash);
  }
  const quality = rest.toLowerCase().replace('min', 'm');
  const intervals = intervalsFor(quality);
  return {
    root,
    rootPc: PC[root],
    bass,
    bassPc: bass ? PC[bass] : PC[root],
    quality,
    intervals
  };
}

// Turn a chart chord name into a playable guitar voicing. The low root sits
// near the thick strings, and power chords get extra root and fifth weight.
export function chordToneMidis(name) {
  const parsed = parseChordName(name);
  if (!parsed) return [];
  const { rootPc, bassPc, intervals } = parsed;
  const rootMidi = 40 + ((rootPc - 4 + 12) % 12);
  const bassMidi = bassPc === rootPc ? null : 40 + ((bassPc - 4 + 12) % 12);
  let base = rootMidi;
  if (bassMidi !== null && bassMidi >= base) base += 12;

  const isPower = intervals.length === 2 && intervals[0] === 0 && intervals[1] === 7;
  let relative;
  if (isPower) {
    relative = [0, 7, 12, 19];
  } else {
    const has = new Set(intervals);
    relative = [0];
    if (has.has(7)) relative.push(7);
    relative.push(12);
    intervals.forEach((interval) => {
      if (interval === 0 || interval === 7) return;
      const lifted = 12 + interval;
      if (!relative.includes(lifted)) relative.push(lifted);
    });
    if (!relative.includes(19)) relative.push(19);
    if (!relative.includes(24)) relative.push(24);
    relative = [...new Set(relative)].sort((a, b) => a - b).slice(0, 6);
  }

  const midis = relative.map((interval) => base + interval);
  if (bassMidi !== null) midis.unshift(bassMidi);
  return [...new Set(midis)].sort((a, b) => a - b).slice(0, 7);
}

function distortionCurve(ctx) {
  const cached = WAVE_CURVES.get(ctx);
  if (cached) return cached;
  const length = 256;
  const curve = new Float32Array(length);
  for (let i = 0; i < length; i += 1) {
    const x = (i * 2) / (length - 1) - 1;
    curve[i] = Math.tanh(x * 1.25) * 0.85;
  }
  WAVE_CURVES.set(ctx, curve);
  return curve;
}

function scheduleCleanup(source, nodes) {
  if (!source || typeof source.addEventListener !== 'function') return;
  let done = false;
  source.addEventListener('ended', () => {
    if (done) return;
    done = true;
    nodes.forEach((node) => {
      try { node.disconnect(); } catch { /* already gone */ }
    });
  });
}

// One rock strum. A short detuned sawtooth per string, a low-pass filter, a
// soft overdrive curve, and a fast attack with a short ring.
function strum(ctx, notes, when, { dir = 'down', gain = 1, ring = 0.8, destination = null } = {}) {
  if (!ctx || !Array.isArray(notes) || !notes.length) return false;
  if (typeof ctx.createOscillator !== 'function' || typeof ctx.createGain !== 'function') return false;
  const start = Number(when) || 0;
  const ringSec = Math.max(0.1, Number(ring) || 0.8);
  const notesInOrder = dir === 'up' ? notes.slice().reverse() : notes.slice();
  const noteCount = notesInOrder.length;
  const spread = Math.min(0.012, Math.max(0.004, ringSec * 0.025));

  let out = null;
  try {
    out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, start);
    const peak = Math.max(0.0001, BACKING_LEVELS.chord * Math.max(0.1, Number(gain) || 1));
    const dipAt = start + Math.min(0.18, Math.max(0.05, ringSec * 0.32));
    const dipLevel = Math.max(0.0001, peak * 0.42);
    out.gain.exponentialRampToValueAtTime(peak, start + 0.008);
    out.gain.exponentialRampToValueAtTime(dipLevel, dipAt);
    out.gain.exponentialRampToValueAtTime(0.0001, start + ringSec);
  } catch {
    return false;
  }

  const cleanupNodes = [out];
  let input = out;
  let filter = null;
  let shaper = null;

  try {
    if (typeof ctx.createBiquadFilter === 'function') {
      filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2900, start);
      if (filter.Q && typeof filter.Q.setValueAtTime === 'function') filter.Q.setValueAtTime(0.8, start);
      cleanupNodes.push(filter);
    }
  } catch { filter = null; }

  try {
    if (typeof ctx.createWaveShaper === 'function') {
      shaper = ctx.createWaveShaper();
      shaper.curve = distortionCurve(ctx);
      shaper.oversample = '2x';
      cleanupNodes.push(shaper);
    }
  } catch { shaper = null; }

  try {
    if (filter && shaper) {
      filter.connect(shaper);
      shaper.connect(out);
      input = filter;
    } else if (filter) {
      filter.connect(out);
      input = filter;
    } else if (shaper) {
      shaper.connect(out);
      input = shaper;
    }
    out.connect(destination || ctx.destination);
  } catch {
    return false;
  }

  let lastOsc = null;
  const perNoteGain = 0.34 / Math.max(1, noteCount);
  notesInOrder.forEach((midi, index) => {
    try {
      const osc = ctx.createOscillator();
      const mix = ctx.createGain();
      osc.type = 'sawtooth';
      const frequency = 440 * (2 ** ((midi - 69) / 12));
      osc.frequency.setValueAtTime(frequency, start);
      if (osc.detune && typeof osc.detune.setValueAtTime === 'function') {
        osc.detune.setValueAtTime(index % 2 === 0 ? -4 : 4, start);
      }
      mix.gain.setValueAtTime(perNoteGain, start);
      osc.connect(mix);
      mix.connect(input);
      cleanupNodes.push(mix);
      const noteStart = start + index * spread;
      const noteStop = Math.max(noteStart + 0.05, start + ringSec + 0.04);
      osc.start(noteStart);
      osc.stop(noteStop);
      lastOsc = osc;
    } catch { /* skip a string if the phone cannot make it */ }
  });

  if (!lastOsc) {
    cleanupNodes.forEach((node) => {
      try { node.disconnect(); } catch { /* already gone */ }
    });
    return false;
  }
  scheduleCleanup(lastOsc, cleanupNodes);
  return true;
}

export function scheduleChordStrum(ctx, chordName, time, ring = 0.8, options = {}) {
  const notes = chordToneMidis(chordName);
  if (!notes.length) return false;
  return strum(ctx, notes, time, {
    dir: options.dir || 'down',
    gain: options.gain === undefined ? BACKING_LEVELS.accent : options.gain,
    ring,
    destination: options.destination || null
  });
}

// Strums one chord slot inside a bar. Longer slots get a driving rock pattern
// (down on the beat, lighter upstrokes between), while fast changes get one
// clear downstroke per chord.
function scheduleChordSegment(ctx, chordName, start, duration, beatSec, destination) {
  const notes = chordToneMidis(chordName);
  if (!notes.length) return 0;
  let hits = 0;
  const mainRing = Math.min(1.45, Math.max(0.16, duration * 0.96));
  if (strum(ctx, notes, start, {
    dir: 'down',
    gain: BACKING_LEVELS.accent,
    ring: mainRing,
    destination
  })) hits += 1;

  const eighth = beatSec / 2;
  const totalEighths = Math.floor((duration / beatSec) * 2 + 1e-6);
  const pattern = {
    0: ['down', BACKING_LEVELS.reStrum],
    2: ['down', BACKING_LEVELS.reStrum],
    3: ['up', BACKING_LEVELS.upStroke],
    5: ['up', BACKING_LEVELS.upStroke],
    6: ['down', BACKING_LEVELS.reStrum],
    7: ['up', BACKING_LEVELS.upStroke]
  };
  for (let step = 1; step < totalEighths; step += 1) {
    const hit = pattern[step % 8];
    if (!hit) continue;
    const offset = step * eighth;
    if (offset >= duration - 0.02) continue;
    const ring = Math.min(0.85, Math.max(0.11, Math.min(duration - offset, beatSec) * 0.88));
    if (strum(ctx, notes, start + offset, {
      dir: hit[0],
      gain: hit[1],
      ring,
      destination
    })) hits += 1;
  }
  return hits;
}

// Schedule all chords in one bar from the bar start time. A bar with 1 to 4
// chords splits the same number of beats evenly between them.
export function scheduleChordBar(ctx, bar, barStart, beatSec, beats = 4, destination = null) {
  if (!ctx) return 0;
  const chords = (Array.isArray(bar) ? bar : [bar])
    .map((name) => String(name || '').trim())
    .filter(Boolean);
  if (!chords.length) return 0;
  const safeBeat = Math.max(0.05, Number(beatSec) || 0.5);
  const safeBeats = Math.max(1, Number(beats) || 4);
  const barDuration = safeBeat * safeBeats;
  const segmentDuration = barDuration / chords.length;
  const start = Number(barStart) || 0;
  let hits = 0;
  chords.forEach((chordName, index) => {
    hits += scheduleChordSegment(
      ctx,
      chordName,
      start + index * segmentDuration,
      segmentDuration,
      safeBeat,
      destination
    );
  });
  return hits;
}
