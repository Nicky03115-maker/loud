// Find your range voice actions: play the shared reference tone and listen
// through the shared pitch tracker. No storage.

import { singMicMessage } from './find-your-range.js';

export function createRangeVoice({ state, audio, paint, currentNote, isDestroyed }) {
  async function startSinging() {
    if (isDestroyed() || state.phase === 'starting' || state.phase === 'listening' || state.phase === 'finished') return;
    const note = currentNote();
    state.result = null;
    state.phase = 'starting';
    state.status = 'Opening the mic. Tap Allow when your browser asks.';
    paint();
    try {
      const opened = await audio.listen(note, (result) => {
        if (isDestroyed()) return;
        state.result = result;
        state.phase = 'result';
        state.status = result.kind === 'in-tune'
          ? 'Mic is off. Tap Keep this note to mark it, or move to another note.'
          : 'Mic is off. Tap Try again for the same note, or move to another note.';
        paint();
      });
      if (!opened || isDestroyed() || state.phase !== 'starting') return;
      state.phase = 'listening';
      state.status = `Listening... Sing ${note.note} and hold it.`;
      paint();
    } catch (error) {
      if (isDestroyed() || state.phase !== 'starting') return;
      state.phase = 'ready';
      state.status = singMicMessage(error);
      paint();
    }
  }

  function playNote() {
    if (isDestroyed() || state.phase === 'finished' || state.phase === 'starting' || state.phase === 'listening') return;
    const note = currentNote();
    state.result = null;
    const started = audio.play(note, () => {
      if (isDestroyed() || state.phase !== 'playing') return;
      state.phase = 'ready';
      state.status = `Tone done. Tap Sing it and sing ${note.note}.`;
      paint();
    });
    if (!started) {
      state.phase = 'ready';
      state.status = 'The note did not play. Tap Play this note again.';
      paint();
      return;
    }
    state.played = true;
    state.phase = 'playing';
    state.status = `Playing ${note.note}...`;
    paint();
  }

  return { startSinging, playNote };
}
