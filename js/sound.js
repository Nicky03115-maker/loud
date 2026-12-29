// Small generated sounds: a soft tap tick, a tiny step chime and a short
// success chime. No audio files. Muted from Me. Sounds stay quiet while the
// microphone is live so they never confuse the tuner, lane or mic checks.

import { store } from './store.js';

let ctx = null;
let master = null;
let installed = false;

function prefersReducedMotion() {
  return typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function micIsActive() {
  if (typeof document === 'undefined') return false;
  return Boolean(document.querySelector([
    '[data-lane][data-lane-state="countin"]',
    '[data-lane][data-lane-state="running"]',
    '[data-tuner][data-state="waiting"]',
    '[data-tuner][data-state="reading"]',
    '[data-tuner][data-state="in-tune"]',
    '[data-tuner][data-state="flat"]',
    '[data-tuner][data-state="sharp"]',
    '[data-tuner][data-state="freeze"]',
    '[data-listen-coach][data-state="starting"]',
    '[data-listen-coach][data-state="on"]',
    '.sing-panel[data-state="starting"]',
    '.sing-panel[data-state="listening"]',
    '.sing-warmup[data-state="starting"]',
    '.sing-warmup[data-state="active"]'
  ].join(', ')));
}

function getContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return null;
  if (!ctx) {
    try {
      ctx = new AudioCtor();
    } catch {
      return null;
    }
    master = ctx.createGain();
    master.gain.value = 0.72;
    const softener = ctx.createBiquadFilter ? ctx.createBiquadFilter() : null;
    if (softener) {
      softener.type = 'lowpass';
      softener.frequency.value = 5200;
      master.connect(softener);
      softener.connect(ctx.destination);
    } else {
      master.connect(ctx.destination);
    }
  }
  if (ctx.state === 'suspended') {
    try {
      const resumed = ctx.resume();
      if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
    } catch { /* audio can wait for the next tap */ }
  }
  return ctx;
}

function addTone(c, { freq, slideTo, start, duration, type = 'sine', gain = 0.04 }) {
  const osc = c.createOscillator();
  const gainNode = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
  gainNode.gain.setValueAtTime(0.0001, start);
  gainNode.gain.exponentialRampToValueAtTime(gain, start + 0.008);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gainNode);
  gainNode.connect(master);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

// A soft, short tick for taps.
export function playTap() {
  if (!store.getSoundOn() || micIsActive()) return;
  const c = getContext();
  if (!c) return;
  const now = c.currentTime + 0.001;
  addTone(c, { freq: 640, slideTo: 280, start: now, duration: 0.045, type: 'triangle', gain: 0.055 });
}

// Two tiny notes for passing one step or turning a setting on.
export function playStep() {
  if (!store.getSoundOn() || micIsActive()) return;
  const c = getContext();
  if (!c) return;
  const now = c.currentTime + 0.001;
  addTone(c, { freq: 880, start: now, duration: 0.11, type: 'triangle', gain: 0.03 });
  addTone(c, { freq: 1108.73, start: now + 0.07, duration: 0.14, type: 'triangle', gain: 0.03 });
}

// The short two-note beep used by warm-up timers and the Chord Change Challenge.
export function playBeep() {
  if (!store.getSoundOn() || micIsActive()) return;
  const c = getContext();
  if (!c) return;
  const now = c.currentTime + 0.02;
  [
    [880, 0, 0.16, 0.06],
    [1174.66, 0.18, 0.26, 0.055]
  ].forEach(([freq, delay, duration, gain]) => {
    const osc = c.createOscillator();
    const gainNode = c.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now + delay);
    gainNode.gain.setValueAtTime(0.0001, now + delay);
    gainNode.gain.exponentialRampToValueAtTime(gain, now + delay + 0.015);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);
    osc.connect(gainNode);
    gainNode.connect(master);
    osc.start(now + delay);
    osc.stop(now + delay + duration + 0.03);
  });
}

// A short, soft two-note chime for a finished Practice Timer target.
export function playTimerChime() {
  if (!store.getSoundOn() || micIsActive()) return;
  const c = getContext();
  if (!c) return;
  const now = c.currentTime + 0.001;
  addTone(c, { freq: 659.25, start: now, duration: 0.34, type: 'sine', gain: 0.035 });
  addTone(c, { freq: 783.99, start: now + 0.18, duration: 0.48, type: 'sine', gain: 0.03 });
}

// A short rising chime for a finished lesson, drill, string set or lane.
export function playSuccess() {
  if (!store.getSoundOn() || micIsActive()) return;
  const c = getContext();
  if (!c) return;
  const now = c.currentTime + 0.001;
  const notes = [
    [523.25, 0],
    [659.25, 0.075],
    [783.99, 0.15],
    [1046.5, 0.24]
  ];
  notes.forEach(([freq, delay], index) => {
    addTone(c, {
      freq,
      start: now + delay,
      duration: index === notes.length - 1 ? 0.5 : 0.34,
      type: index < 2 ? 'triangle' : 'sine',
      gain: index === notes.length - 1 ? 0.045 : 0.036
    });
  });
  addTone(c, { freq: 261.63, start: now, duration: 0.5, type: 'sine', gain: 0.02 });
}

