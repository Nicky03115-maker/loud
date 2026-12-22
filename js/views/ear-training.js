// Ear Training: hear one chord, tap its name, then see the easy shape.
// Chord sound comes from the shared chord preview (playChordShape).
// No guitar or microphone is needed.

import { store } from '../store.js';
import { chordDiagram } from '../diagrams.js';
import { playChordShape } from '../chord-preview.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { showToast } from '../toast.js';
import {
  EAR_CHOICES,
  EAR_POOLS,
  buildChordQuestion,
  earPoolInfo
} from '../ear-training.js';

const FINGER_LEGEND = [
  ['T', 'thumb'],
  ['1', 'index'],
  ['2', 'middle'],
  ['3', 'ring'],
  ['4', 'pinky']
];

function chordLabel(chord) {
  return chord.full && chord.full !== chord.name ? `${chord.name} (${chord.full})` : chord.name;
}

function dotsMarkup(history) {
  const recent = history.slice(-10);
  const slots = [];
  for (let index = 0; index < 10; index += 1) {
    const offset = index - (10 - recent.length);
    const outcome = offset >= 0 ? recent[offset] : '';
    const state = outcome === 'right' ? ' is-right' : (outcome === 'wrong' ? ' is-wrong' : ' is-empty');
    slots.push(`<span class="ear-dot${state}" data-ear-dot data-outcome="${outcome}" aria-hidden="true"></span>`);
  }
  return slots.join('');
}

function dotsSummary(history) {
  const recent = history.slice(-10);
  const right = recent.filter((item) => item === 'right').length;
  const wrong = recent.length - right;
  return `Last ${recent.length || 10} answers: ${right} right, ${wrong} wrong.`;
}

