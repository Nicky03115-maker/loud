// Ear Training: two short listening games with Web Audio tones.
// No guitar and no microphone are needed. Best scores save on this phone.

import { store } from '../store.js';
import { getBadges, recordEarTrainingFinish, EAR_COINS } from '../extras.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { showToast } from '../toast.js';
import {
  EAR_EASY_NAMES,
  EAR_GAMES,
  EAR_POOL_COUNTS,
  EAR_TOTALS,
  buildEarRound,
  chordTones,
  getEarGame
} from '../ear-training.js';

const NOTE_LENGTH = 0.62;
const NOTE_SOFT_ATTACK = 0.035;
const NOTE_SECOND_START = 0.76;
const CHORD_ROLL = 0.045;
const CHORD_LENGTH = 1.15;
const CHORD_SOFT_ATTACK = 0.025;
const START_DELAY = 0.05;

function gameInfo(id) {
  return EAR_GAMES.find((item) => item.id === id) || EAR_GAMES[0];
}

function friendlyLine(score, total) {
  if (score === total) return 'Perfect round! Golden ears.';
  if (score >= Math.ceil(total * 0.8)) return 'Great job! Your ears are getting sharp.';
  if (score >= Math.ceil(total * 0.6)) return 'Good work! Keep listening.';
  if (score >= Math.ceil(total * 0.4)) return 'Nice try! Every round helps.';
  return 'Good try! Listen again and play another round.';
}

function bestText(entry, total) {
  return entry.rounds > 0 ? `${entry.best} / ${total}` : 'Not played yet';
}

function gameButtonMarkup(game, active) {
  return `
    <button type="button" class="ear-game-btn${active ? ' is-active' : ''}" data-ear-game="${game.id}" aria-pressed="${active ? 'true' : 'false'}">
      <strong>${esc(game.label)}</strong>
      <small>${esc(game.short)} · ${esc(game.turnsLabel)}</small>
    </button>`;
}

function promptMarkup(game) {
  const caption = game === 'higher'
    ? 'Listen to two notes. Was the second one higher or lower?'
    : 'Listen to one chord. What is its name?';
  return `
    <p class="ear-prompt-caption">${esc(caption)}</p>
    <div class="ear-prompt-icon" aria-hidden="true">${icon('wave')}</div>
    <button type="button" class="btn btn-secondary ear-replay" data-ear-replay>${icon('wave')} Replay</button>
    <p class="ear-sound-status" data-ear-sound-status aria-live="polite">Playing...</p>`;
}

function answersMarkup(game, question) {
  if (game === 'higher') {
    return `
      <button type="button" class="ear-answer ear-answer-big" data-ear-answer="higher" aria-label="Higher">
        <span class="ear-answer-arrow" aria-hidden="true">↑</span><span>Higher</span>
      </button>
      <button type="button" class="ear-answer ear-answer-big" data-ear-answer="lower" aria-label="Lower">
        <span class="ear-answer-arrow" aria-hidden="true">↓</span><span>Lower</span>
      </button>`;
  }
  return question.options.map((option) => `
    <button type="button" class="ear-answer ear-answer-chord" data-ear-answer="${esc(option.name)}">
      <span>${esc(option.name)}</span>
    </button>`).join('');
}

function bestCardsMarkup(data) {
  return EAR_GAMES.map((game) => {
    const entry = data[game.id];
    const empty = entry.rounds === 0;
    return `
      <div class="ear-best-item">
        <span class="ear-best-name">${esc(game.label)}</span>
        <strong class="${empty ? 'is-empty' : ''}" data-ear-best="${game.id}">${esc(bestText(entry, game.total))}</strong>
        <span class="ear-best-sub">Best score out of ${game.total}</span>
      </div>`;
  }).join('');
}

