// One-Minute Chord Change Challenge: pick a pair, get a 3-2-1 count in,
// tap for each clean change in 60 seconds, then save your best score on this phone.
// Optional Listen switch lets the mic hear the guitar and advance the target
// chord by itself. Tap always works, and listening stays in memory only.

import {
  CHORD_CHANGES_COUNTDOWN_MS,
  CHORD_CHANGES_GOAL_LINE,
  CHORD_CHANGES_PAIRS,
  CHORD_CHANGES_QUICK_PAIRS,
  CHORD_CHANGES_ROUND_MS,
  CHORD_CHANGES_TARGET_LINE,
  CHORD_CHANGE_PRACTICE_PAIRS,
  chordChangesBestLine,
  chordChangesPair,
  chordChangesPairForId,
  chordChangesPairFromNames,
  chordChangesKeepFingerHint,
  chordChangesPairLabel,
  chordChangesTargetLine,
  chordChangesTip,
  compareChangesToBest,
  formatChordChangesDate,
  formatChangesPerSecond,
  hardestChordChangePair,
  isLibraryChordName,
  randomChordPair,
  slowestChordChangePairs
} from '../chord-changes.js';
import { CHORD_LIBRARY, LIBRARY_TYPES } from '../chord-library.js';
import { changeTip } from '../chord-trainer.js';
import { chordDiagram } from '../diagrams.js';
import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { playBeep } from '../sound.js';
import { startMic } from '../mic.js';
import { createChordDrillListener } from '../chord-drill-listen.js';

const DEFAULT_HINT = 'Ready. Tap Start for a 3-2-1 count in.';
const CHORD_BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));

function chordInfo(name) {
  const chord = CHORD_BY_NAME.get(name) || CHORD_BY_NAME.get('Em');
  const shape = chord.shapes.find((item) => item.isEasy) || chord.shapes[0];
  return {
    name: chord.name,
    full: chord.full,
    shapeLabel: shape.isEasy ? 'Easy shape' : (shape.position || shape.label || 'Shape'),
    isEasy: Boolean(shape.isEasy),
    diagram: shape.diagram
  };
}

function pairLabel(pair) {
  return chordChangesPairLabel(pair.a, pair.b);
}

// A song-page Change drill link adds ?start=1 so one tap starts the countdown.
function shouldAutoStartChangeDrill() {
  try {
    const hash = String(window.location.hash || '');
    const queryAt = hash.indexOf('?');
    if (queryAt === -1) return false;
    return new URLSearchParams(hash.slice(queryAt + 1)).get('start') === '1';
  } catch { return false; }
}

function libraryOptionsHTML(selectedName) {
  return LIBRARY_TYPES.map((type) => {
    const group = CHORD_LIBRARY.filter((chord) => chord.type === type.id);
    return `<optgroup label="${esc(type.label)}">${group.map((chord) => (
      `<option value="${esc(chord.name)}"${chord.name === selectedName ? ' selected' : ''}>${esc(chord.name)} · ${esc(chord.full)}</option>`
    )).join('')}</optgroup>`;
  }).join('');
}

function pairMarkup(pair) {
  if (pair.random) {
    return `
      <span class="cc-pair-main"><strong>Random</strong><small>pair</small></span>
      <span class="cc-pair-meta">
        <span class="cc-diff cc-diff-${pair.difficultyClass}">${esc(pair.difficulty)}</span>
        <span class="cc-pair-best" data-cc-card-best>Any of 8</span>
      </span>`;
  }
  return `
    <span class="cc-pair-main"><strong>${esc(pair.a)}</strong> <span class="cc-pair-arrow" aria-hidden="true">→</span> <strong>${esc(pair.b)}</strong></span>
    <span class="cc-pair-meta">
      <span class="cc-diff cc-diff-${pair.difficultyClass}">${esc(pair.difficulty)}</span>
      <span class="cc-pair-best" data-cc-card-best>Best: 0</span>
    </span>`;
}

function quickPairMarkup(pair) {
  const chordA = chordInfo(pair.a);
  const chordB = chordInfo(pair.b);
  return `
    <span class="cc-quick-copy">
      <span class="cc-quick-pair"><strong>${esc(chordA.name)}</strong> <span class="cc-pair-arrow" aria-hidden="true">→</span> <strong>${esc(chordB.name)}</strong></span>
      <span class="cc-quick-note">Start drill</span>
    </span>
    <span class="cc-quick-diagrams">
      <span class="cc-quick-diagram" data-cc-quick-diagram="a">${chordDiagram(chordA.diagram)}</span>
      <span class="cc-quick-diagram" data-cc-quick-diagram="b">${chordDiagram(chordB.diagram)}</span>
    </span>`;
}

function drillMicMessage(error) {
  const name = error && error.name ? error.name : '';
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') {
    return 'Mic is blocked. Allow the microphone, or keep tapping Next yourself.';
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return 'No microphone found. Keep tapping Next yourself.';
  }
  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return 'The mic is busy. Keep tapping Next yourself.';
  }
  return 'The mic did not start. Keep tapping Next yourself.';
}

function chordSlotMarkup(slot) {
  return `
    <article class="cc-chord-card" data-cc-slot="${slot}">
      <span class="cc-slot-label">Chord ${slot === 'a' ? '1' : '2'}</span>
      <h3 class="cc-chord-name" data-cc-name="${slot}"></h3>
      <p class="cc-chord-full" data-cc-full="${slot}"></p>
      <div class="cc-diagram" data-cc-diagram="${slot}"></div>
      <p class="cc-shape-note" data-cc-shape="${slot}"></p>
    </article>`;
}

