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

// Metronome tap tempo for feature 270. It times each tap against the one before it,
// averages the last 4 to 8 taps, shows the BPM it found and the tap count, clamps to
// the metronome range, stops counting after 3 seconds, ignores an old first tap, and
// keeps the last steady BPM when taps are wildly uneven. It never starts the click
// and writes nothing itself; the metronome saves through loud.metronome.v1.
export function setupMetronomeTapTempo(scope, options = {}) {
  const root = scope && scope.querySelector ? scope.querySelector('[data-tap-tempo]') : null;
  if (!root) return () => {};
  const pad = root.querySelector('[data-tap-pad]');
  const bpmEl = root.querySelector('[data-tap-bpm]');
  const countEl = root.querySelector('[data-tap-count]');
  const statusEl = root.querySelector('[data-tap-status]');
  const resetBtn = root.querySelector('[data-tap-reset]');
  if (!pad || !statusEl) return () => {};

  const UNEVEN_SPREAD = 0.42;
  const UNEVEN_STEADY_DEVIATION = 0.55;
  let taps = [];
  let timer = 0;
  let settledBpm = null;
  let sessionStartBpm = null;
  let shownBpm = null;

  function currentBpm() {
    if (typeof options.getBpm === 'function') {
      const value = Number(options.getBpm());
      if (Number.isFinite(value)) return clampBpm(value);
    }
    const fallback = Number(options.initialBpm);
    return Number.isFinite(fallback) ? clampBpm(fallback) : 100;
  }

  function clearTimer() {
    if (timer) {
      window.clearTimeout(timer);
      timer = 0;
    }
  }

  function paintReadout(value) {
    shownBpm = value === null || value === undefined ? null : clampBpm(value);
    if (bpmEl) bpmEl.textContent = shownBpm === null ? '--' : String(shownBpm);
  }

  function paintCount(count) {
    if (countEl) countEl.textContent = `${count} ${count === 1 ? 'tap' : 'taps'} counted`;
  }

  function setStatus(text) {
    statusEl.textContent = text;
  }

  function applyBpm(value) {
    if (typeof options.onBpm === 'function') options.onBpm(value);
  }

  function armTimer() {
    clearTimer();
    timer = window.setTimeout(() => {
      timer = 0;
      taps = [];
      settledBpm = null;
      sessionStartBpm = null;
      const held = currentBpm();
      if (shownBpm !== null) paintReadout(held);
      setStatus(`Stopped counting. Kept ${held} BPM.`);
    }, GAP_RESET_MS);
  }

  function resetTaps(statusText = 'Taps cleared. Tap in time with the song.') {
    clearTimer();
    taps = [];
    settledBpm = null;
    sessionStartBpm = null;
    paintReadout(null);
    paintCount(0);
    setStatus(statusText);
  }

  function tap() {
    const now = performance.now();
    if (taps.length && now - taps[taps.length - 1] > GAP_RESET_MS) {
      taps = [];
      settledBpm = null;
      sessionStartBpm = null;
    }
    clearTimer();
    if (!taps.length) {
      sessionStartBpm = currentBpm();
      settledBpm = null;
    }
    taps.push(now);
    if (taps.length > KEEP_TAPS) taps.shift();
    const count = taps.length;
    paintCount(count);
    if (count === 1) {
      setStatus('Keep tapping to find the tempo.');
      armTimer();
      return;
    }

    const intervals = [];
    for (let i = 1; i < taps.length; i += 1) intervals.push(taps[i] - taps[i - 1]);
    const average = intervals.reduce((sum, value) => sum + value, 0) / intervals.length;
    if (!Number.isFinite(average) || average <= 0) {
      taps = [now];
      paintCount(1);
      setStatus('Keep tapping to find the tempo.');
      armTimer();
      return;
    }

    const minGap = Math.min(...intervals);
    const maxGap = Math.max(...intervals);
    const spread = (maxGap - minGap) / average;
    let uneven = intervals.length >= 2 && spread > UNEVEN_SPREAD;
    if (!uneven && settledBpm !== null) {
      const steadyGap = 60000 / settledBpm;
      const latestGap = intervals[intervals.length - 1];
      if (Math.abs(latestGap - steadyGap) / steadyGap > UNEVEN_STEADY_DEVIATION) uneven = true;
    }

    if (uneven) {
      const held = settledBpm !== null
        ? settledBpm
        : sessionStartBpm !== null ? sessionStartBpm : currentBpm();
      if (currentBpm() !== held) applyBpm(held);
      paintReadout(held);
      setStatus(`Uneven taps. Kept ${held} BPM.`);
      armTimer();
      return;
    }

    const bpm = clampBpm(60000 / average);
    paintReadout(bpm);
    applyBpm(bpm);
    if (count >= SETTLE_TAPS) {
      settledBpm = bpm;
      setStatus(`Set to ${bpm} BPM`);
      if (typeof options.onSettled === 'function') options.onSettled(bpm);
    } else {
      setStatus(`Finding tempo: ${bpm} BPM.`);
    }
    armTimer();
  }

  function onReset() {
    resetTaps();
  }

  pad.addEventListener('click', tap);
  if (resetBtn) resetBtn.addEventListener('click', onReset);
  resetTaps('Tap in time with the song.');

  return () => {
    clearTimer();
    pad.removeEventListener('click', tap);
    if (resetBtn) resetBtn.removeEventListener('click', onReset);
  };
}
