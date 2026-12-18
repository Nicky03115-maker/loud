// Finger Warm-Ups: five short sessions for small hands before playing.
// Nicky is left-handed: the left hand strums and the right hand frets.
// Each card has a timer with a beep when time is up and a round or step counter.
// No microphone is needed. Nothing is saved to this phone.

import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';

const WARMUPS = [
  {
    id: 'stretches',
    title: 'Finger stretches and hand shakes',
    kicker: 'Before you touch the guitar',
    minutes: '1 min',
    seconds: 60,
    focus: 'No guitar',
    steps: [
      'Do this away from the guitar. Shake both hands loosely for 10 seconds. Let your fingers flop.',
      'Open both hands wide, then make a soft fist. Repeat 5 times. Keep it gentle.',
      'Touch your right thumb to each right finger, one by one. Then do the same with your left hand. Go slow.',
      'Shake both hands again. Roll your shoulders and take 3 slow breaths.'
    ],
    tip: 'Stop if anything hurts. A warm, loose hand plays better than a tight one.',
    counter: {
      label: 'Rounds done',
      target: 3,
      button: 'Count round',
      unit: 'rounds',
      hint: 'One round = all four moves.'
    }
  },
  {
    id: 'spider-walk',
    title: 'Spider walk on the strings',
    kicker: 'Fretting hand · right hand',
    minutes: '2 min',
    seconds: 120,
    focus: 'Fingers 1-2-3-4',
    steps: [
      'Rest the guitar on your leg. Put your right hand (your fretting hand) near the nut at the top of the neck.',
      'Use fingers 1, 2, 3 and 4: index, middle, ring and little finger. Press one fret with one finger.',
      'On the thickest string (low E), press frets 1, 2, 3, 4 in order: 1-2-3-4. Pick each note with your left hand.',
      'Walk back down: 4-3-2-1. Then try the A string. Keep your right thumb light behind the neck.'
    ],
    tip: 'Small hands do not need big stretches. Shift your whole right hand a little if a fret feels far.',
    counter: {
      label: 'Passes done',
      target: 6,
      button: 'Count pass',
      unit: 'passes',
      hint: 'One pass = up and back on one string.'
    }
  },
  {
    id: 'chord-ladder',
    title: 'Chord switch ladder',
    kicker: 'Fretting and strumming',
    minutes: '3 min',
    seconds: 180,
    focus: 'Em · C · Am · G · A · D · E',
    steps: [
      'Put your right hand on Em. Your left hand (strumming hand) rests over the strings.',
      'Start with Em to Am. Strum Em once, then switch to Am and strum once.',
      'Next switch C to Am. Then climb the ladder: Em to C, Am to G, G to A, A to D and D to E.',
      'Finish with E to A. Keep each strum slow. If a shape is hard, use the easy version in the chord diagram.'
    ],
    tip: 'Lift your fingers just a little when you change chords. Small hands do better with small moves.',
    counter: {
      label: 'Chord changes',
      target: 8,
      button: 'Next chord',
      unit: 'changes',
      stages: ['Em → Am', 'C → Am', 'Em → C', 'Am → G', 'G → A', 'A → D', 'D → E', 'E → A']
    }
  },
  {
    id: 'single-string',
    title: 'Single-string picking up and down each string',
    kicker: 'Strumming hand · left hand',
    minutes: '2 min',
    seconds: 120,
    focus: 'Down and up',
    steps: [
      'Hold your pick with your left thumb and index finger, or use your left thumb. Keep the grip light.',
      'Start on the thickest string (low E). Pick down, then up. Keep the motion small and even.',
      'Move to the next string: A, D, G, B, then high e. Pick down and up on each string.',
      'Go back down the strings from high e to low E. Keep your left wrist loose and do not rush.'
    ],
    tip: 'A tight grip on the pick makes your hand tired fast. Hold it light and let your left wrist move.',
    counter: {
      label: 'Strings done',
      target: 6,
      button: 'Next string',
      unit: 'strings',
      stages: ['String 6 · low E', 'String 5 · A', 'String 4 · D', 'String 3 · G', 'String 2 · B', 'String 1 · high e']
    }
  },
  {
    id: 'strum-hand',
    title: 'Strumming hand looseness',
    kicker: 'Muted strings · left hand',
    minutes: '2 min',
    seconds: 120,
    focus: 'Relaxed wrist',
    steps: [
      'Rest your right hand (fretting hand) over the strings so they cannot ring. Do not press down hard.',
      'Let your left arm hang loose. Turn your left wrist a little to check that it is relaxed.',
      'Strum down and up with your left hand in a slow, even swing. Move from the wrist, not the elbow.',
      'Count 1 and 2 and 3 and 4 and. Keep the strings muted. Shake your left hand if it feels tight.'
    ],
    tip: 'Relaxed and quiet is the goal. A loose wrist makes clean strums later.',
    counter: {
      label: 'Rounds done',
      target: 4,
      button: 'Count round',
      unit: 'rounds',
      hint: 'One round = one slow count of 8 strums.'
    }
  }
];

