// Tools tab: tuner with tunings, metronome with tap tempo, chord listener and chord library.

import { CHORD_LIBRARY, CHORD_LIBRARY_STATS, LIBRARY_ROOTS, LIBRARY_TYPES, libraryChord } from '../chord-library.js';
import { chordDiagram } from '../diagrams.js';
import { esc, topbar } from '../ui.js';
import { icon } from '../icons.js';
import { createReferenceNotes, createTuner, referenceNotesMarkup, tuningNotesHTML } from '../tuner.js';
import { TUNINGS, getTuning } from '../tuner-engine.js';
import { createMetronome, readSpeedBuilderSettings } from '../metronome.js';
import { store } from '../store.js';
import { setupTapTempo } from '../tap-tempo.js';
import { setupChordListener } from '../chord-listener.js';
import { chordTypeNoteNames, chordHearControlsMarkup, bindChordHearControls, playChordShape, playChordSlowly, stopSlowChord, stopHearChord } from '../chord-preview.js';
import { showToast } from '../toast.js';
import { playTimerChime } from '../sound.js';
import { addPracticeSession, formatClock } from '../practice-timer.js';
import { chartChordNames, chordIdForKnown, chordKnownInList, knownChordSet, looseChordName, readActiveKnownChordList } from '../known-chords-filter.js';
import { bindChordPrint, chordPrintButtonMarkup } from '../chord-print.js';
import { isSmallHandChord } from '../small-hand.js';
import { CHORD_WARMUPS } from '../chord-warmups.js';

const TOOL_TABS = [
  { id: 'tuner', label: 'Tuner', icon: 'wave' },
  { id: 'metronome', label: 'Metronome', icon: 'metro' },
  { id: 'chords', label: 'Chords', icon: 'grid' }
];

const FINGER_FILTERS = [
  { id: 'all', label: 'All chords' },
  { id: 'three', label: '3 fingers or fewer' },
  { id: 'two', label: '2 fingers or fewer' },
  { id: 'easy', label: 'Easy shapes only' }
];

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'easy', label: 'Easy way' },
  { id: 'open', label: 'Open' },
  { id: 'power', label: 'Power' },
  { id: 'barre', label: 'Barre' },
  { id: 'starred', label: 'Starred' },
  { id: 'learned', label: 'Learned' },
  { id: 'small', label: 'Small hands' }
];

// In-memory only: keeps the toggle on while moving between pages, with no saved key.
let stillToLearnOn = false;
let practiceModeOn = false;
let chordReviewExpanded = false;

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

const CHORD_CATEGORIES = [
  {
    id: 'open',
    label: 'Open chords',
    note: 'Open chords use open strings. You can strum them without pressing every string.'
  },
  {
    id: 'barre',
    label: 'Barre chords',
    note: 'A barre chord uses one finger laid flat across more than one string. Your index finger does the barre. Cards marked Start here may show a small-hand shape that skips the barre.'
  },
  {
    id: 'power',
    label: 'Power chords',
    note: 'A power chord has two notes: the root and the fifth. It sounds strong and works well in rock.'
  },
  {
    id: 'rest',
    label: 'More chords',
    note: 'Other shapes that do not fit the open, barre or power groups.'
  }
];

const TOOL_TIMER_MINUTES = [1, 2, 5, 10, 15];
const TOOL_TIMER_DEFAULT = 5;

const TUNER_TICK_COUNT = 21;

function rulerTicks() {
  const center = Math.floor(TUNER_TICK_COUNT / 2);
  return Array.from({ length: TUNER_TICK_COUNT }, (_, index) => (
    `<span class="tuner-tick${index === center ? ' is-center' : ''}" aria-hidden="true"></span>`
  )).join('');
}

function chordShapeCount(chords) {
  return chords.reduce((total, chord) => total + chordShapes(chord).length, 0);
}

function tunerMarkup() {
  const tuning = getTuning(store.getTunerTuning());
  return `
    <section class="tool-panel" aria-label="Tuner">
      <section class="sheet tuning-card" aria-labelledby="tuning-title">
        <div class="section-head">
          <div>
            <p class="eyebrow">Tuning</p>
            <h2 id="tuning-title">Pick a tuning</h2>
          </div>
        </div>
        <p class="section-copy tuning-copy">Tuning means the note each string makes when you play it open. Pick one. Standard is the normal tuning.</p>
        <label class="song-field tuning-field">
          <span class="song-field-label">Tuning</span>
          <select data-tuning-select aria-label="Choose a tuning">
            ${TUNINGS.map((item) => (
              `<option value="${esc(item.id)}"${item.id === tuning.id ? ' selected' : ''}>${esc(item.name)}</option>`
            )).join('')}
          </select>
        </label>
        <p class="tuning-desc" data-tuning-desc>${esc(tuning.description)}</p>
        <div class="tuning-notes" data-tuning-notes aria-label="Open string notes, thick to thin">${tuningNotesHTML(tuning)}</div>
      </section>

      <div class="tuner-card" data-tuner data-state="idle">
        <div class="tuner-top">
          <span class="mic-chip" data-tuner-chip data-state="off"><span class="mic-dot" aria-hidden="true"></span><span data-tuner-chip-text>MIC OFF</span></span>
          <span class="tuner-mode" data-tuner-mode>Guided tuning</span>
        </div>
        <div class="tuner-main" data-tuner-main>
          <div class="tuner-guide" data-tuner-guide>
            <div class="tuner-guide-top">
              <p class="eyebrow" data-tuner-step>String 1 of 6</p>
              <span class="tuner-done-count" data-tuner-count>0 of 6 done</span>
            </div>
            <h2 class="tuner-string" data-tuner-string>Thin high E</h2>
            <p class="tuner-ask" data-tuner-ask>Pluck string 1, the thin high E.</p>
          </div>

          <div class="tuner-box" data-tuner-meter data-tone="off">
            <div class="tuner-ruler" aria-hidden="true">
              <span class="tuner-end-tick"></span>
              <span class="tuner-ticks">${rulerTicks()}</span>
              <span class="tuner-end-tick"></span>
              <span class="tuner-needle" data-tuner-needle></span>
            </div>
            <div class="tuner-scale" aria-hidden="true"><span>Flat</span><span>0</span><span>Sharp</span></div>
          </div>

          <div class="tuner-neck">
            <div class="tuner-headstock" data-tuner-headstock></div>
          </div>

          <div class="tuner-readout">
            <div class="tuner-note-pill" data-tuner-note-pill>
              <span class="tuner-note" data-tuner-note>?</span><span class="tuner-octave" data-tuner-octave></span>
            </div>
            <div class="tuner-verdict" data-tuner-verdict>READY TO TUNE</div>
            <div class="tuner-detail" data-tuner-detail>Tap Start tuner. First up: string 1, the thin high E.</div>
          </div>

          <p class="tuner-hint" data-tuner-hint>No sign-up. The microphone is only used while the tuner is on.</p>
          <p class="tuner-low-e-help" data-tuner-low-e-help>Low E is deep. Pluck nearer the bridge and hold the phone close to the body.</p>
        </div>
        <div class="tuner-complete" data-tuner-complete hidden>
          <span class="complete-badge" aria-hidden="true">${icon('check')}</span>
          <p class="eyebrow">Tuning complete</p>
          <h2 data-tuner-complete-title>All six strings in tune!</h2>
          <p class="tuner-complete-copy">Every string is in tune. Great job. Now make some noise.</p>
          <button type="button" class="btn btn-secondary btn-block" data-tuner-again>Tune again ${icon('reset')}</button>
        </div>
        <div class="tuner-actions">
          <button type="button" class="btn btn-primary btn-block" data-tuner-toggle>Start tuner</button>
          <button type="button" class="btn btn-secondary btn-block tuner-auto-btn" data-tuner-auto aria-pressed="false">${icon('wave')} <span data-tuner-auto-label>Auto tune</span></button>
        </div>
      </div>

      ${referenceNotesMarkup()}

      <div class="sheet strip-card">
        <div class="section-head">
          <h2>Six strings</h2>
          <span class="section-meta">1 → 6</span>
        </div>
        <p class="jump-line">Jump to a string:</p>
        <div class="string-jump" role="group" aria-label="Jump to a string" data-tuner-jumps></div>
        <p class="strip-note">Tune string 1 first, then 2, 3, 4, 5 and 6. Turn each peg until the note turns bright and gets a tick.</p>
      </div>
    </section>`;
}

function toolTimerMarkup() {
  return `
    <section class="sheet tool-timer-card" data-tool-timer data-timer-phase="idle" aria-labelledby="tool-timer-title">
      <div class="section-head tool-timer-head">
        <div>
          <p class="eyebrow">Practice timer</p>
          <h2 id="tool-timer-title">Focus for a few minutes</h2>
        </div>
        <span class="tag tag-ghost" data-tool-timer-tag>Ready</span>
      </div>
      <div class="tool-timer-readout">
        <span class="tool-timer-label" data-tool-timer-label>Time left</span>
        <strong class="tool-timer-display" data-tool-timer-display role="timer" aria-live="off">05:00</strong>
      </div>
      <div class="tool-timer-picks" role="group" aria-label="Pick practice timer minutes">
        ${TOOL_TIMER_MINUTES.map((minutes) => `
          <button type="button" class="tool-timer-pick${minutes === TOOL_TIMER_DEFAULT ? ' is-active' : ''}" data-tool-timer-minutes="${minutes}" aria-pressed="${minutes === TOOL_TIMER_DEFAULT ? 'true' : 'false'}">
            <span>${minutes}</span><small>min</small>
          </button>`).join('')}
      </div>
      <div class="tool-timer-up" data-tool-timer-up role="status" aria-live="polite" hidden>
        <strong>Time is up!</strong>
        <span data-tool-timer-up-sub>Nice work. Tap Log these minutes to save it.</span>
      </div>
      <div class="tool-timer-actions">
        <button type="button" class="btn btn-primary tool-timer-start" data-tool-timer-start>Start</button>
        <button type="button" class="btn btn-secondary tool-timer-pause" data-tool-timer-pause hidden>Pause</button>
        <button type="button" class="btn btn-primary tool-timer-log" data-tool-timer-log hidden>Log these minutes</button>
        <button type="button" class="btn btn-secondary tool-timer-reset" data-tool-timer-reset hidden>Reset</button>
      </div>
      <p class="fineprint tool-timer-status" data-tool-timer-status role="status" aria-live="polite">Pick 1 to 15 minutes, then tap Start.</p>
      <p class="fineprint tool-timer-note">The timer runs while this page stays open. Practice is saved only when you tap Log these minutes.</p>
    </section>`;
}

// Reads only the saved metronome key through the shared store. No other key is read or written here.
function readLastMetronome() {
  const settings = store.getMetronomeSettings();
  return { bpm: settings.bpm, signature: settings.timeSignature };
}