function canPlay() {
  return store.getSoundOn() && !micIsActive();
}

// Arcade: a bright start blip.
export function playGameStart() {
  if (!canPlay()) return;
  const c = getContext();
  if (!c) return;
  const now = c.currentTime + 0.001;
  addTone(c, { freq: 392, start: now, duration: 0.1, type: 'triangle', gain: 0.04 });
  addTone(c, { freq: 587.33, start: now + 0.09, duration: 0.16, type: 'triangle', gain: 0.045 });
}

// A short guitar-like pluck. Higher combos climb the scale.
export function playGameHit(combo = 1) {
  if (!canPlay()) return;
  const c = getContext();
  if (!c) return;
  const scale = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];
  const index = Math.max(0, Math.min(scale.length - 1, Math.round(Number(combo) || 1) - 1));
  const freq = 196 * (2 ** (scale[index] / 12));
  const now = c.currentTime + 0.001;
  addTone(c, { freq, start: now, duration: 0.12, type: 'triangle', gain: 0.05 });
  addTone(c, { freq: freq * 2, start: now, duration: 0.07, type: 'sine', gain: 0.018 });
}

// A soft low thud for a miss or an empty tap.
export function playGameMiss() {
  if (!canPlay()) return;
  const c = getContext();
  if (!c) return;
  const now = c.currentTime + 0.001;
  addTone(c, { freq: 120, slideTo: 70, start: now, duration: 0.12, type: 'triangle', gain: 0.028 });
}

// Short end-of-run fanfare.
export function playGameEnd() {
  if (!canPlay()) return;
  const c = getContext();
  if (!c) return;
  const now = c.currentTime + 0.001;
  [392, 493.88, 587.33].forEach((freq, index) => {
    addTone(c, { freq, start: now + index * 0.09, duration: 0.24, type: 'triangle', gain: 0.04 });
  });
  addTone(c, { freq: 783.99, start: now + 0.28, duration: 0.42, type: 'sine', gain: 0.04 });
}

// A tiny chugging riff for the Shred Button.
export function playShred() {
  if (!canPlay()) return;
  const c = getContext();
  if (!c) return;
  const now = c.currentTime + 0.001;
  for (let i = 0; i < 3; i += 1) {
    const start = now + i * 0.11;
    addTone(c, { freq: 82.41, start, duration: 0.085, type: 'sawtooth', gain: 0.03 });
    addTone(c, { freq: 123.47, start, duration: 0.085, type: 'triangle', gain: 0.035 });
  }
  addTone(c, { freq: 329.63, slideTo: 659.25, start: now + 0.36, duration: 0.24, type: 'triangle', gain: 0.04 });
}

// One global listener handles tap ticks and the tiny pressed pop.
export function installTapSounds() {
  if (installed || typeof document === 'undefined') return () => {};
  installed = true;

  const onPointerDown = () => {
    if (store.getSoundOn() && !micIsActive()) getContext();
  };

  const onClick = (event) => {
    if (!(event.target instanceof Element)) return;
    const target = event.target.closest('button, a[href], summary, [role="button"]');
    if (!target) return;
    if (target.disabled || target.getAttribute('aria-disabled') === 'true') return;
    if (target.closest('[data-no-sound]')) return;
    if (target.matches('label.switch-row')) return;
    playTap();
    if (prefersReducedMotion() || typeof target.animate !== 'function') return;
    if (!target.matches('.btn, .tab, .tool-tab, .quick-btn, .song-view-btn, .filter-btn, .round-btn, .lane-mode-btn, .lane-speed-btn, .lane-pick, .song-row, .lesson-row')) return;
    try {
      target.animate([
        { transform: 'scale(1)' },
        { transform: 'scale(0.96)' },
        { transform: 'scale(1)' }
      ], { duration: 150, easing: 'ease-out' });
    } catch { /* older browsers just keep the pressed style */ }
  };

  const onChange = (event) => {
    const target = event.target;
    if (target instanceof Element && target.matches('input[type="checkbox"], input[type="radio"]')) {
      playTap();
    }
  };

  document.addEventListener('pointerdown', onPointerDown, { capture: true, passive: true });
  document.addEventListener('click', onClick, true);
  document.addEventListener('change', onChange, true);
  return () => {
    document.removeEventListener('pointerdown', onPointerDown, true);
    document.removeEventListener('click', onClick, true);
    document.removeEventListener('change', onChange, true);
    installed = false;
  };
}