export function renderEarTraining(view) {
  const initial = store.getEarTrainingSettings();
  let choices = EAR_CHOICES.includes(initial.choices) ? initial.choices : 4;
  let pool = EAR_POOLS.some((item) => item.id === initial.pool) ? initial.pool : 'known';
  let question = null;
  let answered = false;
  let soundTimer = 0;
  let session = { right: 0, tried: 0, history: [] };

  const fingerLegend = FINGER_LEGEND
    .map(([num, name]) => `<span class="ear-legend-item"><b>${num}</b> ${name}</span>`)
    .join('');

  view.innerHTML = `
    <div class="ear-page" data-ear-page data-ear-sound="on" data-ear-choices="${choices}" data-ear-pool="${pool}">
      ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('bolt')} No mic needed</span>`)}
      <header class="page-head ear-head">
        <p class="eyebrow">Ear Training</p>
        <h1 class="page-title">Hear the <span class="hero-hot">chord.</span></h1>
        <p class="page-lede">Listen to one chord. Tap its name. See the easy shape. No guitar or microphone needed.</p>
      </header>

      <section class="ear-sound-note" data-ear-sound-note role="alert" hidden>
        <p><strong>Sound is off.</strong> Ear Training needs sound to play the chord.</p>
        <button type="button" class="btn btn-primary btn-block ear-sound-btn" data-ear-sound-on>Turn sounds on</button>
      </section>

      <section class="sheet ear-settings" aria-labelledby="ear-settings-title" data-ear-settings>
        <div class="section-head">
          <div>
            <p class="eyebrow">Settings</p>
            <h2 id="ear-settings-title">Make it fit you.</h2>
          </div>
        </div>
        <div class="ear-setting-row">
          <span class="ear-setting-label" id="ear-choices-label">Choices</span>
          <div class="ear-choice-switch" role="group" aria-labelledby="ear-choices-label">
            ${EAR_CHOICES.map((count) => `<button type="button" class="ear-choice-btn" data-ear-choice="${count}" aria-pressed="false">${count}</button>`).join('')}
          </div>
        </div>
        <div class="ear-setting-row">
          <label class="ear-setting-label" for="ear-pool">Chords included</label>
          <select id="ear-pool" class="ear-pool-select" data-ear-pool-select>
            ${EAR_POOLS.map((item) => `<option value="${item.id}">${esc(item.label)}</option>`).join('')}
          </select>
        </div>
        <div class="ear-setting-row ear-setting-actions">
          <button type="button" class="btn btn-secondary ear-play-again" data-ear-play-again>${icon('play')} Play again</button>
          <p class="ear-pool-note" data-ear-pool-note></p>
        </div>
      </section>

      <section class="sheet ear-stage-card" aria-label="Chord ear training" data-ear-stage>
        <div class="ear-tally" data-ear-tally>
          <p class="ear-tally-line">Right <strong data-ear-right>0</strong> out of <strong data-ear-tried>0</strong> tried</p>
          <div class="ear-dots" data-ear-dots aria-label="Last 10 answers"></div>
        </div>

        <div class="ear-prompt">
          <p class="ear-prompt-caption">Which chord do you hear?</p>
          <div class="ear-prompt-icon" aria-hidden="true">${icon('wave')}</div>
          <p class="ear-sound-status" data-ear-sound-status aria-live="polite">Playing the chord...</p>
        </div>

        <div class="ear-answers ear-answers-chords" data-ear-answers role="group" aria-label="Chord answers"></div>

        <div class="ear-feedback-box" data-ear-feedback hidden>
          <p class="ear-feedback" data-ear-feedback-text role="status" aria-live="polite"></p>
          <div class="ear-answer-shape" data-ear-answer-shape hidden>
            <div class="ear-diagram" data-ear-diagram></div>
            <div class="ear-shape-copy">
              <p class="ear-shape-title" data-ear-shape-title></p>
              <div class="ear-legend" data-ear-fingering role="group" aria-label="Finger labels: T thumb, 1 index, 2 middle, 3 ring, 4 pinky">
                ${fingerLegend}
              </div>
              <button type="button" class="btn btn-secondary ear-hear-again" data-ear-hear-again>${icon('wave')} Hear it again</button>
            </div>
          </div>
        </div>

        <button type="button" class="btn btn-primary btn-block ear-next-btn" data-ear-next hidden>Next chord ${icon('arrowRight')}</button>
      </section>
    </div>`;

  const pageEl = view.querySelector('[data-ear-page]');
  const soundNoteEl = view.querySelector('[data-ear-sound-note]');
  const soundOnBtn = view.querySelector('[data-ear-sound-on]');
  const settingsEl = view.querySelector('[data-ear-settings]');
  const choiceBtns = Array.from(view.querySelectorAll('[data-ear-choice]'));
  const poolSelect = view.querySelector('[data-ear-pool-select]');
  const playAgainBtn = view.querySelector('[data-ear-play-again]');
  const poolNoteEl = view.querySelector('[data-ear-pool-note]');
  const rightEl = view.querySelector('[data-ear-right]');
  const triedEl = view.querySelector('[data-ear-tried]');
  const dotsEl = view.querySelector('[data-ear-dots]');
  const statusEl = view.querySelector('[data-ear-sound-status]');
  const answersEl = view.querySelector('[data-ear-answers]');
  const feedbackEl = view.querySelector('[data-ear-feedback]');
  const feedbackTextEl = view.querySelector('[data-ear-feedback-text]');
  const shapeEl = view.querySelector('[data-ear-answer-shape]');
  const diagramEl = view.querySelector('[data-ear-diagram]');
  const shapeTitleEl = view.querySelector('[data-ear-shape-title]');
  const hearAgainBtn = view.querySelector('[data-ear-hear-again]');
  const nextBtn = view.querySelector('[data-ear-next]');

  function clearSoundTimer() {
    if (soundTimer) {
      clearTimeout(soundTimer);
      soundTimer = 0;
    }
  }

  function setStatus(text) {
    statusEl.textContent = text;
  }

  function paintSoundState() {
    const on = store.getSoundOn();
    pageEl.dataset.earSound = on ? 'on' : 'off';
    soundNoteEl.hidden = on;
    if (!on) setStatus('Sound is off. Turn sounds on to hear the chord.');
  }

  function paintTally() {
    rightEl.textContent = String(session.right);
    triedEl.textContent = String(session.tried);
    pageEl.dataset.earRight = String(session.right);
    pageEl.dataset.earTried = String(session.tried);
    dotsEl.innerHTML = dotsMarkup(session.history);
    dotsEl.setAttribute('aria-label', dotsSummary(session.history));
  }

  function paintPoolNote() {
    poolNoteEl.textContent = earPoolInfo(pool).note;
    poolSelect.value = pool;
    pageEl.dataset.earPool = pool;
  }

  function paintSettings() {
    choiceBtns.forEach((btn) => {
      const active = Number(btn.dataset.earChoice) === choices;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    poolSelect.value = pool;
    pageEl.dataset.earChoices = String(choices);
    paintPoolNote();
  }

  function saveSettings() {
    const saved = store.setEarTrainingSettings({ choices, pool });
    if (!saved) showToast('The settings could not be saved on this phone.', 'info');
  }

  function playChord(diagram, message = 'Playing the chord...') {
    clearSoundTimer();
    if (!store.getSoundOn()) {
      paintSoundState();
      return false;
    }
    const played = playChordShape(diagram);
    if (!played) {
      setStatus('Tap Play again to hear the chord.');
      return false;
    }
    setStatus(message);
    soundTimer = setTimeout(() => {
      soundTimer = 0;
      if (!store.getSoundOn()) return;
      setStatus(answered ? 'Tap Hear it again to listen once more.' : 'Tap an answer, or tap Play again.');
    }, 1250);
    return true;
  }

  function playCurrent(message = 'Playing the chord...') {
    if (!question) return false;
    return playChord(question.correct.diagram, message);
  }

  function paintAnswers() {
    answersEl.dataset.count = String(choices);
    answersEl.innerHTML = question.options
      .map((chord) => `<button type="button" class="ear-answer ear-answer-chord" data-ear-answer="${esc(chord.name)}">${esc(chord.name)}</button>`)
      .join('');
  }

  function resetFeedback() {
    feedbackEl.hidden = true;
    feedbackEl.classList.remove('is-right', 'is-wrong');
    feedbackTextEl.textContent = '';
    shapeEl.hidden = true;
    diagramEl.innerHTML = '';
    shapeTitleEl.textContent = '';
    nextBtn.hidden = true;
  }

  function startQuestion({ resetSession = false } = {}) {
    if (resetSession) session = { right: 0, tried: 0, history: [] };
    clearSoundTimer();
    answered = false;
    pageEl.dataset.earAnswered = '';
    question = buildChordQuestion({ poolId: pool, choices });
    resetFeedback();
    paintAnswers();
    paintSettings();
    paintTally();
    paintSoundState();
    playCurrent();
  }

  function onAnswer(event) {
    const btn = event.target.closest('[data-ear-answer]');
    if (!btn || answered || !question) return;
    const chosen = btn.dataset.earAnswer;
    const correct = question.correct;
    const isRight = chosen === correct.name;
    answered = true;
    pageEl.dataset.earAnswered = isRight ? 'right' : 'wrong';
    session.tried += 1;
    if (isRight) session.right += 1;
    session.history.push(isRight ? 'right' : 'wrong');
    if (session.history.length > 10) session.history = session.history.slice(-10);

    answersEl.querySelectorAll('[data-ear-answer]').forEach((button) => {
      button.disabled = true;
      if (button.dataset.earAnswer === correct.name) button.classList.add('is-right');
      else if (button === btn && !isRight) button.classList.add('is-wrong');
      if (button === btn) button.setAttribute('aria-pressed', 'true');
    });

    feedbackEl.hidden = false;
    feedbackEl.classList.toggle('is-right', isRight);
    feedbackEl.classList.toggle('is-wrong', !isRight);
    feedbackTextEl.textContent = isRight
      ? `Right! That chord is ${chordLabel(correct)}.`
      : `Wrong. The right chord is ${chordLabel(correct)}.`;

    shapeEl.hidden = false;
    diagramEl.innerHTML = chordDiagram(correct.diagram);
    shapeTitleEl.textContent = `${correct.name} · easy fingering`;
    nextBtn.hidden = false;
    clearSoundTimer();
    setStatus('Tap Hear it again to listen once more.');
    paintTally();
  }

  function onHearAgain() {
    if (!question || !answered) return;
    playChord(question.correct.diagram, 'Playing the right chord again...');
  }

  function onPlayAgain() {
    if (!question) return;
    playCurrent();
  }

  function onNext() {
    if (!answered) return;
    startQuestion({ resetSession: false });
  }

  function onChoiceClick(event) {
    const btn = event.target.closest('[data-ear-choice]');
    if (!btn) return;
    const next = Number(btn.dataset.earChoice);
    if (!EAR_CHOICES.includes(next) || next === choices) return;
    choices = next;
    paintSettings();
    saveSettings();
    startQuestion({ resetSession: true });
  }

  function onPoolChange() {
    const next = EAR_POOLS.some((item) => item.id === poolSelect.value) ? poolSelect.value : 'known';
    if (next === pool) return;
    pool = next;
    paintSettings();
    saveSettings();
    startQuestion({ resetSession: true });
  }

  function onSoundOn() {
    store.setSoundOn(true);
    paintSoundState();
    playCurrent();
  }

  function onHandedChange() {
    if (answered && question) diagramEl.innerHTML = chordDiagram(question.correct.diagram);
  }

  choiceBtns.forEach((btn) => btn.addEventListener('click', onChoiceClick));
  poolSelect.addEventListener('change', onPoolChange);
  playAgainBtn.addEventListener('click', onPlayAgain);
  soundOnBtn.addEventListener('click', onSoundOn);
  answersEl.addEventListener('click', onAnswer);
  hearAgainBtn.addEventListener('click', onHearAgain);
  nextBtn.addEventListener('click', onNext);
  window.addEventListener('loud:left-handed', onHandedChange);

  paintSoundState();
  paintSettings();
  startQuestion();

  return () => {
    clearSoundTimer();
    window.removeEventListener('loud:left-handed', onHandedChange);
    choiceBtns.forEach((btn) => btn.removeEventListener('click', onChoiceClick));
    poolSelect.removeEventListener('change', onPoolChange);
    playAgainBtn.removeEventListener('click', onPlayAgain);
    soundOnBtn.removeEventListener('click', onSoundOn);
    answersEl.removeEventListener('click', onAnswer);
    hearAgainBtn.removeEventListener('click', onHearAgain);
    nextBtn.removeEventListener('click', onNext);
  };
}
