// Rhythm Tap: tap the screen on each strum of a pattern.
// Uses a drum bar for the count-in, Web Audio clicks, and saves best scores
// for each pattern and speed in loud.rhythmTap.v1.

import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { showToast } from '../toast.js';
import { playClick } from '../metronome.js';
import { scheduleDrumBar } from '../drum-beat.js';
import { playSuccess } from '../sound.js';
import { recordRhythmTapFinish, RHYTHM_COINS } from '../extras.js';
import {
  STRUM_PATTERNS,
  beatInfo,
  patternAria,
  patternStrumCount
} from '../strumming-patterns.js';

const BPM_MIN = 50;
const BPM_MAX = 120;
const DEFAULT_BPM = 80;
const BARS = 8;
const COUNT_IN_BEATS = 4;
const START_DELAY_MS = 80;
const ON_TIME_MS = 80;
const CLOSE_MS = 200;
const MATCH_WINDOW_MS = 350;
const FEEDBACK_MS = 260;

function emptyStats() {
  return { onTime: 0, close: 0, early: 0, late: 0, extra: 0, hits: 0, diffSum: 0 };
}

function letterFor(stroke) {
  if (stroke === 'up') return 'U';
  if (stroke === 'down' || stroke === 'mute') return 'D';
  return '·';
}

function countLabelFor(pattern, index) {
  const info = beatInfo(pattern, index);
  return info.isBeat ? String(info.beat) : info.sub;
}

function timingWords(hits, average) {
  if (!hits) return 'No taps to measure. Tap on each D or U next time.';
  if (average < -80) return 'A bit early. Tap a little later.';
  if (average < -20) return 'A little early. Tap a tiny bit later.';
  if (average > 80) return 'A bit late. Tap a little sooner.';
  if (average > 20) return 'A little late. Tap a tiny bit sooner.';
  return 'Right on time. Great timing!';
}

function patternPickerMarkup() {
  return STRUM_PATTERNS.map((pattern, index) => `
    <button type="button" class="rhythm-pattern-btn${index === 0 ? ' is-active' : ''}" data-rhythm-pattern="${esc(pattern.id)}" aria-pressed="${index === 0 ? 'true' : 'false'}">
      <strong>${esc(pattern.name)}</strong>
      <small>${patternStrumCount(pattern)} ${patternStrumCount(pattern) === 1 ? 'tap' : 'taps'} each bar</small>
    </button>`).join('');
}

