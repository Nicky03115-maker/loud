// Chord listener: hears one strummed chord, guesses the likely chord and says
// how sure it is in plain words. A picker fallback always works without a mic.

import { CHORD_LIBRARY, LIBRARY_TYPES, libraryChord } from './chord-library.js';
import { NOTE_NAMES } from './tuner-engine.js';
import { detectPolyphonic } from './listen-engine.js';
import { chordDiagram } from './diagrams.js';
import { ensureMicIntro, startMic, micErrorMessage, bufferRms } from './mic.js';
import { chordTypeNoteNames, playChordShape } from './chord-preview.js';
import { icon } from './icons.js';

const LISTEN_MS = 1800;
const SAMPLE_EVERY_MS = 100;
const TYPE_BY_ID = Object.fromEntries(LIBRARY_TYPES.map((type) => [type.id, type]));
const TEMPLATES = CHORD_LIBRARY.map((chord) => {
  const type = TYPE_BY_ID[chord.type];
  return {
    chord,
    tones: type.intervals.map((step) => (chord.rootPc + step) % 12),
    required: (type.required || type.intervals).map((step) => (chord.rootPc + step) % 12)
  };
});

// Pure chord guess from pitch classes. Exported so it can be checked without a mic.
export function identifyChordFromPcs(entries) {
  const seen = new Set();
  const unique = [];
  for (const entry of entries || []) {
    const pc = Number(entry && entry.pc);
    if (!Number.isInteger(pc) || pc < 0 || pc > 11 || seen.has(pc)) continue;
    seen.add(pc);
    unique.push({ ...entry, pc });
  }
  const heardNames = unique.map((item) => NOTE_NAMES[item.pc]);
  if (unique.length < 2) {
    return {
      level: 'quiet',
      title: '',
      sureWords: '',
      heard: heardNames.length ? `I heard ${heardNames.join(', ')} only.` : '',
      tip: 'Strum the whole chord and let it ring. You can pick a chord below to check the notes.',
      alternate: ''
    };
  }

  const pcs = unique.map((item) => item.pc);
  const scored = TEMPLATES.map((tpl) => {
    const present = tpl.tones.filter((pc) => seen.has(pc)).length;
    const requiredPresent = tpl.required.filter((pc) => seen.has(pc)).length;
    const coverage = present / tpl.tones.length;
    const requiredCoverage = requiredPresent / tpl.required.length;
    const extras = pcs.filter((pc) => !tpl.tones.includes(pc)).length;
    const precision = (pcs.length - extras) / pcs.length;
    let score = requiredCoverage * 0.52 + coverage * 0.26 + precision * 0.22;
    if (!seen.has(tpl.chord.rootPc)) score -= 0.22;
    if (tpl.tones.length > 3) score -= (tpl.tones.length - 3) * 0.015;
    if (tpl.chord.type === 'power' && pcs.length > 2) score -= 0.02;
    return { chord: tpl.chord, score, tones: tpl.tones };
  }).sort((a, b) => b.score - a.score
    || a.chord.typeOrder - b.chord.typeOrder
    || a.chord.name.localeCompare(b.chord.name));

  const best = scored[0];
  const second = scored.find((item) => item.chord.id !== best.chord.id) || null;
  const margin = second ? best.score - second.score : 1;
  const heardPhrase = `I heard ${heardNames.join(', ')}.`;

  if (best.score < 0.58) {
    return {
      level: 'unsure',
      title: 'I am not sure what chord that was.',
      sureWords: 'How sure: not sure.',
      heard: heardPhrase,
      tip: 'Try strumming slower and closer to the phone, or pick a chord below to check the notes.',
      alternate: ''
    };
  }

  const twoNotePower = pcs.length === 2 && best.chord.type === 'power';
  let level = 'unsure';
  if (!twoNotePower && best.score >= 0.88 && margin >= 0.12) level = 'sure';
  else if (!twoNotePower && best.score >= 0.74 && margin >= 0.045) level = 'pretty';
  if (best.score < 0.68 || margin < 0.02) level = 'unsure';

  const fullName = best.chord.full;
  let title = level === 'unsure'
    ? `Not sure. That might be ${fullName}.`
    : `That sounds like ${fullName}.`;
  let sureWords = level === 'sure'
    ? 'How sure: I am sure.'
    : level === 'pretty'
      ? 'How sure: pretty sure.'
      : 'How sure: not sure.';
  let tip = '';
  let alternate = '';

  if (twoNotePower) {
    level = 'unsure';
    title = `Not sure. That might be ${fullName}.`;
    sureWords = 'How sure: not sure.';
    tip = 'I only heard two notes. Strum more strings so I can hear the full chord, or pick a chord below to check the notes.';
  } else if (level === 'unsure') {
    if (second && margin < 0.09) alternate = `It could also be ${second.chord.full}.`;
    tip = 'Try strumming once, slowly, close to the phone. Or pick a chord below to check the notes.';
  } else if (level === 'pretty') {
    tip = 'Strum it once more if you want to check.';
  }

  return {
    level,
    title,
    sureWords,
    heard: heardPhrase,
    tip,
    alternate,
    chordName: best.chord.name
  };
}