let audioCtx = null;

function ensureAudio() {
  if (typeof window === 'undefined') return null;
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return null;
  if (!audioCtx) {
    try {
      audioCtx = new AudioCtor();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    try {
      const resumed = audioCtx.resume();
      if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
    } catch { /* the timer still works without sound */ }
  }
  return audioCtx;
}

function playBeep() {
  const c = ensureAudio();
  if (!c) return;
  try {
    const now = c.currentTime + 0.02;
    [
      [880, 0, 0.16, 0.06],
      [1174.66, 0.18, 0.26, 0.055]
    ].forEach(([freq, delay, duration, gain]) => {
      const osc = c.createOscillator();
      const gainNode = c.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + delay);
      gainNode.gain.setValueAtTime(0.0001, now + delay);
      gainNode.gain.exponentialRampToValueAtTime(gain, now + delay + 0.015);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);
      osc.connect(gainNode);
      gainNode.connect(c.destination);
      osc.start(now + delay);
      osc.stop(now + delay + duration + 0.03);
    });
  } catch { /* sound can fail on old browsers */ }
}

function formatClock(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

function warmupMarkup(w, index) {
  const c = w.counter;
  const initialStage = c.stages
    ? `Current: ${c.stages[0]}`
    : c.hint;
  return `
    <article class="sheet wu-card" data-wu="${esc(w.id)}" data-wu-state="idle" data-wu-seconds="${w.seconds}" aria-labelledby="wu-title-${esc(w.id)}">
      <div class="wu-head">
        <div class="wu-head-copy">
          <p class="eyebrow">Warm-up ${index + 1} · ${esc(w.kicker)}</p>
          <h2 id="wu-title-${esc(w.id)}">${esc(w.title)}</h2>
        </div>
        <span class="tag tag-yellow">${icon('clock')} ${esc(w.minutes)}</span>
      </div>
      <div class="wu-meta">
        <span class="tag tag-ghost">${esc(w.focus)}</span>
        <span class="tag tag-ghost">${c.target} ${esc(c.unit)}</span>
      </div>
      <ol class="wu-how">
        ${w.steps.map((step, stepIndex) => `
          <li>
            <span class="wu-how-num" aria-hidden="true">${stepIndex + 1}</span>
            <span>${esc(step)}</span>
          </li>`).join('')}
      </ol>
      <p class="wu-tip">${icon('star')}<span><strong>Tip:</strong> ${esc(w.tip)}</span></p>
      <div class="wu-timer-box">
        <div class="wu-timer-top">
          <div>
            <p class="eyebrow" data-wu-time-label>Time left</p>
            <strong class="wu-time" data-wu-time role="timer" aria-live="off" aria-label="${w.seconds} seconds left">${formatClock(w.seconds * 1000)}</strong>
          </div>
          <span class="tag tag-ghost wu-state-tag" data-wu-state-tag>Ready</span>
        </div>
        <div class="progress wu-progress" role="progressbar" aria-label="${esc(w.title)} timer progress" aria-valuemin="0" aria-valuemax="${w.seconds}" aria-valuenow="0" data-wu-progress><span style="width:0%" data-wu-progress-fill></span></div>
        <div class="wu-timer-actions">
          <button type="button" class="btn btn-primary wu-toggle" data-wu-toggle>Start</button>
          <button type="button" class="btn btn-secondary wu-reset" data-wu-reset>Reset</button>
        </div>
        <p class="wu-status" data-wu-status role="status" aria-live="polite">Ready. Tap Start when you want to begin.</p>
      </div>
      <div class="wu-counter-box">
        <div class="wu-counter-copy">
          <p class="eyebrow">${esc(c.label)}</p>
          <strong class="wu-counter-value" data-wu-count aria-live="polite">0 / ${c.target}</strong>
          <span class="wu-counter-sub" data-wu-stage>${esc(initialStage)}</span>
        </div>
        <button type="button" class="btn btn-secondary wu-count-btn" data-wu-count-btn>${esc(c.button)}</button>
      </div>
    </article>`;
}

export function renderWarmups(view) {
  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('clock')} 5 warm-ups</span>`)}
    <div class="wu-page" data-warmups-page>
      <header class="page-head wu-head">
        <p class="eyebrow">Finger Warm-Ups</p>
        <h1 class="page-title">Wake up your <span class="hero-hot">hands.</span></h1>
        <p class="page-lede">Five short warm-ups for small hands before you play. You strum with your left hand and fret with your right hand. Each takes 1 to 3 minutes. Go slow and stop if anything hurts.</p>
      </header>

      <div class="wu-lead-note">
        <span class="wu-lead-icon" aria-hidden="true">${icon('heart')}</span>
        <p><strong>Left-handed setup:</strong> your left hand strums and your right hand frets. Every warm-up below uses that setup. Each timer plays a beep when time is up.</p>
      </div>

      <section class="wu-list" aria-label="Five finger warm-ups">
        ${WARMUPS.map((w, index) => warmupMarkup(w, index)).join('')}
      </section>

      <p class="page-note">Warm-ups are gentle. If anything hurts, stop and rest your hands. No microphone is needed.</p>
    </div>`;

  const stopFunctions = [];

  WARMUPS.forEach((w) => {
    const card = view.querySelector(`[data-wu="${w.id}"]`);
    if (!card) return;
    const seconds = w.seconds;
    const totalMs = seconds * 1000;
    const target = w.counter.target;
    const unit = w.counter.unit;
    const stages = w.counter.stages || null;

    const timeEl = card.querySelector('[data-wu-time]');
    const timeLabelEl = card.querySelector('[data-wu-time-label]');
    const stateTagEl = card.querySelector('[data-wu-state-tag]');
    const toggleBtn = card.querySelector('[data-wu-toggle]');
    const resetBtn = card.querySelector('[data-wu-reset]');
    const statusEl = card.querySelector('[data-wu-status]');
    const progressEl = card.querySelector('[data-wu-progress]');
    const progressFill = card.querySelector('[data-wu-progress-fill]');
    const countEl = card.querySelector('[data-wu-count]');
    const countBtn = card.querySelector('[data-wu-count-btn]');
    const stageEl = card.querySelector('[data-wu-stage]');

    let remaining = totalMs;
    let remainingAtStart = totalMs;
    let runStartedAt = 0;
    let running = false;
    let timerId = 0;
    let count = 0;

    function paintCounter() {
      countEl.textContent = `${count} / ${target}`;
      card.dataset.wuCount = String(count);
      if (stages) {
        stageEl.textContent = count >= target
          ? 'All done! Tap Reset to go again.'
          : `Current: ${stages[count]}`;
      } else {
        stageEl.textContent = count >= target
          ? 'All done! Tap Reset to go again.'
          : w.counter.hint;
      }
      countBtn.disabled = count >= target;
      countBtn.setAttribute('aria-disabled', count >= target ? 'true' : 'false');
    }

    function paintTimer() {
      const ms = Math.max(0, remaining);
      const elapsed = totalMs - ms;
      const percent = Math.round((elapsed / totalMs) * 100);
      timeEl.textContent = formatClock(ms);
      timeEl.setAttribute('aria-label', `${Math.ceil(ms / 1000)} seconds left`);
      card.dataset.wuRemaining = String(Math.ceil(ms / 1000));
      progressEl.setAttribute('aria-valuenow', String(Math.min(seconds, Math.round(elapsed / 1000))));
      progressFill.style.width = `${percent}%`;
      toggleBtn.textContent = running
        ? 'Pause'
        : ms <= 0
          ? 'Start again'
          : ms < totalMs
            ? 'Resume'
            : 'Start';
      toggleBtn.setAttribute('aria-pressed', running ? 'true' : 'false');
      resetBtn.disabled = !running && ms === totalMs && count === 0;
      resetBtn.setAttribute('aria-disabled', !running && ms === totalMs && count === 0 ? 'true' : 'false');
      const phase = running ? 'running' : ms <= 0 ? 'done' : ms < totalMs ? 'paused' : 'idle';
      card.dataset.wuState = phase;
      stateTagEl.textContent = phase === 'running' ? 'Running' : phase === 'done' ? 'Time is up' : phase === 'paused' ? 'Paused' : 'Ready';
      timeLabelEl.textContent = phase === 'running' ? 'Time left' : phase === 'done' ? 'Time is up' : phase === 'paused' ? 'Paused' : 'Time left';
    }

    function stopInterval() {
      if (timerId) {
        clearInterval(timerId);
        timerId = 0;
      }
    }

    function tick() {
      remaining = Math.max(0, remainingAtStart - (performance.now() - runStartedAt));
      if (remaining <= 0) {
        remaining = 0;
        running = false;
        stopInterval();
        paintTimer();
        playBeep();
        statusEl.textContent = count >= target
          ? `Time is up! You finished all ${target} ${unit}. Great job.`
          : `Time is up! Great job. Keep your hands loose.`;
        return;
      }
      paintTimer();
    }

    function resetSession() {
      stopInterval();
      running = false;
      remaining = totalMs;
      remainingAtStart = totalMs;
      count = 0;
      paintCounter();
      paintTimer();
      statusEl.textContent = 'Ready. Tap Start when you want to begin.';
    }

    toggleBtn.addEventListener('click', () => {
      if (running) {
        remaining = Math.max(0, remainingAtStart - (performance.now() - runStartedAt));
        running = false;
        stopInterval();
        paintTimer();
        statusEl.textContent = 'Paused. Tap Resume when you are ready.';
        return;
      }
      if (remaining <= 0) {
        remaining = totalMs;
        remainingAtStart = totalMs;
        count = 0;
        paintCounter();
      }
      ensureAudio();
      running = true;
      remainingAtStart = remaining;
      runStartedAt = performance.now();
      timerId = setInterval(tick, 200);
      paintTimer();
      statusEl.textContent = 'Timer running. Go slow and stay loose.';
    });

    resetBtn.addEventListener('click', resetSession);

    countBtn.addEventListener('click', () => {
      if (count >= target) return;
      count += 1;
      paintCounter();
      paintTimer();
    });

    paintCounter();
    paintTimer();
    stopFunctions.push(stopInterval);
  });

  return () => {
    stopFunctions.forEach((stop) => stop());
    if (audioCtx) {
      try {
        const closing = audioCtx.close();
        if (closing && typeof closing.catch === 'function') closing.catch(() => {});
      } catch { /* audio cleanup should never block a page change */ }
      audioCtx = null;
    }
  };
}
