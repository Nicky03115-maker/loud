// Chord Change Trainer: pick two chords, change on the click for 60 seconds,
// then save the best score on this phone. No microphone needed.

import { CHORD_LIBRARY, LIBRARY_TYPES } from '../chord-library.js';
import { chordDiagram } from '../diagrams.js';
import { createClickLoop } from '../metronome.js';
import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { showToast } from '../toast.js';
import { playSuccess } from '../sound.js';
import {
  changeTip,
  estimateChanges,
  pairKey,
  TRAINER_BEATS,
  TRAINER_COUNTDOWN_MS,
  TRAINER_QUICK,
  TRAINER_ROUND_MS,
  TRAINER_SPEEDS,
  trainerChordByName
} from '../chord-trainer.js';
import {
  getBadges,
  recordTrainerFinish,
  TRAINER_BADGE_ROUNDS,
  TRAINER_COINS
} from '../extras.js';

const DEFAULT_HINT = 'No microphone needed. Tap Start and change on each click.';

function libraryOptionsHTML(selectedName) {
  return LIBRARY_TYPES.map((type) => {
    const group = CHORD_LIBRARY.filter((chord) => chord.type === type.id);
    return `<optgroup label="${esc(type.label)}">${group.map((chord) => (
      `<option value="${esc(chord.name)}"${chord.name === selectedName ? ' selected' : ''}>${esc(chord.name)} · ${esc(chord.full)}</option>`
    )).join('')}</optgroup>`;
  }).join('');
}

function bestListHTML(best) {
  const entries = Object.entries(best || {})
    .filter(([, score]) => Number(score) > 0)
    .sort((a, b) => a[0].localeCompare(b[0]));
  if (!entries.length) {
    return '<p class="trainer-bests-empty">No scores yet. Finish a 60-second round and your best saves here.</p>';
  }
  return `<ul class="trainer-best-list">${entries.map(([key, score]) => {
    const parts = key.split('|').filter(Boolean);
    const label = parts.length === 2 ? `${parts[0]} and ${parts[1]}` : parts.join(' and ');
    return `<li><span class="trainer-best-pair">${esc(label)}</span><strong>${Number(score)} changes</strong></li>`;
  }).join('')}</ul>`;
}