export function renderRhythmTap(view) {
  let selectedPatternIndex = 0;
  let bpm = DEFAULT_BPM;
  let phase = 'idle';
  let runSeq = 0;
  let rafId = 0;
  let audioCtx = null;
  let targets = [];
  let stats = emptyStats();
  let startPerf = 0;
  let runStartPerf = 0;
  let runEndPerf = 0;
  let beatMs = 0;
  let barMs = 0;
  let stepMs = 0;
  let lastBarShown = 0;
  let lastStepShown = -1;
  let activeCell = -1;
  let feedbackTimer = 0;
  let padFlashTimer = 0;
  let cellEls = [];

  view.innerHTML = `
    <div class="rhythm-page" data-rhythm-page>
      ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('bolt')} No guitar needed</span>`)}
      <header class="page-head rhythm-head">
        <p class="eyebrow">Rhythm Tap</p>
        <h1 class="page-title">Tap the <span class="hero-hot">strum.</span></h1>
        <p class="page-lede">Pick a pattern and a speed. Tap the big pad on each D or U. No guitar or microphone needed.</p>
      </header>

      <p class="rhythm-lefty-note">
        <span class="rhythm-lefty-icon" aria-hidden="true">${icon('info')}</span>
        <span>You strum with your left hand. D means down. U means up.</span>
      </p>

      <section class="sheet rhythm-setup-card" data-rhythm-setup aria-labelledby="rhythm-setup-title">
        <div class="section-head">
          <div>
            <p class="eyebrow">Step 1 · Pick a pattern and speed</p>
            <h2 id="rhythm-setup-title">Your strum pattern</h2>
          </div>
          <span class="tag tag-ghost" data-rhythm-setup-tag></span>
        </div>
        <p class="section-copy">Pick a pattern from Strumming Patterns. Start at the top if you are not sure.</p>
        <div class="rhythm-pattern-grid" role="group" aria-label="Strumming patterns" data-rhythm-patterns>
          ${patternPickerMarkup()}
        </div>

        <div class="rhythm-tempo-box">
          <div class="rhythm-tempo-head">
            <span class="eyebrow">Step 2 · Speed</span>
            <strong class="rhythm-tempo-value"><span data-rhythm-bpm>${DEFAULT_BPM}</span> BPM</strong>
          </div>
          <div class="rhythm-tempo-row">
            <button type="button" class="rhythm-step-btn" data-rhythm-tempo-step="-5" aria-label="Slower by 5 BPM">−5</button>
            <label class="rhythm-tempo">
              <input class="range" type="range" min="${BPM_MIN}" max="${BPM_MAX}" step="1" value="${DEFAULT_BPM}" data-rhythm-tempo aria-label="Speed, ${BPM_MIN} to ${BPM_MAX} beats per minute">
              <span class="rhythm-range-ends" aria-hidden="true"><span>${BPM_MIN} · Slow</span><span>${BPM_MAX} · Fast</span></span>
            </label>
            <button type="button" class="rhythm-step-btn" data-rhythm-tempo-step="5" aria-label="Faster by 5 BPM">+5</button>
          </div>
        </div>

        <label class="switch-row rhythm-sound-row" for="rhythm-sound-switch">
          <span class="switch-copy">
            <span class="switch-title">Sound</span>
            <span class="switch-sub" data-rhythm-sound-copy></span>
          </span>
          <input id="rhythm-sound-switch" type="checkbox" role="switch" data-rhythm-sound>
          <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
        </label>

        <div class="rhythm-best-box">
          <p class="eyebrow">Your best</p>
          <p class="rhythm-best-now" data-rhythm-best></p>
          <ul class="rhythm-best-list" data-rhythm-best-list></ul>
        </div>

        <p class="fineprint rhythm-hint" data-rhythm-hint></p>
        <p class="fineprint">Best scores save on this phone for each pattern and speed. The first finished run each day gives ${RHYTHM_COINS} coins. No microphone needed.</p>
      </section>

      <section class="sheet rhythm-stage-card" data-rhythm-stage data-phase="idle" aria-labelledby="rhythm-stage-title">
        <div class="section-head rhythm-stage-head">
          <div>
            <p class="eyebrow">Step 3 · Tap the beat</p>
            <h2 id="rhythm-stage-title" data-rhythm-stage-pattern></h2>
          </div>
          <span class="tag tag-ghost" data-rhythm-total-label></span>
        </div>
        <div class="rhythm-stage-meta">
          <span class="rhythm-phase-label" data-rhythm-phase-label>Ready</span>
          <span class="rhythm-bar-label" data-rhythm-bar-label>${BARS} bars</span>
        </div>
        <p class="rhythm-pattern-where" data-rhythm-where></p>

        <div class="rhythm-countin">
          <span class="rhythm-countin-label" aria-hidden="true">Count in</span>
          <span class="rhythm-count-dots" aria-hidden="true">
            ${Array.from({ length: COUNT_IN_BEATS }, (_, index) => (
              `<span class="rhythm-count-dot" data-rhythm-count-dot="${index + 1}">${index + 1}</span>`
            )).join('')}
          </span>
        </div>

        <div class="rhythm-board">
          <div class="rhythm-grid" data-rhythm-grid role="img" aria-label="">
            <div class="rhythm-grid-wrap">
              <div class="rhythm-cells" data-rhythm-cells aria-hidden="true"></div>
              <span class="rhythm-marker" data-rhythm-marker aria-hidden="true"></span>
            </div>
            <div class="rhythm-counts" data-rhythm-counts aria-hidden="true"></div>
          </div>
          <div class="rhythm-legend" aria-hidden="true">
            <span><b>D</b> down</span>
            <span><b>U</b> up</span>
            <span><b>·</b> rest</span>
          </div>
        </div>

        <button type="button" class="rhythm-tap-pad" data-rhythm-tap disabled aria-label="Tap on each strum">
          <span class="rhythm-tap-main" data-rhythm-tap-main>TAP</span>
          <span class="rhythm-tap-sub" data-rhythm-tap-sub>Press Start. Then tap here on each D or U.</span>
        </button>

        <p class="rhythm-feedback" data-rhythm-feedback role="status" aria-live="polite">Press Start. Listen for 4 beats. Then tap on each D or U.</p>

        <div class="rhythm-live-row" aria-hidden="true">
          <span class="rhythm-live-chip">On time: <strong data-rhythm-live-on>0</strong></span>
          <span class="rhythm-live-chip">Taps: <strong data-rhythm-live-taps>0</strong></span>
        </div>

        <div class="rhythm-actions">
          <button type="button" class="btn btn-primary btn-block" data-rhythm-start>${icon('play')} Start</button>
          <button type="button" class="btn btn-stop btn-block rhythm-stop-btn" data-rhythm-stop hidden>Stop</button>
        </div>
      </section>

      <section class="sheet rhythm-result-card" data-rhythm-result hidden aria-labelledby="rhythm-result-title">
        <p class="eyebrow">Run complete</p>
        <strong class="rhythm-result-score" data-rhythm-result-score>0<small>%</small></strong>
        <h2 id="rhythm-result-title" data-rhythm-result-title>You got 0 on time out of 0.</h2>
        <p class="rhythm-result-line" data-rhythm-result-accuracy></p>
        <p class="rhythm-result-line" data-rhythm-result-timing></p>
        <div class="rhythm-result-box">
          <p data-rhythm-result-breakdown></p>
          <p data-rhythm-result-best></p>
          <p data-rhythm-result-coins></p>
          <p class="rhythm-result-extra" data-rhythm-result-extra hidden></p>
        </div>
        <button type="button" class="btn btn-primary btn-block" data-rhythm-again>${icon('play')} Play again</button>
        <button type="button" class="btn btn-secondary btn-block" data-rhythm-change>Change settings</button>
      </section>
    </div>`;

  const pageEl = view.querySelector('[data-rhythm-page]');
  const setupEl = view.querySelector('[data-rhythm-setup]');
  const setupTagEl = view.querySelector('[data-rhythm-setup-tag]');
  const patternsEl = view.querySelector('[data-rhythm-patterns]');
  const patternButtons = Array.from(view.querySelectorAll('[data-rhythm-pattern]'));
  const tempoInput = view.querySelector('[data-rhythm-tempo]');
  const tempoStepBtns = Array.from(view.querySelectorAll('[data-rhythm-tempo-step]'));
  const bpmEl = view.querySelector('[data-rhythm-bpm]');
  const soundInput = view.querySelector('[data-rhythm-sound]');
  const soundCopyEl = view.querySelector('[data-rhythm-sound-copy]');
  const hintEl = view.querySelector('[data-rhythm-hint]');
  const bestNowEl = view.querySelector('[data-rhythm-best]');
  const bestListEl = view.querySelector('[data-rhythm-best-list]');
  const stageEl = view.querySelector('[data-rhythm-stage]');
  const stagePatternEl = view.querySelector('[data-rhythm-stage-pattern]');
  const totalLabelEl = view.querySelector('[data-rhythm-total-label]');
  const phaseLabelEl = view.querySelector('[data-rhythm-phase-label]');
  const barLabelEl = view.querySelector('[data-rhythm-bar-label]');
  const whereEl = view.querySelector('[data-rhythm-where]');
  const countDots = Array.from(view.querySelectorAll('[data-rhythm-count-dot]'));
  const gridEl = view.querySelector('[data-rhythm-grid]');
  const cellsEl = view.querySelector('[data-rhythm-cells]');
  const countsEl = view.querySelector('[data-rhythm-counts]');
  const markerEl = view.querySelector('[data-rhythm-marker]');
  const tapPad = view.querySelector('[data-rhythm-tap]');
  const tapMainEl = view.querySelector('[data-rhythm-tap-main]');
  const tapSubEl = view.querySelector('[data-rhythm-tap-sub]');
  const feedbackEl = view.querySelector('[data-rhythm-feedback]');
  const liveOnEl = view.querySelector('[data-rhythm-live-on]');
  const liveTapsEl = view.querySelector('[data-rhythm-live-taps]');
  const startBtn = view.querySelector('[data-rhythm-start]');
  const stopBtn = view.querySelector('[data-rhythm-stop]');
  const resultEl = view.querySelector('[data-rhythm-result]');
  const resultScoreEl = view.querySelector('[data-rhythm-result-score]');
  const resultTitleEl = view.querySelector('[data-rhythm-result-title]');
  const resultAccuracyEl = view.querySelector('[data-rhythm-result-accuracy]');
  const resultTimingEl = view.querySelector('[data-rhythm-result-timing]');
  const resultBreakdownEl = view.querySelector('[data-rhythm-result-breakdown]');
  const resultBestEl = view.querySelector('[data-rhythm-result-best]');
  const resultCoinsEl = view.querySelector('[data-rhythm-result-coins]');
  const resultExtraEl = view.querySelector('[data-rhythm-result-extra]');
  const againBtn = view.querySelector('[data-rhythm-again]');
  const changeBtn = view.querySelector('[data-rhythm-change]');

  function currentPattern() {
    return STRUM_PATTERNS[selectedPatternIndex] || STRUM_PATTERNS[0];
  }

  function isActive() {
    return phase === 'countin' || phase === 'playing';
  }

  function setControlsDisabled(disabled) {
    patternButtons.forEach((button) => { button.disabled = disabled; });
    tempoInput.disabled = disabled;
    tempoStepBtns.forEach((button) => { button.disabled = disabled; });
    soundInput.disabled = disabled;
  }

  function paintPatternButtons() {
    patternButtons.forEach((button) => {
      const on = button.dataset.rhythmPattern === currentPattern().id;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function paintSound() {
    const on = store.getSoundOn();
    soundInput.checked = on;
    soundCopyEl.textContent = on
      ? 'On. A drum bar counts you in. Each strum ticks.'
      : 'Off. The beat still runs, but it is silent.';
    hintEl.textContent = on
      ? 'Listen for four drum beats. Then tap on each D or U.'
      : 'Sound is off. The beat still runs. Turn on Sound to hear the drums and ticks.';
  }

  function updateBpmUi() {
    bpmEl.textContent = String(bpm);
    tempoInput.value = String(bpm);
    const fill = ((bpm - BPM_MIN) / (BPM_MAX - BPM_MIN)) * 100;
    tempoInput.style.setProperty('--fill', `${fill}%`);
    tempoInput.setAttribute('aria-valuetext', `${bpm} beats per minute`);
    stageEl.dataset.bpm = String(bpm);
  }

  function updateLabels() {
    const pattern = currentPattern();
    const total = patternStrumCount(pattern) * BARS;
    setupTagEl.textContent = `${pattern.name} · ${bpm} BPM`;
    stagePatternEl.textContent = pattern.name;
    totalLabelEl.textContent = `${total} ${total === 1 ? 'strum' : 'strums'} · ${BARS} bars`;
    whereEl.textContent = pattern.where;
    stageEl.dataset.pattern = pattern.id;
    stageEl.dataset.steps = String(pattern.strokes.length);
    stageEl.dataset.stepsPerBeat = String(Math.max(1, Number(pattern.stepsPerBeat) || 1));
    stageEl.dataset.bpm = String(bpm);
  }

  function renderGrid() {
    const pattern = currentPattern();
    const steps = pattern.strokes.length;
    gridEl.style.setProperty('--steps', String(steps));
    gridEl.classList.toggle('is-dense', steps >= 12);
    gridEl.classList.toggle('is-ultra', steps >= 16);
    gridEl.setAttribute('aria-label', `${pattern.name}. ${patternAria(pattern)}.`);
    cellsEl.innerHTML = pattern.strokes.map((stroke, index) => {
      const letter = letterFor(stroke);
      const pick = pattern.picks && pattern.picks[index]
        ? `<span class="rhythm-pick" aria-hidden="true">${esc(pattern.picks[index])}</span>`
        : stroke === 'mute'
          ? '<span class="rhythm-pick" aria-hidden="true">mute</span>'
          : '';
      return `<span class="rhythm-cell is-${stroke}" data-rhythm-cell="${index}" data-stroke="${stroke}" data-letter="${letter}">
        <span class="rhythm-letter">${letter}</span>${pick}
      </span>`;
    }).join('');
    countsEl.innerHTML = pattern.strokes.map((_, index) => {
      const info = beatInfo(pattern, index);
      return `<span class="rhythm-count-label${info.isBeat ? ' is-beat' : ''}">${esc(countLabelFor(pattern, index))}</span>`;
    }).join('');
    cellEls = Array.from(cellsEl.querySelectorAll('[data-rhythm-cell]'));
    activeCell = -1;
  }

  function refreshBest() {
    const pattern = currentPattern();
    const entry = store.getRhythmTapBest(pattern.id, bpm);
    bestNowEl.textContent = entry
      ? `Best: ${entry.accuracy}% (${entry.onTime} on time of ${entry.total})`
      : 'Best: not played yet';
    const all = store.getRhythmTap();
    const entries = Object.entries(all.best)
      .sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0))
      .slice(0, 6);
    if (!entries.length) {
      bestListEl.innerHTML = '<li class="rhythm-best-empty">No saved scores yet. Finish a run to set your best.</li>';
      return;
    }
    bestListEl.innerHTML = entries.map(([key, item]) => {
      const [patternId, tempo] = key.split('|');
      const match = STRUM_PATTERNS.find((itemPattern) => itemPattern.id === patternId);
      const label = `${match ? match.name : patternId} · ${tempo} BPM`;
      return `<li><span>${esc(label)}</span><strong>${item.accuracy}%</strong></li>`;
    }).join('');
  }

  function clearActiveCell() {
    if (activeCell >= 0 && cellEls[activeCell]) cellEls[activeCell].classList.remove('is-current');
    activeCell = -1;
    delete stageEl.dataset.step;
  }

  function paintActiveCell(step) {
    if (step === activeCell) return;
    if (activeCell >= 0 && cellEls[activeCell]) cellEls[activeCell].classList.remove('is-current');
    activeCell = step;
    const pattern = currentPattern();
    if (step >= 0 && cellEls[step] && pattern.strokes[step] !== 'rest') {
      cellEls[step].classList.add('is-current');
    }
    stageEl.dataset.step = String(step);
  }

  function clearCountDots() {
    countDots.forEach((dot) => dot.classList.remove('is-on'));
    delete stageEl.dataset.countin;
  }

  function paintCountDots(count) {
    countDots.forEach((dot, index) => dot.classList.toggle('is-on', index < count));
    stageEl.dataset.countin = String(count);
  }

  function clearPadFlash() {
    tapPad.classList.remove('is-on-time', 'is-close', 'is-off', 'is-miss', 'is-pressed');
  }

  function clearRunTimers() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (feedbackTimer) {
      window.clearTimeout(feedbackTimer);
      feedbackTimer = 0;
    }
    if (padFlashTimer) {
      window.clearTimeout(padFlashTimer);
      padFlashTimer = 0;
    }
  }

  function closeAudio() {
    if (!audioCtx) return;
    const old = audioCtx;
    audioCtx = null;
    try {
      if (old.state !== 'closed' && typeof old.close === 'function') {
        const closing = old.close();
        if (closing && typeof closing.catch === 'function') closing.catch(() => {});
      }
    } catch { /* audio can already be closed */ }
  }

  function resetStageIdle(message) {
    phase = 'idle';
    stageEl.dataset.phase = 'idle';
    delete stageEl.dataset.runStart;
    delete stageEl.dataset.barMs;
    delete stageEl.dataset.stepMs;
    delete stageEl.dataset.beatMs;
    delete stageEl.dataset.totalTargets;
    delete stageEl.dataset.bars;
    delete stageEl.dataset.countInBeats;
    delete stageEl.dataset.audio;
    delete stageEl.dataset.onTime;
    delete stageEl.dataset.taps;
    delete stageEl.dataset.extra;
    stageEl.hidden = false;
    resultEl.hidden = true;
    markerEl.style.left = '0%';
    clearActiveCell();
    clearCountDots();
    clearPadFlash();
    phaseLabelEl.textContent = 'Ready';
    barLabelEl.textContent = `${BARS} bars`;
    tapPad.disabled = true;
    tapMainEl.textContent = 'TAP';
    tapSubEl.textContent = 'Press Start. Then tap here on each D or U.';
    startBtn.hidden = false;
    startBtn.disabled = false;
    stopBtn.hidden = true;
    liveOnEl.textContent = '0';
    liveTapsEl.textContent = '0';
    feedbackEl.dataset.kind = '';
    feedbackEl.textContent = message || 'Press Start. Listen for 4 beats. Then tap on each D or U.';
    updateLabels();
  }

  function updateLive() {
    liveOnEl.textContent = String(stats.onTime);
    liveTapsEl.textContent = String(stats.hits + stats.extra);
    stageEl.dataset.onTime = String(stats.onTime);
    stageEl.dataset.taps = String(stats.hits + stats.extra);
    stageEl.dataset.extra = String(stats.extra);
  }

  function setFeedback(text, kind) {
    feedbackEl.textContent = text;
    feedbackEl.dataset.kind = kind || '';
  }

  function flashPad(kind) {
    clearPadFlash();
    const cls = kind === 'on-time'
      ? 'is-on-time'
      : kind === 'close'
        ? 'is-close'
        : kind === 'off'
          ? 'is-off'
          : 'is-miss';
    tapPad.classList.add(cls, 'is-pressed');
    if (padFlashTimer) window.clearTimeout(padFlashTimer);
    padFlashTimer = window.setTimeout(() => {
      padFlashTimer = 0;
      clearPadFlash();
    }, FEEDBACK_MS);
  }

  function enterPlaying() {
    phase = 'playing';
    stageEl.dataset.phase = 'playing';
    phaseLabelEl.textContent = 'Playing';
    barLabelEl.textContent = `Bar 1 of ${BARS}`;
    lastBarShown = 1;
    lastStepShown = -1;
    clearCountDots();
    markerEl.style.left = '0%';
    tapPad.disabled = false;
    tapMainEl.textContent = 'TAP';
    tapSubEl.textContent = 'Tap here on each D or U.';
    setFeedback('Tap the big pad on each D or U.', '');
  }

  function frame(now) {
    rafId = 0;
    if (phase !== 'countin' && phase !== 'playing') return;
    if (phase === 'countin') {
      if (now >= runStartPerf) {
        enterPlaying();
        rafId = window.requestAnimationFrame(frame);
        return;
      }
      if (now < startPerf) {
        paintCountDots(0);
      } else {
        const count = Math.max(1, Math.min(COUNT_IN_BEATS, Math.floor((now - startPerf) / beatMs) + 1));
        paintCountDots(count);
      }
      rafId = window.requestAnimationFrame(frame);
      return;
    }
    if (now >= runEndPerf) {
      finishRun();
      return;
    }
    const elapsed = Math.max(0, now - runStartPerf);
    const barFloat = elapsed / barMs;
    const barIdx = Math.min(BARS - 1, Math.floor(barFloat));
    const barProgress = Math.max(0, Math.min(1, barFloat - barIdx));
    markerEl.style.left = `${(barProgress * 100).toFixed(2)}%`;
    const pattern = currentPattern();
    const stepIdx = Math.min(pattern.strokes.length - 1, Math.floor((elapsed % barMs) / stepMs));
    if (stepIdx !== lastStepShown) {
      lastStepShown = stepIdx;
      paintActiveCell(stepIdx);
    }
    if (barIdx + 1 !== lastBarShown) {
      lastBarShown = barIdx + 1;
      barLabelEl.textContent = `Bar ${lastBarShown} of ${BARS}`;
    }
    rafId = window.requestAnimationFrame(frame);
  }

  async function startRun() {
    if (isActive()) return;
    const token = ++runSeq;
    const pattern = currentPattern();
    const stepsPerBeat = Math.max(1, Number(pattern.stepsPerBeat) || 1);
    beatMs = 60000 / bpm;
    barMs = beatMs * 4;
    stepMs = beatMs / stepsPerBeat;
    const offsets = [];
    for (let bar = 0; bar < BARS; bar += 1) {
      pattern.strokes.forEach((stroke, step) => {
        if (stroke === 'rest') return;
        offsets.push({ offsetMs: bar * barMs + step * stepMs, bar, step, hit: false, time: 0 });
      });
    }
    targets = offsets;
    stats = emptyStats();
    lastBarShown = 0;
    lastStepShown = -1;
    resultEl.hidden = true;
    stageEl.hidden = false;
    setControlsDisabled(true);
    startBtn.hidden = true;
    startBtn.disabled = true;
    stopBtn.hidden = false;
    tapPad.disabled = true;
    clearPadFlash();
    clearActiveCell();
    clearCountDots();
    markerEl.style.left = '0%';
    phase = 'countin';
    stageEl.dataset.phase = 'countin';
    stageEl.dataset.pattern = pattern.id;
    stageEl.dataset.steps = String(pattern.strokes.length);
    stageEl.dataset.stepsPerBeat = String(stepsPerBeat);
    stageEl.dataset.totalTargets = String(targets.length);
    stageEl.dataset.bars = String(BARS);
    stageEl.dataset.countInBeats = String(COUNT_IN_BEATS);
    stageEl.dataset.bpm = String(bpm);
    phaseLabelEl.textContent = 'Count in';
    barLabelEl.textContent = `${BARS} bars`;
    tapMainEl.textContent = 'GET READY';
    tapSubEl.textContent = 'Listen for 4 drum beats.';
    feedbackEl.dataset.kind = '';
    feedbackEl.textContent = 'Get ready. Count in: 1 2 3 4.';
    liveOnEl.textContent = '0';
    liveTapsEl.textContent = '0';
    stageEl.dataset.onTime = '0';
    stageEl.dataset.taps = '0';
    stageEl.dataset.extra = '0';

    let audioReady = false;
    if (store.getSoundOn()) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (Ctor) {
        try { audioCtx = new Ctor(); } catch { audioCtx = null; }
      }
      if (audioCtx) {
        try { await audioCtx.resume(); } catch { /* the run still works without audio */ }
        if (token !== runSeq || phase !== 'countin') {
          closeAudio();
          return;
        }
        audioReady = audioCtx.state === 'running';
      }
    }

    startPerf = performance.now() + START_DELAY_MS;
    runStartPerf = startPerf + COUNT_IN_BEATS * beatMs;
    runEndPerf = runStartPerf + BARS * barMs;
    targets.forEach((target) => { target.time = runStartPerf + target.offsetMs; });

    if (audioReady && audioCtx) {
      try {
        const perfNow = performance.now();
        const ctxNow = audioCtx.currentTime;
        startPerf = perfNow + START_DELAY_MS;
        runStartPerf = startPerf + COUNT_IN_BEATS * beatMs;
        runEndPerf = runStartPerf + BARS * barMs;
        targets.forEach((target) => { target.time = runStartPerf + target.offsetMs; });
        const countInStartCtx = ctxNow + START_DELAY_MS / 1000;
        scheduleDrumBar(audioCtx, '4/4', countInStartCtx, beatMs / 1000);
        const runStartCtx = countInStartCtx + (COUNT_IN_BEATS * beatMs) / 1000;
        targets.forEach((target) => {
          try {
            playClick(audioCtx, runStartCtx + target.offsetMs / 1000, target.step === 0);
          } catch { /* keep the run going */ }
        });
        stageEl.dataset.audio = 'on';
      } catch {
        audioReady = false;
        stageEl.dataset.audio = 'off';
      }
    } else {
      stageEl.dataset.audio = 'off';
    }

    if (token !== runSeq || phase !== 'countin') {
      closeAudio();
      return;
    }
    stageEl.dataset.runStart = String(runStartPerf);
    stageEl.dataset.barMs = barMs.toFixed(3);
    stageEl.dataset.stepMs = stepMs.toFixed(3);
    stageEl.dataset.beatMs = beatMs.toFixed(3);
    rafId = window.requestAnimationFrame(frame);
  }

  function handleTap(tapTime) {
    if (phase !== 'countin' && phase !== 'playing') return;
    const time = Number.isFinite(Number(tapTime)) && Number(tapTime) > 0 ? Number(tapTime) : performance.now();
    if (phase === 'countin') {
      const first = targets[0];
      if (!first) return;
      // Let a tap just before the first strum count as early, and let a tap at
      // the first strum count even if the next frame has not run yet.
      if (time < first.time - MATCH_WINDOW_MS) return;
      if (time >= runStartPerf) enterPlaying();
    }
    let bestIndex = -1;
    let bestAbs = Infinity;
    for (let i = 0; i < targets.length; i += 1) {
      const target = targets[i];
      if (target.hit) continue;
      const diff = time - target.time;
      const abs = Math.abs(diff);
      if (abs <= MATCH_WINDOW_MS && abs < bestAbs) {
        bestAbs = abs;
        bestIndex = i;
      }
    }
    if (bestIndex < 0) {
      stats.extra += 1;
      updateLive();
      setFeedback('Extra tap. Wait for the next D or U.', 'miss');
      flashPad('miss');
      return;
    }
    const target = targets[bestIndex];
    target.hit = true;
    const diff = time - target.time;
    stats.hits += 1;
    stats.diffSum += diff;
    if (Math.abs(diff) <= ON_TIME_MS) {
      stats.onTime += 1;
      setFeedback('On time!', 'on-time');
      flashPad('on-time');
    } else if (Math.abs(diff) <= CLOSE_MS) {
      stats.close += 1;
      setFeedback(diff < 0 ? 'Close. A little early.' : 'Close. A little late.', 'close');
      flashPad('close');
    } else if (diff < 0) {
      stats.early += 1;
      setFeedback('Early. Wait for the beat.', 'early');
      flashPad('off');
    } else {
      stats.late += 1;
      setFeedback('Late. Tap sooner.', 'late');
      flashPad('off');
    }
    updateLive();
  }

  function stopRun() {
    if (!isActive()) return;
    runSeq += 1;
    clearRunTimers();
    closeAudio();
    targets = [];
    stats = emptyStats();
    setControlsDisabled(false);
    resetStageIdle('Stopped. No score saved.');
    showToast('Run stopped. No score saved.', 'info');
  }

  function finishRun() {
    if (!isActive()) return;
    runSeq += 1;
    clearRunTimers();
    closeAudio();
    phase = 'result';
    stageEl.dataset.phase = 'result';
    const pattern = currentPattern();
    const total = targets.length;
    const missed = Math.max(0, total - stats.hits);
    const extra = stats.extra;
    const denominator = total + extra;
    const accuracy = denominator > 0
      ? Math.max(0, Math.min(100, Math.round(((stats.onTime + stats.close * 0.5) / denominator) * 100)))
      : 0;
    const average = stats.hits ? stats.diffSum / stats.hits : 0;
    const timing = timingWords(stats.hits, average);
    const saveResult = store.recordRhythmTapRun(pattern.id, bpm, {
      onTime: stats.onTime,
      close: stats.close,
      early: stats.early,
      late: stats.late,
      extra,
      total,
      accuracy
    });
    const coinResult = recordRhythmTapFinish();

    resultScoreEl.innerHTML = `${accuracy}<small>%</small>`;
    resultTitleEl.textContent = `You got ${stats.onTime} on time out of ${total}.`;
    resultAccuracyEl.textContent = `Accuracy: ${accuracy}%. Close taps count as half. Extra taps lower the score.`;
    resultTimingEl.textContent = `Average timing: ${timing}`;
    resultBreakdownEl.textContent = `Close: ${stats.close} · Early: ${stats.early} · Late: ${stats.late} · Missed: ${missed} · Extra taps: ${extra}`;
    resultBestEl.textContent = saveResult.newBest
      ? `New best score for ${pattern.name} at ${bpm} BPM: ${saveResult.best}%.`
      : `Best score for ${pattern.name} at ${bpm} BPM: ${saveResult.best}%.`;
    resultCoinsEl.textContent = coinResult.rhythmCoins > 0
      ? `+${coinResult.rhythmCoins} coins for your first finished run today.`
      : "Today's Rhythm Tap coins are already saved. Come back tomorrow.";
    const extras = [];
    if (coinResult.dayCoins > 0) extras.push(`First practice today: +${coinResult.dayCoins} coins.`);
    if (!saveResult.saved || !coinResult.saved) extras.push('This browser did not let the app save it.');
    resultExtraEl.hidden = extras.length === 0;
    resultExtraEl.textContent = extras.join(' ');

    stageEl.hidden = true;
    resultEl.hidden = false;
    clearCountDots();
    clearActiveCell();
    clearPadFlash();
    tapPad.disabled = true;
    startBtn.hidden = false;
    startBtn.disabled = false;
    stopBtn.hidden = true;
    setControlsDisabled(false);
    refreshBest();

    const toastBits = [`Run complete! ${stats.onTime} on time.`, `${accuracy}% accuracy.`];
    if (coinResult.rhythmCoins > 0) toastBits.push(`+${coinResult.rhythmCoins} coins.`);
    showToast(toastBits.join(' '), 'ok');
    playSuccess();
  }

  function onPatternClick(event) {
    if (isActive()) return;
    const button = event.target && event.target.closest ? event.target.closest('[data-rhythm-pattern]') : null;
    if (!button || !patternsEl.contains(button) || button.disabled) return;
    const index = STRUM_PATTERNS.findIndex((pattern) => pattern.id === button.dataset.rhythmPattern);
    if (index < 0 || index === selectedPatternIndex) return;
    selectedPatternIndex = index;
    paintPatternButtons();
    renderGrid();
    resetStageIdle();
    refreshBest();
  }

  function onTempoInput() {
    if (isActive()) return;
    const next = Math.round(Number(tempoInput.value));
    if (!Number.isFinite(next)) return;
    bpm = Math.min(BPM_MAX, Math.max(BPM_MIN, next));
    updateBpmUi();
    if (phase === 'result') resetStageIdle();
    else updateLabels();
    refreshBest();
  }

  function onTempoStep(event) {
    if (isActive()) return;
    const delta = Number(event.currentTarget.dataset.rhythmTempoStep) || 0;
    bpm = Math.min(BPM_MAX, Math.max(BPM_MIN, bpm + delta));
    updateBpmUi();
    if (phase === 'result') resetStageIdle();
    else updateLabels();
    refreshBest();
  }

  function onSoundChange() {
    if (isActive()) {
      paintSound();
      return;
    }
    const saved = store.setSoundOn(Boolean(soundInput.checked));
    paintSound();
    if (!saved) showToast('This browser did not save the sound setting.', 'info');
  }

  function onStart() {
    if (isActive()) return;
    startRun();
  }

  function onTapPointerDown(event) {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    event.preventDefault();
    handleTap(event.timeStamp || performance.now());
  }

  function onTapClick(event) {
    if (event.detail === 0) {
      event.preventDefault();
      handleTap(performance.now());
    }
  }

  function onContextMenu(event) {
    event.preventDefault();
  }

  function onAgain() {
    if (isActive()) return;
    startRun();
  }

  function onChange() {
    if (isActive()) return;
    resetStageIdle();
    const reduce = typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (setupEl && typeof setupEl.scrollIntoView === 'function') {
      setupEl.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  }

  patternsEl.addEventListener('click', onPatternClick);
  tempoInput.addEventListener('input', onTempoInput);
  tempoStepBtns.forEach((button) => button.addEventListener('click', onTempoStep));
  soundInput.addEventListener('change', onSoundChange);
  startBtn.addEventListener('click', onStart);
  stopBtn.addEventListener('click', stopRun);
  tapPad.addEventListener('pointerdown', onTapPointerDown);
  tapPad.addEventListener('click', onTapClick);
  tapPad.addEventListener('contextmenu', onContextMenu);
  againBtn.addEventListener('click', onAgain);
  changeBtn.addEventListener('click', onChange);

  paintSound();
  paintPatternButtons();
  updateBpmUi();
  renderGrid();
  resetStageIdle();
  refreshBest();

  return () => {
    runSeq += 1;
    clearRunTimers();
    closeAudio();
    patternsEl.removeEventListener('click', onPatternClick);
    tempoInput.removeEventListener('input', onTempoInput);
    tempoStepBtns.forEach((button) => button.removeEventListener('click', onTempoStep));
    soundInput.removeEventListener('change', onSoundChange);
    startBtn.removeEventListener('click', onStart);
    stopBtn.removeEventListener('click', stopRun);
    tapPad.removeEventListener('pointerdown', onTapPointerDown);
    tapPad.removeEventListener('click', onTapClick);
    tapPad.removeEventListener('contextmenu', onContextMenu);
    againBtn.removeEventListener('click', onAgain);
    changeBtn.removeEventListener('click', onChange);
    pageEl.removeAttribute('data-rhythm-page');
  };
}