function metronomeMarkup(settings = {}) {
  const saved = settings && typeof settings === 'object' ? settings : {};
  const lastTempo = readLastMetronome();
  const speed = readSpeedBuilderSettings();
  const presets = [
    [60, 'Slow'],
    [90, 'Steady'],
    [120, 'Rock'],
    [160, 'Fast']
  ];
  const beatChoices = [
    [4, '4/4'],
    [3, '3/4'],
    [6, '6/8']
  ];
  const rhythmChoices = [
    ['quarter', 'Quarter notes'],
    ['eighth', 'Eighth notes'],
    ['triplet', 'Eighth-note triplets']
  ];
  const soundChoices = [
    ['plain', 'Plain click'],
    ['wood', 'Wood block'],
    ['drum', 'Low drum']
  ];
  const countInChoices = [
    [0, 'Off'],
    [1, '1 bar'],
    [2, '2 bars']
  ];
  const rawBpm = Number(saved.bpm);
  const bpm = Number.isFinite(rawBpm) ? Math.min(220, Math.max(40, Math.round(rawBpm))) : 100;
  const safeSignature = beatChoices.some(([, sig]) => sig === saved.timeSignature) ? saved.timeSignature : '4/4';
  const savedBeats = Number(saved.beatsPerBar);
  const beatCount = savedBeats === 3 || savedBeats === 4 || savedBeats === 6
    ? savedBeats
    : safeSignature === '6/8' ? 6 : safeSignature === '3/4' ? 3 : 4;
  const accentOn = saved.accentFirstBeat !== false;
  const rhythm = saved.rhythm === 'quarter' || saved.rhythm === 'eighth' || saved.rhythm === 'triplet'
    ? saved.rhythm
    : saved.subdivision === true ? 'eighth' : 'quarter';
  const rawVolume = Number(saved.volume);
  const volume = Number.isFinite(rawVolume) ? Math.min(100, Math.max(0, Math.round(rawVolume))) : 100;
  const sound = saved.sound === 'wood' || saved.sound === 'drum' ? saved.sound : 'plain';
  const countInBars = Number(saved.countInBars) === 1 || Number(saved.countInBars) === 2 ? Number(saved.countInBars) : 0;
  const dots = Array.from({ length: beatCount }, (_, index) => (
    `<span class="beat-dot${accentOn && index === 0 ? ' is-accent' : ''}" data-beat-dot data-beat-index="${index}"><span>${index + 1}</span></span>`
  )).join('');
  const hint = !accentOn
    ? `${beatCount} beats in a bar. Accent is off.`
    : safeSignature === '6/8'
      ? '6 beats in a bar. Beat 1 is strongest. Beat 4 is a little stronger than the rest.'
      : `${beatCount} beats in a bar. The first click is higher.`;

  return `
    <section class="tool-panel" aria-label="Metronome">
      <a class="trainer-tools-link" href="#/ear-training" data-ear-tools-link>
        <span class="trainer-tools-icon" aria-hidden="true">${icon('wave')}</span>
        <span class="trainer-tools-copy">
          <strong>Ear Training</strong>
          <span>Hear one chord. Tap its name from 3, 4 or 6 choices. No mic needed.</span>
        </span>
        <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
      </a>
      <div class="metro-card" data-metro data-playing="false">
        <div class="metro-top">
          <span class="eyebrow">Tempo</span>
          <span class="metro-word" data-metro-word>Steady</span>
        </div>
        <div class="metro-set">
          <button type="button" class="round-btn" data-metro-minus aria-label="One beat slower">−</button>
          <div class="metro-value">
            <strong data-metro-num>${bpm}</strong>
            <span>BPM</span>
          </div>
          <button type="button" class="round-btn" data-metro-plus aria-label="One beat faster">+</button>
        </div>
        <div class="metro-controls-row">
          <div class="metro-range-col">
            <input class="range" type="range" min="40" max="220" step="1" value="${bpm}" data-metro-range aria-label="Tempo, 40 to 220 beats per minute">
            <div class="range-ends" aria-hidden="true"><span>40</span><span>220</span></div>
          </div>
          <div class="metro-tap" data-tap-tempo>
            <button type="button" class="tap-pad" data-tap-pad aria-label="Tap tempo: tap in time to set the metronome tempo">
              <span class="tap-pad-icon" aria-hidden="true">${icon('metro')}</span>
              <strong>Tap</strong>
            </button>
            <p class="tap-status" data-tap-status role="status" aria-live="polite">Tap in time with the song.</p>
            <button type="button" class="tap-reset" data-tap-reset>Reset taps</button>
          </div>
        </div>
        <div class="metro-rhythm-row">
          <span class="eyebrow" id="metro-rhythm-label">Rhythm</span>
          <div class="metro-rhythm-group" role="group" aria-labelledby="metro-rhythm-label" data-metro-rhythm-group>
            ${rhythmChoices.map(([id, label]) => `<button type="button" class="metro-rhythm-btn${id === rhythm ? ' is-active' : ''}" data-metro-rhythm="${id}" aria-pressed="${id === rhythm ? 'true' : 'false'}">${label}</button>`).join('')}
          </div>
        </div>
        <div class="metro-sig-row">
          <span class="eyebrow" id="metro-sig-label">Beats per bar</span>
          <div class="metro-sig-group" role="group" aria-labelledby="metro-sig-label" data-metro-sig-group>
            ${beatChoices.map(([count, sig]) => `<button type="button" class="metro-sig-btn${count === beatCount ? ' is-active' : ''}" data-metro-sig="${sig}" data-metro-beats="${count}" aria-pressed="${count === beatCount ? 'true' : 'false'}" aria-label="${count} beats per bar">${count}</button>`).join('')}
          </div>
        </div>
        <div class="metro-sound-row">
          <span class="eyebrow" id="metro-sound-label">Click sound</span>
          <div class="metro-sound-group" role="group" aria-labelledby="metro-sound-label" data-metro-sound-group>
            ${soundChoices.map(([id, label]) => `<button type="button" class="metro-sound-btn${id === sound ? ' is-active' : ''}" data-metro-sound="${id}" aria-pressed="${id === sound ? 'true' : 'false'}">${label}</button>`).join('')}
          </div>
        </div>
        <div class="metro-countin-row">
          <span class="eyebrow" id="metro-countin-label">Count me in</span>
          <div class="metro-countin-group" role="group" aria-labelledby="metro-countin-label" data-metro-countin-group>
            ${countInChoices.map(([bars, label]) => `<button type="button" class="metro-countin-btn${bars === countInBars ? ' is-active' : ''}" data-metro-countin="${bars}" aria-pressed="${bars === countInBars ? 'true' : 'false'}">${label}</button>`).join('')}
          </div>
        </div>
        <div class="metro-options" data-metro-options>
          <label class="switch-row metro-option-row">
            <span class="metro-option-copy">
              <span class="metro-option-title">Accent the first beat</span>
              <span class="metro-option-note">Beat 1 is louder and higher. Other clicks stay even.</span>
            </span>
            <span class="metro-option-state" data-metro-accent-state>${accentOn ? 'On' : 'Off'}</span>
            <input type="checkbox" data-metro-accent aria-label="Accent the first beat"${accentOn ? ' checked' : ''}>
            <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
          </label>
          <label class="metro-volume-row">
            <span class="metro-volume-head">
              <span class="metro-option-title">Volume</span>
              <span class="metro-option-state" data-metro-volume-value>${volume === 0 ? 'Off' : `${volume}%`}</span>
            </span>
            <input class="range metro-volume-range" type="range" min="0" max="100" step="1" value="${volume}" data-metro-volume aria-label="Volume">
          </label>
        </div>
        <div class="beat-dots metro-big-beats" data-metro-big-beats data-beats="${beatCount}" data-accent="${accentOn ? 'on' : 'off'}" aria-hidden="true">${dots}</div>
        <button type="button" class="btn btn-primary btn-block" data-metro-toggle aria-pressed="false">
          <span class="toggle-icon toggle-play" aria-hidden="true"></span> Start click
        </button>
        <p class="metro-hint" data-metro-hint>${hint}</p>
        <p class="metro-countin-status" data-metro-status role="status" aria-live="polite" hidden></p>
      </div>

      <section class="sheet speed-builder-card" data-speed-builder data-enabled="${speed.enabled ? 'true' : 'false'}" data-running="false" data-at-target="false" aria-labelledby="speed-builder-title">
        <div class="speed-builder-head">
          <div>
            <p class="eyebrow">Metronome option</p>
            <h2 id="speed-builder-title">Speed builder</h2>
          </div>
          <label class="switch-row speed-builder-switch">
            <span class="speed-builder-state" data-speed-toggle-state>${speed.enabled ? 'On' : 'Off'}</span>
            <input type="checkbox" data-speed-toggle aria-label="Speed builder"${speed.enabled ? ' checked' : ''}>
            <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
          </label>
        </div>
        <p class="speed-builder-help" data-speed-help>Play along. The click gets faster every few bars. Stop and start to go back to the slow speed.</p>
        <div class="speed-builder-fields">
          <label class="speed-field">
            <span class="speed-field-label">Start speed <span class="speed-field-unit">BPM</span></span>
            <input type="number" inputmode="numeric" min="40" max="220" step="1" value="${speed.startBpm}" data-speed-start aria-label="Start speed in beats per minute">
          </label>
          <label class="speed-field">
            <span class="speed-field-label">Target speed <span class="speed-field-unit">BPM</span></span>
            <input type="number" inputmode="numeric" min="40" max="220" step="1" value="${speed.targetBpm}" data-speed-target aria-label="Target speed in beats per minute">
          </label>
          <label class="speed-field">
            <span class="speed-field-label">Bars before step up</span>
            <input type="number" inputmode="numeric" min="1" max="32" step="1" value="${speed.bars}" data-speed-bars aria-label="Bars before step up">
          </label>
        </div>
        <p class="speed-builder-live" data-speed-status role="status" aria-live="polite" hidden>
          <span class="speed-builder-line" data-speed-line>Speed ${speed.startBpm}, target ${speed.targetBpm}</span>
          <span class="speed-builder-target" data-speed-at-target hidden>at ${speed.targetBpm}</span>
        </p>
        <p class="speed-builder-note">Each step adds 4 BPM. It stops at the target.</p>
      </section>

      <div class="quick-grid" role="group" aria-label="Tempo presets">
        ${presets.map(([value, label]) => (
          `<button type="button" class="quick-btn" data-quick="${value}"><strong>${value}</strong><span>${label}</span></button>`
        )).join('')}
      </div>

      <p class="metro-last-tempo" data-metro-last-tempo>
        <span>Last tempo: <strong data-metro-last-value>${lastTempo.bpm} BPM · ${lastTempo.signature}</strong></span>
        <button type="button" class="metro-last-load" data-metro-last-load aria-label="Load last tempo ${lastTempo.bpm} BPM in ${lastTempo.signature}">Load</button>
      </p>

      ${toolTimerMarkup()}
    </section>`;
}

function searchTokens(query) {
  const clean = String(query || '')
    .toLowerCase()
    .replaceAll('♯', '#')
    .replaceAll('♭', 'b')
    .trim();
  return clean ? clean.split(/\s+/).filter(Boolean) : [];
}

function chordCategory(chord) {
  if (chord.type === 'power') return 'power';
  if (chord.hasOpen || chord.easyOpen) return 'open';
  if (chord.hasBarre) return 'barre';
  return 'rest';
}

function chordMatches(chord, state, tokens, marks) {
  if (state.type !== 'all' && chord.type !== state.type) return false;
  if (state.root !== 'all' && chord.root !== state.root) return false;
  if (!chordFingerMatches(chord, state.finger)) return false;
  if (state.letter !== 'all' && !chord.root.startsWith(state.letter)) return false;
  if (state.easy && !chord.easyOpen) return false;
  if (state.quick === 'open' && !(chord.hasOpen || chord.easyOpen)) return false;
  if (state.quick === 'power' && chord.type !== 'power') return false;
  if (state.quick === 'barre' && !chord.hasBarre) return false;
  if (state.quick === 'starred' && !marks.starred[chord.id]) return false;
  if (state.quick === 'learned' && !marks.learned[chord.id]) return false;
  if (state.quick === 'small' && !isSmallHandChord(chord)) return false;
  if (state.quick === 'easy' && !chord.shapes.some((shape) => shape.isEasy)) return false;
  const words = chord.searchText.split(/\s+/);
  return tokens.every((token) => {
    if (/^[a-g]$/.test(token)) return chord.root.toLowerCase().startsWith(token);
    return words.some((word) => word === token || (token.length >= 2 && word.startsWith(token)));
  });
}

function chordShapes(chord) {
  const shapes = chord.shapes.map((shape) => ({
    ...shape,
    isEasy: Boolean(shape.isEasy),
    smallHand: Boolean(shape.smallHand),
    isFull: false,
    isDefault: false
  }));
  const hasEasy = shapes.some((shape) => shape.isEasy);
  const easyIndex = shapes.findIndex((shape) => shape.isEasy);
  const ordered = easyIndex > 0
    ? [shapes[easyIndex], ...shapes.filter((_, index) => index !== easyIndex)]
    : shapes;
  return ordered.map((shape, index) => ({
    ...shape,
    isEasy: Boolean(shape.isEasy) && index === 0,
    isDefault: hasEasy ? (index === 0 && Boolean(shape.isEasy)) : index === 0
  }));
}

// A stable id for a fingering. Frets run low E to high e; the same shape keeps
// its id across reloads, keys and left-handed view.
function shapeFingeringId(shape) {
  return shape.frets.join(',');
}

function chordFingerShape(chord) {
  return chordShapes(chord)[0] || null;
}

function shapeFingerCount(shape) {
  const seen = new Set();
  for (const finger of shape && shape.fingers ? shape.fingers : []) {
    const label = String(finger == null ? '' : finger).trim();
    if (!label || label === '0') continue;
    seen.add(label);
  }
  return seen.size;
}

function shapeIsOpenPositionNoBarre(shape) {
  if (!shape || shape.barre) return false;
  const frets = Array.isArray(shape.frets) ? shape.frets : [];
  const pressed = frets.filter((fret) => Number.isInteger(fret) && fret > 0);
  if (!pressed.length || !frets.includes(0)) return false;
  return Math.max(...pressed) <= 3;
}

function chordFingerMatches(chord, filter) {
  if (filter === 'all') return true;
  const shape = chordFingerShape(chord);
  if (!shape) return false;
  if (filter === 'three') return shapeFingerCount(shape) <= 3;
  if (filter === 'two') return shapeFingerCount(shape) <= 2;
  if (filter === 'easy') return shapeIsOpenPositionNoBarre(shape);
  return true;
}

function nextChordHref(chord) {
  return `#/tools/chords/${encodeURIComponent(chord.id)}`;
}

function chordSongsHref(chord) {
  return `#/songs?chord=${encodeURIComponent(chord.name)}`;
}

const TOP_SONG_LIMIT = 5;
const TOP_SONGS_OPENED_KEY = 'loud.songOpened.v1';
const TOP_SONGS_RECENT_KEY = 'loud.recentSongs.v1';
let toolSongsById = null;
let songCatalogLoadPromise = null;
let chordSongsApi = null;
let chordSongsLoadPromise = null;
let chordPracticeApi = null;
let chordPracticeLoadPromise = null;

// Song data and chord song helpers load after the first chord cards are on
// screen. The first paint only parses chord shapes and diagrams.
function loadSongCatalog() {
  if (toolSongsById) return Promise.resolve(toolSongsById);
  if (!songCatalogLoadPromise) {
    songCatalogLoadPromise = import('../song-data.js').then(({ SONGS }) => {
      if (!toolSongsById) toolSongsById = new Map(SONGS.map((song) => [song.id, song]));
      return toolSongsById;
    }).catch((err) => {
      songCatalogLoadPromise = null;
      throw err;
    });
  }
  return songCatalogLoadPromise;
}

function loadChordSongsApi() {
  if (chordSongsApi) return Promise.resolve(chordSongsApi);
  if (!chordSongsLoadPromise) {
    chordSongsLoadPromise = import('../chord-songs.js').then((mod) => {
      chordSongsApi = mod;
      return mod;
    }).catch((err) => {
      chordSongsLoadPromise = null;
      throw err;
    });
  }
  return chordSongsLoadPromise;
}

function loadChordPracticeApi() {
  if (chordPracticeApi) return Promise.resolve(chordPracticeApi);
  if (!chordPracticeLoadPromise) {
    chordPracticeLoadPromise = import('../chord-practice-songs.js').then((mod) => {
      chordPracticeApi = mod;
      return mod;
    }).catch((err) => {
      chordPracticeLoadPromise = null;
      throw err;
    });
  }
  return chordPracticeLoadPromise;
}

function readToolJson(key) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function topOpenedSongs(songMap = toolSongsById) {
  if (!songMap || !songMap.size) return [];
  const counts = new Map();
  const recentOrder = new Map();
  const savedOpened = readToolJson(TOP_SONGS_OPENED_KEY);
  if (savedOpened && typeof savedOpened === 'object' && !Array.isArray(savedOpened)) {
    for (const [songId, value] of Object.entries(savedOpened)) {
      if (!songMap.has(songId) || !value) continue;
      const number = typeof value === 'number' && Number.isFinite(value) ? Math.floor(value) : 1;
      if (number > 0) counts.set(songId, Math.max(counts.get(songId) || 0, number));
    }
  }
  const recentSaved = readToolJson(TOP_SONGS_RECENT_KEY);
  if (Array.isArray(recentSaved)) {
    const recentCounts = new Map();
    recentSaved.forEach((entry, index) => {
      const songId = entry && typeof entry.id === 'string' ? entry.id.trim() : '';
      if (!songId || !songMap.has(songId)) return;
      if (!recentOrder.has(songId)) recentOrder.set(songId, index);
      recentCounts.set(songId, (recentCounts.get(songId) || 0) + 1);
    });
    for (const [songId, count] of recentCounts) {
      counts.set(songId, Math.max(counts.get(songId) || 0, count));
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1]
      || (recentOrder.get(a[0]) ?? Number.MAX_SAFE_INTEGER) - (recentOrder.get(b[0]) ?? Number.MAX_SAFE_INTEGER)
      || songMap.get(a[0]).title.localeCompare(songMap.get(b[0]).title))
    .slice(0, TOP_SONG_LIMIT)
    .map(([songId]) => songMap.get(songId));
}