export function renderEarTraining(view) {
  let game = 'higher';
  let allChords = false;
  let roundGame = 'higher';
  let roundAll = false;
  let questions = [];
  let questionIndex = 0;
  let score = 0;
  let answered = false;
  let phase = 'setup';
  let feedbackTimer = 0;
  let soundTimer = 0;
  let questionSeq = 0;
  let runSeq = 0;
  let starting = false;
  let audioCtx = null;
  let activeNodes = [];

  view.innerHTML = `
    <div class="ear-page" data-ear-page data-ear-phase="setup" data-ear-current-game="higher" data-ear-sound="on" data-no-sound>
      ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('bolt')} No mic needed</span>`)}
      <header class="page-head ear-head">
        <p class="eyebrow">Ear Training</p>
        <h1 class="page-title">Train your <span class="hero-hot">ears.</span></h1>
        <p class="page-lede">Listen to two notes or a chord. Tap the right answer. No guitar or microphone needed.</p>
      </header>

      <div class="ear-game-switch" role="group" aria-label="Pick a game">
        ${EAR_GAMES.map((item) => gameButtonMarkup(item, item.id === game)).join('')}
      </div>

      <section class="ear-sound-note" data-ear-sound-note role="alert" hidden>
        <p><strong>Sound is off.</strong> Ear Training needs sound to play notes and chords.</p>
        <button type="button" class="btn btn-primary btn-block ear-sound-btn" data-ear-sound-on>Turn sounds on</button>
      </section>

      <section class="sheet ear-setup-card" data-ear-setup aria-labelledby="ear-setup-title">
        <div class="section-head">
          <div>
            <p class="eyebrow">Get ready</p>
            <h2 id="ear-setup-title" data-ear-setup-title>Higher or Lower</h2>
          </div>
          <span class="tag tag-ghost" data-ear-setup-total>12 turns</span>
        </div>
        <p class="ear-setup-copy" data-ear-setup-copy>Listen to two notes. Was the second note higher or lower?</p>

        <div class="ear-best" data-ear-best-box>
          <p class="eyebrow">Your best</p>
          <div class="ear-best-grid" data-ear-best-grid>
            ${bestCardsMarkup(store.getEarTraining())}
          </div>
        </div>

        <label class="switch-row ear-all-row" data-ear-all-row hidden>
          <span class="switch-copy">
            <span class="switch-title">All chords</span>
            <span class="switch-sub" data-ear-pool-copy>Off: easy set · ${esc(EAR_EASY_NAMES.join(', '))}</span>
          </span>
          <input type="checkbox" data-ear-all aria-label="All chords">
          <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
        </label>

        <p class="fineprint ear-audio-error" data-ear-audio-error role="alert" hidden>This phone cannot play sound. Open the app in Safari and try again.</p>

        <button type="button" class="btn btn-primary btn-block ear-start-btn" data-ear-start>${icon('play')} Start round</button>
        <p class="fineprint">Best scores save on this phone. First finished round each day gives ${EAR_COINS} coins. Get a perfect round to unlock Golden Ears. No microphone needed.</p>
      </section>

      <a class="trainer-tools-link ear-cbe-link" href="#/chords-by-ear" data-ear-cbe-link>
        <span class="trainer-tools-icon" aria-hidden="true">${icon('wave')}</span>
        <span class="trainer-tools-copy">
          <strong>New: Chords by Ear</strong>
          <span>Hear one chord and tap its name. Start with Em or Am. 5 levels. No mic needed.</span>
        </span>
        <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
      </a>

      <section class="sheet ear-stage-card" data-ear-stage hidden aria-label="Ear training round">
        <div class="ear-stage-top">
          <div class="ear-stage-status">
            <p class="ear-question-count">Question <strong data-ear-number>1</strong> of <span data-ear-total>12</span></p>
            <span class="ear-live-chip">Right so far: <strong data-ear-right>0</strong></span>
          </div>
          <div class="progress ear-progress" role="progressbar" aria-valuemin="0" aria-valuemax="12" aria-valuenow="0" aria-label="Ear training progress" data-ear-progress-bar><span data-ear-progress style="width:0%"></span></div>
        </div>
        <div class="ear-stage-meta">
          <span class="tag tag-ghost" data-ear-stage-game>Higher or Lower</span>
          <span class="tag tag-ghost" data-ear-stage-pool>Two notes</span>
        </div>
        <div class="ear-prompt" data-ear-prompt></div>
        <div class="ear-answers" data-ear-answers></div>
        <p class="ear-feedback" data-ear-feedback role="status" aria-live="polite" hidden></p>
        <button type="button" class="btn btn-primary btn-block ear-next-btn" data-ear-next hidden>Next ${icon('arrowRight')}</button>
      </section>

      <section class="sheet ear-result-card" data-ear-result hidden aria-labelledby="ear-result-title">
        <p class="eyebrow">Round complete</p>
        <strong class="ear-result-number" data-ear-score>0<small>/12</small></strong>
        <h2 id="ear-result-title" data-ear-result-title>You got 0 out of 12.</h2>
        <p class="ear-result-line" data-ear-result-line></p>
        <p class="ear-result-best" data-ear-result-best></p>
        <div class="ear-result-box">
          <p data-ear-result-coins></p>
          <p data-ear-result-badge></p>
          <p class="ear-result-extra" data-ear-result-extra hidden></p>
        </div>
        <button type="button" class="btn btn-primary btn-block" data-ear-again>${icon('play')} Play again</button>
        <button type="button" class="btn btn-secondary btn-block" data-ear-change>Change game</button>
      </section>
    </div>`;

  const pageEl = view.querySelector('[data-ear-page]');
  const gameButtons = Array.from(view.querySelectorAll('[data-ear-game]'));
  const soundNoteEl = view.querySelector('[data-ear-sound-note]');
  const soundOnBtn = view.querySelector('[data-ear-sound-on]');
  const audioErrorEl = view.querySelector('[data-ear-audio-error]');
  const setupEl = view.querySelector('[data-ear-setup]');
  const setupTitleEl = view.querySelector('[data-ear-setup-title]');
  const setupCopyEl = view.querySelector('[data-ear-setup-copy]');
  const setupTotalEl = view.querySelector('[data-ear-setup-total]');
  const allRowEl = view.querySelector('[data-ear-all-row]');
  const allInput = view.querySelector('[data-ear-all]');
  const poolCopyEl = view.querySelector('[data-ear-pool-copy]');
  const startBtn = view.querySelector('[data-ear-start]');
  const stageEl = view.querySelector('[data-ear-stage]');
  const numberEl = view.querySelector('[data-ear-number]');
  const totalEl = view.querySelector('[data-ear-total]');
  const rightEl = view.querySelector('[data-ear-right]');
  const progressBarEl = view.querySelector('[data-ear-progress-bar]');
  const progressFillEl = view.querySelector('[data-ear-progress]');
  const stageGameEl = view.querySelector('[data-ear-stage-game]');
  const stagePoolEl = view.querySelector('[data-ear-stage-pool]');
  const promptEl = view.querySelector('[data-ear-prompt]');
  const answersEl = view.querySelector('[data-ear-answers]');
  const feedbackEl = view.querySelector('[data-ear-feedback]');
  const nextBtn = view.querySelector('[data-ear-next]');
  const resultEl = view.querySelector('[data-ear-result]');
  const resultScoreEl = view.querySelector('[data-ear-score]');
  const resultTitleEl = view.querySelector('[data-ear-result-title]');
  const resultLineEl = view.querySelector('[data-ear-result-line]');
  const resultBestEl = view.querySelector('[data-ear-result-best]');
  const resultCoinsEl = view.querySelector('[data-ear-result-coins]');
  const resultBadgeEl = view.querySelector('[data-ear-result-badge]');
  const resultExtraEl = view.querySelector('[data-ear-result-extra]');
  const againBtn = view.querySelector('[data-ear-again]');
  const changeBtn = view.querySelector('[data-ear-change]');

  function clearFeedbackTimer() {
    if (feedbackTimer) {
      window.clearTimeout(feedbackTimer);
      feedbackTimer = 0;
    }
  }

  function clearSoundTimer() {
    if (soundTimer) {
      window.clearTimeout(soundTimer);
      soundTimer = 0;
    }
  }

  function stopSounds() {
    if (!activeNodes.length) return;
    const nodes = activeNodes;
    activeNodes = [];
    const now = audioCtx && audioCtx.state !== 'closed' ? audioCtx.currentTime : 0;
    nodes.forEach(({ osc, gain }) => {
      try { osc.stop(now); } catch { /* already stopped */ }
      try { osc.disconnect(); } catch { /* already gone */ }
      try { gain.disconnect(); } catch { /* already gone */ }
    });
  }

  function ensureAudio() {
    if (audioCtx && audioCtx.state !== 'closed') return audioCtx;
    if (typeof window === 'undefined') return null;
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    try {
      audioCtx = new Ctor();
    } catch {
      audioCtx = null;
    }
    return audioCtx;
  }

  function scheduleTone(audio, frequency, start, length, peak, attack) {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(start);
    osc.stop(start + length + 0.04);
    osc.addEventListener('ended', () => {
      try { gain.disconnect(); } catch { /* already gone */ }
    });
    activeNodes.push({ osc, gain });
  }

  function scheduleHigherNotes(audio, question, start) {
    scheduleTone(audio, question.first.freq, start, NOTE_LENGTH, 0.15, NOTE_SOFT_ATTACK);
    scheduleTone(audio, question.second.freq, start + NOTE_SECOND_START, NOTE_LENGTH, 0.15, NOTE_SOFT_ATTACK);
  }

  function scheduleChord(audio, tones, start) {
    tones.forEach((tone, index) => {
      const at = start + index * CHORD_ROLL;
      scheduleTone(audio, tone.freq, at, CHORD_LENGTH, 0.085, CHORD_SOFT_ATTACK);
    });
  }

  function soundDurationMs(question) {
    if (roundGame === 'chord') {
      const count = question.tones ? question.tones.length : 3;
      return Math.round((START_DELAY + Math.max(0, count - 1) * CHORD_ROLL + CHORD_LENGTH + 0.1) * 1000);
    }
    return Math.round((START_DELAY + NOTE_SECOND_START + NOTE_LENGTH + 0.1) * 1000);
  }

  function refreshBest() {
    const data = store.getEarTraining();
    EAR_GAMES.forEach((item) => {
      const entry = data[item.id];
      view.querySelectorAll(`[data-ear-best="${item.id}"]`).forEach((el) => {
        el.textContent = bestText(entry, item.total);
        el.classList.toggle('is-empty', entry.rounds === 0);
      });
    });
  }

  function paintSoundState() {
    const on = store.getSoundOn();
    pageEl.dataset.earSound = on ? 'on' : 'off';
    if (soundNoteEl) soundNoteEl.hidden = on;
    if (startBtn) {
      startBtn.disabled = !on;
      startBtn.setAttribute('aria-disabled', on ? 'false' : 'true');
      if (on) startBtn.removeAttribute('title');
      else startBtn.title = 'Turn sounds on to start.';
    }
  }

  function paintPoolCopy() {
    if (!poolCopyEl) return;
    poolCopyEl.textContent = allChords
      ? `On: all ${EAR_POOL_COUNTS.all} chords from the library.`
      : `Off: easy set · ${EAR_EASY_NAMES.join(', ')}`;
  }

  function paintSetup() {
    const info = gameInfo(game);
    pageEl.dataset.earCurrentGame = game;
    gameButtons.forEach((button) => {
      const on = button.dataset.earGame === game;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (setupTitleEl) setupTitleEl.textContent = info.label;
    if (setupCopyEl) setupCopyEl.textContent = info.help;
    if (setupTotalEl) setupTotalEl.textContent = info.turnsLabel;
    if (allRowEl) allRowEl.hidden = game !== 'chord';
    if (allInput) allInput.checked = allChords;
    paintPoolCopy();
    refreshBest();
    paintSoundState();
  }

  function setProgress(doneCount, currentNumber) {
    const total = roundGame === 'chord' ? EAR_TOTALS.chord : EAR_TOTALS.higher;
    const pct = Math.round((doneCount / total) * 100);
    if (progressFillEl) progressFillEl.style.width = `${pct}%`;
    if (progressBarEl) {
      progressBarEl.setAttribute('aria-valuemax', String(total));
      progressBarEl.setAttribute('aria-valuenow', String(doneCount));
    }
    if (numberEl) numberEl.textContent = String(currentNumber);
    if (totalEl) totalEl.textContent = String(total);
  }

  function paintPrompt() {
    const question = questions[questionIndex];
    if (!question) return;
    if (promptEl) promptEl.innerHTML = promptMarkup(roundGame);
    if (answersEl) {
      answersEl.className = `ear-answers ${roundGame === 'higher' ? 'ear-answers-big' : 'ear-answers-chords'}`;
      answersEl.innerHTML = answersMarkup(roundGame, question);
    }
    if (feedbackEl) {
      feedbackEl.hidden = true;
      feedbackEl.textContent = '';
      feedbackEl.className = 'ear-feedback';
    }
    if (nextBtn) {
      nextBtn.hidden = true;
      nextBtn.innerHTML = `Next ${icon('arrowRight')}`;
    }
  }

  function playCurrentSound({ replay = false } = {}) {
    const question = questions[questionIndex];
    if (!question || phase !== 'playing') return;
    if (!store.getSoundOn()) {
      paintSoundState();
      return;
    }
    const audio = ensureAudio();
    if (!audio) {
      if (audioErrorEl) audioErrorEl.hidden = false;
      return;
    }
    if (audio.state === 'suspended' && typeof audio.resume === 'function') {
      audio.resume().catch(() => {});
    }
    clearSoundTimer();
    stopSounds();
    const start = audio.currentTime + START_DELAY;
    if (roundGame === 'chord') scheduleChord(audio, chordTones(question.correct), start);
    else scheduleHigherNotes(audio, question, start);

    if (promptEl) {
      promptEl.classList.add('is-playing');
      const statusEl = promptEl.querySelector('[data-ear-sound-status]');
      if (statusEl) {
        statusEl.textContent = roundGame === 'chord' ? 'Playing the chord...' : 'Playing two notes...';
      }
    }
    if (stageEl) stageEl.dataset.sound = 'playing';
    const seq = questionSeq;
    soundTimer = window.setTimeout(() => {
      soundTimer = 0;
      if (seq !== questionSeq || phase !== 'playing') return;
      if (promptEl) {
        promptEl.classList.remove('is-playing');
        const statusEl = promptEl.querySelector('[data-ear-sound-status]');
        if (statusEl) statusEl.textContent = replay ? 'Replayed. Tap your answer.' : 'Ready. Tap Replay to hear it again.';
      }
      if (stageEl) stageEl.dataset.sound = 'ready';
    }, soundDurationMs(question));
  }

  function renderQuestion() {
    clearFeedbackTimer();
    clearSoundTimer();
    questionSeq += 1;
    const question = questions[questionIndex];
    if (!question) return;
    answered = false;
    if (rightEl) rightEl.textContent = String(score);
    setProgress(questionIndex, questionIndex + 1);
    if (stageGameEl) stageGameEl.textContent = gameInfo(roundGame).label;
    if (stagePoolEl) {
      stagePoolEl.textContent = roundGame === 'chord'
        ? (roundAll ? 'All chords' : 'Easy set')
        : 'Two notes';
    }
    if (stageEl) stageEl.dataset.sound = 'idle';
    paintPrompt();
    playCurrentSound();
  }

  function startRound() {
    if (starting || phase === 'playing') return;
    if (!store.getSoundOn()) {
      paintSoundState();
      return;
    }
    starting = true;
    runSeq += 1;
    const token = runSeq;
    if (audioErrorEl) audioErrorEl.hidden = true;
    const audio = ensureAudio();
    if (!audio) {
      starting = false;
      if (audioErrorEl) audioErrorEl.hidden = false;
      return;
    }
    const begin = () => {
      if (token !== runSeq) return;
      starting = false;
      if (!store.getSoundOn()) {
        paintSoundState();
        return;
      }
      feedbackTimer = 0;
      soundTimer = 0;
      clearFeedbackTimer();
      clearSoundTimer();
      stopSounds();
      roundGame = game;
      roundAll = allChords;
      score = 0;
      questionIndex = 0;
      answered = false;
      questions = buildEarRound(roundGame, { allChords: roundAll });
      phase = 'playing';
      pageEl.dataset.earPhase = 'playing';
      if (setupEl) setupEl.hidden = true;
      if (resultEl) resultEl.hidden = true;
      if (stageEl) stageEl.hidden = false;
      renderQuestion();
    };
    let resumed;
    try {
      resumed = audio.state === 'suspended' && typeof audio.resume === 'function'
        ? audio.resume()
        : null;
    } catch {
      resumed = null;
    }
    if (resumed && typeof resumed.then === 'function') {
      resumed.then(begin).catch(begin);
    } else {
      begin();
    }
  }

  function showSetup() {
    clearFeedbackTimer();
    clearSoundTimer();
    stopSounds();
    runSeq += 1;
    questionSeq += 1;
    phase = 'setup';
    answered = false;
    starting = false;
    pageEl.dataset.earPhase = 'setup';
    if (stageEl) stageEl.hidden = true;
    if (resultEl) resultEl.hidden = true;
    if (setupEl) setupEl.hidden = false;
    paintSetup();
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

  function finishRound() {
    if (phase !== 'playing') return;
    clearFeedbackTimer();
    clearSoundTimer();
    stopSounds();
    questionSeq += 1;
    runSeq += 1;
    phase = 'result';
    answered = true;
    pageEl.dataset.earPhase = 'result';
    const total = roundGame === 'chord' ? EAR_TOTALS.chord : EAR_TOTALS.higher;
    setProgress(total, total);

    const badgeBefore = getBadges().find((badge) => badge.id === 'golden-ears');
    const result = store.recordEarTrainingRound(roundGame, score);
    const coinResult = recordEarTrainingFinish();
    const badgeAfter = getBadges().find((badge) => badge.id === 'golden-ears');
    const unlockedNow = Boolean(!badgeBefore?.unlocked && badgeAfter?.unlocked);
    const finalScore = result.score;

    if (resultScoreEl) resultScoreEl.innerHTML = `${finalScore}<small>/${total}</small>`;
    if (resultTitleEl) resultTitleEl.textContent = `You got ${finalScore} out of ${total}.`;
    if (resultLineEl) resultLineEl.textContent = friendlyLine(finalScore, total);
    if (resultBestEl) {
      resultBestEl.textContent = result.newBest
        ? `New best score: ${result.best} out of ${total}!`
        : `Best score: ${result.best} out of ${total}.`;
    }
    if (resultCoinsEl) {
      resultCoinsEl.textContent = coinResult.earCoins > 0
        ? `+${coinResult.earCoins} coins for your first finished round today.`
        : 'Your ear training coins for today are already saved. Come back tomorrow.';
    }
    if (resultBadgeEl) {
      if (unlockedNow) resultBadgeEl.textContent = 'New badge unlocked: Golden Ears!';
      else if (badgeAfter?.unlocked) resultBadgeEl.textContent = 'Golden Ears badge is unlocked.';
      else resultBadgeEl.textContent = `Get a perfect round (${total} out of ${total}) to unlock Golden Ears.`;
    }
    const extras = [];
    if (coinResult.dayCoins > 0) extras.push(`First practice today: +${coinResult.dayCoins} coins.`);
    if (!result.saved || !coinResult.saved) extras.push('This browser did not let the app save it.');
    if (resultExtraEl) {
      resultExtraEl.hidden = extras.length === 0;
      resultExtraEl.textContent = extras.join(' ');
    }

    refreshBest();
    if (stageEl) stageEl.hidden = true;
    if (resultEl) resultEl.hidden = false;

    const toastBits = [`Round complete! ${finalScore} out of ${total}.`];
    if (coinResult.earCoins > 0) toastBits.push(`+${coinResult.earCoins} coins.`);
    if (unlockedNow) toastBits.push('Golden Ears badge unlocked!');
    showToast(toastBits.join(' '), 'ok');
  }

  function onAnswer(event) {
    if (phase !== 'playing' || answered) return;
    const button = event.target && event.target.closest ? event.target.closest('[data-ear-answer]') : null;
    if (!button || !answersEl || !answersEl.contains(button)) return;
    const question = questions[questionIndex];
    if (!question) return;
    answered = true;

    const chosen = button.dataset.earAnswer;
    const correctValue = roundGame === 'higher' ? question.answer : question.correct.name;
    const isRight = chosen === correctValue;
    if (isRight) score += 1;
    if (rightEl) rightEl.textContent = String(score);
    setProgress(questionIndex + 1, questionIndex + 1);

    answersEl.querySelectorAll('[data-ear-answer]').forEach((option) => {
      option.disabled = true;
      if (option.dataset.earAnswer === correctValue) option.classList.add('is-right');
      if (option === button && !isRight) option.classList.add('is-wrong');
    });

    if (feedbackEl) {
      feedbackEl.hidden = false;
      feedbackEl.className = `ear-feedback ${isRight ? 'is-right' : 'is-wrong'}`;
      if (roundGame === 'higher') {
        feedbackEl.textContent = isRight
          ? `Yes! The second note was ${question.answer}.`
          : `Not quite. The second note was ${question.answer}.`;
      } else {
        feedbackEl.textContent = isRight
          ? `Yes! That is ${question.correct.full}.`
          : `Not quite. That is ${question.correct.full}.`;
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
    }, isRight ? 1700 : 2300);
  }

  function onNext() {
    if (phase !== 'playing' || !answered) return;
    clearFeedbackTimer();
    questionSeq += 1;
    advance();
  }

  function onReplay() {
    if (phase !== 'playing') return;
    playCurrentSound({ replay: true });
  }

  function onSoundOn() {
    const saved = store.setSoundOn(true);
    if (audioErrorEl) audioErrorEl.hidden = true;
    paintSoundState();
    showToast(saved ? 'Sounds on. You can start now.' : 'Sounds on. This browser did not save the setting.', saved ? 'ok' : 'info');
    if (startBtn && !startBtn.disabled) {
      try { startBtn.focus({ preventScroll: true }); } catch { /* focus is optional */ }
    }
  }

  function onPickGame(event) {
    const button = event.currentTarget;
    const next = button.dataset.earGame;
    if (!EAR_GAMES.some((item) => item.id === next) || next === game) return;
    const wasPlaying = phase === 'playing';
    game = next;
    showSetup();
    if (wasPlaying) showToast('Round stopped. No score saved.', 'info');
  }

  function onAllChange() {
    if (phase !== 'setup') return;
    allChords = Boolean(allInput && allInput.checked);
    paintPoolCopy();
  }

  gameButtons.forEach((button) => button.addEventListener('click', onPickGame));
  if (soundOnBtn) soundOnBtn.addEventListener('click', onSoundOn);
  if (allInput) allInput.addEventListener('change', onAllChange);
  if (startBtn) startBtn.addEventListener('click', startRound);
  if (promptEl) {
    promptEl.addEventListener('click', (event) => {
      if (event.target.closest('[data-ear-replay]')) onReplay();
    });
  }
  if (answersEl) answersEl.addEventListener('click', onAnswer);
  if (nextBtn) nextBtn.addEventListener('click', onNext);
  if (againBtn) againBtn.addEventListener('click', () => {
    if (phase === 'playing') return;
    if (!store.getSoundOn()) {
      showSetup();
      return;
    }
    startRound();
  });
  if (changeBtn) changeBtn.addEventListener('click', () => {
    if (phase === 'playing') return;
    showSetup();
  });

  paintSetup();

  return () => {
    clearFeedbackTimer();
    clearSoundTimer();
    stopSounds();
    questionSeq += 1;
    runSeq += 1;
    starting = false;
    if (audioCtx) {
      const audio = audioCtx;
      audioCtx = null;
      try {
        if (audio.state !== 'closed' && typeof audio.close === 'function') {
          const closing = audio.close();
          if (closing && typeof closing.catch === 'function') closing.catch(() => {});
        }
      } catch { /* audio can already be closed */ }
    }
  };
}
