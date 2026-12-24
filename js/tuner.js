// Microphone tuner with guided and auto modes.
// Guided order: string 1 (thin high E) first, string 6 (low E) last.
// A note must hold in tune for about 1.5 seconds to count. Then the reading
// freezes for about 3 seconds so Nicky can see where it settled.

import { detectPitch, getTuning, guidedStringsForTuning, createPitchTracker, createAutoTracker, nearestOpenString, frequencyToNote, STANDARD_STRINGS } from './tuner-engine.js';
import { store } from './store.js';
import { icon } from './icons.js';
import { playSuccess } from './sound.js';
import { recordTunerString } from './extras.js';
import { primeAudio } from './mic.js';

const PITCH_OPTIONS = { minFreq: 50, maxFreq: 1200 };
const DETECT_EVERY_MS = 80;
const TUNE_HOLD_MS = 1500;
const FREEZE_MS = 3000;
const WRONG_HINT_MS = 2200;
const LOW_E_HELP = 'Low E is deep. Pluck nearer the bridge and hold the phone close to the body.';
// Nicky's approved SimplyTuner headstock image in the app's dark + orange scheme.
// The image is used as-is. The overlay glow uses the same 1205 x 1183 coordinates.
const PHOTO_SRC = './assets/orange-scheme.png';
const PHOTO_W = 1205;
const PHOTO_H = 1183;
// Peg centres in the approved picture. String 1 (thin high E) is the bottom-left
// E peg. The picture has a baked-in glow and arrow on that peg and string. A
// clean overlay copies the right-side E peg there, and these overlays draw the
// same highlight and moving arrow for whichever string is selected.
const PHOTO_PEGS = {
  1: { x: 269, y: 783 },
  2: { x: 269, y: 540 },
  3: { x: 265, y: 298 },
  4: { x: 940, y: 298 },
  5: { x: 935, y: 540 },
  6: { x: 925, y: 783 }
};
// String centrelines traced from the approved picture, from the post to the neck.
const PHOTO_STRINGS = {
  1: [[501, 786], [499, 800], [498.5, 820], [498, 850], [497.5, 880], [497, 900], [496, 930], [495.5, 960], [495.5, 1000], [495, 1025], [495, 1069], [495, 1183]],
  2: [[500, 548], [502, 565], [504, 590], [505, 610], [506, 630], [508, 655], [509, 670], [511, 690], [513, 715], [515, 745], [518, 775], [520, 805], [521, 830], [523, 860], [525, 885], [526, 905], [528, 930], [530, 960], [532, 985], [533, 1005], [535, 1030], [535, 1069], [535, 1183]],
  3: [[501, 300], [503, 312], [505, 328], [506, 340], [507, 355], [508, 370], [510, 388], [512, 405], [514, 420], [516, 440], [519, 460], [522, 480], [524, 500], [526, 520], [527, 540], [529, 560], [531, 580], [534, 600], [536, 620], [538, 640], [540, 660], [542, 680], [544, 700], [546, 720], [549, 745], [551, 765], [554, 785], [556, 805], [558, 825], [561, 850], [563, 870], [565, 890], [567, 905], [569, 925], [571, 945], [573, 965], [576, 985], [578, 1005], [580, 1020], [581, 1035], [581, 1069], [581, 1183]],
  4: [[705, 300], [703, 312], [701, 328], [699, 340], [698, 355], [696, 370], [694, 388], [692, 405], [690, 420], [688, 440], [685, 460], [683, 480], [681, 500], [679, 520], [677, 540], [675, 560], [672, 580], [670, 600], [668, 620], [665, 640], [663, 660], [661, 680], [659, 700], [657, 720], [655, 745], [653, 765], [650, 785], [648, 805], [646, 825], [643, 850], [641, 870], [639, 890], [637, 905], [635, 925], [633, 945], [631, 965], [628, 985], [625, 1005], [624, 1020], [622, 1035], [622, 1069], [622, 1183]],
  5: [[706, 548], [703, 562], [702, 580], [701, 600], [700, 620], [698, 640], [697, 660], [695, 680], [693, 700], [691, 720], [689, 745], [686, 770], [685, 790], [684, 815], [683, 840], [682, 860], [681, 880], [679, 900], [678, 920], [677, 940], [675, 960], [673, 980], [672, 1000], [671, 1020], [670, 1035], [669, 1069], [669, 1183]],
  6: [[707, 786], [707, 800], [707, 820], [707, 840], [708, 860], [708, 880], [709, 900], [709, 920], [710, 945], [710, 975], [710, 1000], [711, 1020], [712, 1035], [712, 1069], [712, 1183]]
};
// Centres of the small post circle (eyelet) where each string meets its peg.
const PHOTO_POSTS = {
  1: { x: 475, y: 775, r: 27 },
  2: { x: 476, y: 532, r: 27 },
  3: { x: 476, y: 290, r: 27 },
  4: { x: 729, y: 290, r: 27 },
  5: { x: 729, y: 532, r: 27 },
  6: { x: 731, y: 775, r: 27 }
};
// The arrow sits just outside the selected peg and points in at it. Left-side
// pegs (strings 1 to 3) point right; right-side pegs (strings 4 to 6) point left.
const PHOTO_ARROW_X = {
  1: { base: 163, tip: 197 },
  2: { base: 161, tip: 195 },
  3: { base: 151, tip: 185 },
  4: { base: 1053, tip: 1019 },
  5: { base: 1042, tip: 1008 },
  6: { base: 1033, tip: 999 }
};

function arrowMarkup(lit) {
  const coords = PHOTO_ARROW_X[lit];
  const peg = PHOTO_PEGS[lit];
  if (!coords || !peg) return '';
  const half = 31;
  return `<polygon class="tuner-photo-arrow-mark" data-tuner-arrow="${lit}" points="${coords.base},${peg.y - half} ${coords.base},${peg.y + half} ${coords.tip},${peg.y}" />`;
}

