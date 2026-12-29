// Tools tab: tuner with tunings, metronome with tap tempo, chord listener and chord library.

import { CHORD_LIBRARY, CHORD_LIBRARY_STATS, LIBRARY_ROOTS, LIBRARY_TYPES, libraryChord } from '../chord-library.js';
import { createChordPanelModal } from '../chord-panel.js';
import { bindGoesWith, goesWithMarkup, hydrateGoesWithSongs, resolveGoesWithChord, stopGoesWithPlayback } from '../chord-goes-with.js';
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
import { readSavedKnownChordIds, chordProgressState } from '../chord-progress.js';

const TOOL_TABS = [
  { id: 'tuner', label: 'Tuner', icon: 'wave' },
  { id: 'metronome', label: 'Metronome', icon: 'metro' },
  { id: 'chords', label: 'Chords', icon: 'grid' }
];

const TYPE_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'major', label: 'Major', noun: 'major' },
  { id: 'minor', label: 'Minor', noun: 'minor' },
  { id: 'dom7', label: '7', noun: '7' },
  { id: 'm7', label: 'm7', noun: 'm7' },
  { id: 'maj7', label: 'maj7', noun: 'maj7' },
  { id: 'sus2', label: 'sus2', noun: 'sus2' },
  { id: 'sus4', label: 'sus4', noun: 'sus4' },
  { id: 'dim', label: 'dim', noun: 'dim' },
  { id: 'dim7', label: 'dim7', noun: 'dim7' },
  { id: 'm7b5', label: 'm7b5', noun: 'm7b5' },
  { id: 'aug', label: 'aug', noun: 'aug' },
  { id: 'six', label: '6', noun: '6' },
  { id: 'm6', label: 'm6', noun: 'm6' },
  { id: 'power', label: '5', noun: '5' },
  { id: 'add9', label: 'add9', noun: 'add9' },
  { id: 'nine', label: '9', noun: '9' },
  { id: 'm9', label: 'm9', noun: 'm9' },
  { id: 'maj9', label: 'maj9', noun: 'maj9' },
  { id: 'mmaj7', label: 'mmaj7', noun: 'mmaj7' }
];

const ROOT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'C', label: 'C' },
  { id: 'C#', label: 'C#/Db' },
  { id: 'D', label: 'D' },
  { id: 'Eb', label: 'Eb' },
  { id: 'E', label: 'E' },
  { id: 'F', label: 'F' },
  { id: 'F#', label: 'F#/Gb' },
  { id: 'G', label: 'G' },
  { id: 'Ab', label: 'Ab' },
  { id: 'A', label: 'A' },
  { id: 'Bb', label: 'Bb' },
  { id: 'B', label: 'B' }
];

const KNOWN_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'known', label: 'Known' },
  { id: 'unknown', label: 'Not yet known' }
];

const ROOT_TOKEN_ALIASES = {
  'c#': 'C#', db: 'C#', 'd#': 'Eb', eb: 'Eb', 'f#': 'F#', gb: 'F#',
  'g#': 'Ab', ab: 'Ab', 'a#': 'Bb', bb: 'Bb'
};

