// Plays a chord shape with a short strum or one note at a time, and turns its
// frets into note names. Used by the chord library, chord review, Beginner Path,
// the Practice this song panel, chord of the day, ear training and the chord
// listener fallback. No audio files.

import { LIBRARY_TYPES } from './chord-library.js';
import { NOTE_NAMES } from './tuner-engine.js';
import { primeAudio } from './mic.js';
import { store } from './store.js';

// Open string notes from thick string 6 to thin string 1 (standard tuning).
const OPEN_MIDI = [40, 45, 50, 55, 59, 64];
const FLAT_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const TYPE_BY_ID = Object.fromEntries(LIBRARY_TYPES.map((type) => [type.id, type]));
const SLOW_STEP_SECONDS = 0.5;
const SLOW_NOTE_SECONDS = 0.42;

// Hear it sound: the same soft triangle and sine pair the ear trainer uses,
// held for about two seconds with a gentle master level of 60 percent.
const HEAR_VOLUME = 0.6;
const HEAR_NOTE_SECONDS = 1.95;
const HEAR_STRUM_GAP = 0.03;
const HEAR_ATTACK_SECONDS = 0.012;
const HEAR_MAX_STRUMS = 8;
const HEAR_STRUM_INTERVAL_MS = 1000;
const HEAR_BLOCKED_CHECK_MS = 600;
const HEAR_TRIANGLE_PEAK = 0.05;
const HEAR_SINE_PEAK = 0.022;

export function shapeNotes(diagram) {
  const frets = (diagram && diagram.frets) || [];
  const notes = [];
  frets.forEach((fret, index) => {
    const value = Number(fret);
    if (!Number.isFinite(value) || value < 0) return;
    const midi = OPEN_MIDI[index] + value;
    const pc = ((midi % 12) + 12) % 12;
    notes.push({
      string: 6 - index,
      midi,
      pc,
      name: NOTE_NAMES[pc],
      octave: Math.floor(midi / 12) - 1
    });
  });
  return notes;
}

export function chordTypeNoteNames(chord) {
  const type = chord && TYPE_BY_ID[chord.type];
  if (!type) return [];
  const useFlats = /b/.test(String(chord.root || '')) || chord.root === 'F';
  const names = useFlats ? FLAT_NAMES : NOTE_NAMES;
  const pcs = (type.intervals || []).map((step) => (chord.rootPc + step) % 12);
  return [...new Set(pcs)].map((pc) => names[pc]);
}

function frequencyForMidi(midi) {
  return 440 * 2 ** ((midi - 69) / 12);
}

function diagramCapoFret(diagram) {
  const raw = diagram && (diagram.capo ?? diagram.capoFret);
  const fret = Number(raw);
  if (!Number.isFinite(fret) || fret <= 0) return 0;
  return Math.min(12, Math.round(fret));
}

function disconnectNode(node) {
  if (!node) return;
  try { node.disconnect(); } catch { /* already gone */ }
}

function createHearMaster(audio) {
  const master = audio.createGain();
  master.gain.setValueAtTime(HEAR_VOLUME, 0);
  let filter = null;
  if (typeof audio.createBiquadFilter === 'function') {
    filter = audio.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(3200, 0);
    filter.Q.setValueAtTime(0.7, 0);
    master.connect(filter);
    filter.connect(audio.destination);
  } else {
    master.connect(audio.destination);
  }
  return { master, filter };
}

function pluck(audio, destination, frequency, start, noteSeconds = HEAR_NOTE_SECONDS) {
  const nodes = [];
  const end = start + noteSeconds;
  const make = (type, gainValue) => {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainValue, start + HEAR_ATTACK_SECONDS);
    gain.gain.exponentialRampToValueAtTime(gainValue * 0.34, start + Math.min(0.58, noteSeconds * 0.3));
    gain.gain.exponentialRampToValueAtTime(0.0001, end);
    osc.connect(gain);
    gain.connect(destination);
    osc.start(start);
    osc.stop(end + 0.03);
    const entry = { osc, gain };
    osc.addEventListener('ended', () => {
      try { gain.disconnect(); } catch { /* already gone */ }
    });
    nodes.push(entry);
  };
  make('triangle', HEAR_TRIANGLE_PEAK);
  make('sine', HEAR_SINE_PEAK);
  return nodes;
}

