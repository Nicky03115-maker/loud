// Practice Timer: short timed sessions that save real practice minutes.
// Uses the real clock so a locked phone or hidden tab does not stop the timer.
// No microphone is needed.

import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { showToast } from '../toast.js';
import { playTimerChime } from '../sound.js';
import { getBadges, recordPracticeFinish } from '../extras.js';
import {
  FOCUSED_BADGE_SESSIONS,
  PRACTICE_COINS,
  PRACTICE_COIN_MINUTES,
  PRACTICE_DEFAULT_MINUTES,
  PRACTICE_PRESETS,
  addPracticeSession,
  formatClock,
  formatPracticeDate,
  getPracticeSummary,
  roundSessionMinutes
} from '../practice-timer.js';

export function renderPracticeTimer(view) {
  let selected = PRACTICE_DEFAULT_MINUTES;
  let active = false;
  let running = false;
  let elapsedMs = 0;
  let runStartedAt = 0;
  let timeUp = false;
  let chimed = false;
  let clockId = 0;

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('clock')} No mic needed</span>`)}
    <div class="pt-page" data-practice-page>
      <header class="page-head pt-head">
        <p class="eyebrow">Practice Timer</p>
        <h1 class="page-title">Focus for a <span class="hero-hot">few minutes.</span></h1>
        <p class="page-lede">Pick a short timer and practice. Tap Start. The timer keeps going if your phone locks or the tab is hidden. No microphone needed.</p>
      </header>

      <section class="sheet pt-card" data-practice-timer data-practice-phase="idle" data-practice-mode="target" data-practice-selected="${PRACTICE_DEFAULT_MINUTES}" aria-labelledby="pt-card-title">
        <div class="section-head pt-card-head">
          <div>
            <p class="eyebrow" data-practice-mode-kicker>Countdown</p>
            <h2 id="pt-card-title">Your timer</h2>
          </div>
          <span class="tag tag-ghost" data-practice-state-tag>Ready</span>
        </div>

        <div class="pt-display-wrap">
          <span class="pt-display-label" data-practice-display-label>Time left</span>
          <strong class="pt-display" data-practice-display role="timer" aria-live="off">10:00</strong>
          <span class="pt-display-sub" data-practice-display-sub>10 minute session</span>
        </div>

        <div class="pt-timeup" data-practice-timeup role="status" aria-live="polite" hidden>
          <strong>Time is up!</strong>
          <span>Nice work. Extra time counts too. Tap Finish when you are done.</span>
        </div>

        <div class="pt-picks" role="group" aria-label="Pick a timer length" data-practice-picks>
          ${PRACTICE_PRESETS.map((minutes) => `
            <button type="button" class="pt-pick" data-practice-preset="${minutes}" aria-pressed="false">
              <span>${minutes}</span><small>min</small>
            </button>`).join('')}
          <button type="button" class="pt-pick pt-pick-open" data-practice-preset="open" aria-pressed="false">
            <span>Open</span><small>no target</small>
          </button>
        </div>
        <p class="fineprint pt-pick-hint" data-practice-pick-hint>Pick 5 to 20 minutes, or Open to count up with no target.</p>

        <div class="pt-actions">
          <button type="button" class="btn btn-primary btn-block pt-main" data-practice-toggle>Start</button>
          <button type="button" class="btn btn-secondary btn-block pt-finish" data-practice-finish disabled>Finish</button>
        </div>
        <p class="pt-status" data-practice-status role="status" aria-live="polite">Ready. Pick a time and tap Start.</p>
        <p class="fineprint pt-hint" data-practice-hint></p>
      </section>

      <section class="sheet pt-summary-card" aria-labelledby="pt-summary-title" data-practice-summary>
        <div class="section-head">
          <div>
            <p class="eyebrow">Your practice</p>
            <h2 id="pt-summary-title">Saved sessions</h2>
          </div>
          <span class="tag tag-ghost">On this phone</span>
        </div>

        <div class="pt-today" data-practice-today-box>
          <span class="pt-today-label">Today's total minutes</span>
          <strong><span data-practice-today-minutes>0</span><small> min</small></strong>
          <span class="pt-today-sub" data-practice-today-sub>No sessions saved today yet.</span>
        </div>

        <div class="pt-history-block">
          <p class="eyebrow">Last 5 sessions</p>
          <ol class="pt-history" data-practice-history></ol>
          <p class="pt-empty" data-practice-history-empty>No sessions saved yet. Finish one to see it here.</p>
        </div>

        <p class="fineprint">Sessions save on this phone. A session under 1 minute is not saved. The first saved session of ${PRACTICE_COIN_MINUTES} minutes or more each day gives ${PRACTICE_COINS} coins. Save ${FOCUSED_BADGE_SESSIONS} sessions to unlock the Focused badge.</p>
      </section>
    </div>`;

  const card = view.querySelector('[data-practice-timer]');
  const displayEl = view.querySelector('[data-practice-display]');
  const displayLabelEl = view.querySelector('[data-practice-display-label]');
  const displaySubEl = view.querySelector('[data-practice-display-sub]');
  const timeupEl = view.querySelector('[data-practice-timeup]');
  const stateTagEl = view.querySelector('[data-practice-state-tag]');
  const modeKickerEl = view.querySelector('[data-practice-mode-kicker]');
  const picksEl = view.querySelector('[data-practice-picks]');
  const picks = Array.from(view.querySelectorAll('[data-practice-preset]'));
  const toggleBtn = view.querySelector('[data-practice-toggle]');
  const finishBtn = view.querySelector('[data-practice-finish]');
  const statusEl = view.querySelector('[data-practice-status]');
  const hintEl = view.querySelector('[data-practice-hint]');
  const todayEl = view.querySelector('[data-practice-today-minutes]');
  const todaySubEl = view.querySelector('[data-practice-today-sub]');
  const historyEl = view.querySelector('[data-practice-history]');
  const historyEmptyEl = view.querySelector('[data-practice-history-empty]');

  function isOpen() {
    return selected === 'open';
  }

  function targetMs() {
    return isOpen() ? 0 : Number(selected) * 60000;
  }

  function updateHint() {
    hintEl.textContent = store.getSoundOn()
      ? 'A soft chime plays when time is up. Locking your phone does not stop the timer.'
      : 'Sound is off in Me. The timer still works, but the time-up chime stays quiet.';
  }

  function renderSummary() {
    const summary = getPracticeSummary(new Date());
    todayEl.textContent = String(summary.todayMinutes);
    todaySubEl.textContent = summary.todaySessions > 0
      ? `${summary.todaySessions} ${summary.todaySessions === 1 ? 'session' : 'sessions'} saved today.`
      : 'No sessions saved today yet.';

    if (!summary.recent.length) {
      historyEl.hidden = true;
      historyEl.innerHTML = '';
      historyEmptyEl.hidden = false;
      return;
    }
    historyEl.hidden = false;
    historyEmptyEl.hidden = true;
    historyEl.innerHTML = summary.recent.map((entry) => {
      const isToday = entry.date === summary.todayKey;
      const label = formatPracticeDate(entry.date);
      return `
        <li class="pt-history-row" data-practice-session data-date="${esc(entry.date)}" data-minutes="${entry.minutes}">
          <time class="pt-history-date" datetime="${esc(entry.date)}" data-practice-session-date="${esc(entry.date)}">${esc(label)}${isToday ? '<span class="pt-history-tag">Today</span>' : ''}</time>
          <strong class="pt-history-min" data-practice-session-minutes>${entry.minutes}<small> min</small></strong>
        </li>`;
    }).join('');
  }

  function paintButtons() {
    const label = !active ? 'Start' : running ? 'Pause' : 'Resume';
    toggleBtn.textContent = label;
    toggleBtn.setAttribute('aria-label', `${label} practice timer`);
    toggleBtn.setAttribute('aria-pressed', active && running ? 'true' : 'false');
    finishBtn.disabled = !active;
    finishBtn.setAttribute('aria-disabled', active ? 'false' : 'true');
    picks.forEach((button) => {
      const on = button.dataset.practicePreset === String(selected);
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
      button.disabled = active;
    });
  }

  function paintClock(total = elapsedMs) {
    const open = isOpen();
    const pausedNow = active && !running;
    let ms;
    let ceil = false;
    let label;
    let sub;

    if (open) {
      ms = total;
      if (!active) {
        label = 'Open timer';
        sub = 'Counts up until you tap Finish. No target.';
      } else if (pausedNow) {
        label = 'Paused';
        sub = 'Tap Resume to keep going.';
      } else {
        label = 'Open timer';
        sub = 'Counts up. Tap Finish when you are done.';
      }
    } else if (timeUp) {
      ms = total;
      label = 'Total time';
      sub = running ? 'Extra time counts. Tap Finish when you are done.' : 'Paused. Tap Resume for extra time, or Finish to save.';
    } else if (pausedNow) {
      ms = Math.max(0, targetMs() - elapsedMs);
      ceil = true;
      label = 'Paused';
      sub = 'Tap Resume to keep going.';
    } else if (!active) {
      ms = targetMs();
      ceil = true;
      label = 'Time left';
      sub = `${selected} minute session`;
    } else {
      ms = Math.max(0, targetMs() - total);
      ceil = true;
      label = 'Time left';
      sub = 'Stay with it. Tap Pause if you need a break.';
    }

    const text = formatClock(ms, ceil);
    displayEl.textContent = text;
    displayEl.setAttribute('aria-label', `${Math.floor(Math.max(0, ms) / 60000)} minutes and ${Math.floor((Math.max(0, ms) % 60000) / 1000)} seconds`);
    displayLabelEl.textContent = label;
    displaySubEl.textContent = sub;

    const phase = !active ? 'idle' : timeUp ? 'up' : running ? 'running' : 'paused';
    card.dataset.practicePhase = phase;
    card.dataset.practiceMode = open ? 'open' : 'target';
    card.dataset.practiceSelected = String(selected);
    card.classList.toggle('is-running', phase === 'running');
    card.classList.toggle('is-paused', phase === 'paused');
    card.classList.toggle('is-up', phase === 'up');
    stateTagEl.textContent = phase === 'idle' ? 'Ready' : phase === 'running' ? 'Running' : phase === 'paused' ? 'Paused' : 'Time is up';
    modeKickerEl.textContent = open ? 'Open timer' : 'Countdown';
    timeupEl.hidden = !(active && timeUp);
  }

  function stopClock() {
    if (clockId) {
      window.clearInterval(clockId);
      clockId = 0;
    }
  }

  function startClock() {
    stopClock();
    clockId = window.setInterval(tick, 250);
  }

  function markTimeUp() {
    timeUp = true;
    if (!chimed) {
      chimed = true;
      if (store.getSoundOn()) playTimerChime();
    }
  }

  function tick() {
    if (!active || !running) return;
    const total = elapsedMs + Math.max(0, Date.now() - runStartedAt);
    if (!isOpen() && !timeUp && total >= targetMs()) {
      markTimeUp();
      statusEl.textContent = 'Time is up! Extra time counts too. Tap Finish when you are done.';
    }
    paintClock(total);
  }

  function startSession() {
    if (active) return;
    active = true;
    running = true;
    elapsedMs = 0;
    runStartedAt = Date.now();
    timeUp = false;
    chimed = false;
    paintButtons();
    paintClock(0);
    statusEl.textContent = 'Timer running. Stay with it.';
    startClock();
    tick();
  }

  function pauseSession() {
    if (!active || !running) return;
    const total = elapsedMs + Math.max(0, Date.now() - runStartedAt);
    elapsedMs = total;
    runStartedAt = 0;
    running = false;
    stopClock();
    if (!isOpen() && !timeUp && total >= targetMs()) {
      markTimeUp();
      statusEl.textContent = 'Time is up! Extra time counts too. Tap Finish when you are done.';
    } else {
      statusEl.textContent = timeUp
        ? 'Paused. Tap Resume for extra time, or Finish to save.'
        : 'Paused. Tap Resume to keep going.';
    }
    paintButtons();
    paintClock(elapsedMs);
  }

  function resumeSession() {
    if (!active || running) return;
    running = true;
    runStartedAt = Date.now();
    paintButtons();
    paintClock(elapsedMs);
    statusEl.textContent = timeUp
      ? 'Time is up! Extra time counts too. Tap Finish when you are done.'
      : 'Timer running. Stay with it.';
    startClock();
  }

  function finishSession() {
    if (!active) return;
    const nowMs = Date.now();
    const now = new Date(nowMs);
    const total = elapsedMs + (running ? Math.max(0, nowMs - runStartedAt) : 0);
    stopClock();
    active = false;
    running = false;
    runStartedAt = 0;
    elapsedMs = 0;

    const minutes = roundSessionMinutes(total);
    if (minutes < 1) {
      statusEl.textContent = 'Session was under 1 minute, so it was not saved. Try a full minute next time.';
      showToast('Session under 1 minute. Not saved.', 'info');
    } else {
      const badgeBefore = getBadges().find((badge) => badge.id === 'focused');
      const savedResult = addPracticeSession(minutes, now);
      let coinResult = null;
      if (savedResult.saved && total >= PRACTICE_COIN_MINUTES * 60000) {
        coinResult = recordPracticeFinish(minutes, now);
      }
      const badgeAfter = getBadges().find((badge) => badge.id === 'focused');
      const unlockedNow = Boolean(!badgeBefore?.unlocked && badgeAfter?.unlocked);
      const bits = [];
      const toastBits = [];

      if (!savedResult.saved) {
        bits.push('This browser did not let the app save the session.');
        toastBits.push('Could not save this session.');
      } else {
        bits.push(`Saved: ${minutes} ${minutes === 1 ? 'minute' : 'minutes'}.`);
        toastBits.push(`Saved ${minutes} ${minutes === 1 ? 'minute' : 'minutes'}.`);
        if (coinResult && coinResult.practiceCoins > 0) {
          bits.push(`+${coinResult.practiceCoins} coins for your first ${PRACTICE_COIN_MINUTES}-minute session today.`);
          toastBits.push(`+${coinResult.practiceCoins} coins.`);
        } else if (coinResult && minutes >= PRACTICE_COIN_MINUTES) {
          bits.push(`Today's ${PRACTICE_COIN_MINUTES}-minute practice coins are already saved.`);
        }
        if (unlockedNow) {
          bits.push('Focused badge unlocked!');
          toastBits.push('Focused badge unlocked!');
        }
      }

      statusEl.textContent = bits.join(' ');
      showToast(toastBits.join(' '), savedResult.saved ? 'ok' : 'info');
      renderSummary();
    }

    timeUp = false;
    chimed = false;
    paintButtons();
    paintClock(0);
  }

  function onToggle() {
    if (!active) startSession();
    else if (running) pauseSession();
    else resumeSession();
  }

  function onFinish() {
    if (!active) return;
    finishSession();
  }

  function onPick(event) {
    const button = event.target && event.target.closest ? event.target.closest('[data-practice-preset]') : null;
    if (!button || !picksEl.contains(button) || active) return;
    const raw = button.dataset.practicePreset;
    selected = raw === 'open' ? 'open' : Number(raw);
    paintButtons();
    paintClock(0);
    statusEl.textContent = isOpen() ? 'Ready. Open timer counts up.' : `Ready. ${selected} minute timer.`;
  }

  function onVisibility() {
    if (document.visibilityState === 'visible' && active && running) tick();
  }

  function onVisible() {
    if (active && running) tick();
  }

  toggleBtn.addEventListener('click', onToggle);
  finishBtn.addEventListener('click', onFinish);
  picksEl.addEventListener('click', onPick);
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('focus', onVisible);
  window.addEventListener('pageshow', onVisible);

  updateHint();
  renderSummary();
  paintButtons();
  paintClock(0);

  return () => {
    stopClock();
    toggleBtn.removeEventListener('click', onToggle);
    finishBtn.removeEventListener('click', onFinish);
    picksEl.removeEventListener('click', onPick);
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('focus', onVisible);
    window.removeEventListener('pageshow', onVisible);
  };
}