// In-memory only: keeps the chord review open while moving between pages, with no saved key.
let chordReviewExpanded = false;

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
          <button type="button" class="btn btn-secondary btn-block tuner-check-btn" data-tuner-check aria-pressed="false">${icon('check')} <span>Check all six strings</span></button>
          <button type="button" class="btn btn-secondary btn-block tuner-ear-btn" data-tuner-ear aria-pressed="false">${icon('wave')} <span>Tune by ear</span></button>
        </div>
        <section class="tuner-check-panel" data-tuner-check-panel data-state="closed" data-tone="off" aria-label="Check all six strings" hidden>
          <div class="tuner-check-live" data-tuner-check-live>
            <div class="tuner-check-head">
              <div>
                <p class="eyebrow" data-tuner-check-step>String 1 of 6</p>
                <h2 class="tuner-check-title" data-tuner-check-title>High E</h2>
              </div>
              <span class="tuner-check-count" data-tuner-check-progress>0 of 6 checked</span>
            </div>
            <p class="tuner-check-ask" data-tuner-check-ask>Play your high E string.</p>
            <p class="tuner-check-status" data-tuner-check-status data-tone="listening" role="status" aria-live="polite">Listening...</p>
            <p class="tuner-check-detail" data-tuner-check-detail>Pluck the string and let it ring. Hold the note for a moment.</p>
          </div>
          <div class="tuner-check-report" data-tuner-check-report hidden>
            <div class="tuner-check-head">
              <div>
                <p class="eyebrow">Tuning report</p>
                <h2 class="tuner-check-title">All six strings checked</h2>
              </div>
            </div>
            <p class="tuner-check-summary" data-tuner-check-summary role="status" aria-live="polite"></p>
            <ul class="tuner-check-rows" data-tuner-check-rows></ul>
          </div>
          <div class="tuner-check-actions">
            <button type="button" class="btn btn-secondary tuner-check-skip" data-tuner-check-skip>Skip this string</button>
            <button type="button" class="btn btn-secondary tuner-check-again" data-tuner-check-again hidden>Check again</button>
            <button type="button" class="btn btn-primary tuner-check-done" data-tuner-check-done>Done</button>
          </div>
        </section>
        <section class="tuner-ear-panel" data-tuner-ear-panel data-state="closed" data-tone="off" aria-label="Tune by ear" hidden>
          <div class="tuner-ear-live" data-tuner-ear-live>
            <div class="tuner-ear-head">
              <div>
                <p class="eyebrow" data-tuner-ear-step>String 1 of 6</p>
                <h2 class="tuner-ear-title" data-tuner-ear-title>Listen to the 1st string</h2>
              </div>
              <span class="tuner-ear-status" data-tuner-ear-status data-tone="off" role="status" aria-live="polite">Ready to listen</span>
            </div>
            <p class="tuner-ear-line" data-tuner-ear-line role="status" aria-live="polite">Tune the 1st string by ear. Tap Check when you are ready.</p>
            <p class="tuner-ear-cents" data-tuner-ear-cents hidden></p>
            <div class="tuner-ear-actions">
              <button type="button" class="btn btn-secondary tuner-ear-play" data-tuner-ear-play>Play again</button>
              <button type="button" class="btn btn-primary tuner-ear-check" data-tuner-ear-check>Check</button>
              <button type="button" class="btn btn-secondary tuner-ear-skip" data-tuner-ear-skip>Skip this string</button>
              <button type="button" class="btn btn-secondary tuner-ear-try" data-tuner-ear-try hidden>Try again</button>
              <button type="button" class="btn btn-primary tuner-ear-next" data-tuner-ear-next hidden>Next string</button>
            </div>
          </div>
          <div class="tuner-ear-summary" data-tuner-ear-summary hidden>
            <p class="eyebrow">Tune by ear</p>
            <p class="tuner-ear-summary-line" data-tuner-ear-summary-line role="status" aria-live="polite"></p>
            <p class="tuner-ear-off-line" data-tuner-ear-off-line></p>
            <div class="tuner-ear-actions">
              <button type="button" class="btn btn-primary tuner-ear-done" data-tuner-ear-done>Done</button>
            </div>
          </div>
        </section>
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
    [2, '2/4'],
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
    [1, '1 bar']
  ];
  const rawBpm = Number(saved.bpm);
  const bpm = Number.isFinite(rawBpm) ? Math.min(220, Math.max(40, Math.round(rawBpm))) : 100;
  const safeSignature = beatChoices.some(([, sig]) => sig === saved.timeSignature) ? saved.timeSignature : '4/4';
  const savedBeats = Number(saved.beatsPerBar);
  const beatCount = savedBeats === 2 || savedBeats === 3 || savedBeats === 4 || savedBeats === 6
    ? savedBeats
    : safeSignature === '6/8' ? 6 : safeSignature === '3/4' ? 3 : safeSignature === '2/4' ? 2 : 4;
  const accentOn = saved.accentFirstBeat !== false;
  const leftHanded = store.getLeftHanded();
  const rhythm = saved.rhythm === 'quarter' || saved.rhythm === 'eighth' || saved.rhythm === 'triplet'
    ? saved.rhythm
    : saved.subdivision === true ? 'eighth' : 'quarter';
  const rawVolume = Number(saved.volume);
  const volume = Number.isFinite(rawVolume) ? Math.min(100, Math.max(0, Math.round(rawVolume))) : 100;
  const sound = saved.sound === 'wood' || saved.sound === 'drum' ? saved.sound : 'plain';
  const countInBars = Number(saved.countInBars) === 1 ? 1 : 0;
  const dots = Array.from({ length: beatCount }, (_, index) => (
    `<span class="beat-dot${accentOn && index === 0 ? ' is-accent' : ''}" data-beat-dot data-beat-index="${index}"><span>${index + 1}</span></span>`
  )).join('');
  const hint = !accentOn
    ? `${beatCount} beats in a bar. Accent is off.`
    : safeSignature === '6/8'
      ? '6 eighth-note clicks in a bar. Beat 1 is louder and higher. The other clicks are even.'
      : `${beatCount} beats in a bar. Beat 1 is louder and higher.`;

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
      <div class="metro-card" data-metro data-playing="false" data-handed="${leftHanded ? 'left' : 'right'}">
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
          <span class="eyebrow" id="metro-sig-label">Time signature</span>
          <div class="metro-sig-group" role="group" aria-labelledby="metro-sig-label" data-metro-sig-group>
            ${beatChoices.map(([count, sig]) => `<button type="button" class="metro-sig-btn${sig === safeSignature ? ' is-active' : ''}" data-metro-sig="${sig}" data-metro-beats="${count}" aria-pressed="${sig === safeSignature ? 'true' : 'false'}" aria-label="${sig} time signature">${sig}</button>`).join('')}
          </div>
        </div>
        <div class="metro-sound-row">
          <span class="eyebrow" id="metro-sound-label">Click sound</span>
          <div class="metro-sound-group" role="group" aria-labelledby="metro-sound-label" data-metro-sound-group>
            ${soundChoices.map(([id, label]) => `<button type="button" class="metro-sound-btn${id === sound ? ' is-active' : ''}" data-metro-sound="${id}" aria-pressed="${id === sound ? 'true' : 'false'}">${label}</button>`).join('')}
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
        <div class="beat-dots metro-big-beats" data-metro-big-beats data-beats="${beatCount}" data-accent="${accentOn ? 'on' : 'off'}" data-handed="${leftHanded ? 'left' : 'right'}" aria-hidden="true">${dots}</div>
        <div class="metro-start-row">
          <button type="button" class="btn btn-primary btn-block" data-metro-toggle aria-pressed="false">
            <span class="toggle-icon toggle-play" aria-hidden="true"></span> Start click
          </button>
          <div class="metro-countin-row">
            <span class="eyebrow" id="metro-countin-label">Count-in</span>
            <div class="metro-countin-group" role="group" aria-labelledby="metro-countin-label" data-metro-countin-group>
              ${countInChoices.map(([bars, label]) => `<button type="button" class="metro-countin-btn${bars === countInBars ? ' is-active' : ''}" data-metro-countin="${bars}" aria-pressed="${bars === countInBars ? 'true' : 'false'}">${label}</button>`).join('')}
            </div>
          </div>
        </div>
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

