// Microphone access, the big first-use explainer, and shared audio setup.
// The mic is only opened while a lesson or the lane is listening.
//
// Phone tip: iPhone Safari only starts an AudioContext inside a tap. Keep one
// shared context, create it in the tap handler, and reuse it for later sessions.

import { store } from './store.js';

let introOpen = null;
let sharedCtx = null;
let gestureBound = false;

function getAudioCtor() {
  return window.AudioContext || window.webkitAudioContext || null;
}

function tryResume(ctx) {
  if (!ctx) return;
  try {
    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
      const result = ctx.resume();
      if (result && typeof result.catch === 'function') result.catch(() => {});
    }
  } catch {
    // Resume can fail before the first tap. The next tap tries again.
  }
}

function playSilentUnlock(ctx) {
  if (!ctx) return;
  try {
    if (typeof ctx.createBuffer === 'function' && typeof ctx.createBufferSource === 'function') {
      const buffer = ctx.createBuffer(1, 1, ctx.sampleRate || 44100);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
    }
  } catch {
    // Unlock is only a bonus. Some test or old browsers do not support it.
  }
}

function bindGestureUnlock() {
  if (gestureBound || typeof document === 'undefined') return;
  gestureBound = true;
  const unlock = () => {
    // Create the context on the first tap if needed. Then the next screen
    // (for example a lesson that starts listening at once) already has a
    // running context on iPhone Safari.
    if (sharedCtx && sharedCtx.state === 'running') return;
    primeAudio();
  };
  ['pointerdown', 'touchstart', 'click', 'keydown'].forEach((type) => {
    document.addEventListener(type, unlock, { capture: true, passive: true });
  });
}

// Call this inside a tap handler. It creates and resumes the shared audio
// context right away, so iPhone Safari keeps it running after the tap ends.
export function primeAudio() {
  const Ctor = getAudioCtor();
  if (!Ctor) return null;
  bindGestureUnlock();
  if (!sharedCtx) {
    try {
      sharedCtx = new Ctor();
    } catch {
      sharedCtx = null;
      return null;
    }
  }
  tryResume(sharedCtx);
  playSilentUnlock(sharedCtx);
  return sharedCtx;
}

export function getSharedAudio() {
  return sharedCtx;
}

function introMarkup() {
  return `
    <div class="mic-intro-card" role="dialog" aria-modal="true" aria-labelledby="mic-intro-title" aria-describedby="mic-intro-copy">
      <span class="mic-intro-kicker">LOUD listens</span>
      <span class="mic-intro-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false">
          <rect x="9" y="2.8" width="6" height="11" rx="3"/>
          <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>
        </svg>
      </span>
      <h2 id="mic-intro-title">The mic is on!</h2>
      <p class="mic-intro-big" id="mic-intro-copy">Your phone will ask to use the microphone. Tap <strong>Allow</strong>.</p>
      <p class="mic-intro-copy">LOUD hears your guitar to tick lesson steps and score the lane. It is on only while you listen. Nothing is recorded or sent.</p>
      <button type="button" class="btn btn-primary btn-block mic-intro-allow" data-mic-intro-allow>Turn on mic</button>
      <button type="button" class="btn btn-ghost btn-block" data-mic-intro-skip>Not now</button>
    </div>`;
}

// Shows the first-use screen once. Resolves true when Nicky says yes.
export function ensureMicIntro() {
  if (store.getMicIntroSeen()) return Promise.resolve(true);
  if (introOpen) return introOpen.promise;

  const overlay = document.createElement('div');
  overlay.className = 'mic-intro';
  overlay.id = 'mic-intro';
  overlay.innerHTML = introMarkup();
  document.body.appendChild(overlay);

  let resolvePromise;
  const promise = new Promise((resolve) => { resolvePromise = resolve; });
  const finish = (allowed) => {
    store.setMicIntroSeen();
    overlay.remove();
    document.removeEventListener('keydown', onKey);
    introOpen = null;
    resolvePromise(allowed);
  };
  const onKey = (event) => {
    if (event.key === 'Escape') finish(false);
  };
  overlay.querySelector('[data-mic-intro-allow]').addEventListener('click', () => {
    // This click is a real tap, so start the audio context here.
    primeAudio();
    finish(true);
  }, { once: true });
  overlay.querySelector('[data-mic-intro-skip]').addEventListener('click', () => finish(false), { once: true });
  document.addEventListener('keydown', onKey);
  introOpen = { promise, overlay };
  window.setTimeout(() => {
    const allow = overlay.querySelector('[data-mic-intro-allow]');
    if (allow) allow.focus({ preventScroll: true });
  }, 30);
  return promise;
}