export function renderChordChanges(view, options = {}) {
  let wantedPair = options && typeof options.pairId === 'string' ? options.pairId : '';
  try { wantedPair = decodeURIComponent(wantedPair); } catch { /* keep the raw id */ }
  const savedStart = store.getChordChanges();
  let initialPair = wantedPair ? chordChangesPairForId(wantedPair, savedStart.history) : null;
  if (!initialPair && savedStart.lastPair) {
    initialPair = chordChangesPairFromNames(savedStart.lastPair.a, savedStart.lastPair.b);
  }
  if (!initialPair) initialPair = chordChangesPairFromNames('Em', 'C');

  let activePair = initialPair;
  let randomMode = false;
  let chosenConfig = CHORD_CHANGE_PRACTICE_PAIRS.find((pair) => pair.id === activePair.id) || activePair;
  let phase = 'idle';
  let changes = 0;
  let runToken = 0;
  let countdownLeft = 3;
  let countdownTimer = 0;
  let clockTimer = 0;
  let endAt = 0;
  let confirmOpen = false;
  let hardestPair = null;
  let listenOn = false;
  let listenStarting = false;
  let listenReader = null;
  let listenTimer = 0;
  let listenToken = 0;
  let listenSlot = 'a';
  let listenBaseTitle = '';
  const drillListener = createChordDrillListener({ target: activePair.a });

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('clock')} 60 seconds</span>`)}
    <div class="cc-page" data-chord-changes>
      <header class="page-head cc-head">
        <p class="eyebrow">Chord Change Challenge</p>
        <h1 class="page-title">One minute. <span class="hero-hot">How many changes?</span></h1>
        <p class="page-lede">Pick a pair. Tap the big button on each clean change, or turn Listen on and let the mic hear your guitar. Keep the beat and see your best score.</p>
        <p class="cc-target-line" data-cc-target>${esc(CHORD_CHANGES_TARGET_LINE)}</p>
      </header>

      <section class="sheet cc-next-card" aria-labelledby="cc-next-title" data-cc-next-card>
        <div class="section-head">
          <div>
            <p class="eyebrow">Your next step</p>
            <h2 id="cc-next-title">Work on these next</h2>
          </div>
          <span class="tag tag-ghost" data-cc-next-count>No scores yet</span>
        </div>
        <p class="cc-goal-line" data-cc-goal>${esc(CHORD_CHANGES_GOAL_LINE)}</p>
        <p class="cc-next-empty" data-cc-next-empty>No saved scores yet. Finish a round and your three slowest pairs will show here.</p>
        <ul class="cc-next-list" data-cc-next-list hidden></ul>
      </section>

      <a class="trainer-tools-link cc-prog-link" href="#/learn/progressions" data-cc-progression-trainer-link>
        <span class="trainer-tools-icon" aria-hidden="true">${icon('metro')}</span>
        <span class="trainer-tools-copy">
          <strong>Chord Progression Trainer</strong>
          <span>Practice Em and C, G D Em C and 12-bar blues with a steady click and a count-in.</span>
        </span>
        <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
      </a>

      <section class="sheet cc-picker-card" aria-labelledby="cc-picker-title" data-cc-picker>
        <div class="section-head">
          <div>
            <p class="eyebrow">Step 1 · Pick a pair</p>
            <h2 id="cc-picker-title">Choose your chords</h2>
          </div>
          <span class="tag tag-ghost" data-cc-picked-tag>${esc(pairLabel(activePair))}</span>
        </div>
        <div class="cc-quick-wrap" data-cc-quick-pairs>
          <p class="cc-subhead">Quick pairs <span>One tap starts the drill on that pair</span></p>
          <div class="cc-quick-list" role="group" aria-label="Quick pairs">
            ${CHORD_CHANGES_QUICK_PAIRS.map((pair) => `
              <button type="button" class="cc-quick" data-cc-quick="${pair.id}" data-cc-quick-a="${esc(pair.a)}" data-cc-quick-b="${esc(pair.b)}" aria-label="Start ${esc(pair.a)} to ${esc(pair.b)} drill" aria-pressed="false">
                ${quickPairMarkup(pair)}
              </button>`).join('')}
          </div>
        </div>
        <div class="cc-any" data-cc-any>
          <p class="cc-subhead">Pick any two chords <span>Choose chord A and chord B from the chord library</span></p>
          <div class="cc-any-grid">
            <label class="song-field cc-select-field">
              <span class="song-field-label">Chord A</span>
              <select data-cc-select="a" aria-label="Choose chord A">${libraryOptionsHTML(activePair.a)}</select>
            </label>
            <label class="song-field cc-select-field">
              <span class="song-field-label">Chord B</span>
              <select data-cc-select="b" aria-label="Choose chord B">${libraryOptionsHTML(activePair.b)}</select>
            </label>
          </div>
          <p class="cc-any-note">Chord A and Chord B can be any two chords in the library. Your last pair stays saved on this phone.</p>
        </div>
        <p class="cc-subhead cc-more-head">More pairs <span>Saved practice pairs and best scores</span></p>
        <div class="cc-pair-grid" role="group" aria-label="Chord pairs">
          ${CHORD_CHANGES_PAIRS.map((pair) => `
            <button type="button" class="cc-pair${pair.id === chosenConfig.id ? ' is-active' : ''}" data-cc-pair="${pair.id}" aria-pressed="${pair.id === chosenConfig.id ? 'true' : 'false'}">
              ${pairMarkup(pair)}
            </button>`).join('')}
        </div>
        <p class="cc-picker-note">Random picks one of the 8 pairs for you. Best scores, your last pair, and your last 10 drills save on this phone.</p>
      </section>

      <section class="sheet cc-challenge-card" data-cc-stage data-state="idle" aria-labelledby="cc-challenge-title">
        <div class="section-head">
          <div>
            <p class="eyebrow">Step 2 · 60 seconds</p>
            <h2 id="cc-challenge-title">Your challenge</h2>
          </div>
          <span class="tag tag-ghost" data-cc-state-tag>Ready</span>
        </div>

        <p class="cc-mode-note" data-cc-mode-note><strong>Tap or listen.</strong> Tap Next for each clean change, or switch Listen on and let the mic hear your guitar and advance for you. Tap always works.</p>

        <div class="cc-listen" data-cc-listen data-listen-state="off">
          <button type="button" class="cc-listen-toggle" role="switch" aria-checked="false" aria-label="Listen to my guitar with the microphone" data-cc-listen-toggle>
            <span class="cc-listen-track" aria-hidden="true"><span class="cc-listen-thumb"></span></span>
            <span class="cc-listen-copy">
              <strong>Listen</strong>
              <span data-cc-listen-desc>Off · let the mic hear your guitar</span>
            </span>
            <span class="cc-listen-badge" data-cc-listen-badge>Mic off</span>
          </button>
          <p class="cc-listen-guide" data-cc-listen-guide>Quiet room, phone near the sound hole, one strum, wait for the tick.</p>
          <p class="cc-listen-target" data-cc-listen-target-line hidden>Target: <strong data-cc-listen-target>Em</strong></p>
          <p class="cc-listen-heard" data-cc-listen-heard-line hidden>Heard: <strong data-cc-listen-heard>nothing yet</strong></p>
          <p class="cc-listen-status" data-cc-listen-status role="status" aria-live="polite">Mic off. Tap Next yourself, or switch Listen on.</p>
          <p class="cc-listen-confirm" data-cc-listen-confirm hidden>Heard it! ✓</p>
        </div>

        <div class="cc-chord-pair">
          ${chordSlotMarkup('a')}
          <span class="cc-chord-arrow" aria-hidden="true">→</span>
          ${chordSlotMarkup('b')}
        </div>
        <div class="finger-legend cc-legend" role="group" aria-label="Finger labels and diagram key" data-cc-legend>
          <span><b>T</b> thumb</span>
          <span><b>1</b> index</span>
          <span><b>2</b> middle</span>
          <span><b>3</b> ring</span>
          <span><b>4</b> pinky</span>
        </div>
        <p class="cc-change-tip"><strong>Change tip:</strong> <span data-cc-tip></span></p>
        <div class="cc-pair-goal">
          <p class="cc-pair-best-line" data-cc-pair-best>${esc(chordChangesBestLine(activePair, 0))}</p>
          <p class="cc-target-next" data-cc-pair-target>${esc(chordChangesTargetLine(0))}</p>
        </div>
        <p class="cc-keep-finger" data-cc-keep-finger>${esc(chordChangesKeepFingerHint(activePair.a, activePair.b))}</p>

        <div class="cc-stats">
          <div class="cc-stat cc-stat-time">
            <span>Time left</span>
            <strong data-cc-time role="timer" aria-live="off">60</strong>
            <small>seconds</small>
          </div>
          <div class="cc-stat cc-stat-count">
            <span>Clean changes</span>
            <strong data-cc-count aria-live="polite">0</strong>
            <small>in 60 seconds</small>
          </div>
        </div>
        <div class="progress cc-progress" role="progressbar" aria-valuemin="0" aria-valuemax="60" aria-valuenow="0" aria-label="Challenge time" data-cc-progress-bar><span data-cc-progress style="width:0%"></span></div>
        <p class="cc-status" data-cc-status role="status" aria-live="polite">${DEFAULT_HINT}</p>

        <div class="cc-actions">
          <button type="button" class="btn btn-primary btn-block cc-start-btn" data-cc-start aria-pressed="false">${icon('play')} Start challenge</button>
        </div>

        <button type="button" class="cc-tap-btn" data-cc-tap disabled aria-disabled="true" aria-label="Next chord: tap on each clean change">
          <span class="cc-tap-top">NEXT CHORD · TAP ON EACH CLEAN CHANGE</span>
          <strong class="cc-tap-count" data-cc-tap-count>0</strong>
          <span class="cc-tap-sub">Count it only when both chords sound clean</span>
        </button>
        <button type="button" class="cc-undo" data-cc-undo disabled>Undo last</button>

        <div class="cc-result" data-cc-result hidden>
          <span class="tag tag-yellow">${icon('check')} Time is up</span>
          <h3 data-cc-result-score>0 changes in a minute</h3>
          <p class="cc-result-rate" data-cc-result-rate></p>
          <p class="cc-result-pair" data-cc-result-pair></p>
          <p class="cc-result-best" data-cc-result-best></p>
          <p class="cc-result-compare" data-cc-result-compare></p>
          <p class="cc-result-tip" data-cc-result-tip></p>
          <div class="cc-result-actions">
            <button type="button" class="btn btn-primary" data-cc-again>Try again</button>
            <button type="button" class="btn btn-secondary" data-cc-pick-another>Pick another pair</button>
          </div>
        </div>

        <div class="cc-lead" data-cc-lead hidden aria-live="assertive">
          <span class="cc-lead-label">Get ready</span>
          <strong class="cc-lead-num" data-cc-lead-num>3</strong>
          <span class="cc-lead-sub">First clean change starts after the beep</span>
        </div>
      </section>

      <section class="sheet cc-best-card" aria-labelledby="cc-best-title">
        <div class="section-head">
          <div>
            <p class="eyebrow">Saved on this phone</p>
            <h2 id="cc-best-title">Your best scores</h2>
          </div>
          <span class="tag tag-ghost" data-cc-page-best>No scores yet</span>
        </div>
        <p class="cc-best-top" data-cc-best-top>No scores yet. Finish a round and your best saves here.</p>
        <ul class="cc-best-list" data-cc-best-list></ul>
        <p class="fineprint">Only your best number of clean changes for each pair, your last pair, and your last 10 drills are saved on this phone. This is a quiet practice tool.</p>
      </section>

      <section class="sheet cc-history-card" aria-labelledby="cc-history-title" data-cc-history-card>
        <div class="section-head">
          <div>
            <p class="eyebrow">Saved on this phone</p>
            <h2 id="cc-history-title">Last 10 drills</h2>
          </div>
          <span class="tag tag-ghost" data-cc-history-count>0 drills</span>
        </div>
        <div class="cc-hardest" data-cc-hardest hidden>
          <p class="cc-hardest-line" data-cc-hardest-line></p>
          <button type="button" class="btn btn-secondary cc-hardest-btn" data-cc-hardest-start hidden>Drill this pair again</button>
        </div>
        <table class="cc-history-table" data-cc-history-table aria-label="Last 10 drills">
          <thead>
            <tr>
              <th scope="col">Pair</th>
              <th scope="col">Changes</th>
              <th scope="col">Date</th>
            </tr>
          </thead>
          <tbody data-cc-history-body>
            <tr><td colspan="3" class="cc-history-empty" data-cc-history-empty>No drills yet.</td></tr>
          </tbody>
        </table>
        <div class="cc-history-actions">
          <button type="button" class="btn btn-secondary cc-clear-btn" data-cc-clear disabled>Clear history</button>
        </div>
        <div class="cc-confirm" data-cc-confirm role="group" aria-label="Confirm clear history" hidden>
          <p class="cc-confirm-text">Clear your best scores and last 10 drills? This cannot be undone.</p>
          <div class="cc-confirm-actions">
            <button type="button" class="btn btn-primary cc-confirm-yes" data-cc-clear-yes>Yes, clear history</button>
            <button type="button" class="btn btn-secondary cc-confirm-no" data-cc-clear-no>Cancel</button>
          </div>
        </div>
      </section>
    </div>`;

  const stageEl = view.querySelector('[data-cc-stage]');
  const pickerEl = view.querySelector('[data-cc-picker]');
  const pairButtons = Array.from(view.querySelectorAll('[data-cc-pair]'));
  const quickButtons = Array.from(view.querySelectorAll('[data-cc-quick]'));
  const selectEls = {
    a: view.querySelector('[data-cc-select="a"]'),
    b: view.querySelector('[data-cc-select="b"]')
  };
  const pickedTagEl = view.querySelector('[data-cc-picked-tag]');
  const stateTagEl = view.querySelector('[data-cc-state-tag]');
  const pairBestEl = view.querySelector('[data-cc-pair-best]');
  const pairTargetEl = view.querySelector('[data-cc-pair-target]');
  const nextCountEl = view.querySelector('[data-cc-next-count]');
  const nextEmptyEl = view.querySelector('[data-cc-next-empty]');
  const nextListEl = view.querySelector('[data-cc-next-list]');
  const tipEl = view.querySelector('[data-cc-tip]');
  const keepFingerEl = view.querySelector('[data-cc-keep-finger]');
  const timeEl = view.querySelector('[data-cc-time]');
  const countEl = view.querySelector('[data-cc-count]');
  const progressBarEl = view.querySelector('[data-cc-progress-bar]');
  const progressFillEl = view.querySelector('[data-cc-progress]');
  const statusEl = view.querySelector('[data-cc-status]');
  const startBtn = view.querySelector('[data-cc-start]');
  const tapBtn = view.querySelector('[data-cc-tap]');
  const tapCountEl = view.querySelector('[data-cc-tap-count]');
  const undoBtn = view.querySelector('[data-cc-undo]');
  const resultEl = view.querySelector('[data-cc-result]');
  const resultScoreEl = view.querySelector('[data-cc-result-score]');
  const resultRateEl = view.querySelector('[data-cc-result-rate]');
  const resultPairEl = view.querySelector('[data-cc-result-pair]');
  const resultBestEl = view.querySelector('[data-cc-result-best]');
  const resultCompareEl = view.querySelector('[data-cc-result-compare]');
  const resultTipEl = view.querySelector('[data-cc-result-tip]');
  const againBtn = view.querySelector('[data-cc-again]');
  const pickAnotherBtn = view.querySelector('[data-cc-pick-another]');
  const leadEl = view.querySelector('[data-cc-lead]');
  const leadNumEl = view.querySelector('[data-cc-lead-num]');
  const pageBestEl = view.querySelector('[data-cc-page-best]');
  const bestTopEl = view.querySelector('[data-cc-best-top]');
  const bestListEl = view.querySelector('[data-cc-best-list]');
  const historyCountEl = view.querySelector('[data-cc-history-count]');
  const historyBodyEl = view.querySelector('[data-cc-history-body]');
  const hardestEl = view.querySelector('[data-cc-hardest]');
  const hardestLineEl = view.querySelector('[data-cc-hardest-line]');
  const hardestBtn = view.querySelector('[data-cc-hardest-start]');
  const listenEl = view.querySelector('[data-cc-listen]');
  const listenToggle = view.querySelector('[data-cc-listen-toggle]');
  const listenDesc = view.querySelector('[data-cc-listen-desc]');
  const listenBadge = view.querySelector('[data-cc-listen-badge]');
  const listenGuideEl = view.querySelector('[data-cc-listen-guide]');
  const listenTargetLine = view.querySelector('[data-cc-listen-target-line]');
  const listenTargetEl = view.querySelector('[data-cc-listen-target]');
  const listenHeardLine = view.querySelector('[data-cc-listen-heard-line]');
  const listenHeardEl = view.querySelector('[data-cc-listen-heard]');
  const listenStatusEl = view.querySelector('[data-cc-listen-status]');
  const listenConfirmEl = view.querySelector('[data-cc-listen-confirm]');
  const clearBtn = view.querySelector('[data-cc-clear]');
  const confirmEl = view.querySelector('[data-cc-confirm]');
  const clearYesBtn = view.querySelector('[data-cc-clear-yes]');
  const clearNoBtn = view.querySelector('[data-cc-clear-no]');
  const slotEls = {
    a: {
      card: view.querySelector('.cc-chord-card[data-cc-slot="a"]'),
      name: view.querySelector('[data-cc-name="a"]'),
      full: view.querySelector('[data-cc-full="a"]'),
      diagram: view.querySelector('[data-cc-diagram="a"]'),
      shape: view.querySelector('[data-cc-shape="a"]')
    },
    b: {
      card: view.querySelector('.cc-chord-card[data-cc-slot="b"]'),
      name: view.querySelector('[data-cc-name="b"]'),
      full: view.querySelector('[data-cc-full="b"]'),
      diagram: view.querySelector('[data-cc-diagram="b"]'),
      shape: view.querySelector('[data-cc-shape="b"]')
    }
  };

  function isBusy() {
    return phase === 'countdown' || phase === 'running';
  }

  function refreshQuickDiagrams() {
    quickButtons.forEach((button) => {
      const pair = chordChangesPairFromNames(button.dataset.ccQuickA, button.dataset.ccQuickB);
      if (!pair) return;
      ['a', 'b'].forEach((slot) => {
        const target = button.querySelector(`[data-cc-quick-diagram="${slot}"]`);
        if (target) target.innerHTML = chordDiagram(chordInfo(pair[slot]).diagram);
      });
    });
  }

  function paintPair() {
    const chords = { a: chordInfo(activePair.a), b: chordInfo(activePair.b) };
    ['a', 'b'].forEach((slot) => {
      const chord = chords[slot];
      slotEls[slot].name.textContent = chord.name;
      slotEls[slot].full.textContent = chord.full;
      slotEls[slot].diagram.innerHTML = chordDiagram(chord.diagram);
      slotEls[slot].shape.textContent = chord.shapeLabel;
      if (slotEls[slot].card) {
        slotEls[slot].card.classList.toggle('is-easy', chord.isEasy);
        slotEls[slot].card.dataset.ccEasy = chord.isEasy ? 'true' : 'false';
      }
    });
    if (selectEls.a) selectEls.a.value = activePair.a;
    if (selectEls.b) selectEls.b.value = activePair.b;
    tipEl.textContent = changeTip(chords.a, chords.b);
    if (keepFingerEl) keepFingerEl.textContent = chordChangesKeepFingerHint(activePair.a, activePair.b);
    pickedTagEl.textContent = randomMode
      ? `Random: ${pairLabel(activePair)}`
      : pairLabel(activePair);
    paintListenTarget();
  }

  const OTHER_SLOT = { a: 'b', b: 'a' };

  function targetChord() {
    return activePair[listenSlot] || activePair.a;
  }

  function paintListenTarget() {
    const chord = targetChord();
    if (listenTargetEl) listenTargetEl.textContent = chord;
    ['a', 'b'].forEach((slot) => {
      if (slotEls[slot] && slotEls[slot].card) {
        slotEls[slot].card.classList.toggle('is-listen-target', listenOn && slot === listenSlot);
      }
    });
  }

  function setListenState(state, message) {
    listenEl.dataset.listenState = state;
    const badge = state === 'starting'
      ? 'Starting'
      : state === 'holding'
        ? 'Holding'
        : state === 'heard'
          ? 'Heard it'
          : state === 'wrong'
            ? 'Not yet'
            : listenOn
              ? 'Listening'
              : 'Mic off';
    listenBadge.textContent = badge;
    if (typeof message === 'string') listenStatusEl.textContent = message;
  }

  function restoreListenTitle() {
    if (!document.title.startsWith('Listening · ')) return;
    document.title = listenBaseTitle || 'Chord Change Challenge · LOUD';
  }

  function stopListenTimer() {
    if (listenTimer) {
      window.clearInterval(listenTimer);
      listenTimer = 0;
    }
  }

  function releaseMic() {
    listenToken += 1;
    listenStarting = false;
    listenOn = false;
    stopListenTimer();
    if (listenReader) {
      const reader = listenReader;
      listenReader = null;
      try { reader.close(); } catch { /* already closed */ }
    }
  }

  function paintListenOff(message) {
    listenToggle.setAttribute('aria-checked', 'false');
    listenToggle.removeAttribute('aria-busy');
    listenToggle.disabled = false;
    listenDesc.textContent = 'Off · let the mic hear your guitar';
    listenTargetLine.hidden = true;
    listenHeardLine.hidden = true;
    listenConfirmEl.hidden = true;
    listenEl.dataset.listenState = 'off';
    listenBadge.textContent = 'Mic off';
    if (message) listenStatusEl.textContent = message;
    drillListener.reset();
    listenSlot = 'a';
    drillListener.setTarget(activePair.a);
    paintListenTarget();
    restoreListenTitle();
  }

  function stopListening(message = 'Mic off. Keep tapping Next yourself.') {
    releaseMic();
    paintListenOff(message);
  }

  function resetListenTargetForDrill() {
    drillListener.reset();
    listenSlot = 'a';
    drillListener.setTarget(activePair.a);
    listenConfirmEl.hidden = true;
    paintListenTarget();
  }

  function advanceListenSlot() {
    listenSlot = OTHER_SLOT[listenSlot];
    drillListener.setTarget(targetChord());
    listenConfirmEl.hidden = true;
    paintListenTarget();
    return targetChord();
  }

  function paintListenHeard(res) {
    if (!res || !res.sounding || !res.notes || !res.notes.length) {
      listenHeardEl.textContent = 'nothing yet';
      return;
    }
    listenHeardEl.textContent = res.heardText || (res.heardNotes && res.heardNotes.length ? res.heardNotes.join(', ') : 'sound');
  }

  function applyListenResult(res) {
    if (!listenOn || !res) return;
    if (res.justHeard) {
      paintListenHeard(res);
      listenConfirmEl.hidden = false;
      listenConfirmEl.textContent = `Heard it! ✓ ${res.target}`;
      setListenState('heard', `Heard it! ${res.target} ✓ Next up: ${activePair[OTHER_SLOT[listenSlot]]}.`);
      playBeep();
      return;
    }
    if (res.state === 'heard') {
      listenConfirmEl.hidden = false;
      return;
    }
    if (res.advanced) {
      const from = activePair[listenSlot];
      const next = advanceListenSlot();
      if (phase === 'running') {
        changes = Math.min(999, changes + 1);
        paintControls();
      }
      listenHeardEl.textContent = 'nothing yet';
      setListenState('listening', `Heard it! ${from} ✓ Now listen for ${next}.`);
      return;
    }
    listenConfirmEl.hidden = true;
    paintListenHeard(res);
    if (res.state === 'silence' || !res.sounding) {
      setListenState('listening', `Heard nothing yet. Strum ${targetChord()} and hold it.`);
      return;
    }
    if (res.state === 'noise' || !res.notes || !res.notes.length) {
      setListenState('listening', `Sound, no clear chord yet. Strum ${targetChord()} closer to the phone.`);
      return;
    }
    if (res.state === 'holding') {
      setListenState('holding', `Heard ${res.heardText}. Hold ${targetChord()} steady...`);
      return;
    }
    if (res.state === 'wrong') {
      const missing = res.missing && res.missing.length ? ` Missing ${res.missing.join(', ')}.` : '';
      const tune = res.tuneText ? ` ${res.tuneText}.` : '';
      setListenState('wrong', `Heard ${res.heardText}. Stay on ${targetChord()}.${missing}${tune}`);
      return;
    }
    setListenState('listening', `Listening for ${targetChord()}. Strum it and hold.`);
  }

  function listenTick() {
    if (!listenOn || !listenReader) return;
    if (document.hidden) {
      stopListening('Mic off while the page is hidden. Tap Listen when you are back.');
      return;
    }
    if (phase === 'countdown') return;
    let buffer;
    try { buffer = listenReader.read(); } catch { return; }
    const res = drillListener.process(buffer, listenReader.sampleRate, performance.now());
    applyListenResult(res);
  }

  async function enableListening() {
    if (listenOn || listenStarting) return;
    listenStarting = true;
    listenToken += 1;
    const token = listenToken;
    listenBaseTitle = document.title || 'Chord Change Challenge · LOUD';
    listenToggle.setAttribute('aria-busy', 'true');
    listenEl.dataset.listenState = 'starting';
    listenBadge.textContent = 'Starting';
    listenDesc.textContent = 'Starting · allow mic access';
    listenStatusEl.textContent = 'Starting the microphone. Allow mic access if your phone asks.';
    try {
      const reader = await startMic({ fftSize: 8192 });
      if (token !== listenToken) {
        try { reader.close(); } catch { /* already closed */ }
        return;
      }
      if (document.hidden) {
        try { reader.close(); } catch { /* already closed */ }
        listenStarting = false;
        paintListenOff('Mic off while the page is hidden. Tap Listen when you are back.');
        return;
      }
      listenReader = reader;
      listenOn = true;
      listenStarting = false;
      listenToggle.removeAttribute('aria-busy');
      listenToggle.setAttribute('aria-checked', 'true');
      listenDesc.textContent = 'On · mic hears your guitar';
      listenBadge.textContent = 'Listening';
      listenEl.dataset.listenState = 'listening';
      resetListenTargetForDrill();
      listenTargetLine.hidden = false;
      listenHeardLine.hidden = false;
      listenHeardEl.textContent = 'nothing yet';
      listenConfirmEl.hidden = true;
      listenStatusEl.textContent = `Listening for ${targetChord()}. Strum it and hold.`;
      document.title = `Listening · ${listenBaseTitle}`;
      listenTimer = window.setInterval(listenTick, 80);
      listenTick();
    } catch (error) {
      if (token !== listenToken) return;
      listenStarting = false;
      listenReader = null;
      listenOn = false;
      stopListenTimer();
      paintListenOff(drillMicMessage(error));
      listenEl.dataset.listenState = 'error';
    }
  }

  function onListenToggle() {
    if (listenOn || listenStarting) {
      stopListening('Mic off. Tap Next yourself whenever you like.');
      return;
    }
    void enableListening();
  }

  function onVisibilityChange() {
    if (document.hidden && (listenOn || listenStarting || listenReader)) {
      stopListening('Mic off while the page is hidden. Tap Listen when you are back.');
    }
  }

  function onPageHide() {
    if (listenOn || listenStarting || listenReader) {
      stopListening('Mic off. Tap Listen when you come back.');
    }
  }

  function refreshHistory(history) {
    const list = Array.isArray(history) ? history : [];
    historyCountEl.textContent = `${list.length} ${list.length === 1 ? 'drill' : 'drills'}`;
    if (!list.length) {
      historyBodyEl.innerHTML = '<tr><td colspan="3" class="cc-history-empty" data-cc-history-empty>No drills yet.</td></tr>';
      return;
    }
    historyBodyEl.innerHTML = list.map((entry) => {
      const pair = chordChangesPairFromNames(entry.a, entry.b);
      const pairCell = pair
        ? esc(pairLabel(pair))
        : '<span class="cc-history-missing">not recorded</span>';
      return `
        <tr data-cc-history-row data-cc-history-pair="${pair ? esc(pairLabel(pair)) : 'not-recorded'}">
          <td>${pairCell}</td>
          <td><strong>${esc(String(entry.count))}</strong></td>
          <td>${esc(formatChordChangesDate(entry.at))}</td>
        </tr>`;
    }).join('');
  }

  function refreshHardest(history, busy) {
    hardestPair = hardestChordChangePair(history);
    if (!hardestPair) {
      hardestEl.hidden = true;
      hardestLineEl.textContent = '';
      hardestBtn.hidden = true;
      hardestBtn.disabled = true;
      hardestBtn.dataset.ccHardestA = '';
      hardestBtn.dataset.ccHardestB = '';
      hardestBtn.dataset.ccHardestId = '';
      return;
    }
    const minutes = hardestPair.changesPerMinute;
    hardestEl.hidden = false;
    hardestLineEl.innerHTML = `Your hardest pair: <strong>${esc(pairLabel(hardestPair))}</strong> · <strong>${minutes} ${minutes === 1 ? 'change' : 'changes'} per minute</strong>`;
    hardestBtn.hidden = false;
    hardestBtn.disabled = Boolean(busy);
    hardestBtn.dataset.ccHardestA = hardestPair.a;
    hardestBtn.dataset.ccHardestB = hardestPair.b;
    hardestBtn.dataset.ccHardestId = hardestPair.id;
    hardestBtn.setAttribute('aria-label', `Drill ${hardestPair.a} to ${hardestPair.b} again`);
  }

  function refreshNext(best, history, busy) {
    const pairs = slowestChordChangePairs(best, history);
    nextCountEl.textContent = pairs.length
      ? `${pairs.length} ${pairs.length === 1 ? 'pair' : 'pairs'}`
      : 'No scores yet';
    if (!pairs.length) {
      nextEmptyEl.hidden = false;
      nextListEl.innerHTML = '';
      nextListEl.hidden = true;
      return;
    }
    nextEmptyEl.hidden = true;
    nextListEl.hidden = false;
    nextListEl.innerHTML = pairs.map((pair) => `
      <li class="cc-next-item">
        <button type="button" class="cc-next-btn" data-cc-next-start data-cc-next-id="${esc(pair.id)}" data-cc-next-a="${esc(pair.a)}" data-cc-next-b="${esc(pair.b)}" aria-label="Start ${esc(pair.a)} to ${esc(pair.b)} drill"${busy ? ' disabled' : ''}>
          <span class="cc-next-pair">${esc(chordChangesBestLine(pair, pair.best))}</span>
          <span class="cc-next-target">${esc(chordChangesTargetLine(pair.best))}</span>
        </button>
      </li>`).join('');
  }

  function setConfirm(open) {
    confirmOpen = Boolean(open);
    confirmEl.hidden = !confirmOpen;
    clearBtn.hidden = confirmOpen;
  }

  function closeConfirm(returnFocus = false) {
    if (!confirmOpen) return;
    setConfirm(false);
    if (returnFocus && !clearBtn.disabled) clearBtn.focus({ preventScroll: true });
  }

  function hasSavedData() {
    const data = store.getChordChanges();
    return data.rounds > 0 || Object.keys(data.best || {}).length > 0 || (data.history || []).length > 0;
  }

  function openConfirm() {
    if (isBusy() || !hasSavedData()) return;
    setConfirm(true);
    clearNoBtn.focus({ preventScroll: true });
  }

  function refreshScores() {
    const data = store.getChordChanges();
    const best = data.best || {};
    const busy = isBusy();

    pairButtons.forEach((button) => {
      const id = button.dataset.ccPair;
      const pair = chordChangesPair(id);
      const on = id === chosenConfig.id;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
      button.disabled = busy;
      const cardBest = button.querySelector('[data-cc-card-best]');
      if (cardBest && !pair.random) {
        const score = Number(best[id] || 0);
        cardBest.textContent = `Best: ${score}`;
      }
    });

    quickButtons.forEach((button) => {
      const id = button.dataset.ccQuick;
      const on = !randomMode && id === activePair.id;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
      button.disabled = busy;
    });
    if (selectEls.a) selectEls.a.disabled = busy;
    if (selectEls.b) selectEls.b.disabled = busy;

    const scoredPairs = CHORD_CHANGE_PRACTICE_PAIRS.map((pair) => ({ ...pair }));
    const seen = new Set(scoredPairs.map((pair) => pair.id));
    Object.keys(best).forEach((id) => {
      if (seen.has(id)) return;
      const pair = chordChangesPairForId(id, data.history || []);
      if (pair) {
        seen.add(id);
        scoredPairs.push(pair);
      }
    });
    // Keep known quick pairs in the score pool for top best checks without
    // adding empty rows to the original eight-pair best list.
    CHORD_CHANGES_QUICK_PAIRS.forEach((pair) => {
      if (!seen.has(pair.id)) {
        seen.add(pair.id);
        scoredPairs.push(pair);
      }
    });

    const scored = scoredPairs
      .map((pair, index) => ({ pair, index, score: Number(best[pair.id] || 0) }))
      .sort((x, y) => y.score - x.score || x.index - y.index);
    const top = scored[0];
    if (top && top.score > 0) {
      pageBestEl.textContent = `Top best: ${top.score}`;
      bestTopEl.textContent = `Your best so far: ${top.score} ${top.score === 1 ? 'change' : 'changes'} on ${pairLabel(top.pair)}.`;
    } else {
      pageBestEl.textContent = 'No scores yet';
      bestTopEl.textContent = 'No scores yet. Finish a round and your best saves here.';
    }

    const listPairs = CHORD_CHANGE_PRACTICE_PAIRS.map((pair) => ({ ...pair }));
    const listSeen = new Set(listPairs.map((pair) => pair.id));
    Object.keys(best).forEach((id) => {
      if (listSeen.has(id)) return;
      const pair = chordChangesPairForId(id, data.history || []);
      if (pair) {
        listSeen.add(id);
        listPairs.push(pair);
      }
    });
    bestListEl.innerHTML = listPairs.map((pair) => {
      const score = Number(best[pair.id] || 0);
      const current = pair.id === activePair.id ? ' is-current' : '';
      return `
        <li class="cc-best-row${current}" data-cc-best-row data-cc-best-pair="${esc(pair.id)}">
          <span class="cc-best-pair">${esc(chordChangesBestLine(pair, score))}</span>
          <span class="cc-best-target">${esc(chordChangesTargetLine(score))}</span>
        </li>`;
    }).join('');

    const pairBest = Number(best[activePair.id] || 0);
    pairBestEl.textContent = chordChangesBestLine(activePair, pairBest);
    if (pairTargetEl) pairTargetEl.textContent = chordChangesTargetLine(pairBest);

    refreshHistory(data.history || []);
    refreshHardest(data.history || [], busy);
    refreshNext(best, data.history || [], busy);
    const hasSaved = data.rounds > 0 || Object.keys(best).length > 0 || (data.history || []).length > 0;
    clearBtn.disabled = busy || !hasSaved;
  }

  function paintControls() {
    countEl.textContent = String(changes);
    tapCountEl.textContent = String(changes);
    tapBtn.disabled = phase !== 'running';
    tapBtn.setAttribute('aria-disabled', phase === 'running' ? 'false' : 'true');
    undoBtn.disabled = phase !== 'running' || changes <= 0;
    undoBtn.setAttribute('aria-disabled', phase === 'running' && changes > 0 ? 'false' : 'true');
    startBtn.hidden = phase === 'done';
    if (phase === 'running' || phase === 'countdown') {
      startBtn.className = 'btn btn-stop btn-block cc-start-btn';
      startBtn.setAttribute('aria-pressed', 'true');
      startBtn.innerHTML = `${icon('pause')} Stop`;
    } else {
      startBtn.className = 'btn btn-primary btn-block cc-start-btn';
      startBtn.setAttribute('aria-pressed', 'false');
      startBtn.innerHTML = `${icon('play')} Start challenge`;
    }
  }

  function stopTimers() {
    if (countdownTimer) {
      window.clearTimeout(countdownTimer);
      countdownTimer = 0;
    }
    if (clockTimer) {
      window.clearInterval(clockTimer);
      clockTimer = 0;
    }
  }

  function paintIdle(message = DEFAULT_HINT) {
    closeConfirm(false);
    phase = 'idle';
    changes = 0;
    stageEl.dataset.state = 'idle';
    stateTagEl.textContent = 'Ready';
    timeEl.textContent = '60';
    progressFillEl.style.width = '0%';
    progressBarEl.setAttribute('aria-valuenow', '0');
    statusEl.textContent = message;
    resultEl.hidden = true;
    leadEl.hidden = true;
    paintPair();
    resetListenTargetForDrill();
    if (listenOn) {
      listenHeardEl.textContent = 'nothing yet';
      setListenState('listening', `Listening for ${activePair.a}. Strum it and hold.`);
    }
    paintControls();
    refreshScores();
  }

  function paintCountdown(count) {
    stageEl.dataset.state = 'countdown';
    stateTagEl.textContent = 'Get ready';
    leadEl.hidden = false;
    leadNumEl.textContent = String(count);
    timeEl.textContent = '60';
    progressFillEl.style.width = '0%';
    progressBarEl.setAttribute('aria-valuenow', '0');
    statusEl.textContent = `Get ready... ${count}`;
    resultEl.hidden = true;
    if (listenOn) {
      listenHeardEl.textContent = 'nothing yet';
      listenConfirmEl.hidden = true;
      setListenState('listening', `Get ready. Listening for ${activePair.a} starts after the count in.`);
    }
    paintControls();
    refreshScores();
  }

  function paintRunning() {
    stageEl.dataset.state = 'running';
    stateTagEl.textContent = 'Running';
    leadEl.hidden = true;
    statusEl.textContent = 'Tap on each clean change. Keep going.';
    resultEl.hidden = true;
    if (listenOn) {
      listenHeardEl.textContent = 'nothing yet';
      listenConfirmEl.hidden = true;
      setListenState('listening', `Listening for ${targetChord()}. Strum it and hold.`);
    }
    paintControls();
    refreshScores();
  }

  function paintDone(result, score) {
    phase = 'done';
    stageEl.dataset.state = 'done';
    stateTagEl.textContent = 'Time is up';
    timeEl.textContent = '0';
    progressFillEl.style.width = '100%';
    progressBarEl.setAttribute('aria-valuenow', '60');
    resultEl.hidden = false;
    resultScoreEl.textContent = `${score} ${score === 1 ? 'change' : 'changes'} in a minute`;
    const rate = formatChangesPerSecond(score);
    resultRateEl.textContent = `That is ${rate} ${rate === '1' ? 'change' : 'changes'} per second.`;
    resultPairEl.textContent = randomMode
      ? `${pairLabel(activePair)} · random pick`
      : `Chord pair: ${pairLabel(activePair)}`;
    resultBestEl.textContent = result.newBest
      ? `New best for this pair! Saved: ${result.best} ${result.best === 1 ? 'change' : 'changes'}.`
      : `Best for this pair: ${result.best} ${result.best === 1 ? 'change' : 'changes'}.`;
    resultCompareEl.textContent = compareChangesToBest(score, result.previousBest);
    resultTipEl.textContent = chordChangesTip(score);
    statusEl.textContent = `Time is up. You made ${score} ${score === 1 ? 'change' : 'changes'}.`;
    leadEl.hidden = true;
    paintControls();
    refreshScores();
  }

  function finishRound() {
    if (phase !== 'running') return;
    phase = 'done';
    stopTimers();
    runToken += 1;
    timeEl.textContent = '0';
    const score = changes;
    playBeep();
    const result = store.recordChordChangesRound(activePair.id, score, { a: activePair.a, b: activePair.b });
    paintDone(result, score);
  }

  function updateClock() {
    if (phase !== 'running') return;
    const leftMs = Math.max(0, endAt - performance.now());
    const elapsed = CHORD_CHANGES_ROUND_MS - leftMs;
    const percent = Math.min(100, Math.round((elapsed / CHORD_CHANGES_ROUND_MS) * 100));
    timeEl.textContent = String(Math.max(0, Math.ceil(leftMs / 1000)));
    progressFillEl.style.width = `${percent}%`;
    progressBarEl.setAttribute('aria-valuenow', String(Math.min(60, Math.round(elapsed / 1000))));
    if (leftMs <= 0) finishRound();
  }

  function beginRun(token) {
    if (token !== runToken) return;
    phase = 'running';
    changes = 0;
    endAt = performance.now() + CHORD_CHANGES_ROUND_MS;
    if (listenOn) resetListenTargetForDrill();
    paintRunning();
    playBeep();
    updateClock();
    clockTimer = window.setInterval(updateClock, 100);
  }

  function nextCountdown(token) {
    if (token !== runToken || phase !== 'countdown') return;
    countdownLeft -= 1;
    if (countdownLeft <= 0) {
      beginRun(token);
      return;
    }
    paintCountdown(countdownLeft);
    countdownTimer = window.setTimeout(() => nextCountdown(token), CHORD_CHANGES_COUNTDOWN_MS);
  }

  function startRound() {
    if (isBusy()) return;
    closeConfirm(false);
    stopTimers();
    runToken += 1;
    const token = runToken;
    phase = 'countdown';
    countdownLeft = 3;
    changes = 0;
    endAt = 0;
    resetListenTargetForDrill();
    paintCountdown(3);
    countdownTimer = window.setTimeout(() => nextCountdown(token), CHORD_CHANGES_COUNTDOWN_MS);
  }

  function stopRound() {
    const wasBusy = isBusy();
    stopTimers();
    runToken += 1;
    paintIdle(wasBusy ? 'Stopped. No score saved. Tap Start to try again.' : DEFAULT_HINT);
  }

  function choosePair(pair, { random = false, save = true } = {}) {
    const normalized = chordChangesPairFromNames(pair.a, pair.b);
    if (!normalized) return;
    activePair = normalized;
    randomMode = random;
    chosenConfig = random
      ? chordChangesPair('random')
      : (CHORD_CHANGE_PRACTICE_PAIRS.find((item) => item.id === normalized.id) || normalized);
    if (save) store.setChordChangesLastPair(normalized.a, normalized.b);
    resetListenTargetForDrill();
    if (listenOn) {
      listenHeardEl.textContent = 'nothing yet';
      setListenState('listening', `Listening for ${activePair.a}. Strum it and hold.`);
    }
  }

  function drillPair(pair) {
    if (isBusy()) return;
    choosePair(pair);
    paintIdle(DEFAULT_HINT);
    startRound();
  }

  function onStart() {
    if (isBusy()) stopRound();
    else startRound();
  }

  function onTap() {
    if (phase !== 'running') return;
    changes = Math.min(999, changes + 1);
    if (listenOn) {
      const next = advanceListenSlot();
      listenHeardEl.textContent = 'nothing yet';
      setListenState('listening', `Manual Next. Now listen for ${next}.`);
    }
    paintControls();
  }

  function onUndo() {
    if (phase !== 'running' || changes <= 0) return;
    changes -= 1;
    if (listenOn) {
      const next = advanceListenSlot();
      listenHeardEl.textContent = 'nothing yet';
      setListenState('listening', `Undo. Listen for ${next}.`);
    }
    paintControls();
  }

  function onAgain() {
    if (isBusy()) return;
    startRound();
  }

  function onPickAnother() {
    stopTimers();
    runToken += 1;
    paintIdle('Pick a new pair above, then tap Start.');
    try {
      pickerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch { /* older browsers still keep the pair picker at the top */ }
    const activeBtn = pairButtons.find((button) => button.dataset.ccPair === chosenConfig.id)
      || quickButtons.find((button) => button.dataset.ccQuick === chosenConfig.id)
      || selectEls.a;
    if (activeBtn) activeBtn.focus({ preventScroll: true });
  }

  function onPairClick(event) {
    if (isBusy()) return;
    const button = event.currentTarget;
    const config = chordChangesPair(button.dataset.ccPair);
    if (config.random) {
      const next = randomChordPair(activePair.id);
      choosePair(next, { random: true, save: false });
      chosenConfig = config;
      store.setChordChangesLastPair(activePair.a, activePair.b);
    } else {
      choosePair(config);
    }
    paintIdle(DEFAULT_HINT);
  }

  function onQuickClick(event) {
    const button = event.currentTarget;
    const pair = chordChangesPairFromNames(button.dataset.ccQuickA, button.dataset.ccQuickB);
    if (pair) drillPair(pair);
  }

  function onHardestClick() {
    if (!hardestPair) return;
    drillPair(hardestPair);
  }

  function onNextClick(event) {
    const button = event.target.closest('[data-cc-next-start]');
    if (!button || button.disabled || isBusy()) return;
    const pair = chordChangesPairFromNames(button.dataset.ccNextA, button.dataset.ccNextB)
      || chordChangesPairForId(button.dataset.ccNextId, store.getChordChanges().history || []);
    if (pair) drillPair(pair);
  }

  function onSelectChange(event) {
    if (isBusy()) return;
    const slot = event.currentTarget.dataset.ccSelect;
    const picked = event.currentTarget.value;
    if (!isLibraryChordName(picked)) {
      paintPair();
      return;
    }
    let nextA = activePair.a;
    let nextB = activePair.b;
    if (slot === 'a') {
      if (picked === activePair.b) nextB = activePair.a;
      nextA = picked;
    } else {
      if (picked === activePair.a) nextA = activePair.b;
      nextB = picked;
    }
    const next = chordChangesPairFromNames(nextA, nextB);
    if (!next || next.a === next.b) {
      paintPair();
      return;
    }
    choosePair(next);
    paintIdle(DEFAULT_HINT);
  }

  function onLeftHanded() {
    refreshQuickDiagrams();
    paintPair();
  }

  function onClearClick() {
    openConfirm();
  }

  function onClearNo() {
    closeConfirm(true);
  }

  function onClearYes() {
    if (isBusy()) return;
    const saved = store.clearChordChanges();
    closeConfirm(false);
    paintIdle(saved ? 'History cleared. Your best scores and last 10 drills are gone.' : 'Could not clear saved history on this phone.');
  }

  function onConfirmKeydown(event) {
    if (event.key === 'Escape' && confirmOpen) {
      event.preventDefault();
      closeConfirm(true);
    }
  }

  pairButtons.forEach((button) => button.addEventListener('click', onPairClick));
  quickButtons.forEach((button) => button.addEventListener('click', onQuickClick));
  selectEls.a.addEventListener('change', onSelectChange);
  selectEls.b.addEventListener('change', onSelectChange);
  hardestBtn.addEventListener('click', onHardestClick);
  nextListEl.addEventListener('click', onNextClick);
  window.addEventListener('loud:left-handed', onLeftHanded);
  startBtn.addEventListener('click', onStart);
  tapBtn.addEventListener('click', onTap);
  undoBtn.addEventListener('click', onUndo);
  againBtn.addEventListener('click', onAgain);
  pickAnotherBtn.addEventListener('click', onPickAnother);
  clearBtn.addEventListener('click', onClearClick);
  clearYesBtn.addEventListener('click', onClearYes);
  clearNoBtn.addEventListener('click', onClearNo);
  confirmEl.addEventListener('keydown', onConfirmKeydown);
  listenToggle.addEventListener('click', onListenToggle);
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('pagehide', onPageHide);

  paintIdle();
  setListenState('off', 'Mic off. Tap Next yourself, or switch Listen on.');
  if (wantedPair && shouldAutoStartChangeDrill()) startRound();

  return () => {
    stopTimers();
    runToken += 1;
    releaseMic();
    restoreListenTitle();
    drillListener.reset();
    listenOn = false;
    listenStarting = false;
    pairButtons.forEach((button) => button.removeEventListener('click', onPairClick));
    quickButtons.forEach((button) => button.removeEventListener('click', onQuickClick));
    selectEls.a.removeEventListener('change', onSelectChange);
    selectEls.b.removeEventListener('change', onSelectChange);
    hardestBtn.removeEventListener('click', onHardestClick);
    nextListEl.removeEventListener('click', onNextClick);
    window.removeEventListener('loud:left-handed', onLeftHanded);
    startBtn.removeEventListener('click', onStart);
    tapBtn.removeEventListener('click', onTap);
    undoBtn.removeEventListener('click', onUndo);
    againBtn.removeEventListener('click', onAgain);
    pickAnotherBtn.removeEventListener('click', onPickAnother);
    clearBtn.removeEventListener('click', onClearClick);
    clearYesBtn.removeEventListener('click', onClearYes);
    clearNoBtn.removeEventListener('click', onClearNo);
    confirmEl.removeEventListener('keydown', onConfirmKeydown);
    listenToggle.removeEventListener('click', onListenToggle);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    window.removeEventListener('pagehide', onPageHide);
  };
}
