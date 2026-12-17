// Sing tab: safe pitch check, easy range test, warmups, clean lessons,
// a safe false-cord scream lesson, and voice care. No lyrics: notes and vowels only.

import {
  ensureMicIntro,
  startMic,
  micErrorMessage,
  bufferRms,
  micLevelPercent
} from '../mic.js';
import { detectPitch, frequencyToNote } from '../tuner-engine.js';
import {
  PITCH_CHECK_NOTES,
  RANGE_NOTES,
  WARMUPS,
  CLEAN_LESSONS,
  SCREAM_STEPS,
  SCREAM_STOP_RULE,
  VOICE_CARE,
  SCROLLER_EXERCISES,
  SINGING_TIPS,
  RANGE_PICK_NOTES,
  centsBetween,
  formatTime,
  rangeDirectionLabel,
  rangeSummary,
  rangeWords,
  sortedNotes
} from '../sing-engine.js';
import { getSavedRange, saveRange, mountSingLab } from '../sing-lab.js';
import { esc, topbar } from '../ui.js';
import { icon } from '../icons.js';
import { playStep, playSuccess } from '../sound.js';
import { getExtras, recordCleanNote, recordScreamTry, recordSingPractice } from '../extras.js';

const IN_TUNE_CENTS = 45;
const CLOSE_CENTS = 85;
const HOLD_MS = 650;
const SILENCE_GRACE_MS = 420;
const PITCH_OPTIONS = { minFreq: 65, maxFreq: 800, minRms: 0.006 };
const SCROLLER_STAGE_W = 360;
const SCROLLER_STAGE_H = 220;
const SCROLLER_PLAYHEAD_X = 80;
const SCROLLER_MIN_MIDI = 53;
const SCROLLER_MAX_MIDI = 62;
const SCROLLER_TOP = 18;
const SCROLLER_BOTTOM = 18;
const SCROLLER_BAR_H = 26;
const SCROLLER_COUNTDOWN_MS = 3000;
const SCROLLER_TRAIL_SEC = 1.4;
const RESULT_LABELS = {
  matched: 'Matched',
  close: 'Close',
  'not-yet': 'Try again',
  'not-tried': 'Not tried'
};

function warmupGuideMarkup(w) {
  const guide = Array.isArray(w.guide) && w.guide.length ? w.guide : [];
  const first = guide[0] || { y: 0.5, label: 'Guide' };
  return `
      <div class="sing-warmup-guide" data-warmup-guide aria-hidden="true">
        <svg viewBox="0 0 300 64" preserveAspectRatio="none" aria-hidden="true">
          <line x1="6" y1="32" x2="294" y2="32" class="sing-guide-mid"></line>
          <path class="sing-guide-path" d="M6 ${(8 + first.y * 48).toFixed(1)} L294 ${(8 + first.y * 48).toFixed(1)}"></path>
          <circle class="sing-guide-dot" data-warmup-dot cx="6" cy="${(8 + first.y * 48).toFixed(1)}" r="5.5"></circle>
        </svg>
        <span class="sing-guide-label" data-warmup-guide-label>${esc(first.label || 'Guide')}</span>
      </div>`;
}

function warmupMarkup() {
  return WARMUPS.map((w) => `
    <article class="sing-warmup" data-warmup="${esc(w.id)}" data-state="idle" data-seconds="${w.seconds}">
      <div class="sing-warmup-head">
        <div>
          <p class="eyebrow">${esc(w.tag)}</p>
          <h3>${esc(w.title)}</h3>
        </div>
        <span class="sing-warmup-time" data-warmup-time aria-label="Time left">${formatTime(w.seconds)}</span>
      </div>
      <p class="sing-warmup-intro">${esc(w.intro)}</p>
      ${warmupGuideMarkup(w)}
      <ol class="sing-warmup-cues">
        ${w.cues.map((cue, index) => `
          <li data-warmup-cue="${index}">
            <span class="sing-cue-num" aria-hidden="true">${index + 1}</span>
            <p>${esc(cue.text)}</p>
          </li>`).join('')}
      </ol>
      <div class="sing-warmup-progress" role="progressbar" aria-label="${esc(w.title)} progress" aria-valuemin="0" aria-valuemax="${w.seconds}" aria-valuenow="0">
        <span data-warmup-bar style="width:0%"></span>
      </div>
      <div class="sing-warmup-live">
        <span class="sing-live-dot" aria-hidden="true"></span>
        <span data-warmup-heard>Mic off</span>
        <div class="sing-level" aria-hidden="true"><span data-warmup-level></span></div>
      </div>
      <p class="sing-warmup-status" data-warmup-status role="status" aria-live="polite">Not started.</p>
      <button type="button" class="btn btn-secondary btn-block" data-warmup-toggle data-start-label="${esc(w.startLabel)}">${esc(w.startLabel)}</button>
    </article>`).join('');
}

function cleanLessonsMarkup() {
  return CLEAN_LESSONS.map((lesson, index) => `
    <article class="sing-lesson">
      <div class="sing-lesson-head">
        <span class="sing-lesson-num" aria-hidden="true">${index + 1}</span>
        <div>
          <p class="eyebrow">${esc(lesson.kicker)}</p>
          <h3>${esc(lesson.title)}</h3>
        </div>
      </div>
      <p class="sing-lesson-summary">${esc(lesson.summary)}</p>
      <ol class="sing-lesson-steps">
        ${lesson.steps.map((step) => `<li>${esc(step)}</li>`).join('')}
      </ol>
    </article>`).join('');
}

function screamStepsMarkup() {
  return SCREAM_STEPS.map((step) => `
    <li class="sing-scream-step">
      <span class="sing-scream-num" aria-hidden="true">${step.n}</span>
      <div>
        <h3>${esc(step.title)}</h3>
        <p>${esc(step.text)}</p>
      </div>
    </li>`).join('');
}

function scrollerExercisesMarkup() {
  return SCROLLER_EXERCISES.map((exercise, index) => `
    <button type="button" class="sing-scroller-ex-btn${index === 0 ? ' is-active' : ''}" data-scroller-exercise="${index}" aria-pressed="${index === 0 ? 'true' : 'false'}">
      <strong>${esc(exercise.title)}</strong>
      <small>Sing "${esc(exercise.vowel)}" · ${exercise.notes.length} notes</small>
    </button>`).join('');
}

function singingTipsMarkup() {
  return SINGING_TIPS.map((tip, index) => `
    <article class="sing-tip-card">
      <span class="sing-tip-num" aria-hidden="true">${index + 1}</span>
      <div>
        <h3>${esc(tip.title)}</h3>
        <p>${esc(tip.text)}</p>
      </div>
    </article>`).join('');
}

