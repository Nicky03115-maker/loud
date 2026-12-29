// Finger Warm-Ups: one guided five-step hand warm-up before playing.
// Each step lasts 30 seconds and moves on by itself. No sound, no microphone,
// no practice log and no storage writes. Left-handed setup is respected in the
// copy: the left hand strums and the right hand frets.

import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { store } from '../store.js';

export const WARMUP_STEP_SECONDS = 30;
export const WARMUP_STEP_MS = WARMUP_STEP_SECONDS * 1000;

export const WARMUP_STEPS = [
  {
    id: 'shake-out',
    name: 'Shake out your hands',
    instruction: 'Let them hang and shake loose.'
  },
  {
    id: 'open-close',
    name: 'Open and close',
    instruction: 'Make a fist, then spread every finger wide.'
  },
  {
    id: 'finger-taps',
    name: 'Finger taps',
    instruction: 'Tap each finger to your thumb, one at a time.'
  },
  {
    id: 'wrist-rolls',
    name: 'Wrist rolls',
    instruction: 'Roll each wrist slowly in both directions.'
  },
  {
    id: 'easy-chord',
    name: 'One easy chord',
    instruction: 'Fret Em, press light, then let go.'
  }
];

// Kept for the daily plan, which picks a warm-up by id, title and seconds.
export const WARMUPS = [
  {
    id: 'guided-hand-warmup',
    title: 'Guided hand warm-up',
    kicker: 'Before you play',
    minutes: '2 min 30 sec',
    seconds: WARMUP_STEP_SECONDS * WARMUP_STEPS.length,
    focus: 'Hands and fingers',
    steps: WARMUP_STEPS.map((step) => `${step.name}. ${step.instruction}`),
    tip: 'Keep every move gentle. Stop if anything hurts.'
  }
];

function handedNote(leftHanded) {
  return leftHanded
    ? '<strong>Left-handed setup:</strong> your left hand strums and your right hand frets. This warm-up uses no sound.'
    : '<strong>Right-handed setup:</strong> your right hand strums and your left hand frets. This warm-up uses no sound.';
}