let activeSession = null;

function clearSessionTimers(session) {
  if (!session) return;
  for (const key of ['nextTimer', 'endTimer', 'blockedTimer']) {
    if (session[key]) {
      window.clearTimeout(session[key]);
      session[key] = 0;
    }
  }
}

function stopNodesNow(session) {
  const audio = session.audio;
  const now = typeof audio.currentTime === 'number' ? audio.currentTime : 0;
  const param = session.master && session.master.gain;
  if (param) {
    try {
      if (typeof param.cancelScheduledValues === 'function') param.cancelScheduledValues(now);
      if (typeof param.setValueAtTime === 'function') param.setValueAtTime(HEAR_VOLUME, now);
      if (typeof param.exponentialRampToValueAtTime === 'function') param.exponentialRampToValueAtTime(0.0001, now + 0.025);
    } catch {
      try { param.value = 0; } catch { /* already gone */ }
    }
  }
  session.nodes.forEach((entry) => {
    try { entry.osc.stop(now + 0.03); } catch { /* already stopped */ }
  });
  const nodes = session.nodes.slice();
  session.nodes = [];
  const filter = session.filter;
  const master = session.master;
  window.setTimeout(() => {
    disconnectNode(filter);
    disconnectNode(master);
    nodes.forEach((entry) => {
      disconnectNode(entry.osc);
      disconnectNode(entry.gain);
    });
  }, 80);
}

function stopHearSession(session, reason = 'stopped') {
  if (!session || session.released) return false;
  session.released = true;
  if (activeSession === session) activeSession = null;
  clearSessionTimers(session);
  stopNodesNow(session);
  const info = { reason, kind: session.kind, strums: session.strumsPlayed };
  try {
    if (reason === 'blocked') {
      if (typeof session.onBlocked === 'function') session.onBlocked(info);
      else if (typeof session.onDone === 'function') session.onDone(info);
    } else if (typeof session.onDone === 'function') {
      session.onDone(info);
    }
  } catch { /* UI cleanup must not break the page */ }
  return true;
}

function finishHearSession(session) {
  if (!session || session.released) return;
  session.released = true;
  if (activeSession === session) activeSession = null;
  clearSessionTimers(session);
  const nodes = session.nodes.slice();
  session.nodes = [];
  const filter = session.filter;
  const master = session.master;
  window.setTimeout(() => {
    disconnectNode(filter);
    disconnectNode(master);
    nodes.forEach((entry) => {
      disconnectNode(entry.osc);
      disconnectNode(entry.gain);
    });
  }, 40);
  try {
    if (typeof session.onDone === 'function') {
      session.onDone({ reason: 'ended', kind: session.kind, strums: session.strumsPlayed });
    }
  } catch { /* UI cleanup must not break the page */ }
}

function failHearSession(session) {
  if (!session || session.released) return;
  stopHearSession(session, 'blocked');
}

function playStrumNow(session) {
  const audio = session.audio;
  const now = typeof audio.currentTime === 'number' ? audio.currentTime : 0;
  const base = now + 0.02;
  session.notes.forEach((note, index) => {
    const frequency = frequencyForMidi(note.midi + session.capo);
    const start = base + index * HEAR_STRUM_GAP;
    session.nodes.push(...pluck(audio, session.master, frequency, start, session.noteSeconds));
  });
  const lastStart = base + Math.max(0, session.notes.length - 1) * HEAR_STRUM_GAP;
  session.lastEnd = Math.max(session.lastEnd, lastStart + session.noteSeconds + 0.03);
  session.strumsPlayed = Math.min(session.maxStrums, session.strumsPlayed + 1);
}