function unknownChordsInTopSongs(songMap = toolSongsById) {
  const songs = topOpenedSongs(songMap);
  if (!songs.length) return { songs, chords: [] };
  const knownList = readActiveKnownChordList();
  const chords = [];
  const seen = new Set();
  for (const song of songs) {
    for (const name of chartChordNames(song)) {
      const id = chordIdForKnown(looseChordName(name));
      const chord = id ? libraryChord(id) : null;
      if (!chord || seen.has(chord.id)) continue;
      if (chordKnownInList(chord, knownList)) continue;
      seen.add(chord.id);
      chords.push(chord);
    }
  }
  return { songs, chords };
}

function topSongChordsMarkup(songMap = toolSongsById) {
  const { songs, chords } = unknownChordsInTopSongs(songMap);
  if (!chords.length) {
    const emptyLine = songs.length
      ? 'You know every chord in your most-opened songs.'
      : 'Open a song and the chords you do not know yet will show here.';
    return `
      <section class="sheet top-song-chords is-empty" data-top-song-chords data-top-song-count="${songs.length}" data-top-song-unknown="0" aria-labelledby="top-song-chords-title">
        <p class="top-song-chords-kicker">From songs you open</p>
        <h2 id="top-song-chords-title">Chords in your most-opened songs</h2>
        <p class="top-song-chords-empty" data-top-song-chords-empty>${esc(emptyLine)}</p>
      </section>`;
  }
  return `
    <section class="sheet top-song-chords" data-top-song-chords data-top-song-count="${songs.length}" data-top-song-unknown="${chords.length}" aria-labelledby="top-song-chords-title">
      <p class="top-song-chords-kicker">From songs you open</p>
      <h2 id="top-song-chords-title">Chords in your most-opened songs</h2>
      <p class="top-song-chords-copy">Chords you do not know yet. Tap one to open its chord page.</p>
      <div class="top-song-chords-links">
        ${chords.map((chord) => `<a class="top-song-chord-link" href="#/tools/chords/${encodeURIComponent(chord.id)}" data-top-song-chord="${esc(chord.name)}" aria-label="Open ${esc(chord.name)} chord">${esc(chord.name)}</a>`).join('')}
      </div>
    </section>`;
}

function chordReviewBarreLinkMarkup() {
  return `<div class="chord-review-barre">
      <p>Barre chords with small hands? Take them one at a time, with an easy version for each.</p>
      <a class="btn btn-secondary btn-block" href="#/barre-help" data-chord-review-barre-link>Open Barre Chord Helper ${icon('arrowRight')}</a>
      <a class="btn btn-secondary btn-block chord-review-notes-link" href="#/learn/notes" data-chord-review-notes-link>Open Fretboard Note Map ${icon('arrowRight')}</a>
    </div>`;
}

function chordReviewLoadingMarkup() {
  return `
    <section class="sheet chord-review is-loading" data-chord-review data-chord-review-state="loading" aria-labelledby="chord-review-title">
      <p class="chord-review-kicker">Known chords</p>
      <h2 id="chord-review-title">Chord review</h2>
      <p class="chord-review-copy" data-chord-review-copy>Checking when you last played your known chords.</p>
      ${chordReviewBarreLinkMarkup()}
    </section>`;
}

function chordReviewRowMarkup(item) {
  const chord = libraryChord(item.id) || CHORD_LIBRARY.find((entry) => entry.name === item.name) || null;
  const shape = chord ? chordShapes(chord)[0] : null;
  const diagram = shape && shape.diagram
    ? `<span class="chord-review-diagram chord-diagram" data-chord-review-diagram="${esc(item.name)}">${chordDiagram(shape.diagram)}</span>`
    : '';
  const hear = shape && shape.diagram
    ? chordHearControlsMarkup({ name: item.name, chordId: item.id, surface: 'review' })
    : '';
  return `
    <li class="chord-review-row" data-chord-review-row data-chord-review-chord="${esc(item.name)}" data-chord-review-when="${esc(item.when)}" data-chord-review-source="${esc(item.source)}" data-chord-review-target="${esc(item.target)}">
      <div class="chord-review-main">
        ${diagram || hear ? `<div class="chord-review-figure">${diagram}${hear}</div>` : ''}
        <div class="chord-review-copy">
          <strong class="chord-review-name">${esc(item.name)}</strong>
          <span class="chord-review-when" data-chord-review-when-text>${esc(item.when)}</span>
        </div>
      </div>
      <a class="chord-review-practice" href="${esc(item.href)}" data-chord-review-practice="${esc(item.name)}" aria-label="Practice ${esc(item.name)}">Practice this</a>
    </li>`;
}

function chordReviewMarkup(result, expanded = false) {
  const items = result && Array.isArray(result.items) ? result.items : [];
  const total = items.length;
  const limit = Math.max(1, Number(result && result.topLimit) || 4);
  const shown = expanded ? items : items.slice(0, limit);
  const expandedNow = expanded && total > limit;
  const rows = shown.map(chordReviewRowMarkup).join('');
  const toggle = total > limit
    ? `<button type="button" class="btn btn-secondary chord-review-toggle" data-chord-review-toggle aria-expanded="${expandedNow ? 'true' : 'false'}" aria-label="${expandedNow ? `Show top ${limit} known chords` : `Show all ${total} known chords`}">${expandedNow ? `Show top ${limit}` : `Show all (${total})`}</button>`
    : '';
  const copy = total ? 'Newest practice first. Use Practice this to play that chord again.' : '';
  return `
    <section class="sheet chord-review${total ? '' : ' is-empty'}" data-chord-review data-chord-review-state="ready" data-chord-review-total="${total}" data-chord-review-shown="${shown.length}" data-chord-review-expanded="${expandedNow ? 'true' : 'false'}" aria-labelledby="chord-review-title">
      <p class="chord-review-kicker">Known chords</p>
      <h2 id="chord-review-title">Chord review</h2>
      ${copy ? `<p class="chord-review-copy" data-chord-review-copy>${esc(copy)}</p>` : ''}
      ${total ? `<ul class="chord-review-list" data-chord-review-list>${rows}</ul>` : '<p class="chord-review-empty" data-chord-review-empty>Mark chords you know on a chord card, and they will show here.</p>'}
      ${toggle}
      ${chordReviewBarreLinkMarkup()}
    </section>`;
}

let chordUnlockApi = null;
let chordUnlockLoadPromise = null;
let chordReviewApi = null;
let chordReviewLoadPromise = null;

function loadChordReviewApi() {
  if (chordReviewApi) return Promise.resolve(chordReviewApi);
  if (!chordReviewLoadPromise) {
    chordReviewLoadPromise = import('../chord-review.js').then((mod) => {
      chordReviewApi = mod;
      return mod;
    }).catch((err) => {
      chordReviewLoadPromise = null;
      throw err;
    });
  }
  return chordReviewLoadPromise;
}

function knownUnlockSignature(list) {
  return [...knownChordSet(list)].sort().join('|');
}

// Load the unlock counter only when the Chords page needs it. It is not part
// of the first-paint module graph and does not load on other pages.
function loadChordUnlockApi() {
  if (chordUnlockApi) return Promise.resolve(chordUnlockApi);
  if (!chordUnlockLoadPromise) {
    chordUnlockLoadPromise = import('../chord-unlocks.js').then((mod) => {
      chordUnlockApi = mod;
      return mod;
    });
  }
  return chordUnlockLoadPromise;
}

function nextChordCardMarkup(unlockResult = null) {
  if (!unlockResult) {
    return `
      <section class="lib-next-chord is-loading" data-next-chord data-next-chord-state="loading" aria-labelledby="next-chord-title">
        <p class="lib-next-kicker">Next chord to learn</p>
        <h3 class="lib-next-title" id="next-chord-title">Finding your next chord</h3>
        <p class="lib-next-count" data-next-chord-count>Counting songs in the library...</p>
      </section>`;
  }
  const top = unlockResult.top;
  if (!top) {
    return `
      <section class="lib-next-chord is-complete" data-next-chord data-next-chord-state="all-known" aria-labelledby="next-chord-title">
        <p class="lib-next-kicker">Next chord to learn</p>
        <h3 class="lib-next-title" id="next-chord-title">You know every chord</h3>
        <p class="lib-next-count">You have marked every chord as known. Pick one below to keep it fresh.</p>
      </section>`;
  }
  const chord = top.chord;
  const shape = chordShapes(chord)[0];
  const countLine = chordUnlockApi.chordUnlockLine(top.count);
  const state = unlockResult.known.size === 0 ? 'first' : 'next';
  return `
    <section class="lib-next-chord" data-next-chord data-next-chord-state="${esc(state)}" data-next-chord-chord="${esc(chord.name)}" data-next-chord-id="${esc(chord.id)}" aria-labelledby="next-chord-title">
      <p class="lib-next-kicker">Next chord to learn</p>
      <div class="lib-next-top">
        <div class="lib-next-copy">
          <h3 class="lib-next-title" id="next-chord-title"><strong data-next-chord-name>${esc(chord.name)}</strong> <span>${esc(chord.full)}</span></h3>
          <p class="lib-next-count" data-next-chord-count>${esc(countLine)}</p>
          <ul class="lib-next-fingers" role="list" aria-label="Finger labels">
            <li><b>T</b><span>thumb</span></li>
            <li><b>1</b><span>index</span></li>
            <li><b>2</b><span>middle</span></li>
            <li><b>3</b><span>ring</span></li>
            <li><b>4</b><span>pinky</span></li>
          </ul>
        </div>
        ${shape ? `<figure class="lib-next-figure">
          <span class="lib-next-diagram">${chordDiagram(shape.diagram)}</span>
          ${chordHearControlsMarkup({ name: chord.name, chordId: chord.id, surface: 'next' })}
          <figcaption>Easy way</figcaption>
        </figure>` : ''}
      </div>
      <div class="lib-next-links">
        <a class="btn btn-secondary lib-next-link" href="${nextChordHref(chord)}" data-next-chord-open aria-label="Open the ${esc(chord.name)} chord page">Open ${esc(chord.name)} chord</a>
        <a class="btn btn-primary lib-next-link" href="${chordSongsHref(chord)}" data-next-chord-songs aria-label="See songs with ${esc(chord.name)}">See songs with ${esc(chord.name)}</a>
      </div>
    </section>`;
}

function chordReadCardMarkup() {
  return `
    <section class="sheet chord-read-card" aria-labelledby="chord-read-title" data-chord-read-card>
      <div class="section-head">
        <div>
          <p class="eyebrow">Diagram help</p>
          <h2 id="chord-read-title">How to read a chord diagram</h2>
        </div>
      </div>
      <p class="chord-read-intro">A chord diagram is a small map of the guitar neck. The lines going down are strings. The gaps between the flat lines are frets.</p>
      <dl class="chord-read-list">
        <div><dt>Strings</dt><dd>Right-handed: thick low E on the left, thin high e on the right. Left-handed mode flips the picture.</dd></div>
        <div><dt>Fingers</dt><dd><b>T</b> thumb, <b>1</b> index, <b>2</b> middle, <b>3</b> ring, <b>4</b> pinky. The number sits on the dot for that finger.</dd></div>
        <div><dt>Nut</dt><dd>The thick line at the top is the nut. It is the small bar at the top of the neck.</dd></div>
        <div><dt>Dots</dt><dd>A dot in a fret space shows where to press.</dd></div>
        <div><dt>O and X</dt><dd><b class="is-mark">O</b> means play the string open. <b class="is-mark">X</b> means do not play it.</dd></div>
      </dl>
    </section>`;
}

function shapeSwitchLabel(shape, shapeIndex = 0) {
  let label;
  if (shape.isEasy) label = 'Easy way';
  else if (shape.smallHand) label = 'Small hand';
  else if (shape.isFull) label = 'Full';
  else if (shape.barre) label = `Barre ${shape.barre.fret}`;
  else if (shape.label === 'Higher voicing') label = `Higher ${shape.startFret}`;
  else if (shape.label === 'Open') label = 'Open';
  else if (shape.label === 'First position') label = `Frets ${shape.startFret}`;
  else if (shape.label === 'Voicing') label = 'Voicing';
  else if (shape.isDefault) label = 'Start here';
  else label = shape.position || 'Shape';
  return shapeIndex > 0 ? `${shapeIndex + 1} · ${label}` : label;
}

function stringName(stringNo) {
  return ['e', 'B', 'G', 'D', 'A', 'E'][stringNo - 1] || '';
}

function barreNote(shape) {
  const barre = shape.barre;
  if (!barre) return '';
  const count = Math.abs(barre.from - barre.to) + 1;
  const range = count > 1
    ? `${stringName(Math.max(barre.from, barre.to))} to ${stringName(Math.min(barre.from, barre.to))}`
    : stringName(barre.from);
  return `Barre: finger ${barre.finger} across ${count} ${count === 1 ? 'string' : 'strings'}, ${range}, at fret ${barre.fret}.`;
}

