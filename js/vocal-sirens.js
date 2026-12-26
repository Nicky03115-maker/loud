// Vocal sirens helpers: three levels, a smooth 10-second rise and fall,
// plain result lines, plain mic messages and one link into the Sing page.
// No storage. Reuses the singing note maths and the standard guitar tuning
// list to pick the closest saved tuner calibration slot.

import { freqFor, midiFor } from './sing-engine.js';
import { STANDARD_STRINGS } from './tuner-engine.js';

export const SIREN_DURATION_MS = 10000;
export const SIREN_BASE_NOTE = 'A2';
export const SIREN_BASE_MIDI = midiFor(SIREN_BASE_NOTE);
export const SIREN_NEAR_FLOOR_CENTS = 75;

const BASE_FREQ = freqFor(SIREN_BASE_NOTE);

function makeLevel(id, label, detail, semitones, high) {
  const highMidi = midiFor(high);
  return Object.freeze({
    id,
    label,
    detail,
    semitones,
    low: SIREN_BASE_NOTE,
    high,
    lowMidi: SIREN_BASE_MIDI,
    highMidi,
    lowFreq: BASE_FREQ,
    highFreq: freqFor(high)
  });
}

export const VOCAL_SIREN_LEVELS = Object.freeze([
  makeLevel('small', 'Small siren', 'About a fifth up and down', 7, 'E3'),
  makeLevel('medium', 'Medium siren', 'About an octave up and down', 12, 'A3'),
  makeLevel('wide', 'Wide siren', 'An octave and a half up and down', 19, 'E4')
]);

export function sirenLevel(id) {
  return VOCAL_SIREN_LEVELS.find((item) => item.id === id) || VOCAL_SIREN_LEVELS[0];
}

export function sirenProgress(elapsedMs) {
  const value = Number(elapsedMs);
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value / SIREN_DURATION_MS));
}

// One smooth rise and fall: 0 at the bottom, 1 at the top, back to 0.
export function sirenLift(progress) {
  const p = Math.max(0, Math.min(1, Number(progress) || 0));
  return 0.5 - 0.5 * Math.cos(2 * Math.PI * p);
}

export function sirenTargetMidi(level, progress) {
  const item = level || VOCAL_SIREN_LEVELS[0];
  return item.lowMidi + item.semitones * sirenLift(progress);
}

export function sirenTargetFreq(level, progress) {
  const midi = sirenTargetMidi(level, progress);
  return 440 * 2 ** ((midi - 69) / 12);
}

export function sirenTargetAt(level, elapsedMs) {
  const progress = sirenProgress(elapsedMs);
  const lift = sirenLift(progress);
  const midi = sirenTargetMidi(level, progress);
  return { progress, lift, midi, freq: 440 * 2 ** ((midi - 69) / 12) };
}

export function nearestCalibrationString(midi) {
  let best = STANDARD_STRINGS[0];
  for (const item of STANDARD_STRINGS) {
    if (Math.abs(item.midi - midi) < Math.abs(best.midi - midi)) best = item;
  }
  return best.string;
}

export function centsFromTarget(frequency, targetFrequency, calibrationCents = 0) {
  const freq = Number(frequency);
  const target = Number(targetFrequency);
  const cal = Number.isFinite(Number(calibrationCents)) ? Number(calibrationCents) : 0;
  if (!Number.isFinite(freq) || !Number.isFinite(target) || freq <= 0 || target <= 0) return NaN;
  return 1200 * Math.log2(freq / target) + cal;
}

// The saved tuner in-tune range is the base leeway. A moving line needs extra
// room for the slide and the short detection delay, so the near zone is wider.
export function sirenNearLeeway(savedLeeway) {
  const base = Number.isFinite(Number(savedLeeway)) ? Math.max(1, Number(savedLeeway)) : 5;
  return Math.max(SIREN_NEAR_FLOOR_CENTS, base * 8);
}

export const SIREN_RESULT_LINES = Object.freeze({
  near: 'You stayed near the line for most of it.',
  top: 'You went off the line near the top.',
  bottom: 'You went off the line near the bottom.',
  off: 'You went off the line in a few places. Try again slowly.',
  part: 'You stayed near the line for part of it. Try again gently.',
  quiet: 'The mic did not hear a clear note. Try again softly.'
});