function singMarkup() {
  const screamTried = getExtras().screamTried;
  return `
    ${topbar('Voice first')}
    <header class="page-head sing-head">
      <p class="eyebrow">Your voice</p>
      <h1 class="page-title">Sing</h1>
      <p class="page-lede">Sing rock and metal with breath and control. Never push through pain.</p>
    </header>

    <details class="songs-help sing-help" data-sing-help>
      <summary>
        <span class="songs-help-title">${icon('info')} Help: pitch, warmups and your voice</span>
        <span class="songs-help-chev" aria-hidden="true">${icon('arrowRight')}</span>
      </summary>
      <div class="songs-help-body">
        <dl>
          <div><dt>Pitch check</dt><dd>Hear the note, then sing a soft "ah" on it. Allow the mic if you want. If the mic does not work, tap the fallback button.</dd></div>
          <div><dt>Warmups and games</dt><dd>Keep every sound soft and easy. Stop at any pain, tickle or tired voice.</dd></div>
          <div><dt>No mic?</dt><dd>Use the fallback buttons and follow by ear. You can still practice and log your try.</dd></div>
          <div><dt>Safe scream</dt><dd>A quiet fry sound only. Never push a throat scream. If it hurts, stop and rest.</dd></div>
        </dl>
      </div>
    </details>

    <div class="sing-safety-strip" role="note">
      <span class="sing-safety-mark" aria-hidden="true">!</span>
      <p><strong>Safety first.</strong> Stop at any pain, tickle or loss of voice. Rest your voice for the day.</p>
    </div>

    <nav class="sing-jumps" aria-label="Sing sections">
      <button type="button" class="sing-jump" data-sing-jump="sing-scroller">Scroller</button>
      <button type="button" class="sing-jump" data-sing-jump="sing-along">Sing-along</button>
      <button type="button" class="sing-jump" data-sing-jump="sing-pitch">Pitch check</button>
      <button type="button" class="sing-jump" data-sing-jump="sing-range">Range finder</button>
      <button type="button" class="sing-jump" data-sing-jump="sing-warmups">Warmups</button>
      <button type="button" class="sing-jump" data-sing-jump="sing-breath">Breath</button>
      <button type="button" class="sing-jump" data-sing-jump="sing-games">Pitch games</button>
      <button type="button" class="sing-jump" data-sing-jump="sing-hit">Can you hit it?</button>
      <button type="button" class="sing-jump" data-sing-jump="sing-throat">Throat check</button>
      <button type="button" class="sing-jump" data-sing-jump="sing-scream-path">Safe scream steps</button>
      <button type="button" class="sing-jump" data-sing-jump="sing-lessons">Clean singing</button>
      <button type="button" class="sing-jump" data-sing-jump="sing-scream">Safe scream lesson</button>
      <button type="button" class="sing-jump" data-sing-jump="sing-care">Voice care</button>
      <button type="button" class="sing-jump" data-sing-jump="sing-tips">Sing tips</button>
    </nav>

    <div data-sing-lab="throat"></div>

    <section id="sing-scroller" class="sheet sing-section sing-scroller-section" aria-labelledby="sing-scroller-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Sing scroller</p>
          <h2 id="sing-scroller-title">Follow the moving notes</h2>
        </div>
        <span class="sing-count" data-scroller-count>3 notes</span>
      </div>
      <p class="sing-lede">Pick a short melody. Sing the vowel on each bar. Watch your voice line meet the bar and hold it there. Keep it soft and easy.</p>

      <div class="sing-scroller-picker" role="group" aria-label="Scroller exercises" data-scroller-exercises>
        ${scrollerExercisesMarkup()}
      </div>

      <div class="sing-scroller-speed" role="group" aria-label="Scroller speed">
        <span class="sing-scroller-speed-label">Speed</span>
        <button type="button" class="sing-speed-btn" data-scroller-speed="0.5" aria-pressed="false">0.5x</button>
        <button type="button" class="sing-speed-btn is-active" data-scroller-speed="1" aria-pressed="true">1x</button>
      </div>

      <div class="sing-scroller-panel" data-scroller-panel data-state="idle">
        <div class="sing-scroller-top">
          <div>
            <p class="sing-step-label" data-scroller-step>Exercise 1 of 3</p>
            <strong class="sing-scroller-title" data-scroller-title>Hold three notes</strong>
          </div>
          <div class="sing-scroller-vowel">
            <span>Sing</span>
            <strong data-scroller-vowel>"ah"</strong>
          </div>
        </div>

        <div class="sing-scroller-stage-wrap">
          <svg class="sing-scroller-stage" data-scroller-stage viewBox="0 0 ${SCROLLER_STAGE_W} ${SCROLLER_STAGE_H}" role="img" aria-label="Scrolling singing notes"></svg>
          <div class="sing-scroller-countdown" data-scroller-countdown hidden aria-live="assertive">
            <span data-scroller-count-num>3</span>
            <small>Get ready</small>
          </div>
        </div>

        <div class="sing-scroller-live">
          <span class="sing-live-dot" aria-hidden="true"></span>
          <span data-scroller-heard>Mic off</span>
          <span class="sing-scroller-cue" data-scroller-cue>Hold each note</span>
        </div>

        <p class="sing-status" data-scroller-status role="status" aria-live="polite">Tap Start scroller. Allow the mic when asked.</p>

        <div class="sing-controls">
          <button type="button" class="btn btn-primary" data-scroller-toggle>Start scroller</button>
          <button type="button" class="btn btn-secondary" data-scroller-hear>${icon('wave')} <span data-scroller-hear-label>Hear first note</span></button>
        </div>
        <div class="sing-controls sing-controls-sub">
          <button type="button" class="btn btn-ghost btn-block" data-scroller-fallback>Mic not working? Follow without scoring</button>
        </div>
      </div>

      <div class="sing-result-card sing-scroller-result" data-scroller-result hidden>
        <div class="sing-result-head">
          <span class="tag tag-yellow">Scroller result</span>
          <strong data-scroller-score>0%</strong>
        </div>
        <p class="sing-scroller-stars" data-scroller-stars aria-label="0 stars">☆☆☆</p>
        <p class="sing-result-title" data-scroller-result-title></p>
        <div class="sing-scroller-note-results" data-scroller-note-results></div>
        <button type="button" class="btn btn-secondary btn-block" data-scroller-again>Try again</button>
      </div>
    </section>

    <div data-sing-lab="sing-along"></div>

    <section id="sing-care" class="sheet sing-care-card" aria-labelledby="sing-care-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Voice care</p>
          <h2 id="sing-care-title">Look after your voice</h2>
        </div>
        <span class="tag tag-solid">Safety first</span>
      </div>
      <ul class="sing-care-list">
        ${VOICE_CARE.map((item) => `<li><span class="sing-care-dot" aria-hidden="true"></span><span>${esc(item)}</span></li>`).join('')}
      </ul>
      <p class="sing-stop-line"><strong>Hard rule:</strong> ${esc(SCREAM_STOP_RULE)}</p>
    </section>

    <section id="sing-tips" class="sheet sing-section" aria-labelledby="sing-tips-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Sing tips</p>
          <h2 id="sing-tips-title">More singing tips</h2>
        </div>
        <span class="sing-count">${SINGING_TIPS.length} tips</span>
      </div>
      <p class="sing-lede">Short tips for rock and metal singing. Keep everything soft and easy. Stop if anything hurts.</p>
      <div class="sing-tips-list">
        ${singingTipsMarkup()}
      </div>
    </section>

    <section id="sing-pitch" class="sheet sing-section" aria-labelledby="sing-pitch-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">1 · Pitch check</p>
          <h2 id="sing-pitch-title">Sing five easy notes</h2>
        </div>
        <span class="sing-count" data-pitch-count>0 / 5</span>
      </div>
      <p class="sing-lede">Hear the note, then sing "ah" softly on it. Watch the bar: left is flat, right is sharp.</p>

      <div class="sing-panel" data-pitch-panel data-state="idle">
        <div class="sing-target-row">
          <div class="sing-target-block">
            <p class="sing-step-label" data-pitch-step>Note 1 of 5</p>
            <div class="sing-target-note" data-pitch-target aria-label="Target note C3">C3</div>
            <p class="sing-vowel">Sing "ah" softly</p>
          </div>
          <div class="sing-live-now">
            <span class="sing-live-label">Heard</span>
            <strong data-pitch-heard-note>—</strong>
            <small data-pitch-heard-detail>waiting for "ah"</small>
          </div>
        </div>

        <div class="sing-meter" data-pitch-meter data-tone="off" role="img" aria-label="Pitch bar. Left is flat, right is sharp.">
          <div class="sing-meter-track">
            <span class="sing-meter-mid" aria-hidden="true"></span>
            <span class="sing-meter-needle" data-pitch-needle aria-hidden="true"></span>
          </div>
          <div class="sing-meter-scale"><span>Flat</span><span>Target</span><span>Sharp</span></div>
        </div>

        <p class="sing-status" data-pitch-status role="status" aria-live="polite">Tap Start check. Allow the mic when asked.</p>

        <div class="sing-controls">
          <button type="button" class="btn btn-secondary" data-pitch-hear>${icon('wave')} <span data-pitch-hear-label>Hear C3</span></button>
          <button type="button" class="btn btn-primary" data-pitch-toggle>Start check</button>
        </div>
        <div class="sing-controls sing-controls-sub">
          <button type="button" class="btn btn-ghost btn-block" data-pitch-next hidden>Skip note</button>
        </div>
        <div class="sing-controls sing-controls-sub">
          <button type="button" class="btn btn-ghost btn-block" data-pitch-fallback>Mic not working? Use fallback</button>
        </div>
      </div>

      <div class="sing-result-card" data-pitch-result hidden>
        <div class="sing-result-head">
          <span class="tag tag-yellow">Pitch result</span>
          <strong data-pitch-score>0 of 5 matched</strong>
        </div>
        <p class="sing-result-title" data-pitch-result-title></p>
        <ul class="sing-result-list" data-pitch-result-list></ul>
        <button type="button" class="btn btn-secondary btn-block" data-pitch-again>Try again</button>
      </div>
    </section>

    <section id="sing-range" class="sheet sing-section" aria-labelledby="sing-range-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">2 · Voice range</p>
          <h2 id="sing-range-title">Find your easy range</h2>
        </div>
        <span class="sing-count" data-range-count>0 / ${RANGE_NOTES.length}</span>
      </div>
      <p class="sing-lede">Sing a few soft "ah" notes. Go up, then back down. If a note feels tight or too high, tap Skip note. Never strain.</p>

      <div class="sing-panel" data-range-panel data-state="idle">
        <div class="sing-target-row">
          <div class="sing-target-block">
            <p class="sing-step-label" data-range-dir>Start easy · Note 1 of ${RANGE_NOTES.length}</p>
            <div class="sing-target-note" data-range-target aria-label="Target note G3">G3</div>
            <p class="sing-vowel">Sing "ah" softly</p>
          </div>
          <div class="sing-live-now">
            <span class="sing-live-label">Heard</span>
            <strong data-range-heard-note>—</strong>
            <small data-range-heard-detail>waiting for "ah"</small>
          </div>
        </div>

        <div class="sing-meter" data-range-meter data-tone="off" role="img" aria-label="Pitch bar. Left is flat, right is sharp.">
          <div class="sing-meter-track">
            <span class="sing-meter-mid" aria-hidden="true"></span>
            <span class="sing-meter-needle" data-range-needle aria-hidden="true"></span>
          </div>
          <div class="sing-meter-scale"><span>Flat</span><span>Target</span><span>Sharp</span></div>
        </div>

        <p class="sing-status" data-range-status role="status" aria-live="polite">Tap Start test. Skip any note that feels tight.</p>

        <div class="sing-controls">
          <button type="button" class="btn btn-secondary" data-range-hear>${icon('wave')} <span data-range-hear-label>Hear G3</span></button>
          <button type="button" class="btn btn-primary" data-range-toggle>Start test</button>
        </div>
        <div class="sing-controls sing-controls-sub">
          <button type="button" class="btn btn-ghost btn-block" data-range-next hidden>Skip note</button>
        </div>
      </div>

      <div class="sing-result-card sing-range-card" data-range-result hidden>
        <div class="sing-result-head">
          <span class="tag tag-yellow">Your easy range</span>
          <strong>Soft and easy only</strong>
        </div>
        <p class="sing-range-summary" data-range-summary></p>
        <div class="sing-note-chips" data-range-notes></div>
        <p class="sing-range-detail" data-range-detail></p>
        <button type="button" class="btn btn-secondary btn-block" data-range-again>Test again</button>
      </div>

      <div class="sing-saved-range" data-saved-range>
        <div class="sing-saved-range-head">
          <div>
            <p class="eyebrow">Saved range</p>
            <h3>Your comfortable notes</h3>
          </div>
          <span class="sing-count" data-saved-range-count>Not saved</span>
        </div>
        <p class="sing-saved-range-words" data-saved-range-words>No saved range yet. Finish the test or pick your notes by hand.</p>
        <button type="button" class="btn btn-secondary btn-block" data-range-save hidden>Save my range</button>
        <button type="button" class="btn btn-ghost btn-block" data-range-fallback aria-expanded="false">Mic not working? Pick my range by hand</button>
        <div class="sing-range-manual" data-range-manual hidden>
          <p class="sing-range-manual-tip">Pick only notes that feel easy. Do not pick a note that hurts or feels tight.</p>
          <div class="sing-range-picks">
            <label>Lowest easy note
              <select data-range-manual-low>${RANGE_PICK_NOTES.map((note) => `<option value="${note}"${note === 'C3' ? ' selected' : ''}>${note}</option>`).join('')}</select>
            </label>
            <label>Highest easy note
              <select data-range-manual-high>${RANGE_PICK_NOTES.map((note) => `<option value="${note}"${note === 'C4' ? ' selected' : ''}>${note}</option>`).join('')}</select>
            </label>
          </div>
          <button type="button" class="btn btn-ghost btn-block" data-range-save-manual>Save picked range</button>
        </div>
      </div>
    </section>

    <div data-sing-lab="hit-it"></div>

    <section id="sing-warmups" class="sheet sing-section" aria-labelledby="sing-warmups-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">3 · Warmups</p>
          <h2 id="sing-warmups-title">Short guided warmups</h2>
        </div>
        <span class="sing-count">${WARMUPS.length} short warmups</span>
      </div>
      <p class="sing-lede">Follow the moving dot and keep everything soft. Each warmup has a start button, a guide, a timer and a stop button. The mic listens if it can. Tap Stop any time.</p>
      <p class="sing-stop-line sing-stop-line-small"><strong>Stop rule:</strong> ${esc(SCREAM_STOP_RULE)}</p>
      <div class="sing-warmup-list">
        ${warmupMarkup()}
      </div>
    </section>

    <div data-sing-lab="breath"></div>
    <div data-sing-lab="games"></div>

    <section id="sing-lessons" class="sheet sing-section" aria-labelledby="sing-lessons-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">4 · Clean singing</p>
          <h2 id="sing-lessons-title">Sing strong without hurting</h2>
        </div>
        <span class="sing-count">5 lessons</span>
      </div>
      <p class="sing-lede">The Corey Taylor sound comes from breath, support and a relaxed throat. Copying a scream tone with your throat hurts. Learn the safe way instead.</p>
      <div class="sing-lesson-list">
        ${cleanLessonsMarkup()}
      </div>
    </section>

    <div data-sing-lab="scream-path"></div>

    <section id="sing-scream" class="sheet sing-section sing-scream-card" aria-labelledby="sing-scream-title">
      <div class="sing-warning sing-warning-top" role="alert">
        <span class="sing-warning-mark" aria-hidden="true">!</span>
        <div>
          <strong>READ THIS FIRST</strong>
          <p>Never do a throat scream. If anything hurts, tickles or your voice disappears, stop and rest for the day.</p>
        </div>
      </div>

      <div class="section-head">
        <div>
          <p class="eyebrow">5 · Safe scream lesson</p>
          <h2 id="sing-scream-title">Fry scream: quiet and relaxed</h2>
        </div>
        <span class="tag sing-danger-tag">Quiet only</span>
      </div>
      <p class="sing-lede">A throat scream hurts and can damage your voice. A fry scream or false-cord scream is quiet and relaxed. It should never hurt.</p>

      <div class="sing-compare">
        <div class="sing-compare-card sing-compare-bad">
          <p class="eyebrow">Do not do this</p>
          <h3>Throat scream</h3>
          <p>You push hard air through a squeezed throat. It feels sore or scratchy. It can hurt your voice.</p>
        </div>
        <div class="sing-compare-card sing-compare-good">
          <p class="eyebrow">Safe and quiet</p>
          <h3>Fry / false-cord scream</h3>
          <p>It sounds like a slow creak or a quiet rattle. Your throat stays relaxed. If it hurts, stop.</p>
        </div>
      </div>

      <ol class="sing-scream-steps">
        ${screamStepsMarkup()}
      </ol>

      <div class="sing-stop-box" role="alert">
        <p class="eyebrow">Hard stop rule</p>
        <p class="sing-stop-rule">${esc(SCREAM_STOP_RULE)}</p>
        <p class="sing-stop-sub">Do not try this with a sore throat, a cold or a tired voice.</p>
      </div>

      <div class="sing-scream-try">
        <button type="button" class="btn ${screamTried ? 'btn-done' : 'btn-secondary'} btn-block" data-scream-tried aria-pressed="${screamTried ? 'true' : 'false'}">${screamTried ? `${icon('check')} Safe fry try logged` : 'I tried a quiet fry squeak'}</button>
        <p class="fineprint">Only tap this if it felt quiet and easy. It is not a test. Stop at any pain.</p>
      </div>
    </section>`;
}