export function renderChordTrainer(view, options = {}) {
  let chordA = trainerChordByName('Em');
  let chordB = trainerChordByName('C');
  if (options && options.pairA && options.pairB) {
    const suggestedA = trainerChordByName(options.pairA);
    const suggestedB = trainerChordByName(options.pairB);
    if (suggestedA.name !== suggestedB.name) {
      chordA = suggestedA;
      chordB = suggestedB;
    }
  }
  let speed = TRAINER_SPEEDS[0];
  let beatsPerChord = 2;
  let phase = 'idle';
  let countdownLeft = 3;
  let countdownTimer = 0;
  let tickTimer = 0;
  let runId = 0;
  let changes = 0;
  let heldBeats = 0;
  let currentSlot = 'a';
  let endAt = 0;

  const trainerData = store.getChordTrainer();
  const badgeDef = getBadges().find((badge) => badge.id === 'chord-switcher');
  const badgeTarget = badgeDef ? badgeDef.target : TRAINER_BADGE_ROUNDS;
  const initialTip = changeTip(chordA, chordB);

  const slotMarkup = (slot, chord) => `
    <article class="trainer-chord-card" data-trainer-slot="${slot}">
      <span class="trainer-slot-label">Chord ${slot === 'a' ? '1' : '2'}</span>
      <h3 class="trainer-chord-name" data-trainer-name="${slot}">${esc(chord.name)}</h3>
      <p class="trainer-chord-full" data-trainer-full="${slot}">${esc(chord.full)}</p>
      <div class="trainer-diagram" data-trainer-diagram="${slot}">${chordDiagram(chord.diagram)}</div>
      <p class="trainer-shape-note" data-trainer-shape="${slot}">${esc(chord.shapeLabel)}</p>
    </article>`;

  const quickRow = (slot, chord) => `
    <div class="trainer-quick-row" role="group" aria-label="Quick picks for chord ${slot === 'a' ? '1' : '2'}">
      <span class="trainer-quick-label">Chord ${slot === 'a' ? '1' : '2'}</span>
      <div class="trainer-quick-buttons">
        ${TRAINER_QUICK.map((name) => (
          `<button type="button" class="trainer-quick-btn${name === chord.name ? ' is-active' : ''}" data-trainer-quick="${slot}" data-chord="${esc(name)}" aria-pressed="${name === chord.name ? 'true' : 'false'}">${esc(name)}</button>`
        )).join('')}
      </div>
    </div>`;

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('bolt')} No mic needed</span>`)}
    <header class="page-head trainer-head">
      <p class="eyebrow">Chord Change Trainer</p>
      <h1 class="page-title">Switch chords <span class="hero-hot">on the beat.</span></h1>
      <p class="page-lede">Pick two chords. Hold one, then change on the click. Keep going for 60 seconds.</p>
    </header>

    <section class="sheet trainer-setup-card" aria-labelledby="trainer-pick-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Step 1 · Pick two chords</p>
          <h2 id="trainer-pick-title">Your two chords</h2>
        </div>
        <span class="tag tag-ghost" data-trainer-pair-tag>${esc(chordA.name)} → ${esc(chordB.name)}</span>
      </div>
      <div class="trainer-pair-grid">
        ${slotMarkup('a', chordA)}
        ${slotMarkup('b', chordB)}
      </div>
      <p class="trainer-pair-best" data-trainer-pair-best></p>
      <div class="finger-legend trainer-legend" role="group" aria-label="Finger labels and diagram key">
        <span><b>T</b> thumb</span>
        <span><b>1</b> index</span>
        <span><b>2</b> middle</span>
        <span><b>3</b> ring</span>
        <span><b>4</b> pinky</span>
      </div>
      <div class="trainer-quick-rows">
        ${quickRow('a', chordA)}
        ${quickRow('b', chordB)}
      </div>
      <details class="trainer-any">
        <summary>
          <span class="trainer-any-title">Pick any two</span>
          <small>Use the chord library</small>
          <span class="trainer-any-arrow" aria-hidden="true">${icon('arrowRight')}</span>
        </summary>
        <div class="trainer-any-body">
          <div class="trainer-any-grid">
            <label class="song-field">
              <span class="song-field-label">Chord 1</span>
              <select data-trainer-select="a" aria-label="Pick any chord for chord 1">${libraryOptionsHTML(chordA.name)}</select>
            </label>
            <label class="song-field">
              <span class="song-field-label">Chord 2</span>
              <select data-trainer-select="b" aria-label="Pick any chord for chord 2">${libraryOptionsHTML(chordB.name)}</select>
            </label>
          </div>
          <p class="fineprint">Any two chords from the library. Some shapes are harder than others.</p>
        </div>
      </details>
      <div class="trainer-tip" role="note">
        <span class="trainer-tip-icon" aria-hidden="true">${icon('bolt')}</span>
        <p><strong>Change tip:</strong> <span data-trainer-tip>${esc(initialTip)}</span></p>
      </div>
    </section>

    <section class="sheet trainer-controls-card" aria-labelledby="trainer-speed-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Step 2 · Speed</p>
          <h2 id="trainer-speed-title">Pick the speed and beats</h2>
        </div>
      </div>
      <div class="trainer-choice-row trainer-speed-row" role="group" aria-label="Speed">
        ${TRAINER_SPEEDS.map((item) => `
          <button type="button" class="trainer-choice-btn${item.id === speed.id ? ' is-active' : ''}" data-trainer-speed="${item.id}" aria-pressed="${item.id === speed.id ? 'true' : 'false'}">
            <strong>${esc(item.label)}</strong>
            <span>${item.bpm} BPM</span>
          </button>`).join('')}
      </div>
      <p class="trainer-control-label">Beats for each chord</p>
      <div class="trainer-choice-row trainer-beats-row" role="group" aria-label="Beats for each chord">
        ${TRAINER_BEATS.map((count) => `
          <button type="button" class="trainer-choice-btn${count === beatsPerChord ? ' is-active' : ''}" data-trainer-beats="${count}" aria-pressed="${count === beatsPerChord ? 'true' : 'false'}">
            <strong>${count}</strong>
            <span>${count === 1 ? 'beat' : 'beats'}</span>
          </button>`).join('')}
      </div>
      <p class="trainer-estimate" data-trainer-estimate>About ${estimateChanges(speed.bpm, beatsPerChord)} changes in 60 seconds.</p>
    </section>

    <section class="sheet trainer-stage-card" data-trainer-stage data-state="idle" aria-label="Chord change trainer">
      <div class="trainer-stage-top">
        <p class="eyebrow" data-trainer-state-label>Ready</p>
        <span class="trainer-time" data-trainer-time>60s</span>
      </div>
      <div class="trainer-stage-main">
        <div class="trainer-current-wrap">
          <span class="trainer-stage-caption" data-trainer-caption>Hold this chord</span>
          <strong class="trainer-current" data-trainer-current>${esc(chordA.name)}</strong>
        </div>
        <div class="trainer-next-wrap" data-trainer-next-wrap>
          <span class="trainer-next-label">Next</span>
          <strong class="trainer-next" data-trainer-next>${esc(chordB.name)}</strong>
        </div>
      </div>
      <div class="trainer-round-progress progress" role="progressbar" aria-valuemin="0" aria-valuemax="60" aria-valuenow="0" aria-label="Round time" data-trainer-progress-bar><span data-trainer-progress style="width:0%"></span></div>
      <div class="trainer-live-row">
        <span class="trainer-live-chip">Changes: <strong data-trainer-changes>0</strong></span>
        <span class="trainer-live-chip">Rounds: <strong data-trainer-rounds>${trainerData.rounds}</strong></span>
      </div>
      <div class="trainer-score" data-trainer-score hidden>
        <div class="trainer-score-head">
          <span class="trainer-score-check" aria-hidden="true">${icon('check')}</span>
          <div>
            <p class="eyebrow">Round complete</p>
            <h3 data-trainer-score-title>You made 0 changes!</h3>
          </div>
        </div>
        <p class="trainer-score-line" data-trainer-score-best></p>
        <p class="trainer-score-line" data-trainer-score-coins></p>
        <p class="trainer-score-line" data-trainer-score-badge></p>
        <p class="trainer-score-note" data-trainer-score-extra></p>
      </div>
      <button type="button" class="btn btn-primary btn-block trainer-toggle-btn" data-trainer-toggle aria-pressed="false">${icon('play')} Start</button>
      <p class="trainer-hint" data-trainer-hint>${DEFAULT_HINT}</p>
    </section>

    <section class="sheet trainer-best-card" aria-labelledby="trainer-best-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Saved on this phone</p>
          <h2 id="trainer-best-title">Best scores</h2>
        </div>
        <span class="tag tag-ghost" data-trainer-badge-tag>Chord Switcher · 0/${badgeTarget}</span>
      </div>
      <div data-trainer-bests>${bestListHTML(trainerData.best)}</div>
      <p class="fineprint">Each pair saves its best number of changes. Finish ${badgeTarget} rounds for the Chord Switcher badge. The first finished round each day gives ${TRAINER_COINS} coins. No microphone needed.</p>
    </section>`;

  const quickButtons = Array.from(view.querySelectorAll('[data-trainer-quick]'));
  const speedButtons = Array.from(view.querySelectorAll('[data-trainer-speed]'));
  const beatButtons = Array.from(view.querySelectorAll('[data-trainer-beats]'));
  const selects = Array.from(view.querySelectorAll('[data-trainer-select]'));
  const slotEls = {
    a: view.querySelector('[data-trainer-slot="a"]'),
    b: view.querySelector('[data-trainer-slot="b"]')
  };
  const nameEls = {
    a: view.querySelector('[data-trainer-name="a"]'),
    b: view.querySelector('[data-trainer-name="b"]')
  };
  const fullEls = {
    a: view.querySelector('[data-trainer-full="a"]'),
    b: view.querySelector('[data-trainer-full="b"]')
  };
  const diagramEls = {
    a: view.querySelector('[data-trainer-diagram="a"]'),
    b: view.querySelector('[data-trainer-diagram="b"]')
  };
  const shapeEls = {
    a: view.querySelector('[data-trainer-shape="a"]'),
    b: view.querySelector('[data-trainer-shape="b"]')
  };
  const pairTagEl = view.querySelector('[data-trainer-pair-tag]');
  const pairBestEl = view.querySelector('[data-trainer-pair-best]');
  const tipEl = view.querySelector('[data-trainer-tip]');
  const estimateEl = view.querySelector('[data-trainer-estimate]');
  const stageEl = view.querySelector('[data-trainer-stage]');
  const stateLabelEl = view.querySelector('[data-trainer-state-label]');
  const captionEl = view.querySelector('[data-trainer-caption]');
  const currentEl = view.querySelector('[data-trainer-current]');
  const nextLabelEl = view.querySelector('.trainer-next-label');
  const nextEl = view.querySelector('[data-trainer-next]');
  const timeEl = view.querySelector('[data-trainer-time]');
  const progressBarEl = view.querySelector('[data-trainer-progress-bar]');
  const progressFillEl = view.querySelector('[data-trainer-progress]');
  const changesEl = view.querySelector('[data-trainer-changes]');
  const roundsEl = view.querySelector('[data-trainer-rounds]');
  const scoreEl = view.querySelector('[data-trainer-score]');
  const scoreTitleEl = view.querySelector('[data-trainer-score-title]');
  const scoreBestEl = view.querySelector('[data-trainer-score-best]');
  const scoreCoinsEl = view.querySelector('[data-trainer-score-coins]');
  const scoreBadgeEl = view.querySelector('[data-trainer-score-badge]');
  const scoreExtraEl = view.querySelector('[data-trainer-score-extra]');
  const toggleBtn = view.querySelector('[data-trainer-toggle]');
  const hintEl = view.querySelector('[data-trainer-hint]');
  const bestsEl = view.querySelector('[data-trainer-bests]');
  const badgeTagEl = view.querySelector('[data-trainer-badge-tag]');

  function currentChord() {
    return currentSlot === 'a' ? chordA : chordB;
  }

  function otherChord() {
    return currentSlot === 'a' ? chordB : chordA;
  }

  function setToggle(active, label) {
    const iconName = active ? 'pause' : 'play';
    toggleBtn.className = `btn ${active ? 'btn-stop' : 'btn-primary'} btn-block trainer-toggle-btn`;
    toggleBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
    toggleBtn.innerHTML = `${icon(iconName)} ${esc(label)}`;
  }

  function paintSlotHighlight() {
    slotEls.a.classList.toggle('is-current', phase === 'running' && currentSlot === 'a');
    slotEls.b.classList.toggle('is-current', phase === 'running' && currentSlot === 'b');
  }

  function refreshSetup() {
    const chords = { a: chordA, b: chordB };
    ['a', 'b'].forEach((slot) => {
      const chord = chords[slot];
      nameEls[slot].textContent = chord.name;
      fullEls[slot].textContent = chord.full;
      diagramEls[slot].innerHTML = chordDiagram(chord.diagram);
      shapeEls[slot].textContent = chord.shapeLabel;
    });

    quickButtons.forEach((button) => {
      const target = button.dataset.trainerQuick === 'a' ? chordA : chordB;
      const on = button.dataset.chord === target.name;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    selects.forEach((select) => {
      const target = select.dataset.trainerSelect === 'a' ? chordA : chordB;
      select.value = target.name;
    });

    speedButtons.forEach((button) => {
      const on = button.dataset.trainerSpeed === speed.id;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    beatButtons.forEach((button) => {
      const on = Number(button.dataset.trainerBeats) === beatsPerChord;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    const locked = phase === 'countdown' || phase === 'running';
    quickButtons.forEach((button) => { button.disabled = locked; });
    speedButtons.forEach((button) => { button.disabled = locked; });
    beatButtons.forEach((button) => { button.disabled = locked; });
    selects.forEach((select) => { select.disabled = locked; });

    const data = store.getChordTrainer();
    const key = pairKey(chordA, chordB);
    const best = data.best[key] || 0;
    pairBestEl.textContent = best
      ? `Best for ${chordA.name} → ${chordB.name}: ${best} changes`
      : `Best for ${chordA.name} → ${chordB.name}: not played yet`;
    pairTagEl.textContent = `${chordA.name} → ${chordB.name}`;
    tipEl.textContent = changeTip(chordA, chordB);
    estimateEl.textContent = `About ${estimateChanges(speed.bpm, beatsPerChord)} changes in 60 seconds.`;
    roundsEl.textContent = String(data.rounds);
    bestsEl.innerHTML = bestListHTML(data.best);
    badgeTagEl.textContent = data.rounds >= badgeTarget
      ? 'Chord Switcher unlocked'
      : `Chord Switcher · ${data.rounds}/${badgeTarget}`;
  }

  function pulseStage() {
    currentEl.classList.remove('is-pulse');
    stageEl.classList.remove('is-beat');
    void currentEl.offsetWidth;
    currentEl.classList.add('is-pulse');
    stageEl.classList.add('is-beat');
  }

  function paintIdle() {
    phase = 'idle';
    stageEl.dataset.state = 'idle';
    stateLabelEl.textContent = 'Ready';
    captionEl.textContent = 'Hold this chord';
    currentEl.textContent = chordA.name;
    nextLabelEl.textContent = 'Next';
    nextEl.textContent = chordB.name;
    timeEl.textContent = '60s';
    progressFillEl.style.width = '0%';
    progressBarEl.setAttribute('aria-valuenow', '0');
    changesEl.textContent = '0';
    scoreEl.hidden = true;
    hintEl.textContent = DEFAULT_HINT;
    currentEl.classList.remove('is-pulse');
    stageEl.classList.remove('is-beat');
    setToggle(false, 'Start');
    paintSlotHighlight();
    refreshSetup();
  }

  function paintCountdown(count) {
    stageEl.dataset.state = 'countdown';
    stateLabelEl.textContent = 'Get ready';
    captionEl.textContent = 'Starts in';
    currentEl.textContent = String(count);
    nextLabelEl.textContent = 'First';
    nextEl.textContent = chordA.name;
    timeEl.textContent = '60s';
    progressFillEl.style.width = '0%';
    progressBarEl.setAttribute('aria-valuenow', '0');
    changesEl.textContent = '0';
    scoreEl.hidden = true;
    hintEl.textContent = 'Get ready. The click starts with your first chord.';
    currentEl.classList.remove('is-pulse');
    stageEl.classList.remove('is-beat');
    pulseStage();
    setToggle(true, 'Stop');
    paintSlotHighlight();
    refreshSetup();
  }

  function paintChordState() {
    currentEl.textContent = currentChord().name;
    nextLabelEl.textContent = 'Next';
    nextEl.textContent = otherChord().name;
    paintSlotHighlight();
  }

  function paintRunning() {
    stageEl.dataset.state = 'running';
    stateLabelEl.textContent = 'Hold this chord';
    captionEl.textContent = 'Hold this chord';
    timeEl.textContent = '60s';
    scoreEl.hidden = true;
    hintEl.textContent = 'Change on the click. Keep going.';
    setToggle(true, 'Stop');
    paintChordState();
    pulseStage();
    refreshSetup();
  }

  function paintDone(result, score, coinResult, unlockedNow) {
    phase = 'done';
    stageEl.dataset.state = 'done';
    stateLabelEl.textContent = 'Round complete';
    captionEl.textContent = 'Great job';
    currentEl.textContent = 'Nice!';
    nextLabelEl.textContent = 'Best';
    nextEl.textContent = String(result.best);
    timeEl.textContent = '0s';
    progressFillEl.style.width = '100%';
    progressBarEl.setAttribute('aria-valuenow', '60');
    changesEl.textContent = String(score);
    scoreEl.hidden = false;
    scoreTitleEl.textContent = `You made ${score} ${score === 1 ? 'change' : 'changes'}!`;
    scoreBestEl.textContent = result.newBest
      ? `New best for ${chordA.name} → ${chordB.name}: ${result.best} changes!`
      : `Best for ${chordA.name} → ${chordB.name}: ${result.best} changes.`;
    scoreCoinsEl.textContent = coinResult.trainerCoins > 0
      ? `+${coinResult.trainerCoins} coins for your first finished round today.`
      : 'Today\'s trainer coins are already saved.';
    scoreBadgeEl.textContent = result.rounds >= badgeTarget
      ? (unlockedNow ? 'Chord Switcher badge unlocked!' : 'Chord Switcher badge already unlocked.')
      : `Chord Switcher badge: ${result.rounds}/${badgeTarget} rounds.`;
    const extras = [];
    if (coinResult.dayCoins > 0) extras.push(`First practice today: +${coinResult.dayCoins} coins.`);
    if (!result.saved || !coinResult.saved) extras.push('This browser did not let the app save it.');
    scoreExtraEl.textContent = extras.join(' ');
    scoreExtraEl.hidden = extras.length === 0;
    hintEl.textContent = 'Saved on this phone. Press Go again or pick a new pair.';
    currentEl.classList.remove('is-pulse');
    stageEl.classList.remove('is-beat');
    setToggle(false, 'Go again');
    paintSlotHighlight();
    refreshSetup();
  }

  function stopTimers() {
    if (countdownTimer) {
      window.clearTimeout(countdownTimer);
      countdownTimer = 0;
    }
    if (tickTimer) {
      window.clearInterval(tickTimer);
      tickTimer = 0;
    }
    clicker.stop();
  }

  function stopRound(showNote = true) {
    const wasActive = phase === 'countdown' || phase === 'running';
    stopTimers();
    runId += 1;
    paintIdle();
    if (showNote && wasActive) showToast('Round stopped. No score saved.', 'info');
  }

  function onBeat() {
    if (phase !== 'running') return;
    if (heldBeats >= beatsPerChord) {
      currentSlot = currentSlot === 'a' ? 'b' : 'a';
      heldBeats = 0;
      changes += 1;
      changesEl.textContent = String(changes);
      paintChordState();
    }
    heldBeats += 1;
    pulseStage();
  }

  const clicker = createClickLoop({ bpm: speed.bpm, onBeat });

  function updateRoundClock() {
    if (phase !== 'running') return;
    const leftMs = Math.max(0, endAt - Date.now());
    const elapsed = Math.min(TRAINER_ROUND_MS, TRAINER_ROUND_MS - leftMs);
    const percent = Math.round((elapsed / TRAINER_ROUND_MS) * 100);
    progressFillEl.style.width = `${percent}%`;
    progressBarEl.setAttribute('aria-valuenow', String(Math.min(60, Math.round(elapsed / 1000))));
    timeEl.textContent = `${Math.max(0, Math.ceil(leftMs / 1000))}s`;
    if (leftMs <= 0) finishRound();
  }

  function finishRound() {
    if (phase !== 'running') return;
    phase = 'done';
    const score = changes;
    stopTimers();
    runId += 1;

    const beforeRounds = store.getChordTrainer().rounds;
    const result = store.recordChordTrainerRound(chordA.name, chordB.name, score);
    const coinResult = recordTrainerFinish();
    const unlockedNow = beforeRounds < badgeTarget && result.rounds >= badgeTarget;

    paintDone(result, score, coinResult, unlockedNow);
    playSuccess();

    const toastBits = [`Round complete! ${score} ${score === 1 ? 'change' : 'changes'}.`];
    if (coinResult.trainerCoins > 0) toastBits.push(`+${coinResult.trainerCoins} coins.`);
    if (unlockedNow) toastBits.push('Chord Switcher badge unlocked!');
    showToast(toastBits.join(' '), 'ok');
  }

  function beginRound(token) {
    if (token !== runId) return;
    phase = 'running';
    changes = 0;
    heldBeats = 0;
    currentSlot = 'a';
    endAt = Date.now() + TRAINER_ROUND_MS;
    paintRunning();
    updateRoundClock();
    tickTimer = window.setInterval(updateRoundClock, 200);
    clicker.setBpm(speed.bpm);
    clicker.start();
  }

  function nextCountdown(token) {
    if (token !== runId || phase !== 'countdown') return;
    countdownLeft -= 1;
    if (countdownLeft <= 0) {
      beginRound(token);
      return;
    }
    paintCountdown(countdownLeft);
    countdownTimer = window.setTimeout(() => nextCountdown(token), TRAINER_COUNTDOWN_MS);
  }

  function startRound() {
    if (phase === 'countdown' || phase === 'running') return;
    stopTimers();
    runId += 1;
    const token = runId;
    phase = 'countdown';
    countdownLeft = 3;
    changes = 0;
    heldBeats = 0;
    currentSlot = 'a';
    paintCountdown(countdownLeft);
    countdownTimer = window.setTimeout(() => nextCountdown(token), TRAINER_COUNTDOWN_MS);
  }

  function chooseChord(slot, chord) {
    if (!chord || phase === 'countdown' || phase === 'running') return;
    if (slot === 'a') {
      if (chord.name === chordB.name) chordB = chordA;
      chordA = chord;
    } else {
      if (chord.name === chordA.name) chordA = chordB;
      chordB = chord;
    }
    paintIdle();
  }

  function onQuickClick(event) {
    if (phase === 'countdown' || phase === 'running') return;
    const slot = event.currentTarget.dataset.trainerQuick;
    chooseChord(slot, trainerChordByName(event.currentTarget.dataset.chord));
  }

  function onSelectChange(event) {
    if (phase === 'countdown' || phase === 'running') return;
    const slot = event.currentTarget.dataset.trainerSelect;
    chooseChord(slot, trainerChordByName(event.currentTarget.value));
  }

  function onSpeedClick(event) {
    if (phase === 'countdown' || phase === 'running') return;
    const next = TRAINER_SPEEDS.find((item) => item.id === event.currentTarget.dataset.trainerSpeed);
    if (!next) return;
    speed = next;
    paintIdle();
  }

  function onBeatsClick(event) {
    if (phase === 'countdown' || phase === 'running') return;
    const count = Number(event.currentTarget.dataset.trainerBeats);
    if (!TRAINER_BEATS.includes(count)) return;
    beatsPerChord = count;
    paintIdle();
  }

  function onToggle() {
    if (phase === 'countdown' || phase === 'running') stopRound(true);
    else startRound();
  }

  quickButtons.forEach((button) => button.addEventListener('click', onQuickClick));
  selects.forEach((select) => select.addEventListener('change', onSelectChange));
  speedButtons.forEach((button) => button.addEventListener('click', onSpeedClick));
  beatButtons.forEach((button) => button.addEventListener('click', onBeatsClick));
  toggleBtn.addEventListener('click', onToggle);

  paintIdle();

  return () => {
    stopTimers();
    runId += 1;
    clicker.destroy();
    quickButtons.forEach((button) => button.removeEventListener('click', onQuickClick));
    selects.forEach((select) => select.removeEventListener('change', onSelectChange));
    speedButtons.forEach((button) => button.removeEventListener('click', onSpeedClick));
    beatButtons.forEach((button) => button.removeEventListener('click', onBeatsClick));
    toggleBtn.removeEventListener('click', onToggle);
  };
}