function chordCardHTML(chord, marks, known = false, practiceChordId = '', savedShapes = store.getChordShapes(), unlockResult = null) {
  const shapes = chordShapes(chord);
  const unlockInfo = chordUnlockApi && unlockResult ? chordUnlockApi.chordUnlockInfo(chord, unlockResult) : null;
  const ways = shapes.length === 1 ? '1 way' : `${shapes.length} ways`;
  const starred = Boolean(marks.starred[chord.id]);
  const learned = Boolean(marks.learned[chord.id]);
  const smallHand = isSmallHandChord(chord);
  const savedShapeId = savedShapes && typeof savedShapes[chord.name] === 'string' ? savedShapes[chord.name] : '';
  const savedShapeIndex = savedShapeId ? shapes.findIndex((shape) => shapeFingeringId(shape) === savedShapeId) : -1;
  const hasSavedShape = savedShapeIndex >= 0;
  const activeIndex = hasSavedShape ? savedShapeIndex : 0;
  return `
    <article class="lib-chord${starred ? ' is-starred' : ''}${learned ? ' is-learned' : ''}${known ? ' is-known' : ''}${smallHand ? ' is-small-hand' : ''}${hasSavedShape ? ' is-shape-saved' : ''}${unlockInfo && unlockInfo.isTop ? ' is-learn-next' : ''}" data-chord-card="${esc(chord.id)}" data-chord-name="${esc(chord.name)}"${known ? ' data-chord-known="true"' : ''}${shapes.some((shape) => shape.isEasy) ? ' data-chord-easy="true"' : ''}${hasSavedShape ? ` data-chord-shape-saved="${esc(savedShapeId)}"` : ''}>
      <header class="lib-chord-head">
        <div class="lib-chord-title">
          <h3>${esc(chord.name)}</h3>
          <p class="lib-chord-full">${esc(chord.full)}</p>
          <p class="lib-chord-unlocks" data-chord-unlocks="${esc(chord.id)}"${unlockInfo ? '' : ' hidden'}>${unlockInfo && chordUnlockApi ? esc(chordUnlockApi.chordUnlockLine(unlockInfo.count)) : ''}</p>
          <p class="lib-learn-next" data-learn-next="${esc(chord.id)}"${unlockInfo && unlockInfo.isTop ? '' : ' hidden'}>Learn this next</p>
        </div>
        <button type="button" class="lib-practice-reveal" data-chord-reveal="${esc(chord.id)}" aria-label="Show chord name">Tap to show name</button>
        <div class="lib-chord-tags">
          ${known ? `<span class="lib-known-badge" data-chord-known-tick="${esc(chord.id)}" title="${esc(chord.name)} is in Chords I know">${icon('check')} Known</span>` : ''}
          ${smallHand ? '<span class="lib-small-hands-badge" data-small-hands-badge>Small hands</span>' : ''}
          <span class="lib-way-count">${ways}</span>
        </div>
      </header>
      <div class="lib-mark-row" role="group" aria-label="Mark ${esc(chord.name)}">
        <button type="button" class="lib-mark-btn is-star${starred ? ' is-on' : ''}" data-chord-star="${esc(chord.id)}" aria-pressed="${starred ? 'true' : 'false'}" aria-label="${starred ? 'Unstar' : 'Star'} ${esc(chord.name)}">${icon('star')}<span>${starred ? 'Starred' : 'Star'}</span></button>
        <button type="button" class="lib-mark-btn is-learn${learned ? ' is-on' : ''}" data-chord-learn="${esc(chord.id)}" aria-pressed="${learned ? 'true' : 'false'}" aria-label="${learned ? 'Unmark learned' : 'Mark learned'} ${esc(chord.name)}">${icon('check')}<span>Learned</span></button>
        <button type="button" class="lib-mark-btn lib-songs-btn" data-chord-songs="${esc(chord.id)}" aria-expanded="false" aria-controls="chord-songs-${esc(chord.id)}" aria-label="Show songs with ${esc(chord.name)}">${icon('songs')}<span>Songs</span></button>
      </div>
      <div class="lib-shape-switch" role="group" aria-label="Choose a ${esc(chord.name)} fingering">
        ${shapes.map((shape, shapeIndex) => {
          const active = shapeIndex === activeIndex;
          const switchLabel = shapeSwitchLabel(shape, shapeIndex);
          return `<button type="button" class="lib-shape-switch-btn${active ? ' is-active' : ''}${shape.isDefault ? ' is-default' : ''}" data-chord-shape-select="${esc(chord.id)}" data-shape-index="${shapeIndex}" aria-pressed="${active ? 'true' : 'false'}" aria-label="Fingering ${shapeIndex + 1} of ${shapes.length}: ${esc(switchLabel)}">${esc(switchLabel)}</button>`;
        }).join('')}
      </div>
      <div class="lib-shapes">
        ${shapes.map((shape, shapeIndex) => {
          const active = shapeIndex === activeIndex;
          const variant = shape.isEasy ? 'Easy' : shape.isFull ? 'Full' : '';
          const positionText = shape.isEasy ? 'Easy way' : shape.position;
          const shapeId = shapeFingeringId(shape);
          const isSavedShape = shapeIndex === savedShapeIndex;
          return `
          <figure class="lib-shape${shape.isEasy ? ' is-easy is-easy-way' : ''}${shape.isFull ? ' is-full' : ''}${shape.isDefault ? ' is-default' : ''}${shape.smallHand ? ' is-small-hand' : ''}${isSavedShape ? ' is-saved' : ''}${active ? ' is-active' : ''}" data-shape-index="${shapeIndex}" data-shape-id="${esc(shapeId)}"${shape.isEasy ? ' data-easy-shape="true"' : ''}>
            <figcaption class="lib-shape-pos${variant ? ' has-variant' : ''}">
              ${variant ? `<span class="chord-variant-label${shape.isEasy ? ' is-easy lib-easy-tag' : ' is-default'}"${shape.isEasy ? ' data-easy-tag' : ''}>${variant}</span>` : ''}
              <span class="lib-shape-pos-text">${esc(positionText)}</span>
              ${isSavedShape ? '<span class="lib-shape-your" data-your-shape-badge><span class="lib-shape-your-dot" aria-hidden="true"></span>Your shape</span>' : ''}
            </figcaption>
            <button type="button" class="lib-shape-play" data-chord-play="${esc(chord.id)}" data-shape-index="${shapeIndex}" aria-label="Play ${esc(chord.name)}, ${esc(shapeSwitchLabel(shape, shapeIndex))}, hear it and see the notes">
              <span class="lib-shape-diagram">${chordDiagram(shape.diagram)}</span>
              <span class="lib-play-hint">${icon('play')} Tap to hear</span>
            </button>
            ${chordHearControlsMarkup({ name: chord.name, chordId: chord.id, shapeIndex, surface: 'library' })}
            ${shape.barre ? `<p class="lib-shape-barre-note">${esc(barreNote(shape))}</p>` : ''}
            <button type="button" class="lib-shape-use${isSavedShape ? ' is-on' : ''}" data-chord-shape-use="${esc(chord.id)}" data-shape-index="${shapeIndex}" data-shape-id="${esc(shapeId)}" aria-pressed="${isSavedShape ? 'true' : 'false'}" aria-label="Use this one for ${esc(chord.name)}: ${esc(shapeSwitchLabel(shape, shapeIndex))}">Use this one</button>
          </figure>`;
        }).join('')}
      </div>
      <div class="lib-shape-saved" data-chord-shape-saved-wrap="${esc(chord.id)}"${hasSavedShape ? '' : ' hidden'}>
        <p class="lib-shape-saved-line"><span data-chord-shape-line="${esc(chord.id)}">${hasSavedShape ? `Your shape for ${esc(chord.name)}.` : ''}</span></p>
        <button type="button" class="lib-shape-clear" data-chord-shape-clear="${esc(chord.id)}" aria-label="Clear your shape for ${esc(chord.name)}">Clear</button>
      </div>
      <div class="lib-slow-row">
        <button type="button" class="lib-slow-play" data-chord-slow-play="${esc(chord.id)}" aria-pressed="false" aria-label="Play ${esc(chord.name)} slowly, one note at a time from the lowest string to the highest">
          ${icon('play')}<span data-slow-label>Play it slowly</span>
        </button>
      </div>
      ${chord.type === 'power' && shapes[0] && shapes[0].isEasy && shapes[0].tip ? `<p class="lib-shape-tip lib-easy-tip" data-easy-tip>${esc(shapes[0].tip)}</p>` : ''}
      <p class="lib-chord-notes" data-chord-notes="${esc(chord.id)}" aria-live="polite" hidden></p>
      <div class="lib-chord-songs" id="chord-songs-${esc(chord.id)}" data-chord-songs-panel="${esc(chord.id)}" hidden></div>
    </article>`;
}

function chordSongsPanelHTML(chord) {
  const match = chordSongsApi ? chordSongsApi.songsForChord(chord.name) : { key: '', songs: [], total: 0, more: 0 };
  const note = '<p class="lib-songs-note">Slash bass and extensions count as the base chord. Am7 counts as Am, not A.</p>';
  if (!match.total) {
    return `${note}<p class="lib-songs-empty">No songs yet</p>`;
  }
  const rows = match.songs.map((song) => `
    <li class="lib-song-item">
      <a class="lib-song-link" href="#/songs/${encodeURIComponent(song.id)}" data-chord-song="${esc(song.id)}">
        <span class="lib-song-title">${esc(song.title)}</span>
        <span class="lib-song-artist">${esc(song.artist)}</span>
      </a>
    </li>`).join('');
  const more = match.more > 0
    ? `<p class="lib-songs-more" data-chord-songs-more>+${match.more.toLocaleString('en-US')} more</p>`
    : '';
  return `${note}<ul class="lib-songs-list">${rows}</ul>${more}`;
}

function chordGroupsSkeletonHTML(plan) {
  if (!plan.groups.length) return plan.emptyHTML;
  return plan.groups.map(({ category, chords }) => `
      <section class="chord-group" data-chord-group="${category.id}">
        <div class="group-head">
          <h2>${esc(category.label)}</h2>
          <span class="group-count">${chords.length}</span>
        </div>
        <p class="group-note">${esc(category.note)}</p>
        <div class="lib-chord-list" data-chord-list-group="${category.id}"></div>
      </section>`).join('');
}

function listenerOptionsHTML() {
  return LIBRARY_TYPES.map((type) => {
    const group = CHORD_LIBRARY.filter((chord) => chord.type === type.id);
    return `<optgroup label="${esc(type.label)}">${group.map((chord) => (
      `<option value="${esc(chord.id)}"${chord.id === 'E:minor' ? ' selected' : ''}>${esc(chord.name)} · ${esc(chord.full)}</option>`
    )).join('')}</optgroup>`;
  }).join('');
}

function chordListenerMarkup() {
  return `
    <section class="sheet chord-listener" data-chord-listener aria-labelledby="listener-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Chord listener</p>
          <h2 id="listener-title">What chord did you play?</h2>
        </div>
        <span class="tag tag-yellow">Mic or pick</span>
      </div>
      <p class="section-copy">Strum one chord near the phone. LOUD listens for about two seconds and says what it sounds like. If it is not sure, it will tell you.</p>
      <div class="listener-mic">
        <button type="button" class="btn btn-primary btn-block" data-listener-listen>${icon('wave')} Listen to my chord</button>
        <button type="button" class="btn btn-secondary btn-block" data-listener-stop hidden>Stop listening</button>
        <p class="listener-status" data-listener-status role="status" aria-live="polite">Mic off. Tap when you are ready to strum.</p>
        <div class="listener-result" data-listener-result data-state="idle" hidden>
          <strong data-listener-result-title></strong>
          <span class="listener-sure" data-listener-result-sure></span>
          <span data-listener-result-heard></span>
          <span class="listener-alternate" data-listener-result-alternate></span>
          <span class="listener-tip" data-listener-result-tip></span>
        </div>
      </div>
      <div class="listener-fallback" data-listener-fallback>
        <div class="listener-fallback-head">
          <span class="listener-fallback-kicker">No mic? Pick a chord</span>
          <p>Choose a chord and check its notes instead. No microphone needed.</p>
        </div>
        <label class="song-field listener-field">
          <span class="song-field-label">Pick a chord</span>
          <select data-listener-chord aria-label="Pick a chord to check its notes">
            ${listenerOptionsHTML()}
          </select>
        </label>
        <div class="listener-fallback-body">
          <button type="button" class="listener-fallback-diagram" data-listener-diagram aria-label="Hear this chord shape"></button>
          <div class="listener-fallback-copy">
            <strong data-listener-fallback-name>Em</strong>
            <span data-listener-fallback-full>E minor</span>
            <p data-listener-fallback-notes>Notes to check: E, G, B.</p>
            <p class="listener-fallback-tip">Play the shape and check that every note rings. Tap the diagram to hear it.</p>
          </div>
        </div>
      </div>
    </section>`;
}

function chordWarmupsMarkup() {
  return `
    <section class="sheet chord-warmups-card" aria-labelledby="chord-warmups-title" data-chord-warmups data-read-only="true">
      <div class="section-head chord-warmups-head">
        <div>
          <p class="eyebrow">Before you play</p>
          <h2 id="chord-warmups-title">Warm-ups</h2>
        </div>
        <span class="tag tag-yellow">6 short routines</span>
      </div>
      <p class="section-copy chord-warmups-copy">Six short warm-ups for small hands. Left-handed setup: your left hand strums and your right hand frets. This list is read-only. Open Finger Warm-Ups for one guided warm-up: 5 steps, 30 seconds each, with a countdown and no sound.</p>
      <ol class="chord-warmup-list" data-chord-warmup-list>
        ${CHORD_WARMUPS.map((w) => `
          <li class="chord-warmup-row" data-chord-warmup="${esc(w.id)}">
            <div class="chord-warmup-copy">
              <strong class="chord-warmup-name" data-chord-warmup-name>${esc(w.name)}</strong>
              <p class="chord-warmup-how" data-chord-warmup-how>${esc(w.how)}</p>
            </div>
            <span class="tag tag-ghost chord-warmup-time" data-chord-warmup-time data-seconds="${w.seconds}" aria-label="${w.seconds} seconds">${w.seconds} sec</span>
          </li>`).join('')}
      </ol>
      <p class="chord-warmups-link-row"><a class="chord-warmups-link" href="#/warmups" data-chord-warmups-link>Open Finger Warm-Ups</a></p>
    </section>`;
}

function chordFingerFilterMarkup(active) {
  const activeId = FINGER_FILTERS.some((filter) => filter.id === active) ? active : 'all';
  return `
    <div class="lib-finger-filter" data-chord-finger-block>
      <div class="chord-finger-filters" role="group" aria-label="Filter chords for small hands" data-chord-finger-filters>
        ${FINGER_FILTERS.map((filter) => (
          `<button type="button" class="filter-btn chord-finger-btn${filter.id === activeId ? ' is-active' : ''}" data-chord-finger-filter="${filter.id}" aria-pressed="${filter.id === activeId ? 'true' : 'false'}">${filter.label}</button>`
        )).join('')}
      </div>
      <p class="lib-finger-count" data-chord-finger-count aria-live="polite">${CHORD_LIBRARY_STATS.names} chords</p>
    </div>`;
}