function scheduleSessionEnd(session) {
  if (session.released || session.endTimer) return;
  const audio = session.audio;
  const now = typeof audio.currentTime === 'number' ? audio.currentTime : 0;
  const delay = Math.max(0, (session.lastEnd - now) * 1000) + 60;
  session.endTimer = window.setTimeout(() => {
    session.endTimer = 0;
    finishHearSession(session);
  }, delay);
}

function scheduleNextStrum(session) {
  if (session.released) return;
  if (session.strumsPlayed >= session.maxStrums) {
    scheduleSessionEnd(session);
    return;
  }
  session.nextTimer = window.setTimeout(() => {
    session.nextTimer = 0;
    if (session.released || activeSession !== session) return;
    playStrumNow(session);
    if (session.strumsPlayed >= session.maxStrums) scheduleSessionEnd(session);
    else scheduleNextStrum(session);
  }, session.intervalMs);
}

function startChordSession(diagram, options = {}) {
  if (!store.getSoundOn()) return false;
  const notes = shapeNotes(diagram);
  if (!notes.length) return false;
  const audio = primeAudio();
  if (!audio
    || typeof audio.createOscillator !== 'function'
    || typeof audio.createGain !== 'function'
    || typeof audio.destination === 'undefined') return false;

  let master = null;
  let filter = null;
  let session = null;
  try {
    const created = createHearMaster(audio);
    master = created.master;
    filter = created.filter;
    const now = typeof audio.currentTime === 'number' ? audio.currentTime : 0;
    const kind = options.kind === 'strum' ? 'strum' : 'single';
    const maxStrums = kind === 'strum' ? HEAR_MAX_STRUMS : 1;
    const intervalMs = kind === 'strum' ? HEAR_STRUM_INTERVAL_MS : 0;
    const rawHold = Number(options.holdSeconds);
    const noteSeconds = Number.isFinite(rawHold) && rawHold > 0
      ? Math.min(12, Math.max(0.2, rawHold))
      : HEAR_NOTE_SECONDS;
    session = {
      audio,
      master,
      filter,
      kind,
      notes,
      noteSeconds,
      capo: diagramCapoFret(diagram),
      maxStrums,
      intervalMs,
      strumsPlayed: 0,
      nodes: [],
      nextTimer: 0,
      endTimer: 0,
      blockedTimer: 0,
      lastEnd: now,
      released: false,
      onDone: typeof options.onDone === 'function' ? options.onDone : null,
      onBlocked: typeof options.onBlocked === 'function' ? options.onBlocked : null
    };
    if (audio.state === 'suspended' && typeof audio.resume === 'function') {
      try {
        const resumed = audio.resume();
        if (resumed && typeof resumed.catch === 'function') {
          resumed.catch(() => { failHearSession(session); });
        }
      } catch {
        disconnectNode(filter);
        disconnectNode(master);
        return false;
      }
    } else if (audio.state === 'suspended') {
      disconnectNode(filter);
      disconnectNode(master);
      return false;
    }
    playStrumNow(session);
    activeSession = session;
    if (audio.state !== 'running') {
      session.blockedTimer = window.setTimeout(() => {
        session.blockedTimer = 0;
        if (session.released || activeSession !== session) return;
        if (audio.state !== 'running' && audio.state !== 'closed') failHearSession(session);
      }, HEAR_BLOCKED_CHECK_MS);
    }
    if (kind === 'strum' && maxStrums > 1) scheduleNextStrum(session);
    else scheduleSessionEnd(session);
    return true;
  } catch {
    if (session) {
      session.released = true;
      clearSessionTimers(session);
      disconnectNode(session.filter);
      disconnectNode(session.master);
      session.nodes.forEach((entry) => {
        disconnectNode(entry.osc);
        disconnectNode(entry.gain);
      });
      if (activeSession === session) activeSession = null;
    } else {
      disconnectNode(filter);
      disconnectNode(master);
    }
    return false;
  }
}

