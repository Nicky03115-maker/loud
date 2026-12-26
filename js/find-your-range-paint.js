import { store } from './store.js';
import { FIND_YOUR_RANGE_NOTES as RANGE_NOTES, findRangeSummary } from './find-your-range.js';
export function createRangePainter(root) {
const q = (name) => root.querySelector(`[data-fyr-${name}]`);
const pageEl = q('page');
const micChipEl = q('mic-chip');
const micTextEl = q('mic-text');
const stepEl = q('step');
const stageEl = q('stage');
const noteEl = q('note');
const askEl = q('ask');
const statusEl = q('status');
const readoutEl = q('readout');
const lineEl = q('line');
const centsEl = q('cents');
const summaryEl = q('summary');
const lowLineEl = q('low-line');
const highLineEl = q('high-line');
const intervalEl = q('interval');
const adviceEl = q('advice');
const keptEl = q('kept');
const lowChipEl = q('low-chip');
const highChipEl = q('high-chip');
const handedNoteEl = q('handed-note');
const playBtn = q('play');
const singBtn = q('sing');
const higherBtn = q('higher');
const lowerBtn = q('lower');
const tryBtn = q('try');
const keepBtn = q('keep');
const finishBtn = q('finish');
const againBtn = q('again');
function setText(el, text) {
if (el) el.textContent = text || '';
}
function applyHanded() {
const left = store.getLeftHanded();
if (pageEl) pageEl.dataset.handed = left ? 'left' : 'right';
setText(handedNoteEl, left
? 'Left-handed view: high notes on the left.'
: 'Right-handed view: low notes on the left.');
}
function paint(state) {
const phase = state.phase;
const note = RANGE_NOTES[state.noteIndex] || RANGE_NOTES[0];
const micState = phase === 'starting' ? 'starting' : (phase === 'listening' ? 'on' : 'off');
if (pageEl) {
pageEl.dataset.fyrPhase = phase;
pageEl.dataset.fyrCurrent = note.note;
pageEl.dataset.fyrIndex = String(state.noteIndex);
pageEl.dataset.fyrMic = micState;
pageEl.dataset.fyrTone = phase === 'playing' ? 'on' : 'off';
pageEl.dataset.fyrResult = phase === 'result' && state.result ? state.result.kind : '';
pageEl.dataset.fyrLow = state.low ? state.low.note : '';
pageEl.dataset.fyrHigh = state.high ? state.high.note : '';
}
if (micChipEl) micChipEl.dataset.state = micState;
setText(micTextEl, micState === 'on' ? 'MIC ON' : micState === 'starting' ? 'STARTING' : 'MIC OFF');
setText(stepEl, phase === 'finished' ? 'Range done' : 'Today\'s range');
setText(noteEl, note.note);
if (noteEl) noteEl.setAttribute('aria-label', `Note ${note.note}`);
setText(statusEl, state.status);
if (state.low && state.high) {
setText(lowChipEl, `Lowest kept: ${state.low.note}`);
setText(highChipEl, `Highest kept: ${state.high.note}`);
setText(keptEl, `Kept today: lowest ${state.low.note}, highest ${state.high.note}.`);
} else {
setText(lowChipEl, 'Lowest kept: none yet');
setText(highChipEl, 'Highest kept: none yet');
setText(keptEl, 'No notes kept yet. Tap Keep this note after In tune.');
}
if (stageEl) stageEl.hidden = phase === 'finished';
if (summaryEl) summaryEl.hidden = phase !== 'finished';
if (readoutEl) readoutEl.hidden = phase !== 'result';
if (phase === 'result' && state.result) {
setText(lineEl, state.result.line);
setText(centsEl, state.result.centsLine);
if (centsEl) centsEl.hidden = !state.result.centsLine;
} else {
setText(lineEl, '');
setText(centsEl, '');
if (centsEl) centsEl.hidden = true;
}
if (phase === 'finished' && state.low && state.high) {
const info = findRangeSummary(state.low, state.high);
setText(lowLineEl, info.lowLine);
setText(highLineEl, info.highLine);
setText(intervalEl, info.intervalLine);
setText(adviceEl, info.adviceLine);
}
let ask = state.played
? 'Tap Play this note again, or tap Sing it and sing along.'
: 'Tap Play this note to hear it. Then tap Sing it and sing along.';
if (phase === 'starting' || phase === 'listening') ask = `Sing ${note.note} and hold it steady.`;
else if (phase === 'result') ask = 'Tap Keep this note if it felt easy, or tap Higher note or Lower note.';
else if (phase === 'finished') ask = 'Your range is ready. Tap Run again to start clean.';
setText(askEl, ask);
if (playBtn) playBtn.hidden = phase === 'finished';
if (singBtn) singBtn.hidden = phase === 'finished';
if (tryBtn) tryBtn.hidden = phase === 'finished';
if (keepBtn) keepBtn.hidden = phase === 'finished';
if (higherBtn) higherBtn.hidden = phase === 'finished';
if (lowerBtn) lowerBtn.hidden = phase === 'finished';
if (finishBtn) finishBtn.hidden = phase === 'finished';
if (againBtn) againBtn.hidden = phase !== 'finished';
if (playBtn) playBtn.disabled = phase === 'starting' || phase === 'listening';
if (singBtn) singBtn.disabled = phase === 'starting' || phase === 'listening';
if (tryBtn) tryBtn.disabled = phase === 'starting';
if (keepBtn) keepBtn.disabled = !(phase === 'result' && state.result && state.result.kind === 'in-tune');
if (higherBtn) higherBtn.disabled = state.noteIndex >= RANGE_NOTES.length - 1;
if (lowerBtn) lowerBtn.disabled = state.noteIndex <= 0;
if (finishBtn) finishBtn.disabled = phase === 'starting';
}
return { paint, applyHanded };
}
