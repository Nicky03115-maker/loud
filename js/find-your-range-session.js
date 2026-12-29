import { FIND_YOUR_RANGE_NOTES as RANGE_NOTES, FIND_YOUR_RANGE_DEFAULT } from './find-your-range.js';
import { createRangeAudio } from './find-your-range-audio.js';
import { createRangePainter } from './find-your-range-paint.js';
import { createRangeVoice } from './find-your-range-voice.js';
export function bindFindYourRange(root) {
let noteIndex = RANGE_NOTES.findIndex((item) => item.note === FIND_YOUR_RANGE_DEFAULT);
if (noteIndex < 0) noteIndex = 0;
const state = {
noteIndex,
phase: 'ready',
result: null,
low: null,
high: null,
played: false,
status: `Tap Play this note to hear ${FIND_YOUR_RANGE_DEFAULT}. Then tap Sing it.`
};
const audio = createRangeAudio(root, RANGE_NOTES);
const painter = createRangePainter(root);
let destroyed = false;
function currentNote() {
return RANGE_NOTES[state.noteIndex] || RANGE_NOTES[0];
}
function paint() {
if (!destroyed) painter.paint(state);
}
const voice = createRangeVoice({ state, audio, paint, currentNote, isDestroyed: () => destroyed });
function moveNote(direction) {
if (destroyed || state.phase === 'finished' || state.phase === 'starting') return;
const next = state.noteIndex + direction;
if (next < 0 || next >= RANGE_NOTES.length) return;
audio.cancel();
state.noteIndex = next;
state.result = null;
state.phase = 'ready';
state.played = false;
state.status = `${direction > 0 ? 'Moved up' : 'Moved down'} to ${currentNote().note}. Tap Play this note or Sing it.`;
paint();
}
function tryAgain() {
if (destroyed || state.phase === 'finished' || state.phase === 'starting') return;
audio.cancel();
state.result = null;
state.phase = 'ready';
state.played = false;
state.status = `Try ${currentNote().note} again. Tap Play this note or Sing it.`;
paint();
}
function keepNote() {
if (destroyed || state.phase !== 'result' || !state.result || state.result.kind !== 'in-tune') return;
const note = currentNote();
if (!state.low || note.midi < state.low.midi) state.low = note;
if (!state.high || note.midi > state.high.midi) state.high = note;
state.status = `Kept ${note.note}. Tap Higher note or Lower note to keep looking, or Finish.`;
paint();
}
function finish() {
if (destroyed || state.phase === 'finished' || state.phase === 'starting') return;
audio.cancel();
if (!state.low && !state.high) {
state.low = currentNote();
state.high = currentNote();
}
state.result = null;
state.phase = 'finished';
state.status = 'Range done. Mic is off.';
paint();
}
function runAgain() {
if (destroyed || state.phase !== 'finished') return;
audio.cancel();
state.noteIndex = Math.max(0, RANGE_NOTES.findIndex((item) => item.note === FIND_YOUR_RANGE_DEFAULT));
state.result = null;
state.low = null;
state.high = null;
state.played = false;
state.phase = 'ready';
state.status = `Tap Play this note to hear ${currentNote().note}. Then tap Sing it.`;
paint();
}
function stopForInterruption() {
if (destroyed) return;
const prior = state.phase;
const active = prior === 'playing' || prior === 'starting' || prior === 'listening';
audio.cancel();
if (!active) return;
state.phase = 'ready';
state.result = null;
state.status = prior === 'playing'
? 'Tone stopped. Tap Play this note when you are ready.'
: 'Mic is off. Tap Sing it when you are ready.';
paint();
}
function onClick(event) {
const target = event.target;
if (!target || typeof target.closest !== 'function') return;
const button = target.closest('[data-fyr-play], [data-fyr-sing], [data-fyr-try], [data-fyr-keep], [data-fyr-higher], [data-fyr-lower], [data-fyr-finish], [data-fyr-again]');
if (!button || !root.contains(button)) return;
if (button.hasAttribute('data-fyr-play')) voice.playNote();
else if (button.hasAttribute('data-fyr-sing')) voice.startSinging();
else if (button.hasAttribute('data-fyr-try')) tryAgain();
else if (button.hasAttribute('data-fyr-keep')) keepNote();
else if (button.hasAttribute('data-fyr-higher')) moveNote(1);
else if (button.hasAttribute('data-fyr-lower')) moveNote(-1);
else if (button.hasAttribute('data-fyr-finish')) finish();
else if (button.hasAttribute('data-fyr-again')) runAgain();
}
function onVisibility() {
if (document.hidden || document.visibilityState === 'hidden') stopForInterruption();
}
function onPageLeave() {
stopForInterruption();
}
root.addEventListener('click', onClick);
window.addEventListener('loud:left-handed', painter.applyHanded);
window.addEventListener('hashchange', onPageLeave);
window.addEventListener('pagehide', onPageLeave);
window.addEventListener('beforeunload', onPageLeave);
document.addEventListener('visibilitychange', onVisibility);
painter.applyHanded();
paint();
return function cleanupFindYourRange() {
destroyed = true;
audio.destroy();
root.removeEventListener('click', onClick);
window.removeEventListener('loud:left-handed', painter.applyHanded);
window.removeEventListener('hashchange', onPageLeave);
window.removeEventListener('pagehide', onPageLeave);
window.removeEventListener('beforeunload', onPageLeave);
document.removeEventListener('visibilitychange', onVisibility);
};
}
