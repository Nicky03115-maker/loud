// Fretboard map and Find the note quiz. Standard tuning, frets 0 to 12.

import { store } from '../store.js';
import { getBadges, recordFretQuizFinish, FRET_COINS, FRET_BADGE_ROUNDS } from '../extras.js';
import { primeAudio } from '../mic.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import {
  FRET_QUIZ_RANGES,
  FRET_QUIZ_NOTES,
  FRET_QUIZ_TOTAL,
  buildFretQuizRound,
  isQuizDotCorrect,
  noteAt,
  stringName
} from '../fretboard.js';

const DEFAULT_SETTINGS = { string: 'all', range: 'easy', notes: 'natural' };
const STRING_NUMBERS = [6, 5, 4, 3, 2, 1];

function handedCopy(leftHanded) {
  return leftHanded
    ? 'You play left-handed. The fretboard is flipped for you. String 1 (thin e) is at the top.'
    : 'You play right-handed. The fretboard is shown the right-handed way. String 6 (thick E) is at the top. Change this in Me.';
}

function handedSub(leftHanded) {
  return leftHanded
    ? 'String 1 (thin e) at the top, string 6 (thick E) at the bottom.'
    : 'String 6 (thick E) at the top, string 1 (thin e) at the bottom.';
}

function boardMarkup(maxFret, leftHanded, { quiz = false } = {}) {
  const order = leftHanded ? [1, 2, 3, 4, 5, 6] : [6, 5, 4, 3, 2, 1];
  const frets = Array.from({ length: maxFret + 1 }, (_, index) => index);
  const rows = order.map((number) => {
    const dots = frets.map((fret) => {
      const note = noteAt(number, fret);
      if (!note) return '';
      const flat = note.flatName ? `, also ${note.flatName}` : '';
      const place = fret === 0 ? 'open' : `fret ${fret}`;
      return `<button type="button" class="fb-dot ${note.natural ? 'is-natural' : 'is-sharp'}" data-fb-dot data-string="${number}" data-fret="${fret}" data-note="${esc(note.name)}" data-midi="${note.midi}" aria-label="String ${number}, ${place}: ${esc(note.name)}${esc(flat)}">${esc(note.name)}</button>`;
    }).join('');
    return `<div class="fb-row fb-string-row" data-fb-string-row="${number}">
      <span class="fb-string-label" aria-hidden="true"><b>${number}</b><small>${esc(stringName(number))}</small></span>
      ${dots}
    </div>`;
  }).join('');
  return `<div class="fb-board${quiz ? ' fb-board-quiz' : ''}" style="--fb-cols:${frets.length}" data-handed="${leftHanded ? 'left' : 'right'}" data-max-fret="${maxFret}">
    <div class="fb-row fb-fret-row" aria-hidden="true">
      <span class="fb-string-head">String</span>
      ${frets.map((fret) => `<span class="fb-fret-num">${fret}</span>`).join('')}
    </div>
    ${rows}
  </div>`;
}

function bestMarkup(data) {
  const rounds = Math.max(0, Number(data.rounds) || 0);
  const best = Math.max(0, Math.min(FRET_QUIZ_TOTAL, Number(data.best) || 0));
  if (!rounds) {
    return `
      <p class="eyebrow">Best score</p>
      <strong data-fb-best-value>Not set yet</strong>
      <p class="quiz-best-note" data-fb-best-note>No quiz finished yet. Finish a quiz to set your best score.</p>`;
  }
  return `
    <p class="eyebrow">Best score</p>
    <strong data-fb-best-value>${best} / ${FRET_QUIZ_TOTAL}</strong>
    <p class="quiz-best-note" data-fb-best-note>Best score: ${best} out of ${FRET_QUIZ_TOTAL}. Saved on this phone.</p>`;
}

