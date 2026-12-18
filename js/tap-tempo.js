// Tap tempo: tap the button in time with a song. The app averages the gaps and
// sets the metronome BPM right away, without stopping a click that is playing.

const MIN_BPM = 40;
const MAX_BPM = 220;
const GAP_RESET_MS = 2200;
const KEEP_TAPS = 8;

export function setupTapTempo(scope, options = {}) {
  const root = scope && scope.querySelector ? scope.querySelector('[data-tap-tempo]') : null;
  if (!root) return () => {};
  const pad = root.querySelector('[data-tap-pad]');
  const numEl = root.querySelector('[data-tap-num]');
  const countEl = root.querySelector('[data-tap-count]');
  const statusEl = root.querySelector('[data-tap-status]');
  const resetBtn = root.querySelector('[data-tap-reset]');
  if (!pad || !numEl || !statusEl) return () => {};

  let taps = [];
  let bpm = 0;

  function paint() {
    const count = taps.length;
    if (countEl) countEl.textContent = count ? `${count} ${count === 1 ? 'tap' : 'taps'}` : 'No taps yet';
    numEl.textContent = bpm ? String(bpm) : '--';
  }

  function reset(message) {
    taps = [];
    bpm = 0;
    if (statusEl) statusEl.textContent = message || 'Tap the button in time with the song. Tap 3 or 4 times.';
    paint();
  }

  function tap() {
    const now = performance.now();
    if (taps.length && now - taps[taps.length - 1] > GAP_RESET_MS) taps = [];
    taps.push(now);
    if (taps.length > KEEP_TAPS) taps.shift();
    if (taps.length < 2) {
      bpm = 0;
      if (statusEl) statusEl.textContent = 'Tap again when you hear the next beat.';
      paint();
      return;
    }
    const intervals = [];
    for (let i = 1; i < taps.length; i += 1) intervals.push(taps[i] - taps[i - 1]);
    const average = intervals.reduce((sum, value) => sum + value, 0) / intervals.length;
    const raw = 60000 / average;
    if (!Number.isFinite(raw) || raw < MIN_BPM) {
      bpm = 0;
      if (statusEl) statusEl.textContent = 'Too slow. Tap a little faster.';
      paint();
      return;
    }
    if (raw > MAX_BPM) {
      bpm = 0;
      if (statusEl) statusEl.textContent = 'Too fast. Tap a little slower.';
      paint();
      return;
    }
    bpm = Math.round(raw);
    if (typeof options.onBpm === 'function') options.onBpm(bpm);
    if (statusEl) statusEl.textContent = `Metronome set to ${bpm} BPM. Tap more to keep it steady.`;
    paint();
  }

  function onReset() {
    reset('Taps cleared. Tap 3 or 4 times to set the tempo.');
  }

  pad.addEventListener('click', tap);
  if (resetBtn) resetBtn.addEventListener('click', onReset);
  reset();

  return () => {
    pad.removeEventListener('click', tap);
    if (resetBtn) resetBtn.removeEventListener('click', onReset);
  };
}
