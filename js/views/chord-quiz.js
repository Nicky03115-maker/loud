// Chord Quiz: a tap game for chord names and chord shapes. No microphone.

import { chordDiagram } from '../diagrams.js';
import { store } from '../store.js';
import { getBadges, recordQuizFinish, QUIZ_COINS } from '../extras.js';
import {
  buildQuizRound,
  QUIZ_TOTAL,
  QUIZ_EASY_NAMES,
  QUIZ_ALL_COUNT,
  QUIZ_MODES
} from '../chord-quiz.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';

function modeInfo(id) {
  return QUIZ_MODES.find((mode) => mode.id === id) || QUIZ_MODES[0];
}

function poolCopy(allChords) {
  return allChords
    ? `On: all ${QUIZ_ALL_COUNT} chords from the library.`
    : `Off: easy set · ${QUIZ_EASY_NAMES.join(', ')}`;
}

function bestMarkup(data) {
  const rounds = Math.max(0, Number(data.rounds) || 0);
  const best = Math.max(0, Math.min(10, Number(data.best) || 0));
  if (!rounds) {
    return `
      <p class="eyebrow">Best score</p>
      <strong data-quiz-best-value>Not set yet</strong>
      <p class="quiz-best-note" data-quiz-best-note>No quiz finished yet. Finish a quiz to set your best score.</p>`;
  }
  return `
    <p class="eyebrow">Best score</p>
    <strong data-quiz-best-value>${best} / 10</strong>
    <p class="quiz-best-note" data-quiz-best-note>Best score: ${best} out of 10. Saved on this phone.</p>`;
}

function friendlyLine(score) {
  if (score === 10) return 'Perfect score! You know your chords.';
  if (score >= 8) return 'Great job! You know your chords well.';
  if (score >= 6) return 'Good work! Keep practicing.';
  if (score >= 4) return 'Nice try! Every quiz helps you remember.';
  return 'Good try! Look at the shapes and play again.';
}

function promptMarkup(question, mode) {
  if (mode === 'name') {
    return `
      <p class="quiz-prompt-caption">Name this chord</p>
      <div class="quiz-diagram quiz-prompt-diagram" data-quiz-prompt-diagram>${chordDiagram(question.correct.diagram)}</div>`;
  }
  return `
    <p class="quiz-prompt-caption">Find this chord</p>
    <strong class="quiz-prompt-name" data-quiz-chord-name>${esc(question.correct.name)}</strong>`;
}

function answersMarkup(question, mode) {
  return question.options.map((option, index) => {
    const name = esc(option.name);
    if (mode === 'name') {
      return `<button type="button" class="quiz-answer quiz-answer-name" data-quiz-answer="${name}"><span>${name}</span></button>`;
    }
    return `<button type="button" class="quiz-answer quiz-answer-diagram" data-quiz-answer="${name}" aria-label="Chord shape ${index + 1}"><span class="quiz-diagram quiz-answer-diagram-inner">${chordDiagram(option.diagram)}</span></button>`;
  }).join('');
}

