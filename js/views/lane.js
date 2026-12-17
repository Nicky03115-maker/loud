// The scrolling lane hub and player. Blocks roll right to left to a timing
// line. The mic can score hits, or scoring can be switched off for silent practice.

import { detailTopbar, esc, topbar } from '../ui.js';
import { icon } from '../icons.js';
import { store } from '../store.js';
import { playSuccess } from '../sound.js';
import { recordLaneRun } from '../extras.js';
import {
  ensureMicIntro, startMic, micErrorMessage, primeAudio,
  bufferRms, micLevelPercent, createNoiseFloorEstimator
} from '../mic.js';
import {
  getLaneDrills, getLaneSongs, LANE_SPEEDS, DEFAULT_LANE_SPEED, COUNT_IN_BEATS,
  HIT_EARLY_MS, HIT_LATE_MS
} from '../lane-engine.js';
import { evaluateNoteBuffer, evaluateChordBuffer, describeBuffer } from '../listen-engine.js';

const STRING_NAMES = { 1: 'e', 2: 'B', 3: 'G', 4: 'D', 5: 'A', 6: 'E' };
const ROW_H = 34;
const ROW_PAD = 10;
const HIT_X = 42;
const PX_PER_BEAT = 74;

function pickCard(chart, href, eyebrow, iconName) {
  return `
    <a class="lane-pick" href="${href}">
      <span class="lane-pick-icon" aria-hidden="true">${icon(iconName)}</span>
      <span class="lane-pick-body">
        <span class="eyebrow">${esc(eyebrow)}</span>
        <strong class="lane-pick-title">${esc(chart.title)}</strong>
        <span class="lane-pick-sub">${esc(chart.subtitle)}</span>
      </span>
      <span class="lane-pick-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>`;
}