// Stop the Hear it strum or the Strum repeat now. Safe to call when idle.
export function stopHearChord() {
  const session = activeSession;
  if (!session) return false;
  return stopHearSession(session, 'stopped');
}

function beginChord(diagram, options) {
  stopHearChord();
  stopSlowChord();
  return startChordSession(diagram, options);
}

// Existing shared entry point: one soft strummed chord for about two seconds.
export function playChordShape(diagram) {
  return beginChord(diagram, { kind: 'single' });
}

// Hear it button entry point. A single strum, or up to 8 downstrokes at about
// one per second when strum is true.
export function playHearChord(diagram, options = {}) {
  return beginChord(diagram, {
    kind: options.strum ? 'strum' : 'single',
    holdSeconds: options.holdSeconds,
    onDone: options.onDone,
    onBlocked: options.onBlocked
  });
}

export function getHearState() {
  if (!activeSession) return { active: false, kind: '', strums: 0, maxStrums: 1 };
  return {
    active: true,
    kind: activeSession.kind,
    strums: activeSession.strumsPlayed,
    maxStrums: activeSession.maxStrums
  };
}

let activeSlow = null;

function disconnectSlowEntry(entry) {
  if (!entry) return;
  disconnectNode(entry.osc);
  disconnectNode(entry.gain);
  disconnectNode(entry.filter);
}

function slowTone(audio, frequency, start) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  let filter = null;
  if (typeof audio.createBiquadFilter === 'function') {
    filter = audio.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.max(900, Math.min(3200, frequency * 8)), start);
    filter.Q.setValueAtTime(0.7, start);
  }
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(frequency, start);
  const end = start + SLOW_NOTE_SECONDS;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(0.16, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, end);
  if (filter) {
    osc.connect(gain);
    gain.connect(filter);
    filter.connect(audio.destination);
  } else {
    osc.connect(gain);
    gain.connect(audio.destination);
  }
  osc.start(start);
  osc.stop(end + 0.04);
  const entry = { osc, gain, filter };
  osc.addEventListener('ended', () => disconnectSlowEntry(entry), { once: true });
  return entry;
}

// Stop the slow chord run now. Safe to call when nothing is playing.
export function stopSlowChord() {
  const session = activeSlow;
  if (!session) return false;
  activeSlow = null;
  if (session.timer) window.clearTimeout(session.timer);
  const now = typeof session.audio.currentTime === 'number' ? session.audio.currentTime : 0;
  session.entries.forEach((entry) => {
    try {
      const gainParam = entry.gain.gain;
      if (typeof gainParam.cancelAndHoldAtTime === 'function') gainParam.cancelAndHoldAtTime(now);
      else gainParam.cancelScheduledValues(now);
      const level = Math.max(Number(gainParam.value) || 0, 0.0001);
      gainParam.setValueAtTime(level, now);
      gainParam.exponentialRampToValueAtTime(0.0001, now + 0.04);
    } catch { /* stop below is enough */ }
    try { entry.osc.stop(now + 0.06); } catch { /* already stopped */ }
    window.setTimeout(() => disconnectSlowEntry(entry), 90);
  });
  try {
    if (typeof session.onDone === 'function') session.onDone();
  } catch { /* UI cleanup must not break the page */ }
  return true;
}