function fillChordOptions(select) {
  if (!select) return;
  select.innerHTML = LIBRARY_TYPES.map((type) => {
    const group = CHORD_LIBRARY.filter((chord) => chord.type === type.id);
    return `<optgroup label="${type.label}">${group.map((chord) => (
      `<option value="${chord.id}"${chord.id === 'E:minor' ? ' selected' : ''}>${chord.name} · ${chord.full}</option>`
    )).join('')}</optgroup>`;
  }).join('');
  if (select.value !== 'E:minor' && CHORD_LIBRARY.length) select.value = CHORD_LIBRARY[0].id;
}

export function setupChordListener(view) {
  const root = view.querySelector('[data-chord-listener]');
  if (!root) return () => {};
  const listenBtn = root.querySelector('[data-listener-listen]');
  const stopBtn = root.querySelector('[data-listener-stop]');
  const statusEl = root.querySelector('[data-listener-status]');
  const resultEl = root.querySelector('[data-listener-result]');
  const titleEl = root.querySelector('[data-listener-result-title]');
  const sureEl = root.querySelector('[data-listener-result-sure]');
  const heardEl = root.querySelector('[data-listener-result-heard]');
  const tipEl = root.querySelector('[data-listener-result-tip]');
  const alternateEl = root.querySelector('[data-listener-result-alternate]');
  const fallbackSelect = root.querySelector('[data-listener-chord]');
  const fallbackDiagram = root.querySelector('[data-listener-diagram]');
  const fallbackName = root.querySelector('[data-listener-fallback-name]');
  const fallbackFull = root.querySelector('[data-listener-fallback-full]');
  const fallbackNotes = root.querySelector('[data-listener-fallback-notes]');
  if (!listenBtn || !stopBtn || !statusEl || !resultEl || !fallbackSelect || !fallbackDiagram) return () => {};

  fillChordOptions(fallbackSelect);

  let listening = false;
  let disposed = false;
  let timer = 0;
  let mic = null;
  let startedAt = 0;
  let maxRms = 0;
  let heard = new Map();

  function setStatus(text) {
    if (statusEl) statusEl.textContent = text;
  }

  function paintFallback() {
    const chord = libraryChord(fallbackSelect.value) || CHORD_LIBRARY[0];
    if (!chord) return;
    const shape = chord.shapes[0];
    const notes = chordTypeNoteNames(chord);
    fallbackDiagram.innerHTML = `${chordDiagram(shape.diagram)}<span class="listener-fallback-hear">${icon('play')} Tap to hear</span>`;
    fallbackDiagram.setAttribute('aria-label', `Hear ${chord.full} shape`);
    if (fallbackName) fallbackName.textContent = chord.name;
    if (fallbackFull) fallbackFull.textContent = chord.full;
    if (fallbackNotes) fallbackNotes.textContent = `Notes to check: ${notes.join(', ')}.`;
  }

  function onFallbackPlay() {
    const chord = libraryChord(fallbackSelect.value) || CHORD_LIBRARY[0];
    if (!chord) return;
    const played = playChordShape(chord.shapes[0].diagram);
    if (played) {
      setStatus(`Playing ${chord.full}. Listen for ${chordTypeNoteNames(chord).join(', ')}.`);
    } else {
      setStatus('Sound is off or cannot play here. Read the notes beside the chord.');
    }
  }

  function onFallbackChange() {
    paintFallback();
  }

  function onHandedChange() {
    paintFallback();
  }

  function showResult(result) {
    resultEl.hidden = false;
    resultEl.dataset.state = result.level || 'unsure';
    if (titleEl) titleEl.textContent = result.title || '';
    if (sureEl) sureEl.textContent = result.sureWords || '';
    if (heardEl) heardEl.textContent = result.heard || '';
    if (tipEl) tipEl.textContent = result.tip || '';
    if (alternateEl) alternateEl.textContent = result.alternate || '';
  }

  function paintButtons() {
    listenBtn.hidden = listening;
    stopBtn.hidden = !listening;
    listenBtn.disabled = listening;
  }

  function closeMic() {
    if (timer) {
      window.clearInterval(timer);
      timer = 0;
    }
    if (mic) {
      try { mic.close(); } catch { /* already closed */ }
      mic = null;
    }
  }

  function finishListening() {
    if (!listening) return;
    closeMic();
    listening = false;
    paintButtons();
    if (disposed) return;
    const entries = [...heard.values()];
    if (maxRms < 0.0025) {
      resultEl.hidden = true;
      setStatus('I did not hear enough. Strum a little louder and closer to the phone, or pick a chord below.');
      return;
    }
    const result = identifyChordFromPcs(entries);
    if (result.level === 'quiet') {
      resultEl.hidden = true;
      setStatus(`${result.heard} ${result.tip}`.trim());
      return;
    }
    setStatus('Tap Listen to try again, or pick a chord below to check the notes.');
    showResult(result);
  }

  async function startListening() {
    if (listening || disposed) return;
    closeMic();
    heard = new Map();
    maxRms = 0;
    resultEl.hidden = true;
    resultEl.dataset.state = 'idle';
    listening = true;
    paintButtons();
    setStatus('Listening... strum one chord and let it ring.');

    const allowed = await ensureMicIntro();
    if (disposed) return;
    if (!allowed) {
      listening = false;
      closeMic();
      paintButtons();
      setStatus('Mic is off. Pick a chord below to check the notes instead.');
      return;
    }

    let opened;
    try {
      opened = await startMic({ fftSize: 8192 });
    } catch (error) {
      if (disposed) return;
      listening = false;
      closeMic();
      paintButtons();
      setStatus(`${micErrorMessage(error)} Pick a chord below to check the notes instead.`);
      return;
    }
    if (disposed) {
      try { opened.close(); } catch { /* already closed */ }
      return;
    }

    mic = opened;
    startedAt = performance.now();
    timer = window.setInterval(() => {
      if (!mic || disposed || !listening) return;
      let buffer;
      try {
        buffer = mic.read();
      } catch {
        return;
      }
      const rms = bufferRms(buffer);
      if (rms > maxRms) maxRms = rms;
      const notes = detectPolyphonic(buffer, mic.sampleRate, {
        gateRms: 0.0025,
        minAmplitude: 0.0015,
        relativeAmplitude: 0.045,
        maxNotes: 8
      });
      for (const note of notes) {
        if (!Number.isInteger(note.pc)) continue;
        const current = heard.get(note.pc);
        if (!current || note.amplitude > current.amplitude) heard.set(note.pc, note);
      }
      if (performance.now() - startedAt >= LISTEN_MS) finishListening();
    }, SAMPLE_EVERY_MS);
  }

  function stopListening() {
    if (!listening) return;
    closeMic();
    listening = false;
    paintButtons();
    resultEl.hidden = true;
    setStatus('Stopped. Tap Listen when you want to try again, or pick a chord below.');
  }

  function onListen() {
    startListening();
  }

  function onStop() {
    stopListening();
  }

  listenBtn.addEventListener('click', onListen);
  stopBtn.addEventListener('click', onStop);
  fallbackSelect.addEventListener('change', onFallbackChange);
  fallbackDiagram.addEventListener('click', onFallbackPlay);
  window.addEventListener('loud:left-handed', onHandedChange);
  paintButtons();
  paintFallback();

  return function cleanupChordListener() {
    disposed = true;
    listening = false;
    closeMic();
    listenBtn.removeEventListener('click', onListen);
    stopBtn.removeEventListener('click', onStop);
    fallbackSelect.removeEventListener('change', onFallbackChange);
    fallbackDiagram.removeEventListener('click', onFallbackPlay);
    window.removeEventListener('loud:left-handed', onHandedChange);
  };
}