function warmupMarkup(leftHanded) {
  const firstStep = WARMUP_STEPS[0];
  return `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('clock')} 5 steps</span>`)}
    <div class="wu-page" data-warmups-page>
      <header class="page-head wu-page-head">
        <p class="eyebrow">Finger Warm-Ups</p>
        <h1 class="page-title">Wake up your <span class="hero-hot">hands.</span></h1>
        <p class="page-lede">A short guided warm-up for small hands before you play. Five gentle steps, 30 seconds each. Go slow and stop if anything hurts.</p>
      </header>

      <div class="wu-lead-note">
        <span class="wu-lead-icon" aria-hidden="true">${icon('heart')}</span>
        <p data-wu-handed-note>${handedNote(leftHanded)}</p>
      </div>

      <section class="sheet wu-card" data-wu-card data-wu-state="idle" data-no-sound aria-label="Guided hand warm-up">
        <div class="wu-idle" data-wu-idle>
          <div class="wu-head">
            <div class="wu-head-copy">
              <p class="eyebrow">Before you play</p>
              <h2 id="wu-card-title">Guided hand warm-up</h2>
            </div>
            <span class="tag tag-yellow">${icon('clock')} 2 min 30 sec</span>
          </div>
          <p class="wu-card-copy">Five steps, 30 seconds each. Tap Start warm-up and follow the timer one step at a time.</p>
          <div class="wu-meta">
            <span class="tag tag-ghost">5 steps</span>
            <span class="tag tag-ghost">30 seconds each</span>
            <span class="tag tag-ghost">No sound</span>
          </div>
          <button type="button" class="btn btn-primary btn-block wu-start" data-wu-start>Start warm-up</button>
        </div>

        <div class="wu-step-screen" data-wu-step data-wu-step-index="1" hidden>
          <div class="wu-step-top">
            <p class="eyebrow" data-wu-step-count>Step 1 of 5</p>
            <span class="tag tag-ghost wu-step-tag">${WARMUP_STEP_SECONDS} sec</span>
          </div>
          <h2 class="wu-step-name" id="wu-step-name" data-wu-step-name>${esc(firstStep.name)}</h2>
          <p class="wu-step-line" data-wu-step-line>${esc(firstStep.instruction)}</p>
          <div class="wu-countdown-box">
            <strong class="wu-countdown" data-wu-countdown role="timer" aria-live="off" aria-label="${WARMUP_STEP_SECONDS} seconds left">${WARMUP_STEP_SECONDS}</strong>
            <span class="wu-countdown-unit">seconds left</span>
          </div>
          <div class="progress wu-progress" role="progressbar" aria-label="Step countdown" aria-valuemin="0" aria-valuemax="${WARMUP_STEP_SECONDS}" aria-valuenow="${WARMUP_STEP_SECONDS}" data-wu-progress><span style="width:100%" data-wu-progress-fill></span></div>
          <div class="wu-step-actions">
            <button type="button" class="btn btn-secondary wu-skip" data-wu-skip>Skip step</button>
            <button type="button" class="btn btn-ghost wu-finish" data-wu-finish>Finish</button>
          </div>
          <div class="wu-next-row">
            <button type="button" class="wu-next" data-wu-next aria-label="Next step without waiting">Next</button>
          </div>
        </div>

        <div class="wu-done" data-wu-done hidden>
          <p class="wu-done-line" data-wu-done-line role="status">Warm-up done. Go play.</p>
          <button type="button" class="btn btn-primary btn-block wu-restart" data-wu-restart>Start again</button>
        </div>
      </section>

      <p class="page-note">This warm-up uses no sound, so it cannot clash with the tuner or metronome. Nothing is saved to this phone.</p>
    </div>`;
}

export function renderWarmups(view) {
  view.innerHTML = warmupMarkup(store.getLeftHanded());

  const page = view.querySelector('[data-warmups-page]');
  const card = view.querySelector('[data-wu-card]');
  const idleEl = view.querySelector('[data-wu-idle]');
  const stepEl = view.querySelector('[data-wu-step]');
  const doneEl = view.querySelector('[data-wu-done]');
  const startBtn = view.querySelector('[data-wu-start]');
  const restartBtn = view.querySelector('[data-wu-restart]');
  const skipBtn = view.querySelector('[data-wu-skip]');
  const finishBtn = view.querySelector('[data-wu-finish]');
  const nextBtn = view.querySelector('[data-wu-next]');
  const stepCountEl = view.querySelector('[data-wu-step-count]');
  const stepNameEl = view.querySelector('[data-wu-step-name]');
  const stepLineEl = view.querySelector('[data-wu-step-line]');
  const countdownEl = view.querySelector('[data-wu-countdown]');
  const progressEl = view.querySelector('[data-wu-progress]');
  const progressFill = view.querySelector('[data-wu-progress-fill]');

  let mode = 'idle';
  let stepIndex = 0;
  let remainingMs = WARMUP_STEP_MS;
  let stepEndsAt = 0;
  let timerId = 0;

  function stopTimer() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = 0;
    }
  }

  function paintTimer() {
    const secondsLeft = Math.max(0, Math.min(WARMUP_STEP_SECONDS, Math.ceil(remainingMs / 1000)));
    countdownEl.textContent = String(secondsLeft);
    countdownEl.setAttribute('aria-label', `${secondsLeft} ${secondsLeft === 1 ? 'second' : 'seconds'} left`);
    progressEl.setAttribute('aria-valuenow', String(secondsLeft));
    progressFill.style.width = `${Math.max(0, Math.min(100, (remainingMs / WARMUP_STEP_MS) * 100))}%`;
    card.dataset.wuRemaining = String(secondsLeft);
  }

  function paintStep() {
    const step = WARMUP_STEPS[stepIndex];
    const number = stepIndex + 1;
    stepCountEl.textContent = `Step ${number} of ${WARMUP_STEPS.length}`;
    stepNameEl.textContent = step.name;
    stepLineEl.textContent = step.instruction;
    stepEl.dataset.wuStepIndex = String(number);
    paintTimer();
  }

  function showIdle() {
    stopTimer();
    mode = 'idle';
    card.dataset.wuState = 'idle';
    delete card.dataset.wuRemaining;
    idleEl.hidden = false;
    stepEl.hidden = true;
    doneEl.hidden = true;
  }

  function showDone() {
    stopTimer();
    mode = 'done';
    card.dataset.wuState = 'done';
    delete card.dataset.wuRemaining;
    idleEl.hidden = true;
    stepEl.hidden = true;
    doneEl.hidden = false;
  }

  function tick() {
    if (mode !== 'running') return;
    let now = performance.now();
    let moved = false;
    while (now >= stepEndsAt) {
      const over = now - stepEndsAt;
      stepIndex += 1;
      if (stepIndex >= WARMUP_STEPS.length) {
        showDone();
        return;
      }
      remainingMs = Math.max(0, WARMUP_STEP_MS - over);
      stepEndsAt = now + remainingMs;
      paintStep();
      moved = true;
    }
    if (!moved) {
      remainingMs = Math.max(0, stepEndsAt - now);
      paintTimer();
    }
  }

  function runFromCurrentStep() {
    stopTimer();
    mode = 'running';
    card.dataset.wuState = 'running';
    idleEl.hidden = true;
    doneEl.hidden = true;
    stepEl.hidden = false;
    stepEndsAt = performance.now() + remainingMs;
    paintStep();
    timerId = window.setInterval(tick, 100);
  }

  function startWarmup() {
    stepIndex = 0;
    remainingMs = WARMUP_STEP_MS;
    runFromCurrentStep();
  }

  function nextStep() {
    if (mode !== 'running') return;
    if (stepIndex >= WARMUP_STEPS.length - 1) {
      showDone();
      return;
    }
    stepIndex += 1;
    remainingMs = WARMUP_STEP_MS;
    stepEndsAt = performance.now() + remainingMs;
    paintStep();
  }

  startBtn.addEventListener('click', startWarmup);
  restartBtn.addEventListener('click', startWarmup);
  skipBtn.addEventListener('click', nextStep);
  nextBtn.addEventListener('click', nextStep);
  finishBtn.addEventListener('click', () => {
    showIdle();
    startBtn.focus({ preventScroll: true });
  });

  showIdle();
  page.dataset.wuState = 'idle';

  return () => {
    stopTimer();
  };
}