function smoothPath(points) {
  if (!points || !points.length) return '';
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}

function esc(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function buildGuide(tuning) {
  return guidedStringsForTuning(tuning).map((item) => {
    const isHigh = item.number === 1;
    const isLow = item.number === 6;
    const title = isHigh ? `Thin high ${item.name}` : isLow ? `Low ${item.name}` : item.name;
    const plain = isHigh ? `thin high ${item.name}` : isLow ? `low ${item.name}` : `${item.name} string`;
    return {
      ...item,
      title,
      plain,
      chipNote: isHigh && item.name === 'E' ? 'e' : item.name,
      ask: `Pluck string ${item.number}, the ${plain}.`
    };
  });
}

function lowHelpFor(tuning) {
  const low = tuning.strings[0];
  if (!low || (low.name === 'E' && low.octave === 2)) return LOW_E_HELP;
  return `The low ${low.name} string is deep. Pluck nearer the bridge and hold the phone close to the body.`;
}

const TUNING_ORDINALS = ['6th', '5th', '4th', '3rd', '2nd', '1st'];

export function tuningNotesHTML(tuning) {
  return tuning.strings.map((item, index) => (
    `<span class="tuning-note-chip"><small>${TUNING_ORDINALS[index] || ''}</small><strong>${esc(item.name)}</strong></span>`
  )).join('');
}

// Standard open strings in the order the reference buttons show them:
// low E, A, D, G, B, high E.
const REFERENCE_NOTES = STANDARD_STRINGS.map((item) => ({
  id: item.string === 6 ? 'low-e' : item.string === 1 ? 'high-e' : item.name.toLowerCase(),
  label: item.string === 6 ? 'low E' : item.string === 1 ? 'high E' : item.name,
  note: `${item.name}${item.octave}`,
  number: item.string,
  hz: item.frequency
}));

export function referenceNotesMarkup() {
  const buttons = REFERENCE_NOTES.map((note) => `
    <button type="button" class="reference-note-btn" data-reference-note="${note.id}" data-ref-string="${note.number}" data-note="${esc(note.label)}" data-note-name="${esc(note.note)}" data-frequency="${note.hz}" aria-label="Hear the string: ${esc(note.label)}, ${esc(note.note)}" aria-pressed="false">
      <span class="reference-note-hear" aria-hidden="true">Hear</span>
      <strong class="reference-note-label">${esc(note.label)}</strong>
      <span class="reference-note-name">${esc(note.note)}</span>
    </button>`).join('');

  return `
      <section class="sheet reference-notes-card" data-reference-notes aria-labelledby="reference-notes-title">
        <div class="section-head reference-notes-head">
          <div>
            <p class="eyebrow">Tune by ear</p>
            <h2 id="reference-notes-title">Hear the string</h2>
          </div>
          <p class="reference-note-status" data-reference-status role="status" aria-live="polite">Ready</p>
        </div>
        <p class="reference-notes-line">Tune the string until it matches the tone.</p>
        <div class="reference-notes-grid" role="group" aria-label="Hear the string">${buttons}
        </div>
      </section>`;
}

export function createReferenceNotes(root) {
  if (!root) return { destroy() {} };
  const buttons = Array.from(root.querySelectorAll('[data-reference-note]'));
  const statusEl = root.querySelector('[data-reference-status]');
  let active = null;

  function setStatus(text) {
    if (statusEl) statusEl.textContent = text;
    if (statusEl) statusEl.classList.toggle('is-playing', text !== 'Ready');
  }

  function clearButton(button) {
    if (!button) return;
    button.classList.remove('is-playing');
    button.setAttribute('aria-pressed', 'false');
  }

  function disconnect(entry) {
    if (!entry) return;
    try { entry.osc.disconnect(); } catch { /* already gone */ }
    try { entry.gain.disconnect(); } catch { /* already gone */ }
    if (entry.filter) {
      try { entry.filter.disconnect(); } catch { /* already gone */ }
    }
  }

  // Stop the one active tone before any other tone can start.
  function stopActive() {
    if (!active) return;
    const entry = active;
    active = null;
    clearButton(entry.button);
    setStatus('Ready');
    const now = typeof entry.ctx.currentTime === 'number' ? entry.ctx.currentTime : 0;
    try {
      const gainParam = entry.gain.gain;
      if (typeof gainParam.cancelScheduledValues === 'function') gainParam.cancelScheduledValues(now);
      gainParam.setValueAtTime(0.0001, now);
    } catch { /* stop below is enough */ }
    try { entry.osc.stop(now); } catch { try { entry.osc.stop(); } catch { /* already stopped */ } }
    disconnect(entry);
  }

  function play(button) {
    // Tapping the same button again stops it.
    if (active && active.button === button) {
      stopActive();
      return;
    }

    // Only one tone plays at a time.
    if (active) stopActive();

    const frequency = Number(button.dataset.frequency);
    const label = button.dataset.note || 'string';
    if (!Number.isFinite(frequency) || frequency <= 0) return;

    // Called inside the tap so iPhone Safari unlocks audio on the first press.
    const ctx = primeAudio();
    if (!ctx || typeof ctx.createOscillator !== 'function' || typeof ctx.createGain !== 'function') return;

    let osc = null;
    let gain = null;
    let filter = null;
    try {
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
        const resumed = ctx.resume();
        if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
      }

      const now = typeof ctx.currentTime === 'number' ? ctx.currentTime : 0;
      osc = ctx.createOscillator();
      gain = ctx.createGain();
      if (typeof ctx.createBiquadFilter === 'function') {
        filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(Math.max(900, Math.min(3200, frequency * 8)), now);
        if (filter.Q && typeof filter.Q.setValueAtTime === 'function') filter.Q.setValueAtTime(0.7, now);
      }

      osc.type = 'triangle';
      osc.frequency.value = frequency;
      osc.frequency.setValueAtTime(frequency, now);

      // Short fade in, then a steady level until the tone is stopped.
      const attack = 0.03;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.18, now + attack);

      osc.connect(gain);
      if (filter) {
        gain.connect(filter);
        filter.connect(ctx.destination);
      } else {
        gain.connect(ctx.destination);
      }

      osc.start(now);

      const entry = { ctx, osc, gain, filter, button };
      active = entry;
      button.classList.add('is-playing');
      button.setAttribute('aria-pressed', 'true');
      setStatus(`Playing ${label}`);
      osc.addEventListener('ended', () => {
        if (active === entry) {
          active = null;
          clearButton(button);
          setStatus('Ready');
        }
        disconnect(entry);
      }, { once: true });
    } catch {
      if (osc) { try { osc.disconnect(); } catch { /* already gone */ } }
      if (gain) { try { gain.disconnect(); } catch { /* already gone */ } }
      if (filter) { try { filter.disconnect(); } catch { /* already gone */ } }
      setStatus('Ready');
    }
  }

  function onClick(event) {
    const button = event.target.closest('[data-reference-note]');
    if (!button || !root.contains(button)) return;
    play(button);
  }

  function stopOnHide() {
    if (document.hidden) stopActive();
  }

  function stopOnLeave() {
    stopActive();
  }

  root.addEventListener('click', onClick);
  document.addEventListener('visibilitychange', stopOnHide);
  window.addEventListener('pagehide', stopOnLeave);
  window.addEventListener('beforeunload', stopOnLeave);

  return {
    destroy() {
      stopActive();
      root.removeEventListener('click', onClick);
      document.removeEventListener('visibilitychange', stopOnHide);
      window.removeEventListener('pagehide', stopOnLeave);
      window.removeEventListener('beforeunload', stopOnLeave);
      buttons.forEach(clearButton);
      setStatus('Ready');
    }
  };
}

