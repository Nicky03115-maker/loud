// Vocal sirens audio: a gliding version of the tuner reference tone.
// It uses the shared audio context (primeAudio) and the same triangle,
// lowpass filter, gain and fade as the reference notes in tuner.js.
// No new audio engine and no storage.

import { primeAudio } from './mic.js';
import { SIREN_DURATION_MS, sirenTargetFreq } from './vocal-sirens.js';

const ATTACK_S = 0.03;
const RELEASE_S = 0.12;
const GAIN_LEVEL = 0.18;
const SWEEP_STEPS = 64;

export function playSirenReference(level, durationMs = SIREN_DURATION_MS) {
  const ctx = primeAudio();
  if (!ctx || typeof ctx.createOscillator !== 'function' || typeof ctx.createGain !== 'function') return null;
  const seconds = Math.max(0.2, (Number(durationMs) || SIREN_DURATION_MS) / 1000);
  let osc = null;
  let gain = null;
  let filter = null;
  try {
    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
      const resumed = ctx.resume();
      if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
    }
    const now = typeof ctx.currentTime === 'number' ? ctx.currentTime : 0;
    osc = ctx.createOscillator();
    gain = ctx.createGain();
    if (typeof ctx.createBiquadFilter === 'function') {
      filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      const cutoff = Math.max(900, Math.min(3200, level.lowFreq * 8));
      if (filter.frequency && typeof filter.frequency.setValueAtTime === 'function') {
        filter.frequency.setValueAtTime(cutoff, now);
      } else {
        filter.frequency.value = cutoff;
      }
      if (filter.Q && typeof filter.Q.setValueAtTime === 'function') filter.Q.setValueAtTime(0.7, now);
    }
    osc.type = 'triangle';
    const freqParam = osc.frequency;
    if (typeof freqParam.cancelScheduledValues === 'function') freqParam.cancelScheduledValues(now);
    if (typeof freqParam.setValueAtTime === 'function') freqParam.setValueAtTime(level.lowFreq, now);
    else freqParam.value = level.lowFreq;
    for (let i = 1; i <= SWEEP_STEPS; i += 1) {
      const p = i / SWEEP_STEPS;
      const value = sirenTargetFreq(level, p);
      const at = now + seconds * p;
      if (typeof freqParam.linearRampToValueAtTime === 'function') freqParam.linearRampToValueAtTime(value, at);
      else freqParam.value = value;
    }
    const gainParam = gain.gain;
    if (typeof gainParam.cancelScheduledValues === 'function') gainParam.cancelScheduledValues(now);
    gainParam.setValueAtTime(0.0001, now);
    gainParam.exponentialRampToValueAtTime(GAIN_LEVEL, now + ATTACK_S);
    const releaseAt = Math.max(now + ATTACK_S, now + seconds - RELEASE_S);
    gainParam.setValueAtTime(GAIN_LEVEL, releaseAt);
    gainParam.exponentialRampToValueAtTime(0.0001, now + seconds);
    osc.connect(gain);
    if (filter) {
      gain.connect(filter);
      filter.connect(ctx.destination);
    } else {
      gain.connect(ctx.destination);
    }
    osc.start(now);
    osc.stop(now + seconds + 0.02);
    return { ctx, osc, gain, filter, durationMs: seconds * 1000 };
  } catch {
    if (osc) { try { osc.disconnect(); } catch { /* already gone */ } }
    if (gain) { try { gain.disconnect(); } catch { /* already gone */ } }
    if (filter) { try { filter.disconnect(); } catch { /* already gone */ } }
    return null;
  }
}

export function stopSirenReference(tone) {
  if (!tone) return;
  const now = typeof tone.ctx.currentTime === 'number' ? tone.ctx.currentTime : 0;
  try {
    if (tone.gain && tone.gain.gain) {
      const gainParam = tone.gain.gain;
      if (typeof gainParam.cancelScheduledValues === 'function') gainParam.cancelScheduledValues(now);
      gainParam.setValueAtTime(0.0001, now);
    }
  } catch { /* stopping below is enough */ }
  try { tone.osc.stop(now); } catch { try { tone.osc.stop(); } catch { /* already stopped */ } }
  try { tone.osc.disconnect(); } catch { /* already gone */ }
  try { tone.gain.disconnect(); } catch { /* already gone */ }
  if (tone.filter) { try { tone.filter.disconnect(); } catch { /* already gone */ } }
}
