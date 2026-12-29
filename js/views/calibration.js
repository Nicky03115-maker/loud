// Calibration screens: tuner and chords, each with Auto (listen) and Manual
// (numbers) modes. Everything saves on this phone.

import {
  store, CHORD_CALIBRATION_DEFAULTS,
  TUNER_IN_TUNE_DEFAULT, TUNER_IN_TUNE_MIN, TUNER_IN_TUNE_MAX
} from '../store.js';
import { esc, detailTopbar } from '../ui.js';
import { icon } from '../icons.js';
import { showToast } from '../toast.js';
import { CHORD_LIBRARY } from '../chord-library.js';
import { GUIDED_STRINGS, detectPitch, frequencyToNote, nearestOpenString } from '../tuner-engine.js';
import { detectPolyphonic, learnedChordFromNotes } from '../listen-engine.js';
import { ensureMicIntro, startMic, micErrorMessage, bufferRms } from '../mic.js';

const TUNER_LISTEN_MS = 1800;
const CHORD_LISTEN_MS = 2000;
const TUNER_AUTO_STRINGS = GUIDED_STRINGS.map((item) => ({
  ...item,
  label: item.number === 1 ? 'e' : item.name,
  plain: item.number === 1 ? 'thin high E' : item.number === 6 ? 'low E' : item.name
}));

const CAL_STRINGS = [
  { number: 6, label: 'E', name: 'low E' },
  { number: 5, label: 'A', name: 'A' },
  { number: 4, label: 'D', name: 'D' },
  { number: 3, label: 'G', name: 'G' },
  { number: 2, label: 'B', name: 'B' },
  { number: 1, label: 'e', name: 'thin high E' }
];

const MAIN_CHORDS = ['Em', 'C', 'Am', 'G', 'D', 'A', 'E', 'F'];
const MAIN_CHORD_LABELS = { F: 'F (easy F)' };
const CHORD_INFO = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));
const ALL_CHORD_NAMES = CHORD_LIBRARY.map((chord) => chord.name);

const CHORD_TIPS = {
  Em: 'Strum all 6 strings.',
  C: 'Strum the 5 thinnest strings.',
  Am: 'Strum the 5 thinnest strings.',
  G: 'Strum all 6 strings.',
  D: 'Strum the 4 thinnest strings.',
  A: 'Strum the 5 thinnest strings.',
  E: 'Strum all 6 strings.',
  F: 'Use your easy F shape. Strum the D, G and B strings.'
};

function formatCents(value) {
  return value > 0 ? `+${value}` : String(value);
}

function chordInfo(name) {
  return CHORD_INFO.get(name) || { name, full: name };
}

function chordLabel(name) {
  return MAIN_CHORD_LABELS[name] || name;
}

function chordTip(name) {
  return CHORD_TIPS[name] || 'Strum the chord and let it ring.';
}

function firstUnsavedTunerString() {
  const found = TUNER_AUTO_STRINGS.find((item) => store.getTunerOffset(item.number) === 0 && !store.isTunerAutoSaved(item.number));
  return found ? found.number : 1;
}

function tunerSavedCount() {
  return TUNER_AUTO_STRINGS.filter((item) => store.getTunerOffset(item.number) !== 0 || store.isTunerAutoSaved(item.number)).length;
}

function chordLearnedCount() {
  return Object.values(store.getAllChordCalibrations()).filter((entry) => entry.auto).length;
}

function modeSwitchMarkup(mode) {
  return `
    <div class="cal-mode" role="group" aria-label="Calibration mode">
      <button type="button" class="cal-mode-btn${mode === 'auto' ? ' is-active' : ''}" data-cal-mode="auto" aria-pressed="${mode === 'auto' ? 'true' : 'false'}">
        <strong>Auto</strong>
        <small>Let the app listen</small>
      </button>
      <button type="button" class="cal-mode-btn${mode === 'manual' ? ' is-active' : ''}" data-cal-mode="manual" aria-pressed="${mode === 'manual' ? 'true' : 'false'}">
        <strong>Manual</strong>
        <small>Set numbers by hand</small>
      </button>
    </div>`;
}

