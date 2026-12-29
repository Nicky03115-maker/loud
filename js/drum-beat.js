// Built-in rock drum beat for Practice mode and Rock Progressions.
// Uses Web Audio only. No audio files and no network requests.

// Peak levels stay below the normal metronome click (0.17) and the accent click (0.26).
// Even kick + hi-hat together stay below 0.17.
export const DRUM_LEVELS = Object.freeze({
  kick: 0.10,
  snare: 0.075,
  snareSoft: 0.05,
  hat: 0.035
});

// Beats count from 0 at the start of a bar. For 6/8 every count is one eighth note.
export const DRUM_PATTERNS = Object.freeze({
  '4/4': Object.freeze({
    label: '4/4',
    beats: 4,
    guide: 'Drums: kick on 1 and 3, snare on 2 and 4. Hi-hat on every eighth.',
    events: Object.freeze([
      { beat: 0, type: 'kick' }, { beat: 0, type: 'hat' },
      { beat: 0.5, type: 'hat' },
      { beat: 1, type: 'snare' }, { beat: 1, type: 'hat' },
      { beat: 1.5, type: 'hat' },
      { beat: 2, type: 'kick' }, { beat: 2, type: 'hat' },
      { beat: 2.5, type: 'hat' },
      { beat: 3, type: 'snare' }, { beat: 3, type: 'hat' },
      { beat: 3.5, type: 'hat' }
    ])
  }),
  '3/4': Object.freeze({
    label: '3/4',
    beats: 3,
    guide: 'Drums: kick on 1 and 3, snare on 2. Hi-hat on every eighth.',
    events: Object.freeze([
      { beat: 0, type: 'kick' }, { beat: 0, type: 'hat' },
      { beat: 0.5, type: 'hat' },
      { beat: 1, type: 'snare' }, { beat: 1, type: 'hat' },
      { beat: 1.5, type: 'hat' },
      { beat: 2, type: 'kick' }, { beat: 2, type: 'hat' },
      { beat: 2.5, type: 'hat' }
    ])
  }),
  '6/8': Object.freeze({
    label: '6/8',
    beats: 6,
    guide: 'Drums: kick on 1 and 4, soft snare on 3 and 6. Hi-hat on all six eighth notes.',
    events: Object.freeze([
      { beat: 0, type: 'kick' }, { beat: 0, type: 'hat' },
      { beat: 1, type: 'hat' },
      { beat: 2, type: 'snare', soft: true }, { beat: 2, type: 'hat' },
      { beat: 3, type: 'kick' }, { beat: 3, type: 'hat' },
      { beat: 4, type: 'hat' },
      { beat: 5, type: 'snare', soft: true }, { beat: 5, type: 'hat' }
    ])
  })
});

const DEFAULT_PATTERN = DRUM_PATTERNS['4/4'];

function timeSigLabel(timeSig) {
  if (typeof timeSig === 'string') return timeSig.trim();
  if (timeSig && typeof timeSig.label === 'string') return timeSig.label.trim();
  return '4/4';
}

export function drumPatternFor(timeSig) {
  return DRUM_PATTERNS[timeSigLabel(timeSig)] || DEFAULT_PATTERN;
}

export function drumGuideFor(timeSig) {
  return drumPatternFor(timeSig).guide;
}

const noiseBuffers = new WeakMap();

function noiseBufferFor(ctx) {
  const cached = noiseBuffers.get(ctx);
  if (cached) return cached;
  const sampleRate = Math.max(8000, Number(ctx.sampleRate) || 44100);
  const length = Math.max(1, Math.floor(sampleRate * 0.12));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * 0.7;
  }
  noiseBuffers.set(ctx, buffer);
  return buffer;
}

function cleanupOnEnded(source, gain) {
  if (typeof source.addEventListener !== 'function') return;
  source.addEventListener('ended', () => {
    try { gain.disconnect(); } catch { /* already gone */ }
  });
}

// Low, short sine thump.
export function playKick(ctx, time) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const when = Number(time) || 0;
  osc.type = 'sine';
  osc.frequency.setValueAtTime(135, when);
  osc.frequency.exponentialRampToValueAtTime(46, when + 0.12);
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(DRUM_LEVELS.kick, when + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.16);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(when);
  osc.stop(when + 0.17);
  cleanupOnEnded(osc, gain);
}

// Short noise burst with a quick fall. Soft for the 6/8 backbeat.
export function playSnare(ctx, time, soft = false) {
  const when = Number(time) || 0;
  const source = ctx.createBufferSource();
  source.buffer = noiseBufferFor(ctx);
  const gain = ctx.createGain();
  const peak = soft ? DRUM_LEVELS.snareSoft : DRUM_LEVELS.snare;
  const fall = soft ? 0.07 : 0.1;
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(peak, when + 0.002);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.002 + fall);
  source.connect(gain);
  gain.connect(ctx.destination);
  source.start(when);
  source.stop(when + 0.13);
  cleanupOnEnded(source, gain);
}

// Very short, bright high noise.
export function playHat(ctx, time) {
  const when = Number(time) || 0;
  const source = ctx.createBufferSource();
  source.buffer = noiseBufferFor(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.setValueAtTime(6500, when);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(DRUM_LEVELS.hat, when + 0.001);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.04);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  source.start(when);
  source.stop(when + 0.05);
  cleanupOnEnded(source, gain);
}

function playDrumEvent(ctx, event, when) {
  if (event.type === 'kick') playKick(ctx, when);
  else if (event.type === 'snare') playSnare(ctx, when, Boolean(event.soft));
  else if (event.type === 'hat') playHat(ctx, when);
}

// Schedule the hits that fall inside one beat (including off-beat hi-hats).
export function scheduleDrumBeat(ctx, timeSig, beatIndex, beatTime, beatSec) {
  if (!ctx) return;
  const beat = Math.max(0, Math.round(Number(beatIndex) || 0));
  const start = Number(beatTime) || 0;
  const sec = Math.max(0, Number(beatSec) || 0);
  const pattern = drumPatternFor(timeSig);
  pattern.events.forEach((event) => {
    if (event.beat + 1e-6 < beat || event.beat >= beat + 1 - 1e-6) return;
    playDrumEvent(ctx, event, start + (event.beat - beat) * sec);
  });
}

// Schedule one whole bar from its start time.
export function scheduleDrumBar(ctx, timeSig, barStart, beatSec) {
  if (!ctx) return;
  const start = Number(barStart) || 0;
  const sec = Math.max(0, Number(beatSec) || 0);
  const pattern = drumPatternFor(timeSig);
  pattern.events.forEach((event) => {
    playDrumEvent(ctx, event, start + event.beat * sec);
  });
}
