// Chords by Ear: five short listening levels with a clean guitar-like Web Audio sound.
// No guitar, microphone or audio files are needed. Best scores save on this phone.

import { chordDiagram } from '../diagrams.js';
import { store } from '../store.js';
import { recordChordEarFinish, CHORD_EAR_COINS } from '../extras.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { showToast } from '../toast.js';
import {
  CHORDS_BY_EAR_TOTAL,
  CHORDS_BY_EAR_LEVELS,
  CHORDS_BY_EAR_BASE_LEVELS,
  buildChordsByEarRound,
  chordsByEarLevel
} from '../chords-by-ear.js';

const START_DELAY = 0.05;
const STRUM_GAP = 0.06;
const CHORD_LENGTH = 2.0;
const COMPARE_LENGTH = 1.35;
const COMPARE_GAP = 1.45;
const UPDOWN_FIRST_LENGTH = 1.45;
const UPDOWN_SECOND_START = 1.65;
const UPDOWN_SECOND_LENGTH = 1.9;
const MASTER_GAIN = 0.78;

function friendlyLine(score, total) {
  if (score === total) return 'Perfect round! Great ears.';
  if (score >= Math.ceil(total * 0.8)) return 'Great job! Your ears are getting sharp.';
  if (score >= Math.ceil(total * 0.6)) return 'Good work! Keep listening.';
  if (score >= Math.ceil(total * 0.4)) return 'Nice try! Every round helps.';
  return 'Good try! Listen again and play another round.';
}

function bestLabel(entry) {
  return entry && entry.rounds > 0 ? `${entry.best} / ${CHORDS_BY_EAR_TOTAL}` : 'Not played';
}

function baseLevelName(baseLevel) {
  return chordsByEarLevel(baseLevel).name;
}

function levelPickerMarkup(activeId) {
  return CHORDS_BY_EAR_LEVELS.map((item) => {
    const on = item.id === activeId;
    return `
      <button type="button" class="cbe-level-btn${on ? ' is-active' : ''}" data-cbe-level="${item.id}" aria-pressed="${on ? 'true' : 'false'}">
        <span class="cbe-level-num" aria-hidden="true">${item.id}</span>
        <span class="cbe-level-copy">
          <strong>${esc(item.name)}</strong>
          <small>${esc(item.short)}</small>
        </span>
      </button>`;
  }).join('');
}

function basePickerMarkup(activeBase) {
  return CHORDS_BY_EAR_BASE_LEVELS.map((id) => {
    const info = chordsByEarLevel(id);
    const on = id === activeBase;
    return `
      <button type="button" class="cbe-base-btn${on ? ' is-active' : ''}" data-cbe-base="${id}" aria-pressed="${on ? 'true' : 'false'}">
        <strong>${esc(info.name)}</strong>
        <small>Level ${id}</small>
      </button>`;
  }).join('');
}

function bestListMarkup(data) {
  return CHORDS_BY_EAR_LEVELS.map((item) => {
    const entry = data.levels[String(item.id)] || { best: 0, rounds: 0 };
    const empty = !entry.rounds;
    return `
      <div class="cbe-best-row">
        <span>${item.id} · ${esc(item.name)}</span>
        <strong class="${empty ? 'is-empty' : ''}" data-cbe-best="${item.id}">${esc(bestLabel(entry))}</strong>
      </div>`;
  }).join('');
}

function promptMarkup(question, roundLevel) {
  const info = chordsByEarLevel(roundLevel);
  const caption = question.kind === 'updown'
    ? 'Listen to two chords. Is the second one higher or lower?'
    : info.help;
  return `
    <p class="cbe-prompt-caption">${esc(caption)}</p>
    <div class="cbe-prompt-icon" aria-hidden="true">${icon('wave')}</div>
    <div class="cbe-prompt-actions">
      <button type="button" class="btn btn-secondary cbe-replay" data-cbe-replay>${icon('wave')} Replay</button>
      <button type="button" class="btn btn-secondary cbe-both" data-cbe-play-both aria-label="Play both chords to compare" hidden>Play both</button>
    </div>
    <p class="cbe-sound-status" data-cbe-sound-status aria-live="polite">Playing...</p>`;
}