export function renderLaneHub(view) {
  const drills = getLaneDrills();
  const songs = getLaneSongs();
  const leftHanded = store.getLeftHanded();

  view.innerHTML = `
    ${topbar('Scrolling lane')}
    <header class="page-head lane-hub-head">
      <p class="eyebrow">Play in time</p>
      <h1 class="page-title">Scrolling lane</h1>
      <p class="page-lede">Notes and chords roll right to left to the orange line. Pick your speed. Four clicks count you in.</p>
      <div class="lane-how">
        <div class="lane-how-step"><span>1</span><strong>Get ready</strong><small>Four clicks count you in.</small></div>
        <div class="lane-how-step"><span>2</span><strong>Play on the line</strong><small>Hit each block at the orange line.</small></div>
        <div class="lane-how-step"><span>3</span><strong>See your score</strong><small>The mic counts hits and misses. Switch it off for silent practice.</small></div>
      </div>
      ${leftHanded ? '<p class="lane-handed-note">Left-handed view is on. The lane is mirrored to match how you hold your guitar.</p>' : ''}
    </header>

    <section class="lane-hub-section" aria-labelledby="lane-drills-title">
      <div class="section-head">
        <h2 id="lane-drills-title">Lesson drills</h2>
        <span class="section-meta">${drills.length} drills</span>
      </div>
      <p class="lane-hub-copy">Start here. These come from your lesson drills: single notes, chords and chord changes.</p>
      <div class="lane-pick-list">
        ${drills.map((chart) => pickCard(
          chart,
          `#/lane/lesson/${chart.id}`,
          `Lesson ${chart.lessonNumber} · ${chart.lessonTitle}`,
          chart.id === 'clean-notes' ? 'bolt' : 'metro'
        )).join('')}
      </div>
    </section>

    <section class="lane-hub-section" aria-labelledby="lane-songs-title">
      <div class="section-head">
        <h2 id="lane-songs-title">Song lanes</h2>
        <span class="section-meta">${songs.length} songs</span>
      </div>
      <p class="lane-hub-copy">Every charted song has a short play-along lane. Each block shows the chord and its fret numbers. Pick 0.5x or 0.75x to learn the path.</p>
      <div class="lane-pick-list">
        ${songs.map((chart) => pickCard(
          chart,
          `#/lane/song/${chart.id}`,
          `${chart.levelLabel} · ${chart.artist}`,
          'songs'
        )).join('')}
      </div>
    </section>

    <p class="page-note">Song lanes use short original practice charts. No full tabs. No lyrics. Everything works offline.</p>`;

  return () => {};
}

export function renderLane(view, chart) {
  const leftHanded = store.getLeftHanded();
  const stringOrder = leftHanded ? [6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6];
  const rowFor = (stringNumber) => stringOrder.indexOf(Number(stringNumber));

  const events = chart.events.map((event, index) => ({ ...event, index, resolved: false, hit: false, el: null }));

  function eventMarkup(event) {
    if (event.type === 'note') {
      const top = ROW_PAD + rowFor(event.string) * ROW_H + ROW_H / 2;
      return `
        <div class="lane-note" data-lane-event="${event.index}" data-type="note" data-string="${event.string}" data-fret="${event.fret}" data-row="${rowFor(event.string)}" style="top:${top}px" aria-label="String ${event.string}, fret ${event.fret}, ${esc(event.label)}">
          <span class="lane-note-fret">${event.fret}</span>
        </div>`;
    }
    const top = ROW_PAD;
    const sub = event.fretText ? `frets ${esc(event.fretText)}` : 'chord';
    const aria = event.fretText ? `${esc(event.chord)} chord, frets ${esc(event.fretText)}` : `${esc(event.chord)} chord`;
    return `
      <div class="lane-chord" data-lane-event="${event.index}" data-type="chord" data-chord="${esc(event.chord)}" data-frets="${esc(event.fretText || '')}" style="top:${top}px" aria-label="${aria}">
        <span class="lane-chord-name">${esc(event.chord)}</span>
        <span class="lane-chord-sub${event.fretText ? ' is-frets' : ''}">${sub}</span>
      </div>`;
  }

  const stringRows = stringOrder.map((stringNumber, row) => `
    <div class="lane-string-row" data-lane-row="${row}" data-string="${stringNumber}">
      <strong>${STRING_NAMES[stringNumber]}</strong>
      <small>${stringNumber}</small>
    </div>`).join('');

  const backHref = '#/lane';
  const backLabel = 'Scrolling lane';
  const kicker = chart.kind === 'song'
    ? `${chart.levelLabel} song · ${chart.artist}`
    : `Lesson ${chart.lessonNumber} drill · ${chart.drillTitle}`;

  view.innerHTML = `
    ${detailTopbar(backHref, backLabel, `<span class="tag tag-hero${chart.kind === 'song' ? ' tag-firstweek' : ''}">${chart.kind === 'song' ? 'Play-along lane' : 'Lesson drill'}</span>`)}
    <article class="lane-view" data-lane data-lane-state="idle" data-handed="${leftHanded ? 'left' : 'right'}" data-lane-kind="${chart.kind}" data-lane-id="${esc(chart.id)}" data-active-speed="${DEFAULT_LANE_SPEED}">
      <header class="lane-head">
        <p class="eyebrow">${esc(kicker)}</p>
        <h1>${esc(chart.title)}</h1>
        <p class="lane-sub">${esc(chart.description)}</p>
        <div class="lane-tags">
          <span class="tag tag-ghost">${chart.hits} hits</span>
          <span class="tag tag-ghost" data-lane-bpm>${Math.round(chart.bpm * DEFAULT_LANE_SPEED)} BPM</span>
          ${leftHanded ? `<span class="tag tag-yellow">${icon('arrowLeft')} Left-handed view</span>` : ''}
        </div>
        <div class="lane-mode-row">
          <span class="lane-control-label">Mode</span>
          <div class="lane-mode-switch" role="group" aria-label="Lane mode">
            <button type="button" class="lane-mode-btn is-active" data-lane-mode="easy" aria-pressed="true" title="Easy: the lane waits on each block until you play it">Easy</button>
            <button type="button" class="lane-mode-btn" data-lane-mode="hard" aria-pressed="false" title="Hard: notes scroll past and count as missed">Hard</button>
          </div>
        </div>
      </header>

      <section class="lane-controls" aria-label="Lane controls">
        <div class="lane-control-row">
          <span class="lane-control-label">Speed</span>
          <div class="lane-speed-group" role="group" aria-label="Lane speed">
            ${LANE_SPEEDS.map((value) => `
              <button type="button" class="lane-speed-btn${value === DEFAULT_LANE_SPEED ? ' is-active' : ''}" data-lane-speed="${value}" aria-pressed="${value === DEFAULT_LANE_SPEED ? 'true' : 'false'}">${value}x</button>`).join('')}
          </div>
        </div>
        <div class="lane-control-row lane-control-row-switch">
          <label class="lane-switch" for="lane-scoring">
            <input id="lane-scoring" type="checkbox" data-lane-scoring checked>
            <span class="lane-switch-track" aria-hidden="true"><span></span></span>
            <span class="lane-switch-copy"><strong>Mic scoring</strong><small data-lane-scoring-text>Hear your notes and keep score. Turn off for silent practice.</small></span>
          </label>
        </div>
        <div class="lane-score-row" data-lane-score aria-live="polite">
          <span class="lane-score-item"><span>Notes hit</span><strong data-lane-hits>0</strong></span>
          <span class="lane-score-item"><span>Notes missed</span><strong data-lane-missed>0</strong></span>
          <span class="lane-score-item lane-score-final"><span>Score</span><strong data-lane-accuracy>—</strong></span>
        </div>
        <div class="lane-live" data-lane-live>
          <div class="lane-live-top">
            <span>Mic level</span>
            <strong data-lane-level-text>off</strong>
          </div>
          <div class="lane-level" role="img" aria-label="Live mic input level"><span data-lane-level></span></div>
          <p class="lane-hearing"><span>hearing:</span> <strong data-lane-hearing>mic off</strong></p>
        </div>
        <button type="button" class="btn btn-primary btn-block lane-start-btn" data-lane-start>Start lane</button>
        <p class="lane-status" data-lane-status role="status" aria-live="polite">Pick your speed. Four clicks count you in.</p>
      </section>

      <section class="lane-stage" aria-label="Scrolling note lane">
        <div class="lane-strings" aria-hidden="true">${stringRows}</div>
        <div class="lane-viewport" data-lane-viewport>
          <div class="lane-line" aria-hidden="true"><span>PLAY</span></div>
          <div class="lane-countin" data-lane-countin hidden aria-hidden="true"></div>
          <div class="lane-hold" data-lane-hold hidden role="status" aria-live="polite">
            <span class="lane-hold-text" data-lane-hold-text>waiting</span>
            <button type="button" class="lane-skip-btn" data-lane-skip>Skip</button>
          </div>
          <div class="lane-scroll" data-lane-scroll>
            ${events.map(eventMarkup).join('')}
          </div>
          <div class="lane-finish" data-lane-finish hidden>
            <p class="eyebrow" data-finish-kicker>Lane complete</p>
            <h3 data-finish-title>Nice playing!</h3>
            <div class="lane-finish-stats">
              <div><span>Notes hit</span><strong data-finish-hits>0</strong></div>
              <div><span>Notes missed</span><strong data-finish-missed>0</strong></div>
              <div><span>Score</span><strong data-finish-percent>—</strong></div>
            </div>
            <p class="lane-finish-note" data-finish-note></p>
            <p class="lane-finish-coins" data-finish-coins hidden></p>
            <div class="lane-finish-actions">
              <button type="button" class="btn btn-primary btn-block" data-lane-again>Go again</button>
              <a class="btn btn-ghost btn-block" href="${backHref}">More lanes</a>
            </div>
          </div>
        </div>
        <div class="lane-lane-legend" aria-hidden="true">
          <span><i class="lane-key lane-key-note"></i> Number = fret</span>
          <span><i class="lane-key lane-key-chord"></i> Chord block</span>
        </div>
      </section>

      <section class="lane-tips" aria-labelledby="lane-tips-title">
        <h2 id="lane-tips-title">How to play the lane</h2>
        <ul>
          <li>${icon('bolt')}<span>Watch each block roll in from the right. Play it when it crosses the orange line.</span></li>
          <li>${icon('bolt')}<span>Each note shows its fret. The row tells you the string. A chord block shows the chord name.</span></li>
          <li>${icon('bolt')}<span>Easy mode stops on a block until you play it. Tap Skip to move on. Hard mode scrolls past and counts missed blocks.</span></li>
          <li>${icon('bolt')}<span>Use 0.5x to learn the path, then 0.75x, then 1x.</span></li>
          <li>${icon('bolt')}<span>Turn Mic scoring off for silent practice. You still get the count-in and the rolling blocks.</span></li>
        </ul>
      </section>
    </article>`;

  const root = view.querySelector('[data-lane]');
  const el = {
    speedButtons: Array.from(view.querySelectorAll('[data-lane-speed]')),
    modeButtons: Array.from(view.querySelectorAll('.lane-mode-btn')),
    hold: view.querySelector('.lane-hold'),
    holdText: view.querySelector('[data-lane-hold-text]'),
    skip: view.querySelector('.lane-skip-btn'),
    scoring: view.querySelector('[data-lane-scoring]'),
    scoringText: view.querySelector('[data-lane-scoring-text]'),
    bpmTag: view.querySelector('[data-lane-bpm]'),
    hits: view.querySelector('[data-lane-hits]'),
    missed: view.querySelector('[data-lane-missed]'),
    accuracy: view.querySelector('[data-lane-accuracy]'),
    level: view.querySelector('[data-lane-level]'),
    levelText: view.querySelector('[data-lane-level-text]'),
    hearing: view.querySelector('[data-lane-hearing]'),
    start: view.querySelector('[data-lane-start]'),
    status: view.querySelector('[data-lane-status]'),
    countin: view.querySelector('[data-lane-countin]'),
    scroll: view.querySelector('[data-lane-scroll]'),
    finish: view.querySelector('[data-lane-finish]'),
    finishKicker: view.querySelector('[data-finish-kicker]'),
    finishTitle: view.querySelector('[data-finish-title]'),
    finishHits: view.querySelector('[data-finish-hits]'),
    finishMissed: view.querySelector('[data-finish-missed]'),
    finishPercent: view.querySelector('[data-finish-percent]'),
    finishNote: view.querySelector('[data-finish-note]'),
    finishCoins: view.querySelector('[data-finish-coins]'),
    again: view.querySelector('[data-lane-again]')
  };

  events.forEach((event) => {
    event.el = view.querySelector(`[data-lane-event="${event.index}"]`);
  });

  let speed = DEFAULT_LANE_SPEED;
  let state = 'idle';
  let busy = false;
  let disposed = false;
  let scoringOn = el.scoring ? el.scoring.checked : true;
  let mode = 'easy';
  let mic = null;
  let clickCtx = null;
  let heldEvent = null;
  let heldAt = 0;
  let rafId = 0;
  let scoreTimerId = 0;
  let perfStart = 0;
  let beatMs = 600;
  let finishAt = 0;
  let hits = 0;
  let missed = 0;
  let lastCountShown = -1;
  let generation = 0;
  let noiseFloorRms = 0;
  let lastLiveAt = 0;
  const noise = createNoiseFloorEstimator({ durationMs: 500 });

  function setStatus(text) {
    if (el.status) el.status.textContent = text;
  }

  function paintLevel(percent, label) {
    const value = Math.max(0, Math.min(100, Math.round(percent || 0)));
    if (el.level) el.level.style.width = `${value}%`;
    if (el.levelText) el.levelText.textContent = label || `${value}%`;
  }

  function paintHearing(text) {
    if (el.hearing) el.hearing.textContent = text || 'nothing yet';
  }

  function paintLiveOff(hearing = 'mic off') {
    paintLevel(0, 'off');
    paintHearing(hearing);
  }

  function paintLiveIdle() {
    paintLevel(0, 'off');
    paintHearing(scoringOn ? 'mic starts with the lane' : 'mic off');
  }

  function paintMode() {
    root.dataset.laneMode = mode;
    el.modeButtons.forEach((button) => {
      const on = button.dataset.laneMode === mode;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function holdHintText(event) {
    if (event.type === 'note') return `waiting: fret ${event.fret}`;
    return event.fretText ? `waiting: ${event.chord} · frets ${event.fretText}` : `waiting: chord ${event.chord}`;
  }

  function hideHoldHint() {
    if (el.hold) el.hold.hidden = true;
    root.dataset.laneHeld = 'false';
  }

  function clearHeldEvent() {
    if (heldEvent && heldEvent.el) heldEvent.el.classList.remove('is-held');
    heldEvent = null;
    heldAt = 0;
    hideHoldHint();
  }

  function isLocked() {
    return state === 'countin' || state === 'running' || busy;
  }

  function updateControls() {
    root.dataset.laneState = state;
    root.dataset.activeSpeed = String(speed);
    el.speedButtons.forEach((button) => {
      const value = Number(button.dataset.laneSpeed);
      const on = value === speed;
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
      button.classList.toggle('is-active', on);
      button.disabled = isLocked();
    });
    if (el.scoring) el.scoring.disabled = isLocked();
    if (el.bpmTag) el.bpmTag.textContent = `${Math.round(chart.bpm * speed)} BPM`;
    if (el.start) {
      el.start.disabled = busy;
      el.start.textContent = state === 'countin' || state === 'running'
        ? 'Stop lane'
        : state === 'finished' ? 'Go again' : 'Start lane';
    }
  }

  function paintScoringCopy() {
    if (!el.scoringText) return;
    el.scoringText.textContent = scoringOn
      ? 'Hear your notes and keep score. Turn off for silent practice.'
      : 'Silent practice. No mic, no score.';
  }

  function paintScore(final = false) {
    if (!scoringOn) {
      if (el.hits) el.hits.textContent = '—';
      if (el.missed) el.missed.textContent = '—';
      if (el.accuracy) el.accuracy.textContent = '—';
      return;
    }
    if (el.hits) el.hits.textContent = String(hits);
    if (el.missed) el.missed.textContent = String(missed);
    if (el.accuracy) {
      el.accuracy.textContent = final
        ? `${Math.round((hits / Math.max(1, events.length)) * 100)}%`
        : '—';
    }
  }

  function positionEvents(timelineBeat) {
    events.forEach((event) => {
      if (!event.el) return;
      const x = HIT_X + (event.beat - timelineBeat) * PX_PER_BEAT;
      event.el.style.left = `${x.toFixed(1)}px`;
      event.el.classList.toggle('is-gone', x < -110);
    });
  }

  function clearRunMarks() {
    events.forEach((event) => {
      event.resolved = false;
      event.hit = false;
      if (event.el) {
        event.el.classList.remove('is-hit', 'is-missed', 'is-gone');
        event.el.classList.remove('is-hit');
      }
    });
  }

  function stopTimers() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (scoreTimerId) {
      window.clearInterval(scoreTimerId);
      scoreTimerId = 0;
    }
  }

  function closeMic() {
    if (mic) {
      try { mic.close(); } catch { /* already closed */ }
      mic = null;
    }
    paintLiveOff('mic off');
  }

  function resetRun() {
    stopTimers();
    closeMic();
    noise.reset();
    noiseFloorRms = 0;
    lastLiveAt = 0;
    clearHeldEvent();
    state = 'idle';
    hits = 0;
    missed = 0;
    clearRunMarks();
    if (el.finish) el.finish.hidden = true;
    if (el.countin) el.countin.hidden = true;
    positionEvents(-1);
    paintLiveIdle();
    paintScore();
    updateControls();
  }

  async function ensureClickCtx() {
    // Use the shared context that was unlocked by the Start tap.
    const ctx = primeAudio();
    if (!ctx) {
      clickCtx = null;
      return null;
    }
    clickCtx = ctx;
    try {
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') await ctx.resume();
    } catch { /* clicks still try */ }
    return clickCtx;
  }

  function scheduleClick(ctx, time, accent) {
    if (!ctx || typeof ctx.createOscillator !== 'function' || typeof ctx.createGain !== 'function') return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      if (osc.frequency && typeof osc.frequency.setValueAtTime === 'function') {
        osc.frequency.setValueAtTime(accent ? 1560 : 1040, time);
      }
      const peak = accent ? 0.3 : 0.2;
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.exponentialRampToValueAtTime(peak, time + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + 0.07);
    } catch {
      // A click is nice to hear, but the visual count-in still works.
    }
  }

  function eventMatches(event, buffer, sampleRate, options = {}) {
    if (event.type === 'note') {
      return evaluateNoteBuffer(buffer, sampleRate, { midi: event.midi, name: event.label }, 24, options).accepted;
    }
    return evaluateChordBuffer(buffer, sampleRate, event.chord, 36, options).accepted;
  }

  function markHit(event) {
    event.resolved = true;
    event.hit = true;
    hits += 1;
    if (event.el) {
      event.el.classList.remove('is-missed', 'is-held');
      event.el.classList.add('is-hit');
    }
    paintScore();
  }

  function markMiss(event) {
    event.resolved = true;
    event.hit = false;
    missed += 1;
    if (event.el) {
      event.el.classList.remove('is-hit', 'is-held');
      event.el.classList.add('is-missed');
    }
    paintScore();
  }

  function startHold(event, now) {
    heldEvent = event;
    heldAt = now;
    root.dataset.laneHeld = 'true';
    if (el.holdText) el.holdText.textContent = holdHintText(event);
    if (el.hold) el.hold.hidden = false;
    const timelineBeat = (now - perfStart) / beatMs - COUNT_IN_BEATS;
    positionEvents(timelineBeat);
    if (event.el) {
      event.el.classList.remove('is-gone', 'is-missed', 'is-hit');
      event.el.classList.add('is-held');
      event.el.style.left = `${HIT_X}px`;
    }
    setStatus('Paused. Play it when you are ready, or tap Skip.');
  }

  function resumeFromHold(now) {
    if (!heldEvent) return;
    const pausedFor = Math.max(0, now - heldAt);
    perfStart += pausedFor;
    finishAt += pausedFor;
    events.forEach((event) => { event.hitAt += pausedFor; });
    if (heldEvent.el) heldEvent.el.classList.remove('is-held');
    heldEvent = null;
    heldAt = 0;
    hideHoldHint();
  }

  function onSkipClick() {
    if (!heldEvent || disposed) return;
    const event = heldEvent;
    const now = performance.now();
    markMiss(event);
    resumeFromHold(now);
    setStatus('Skipped. Play the next block when it reaches the orange line.');
  }

  function setMode(next) {
    if (next !== 'easy' && next !== 'hard') return;
    if (next === mode) return;
    mode = next;
    paintMode();
    if (heldEvent && mode === 'hard') {
      const event = heldEvent;
      const now = performance.now();
      markMiss(event);
      resumeFromHold(now);
      setStatus('Hard mode. Notes scroll past and count as missed.');
      return;
    }
    if (state === 'running') {
      setStatus(mode === 'easy'
        ? 'Easy mode. The lane waits for you at each block.'
        : 'Hard mode. Notes scroll past and count as missed.');
    }
  }

  function onModeClick(event) {
    setMode(event.currentTarget.dataset.laneMode);
  }

  function scoreTick() {
    if (state !== 'countin' && state !== 'running') return;
    const now = performance.now();
    if (scoringOn && mic) {
      const suspended = Boolean(mic.isSuspended && mic.isSuspended());
      let buffer = null;
      let evalOptions = { noiseFloorRms };
      if (suspended) {
        paintLevel(0, 'tap to start');
        paintHearing('tap the screen once to start mic audio');
      } else {
        buffer = mic.read();
        const rms = bufferRms(buffer);
        const percent = micLevelPercent(rms);
        paintLevel(percent, `${percent}%`);
        if (!noise.ready) {
          // Measure the room during the count-in, then set the threshold.
          noise.add(rms, now);
          if (noise.ready) noiseFloorRms = noise.floor;
          paintHearing(noise.ready ? 'listening...' : 'checking room sound...');
        } else if (now - lastLiveAt >= 140) {
          lastLiveAt = now;
          paintHearing(describeBuffer(buffer, mic.sampleRate, { noiseFloorRms }).text);
        }
        evalOptions = { noiseFloorRms };
      }

      if (heldEvent) {
        // Easy mode: the lane is stopped on this block. Keep listening until
        // Nicky plays it, or until he taps Skip.
        if (!suspended && heldEvent.el && eventMatches(heldEvent, buffer, mic.sampleRate, evalOptions)) {
          const event = heldEvent;
          markHit(event);
          resumeFromHold(now);
          setStatus('Nice! Keep going.');
        }
      } else {
        for (const event of events) {
          if (event.resolved) continue;
          const delta = now - event.hitAt;
          if (delta < -HIT_EARLY_MS) continue;
          const inWindow = delta <= HIT_LATE_MS;
          if (!suspended && inWindow && eventMatches(event, buffer, mic.sampleRate, evalOptions)) {
            markHit(event);
            continue;
          }
          if (mode === 'easy' && state === 'running' && delta >= 0) {
            startHold(event, now);
            break;
          }
          if (delta > HIT_LATE_MS && !suspended) {
            markMiss(event);
          }
        }
      }
    }
    if (state === 'running' && !heldEvent && now >= finishAt) finishRun();
  }

  function frame() {
    if ((state !== 'countin' && state !== 'running') || disposed) return;
    const now = performance.now();
    if (heldEvent) {
      // Easy hold: keep the lane still until the block is played or skipped.
      rafId = window.requestAnimationFrame(frame);
      return;
    }
    const elapsedBeats = (now - perfStart) / beatMs;
    const timelineBeat = elapsedBeats - COUNT_IN_BEATS;
    positionEvents(timelineBeat);

    if (state === 'countin') {
      if (elapsedBeats >= COUNT_IN_BEATS) {
        state = 'running';
        if (el.countin) el.countin.hidden = true;
        updateControls();
        setStatus('Play! Hit each block as it reaches the orange line.');
      } else {
        const count = Math.min(COUNT_IN_BEATS, Math.max(1, Math.ceil(COUNT_IN_BEATS - elapsedBeats)));
        if (count !== lastCountShown) {
          lastCountShown = count;
          if (el.countin) el.countin.textContent = String(count);
        }
        if (el.countin) el.countin.hidden = false;
        setStatus(`Count in: ${count}. Get ready to play on the line.`);
      }
    } else if (el.countin) {
      el.countin.hidden = true;
    }

    if (state === 'running' && now >= finishAt) {
      finishRun();
      return;
    }
    rafId = window.requestAnimationFrame(frame);
  }

  function finishRun() {
    stopTimers();
    closeMic();
    clearHeldEvent();
    state = 'finished';
    if (el.countin) el.countin.hidden = true;
    if (scoringOn) {
      for (const event of events) {
        if (!event.resolved) {
          event.resolved = true;
          if (event.el) event.el.classList.add('is-missed');
        }
      }
      missed = Math.max(0, events.length - hits);
    }
    paintScore(true);
    updateControls();
    const total = events.length;
    const percent = scoringOn ? Math.round((hits / Math.max(1, total)) * 100) : null;
    if (el.finishKicker) el.finishKicker.textContent = scoringOn ? 'Lane complete' : 'Silent practice complete';
    if (el.finishTitle) {
      if (!scoringOn) el.finishTitle.textContent = 'Nice practice!';
      else if (percent >= 90) el.finishTitle.textContent = 'Great playing!';
      else if (percent >= 60) el.finishTitle.textContent = 'Nice playing!';
      else el.finishTitle.textContent = 'Keep going!';
    }
    if (el.finishHits) el.finishHits.textContent = scoringOn ? String(hits) : '—';
    if (el.finishMissed) el.finishMissed.textContent = scoringOn ? String(missed) : '—';
    if (el.finishPercent) el.finishPercent.textContent = scoringOn ? `${percent}%` : 'off';
    if (el.finishNote) {
      el.finishNote.textContent = scoringOn
        ? `You hit ${hits} of ${total} blocks.`
        : 'Mic scoring was off. Turn it on to see notes hit, notes missed and your score.';
    }
    if (el.finish) el.finish.hidden = false;
    const reward = recordLaneRun({
      kind: chart.kind,
      id: chart.id,
      score: scoringOn ? percent : null,
      scoringOn
    });
    if (el.finishCoins) {
      const bits = [];
      if (reward.coins > 0) bits.push(`+${reward.coins} coins`);
      if (reward.newDay) bits.push('streak day counted');
      if (!bits.length) bits.push('Daily lane coins earned');
      el.finishCoins.textContent = bits.join(' · ');
      el.finishCoins.hidden = false;
    }
    playSuccess();
    setStatus(scoringOn
      ? `Lane complete. You hit ${hits} of ${total}. Score ${percent}%.`
      : 'Silent practice complete. Mic scoring was off.');
    if (el.again && typeof el.again.focus === 'function') {
      window.setTimeout(() => { if (!disposed) el.again.focus({ preventScroll: true }); }, 40);
    }
  }

  function stopRun() {
    generation += 1;
    resetRun();
    setStatus('Stopped. Tap Start lane to try again.');
  }

  async function startRun() {
    if (disposed || busy) return;
    if (state === 'countin' || state === 'running') {
      stopRun();
      return;
    }
    generation += 1;
    const runGeneration = generation;
    resetRun();
    busy = true;
    scoringOn = el.scoring ? el.scoring.checked : true;
    paintScoringCopy();
    const useMic = scoringOn;
    paintLevel(0, useMic ? 'starting' : 'off');
    paintHearing(useMic ? 'starting mic...' : 'mic off');
    updateControls();

    if (useMic) {
      const allowed = await ensureMicIntro();
      if (disposed || runGeneration !== generation) return;
      if (!allowed) {
        busy = false;
        updateControls();
        paintLiveOff('mic off');
        setStatus('Mic is off. Tap Start lane to try again, or switch Mic scoring off.');
        return;
      }
      setStatus('Starting the microphone...');
      try {
        mic = await startMic({ fftSize: 8192 });
      } catch (error) {
        if (disposed || runGeneration !== generation) return;
        busy = false;
        updateControls();
        paintLiveOff('mic off');
        setStatus(`${micErrorMessage(error)} Switch Mic scoring off to play without the mic.`);
        return;
      }
      if (disposed || runGeneration !== generation) {
        closeMic();
        return;
      }
      noise.reset();
      noiseFloorRms = 0;
      lastLiveAt = 0;
      paintLevel(0, 'ready');
      paintHearing('listening...');
    }

    await ensureClickCtx();
    if (disposed || runGeneration !== generation) {
      closeMic();
      return;
    }

    busy = false;
    hits = 0;
    missed = 0;
    clearRunMarks();
    beatMs = 60000 / (chart.bpm * speed);
    const leadMs = 100;
    perfStart = performance.now() + leadMs;
    finishAt = perfStart + (COUNT_IN_BEATS + chart.lastBeat) * beatMs + (useMic ? HIT_LATE_MS + 360 : 520);
    events.forEach((event) => {
      event.resolved = false;
      event.hit = false;
      event.hitAt = perfStart + (COUNT_IN_BEATS + event.beat) * beatMs;
      if (event.el) event.el.classList.remove('is-hit', 'is-missed', 'is-gone');
    });
    if (el.finish) el.finish.hidden = true;
    if (clickCtx) {
      scheduleClicks();
    }
    state = 'countin';
    lastCountShown = -1;
    paintScore();
    updateControls();
    positionEvents(-COUNT_IN_BEATS);
    setStatus('Count in: 4 clicks. Watch the first block roll in.');
    rafId = window.requestAnimationFrame(frame);
    scoreTimerId = window.setInterval(scoreTick, 70);
  }

  function scheduleClicks() {
    if (!clickCtx) return;
    try {
      const audioLead = 0.1;
      const audioStart = clickCtx.currentTime + audioLead;
      const beatSeconds = beatMs / 1000;
      for (let index = 0; index < COUNT_IN_BEATS; index += 1) {
        scheduleClick(clickCtx, audioStart + index * beatSeconds, index === 0);
      }
    } catch {
      // Visual count-in still works.
    }
  }

  function onSpeedClick(event) {
    const button = event.currentTarget;
    if (isLocked()) return;
    const value = Number(button.dataset.laneSpeed);
    if (!LANE_SPEEDS.includes(value)) return;
    speed = value;
    updateControls();
    if (state === 'finished') resetRun();
    setStatus(`Speed ${speed}x · ${Math.round(chart.bpm * speed)} BPM. Four clicks count you in.`);
  }

  function onScoringChange() {
    if (isLocked()) {
      if (el.scoring) el.scoring.checked = scoringOn;
      return;
    }
    scoringOn = Boolean(el.scoring.checked);
    paintScoringCopy();
    if (state === 'finished') {
      resetRun();
    }
    paintLiveIdle();
    paintScore();
    setStatus(scoringOn
      ? 'Mic scoring is on. The mic listens when you start.'
      : 'Silent practice. No mic, no score. Four clicks count you in.');
  }

  function onStartClick() {
    // Unlock audio in the tap itself for iPhone Safari.
    primeAudio();
    if (state === 'countin' || state === 'running') stopRun();
    else startRun();
  }

  function onAgainClick() {
    primeAudio();
    startRun();
  }

  el.speedButtons.forEach((button) => button.addEventListener('click', onSpeedClick));
  el.modeButtons.forEach((button) => button.addEventListener('click', onModeClick));
  if (el.skip) el.skip.addEventListener('click', onSkipClick);
  if (el.scoring) el.scoring.addEventListener('change', onScoringChange);
  if (el.start) el.start.addEventListener('click', onStartClick);
  if (el.again) el.again.addEventListener('click', onAgainClick);

  scoringOn = el.scoring ? el.scoring.checked : true;
  paintScoringCopy();
  paintMode();
  resetRun();
  setStatus('Pick your speed. Four clicks count you in.');

  return function cleanup() {
    disposed = true;
    generation += 1;
    stopTimers();
    closeMic();
    // Keep the shared audio context alive so the next listening screen
    // on iPhone does not need another unlock tap.
    clickCtx = null;
    el.speedButtons.forEach((button) => button.removeEventListener('click', onSpeedClick));
    el.modeButtons.forEach((button) => button.removeEventListener('click', onModeClick));
    if (el.skip) el.skip.removeEventListener('click', onSkipClick);
    if (el.scoring) el.scoring.removeEventListener('change', onScoringChange);
    if (el.start) el.start.removeEventListener('click', onStartClick);
    if (el.again) el.again.removeEventListener('click', onAgainClick);
  };
}