export function micErrorMessage(error) {
  const name = error && error.name ? error.name : '';
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') {
    return 'The mic is blocked. Allow the microphone in your browser settings, or use the fallback buttons.';
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return 'This phone did not find a microphone. Use the fallback buttons.';
  }
  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return 'Another app is using the microphone. Close it and try again.';
  }
  if (name === 'NotSupportedError') {
    return 'This browser cannot use the microphone audio. Open the app in Safari and try again.';
  }
  return 'The mic did not start. Try again, or use the fallback buttons.';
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

// Turn a raw mic level into a small 0-100 bar that moves nicely on a phone.
export function micLevelPercent(rms) {
  if (!Number.isFinite(rms) || rms <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round(Math.sqrt(rms) * 220)));
}

// Collect half a second of room sound, then take a low percentile as the
// noise floor. A short pluck during the window does not raise the floor much.
export function createNoiseFloorEstimator(options = {}) {
  const durationMs = options.durationMs ?? 500;
  let startAt = 0;
  let lastAt = 0;
  let samples = [];
  let ready = false;
  let floor = 0;

  function finish() {
    if (!samples.length) {
      floor = 0;
      ready = true;
      return;
    }
    const sorted = samples.slice().sort((a, b) => a - b);
    const index = Math.floor((sorted.length - 1) * 0.3);
    floor = sorted[index];
    ready = true;
  }

  return {
    add(rms, now) {
      if (ready || !Number.isFinite(rms)) return;
      const time = Number.isFinite(now) ? now : Date.now();
      if (!startAt) startAt = time;
      if (!lastAt || time - lastAt >= 75) {
        lastAt = time;
        samples.push(rms);
      }
      if (time - startAt >= durationMs) finish();
    },
    reset() {
      startAt = 0;
      lastAt = 0;
      samples = [];
      ready = false;
      floor = 0;
    },
    get ready() { return ready; },
    get floor() { return floor; }
  };
}

async function resumeWithTimeout(ctx, ms = 300) {
  if (!ctx || ctx.state !== 'suspended' || typeof ctx.resume !== 'function') return;
  try {
    const pending = Promise.resolve(ctx.resume()).catch(() => {});
    await Promise.race([
      pending,
      new Promise((resolve) => { window.setTimeout(resolve, ms); })
    ]);
  } catch {
    // Still suspended. The next tap or the gesture listener will try again.
  }
}

// Opens the mic and returns a small reader with a fresh time-domain buffer.
export async function startMic(options = {}) {
  const fftSize = options.fftSize || 8192;
  if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
    const error = new Error('Microphone is not available');
    error.name = 'NotFoundError';
    throw error;
  }
  if (!getAudioCtor()) {
    const error = new Error('Web Audio is not available');
    error.name = 'NotSupportedError';
    throw error;
  }

  // Create and unlock audio BEFORE any await. This is the key for iPhone Safari.
  let ctx = primeAudio();
  if (!ctx) {
    const error = new Error('Web Audio is not available');
    error.name = 'NotSupportedError';
    throw error;
  }

  let stream = null;
  let source = null;
  let analyser = null;
  let closed = false;

  const close = () => {
    if (closed) return;
    closed = true;
    try { if (source) source.disconnect(); } catch { /* already gone */ }
    try { stream.getTracks().forEach((track) => track.stop()); } catch { /* already stopped */ }
    // Keep the shared context alive. It stays unlocked for the next session.
  };

  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false
      },
      video: false
    });

    ctx = primeAudio() || ctx;
    if (ctx.state === 'suspended') await resumeWithTimeout(ctx, 300);

    source = ctx.createMediaStreamSource(stream);
    analyser = ctx.createAnalyser();
    analyser.fftSize = fftSize;
    analyser.smoothingTimeConstant = 0;
    source.connect(analyser);
    const buffer = new Float32Array(analyser.fftSize || fftSize);

    return {
      sampleRate: ctx.sampleRate || 44100,
      fftSize: analyser.fftSize || fftSize,
      read() {
        if (closed) return buffer;
        try { analyser.getFloatTimeDomainData(buffer); } catch { buffer.fill(0); }
        return buffer;
      },
      close,
      isSuspended() {
        return !ctx || ctx.state === 'suspended';
      },
      getContext() {
        return ctx;
      }
    };
  } catch (error) {
    close();
    throw error;
  }
}

// Bind early so the first tap anywhere on the app unlocks audio for the next
// listening screen, even when a lesson opens the mic straight away.
if (typeof document !== 'undefined') bindGestureUnlock();