// frames: one entry per pitch check. cents is null when no clear note was heard.
// lift is the target height at that moment: 0 at the low note, 1 at the high note.
export function summarizeSiren(frames, nearCents) {
  const list = Array.isArray(frames) ? frames : [];
  const near = Number.isFinite(Number(nearCents)) ? Number(nearCents) : SIREN_NEAR_FLOOR_CENTS;
  const heard = list.filter((item) => item && Number.isFinite(item.cents));
  const total = list.length;
  if (heard.length < 6 || (total > 0 && heard.length / total < 0.25)) {
    return { kind: 'quiet', line: SIREN_RESULT_LINES.quiet, total, heard: heard.length, nearCount: 0, nearRatio: 0, nearCents: near, topOff: 0, bottomOff: 0, middleOff: 0 };
  }
  let nearCount = 0;
  const off = [];
  for (const item of heard) {
    if (Math.abs(item.cents) <= near) nearCount += 1;
    else off.push(item);
  }
  const nearRatio = total > 0 ? nearCount / total : 0;
  if (nearRatio >= 0.6) {
    return { kind: 'near', line: SIREN_RESULT_LINES.near, total, heard: heard.length, nearCount, nearRatio, nearCents: near, topOff: 0, bottomOff: 0, middleOff: 0 };
  }
  const liftOf = (item) => (Number.isFinite(item.lift) ? item.lift : 0);
  const topOff = off.filter((item) => liftOf(item) >= 0.5).length;
  const bottomOff = off.filter((item) => liftOf(item) <= 0.5).length;
  const middleOff = off.filter((item) => liftOf(item) > 0.35 && liftOf(item) < 0.65).length;
  const half = off.length / 2;
  let kind = 'off';
  if (off.length > 0 && topOff >= half && topOff > bottomOff) kind = 'top';
  else if (off.length > 0 && bottomOff >= half && bottomOff > topOff) kind = 'bottom';
  else if (off.length === 0) kind = 'part';
  return { kind, line: SIREN_RESULT_LINES[kind], total, heard: heard.length, nearCount, nearRatio, nearCents: near, topOff, bottomOff, middleOff };
}

export function sirenMicMessage(error) {
  const name = error && error.name ? error.name : '';
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') {
    return 'The microphone is blocked. Allow the microphone for this page in your browser settings, then tap Start again.';
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return 'This device did not find a microphone. Connect one, then tap Start again.';
  }
  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return 'Another app is using the microphone. Close it, then tap Start again.';
  }
  if (name === 'NotSupportedError') {
    return 'This browser cannot use the microphone. Open LOUD in Safari or Chrome, then try again.';
  }
  return 'The mic did not start. Tap Start again.';
}

// Chart geometry for the target line and the live marker.
export function sirenChartGeometry(level, options = {}) {
  const item = level || VOCAL_SIREN_LEVELS[0];
  const width = Number(options.width) || 320;
  const height = Number(options.height) || 180;
  const padX = 20;
  const plotTop = 26;
  const plotBottom = 154;
  const lowMidi = item.lowMidi - 2;
  const highMidi = item.highMidi + 2;
  const span = Math.max(1, highMidi - lowMidi);
  const yForMidi = (midi) => plotBottom - ((Math.max(lowMidi, Math.min(highMidi, midi)) - lowMidi) / span) * (plotBottom - plotTop);
  const xForProgress = (progress) => padX + (width - padX * 2) * Math.max(0, Math.min(1, Number(progress) || 0));
  const points = [];
  const steps = 48;
  for (let i = 0; i <= steps; i += 1) {
    const p = i / steps;
    points.push(`${xForProgress(p).toFixed(1)} ${yForMidi(sirenTargetMidi(item, p)).toFixed(1)}`);
  }
  return {
    width,
    height,
    padX,
    plotTop,
    plotBottom,
    lowMidi,
    highMidi,
    xForProgress,
    yForMidi,
    yForFrequency: (frequency) => yForMidi(69 + 12 * Math.log2(Number(frequency) / 440)),
    path: `M${points.join(' L')}`
  };
}

export function mountVocalSirensLink(root) {
  if (!root) return;
  const section = root.querySelector('#sing-pitch');
  if (!section || section.querySelector('[data-vocal-sirens-link]')) return;
  const breatheLink = section.querySelector('[data-breathe-for-singing-link]');
  const rangeLink = section.querySelector('[data-find-your-range-link]');
  const singLink = section.querySelector('[data-sing-it-back-link]');
  const anchor = breatheLink || rangeLink || singLink;
  if (!anchor) return;
  const holder = anchor.closest('.sing-lede') || anchor;
  const line = document.createElement('p');
  line.className = 'sing-lede';
  const link = document.createElement('a');
  link.className = 'inline-link vs-link';
  link.href = '#/tools/vocal-sirens';
  link.setAttribute('data-vocal-sirens-link', '');
  link.textContent = 'Vocal sirens: slide a gentle note up and down';
  line.appendChild(link);
  holder.insertAdjacentElement('afterend', line);
}
