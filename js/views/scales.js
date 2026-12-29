// Scale Trainer page (#/learn/scales, #/scales): three scales in A for small hands.
// Shows a vertical neck with string columns and frets 0 to 12, tap-to-name notes,
// a left-handed flip (string 6 low E moves to the right), and a fixed-pitch play-along
// with a four-beat count-in. Saves only the shared tempo in loud.metronome.v1 and the
// shared left-handed setting through store.setLeftHanded.

import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { playClick } from '../metronome.js';
import {
  MAX_SCALE_FRET,
  SCALE_TRAINER_BPM,
  SCALE_TRAINER_COUNT_IN,
  SCALE_TRAINER_ROOT,
  SCALE_TRAINER_SCALES,
  clampScaleTrainerBpm,
  rootNote,
  scaleById,
  scaleNoteNames,
  scalePath,
  scaleRows,
  scaleTrainerById
} from '../scales.js';

const ROOT = SCALE_TRAINER_ROOT;
const DEFAULT_SCALE = 'minor-pentatonic';
const FRETS = Array.from({ length: MAX_SCALE_FRET + 1 }, (_, fret) => fret);

function handedHint(leftHanded) {
  return leftHanded
    ? 'Left-handed view: string 6 (low E) is on the right.'
    : 'Right-handed view: string 6 (low E) is on the left.';
}

function scaleButtonsMarkup(selectedId) {
  return SCALE_TRAINER_SCALES.map((item) => {
    const on = item.id === selectedId;
    const notes = scaleNoteNames(ROOT, item.id).join(' ');
    return `<button type="button" class="scale-scale-btn${on ? ' is-active' : ''}" data-scale-mode="${esc(item.id)}" aria-pressed="${on ? 'true' : 'false'}">
        <strong>${esc(item.name)}</strong>
        <span>${esc(notes)}</span>
      </button>`;
  }).join('');
}

function countDotsMarkup() {
  return Array.from({ length: SCALE_TRAINER_COUNT_IN }, (_, index) => (
    `<span class="scale-countin-dot" data-scale-count-dot="${index + 1}" aria-hidden="true">${index + 1}</span>`
  )).join('');
}

function boardMarkup(scaleId, leftHanded, selected, activeNote) {
  const item = scaleTrainerById(scaleId);
  const rows = scaleRows(ROOT, scaleId, leftHanded);
  const handed = leftHanded ? 'left' : 'right';
  const orderCopy = leftHanded
    ? 'string 6 (low E) is on the right'
    : 'string 6 (low E) is on the left';
  const label = `${item.name} scale on the neck, frets 0 to 12. ${leftHanded ? 'Left-handed' : 'Right-handed'} view, ${orderCopy}. Tap a lit note to see its name.`;

  const headRow = `<div class="scale-neck-row scale-string-head-row" aria-hidden="true">
      <span class="scale-rail-head"></span>
      ${rows.map((row) => `<span class="scale-string-head" data-scale-string-head="${row.number}"><b>${row.number}</b><small>${esc(row.openName)}</small></span>`).join('')}
    </div>`;

  const fretRows = FRETS.map((fret) => {
    const cells = rows.map((row) => {
      const cell = row.cells[fret];
      if (!cell || !cell.inScale) {
        return `<span class="scale-cell scale-cell-empty" data-scale-empty data-string="${row.number}" data-fret="${fret}" aria-hidden="true"><span class="scale-off-dot"></span></span>`;
      }
      const isSelected = Boolean(selected && selected.string === row.number && selected.fret === fret);
      const isActive = Boolean(activeNote && activeNote.string === row.number && activeNote.fret === fret);
      const place = fret === 0 ? 'open' : `fret ${fret}`;
      const aria = `String ${row.number}, ${place}: ${cell.note}${cell.isRoot ? ', root note' : ''}`;
      return `<button type="button" class="scale-cell scale-note${cell.isRoot ? ' is-root' : ''}${isSelected ? ' is-selected' : ''}${isActive ? ' is-active' : ''}" data-scale-note data-string="${row.number}" data-fret="${fret}" data-note="${esc(cell.note)}" data-root="${cell.isRoot ? 'true' : 'false'}" aria-pressed="${isSelected ? 'true' : 'false'}" aria-label="${esc(aria)}"><span class="scale-dot" aria-hidden="true"></span></button>`;
    }).join('');
    return `<div class="scale-neck-row scale-fret-row" data-scale-fret-row="${fret}">
        <span class="scale-fret-num" data-scale-fret-num="${fret}" aria-hidden="true">${fret}</span>
        ${cells}
      </div>`;
  }).join('');

  return `<div class="scale-neck" style="--scale-cols:6" data-scale-board data-handed="${handed}" data-root="${esc(ROOT)}" data-scale="${esc(scaleId)}" role="group" aria-label="${esc(label)}">
      ${headRow}
      ${fretRows}
    </div>`;
}

