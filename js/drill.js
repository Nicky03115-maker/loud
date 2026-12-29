// The timed practice drill. One goal, a countdown, and one big tap button for each rep.
// Marking the lesson done happens in the lesson view, not here.

import { playSuccess } from './sound.js';
import { recordDrillWin } from './extras.js';

function esc(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function formatClock(totalSeconds) {
  const seconds = Math.max(0, Math.ceil(totalSeconds));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

export function formatDrillTime(seconds) {
  if (seconds >= 60 && seconds % 60 === 0) return `${seconds / 60} min`;
  return `${seconds} sec`;
}

export function drillMarkup(drill) {
  return `
    <div class="drill-widget" data-drill data-state="idle">
      <div class="drill-stats">
        <div class="drill-stat">
          <span class="drill-stat-label" data-drill-time-label>TIME LEFT</span>
          <strong data-drill-time>${formatClock(drill.seconds)}</strong>
        </div>
        <div class="drill-stat">
          <span class="drill-stat-label">REPS</span>
          <strong><span data-drill-count>0</span><small>/ <span data-drill-target>${drill.target}</span></small></strong>
        </div>
      </div>
      <div class="drill-meter" data-drill-meter role="progressbar" aria-label="Drill progress" aria-valuemin="0" aria-valuemax="${drill.target}" aria-valuenow="0">
        <span data-drill-fill></span>
      </div>
      <div class="drill-controls">
        <button type="button" class="btn btn-primary btn-block" data-drill-toggle>Start drill</button>
        <button type="button" class="btn btn-tap btn-block" data-drill-tap hidden>${esc(drill.tapLabel)}</button>
        <button type="button" class="btn-text drill-reset" data-drill-reset hidden>Reset drill</button>
      </div>
      <p class="drill-message" data-drill-msg role="status" aria-live="polite">Tap Start when you are ready.</p>
    </div>`;
}

export function createDrill(root, drill, options = {}) {
  const widget = root.querySelector('[data-drill]');
  const el = {
    timeLabel: widget.querySelector('[data-drill-time-label]'),
    time: widget.querySelector('[data-drill-time]'),
    count: widget.querySelector('[data-drill-count]'),
    target: widget.querySelector('[data-drill-target]'),
    meter: widget.querySelector('[data-drill-meter]'),
    fill: widget.querySelector('[data-drill-fill]'),
    toggle: widget.querySelector('[data-drill-toggle]'),
    tap: widget.querySelector('[data-drill-tap]'),
    reset: widget.querySelector('[data-drill-reset]'),
    msg: widget.querySelector('[data-drill-msg]')
  };

  const totalMs = drill.seconds * 1000;
  let status = 'idle';
  let remainingMs = totalMs;
  let count = 0;
  let endAt = 0;
  let timerId = 0;

  function stopTimer() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = 0;
    }
  }

  function paint() {
    const secondsLeft = Math.max(0, Math.ceil(remainingMs / 1000));
    const progress = drill.target > 0 ? Math.min(100, (count / drill.target) * 100) : 0;

    widget.dataset.state = status;
    el.time.textContent = formatClock(secondsLeft);
    el.timeLabel.textContent = status === 'lost' ? 'TIME UP' : status === 'won' ? 'TIME USED' : 'TIME LEFT';
    el.count.textContent = String(count);
    el.target.textContent = String(drill.target);
    el.fill.style.width = `${progress}%`;
    el.meter.setAttribute('aria-valuenow', String(Math.min(count, drill.target)));

    const labels = {
      idle: 'Start drill',
      running: 'Pause',
      paused: 'Resume',
      won: 'Go again',
      lost: 'Try again'
    };
    el.toggle.textContent = labels[status];
    el.toggle.classList.toggle('btn-primary', status !== 'running');
    el.toggle.classList.toggle('btn-ghost', status === 'running');
    el.tap.hidden = status !== 'running';
    el.reset.hidden = !(status === 'running' || status === 'paused');

    if (status === 'idle') {
      el.msg.textContent = 'Tap Start when you are ready.';
    } else if (status === 'running') {
      el.msg.textContent = 'Tap the big button after each one. Keep going!';
    } else if (status === 'paused') {
      el.msg.textContent = 'Paused. Tap Resume when you are ready.';
      el.timeLabel.textContent = 'TIME LEFT';
    } else if (status === 'won') {
      const used = Math.max(1, Math.round((totalMs - remainingMs) / 1000));
      el.msg.textContent = `Goal hit! You got ${drill.target} ${drill.unit} in ${used}s. Tick off the lesson below.`;
    } else {
      el.msg.textContent = `Time! You got ${count} of ${drill.target}. Take a breath and try again.`;
    }
  }

  function begin() {
    if (status !== 'idle' && status !== 'paused') return;
    status = 'running';
    endAt = window.performance.now() + remainingMs;
    stopTimer();
    timerId = window.setInterval(tick, 100);
    paint();
  }

  function pause() {
    if (status !== 'running') return;
    remainingMs = Math.max(0, endAt - window.performance.now());
    if (remainingMs <= 0) {
      tick();
      return;
    }
    status = 'paused';
    stopTimer();
    paint();
  }

  function reset() {
    stopTimer();
    status = 'idle';
    remainingMs = totalMs;
    count = 0;
    endAt = 0;
    paint();
  }

  function tick() {
    if (status !== 'running') return;
    remainingMs = endAt - window.performance.now();
    if (remainingMs <= 0) {
      remainingMs = 0;
      status = 'lost';
      stopTimer();
    }
    paint();
  }

  function tap() {
    if (status !== 'running') return;
    count += 1;
    if (count >= drill.target) {
      remainingMs = Math.max(0, endAt - window.performance.now());
      status = 'won';
      stopTimer();
      recordDrillWin(options.lessonId);
      playSuccess();
    }
    paint();
  }

  function onToggle() {
    if (status === 'running') pause();
    else if (status === 'won' || status === 'lost') {
      reset();
      begin();
    } else begin();
  }

  el.toggle.addEventListener('click', onToggle);
  el.tap.addEventListener('click', tap);
  el.reset.addEventListener('click', reset);
  paint();

  return {
    destroy() {
      stopTimer();
      el.toggle.removeEventListener('click', onToggle);
      el.tap.removeEventListener('click', tap);
      el.reset.removeEventListener('click', reset);
    }
  };
}
