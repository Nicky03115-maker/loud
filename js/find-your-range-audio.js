// Find your range audio: shared tuner reference tone, shared pitch detection,
// shared pitch tracker, saved calibration and saved in-tune range. No storage.

import { startMic } from './mic.js';
import { detectPitch, createPitchTracker } from './tuner-engine.js';
import { createReferenceNotes } from './tuner.js';
import { store } from './store.js';
import { FIND_YOUR_RANGE_TONE_MS, judgeRangePitch } from './find-your-range.js';

const PITCH_OPTIONS = { minFreq: 65, maxFreq: 800, minRms: 0.006 };
const DETECT_EVERY_MS = 80;
const HOLD_MS = 650;
const SAMPLE_SIZE = 4096;

export function createRangeAudio(root, notes) {
  const toneHostEl = root.querySelector('[data-fyr-tone-host]');
  const toneButtons = Object.fromEntries(notes.map((item) => [item.note, root.querySelector(`[data-reference-note="${item.note}"]`)]));
  const tonePlayer = createReferenceNotes(toneHostEl);
  const tracker = createPitchTracker({ strings: notes });

  let toneButton = null;
  let toneTimer = 0;
  let mic = null;
  let rafId = 0;
  let lastDetectAt = 0;
  let holdSince = 0;
  let holdCents = 0;
  let token = 0;
  let destroyed = false;

  function stopLoop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastDetectAt = 0;
  }

  function stopTone() {
    if (toneTimer) {
      window.clearTimeout(toneTimer);
      toneTimer = 0;
    }
    const button = toneButton;
    toneButton = null;
    if (!button) return;
    if (button.getAttribute('aria-pressed') === 'true') {
      try { button.click(); } catch { /* already stopped */ }
    }
  }

  function closeMic() {
    stopLoop();
    if (!mic) return;
    const old = mic;
    mic = null;
    try { old.close(); } catch { /* already stopped */ }
  }

  function cancel() {
    token += 1;
    stopTone();
    closeMic();
    holdSince = 0;
    holdCents = 0;
  }

  function play(note, onEnd) {
    if (destroyed) return false;
    stopTone();
    const button = toneButtons[note.note];
    if (button) button.click();
    if (!button || button.getAttribute('aria-pressed') !== 'true') return false;
    toneButton = button;
    toneTimer = window.setTimeout(() => {
      if (destroyed || toneButton !== button) return;
      toneTimer = 0;
      stopTone();
      onEnd();
    }, FIND_YOUR_RANGE_TONE_MS);
    return true;
  }

  function loop(myToken, note, onResult, now) {
    rafId = 0;
    if (destroyed || myToken !== token || !mic) return;
    rafId = window.requestAnimationFrame((time) => loop(myToken, note, onResult, time));
    if (now - lastDetectAt < DETECT_EVERY_MS) return;
    lastDetectAt = now;
    const pitch = detectPitch(mic.read(), mic.sampleRate, PITCH_OPTIONS);
    const snap = tracker.update(
      pitch,
      now,
      store.getTunerOffset(note.calibrationString),
      store.getTunerInTuneRange()
    );
    if (!snap.locked || snap.wrong) {
      holdSince = 0;
      holdCents = 0;
      return;
    }
    const cents = Math.round(snap.cents);
    if (!holdSince || Math.abs(cents - holdCents) > 12) holdSince = now;
    holdCents = cents;
    if (now - holdSince >= HOLD_MS) {
      token += 1;
      closeMic();
      holdSince = 0;
      holdCents = 0;
      onResult(judgeRangePitch(snap));
    }
  }

  async function listen(note, onResult) {
    cancel();
    const myToken = ++token;
    const opened = await startMic({ fftSize: SAMPLE_SIZE });
    if (destroyed || myToken !== token) {
      try { opened.close(); } catch { /* already stopped */ }
      return false;
    }
    mic = opened;
    tracker.setTarget(note.number);
    tracker.reset();
    lastDetectAt = 0;
    holdSince = 0;
    holdCents = 0;
    rafId = window.requestAnimationFrame((time) => loop(myToken, note, onResult, time));
    return true;
  }

  function destroy() {
    destroyed = true;
    cancel();
    tracker.reset();
    tonePlayer.destroy();
  }

  return { play, listen, cancel, destroy };
}
