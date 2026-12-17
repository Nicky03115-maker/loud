// Tap tempo: tap the pad in time with a song. The app averages the gaps and
// sends the beats per minute straight to the metronome.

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
  const sendBtn = root.querySelector('[data-tap-send]');
  const resetBtn = root.querySelector('[data-tap-reset]');
  if (!pad || !numEl || !statusEl || !sendBtn) return () => {};

  let taps = [];
  let bpm = 0;

  function paint() {
    const count = taps.length;
    if (countEl) countEl.textContent = count ? `${count} ${count === 1 ? 'tap' : 'taps'}` : 'No taps yet';
    if (bpm) {
      numEl.textContent = String(bpm);
      sendBtn.disabled = false;
      if (sendBtn.dataset.baseLabel) sendBtn.textContent = `Send ${bpm} BPM to Metronome`;
    } else {
      numEl.textContent = '--';
      sendBtn.disabled = true;
      if (sendBtn.dataset.baseLabel) sendBtn.textContent = sendBtn.dataset.baseLabel;
    }
  }

  function reset(message) {
    taps = [];
    bpm = 0;
    if (statusEl) statusEl.textContent = message || 'Tap the pad in time with the song. Tap 3 or 4 times.';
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
    if (statusEl) statusEl.textContent = `Got it: ${bpm} beats per minute. Tap more to make it steadier.`;
    paint();
  }

  function send() {
    if (!bpm) return;
    const value = bpm;
    if (typeof options.onSend === 'function') options.onSend(value);
    if (statusEl) statusEl.textContent = `Metronome is now ${value} BPM. Tap Start click to play along.`;
    sendBtn.textContent = `Sent ${value} BPM`;
    const metro = scope.querySelector('.metro-card');
    if (metro && typeof metro.scrollIntoView === 'function') {
      const reduce = typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      metro.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function onReset() {
    reset();
  }

  pad.addEventListener('click', tap);
  sendBtn.addEventListener('click', send);
  if (resetBtn) resetBtn.addEventListener('click', onReset);
  if (sendBtn && !sendBtn.dataset.baseLabel) sendBtn.dataset.baseLabel = sendBtn.textContent;
  reset();

  return () => {
    pad.removeEventListener('click', tap);
    sendBtn.removeEventListener('click', send);
    if (resetBtn) resetBtn.removeEventListener('click', onReset);
  };
}
