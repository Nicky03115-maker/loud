// Find your range helpers: natural-note ladder from C2 to C6, plain result
// lines, plain interval words and one link into the Sing page. No storage.
// Reuses the singing note maths and the existing cents and mic messages.

import { freqFor, midiFor } from './sing-engine.js';
import { STANDARD_STRINGS } from './tuner-engine.js';
import { singCentsSentence, singMicMessage } from './sing-it-back.js';

const LETTERS = [['C', 0], ['D', 2], ['E', 4], ['F', 5], ['G', 7], ['A', 9], ['B', 11]];

function nearestCalibrationString(midi) {
  let best = STANDARD_STRINGS[0];
  for (const item of STANDARD_STRINGS) {
    if (Math.abs(item.midi - midi) < Math.abs(best.midi - midi)) best = item;
  }
  return best.string;
}

export const FIND_YOUR_RANGE_NOTES = [];
for (let octave = 2; octave <= 6; octave += 1) {
  for (const [name, pc] of LETTERS) {
    if (octave === 6 && name !== 'C') break;
    const note = `${name}${octave}`;
    const midi = midiFor(note);
    FIND_YOUR_RANGE_NOTES.push({
      note,
      name,
      octave,
      number: FIND_YOUR_RANGE_NOTES.length + 1,
      midi,
      frequency: freqFor(note),
      calibrationString: nearestCalibrationString(midi)
    });
  }
}

export const FIND_YOUR_RANGE_DEFAULT = 'A2';
export const FIND_YOUR_RANGE_TONE_MS = 3000;
export const FIND_YOUR_RANGE_ANSWER = {
  'in-tune': 'In tune.',
  low: 'A little low. Try the same note again.',
  high: 'A little high. Try the same note again.'
};

export function findRangeNote(noteName) {
  return FIND_YOUR_RANGE_NOTES.find((item) => item.note === noteName) || null;
}

export function judgeRangePitch(snap) {
  const raw = Number(snap && snap.cents);
  const cents = Number.isFinite(raw) ? Math.round(raw) : 0;
  const inTune = Boolean(snap && snap.inTune) || cents === 0;
  const kind = inTune ? 'in-tune' : cents < 0 ? 'low' : 'high';
  return {
    kind,
    cents,
    line: FIND_YOUR_RANGE_ANSWER[kind],
    centsLine: singCentsSentence(cents)
  };
}

const ORDINALS = ['', 'a 2nd', 'a 2nd', 'a 3rd', 'a 3rd', 'a 4th', 'a tritone', 'a 5th', 'a 6th', 'a 6th', 'a 7th', 'a 7th'];

export function rangeIntervalWords(low, high) {
  const lowNote = low && low.note ? low : findRangeNote(String(low || ''));
  const highNote = high && high.note ? high : findRangeNote(String(high || ''));
  if (!lowNote || !highNote) return '';
  const diff = Math.max(0, highNote.midi - lowNote.midi);
  if (diff === 0) return 'That is about the same note.';
  const octaves = Math.floor(diff / 12);
  const rest = diff % 12;
  const parts = [];
  if (octaves) parts.push(`${octaves} ${octaves === 1 ? 'octave' : 'octaves'}`);
  if (rest) parts.push(ORDINALS[rest]);
  return `That is about ${parts.join(' and ')}.`;
}

export function findRangeSummary(low, high) {
  const lowNote = low && low.note ? low : findRangeNote(String(low || ''));
  const highNote = high && high.note ? high : findRangeNote(String(high || ''));
  if (!lowNote || !highNote) return null;
  return {
    lowLine: `Your lowest note today: ${lowNote.note}`,
    highLine: `Your highest note today: ${highNote.note}`,
    intervalLine: rangeIntervalWords(lowNote, highNote),
    adviceLine: `Songs that sit between ${lowNote.note} and ${highNote.note} will feel easy to sing.`
  };
}

export { singCentsSentence, singMicMessage };

export function mountFindYourRangeLink(root) {
  if (!root) return;
  const section = root.querySelector('#sing-pitch');
  if (!section || section.querySelector('[data-find-your-range-link]')) return;
  const singLink = section.querySelector('[data-sing-it-back-link]');
  if (!singLink) return;
  const line = document.createElement('p');
  line.className = 'sing-lede';
  const link = document.createElement('a');
  link.className = 'inline-link fyr-link';
  link.href = '#/tools/find-your-range';
  link.setAttribute('data-find-your-range-link', '');
  link.textContent = 'Find your range: find the notes you can sing today';
  line.appendChild(link);
  const holder = singLink.closest('.sing-lede') || singLink;
  holder.insertAdjacentElement('afterend', line);
}