function paintModeButtons(view, mode) {
  view.querySelectorAll('[data-cal-mode]').forEach((button) => {
    const on = button.dataset.calMode === mode;
    button.classList.toggle('is-active', on);
    button.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}

// ---------------------------------------------------------------------------
// Calibration hub
// ---------------------------------------------------------------------------

export function renderCalibrationHub(view) {
  const tunerSet = tunerSavedCount();
  const learned = chordLearnedCount();
  view.innerHTML = `
    ${detailTopbar('#/me', 'Me', '<span class="top-chip"><span class="top-chip-dot" aria-hidden="true"></span>Saved on this phone</span>')}
    <header class="page-head cal-page-head">
      <p class="eyebrow">Calibration</p>
      <h1 class="page-title">Calibration</h1>
      <p class="page-lede">Teach LOUD how your guitar sounds, or set the numbers by hand. Both screens have Auto and Manual modes.</p>
    </header>

    <section class="sheet cal-hub-card">
      <span class="cal-hub-icon" aria-hidden="true">${icon('wave')}</span>
      <div class="cal-hub-body">
        <p class="eyebrow">Tuner</p>
        <h2>Tuner calibration</h2>
        <p>${tunerSet ? `${tunerSet} of 6 strings set.` : 'All six strings use the default tuning.'} Auto listens to each string. Manual sets cents by hand.</p>
        <a class="btn btn-primary btn-block" href="#/me/calibration/tuner">Open tuner ${icon('arrowRight')}</a>
      </div>
    </section>

    <section class="sheet cal-hub-card">
      <span class="cal-hub-icon" aria-hidden="true">${icon('grid')}</span>
      <div class="cal-hub-body">
        <p class="eyebrow">Chords</p>
        <h2>Chord calibration</h2>
        <p>${learned ? `${learned} ${learned === 1 ? 'chord' : 'chords'} learned.` : 'All chords use the normal listening.'} Auto learns your chord sound. Manual sets tolerance and cents shift.</p>
        <a class="btn btn-primary btn-block" href="#/me/calibration/chords">Open chords ${icon('arrowRight')}</a>
      </div>
    </section>

    <p class="fineprint">Saved on this phone. Calibration changes the tuner and chord listening right away.</p>`;
}

// ---------------------------------------------------------------------------
// Tuner calibration
// ---------------------------------------------------------------------------

export function renderTunerCalibration(view) {
  let mode = 'auto';
  let selected = firstUnsavedTunerString();
  let finished = false;
  let listening = false;
  let mic = null;
  let timer = 0;
  let disposed = false;
  let result = null;
  let listenStart = 0;
  let frames = [];
  let wrongHeard = null;
  let maxRms = 0;

  view.innerHTML = `
    ${detailTopbar('#/me/calibration', 'Calibration', '<span class="top-chip"><span class="top-chip-dot" aria-hidden="true"></span>Tuner</span>')}
    <header class="page-head cal-page-head">
      <p class="eyebrow">Calibration</p>
      <h1 class="page-title">Tuner</h1>
      <p class="page-lede">Teach LOUD how your guitar sounds, or set the numbers by hand. Saved on this phone.</p>
    </header>
    ${modeSwitchMarkup(mode)}
    <div data-cal-body></div>`;

  const body = view.querySelector('[data-cal-body]');

  function stopMic() {
    listening = false;
    if (timer) {
      window.clearInterval(timer);
      timer = 0;
    }
    if (mic) {
      try { mic.close(); } catch { /* already closed */ }
      mic = null;
    }
  }

  function paintProgress(percent) {
    const bar = body.querySelector('[data-cal-progress]');
    if (bar) bar.style.width = `${percent}%`;
    const label = body.querySelector('[data-cal-listen-time]');
    if (label) label.textContent = `${percent}%`;
  }

  function tunerAutoMarkup() {
    const target = TUNER_AUTO_STRINGS.find((item) => item.number === selected) || TUNER_AUTO_STRINGS[0];
    const index = TUNER_AUTO_STRINGS.findIndex((item) => item.number === target.number);
    const saved = store.getTunerOffset(target.number);
    const hasSaved = saved !== 0 || store.isTunerAutoSaved(target.number);
    const isLast = index === TUNER_AUTO_STRINGS.length - 1;
    const rows = TUNER_AUTO_STRINGS.map((item) => {
      const value = store.getTunerOffset(item.number);
      const tick = value !== 0 || store.isTunerAutoSaved(item.number);
      return `
        <li class="cal-row is-auto${item.number === target.number ? ' is-active' : ''}">
          <button type="button" class="cal-row-btn" data-cal-string="${item.number}" aria-pressed="${item.number === target.number ? 'true' : 'false'}">
            <span class="cal-string">
              <strong>${esc(item.label)}</strong>
              <small>${esc(item.plain)} · string ${item.number}</small>
            </span>
            <span class="cal-row-state">
              ${tick ? `<span class="cal-tick" aria-label="Saved">${icon('check')}</span>` : ''}
              <span class="cal-row-offset">${tick ? `${formatCents(value)} c` : 'Not set'}</span>
            </span>
          </button>
        </li>`;
    }).join('');

    let guide = '';
    if (finished) {
      guide = `
        <section class="sheet cal-auto-card cal-done-card" data-cal-auto>
          <span class="complete-badge" aria-hidden="true">${icon('check')}</span>
          <p class="eyebrow">Tuner calibration</p>
          <h2>Saved on this phone.</h2>
          <p class="cal-lede">The tuner now uses your saved offsets. You can listen again or set the numbers in Manual.</p>
          <div class="cal-actions">
            <button type="button" class="btn btn-secondary btn-block" data-cal-restart>Review strings</button>
            <a class="btn btn-primary btn-block" href="#/me/calibration">Back to calibration ${icon('arrowRight')}</a>
          </div>
        </section>`;
    } else {
      let resultMain = 'Ready to listen.';
      let resultSub = 'Tap Listen when you are ready to pluck.';
      let resultState = 'idle';
      if (listening) {
        resultMain = 'Listening...';
        resultSub = `Pluck string ${target.number} alone and let it ring.`;
        resultState = 'listening';
      } else if (result) {
        resultMain = result.text;
        resultSub = result.status === 'saved' ? 'Tap Redo to listen again, or go to the next string.' : 'Tap Try again when you are ready.';
        resultState = result.status;
      } else if (hasSaved) {
        resultMain = `Saved offset: ${formatCents(saved)} cents.`;
        resultSub = 'Tap Redo to listen again, or go to the next string.';
        resultState = 'saved';
      }
      const actions = listening
        ? '<button type="button" class="btn btn-primary btn-block" disabled>Listening...</button>'
        : result && result.status === 'saved'
          ? `<button type="button" class="btn btn-primary btn-block" data-cal-next>${isLast ? 'Finish' : `Next string ${target.number + 1}`} ${icon('arrowRight')}</button>
             <button type="button" class="btn btn-secondary btn-block" data-cal-redo>${icon('reset')} Redo string ${target.number}</button>
             <button type="button" class="btn btn-ghost btn-block" data-cal-skip>Skip</button>`
          : `<button type="button" class="btn btn-primary btn-block" data-cal-listen>${icon('wave')} Listen to string ${target.number}</button>
             ${result ? `<button type="button" class="btn btn-secondary btn-block" data-cal-redo>${icon('reset')} Try again</button>` : ''}
             <button type="button" class="btn btn-ghost btn-block" data-cal-skip>Skip</button>`;
      guide = `
        <section class="sheet cal-auto-card" data-cal-auto>
          <div class="cal-auto-top">
            <p class="eyebrow">Auto calibration</p>
            <span class="cal-step">String ${index + 1} of 6</span>
          </div>
          <h2>${esc(target.plain)}</h2>
          <p class="cal-lede">Pluck string ${target.number} alone. Hold your phone close. LOUD listens for about 2 seconds and saves the offset.</p>
          <div class="cal-auto-result" data-state="${resultState}" role="status" aria-live="polite">
            <p class="cal-result-main">${esc(resultMain)}</p>
            <p class="cal-result-sub">${esc(resultSub)}</p>
          </div>
          ${listening ? `<div class="cal-progress" aria-hidden="true"><span data-cal-progress style="width:0%"></span></div><p class="cal-progress-label">Listening... <span data-cal-listen-time>0%</span></p>` : ''}
          <div class="cal-actions">${actions}</div>
        </section>`;
    }

    return `
      ${guide}
      <section class="sheet cal-card">
        <div class="cal-head">
          <div>
            <p class="eyebrow">Strings</p>
            <h2>Six strings</h2>
          </div>
        </div>
        <p class="cal-lede">Tap a string to listen to it. A tick shows a saved offset.</p>
        <ul class="cal-list">${rows}</ul>
        <button type="button" class="btn btn-secondary btn-block cal-reset" data-cal-reset>Reset all tuner offsets</button>
        <p class="fineprint">Saved on this phone. Reset clears Auto and Manual offsets.</p>
      </section>`;
  }

  function tunerManualMarkup() {
    const range = store.getTunerInTuneRange();
    const rows = CAL_STRINGS.map(({ number, label, name }) => {
      const value = store.getTunerOffset(number);
      return `
        <li class="cal-row" data-cal-row="${number}">
          <span class="cal-string">
            <strong>${esc(label)}</strong>
            <small>${esc(name)} · string ${number}</small>
          </span>
          <button type="button" class="cal-step-btn" data-cal-minus="${number}" aria-label="Lower ${esc(name)} offset by 1 cent"${value <= -50 ? ' disabled' : ''}>−</button>
          <output class="cal-value" data-cal-value="${number}" data-changed="${value === 0 ? 'false' : 'true'}">${formatCents(value)}</output>
          <button type="button" class="cal-step-btn" data-cal-plus="${number}" aria-label="Raise ${esc(name)} offset by 1 cent"${value >= 50 ? ' disabled' : ''}>+</button>
        </li>`;
    }).join('');
    return `
      <section class="sheet cal-card">
        <div class="cal-head">
          <div>
            <p class="eyebrow">Manual calibration</p>
            <h2>Set cents by hand</h2>
          </div>
        </div>
        <p class="cal-lede">Play the same string in your other tuner app, then move this until LOUD reads the same.</p>
        <p class="cal-note">1 cent is 1/100 of one note.</p>
        <div class="cal-setting-row cal-range-row">
          <div class="cal-setting-copy">
            <strong>In-tune range</strong>
            <small>How many cents off still counts as in tune</small>
          </div>
          <button type="button" class="cal-step-btn" data-cal-range-minus aria-label="Lower in-tune range by 1 cent"${range <= TUNER_IN_TUNE_MIN ? ' disabled' : ''}>−</button>
          <output class="cal-value" data-cal-range-value>${range} c</output>
          <button type="button" class="cal-step-btn" data-cal-range-plus aria-label="Raise in-tune range by 1 cent"${range >= TUNER_IN_TUNE_MAX ? ' disabled' : ''}>+</button>
        </div>
        <p class="fineprint cal-range-hint">Default ${TUNER_IN_TUNE_DEFAULT} cents. More cents gives a little leeway.</p>
        <ul class="cal-list">${rows}</ul>
        <button type="button" class="btn btn-secondary btn-block cal-reset" data-cal-reset>Reset all tuner offsets</button>
        <p class="fineprint">Saved on this phone. Reset clears Auto and Manual offsets and returns the in-tune range to ${TUNER_IN_TUNE_DEFAULT} cents.</p>
      </section>`;
  }

  function renderBody() {
    body.innerHTML = mode === 'auto' ? tunerAutoMarkup() : tunerManualMarkup();
  }

  function finishTunerListen() {
    if (!listening) return;
    stopMic();
    const target = TUNER_AUTO_STRINGS.find((item) => item.number === selected) || TUNER_AUTO_STRINGS[0];
    if (frames.length >= 2) {
      const sorted = frames.map((frame) => frame.cents).sort((a, b) => a - b);
      const median = sorted[Math.floor(sorted.length / 2)];
      const measured = Math.round(median);
      // The tuner adds the saved offset to its reading. A string heard sharp
      // needs a negative offset so the tuner reads in tune with this guitar.
      const correction = -measured;
      const saved = Math.max(-50, Math.min(50, correction));
      const closest = frames.reduce((best, frame) => (
        Math.abs(frame.cents - median) < Math.abs(best.cents - median) ? frame : best
      ), frames[0]);
      store.setTunerOffset(target.number, saved, { auto: true });
      const heardLabel = `${closest.note.name}${closest.note.octave}`;
      const direction = measured > 0 ? 'sharp' : measured < 0 ? 'flat' : 'in tune';
      const centsText = measured === 0 ? 'in tune' : `${Math.abs(measured)} cents ${direction}`;
      const limitNote = saved !== correction ? ` Saved at ${formatCents(saved)} cents (limit).` : '';
      result = {
        status: 'saved',
        number: target.number,
        text: `Heard ${heardLabel}${closest.harmonic ? ' (octave harmonic)' : ''}, ${centsText}. Saved ${formatCents(saved)} cents.${limitNote}`
      };
      showToast(`String ${target.number} saved.`, 'ok');
    } else if (wrongHeard) {
      const { note, open } = wrongHeard;
      const label = `${note.name}${note.octave}`;
      const centsText = note.cents === 0 ? 'in tune' : `${Math.abs(note.cents)} cents ${note.cents > 0 ? 'sharp' : 'flat'}`;
      const which = open
        ? ` That is string ${open.string} (${open.string === 1 ? 'thin high E' : open.string === 6 ? 'low E' : open.name}).`
        : '';
      result = {
        status: 'wrong',
        number: target.number,
        text: `Heard ${label}, ${centsText}.${which} Pluck string ${target.number} alone and try again.`
      };
    } else if (maxRms < 0.002) {
      result = { status: 'quiet', number: target.number, text: 'Heard too little. Pluck the string a little louder and try again.' };
    } else {
      result = { status: 'none', number: target.number, text: 'Heard sound, but no clear note. Pluck the string alone and try again.' };
    }
    renderBody();
  }

  async function startTunerListen() {
    if (listening || disposed) return;
    stopMic();
    result = null;
    finished = false;
    frames = [];
    wrongHeard = null;
    maxRms = 0;
    listening = true;
    listenStart = performance.now();
    renderBody();
    const allowed = await ensureMicIntro();
    if (disposed) return;
    if (!allowed) {
      listening = false;
      result = { status: 'error', text: 'Mic is off. Tap Listen and allow the microphone.' };
      renderBody();
      return;
    }
    let opened;
    try {
      opened = await startMic({ fftSize: 8192 });
    } catch (error) {
      if (disposed) return;
      listening = false;
      result = { status: 'error', text: micErrorMessage(error) };
      renderBody();
      return;
    }
    if (disposed) {
      try { opened.close(); } catch { /* already closed */ }
      return;
    }
    mic = opened;
    const target = TUNER_AUTO_STRINGS.find((item) => item.number === selected) || TUNER_AUTO_STRINGS[0];
    const sample = () => {
      if (!mic || disposed || !listening) return;
      const now = performance.now();
      let buffer;
      try {
        buffer = mic.read();
      } catch {
        return;
      }
      const rms = bufferRms(buffer);
      if (rms > maxRms) maxRms = rms;
      const pitch = detectPitch(buffer, mic.sampleRate, {
        minFreq: 50,
        maxFreq: 1200,
        minRms: 0.0035,
        minClarity: 0.5,
        threshold: 0.18
      });
      if (pitch) {
        const note = frequencyToNote(pitch.frequency);
        let cents = 1200 * Math.log2(pitch.frequency / target.frequency);
        let harmonic = false;
        if (Math.abs(cents) > 150) {
          const octaveCents = 1200 * Math.log2(pitch.frequency / (target.frequency * 2));
          if (Math.abs(octaveCents) <= 150) {
            cents = octaveCents;
            harmonic = true;
          }
        }
        if (Math.abs(cents) <= 150) {
          frames.push({ cents, note, harmonic });
        } else {
          const open = nearestOpenString(note.midi);
          wrongHeard = { note, open };
        }
      }
      const elapsed = now - listenStart;
      const percent = Math.min(100, Math.round((elapsed / TUNER_LISTEN_MS) * 100));
      paintProgress(percent);
      if (elapsed >= TUNER_LISTEN_MS) finishTunerListen();
    };
    timer = window.setInterval(sample, 100);
  }

  function skipString() {
    if (listening) return;
    const index = TUNER_AUTO_STRINGS.findIndex((item) => item.number === selected);
    const previous = selected;
    selected = TUNER_AUTO_STRINGS[(index + 1) % TUNER_AUTO_STRINGS.length].number;
    result = null;
    finished = false;
    renderBody();
    showToast(`Skipped string ${previous}.`, 'info');
  }

  function nextString() {
    if (listening) return;
    const index = TUNER_AUTO_STRINGS.findIndex((item) => item.number === selected);
    if (index === TUNER_AUTO_STRINGS.length - 1) {
      finished = true;
      result = null;
    } else {
      selected = TUNER_AUTO_STRINGS[index + 1].number;
      result = null;
    }
    renderBody();
  }

  function onViewClick(event) {
    const modeBtn = event.target.closest('[data-cal-mode]');
    if (modeBtn) {
      const nextMode = modeBtn.dataset.calMode === 'manual' ? 'manual' : 'auto';
      if (nextMode === mode) return;
      stopMic();
      mode = nextMode;
      result = null;
      finished = false;
      if (mode === 'auto') selected = firstUnsavedTunerString();
      paintModeButtons(view, mode);
      renderBody();
      return;
    }
    const stringBtn = event.target.closest('[data-cal-string]');
    if (stringBtn) {
      if (listening) return;
      selected = Number(stringBtn.dataset.calString);
      result = null;
      finished = false;
      renderBody();
      return;
    }
    if (event.target.closest('[data-cal-listen], [data-cal-redo]')) {
      startTunerListen();
      return;
    }
    if (event.target.closest('[data-cal-skip]')) {
      skipString();
      return;
    }
    if (event.target.closest('[data-cal-next]')) {
      nextString();
      return;
    }
    if (event.target.closest('[data-cal-restart]')) {
      finished = false;
      result = null;
      selected = 1;
      renderBody();
      return;
    }
    if (event.target.closest('[data-cal-range-minus]')) {
      store.setTunerInTuneRange(store.getTunerInTuneRange() - 1);
      renderBody();
      return;
    }
    if (event.target.closest('[data-cal-range-plus]')) {
      store.setTunerInTuneRange(store.getTunerInTuneRange() + 1);
      renderBody();
      return;
    }
    const minus = event.target.closest('[data-cal-minus]');
    if (minus) {
      const number = Number(minus.dataset.calMinus);
      store.setTunerOffset(number, store.getTunerOffset(number) - 1);
      renderBody();
      return;
    }
    const plus = event.target.closest('[data-cal-plus]');
    if (plus) {
      const number = Number(plus.dataset.calPlus);
      store.setTunerOffset(number, store.getTunerOffset(number) + 1);
      renderBody();
      return;
    }
    if (event.target.closest('[data-cal-reset]')) {
      stopMic();
      store.resetTunerCalibration();
      result = null;
      finished = false;
      selected = 1;
      renderBody();
      showToast('Tuner calibration reset.', 'ok');
    }
  }

  view.addEventListener('click', onViewClick);
  renderBody();

  return () => {
    disposed = true;
    stopMic();
    view.removeEventListener('click', onViewClick);
  };
}

// ---------------------------------------------------------------------------
// Chord calibration
// ---------------------------------------------------------------------------

export function renderChordCalibration(view) {
  let mode = 'auto';
  let selectedChord = 'Em';
  let manualExtra = '';
  let listening = false;
  let mic = null;
  let timer = 0;
  let disposed = false;
  let result = null;
  let listenStart = 0;
  let framesNotes = [];
  let maxRms = 0;

  view.innerHTML = `
    ${detailTopbar('#/me/calibration', 'Calibration', '<span class="top-chip"><span class="top-chip-dot" aria-hidden="true"></span>Chords</span>')}
    <header class="page-head cal-page-head">
      <p class="eyebrow">Calibration</p>
      <h1 class="page-title">Chords</h1>
      <p class="page-lede">Teach LOUD how your chords sound, or set the match numbers by hand. Saved on this phone.</p>
    </header>
    ${modeSwitchMarkup(mode)}
    <div data-cal-body></div>`;

  const body = view.querySelector('[data-cal-body]');

  function stopMic() {
    listening = false;
    if (timer) {
      window.clearInterval(timer);
      timer = 0;
    }
    if (mic) {
      try { mic.close(); } catch { /* already closed */ }
      mic = null;
    }
  }

  function paintProgress(percent) {
    const bar = body.querySelector('[data-cal-progress]');
    if (bar) bar.style.width = `${percent}%`;
    const label = body.querySelector('[data-cal-listen-time]');
    if (label) label.textContent = `${percent}%`;
  }

  function chordChipMarkup(name) {
    const learned = Boolean(store.getChordCalibration(name).auto);
    return `
      <button type="button" class="cal-chord-chip${name === selectedChord ? ' is-active' : ''}${learned ? ' is-learned' : ''}" data-cal-chord="${esc(name)}" aria-pressed="${name === selectedChord ? 'true' : 'false'}">
        <strong>${esc(chordLabel(name))}</strong>
        ${learned ? `<span class="cal-tick" aria-label="Saved">${icon('check')}</span>` : ''}
      </button>`;
  }

  function chordPickerMarkup() {
    const extra = !MAIN_CHORDS.includes(selectedChord) ? chordChipMarkup(selectedChord) : '';
    const options = ALL_CHORD_NAMES
      .filter((name) => !MAIN_CHORDS.includes(name))
      .map((name) => {
        const info = chordInfo(name);
        const learned = Boolean(store.getChordCalibration(name).auto);
        return `<option value="${esc(name)}"${name === selectedChord ? ' selected' : ''}>${esc(name)} · ${esc(info.full)}${learned ? ' ✓' : ''}</option>`;
      }).join('');
    return `
      <section class="sheet cal-card cal-picker-card">
        <div class="cal-head">
          <div>
            <p class="eyebrow">Pick a chord</p>
            <h2>Main chords</h2>
          </div>
        </div>
        <div class="cal-chord-picker" role="group" aria-label="Main chords">
          ${MAIN_CHORDS.map(chordChipMarkup).join('')}
          ${extra}
        </div>
        <label class="cal-more-field">
          <span>More chords</span>
          <select data-cal-chord-more aria-label="Choose another chord">
            <option value=""${MAIN_CHORDS.includes(selectedChord) ? ' selected' : ''}>Choose another chord…</option>
            ${options}
          </select>
        </label>
      </section>`;
  }

  function chordAutoMarkup() {
    const info = chordInfo(selectedChord);
    const calibration = store.getChordCalibration(selectedChord);
    const learned = Boolean(calibration.auto);
    const heard = learned && calibration.auto.heard.length ? calibration.auto.heard.join(', ') : '';
    const hasManual = calibration.tolerance !== CHORD_CALIBRATION_DEFAULTS.tolerance || calibration.centsShift !== CHORD_CALIBRATION_DEFAULTS.centsShift;
    let resultMain = 'Ready to listen.';
    let resultSub = 'Tap Listen when you are ready to strum.';
    let resultState = 'idle';
    if (listening) {
      resultMain = 'Listening...';
      resultSub = `Strum your ${selectedChord} chord and let it ring.`;
      resultState = 'listening';
    } else if (result) {
      resultMain = result.text;
      resultSub = result.status === 'saved' ? 'Tap Redo to listen again, or pick another chord.' : 'Tap Try again when you are ready.';
      resultState = result.status;
    } else if (learned) {
      resultMain = `Saved sound: ${heard || 'saved'}.`;
      resultSub = 'Tap Redo to listen again, or pick another chord.';
      resultState = 'saved';
    }
    const actions = listening
      ? '<button type="button" class="btn btn-primary btn-block" disabled>Listening...</button>'
      : result && result.status === 'saved'
        ? `<button type="button" class="btn btn-primary btn-block" data-cal-chord-next>Next chord ${icon('arrowRight')}</button>
           <button type="button" class="btn btn-secondary btn-block" data-cal-chord-redo>${icon('reset')} Redo ${esc(selectedChord)}</button>
           <button type="button" class="btn btn-ghost btn-block" data-cal-chord-skip>Skip</button>`
        : `<button type="button" class="btn btn-primary btn-block" data-cal-chord-listen>${icon('wave')} Listen to ${esc(selectedChord)}</button>
           ${result ? `<button type="button" class="btn btn-secondary btn-block" data-cal-chord-redo>${icon('reset')} Try again</button>` : ''}
           <button type="button" class="btn btn-ghost btn-block" data-cal-chord-skip>Skip</button>`;
    const resetSelected = learned || hasManual
      ? `<button type="button" class="btn btn-ghost btn-block cal-chord-reset" data-chord-reset="${esc(selectedChord)}">Reset ${esc(selectedChord)} calibration</button>`
      : '';
    const learnedEntries = Object.entries(store.getAllChordCalibrations()).filter(([, entry]) => entry.auto);
    const learnedList = learnedEntries.length
      ? `<section class="sheet cal-learned-card">
           <p class="eyebrow">Saved chord sounds</p>
           <ul class="cal-learned-list">
             ${learnedEntries.map(([name, entry]) => `<li><strong>${esc(name)}</strong><span>${esc(entry.auto.heard.join(', ') || 'saved')}</span></li>`).join('')}
           </ul>
         </section>`
      : '';
    return `
      ${chordPickerMarkup()}
      <section class="sheet cal-auto-card" data-cal-auto>
        <div class="cal-auto-top">
          <p class="eyebrow">Auto calibration</p>
          <span class="cal-step">${esc(selectedChord)}${selectedChord === 'F' ? ' · easy F' : ''}</span>
        </div>
        <h2>${esc(selectedChord)} <small class="cal-chord-full">${esc(info.full)}</small></h2>
        <p class="cal-lede">${esc(chordTip(selectedChord))} LOUD listens for about 2 seconds and saves what it hears as your ${esc(selectedChord)} sound.</p>
        <div class="cal-auto-result" data-state="${resultState}" role="status" aria-live="polite">
          <p class="cal-result-main">${esc(resultMain)}</p>
          <p class="cal-result-sub">${esc(resultSub)}</p>
        </div>
        ${listening ? `<div class="cal-progress" aria-hidden="true"><span data-cal-progress style="width:0%"></span></div><p class="cal-progress-label">Listening... <span data-cal-listen-time>0%</span></p>` : ''}
        <div class="cal-actions">${actions}</div>
        ${resetSelected}
      </section>
      ${learnedList}
      <button type="button" class="btn btn-secondary btn-block cal-reset-all" data-chord-reset-all>Reset all chord calibration</button>
      <p class="fineprint">Saved on this phone. Reset clears Auto sounds and Manual numbers.</p>`;
  }

  function manualChordNames() {
    const names = [...MAIN_CHORDS];
    const all = store.getAllChordCalibrations();
    for (const [name, entry] of Object.entries(all)) {
      const changed = entry.auto || entry.tolerance !== CHORD_CALIBRATION_DEFAULTS.tolerance || entry.centsShift !== CHORD_CALIBRATION_DEFAULTS.centsShift;
      if (changed && !names.includes(name)) names.push(name);
    }
    if (!MAIN_CHORDS.includes(selectedChord) && !names.includes(selectedChord)) names.push(selectedChord);
    if (manualExtra && !names.includes(manualExtra)) names.push(manualExtra);
    return names;
  }

  function chordManualCard(name) {
    const info = chordInfo(name);
    const calibration = store.getChordCalibration(name);
    const learned = Boolean(calibration.auto);
    const heard = learned && calibration.auto.heard.length ? calibration.auto.heard.join(', ') : '';
    const tolerance = calibration.tolerance;
    const shift = calibration.centsShift;
    return `
      <section class="sheet cal-chord-manual" data-chord-manual="${esc(name)}">
        <div class="cal-chord-manual-head">
          <div>
            <h3>${esc(name)}</h3>
            <p>${esc(info.full)}${name === 'F' ? ' · easy F shape' : ''}</p>
          </div>
          <span class="tag ${learned ? 'tag-done' : 'tag-ghost'}">${learned ? 'Learned' : 'Default listening'}</span>
        </div>
        <p class="cal-heard">${learned ? `Heard: ${esc(heard || 'saved sound')}` : 'No Auto sound yet. Normal chord listening stays on.'}</p>
        <div class="cal-setting-row">
          <div class="cal-setting-copy">
            <strong>Tolerance</strong>
            <small>How loose the match is</small>
          </div>
          <button type="button" class="cal-step-btn" data-chord-tol-minus="${esc(name)}" aria-label="Lower ${esc(name)} tolerance by 5 cents"${tolerance <= 10 ? ' disabled' : ''}>−</button>
          <output class="cal-value" data-chord-tol-value="${esc(name)}">${tolerance} c</output>
          <button type="button" class="cal-step-btn" data-chord-tol-plus="${esc(name)}" aria-label="Raise ${esc(name)} tolerance by 5 cents"${tolerance >= 80 ? ' disabled' : ''}>+</button>
        </div>
        <div class="cal-setting-row">
          <div class="cal-setting-copy">
            <strong>Cents shift</strong>
            <small>Move the target up or down</small>
          </div>
          <button type="button" class="cal-step-btn" data-chord-shift-minus="${esc(name)}" aria-label="Lower ${esc(name)} cents shift by 1 cent"${shift <= -50 ? ' disabled' : ''}>−</button>
          <output class="cal-value" data-chord-shift-value="${esc(name)}">${formatCents(shift)} c</output>
          <button type="button" class="cal-step-btn" data-chord-shift-plus="${esc(name)}" aria-label="Raise ${esc(name)} cents shift by 1 cent"${shift >= 50 ? ' disabled' : ''}>+</button>
        </div>
        <button type="button" class="btn btn-ghost btn-block cal-chord-reset" data-chord-reset="${esc(name)}">Reset ${esc(name)}</button>
      </section>`;
  }

  function chordManualMarkup() {
    const names = manualChordNames();
    const moreOptions = ALL_CHORD_NAMES.filter((name) => !names.includes(name));
    return `
      <section class="sheet cal-card">
        <p class="eyebrow">Manual calibration</p>
        <h2>Set match numbers</h2>
        <p class="cal-lede">Tolerance sets how loose the match is. Cents shift moves the target up or down. These numbers apply when a chord has an Auto sound.</p>
        <p class="cal-note">Chords without an Auto sound keep the normal listening. Defaults: ${CHORD_CALIBRATION_DEFAULTS.tolerance} cents tolerance and 0 cents shift.</p>
      </section>
      ${names.map(chordManualCard).join('')}
      <section class="sheet cal-card">
        <label class="cal-more-field">
          <span>More chords</span>
          <select data-cal-chord-more-manual aria-label="Add another chord">
            <option value="">Add or find a chord…</option>
            ${moreOptions.map((name) => `<option value="${esc(name)}">${esc(name)} · ${esc(chordInfo(name).full)}</option>`).join('')}
          </select>
        </label>
        <button type="button" class="btn btn-secondary btn-block cal-reset-all" data-chord-reset-all>Reset all chord calibration</button>
        <p class="fineprint">Saved on this phone. Reset one chord clears its Auto sound and numbers. Reset all clears every chord.</p>
      </section>`;
  }

  function renderBody() {
    body.innerHTML = mode === 'auto' ? chordAutoMarkup() : chordManualMarkup();
  }

  function finishChordListen() {
    if (!listening) return;
    stopMic();
    const chordName = selectedChord;
    const learned = learnedChordFromNotes(framesNotes);
    if (learned.pcs.length >= 2) {
      store.setChordAuto(chordName, learned);
      result = {
        status: 'saved',
        chord: chordName,
        text: `Heard ${learned.heard.join(', ')}. Saved as your ${chordName} sound.`
      };
      showToast(`${chordName} sound saved.`, 'ok');
    } else if (learned.pcs.length === 1) {
      result = {
        status: 'fail',
        chord: chordName,
        text: `Heard ${learned.heard[0]} only. Strum the full ${chordName} chord and try again.`
      };
    } else if (maxRms < 0.002) {
      result = { status: 'quiet', chord: chordName, text: 'Heard too little. Strum the chord a little louder and try again.' };
    } else {
      result = { status: 'fail', chord: chordName, text: 'Heard sound, but no clear chord notes. Strum the chord and let it ring, then try again.' };
    }
    renderBody();
  }

  async function startChordListen() {
    if (listening || disposed) return;
    stopMic();
    result = null;
    framesNotes = [];
    maxRms = 0;
    listening = true;
    listenStart = performance.now();
    renderBody();
    const allowed = await ensureMicIntro();
    if (disposed) return;
    if (!allowed) {
      listening = false;
      result = { status: 'error', text: 'Mic is off. Tap Listen and allow the microphone.' };
      renderBody();
      return;
    }
    let opened;
    try {
      opened = await startMic({ fftSize: 8192 });
    } catch (error) {
      if (disposed) return;
      listening = false;
      result = { status: 'error', text: micErrorMessage(error) };
      renderBody();
      return;
    }
    if (disposed) {
      try { opened.close(); } catch { /* already closed */ }
      return;
    }
    mic = opened;
    const sample = () => {
      if (!mic || disposed || !listening) return;
      const now = performance.now();
      let buffer;
      try {
        buffer = mic.read();
      } catch {
        return;
      }
      const rms = bufferRms(buffer);
      if (rms > maxRms) maxRms = rms;
      const notes = detectPolyphonic(buffer, mic.sampleRate, {
        gateRms: 0.0025,
        minAmplitude: 0.0015,
        relativeAmplitude: 0.045,
        maxNotes: 8
      });
      if (notes.length) framesNotes.push(...notes);
      const elapsed = now - listenStart;
      const percent = Math.min(100, Math.round((elapsed / CHORD_LISTEN_MS) * 100));
      paintProgress(percent);
      if (elapsed >= CHORD_LISTEN_MS) finishChordListen();
    };
    timer = window.setInterval(sample, 100);
  }

  function nextChord(skipped = false) {
    if (listening) return;
    const ordered = [...MAIN_CHORDS];
    if (!ordered.includes(selectedChord)) ordered.push(selectedChord);
    const index = ordered.indexOf(selectedChord);
    const previous = selectedChord;
    selectedChord = ordered[(index + 1) % ordered.length];
    result = null;
    renderBody();
    if (skipped) showToast(`Skipped ${previous}.`, 'info');
  }

  function scrollToManualCard(name) {
    const card = Array.from(body.querySelectorAll('[data-chord-manual]')).find((item) => item.dataset.chordManual === name);
    if (card && typeof card.scrollIntoView === 'function') card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function onViewClick(event) {
    const modeBtn = event.target.closest('[data-cal-mode]');
    if (modeBtn) {
      const nextMode = modeBtn.dataset.calMode === 'manual' ? 'manual' : 'auto';
      if (nextMode === mode) return;
      stopMic();
      mode = nextMode;
      result = null;
      manualExtra = '';
      paintModeButtons(view, mode);
      renderBody();
      return;
    }
    const chip = event.target.closest('[data-cal-chord]');
    if (chip) {
      if (listening) return;
      selectedChord = chip.dataset.calChord;
      result = null;
      renderBody();
      const guide = body.querySelector('[data-cal-auto]');
      if (guide && typeof guide.scrollIntoView === 'function') guide.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }
    if (event.target.closest('[data-cal-chord-listen], [data-cal-chord-redo]')) {
      startChordListen();
      return;
    }
    if (event.target.closest('[data-cal-chord-skip]')) {
      nextChord(true);
      return;
    }
    if (event.target.closest('[data-cal-chord-next]')) {
      nextChord(false);
      return;
    }
    const resetOne = event.target.closest('[data-chord-reset]');
    if (resetOne) {
      if (listening) return;
      const name = resetOne.dataset.chordReset;
      store.resetChordCalibration(name);
      result = null;
      renderBody();
      showToast(`${name} calibration reset.`, 'ok');
      return;
    }
    if (event.target.closest('[data-chord-reset-all]')) {
      stopMic();
      store.resetAllChordCalibrations();
      result = null;
      manualExtra = '';
      renderBody();
      showToast('Chord calibration reset.', 'ok');
      return;
    }
    const tolMinus = event.target.closest('[data-chord-tol-minus]');
    if (tolMinus) {
      const name = tolMinus.dataset.chordTolMinus;
      store.setChordTolerance(name, store.getChordCalibration(name).tolerance - 5);
      renderBody();
      return;
    }
    const tolPlus = event.target.closest('[data-chord-tol-plus]');
    if (tolPlus) {
      const name = tolPlus.dataset.chordTolPlus;
      store.setChordTolerance(name, store.getChordCalibration(name).tolerance + 5);
      renderBody();
      return;
    }
    const shiftMinus = event.target.closest('[data-chord-shift-minus]');
    if (shiftMinus) {
      const name = shiftMinus.dataset.chordShiftMinus;
      store.setChordShift(name, store.getChordCalibration(name).centsShift - 1);
      renderBody();
      return;
    }
    const shiftPlus = event.target.closest('[data-chord-shift-plus]');
    if (shiftPlus) {
      const name = shiftPlus.dataset.chordShiftPlus;
      store.setChordShift(name, store.getChordCalibration(name).centsShift + 1);
      renderBody();
    }
  }

  function onViewChange(event) {
    const moreAuto = event.target.closest('[data-cal-chord-more]');
    if (moreAuto) {
      if (!moreAuto.value || listening) return;
      selectedChord = moreAuto.value;
      result = null;
      renderBody();
      const guide = body.querySelector('[data-cal-auto]');
      if (guide && typeof guide.scrollIntoView === 'function') guide.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }
    const moreManual = event.target.closest('[data-cal-chord-more-manual]');
    if (moreManual) {
      if (!moreManual.value) return;
      manualExtra = moreManual.value;
      renderBody();
      scrollToManualCard(manualExtra);
    }
  }

  view.addEventListener('click', onViewClick);
  view.addEventListener('change', onViewChange);
  renderBody();

  return () => {
    disposed = true;
    stopMic();
    view.removeEventListener('click', onViewClick);
    view.removeEventListener('change', onViewChange);
  };
}