// Play the shape from the lowest string to the highest string, about 0.5s apart.
// Returns false and does nothing when sound is off or audio is not available.
export function playChordSlowly(diagram, options = {}) {
  stopSlowChord();
  stopHearChord();
  if (!store.getSoundOn()) return false;
  const notes = shapeNotes(diagram);
  if (!notes.length) return false;
  const audio = primeAudio();
  if (!audio
    || typeof audio.createOscillator !== 'function'
    || typeof audio.createGain !== 'function'
    || typeof audio.destination === 'undefined') return false;
  const entries = [];
  try {
    if (audio.state === 'suspended' && typeof audio.resume === 'function') {
      const resumed = audio.resume();
      if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
    }
    const now = typeof audio.currentTime === 'number' ? audio.currentTime : 0;
    const base = now + 0.03;
    notes.forEach((note, index) => {
      entries.push(slowTone(audio, frequencyForMidi(note.midi), base + index * SLOW_STEP_SECONDS));
    });
    const lastEnd = base + ((notes.length - 1) * SLOW_STEP_SECONDS) + SLOW_NOTE_SECONDS + 0.08;
    const delayMs = Math.max(0, (lastEnd - now) * 1000);
    const session = {
      audio,
      entries,
      onDone: typeof options.onDone === 'function' ? options.onDone : null,
      timer: 0
    };
    session.timer = window.setTimeout(() => {
      if (activeSlow !== session) return;
      activeSlow = null;
      session.timer = 0;
      try {
        if (typeof session.onDone === 'function') session.onDone();
      } catch { /* UI cleanup must not break the page */ }
      entries.forEach(disconnectSlowEntry);
    }, delayMs);
    activeSlow = session;
    return true;
  } catch {
    entries.forEach((entry) => {
      try { entry.osc.stop(); } catch { /* not started */ }
      disconnectSlowEntry(entry);
    });
    return false;
  }
}

function escapeAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

// Shared button markup for Hear it and Strum beside a chord diagram.
export function chordHearControlsMarkup(options = {}) {
  const name = String((options && options.name) || 'chord');
  const chordId = options && options.chordId ? String(options.chordId) : '';
  const hasShapeIndex = options && options.shapeIndex !== undefined && options.shapeIndex !== null && options.shapeIndex !== '';
  const groupAttrs = [
    'data-hear-group',
    `data-hear-chord="${escapeAttr(name)}"`,
    chordId ? `data-hear-chord-id="${escapeAttr(chordId)}"` : '',
    hasShapeIndex ? `data-hear-shape-index="${escapeAttr(options.shapeIndex)}"` : '',
    options && options.surface ? `data-hear-surface="${escapeAttr(options.surface)}"` : ''
  ].filter(Boolean).join(' ');
  return `<div class="chord-hear" ${groupAttrs} data-hear-state="idle">
    <div class="chord-hear-buttons" role="group" aria-label="Hear ${escapeAttr(name)} chord">
      <button type="button" class="chord-hear-btn chord-hear-btn--play" data-hear-play aria-pressed="false">Hear it</button>
      <button type="button" class="chord-hear-btn chord-hear-btn--strum" data-hear-strum aria-pressed="false">Strum</button>
    </div>
    <p class="chord-hear-status" data-chord-hear-status role="status" aria-live="polite"></p>
  </div>`;
}