export function renderChordQuiz(view) {
  let mode = 'name';
  let allChords = false;
  let roundMode = 'name';
  let roundAll = false;
  let questions = [];
  let questionIndex = 0;
  let score = 0;
  let answered = false;
  let phase = 'setup';
  let feedbackTimer = 0;
  let questionSeq = 0;

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('bolt')} No mic needed</span>`)}
    <header class="page-head quiz-head">
      <p class="eyebrow">Chord Quiz</p>
      <h1 class="page-title">Know your <span class="hero-hot">chords.</span></h1>
      <p class="page-lede">Tap the right chord name or chord shape. 10 quick questions. No microphone needed.</p>
    </header>

    <section class="sheet quiz-setup-card" data-quiz-setup aria-labelledby="quiz-setup-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Get ready</p>
          <h2 id="quiz-setup-title">Pick a mode</h2>
        </div>
        <span class="tag tag-ghost">10 questions</span>
      </div>

      <p class="quiz-field-label" id="quiz-mode-label">Mode</p>
      <div class="quiz-mode-switch" role="group" aria-labelledby="quiz-mode-label">
        <button type="button" class="quiz-mode-btn is-active" data-quiz-mode="name" aria-pressed="true">${esc(modeInfo('name').label)}</button>
        <button type="button" class="quiz-mode-btn" data-quiz-mode="find" aria-pressed="false">${esc(modeInfo('find').label)}</button>
      </div>
      <p class="quiz-mode-copy" data-quiz-mode-copy>${esc(modeInfo(mode).help)}</p>

      <label class="switch-row quiz-all-row">
        <span class="switch-copy">
          <span class="switch-title">All chords</span>
          <span class="switch-sub" data-quiz-pool-copy>${esc(poolCopy(false))}</span>
        </span>
        <input type="checkbox" data-quiz-all aria-label="All chords">
        <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
      </label>

      <div class="quiz-best" data-quiz-best>${bestMarkup(store.getChordQuiz())}</div>

      <button type="button" class="btn btn-primary btn-block" data-quiz-start>${icon('play')} Start quiz</button>
      <p class="fineprint">Best score saves on this phone. First finished quiz each day gives ${QUIZ_COINS} coins. Get 10 out of 10 once, or finish 5 quizzes, for the Chord Sharp badge.</p>
    </section>

    <section class="sheet quiz-stage-card" data-quiz-stage hidden aria-label="Chord quiz">
      <div class="quiz-stage-top">
        <div class="quiz-stage-status">
          <p class="quiz-question-count">Question <strong data-quiz-number>1</strong> of ${QUIZ_TOTAL}</p>
          <span class="quiz-live-chip">Right so far: <strong data-quiz-right>0</strong></span>
        </div>
        <div class="progress quiz-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${QUIZ_TOTAL}" aria-valuenow="0" aria-label="Quiz progress" data-quiz-progress-bar><span data-quiz-progress style="width:0%"></span></div>
      </div>
      <div class="quiz-stage-meta">
        <span class="tag tag-ghost" data-quiz-stage-mode>Name the chord</span>
        <span class="tag tag-ghost" data-quiz-stage-pool>Easy chords</span>
      </div>
      <div class="quiz-prompt" data-quiz-prompt></div>
      <div class="quiz-answers" data-quiz-answers></div>
      <p class="quiz-feedback" data-quiz-feedback role="status" aria-live="polite" hidden></p>
      <button type="button" class="btn btn-primary btn-block quiz-next-btn" data-quiz-next hidden>Next ${icon('arrowRight')}</button>
      <div class="finger-legend quiz-legend" role="group" aria-label="Finger labels and diagram key">
        <span><b>T</b> thumb</span>
        <span><b>1</b> index</span>
        <span><b>2</b> middle</span>
        <span><b>3</b> ring</span>
        <span><b>4</b> pinky</span>
      </div>
    </section>

    <section class="sheet quiz-result-card" data-quiz-result hidden aria-labelledby="quiz-result-title">
      <p class="eyebrow">Quiz complete</p>
      <strong class="quiz-result-number" data-quiz-score>0<small>/10</small></strong>
      <h2 id="quiz-result-title" data-quiz-result-title>You got 0 out of 10.</h2>
      <p class="quiz-result-line" data-quiz-result-line></p>
      <p class="quiz-result-best" data-quiz-result-best></p>
      <div class="quiz-result-box">
        <p data-quiz-result-coins></p>
        <p data-quiz-result-badge></p>
        <p class="quiz-result-extra" data-quiz-result-extra hidden></p>
      </div>
      <button type="button" class="btn btn-primary btn-block" data-quiz-again>${icon('play')} Play again</button>
      <button type="button" class="btn btn-secondary btn-block" data-quiz-change>Change mode</button>
    </section>`;

  const setupEl = view.querySelector('[data-quiz-setup]');
  const stageEl = view.querySelector('[data-quiz-stage]');
  const resultEl = view.querySelector('[data-quiz-result]');
  const bestEl = view.querySelector('[data-quiz-best]');
  const modeButtons = Array.from(view.querySelectorAll('[data-quiz-mode]'));
  const modeCopyEl = view.querySelector('[data-quiz-mode-copy]');
  const allInput = view.querySelector('[data-quiz-all]');
  const poolCopyEl = view.querySelector('[data-quiz-pool-copy]');
  const startBtn = view.querySelector('[data-quiz-start]');
  const numberEl = view.querySelector('[data-quiz-number]');
  const rightEl = view.querySelector('[data-quiz-right]');
  const progressBarEl = view.querySelector('[data-quiz-progress-bar]');
  const progressFillEl = view.querySelector('[data-quiz-progress]');
  const stageModeEl = view.querySelector('[data-quiz-stage-mode]');
  const stagePoolEl = view.querySelector('[data-quiz-stage-pool]');
  const promptEl = view.querySelector('[data-quiz-prompt]');
  const answersEl = view.querySelector('[data-quiz-answers]');
  const feedbackEl = view.querySelector('[data-quiz-feedback]');
  const nextBtn = view.querySelector('[data-quiz-next]');
  const resultScoreEl = view.querySelector('[data-quiz-score]');
  const resultTitleEl = view.querySelector('[data-quiz-result-title]');
  const resultLineEl = view.querySelector('[data-quiz-result-line]');
  const resultBestEl = view.querySelector('[data-quiz-result-best]');
  const resultCoinsEl = view.querySelector('[data-quiz-result-coins]');
  const resultBadgeEl = view.querySelector('[data-quiz-result-badge]');
  const resultExtraEl = view.querySelector('[data-quiz-result-extra]');
  const againBtn = view.querySelector('[data-quiz-again]');
  const changeBtn = view.querySelector('[data-quiz-change]');

  function clearFeedbackTimer() {
    if (feedbackTimer) {
      window.clearTimeout(feedbackTimer);
      feedbackTimer = 0;
    }
  }

  function refreshBest() {
    if (bestEl) bestEl.innerHTML = bestMarkup(store.getChordQuiz());
  }

  function paintSetup() {
    modeButtons.forEach((button) => {
      const on = button.dataset.quizMode === mode;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (modeCopyEl) modeCopyEl.textContent = modeInfo(mode).help;
    if (allInput) allInput.checked = allChords;
    if (poolCopyEl) poolCopyEl.textContent = poolCopy(allChords);
  }

  function setProgress(doneCount, currentNumber) {
    const pct = Math.round((doneCount / QUIZ_TOTAL) * 100);
    if (progressFillEl) progressFillEl.style.width = `${pct}%`;
    if (progressBarEl) progressBarEl.setAttribute('aria-valuenow', String(doneCount));
    if (numberEl) numberEl.textContent = String(currentNumber);
  }

  function renderQuestion() {
    clearFeedbackTimer();
    questionSeq += 1;
    const question = questions[questionIndex];
    if (!question) return;
    answered = false;
    if (feedbackEl) {
      feedbackEl.hidden = true;
      feedbackEl.textContent = '';
      feedbackEl.className = 'quiz-feedback';
    }
    if (nextBtn) {
      nextBtn.hidden = true;
      nextBtn.innerHTML = `Next ${icon('arrowRight')}`;
    }
    if (stageModeEl) stageModeEl.textContent = modeInfo(roundMode).label;
    if (stagePoolEl) stagePoolEl.textContent = roundAll ? 'All chords' : 'Easy chords';
    if (rightEl) rightEl.textContent = String(score);
    setProgress(questionIndex, questionIndex + 1);
    if (promptEl) promptEl.innerHTML = promptMarkup(question, roundMode);
    if (answersEl) answersEl.innerHTML = answersMarkup(question, roundMode);
  }

  function startQuiz() {
    clearFeedbackTimer();
    questionSeq += 1;
    phase = 'playing';
    roundMode = mode;
    roundAll = allChords;
    score = 0;
    questionIndex = 0;
    answered = false;
    questions = buildQuizRound({ mode: roundMode, allChords: roundAll });
    if (setupEl) setupEl.hidden = true;
    if (resultEl) resultEl.hidden = true;
    if (stageEl) stageEl.hidden = false;
    stageEl.dataset.mode = roundMode;
    renderQuestion();
  }

  function showSetup() {
    clearFeedbackTimer();
    questionSeq += 1;
    phase = 'setup';
    answered = false;
    if (stageEl) stageEl.hidden = true;
    if (resultEl) resultEl.hidden = true;
    if (setupEl) setupEl.hidden = false;
    refreshBest();
    paintSetup();
  }

  function finishRound() {
    if (phase !== 'playing') return;
    clearFeedbackTimer();
    questionSeq += 1;
    phase = 'result';
    answered = true;
    if (progressFillEl) progressFillEl.style.width = '100%';
    if (progressBarEl) progressBarEl.setAttribute('aria-valuenow', String(QUIZ_TOTAL));

    const badgeBefore = getBadges().find((badge) => badge.id === 'chord-sharp');
    const result = store.recordChordQuizRound(score);
    const coinResult = recordQuizFinish();
    const badgeAfter = getBadges().find((badge) => badge.id === 'chord-sharp');
    const unlockedNow = Boolean(!badgeBefore?.unlocked && badgeAfter?.unlocked);

    const finalScore = result.score;
    if (resultScoreEl) resultScoreEl.innerHTML = `${finalScore}<small>/${QUIZ_TOTAL}</small>`;
    if (resultTitleEl) resultTitleEl.textContent = `You got ${finalScore} out of ${QUIZ_TOTAL}.`;
    if (resultLineEl) resultLineEl.textContent = friendlyLine(finalScore);
    if (resultBestEl) {
      resultBestEl.textContent = result.newBest
        ? `New best score: ${result.best} out of ${QUIZ_TOTAL}!`
        : `Best score: ${result.best} out of ${QUIZ_TOTAL}.`;
    }
    if (resultCoinsEl) {
      resultCoinsEl.textContent = coinResult.quizCoins > 0
        ? `+${coinResult.quizCoins} coins for your first finished quiz today.`
        : 'You already got your quiz coins today. Come back tomorrow.';
    }
    if (resultBadgeEl) {
      if (badgeAfter?.unlocked) {
        resultBadgeEl.textContent = unlockedNow ? 'New badge unlocked: Chord Sharp!' : 'Chord Sharp badge is unlocked.';
      } else {
        const current = badgeAfter ? badgeAfter.current : result.rounds;
        const target = badgeAfter ? badgeAfter.target : 5;
        resultBadgeEl.textContent = `Chord Sharp badge: ${current}/${target} rounds, or get 10 out of 10 once.`;
      }
    }
    const extraBits = [];
    if (coinResult.dayCoins > 0) extraBits.push(`First practice today: +${coinResult.dayCoins} coins.`);
    if (!result.saved || !coinResult.saved) extraBits.push('This browser did not let the app save it.');
    if (resultExtraEl) {
      resultExtraEl.hidden = extraBits.length === 0;
      resultExtraEl.textContent = extraBits.join(' ');
    }

    refreshBest();
    if (stageEl) stageEl.hidden = true;
    if (resultEl) resultEl.hidden = false;
  }

  function advance() {
    if (phase !== 'playing') return;
    if (questionIndex >= questions.length - 1) {
      finishRound();
      return;
    }
    questionIndex += 1;
    renderQuestion();
  }

  function onAnswer(event) {
    if (phase !== 'playing' || answered) return;
    const button = event.target && event.target.closest ? event.target.closest('[data-quiz-answer]') : null;
    if (!button || !answersEl || !answersEl.contains(button)) return;
    const question = questions[questionIndex];
    if (!question) return;
    answered = true;

    const chosen = button.dataset.quizAnswer;
    const isRight = chosen === question.correct.name;
    if (isRight) score += 1;
    if (rightEl) rightEl.textContent = String(score);
    setProgress(questionIndex + 1, questionIndex + 1);

    answersEl.querySelectorAll('[data-quiz-answer]').forEach((option) => {
      option.disabled = true;
      if (option.dataset.quizAnswer === question.correct.name) option.classList.add('is-right');
      if (option === button && !isRight) option.classList.add('is-wrong');
    });

    if (feedbackEl) {
      feedbackEl.hidden = false;
      feedbackEl.className = `quiz-feedback ${isRight ? 'is-right' : 'is-wrong'}`;
      feedbackEl.textContent = isRight
        ? `Yes! That is ${question.correct.full}.`
        : `That is ${question.correct.full}. Try again next one.`;
    }
    if (nextBtn) {
      nextBtn.hidden = false;
      nextBtn.innerHTML = questionIndex >= questions.length - 1
        ? `See my score ${icon('arrowRight')}`
        : `Next ${icon('arrowRight')}`;
    }

    const seq = questionSeq;
    feedbackTimer = window.setTimeout(() => {
      if (seq !== questionSeq) return;
      feedbackTimer = 0;
      advance();
    }, isRight ? 1500 : 2200);
  }

  function onNext() {
    if (phase !== 'playing' || !answered) return;
    clearFeedbackTimer();
    questionSeq += 1;
    advance();
  }

  modeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (phase !== 'setup') return;
      mode = button.dataset.quizMode === 'find' ? 'find' : 'name';
      paintSetup();
    });
  });
  if (allInput) {
    allInput.addEventListener('change', () => {
      if (phase !== 'setup') return;
      allChords = allInput.checked;
      paintSetup();
    });
  }
  if (startBtn) startBtn.addEventListener('click', startQuiz);
  if (answersEl) answersEl.addEventListener('click', onAnswer);
  if (nextBtn) nextBtn.addEventListener('click', onNext);
  if (againBtn) againBtn.addEventListener('click', startQuiz);
  if (changeBtn) changeBtn.addEventListener('click', showSetup);

  paintSetup();
  refreshBest();

  return () => {
    clearFeedbackTimer();
    questionSeq += 1;
    phase = 'setup';
  };
}