function chordsMarkup() {
  const lefty = store.getLeftHanded();
  const fingerFilter = store.getChordShapeFilter();
  return `
    <section class="tool-panel" aria-label="Chords" data-chord-library>
      <a class="trainer-tools-link" href="#/capo" data-chords-capo-link>
        <span class="trainer-tools-icon" aria-hidden="true">${icon('pick')}</span>
        <span class="trainer-tools-copy">
          <strong>Capo Helper</strong>
          <span>Pick a capo fret. See the real chord for each shape and find your key.</span>
        </span>
        <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
      </a>
      <a class="trainer-tools-link" href="#/chord-quiz" data-chord-quiz-tools-link>
        <span class="trainer-tools-icon" aria-hidden="true">${icon('star')}</span>
        <span class="trainer-tools-copy">
          <strong>Chord Quiz</strong>
          <span>Name the chord or find the shape. 10 quick questions. No mic needed.</span>
        </span>
        <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
      </a>
      <a class="trainer-tools-link" href="#/chord-trainer">
        <span class="trainer-tools-icon" aria-hidden="true">${icon('metro')}</span>
        <span class="trainer-tools-copy">
          <strong>Chord Change Trainer</strong>
          <span>Pick two chords and swap them on the beat. 60 seconds. No mic needed.</span>
        </span>
        <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
      </a>
      <a class="trainer-tools-link" href="#/common-chord-changes" data-chords-common-changes-link>
        <span class="trainer-tools-icon" aria-hidden="true">${icon('flame')}</span>
        <span class="trainer-tools-copy">
          <strong>Most common chord changes</strong>
          <span>The ten chord changes you meet most in songs, with shapes and a trainer link for each.</span>
        </span>
        <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
      </a>
      <a class="trainer-tools-link" href="#/strumming" data-strumming-tools-link>
        <span class="trainer-tools-icon" aria-hidden="true">${icon('bolt')}</span>
        <span class="trainer-tools-copy">
          <strong>Strumming Patterns</strong>
          <span>5 patterns on the beat. Watch the arrows and play along. No mic needed.</span>
        </span>
        <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
      </a>
      <a class="trainer-tools-link scale-tools-link" href="#/scales" data-chords-scales-link>
        <span class="trainer-tools-icon" aria-hidden="true">${icon('grid')}</span>
        <span class="trainer-tools-copy">
          <strong>Scale Explorer</strong>
          <span>Pick a root and a scale. See every note on the neck from open strings to fret 12.</span>
        </span>
        <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
      </a>
      ${chordListenerMarkup()}
      <div data-top-song-chords-slot>${topSongChordsMarkup()}</div>
      <div data-chord-review-slot>${chordReviewLoadingMarkup()}</div>
      ${chordWarmupsMarkup()}
      <div class="sheet chord-lib-head">
        <p class="eyebrow">Chord library</p>
        <h2>${CHORD_LIBRARY_STATS.names} chords · ${CHORD_LIBRARY_STATS.shapes} shapes</h2>
        <p class="lib-easy-line" data-chord-easy-line><strong>Every chord has an easy way to play it</strong> · <span data-chord-easy-count>${CHORD_LIBRARY_STATS.easyChords} of ${CHORD_LIBRARY_STATS.names} chords have an Easy way</span></p>
        <div data-next-chord-slot>${nextChordCardMarkup(chordUnlockApi ? chordUnlockApi.getChordUnlocks(readActiveKnownChordList()) : null)}</div>
        <p class="section-copy">Every root note in ${CHORD_LIBRARY_STATS.types} chord types. Groups: open, barre, power and the rest. Each card gives real ways to play it. Easy way marks the easiest shape for beginners and always comes first. Use the fingering buttons to switch, or tap a shape to hear it and see its notes. Barre shapes show which finger to lay flat and where. Strings run from <span data-lib-handed-strings>${lefty ? 'thin e on the left to thick E on the right' : 'thick E on the left to thin e on the right'}</span>.</p>
        <div class="finger-legend" role="group" aria-label="Finger labels and diagram key">
          <span><b>T</b> thumb</span>
          <span><b>1</b> index</span>
          <span><b>2</b> middle</span>
          <span><b>3</b> ring</span>
          <span><b>4</b> pinky</span>
          <span><b class="is-mark">O</b> open</span>
          <span><b class="is-mark">X</b> muted</span>
        </div>
        ${chordPrintButtonMarkup()}
        ${chordFingerFilterMarkup(fingerFilter)}
        <div class="lib-controls">
          <div class="lib-search-row">
            <label class="song-field lib-search-field">
              <span class="song-field-label">Search</span>
              <input class="lib-search" type="search" inputmode="search" autocomplete="off" spellcheck="false" placeholder="C#m7, E minor, power…" data-chord-search aria-label="Search chords by name or type">
            </label>
            <button type="button" class="lib-random-btn" data-chord-random aria-label="Open a random chord that matches your filters">${icon('pick')}<span>Random chord</span></button>
          </div>
          <p class="lib-random-note" data-chord-random-note role="status" aria-live="polite" hidden></p>
          <div class="lib-letter-row lib-field-wide">
            <span class="song-field-label">Jump by letter</span>
            <div class="lib-letter-buttons" role="group" aria-label="Jump to chords by root letter">
              <button type="button" class="filter-btn lib-letter-btn is-active" data-chord-letter="all" aria-pressed="true">All</button>
              ${LETTERS.map((letter) => (
                `<button type="button" class="filter-btn lib-letter-btn" data-chord-letter="${letter}" aria-pressed="false">${letter}</button>`
              )).join('')}
            </div>
          </div>
          <label class="song-field">
            <span class="song-field-label">Type</span>
            <select data-chord-type aria-label="Filter by chord type">
              <option value="all">All types</option>
              ${LIBRARY_TYPES.map((type) => `<option value="${type.id}">${esc(type.label)}</option>`).join('')}
            </select>
          </label>
          <label class="song-field">
            <span class="song-field-label">Root note</span>
            <select data-chord-root aria-label="Filter by root note">
              <option value="all">All roots</option>
              ${LIBRARY_ROOTS.map((root) => `<option value="${root.name}">${esc(root.label)}</option>`).join('')}
            </select>
          </label>
          <label class="switch-row lib-lefty-row">
            <span class="switch-copy">
              <span class="switch-title">Left-handed view</span>
              <span class="switch-sub" data-lib-handed-copy>${lefty ? 'Thin string on the left, thick string on the right.' : 'Thick string on the left, thin string on the right.'}</span>
            </span>
            <input type="checkbox" data-chord-lefty ${lefty ? 'checked' : ''}>
            <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
          </label>
          <label class="switch-row lib-easy-row">
            <span class="switch-copy">
              <span class="switch-title">Easy open only</span>
              <span class="switch-sub">Open shapes with three fingers or fewer.</span>
            </span>
            <input type="checkbox" data-chord-easy>
            <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
          </label>
          <label class="switch-row lib-practice-row">
            <span class="switch-copy">
              <span class="switch-title">Practice mode</span>
              <span class="switch-sub">Hide chord names on cards until you tap them.</span>
            </span>
            <input type="checkbox" data-chord-practice ${practiceModeOn ? 'checked' : ''} aria-label="Practice mode: hide chord names until tapped">
            <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
          </label>
          <div class="lib-quick-row">
            <span class="song-field-label">Quick filter</span>
            <div class="filter-row" role="group" aria-label="Quick filter chords">
              ${FILTERS.map((filter) => (
                `<button type="button" class="filter-btn${filter.id === 'all' ? ' is-active' : ''}" data-chord-filter="${filter.id}" aria-pressed="${filter.id === 'all' ? 'true' : 'false'}">${filter.label}</button>`
              )).join('')}
              <button type="button" class="filter-btn lib-still-btn${stillToLearnOn ? ' is-active' : ''}" data-chord-still aria-pressed="${stillToLearnOn ? 'true' : 'false'}">Still to learn</button>
            </div>
          </div>
        </div>
        <p class="lib-summary" data-chord-summary aria-live="polite">Showing all ${CHORD_LIBRARY_STATS.names} chords · ${CHORD_LIBRARY_STATS.shapes} shapes</p>
        <p class="lib-practice-note" data-chord-practice-note${practiceModeOn ? '' : ' hidden'}>Practice mode is on. Tap a card to show its chord name.</p>
      </div>
      <div data-chord-groups></div>
    </section>`;
}

