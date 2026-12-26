// Breathe for singing session: in-memory breathing timer, plain circle and
// optional soft metronome click. No storage, no new sound files.

import { store } from './store.js';
import { playClick } from './metronome.js';
import {
  BREATHE_ROUNDS,
  BREATHE_DEFAULT_ROUNDS,
  BREATHE_RESULT_TIP,
  breathePattern,
  breatheStepSeconds,
  breatheResultLine,
  breatheRoundLine
} from './breathe-for-singing.js';

const STEP_WORDS = {
  inhale: 'Breathe in',
  hold: 'Hold',
  exhale: 'Breathe out'
};

const STEP_LINES = {
  inhale: 'Breathe in slowly. Let your belly and ribs open.',
  hold: 'Hold the air easy. Do not lock your throat.',
  exhale: 'Breathe out slowly. Keep it soft and steady.'
};

const READY_LINE = 'Ready. Tap Start when you want to begin.';
const STOPPED_LINE = 'Stopped. Tap Start when you are ready.';
const HIDDEN_LINE = 'Stopped when the tab was hidden. Tap Start when you are ready.';
const DONE_LINE = 'Done. Tap Start to go again, or Reset for a new set.';
const BASE_SCALE = 0.62;
const CLICK_VOLUME = 0.4;

export function bindBreatheForSinging(root) {
  const pageEl = root.querySelector('[data-bfs-page]');
  const wordEl = root.querySelector('[data-bfs-word]');
  const countEl = root.querySelector('[data-bfs-count-display]');
  const roundLineEl = root.querySelector('[data-bfs-round-line]');
  const statusEl = root.querySelector('[data-bfs-status]');
  const resultEl = root.querySelector('[data-bfs-result]');
  const resultLineEl = root.querySelector('[data-bfs-result-line]');
  const resultTipEl = root.querySelector('[data-bfs-result-tip]');
  const discEl = root.querySelector('[data-bfs-disc]');
  const startBtn = root.querySelector('[data-bfs-start]');
  const stopBtn = root.querySelector('[data-bfs-stop]');
  const resetBtn = root.querySelector('[data-bfs-reset]');
  const roundsSelect = root.querySelector('[data-bfs-rounds-select]');
  const clickBtn = root.querySelector('[data-bfs-click-toggle]');
  const patternBtns = [...root.querySelectorAll('[data-bfs-pattern-btn]')];

  const state = {
    phase: 'idle',
    patternId: 'calm',
    rounds: BREATHE_DEFAULT_ROUNDS,
    round: 1,
    step: 'inhale',
    stepLeft: breathePattern('calm').inhale,
    clickOn: false,
    status: READY_LINE
  };

  let destroyed = false;
  let timerId = 0;
  let audioCtx = null;
  const activeClicks = new Set();

  function currentPattern() {
    return breathePattern(state.patternId);
  }

  function clearRunTimer() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = 0;
    }
  }

  function stopAudio() {
    for (const click of activeClicks) {
      try { click.osc.stop(); } catch { /* already stopped */ }
    }
    activeClicks.clear();
    const ctx = audioCtx;
    audioCtx = null;
    if (ctx) {
      try {
        const closed = ctx.close();
        if (closed && typeof closed.catch === 'function') closed.catch(() => {});
      } catch { /* already closed */ }
    }
  }

  function playSoftClick() {
    if (destroyed || !state.clickOn) return;
    try {
      if (!audioCtx || audioCtx.state === 'closed') {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return;
        audioCtx = new AudioCtor();
      }
      if (audioCtx.state === 'suspended' && typeof audioCtx.resume === 'function') {
        const resumed = audioCtx.resume();
        if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
      }
      const now = typeof audioCtx.currentTime === 'number' ? audioCtx.currentTime : 0;
      const click = playClick(audioCtx, now + 0.01, false, false, CLICK_VOLUME, 'plain');
      if (click && click.osc) {
        activeClicks.add(click);
        click.osc.addEventListener('ended', () => activeClicks.delete(click), { once: true });
      }
    } catch {
      // The click is optional. The breathing timer keeps working without sound.
    }
  }

  function applyHanded() {
    if (pageEl) pageEl.dataset.bfsHanded = store.getLeftHanded() ? 'left' : 'right';
  }

  function paint() {
    if (destroyed) return;
    const pattern = currentPattern();
    const running = state.phase === 'running';
    const done = state.phase === 'done';

    if (pageEl) {
      pageEl.dataset.bfsPhase = state.phase;
      pageEl.dataset.bfsPattern = pattern.id;
      pageEl.dataset.bfsStep = state.step;
      pageEl.dataset.bfsCount = done ? '0' : String(state.stepLeft);
      pageEl.dataset.bfsRound = String(state.round);
      pageEl.dataset.bfsRounds = String(state.rounds);
      pageEl.dataset.bfsClick = state.clickOn ? 'on' : 'off';
      pageEl.dataset.bfsRunning = running ? 'on' : 'off';
    }

    if (wordEl) wordEl.textContent = done ? 'Done' : (STEP_WORDS[state.step] || 'Breathe in');
    if (countEl) {
      countEl.textContent = done ? '0' : String(state.stepLeft);
      countEl.setAttribute('aria-label', done ? 'Done' : `${state.stepLeft} counts left`);
    }
    if (roundLineEl) {
      roundLineEl.textContent = done
        ? `All ${state.rounds} rounds done`
        : breatheRoundLine(state.round, state.rounds);
    }
    if (statusEl) statusEl.textContent = state.status;

    if (resultEl) resultEl.hidden = !done;
    if (resultLineEl) resultLineEl.textContent = done ? breatheResultLine(state.rounds) : '';
    if (resultTipEl) resultTipEl.textContent = BREATHE_RESULT_TIP;

    for (const btn of patternBtns) {
      const selected = btn.getAttribute('data-bfs-pattern-btn') === pattern.id;
      btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
      btn.disabled = running;
    }
    if (startBtn) startBtn.disabled = running;
    if (stopBtn) stopBtn.disabled = !running;
    if (resetBtn) resetBtn.disabled = false;
    if (roundsSelect) {
      roundsSelect.value = String(state.rounds);
      roundsSelect.disabled = running;
    }
    if (clickBtn) {
      clickBtn.setAttribute('aria-pressed', state.clickOn ? 'true' : 'false');
      clickBtn.textContent = state.clickOn ? 'Click: on' : 'Click: off';
    }

    if (discEl) {
      let scale = BASE_SCALE;
      let duration = '0s';
      if (running) {
        if (state.step === 'inhale') {
          scale = 1;
          duration = `${pattern.inhale}s`;
        } else if (state.step === 'hold') {
          scale = 1;
          duration = `${pattern.hold}s`;
        } else {
          scale = BASE_SCALE;
          duration = `${pattern.exhale}s`;
        }
      }
      discEl.dataset.bfsScale = String(scale);
      if (running) {
        discEl.style.transitionProperty = 'transform';
        discEl.style.transitionTimingFunction = 'linear';
        discEl.style.transitionDuration = duration;
        discEl.style.transform = `scale(${scale})`;
      } else {
        discEl.style.transitionProperty = 'none';
        discEl.style.transitionDuration = '0s';
        discEl.style.transform = `scale(${BASE_SCALE})`;
        void discEl.offsetWidth;
      }
    }
  }

  function setStep(step) {
    const pattern = currentPattern();
    state.step = step;
    state.stepLeft = breatheStepSeconds(pattern, step);
    state.status = STEP_LINES[step] || READY_LINE;
  }

  function finishRun() {
    clearRunTimer();
    stopAudio();
    state.phase = 'done';
    state.step = 'done';
    state.stepLeft = 0;
    state.round = state.rounds;
    state.status = DONE_LINE;
    paint();
  }

  function advanceStep() {
    if (destroyed || state.phase !== 'running') return;
    if (state.step === 'inhale') {
      setStep('hold');
    } else if (state.step === 'hold') {
      setStep('exhale');
    } else if (state.round >= state.rounds) {
      finishRun();
      return;
    } else {
      state.round += 1;
      setStep('inhale');
    }
    if (state.clickOn) playSoftClick();
    paint();
  }

  function tick() {
    if (destroyed || state.phase !== 'running') return;
    if (state.stepLeft <= 1) {
      advanceStep();
      return;
    }
    state.stepLeft -= 1;
    if (state.clickOn) playSoftClick();
    paint();
  }

  function startRun() {
    if (destroyed || state.phase === 'running') return;
    clearRunTimer();
    stopAudio();
    state.phase = 'running';
    state.round = 1;
    setStep('inhale');
    if (state.clickOn) playSoftClick();
    paint();
    timerId = window.setInterval(tick, 1000);
  }

  function resetRun(status = READY_LINE) {
    if (destroyed) return;
    clearRunTimer();
    stopAudio();
    state.phase = 'idle';
    state.round = 1;
    state.rounds = BREATHE_ROUNDS.includes(state.rounds) ? state.rounds : BREATHE_DEFAULT_ROUNDS;
    setStep('inhale');
    state.status = status;
    paint();
  }

  function stopRun(status = STOPPED_LINE) {
    if (destroyed) return;
    clearRunTimer();
    stopAudio();
    state.phase = 'idle';
    state.round = 1;
    setStep('inhale');
    state.status = status;
    paint();
  }

  function selectPattern(id) {
    if (destroyed || state.phase === 'running') return;
    const pattern = breathePattern(id);
    clearRunTimer();
    stopAudio();
    state.patternId = pattern.id;
    state.phase = 'idle';
    state.round = 1;
    setStep('inhale');
    state.status = READY_LINE;
    paint();
  }

  function selectRounds(value) {
    if (destroyed || state.phase === 'running') return;
    const next = Number(value);
    if (!BREATHE_ROUNDS.includes(next)) {
      if (roundsSelect) roundsSelect.value = String(state.rounds);
      return;
    }
    clearRunTimer();
    stopAudio();
    state.rounds = next;
    state.phase = 'idle';
    state.round = 1;
    setStep('inhale');
    state.status = `Ready for ${next} rounds. Tap Start when you want to begin.`;
    paint();
  }

  function toggleClick() {
    if (destroyed) return;
    state.clickOn = !state.clickOn;
    if (!state.clickOn) stopAudio();
    paint();
  }

  function onClick(event) {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    const button = target.closest('[data-bfs-pattern-btn], [data-bfs-start], [data-bfs-stop], [data-bfs-reset], [data-bfs-click-toggle]');
    if (!button || !root.contains(button)) return;
    if (button.hasAttribute('data-bfs-pattern-btn')) selectPattern(button.getAttribute('data-bfs-pattern-btn'));
    else if (button.hasAttribute('data-bfs-start')) startRun();
    else if (button.hasAttribute('data-bfs-stop')) stopRun();
    else if (button.hasAttribute('data-bfs-reset')) resetRun();
    else if (button.hasAttribute('data-bfs-click-toggle')) toggleClick();
  }

  function onRoundsChange(event) {
    const target = event.target;
    if (!target || !target.matches || !target.matches('[data-bfs-rounds-select]')) return;
    selectRounds(target.value);
  }

  function onVisibility() {
    if (destroyed) return;
    if (document.hidden || document.visibilityState === 'hidden') {
      if (state.phase === 'running') stopRun(HIDDEN_LINE);
      else {
        clearRunTimer();
        stopAudio();
      }
    }
  }

  function onPageLeave() {
    if (destroyed) return;
    if (state.phase === 'running') stopRun(STOPPED_LINE);
    else {
      clearRunTimer();
      stopAudio();
    }
  }

  function onHashChange() {
    onPageLeave();
  }

  root.addEventListener('click', onClick);
  root.addEventListener('change', onRoundsChange);
  window.addEventListener('loud:left-handed', applyHanded);
  window.addEventListener('hashchange', onHashChange);
  window.addEventListener('pagehide', onPageLeave);
  window.addEventListener('beforeunload', onPageLeave);
  document.addEventListener('visibilitychange', onVisibility);

  applyHanded();
  paint();

  return function cleanupBreatheForSinging() {
    if (destroyed) return;
    destroyed = true;
    clearRunTimer();
    stopAudio();
    root.removeEventListener('click', onClick);
    root.removeEventListener('change', onRoundsChange);
    window.removeEventListener('loud:left-handed', applyHanded);
    window.removeEventListener('hashchange', onHashChange);
    window.removeEventListener('pagehide', onPageLeave);
    window.removeEventListener('beforeunload', onPageLeave);
    document.removeEventListener('visibilitychange', onVisibility);
  };
}
