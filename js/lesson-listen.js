// Lesson microphone coach: listens to play steps, holds for 0.5 s, then ticks
// the step and moves on to the next one by itself.

import { icon } from './icons.js';
import { store } from './store.js';
import { showToast } from './toast.js';
import { playStep } from './sound.js';
import { recordLessonStep } from './extras.js';
import {
  ensureMicIntro, startMic, micErrorMessage,
  bufferRms, micLevelPercent, createNoiseFloorEstimator
} from './mic.js';
import { createTaskTracker, chordToneNames, noteLabelFromMidi } from './listen-engine.js';

function esc(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function hasListeningSteps(lesson) {
  return Boolean(lesson && Array.isArray(lesson.steps) && lesson.steps.some((step) => step.listen));
}

export function taskSummary(task) {
  if (!task) return '';
  if (task.kind === 'chord') return `Play ${task.chord} and hold all its notes`;
  if (task.kind === 'change') return `Play ${task.chords.join(' → ')} in order`;
  const label = task.label || task.name || noteLabelFromMidi(task.midi);
  if (task.string && Number.isFinite(Number(task.fret))) {
    return `Play ${label} on string ${task.string}, fret ${task.fret}`;
  }
  return `Play ${label}`;
}

function taskLabel(task) {
  if (task.kind === 'chord') return task.chord;
  if (task.kind === 'change') return task.chords.join(' → ');
  return task.label || task.name || noteLabelFromMidi(task.midi);
}

function initialMissing(task) {
  if (task.kind === 'chord') return `missing ${chordToneNames(task.chord).join(', ')}`;
  if (task.kind === 'change') return `missing ${chordToneNames(task.chords[0]).join(', ')}`;
  return `missing ${task.label || task.name || noteLabelFromMidi(task.midi)}`;
}

export function stepListenMarkup(task, stepIndex) {
  const progress = task.kind === 'change'
    ? `<div class="step-listen-progress" data-listen-progress>${task.chords.map((chordName, index) => (
      `<span class="listen-chord-chip${index === 0 ? ' is-current' : ''}" data-listen-chord="${index}">${esc(chordName)}</span>`
    )).join('<span class="listen-arrow" aria-hidden="true">→</span>')}</div>`
    : '';
  return `
    <div class="step-listen" data-step-listen="${stepIndex}" data-listen-state="waiting">
      <div class="step-listen-top">
        <span class="step-listen-chip">${icon('wave')} Mic check</span>
        <span class="step-listen-summary">${esc(taskSummary(task))}</span>
        <button type="button" class="step-listen-fallback" data-listen-fallback="${stepIndex}">I played it, tick it</button>
      </div>
      ${progress}
      <div class="step-listen-readout">
        <p class="step-listen-heard" data-listen-heard>hearing nothing yet</p>
        <p class="step-listen-missing" data-listen-missing>${esc(initialMissing(task))}</p>
      </div>
      <div class="step-listen-hold" aria-hidden="true"><span data-listen-hold></span></div>
      <p class="step-listen-msg" data-listen-msg role="status" aria-live="polite">Waiting for the mic.</p>
    </div>`;
}

export function listenCoachMarkup(lesson) {
  if (!hasListeningSteps(lesson)) return '';
  return `
    <section class="listen-coach" data-listen-coach data-state="off" aria-labelledby="listen-coach-title">
      <div class="listen-coach-top">
        <span class="tag tag-yellow">${icon('wave')} Listen and tick</span>
        <span class="listen-coach-state" data-listen-coach-state>Mic off</span>
      </div>
      <h2 id="listen-coach-title">Play it. It ticks itself.</h2>
      <p data-listen-coach-text>Switch on the mic. Play each Mic check step and hold it steady for half a second. The step ticks and moves on by itself.</p>
      <div class="listen-live" data-listen-live>
        <div class="listen-live-top">
          <span>Mic level</span>
          <strong data-listen-level-text>off</strong>
        </div>
        <div class="listen-level" role="img" aria-label="Live mic input level"><span data-listen-level></span></div>
        <p class="listen-hearing"><span>hearing:</span> <strong data-listen-hearing>mic off</strong></p>
      </div>
      <button type="button" class="btn btn-secondary btn-block" data-listen-toggle>Start listening</button>
    </section>`;
}

export function setupLessonListening({ view, lesson, onAllDone }) {
  const listenSteps = (lesson.steps || [])
    .map((step, index) => ({ step, index }))
    .filter((item) => item.step.listen);
  if (!listenSteps.length) {
    return { destroy() {} };
  }

  const coach = view.querySelector('[data-listen-coach]');
  const toggleBtn = view.querySelector('[data-listen-toggle]');
  const coachState = view.querySelector('[data-listen-coach-state]');
  const coachText = view.querySelector('[data-listen-coach-text]');
  const liveLevel = view.querySelector('[data-listen-level]');
  const liveLevelText = view.querySelector('[data-listen-level-text]');
  const liveHearing = view.querySelector('[data-listen-hearing]');
  const boxes = new Map();

  listenSteps.forEach(({ step, index }) => {
    const box = view.querySelector(`[data-step-listen="${index}"]`);
    if (!box) return;
    boxes.set(index, {
      box,
      li: box.closest('.step'),
      stepN: box.closest('.step')?.querySelector('.step-n'),
      fallback: box.querySelector('[data-listen-fallback]'),
      heard: box.querySelector('[data-listen-heard]'),
      missing: box.querySelector('[data-listen-missing]'),
      msg: box.querySelector('[data-listen-msg]'),
      hold: box.querySelector('[data-listen-hold]'),
      chips: Array.from(box.querySelectorAll('[data-listen-chord]')),
      originalNumber: box.closest('.step')?.querySelector('.step-n')?.textContent || String(index + 1)
    });
  });

  const ticked = new Set();
  let activeIndex = -1;
  let tracker = null;
  let mic = null;
  let timerId = 0;
  let disposed = false;
  let generation = 0;
  let started = false;
  let noiseFloorRms = 0;
  let suspendedShown = false;
  const noise = createNoiseFloorEstimator({ durationMs: 500 });

  function paintLevel(percent, label) {
    const value = Math.max(0, Math.min(100, Math.round(percent || 0)));
    if (liveLevel) liveLevel.style.width = `${value}%`;
    if (liveLevelText) liveLevelText.textContent = label || `${value}%`;
  }

  function paintHearing(text) {
    if (liveHearing) liveHearing.textContent = text || 'nothing yet';
  }

  function paintLiveOff(hearing = 'mic off') {
    paintLevel(0, 'off');
    paintHearing(hearing);
  }

  function paintCoach(state, stateLabel, text) {
    if (!coach) return;
    coach.dataset.state = state;
    if (coachState) coachState.textContent = stateLabel;
    if (coachText && text) coachText.textContent = text;
  }

  function paintToggle() {
    if (!toggleBtn) return;
    toggleBtn.hidden = false;
    toggleBtn.textContent = mic ? 'Stop listening' : 'Start listening';
    toggleBtn.disabled = false;
  }

  function resetReadout(index, message) {
    const item = boxes.get(index);
    if (!item) return;
    const task = lesson.steps[index].listen;
    item.heard.textContent = 'hearing nothing yet';
    item.missing.textContent = initialMissing(task);
    item.missing.classList.remove('is-ok');
    item.msg.textContent = message;
    if (item.hold) item.hold.style.width = '0%';
    item.chips.forEach((chip, chipIndex) => {
      chip.classList.toggle('is-current', chipIndex === 0);
      chip.classList.remove('is-done');
    });
  }

  function paintStepStates() {
    listenSteps.forEach(({ index }) => {
      const item = boxes.get(index);
      if (!item) return;
      const isDone = ticked.has(index);
      const isActive = index === activeIndex;
      item.box.dataset.listenState = isDone ? 'done' : isActive ? 'listening' : 'waiting';
      if (item.li) {
        item.li.classList.toggle('is-listen-done', isDone);
        item.li.classList.toggle('is-listen-active', isActive && !isDone);
      }
      if (item.stepN) {
        if (isDone) {
          item.stepN.innerHTML = icon('check');
          item.stepN.classList.add('is-ticked');
        } else {
          item.stepN.textContent = item.originalNumber;
          item.stepN.classList.remove('is-ticked');
        }
      }
      if (item.fallback) {
        item.fallback.disabled = isDone;
        item.fallback.textContent = isDone ? 'Ticked' : 'I played it, tick it';
        item.fallback.hidden = isDone;
      }
      if (isDone) {
        item.box.dataset.hold = '100';
        item.msg.textContent = 'Ticked! Moving on.';
        if (item.hold) item.hold.style.width = '100%';
      } else if (isActive) {
        item.box.dataset.hold = '0';
      }
    });
  }

  function setActive(index, { scroll = false } = {}) {
    activeIndex = index;
    const { step } = listenSteps.find((item) => item.index === index) || {};
    tracker = step ? createTaskTracker(step.listen, { noiseFloorRms }) : null;
    resetReadout(index, mic ? 'Listening. Play it and hold it steady.' : 'Waiting for the mic.');
    paintStepStates();
    if (scroll) {
      const item = boxes.get(index);
      if (item?.box && typeof item.box.scrollIntoView === 'function') {
        item.box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  function nextUnticked() {
    return listenSteps.find(({ index }) => !ticked.has(index)) || null;
  }

  function finishIfAllDone() {
    if (nextUnticked()) return false;
    activeIndex = -1;
    tracker = null;
    stopTimerAndMic();
    paintStepStates();
    paintLiveOff('mic off');
    paintCoach('done', 'All ticked', 'All Mic checks are ticked. Nice playing!');
    if (toggleBtn) toggleBtn.hidden = true;
    if (typeof onAllDone === 'function') onAllDone();
    return true;
  }

  function stopTimerAndMic() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = 0;
    }
    if (mic) {
      try { mic.close(); } catch { /* already closed */ }
      mic = null;
    }
  }

  function tickStep(index, source) {
    if (ticked.has(index)) return;
    ticked.add(index);
    recordLessonStep(lesson.id, index);
    const item = boxes.get(index);
    const wasActive = index === activeIndex;
    if (item) {
      item.heard.textContent = source === 'manual' ? 'ticked by hand' : item.heard.textContent;
      item.missing.textContent = 'missing none';
      item.missing.classList.add('is-ok');
      if (item.hold) item.hold.style.width = '100%';
      item.box.dataset.hold = '100';
    }
    playStep();
    showToast(source === 'manual' ? 'Ticked by hand.' : 'Step ticked! Nice playing.', 'ok');

    if (finishIfAllDone()) return;

    if (wasActive) {
      const next = nextUnticked();
      if (next) setActive(next.index, { scroll: true });
    } else {
      paintStepStates();
    }
  }

  function paintResult(index, result) {
    const item = boxes.get(index);
    if (!item) return;
    const percent = Math.round(Math.max(0, Math.min(1, result.holdProgress || 0)) * 100);
    item.box.dataset.hold = String(percent);
    item.heard.textContent = result.heardText || 'hearing nothing yet';
    const missingParts = [result.missingText || 'missing none'];
    if (result.tuneText) missingParts.push(result.tuneText);
    item.missing.textContent = missingParts.join(' · ');
    item.missing.classList.toggle('is-ok', result.accepted && !result.tuneText);
    if (item.hold) item.hold.style.width = `${percent}%`;
    item.msg.textContent = result.statusText || (result.accepted ? 'Hold it steady...' : 'Play it and hold it steady.');
    if (result.progress && result.progress.chords && result.progress.chords.length) {
      item.chips.forEach((chip, chipIndex) => {
        chip.classList.toggle('is-done', chipIndex < result.progress.index || result.done);
        chip.classList.toggle('is-current', !result.done && chipIndex === result.progress.index);
      });
    }
  }

  function loop() {
    if (!mic || disposed || activeIndex < 0 || !tracker) return;
    const now = performance.now();
    let buffer;
    try {
      buffer = mic.read();
    } catch {
      return;
    }
    if (mic.isSuspended && mic.isSuspended()) {
      paintLevel(0, 'tap to start');
      paintHearing('tap the screen once to start mic audio');
      if (!suspendedShown) {
        suspendedShown = true;
        paintCoach('on', 'Tap to start', 'Tap the screen once so the phone can start the mic audio.');
      }
      return;
    }
    if (suspendedShown) {
      suspendedShown = false;
      paintCoach('on', 'Mic on', 'Play the current Mic check step. Hold it steady for 0.5 seconds. LOUD ticks it and moves on by itself.');
    }
    const rms = bufferRms(buffer);
    const percent = micLevelPercent(rms);
    paintLevel(percent, `${percent}%`);

    // First half second: measure the room noise floor, then set the threshold.
    if (!noise.ready) {
      noise.add(rms, now);
      paintHearing('checking room sound...');
      const item = boxes.get(activeIndex);
      if (item && item.box.dataset.listenState !== 'done') {
        item.msg.textContent = 'Checking the room for half a second. Get ready to play.';
      }
      if (noise.ready) {
        noiseFloorRms = noise.floor;
        if (tracker && typeof tracker.setNoiseFloor === 'function') tracker.setNoiseFloor(noiseFloorRms);
        paintCoach('on', 'Mic on', 'Play the current Mic check step. Hold it steady for 0.5 seconds. LOUD ticks it and moves on by itself.');
        const activeItem = boxes.get(activeIndex);
        if (activeItem && activeItem.box.dataset.listenState !== 'done') {
          activeItem.msg.textContent = 'Listening. Play it and hold it steady.';
        }
      }
      return;
    }

    let result;
    try {
      result = tracker.update(buffer, mic.sampleRate, now);
    } catch {
      return;
    }
    paintResult(activeIndex, result);
    paintHearing((result.heardText || 'hearing nothing yet').replace(/^hearing\s+/, ''));
    if (result.done) {
      const doneIndex = activeIndex;
      tickStep(doneIndex, 'mic');
    }
  }

  function startLoop() {
    if (timerId) return;
    timerId = window.setInterval(loop, 100);
  }

  async function startListening() {
    if (disposed) return;
    if (mic) {
      paintToggle();
      return;
    }
    const request = ++generation;
    noise.reset();
    noiseFloorRms = 0;
    suspendedShown = false;
    paintLevel(0, 'starting');
    paintHearing('starting mic...');
    paintCoach('starting', 'Starting mic...', 'Your phone may ask to use the microphone. Tap Allow.');
    if (toggleBtn) {
      toggleBtn.disabled = true;
      toggleBtn.textContent = 'Starting...';
    }
    let opened;
    try {
      opened = await startMic({ fftSize: 8192 });
    } catch (error) {
      if (disposed || request !== generation) return;
      paintCoach('error', 'Mic blocked', micErrorMessage(error));
      paintLiveOff('mic off');
      if (toggleBtn) {
        toggleBtn.disabled = false;
        toggleBtn.textContent = 'Start listening';
      }
      const item = boxes.get(activeIndex);
      if (item) item.msg.textContent = 'Use "I played it, tick it" in the corner, or allow the mic and try again.';
      return;
    }
    if (disposed || request !== generation) {
      try { opened.close(); } catch { /* already closed */ }
      return;
    }
    mic = opened;
    started = true;
    noise.reset();
    noiseFloorRms = 0;
    if (tracker && typeof tracker.setNoiseFloor === 'function') tracker.setNoiseFloor(0);
    paintCoach('on', 'Mic on', 'Checking the room for half a second. Get ready to play the current Mic check step.');
    paintLevel(0, 'ready');
    paintHearing('checking room sound...');
    paintToggle();
    if (activeIndex < 0) {
      const next = nextUnticked();
      if (next) {
        activeIndex = next.index;
        tracker = createTaskTracker(next.step.listen);
        resetReadout(next.index, 'Listening. Play it and hold it steady.');
        paintStepStates();
      }
    } else {
      const item = boxes.get(activeIndex);
      if (item) item.msg.textContent = 'Listening. Play it and hold it steady.';
    }
    startLoop();
  }

  function stopListening(message = 'Mic off. Tap Start listening when you are ready.') {
    generation += 1;
    noise.reset();
    noiseFloorRms = 0;
    if (tracker) {
      tracker.reset();
      if (typeof tracker.setNoiseFloor === 'function') tracker.setNoiseFloor(0);
    }
    stopTimerAndMic();
    paintLiveOff('mic off');
    paintCoach('off', 'Mic off', message);
    paintToggle();
    listenSteps.forEach(({ index }) => {
      const item = boxes.get(index);
      if (!item) return;
      item.box.dataset.listenState = ticked.has(index) ? 'done' : 'waiting';
      if (ticked.has(index)) return;
      if (item.li) item.li.classList.remove('is-listen-active');
      if (item.msg) item.msg.textContent = 'Mic off. Tap Start listening or use the tick button.';
      if (item.hold) item.hold.style.width = '0%';
    });
  }

  function onToggle() {
    if (mic) stopListening('Stopped listening. Tap Start listening to go again.');
    else startListening();
  }

  const fallbackHandlers = [];
  listenSteps.forEach(({ index }) => {
    const item = boxes.get(index);
    if (!item || !item.fallback) return;
    const handler = () => tickStep(index, 'manual');
    item.fallback.addEventListener('click', handler);
    fallbackHandlers.push({ button: item.fallback, handler });
  });
  if (toggleBtn) toggleBtn.addEventListener('click', onToggle);

  // Show the first Mic check step straight away, then open the mic when allowed.
  const first = nextUnticked();
  if (first) setActive(first.index);

  const alreadyDone = store.isDone(lesson.id);
  if (alreadyDone) {
    paintLiveOff('mic off');
    paintCoach('off', 'Lesson done', 'This lesson is already done. Tap Start listening to practise again, or use the tick buttons.');
    paintToggle();
  } else if (!store.getMicIntroSeen()) {
    ensureMicIntro().then((allowed) => {
      if (disposed) return;
      if (allowed) startListening();
      else {
        paintCoach('off', 'Mic off', 'No problem. Use "I played it, tick it" in the corner, or tap Start listening.');
        paintToggle();
      }
    });
  } else {
    // The explainer was already seen. Try to listen straight away.
    startListening();
  }

  return {
    destroy() {
      disposed = true;
      generation += 1;
      stopTimerAndMic();
      fallbackHandlers.forEach(({ button, handler }) => button.removeEventListener('click', handler));
      if (toggleBtn) toggleBtn.removeEventListener('click', onToggle);
    }
  };
}