function chordTokenMatches(chord, token) {
  if (token === 'b5') return chord.type === 'm7b5';
  const root = String(chord.root || '').toLowerCase();
  const rootPattern = /^[a-g][#b]?$/;
  if (rootPattern.test(token)) {
    const canonical = ROOT_TOKEN_ALIASES[token] || token;
    return root === canonical.toLowerCase();
  }
  const words = chord.searchText.toLowerCase().split(/\s+/);
  if (words.some((word) => word === token || word.startsWith(token))) return true;
  const name = chord.name.toLowerCase();
  return name.startsWith(token) || (token.length >= 2 && name.includes(token));
}

function chordMatchesQuery(chord, tokens) {
  return tokens.every((token) => chordTokenMatches(chord, token));
}

function chordSearchScore(chord, tokens) {
  const joined = tokens.join(' ');
  const name = chord.name.toLowerCase();
  if (name === joined) return 0;
  if (name.startsWith(joined)) return 1;
  return 2;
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

function chordRowMarkup(chord) {
  const shapes = chordShapes(chord);
  const easy = shapes[0] || null;
  const shapeCount = chord.shapes.length;
  const shapeLabel = `${shapeCount} ${shapeCount === 1 ? 'shape' : 'shapes'}`;
  return `<button type="button" class="v487-chord-row" data-chord-card="${esc(chord.id)}" data-chord-row data-chord-id="${esc(chord.id)}" data-chord-name="${esc(chord.name)}" data-chord-full="${esc(chord.full)}" data-chord-type="${esc(chord.type)}" data-chord-root="${esc(chord.root)}" data-chord-shapes="${shapeCount}" aria-label="Open ${esc(chord.name)} shapes. ${esc(chord.full)}. ${esc(shapeLabel)}.">
    <span class="v487-chord-main">
      <span class="v487-chord-name">${esc(chord.name)}</span>
      <span class="v487-chord-full">${esc(chord.full)}</span>
    </span>
    <span class="v487-chord-count">${esc(shapeLabel)}</span>
    <span class="v487-chord-diagram" data-chord-row-diagram aria-hidden="true">${easy && easy.diagram ? chordDiagram(easy.diagram) : ''}</span>
    <span class="v487-chord-open" aria-hidden="true">${icon('arrowRight')}</span>
  </button>`;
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

function chordFilterButtonMarkup(attr, filter, activeId) {
  const active = filter.id === activeId;
  return `<button type="button" class="filter-btn v487-filter-btn${active ? ' is-active' : ''}" ${attr}="${esc(filter.id)}" aria-pressed="${active ? 'true' : 'false'}">${esc(filter.label)}</button>`;
}

function chordKnownFilterButtonMarkup(filter, activeId = 'all') {
  const active = filter.id === activeId;
  return `<button type="button" class="filter-btn v487-filter-btn chord-known-filter-btn${active ? ' is-active' : ''}" data-chord-known-filter="${esc(filter.id)}" aria-pressed="${active ? 'true' : 'false'}">${esc(filter.label)}</button>`;
}

function chordNextFiveStateMarkup(progress) {
  if (!progress.next.length) {
    return '<p class="chord-progress-done" data-chord-next-five-done>You know every chord.</p>';
  }
  const items = progress.next.map((chord) => {
    const shapeCount = chord.shapes.length;
    const shapeLabel = `${shapeCount} ${shapeCount === 1 ? 'shape' : 'shapes'}`;
    return `<li class="chord-next-five-item"><button type="button" class="chord-next-five-btn" data-chord-next-five-item data-chord-next-five-id="${esc(chord.id)}" data-chord-next-five-name="${esc(chord.name)}" data-chord-next-five-shapes="${shapeCount}" aria-label="Open ${esc(chord.name)} shapes. ${esc(chord.full)}. ${esc(shapeLabel)}."><span class="chord-next-five-name">${esc(chord.name)}</span> <span class="chord-next-five-shapes">${esc(shapeLabel)}</span></button></li>`;
  }).join('');
  return `<div class="chord-next-five" data-chord-next-five data-chord-next-five-state="ready" role="group" aria-labelledby="chord-next-five-title">
    <h3 class="chord-next-five-title" id="chord-next-five-title">Next 5 to learn</h3>
    <ul class="chord-next-five-list" role="list">${items}</ul>
  </div>`;
}

function chordProgressPanelMarkup(knownIds = readSavedKnownChordIds()) {
  const progress = chordProgressState(knownIds);
  const percentText = `${progress.percent.toFixed(2)}%`;
  const knownButtons = KNOWN_FILTERS.map((filter) => chordKnownFilterButtonMarkup(filter, 'all')).join('');
  return `<section class="chord-progress-panel" data-chord-progress-panel aria-label="Chord progress">
    <p class="chord-progress-line" data-chord-progress-line aria-live="polite">${progress.knownCount} of ${progress.total} chords known</p>
    <div class="chord-progress-track" data-chord-progress-track role="progressbar" aria-label="Chords known" aria-valuemin="0" aria-valuemax="${progress.total}" aria-valuenow="${progress.knownCount}" aria-valuetext="${progress.knownCount} of ${progress.total} chords known"><span class="chord-progress-fill" data-chord-progress-fill style="width: ${percentText}"></span></div>
    <div data-chord-next-five-slot>${chordNextFiveStateMarkup(progress)}</div>
    <div class="chord-progress-filter">
      <span class="song-field-label" id="chord-known-label">Progress filter</span>
      <div class="v487-filter-row chord-known-filter-row" role="group" aria-labelledby="chord-known-label" data-chord-known-filters>${knownButtons}</div>
    </div>
  </section>`;
}

function initialGoesWithChord() {
  const focusId = chordFocusFromHash();
  if (focusId) {
    const focused = libraryChord(focusId)
      || CHORD_LIBRARY.find((item) => item.id === focusId || item.name === focusId || item.name.toLowerCase() === focusId.toLowerCase())
      || null;
    if (focused) return focused;
  }
  return CHORD_LIBRARY[0] || null;
}

function chordsMarkup() {
  const lefty = store.getLeftHanded();
  const openChord = initialGoesWithChord();
  const goesWithHtml = openChord ? goesWithMarkup(openChord.name, { surface: 'page' }) : '';
  const typeButtons = TYPE_FILTERS.map((filter) => chordFilterButtonMarkup('data-chord-type-filter', filter, 'all')).join('');
  const rootButtons = ROOT_FILTERS.map((filter) => chordFilterButtonMarkup('data-chord-root-filter', filter, 'all')).join('');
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
      <a class="trainer-tools-link" href="#/tools/chord-switch" data-chords-switch-link>
        <span class="trainer-tools-icon" aria-hidden="true">${icon('tools')}</span>
        <span class="trainer-tools-copy">
          <strong>Chord Switch Helper</strong>
          <span>See two chords side by side. Learn which fingers stay and which move.</span>
        </span>
        <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
      </a>
      <a class="trainer-tools-link" href="#/tools/chord-check" data-chords-chord-check-link>
        <span class="trainer-tools-icon" aria-hidden="true">${icon('wave')}</span>
        <span class="trainer-tools-copy">
          <strong>Chord check</strong>
          <span>Pick a chord, play one string at a time, and use the mic to see if each note is right.</span>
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
        <p class="section-copy">Search or pick a chord type and root note. Tap any chord row to open its shapes panel, with every shape, finger numbers, Hear it and Strum. Easy way marks the easiest shape for beginners and always comes first. Strings run from <span data-lib-handed-strings>${lefty ? 'thin e on the left to thick E on the right' : 'thick E on the left to thin e on the right'}</span>.</p>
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
        <div class="v487-library-controls" data-chord-controls>
          ${chordProgressPanelMarkup()}
          <div class="lib-search-row v487-search-row">
            <label class="song-field lib-search-field v487-search-field">
              <span class="song-field-label">Search</span>
              <input class="lib-search v487-search" type="search" inputmode="search" autocomplete="off" spellcheck="false" placeholder="Try Am, Am7, F#, b5, maj9" data-chord-search aria-label="Search chords by name or type">
            </label>
            <button type="button" class="lib-random-btn v487-random-btn" data-chord-random aria-label="Highlight a random chord that matches your filters">${icon('pick')}<span>Random chord</span></button>
          </div>
          <p class="lib-random-note v487-random-note" data-chord-random-note role="status" aria-live="polite" hidden></p>
          <div class="v487-filter-block">
            <span class="song-field-label" id="v487-type-label">Chord type</span>
            <div class="v487-filter-row" role="group" aria-labelledby="v487-type-label" data-chord-type-filters>${typeButtons}</div>
          </div>
          <div class="v487-filter-block">
            <span class="song-field-label" id="v487-root-label">Root note</span>
            <div class="v487-filter-row" role="group" aria-labelledby="v487-root-label" data-chord-root-filters>${rootButtons}</div>
          </div>
          <label class="switch-row lib-lefty-row v487-lefty-row">
            <span class="switch-copy">
              <span class="switch-title">Left-handed view</span>
              <span class="switch-sub" data-lib-handed-copy>${lefty ? 'Thin string on the left, thick string on the right.' : 'Thick string on the left, thin string on the right.'}</span>
            </span>
            <input type="checkbox" data-chord-lefty ${lefty ? 'checked' : ''}>
            <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
          </label>
          <p class="v487-count" data-chord-count aria-live="polite">${CHORD_LIBRARY_STATS.names} chords</p>
          <p class="lib-summary v487-summary" data-chord-summary aria-live="polite">Showing all ${CHORD_LIBRARY_STATS.names} chords · ${CHORD_LIBRARY_STATS.shapes} shapes</p>
        </div>
      </div>
      <div class="chord-goes-with-slot" data-goes-with-slot>${goesWithHtml}</div>
      <div class="v487-chord-list" data-chord-groups data-chord-list data-chord-render-state="loading"></div>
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

function chordCountPhrase(chords, state) {
  const count = chords.length;
  const parts = [];
  if (state.root !== 'all') {
    const root = ROOT_FILTERS.find((item) => item.id === state.root);
    if (root) parts.push(root.label);
  }
  if (state.type !== 'all') {
    const type = TYPE_FILTERS.find((item) => item.id === state.type);
    if (type) parts.push(type.noun || type.label.toLowerCase());
  }
  if (state.known === 'known') parts.push('known');
  else if (state.known === 'unknown') parts.push('not yet known');
  const label = parts.length ? ` ${parts.join(' ')}` : '';
  return `${count}${label} ${count === 1 ? 'chord' : 'chords'}`;
}

function setupChordLibrary(view) {
  const panel = view.querySelector('[data-chord-library]');
  if (!panel) return () => {};
  const holder = panel.querySelector('[data-chord-groups]');
  const summary = panel.querySelector('[data-chord-summary]');
  const countEl = panel.querySelector('[data-chord-count]');
  const search = panel.querySelector('[data-chord-search]');
  const leftyInput = panel.querySelector('[data-chord-lefty]');
  const handedCopy = panel.querySelector('[data-lib-handed-copy]');
  const handedStrings = panel.querySelector('[data-lib-handed-strings]');
  const nextChordSlot = panel.querySelector('[data-next-chord-slot]');
  const goesWithSlot = panel.querySelector('[data-goes-with-slot]');
  const topSongSlot = panel.querySelector('[data-top-song-chords-slot]');
  const chordReviewSlot = panel.querySelector('[data-chord-review-slot]');
  const typeButtons = Array.from(panel.querySelectorAll('[data-chord-type-filter]'));
  const rootButtons = Array.from(panel.querySelectorAll('[data-chord-root-filter]'));
  const knownButtons = Array.from(panel.querySelectorAll('[data-chord-known-filter]'));
  const progressLine = panel.querySelector('[data-chord-progress-line]');
  const progressTrack = panel.querySelector('[data-chord-progress-track]');
  const progressFill = panel.querySelector('[data-chord-progress-fill]');
  const nextFiveSlot = panel.querySelector('[data-chord-next-five-slot]');
  const randomBtn = panel.querySelector('[data-chord-random]');
  const randomNote = panel.querySelector('[data-chord-random-note]');
  if (!holder || !summary || !countEl || !search || !leftyInput) return () => {};

  const cleanupChordPrint = bindChordPrint(panel);
  const modal = createChordPanelModal(view, { looseFallback: true });
  let openGoesWithChord = initialGoesWithChord();
  const state = { query: '', type: 'all', root: 'all', known: 'all' };
  let chordLibraryDisposed = false;
  let deferredStarted = false;
  let pendingUnlockSignature = null;
  let unlockRequestSeq = 0;
  let focusAppliedId = '';
  let lastRandomId = '';
  const unlockTimers = new Set();

  function syncLeftHandedUI() {
    const lefty = store.getLeftHanded();
    leftyInput.checked = lefty;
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
  }

  function syncControls() {
    syncLeftHandedUI();
    typeButtons.forEach((button) => {
      const active = button.dataset.chordTypeFilter === state.type;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    rootButtons.forEach((button) => {
      const active = button.dataset.chordRootFilter === state.root;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    knownButtons.forEach((button) => {
      const active = button.dataset.chordKnownFilter === state.known;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function currentMatches(knownSet = new Set(readSavedKnownChordIds())) {
    const tokens = searchTokens(state.query);
    const matches = CHORD_LIBRARY.filter((chord) => {
      if (state.type !== 'all' && chord.type !== state.type) return false;
      if (state.root !== 'all' && chord.root !== state.root) return false;
      if (state.known === 'known' && !knownSet.has(chord.id)) return false;
      if (state.known === 'unknown' && knownSet.has(chord.id)) return false;
      return tokens.length === 0 || chordMatchesQuery(chord, tokens);
    });
    if (!tokens.length) return matches;
    return matches
      .map((chord, index) => ({ chord, index, score: chordSearchScore(chord, tokens) }))
      .sort((a, b) => (a.score - b.score) || (a.index - b.index))
      .map((entry) => entry.chord);
  }

  function findChordRow(chordId) {
    if (!chordId) return null;
    return Array.from(holder.querySelectorAll('[data-chord-row]'))
      .find((row) => row.dataset.chordId === chordId) || null;
  }

  function setOpenGoesWithChord(chord) {
    if (!chord || !goesWithSlot) return;
    if (openGoesWithChord && openGoesWithChord.id === chord.id && goesWithSlot.querySelector('[data-goes-with]')) return;
    openGoesWithChord = chord;
    stopGoesWithPlayback('stopped');
    goesWithSlot.innerHTML = goesWithMarkup(chord.name, { surface: 'page' });
    hydrateGoesWithSongs(goesWithSlot);
  }

  const cleanupGoesWithPage = goesWithSlot
    ? bindGoesWith(goesWithSlot, {
        onOpenChord: (name, trigger) => {
          const chord = resolveGoesWithChord(name);
          if (!chord) return;
          modal.openPanel(chord.name, trigger);
          setOpenGoesWithChord(chord);
        }
      })
    : () => {};

  function applyHashFocus() {
    if (focusAppliedId) return;
    const focusId = chordFocusFromHash();
    if (!focusId) return;
    const chord = libraryChord(focusId)
      || CHORD_LIBRARY.find((item) => item.id === focusId || item.name === focusId)
      || null;
    const row = chord ? findChordRow(chord.id) : null;
    if (!row) return;
    focusAppliedId = chord.id;
    setOpenGoesWithChord(chord);
    holder.querySelectorAll('.is-focused').forEach((item) => item.classList.remove('is-focused'));
    row.classList.add('is-focused');
    row.scrollIntoView({ block: 'center' });
    try { row.focus({ preventScroll: true }); } catch { /* focus stays where it is */ }
  }

  function render() {
    if (chordLibraryDisposed || !panel.isConnected) return;
    syncControls();
    if (randomNote) {
      randomNote.hidden = true;
      randomNote.textContent = '';
    }
    const savedKnownIds = readSavedKnownChordIds();
    const progress = chordProgressState(savedKnownIds);
    renderChordProgress(progress);
    const chords = currentMatches(progress.knownSet);
    const shapes = chordShapeCount(chords);
    const hasFilter = Boolean(state.query.trim()) || state.type !== 'all' || state.root !== 'all' || state.known !== 'all';
    if (countEl) countEl.textContent = chordCountPhrase(chords, state);
    if (summary) {
      summary.textContent = hasFilter
        ? `Showing ${chords.length} of ${CHORD_LIBRARY_STATS.names} chords · ${shapes} ${shapes === 1 ? 'shape' : 'shapes'}`
        : `Showing all ${CHORD_LIBRARY_STATS.names} chords · ${CHORD_LIBRARY_STATS.shapes} shapes`;
    }
    if (!chords.length) {
      holder.innerHTML = '<p class="v487-empty-line" data-chord-empty="none" data-chord-empty-line role="status">No chords match these filters. Try a different search, type, root or progress filter.</p>';
      holder.dataset.chordCount = '0';
      holder.dataset.chordRenderState = 'ready';
      return;
    }
    holder.innerHTML = chords.map(chordRowMarkup).join('');
    holder.dataset.chordCount = String(chords.length);
    holder.dataset.chordRenderState = 'ready';
    if (focusAppliedId) {
      const row = findChordRow(focusAppliedId);
      if (row) row.classList.add('is-focused');
    }
  }

  function renderChordProgress(progress) {
    const value = progress || chordProgressState(readSavedKnownChordIds());
    if (progressLine) progressLine.textContent = `${value.knownCount} of ${value.total} chords known`;
    if (progressFill) progressFill.style.width = `${value.percent.toFixed(2)}%`;
    if (progressTrack) {
      progressTrack.setAttribute('aria-valuenow', String(value.knownCount));
      progressTrack.setAttribute('aria-valuemax', String(value.total));
      progressTrack.setAttribute('aria-valuetext', `${value.knownCount} of ${value.total} chords known`);
    }
    if (nextFiveSlot) nextFiveSlot.innerHTML = chordNextFiveStateMarkup(value);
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

  function ensureUnlockCounts() {
    if (chordLibraryDisposed || !panel.isConnected) return;
    const knownList = readActiveKnownChordList();
    const signature = knownUnlockSignature(knownList);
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
      });
    }).catch(() => {
      if (seq === unlockRequestSeq) pendingUnlockSignature = null;
    });
  }

  function startDeferredLoads() {
    if (deferredStarted || chordLibraryDisposed || !panel.isConnected) return;
    deferredStarted = true;
    loadSongCatalog().then(() => {
      if (chordLibraryDisposed || !panel.isConnected) return;
      renderTopSongChords();
    }).catch(() => {});
    ensureUnlockCounts();
    ensureChordReview();
  }

  function onSearch() {
    if (chordLibraryDisposed || !panel.isConnected) return;
    state.query = search.value || '';
    render();
  }

  function onTypeClick(event) {
    const id = event.currentTarget.dataset.chordTypeFilter;
    if (!TYPE_FILTERS.some((filter) => filter.id === id)) return;
    state.type = id;
    render();
  }

  function onRootClick(event) {
    const id = event.currentTarget.dataset.chordRootFilter;
    if (!ROOT_FILTERS.some((filter) => filter.id === id)) return;
    state.root = id;
    render();
  }

  function onKnownFilterClick(event) {
    const button = event.currentTarget;
    const id = button && button.dataset ? button.dataset.chordKnownFilter : '';
    if (!KNOWN_FILTERS.some((filter) => filter.id === id)) return;
    state.known = id;
    render();
  }

  function onNextFiveClick(event) {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    const button = target.closest('[data-chord-next-five-item]');
    if (!button || !nextFiveSlot || !nextFiveSlot.contains(button)) return;
    event.preventDefault();
    const chord = libraryChord(button.dataset.chordNextFiveId || '')
      || CHORD_LIBRARY.find((item) => item.name === button.dataset.chordNextFiveName)
      || null;
    if (chord) {
      setOpenGoesWithChord(chord);
      modal.openPanel(chord.name, button);
    }
  }

  function onLefty() {
    if (chordLibraryDisposed || !panel.isConnected) return;
    store.setLeftHanded(Boolean(leftyInput.checked));
    render();
    renderNextChord();
    if (chordReviewSlot && chordReviewApi && chordReviewSlot.querySelector('[data-chord-review-state="ready"]')) {
      renderChordReview();
    }
  }

  function onRowsClick(event) {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    const row = target.closest('[data-chord-row]');
    if (!row || !holder.contains(row)) return;
    event.preventDefault();
    const chord = libraryChord(row.dataset.chordId)
      || CHORD_LIBRARY.find((item) => item.name === row.dataset.chordName)
      || null;
    if (chord) {
      setOpenGoesWithChord(chord);
      modal.openPanel(chord.name, row);
    }
  }

  function onRandom() {
    const chords = currentMatches();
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
    setOpenGoesWithChord(chord);
    if (randomNote) {
      randomNote.hidden = true;
      randomNote.textContent = '';
    }
    const row = findChordRow(chord.id);
    if (!row) return;
    holder.querySelectorAll('.is-random-pick').forEach((item) => item.classList.remove('is-random-pick'));
    row.classList.add('is-random-pick');
    row.scrollIntoView({ block: 'center' });
    try { row.focus({ preventScroll: true }); } catch { /* focus stays where it is */ }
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
    ensureUnlockCounts();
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
    render();
    renderNextChord();
    if (chordReviewSlot && chordReviewApi && chordReviewSlot.querySelector('[data-chord-review-state="ready"]')) {
      renderChordReview();
    }
  }

  function resolveHearDiagram(group) {
    if (!group) return null;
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
  search.addEventListener('search', onSearch);
  typeButtons.forEach((button) => button.addEventListener('click', onTypeClick));
  rootButtons.forEach((button) => button.addEventListener('click', onRootClick));
  knownButtons.forEach((button) => button.addEventListener('click', onKnownFilterClick));
  if (nextFiveSlot) nextFiveSlot.addEventListener('click', onNextFiveClick);
  leftyInput.addEventListener('change', onLefty);
  if (randomBtn) randomBtn.addEventListener('click', onRandom);
  holder.addEventListener('click', onRowsClick);
  if (chordReviewSlot) chordReviewSlot.addEventListener('click', onChordReviewClick);
  const cleanupChordHear = bindChordHearControls(panel, { getDiagram: resolveHearDiagram });
  window.addEventListener('storage', onKnownStorage);
  window.addEventListener('storage', onTopSongsStorage);
  window.addEventListener('storage', onReviewStorage);
  window.addEventListener('loud:known-chords', onKnownChange);
  window.addEventListener('loud:left-handed', onHandedChange);
  render();
  applyHashFocus();
  startDeferredLoads();
  return () => {
    chordLibraryDisposed = true;
    unlockRequestSeq += 1;
    for (const timer of unlockTimers) window.clearTimeout(timer);
    unlockTimers.clear();
    cleanupChordHear();
    stopHearChord();
    stopSlowChord();
    stopGoesWithPlayback('stopped');
    cleanupGoesWithPage();
    modal.closePanel(false);
    search.removeEventListener('input', onSearch);
    search.removeEventListener('search', onSearch);
    typeButtons.forEach((button) => button.removeEventListener('click', onTypeClick));
    rootButtons.forEach((button) => button.removeEventListener('click', onRootClick));
    knownButtons.forEach((button) => button.removeEventListener('click', onKnownFilterClick));
    if (nextFiveSlot) nextFiveSlot.removeEventListener('click', onNextFiveClick);
    leftyInput.removeEventListener('change', onLefty);
    if (randomBtn) randomBtn.removeEventListener('click', onRandom);
    holder.removeEventListener('click', onRowsClick);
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
      leftHanded: store.getLeftHanded(),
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
