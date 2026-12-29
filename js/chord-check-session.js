// Shared mic and pitch detection session for the Chord check page and the
// song page chord check. Uses the tuner detectPitch, in-tune range and offset.
// Reads settings only. Every result stays in memory, with zero storage writes.

import { store } from './store.js';
import { startMic, micErrorMessage } from './mic.js';
import { detectPitch, frequencyToNote } from './tuner-engine.js';
import {
  expectedForString,
  judgeChordCheck,
  summarizeChordCheck,
  chordCheckChordVerdict,
  summarizeChordCheckChords,
  CHORD_CHECK_STRING_LABELS
} from './chord-check.js';

const DETECT_EVERY_MS = 70;
const STABLE_FRAMES = 3;
const RESULT_HOLD_MS = 650;
const SKIP_HOLD_MS = 260;
const SAMPLE_SIZE = 4096;

// One plain line when the mic is not allowed, plus the existing messages for
// missing or busy microphones.
export function chordCheckMicMessage(error) {
  const name = error && error.name ? error.name : '';
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') {
    return 'The mic is needed to check chords. Allow the microphone in your browser settings, then try again.';
  }
  return micErrorMessage(error);
}

export function createChordCheckSession(options = {}) {
  const mode = options.mode === 'song' ? 'song' : 'single';
  const isSong = mode === 'song';
  const steps = isSong && Array.isArray(options.steps) ? options.steps : [];
  const getShape = typeof options.getShape === 'function' ? options.getShape : () => null;
  const onPhase = typeof options.onPhase === 'function' ? options.onPhase : () => {};
  const onMic = typeof options.onMic === 'function' ? options.onMic : () => {};
  const onStatus = typeof options.onStatus === 'function' ? options.onStatus : () => {};
  const onStep = typeof options.onStep === 'function' ? options.onStep : () => {};
  const onResult = typeof options.onResult === 'function' ? options.onResult : () => {};
  const onClearResult = typeof options.onClearResult === 'function' ? options.onClearResult : () => {};
  const onSummary = typeof options.onSummary === 'function' ? options.onSummary : () => {};
  const onClearSummary = typeof options.onClearSummary === 'function' ? options.onClearSummary : () => {};
  const onReset = typeof options.onReset === 'function' ? options.onReset : () => {};
  const onChordDone = typeof options.onChordDone === 'function' ? options.onChordDone : () => {};
  const onControls = typeof options.onControls === 'function' ? options.onControls : () => {};

  let phase = 'idle';
  let mic = null;
  let starting = false;
  let destroyed = false;
  let sessionToken = 0;
  let rafId = 0;
  let advanceTimer = 0;
  let advancing = false;
  let lastDetectAt = 0;
  let stable = { midi: null, cents: 0, count: 0 };
  let results = [];
  let currentIndex = 0;
  let chordIndex = 0;
  const chordResults = [];

  function shapeForCurrent() {
    if (isSong) {
      const step = steps[chordIndex];
      return step ? step.shape : null;
    }
    return getShape();
  }

  function currentChordName() {
    if (!isSong) return '';
    const step = steps[chordIndex];
    return step ? step.name : '';
  }

  function stepInfo() {
    const expected = expectedForString(shapeForCurrent(), currentIndex);
    if (isSong) {
      const step = steps[chordIndex] || null;
      return {
        mode,
        chordIndex,
        chordCount: steps.length,
        chordName: step ? step.name : '',
        chord: step ? step.chord || null : null,
        shape: step ? step.shape || null : null,
        shapeIndex: step ? step.shapeIndex : 0,
        savedShapeId: step ? step.savedShapeId || '' : '',
        stringIndex: currentIndex,
        expected,
        stepLabel: `${chordIndex + 1} of ${steps.length}: ${step ? step.name : ''}`
      };
    }
    return {
      mode,
      chordIndex: 0,
      chordCount: 1,
      chordName: '',
      stringIndex: currentIndex,
      expected,
      stepLabel: `String ${currentIndex + 1} of 6`
    };
  }

  function setPhase(next) {
    phase = next;
    onPhase(next);
  }

  function setMic(label) {
    onMic(label);
  }

  function setStatus(text) {
    onStatus(text || '');
  }

  function resetStable() {
    stable = { midi: null, cents: 0, count: 0 };
  }

  function stopLoop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastDetectAt = 0;
  }

  function clearAdvanceTimer() {
    if (advanceTimer) {
      window.clearTimeout(advanceTimer);
      advanceTimer = 0;
    }
  }

  function closeMic() {
    if (mic) {
      const old = mic;
      mic = null;
      try { old.close(); } catch { /* already stopped */ }
    }
    setMic('MIC OFF');
  }

  function stopTimersAndLoop() {
    clearAdvanceTimer();
    advancing = false;
    stopLoop();
    resetStable();
  }

  function resetCurrentChord() {
    stopTimersAndLoop();
    results = [];
    currentIndex = 0;
    if (isSong) chordResults[chordIndex] = undefined;
  }

  function resetAllProgress() {
    stopTimersAndLoop();
    results = [];
    currentIndex = 0;
    chordIndex = 0;
    chordResults.length = 0;
  }

  function finalizeCurrentChord() {
    const step = steps[chordIndex] || null;
    const status = chordCheckChordVerdict(results, shapeForCurrent());
    const entry = {
      chordIndex,
      name: step ? step.name : '',
      status,
      results: results.slice(),
      shape: step ? step.shape || null : null
    };
    chordResults[chordIndex] = entry;
    onChordDone(entry);
    return entry;
  }

  // Stops the mic and listening. Keeps a finished summary on Done or a hidden tab.
  function stopSession({ keepSummary = false } = {}) {
    const wasSummary = phase === 'summary' || phase === 'done';
    sessionToken += 1;
    starting = false;
    resetAllProgress();
    closeMic();
    if (keepSummary && wasSummary) {
      setPhase('done');
      onControls();
      setStatus(isSong
        ? 'Mic is off. Tap Try again to check these chords.'
        : 'Mic is off. Tap Try again to check this chord.');
      return;
    }
    setPhase('idle');
    onReset();
    onControls();
    setStatus(isSong
      ? 'Mic is off. Tap Start to check these chords.'
      : 'Mic is off. Pick a chord and press Start.');
  }

  function startLoop() {
    stopLoop();
    const mine = sessionToken;
    const tick = () => {
      if (destroyed || mine !== sessionToken || phase !== 'listening' || !mic) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(tick);
      const now = performance.now();
      if (now - lastDetectAt < DETECT_EVERY_MS) return;
      lastDetectAt = now;

      const expected = expectedForString(shapeForCurrent(), currentIndex);
      if (!expected || expected.muted) {
        resetStable();
        return;
      }
      const pitch = detectPitch(mic.read(), mic.sampleRate);
      if (!pitch) {
        resetStable();
        return;
      }
      const heard = frequencyToNote(pitch.frequency);
      if (stable.midi === heard.midi && Math.abs(stable.cents - heard.cents) <= 45) {
        stable.count += 1;
      } else {
        stable.midi = heard.midi;
        stable.cents = heard.cents;
        stable.count = 1;
      }
      if (stable.count < STABLE_FRAMES) return;

      const verdict = judgeChordCheck({
        expected,
        frequency: pitch.frequency,
        leewayCents: store.getTunerInTuneRange(),
        centsOffset: store.getTunerOffset(expected.stringNumber)
      });
      if (!verdict) return;
      finishString(verdict.verdict, verdict.text, verdict.heard);
    };
    rafId = window.requestAnimationFrame(tick);
  }

  function beginListening({ resetAllChords = false } = {}) {
    if (!mic || destroyed) return;
    clearAdvanceTimer();
    if (resetAllChords) resetAllProgress();
    else resetCurrentChord();
    setPhase('listening');
    onClearResult();
    onClearSummary();
    setMic('MIC ON');
    onStep(stepInfo());
    onControls();
    setStatus('Listening. Play the string and hold it for a moment.');
    startLoop();
  }

  function nextString() {
    advancing = false;
    clearAdvanceTimer();
    if (destroyed || phase !== 'listening') return;
    if (currentIndex >= 5) {
      showSummary();
      return;
    }
    currentIndex += 1;
    resetStable();
    onStep(stepInfo());
    onControls();
    setStatus('Listening. Play the string and hold it for a moment.');
    startLoop();
  }

  function advanceToNextChord() {
    if (destroyed || phase !== 'listening' || !isSong) return;
    if (chordIndex >= steps.length - 1) return;
    clearAdvanceTimer();
    advancing = false;
    finalizeCurrentChord();
    chordIndex += 1;
    results = [];
    currentIndex = 0;
    resetStable();
    onStep(stepInfo());
    onControls();
    setStatus('Listening. Play the string and hold it for a moment.');
    startLoop();
  }

  function finishString(status, text, heard = '') {
    if (destroyed || phase !== 'listening' || advancing) return;
    const expected = expectedForString(shapeForCurrent(), currentIndex);
    stopLoop();
    advancing = true;
    const result = {
      index: currentIndex,
      stringNumber: expected ? expected.stringNumber : 6 - currentIndex,
      label: CHORD_CHECK_STRING_LABELS[currentIndex],
      status,
      text,
      heard
    };
    results[currentIndex] = result;
    onResult({
      mode,
      chordIndex,
      stringIndex: currentIndex,
      expected,
      result,
      step: stepInfo()
    });
    onControls();
    const mine = sessionToken;
    advanceTimer = window.setTimeout(() => {
      advanceTimer = 0;
      if (destroyed || mine !== sessionToken || phase !== 'listening') return;
      if (currentIndex >= 5) {
        if (isSong && chordIndex < steps.length - 1) advanceToNextChord();
        else showSummary();
      } else {
        nextString();
      }
    }, status === 'skipped' ? SKIP_HOLD_MS : RESULT_HOLD_MS);
  }

  function skipCurrent() {
    if (destroyed || phase !== 'listening' || advancing) return;
    finishString('skipped', 'Skipped');
  }

  function nextChord() {
    if (!isSong || destroyed || phase !== 'listening') return;
    if (chordIndex >= steps.length - 1) return;
    advanceToNextChord();
  }

  function showSummary() {
    stopLoop();
    clearAdvanceTimer();
    advancing = false;
    resetStable();
    setPhase('summary');
    if (isSong) {
      finalizeCurrentChord();
      const chordSummaries = steps.map((step, index) => ({
        name: step.name,
        status: chordResults[index] ? chordResults[index].status : 'needsWork'
      }));
      const summary = summarizeChordCheckChords(chordSummaries);
      onSummary({
        mode,
        text: summary.text,
        summary,
        chordResults: chordResults.slice(),
        chordSummaries
      });
      onControls();
      setStatus(mic
        ? 'Chord check complete. Tap Try again or Done.'
        : 'Chord check complete.');
      return;
    }
    const summary = summarizeChordCheck(results);
    onSummary({ mode, text: summary.text, summary, results: results.slice() });
    onControls();
    setStatus(mic
      ? 'All six strings checked. Tap Try again or Done.'
      : 'All six strings checked.');
  }

  async function startCheck() {
    if (destroyed || starting || phase === 'starting' || phase === 'listening') return;
    if (mic) {
      beginListening({ resetAllChords: isSong });
      return;
    }
    const token = ++sessionToken;
    starting = true;
    setPhase('starting');
    resetAllProgress();
    setMic('STARTING');
    onClearResult();
    onClearSummary();
    onControls();
    setStatus('Opening the mic. Tap Allow when your browser asks.');
    try {
      const opened = await startMic({ fftSize: SAMPLE_SIZE });
      if (destroyed || token !== sessionToken) {
        try { opened.close(); } catch { /* already stopped */ }
        return;
      }
      mic = opened;
      starting = false;
      setMic('MIC ON');
      beginListening({ resetAllChords: isSong });
    } catch (error) {
      if (destroyed || token !== sessionToken) return;
      starting = false;
      mic = null;
      setPhase('idle');
      setMic('MIC OFF');
      onReset();
      onControls();
      setStatus(chordCheckMicMessage(error));
    }
  }

  function tryAgain() {
    if (destroyed || starting) return;
    if (mic) {
      const restartAll = isSong && (phase === 'summary' || phase === 'done');
      beginListening({ resetAllChords: restartAll });
    } else {
      startCheck();
    }
  }

  function done() {
    if (destroyed) return;
    stopSession({ keepSummary: true });
  }

  function stop(options = {}) {
    if (destroyed) return;
    stopSession(options);
  }

  function destroy() {
    destroyed = true;
    sessionToken += 1;
    resetAllProgress();
    closeMic();
  }

  function getState() {
    return {
      mode,
      phase,
      starting,
      micOpen: Boolean(mic),
      advancing,
      currentIndex,
      chordIndex,
      chordCount: isSong ? steps.length : 1,
      results,
      chordResults,
      steps
    };
  }

  return {
    start: startCheck,
    skip: skipCurrent,
    nextChord,
    tryAgain,
    done,
    stop,
    destroy,
    getState
  };
}