export function renderScales(view) {
  let scaleId = DEFAULT_SCALE;
  let leftHanded = store.getLeftHanded();
  let bpm = clampScaleTrainerBpm(store.getMetronomeBpm());
  let selected = null;
  let activeNote = null;
  let playing = false;
  let phase = 'idle';
  let ctx = null;
  let schedulerId = 0;
  let fallbackTimer = 0;
  let runToken = 0;
  let nextTime = 0;
  let countBeat = 1;
  let seqIndex = 0;
  const visualTimers = new Set();

  const initialItem = scaleTrainerById(scaleId);
  const initialNotes = scaleNoteNames(ROOT, scaleId);
  const initialScale = scaleById(scaleId);

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('grid')} 3 scales in A</span>`)}
    <div class="scale-page" data-scale-trainer-page>
      <header class="page-head scale-head">
        <p class="eyebrow">Scale Trainer · Small hands</p>
        <h1 class="page-title">Find the <span class="hero-hot">notes.</span></h1>
        <p class="page-lede">Three scales in A. See where each note sits on the neck. Tap a lit note to see its name. Then play up and down with a steady click.</p>
      </header>

      <section class="sheet scale-card scale-pick-card" aria-labelledby="scale-picker-title">
        <div class="section-head scale-section-head">
          <div>
            <p class="eyebrow">Step 1 · Pick a scale</p>
            <h2 id="scale-picker-title">Three scales in A</h2>
          </div>
          <span class="tag tag-ghost">Standard tuning</span>
        </div>
        <p class="section-copy">All three scales start in A. The open strings help small hands.</p>
        <div class="scale-mode-grid" role="group" aria-label="Scale" data-scale-modes>
          ${scaleButtonsMarkup(scaleId)}
        </div>
        <label class="switch-row scale-lefty-row" for="scale-lefty-switch">
          <span class="switch-copy">
            <span class="switch-title">Left-handed view</span>
            <span class="switch-sub">Flip the neck so string 6 (low E) sits on the right.</span>
          </span>
          <input id="scale-lefty-switch" type="checkbox" role="switch" data-scale-lefty aria-label="Left-handed view"${leftHanded ? ' checked' : ''}>
          <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
        </label>
        <p class="scale-handed-note" data-scale-handed-note>${esc(handedHint(leftHanded))}</p>
      </section>

      <section class="sheet scale-card scale-board-card" data-scale-trainer-stage data-scale="${esc(scaleId)}" aria-labelledby="scale-board-title">
        <div class="section-head scale-section-head">
          <div>
            <p class="eyebrow">Step 2 · The neck</p>
            <h2 id="scale-board-title" data-scale-title>${esc(initialItem.name)}</h2>
          </div>
          <span class="tag tag-yellow" data-scale-count>${initialNotes.length} notes</span>
        </div>
        <p class="scale-notes" data-scale-notes aria-live="polite">Notes: ${esc(initialNotes.join(' '))}</p>
        <p class="scale-formula" data-scale-formula>Scale steps: ${esc(initialScale.formula)}</p>
        <div class="scale-legend" aria-hidden="true">
          <span><i class="scale-swatch is-root"></i>Root note</span>
          <span><i class="scale-swatch"></i>Scale note</span>
          <span><i class="scale-swatch is-off"></i>Not in scale</span>
        </div>
        <p class="scale-note-readout" data-scale-note-readout role="status" aria-live="polite">Tap any lit note to see its note name.</p>
        <div class="scale-neck-wrap" data-scale-board-wrap>
          ${boardMarkup(scaleId, leftHanded, selected, activeNote)}
        </div>
        <div class="scale-tip-box">
          <p class="scale-tip-label">Tip</p>
          <p class="scale-tip" data-scale-tip>Use one finger per fret. Do not press harder than you need.</p>
        </div>
      </section>

      <section class="sheet scale-card scale-play-card" data-scale-play data-phase="idle" data-bpm="${bpm}" data-scale="${esc(scaleId)}" aria-labelledby="scale-play-title">
        <div class="section-head scale-section-head">
          <div>
            <p class="eyebrow">Step 3 · Play along</p>
            <h2 id="scale-play-title">Up, then back down</h2>
          </div>
          <span class="tag tag-ghost" data-scale-play-tempo>${bpm} BPM</span>
        </div>
        <div class="scale-play-board">
          <div class="scale-countin" data-scale-countin>
            <span class="scale-countin-label">Count in</span>
            <span class="scale-countin-dots" data-scale-countin-dots>${countDotsMarkup()}</span>
          </div>
          <p class="scale-status" data-scale-status role="status" aria-live="polite">Ready. Tap Start.</p>
        </div>
        <div class="scale-actions">
          <button type="button" class="btn btn-primary scale-start" data-scale-start aria-label="Start the scale play-along">Start</button>
          <button type="button" class="btn btn-secondary scale-stop" data-scale-stop aria-label="Stop the scale play-along" aria-disabled="true">Stop</button>
        </div>
        <div class="scale-controls">
          <div class="scale-tempo">
            <span class="eyebrow">Tempo</span>
            <div class="scale-tempo-row">
              <button type="button" class="scale-step-btn" data-scale-minus aria-label="Slower, 5 BPM less">−</button>
              <span class="scale-bpm-readout" role="status" aria-live="polite"><strong data-scale-bpm>${bpm}</strong> BPM</span>
              <button type="button" class="scale-step-btn" data-scale-plus aria-label="Faster, 5 BPM more">+</button>
            </div>
            <label class="scale-speed">
              <input class="range" type="range" min="${SCALE_TRAINER_BPM.min}" max="${SCALE_TRAINER_BPM.max}" step="${SCALE_TRAINER_BPM.step}" value="${bpm}" data-scale-speed aria-label="Tempo, ${SCALE_TRAINER_BPM.min} to ${SCALE_TRAINER_BPM.max} beats per minute">
              <span class="range-ends" aria-hidden="true"><span>${SCALE_TRAINER_BPM.min} · Slow</span><span>${SCALE_TRAINER_BPM.max} · Fast</span></span>
            </label>
          </div>
        </div>
        <p class="fineprint scale-hint" data-scale-hint></p>
      </section>
    </div>`;

  const modeGroup = view.querySelector('[data-scale-modes]');
  const modeButtons = Array.from(view.querySelectorAll('[data-scale-mode]'));
  const leftyInput = view.querySelector('[data-scale-lefty]');
  const handedNoteEl = view.querySelector('[data-scale-handed-note]');
  const boardCard = view.querySelector('[data-scale-trainer-stage]');
  const boardWrap = view.querySelector('[data-scale-board-wrap]');
  const titleEl = view.querySelector('[data-scale-title]');
  const notesEl = view.querySelector('[data-scale-notes]');
  const formulaEl = view.querySelector('[data-scale-formula]');
  const countEl = view.querySelector('[data-scale-count]');
  const readoutEl = view.querySelector('[data-scale-note-readout]');
  const playStage = view.querySelector('[data-scale-play]');
  const countWrap = view.querySelector('[data-scale-countin]');
  const countDots = Array.from(view.querySelectorAll('[data-scale-count-dot]'));
  const statusEl = view.querySelector('[data-scale-status]');
  const tempoTagEl = view.querySelector('[data-scale-play-tempo]');
  const startBtn = view.querySelector('[data-scale-start]');
  const stopBtn = view.querySelector('[data-scale-stop]');
  const speedInput = view.querySelector('[data-scale-speed]');
  const bpmEl = view.querySelector('[data-scale-bpm]');
  const minusBtn = view.querySelector('[data-scale-minus]');
  const plusBtn = view.querySelector('[data-scale-plus]');
  const hintEl = view.querySelector('[data-scale-hint]');

  function currentPath() {
    return scalePath(scaleId);
  }

  function buildSequence() {
    const path = currentPath();
    const seq = [];
    for (let i = 0; i < path.length; i += 1) seq.push({ leg: 'up', idx: i, note: path[i] });
    for (let i = path.length - 2; i >= 0; i -= 1) seq.push({ leg: 'down', idx: i, note: path[i] });
    return seq;
  }

  function saveTempo() {
    store.setMetronomeBpm(bpm);
  }

  function updateHint() {
    hintEl.textContent = store.getSoundOn()
      ? 'The click uses the fixed-pitch metronome click. Its pitch stays the same at every speed.'
      : 'Sound is off in Me. The notes still light up on the beat.';
  }

  function paintControlState() {
    playStage.dataset.phase = playing ? (phase === 'countin' ? 'countin' : 'playing') : 'idle';
    startBtn.setAttribute('aria-disabled', playing ? 'true' : 'false');
    stopBtn.setAttribute('aria-disabled', playing ? 'false' : 'true');
    startBtn.classList.toggle('is-running', playing);
    stopBtn.classList.toggle('is-ready', playing);
  }

  function clearActiveNote() {
    activeNote = null;
    boardWrap.querySelectorAll('.scale-note.is-active').forEach((el) => el.classList.remove('is-active'));
    delete playStage.dataset.activeNote;
    delete playStage.dataset.activeString;
    delete playStage.dataset.activeFret;
    delete playStage.dataset.activeLeg;
    delete playStage.dataset.activeNoteNumber;
  }

  function clearCountIn() {
    countDots.forEach((dot) => dot.classList.remove('is-active'));
    delete playStage.dataset.countinBeat;
  }

  function paintCountIn(beat) {
    countDots.forEach((dot) => {
      dot.classList.toggle('is-active', Number(dot.dataset.scaleCountDot) === beat);
    });
    playStage.dataset.countinBeat = String(beat);
    playStage.dataset.phase = 'countin';
    statusEl.textContent = `Count in, beat ${beat}`;
  }

  function paintPlayStep(index) {
    const sequence = buildSequence();
    const entry = sequence[index];
    if (!entry) return;
    const total = currentPath().length;
    boardWrap.querySelectorAll('.scale-note.is-active').forEach((el) => el.classList.remove('is-active'));
    const btn = boardWrap.querySelector(`[data-scale-note][data-string="${entry.note.string}"][data-fret="${entry.note.fret}"]`);
    if (btn) btn.classList.add('is-active');
    activeNote = { ...entry.note, leg: entry.leg, idx: entry.idx };
    playStage.dataset.phase = 'playing';
    playStage.dataset.activeNote = entry.note.note;
    playStage.dataset.activeString = String(entry.note.string);
    playStage.dataset.activeFret = String(entry.note.fret);
    playStage.dataset.activeLeg = entry.leg;
    playStage.dataset.activeNoteNumber = String(entry.idx + 1);
    statusEl.textContent = `${entry.leg === 'up' ? 'Up' : 'Down'}, note ${entry.idx + 1} of ${total}`;
  }

  function setBpm(value, persist = true) {
    bpm = clampScaleTrainerBpm(value);
    speedInput.value = String(bpm);
    const span = SCALE_TRAINER_BPM.max - SCALE_TRAINER_BPM.min;
    const fill = ((bpm - SCALE_TRAINER_BPM.min) / span) * 100;
    speedInput.style.setProperty('--fill', `${fill}%`);
    speedInput.setAttribute('aria-valuetext', `${bpm} beats per minute`);
    bpmEl.textContent = String(bpm);
    playStage.dataset.bpm = String(bpm);
    tempoTagEl.textContent = `${bpm} BPM`;
    if (persist) saveTempo();
  }

  function renderScale(keepSelection = false) {
    const item = scaleTrainerById(scaleId);
    const scale = scaleById(scaleId);
    const notes = scaleNoteNames(ROOT, scaleId);
    if (!keepSelection) selected = null;
    modeButtons.forEach((button) => {
      const on = button.dataset.scaleMode === scaleId;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    titleEl.textContent = item.name;
    notesEl.textContent = `Notes: ${notes.join(' ')}`;
    formulaEl.textContent = `Scale steps: ${scale.formula}`;
    countEl.textContent = `${notes.length} notes`;
    boardCard.dataset.scale = scaleId;
    playStage.dataset.scale = scaleId;
    boardWrap.innerHTML = boardMarkup(scaleId, leftHanded, selected, activeNote);
    if (!keepSelection) readoutEl.textContent = 'Tap any lit note to see its note name.';
  }

  function paintLeftHanded(next) {
    leftHanded = Boolean(next);
    if (leftyInput) leftyInput.checked = leftHanded;
    if (handedNoteEl) handedNoteEl.textContent = handedHint(leftHanded);
    boardWrap.innerHTML = boardMarkup(scaleId, leftHanded, selected, activeNote);
  }

  function scheduleVisual(fn, when, token) {
    if (!ctx) return;
    const delay = Math.max(0, (when - ctx.currentTime) * 1000);
    const id = window.setTimeout(() => {
      visualTimers.delete(id);
      if (playing && token === runToken) fn();
    }, delay);
    visualTimers.add(id);
  }

  function finishPlayback(token) {
    if (!playing || token !== runToken) return;
    stopPlayback('Done. Tap Start to play again.');
  }

  function scheduleAudio(token) {
    if (!playing || !ctx || token !== runToken) return;
    const horizon = ctx.currentTime + 0.14;
    let guard = 0;
    while (nextTime < horizon && guard < 64) {
      guard += 1;
      if (phase === 'countin') {
        const beat = countBeat;
        const when = nextTime;
        if (store.getSoundOn()) playClick(ctx, when, beat === 1);
        scheduleVisual(() => paintCountIn(beat), when, token);
        countBeat += 1;
        if (countBeat > SCALE_TRAINER_COUNT_IN) {
          phase = 'play';
          seqIndex = 0;
        }
        nextTime += 60 / bpm;
      } else if (phase === 'finishing') {
        const when = nextTime;
        scheduleVisual(() => finishPlayback(token), when, token);
        return;
      } else {
        const sequence = buildSequence();
        if (seqIndex >= sequence.length) {
          phase = 'finishing';
          nextTime += 60 / bpm;
          continue;
        }
        const index = seqIndex;
        const when = nextTime;
        if (store.getSoundOn()) playClick(ctx, when, index === 0);
        scheduleVisual(() => paintPlayStep(index), when, token);
        seqIndex += 1;
        if (seqIndex >= sequence.length) phase = 'finishing';
        nextTime += 60 / bpm;
      }
    }
    schedulerId = window.setTimeout(() => scheduleAudio(token), 25);
  }

  function startFallback(token) {
    const step = () => {
      if (!playing || token !== runToken) return;
      let delay = 60000 / bpm;
      if (phase === 'countin') {
        const beat = countBeat;
        paintCountIn(beat);
        countBeat += 1;
        if (countBeat > SCALE_TRAINER_COUNT_IN) {
          phase = 'play';
          seqIndex = 0;
        }
      } else if (phase === 'finishing') {
        finishPlayback(token);
        return;
      } else {
        const sequence = buildSequence();
        if (seqIndex >= sequence.length) {
          phase = 'finishing';
        } else {
          const index = seqIndex;
          paintPlayStep(index);
          seqIndex += 1;
          if (seqIndex >= sequence.length) phase = 'finishing';
        }
      }
      fallbackTimer = window.setTimeout(step, delay);
    };
    fallbackTimer = window.setTimeout(step, 20);
  }

  async function start() {
    if (playing) return;
    const token = ++runToken;
    playing = true;
    phase = 'countin';
    countBeat = 1;
    seqIndex = 0;
    clearActiveNote();
    clearCountIn();
    paintControlState();
    playStage.dataset.phase = 'countin';
    statusEl.textContent = 'Count in, beat 1';

    if (!ctx) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (AudioCtor) {
        try { ctx = new AudioCtor(); } catch { ctx = null; }
      }
    }
    const audio = ctx;
    if (!audio) {
      startFallback(token);
      return;
    }
    try {
      await audio.resume();
    } catch {
      // Some browsers wait for the first tap. The scheduler still tries.
    }
    if (!playing || token !== runToken) return;
    if (audio.state !== 'running') {
      startFallback(token);
      return;
    }
    nextTime = audio.currentTime + 0.05;
    scheduleAudio(token);
  }

  function stopPlayback(message) {
    runToken += 1;
    playing = false;
    phase = 'idle';
    countBeat = 1;
    seqIndex = 0;
    window.clearTimeout(schedulerId);
    schedulerId = 0;
    window.clearTimeout(fallbackTimer);
    fallbackTimer = 0;
    visualTimers.forEach((id) => window.clearTimeout(id));
    visualTimers.clear();
    if (ctx) {
      const old = ctx;
      ctx = null;
      if (typeof old.close === 'function') old.close().catch(() => {});
    }
    clearActiveNote();
    clearCountIn();
    paintControlState();
    playStage.dataset.phase = 'idle';
    statusEl.textContent = message || 'Stopped. Tap Start to try again.';
  }

  function onStart() {
    if (playing) return;
    start();
  }

  function onStop() {
    if (!playing) {
      statusEl.textContent = 'Stopped. Tap Start to try again.';
      return;
    }
    stopPlayback('Stopped. Tap Start to try again.');
  }

  function onModeClick(event) {
    const button = event.target && event.target.closest ? event.target.closest('[data-scale-mode]') : null;
    if (!button || !modeGroup.contains(button)) return;
    const nextId = button.dataset.scaleMode;
    if (!SCALE_TRAINER_SCALES.some((item) => item.id === nextId) || nextId === scaleId) return;
    if (playing) stopPlayback('Stopped. Tap Start to try again.');
    scaleId = nextId;
    renderScale(false);
  }

  function onBoardClick(event) {
    const button = event.target && event.target.closest ? event.target.closest('[data-scale-note]') : null;
    if (!button || !boardWrap.contains(button)) return;
    const stringNumber = Number(button.dataset.string);
    const fret = Number(button.dataset.fret);
    const noteName = button.dataset.note || '';
    const isRoot = button.dataset.root === 'true';
    selected = { string: stringNumber, fret, note: noteName, isRoot };
    boardWrap.querySelectorAll('[data-scale-note]').forEach((el) => {
      const on = el === button;
      el.classList.toggle('is-selected', on);
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const place = fret === 0 ? 'open' : `fret ${fret}`;
    readoutEl.textContent = `String ${stringNumber}, ${place}: ${noteName}${isRoot ? ' (root note)' : ''}.`;
  }

  function onLeftHandedChange(event) {
    const next = event && event.detail && typeof event.detail.leftHanded === 'boolean'
      ? event.detail.leftHanded
      : store.getLeftHanded();
    paintLeftHanded(next);
  }

  function onLeftyInput() {
    const next = Boolean(leftyInput.checked);
    store.setLeftHanded(next);
    paintLeftHanded(next);
  }

  function onSpeed() {
    setBpm(speedInput.value, true);
  }

  function onMinus() {
    setBpm(bpm - SCALE_TRAINER_BPM.step, true);
  }

  function onPlus() {
    setBpm(bpm + SCALE_TRAINER_BPM.step, true);
  }

  modeGroup.addEventListener('click', onModeClick);
  boardWrap.addEventListener('click', onBoardClick);
  leftyInput.addEventListener('change', onLeftyInput);
  window.addEventListener('loud:left-handed', onLeftHandedChange);
  startBtn.addEventListener('click', onStart);
  stopBtn.addEventListener('click', onStop);
  speedInput.addEventListener('input', onSpeed);
  speedInput.addEventListener('change', onSpeed);
  minusBtn.addEventListener('click', onMinus);
  plusBtn.addEventListener('click', onPlus);

  setBpm(bpm, false);
  renderScale(false);
  updateHint();
  paintControlState();

  return () => {
    stopPlayback('Stopped.');
    modeGroup.removeEventListener('click', onModeClick);
    boardWrap.removeEventListener('click', onBoardClick);
    leftyInput.removeEventListener('change', onLeftyInput);
    window.removeEventListener('loud:left-handed', onLeftHandedChange);
    startBtn.removeEventListener('click', onStart);
    stopBtn.removeEventListener('click', onStop);
    speedInput.removeEventListener('input', onSpeed);
    speedInput.removeEventListener('change', onSpeed);
    minusBtn.removeEventListener('click', onMinus);
    plusBtn.removeEventListener('click', onPlus);
  };
}