function chordFocusFromHash() {
  const raw = String(window.location.hash || '').replace(/^#\/?/, '').split('?')[0];
  const parts = raw.split('/').filter(Boolean).map((part) => {
    try { return decodeURIComponent(part); } catch { return part; }
  });
  if (parts[0] === 'chords' && parts[1]) return parts[1];
  if (parts[0] !== 'tools' || parts[1] !== 'chords' || !parts[2]) return '';
  return parts[2];
}

function setupChordLibrary(view) {
  const panel = view.querySelector('[data-chord-library]');
  if (!panel) return () => {};
  const holder = panel.querySelector('[data-chord-groups]');
  const summary = panel.querySelector('[data-chord-summary]');
  const search = panel.querySelector('[data-chord-search]');
  const typeSelect = panel.querySelector('[data-chord-type]');
  const rootSelect = panel.querySelector('[data-chord-root]');
  const easyInput = panel.querySelector('[data-chord-easy]');
  const leftyInput = panel.querySelector('[data-chord-lefty]');
  const practiceInput = panel.querySelector('[data-chord-practice]');
  const practiceNote = panel.querySelector('[data-chord-practice-note]');
  const handedCopy = panel.querySelector('[data-lib-handed-copy]');
  const handedStrings = panel.querySelector('[data-lib-handed-strings]');
  const nextChordSlot = panel.querySelector('[data-next-chord-slot]');
  const topSongSlot = panel.querySelector('[data-top-song-chords-slot]');
  const chordReviewSlot = panel.querySelector('[data-chord-review-slot]');
  const fingerButtons = Array.from(panel.querySelectorAll('[data-chord-finger-filter]'));
  const fingerCountEl = panel.querySelector('[data-chord-finger-count]');
  const quickButtons = Array.from(panel.querySelectorAll('[data-chord-filter]'));
  const stillBtn = panel.querySelector('[data-chord-still]');
  const letterButtons = Array.from(panel.querySelectorAll('[data-chord-letter]'));
  const randomBtn = panel.querySelector('[data-chord-random]');
  const randomNote = panel.querySelector('[data-chord-random-note]');
  if (!holder || !summary || !search || !typeSelect || !rootSelect || !easyInput || !leftyInput || !practiceInput || !randomBtn) return () => {};
  const cleanupChordPrint = bindChordPrint(panel);

  const state = { query: '', type: 'all', root: 'all', letter: 'all', easy: false, quick: 'all', finger: store.getChordShapeFilter(), still: stillToLearnOn, practice: practiceModeOn };
  let lastRandomId = '';
  let unlockFillToken = 0;
  let pendingUnlockSignature = null;
  let unlockRequestSeq = 0;
  let chordLibraryDisposed = false;
  let cardsReady = false;
  let deferredStarted = false;
  let chunkTimer = null;
  let renderSeq = 0;
  let focusAppliedId = '';
  const unlockTimers = new Set();
  const CHORD_FIRST_CHUNK = 8;
  const CHORD_CHUNK_SIZE = 24;

  function scheduleUnlockTask(fn) {
    const timer = window.setTimeout(() => {
      unlockTimers.delete(timer);
      fn();
    }, 0);
    unlockTimers.add(timer);
    return timer;
  }

  function paintUnlockCard(card, info) {
    if (!card) return;
    const line = card.querySelector('[data-chord-unlocks]');
    const hint = card.querySelector('[data-learn-next]');
    if (info) {
      if (line) {
        line.hidden = false;
        line.textContent = chordUnlockApi ? chordUnlockApi.chordUnlockLine(info.count) : '';
      }
      if (hint) hint.hidden = !info.isTop;
      card.classList.toggle('is-learn-next', Boolean(info.isTop));
    } else {
      if (line) {
        line.hidden = true;
        line.textContent = '';
      }
      if (hint) hint.hidden = true;
      card.classList.remove('is-learn-next');
    }
  }

  function applyUnlockCounts(result) {
    if (!result || chordLibraryDisposed || !panel.isConnected) return;
    if (!cardsReady || holder.dataset.chordRenderState !== 'ready') return;
    if (!chordUnlockApi || result.signature !== knownUnlockSignature(readActiveKnownChordList())) return;
    unlockFillToken += 1;
    const token = unlockFillToken;
    const cards = Array.from(holder.querySelectorAll('[data-chord-card]'));
    const items = cards.map((card) => {
      const chord = libraryChord(card.dataset.chordCard);
      return { card, info: chord ? chordUnlockApi.chordUnlockInfo(chord, result) : null };
    });
    const ordered = items.slice().sort((a, b) => {
      if (a.info && b.info) return b.info.count - a.info.count;
      if (a.info) return -1;
      if (b.info) return 1;
      return 0;
    });
    holder.dataset.unlockState = 'filling';
    const first = ordered.slice(0, 16);
    first.forEach((item) => paintUnlockCard(item.card, item.info));
    let index = first.length;
    if (index >= ordered.length) {
      if (token === unlockFillToken) holder.dataset.unlockState = 'ready';
      return;
    }
    const next = () => {
      if (chordLibraryDisposed || token !== unlockFillToken || !panel.isConnected) return;
      const end = Math.min(ordered.length, index + 24);
      for (; index < end; index += 1) paintUnlockCard(ordered[index].card, ordered[index].info);
      if (index < ordered.length) {
        scheduleUnlockTask(next);
      } else {
        holder.dataset.unlockState = 'ready';
      }
    };
    scheduleUnlockTask(next);
  }

  function ensureUnlockCounts() {
    if (chordLibraryDisposed || !panel.isConnected) return;
    const knownList = readActiveKnownChordList();
    const signature = knownUnlockSignature(knownList);
    holder.dataset.unlockState = 'pending';
    if (pendingUnlockSignature === signature) return;
    pendingUnlockSignature = signature;
    const seq = ++unlockRequestSeq;
    loadChordUnlockApi().then((api) => {
      if (chordLibraryDisposed || !panel.isConnected || seq !== unlockRequestSeq) return;
      const cached = api.getChordUnlocks(knownList);
      if (cached) {
        pendingUnlockSignature = null;
        if (cached.signature !== knownUnlockSignature(readActiveKnownChordList())) {
          ensureUnlockCounts();
          return;
        }
        renderNextChord(cached);
        applyUnlockCounts(cached);
        return;
      }
      return api.prepareChordUnlockCounts(knownList).then((result) => {
        if (chordLibraryDisposed || !panel.isConnected || seq !== unlockRequestSeq) return;
        pendingUnlockSignature = null;
        if (result.signature !== knownUnlockSignature(readActiveKnownChordList())) {
          ensureUnlockCounts();
          return;
        }
        renderNextChord(result);
        applyUnlockCounts(result);
      });
    }).catch(() => {
      if (seq === unlockRequestSeq) pendingUnlockSignature = null;
    });
  }

  function syncUnlocksAfterRender() {
    const cached = chordUnlockApi ? chordUnlockApi.getChordUnlocks(readActiveKnownChordList()) : null;
    if (cached) {
      pendingUnlockSignature = null;
      unlockRequestSeq += 1;
      holder.dataset.unlockState = 'ready';
      return;
    }
    ensureUnlockCounts();
  }

  function syncControls() {
    if (typeSelect.value !== state.type) typeSelect.value = state.type;
    if (rootSelect.value !== state.root) rootSelect.value = state.root;
    if (easyInput.checked !== state.easy) easyInput.checked = state.easy;
    if (practiceInput.checked !== state.practice) practiceInput.checked = state.practice;
    holder.classList.toggle('is-practice', state.practice);
    if (practiceNote) practiceNote.hidden = !state.practice;
    if (search.value !== state.query) search.value = state.query;
    const lefty = store.getLeftHanded();
    if (leftyInput.checked !== lefty) leftyInput.checked = lefty;
    if (handedCopy) {
      handedCopy.textContent = lefty
        ? 'Thin string on the left, thick string on the right.'
        : 'Thick string on the left, thin string on the right.';
    }
    if (handedStrings) {
      handedStrings.textContent = lefty
        ? 'thin e on the left to thick E on the right'
        : 'thick E on the left to thin e on the right';
    }
    fingerButtons.forEach((button) => {
      const on = button.dataset.chordFingerFilter === state.finger;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    quickButtons.forEach((button) => {
      const on = button.dataset.chordFilter === state.quick;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (stillBtn) {
      stillBtn.classList.toggle('is-active', state.still);
      stillBtn.setAttribute('aria-pressed', state.still ? 'true' : 'false');
    }
    letterButtons.forEach((button) => {
      const on = button.dataset.chordLetter === state.letter;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function currentMatches() {
    const tokens = searchTokens(state.query);
    const marks = store.getChordMarks();
    let chords = CHORD_LIBRARY.filter((chord) => chordMatches(chord, state, tokens, marks));
    if (tokens.length) {
      const single = tokens[0];
      const rootSearch = tokens.length === 1
        && (/^[a-g]$/.test(single) || chords.some((chord) => chord.root.toLowerCase() === single));
      if (!rootSearch) {
        const spaced = tokens.join(' ');
        const compact = tokens.join('');
        const exact = chords.filter((chord) => (
          chord.name.toLowerCase() === compact || chord.full.toLowerCase() === spaced
        ));
        if (exact.length) chords = exact;
      }
    }
    const matchingBeforeStill = chords;
    if (state.still) {
      const knownList = readActiveKnownChordList();
      chords = chords.filter((chord) => !chordKnownInList(chord, knownList));
    }
    const knownEmpty = state.still && matchingBeforeStill.length > 0 && !chords.length;
    return { chords, marks, knownEmpty };
  }

  function findChordCard(chordId) {
    return Array.from(holder.querySelectorAll('[data-chord-card]')).find((card) => card.dataset.chordCard === chordId) || null;
  }

  function clearChunkTimer() {
    if (chunkTimer != null) {
      window.clearTimeout(chunkTimer);
      chunkTimer = null;
    }
  }

  function scheduleChunk(step, firstDelay) {
    clearChunkTimer();
    chunkTimer = window.setTimeout(() => {
      chunkTimer = null;
      if (chordLibraryDisposed || !panel.isConnected) return;
      step();
    }, firstDelay ? 16 : 0);
  }

  function applyHashFocus() {
    if (focusAppliedId) return;
    const focusId = chordFocusFromHash();
    if (!focusId) return;
    const focusedCard = findChordCard(focusId);
    if (!focusedCard) return;
    focusAppliedId = focusId;
    focusedCard.classList.add('is-focused');
    if (state.practice) focusedCard.classList.add('is-revealed');
    focusedCard.dataset.chordFocus = focusId;
    focusedCard.setAttribute('tabindex', '-1');
    const scrollToFocus = (focusIt) => {
      if (!focusedCard.isConnected) return;
      focusedCard.scrollIntoView({ block: 'start', behavior: 'auto' });
      if (focusIt) focusedCard.focus({ preventScroll: true });
    };
    if (typeof window.requestAnimationFrame === 'function') window.requestAnimationFrame(() => scrollToFocus(true));
    else scrollToFocus(true);
    window.setTimeout(() => scrollToFocus(false), 300);
  }

  function renderFocusedPracticeCard() {
    if (!chordPracticeApi || chordLibraryDisposed || !panel.isConnected) return;
    const focusId = chordFocusFromHash();
    if (!focusId) return;
    const card = findChordCard(focusId);
    const chord = libraryChord(focusId);
    if (!card || !chord || card.querySelector('[data-chord-practice-card]')) return;
    const html = chordPracticeApi.chordPracticeSongsMarkup(chord);
    const notes = card.querySelector('[data-chord-notes]');
    if (notes) notes.insertAdjacentHTML('beforebegin', html);
    else card.insertAdjacentHTML('beforeend', html);
  }

  function startDeferredLoads() {
    if (deferredStarted || chordLibraryDisposed || !panel.isConnected) return;
    deferredStarted = true;
    loadSongCatalog().then((songMap) => {
      if (chordLibraryDisposed || !panel.isConnected) return;
      renderTopSongChords();
      renderFocusedPracticeCard();
    }).catch(() => {});
    loadChordPracticeApi().then(() => {
      if (chordLibraryDisposed || !panel.isConnected) return;
      renderFocusedPracticeCard();
    }).catch(() => {});
    ensureUnlockCounts();
    ensureChordReview();
  }

  function onCardsReady() {
    if (chordLibraryDisposed || !panel.isConnected) return;
    cardsReady = true;
    holder.dataset.chordRenderState = 'ready';
    applyHashFocus();
    if (!deferredStarted) {
      startDeferredLoads();
      return;
    }
    renderFocusedPracticeCard();
    syncUnlocksAfterRender();
  }

  function render() {
    stopSlowChord();
    if (holder && holder.querySelector('[data-hear-state]:not([data-hear-state="idle"])')) stopHearChord();
    syncControls();
    if (randomNote) {
      randomNote.hidden = true;
      randomNote.textContent = '';
    }
    clearChunkTimer();
    cardsReady = false;
    const seq = ++renderSeq;
    const { chords, marks, knownEmpty } = currentMatches();
    if (fingerCountEl) fingerCountEl.textContent = `${chords.length} ${chords.length === 1 ? 'chord' : 'chords'}`;
    const shapes = chordShapeCount(chords);
    const focusId = chordFocusFromHash();
    const savedShapes = store.getChordShapes();
    const knownList = readActiveKnownChordList();
    const unlockResult = chordUnlockApi ? chordUnlockApi.getChordUnlocks(knownList) : null;
    const groups = [];
    if (chords.length) {
      CHORD_CATEGORIES.forEach((category) => {
        const group = chords.filter((chord) => chordCategory(chord) === category.id);
        if (group.length) groups.push({ category, chords: group, cursor: 0 });
      });
    }
    const emptyHTML = !chords.length
      ? knownEmpty
        ? `
      <div class="song-empty lib-empty lib-empty-quiet" data-chord-empty="known">
        <strong>You know every chord here</strong>
        <p>Every chord in this view is in your known list. Clear the filters to see all chords.</p>
        <button type="button" class="btn btn-secondary" data-chord-clear>Clear filters</button>
      </div>`
        : `
      <div class="song-empty lib-empty lib-empty-quiet" data-chord-empty="none">
        <p class="lib-empty-line" data-chord-empty-line>No chords match these filters.</p>
        <button type="button" class="btn btn-secondary" data-chord-clear data-chord-finger-reset>Back to All chords</button>
      </div>`
      : '';
    const plan = { groups, emptyHTML };
    holder.innerHTML = chordGroupsSkeletonHTML(plan);
    holder.dataset.chordRenderState = 'building';
    const filtered = Boolean(state.query.trim()) || state.type !== 'all' || state.root !== 'all' || state.letter !== 'all' || state.easy || state.quick !== 'all' || state.finger !== 'all' || state.still;
    if (!filtered) {
      summary.textContent = `Showing all ${CHORD_LIBRARY_STATS.names} chords · ${CHORD_LIBRARY_STATS.shapes} shapes`;
    } else if (!chords.length) {
      summary.textContent = knownEmpty
        ? `Showing 0 of ${CHORD_LIBRARY_STATS.names} chords · 0 shapes`
        : 'No chords match these filters';
    } else {
      summary.textContent = `Showing ${chords.length} of ${CHORD_LIBRARY_STATS.names} chords · ${shapes} shapes`;
    }
    if (!chords.length) {
      holder.dataset.unlockState = 'pending';
      onCardsReady();
      return;
    }
    let groupIndex = 0;
    const appendCards = (limit) => {
      let left = limit;
      while (left > 0 && groupIndex < groups.length) {
        const group = groups[groupIndex];
        const remaining = group.chords.length - group.cursor;
        const take = Math.min(left, remaining);
        if (take > 0) {
          const slice = group.chords.slice(group.cursor, group.cursor + take);
          const html = slice.map((chord) => chordCardHTML(
            chord,
            marks,
            chordKnownInList(chord, knownList),
            focusId,
            savedShapes,
            unlockResult
          )).join('');
          const list = holder.querySelector(`[data-chord-list-group="${group.category.id}"]`);
          if (list && html) list.insertAdjacentHTML('beforeend', html);
          group.cursor += take;
          left -= take;
        }
        if (group.cursor >= group.chords.length) groupIndex += 1;
      }
      return groupIndex >= groups.length;
    };
    const finished = appendCards(CHORD_FIRST_CHUNK);
    if (finished) {
      onCardsReady();
      return;
    }
    const step = () => {
      if (seq !== renderSeq || chordLibraryDisposed || !panel.isConnected) return;
      if (appendCards(CHORD_CHUNK_SIZE)) onCardsReady();
      else scheduleChunk(step, false);
    };
    scheduleChunk(step, true);
  }

  function resetFilters() {
    state.query = '';
    state.type = 'all';
    state.root = 'all';
    state.letter = 'all';
    state.easy = false;
    state.quick = 'all';
    state.finger = 'all';
    store.setChordShapeFilter('all');
    state.still = false;
    stillToLearnOn = false;
    render();
  }

  function onSearch() {
    state.query = search.value;
    render();
  }

  function onType() {
    state.type = typeSelect.value;
    if (state.type === 'power') state.quick = 'power';
    else if (state.quick === 'power') state.quick = 'all';
    render();
  }

  function onRoot() {
    state.root = rootSelect.value;
    state.letter = 'all';
    render();
  }

  function onLetter(event) {
    const letter = event.currentTarget.dataset.chordLetter || 'all';
    state.letter = LETTERS.includes(letter) ? letter : 'all';
    state.root = 'all';
    render();
  }

  function onEasy() {
    state.easy = easyInput.checked;
    render();
  }

  function onPractice() {
    state.practice = practiceInput.checked;
    practiceModeOn = state.practice;
    render();
  }

  function onLefty() {
    store.setLeftHanded(leftyInput.checked);
    render();
    renderNextChord();
    try {
      window.dispatchEvent(new CustomEvent('loud:left-handed', { detail: { leftHanded: leftyInput.checked } }));
    } catch {
      // The diagram still redraws. The listener fallback catches up on its next pick.
    }
  }

  function onFinger(event) {
    const id = event.currentTarget.dataset.chordFingerFilter;
    if (!FINGER_FILTERS.some((filter) => filter.id === id) || state.finger === id) return;
    state.finger = id;
    store.setChordShapeFilter(id);
    render();
  }

  function onQuick(event) {
    const id = event.currentTarget.dataset.chordFilter;
    if (!FILTERS.some((filter) => filter.id === id)) return;
    if ((id === 'small' && state.quick === 'small') || (id === 'easy' && state.quick === 'easy')) {
      state.quick = 'all';
      render();
      return;
    }
    state.quick = id;
    if (id === 'power') state.type = 'power';
    else if (state.type === 'power') state.type = 'all';
    render();
  }

  function onStill() {
    state.still = !state.still;
    stillToLearnOn = state.still;
    render();
  }

  function renderNextChord(result = chordUnlockApi ? chordUnlockApi.getChordUnlocks(readActiveKnownChordList()) : null) {
    if (nextChordSlot && nextChordSlot.querySelector('[data-hear-state]:not([data-hear-state="idle"])')) stopHearChord();
    if (nextChordSlot) nextChordSlot.innerHTML = nextChordCardMarkup(result);
  }

  function renderTopSongChords() {
    if (topSongSlot) topSongSlot.innerHTML = topSongChordsMarkup();
  }

  function renderChordReview() {
    if (!chordReviewSlot || chordLibraryDisposed || !panel.isConnected) return;
    if (!chordReviewApi) {
      chordReviewSlot.innerHTML = chordReviewLoadingMarkup();
      return;
    }
    const result = chordReviewApi.getChordReview(readActiveKnownChordList());
    if (chordReviewSlot.querySelector('[data-hear-state]:not([data-hear-state="idle"])')) stopHearChord();
    chordReviewSlot.innerHTML = chordReviewMarkup(result, chordReviewExpanded);
  }

  function ensureChordReview() {
    if (!chordReviewSlot || chordLibraryDisposed || !panel.isConnected) return;
    if (chordReviewApi) {
      renderChordReview();
      return;
    }
    if (chordReviewLoadPromise) return;
    const timer = window.setTimeout(() => {
      unlockTimers.delete(timer);
      if (chordLibraryDisposed || !panel.isConnected) return;
      loadChordReviewApi().then(() => {
        if (chordLibraryDisposed || !panel.isConnected) return;
        renderChordReview();
      }).catch(() => {});
    }, 0);
    unlockTimers.add(timer);
  }

  function onChordReviewClick(event) {
    const button = event.target && event.target.closest ? event.target.closest('[data-chord-review-toggle]') : null;
    if (!button || !chordReviewSlot || !chordReviewSlot.contains(button)) return;
    chordReviewExpanded = !chordReviewExpanded;
    renderChordReview();
    const nextButton = chordReviewSlot.querySelector('[data-chord-review-toggle]');
    if (nextButton) nextButton.focus({ preventScroll: true });
  }

  function onReviewStorage(event) {
    if (!panel.isConnected) return;
    if (event.key === 'loud.songPractice.v1' || event.key === 'loud.chordChanges.v1' || event.key === 'loud.practiceLog.v1') ensureChordReview();
  }

  function onKnownChange() {
    if (!panel.isConnected) return;
    render();
    renderNextChord();
    renderTopSongChords();
    ensureChordReview();
  }

  function onKnownStorage(event) {
    if (event.key === 'loud.knownChords.v1' || event.key === null) onKnownChange();
  }

  function onTopSongsStorage(event) {
    if (!panel.isConnected) return;
    if (event.key === 'loud.songOpened.v1' || event.key === 'loud.recentSongs.v1' || event.key === null) renderTopSongChords();
  }

  function onHandedChange() {
    if (!panel.isConnected) return;
    renderNextChord();
    if (chordReviewSlot && chordReviewApi && chordReviewSlot.querySelector('[data-chord-review-state="ready"]')) {
      renderChordReview();
    }
  }

  function onRandom() {
    const { chords } = currentMatches();
    if (!chords.length) {
      if (randomNote) {
        randomNote.textContent = 'No chords match your filters';
        randomNote.hidden = false;
      }
      return;
    }
    let pool = chords;
    if (pool.length > 1 && lastRandomId) {
      const withoutLast = pool.filter((chord) => chord.id !== lastRandomId);
      if (withoutLast.length) pool = withoutLast;
    }
    const chord = pool[Math.floor(Math.random() * pool.length)] || pool[0];
    if (!chord) return;
    lastRandomId = chord.id;
    if (randomNote) {
      randomNote.hidden = true;
      randomNote.textContent = '';
    }
    let card = findChordCard(chord.id);
    if (!card) {
      render();
      card = findChordCard(chord.id);
    }
    if (!card) return;
    holder.querySelectorAll('.lib-chord.is-random-pick').forEach((item) => item.classList.remove('is-random-pick'));
    card.classList.add('is-random-pick');
    card.scrollIntoView({ block: 'start' });
    card.setAttribute('tabindex', '-1');
    card.focus({ preventScroll: true });
  }

  function selectShape(card, index) {
    if (!card) return;
    const figures = Array.from(card.querySelectorAll('.lib-shape'));
    const buttons = Array.from(card.querySelectorAll('[data-chord-shape-select]'));
    figures.forEach((figure, figureIndex) => figure.classList.toggle('is-active', figureIndex === index));
    buttons.forEach((button) => {
      const on = Number(button.dataset.shapeIndex) === index;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function paintSlowButton(button, playing, chordName) {
    if (!button) return;
    button.classList.toggle('is-playing', playing);
    button.setAttribute('aria-pressed', playing ? 'true' : 'false');
    button.setAttribute('aria-label', playing
      ? `Stop playing ${chordName || 'chord'} slowly`
      : `Play ${chordName || 'chord'} slowly, one note at a time from the lowest string to the highest`);
    const label = button.querySelector('[data-slow-label]');
    if (label) label.textContent = playing ? 'Stop' : 'Play it slowly';
  }

  function playSlowShape(card, button) {
    if (!card || !button) return;
    const chord = libraryChord(card.dataset.chordCard);
    if (!chord) return;
    if (button.classList.contains('is-playing')) {
      stopSlowChord();
      paintSlowButton(button, false, chord.name);
      return;
    }
    if (state.practice) card.classList.add('is-revealed');
    const shapes = chordShapes(chord);
    const activeFigure = card.querySelector('.lib-shape.is-active');
    const index = activeFigure ? Number(activeFigure.dataset.shapeIndex) || 0 : 0;
    const shape = shapes[index] || shapes[0];
    if (!shape) return;
    const played = playChordSlowly(shape.diagram, {
      onDone: () => paintSlowButton(button, false, chord.name)
    });
    if (!played) {
      paintSlowButton(button, false, chord.name);
      return;
    }
    paintSlowButton(button, true, chord.name);
  }

  function playShape(card, index) {
    if (!card) return;
    if (state.practice) card.classList.add('is-revealed');
    stopSlowChord();
    const chord = libraryChord(card.dataset.chordCard);
    if (!chord) return;
    const shapes = chordShapes(chord);
    const shape = shapes[index] || shapes[0];
    if (!shape) return;
    selectShape(card, index);
    const played = playChordShape(shape.diagram);
    const words = chordTypeNoteNames(chord);
    const notesEl = card.querySelector('[data-chord-notes]');
    if (!notesEl) return;
    const shapeWord = shape.isEasy
      ? 'Easy way'
      : shape.isFull
        ? 'Full shape'
        : shape.smallHand
          ? 'Small-hand shape'
          : shape.position || 'Shape';
    let soundNote = '';
    if (!played) {
      soundNote = store.getSoundOn()
        ? ' This phone could not play the sound. Read the notes instead.'
        : ' Sound is off. Turn it on in Me to hear chords.';
    }
    const barreText = shape.barre ? ` ${barreNote(shape)}` : '';
    notesEl.hidden = false;
    notesEl.textContent = `${chord.full} · ${shapeWord} notes: ${words.join(', ')}.${barreText}${soundNote}`;
  }

  function applySavedShapeToCard(card, chord, shapes, savedShapeId) {
    if (!card || !chord) return;
    const savedIndex = savedShapeId ? shapes.findIndex((shape) => shapeFingeringId(shape) === savedShapeId) : -1;
    const hasSavedShape = savedIndex >= 0;
    card.classList.toggle('is-shape-saved', hasSavedShape);
    if (hasSavedShape) card.dataset.chordShapeSaved = savedShapeId;
    else delete card.dataset.chordShapeSaved;
    Array.from(card.querySelectorAll('.lib-shape')).forEach((figure, figureIndex) => {
      const on = figureIndex === savedIndex;
      figure.classList.toggle('is-saved', on);
      const caption = figure.querySelector('.lib-shape-pos');
      let marker = figure.querySelector('[data-your-shape-badge]');
      if (on && caption && !marker) {
        marker = document.createElement('span');
        marker.className = 'lib-shape-your';
        marker.setAttribute('data-your-shape-badge', '');
        const dot = document.createElement('span');
        dot.className = 'lib-shape-your-dot';
        dot.setAttribute('aria-hidden', 'true');
        marker.appendChild(dot);
        marker.appendChild(document.createTextNode('Your shape'));
        caption.appendChild(marker);
      }
      if (!on && marker) marker.remove();
    });
    card.querySelectorAll('[data-chord-shape-use]').forEach((button) => {
      const on = Number(button.dataset.shapeIndex) === savedIndex;
      button.classList.toggle('is-on', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const wrap = card.querySelector('[data-chord-shape-saved-wrap]');
    if (wrap) wrap.hidden = !hasSavedShape;
    const line = card.querySelector('[data-chord-shape-line]');
    if (line) line.textContent = hasSavedShape ? `Your shape for ${chord.name}.` : '';
    selectShape(card, hasSavedShape ? savedIndex : 0);
  }

  async function onGroupsClick(event) {
    if (event.target.closest('[data-chord-clear], [data-chord-finger-reset]')) {
      resetFilters();
      return;
    }

    const tappedCard = event.target.closest('[data-chord-card]');
    if (state.practice && tappedCard && !tappedCard.classList.contains('is-revealed')) {
      tappedCard.classList.add('is-revealed');
      if (event.target.closest('[data-chord-reveal]')) return;
    }

    const markBtn = event.target.closest('[data-chord-star], [data-chord-learn]');
    if (markBtn) {
      const isStar = markBtn.hasAttribute('data-chord-star');
      const kind = isStar ? 'starred' : 'learned';
      const id = isStar ? markBtn.dataset.chordStar : markBtn.dataset.chordLearn;
      const chord = libraryChord(id);
      const next = !store.isChordMarked(id, kind);
      store.setChordMarked(id, kind, next);
      const card = markBtn.closest('[data-chord-card]');
      if (card) card.classList.toggle(isStar ? 'is-starred' : 'is-learned', next);
      markBtn.classList.toggle('is-on', next);
      markBtn.setAttribute('aria-pressed', next ? 'true' : 'false');
      const name = chord ? chord.name : id;
      if (isStar) {
        markBtn.setAttribute('aria-label', `${next ? 'Unstar' : 'Star'} ${name}`);
        const label = markBtn.querySelector('span');
        if (label) label.textContent = next ? 'Starred' : 'Star';
      } else {
        markBtn.setAttribute('aria-label', `${next ? 'Unmark learned' : 'Mark learned'} ${name}`);
      }
      if ((state.quick === 'starred' && isStar && !next) || (state.quick === 'learned' && !isStar && !next)) render();
      return;
    }

    const songsBtn = event.target.closest('[data-chord-songs]');
    if (songsBtn) {
      const card = songsBtn.closest('[data-chord-card]');
      const panel = card ? card.querySelector('[data-chord-songs-panel]') : null;
      const chord = libraryChord(songsBtn.dataset.chordSongs);
      if (panel && chord) {
        const open = songsBtn.getAttribute('aria-expanded') === 'true';
        if (open) {
          songsBtn.setAttribute('aria-expanded', 'false');
          songsBtn.setAttribute('aria-label', `Show songs with ${chord.name}`);
          songsBtn.classList.remove('is-open');
          panel.hidden = true;
        } else {
          if (!panel.dataset.loaded) {
            songsBtn.disabled = true;
            try {
              await loadChordSongsApi();
            } catch {
              songsBtn.disabled = false;
              return;
            }
            songsBtn.disabled = false;
            if (!panel.isConnected) return;
            panel.innerHTML = chordSongsPanelHTML(chord);
            panel.dataset.loaded = '1';
          }
          songsBtn.setAttribute('aria-expanded', 'true');
          songsBtn.setAttribute('aria-label', `Hide songs with ${chord.name}`);
          songsBtn.classList.add('is-open');
          panel.hidden = false;
        }
      }
      return;
    }

    const useShapeBtn = event.target.closest('[data-chord-shape-use]');
    if (useShapeBtn) {
      const card = useShapeBtn.closest('[data-chord-card]');
      const chord = libraryChord(useShapeBtn.dataset.chordShapeUse);
      if (card && chord) {
        const shapes = chordShapes(chord);
        const shapeIndex = Number(useShapeBtn.dataset.shapeIndex) || 0;
        const shape = shapes[shapeIndex] || shapes[0];
        if (shape) {
          const shapeId = shapeFingeringId(shape);
          store.setChordShape(chord.name, shapeId);
          applySavedShapeToCard(card, chord, shapes, shapeId);
        }
      }
      return;
    }

    const clearShapeBtn = event.target.closest('[data-chord-shape-clear]');
    if (clearShapeBtn) {
      const card = clearShapeBtn.closest('[data-chord-card]');
      const chord = libraryChord(clearShapeBtn.dataset.chordShapeClear);
      if (card && chord) {
        store.clearChordShape(chord.name);
        applySavedShapeToCard(card, chord, chordShapes(chord), '');
      }
      return;
    }

    const slowBtn = event.target.closest('[data-chord-slow-play]');
    if (slowBtn) {
      const card = slowBtn.closest('[data-chord-card]');
      playSlowShape(card, slowBtn);
      return;
    }

    const selectBtn = event.target.closest('[data-chord-shape-select]');
    if (selectBtn) {
      const card = selectBtn.closest('[data-chord-card]');
      playShape(card, Number(selectBtn.dataset.shapeIndex) || 0);
      return;
    }

    const playBtn = event.target.closest('[data-chord-play]');
    if (playBtn) {
      const card = playBtn.closest('[data-chord-card]');
      playShape(card, Number(playBtn.dataset.shapeIndex) || 0);
    }
  }

  function resolveHearDiagram(group) {
    if (!group) return null;
    const shapeFigure = group.closest('.lib-shape');
    if (shapeFigure) {
      const card = shapeFigure.closest('[data-chord-card]');
      const chord = card ? libraryChord(card.dataset.chordCard) : null;
      const shapes = chord ? chordShapes(chord) : [];
      const shape = shapes[Number(shapeFigure.dataset.shapeIndex) || 0] || shapes[0];
      return shape && shape.diagram ? shape.diagram : null;
    }
    const reviewRow = group.closest('[data-chord-review-row]');
    if (reviewRow) {
      const chord = libraryChord(group.dataset.hearChordId || '')
        || CHORD_LIBRARY.find((item) => item.name === (group.dataset.hearChord || reviewRow.dataset.chordReviewChord))
        || null;
      const shape = chord ? chordShapes(chord)[0] : null;
      return shape && shape.diagram ? shape.diagram : null;
    }
    const nextSection = group.closest('[data-next-chord]');
    if (nextSection) {
      const chord = libraryChord(group.dataset.hearChordId || nextSection.dataset.nextChordId || '');
      const shape = chord ? chordShapes(chord)[0] : null;
      return shape && shape.diagram ? shape.diagram : null;
    }
    return null;
  }

  search.addEventListener('input', onSearch);
  typeSelect.addEventListener('change', onType);
  rootSelect.addEventListener('change', onRoot);
  easyInput.addEventListener('change', onEasy);
  leftyInput.addEventListener('change', onLefty);
  practiceInput.addEventListener('change', onPractice);
  fingerButtons.forEach((button) => button.addEventListener('click', onFinger));
  quickButtons.forEach((button) => button.addEventListener('click', onQuick));
  if (stillBtn) stillBtn.addEventListener('click', onStill);
  letterButtons.forEach((button) => button.addEventListener('click', onLetter));
  randomBtn.addEventListener('click', onRandom);
  holder.addEventListener('click', onGroupsClick);
  if (chordReviewSlot) chordReviewSlot.addEventListener('click', onChordReviewClick);
  const cleanupChordHear = bindChordHearControls(panel, { getDiagram: resolveHearDiagram });
  window.addEventListener('storage', onKnownStorage);
  window.addEventListener('storage', onTopSongsStorage);
  window.addEventListener('storage', onReviewStorage);
  window.addEventListener('loud:known-chords', onKnownChange);
  window.addEventListener('loud:left-handed', onHandedChange);
  render();
  applyHashFocus();
  return () => {
    chordLibraryDisposed = true;
    unlockFillToken += 1;
    renderSeq += 1;
    clearChunkTimer();
    for (const timer of unlockTimers) window.clearTimeout(timer);
    unlockTimers.clear();
    cleanupChordHear();
    stopHearChord();
    stopSlowChord();
    search.removeEventListener('input', onSearch);
    typeSelect.removeEventListener('change', onType);
    rootSelect.removeEventListener('change', onRoot);
    easyInput.removeEventListener('change', onEasy);
    leftyInput.removeEventListener('change', onLefty);
    practiceInput.removeEventListener('change', onPractice);
    fingerButtons.forEach((button) => button.removeEventListener('click', onFinger));
    quickButtons.forEach((button) => button.removeEventListener('click', onQuick));
    if (stillBtn) stillBtn.removeEventListener('click', onStill);
    letterButtons.forEach((button) => button.removeEventListener('click', onLetter));
    randomBtn.removeEventListener('click', onRandom);
    holder.removeEventListener('click', onGroupsClick);
    if (chordReviewSlot) chordReviewSlot.removeEventListener('click', onChordReviewClick);
    window.removeEventListener('storage', onKnownStorage);
    window.removeEventListener('storage', onTopSongsStorage);
    window.removeEventListener('storage', onReviewStorage);
    window.removeEventListener('loud:known-chords', onKnownChange);
    window.removeEventListener('loud:left-handed', onHandedChange);
    cleanupChordPrint();
  };
}

function setupToolTimer(view) {
  const card = view.querySelector('[data-tool-timer]');
  if (!card) return () => {};
  const displayEl = card.querySelector('[data-tool-timer-display]');
  const labelEl = card.querySelector('[data-tool-timer-label]');
  const tagEl = card.querySelector('[data-tool-timer-tag]');
  const upEl = card.querySelector('[data-tool-timer-up]');
  const upSubEl = card.querySelector('[data-tool-timer-up-sub]');
  const statusEl = card.querySelector('[data-tool-timer-status]');
  const startBtn = card.querySelector('[data-tool-timer-start]');
  const pauseBtn = card.querySelector('[data-tool-timer-pause]');
  const resetBtn = card.querySelector('[data-tool-timer-reset]');
  const logBtn = card.querySelector('[data-tool-timer-log]');
  const picks = Array.from(card.querySelectorAll('[data-tool-timer-minutes]'));
  if (!displayEl || !labelEl || !tagEl || !upEl || !upSubEl || !statusEl || !startBtn || !pauseBtn || !resetBtn || !logBtn) return () => {};

  let selected = TOOL_TIMER_DEFAULT;
  let phase = 'idle';
  let totalMs = selected * 60000;
  let remainingMs = totalMs;
  let endAt = 0;
  let intervalId = 0;
  let pendingLogMinutes = 0;

  function stopInterval() {
    if (intervalId) {
      window.clearInterval(intervalId);
      intervalId = 0;
    }
  }

  function startInterval() {
    stopInterval();
    intervalId = window.setInterval(tick, 250);
  }

  function paint() {
    if (phase === 'running') remainingMs = Math.max(0, endAt - Date.now());
    const shown = phase === 'idle' ? selected * 60000 : phase === 'finished' ? 0 : remainingMs;
    displayEl.textContent = formatClock(shown, true);
    displayEl.setAttribute('aria-label', `${Math.floor(shown / 60000)} minutes and ${Math.floor((shown % 60000) / 1000)} seconds`);
    labelEl.textContent = phase === 'paused' ? 'Paused' : phase === 'finished' ? 'Time up' : 'Time left';
    card.dataset.timerPhase = phase;
    tagEl.textContent = phase === 'idle' ? 'Ready' : phase === 'running' ? 'Running' : phase === 'paused' ? 'Paused' : 'Time is up';
    picks.forEach((button) => {
      const on = Number(button.dataset.toolTimerMinutes) === selected;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
      button.disabled = phase !== 'idle';
    });
    startBtn.hidden = !(phase === 'idle' || phase === 'paused');
    startBtn.textContent = phase === 'paused' ? 'Resume' : 'Start';
    pauseBtn.hidden = phase !== 'running';
    resetBtn.hidden = phase === 'idle';
    logBtn.hidden = pendingLogMinutes < 1;
    logBtn.textContent = 'Log these minutes';
    logBtn.setAttribute('aria-label', `Log these minutes (${pendingLogMinutes} ${pendingLogMinutes === 1 ? 'minute' : 'minutes'})`);
    upEl.hidden = phase !== 'finished';
  }

  function finishTimer({ chime = true } = {}) {
    stopInterval();
    phase = 'finished';
    remainingMs = 0;
    endAt = 0;
    pendingLogMinutes = Math.max(pendingLogMinutes, selected);
    upSubEl.textContent = 'Nice work. Tap Log these minutes to save it.';
    statusEl.textContent = 'Time is up! Practice is saved only when you tap Log these minutes.';
    paint();
    if (chime) playTimerChime();
  }

  function tick() {
    if (phase !== 'running') return;
    remainingMs = Math.max(0, endAt - Date.now());
    if (remainingMs <= 0) {
      finishTimer();
      return;
    }
    paint();
  }

  function onStart() {
    if (phase === 'paused') {
      endAt = Date.now() + remainingMs;
      phase = 'running';
      statusEl.textContent = 'Timer running. Tap Pause to take a break.';
      startInterval();
      paint();
      return;
    }
    if (phase !== 'idle') return;
    pendingLogMinutes = 0;
    totalMs = selected * 60000;
    remainingMs = totalMs;
    endAt = Date.now() + totalMs;
    phase = 'running';
    upEl.hidden = true;
    statusEl.textContent = 'Timer running. Tap Pause to take a break.';
    startInterval();
    paint();
  }

  function onPause() {
    if (phase !== 'running') return;
    remainingMs = Math.max(0, endAt - Date.now());
    stopInterval();
    endAt = 0;
    if (remainingMs <= 0) {
      finishTimer();
      return;
    }
    phase = 'paused';
    statusEl.textContent = 'Paused. Tap Resume to keep going.';
    paint();
  }

  function onReset() {
    if (phase === 'idle') return;
    if (phase !== 'finished') {
      const left = phase === 'running' ? Math.max(0, endAt - Date.now()) : remainingMs;
      const elapsed = Math.max(0, totalMs - left);
      const fullMinutes = Math.floor(elapsed / 60000);
      if (fullMinutes >= 1) pendingLogMinutes = Math.max(pendingLogMinutes, fullMinutes);
    }
    stopInterval();
    endAt = 0;
    phase = 'idle';
    totalMs = selected * 60000;
    remainingMs = totalMs;
    if (pendingLogMinutes >= 1) {
      statusEl.textContent = `Timer reset. You practiced ${pendingLogMinutes} full ${pendingLogMinutes === 1 ? 'minute' : 'minutes'}. Tap Log these minutes to save it.`;
    } else {
      statusEl.textContent = 'Timer reset. Pick 1 to 15 minutes, then tap Start.';
    }
    paint();
  }

  function onLog() {
    if (pendingLogMinutes < 1) return;
    const minutes = pendingLogMinutes;
    const now = new Date();
    const result = addPracticeSession(minutes, now);
    if (!result.saved) {
      statusEl.textContent = 'Could not save this practice session.';
      showToast('Could not save this practice session.', 'info');
      return;
    }
    import('../extras.js').then(({ recordManualPracticeDay }) => recordManualPracticeDay(now)).catch(() => {});
    pendingLogMinutes = 0;
    const label = `${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`;
    if (phase === 'finished') upSubEl.textContent = `Saved ${label} of practice.`;
    statusEl.textContent = `Saved ${label} of practice.`;
    showToast(`Saved ${label} of practice.`, 'ok');
    paint();
  }

  function onPick(event) {
    const button = event.target && event.target.closest ? event.target.closest('[data-tool-timer-minutes]') : null;
    if (!button || !card.contains(button) || phase !== 'idle') return;
    const value = Number(button.dataset.toolTimerMinutes);
    if (!TOOL_TIMER_MINUTES.includes(value)) return;
    selected = value;
    totalMs = selected * 60000;
    remainingMs = totalMs;
    statusEl.textContent = pendingLogMinutes >= 1
      ? `Ready. ${selected} ${selected === 1 ? 'minute' : 'minutes'} selected. You still have ${pendingLogMinutes} full ${pendingLogMinutes === 1 ? 'minute' : 'minutes'} to log.`
      : `Ready. ${selected} ${selected === 1 ? 'minute' : 'minutes'} timer.`;
    paint();
  }

  function onVisibility() {
    if (document.visibilityState === 'hidden') {
      if (phase === 'running') {
        remainingMs = Math.max(0, endAt - Date.now());
        stopInterval();
        endAt = 0;
        if (remainingMs <= 0) {
          finishTimer({ chime: false });
        } else {
          phase = 'paused';
          statusEl.textContent = 'Timer paused when the screen went off. Tap Resume to keep going.';
          paint();
        }
      }
      return;
    }
    if (phase === 'paused' || phase === 'idle' || phase === 'finished') paint();
  }

  startBtn.addEventListener('click', onStart);
  pauseBtn.addEventListener('click', onPause);
  resetBtn.addEventListener('click', onReset);
  logBtn.addEventListener('click', onLog);
  picks.forEach((button) => button.addEventListener('click', onPick));
  document.addEventListener('visibilitychange', onVisibility);
  paint();

  return () => {
    stopInterval();
    startBtn.removeEventListener('click', onStart);
    pauseBtn.removeEventListener('click', onPause);
    resetBtn.removeEventListener('click', onReset);
    logBtn.removeEventListener('click', onLog);
    picks.forEach((button) => button.removeEventListener('click', onPick));
    document.removeEventListener('visibilitychange', onVisibility);
  };
}

export function renderTools(view, tool) {
  const active = TOOL_TABS.some((tab) => tab.id === tool) ? tool : 'tuner';

  const tabs = TOOL_TABS.map((tab) => `
    <a class="tool-tab${tab.id === active ? ' is-active' : ''}" href="#/tools/${tab.id}"${tab.id === active ? ' aria-current="page"' : ''}>
      ${icon(tab.icon)}
      <span>${tab.label}</span>
    </a>`).join('');

  view.innerHTML = `
    ${topbar('4 tools')}
    <header class="page-head">
      <p class="eyebrow">Your gear</p>
      <h1 class="page-title">Tools</h1>
      <p class="page-lede">Tune up. Keep time. Learn chords, map the fretboard and find a song's speed.</p>
    </header>

    <nav class="tool-tabs" aria-label="Tools">${tabs}</nav>

    <a class="trainer-tools-link fb-tools-link" href="#/fretboard" data-fb-tools-link>
      <span class="trainer-tools-icon" aria-hidden="true">${icon('grid')}</span>
      <span class="trainer-tools-copy">
        <strong>Fretboard map</strong>
        <span>Six strings and frets 0 to 12. Tap a dot to hear its note. Play Find the note.</span>
      </span>
      <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    ${chordReadCardMarkup()}

    ${active === 'tuner' ? tunerMarkup() : active === 'metronome' ? metronomeMarkup(store.getMetronomeSettings()) : chordsMarkup()}`;

  if (active === 'tuner') {
    const controller = createTuner(view.querySelector('[data-tuner]'));
    const referenceNotes = createReferenceNotes(view.querySelector('[data-reference-notes]'));
    return () => {
      controller.destroy();
      referenceNotes.destroy();
    };
  }

  if (active === 'metronome') {
    const lastValueEl = view.querySelector('[data-metro-last-value]');
    const lastLoadBtn = view.querySelector('[data-metro-last-load]');
    function paintLastTempo() {
      const last = readLastMetronome();
      if (lastValueEl) lastValueEl.textContent = `${last.bpm} BPM · ${last.signature}`;
      if (lastLoadBtn) lastLoadBtn.setAttribute('aria-label', `Load last tempo ${last.bpm} BPM in ${last.signature}`);
    }
    const metroSettings = store.getMetronomeSettings();
    const controller = createMetronome(view.querySelector('[data-metro]'), {
      bpm: metroSettings.bpm,
      signature: metroSettings.timeSignature,
      beatsPerBar: metroSettings.beatsPerBar,
      accentFirstBeat: metroSettings.accentFirstBeat,
      rhythm: metroSettings.rhythm,
      subdivision: metroSettings.subdivision,
      volume: metroSettings.volume,
      sound: metroSettings.sound,
      countInBars: metroSettings.countInBars,
      onChange: (bpm) => {
        store.setMetronomeBpm(bpm);
        paintLastTempo();
      },
      onSignatureChange: (signature) => {
        store.setMetronomeTimeSignature(signature);
        paintLastTempo();
      },
      onAccentChange: (on) => {
        store.setMetronomeAccent(on);
      },
      onRhythmChange: (rhythm) => {
        store.setMetronomeRhythm(rhythm);
      },
      onVolumeChange: (volume) => {
        store.setMetronomeVolume(volume);
      },
      onSoundChange: (sound) => {
        store.setMetronomeSound(sound);
      },
      onCountInChange: (countInBars) => {
        store.setMetronomeCountInBars(countInBars);
      }
    });
    function onLastLoad() {
      const last = readLastMetronome();
      controller.setBpm(last.bpm);
      controller.setSignature(last.signature);
      paintLastTempo();
    }
    if (lastLoadBtn) lastLoadBtn.addEventListener('click', onLastLoad);
    paintLastTempo();
    const cleanupTap = setupTapTempo(view, {
      onBpm: (bpm) => controller.setBpm(bpm),
      onSettled: () => {
        if (!controller.isPlaying()) controller.start({ keepBpm: true });
      }
    });
    const cleanupTimer = setupToolTimer(view);
    return () => {
      cleanupTimer();
      cleanupTap();
      if (lastLoadBtn) lastLoadBtn.removeEventListener('click', onLastLoad);
      controller.destroy();
    };
  }

  const cleanupLibrary = setupChordLibrary(view);
  const cleanupListener = setupChordListener(view);
  return () => {
    cleanupLibrary();
    cleanupListener();
  };
}