// Wire every Hear it and Strum group inside root. The caller supplies
// getDiagram(group, button) so each place can look up its own chord shape.
export function bindChordHearControls(root, options = {}) {
  if (!root) return () => {};
  const resolve = typeof options.getDiagram === 'function' ? options.getDiagram : null;
  const closest = (target, selector) => (target && typeof target.closest === 'function' ? target.closest(selector) : null);
  let active = null;
  let suppressedButton = null;
  let tokenSeq = 0;

  const getGroup = (button) => closest(button, '[data-hear-group]');
  const setButton = (button, on) => {
    if (!button) return;
    button.classList.toggle('is-playing', on);
    button.setAttribute('aria-pressed', on ? 'true' : 'false');
  };
  const setGroupStatus = (group, text) => {
    if (!group || !group.isConnected) return;
    const status = group.querySelector('[data-chord-hear-status]');
    if (status) status.textContent = text || '';
  };
  const clearUi = (state, statusText = '') => {
    if (!state) return;
    setButton(state.playBtn, false);
    setButton(state.strumBtn, false);
    if (state.group) {
      state.group.dataset.hearState = 'idle';
      setGroupStatus(state.group, statusText);
    }
  };
  const paintActive = (state) => {
    if (!state || !state.group) return;
    state.group.dataset.hearState = state.kind;
    setButton(state.playBtn, state.kind === 'single');
    setButton(state.strumBtn, state.kind === 'strum');
  };

  const startSound = (button, kind) => {
    const group = getGroup(button);
    if (!group) return;
    if (active && active.group === group && active.kind === kind) {
      stopHearChord();
      return;
    }
    const diagram = resolve ? resolve(group, button) : null;
    if (active) {
      const old = active;
      active = null;
      clearUi(old, '');
    }
    if (!diagram) {
      stopHearChord();
      setGroupStatus(group, 'This shape has no notes to play.');
      return;
    }
    const name = group.dataset.hearChord || 'chord';
    const token = ++tokenSeq;
    const state = {
      token,
      group,
      kind,
      playBtn: group.querySelector('[data-hear-play]'),
      strumBtn: group.querySelector('[data-hear-strum]')
    };
    active = state;
    paintActive(state);
    setGroupStatus(group, kind === 'strum'
      ? `Strumming ${name}. Up to 8 strums. Tap Strum to stop.`
      : `Playing ${name}. Tap again to stop.`);
    const played = playHearChord(diagram, {
      strum: kind === 'strum',
      onDone: (info) => {
        if (!active || active.token !== token) return;
        const current = active;
        active = null;
        clearUi(current, info && info.reason === 'stopped' ? 'Stopped.' : '');
      },
      onBlocked: () => {
        if (!active || active.token !== token) return;
        const current = active;
        active = null;
        clearUi(current, '');
        setGroupStatus(group, 'Tap Hear it again to allow sound on this phone.');
      }
    });
    if (!played) {
      if (active && active.token === token) {
        active = null;
        clearUi(state, '');
      }
      let message = 'Tap Hear it again to allow sound on this phone.';
      if (!store.getSoundOn()) message = 'Sound is off. Turn it on in Me to hear chords.';
      setGroupStatus(group, message);
    }
  };

  const onPointerDown = (event) => {
    const button = closest(event.target, '[data-hear-play], [data-hear-strum]');
    if (!button || !root.contains(button)) return;
    const group = getGroup(button);
    if (!group) return;
    const kind = button.hasAttribute('data-hear-strum') ? 'strum' : 'single';
    if (active && active.group === group && active.kind === kind) {
      suppressedButton = button;
      stopHearChord();
    } else if (suppressedButton === button) {
      suppressedButton = null;
    }
  };

  const onClick = (event) => {
    const button = closest(event.target, '[data-hear-play], [data-hear-strum]');
    if (!button || !root.contains(button)) return;
    if (suppressedButton === button) {
      suppressedButton = null;
      event.preventDefault();
      return;
    }
    const kind = button.hasAttribute('data-hear-strum') ? 'strum' : 'single';
    startSound(button, kind);
  };

  root.addEventListener('pointerdown', onPointerDown);
  root.addEventListener('click', onClick);
  return () => {
    root.removeEventListener('pointerdown', onPointerDown);
    root.removeEventListener('click', onClick);
    suppressedButton = null;
    if (active) {
      const old = active;
      active = null;
      clearUi(old, '');
      stopHearChord();
    }
  };
}

if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', () => {
    stopSlowChord();
    stopHearChord();
  });
  window.addEventListener('beforeunload', () => {
    stopSlowChord();
    stopHearChord();
  });
  window.addEventListener('hashchange', () => {
    stopSlowChord();
    stopHearChord();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden || document.visibilityState === 'hidden') {
      stopSlowChord();
      stopHearChord();
    }
  });
}