function friendlyLine(score) {
  if (score === FRET_QUIZ_TOTAL) return 'Perfect score! You know the fretboard.';
  if (score >= 8) return 'Great job! You know your way around the neck.';
  if (score >= 6) return 'Good work! Keep practising.';
  if (score >= 4) return 'Nice try! Every quiz helps you remember.';
  return 'Good try! Look at the map and play again.';
}

function playNoteTone(midi) {
  if (!store.getSoundOn()) return { played: false, reason: 'off' };
  const audio = primeAudio();
  if (!audio) return { played: false, reason: 'unavailable' };
  try {
    if (audio.state === 'suspended' && typeof audio.resume === 'function') {
      const resumed = audio.resume();
      if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
    }
    const frequency = 440 * (2 ** ((Number(midi) - 69) / 12));
    const now = audio.currentTime + 0.015;
    const make = (type, gainValue, length) => {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainValue, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + length);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(now);
      osc.stop(now + length + 0.03);
      osc.addEventListener('ended', () => {
        try { gain.disconnect(); } catch { /* already gone */ }
      });
    };
    make('triangle', 0.055, 0.5);
    make('sine', 0.022, 0.42);
    return { played: true };
  } catch {
    return { played: false, reason: 'unavailable' };
  }
}

export function renderFretboard(view) {
  let settings = { ...DEFAULT_SETTINGS };
  let roundSettings = { ...DEFAULT_SETTINGS };
  let questions = [];
  let questionIndex = 0;
  let score = 0;
  let answered = false;
  let chosen = null;
  let phase = 'setup';
  let feedbackTimer = 0;
  let questionSeq = 0;

  const leftHanded = store.getLeftHanded();

  view.innerHTML = `
    ${detailTopbar('#/tools/metronome', 'Tools', `<span class="tag tag-yellow">${icon('bolt')} No mic needed</span>`)}
    <header class="page-head fb-head">
      <p class="eyebrow">Fretboard map</p>
      <h1 class="page-title">Find every <span class="hero-hot">note.</span></h1>
      <p class="page-lede">Six strings and frets 0 to 12. Tap any dot to hear its note. Then play Find the note.</p>
    </header>

    <section class="sheet fb-card" aria-labelledby="fb-map-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">The map</p>
          <h2 id="fb-map-title">Six strings, frets 0 to 12</h2>
        </div>
        <span class="tag tag-ghost">Standard tuning</span>
      </div>
      <p class="section-copy">Each dot shows its note. Natural notes are orange. Sharp notes have a #. C# is the same as D flat.</p>

      <label class="switch-row fb-lefty-row">
        <span class="switch-copy">
          <span class="switch-title">Left-handed view</span>
          <span class="switch-sub" data-fb-handed-sub>${esc(handedSub(leftHanded))}</span>
        </span>
        <input type="checkbox" data-fb-lefty ${leftHanded ? 'checked' : ''} aria-label="Left-handed view">
        <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
      </label>
      <p class="fb-handed-note" data-fb-handed-note>${esc(handedCopy(leftHanded))}</p>

      <div class="fb-legend" role="group" aria-label="Fretboard key">
        <span class="fb-legend-item"><b class="fb-legend-dot is-natural" aria-hidden="true">C</b> Natural notes: C D E F G A B</span>
        <span class="fb-legend-item"><b class="fb-legend-dot is-sharp" aria-hidden="true">C#</b> Sharp notes have a #</span>
      </div>
      <p class="fb-scroll-hint">Swipe the fretboard sideways to see all 12 frets.</p>
      <div class="fb-scroll" tabindex="0" role="region" aria-label="Fretboard map. Scroll sideways to see all 12 frets.">
        <div data-fb-map-board>${boardMarkup(12, leftHanded)}</div>
      </div>
      <p class="fb-readout" data-fb-readout role="status" aria-live="polite">Tap any dot to hear its note and see where it is.</p>
    </section>

    <section class="sheet quiz-setup-card fb-quiz-card" data-fb-setup aria-labelledby="fb-quiz-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Find the note</p>
          <h2 id="fb-quiz-title">Tap the note on the fretboard</h2>
        </div>
        <span class="tag tag-ghost">${FRET_QUIZ_TOTAL} rounds</span>
      </div>
      <p class="section-copy">LOUD names a note. Tap that note on the fretboard. Right answers turn green. Wrong answers show you where the note is.</p>

      <p class="quiz-field-label" id="fb-string-label">String</p>
      <div class="fb-string-switch" role="group" aria-labelledby="fb-string-label">
        <button type="button" class="quiz-mode-btn is-active" data-fb-string="all" aria-pressed="true">All</button>
        ${STRING_NUMBERS.map((number) => (
          `<button type="button" class="quiz-mode-btn" data-fb-string="${number}" aria-pressed="false" aria-label="String ${number} (${esc(stringName(number))})">${number}</button>`
        )).join('')}
      </div>
      <p class="quiz-field-label" id="fb-frets-label">Frets</p>
      <div class="quiz-mode-switch" role="group" aria-labelledby="fb-frets-label">
        <button type="button" class="quiz-mode-btn is-active" data-fb-range="easy" aria-pressed="true">${esc(FRET_QUIZ_RANGES.easy.label)}</button>
        <button type="button" class="quiz-mode-btn" data-fb-range="hard" aria-pressed="false">${esc(FRET_QUIZ_RANGES.hard.label)}</button>
      </div>
      <p class="quiz-field-label" id="fb-notes-label">Notes</p>
      <div class="quiz-mode-switch" role="group" aria-labelledby="fb-notes-label">
        <button type="button" class="quiz-mode-btn is-active" data-fb-notes="natural" aria-pressed="true">${esc(FRET_QUIZ_NOTES.natural.label)}</button>
        <button type="button" class="quiz-mode-btn" data-fb-notes="all" aria-pressed="false">${esc(FRET_QUIZ_NOTES.all.label)}</button>
      </div>
      <p class="fb-setting-copy" data-fb-setting-copy aria-live="polite"></p>

      <div class="quiz-best fb-best" data-fb-best>${bestMarkup(store.getFretQuiz())}</div>
      <button type="button" class="btn btn-primary btn-block" data-fb-start>${icon('play')} Start quiz</button>
      <p class="fineprint">Best score saves on this phone. First finished quiz each day gives ${FRET_COINS} coins. Finish ${FRET_BADGE_ROUNDS} quizzes to unlock the Fretboard Map badge.</p>
    </section>

    <section class="sheet quiz-stage-card fb-stage-card" data-fb-stage hidden aria-label="Fretboard quiz">
      <div class="quiz-stage-top">
        <div class="quiz-stage-status">
          <p class="quiz-question-count">Question <strong data-fb-number>1</strong> of ${FRET_QUIZ_TOTAL}</p>
          <span class="quiz-live-chip">Right so far: <strong data-fb-right>0</strong></span>
        </div>
        <div class="progress quiz-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${FRET_QUIZ_TOTAL}" aria-valuenow="0" aria-label="Fretboard quiz progress" data-fb-progress-bar><span data-fb-progress style="width:0%"></span></div>
      </div>
      <div class="quiz-stage-meta">
        <span class="tag tag-ghost" data-fb-stage-string>All strings</span>
        <span class="tag tag-ghost" data-fb-stage-range>${esc(FRET_QUIZ_RANGES.easy.short)}</span>
        <span class="tag tag-ghost" data-fb-stage-notes>${esc(FRET_QUIZ_NOTES.natural.short)}</span>
      </div>
      <div class="quiz-prompt fb-quiz-prompt">
        <p class="quiz-prompt-caption">Find this note</p>
        <strong class="fb-prompt" data-fb-prompt>Find C</strong>
      </div>
      <div class="fb-scroll fb-quiz-scroll" tabindex="0" role="region" aria-label="Quiz fretboard. Scroll sideways to see all frets.">
        <div data-fb-quiz-board></div>
      </div>
      <p class="quiz-feedback fb-feedback" data-fb-feedback role="status" aria-live="polite" hidden></p>
      <button type="button" class="btn btn-primary btn-block quiz-next-btn" data-fb-next hidden>Next ${icon('arrowRight')}</button>
    </section>

    <section class="sheet quiz-result-card fb-result-card" data-fb-result hidden aria-labelledby="fb-result-title">
      <p class="eyebrow">Quiz complete</p>
      <strong class="quiz-result-number" data-fb-score>0<small>/${FRET_QUIZ_TOTAL}</small></strong>
      <h2 id="fb-result-title" data-fb-result-title>You got 0 out of ${FRET_QUIZ_TOTAL}.</h2>
      <p class="quiz-result-line" data-fb-result-line></p>
      <p class="quiz-result-best" data-fb-result-best></p>
      <div class="quiz-result-box">
        <p data-fb-result-coins></p>
        <p data-fb-result-badge></p>
        <p class="quiz-result-extra" data-fb-result-extra hidden></p>
      </div>
      <button type="button" class="btn btn-primary btn-block" data-fb-again>${icon('play')} Play again</button>
      <button type="button" class="btn btn-secondary btn-block" data-fb-change>Change settings</button>
    </section>`;

  const pageEl = view.querySelector('[data-fb-page]') || view.querySelector('.fb-head');
  const mapBoardEl = view.querySelector('[data-fb-map-board]');
  const readoutEl = view.querySelector('[data-fb-readout]');
  const leftyInput = view.querySelector('[data-fb-lefty]');
  const handedNoteEl = view.querySelector('[data-fb-handed-note]');
  const handedSubEl = view.querySelector('[data-fb-handed-sub]');
  const setupEl = view.querySelector('[data-fb-setup]');
  const stageEl = view.querySelector('[data-fb-stage]');
  const resultEl = view.querySelector('[data-fb-result]');
  const bestEl = view.querySelector('[data-fb-best]');
  const settingCopyEl = view.querySelector('[data-fb-setting-copy]');
  const stringButtons = Array.from(view.querySelectorAll('[data-fb-string]'));
  const rangeButtons = Array.from(view.querySelectorAll('[data-fb-range]'));
  const notesButtons = Array.from(view.querySelectorAll('[data-fb-notes]'));
  const startBtn = view.querySelector('[data-fb-start]');
  const againBtn = view.querySelector('[data-fb-again]');
  const changeBtn = view.querySelector('[data-fb-change]');
  const numberEl = view.querySelector('[data-fb-number]');
  const rightEl = view.querySelector('[data-fb-right]');
  const progressBarEl = view.querySelector('[data-fb-progress-bar]');
  const progressFillEl = view.querySelector('[data-fb-progress]');
  const stageStringEl = view.querySelector('[data-fb-stage-string]');
  const stageRangeEl = view.querySelector('[data-fb-stage-range]');
  const stageNotesEl = view.querySelector('[data-fb-stage-notes]');
  const promptEl = view.querySelector('[data-fb-prompt]');
  const quizBoardEl = view.querySelector('[data-fb-quiz-board]');
  const quizScrollEl = view.querySelector('.fb-quiz-scroll');
  const feedbackEl = view.querySelector('[data-fb-feedback]');
  const nextBtn = view.querySelector('[data-fb-next]');
  const resultScoreEl = view.querySelector('[data-fb-score]');
  const resultTitleEl = view.querySelector('[data-fb-result-title]');
  const resultLineEl = view.querySelector('[data-fb-result-line]');
  const resultBestEl = view.querySelector('[data-fb-result-best]');
  const resultCoinsEl = view.querySelector('[data-fb-result-coins]');
  const resultBadgeEl = view.querySelector('[data-fb-result-badge]');
  const resultExtraEl = view.querySelector('[data-fb-result-extra]');

  const noop = () => {};

  function clearFeedbackTimer() {
    if (feedbackTimer) {
      window.clearTimeout(feedbackTimer);
      feedbackTimer = 0;
    }
  }

  function refreshBest() {
    if (bestEl) bestEl.innerHTML = bestMarkup(store.getFretQuiz());
  }

  function paintSetup() {
    const activeString = String(settings.string);
    stringButtons.forEach((button) => {
      const on = button.dataset.fbString === activeString;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    rangeButtons.forEach((button) => {
      const on = button.dataset.fbRange === settings.range;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    notesButtons.forEach((button) => {
      const on = button.dataset.fbNotes === settings.notes;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (settingCopyEl) {
      const stringText = settings.string === 'all'
        ? 'All strings'
        : `String ${settings.string} (${stringName(settings.string)})`;
      const rangeInfo = FRET_QUIZ_RANGES[settings.range] || FRET_QUIZ_RANGES.easy;
      const notesInfo = FRET_QUIZ_NOTES[settings.notes] || FRET_QUIZ_NOTES.natural;
      settingCopyEl.textContent = `${stringText}. ${rangeInfo.short}. ${notesInfo.short}.`;
    }
  }

  function setProgress(doneCount, currentNumber) {
    const pct = Math.round((doneCount / FRET_QUIZ_TOTAL) * 100);
    if (progressFillEl) progressFillEl.style.width = `${pct}%`;
    if (progressBarEl) progressBarEl.setAttribute('aria-valuenow', String(doneCount));
    if (numberEl) numberEl.textContent = String(Math.min(FRET_QUIZ_TOTAL, currentNumber));
  }

  function paintAnsweredDots() {
    if (!quizBoardEl) return;
    const question = questions[questionIndex];
    if (!question) return;
    quizBoardEl.querySelectorAll('[data-fb-dot]').forEach((dot) => {
      dot.disabled = true;
      const s = Number(dot.dataset.string);
      const f = Number(dot.dataset.fret);
      const note = dot.dataset.note || '';
      if (isQuizDotCorrect(question, s, f, note)) dot.classList.add('is-answer');
      if (chosen && s === chosen.string && f === chosen.fret) {
        dot.classList.add(chosen.right ? 'is-right' : 'is-wrong');
      }
    });
  }

  function renderQuizBoard() {
    if (!quizBoardEl) return;
    const question = questions[questionIndex];
    const maxFret = question ? question.maxFret : FRET_QUIZ_RANGES[roundSettings.range].maxFret;
    quizBoardEl.innerHTML = boardMarkup(maxFret, store.getLeftHanded(), { quiz: true });
    if (answered) paintAnsweredDots();
  }

  function renderQuestion() {
    clearFeedbackTimer();
    questionSeq += 1;
    const question = questions[questionIndex];
    if (!question) return;
    answered = false;
    chosen = null;
    if (feedbackEl) {
      feedbackEl.hidden = true;
      feedbackEl.textContent = '';
      feedbackEl.className = 'quiz-feedback fb-feedback';
    }
    if (nextBtn) {
      nextBtn.hidden = true;
      nextBtn.innerHTML = `Next ${icon('arrowRight')}`;
    }
    if (promptEl) promptEl.textContent = question.prompt;
    if (rightEl) rightEl.textContent = String(score);
    if (stageStringEl) {
      stageStringEl.textContent = question.string
        ? `String ${question.string} (${stringName(question.string)})`
        : 'All strings';
    }
    if (stageRangeEl) stageRangeEl.textContent = (FRET_QUIZ_RANGES[roundSettings.range] || FRET_QUIZ_RANGES.easy).short;
    if (stageNotesEl) stageNotesEl.textContent = (FRET_QUIZ_NOTES[roundSettings.notes] || FRET_QUIZ_NOTES.natural).short;
    setProgress(questionIndex, questionIndex + 1);
    renderQuizBoard();
    if (quizScrollEl) quizScrollEl.scrollLeft = 0;
  }

  function startQuiz() {
    clearFeedbackTimer();
    questionSeq += 1;
    phase = 'playing';
    answered = false;
    chosen = null;
    roundSettings = { ...settings };
    score = 0;
    questionIndex = 0;
    questions = buildFretQuizRound({
      string: roundSettings.string,
      range: roundSettings.range,
      notes: roundSettings.notes
    });
    if (setupEl) setupEl.hidden = true;
    if (resultEl) resultEl.hidden = true;
    if (stageEl) stageEl.hidden = false;
    if (stageEl) stageEl.dataset.range = roundSettings.range;
    renderQuestion();
  }

  function showSetup() {
    clearFeedbackTimer();
    questionSeq += 1;
    phase = 'setup';
    answered = false;
    chosen = null;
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
    setProgress(FRET_QUIZ_TOTAL, FRET_QUIZ_TOTAL);

    const badgeBefore = getBadges().find((badge) => badge.id === 'fretboard-map');
    const result = store.recordFretQuizRound(score);
    const coinResult = recordFretQuizFinish();
    const badgeAfter = getBadges().find((badge) => badge.id === 'fretboard-map');
    const unlockedNow = Boolean(!badgeBefore?.unlocked && badgeAfter?.unlocked);

    const finalScore = result.score;
    if (resultScoreEl) resultScoreEl.innerHTML = `${finalScore}<small>/${FRET_QUIZ_TOTAL}</small>`;
    if (resultTitleEl) resultTitleEl.textContent = `You got ${finalScore} out of ${FRET_QUIZ_TOTAL}.`;
    if (resultLineEl) resultLineEl.textContent = friendlyLine(finalScore);
    if (resultBestEl) {
      resultBestEl.textContent = result.newBest
        ? `New best score: ${result.best} out of ${FRET_QUIZ_TOTAL}!`
        : `Best score: ${result.best} out of ${FRET_QUIZ_TOTAL}.`;
    }
    if (resultCoinsEl) {
      resultCoinsEl.textContent = coinResult.fretCoins > 0
        ? `+${coinResult.fretCoins} coins for your first finished quiz today.`
        : 'You already got your quiz coins today. Come back tomorrow.';
    }
    if (resultBadgeEl) {
      if (badgeAfter?.unlocked) {
        resultBadgeEl.textContent = unlockedNow
          ? 'New badge unlocked: Fretboard Map!'
          : 'Fretboard Map badge is unlocked.';
      } else {
        const current = badgeAfter ? badgeAfter.current : result.rounds;
        const target = badgeAfter ? badgeAfter.target : FRET_BADGE_ROUNDS;
        resultBadgeEl.textContent = `Fretboard Map badge: ${current}/${target} rounds.`;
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

  function onExactNext() {
    if (phase !== 'playing' || !answered) return;
    clearFeedbackTimer();
    questionSeq += 1;
    advance();
  }

  function onMapClick(event) {
    const dot = event.target && event.target.closest ? event.target.closest('[data-fb-dot]') : null;
    if (!dot || !mapBoardEl || !mapBoardEl.contains(dot)) return;
    const stringNumber = Number(dot.dataset.string);
    const fret = Number(dot.dataset.fret);
    const note = noteAt(stringNumber, fret);
    if (!note) return;
    mapBoardEl.querySelectorAll('.fb-dot.is-picked').forEach((item) => item.classList.remove('is-picked'));
    dot.classList.add('is-picked');
    let message = `${note.name} on string ${stringNumber}, ${fret === 0 ? 'open' : `fret ${fret}`}.`;
    if (note.flatName) message += ` ${note.name} is the same as ${note.flatName}.`;
    const sound = playNoteTone(note.midi);
    if (sound.reason === 'off') message += ' Sound is off. Turn it on in Me to hear notes.';
    else if (sound.reason === 'unavailable') message += ' This phone could not play the sound. Read the note name to practise.';
    if (readoutEl) readoutEl.textContent = message;
  }

  function onQuizDotClick(event) {
    if (phase !== 'playing' || answered) return;
    const dot = event.target && event.target.closest ? event.target.closest('[data-fb-dot]') : null;
    if (!dot || !quizBoardEl || !quizBoardEl.contains(dot)) return;
    const question = questions[questionIndex];
    if (!question) return;
    const stringNumber = Number(dot.dataset.string);
    const fret = Number(dot.dataset.fret);
    const noteName = dot.dataset.note || '';
    const midi = Number(dot.dataset.midi);
    const isRight = isQuizDotCorrect(question, stringNumber, fret, noteName);
    answered = true;
    chosen = { string: stringNumber, fret, right: isRight };
    if (isRight) score += 1;
    if (rightEl) rightEl.textContent = String(score);
    setProgress(questionIndex + 1, questionIndex + 1);
    paintAnsweredDots();

    const place = fret === 0 ? 'open' : `fret ${fret}`;
    if (feedbackEl) {
      feedbackEl.hidden = false;
      feedbackEl.className = `quiz-feedback fb-feedback ${isRight ? 'is-right' : 'is-wrong'}`;
      if (isRight) {
        feedbackEl.textContent = `Yes! ${noteName} is on string ${stringNumber}, ${place}.`;
        playNoteTone(midi);
      } else {
        feedbackEl.textContent = `Not quite. ${question.note} is on the green dots.`;
      }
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
    }, isRight ? 1500 : 2600);
  }

  function onLeftyChange() {
    if (!leftyInput) return;
    const next = leftyInput.checked;
    store.setLeftHanded(next);
    if (handedNoteEl) handedNoteEl.textContent = handedCopy(next);
    if (handedSubEl) handedSubEl.textContent = handedSub(next);
    if (mapBoardEl) {
      mapBoardEl.innerHTML = boardMarkup(12, next);
      if (readoutEl) readoutEl.textContent = 'Tap any dot to hear its note and see where it is.';
    }
    if (phase === 'playing' && quizBoardEl) {
      renderQuizBoard();
    }
    try {
      window.dispatchEvent(new CustomEvent('loud:left-handed', { detail: { leftHanded: next } }));
    } catch {
      // The boards still redraw. Other pages update on their next render.
    }
  }

  stringButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (phase !== 'setup') return;
      const value = button.dataset.fbString || 'all';
      settings.string = value === 'all' || STRING_NUMBERS.includes(Number(value)) ? value : 'all';
      paintSetup();
    });
  });
  rangeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (phase !== 'setup') return;
      settings.range = button.dataset.fbRange === 'hard' ? 'hard' : 'easy';
      paintSetup();
    });
  });
  notesButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (phase !== 'setup') return;
      settings.notes = button.dataset.fbNotes === 'all' ? 'all' : 'natural';
      paintSetup();
    });
  });
  if (startBtn) startBtn.addEventListener('click', startQuiz);
  if (againBtn) againBtn.addEventListener('click', startQuiz);
  if (changeBtn) changeBtn.addEventListener('click', showSetup);
  if (nextBtn) nextBtn.addEventListener('click', onExactNext);
  if (mapBoardEl) mapBoardEl.addEventListener('click', onMapClick);
  if (quizBoardEl) quizBoardEl.addEventListener('click', onQuizDotClick);
  if (leftyInput) leftyInput.addEventListener('change', onLeftyChange);

  paintSetup();
  refreshBest();
  if (pageEl) pageEl.dataset.fbPhase = 'setup';

  return () => {
    clearFeedbackTimer();
    questionSeq += 1;
    phase = 'setup';
  };
}
