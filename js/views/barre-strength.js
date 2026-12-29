// Barre chord strength (#/learn/barre-strength): three short hand holds.
// Read-only page: no storage key, no sound, no microphone, no score.
// Each exercise has a 20-second timer that starts only when Start is tapped.

import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';

export const BARRE_STRENGTH_SECONDS = 20;

export const BARRE_STRENGTH_EXERCISES = [
  {
    id: 'barre-hold',
    name: 'Barre hold',
    line: 'Press your index finger across all six strings at a low fret you can reach. Hold it while the strings ring.',
    tip: 'Use the side of your finger. Press only as hard as you need for a clear ring.'
  },
  {
    id: 'lift-and-place',
    name: 'Lift and place',
    line: 'Lift your fingers a little, then set the barre down again on a slow beat.',
    tip: 'Count a slow 1, 2, 3, 4. Place the barre on 1 and lift it on 3.'
  },
  {
    id: 'partial-barre',
    name: 'Partial barre',
    line: 'Press only the top two or three strings, the way small hands often need.',
    tip: 'Start with two strings. Add the third string when it feels easy.'
  }
];

function exerciseMarkup(exercise, index) {
  const id = esc(exercise.id);
  return `
    <article class="sheet bs-exercise" data-bs-exercise="${id}" data-barre-strength-exercise="${id}" data-bs-state="idle" data-bs-remaining="${BARRE_STRENGTH_SECONDS}" aria-labelledby="bs-title-${id}">
      <div class="bs-ex-head">
        <p class="eyebrow">Exercise ${index + 1}</p>
        <h2 id="bs-title-${id}">${esc(exercise.name)}</h2>
      </div>
      <p class="bs-ex-line">${esc(exercise.line)}</p>
      <p class="bs-ex-tip"><strong>Tip:</strong> ${esc(exercise.tip)}</p>
      <div class="bs-timer-box">
        <strong class="bs-timer" data-bs-timer data-barre-strength-timer role="timer" aria-live="off" aria-label="${BARRE_STRENGTH_SECONDS} seconds left">${BARRE_STRENGTH_SECONDS}</strong>
        <span class="bs-timer-unit">seconds left</span>
      </div>
      <p class="bs-status" data-bs-status data-barre-strength-status role="status" aria-live="polite">Ready when you are.</p>
      <button type="button" class="btn btn-primary btn-block bs-start" data-bs-start data-barre-strength-start aria-label="Start ${esc(exercise.name)} timer">Start</button>
    </article>`;
}

function pageMarkup() {
  return `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('clock')} 20 seconds each</span>`)}
    <div class="bs-page" data-barre-strength-page data-bs-page>
      <header class="page-head bs-head">
        <p class="eyebrow">Barre chord strength · Short holds</p>
        <h1 class="page-title">Build barre <span class="hero-hot">strength.</span></h1>
        <p class="page-lede">Three short exercises for your fretting hand. Hold each one for 20 seconds. Tap Start when you are ready.</p>
      </header>

      <p class="bs-safety" data-bs-safety role="note"><strong>Safety:</strong> If your hand hurts or goes numb, stop and rest. Keep holds short.</p>

      <div class="bs-exercise-list">
        ${BARRE_STRENGTH_EXERCISES.map((exercise, index) => exerciseMarkup(exercise, index)).join('')}
      </div>

      <section class="sheet bs-next" data-bs-next aria-labelledby="bs-next-title">
        <p class="eyebrow">Next step</p>
        <h2 id="bs-next-title">When you can hold it</h2>
        <p>When a barre rings clean for 20 seconds, practice one barre chord at a time and review the chords you know.</p>
        <div class="bs-next-links">
          <a class="btn btn-secondary btn-block" href="#/barre-help" data-bs-barre-help-link data-barre-strength-barre-help-link>Open Barre Chord Helper ${icon('arrowRight')}</a>
          <a class="btn btn-secondary btn-block" href="#/tools/chords" data-bs-chord-review-link data-barre-strength-chord-review-link>Open Chord review ${icon('arrowRight')}</a>
        </div>
      </section>

      <p class="page-note">No sound and no microphone. Nothing on this page is saved.</p>
    </div>`;
}

export function renderBarreStrength(root) {
  root.innerHTML = pageMarkup();

  const entries = Array.from(root.querySelectorAll('[data-bs-exercise]')).map((card) => ({
    card,
    timer: card.querySelector('[data-bs-timer]'),
    status: card.querySelector('[data-bs-status]'),
    button: card.querySelector('[data-bs-start]'),
    exercise: BARRE_STRENGTH_EXERCISES.find((item) => item.id === card.dataset.bsExercise) || { name: 'Barre' }
  }));
  const byCard = new Map(entries.map((entry) => [entry.card, entry]));
  let timerId = null;
  let activeCard = null;
  let endAt = 0;

  function stopTimer() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function paint(entry, state, seconds, statusText) {
    const card = entry.card;
    card.dataset.bsState = state;
    card.dataset.bsRemaining = String(seconds);
    entry.timer.textContent = String(seconds);
    entry.timer.setAttribute('aria-label', `${seconds} seconds left`);
    entry.status.textContent = statusText;
    if (state === 'running') {
      entry.button.textContent = 'Stop';
      entry.button.setAttribute('aria-label', `Stop ${entry.exercise.name} timer`);
    } else if (state === 'done') {
      entry.button.textContent = 'Start again';
      entry.button.setAttribute('aria-label', `Start ${entry.exercise.name} timer again`);
    } else {
      entry.button.textContent = 'Start';
      entry.button.setAttribute('aria-label', `Start ${entry.exercise.name} timer`);
    }
  }

  function resetEntry(entry) {
    paint(entry, 'idle', BARRE_STRENGTH_SECONDS, 'Ready when you are.');
  }

  function finishEntry(entry) {
    stopTimer();
    activeCard = null;
    paint(entry, 'done', 0, 'Done. Rest your hand.');
  }

  function tick(entry) {
    if (activeCard !== entry.card || entry.card.dataset.bsState !== 'running') return;
    const left = endAt - performance.now();
    if (left <= 0) {
      finishEntry(entry);
      return;
    }
    const seconds = Math.max(1, Math.ceil(left / 1000));
    entry.card.dataset.bsRemaining = String(seconds);
    entry.timer.textContent = String(seconds);
    entry.timer.setAttribute('aria-label', `${seconds} seconds left`);
  }

  function startEntry(entry) {
    stopTimer();
    entries.forEach((other) => {
      if (other !== entry && other.card.dataset.bsState === 'running') resetEntry(other);
    });
    activeCard = entry.card;
    endAt = performance.now() + BARRE_STRENGTH_SECONDS * 1000;
    paint(entry, 'running', BARRE_STRENGTH_SECONDS, 'Hold it. Breathe slowly.');
    timerId = window.setInterval(() => tick(entry), 100);
  }

  function stopEntry(entry) {
    stopTimer();
    activeCard = null;
    resetEntry(entry);
    entry.status.textContent = 'Stopped. Start again when you are ready.';
  }

  function onClick(event) {
    const button = event.target && typeof event.target.closest === 'function'
      ? event.target.closest('[data-bs-start]')
      : null;
    if (!button) return;
    const card = button.closest('[data-bs-exercise]');
    const entry = card ? byCard.get(card) : null;
    if (!entry) return;
    if (card.dataset.bsState === 'running') stopEntry(entry);
    else startEntry(entry);
  }

  root.addEventListener('click', onClick);
  entries.forEach(resetEntry);

  return function cleanupBarreStrength() {
    stopTimer();
    activeCard = null;
    root.removeEventListener('click', onClick);
  };
}
