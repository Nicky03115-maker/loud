// Sing it back helpers: notes, plain result lines, plain mic messages and one
// link into the Sing page. No storage. Reuses the singing note helpers and the
// standard guitar tuning list to pick the closest saved tuner calibration slot.

import { freqFor, midiFor } from './sing-engine.js';
import { STANDARD_STRINGS } from './tuner-engine.js';

const NOTE_POOL = ['C3', 'D3', 'E3', 'F3', 'G3', 'A3'];

function nearestCalibrationString(midi) {
  let best = STANDARD_STRINGS[0];
  for (const item of STANDARD_STRINGS) {
    if (Math.abs(item.midi - midi) < Math.abs(best.midi - midi)) best = item;
  }
  return best.string;
}

export const SING_IT_BACK_NOTES = NOTE_POOL.map((note, index) => {
  const midi = midiFor(note);
  return {
    note,
    name: note.slice(0, 1),
    octave: Number(note.slice(1)),
    number: index + 1,
    midi,
    frequency: freqFor(note),
    calibrationString: nearestCalibrationString(midi)
  };
});

export const SING_IT_BACK_TOTAL = SING_IT_BACK_NOTES.length;
export const SING_IT_BACK_TONE_MS = 3000;
export const SING_IT_BACK_HINT = 'Nice. Try again and hold each note longer.';

export function singResultSentence(kind) {
  if (kind === 'in-tune') return 'In tune.';
  if (kind === 'low') return 'A little low. Sing higher.';
  if (kind === 'high') return 'A little high. Sing lower.';
  return '';
}

export function singCentsSentence(cents) {
  const value = Number(cents);
  if (!Number.isFinite(value)) return '';
  const rounded = Math.round(value);
  if (rounded === 0) return 'You were 0 cents off.';
  const amount = Math.abs(rounded);
  const word = amount === 1 ? 'cent' : 'cents';
  return `You were ${amount} ${word} ${rounded < 0 ? 'low' : 'high'}.`;
}

export function judgeSingPitch(snap) {
  const raw = Number(snap && snap.cents);
  const cents = Number.isFinite(raw) ? Math.round(raw) : 0;
  const inTune = Boolean(snap && snap.inTune) || cents === 0;
  const kind = inTune ? 'in-tune' : cents < 0 ? 'low' : 'high';
  return {
    kind,
    cents,
    line: singResultSentence(kind),
    centsLine: singCentsSentence(cents)
  };
}

export function singSummary(matched, total = SING_IT_BACK_TOTAL) {
  return `You matched ${matched} of ${total} notes.`;
}

export function singMicMessage(error) {
  const name = error && error.name ? error.name : '';
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') {
    return 'The microphone is blocked. Allow the microphone for this page in your browser settings, then tap Sing it again.';
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return 'This device did not find a microphone. Connect one, then tap Sing it again.';
  }
  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return 'Another app is using the microphone. Close it, then tap Sing it again.';
  }
  if (name === 'NotSupportedError') {
    return 'This browser cannot use the microphone. Open LOUD in Safari or Chrome, then try again.';
  }
  return 'The mic did not start. Tap Sing it again.';
}

export function mountSingItBackLink(root) {
  if (!root) return;
  const section = root.querySelector('#sing-pitch');
  if (!section || section.querySelector('[data-sing-it-back-link]')) return;
  const lede = section.querySelector('.sing-lede');
  if (!lede) return;
  const line = document.createElement('p');
  line.className = 'sing-lede';
  const link = document.createElement('a');
  link.className = 'inline-link sib-link';
  link.href = '#/tools/sing-it-back';
  link.setAttribute('data-sing-it-back-link', '');
  link.textContent = 'Sing it back: play a note and sing it back';
  line.appendChild(link);
  lede.insertAdjacentElement('afterend', line);
}