function answersMarkup(question) {
  if (question.kind === 'updown') {
    return question.options.map((option) => `
      <button type="button" class="cbe-answer cbe-answer-big" data-cbe-answer="${esc(option.name)}" aria-label="${esc(option.label)}">
        <span class="cbe-answer-arrow" aria-hidden="true">${esc(option.arrow)}</span><span>${esc(option.label)}</span>
      </button>`).join('');
  }
  return question.options.map((option) => `
    <button type="button" class="cbe-answer cbe-answer-chord" data-cbe-answer="${esc(option.name)}" aria-label="${esc(option.full)}">
      <strong class="cbe-answer-name">${esc(option.name)}</strong>
      <small class="cbe-answer-full">${esc(option.full)}</small>
      <span class="cbe-answer-diagram">${chordDiagram(option.diagram)}</span>
    </button>`).join('');
}

export function renderChordsByEar(view) {
  let level = 1;
  let baseLevel = 3;
  let lastChordLevel = 3;
  let roundLevel = 1;
  let roundBase = 3;
  let questions = [];
  let questionIndex = 0;
  let score = 0;
  let answered = false;
  let chosenName = '';
  let phase = 'setup';
  let starting = false;
  let questionSeq = 0;
  let playSeq = 0;
  let soundTimer = 0;
  let audioCtx = null;
  let masterGain = null;
  let activeNodes = [];

  view.innerHTML = `
    <div class="cbe-page" data-cbe-page data-cbe-phase="setup" data-cbe-current-level="1" data-cbe-sound-setting="on" data-no-sound>
      ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('bolt')} No mic needed</span>`)}
      <header class="page-head cbe-head">
        <p class="eyebrow">Chords by Ear</p>
        <h1 class="page-title">Hear the <span class="hero-hot">chord.</span></h1>
        <p class="page-lede">Listen to a chord. Tap the name you hear. 10 questions. No guitar or microphone needed.</p>
      </header>

      <section class="cbe-sound-note" data-cbe-sound-note role="alert" hidden>
        <p><strong>Sound is off.</strong> Chords by Ear needs sound to play chords.</p>
        <button type="button" class="btn btn-primary btn-block cbe-sound-btn" data-cbe-sound-on>Turn sounds on</button>
      </section>

      <section class="cbe-level-picker" data-cbe-level-picker aria-label="Pick a level">
        <p class="cbe-field-label">Pick a level</p>
        <div class="cbe-level-list" role="group" aria-label="Chords by Ear levels">
          ${levelPickerMarkup(level)}
        </div>
      </section>

      <section class="sheet cbe-setup-card" data-cbe-setup aria-labelledby="cbe-setup-title">
        <div class="section-head">
          <div>
            <p class="eyebrow">Get ready</p>
            <h2 id="cbe-setup-title" data-cbe-setup-title>Em or Am</h2>
          </div>
          <span class="tag tag-ghost" data-cbe-setup-tag>10 questions</span>
        </div>
        <p class="cbe-setup-copy" data-cbe-setup-copy></p>

        <div class="cbe-base-row" data-cbe-base-row hidden>
          <p class="cbe-field-label">Use chords from</p>
          <div class="cbe-base-grid" role="group" aria-label="Pick the chord set for Up or down" data-cbe-base-grid>
            ${basePickerMarkup(baseLevel)}
          </div>
        </div>

        <div class="cbe-best">
          <p class="eyebrow">Your best scores</p>
          <div class="cbe-best-list" data-cbe-best-list>
            ${bestListMarkup(store.getChordEar())}
          </div>
        </div>

        <p class="fineprint cbe-audio-error" data-cbe-audio-error role="alert" hidden>This phone cannot play sound. Open the app in Safari and try again.</p>

        <button type="button" class="btn btn-primary btn-block cbe-start-btn" data-cbe-start>${icon('play')} Start round</button>
        <p class="fineprint">Best scores save on this phone. The first finished round each day gives ${CHORD_EAR_COINS} coins. No microphone needed.</p>
      </section>

      <section class="sheet cbe-stage-card" data-cbe-stage hidden aria-label="Chords by Ear round">
        <div class="cbe-stage-top">
          <div class="cbe-stage-status">
            <p class="cbe-question-count">Question <strong data-cbe-number>1</strong> of <span data-cbe-total>10</span></p>
            <span class="cbe-live-chip">Right so far: <strong data-cbe-right>0</strong></span>
          </div>
          <div class="progress cbe-progress" role="progressbar" aria-valuemin="0" aria-valuemax="10" aria-valuenow="0" aria-label="Chords by Ear progress" data-cbe-progress-bar><span data-cbe-progress style="width:0%"></span></div>
        </div>
        <div class="cbe-stage-meta">
          <span class="tag tag-ghost" data-cbe-stage-level>Em or Am</span>
          <span class="tag tag-ghost" data-cbe-stage-set>2 answers</span>
        </div>
        <div class="cbe-prompt" data-cbe-prompt></div>
        <div class="cbe-answers" data-cbe-answers></div>
        <p class="cbe-feedback" data-cbe-feedback role="status" aria-live="polite" hidden></p>
        <button type="button" class="btn btn-primary btn-block cbe-next-btn" data-cbe-next hidden>Next ${icon('arrowRight')}</button>
        <div class="finger-legend cbe-legend" role="group" aria-label="Finger labels and diagram key">
          <span><b>T</b> thumb</span>
          <span><b>1</b> index</span>
          <span><b>2</b> middle</span>
          <span><b>3</b> ring</span>
          <span><b>4</b> pinky</span>
        </div>
      </section>

      <section class="sheet cbe-result-card" data-cbe-result hidden aria-labelledby="cbe-result-title">
        <p class="eyebrow">Round complete</p>
        <strong class="cbe-result-number" data-cbe-score>0<small>/10</small></strong>
        <h2 id="cbe-result-title" data-cbe-result-title>You got 0 out of 10.</h2>
        <p class="cbe-result-line" data-cbe-result-line></p>
        <p class="cbe-result-best" data-cbe-result-best></p>
        <div class="cbe-result-box">
          <p data-cbe-result-coins></p>
          <p class="cbe-result-extra" data-cbe-result-extra hidden></p>
        </div>
        <button type="button" class="btn btn-primary btn-block" data-cbe-again>${icon('play')} Play again</button>
        <button type="button" class="btn btn-secondary btn-block" data-cbe-change>Change level</button>
      </section>
    </div>`;

  const pageEl = view.querySelector('[data-cbe-page]');
  const soundNoteEl = view.querySelector('[data-cbe-sound-note]');
  const soundOnBtn = view.querySelector('[data-cbe-sound-on]');
  const levelPickerEl = view.querySelector('[data-cbe-level-picker]');
  const levelButtons = Array.from(view.querySelectorAll('[data-cbe-level]'));
  const setupEl = view.querySelector('[data-cbe-setup]');
  const setupTitleEl = view.querySelector('[data-cbe-setup-title]');
  const setupCopyEl = view.querySelector('[data-cbe-setup-copy]');
  const baseRowEl = view.querySelector('[data-cbe-base-row]');
  const baseButtons = Array.from(view.querySelectorAll('[data-cbe-base]'));
  const audioErrorEl = view.querySelector('[data-cbe-audio-error]');
  const startBtn = view.querySelector('[data-cbe-start]');
  const stageEl = view.querySelector('[data-cbe-stage]');
  const numberEl = view.querySelector('[data-cbe-number]');
  const totalEl = view.querySelector('[data-cbe-total]');
  const rightEl = view.querySelector('[data-cbe-right]');
  const progressBarEl = view.querySelector('[data-cbe-progress-bar]');
  const progressFillEl = view.querySelector('[data-cbe-progress]');
  const stageLevelEl = view.querySelector('[data-cbe-stage-level]');
  const stageSetEl = view.querySelector('[data-cbe-stage-set]');
  const promptEl = view.querySelector('[data-cbe-prompt]');
  const answersEl = view.querySelector('[data-cbe-answers]');
  const feedbackEl = view.querySelector('[data-cbe-feedback]');
  const nextBtn = view.querySelector('[data-cbe-next]');
  const resultEl = view.querySelector('[data-cbe-result]');
  const resultScoreEl = view.querySelector('[data-cbe-score]');
  const resultTitleEl = view.querySelector('[data-cbe-result-title]');
  const resultLineEl = view.querySelector('[data-cbe-result-line]');
  const resultBestEl = view.querySelector('[data-cbe-result-best]');
  const resultCoinsEl = view.querySelector('[data-cbe-result-coins]');
  const resultExtraEl = view.querySelector('[data-cbe-result-extra]');
  const againBtn = view.querySelector('[data-cbe-again]');
  const changeBtn = view.querySelector('[data-cbe-change]');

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
      masterGain = audioCtx.createGain();
      masterGain.gain.value = MASTER_GAIN;
      if (typeof audioCtx.createBiquadFilter === 'function') {
        const softener = audioCtx.createBiquadFilter();
        softener.type = 'lowpass';
        softener.frequency.value = 3600;
        softener.Q.value = 0.7;
        masterGain.connect(softener);
        softener.connect(audioCtx.destination);
      } else {
        masterGain.connect(audioCtx.destination);
      }
    } catch {
      audioCtx = null;
      masterGain = null;
    }
    return audioCtx;
  }

  function tonesForChord(chord) {
    const tones = chord && Array.isArray(chord.tones) ? chord.tones : [];
    if (chord && chord.type === 'power' && tones.length) {
      return [...tones, { freq: tones[0].freq * 2 }];
    }
    return tones;
  }

  function scheduleTone(audio, freq, start, length, peak) {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(peak * 0.45, start + Math.min(0.4, length * 0.35));
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(start);
    osc.stop(start + length + 0.06);
    activeNodes.push({ osc, gain });

    const shimmer = audio.createOscillator();
    const shimmerGain = audio.createGain();
    shimmer.type = 'sine';
    shimmer.frequency.setValueAtTime(freq * 2, start);
    shimmerGain.gain.setValueAtTime(0.0001, start);
    shimmerGain.gain.exponentialRampToValueAtTime(peak * 0.28, start + 0.018);
    shimmerGain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    shimmer.connect(shimmerGain);
    shimmerGain.connect(masterGain);
    shimmer.start(start);
    shimmer.stop(start + length + 0.06);
    activeNodes.push({ osc: shimmer, gain: shimmerGain });
  }

  function scheduleChord(audio, chord, start, length = CHORD_LENGTH) {
    const tones = tonesForChord(chord);
    const peak = tones.length > 3 ? 0.055 : tones.length === 3 ? 0.068 : 0.08;
    tones.forEach((tone, index) => {
      scheduleTone(audio, tone.freq, start + index * STRUM_GAP, length, peak);
    });
  }

  function singleDurationMs(chord, length) {
    const count = Math.max(1, tonesForChord(chord).length);
    return Math.round((START_DELAY + Math.max(0, count - 1) * STRUM_GAP + length + 0.1) * 1000);
  }

  function upDownDurationMs(question) {
    const count = Math.max(1, tonesForChord(question.second).length);
    return Math.round((START_DELAY + UPDOWN_SECOND_START + Math.max(0, count - 1) * STRUM_GAP + UPDOWN_SECOND_LENGTH + 0.1) * 1000);
  }

  function compareDurationMs(question) {
    const count = Math.max(1, tonesForChord(question.correct).length);
    return Math.round((START_DELAY + COMPARE_GAP + Math.max(0, count - 1) * STRUM_GAP + COMPARE_LENGTH + 0.1) * 1000);
  }

  function setSoundStatus(text, state) {
    if (stageEl) stageEl.dataset.cbeSound = state;
    const statusEl = promptEl ? promptEl.querySelector('[data-cbe-sound-status]') : null;
    if (statusEl) statusEl.textContent = text;
    if (promptEl) promptEl.classList.toggle('is-playing', state === 'playing');
  }

  function refreshBest() {
    const data = store.getChordEar();
    CHORDS_BY_EAR_LEVELS.forEach((item) => {
      const entry = data.levels[String(item.id)] || { best: 0, rounds: 0 };
      view.querySelectorAll(`[data-cbe-best="${item.id}"]`).forEach((el) => {
        el.textContent = bestLabel(entry);
        el.classList.toggle('is-empty', !entry.rounds);
      });
    });
  }

  function paintSoundState() {
    const on = store.getSoundOn();
    pageEl.dataset.cbeSoundSetting = on ? 'on' : 'off';
    if (soundNoteEl) soundNoteEl.hidden = on;
    if (startBtn) {
      startBtn.disabled = !on;
      startBtn.setAttribute('aria-disabled', on ? 'false' : 'true');
      if (on) startBtn.removeAttribute('title');
      else startBtn.title = 'Turn sounds on to start.';
    }
  }

  function paintSetup() {
    const info = chordsByEarLevel(level);
    pageEl.dataset.cbeCurrentLevel = String(level);
    levelButtons.forEach((button) => {
      const on = Number(button.dataset.cbeLevel) === level;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (setupTitleEl) setupTitleEl.textContent = info.name;
    if (setupCopyEl) setupCopyEl.textContent = info.help;
    if (baseRowEl) baseRowEl.hidden = level !== 5;
    if (level === 5) {
      const baseGrid = view.querySelector('[data-cbe-base-grid]');
      if (baseGrid) baseGrid.innerHTML = basePickerMarkup(baseLevel);
      const freshBaseButtons = Array.from(view.querySelectorAll('[data-cbe-base]'));
      freshBaseButtons.forEach((button) => button.addEventListener('click', onPickBase));
      baseButtons.length = 0;
      baseButtons.push(...freshBaseButtons);
    }
    refreshBest();
    paintSoundState();
  }

  function setProgress(doneCount, currentNumber, total) {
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
    if (promptEl) promptEl.innerHTML = promptMarkup(question, roundLevel);
    if (answersEl) {
      const count = question.kind === 'updown' ? 'updown' : question.options.length === 2 ? 'two' : 'four';
      answersEl.className = `cbe-answers cbe-answers-${count}`;
      answersEl.innerHTML = answersMarkup(question);
    }
    if (feedbackEl) {
      feedbackEl.hidden = true;
      feedbackEl.textContent = '';
      feedbackEl.className = 'cbe-feedback';
    }
    if (nextBtn) {
      nextBtn.hidden = true;
      nextBtn.innerHTML = `Next ${icon('arrowRight')}`;
    }
    if (stageEl) delete stageEl.dataset.cbeAnswered;
  }

  function playCurrentSound({ mode = 'normal' } = {}) {
    const question = questions[questionIndex];
    if (!question || phase !== 'playing') return;
    if (!store.getSoundOn()) {
      paintSoundState();
      setSoundStatus('Sound is off. Turn it on in Me.', 'idle');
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
    playSeq += 1;
    const seq = playSeq;
    const start = audio.currentTime + START_DELAY;
    let durationMs = 0;
    let playingText = 'Playing the chord...';
    let readyText = 'Ready. Tap the chord you hear.';

    if (question.kind === 'updown') {
      scheduleChord(audio, question.first, start, UPDOWN_FIRST_LENGTH);
      scheduleChord(audio, question.second, start + UPDOWN_SECOND_START, UPDOWN_SECOND_LENGTH);
      durationMs = upDownDurationMs(question);
      playingText = 'Playing two chords...';
      readyText = mode === 'replay'
        ? 'Replayed. Tap Higher or Lower.'
        : 'Ready. Tap Higher or Lower.';
      if (answered) readyText = 'Tap Replay to hear both chords again.';
    } else {
      const chosen = answered && mode === 'both' && chosenName && chosenName !== question.correct.name
        ? question.options.find((option) => option.name === chosenName)
        : null;
      if (chosen) {
        scheduleChord(audio, chosen, start, COMPARE_LENGTH);
        scheduleChord(audio, question.correct, start + COMPARE_GAP, COMPARE_LENGTH);
        durationMs = compareDurationMs(question);
        playingText = 'Playing your chord, then the right chord...';
        readyText = 'Tap Replay or tap Next.';
      } else {
        scheduleChord(audio, question.correct, start, CHORD_LENGTH);
        durationMs = singleDurationMs(question.correct, CHORD_LENGTH);
        playingText = answered ? 'Playing the right chord...' : 'Playing the chord...';
        readyText = mode === 'replay'
          ? 'Replayed. Tap the chord you hear.'
          : 'Ready. Tap the chord you hear.';
        if (answered) readyText = 'Tap Replay to hear the right chord again.';
      }
    }

    setSoundStatus(playingText, 'playing');
    soundTimer = window.setTimeout(() => {
      soundTimer = 0;
      if (seq !== playSeq || phase !== 'playing') return;
      setSoundStatus(readyText, 'ready');
    }, durationMs);
  }

  function renderQuestion() {
    clearSoundTimer();
    playSeq += 1;
    questionSeq += 1;
    const question = questions[questionIndex];
    if (!question) return;
    answered = false;
    chosenName = '';
    if (rightEl) rightEl.textContent = String(score);
    const total = questions.length || CHORDS_BY_EAR_TOTAL;
    setProgress(questionIndex, questionIndex + 1, total);
    if (stageLevelEl) stageLevelEl.textContent = chordsByEarLevel(roundLevel).name;
    if (stageSetEl) {
      if (question.kind === 'updown') stageSetEl.textContent = `Using ${baseLevelName(roundBase)}`;
      else stageSetEl.textContent = question.options.length === 4 ? '4 answers' : '2 answers';
    }
    if (stageEl) {
      stageEl.dataset.cbeSound = 'idle';
      stageEl.dataset.cbeRoundLevel = String(roundLevel);
      stageEl.dataset.cbeNumber = String(questionIndex + 1);
      stageEl.dataset.cbeKind = question.kind;
    }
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
    if (audioErrorEl) audioErrorEl.hidden = true;
    const audio = ensureAudio();
    if (!audio) {
      starting = false;
      if (audioErrorEl) audioErrorEl.hidden = false;
      return;
    }
    const token = ++questionSeq;
    const begin = () => {
      if (token !== questionSeq) return;
      starting = false;
      if (!store.getSoundOn()) {
        paintSoundState();
        return;
      }
      clearSoundTimer();
      stopSounds();
      playSeq += 1;
      roundLevel = level;
      roundBase = level === 5 ? baseLevel : level;
      score = 0;
      questionIndex = 0;
      answered = false;
      chosenName = '';
      questions = buildChordsByEarRound({ level: roundLevel, baseLevel: roundBase }).questions;
      phase = 'playing';
      pageEl.dataset.cbePhase = 'playing';
      if (levelPickerEl) levelPickerEl.hidden = true;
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
    clearSoundTimer();
    stopSounds();
    playSeq += 1;
    questionSeq += 1;
    phase = 'setup';
    starting = false;
    answered = false;
    chosenName = '';
    pageEl.dataset.cbePhase = 'setup';
    if (levelPickerEl) levelPickerEl.hidden = false;
    if (stageEl) stageEl.hidden = true;
    if (resultEl) resultEl.hidden = true;
    if (setupEl) setupEl.hidden = false;
    paintSetup();
  }

  function finishRound() {
    if (phase !== 'playing') return;
    clearSoundTimer();
    stopSounds();
    playSeq += 1;
    questionSeq += 1;
    phase = 'result';
    answered = true;
    pageEl.dataset.cbePhase = 'result';
    const total = questions.length || CHORDS_BY_EAR_TOTAL;
    setProgress(total, total, total);

    const result = store.recordChordEarRound(roundLevel, score);
    const coinResult = recordChordEarFinish();
    const finalScore = result.score;

    if (resultScoreEl) resultScoreEl.innerHTML = `${finalScore}<small>/${total}</small>`;
    if (resultTitleEl) resultTitleEl.textContent = `You got ${finalScore} out of ${total}.`;
    if (resultLineEl) resultLineEl.textContent = friendlyLine(finalScore, total);
    if (resultBestEl) {
      resultBestEl.textContent = result.newBest
        ? `New best score for ${chordsByEarLevel(roundLevel).name}: ${result.best} out of ${total}!`
        : `Best score for ${chordsByEarLevel(roundLevel).name}: ${result.best} out of ${total}.`;
    }
    if (resultCoinsEl) {
      resultCoinsEl.textContent = coinResult.chordEarCoins > 0
        ? `+${coinResult.chordEarCoins} coins for your first finished round today.`
        : 'Your Chords by Ear coins for today are already saved. Come back tomorrow.';
    }
    const extras = [];
    if (coinResult.dayCoins > 0) extras.push(`First practice today: +${coinResult.dayCoins} coins.`);
    if (!result.saved || !coinResult.saved) extras.push('This browser did not let the app save it.');
    if (resultExtraEl) {
      resultExtraEl.hidden = extras.length === 0;
      resultExtraEl.textContent = extras.join(' ');
    }

    refreshBest();
    if (levelPickerEl) levelPickerEl.hidden = true;
    if (stageEl) stageEl.hidden = true;
    if (resultEl) resultEl.hidden = false;

    const toastBits = [`Round complete! ${finalScore} out of ${total}.`];
    if (coinResult.chordEarCoins > 0) toastBits.push(`+${coinResult.chordEarCoins} coins.`);
    showToast(toastBits.join(' '), 'ok');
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
    const button = event.target && event.target.closest ? event.target.closest('[data-cbe-answer]') : null;
    if (!button || !answersEl || !answersEl.contains(button)) return;
    const question = questions[questionIndex];
    if (!question) return;
    answered = true;
    chosenName = button.dataset.cbeAnswer || '';
    const correctValue = question.kind === 'updown' ? question.answer : question.correct.name;
    const isRight = chosenName === correctValue;
    if (isRight) score += 1;
    if (rightEl) rightEl.textContent = String(score);
    const total = questions.length || CHORDS_BY_EAR_TOTAL;
    setProgress(questionIndex + 1, questionIndex + 1, total);

    answersEl.querySelectorAll('[data-cbe-answer]').forEach((option) => {
      option.disabled = true;
      if (option.dataset.cbeAnswer === correctValue) option.classList.add('is-right');
      if (option === button && !isRight) option.classList.add('is-wrong');
    });

    if (stageEl) {
      stageEl.dataset.cbeAnswered = isRight ? 'right' : 'wrong';
      stageEl.dataset.cbeChosen = chosenName;
    }
    if (feedbackEl) {
      feedbackEl.hidden = false;
      feedbackEl.className = `cbe-feedback ${isRight ? 'is-right' : 'is-wrong'}`;
      if (question.kind === 'updown') {
        const dirWord = question.answer === 'higher' ? 'higher' : 'lower';
        const pairText = `${question.first.name} → ${question.second.name}`;
        feedbackEl.textContent = isRight
          ? `Yes! ${pairText}. The second chord is ${dirWord}.`
          : `Not quite. ${pairText}. The second chord is ${dirWord}.`;
      } else {
        feedbackEl.textContent = isRight
          ? `Yes! That is ${question.correct.full}.`
          : `Not quite. That is ${question.correct.full}.`;
      }
    }
    const playBothBtn = promptEl ? promptEl.querySelector('[data-cbe-play-both]') : null;
    if (playBothBtn) playBothBtn.hidden = isRight;
    if (nextBtn) {
      nextBtn.hidden = false;
      nextBtn.innerHTML = questionIndex >= questions.length - 1
        ? `See my score ${icon('arrowRight')}`
        : `Next ${icon('arrowRight')}`;
    }
  }

  function onNext() {
    if (phase !== 'playing' || !answered) return;
    clearSoundTimer();
    playSeq += 1;
    advance();
  }

  function onReplay() {
    if (phase !== 'playing') return;
    playCurrentSound({ mode: 'replay' });
  }

  function onPlayBoth() {
    if (phase !== 'playing' || !answered) return;
    playCurrentSound({ mode: 'both' });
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

  function onPickLevel(event) {
    const button = event.currentTarget;
    const next = Number(button.dataset.cbeLevel);
    if (!CHORDS_BY_EAR_LEVELS.some((item) => item.id === next) || next === level) return;
    if (phase !== 'setup') return;
    level = next;
    if (next <= 4) {
      lastChordLevel = next;
      baseLevel = next;
    } else {
      baseLevel = CHORDS_BY_EAR_BASE_LEVELS.includes(lastChordLevel) ? lastChordLevel : 3;
    }
    paintSetup();
  }

  function onPickBase(event) {
    if (phase !== 'setup' || level !== 5) return;
    const button = event.currentTarget;
    const next = Number(button.dataset.cbeBase);
    if (!CHORDS_BY_EAR_BASE_LEVELS.includes(next) || next === baseLevel) return;
    baseLevel = next;
    lastChordLevel = next;
    paintSetup();
  }

  levelButtons.forEach((button) => button.addEventListener('click', onPickLevel));
  baseButtons.forEach((button) => button.addEventListener('click', onPickBase));
  if (soundOnBtn) soundOnBtn.addEventListener('click', onSoundOn);
  if (startBtn) startBtn.addEventListener('click', startRound);
  if (promptEl) {
    promptEl.addEventListener('click', (event) => {
      if (event.target.closest('[data-cbe-replay]')) onReplay();
      else if (event.target.closest('[data-cbe-play-both]')) onPlayBoth();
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
    clearSoundTimer();
    stopSounds();
    playSeq += 1;
    questionSeq += 1;
    starting = false;
    if (audioCtx) {
      const audio = audioCtx;
      audioCtx = null;
      masterGain = null;
      try {
        if (audio.state !== 'closed' && typeof audio.close === 'function') {
          const closing = audio.close();
          if (closing && typeof closing.catch === 'function') closing.catch(() => {});
        }
      } catch { /* audio can already be closed */ }
    }
  };
}