export function renderSing(view) {
  view.innerHTML = singMarkup();

  let disposed = false;
  let mic = null;
  let activeKind = null;
  let audioLoopId = 0;
  let warmupTimerId = 0;
  let micRequestSeq = 0;
  let ignorePitchUntil = 0;
  let toneCtx = null;
  let toneOsc = null;
  let toneGain = null;
  let toneStopTimer = 0;
  let toneHintTimer = 0;

  const warmupDom = new Map();

  function newNoteState(kind) {
    return {
      kind,
      notes: kind === 'pitch' ? PITCH_CHECK_NOTES : RANGE_NOTES,
      index: 0,
      results: [],
      phase: 'idle',
      bestAbs: Infinity,
      bestCents: 0,
      smoothCents: 0,
      hasCents: false,
      holdSince: 0,
      lastHeardAt: 0,
      heardShown: false,
      advanceTimer: 0
    };
  }

  const pitch = newNoteState('pitch');
  const range = newNoteState('range');
  const warmup = {
    activeId: null,
    total: 0,
    startedAt: 0,
    elapsed: 0,
    remaining: 0
  };

  const pitchEls = {
    panel: view.querySelector('[data-pitch-panel]'),
    count: view.querySelector('[data-pitch-count]'),
    step: view.querySelector('[data-pitch-step]'),
    target: view.querySelector('[data-pitch-target]'),
    heardNote: view.querySelector('[data-pitch-heard-note]'),
    heardDetail: view.querySelector('[data-pitch-heard-detail]'),
    meter: view.querySelector('[data-pitch-meter]'),
    status: view.querySelector('[data-pitch-status]'),
    hearBtn: view.querySelector('[data-pitch-hear]'),
    hearLabel: view.querySelector('[data-pitch-hear-label]'),
    toggle: view.querySelector('[data-pitch-toggle]'),
    next: view.querySelector('[data-pitch-next]'),
    fallback: view.querySelector('[data-pitch-fallback]'),
    result: view.querySelector('[data-pitch-result]'),
    score: view.querySelector('[data-pitch-score]'),
    resultTitle: view.querySelector('[data-pitch-result-title]'),
    resultList: view.querySelector('[data-pitch-result-list]'),
    again: view.querySelector('[data-pitch-again]')
  };

  const rangeEls = {
    panel: view.querySelector('[data-range-panel]'),
    count: view.querySelector('[data-range-count]'),
    dir: view.querySelector('[data-range-dir]'),
    target: view.querySelector('[data-range-target]'),
    heardNote: view.querySelector('[data-range-heard-note]'),
    heardDetail: view.querySelector('[data-range-heard-detail]'),
    meter: view.querySelector('[data-range-meter]'),
    status: view.querySelector('[data-range-status]'),
    hearBtn: view.querySelector('[data-range-hear]'),
    hearLabel: view.querySelector('[data-range-hear-label]'),
    toggle: view.querySelector('[data-range-toggle]'),
    next: view.querySelector('[data-range-next]'),
    result: view.querySelector('[data-range-result]'),
    summary: view.querySelector('[data-range-summary]'),
    notes: view.querySelector('[data-range-notes]'),
    detail: view.querySelector('[data-range-detail]'),
    again: view.querySelector('[data-range-again]'),
    savedCount: view.querySelector('[data-saved-range-count]'),
    savedWords: view.querySelector('[data-saved-range-words]'),
    saveBtn: view.querySelector('[data-range-save]'),
    manualLow: view.querySelector('[data-range-manual-low]'),
    manualHigh: view.querySelector('[data-range-manual-high]'),
    manualBtn: view.querySelector('[data-range-save-manual]'),
    fallbackBtn: view.querySelector('[data-range-fallback]'),
    manual: view.querySelector('[data-range-manual]')
  };
  let pendingRange = null;
  let lab = null;

  const scroller = {
    exerciseIndex: 0,
    speed: 1,
    phase: 'idle',
    retry: false,
    fallback: false,
    countdownStart: 0,
    startedAt: 0,
    elapsed: 0,
    lastAudioAt: 0,
    lastHeardAt: 0,
    inTuneMs: 0,
    voicedMs: 0,
    noteHits: [],
    samples: [],
    currentInTune: false,
    lastActiveIndex: -1,
    timeline: null,
    raf: 0,
    result: null
  };

  const scrollerEls = {
    section: view.querySelector('#sing-scroller'),
    count: view.querySelector('[data-scroller-count]'),
    exercises: [...view.querySelectorAll('[data-scroller-exercise]')],
    speeds: [...view.querySelectorAll('[data-scroller-speed]')],
    panel: view.querySelector('[data-scroller-panel]'),
    step: view.querySelector('[data-scroller-step]'),
    title: view.querySelector('[data-scroller-title]'),
    vowel: view.querySelector('[data-scroller-vowel]'),
    stage: view.querySelector('[data-scroller-stage]'),
    countdown: view.querySelector('[data-scroller-countdown]'),
    countNum: view.querySelector('[data-scroller-count-num]'),
    heard: view.querySelector('[data-scroller-heard]'),
    cue: view.querySelector('[data-scroller-cue]'),
    status: view.querySelector('[data-scroller-status]'),
    toggle: view.querySelector('[data-scroller-toggle]'),
    hearBtn: view.querySelector('[data-scroller-hear]'),
    hearLabel: view.querySelector('[data-scroller-hear-label]'),
    fallbackBtn: view.querySelector('[data-scroller-fallback]'),
    result: view.querySelector('[data-scroller-result]'),
    score: view.querySelector('[data-scroller-score]'),
    stars: view.querySelector('[data-scroller-stars]'),
    resultTitle: view.querySelector('[data-scroller-result-title]'),
    noteResults: view.querySelector('[data-scroller-note-results]'),
    again: view.querySelector('[data-scroller-again]')
  };
  let scrollerNoteEls = [];

  view.querySelectorAll('[data-warmup]').forEach((card) => {
    const id = card.dataset.warmup;
    const def = WARMUPS.find((item) => item.id === id);
    if (!def) return;
    warmupDom.set(id, {
      card,
      def,
      time: card.querySelector('[data-warmup-time]'),
      bar: card.querySelector('[data-warmup-bar]'),
      progress: card.querySelector('.sing-warmup-progress'),
      cues: [...card.querySelectorAll('[data-warmup-cue]')],
      heard: card.querySelector('[data-warmup-heard]'),
      level: card.querySelector('[data-warmup-level]'),
      status: card.querySelector('[data-warmup-status]'),
      toggle: card.querySelector('[data-warmup-toggle]'),
      dot: card.querySelector('[data-warmup-dot]'),
      guidePath: card.querySelector('.sing-guide-path'),
      guideLabel: card.querySelector('[data-warmup-guide-label]')
    });
  });

  lab = mountSingLab(view, { stopMain: stopMainForLab });

  function setText(el, text) {
    if (el && el.textContent !== text) el.textContent = text;
  }

  function getState(kind) {
    return kind === 'pitch' ? pitch : range;
  }

  function elsFor(kind) {
    return kind === 'pitch' ? pitchEls : rangeEls;
  }

  function paintState(kind, message = '') {
    if (kind === 'pitch') paintPitchState(message);
    else paintRangeState(message);
  }

  function paintSingMeter(meter, cents, active) {
    if (!meter) return;
    const clamped = Math.max(-150, Math.min(150, Number(cents) || 0));
    const position = active ? 50 + (clamped / 150) * 44 : 50;
    meter.style.setProperty('--sing-needle', `${position.toFixed(2)}%`);
    if (!active) meter.dataset.tone = 'off';
    else if (Math.abs(clamped) <= IN_TUNE_CENTS) meter.dataset.tone = 'tune';
    else meter.dataset.tone = clamped < 0 ? 'flat' : 'sharp';
  }

  function resetNoteAttempt(state) {
    state.bestAbs = Infinity;
    state.bestCents = 0;
    state.smoothCents = 0;
    state.hasCents = false;
    state.holdSince = 0;
    state.lastHeardAt = 0;
    state.heardShown = false;
  }

  function renderNote(kind) {
    const state = getState(kind);
    const note = state.notes[state.index];
    const els = elsFor(kind);
    if (!note) return;
    setText(els.target, note.note);
    els.target.setAttribute('aria-label', `Target note ${note.note}`);
    setText(els.heardNote, '—');
    setText(els.heardDetail, 'waiting for "ah"');
    paintSingMeter(els.meter, 0, false);
  }

  function paintPitchState(message = '') {
    const phase = pitch.phase;
    const note = pitch.notes[pitch.index] || pitch.notes[0];
    const matched = pitch.results.filter((r) => r && r.status === 'matched').length;
    pitchEls.panel.dataset.state = phase;
    setText(pitchEls.target, note.note);
    pitchEls.target.setAttribute('aria-label', `Target note ${note.note}`);
    setText(pitchEls.step, `Note ${pitch.index + 1} of ${pitch.notes.length}`);
    setText(pitchEls.count, `${matched} / ${pitch.notes.length}`);
    setText(pitchEls.hearLabel, `Hear ${note.note}`);
    const locked = phase === 'starting' || phase === 'matched';
    pitchEls.toggle.disabled = locked;
    pitchEls.next.disabled = locked;
    pitchEls.toggle.textContent = phase === 'idle' ? 'Start check'
      : phase === 'starting' ? 'Starting...'
      : phase === 'listening' ? 'Stop mic'
      : phase === 'matched' ? 'Matched!'
      : phase === 'paused' ? 'Resume check'
      : 'Start again';
    const showNext = phase === 'listening' || phase === 'paused';
    pitchEls.next.hidden = !showNext;
    pitchEls.next.textContent = pitch.index === pitch.notes.length - 1 ? 'Finish check' : 'Skip note';
    if (message) setText(pitchEls.status, message);
    else if (phase === 'idle') setText(pitchEls.status, 'Tap Start check. Allow the mic when asked.');
    else if (phase === 'starting') setText(pitchEls.status, 'Starting the mic... Tap Allow when your phone asks.');
    else if (phase === 'listening') setText(pitchEls.status, 'Listening. Sing "ah" softly. Hold it steady for a moment.');
    else if (phase === 'paused') setText(pitchEls.status, 'Paused. Tap Resume check to keep going.');
    else if (phase === 'complete') setText(pitchEls.status, 'Check complete. Read your result below.');
  }

  function paintRangeState(message = '') {
    const phase = range.phase;
    const note = range.notes[range.index] || range.notes[0];
    const matched = range.results.filter((r) => r && r.status === 'matched').length;
    rangeEls.panel.dataset.state = phase;
    setText(rangeEls.target, note.note);
    rangeEls.target.setAttribute('aria-label', `Target note ${note.note}`);
    setText(rangeEls.dir, `${rangeDirectionLabel(note.dir)} · Note ${range.index + 1} of ${range.notes.length}`);
    setText(rangeEls.count, `${matched} / ${range.notes.length}`);
    setText(rangeEls.hearLabel, `Hear ${note.note}`);
    const locked = phase === 'starting' || phase === 'matched';
    rangeEls.toggle.disabled = locked;
    rangeEls.next.disabled = locked;
    rangeEls.toggle.textContent = phase === 'idle' ? 'Start test'
      : phase === 'starting' ? 'Starting...'
      : phase === 'listening' ? 'Stop mic'
      : phase === 'matched' ? 'Matched!'
      : phase === 'paused' ? 'Resume test'
      : 'Start again';
    const showNext = phase === 'listening' || phase === 'paused';
    rangeEls.next.hidden = !showNext;
    rangeEls.next.textContent = range.index === range.notes.length - 1 ? 'Finish test' : 'Skip note';
    if (message) setText(rangeEls.status, message);
    else if (phase === 'idle') setText(rangeEls.status, 'Tap Start test. Sing a soft "ah" on each note. Skip any note that feels tight.');
    else if (phase === 'starting') setText(rangeEls.status, 'Starting the mic... Tap Allow when your phone asks.');
    else if (phase === 'listening') setText(rangeEls.status, 'Listening. Sing "ah" softly. Skip the note if it feels tight.');
    else if (phase === 'paused') setText(rangeEls.status, 'Paused. Tap Resume test to keep going.');
    else if (phase === 'complete') setText(rangeEls.status, 'Range test complete. Read your result below.');
  }

  // Sing scroller -----------------------------------------------------

  function currentScrollerExercise() {
    return SCROLLER_EXERCISES[scroller.exerciseIndex] || SCROLLER_EXERCISES[0];
  }

  function buildScrollerTimeline() {
    const exercise = currentScrollerExercise();
    const beatSec = (exercise.beatMs / 1000) / scroller.speed;
    const notes = exercise.notes.map((note, index) => ({
      index,
      note: note.note,
      midi: note.midi,
      freq: note.freq,
      startSec: note.beat * beatSec,
      durSec: note.beats * beatSec,
      endSec: (note.beat + note.beats) * beatSec
    }));
    const totalSec = exercise.totalBeats * beatSec;
    const pxPerSec = (SCROLLER_STAGE_W - SCROLLER_PLAYHEAD_X) / totalSec;
    const totalTargetMs = notes.reduce((sum, note) => sum + note.durSec * 1000, 0);
    return { exercise, beatSec, notes, totalSec, pxPerSec, totalTargetMs };
  }

  function scrollerMidiToY(midi) {
    const clamped = Math.max(SCROLLER_MIN_MIDI, Math.min(SCROLLER_MAX_MIDI, midi));
    const usable = SCROLLER_STAGE_H - SCROLLER_TOP - SCROLLER_BOTTOM;
    return SCROLLER_TOP + ((SCROLLER_MAX_MIDI - clamped) / (SCROLLER_MAX_MIDI - SCROLLER_MIN_MIDI)) * usable;
  }

  function activeScrollerNote(elapsed) {
    const timeline = scroller.timeline;
    if (!timeline) return null;
    for (const note of timeline.notes) {
      if (elapsed >= note.startSec && elapsed < note.endSec) return note;
    }
    return null;
  }

  function setScrollerStatus(text) {
    setText(scrollerEls.status, text);
  }

  function setScrollerHeard(noteText, detail) {
    setText(scrollerEls.heard, detail ? `${noteText} · ${detail}` : noteText);
  }

  function paintScrollerFrame(elapsed) {
    const timeline = scroller.timeline;
    if (!timeline || !scrollerEls.stage) return;
    const active = activeScrollerNote(elapsed);
    const activeIndex = active ? active.index : -1;
    timeline.notes.forEach((note, index) => {
      const el = scrollerNoteEls[index];
      if (!el) return;
      const x = SCROLLER_PLAYHEAD_X + (note.startSec - elapsed) * timeline.pxPerSec;
      const w = note.durSec * timeline.pxPerSec;
      const y = scrollerMidiToY(note.midi) - SCROLLER_BAR_H / 2;
      el.rect.setAttribute('x', x.toFixed(1));
      el.rect.setAttribute('y', y.toFixed(1));
      el.rect.setAttribute('width', w.toFixed(1));
      el.rect.setAttribute('height', String(SCROLLER_BAR_H));
      el.text.setAttribute('x', (x + w / 2).toFixed(1));
      el.text.setAttribute('y', (y + SCROLLER_BAR_H / 2 + 1).toFixed(1));
      let state = 'upcoming';
      if (elapsed >= note.endSec) state = (scroller.noteHits[index] || 0) > 0 ? 'done-hit' : 'done';
      else if (index === activeIndex) state = scroller.currentInTune ? 'hit' : 'active';
      el.g.dataset.state = state;
    });

    const points = [];
    for (const sample of scroller.samples) {
      if (elapsed - sample.t > SCROLLER_TRAIL_SEC) continue;
      const rawX = SCROLLER_PLAYHEAD_X + (sample.t - elapsed) * timeline.pxPerSec;
      const x = Math.min(SCROLLER_PLAYHEAD_X, rawX);
      if (x < -20 || x > SCROLLER_STAGE_W + 20) continue;
      points.push(`${x.toFixed(1)},${scrollerMidiToY(sample.midi).toFixed(1)}`);
    }
    const trail = scrollerEls.stage.querySelector('.sing-scroller-trail');
    if (trail) trail.setAttribute('points', points.join(' '));
    const dot = scrollerEls.stage.querySelector('.sing-scroller-dot');
    const latest = scroller.samples[scroller.samples.length - 1];
    const showDot = latest && elapsed - latest.t <= 0.45;
    if (dot) {
      if (showDot) {
        dot.setAttribute('cx', String(SCROLLER_PLAYHEAD_X));
        dot.setAttribute('cy', scrollerMidiToY(latest.midi).toFixed(1));
        dot.setAttribute('opacity', '1');
      } else {
        dot.setAttribute('opacity', '0');
      }
    }
    scrollerEls.stage.classList.toggle('is-tune', !!scroller.currentInTune);
  }

  function setupScrollerStage() {
    const timeline = scroller.timeline || buildScrollerTimeline();
    const lanes = [['G3', 55], ['A3', 57], ['B3', 59], ['C4', 60]];
    const lanesMarkup = lanes.map(([name, midi]) => {
      const y = scrollerMidiToY(midi);
      return `<line x1="0" y1="${y.toFixed(1)}" x2="${SCROLLER_STAGE_W}" y2="${y.toFixed(1)}"></line><text x="6" y="${(y - 5).toFixed(1)}">${name}</text>`;
    }).join('');
    const notesMarkup = timeline.notes.map((note, index) => `
      <g class="sing-scroller-note" data-scroller-note="${index}">
        <rect rx="10" ry="10"></rect>
        <text text-anchor="middle" dominant-baseline="middle">${esc(note.note)}</text>
      </g>`).join('');
    scrollerEls.stage.innerHTML = `
      <g class="sing-scroller-lanes">${lanesMarkup}</g>
      <g class="sing-scroller-notes">${notesMarkup}</g>
      <line class="sing-scroller-playhead" x1="${SCROLLER_PLAYHEAD_X}" y1="0" x2="${SCROLLER_PLAYHEAD_X}" y2="${SCROLLER_STAGE_H}"></line>
      <polyline class="sing-scroller-trail" points=""></polyline>
      <circle class="sing-scroller-dot" r="6" cx="${SCROLLER_PLAYHEAD_X}" cy="0" opacity="0"></circle>`;
    scrollerNoteEls = timeline.notes.map((note, index) => {
      const g = scrollerEls.stage.querySelector(`[data-scroller-note="${index}"]`);
      return { g, rect: g.querySelector('rect'), text: g.querySelector('text') };
    });
    scrollerEls.stage.classList.remove('is-tune');
    scrollerEls.stage.setAttribute('aria-label', `Scrolling notes for ${timeline.exercise.title}. Sing "${timeline.exercise.vowel}".`);
    paintScrollerFrame(0);
  }

  function paintScrollerState(message = '') {
    const exercise = currentScrollerExercise();
    const phase = scroller.phase;
    const active = phase === 'starting' || phase === 'countdown' || phase === 'running';
    scrollerEls.panel.dataset.state = phase;
    setText(scrollerEls.step, `Exercise ${scroller.exerciseIndex + 1} of ${SCROLLER_EXERCISES.length}`);
    setText(scrollerEls.title, exercise.title);
    setText(scrollerEls.vowel, `"${exercise.vowel}"`);
    setText(scrollerEls.hearLabel, `Hear ${exercise.notes[0].note}`);
    scrollerEls.exercises.forEach((btn, index) => {
      const on = index === scroller.exerciseIndex;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.disabled = active;
    });
    scrollerEls.speeds.forEach((btn) => {
      const on = Number(btn.dataset.scrollerSpeed) === scroller.speed;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.disabled = active;
    });
    scrollerEls.toggle.disabled = phase === 'starting';
    if (scrollerEls.fallbackBtn) scrollerEls.fallbackBtn.disabled = active;
    scrollerEls.toggle.textContent = phase === 'idle' ? (scroller.retry ? 'Try again' : 'Start scroller')
      : phase === 'starting' ? 'Starting...'
      : phase === 'countdown' ? 'Stop'
      : phase === 'running' ? 'Stop'
      : phase === 'complete' ? 'Start again'
      : 'Start scroller';
    scrollerEls.hearBtn.disabled = active;
    if (message) setText(scrollerEls.status, message);
    else if (phase === 'idle') setText(scrollerEls.status, 'Tap Start scroller. Allow the mic when asked.');
    else if (phase === 'starting') setText(scrollerEls.status, 'Starting the mic... Tap Allow when your phone asks.');
    else if (phase === 'countdown') setText(scrollerEls.status, 'Get ready... 3');
    else if (phase === 'running') setText(scrollerEls.status, `Hold ${exercise.notes[0].note} on "${exercise.vowel}"!`);
    else if (phase === 'complete') setText(scrollerEls.status, 'Scroller complete. Read your result below.');
    if (phase === 'idle' || phase === 'starting') {
      setText(scrollerEls.cue, 'Hold each note');
      setText(scrollerEls.heard, 'Mic off');
      scrollerEls.result.hidden = true;
    }
    if (phase === 'complete') scrollerEls.result.hidden = false;
  }

  function resetScrollerSession() {
    if (scroller.raf) {
      cancelAnimationFrame(scroller.raf);
      scroller.raf = 0;
    }
    scroller.timeline = buildScrollerTimeline();
    scroller.phase = 'idle';
    scroller.retry = false;
    scroller.fallback = false;
    scroller.result = null;
    scroller.elapsed = 0;
    scroller.inTuneMs = 0;
    scroller.voicedMs = 0;
    scroller.noteHits = scroller.timeline.notes.map(() => 0);
    scroller.samples = [];
    scroller.currentInTune = false;
    scroller.lastActiveIndex = -1;
    scroller.lastAudioAt = 0;
    scroller.lastHeardAt = 0;
    scrollerEls.countdown.hidden = true;
    scrollerEls.result.hidden = true;
    setupScrollerStage();
    setText(scrollerEls.heard, 'Mic off');
    setText(scrollerEls.cue, 'Hold each note');
    setText(scrollerEls.count, `${scroller.timeline.exercise.notes.length} notes`);
  }

  function stopScroller(message = 'Stopped. Tap Start scroller to try again.') {
    if (scroller.raf) {
      cancelAnimationFrame(scroller.raf);
      scroller.raf = 0;
    }
    releaseMic();
    scroller.timeline = buildScrollerTimeline();
    scroller.phase = 'idle';
    scroller.retry = false;
    scroller.fallback = false;
    scroller.result = null;
    scroller.elapsed = 0;
    scroller.inTuneMs = 0;
    scroller.voicedMs = 0;
    scroller.noteHits = scroller.timeline.notes.map(() => 0);
    scroller.samples = [];
    scroller.currentInTune = false;
    scroller.lastActiveIndex = -1;
    scroller.lastAudioAt = 0;
    scroller.lastHeardAt = 0;
    scrollerEls.countdown.hidden = true;
    scrollerEls.result.hidden = true;
    setupScrollerStage();
    setText(scrollerEls.heard, 'Mic off');
    setText(scrollerEls.cue, 'Hold each note');
    setText(scrollerEls.count, `${scroller.timeline.exercise.notes.length} notes`);
    paintScrollerState(message);
  }

  function finishScroller() {
    if (scroller.raf) {
      cancelAnimationFrame(scroller.raf);
      scroller.raf = 0;
    }
    const timeline = scroller.timeline;
    if (scroller.fallback) {
      scroller.result = { percent: 0, stars: 0, quiet: false, fallback: true, inTuneMs: 0, totalTargetMs: timeline.totalTargetMs, voicedMs: 0 };
      scroller.phase = 'complete';
      scroller.currentInTune = false;
      releaseMic();
      scrollerEls.countdown.hidden = true;
      scrollerEls.stage.classList.remove('is-tune');
      paintScrollerFrame(timeline.totalSec);
      setText(scrollerEls.count, 'By eye');
      setText(scrollerEls.score, 'By eye');
      setText(scrollerEls.stars, '☆☆☆');
      scrollerEls.stars.setAttribute('aria-label', '0 stars');
      setText(scrollerEls.resultTitle, 'Practice done by eye. No stars this time. Try again when the mic works.');
      scrollerEls.noteResults.innerHTML = timeline.notes.map((note) => `<span class="sing-scroller-note-chip"><strong>${esc(note.note)}</strong><small>followed</small></span>`).join('');
      scrollerEls.result.hidden = false;
      setText(scrollerEls.heard, 'Mic off');
      setText(scrollerEls.cue, 'Done!');
      paintScrollerState('Practice done without the mic. No stars this time.');
      playStep();
      return;
    }
    const totalTargetMs = timeline.totalTargetMs;
    const inTuneMs = Math.min(totalTargetMs, scroller.inTuneMs);
    const percent = Math.max(0, Math.min(100, Math.round((inTuneMs / totalTargetMs) * 100)));
    const stars = percent >= 80 ? 3 : percent >= 55 ? 2 : percent >= 30 ? 1 : 0;
    const quiet = scroller.voicedMs < totalTargetMs * 0.12;
    scroller.result = { percent, stars, quiet, inTuneMs, totalTargetMs, voicedMs: scroller.voicedMs };
    scroller.phase = 'complete';
    scroller.currentInTune = false;
    releaseMic();
    scrollerEls.countdown.hidden = true;
    scrollerEls.stage.classList.remove('is-tune');
    paintScrollerFrame(timeline.totalSec);
    setText(scrollerEls.count, `${percent}%`);
    setText(scrollerEls.score, `${percent}%`);
    setText(scrollerEls.stars, `${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}`);
    scrollerEls.stars.setAttribute('aria-label', `${stars} of 3 stars`);
    let title;
    if (quiet) title = 'I heard very little. Move the phone closer and try again.';
    else if (percent >= 80) title = 'Great control! Your pitch stayed steady.';
    else if (percent >= 55) title = 'Nice work. Try to hold each note a little longer.';
    else if (percent >= 30) title = 'Good start. Keep it soft and try again.';
    else title = 'Every try helps. Listen to the first note and try again.';
    setText(scrollerEls.resultTitle, title);
    scrollerEls.noteResults.innerHTML = timeline.notes.map((note, index) => {
      const hitMs = Math.min(note.durSec * 1000, scroller.noteHits[index] || 0);
      const pct = Math.round((hitMs / (note.durSec * 1000)) * 100);
      const state = pct >= 60 ? 'good' : pct >= 25 ? 'some' : 'low';
      return `<span class="sing-scroller-note-chip" data-result="${state}"><strong>${esc(note.note)}</strong><small>${pct}%</small></span>`;
    }).join('');
    scrollerEls.result.hidden = false;
    setText(scrollerEls.heard, 'Mic off');
    setText(scrollerEls.cue, 'Done!');
    paintScrollerState();
    if (percent >= 55 && !quiet) playSuccess();
  }

  function startScrollerLoop() {
    if (scroller.raf) cancelAnimationFrame(scroller.raf);
    const step = () => {
      scroller.raf = 0;
      if (disposed) return;
      if (scroller.phase !== 'countdown' && scroller.phase !== 'running') return;
      const now = performance.now();
      if (scroller.phase === 'countdown') {
        const remaining = SCROLLER_COUNTDOWN_MS - (now - scroller.countdownStart);
        if (remaining > 0) {
          const count = Math.max(1, Math.ceil(remaining / 1000));
          setText(scrollerEls.countNum, String(count));
          setText(scrollerEls.status, `Get ready... ${count}`);
          scrollerEls.countdown.hidden = false;
        } else {
          scroller.phase = 'running';
          scroller.startedAt = now;
          scroller.lastAudioAt = now;
          scroller.lastHeardAt = 0;
          scroller.elapsed = 0;
          scroller.lastActiveIndex = -1;
          scrollerEls.countdown.hidden = true;
          paintScrollerState();
          const exercise = scroller.timeline.exercise;
          setText(scrollerEls.cue, `Hold ${exercise.notes[0].note} on "${exercise.vowel}"`);
        }
      } else {
        const elapsed = (now - scroller.startedAt) / 1000;
        scroller.elapsed = elapsed;
        const timeline = scroller.timeline;
        if (elapsed >= timeline.totalSec) {
          finishScroller();
          return;
        }
        paintScrollerFrame(elapsed);
        setText(scrollerEls.count, formatTime(elapsed));
        if (scroller.fallback && scroller.lastHeardAt !== -1) {
          scroller.lastHeardAt = -1;
          setText(scrollerEls.heard, 'No mic · follow the notes');
        }
        const active = activeScrollerNote(elapsed);
        const exercise = timeline.exercise;
        if (active) {
          if (scroller.lastActiveIndex !== active.index) {
            scroller.lastActiveIndex = active.index;
            setText(scrollerEls.cue, `Hold ${active.note} on "${exercise.vowel}"`);
            if (scroller.lastHeardAt === 0 || now - scroller.lastHeardAt > SILENCE_GRACE_MS) {
              setText(scrollerEls.status, `Hold ${active.note} on "${exercise.vowel}"!`);
            }
          }
        } else {
          const next = timeline.notes.find((note) => note.startSec > elapsed);
          setText(scrollerEls.cue, next ? `Breathe. Next: ${next.note}` : 'Finish strong!');
          if (scroller.lastActiveIndex !== -2) {
            scroller.lastActiveIndex = -2;
            setText(scrollerEls.status, next ? `Breathe. Next note: ${next.note}.` : 'Finish strong!');
          }
        }
      }
      scroller.raf = requestAnimationFrame(step);
    };
    scroller.raf = requestAnimationFrame(step);
  }

  async function startScroller() {
    if (disposed) return;
    if (scroller.phase === 'starting' || scroller.phase === 'countdown' || scroller.phase === 'running') return;
    if (warmup.activeId) stopWarmup('Stopped.');
    if (pitch.phase === 'listening') {
      pitch.phase = 'paused';
      paintPitchState('Paused. Tap Resume check to keep going.');
    }
    if (range.phase === 'listening') {
      range.phase = 'paused';
      paintRangeState('Paused. Tap Resume test to keep going.');
    }
    resetScrollerSession();
    scroller.phase = 'starting';
    paintScrollerState();
    const req = await requestMic('scroller');
    if (disposed) return;
    if (scroller.phase !== 'starting') return;
    if (req.reason === 'cancelled') {
      scroller.phase = 'idle';
      paintScrollerState();
      return;
    }
    if (!req.ok) {
      scroller.phase = 'idle';
      scroller.retry = true;
      const blocked = req.reason === 'denied' || /blocked/i.test(req.message || '');
      const message = blocked
        ? 'Mic is off. Allow the microphone in your browser settings. Tap Try again.'
        : `${req.message || 'The mic did not start.'} Tap Try again.`;
      paintScrollerState(message);
      return;
    }
    scroller.phase = 'countdown';
    scroller.countdownStart = performance.now();
    scroller.lastActiveIndex = -1;
    scrollerEls.countdown.hidden = false;
    setText(scrollerEls.countNum, '3');
    paintScrollerState();
    startScrollerLoop();
  }

  function toggleScroller() {
    if (scroller.phase === 'starting' || scroller.phase === 'countdown' || scroller.phase === 'running') {
      stopScroller('Stopped. Rest when you need. Tap Start scroller to try again.');
      return;
    }
    startScroller();
  }

  function startScrollerFallback() {
    if (disposed) return;
    if (scroller.phase === 'starting' || scroller.phase === 'countdown' || scroller.phase === 'running') return;
    hooksStopForScrollerFallback();
    releaseMic();
    stopReferenceTone();
    resetScrollerSession();
    scroller.fallback = true;
    scroller.phase = 'countdown';
    scroller.countdownStart = performance.now();
    scroller.lastActiveIndex = -1;
    scroller.lastHeardAt = 0;
    scrollerEls.countdown.hidden = false;
    setText(scrollerEls.countNum, '3');
    setText(scrollerEls.heard, 'No mic · follow the notes');
    paintScrollerState('No mic. Follow the moving notes and sing softly. No stars this time.');
    startScrollerLoop();
  }

  function hooksStopForScrollerFallback() {
    if (lab) lab.stopAll();
    if (warmup.activeId) stopWarmup('Stopped.');
    if (pitch.phase === 'listening' || pitch.phase === 'starting') {
      pitch.phase = 'paused';
      paintPitchState('Paused. Tap Resume check to keep going.');
    }
    if (range.phase === 'listening' || range.phase === 'starting') {
      range.phase = 'paused';
      paintRangeState('Paused. Tap Resume test to keep going.');
    }
  }

  function finishPitchFallback() {
    if (pitch.phase === 'complete') return;
    if (pitch.advanceTimer) {
      window.clearTimeout(pitch.advanceTimer);
      pitch.advanceTimer = 0;
    }
    releaseMic();
    for (let i = pitch.index; i < pitch.notes.length; i += 1) {
      if (!pitch.results[i]) {
        pitch.results[i] = { note: pitch.notes[i].note, status: 'not-tried', cents: null };
      }
    }
    pitch.index = pitch.notes.length - 1;
    pitch.phase = 'complete';
    resetNoteAttempt(pitch);
    paintSingMeter(pitchEls.meter, 0, false);
    setText(pitchEls.heardNote, '—');
    setText(pitchEls.heardDetail, 'result below');
    paintState('pitch', 'Finished without the mic. Hear each note and sing it back softly. Try again when the mic works.');
    paintPitchResult();
  }

  function updateScrollerAudio(buffer, sampleRate, now) {
    if (scroller.phase !== 'running') return;
    const dt = Math.min(0.2, Math.max(0, (now - (scroller.lastAudioAt || now)) / 1000));
    scroller.lastAudioAt = now;
    const elapsed = (now - scroller.startedAt) / 1000;
    const result = detectPitch(buffer, sampleRate, PITCH_OPTIONS);
    if (!result) {
      if (now - scroller.lastHeardAt > SILENCE_GRACE_MS) {
        scroller.currentInTune = false;
        setScrollerHeard('—', 'waiting for voice');
        setScrollerStatus('I can barely hear you. Sing a little louder or move the phone closer.');
      }
      return;
    }
    const midiFloat = 69 + 12 * Math.log2(result.frequency / 440);
    scroller.samples.push({ t: elapsed, midi: midiFloat });
    if (scroller.samples.length > 90) scroller.samples.shift();
    scroller.lastHeardAt = now;
    const active = activeScrollerNote(elapsed);
    const heard = frequencyToNote(result.frequency);
    if (!active) {
      scroller.currentInTune = false;
      setScrollerHeard(`${heard.name}${heard.octave}`, 'breathe');
      return;
    }
    const cents = centsBetween(result.frequency, active.freq);
    const inTune = Math.abs(cents) <= IN_TUNE_CENTS;
    scroller.currentInTune = inTune;
    scroller.voicedMs += dt * 1000;
    if (inTune) {
      scroller.inTuneMs += dt * 1000;
      scroller.noteHits[active.index] = (scroller.noteHits[active.index] || 0) + dt * 1000;
      setScrollerHeard(`${heard.name}${heard.octave}`, 'on target');
      setScrollerStatus(`Hold it there! ${active.note} is in tune.`);
    } else {
      const rounded = Math.round(Math.abs(cents));
      setScrollerHeard(`${heard.name}${heard.octave}`, `${rounded} cents ${cents < 0 ? 'flat' : 'sharp'}`);
      setScrollerStatus(cents < 0 ? 'A little higher. Keep it soft.' : 'A little lower. Keep it soft.');
    }
  }

  function playScrollerFirstNote() {
    if (scroller.phase === 'starting' || scroller.phase === 'countdown' || scroller.phase === 'running') return;
    const exercise = currentScrollerExercise();
    const first = exercise.notes[0];
    if (!first) return;
    playReferenceTone(first.freq);
    setText(scrollerEls.status, `Listen to ${first.note}. Then sing "${exercise.vowel}" back.`);
  }

  function resultRow(note, result) {
    const status = result && RESULT_LABELS[result.status] ? result.status : 'not-tried';
    const label = RESULT_LABELS[status];
    let detail = '';
    if ((status === 'close' || status === 'matched') && result && Number.isFinite(result.cents)) {
      const cents = Math.round(result.cents);
      if (Math.abs(cents) < 3) detail = '<small>on target</small>';
      else detail = `<small>${Math.abs(cents)} cents ${cents < 0 ? 'flat' : 'sharp'}</small>`;
    }
    return `<li class="sing-result-row" data-result="${status}"><strong>${esc(note)}</strong><span class="sing-result-tag">${esc(label)}</span>${detail}</li>`;
  }

  function paintPitchResult() {
    const matched = pitch.results.filter((r) => r && r.status === 'matched').length;
    pitchEls.result.hidden = false;
    setText(pitchEls.score, `${matched} of ${pitch.notes.length} matched`);
    setText(pitchEls.resultTitle, matched === pitch.notes.length
      ? 'Five out of five. Great ears!'
      : matched >= 3 ? 'Good work. Keep it soft and steady.' : 'Every try helps. Rest and try again.');
    pitchEls.resultList.innerHTML = pitch.notes.map((note, index) => resultRow(note.note, pitch.results[index])).join('');
  }

  function paintRangeResult() {
    const matched = range.results.filter((r) => r && r.status === 'matched').map((r) => r.note);
    const easy = sortedNotes(matched);
    rangeEls.result.hidden = false;
    pendingRange = easy.length ? { low: easy[0], high: easy[easy.length - 1] } : null;
    if (rangeEls.saveBtn) rangeEls.saveBtn.hidden = !pendingRange;
    setText(rangeEls.summary, easy.length ? rangeWords(easy[0], easy[easy.length - 1]) : rangeSummary(matched));
    rangeEls.notes.innerHTML = easy.length
      ? easy.map((note) => `<span class="sing-note-chip">${esc(note)}</span>`).join('')
      : '<span class="sing-note-chip is-muted">No easy notes today</span>';
    setText(rangeEls.detail, `You matched ${matched.length} of ${range.notes.length} notes. Skipped or tight notes do not count. Tap Save my range to keep it for next time.`);
  }

  function paintSavedRange() {
    if (!rangeEls.savedWords) return;
    const saved = getSavedRange();
    if (saved && saved.low && saved.high) {
      setText(rangeEls.savedCount, 'Saved');
      setText(rangeEls.savedWords, rangeWords(saved.low, saved.high));
    } else {
      setText(rangeEls.savedCount, 'Not saved');
      setText(rangeEls.savedWords, 'No saved range yet. Finish the test or pick your notes by hand.');
    }
  }

  function saveRangeNow(low, high, message) {
    const saved = saveRange(low, high);
    if (!saved) {
      setText(rangeEls.status, 'Pick a lowest note and a highest note, then try again.');
      return;
    }
    const reward = recordSingPractice('range-save', 1);
    pendingRange = null;
    if (rangeEls.saveBtn) rangeEls.saveBtn.hidden = true;
    paintSavedRange();
    setText(rangeEls.status, `${message}${reward.coins ? ' +1 coin' : ''}`);
    playSuccess();
  }

  function resetNoteSession(kind) {
    const state = getState(kind);
    const els = elsFor(kind);
    if (state.advanceTimer) {
      window.clearTimeout(state.advanceTimer);
      state.advanceTimer = 0;
    }
    state.index = 0;
    state.results = [];
    state.phase = 'idle';
    resetNoteAttempt(state);
    els.result.hidden = true;
    if (kind === 'pitch') pitchEls.resultList.innerHTML = '';
    else {
      rangeEls.notes.innerHTML = '';
      pendingRange = null;
      if (rangeEls.saveBtn) rangeEls.saveBtn.hidden = true;
    }
    renderNote(kind);
    paintState(kind);
  }

  function finishNote(kind, status, cents) {
    const state = getState(kind);
    const note = state.notes[state.index];
    const els = elsFor(kind);
    state.results[state.index] = {
      note: note.note,
      status,
      cents: Number.isFinite(cents) ? cents : null
    };
    state.holdSince = 0;
    state.hasCents = false;
    if (status !== 'matched') return;
    state.phase = 'matched';
    els.panel.dataset.state = 'matched';
    recordCleanNote();
    playStep();
    setText(els.status, `Matched ${note.note}! Great.`);
    paintState(kind);
    if (state.advanceTimer) window.clearTimeout(state.advanceTimer);
    state.advanceTimer = window.setTimeout(() => {
      state.advanceTimer = 0;
      if (disposed) return;
      if (state.phase === 'matched') advanceNote(kind);
    }, 900);
  }

  function completeNoteSession(kind) {
    const state = getState(kind);
    const els = elsFor(kind);
    if (state.advanceTimer) {
      window.clearTimeout(state.advanceTimer);
      state.advanceTimer = 0;
    }
    if (activeKind === kind) releaseMic();
    state.phase = 'complete';
    resetNoteAttempt(state);
    paintSingMeter(els.meter, 0, false);
    setText(els.heardNote, '—');
    setText(els.heardDetail, 'result below');
    paintState(kind);
    playSuccess();
    if (kind === 'pitch') paintPitchResult();
    else paintRangeResult();
  }

  function advanceNote(kind) {
    const state = getState(kind);
    if (state.phase === 'complete') return;
    if (state.advanceTimer) {
      window.clearTimeout(state.advanceTimer);
      state.advanceTimer = 0;
    }
    if (state.index >= state.notes.length - 1) {
      completeNoteSession(kind);
      return;
    }
    state.index += 1;
    resetNoteAttempt(state);
    renderNote(kind);
    state.phase = mic && activeKind === kind ? 'listening' : 'paused';
    paintState(kind);
  }

  function skipNote(kind) {
    const state = getState(kind);
    if (state.phase !== 'listening' && state.phase !== 'paused') return;
    if (!state.results[state.index]) {
      let status = 'not-tried';
      let cents = null;
      if (Number.isFinite(state.bestAbs)) {
        status = state.bestAbs <= CLOSE_CENTS ? 'close' : 'not-yet';
        cents = state.bestCents;
      }
      state.results[state.index] = { note: state.notes[state.index].note, status, cents };
    }
    advanceNote(kind);
  }

  async function requestMic(kind) {
    if (disposed) return { ok: false, reason: 'cancelled' };
    if (lab) lab.stopAll();
    const seq = ++micRequestSeq;
    closeMicOnly();
    stopReferenceTone();
    ignorePitchUntil = 0;
    let allowed = false;
    try {
      allowed = await ensureMicIntro();
    } catch {
      allowed = false;
    }
    if (disposed || seq !== micRequestSeq) return { ok: false, reason: 'cancelled' };
    if (!allowed) return { ok: false, reason: 'denied' };
    try {
      const opened = await startMic({ fftSize: 4096 });
      if (disposed || seq !== micRequestSeq) {
        try { opened.close(); } catch { /* already closed */ }
        return { ok: false, reason: 'cancelled' };
      }
      mic = opened;
      activeKind = kind;
      if (!audioLoopId) audioLoopId = window.setInterval(audioTick, 100);
      return { ok: true };
    } catch (error) {
      if (disposed || seq !== micRequestSeq) return { ok: false, reason: 'cancelled' };
      return { ok: false, reason: 'error', message: micErrorMessage(error) };
    }
  }

  function closeMicOnly() {
    if (mic) {
      try { mic.close(); } catch { /* already closed */ }
      mic = null;
    }
    if (audioLoopId) {
      window.clearInterval(audioLoopId);
      audioLoopId = 0;
    }
    activeKind = null;
  }

  function releaseMic() {
    micRequestSeq += 1;
    closeMicOnly();
  }

  async function startNoteSession(kind, options = {}) {
    if (disposed) return;
    const state = getState(kind);
    const other = kind === 'pitch' ? range : pitch;

    if (scroller.phase === 'starting' || scroller.phase === 'countdown' || scroller.phase === 'running') {
      stopScroller('Stopped.');
    }
    if (warmup.activeId) stopWarmup('Stopped.');
    if (other.phase === 'listening') {
      other.phase = 'paused';
      paintState(other.kind, other.kind === 'pitch' ? 'Paused. Tap Resume check to keep going.' : 'Paused. Tap Resume test to keep going.');
    }
    if (options.fresh || state.phase === 'complete') resetNoteSession(kind);

    state.phase = 'starting';
    paintState(kind);
    const req = await requestMic(kind);
    if (disposed) return;
    if (req.reason === 'cancelled') {
      if (state.phase === 'starting') {
        state.phase = 'paused';
        paintState(kind);
      }
      return;
    }
    if (!req.ok) {
      state.phase = 'paused';
      const message = req.reason === 'denied'
        ? 'Mic is off. Tap Resume and choose Turn on mic.'
        : `${req.message || 'The mic did not start.'} Tap Resume to try again.`;
      paintState(kind, message);
      return;
    }
    state.holdSince = 0;
    state.hasCents = false;
    state.lastHeardAt = 0;
    state.heardShown = false;
    state.phase = 'listening';
    paintState(kind);
  }

  function toggleNoteSession(kind) {
    const state = getState(kind);
    if (state.phase === 'listening') {
      releaseMic();
      state.phase = 'paused';
      paintState(kind, kind === 'pitch' ? 'Paused. Tap Resume check to keep going.' : 'Paused. Tap Resume test to keep going.');
      return;
    }
    if (state.phase === 'starting' || state.phase === 'matched') return;
    if (state.phase === 'complete') {
      startNoteSession(kind, { fresh: true });
      return;
    }
    startNoteSession(kind);
  }

  function processPitch(state, buffer, sampleRate, now) {
    if (state.phase !== 'listening') return;
    const els = elsFor(state.kind);
    const note = state.notes[state.index];
    const result = detectPitch(buffer, sampleRate, PITCH_OPTIONS);

    if (!result) {
      if (now - state.lastHeardAt > SILENCE_GRACE_MS) {
        state.holdSince = 0;
        if (state.heardShown) {
          state.heardShown = false;
          setText(els.heardNote, '—');
          setText(els.heardDetail, 'waiting for "ah"');
          paintSingMeter(els.meter, 0, false);
          setText(els.status, 'Listening. Sing "ah" softly. Hold it steady for a moment.');
        }
      }
      return;
    }

    const cents = centsBetween(result.frequency, note.freq);
    if (!Number.isFinite(cents)) return;
    state.lastHeardAt = now;
    state.heardShown = true;
    if (Math.abs(cents) < state.bestAbs) {
      state.bestAbs = Math.abs(cents);
      state.bestCents = cents;
    }
    if (!state.hasCents || Math.abs(cents - state.smoothCents) > 90) state.smoothCents = cents;
    else state.smoothCents += 0.3 * (cents - state.smoothCents);
    state.hasCents = true;

    const heard = frequencyToNote(result.frequency);
    const rounded = Math.round(Math.abs(cents));
    let detail;
    if (Math.abs(cents) <= IN_TUNE_CENTS) detail = 'on target';
    else detail = `${rounded} cents ${cents < 0 ? 'flat' : 'sharp'}`;
    setText(els.heardNote, `${heard.name}${heard.octave}`);
    setText(els.heardDetail, detail);
    paintSingMeter(els.meter, state.smoothCents, true);

    if (Math.abs(state.smoothCents) <= IN_TUNE_CENTS) {
      setText(els.status, 'Hold it there...');
      if (!state.holdSince) state.holdSince = now;
      if (now - state.holdSince >= HOLD_MS) {
        finishNote(state.kind, 'matched', state.smoothCents);
      }
    } else {
      state.holdSince = 0;
      setText(els.status, state.smoothCents < 0 ? 'A little higher. Keep it soft.' : 'A little lower. Keep it soft.');
    }
  }

  function audioTick() {
    if (disposed || !mic || !activeKind) return;
    let buffer;
    try {
      buffer = mic.read();
    } catch {
      return;
    }
    const now = performance.now();
    if (activeKind === 'warmup') {
      updateWarmupAudio(buffer);
      return;
    }
    if (activeKind === 'scroller') {
      updateScrollerAudio(buffer, mic.sampleRate, now);
      return;
    }
    if (now < ignorePitchUntil) return;
    const state = getState(activeKind);
    if (state.phase !== 'listening') return;
    processPitch(state, buffer, mic.sampleRate, now);
  }

  function updateWarmupAudio(buffer) {
    const id = warmup.activeId;
    if (!id) return;
    const els = warmupDom.get(id);
    if (!els) return;
    const rms = bufferRms(buffer);
    const level = micLevelPercent(rms);
    els.level.style.width = `${Math.max(4, level)}%`;
    let text = 'Hearing: quiet';
    if (rms >= 0.006) {
      const result = detectPitch(buffer, mic.sampleRate, PITCH_OPTIONS);
      if (result) {
        const note = frequencyToNote(result.frequency);
        text = `Hearing: ${note.name}${note.octave}`;
      } else {
        text = 'Hearing: sound';
      }
    }
    setText(els.heard, text);
  }

  function paintWarmupGuide(els, elapsed = 0) {
    const guide = Array.isArray(els.def.guide) ? els.def.guide : [];
    if (!guide.length || !els.dot) return;
    const total = Math.max(1, els.def.seconds);
    const t = Math.max(0, Math.min(total, Number(elapsed) || 0));
    let prev = guide[0];
    let next = guide[0];
    for (let i = 0; i < guide.length - 1; i += 1) {
      if (t >= guide[i].at && t <= guide[i + 1].at) {
        prev = guide[i];
        next = guide[i + 1];
        break;
      }
    }
    if (t >= guide[guide.length - 1].at) {
      prev = guide[guide.length - 1];
      next = prev;
    }
    const span = next.at - prev.at;
    const frac = span > 0 ? Math.max(0, Math.min(1, (t - prev.at) / span)) : 0;
    const y = prev.y + (next.y - prev.y) * frac;
    const progress = Math.max(0, Math.min(1, t / total));
    const x = 6 + progress * 288;
    const cy = 8 + y * 48;
    els.dot.setAttribute('cx', x.toFixed(1));
    els.dot.setAttribute('cy', cy.toFixed(1));
    if (els.guidePath) {
      const points = guide.map((point) => {
        const px = 6 + Math.max(0, Math.min(1, point.at / total)) * 288;
        const py = 8 + point.y * 48;
        return `${px.toFixed(1)} ${py.toFixed(1)}`;
      });
      els.guidePath.setAttribute('d', `M${points[0]} L${points.slice(1).join(' L')}`);
    }
    setText(els.guideLabel, frac >= 0.5 ? next.label : prev.label);
  }

  function resetWarmupCard(id, statusText = 'Not started.') {
    const els = warmupDom.get(id);
    if (!els) return;
    els.card.dataset.state = 'idle';
    els.time.textContent = formatTime(els.def.seconds);
    els.bar.style.width = '0%';
    els.progress.setAttribute('aria-valuenow', '0');
    els.cues.forEach((cue) => cue.classList.remove('is-active'));
    els.heard.textContent = 'Mic off';
    els.level.style.width = '0%';
    els.status.textContent = statusText;
    els.toggle.textContent = els.def.startLabel;
    els.toggle.disabled = false;
    paintWarmupGuide(els, 0);
  }

  function stopWarmup(message = 'Stopped. Rest when you need.') {
    const id = warmup.activeId;
    if (!id) return;
    if (warmupTimerId) {
      window.clearInterval(warmupTimerId);
      warmupTimerId = 0;
    }
    releaseMic();
    warmup.activeId = null;
    const els = warmupDom.get(id);
    if (!els) return;
    els.card.dataset.state = 'idle';
    els.time.textContent = formatTime(els.def.seconds);
    els.bar.style.width = '0%';
    els.progress.setAttribute('aria-valuenow', '0');
    els.cues.forEach((cue) => cue.classList.remove('is-active'));
    els.heard.textContent = 'Mic off';
    els.level.style.width = '0%';
    els.status.textContent = message;
    els.toggle.textContent = els.def.startLabel;
    els.toggle.disabled = false;
    paintWarmupGuide(els, 0);
  }

  function finishWarmup() {
    const id = warmup.activeId;
    if (!id) return;
    if (warmupTimerId) {
      window.clearInterval(warmupTimerId);
      warmupTimerId = 0;
    }
    releaseMic();
    warmup.activeId = null;
    const els = warmupDom.get(id);
    if (!els) return;
    const reward = recordSingPractice(`warmup-${id}`, 1);
    els.card.dataset.state = 'done';
    els.time.textContent = '0:00';
    els.bar.style.width = '100%';
    els.progress.setAttribute('aria-valuenow', String(els.def.seconds));
    els.cues.forEach((cue) => cue.classList.remove('is-active'));
    els.heard.textContent = 'Mic off';
    els.level.style.width = '0%';
    els.status.textContent = `Done! Shake out your shoulders and drink some water.${reward.coins ? ' +1 coin' : ''}`;
    els.toggle.textContent = 'Start again';
    els.toggle.disabled = false;
    paintWarmupGuide(els, els.def.seconds);
    playSuccess();
  }

  function warmupTick() {
    if (disposed || !warmup.activeId) return;
    const els = warmupDom.get(warmup.activeId);
    if (!els) return;
    const elapsed = Math.max(0, (Date.now() - warmup.startedAt) / 1000);
    const remaining = Math.max(0, warmup.total - elapsed);
    warmup.elapsed = Math.min(elapsed, warmup.total);
    warmup.remaining = remaining;
    els.time.textContent = formatTime(remaining);
    const percent = Math.min(100, (warmup.elapsed / warmup.total) * 100);
    els.bar.style.width = `${percent.toFixed(1)}%`;
    els.progress.setAttribute('aria-valuenow', String(Math.min(warmup.total, Math.round(warmup.elapsed))));
    const cueIndex = Math.min(els.cues.length - 1, Math.floor((warmup.elapsed / warmup.total) * els.cues.length));
    els.cues.forEach((cue, index) => cue.classList.toggle('is-active', index === cueIndex));
    paintWarmupGuide(els, warmup.elapsed);
    if (!mic) setText(els.heard, 'Mic off · timer running');
    if (remaining <= 0) finishWarmup();
  }

  async function startWarmup(id) {
    if (disposed) return;
    const target = warmupDom.get(id);
    if (!target) return;
    if (lab) lab.stopAll();
    if (warmup.activeId) stopWarmup('Stopped.');
    if (scroller.phase === 'starting' || scroller.phase === 'countdown' || scroller.phase === 'running') {
      stopScroller('Stopped.');
    }
    if (pitch.phase === 'listening') {
      pitch.phase = 'paused';
      paintPitchState('Paused. Tap Resume check to keep going.');
    }
    if (range.phase === 'listening') {
      range.phase = 'paused';
      paintRangeState('Paused. Tap Resume test to keep going.');
    }

    warmupDom.forEach((els, cardId) => resetWarmupCard(cardId, cardId === id ? 'Starting the mic...' : 'Not started.'));
    warmup.activeId = id;
    warmup.total = target.def.seconds;
    warmup.startedAt = 0;
    warmup.elapsed = 0;
    warmup.remaining = target.def.seconds;
    target.card.dataset.state = 'starting';
    target.toggle.textContent = 'Stop';
    target.status.textContent = 'Starting the mic...';

    releaseMic();
    const req = await requestMic('warmup');
    if (disposed || warmup.activeId !== id) return;

    target.card.dataset.state = 'active';
    target.toggle.textContent = 'Stop';
    target.toggle.disabled = false;
    if (!req.ok) {
      const message = req.reason === 'denied'
        ? 'Mic is off. Allow the mic for live feedback. The timer still works.'
        : `${req.message || 'The mic did not start.'} The timer still works.`;
      target.status.textContent = message;
    } else {
      target.status.textContent = 'Listening. Keep it soft. Stop at any pain.';
    }
    warmup.startedAt = Date.now();
    warmupTimerId = window.setInterval(warmupTick, 200);
    warmupTick();
  }

  function playReferenceTone(freq) {
    stopReferenceTone();
    ignorePitchUntil = performance.now() + 1150;
    [pitch, range].forEach((state) => {
      state.holdSince = 0;
      state.hasCents = false;
      state.lastHeardAt = 0;
    });
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return;
    try {
      const ctx = new Ctor();
      toneCtx = ctx;
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
        try {
          const pending = ctx.resume();
          if (pending && typeof pending.catch === 'function') pending.catch(() => {});
        } catch { /* resume can wait for a tap */ }
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.075, now + 0.04);
      gain.gain.setValueAtTime(0.075, now + 0.55);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.85);
      toneOsc = osc;
      toneGain = gain;
      toneStopTimer = window.setTimeout(() => { stopReferenceTone(); }, 1000);
    } catch {
      stopReferenceTone();
    }
  }

  function stopReferenceTone() {
    if (toneStopTimer) {
      window.clearTimeout(toneStopTimer);
      toneStopTimer = 0;
    }
    if (toneOsc) {
      try { toneOsc.stop(); } catch { /* already stopped */ }
      toneOsc = null;
    }
    if (toneGain) {
      try { toneGain.disconnect(); } catch { /* already disconnected */ }
      toneGain = null;
    }
    if (toneCtx) {
      const ctx = toneCtx;
      toneCtx = null;
      try {
        if (typeof ctx.close === 'function') {
          const pending = ctx.close();
          if (pending && typeof pending.catch === 'function') pending.catch(() => {});
        }
      } catch { /* ignore */ }
    }
  }

  function playTargetTone(kind) {
    const state = getState(kind);
    const note = state.notes[state.index];
    if (!note) return;
    playReferenceTone(note.freq);
    if (state.phase === 'listening') {
      const els = elsFor(kind);
      setText(els.status, `Listen to ${note.note}. Then sing it back.`);
      if (toneHintTimer) window.clearTimeout(toneHintTimer);
      toneHintTimer = window.setTimeout(() => {
        toneHintTimer = 0;
        if (disposed) return;
        if (state.phase === 'listening') {
          setText(els.status, kind === 'pitch'
            ? 'Listening. Sing "ah" softly. Hold it steady for a moment.'
            : 'Listening. Sing "ah" softly. Skip the note if it feels tight.');
        }
      }, 1150);
    }
  }

  function stopMainForLab() {
    if (disposed) return;
    stopReferenceTone();
    if (warmup.activeId) stopWarmup('Stopped. Rest when you need.');
    if (scroller.phase === 'starting' || scroller.phase === 'countdown' || scroller.phase === 'running') {
      stopScroller('Stopped. Tap Start scroller when ready.');
    }
    if (pitch.phase === 'listening' || pitch.phase === 'starting') {
      pitch.phase = 'paused';
      paintPitchState('Paused. Tap Resume check to keep going.');
    }
    if (range.phase === 'listening' || range.phase === 'starting') {
      range.phase = 'paused';
      paintRangeState('Paused. Tap Resume test to keep going.');
    }
    releaseMic();
  }

  function handleVisibility() {
    if (!document.hidden || disposed) return;
    if (lab) lab.stopAll();
    stopReferenceTone();
    if (toneHintTimer) {
      window.clearTimeout(toneHintTimer);
      toneHintTimer = 0;
    }
    if (warmup.activeId) stopWarmup('Stopped when you left the app. Rest and start again when ready.');
    if (scroller.phase === 'starting' || scroller.phase === 'countdown' || scroller.phase === 'running') {
      stopScroller('Paused when you left the app. Tap Start scroller when ready.');
    }
    if (pitch.phase === 'listening' || pitch.phase === 'starting') {
      pitch.phase = 'paused';
      paintPitchState('Paused when you left the app. Tap Resume check when ready.');
    }
    if (range.phase === 'listening' || range.phase === 'starting') {
      range.phase = 'paused';
      paintRangeState('Paused when you left the app. Tap Resume test when ready.');
    }
    releaseMic();
  }

  // Quick jumps.
  view.querySelectorAll('[data-sing-jump]').forEach((button) => {
    button.addEventListener('click', () => {
      const target = view.querySelector(`#${button.dataset.singJump}`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Pitch check controls.
  pitchEls.hearBtn.addEventListener('click', () => playTargetTone('pitch'));
  pitchEls.toggle.addEventListener('click', () => toggleNoteSession('pitch'));
  pitchEls.next.addEventListener('click', () => skipNote('pitch'));
  pitchEls.again.addEventListener('click', () => startNoteSession('pitch', { fresh: true }));
  if (pitchEls.fallback) pitchEls.fallback.addEventListener('click', finishPitchFallback);

  // Range test controls.
  rangeEls.hearBtn.addEventListener('click', () => playTargetTone('range'));
  rangeEls.toggle.addEventListener('click', () => toggleNoteSession('range'));
  rangeEls.next.addEventListener('click', () => skipNote('range'));
  rangeEls.again.addEventListener('click', () => startNoteSession('range', { fresh: true }));
  if (rangeEls.saveBtn) {
    rangeEls.saveBtn.addEventListener('click', () => {
      if (!pendingRange) return;
      saveRangeNow(pendingRange.low, pendingRange.high, 'Range saved. Nice work. Keep it soft.');
    });
  }
  if (rangeEls.manualBtn) {
    rangeEls.manualBtn.addEventListener('click', () => {
      const low = rangeEls.manualLow ? rangeEls.manualLow.value : 'C3';
      const high = rangeEls.manualHigh ? rangeEls.manualHigh.value : 'C4';
      saveRangeNow(low, high, 'Range saved from your picks.');
    });
  }
  if (rangeEls.fallbackBtn && rangeEls.manual) {
    rangeEls.fallbackBtn.addEventListener('click', () => {
      const nextHidden = !rangeEls.manual.hidden;
      rangeEls.manual.hidden = nextHidden;
      rangeEls.fallbackBtn.setAttribute('aria-expanded', nextHidden ? 'false' : 'true');
      if (!nextHidden) {
        rangeEls.manual.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  // Scroller controls.
  scrollerEls.exercises.forEach((button) => {
    button.addEventListener('click', () => {
      if (scroller.phase === 'starting' || scroller.phase === 'countdown' || scroller.phase === 'running') return;
      const next = Number(button.dataset.scrollerExercise);
      if (!Number.isInteger(next) || next === scroller.exerciseIndex) return;
      scroller.exerciseIndex = next;
      resetScrollerSession();
      paintScrollerState();
    });
  });
  scrollerEls.speeds.forEach((button) => {
    button.addEventListener('click', () => {
      if (scroller.phase === 'starting' || scroller.phase === 'countdown' || scroller.phase === 'running') return;
      const next = Number(button.dataset.scrollerSpeed);
      if (next !== 0.5 && next !== 1) return;
      if (next === scroller.speed) return;
      scroller.speed = next;
      resetScrollerSession();
      paintScrollerState();
    });
  });
  scrollerEls.toggle.addEventListener('click', toggleScroller);
  scrollerEls.hearBtn.addEventListener('click', playScrollerFirstNote);
  scrollerEls.again.addEventListener('click', () => startScroller());
  if (scrollerEls.fallbackBtn) scrollerEls.fallbackBtn.addEventListener('click', startScrollerFallback);

  // Warmup controls.
  warmupDom.forEach((els, id) => {
    els.toggle.addEventListener('click', () => {
      if (warmup.activeId === id) stopWarmup('Stopped. Rest when you need.');
      else startWarmup(id);
    });
  });

  // Safe scream try button. It only logs the try. It never uses the mic.
  const screamTriedBtn = view.querySelector('[data-scream-tried]');
  if (screamTriedBtn) {
    screamTriedBtn.addEventListener('click', () => {
      recordScreamTry();
      screamTriedBtn.setAttribute('aria-pressed', 'true');
      screamTriedBtn.classList.remove('btn-secondary');
      screamTriedBtn.classList.add('btn-done');
      screamTriedBtn.innerHTML = `${icon('check')} Safe fry try logged`;
    });
  }

  document.addEventListener('visibilitychange', handleVisibility);

  // Initial paint.
  resetNoteSession('pitch');
  resetNoteSession('range');
  resetScrollerSession();
  paintScrollerState();
  warmupDom.forEach((els, id) => resetWarmupCard(id));
  paintSavedRange();

  return function cleanupSing() {
    disposed = true;
    if (lab) lab.destroy();
    if (scroller.raf) {
      cancelAnimationFrame(scroller.raf);
      scroller.raf = 0;
    }
    releaseMic();
    if (warmupTimerId) {
      window.clearInterval(warmupTimerId);
      warmupTimerId = 0;
    }
    if (toneHintTimer) {
      window.clearTimeout(toneHintTimer);
      toneHintTimer = 0;
    }
    if (pitch.advanceTimer) window.clearTimeout(pitch.advanceTimer);
    if (range.advanceTimer) window.clearTimeout(range.advanceTimer);
    pitch.advanceTimer = 0;
    range.advanceTimer = 0;
    stopReferenceTone();
    document.removeEventListener('visibilitychange', handleVisibility);
  };
}
