// Riff Course lesson screen: big string/fret path, steps, metronome,
// optional mic check with a fallback button, and a pass check.

import { RIFF_COURSE } from '../riff-course.js';
import { store } from '../store.js';
import { chordGrid, detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { showToast } from '../toast.js';
import { playStep, playSuccess } from '../sound.js';
import { createMetronome } from '../metronome.js';
import { recordRiffPass, RIFF_COINS } from '../extras.js';
import {
  ensureMicIntro, startMic, micErrorMessage,
  bufferRms, micLevelPercent, createNoiseFloorEstimator
} from '../mic.js';
import { detectPitch, frequencyToNote } from '../tuner-engine.js';

const STRING_LABELS = { 6: 'Low E', 5: 'A', 4: 'D', 3: 'G', 2: 'B', 1: 'High e' };
const OPEN_MIDI = { 6: 40, 5: 45, 4: 50, 3: 55, 2: 59, 1: 64 };

function pad(number) {
  return String(number).padStart(2, '0');
}

function fingerLabel(finger) {
  if (finger === 'open') return 'open';
  if (finger === 'T') return 'thumb';
  return `finger ${finger}`;
}

function noteMarkup(note) {
  const stringLabel = STRING_LABELS[note.string] || `String ${note.string}`;
  return `
    <span class="riff-note">
      <small>${esc(stringLabel)}</small>
      <strong>${esc(note.fret)}</strong>
      <em>${esc(fingerLabel(note.finger))}</em>
    </span>`;
}

function riffRowsMarkup(rows) {
  return `
    <div class="riff-rows">
      ${rows.map((row) => `
        <div class="riff-path-row">
          ${row.label ? `<span class="riff-path-row-label">${esc(row.label)}</span>` : ''}
          <div class="riff-steps">
            ${row.steps.map((item) => `
              <span class="riff-step${item.notes.length > 1 ? ' is-chord' : ''}">
                ${item.label ? `<span class="riff-step-label">${esc(item.label)}</span>` : ''}
                <span class="riff-notes">${item.notes.map(noteMarkup).join('')}</span>
              </span>`).join('')}
          </div>
        </div>`).join('')}
    </div>`;
}

function chordPathMarkup(riff) {
  const path = riff.chordPath
    .map((name) => `<span class="riff-chord-token">${esc(name)}</span>`)
    .join('<span class="riff-chord-arrow" aria-hidden="true">→</span>');
  const recipes = (riff.chordRecipes || [])
    .map((recipe) => `<p><strong>${esc(recipe.name)}:</strong> ${esc(recipe.notes)}</p>`)
    .join('');
  return `
    <div class="riff-chord-path" role="group" aria-label="Chord path: ${esc(riff.chordPath.join(', '))}">${path}</div>
    <div class="riff-chord-shapes">${chordGrid(riff.chordRefs || [], { compact: true, hideTip: true })}</div>
    ${recipes ? `<div class="riff-chord-recipes">${recipes}</div>` : ''}`;
}

function metronomeMarkup(riff) {
  const dots = [1, 2, 3, 4].map((number, index) => (
    `<span class="beat-dot${index === 0 ? ' is-accent' : ''}" data-beat-dot><span>${number}</span></span>`
  )).join('');
  return `
    <div class="riff-speed-row" role="group" aria-label="Practice speeds">
      <button type="button" class="riff-speed-btn is-active" data-riff-speed="slow">
        <strong>Slow</strong><span>${riff.slowBpm} BPM</span>
      </button>
      <button type="button" class="riff-speed-btn" data-riff-speed="fast">
        <strong>Faster</strong><span>${riff.fastBpm} BPM</span>
      </button>
    </div>
    <div class="metro-card riff-metro-card" data-metro data-playing="false">
      <div class="metro-top">
        <span class="eyebrow">Tempo</span>
        <span class="metro-word" data-metro-word>Slow</span>
      </div>
      <div class="metro-set">
        <button type="button" class="round-btn" data-metro-minus aria-label="One beat slower">−</button>
        <div class="metro-value">
          <strong data-metro-num>${riff.slowBpm}</strong>
          <span>BPM</span>
        </div>
        <button type="button" class="round-btn" data-metro-plus aria-label="One beat faster">+</button>
      </div>
      <input class="range" type="range" min="40" max="220" step="1" value="${riff.slowBpm}" data-metro-range aria-label="Tempo, 40 to 220 beats per minute">
      <div class="range-ends" aria-hidden="true"><span>40</span><span>220</span></div>
      <div class="beat-dots" aria-hidden="true">${dots}</div>
      <button type="button" class="btn btn-primary btn-block" data-metro-toggle aria-pressed="false">
        <span class="toggle-icon toggle-play" aria-hidden="true"></span> Start click
      </button>
      <p class="metro-hint" data-metro-hint>4 beats in a bar. The first click is higher.</p>
    </div>`;
}

function pitchClassesForRiff(riff) {
  const set = new Set();
  const notes = [];
  if (Array.isArray(riff.micNotes)) notes.push(...riff.micNotes);
  if (riff.riff && Array.isArray(riff.riff.rows)) {
    riff.riff.rows.forEach((row) => {
      (row.steps || []).forEach((item) => notes.push(...(item.notes || [])));
    });
  }
  notes.forEach((note) => {
    const open = OPEN_MIDI[note.string];
    if (open === undefined) return;
    const fret = Number(note.fret);
    if (!Number.isFinite(fret)) return;
    set.add(((open + fret) % 12 + 12) % 12);
  });
  return set;
}

function badgeNote(count) {
  if (count >= RIFF_COURSE.length) return 'All 10 riffs passed. Riff Master badge unlocked!';
  if (count >= 5) return `${count}/10 riffs passed. Riff Player unlocked. Next: Riff Master at 10.`;
  return `${count}/10 riffs passed. Riff Player badge at 5. Riff Master badge at 10.`;
}

function setupRiffMic(view, riff, onDone) {
  const card = view.querySelector('[data-riff-mic]');
  if (!card) return { destroy() {} };
  const toggleBtn = card.querySelector('[data-riff-mic-toggle]');
  const fallbackBtn = card.querySelector('[data-riff-mic-fallback]');
  const stateEl = card.querySelector('[data-riff-mic-state]');
  const levelEl = card.querySelector('[data-riff-mic-level]');
  const heardEl = card.querySelector('[data-riff-mic-heard]');
  const msgEl = card.querySelector('[data-riff-mic-msg]');
  const allowed = pitchClassesForRiff(riff);
  const noise = createNoiseFloorEstimator({ durationMs: 500 });
  let mic = null;
  let timerId = 0;
  let disposed = false;
  let generation = 0;
  let noiseFloor = 0;
  let holdStart = 0;
  let ticked = store.isRiffMicDone(riff.id);

  function paintLevel(percent, label) {
    const value = Math.max(0, Math.min(100, Math.round(percent || 0)));
    if (levelEl) levelEl.style.width = `${value}%`;
    if (heardEl && label) heardEl.textContent = label;
  }

  function paintState(state, label, message) {
    card.dataset.state = state;
    if (stateEl) stateEl.textContent = label;
    if (msgEl && message) msgEl.textContent = message;
  }

  function paintToggle() {
    if (!toggleBtn) return;
    toggleBtn.disabled = false;
    toggleBtn.textContent = mic ? 'Stop mic' : (ticked ? 'Start mic again' : 'Start mic');
  }

  function stopMic() {
    generation += 1;
    if (timerId) {
      window.clearInterval(timerId);
      timerId = 0;
    }
    if (mic) {
      try { mic.close(); } catch { /* already closed */ }
      mic = null;
    }
    noise.reset();
    noiseFloor = 0;
    holdStart = 0;
  }

  function markDone(source) {
    if (!ticked) {
      ticked = true;
      store.markRiffMicDone(riff.id);
    }
    stopMic();
    if (fallbackBtn) {
      fallbackBtn.textContent = 'Ticked';
      fallbackBtn.disabled = true;
    }
    paintLevel(0, source === 'mic' ? 'heard your guitar' : 'ticked by hand');
    paintState('done', 'Ticked', source === 'mic'
      ? 'Heard you! Mic check ticked.'
      : 'Ticked by hand. Mic check done.');
    paintToggle();
    playStep();
    showToast(source === 'mic' ? 'Mic check heard you! Ticked.' : 'Mic check ticked by hand.', 'ok');
    if (typeof onDone === 'function') onDone();
  }

  function loop() {
    if (!mic || disposed) return;
    let buffer;
    try {
      buffer = mic.read();
    } catch {
      return;
    }
    if (mic.isSuspended && mic.isSuspended()) {
      paintLevel(0, 'tap the screen once to start mic audio');
      return;
    }
    const rms = bufferRms(buffer);
    const percent = micLevelPercent(rms);
    if (levelEl) levelEl.style.width = `${percent}%`;

    if (!noise.ready) {
      noise.add(rms, performance.now());
      if (heardEl) heardEl.textContent = 'checking room sound...';
      if (noise.ready) {
        noiseFloor = noise.floor;
        if (heardEl) heardEl.textContent = 'listening...';
        paintState('on', 'Mic on', 'Play the riff. The mic listens for any note in it.');
      }
      return;
    }

    const gate = Math.max(0.006, noiseFloor * 2.0);
    if (rms < gate) {
      holdStart = 0;
      if (heardEl) heardEl.textContent = 'hearing nothing yet';
      return;
    }

    let result = null;
    try {
      result = detectPitch(buffer, mic.sampleRate, { minFreq: 60, maxFreq: 1200, minRms: gate });
    } catch {
      result = null;
    }
    if (!result) {
      holdStart = 0;
      if (heardEl) heardEl.textContent = 'hearing sound, no clear note';
      return;
    }

    const note = frequencyToNote(result.frequency);
    const pc = ((note.midi % 12) + 12) % 12;
    const name = `${note.name}${note.octave}`;
    if (!allowed.has(pc)) {
      holdStart = 0;
      if (heardEl) heardEl.textContent = `hearing ${name} (not in this riff)`;
      return;
    }

    const now = performance.now();
    if (!holdStart) holdStart = now;
    if (heardEl) heardEl.textContent = `hearing ${name}`;
    if (now - holdStart >= 500) {
      markDone('mic');
    }
  }

  async function startMicFlow() {
    if (disposed) return;
    const request = ++generation;
    paintState('starting', 'Starting mic...', 'Your phone may ask to use the microphone. Tap Allow.');
    if (toggleBtn) {
      toggleBtn.disabled = true;
      toggleBtn.textContent = 'Starting...';
    }
    let opened;
    try {
      opened = await startMic({ fftSize: 8192 });
    } catch (error) {
      if (disposed || request !== generation) return;
      paintState('error', 'Mic blocked', micErrorMessage(error));
      paintLevel(0, 'mic off');
      if (toggleBtn) {
        toggleBtn.disabled = false;
        toggleBtn.textContent = 'Start mic';
      }
      return;
    }
    if (disposed || request !== generation) {
      try { opened.close(); } catch { /* already closed */ }
      return;
    }
    mic = opened;
    noise.reset();
    noiseFloor = 0;
    holdStart = 0;
    paintState('on', 'Mic on', 'Checking the room for half a second. Get ready to play.');
    paintLevel(0, 'checking room sound...');
    paintToggle();
    timerId = window.setInterval(loop, 100);
  }

  async function onToggle() {
    if (disposed) return;
    if (mic) {
      stopMic();
      paintLevel(0, 'mic off');
      paintState('off', 'Mic off', 'Stopped. Tap Start mic to go again.');
      paintToggle();
      return;
    }
    if (!store.getMicIntroSeen()) {
      const allowedMic = await ensureMicIntro();
      if (disposed) return;
      if (!allowedMic) {
        paintState('off', 'Mic off', 'No problem. Use the fallback button.');
        return;
      }
    }
    startMicFlow();
  }

  function onFallback() {
    markDone('manual');
  }

  if (ticked) {
    if (fallbackBtn) {
      fallbackBtn.textContent = 'Ticked';
      fallbackBtn.disabled = true;
    }
    paintState('done', 'Ticked', 'Mic check ticked. You can play it again any time.');
    paintLevel(0, 'ticked');
    if (toggleBtn) toggleBtn.textContent = 'Start mic again';
  }

  if (toggleBtn) toggleBtn.addEventListener('click', onToggle);
  if (fallbackBtn) fallbackBtn.addEventListener('click', onFallback);

  return {
    destroy() {
      disposed = true;
      stopMic();
      if (toggleBtn) toggleBtn.removeEventListener('click', onToggle);
      if (fallbackBtn) fallbackBtn.removeEventListener('click', onFallback);
    }
  };
}

export function renderRiffLesson(view, riff) {
  const index = RIFF_COURSE.findIndex((item) => item.id === riff.id);
  const prev = index > 0 ? RIFF_COURSE[index - 1] : null;
  const next = index < RIFF_COURSE.length - 1 ? RIFF_COURSE[index + 1] : null;
  const total = RIFF_COURSE.length;
  const passed = store.isRiffPassed(riff.id);
  const passedCount = RIFF_COURSE.filter((item) => store.isRiffPassed(item.id)).length;
  const rows = riff.riff && Array.isArray(riff.riff.rows) ? riff.riff.rows : [];
  const hasChordPath = Array.isArray(riff.chordPath) && riff.chordPath.length > 0;
  const riffLabel = riff.riff && riff.riff.label ? riff.riff.label : 'Main riff';

  const steps = riff.steps.map((item, stepIndex) => `
    <li class="step">
      <span class="step-n" aria-hidden="true">${stepIndex + 1}</span>
      <div class="step-main">
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.text)}</p>
      </div>
    </li>`).join('');

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="top-chip"><span class="top-chip-dot" aria-hidden="true"></span><span data-riff-top>${passedCount}/${total} riffs</span></span>`)}
    <article class="lesson-view riff-view">
      <header class="lesson-hero riff-hero">
        <span class="lesson-watermark" aria-hidden="true">${pad(riff.number)}</span>
        <p class="eyebrow">Riff ${riff.number} of ${total} · ${esc(riff.level)} · ${riff.minutes} min</p>
        <h1>${esc(riff.title)}</h1>
        <p class="riff-artist">${esc(riff.artist)}</p>
        <p class="lesson-intro">${esc(riff.intro)}</p>
        <p class="riff-goal-line">${icon('bolt')} ${esc(riff.goal)}</p>
      </header>

      <section class="sheet riff-info-card" aria-labelledby="riff-info-title">
        <p class="eyebrow">Goal</p>
        <h2 id="riff-info-title">${esc(riff.goal)}</h2>
        <p class="riff-simplified">${esc(riff.simplified)}</p>
        <p class="riff-tuning">${icon('wave')} ${esc(riff.tuning)}</p>
      </section>

      <section class="riff-path-card" aria-labelledby="riff-path-title">
        <div class="section-head">
          <div>
            <p class="eyebrow">The riff</p>
            <h2 id="riff-path-title">${esc(riffLabel)}</h2>
          </div>
          <span class="section-meta">String + fret</span>
        </div>
        <div class="riff-finger-legend" aria-label="Finger labels">
          <span><b>T</b> thumb</span>
          <span><b>1</b> index</span>
          <span><b>2</b> middle</span>
          <span><b>3</b> ring</span>
          <span><b>4</b> pinky</span>
        </div>
        ${hasChordPath ? chordPathMarkup(riff) : riffRowsMarkup(rows)}
        <p class="riff-read-note">Read left to right. Each box is one note or one chord. The big number is the fret. 0 means play the string open.</p>
      </section>

      <section class="riff-tips-card" aria-labelledby="riff-tips-title">
        <p class="eyebrow">Hands</p>
        <h2 id="riff-tips-title">Left-handed and small-hands tips</h2>
        <div class="riff-tip"><strong>Left-handed:</strong> ${esc(riff.lefty)}</div>
        <div class="riff-tip"><strong>Small hands:</strong> ${esc(riff.smallHands)}</div>
        <div class="riff-tip"><strong>Fingers:</strong> ${esc(riff.fingers)}</div>
      </section>

      <div class="riff-section-head">
        <p class="eyebrow">Steps</p>
        <h2>Learn it in ${riff.steps.length} steps</h2>
      </div>
      <ol class="steps-card riff-steps-card">
        ${steps}
      </ol>

      <section class="riff-metro-section" aria-labelledby="riff-metro-title">
        <div class="section-head">
          <div>
            <p class="eyebrow">Play along</p>
            <h2 id="riff-metro-title">Slow and faster speeds</h2>
          </div>
        </div>
        ${metronomeMarkup(riff)}
        <p class="fineprint">Tap Start click. Play the riff with the click. Tap Slow or Faster to change the speed. <a class="inline-link" href="#/tools/metronome">Open the full metronome ${icon('arrowRight')}</a></p>
      </section>

      <section class="riff-mic-card" data-riff-mic data-state="off" aria-labelledby="riff-mic-title">
        <div class="riff-mic-top">
          <span class="tag tag-yellow">${icon('wave')} Optional mic check</span>
          <span class="riff-mic-state" data-riff-mic-state>Mic off</span>
        </div>
        <h2 id="riff-mic-title">Hear the riff</h2>
        <p>Tap Start mic and play the riff. The mic listens for any note in the riff. If the mic does not work, tap the fallback button.</p>
        <div class="riff-mic-live">
          <div class="riff-mic-level" role="img" aria-label="Live mic input level"><span data-riff-mic-level></span></div>
          <p class="riff-mic-heard"><span>hearing:</span> <strong data-riff-mic-heard>mic off</strong></p>
        </div>
        <button type="button" class="btn btn-secondary btn-block" data-riff-mic-toggle>Start mic</button>
        <button type="button" class="btn btn-ghost btn-block" data-riff-mic-fallback>I played it, tick it</button>
        <p class="riff-mic-msg" data-riff-mic-msg role="status" aria-live="polite">Mic is optional. You can pass the riff without it.</p>
      </section>

      <section class="finish-card riff-pass-card${passed ? ' is-done' : ''}" data-riff-pass-card aria-labelledby="riff-pass-title">
        <span class="finish-check" aria-hidden="true">${icon('check')}</span>
        <div class="finish-copy">
          <p class="eyebrow" data-riff-pass-eyebrow>${passed ? 'Riff passed' : 'Pass check'}</p>
          <h2 id="riff-pass-title" data-riff-pass-title>${passed ? 'Riff passed!' : 'Ready to pass it?'}</h2>
          <p data-riff-pass-text>${passed ? 'This riff is saved on this phone.' : `${esc(riff.passGoal)} Then mark it passed.`}</p>
        </div>
        <button type="button" class="btn ${passed ? 'btn-done' : 'btn-primary'} btn-block" data-riff-pass-btn${passed ? ' disabled' : ''}>
          ${passed ? `${icon('check')} Riff passed` : `Mark riff passed · +${RIFF_COINS} coins`}
        </button>
        <button type="button" class="btn-text finish-undo" data-riff-undo-btn${passed ? '' : ' hidden'}>Undo</button>
        <p class="riff-badge-note" data-riff-badge-note>${esc(badgeNote(passedCount))}</p>
      </section>

      <nav class="lesson-nav" aria-label="Riff navigation">
        ${prev
          ? `<a class="btn btn-ghost" href="#/riff/${prev.id}">${icon('arrowLeft')} Riff ${prev.number}</a>`
          : `<a class="btn btn-ghost" href="#/learn">${icon('arrowLeft')} Learn</a>`}
        ${next
          ? `<a class="btn btn-secondary btn-next" href="#/riff/${next.id}">Next: ${esc(next.title)} ${icon('arrowRight')}</a>`
          : `<a class="btn btn-secondary btn-next" href="#/learn">Back to Learn ${icon('arrowRight')}</a>`}
      </nav>
    </article>`;

  const metroRoot = view.querySelector('[data-metro]');
  const speedButtons = Array.from(view.querySelectorAll('[data-riff-speed]'));
  const metro = createMetronome(metroRoot, {
    bpm: riff.slowBpm,
    onChange: (bpm) => {
      store.setMetronomeBpm(bpm);
      speedButtons.forEach((button) => {
        const target = button.dataset.riffSpeed === 'fast' ? riff.fastBpm : riff.slowBpm;
        button.classList.toggle('is-active', bpm === target);
      });
    }
  });

  function onSpeed(event) {
    const which = event.currentTarget.dataset.riffSpeed;
    const bpm = which === 'fast' ? riff.fastBpm : riff.slowBpm;
    metro.setBpm(bpm);
  }
  speedButtons.forEach((button) => button.addEventListener('click', onSpeed));

  const passCard = view.querySelector('[data-riff-pass-card]');
  const passBtn = view.querySelector('[data-riff-pass-btn]');
  const undoBtn = view.querySelector('[data-riff-undo-btn]');
  const passEyebrow = view.querySelector('[data-riff-pass-eyebrow]');
  const passTitle = view.querySelector('[data-riff-pass-title]');
  const passText = view.querySelector('[data-riff-pass-text]');
  const topCount = view.querySelector('[data-riff-top]');
  const badgeNoteEl = view.querySelector('[data-riff-badge-note]');

  function passedCountNow() {
    return RIFF_COURSE.filter((item) => store.isRiffPassed(item.id)).length;
  }

  function paintPass(isPassed) {
    passCard.classList.toggle('is-done', isPassed);
    passEyebrow.textContent = isPassed ? 'Riff passed' : 'Pass check';
    passTitle.textContent = isPassed ? 'Riff passed!' : 'Ready to pass it?';
    passText.textContent = isPassed
      ? 'This riff is saved on this phone.'
      : `${riff.passGoal} Then mark it passed.`;
    passBtn.className = `btn ${isPassed ? 'btn-done' : 'btn-primary'} btn-block`;
    passBtn.innerHTML = isPassed
      ? `${icon('check')} Riff passed`
      : `Mark riff passed · +${RIFF_COINS} coins`;
    passBtn.disabled = isPassed;
    undoBtn.hidden = !isPassed;
    const count = passedCountNow();
    topCount.textContent = `${count}/${total} riffs`;
    badgeNoteEl.textContent = badgeNote(count);
  }

  function onPass() {
    if (store.isRiffPassed(riff.id)) return;
    const before = passedCountNow();
    const saved = store.markRiffPassed(riff.id);
    const result = recordRiffPass(riff.id);
    const after = passedCountNow();
    paintPass(true);
    playSuccess();
    let extra = '';
    if (before < 5 && after >= 5) extra = ' Riff Player badge unlocked!';
    if (before < 10 && after >= 10) extra = ' Riff Master badge unlocked!';
    const coinLine = result.riffCoins > 0 ? ` +${result.riffCoins} coins.` : '';
    showToast(saved
      ? `Riff passed!${coinLine}${extra} Saved on this phone.`
      : `Riff passed!${coinLine}${extra} This browser did not let the app save it.`, 'ok');
  }

  function onUndo() {
    store.unmarkRiffPassed(riff.id);
    paintPass(false);
    showToast('Riff marked as not passed.');
  }

  passBtn.addEventListener('click', onPass);
  undoBtn.addEventListener('click', onUndo);

  const micController = setupRiffMic(view, riff, () => {
    // The mic check is optional. It does not pass the riff by itself.
  });

  return () => {
    micController.destroy();
    metro.destroy();
    speedButtons.forEach((button) => button.removeEventListener('click', onSpeed));
    passBtn.removeEventListener('click', onPass);
    undoBtn.removeEventListener('click', onUndo);
  };
}
