// Tap tempo: tap the button in time with a song. The app averages the gaps and
// sets the metronome BPM right away, without stopping a click that is playing.
// Two taps show an estimate. Four taps settle the tempo and start or update the click.

const MIN_BPM = 40;
const MAX_BPM = 220;
const GAP_RESET_MS = 3000;
const SETTLE_TAPS = 4;
const KEEP_TAPS = 8;
const DEFAULT_STATUS = 'Tap in time with the song.';

function clampBpm(value) {
  return Math.min(MAX_BPM, Math.max(MIN_BPM, Math.round(value)));
}

export function setupTapTempo(scope, options = {}) {
  const root = scope && scope.querySelector ? scope.querySelector('[data-tap-tempo]') : null;
  if (!root) return () => {};
  const pad = root.querySelector('[data-tap-pad]');
  const statusEl = root.querySelector('[data-tap-status]');
  const resetBtn = root.querySelector('[data-tap-reset]');
  if (!pad || !statusEl) return () => {};

  let taps = [];
  let resetTimer = 0;

  function clearResetTimer() {
    if (resetTimer) {
      window.clearTimeout(resetTimer);
      resetTimer = 0;
    }
  }

  function armReset() {
    clearResetTimer();
    resetTimer = window.setTimeout(() => {
      resetTimer = 0;
      taps = [];
      statusEl.textContent = DEFAULT_STATUS;
    }, GAP_RESET_MS);
  }

  function reset(message) {
    clearResetTimer();
    taps = [];
    statusEl.textContent = message || DEFAULT_STATUS;
  }

  function moreTapsText(remaining) {
    return `Tap ${remaining} more ${remaining === 1 ? 'time' : 'times'}`;
  }

  function tap() {
    const now = performance.now();
    if (taps.length && now - taps[taps.length - 1] > GAP_RESET_MS) taps = [];
    clearResetTimer();
    taps.push(now);
    if (taps.length > KEEP_TAPS) taps.shift();
    const count = taps.length;

    if (count < 2) {
      statusEl.textContent = moreTapsText(SETTLE_TAPS - count);
      armReset();
      return;
    }

    const intervals = [];
    for (let i = 1; i < taps.length; i += 1) intervals.push(taps[i] - taps[i - 1]);
    const average = intervals.reduce((sum, value) => sum + value, 0) / intervals.length;
    const raw = 60000 / average;
    if (!Number.isFinite(raw) || average <= 0) {
      taps = [];
      statusEl.textContent = DEFAULT_STATUS;
      armReset();
      return;
    }

    const bpm = clampBpm(raw);
    if (typeof options.onBpm === 'function') options.onBpm(bpm);

    if (count < SETTLE_TAPS) {
      statusEl.textContent = moreTapsText(SETTLE_TAPS - count);
    } else {
      statusEl.textContent = `Set to ${bpm} BPM`;
      if (typeof options.onSettled === 'function') options.onSettled(bpm);
    }
    armReset();
  }

  function onReset() {
    reset('Taps cleared. Tap 3 times.');
  }

  pad.addEventListener('click', tap);
  if (resetBtn) resetBtn.addEventListener('click', onReset);
  reset();

  return () => {
    clearResetTimer();
    pad.removeEventListener('click', tap);
    if (resetBtn) resetBtn.removeEventListener('click', onReset);
  };
}