export function createTuner(root) {
  const scope = root.closest('.tool-panel') || root;
  const leftHanded = store.getLeftHanded();
  let tuning = getTuning(store.getTunerTuning());
  let GUIDE = buildGuide(tuning);
  const el = {
    chip: root.querySelector('[data-tuner-chip]'),
    chipText: root.querySelector('[data-tuner-chip-text]'),
    mode: root.querySelector('[data-tuner-mode]'),
    main: root.querySelector('[data-tuner-main]'),
    complete: root.querySelector('[data-tuner-complete]'),
    completeTitle: root.querySelector('[data-tuner-complete-title]'),
    again: root.querySelector('[data-tuner-again]'),
    headstock: root.querySelector('[data-tuner-headstock]'),
    step: root.querySelector('[data-tuner-step]'),
    count: root.querySelector('[data-tuner-count]'),
    title: root.querySelector('[data-tuner-string]'),
    ask: root.querySelector('[data-tuner-ask]'),
    note: root.querySelector('[data-tuner-note]'),
    octave: root.querySelector('[data-tuner-octave]'),
    verdict: root.querySelector('[data-tuner-verdict]'),
    detail: root.querySelector('[data-tuner-detail]'),
    hint: root.querySelector('[data-tuner-hint]'),
    toggle: root.querySelector('[data-tuner-toggle]'),
    auto: root.querySelector('[data-tuner-auto]'),
    autoLabel: root.querySelector('[data-tuner-auto-label]'),
    meter: root.querySelector('[data-tuner-meter]'),
    lowHelp: root.querySelector('[data-tuner-low-e-help]'),
    tuningSelect: scope.querySelector('[data-tuning-select]'),
    tuningDesc: scope.querySelector('[data-tuning-desc]'),
    tuningNotes: scope.querySelector('[data-tuning-notes]'),
    jumps: scope.querySelector('[data-tuner-jumps]')
  };

  function guideFor(number) {
    return GUIDE.find((item) => item.number === number) || GUIDE[0];
  }

  const tracker = createPitchTracker({ strings: GUIDE });
  const autoTracker = createAutoTracker();

  let stream = null;
  let ctx = null;
  let source = null;
  let analyser = null;
  let buffer = null;
  let raf = 0;
  let running = false;
  let starting = false;
  let lastDetect = 0;

  let autoMode = false;
  let autoHighlight = 0;
  let turnHint = 'ready';
  let lastHeadstockKey = '';
  let targetNumber = 1;
  let done = { 1: false, 2: false, 3: false, 4: false, 5: false, 6: false };
  let phase = 'idle'; // idle | waiting | reading | done | complete | error | freeze
  let inTuneSince = 0;
  let advanceTimer = 0;
  let wrongShown = false;
  let wrongKey = '';
  let wrongAt = 0;
  let wrongDismissedKey = '';

  function currentTarget() {
    return guideFor(targetNumber);
  }

  function doneCount() {
    return GUIDE.filter((item) => done[item.number]).length;
  }

  function allDone() {
    return doneCount() === GUIDE.length;
  }

  function nextUndone() {
    return GUIDE.find((item) => !done[item.number]) || null;
  }

  function setChip(state, text) {
    el.chip.dataset.state = state;
    el.chipText.textContent = text;
  }

  function setNoteName(name) {
    el.note.textContent = name;
    el.note.dataset.wide = String(name).length > 1 ? 'true' : 'false';
  }

  function clearTimers() {
    window.clearTimeout(advanceTimer);
    advanceTimer = 0;
  }

  // -----------------------------------------------------------------------
  // Ruler and needle: flat swings left, sharp swings right, in tune is centred.
  // -----------------------------------------------------------------------

  function moveNeedle(cents = 0, active = true) {
    if (!el.meter) return;
    const clamped = Math.max(-50, Math.min(50, Number(cents) || 0));
    const position = active ? 50 + (clamped / 50) * 44 : 50;
    el.meter.style.setProperty('--needle', `${position.toFixed(2)}%`);
  }

  function paintMeter(tone, cents = 0, inTune = false) {
    if (!el.meter) return;
    const mode = inTune ? 'tune' : tone;
    el.meter.dataset.tone = mode;
    if (mode === 'off' || mode === 'idle' || mode === 'waiting' || mode === 'error' || mode === 'complete') {
      moveNeedle(0, false);
      return;
    }
    moveNeedle(cents, true);
  }

  // -----------------------------------------------------------------------
  // Approved headstock image with a light highlight overlay.
  // The exact photo stays untouched. A CSS filter removes the baked-in white
  // glow and tints every line in the theme colours. A clean patch replaces the
  // bottom-left E peg with a mirrored copy of the clean right-side E peg. The
  // selected string gets a glow along its line, around its post circle and on
  // its peg, plus a moving arrow. Left-handed mode mirrors the photo and
  // overlays together, keeping the highlight and arrow in place.
  // -----------------------------------------------------------------------

  function setTurnHint(next) {
    if (turnHint === next) return false;
    turnHint = next;
    return true;
  }

  function overlayHTML(lit) {
    if (!lit) return '';
    const path = smoothPath(PHOTO_STRINGS[lit]);
    const post = PHOTO_POSTS[lit];
    if (!path || !post) return '';
    return [
      `<circle class="tuner-photo-post-shot" cx="${post.x}" cy="${post.y}" r="${post.r}" />`,
      `<circle class="tuner-photo-post-core" cx="${post.x}" cy="${post.y}" r="${post.r}" />`,
      `<path class="tuner-photo-shot" d="${path}" />`,
      `<path class="tuner-photo-core" d="${path}" />`,
      arrowMarkup(lit)
    ].join('');
  }

  function paintHeadstock(force = false) {
    if (!el.headstock) return;
    const lit = autoMode ? autoHighlight : targetNumber;
    const key = [
      leftHanded ? 'L' : 'R',
      autoMode ? 'A' : 'G',
      tuning.id,
      lit,
      turnHint,
      GUIDE.map((item) => (done[item.number] ? '1' : '0')).join('')
    ].join('|');
    if (!force && key === lastHeadstockKey) return;
    lastHeadstockKey = key;

    const status = autoMode
      ? 'Auto mode.'
      : lit ? `Now tuning string ${targetNumber}.` : 'Listening for any string.';
    let turnText = '';
    if (lit && turnHint === 'ready') turnText = 'Turn the peg for the glowing string slowly to tune.';
    if (lit && turnHint === 'up') turnText = 'Turn the peg for the glowing string up to tune.';
    if (lit && turnHint === 'down') turnText = 'Turn the peg for the glowing string down to tune.';
    if (lit && turnHint === 'hold') turnText = 'The glowing string is in tune.';
    const label = `Top-down view of the guitar headstock with six tuning pegs. ${leftHanded ? 'Left-handed' : 'Right-handed'} view. ${status} ${turnText}`.trim();

    let photo = el.headstock.querySelector('.tuner-photo');
    if (!photo) {
      el.headstock.innerHTML = `
        <div class="tuner-photo">
          <svg class="tuner-photo-filter-defs" width="0" height="0" aria-hidden="true" focusable="false">
            <defs>
              <filter id="tuner-photo-base-filter" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
                <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 -1 0 0" result="tuner-mask"></feColorMatrix>
                <feComponentTransfer in="tuner-mask" result="tuner-boosted">
                  <feFuncA type="table" tableValues="0 0 0.66 0.67 0.69 0.71 0.74 0.76"></feFuncA>
                </feComponentTransfer>
                <feFlood class="tuner-photo-flood" flood-color="#a45a3a" result="tuner-flood"></feFlood>
                <feComposite in="tuner-flood" in2="tuner-boosted" operator="in"></feComposite>
              </filter>
            </defs>
          </svg>
          <img class="tuner-photo-img" src="${PHOTO_SRC}" width="${PHOTO_W}" height="${PHOTO_H}" alt="" aria-hidden="true" draggable="false" decoding="async">
          <span class="tuner-photo-clean" aria-hidden="true"><span class="tuner-photo-clean-bg"></span><span class="tuner-photo-clean-body"></span><span class="tuner-photo-clean-letter-bg"></span><span class="tuner-photo-clean-letter"></span></span>
          <span class="tuner-photo-glow" data-tuner-glow aria-hidden="true"></span>
          <svg class="tuner-photo-overlay" viewBox="0 0 ${PHOTO_W} ${PHOTO_H}" aria-hidden="true" focusable="false"></svg>
        </div>
        <p class="headstock-caption"></p>`;
      photo = el.headstock.querySelector('.tuner-photo');
    }
    if (!photo) return;

    photo.classList.toggle('is-mirrored', !leftHanded);
    photo.setAttribute('role', 'img');
    photo.setAttribute('aria-label', label);
    photo.dataset.peg = String(lit || 0);
    photo.dataset.arrow = String(lit || 0);
    photo.dataset.post = String(lit || 0);
    const glow = photo.querySelector('[data-tuner-glow]');
    if (glow) {
      const peg = PHOTO_PEGS[lit];
      if (peg) {
        glow.style.left = `${((peg.x / PHOTO_W) * 100).toFixed(2)}%`;
        glow.style.top = `${((peg.y / PHOTO_H) * 100).toFixed(2)}%`;
        glow.dataset.peg = String(lit);
        glow.classList.add('is-on');
      } else {
        glow.dataset.peg = '0';
        glow.classList.remove('is-on');
      }
    }
    const overlay = photo.querySelector('.tuner-photo-overlay');
    if (overlay) overlay.innerHTML = overlayHTML(lit);
    const caption = el.headstock.querySelector('.headstock-caption');
    if (caption) caption.textContent = `${leftHanded ? 'Left-handed' : 'Right-handed'} top-down view`;
    el.headstock.dataset.handed = leftHanded ? 'left' : 'right';
  }

  function paintGuide() {
    if (autoMode) {
      if (el.mode) el.mode.textContent = 'Auto tuning';
      el.step.textContent = 'Auto mode';
      el.count.textContent = '';
      el.title.textContent = 'Play any string';
      el.ask.textContent = 'Pluck any string. The tuner will name the note and show how far off it is.';
    } else {
      const target = currentTarget();
      if (el.mode) el.mode.textContent = 'Guided tuning';
      el.step.textContent = `String ${target.number} of 6`;
      el.count.textContent = `${doneCount()} of 6 done`;
      el.title.textContent = target.title;
      el.ask.textContent = target.ask;
    }
    paintHeadstock();
    paintJumps();
  }

  function paintAutoButton() {
    if (!el.auto) return;
    el.auto.classList.toggle('is-active', autoMode);
    el.auto.setAttribute('aria-pressed', autoMode ? 'true' : 'false');
    el.auto.setAttribute('aria-label', autoMode ? 'Switch back to guided tuning' : 'Switch to auto tune');
    if (el.autoLabel) el.autoLabel.textContent = autoMode ? 'Back to guided' : 'Auto tune';
  }

  // -----------------------------------------------------------------------
  // Jump-to-a-string buttons
  // -----------------------------------------------------------------------

  function paintJumps() {
    if (!el.jumps) return;
    el.jumps.querySelectorAll('[data-string-jump]').forEach((button) => {
      const number = Number(button.dataset.stringJump);
      const item = guideFor(number);
      const isCurrent = !autoMode && number === targetNumber;
      const isDone = Boolean(done[number]);
      button.classList.toggle('is-current', isCurrent);
      button.classList.toggle('is-done', isDone);
      button.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      const strong = button.querySelector('strong');
      if (strong) strong.textContent = item.chipNote;
      const base = `String ${number}, ${item.title}${isDone ? ', done' : ''}`;
      button.setAttribute('aria-label', autoMode ? `Guided tuning: ${base}` : `${base}${isCurrent ? ', now tuning' : ''}`);
    });
  }

  function setupJumps() {
    if (!el.jumps) return;
    el.jumps.innerHTML = GUIDE.map((item) => `
      <button type="button" class="string-jump-btn" data-string-jump="${item.number}" aria-pressed="false">
        <span class="string-jump-num">${item.number}</span>
        <strong>${esc(item.chipNote)}</strong>
        <span class="string-jump-check" aria-hidden="true">${icon('check')}</span>
      </button>`).join('');
    el.jumps.addEventListener('click', onJumpClick);
  }

  // -----------------------------------------------------------------------
  // States and painting
  // -----------------------------------------------------------------------

  function showComplete() {
    clearTimers();
    phase = 'complete';
    inTuneSince = 0;
    setTurnHint('ready');
    root.dataset.state = 'complete';
    if (el.main) el.main.hidden = true;
    if (el.complete) el.complete.hidden = false;
    if (el.completeTitle) el.completeTitle.textContent = 'All six strings in tune!';
    paintMeter('off');
    paintJumps();
    playSuccess();
  }

  function enterWaiting(detail) {
    const target = currentTarget();
    phase = 'waiting';
    inTuneSince = 0;
    setTurnHint('ready');
    wrongShown = false;
    wrongKey = '';
    wrongAt = 0;
    wrongDismissedKey = '';
    root.dataset.state = 'waiting';
    if (el.main) el.main.hidden = false;
    if (el.complete) el.complete.hidden = true;
    setNoteName('?');
    el.octave.textContent = '';
    el.verdict.textContent = 'LISTENING...';
    el.detail.textContent = detail || target.ask;
    el.hint.textContent = 'Hold your phone close to the guitar. Pluck one string and let it ring.';
    paintMeter('off');
    paintGuide();
  }

  function enterAutoWaiting(detail) {
    phase = 'waiting';
    inTuneSince = 0;
    setTurnHint('ready');
    wrongShown = false;
    wrongKey = '';
    wrongAt = 0;
    wrongDismissedKey = '';
    autoHighlight = 0;
    root.dataset.state = 'waiting';
    if (el.main) el.main.hidden = false;
    if (el.complete) el.complete.hidden = true;
    setNoteName('?');
    el.octave.textContent = '';
    el.verdict.textContent = 'LISTENING...';
    el.detail.textContent = detail || 'Pluck any string. I will name the note and show how far off it is.';
    el.hint.textContent = 'Play one string at a time. The tuner listens for any note.';
    paintMeter('off');
    paintGuide();
  }

  function showIdle() {
    clearTimers();
    const target = currentTarget();
    phase = 'idle';
    inTuneSince = 0;
    setTurnHint('ready');
    wrongShown = false;
    wrongKey = '';
    wrongAt = 0;
    autoHighlight = 0;
    root.dataset.state = 'idle';
    if (el.main) el.main.hidden = false;
    if (el.complete) el.complete.hidden = true;
    setNoteName('?');
    el.octave.textContent = '';
    el.verdict.textContent = 'READY TO TUNE';
    el.detail.textContent = autoMode
      ? 'Tap Start tuner. I will name any note you play.'
      : `Tap Start tuner. First up: string ${target.number}, the ${target.plain}.`;
    el.hint.textContent = 'No sign-up. The microphone is only used while the tuner is on.';
    paintMeter('off');
    setChip('off', 'MIC OFF');
    paintGuide();
  }

  function showError(message) {
    clearTimers();
    phase = 'error';
    inTuneSince = 0;
    setTurnHint('ready');
    wrongShown = false;
    autoHighlight = 0;
    root.dataset.state = 'error';
    if (el.main) el.main.hidden = false;
    if (el.complete) el.complete.hidden = true;
    setNoteName('?');
    el.octave.textContent = '';
    el.verdict.textContent = 'MIC NOT AVAILABLE';
    el.detail.textContent = message;
    el.hint.textContent = 'Tap Start tuner to try again.';
    paintMeter('off');
    setChip('error', 'MIC OFF');
    el.toggle.disabled = false;
    el.toggle.textContent = 'Start tuner';
    el.toggle.classList.remove('is-listening');
    paintGuide();
  }

  function clearWrongDisplay() {
    wrongShown = false;
    wrongKey = '';
    wrongAt = 0;
    if (setTurnHint('ready')) paintHeadstock();
    if (phase === 'waiting' && !autoMode) {
      const target = currentTarget();
      setNoteName('?');
      el.octave.textContent = '';
      el.verdict.textContent = 'LISTENING...';
      el.detail.textContent = target.ask;
      paintMeter('off');
    }
  }

  function paintWrong(open, target, now) {
    phase = 'waiting';
    inTuneSince = 0;
    if (setTurnHint('ready')) paintHeadstock();
    root.dataset.state = 'waiting';
    setNoteName('?');
    el.octave.textContent = '';
    el.verdict.textContent = 'LISTENING...';
    el.detail.textContent = `That is string ${open.string}, ${open.name}. Pluck string ${target.number}, the ${target.plain}.`;
    paintMeter('off');
    wrongShown = true;
    wrongKey = String(open.string);
    wrongAt = now;
  }

  function paintReading(target, cents, inTune, harmonic) {
    phase = 'reading';
    const shown = Math.max(-99, Math.min(99, cents));
    const rounded = Math.round(shown);
    const word = Math.abs(rounded) === 1 ? 'cent' : 'cents';
    const harmonicNote = harmonic ? '12th fret harmonic counts. ' : '';
    const nextHint = inTune ? 'hold' : cents < 0 ? 'up' : 'down';
    if (setTurnHint(nextHint)) paintHeadstock();

    setNoteName(target.name);
    el.octave.textContent = String(target.octave);

    if (inTune) {
      root.dataset.state = 'in-tune';
      el.verdict.textContent = 'IN TUNE';
      el.detail.textContent = rounded === 0
        ? `${harmonicNote}Dead center. Hold the note steady.`
        : `${harmonicNote}${Math.abs(rounded)} ${word} ${cents < 0 ? 'flat' : 'sharp'}. Close enough. Hold it steady.`;
    } else if (cents < 0) {
      root.dataset.state = 'flat';
      el.verdict.textContent = 'TUNE UP';
      el.detail.textContent = cents < -99
        ? 'More than 1 semitone flat. Tighten the string slowly.'
        : `${Math.abs(rounded)} ${word} flat. Tighten the string a little.`;
    } else {
      root.dataset.state = 'sharp';
      el.verdict.textContent = 'TUNE DOWN';
      el.detail.textContent = cents > 99
        ? 'More than 1 semitone sharp. Loosen the string slowly.'
        : `${Math.abs(rounded)} ${word} sharp. Loosen the string a little.`;
    }

    paintMeter(cents < 0 ? 'flat' : 'sharp', cents, inTune);
  }

  function paintAutoReading(snap) {
    phase = 'reading';
    const note = snap.note;
    const cents = Math.max(-99, Math.min(99, snap.cents));
    const rounded = Math.round(cents);
    const word = Math.abs(rounded) === 1 ? 'cent' : 'cents';
    const inTune = snap.inTune;
    const hintChanged = setTurnHint(inTune ? 'hold' : cents < 0 ? 'up' : 'down');
    const open = nearestOpenString(note.midi, GUIDE);

    setNoteName(open ? open.name : note.name);
    el.octave.textContent = String(note.octave);

    if (inTune) {
      root.dataset.state = 'in-tune';
      el.verdict.textContent = 'IN TUNE';
      el.detail.textContent = rounded === 0
        ? 'Dead center. Hold the note steady.'
        : `${Math.abs(rounded)} ${word} ${cents < 0 ? 'flat' : 'sharp'}. Close enough. Hold it steady.`;
    } else if (cents < 0) {
      root.dataset.state = 'flat';
      el.verdict.textContent = 'TUNE UP';
      el.detail.textContent = `${Math.abs(rounded)} ${word} flat. Tighten the peg slowly.`;
    } else {
      root.dataset.state = 'sharp';
      el.verdict.textContent = 'TUNE DOWN';
      el.detail.textContent = `${Math.abs(rounded)} ${word} sharp. Loosen the peg slowly.`;
    }

    const nextHighlight = open ? open.string : 0;
    if (nextHighlight !== autoHighlight || hintChanged) {
      autoHighlight = nextHighlight;
      paintHeadstock();
    }
    paintMeter(cents < 0 ? 'flat' : 'sharp', cents, inTune);
  }

  function markDone(target) {
    phase = 'done';
    done[target.number] = true;
    recordTunerString(target.number);
    inTuneSince = 0;
    setTurnHint('hold');
    root.dataset.state = 'in-tune';
    el.verdict.textContent = 'IN TUNE';
    const next = nextUndone();
    el.detail.textContent = next
      ? `String ${target.number} is locked in. Next: string ${next.number}, the ${next.plain}.`
      : `String ${target.number} is locked in. All six strings are in tune.`;
    paintMeter('tune', 0, true);
    paintGuide();

    // Freeze the in-tune reading for about 3 seconds, then listen again.
    clearTimers();
    advanceTimer = window.setTimeout(() => {
      advanceTimer = 0;
      if (!running || phase !== 'done') return;
      if (allDone()) {
        showComplete();
        return;
      }
      const nextUp = nextUndone();
      if (!nextUp) {
        showComplete();
        return;
      }
      targetNumber = nextUp.number;
      tracker.setTarget(targetNumber);
      tracker.reset();
      enterWaiting();
    }, FREEZE_MS);
  }

  function freezeAuto() {
    phase = 'freeze';
    inTuneSince = 0;
    setTurnHint('hold');
    paintHeadstock();
    root.dataset.state = 'in-tune';
    el.verdict.textContent = 'IN TUNE';
    el.detail.textContent = 'Note locked. Frozen for a moment. Listening again soon.';
    paintMeter('tune', 0, true);
    clearTimers();
    advanceTimer = window.setTimeout(() => {
      advanceTimer = 0;
      if (!running || !autoMode || phase !== 'freeze') return;
      autoTracker.reset();
      autoHighlight = 0;
      enterAutoWaiting();
    }, FREEZE_MS);
  }

  function tuneAgain() {
    clearTimers();
    GUIDE.forEach((item) => { done[item.number] = false; });
    targetNumber = 1;
    tracker.setTarget(1);
    tracker.reset();
    autoTracker.reset();
    inTuneSince = 0;
    autoHighlight = 0;
    if (el.main) el.main.hidden = false;
    if (el.complete) el.complete.hidden = true;
    if (running) {
      if (autoMode) enterAutoWaiting();
      else enterWaiting();
    } else {
      showIdle();
    }
  }

  function jumpTo(number) {
    const item = guideFor(number);
    if (!GUIDE.some((entry) => entry.number === item.number)) return;
    clearTimers();
    if (autoMode) {
      autoMode = false;
      paintAutoButton();
    }
    if (done[item.number]) done[item.number] = false;
    targetNumber = item.number;
    tracker.setTarget(targetNumber);
    tracker.reset();
    autoTracker.reset();
    inTuneSince = 0;
    wrongShown = false;
    wrongKey = '';
    wrongAt = 0;
    wrongDismissedKey = '';
    autoHighlight = 0;
    if (running) {
      if (el.main) el.main.hidden = false;
      if (el.complete) el.complete.hidden = true;
      enterWaiting();
    } else {
      showIdle();
    }
  }

  function onJumpClick(event) {
    const button = event.target.closest('[data-string-jump]');
    if (!button) return;
    jumpTo(Number(button.dataset.stringJump));
  }

  function setAutoMode(on) {
    if (autoMode === on || starting) return;
    autoMode = on;
    clearTimers();
    tracker.reset();
    autoTracker.reset();
    inTuneSince = 0;
    wrongShown = false;
    wrongKey = '';
    wrongAt = 0;
    wrongDismissedKey = '';
    autoHighlight = 0;
    paintAutoButton();

    if (running) {
      if (el.main) el.main.hidden = false;
      if (el.complete) el.complete.hidden = true;
      if (autoMode) {
        enterAutoWaiting();
      } else {
        if (allDone()) {
          GUIDE.forEach((item) => { done[item.number] = false; });
          targetNumber = 1;
          tracker.setTarget(1);
        }
        enterWaiting();
      }
      return;
    }

    if (autoMode) {
      showIdle();
      start();
    } else {
      showIdle();
    }
  }

  function onAutoClick() {
    setAutoMode(!autoMode);
  }

  // -----------------------------------------------------------------------
  // Audio loop
  // -----------------------------------------------------------------------

  function loopGuided(result, now) {
    const snap = tracker.update(result, now, store.getTunerOffset(targetNumber), store.getTunerInTuneRange());
    const target = currentTarget();

    if (snap.wrong) {
      const key = String(snap.wrong.string);
      if (wrongShown) {
        if (wrongKey === key && now - wrongAt >= WRONG_HINT_MS) {
          wrongDismissedKey = key;
          clearWrongDisplay();
        }
      } else if (key !== wrongDismissedKey) {
        paintWrong(snap.wrong, target, now);
      }
      return;
    }

    wrongDismissedKey = '';
    if (wrongShown) clearWrongDisplay();

    if (!snap.locked) {
      if (phase === 'reading') enterWaiting();
      return;
    }

    paintReading(target, snap.cents, snap.inTune, snap.harmonic);

    if (result && snap.inTune) {
      if (!inTuneSince) inTuneSince = now;
      if (now - inTuneSince >= TUNE_HOLD_MS) markDone(target);
    } else {
      inTuneSince = 0;
    }
  }

  function loopAuto(result, now) {
    let centsOffset = 0;
    if (result && Number.isFinite(result.frequency) && result.frequency > 0) {
      const open = nearestOpenString(frequencyToNote(result.frequency).midi, GUIDE);
      if (open) centsOffset = store.getTunerOffset(open.string);
    }
    const snap = autoTracker.update(result, now, centsOffset, store.getTunerInTuneRange());
    if (!snap.locked) {
      if (phase === 'reading') enterAutoWaiting();
      return;
    }

    paintAutoReading(snap);

    if (result && snap.inTune) {
      if (!inTuneSince) inTuneSince = now;
      if (now - inTuneSince >= TUNE_HOLD_MS) freezeAuto();
    } else {
      inTuneSince = 0;
    }
  }

  function loop(now) {
    if (!running) return;
    raf = window.requestAnimationFrame(loop);
    if (phase === 'complete' || phase === 'done' || phase === 'freeze') return;
    if (now - lastDetect < DETECT_EVERY_MS) return;
    lastDetect = now;
    if (!analyser || !ctx || !buffer) return;

    analyser.getFloatTimeDomainData(buffer);
    const result = detectPitch(buffer, ctx.sampleRate, PITCH_OPTIONS);
    if (autoMode) loopAuto(result, now);
    else loopGuided(result, now);
  }

  function releaseAudio() {
    running = false;
    starting = false;
    window.cancelAnimationFrame(raf);
    raf = 0;
    if (source) {
      try { source.disconnect(); } catch { /* already gone */ }
      source = null;
    }
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      stream = null;
    }
    if (ctx) {
      const old = ctx;
      ctx = null;
      old.close().catch(() => {});
    }
    analyser = null;
    buffer = null;
  }

  function stop() {
    clearTimers();
    releaseAudio();
    tracker.reset();
    autoTracker.reset();
    setTurnHint('ready');
    inTuneSince = 0;
    autoHighlight = 0;
    wrongShown = false;
    wrongKey = '';
    wrongAt = 0;
    wrongDismissedKey = '';
    el.toggle.disabled = false;
    el.toggle.textContent = 'Start tuner';
    el.toggle.classList.remove('is-listening');
    // If the last session finished all six strings, start fresh next time.
    if (allDone()) {
      GUIDE.forEach((item) => { done[item.number] = false; });
      targetNumber = 1;
      tracker.setTarget(1);
    }
    showIdle();
  }

  async function start() {
    if (starting || running) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showError('This browser cannot use the microphone. Open the app in Safari and try again.');
      return;
    }

    clearTimers();
    // Start fresh if the last session was complete. Otherwise keep tuning progress.
    if (allDone()) {
      GUIDE.forEach((item) => { done[item.number] = false; });
      targetNumber = 1;
      tracker.setTarget(1);
    }
    tracker.reset();
    autoTracker.reset();
    inTuneSince = 0;
    autoHighlight = 0;
    wrongShown = false;
    wrongKey = '';
    wrongAt = 0;
    wrongDismissedKey = '';
    phase = 'starting';
    paintGuide();

    starting = true;
    el.toggle.disabled = true;
    el.toggle.textContent = 'Opening mic...';
    setChip('starting', 'STARTING');
    if (el.main) el.main.hidden = false;
    if (el.complete) el.complete.hidden = true;
    el.verdict.textContent = 'ALLOW MIC';
    el.detail.textContent = 'Tap Allow when your phone asks.';
    el.hint.textContent = 'The microphone is only used while the tuner is on.';
    paintMeter('off');

    try {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) throw new Error('no-audio');
      ctx = new AudioCtor();
      ctx.resume().catch(() => {});

      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false
        },
        video: false
      });

      if (!ctx) {
        // The user left the page while the permission box was open.
        stream.getTracks().forEach((track) => track.stop());
        stream = null;
        starting = false;
        return;
      }

      await ctx.resume().catch(() => {});
      source = ctx.createMediaStreamSource(stream);
      analyser = ctx.createAnalyser();
      analyser.fftSize = 4096;
      analyser.smoothingTimeConstant = 0;
      source.connect(analyser);
      buffer = new Float32Array(analyser.fftSize);

      starting = false;
      running = true;
      lastDetect = 0;
      tracker.reset();
      autoTracker.reset();
      inTuneSince = 0;
      autoHighlight = 0;
      el.toggle.disabled = false;
      el.toggle.textContent = 'Stop tuner';
      el.toggle.classList.add('is-listening');
      setChip('on', 'MIC ON');
      if (autoMode) enterAutoWaiting();
      else enterWaiting();
      raf = window.requestAnimationFrame(loop);
    } catch (error) {
      releaseAudio();
      const name = error && error.name ? error.name : '';
      let message = 'The tuner could not open the microphone. Try again.';
      if (name === 'NotAllowedError' || name === 'SecurityError') {
        message = 'The microphone is blocked. Allow it for this page in Safari, then try again.';
      } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        message = 'No microphone was found on this phone.';
      } else if (error && error.message === 'no-audio') {
        message = 'This browser cannot play audio. Open the app in Safari and try again.';
      }
      showError(message);
    }
  }

  function onToggle() {
    if (running) stop();
    else start();
  }

  function onVisibility() {
    if (document.hidden && (running || starting)) stop();
  }

  function onAgain() {
    tuneAgain();
  }

  function paintTuning() {
    if (el.tuningSelect) el.tuningSelect.value = tuning.id;
    if (el.tuningDesc) el.tuningDesc.textContent = tuning.description;
    if (el.tuningNotes) el.tuningNotes.innerHTML = tuningNotesHTML(tuning);
    if (el.lowHelp) el.lowHelp.textContent = lowHelpFor(tuning);
  }

  function setTuning(nextId) {
    const next = getTuning(nextId);
    if (next.id === tuning.id) return;
    tuning = next;
    store.setTunerTuning(tuning.id);
    GUIDE = buildGuide(tuning);
    clearTimers();
    GUIDE.forEach((item) => { done[item.number] = false; });
    targetNumber = 1;
    tracker.setStrings(GUIDE);
    tracker.setTarget(1);
    tracker.reset();
    autoTracker.reset();
    inTuneSince = 0;
    autoHighlight = 0;
    wrongShown = false;
    wrongKey = '';
    wrongAt = 0;
    wrongDismissedKey = '';
    setTurnHint('ready');
    lastHeadstockKey = '';
    el.note.dataset.wide = 'false';
    paintTuning();
    if (running) {
      if (autoMode) enterAutoWaiting();
      else enterWaiting();
    } else {
      showIdle();
    }
    paintHeadstock(true);
  }

  function onTuningChange() {
    if (el.tuningSelect) setTuning(el.tuningSelect.value);
  }

  el.toggle.addEventListener('click', onToggle);
  if (el.auto) el.auto.addEventListener('click', onAutoClick);
  if (el.again) el.again.addEventListener('click', onAgain);
  if (el.tuningSelect) el.tuningSelect.addEventListener('change', onTuningChange);
  document.addEventListener('visibilitychange', onVisibility);
  setupJumps();
  paintTuning();
  tracker.setTarget(targetNumber);
  paintAutoButton();
  showIdle();

  return {
    destroy() {
      clearTimers();
      el.toggle.removeEventListener('click', onToggle);
      if (el.auto) el.auto.removeEventListener('click', onAutoClick);
      if (el.again) el.again.removeEventListener('click', onAgain);
      if (el.tuningSelect) el.tuningSelect.removeEventListener('change', onTuningChange);
      if (el.jumps) el.jumps.removeEventListener('click', onJumpClick);
      document.removeEventListener('visibilitychange', onVisibility);
      releaseAudio();
    }
  };
}
