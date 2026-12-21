// Sing lab: extra safe singing tools for the Sing tab.
// No lyrics anywhere: chords, section names, note names and vowels only.

import {
  ensureMicIntro,
  startMic,
  micErrorMessage,
  bufferRms,
  micLevelPercent,
  primeAudio
} from './mic.js';
import { detectPitch, frequencyToNote } from './tuner-engine.js';
import { esc } from './ui.js';
import { icon } from './icons.js';
import { playStep, playSuccess } from './sound.js';
import { SONGS, getSong } from './song-data.js';
import {
  BREATH_DRILLS,
  PITCH_GAMES,
  THROAT_OPTIONS,
  THROAT_NOTE,
  SAFE_SCREAM_PATH,
  SAFE_SCREAM_RULES,
  centsBetween,
  closenessWords,
  formatTime,
  freqFor,
  midiFor,
  starsForPercent
} from './sing-engine.js';
import { recordSingPractice } from './extras.js';

const LAB_KEY = 'loud.singLab.v1';
const IN_TUNE_CENTS = 45;
const HOLD_MS = 650;
const PITCH_OPTIONS = { minFreq: 65, maxFreq: 800, minRms: 0.006 };
const STAGE_W = 360;
const STAGE_H = 220;
const PLAYHEAD_X = 80;
const MIN_MIDI = 53;
const MAX_MIDI = 62;
const TOP_PAD = 18;
const BOTTOM_PAD = 18;
const BAR_H = 26;
const TRAIL_SEC = 1.4;
const GAME_COUNTDOWN_MS = 3000;

const HIT_SONG_IDS = [
  'spiders', 'dead-memories', 'custer', 'eyeless', 'unsainted', 'the-heretic-anthem',
  'vermilion', 'sulfur', 'left-behind', 'disasterpiece', 'killpop', 'my-plague', 'nero-forte',
  'wake-up', 'fistful-of-steel', 'freedom-ratm', 'down-rodeo', 'calm-like-a-bomb',
  'no-shelter', 'township-rebellion', 'born-of-a-broken-man',
  'the-god-that-failed', 'my-friend-of-misery', 'battery', 'welcome-home-sanitarium',
  'harvester-of-sorrow', 'orion', 'the-memory-remains', 'until-it-sleeps', 'fade-to-black',
  'cemetery-gates', 'mouth-for-war', 'this-love', 'five-minutes-alone', 'im-broken', 'floods',
  'walk', 'cowboys-from-hell', 'domination',
  'hells-bells', 'back-in-black', 'for-those-about-to-rock', 'highway-to-hell',
  'thunderstruck', 'shoot-to-thrill',
  'blew', 'school', 'aneurysm', 'sliver', 'jesus-doesnt-want-me', 'oh-me',
  'burden-in-my-hand', 'the-day-i-tried-to-live', 'black-hole-sun', 'fell-on-black-days',
  'we-die-young', 'again', 'heaven-beside-you', 'grind', 'down-in-a-hole', 'would',
  'change-in-the-house-of-flies', 'minerva', 'my-own-summer', 'be-quiet-and-drive',
  'diamond-eyes', 'sextape', 'digital-bath',
  'got-the-life', 'blind', 'falling-away-from-me', 'freak-on-a-leash', 'make-me-bad',
  'chop-suey', 'toxicity', 'aerials', 'lonely-day',
  'sober', 'schism', 'lateralus', 'the-pot', 'forty-six-and-2', 'parabola', 'stinkfist', 'aenema',
  'everything-i-need'
];

function emptyLabState() {
  return {
    range: null,
    throat: {},
    scream: {},
    gameBest: {},
    hitBest: {},
    breathDone: {}
  };
}

function loadLabState() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return emptyLabState();
    const raw = window.localStorage.getItem(LAB_KEY);
    if (!raw) return emptyLabState();
    const parsed = JSON.parse(raw);
    const base = emptyLabState();
    if (!parsed || typeof parsed !== 'object') return base;
    if (parsed.range && parsed.range.low && parsed.range.high) base.range = parsed.range;
    if (parsed.throat && typeof parsed.throat === 'object') base.throat = parsed.throat;
    if (parsed.scream && typeof parsed.scream === 'object') base.scream = parsed.scream;
    if (parsed.gameBest && typeof parsed.gameBest === 'object') base.gameBest = parsed.gameBest;
    if (parsed.hitBest && typeof parsed.hitBest === 'object') base.hitBest = parsed.hitBest;
    if (parsed.breathDone && typeof parsed.breathDone === 'object') base.breathDone = parsed.breathDone;
    return base;
  } catch {
    return emptyLabState();
  }
}

let labState = loadLabState();

function persistLabState() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(LAB_KEY, JSON.stringify(labState));
  } catch { /* keep going without storage */ }
}

export function getSavedRange() {
  if (!labState.range || !labState.range.low || !labState.range.high) return null;
  if (midiFor(labState.range.low) === null || midiFor(labState.range.high) === null) return null;
  return { ...labState.range };
}

export function saveRange(low, high) {
  if (midiFor(low) === null || midiFor(high) === null) return null;
  let lo = low;
  let hi = high;
  if (midiFor(lo) > midiFor(hi)) { lo = high; hi = low; }
  labState.range = { low: lo, high: hi, savedAt: Date.now() };
  persistLabState();
  return { ...labState.range };
}

function starsText(stars) {
  const safe = Math.max(0, Math.min(3, Math.round(Number(stars) || 0)));
  return `${'★'.repeat(safe)}${'☆'.repeat(3 - safe)}`;
}

function songRoot(key) {
  const match = String(key || '').trim().match(/^([A-G][#b]?)/);
  return match ? match[1] : null;
}

function simpleKeyLabel(key) {
  const raw = String(key || '').trim();
  if (!raw) return '';
  const first = raw.split('/')[0].trim();
  const match = first.match(/^([A-G][#b]?)(?:\s+(.*))?$/);
  if (!match) return first;
  const root = match[1];
  const rest = String(match[2] || '').toLowerCase();
  if (rest.includes('minor')) return `${root} minor`;
  if (rest.includes('major')) return `${root} major`;
  if (rest.includes('mixolydian') || rest.includes('dorian') || rest.includes('phrygian')) return `${root} rock key`;
  return root;
}

function hitTargetForSong(song) {
  const root = song ? songRoot(song.key) : null;
  if (!root) return null;
  const note = `${root}3`;
  const midi = midiFor(note);
  const freq = freqFor(note);
  if (midi === null || !freq) return null;
  return { note, midi, freq, root };
}

function hitSongList() {
  const seen = new Set();
  const out = [];
  HIT_SONG_IDS.forEach((id) => {
    const song = getSong(id);
    if (!song || seen.has(id) || !hitTargetForSong(song)) return;
    seen.add(id);
    out.push(song);
  });
  if (out.length < 6) {
    SONGS.filter((song) => hitTargetForSong(song)).slice(0, 30).forEach((song) => {
      if (seen.has(song.id)) return;
      seen.add(song.id);
      out.push(song);
    });
  }
  return out;
}

function breathMarkup() {
  return `
    <section id="sing-breath" class="sheet sing-section" aria-labelledby="sing-breath-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Breath</p>
          <h2 id="sing-breath-title">Breathing drills</h2>
        </div>
        <span class="sing-count">${BREATH_DRILLS.length} short drills · no mic</span>
      </div>
      <p class="sing-lede">Good singing starts with steady air. Sit or stand tall. Breathe from your belly. Never hold your breath or feel dizzy. These drills do not need the mic.</p>
      <div class="sing-warmup-list">
        ${BREATH_DRILLS.map((drill) => `
          <article class="sing-warmup sing-drill" data-breath="${esc(drill.id)}" data-state="idle">
            <div class="sing-warmup-head">
              <div>
                <p class="eyebrow">${esc(drill.tag)}</p>
                <h3>${esc(drill.title)}</h3>
              </div>
              <span class="sing-warmup-time" data-breath-time aria-label="Time left">${formatTime(drill.seconds)}</span>
            </div>
            <p class="sing-warmup-intro">${esc(drill.intro)}</p>
            <div class="sing-breath-pacer" aria-hidden="true">
              <span class="sing-breath-track"></span>
              <span class="sing-breath-dot" data-breath-dot></span>
            </div>
            <ol class="sing-warmup-cues">
              ${drill.cues.map((cue, index) => `
                <li data-breath-cue="${index}">
                  <span class="sing-cue-num" aria-hidden="true">${index + 1}</span>
                  <p>${esc(cue.text)}</p>
                </li>`).join('')}
            </ol>
            <div class="sing-warmup-progress" role="progressbar" aria-label="${esc(drill.title)} progress" aria-valuemin="0" aria-valuemax="${drill.seconds}" aria-valuenow="0">
              <span data-breath-bar style="width:0%"></span>
            </div>
            <p class="sing-warmup-status" data-breath-status role="status" aria-live="polite">Not started.</p>
            <button type="button" class="btn btn-secondary btn-block" data-breath-toggle>Start drill</button>
          </article>`).join('')}
      </div>
    </section>`;
}

function gamesMarkup() {
  return `
    <section id="sing-games" class="sheet sing-section" aria-labelledby="sing-games-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Pitch games</p>
          <h2 id="sing-games-title">Pitch games with stars</h2>
        </div>
        <span class="sing-count">${PITCH_GAMES.length} games · up to 3 stars</span>
      </div>
      <p class="sing-lede">Play short pitch games with the mic. Keep every note soft. Stars are small: 3 for great control, 2 for nice and steady, 1 for a good try. If the mic does not work, tap the fallback button.</p>

      <div class="sing-scroller-picker" role="group" aria-label="Pitch games">
        ${PITCH_GAMES.map((game, index) => `
          <button type="button" class="sing-scroller-ex-btn${index === 0 ? ' is-active' : ''}" data-game-pick="${index}" aria-pressed="${index === 0 ? 'true' : 'false'}">
            <strong>${esc(game.title)}</strong>
            <small>Sing "${esc(game.vowel)}" · best: <span data-game-best="${esc(game.id)}">no stars yet</span></small>
          </button>`).join('')}
      </div>

      <div class="sing-scroller-panel" data-game-panel data-state="idle">
        <div class="sing-scroller-top">
          <div>
            <p class="sing-step-label" data-game-step>Game 1 of ${PITCH_GAMES.length}</p>
            <strong class="sing-scroller-title" data-game-title>${esc(PITCH_GAMES[0].title)}</strong>
          </div>
          <div class="sing-scroller-vowel">
            <span>Sing</span>
            <strong data-game-vowel>"${esc(PITCH_GAMES[0].vowel)}"</strong>
          </div>
        </div>
        <p class="sing-game-sub" data-game-sub>${esc(PITCH_GAMES[0].subtitle)}</p>

        <div class="sing-scroller-stage-wrap">
          <svg class="sing-scroller-stage" data-game-stage viewBox="0 0 ${STAGE_W} ${STAGE_H}" role="img" aria-label="Pitch game notes"></svg>
          <div class="sing-scroller-countdown" data-game-countdown hidden aria-live="assertive">
            <span data-game-count-num>3</span>
            <small>Get ready</small>
          </div>
        </div>

        <div class="sing-scroller-live">
          <span class="sing-live-dot" aria-hidden="true"></span>
          <span data-game-heard>Mic off</span>
          <span class="sing-scroller-cue" data-game-cue>Hold each note</span>
        </div>

        <p class="sing-status" data-game-status role="status" aria-live="polite">Pick a game and tap Start game.</p>

        <div class="sing-controls">
          <button type="button" class="btn btn-primary" data-game-toggle>Start game</button>
          <button type="button" class="btn btn-secondary" data-game-hear>${icon('wave')} <span data-game-hear-label>Hear target note</span></button>
        </div>
        <div class="sing-controls sing-controls-sub">
          <button type="button" class="btn btn-ghost btn-block" data-game-fallback>Mic not working? Use fallback</button>
        </div>

        <div class="sing-fallback-box" data-game-fallback-box hidden>
          <p><strong>No mic? Use your ears.</strong> Hear the target note, sing each note softly, then tap Done. You get your practice tick, but no stars without the mic.</p>
          <button type="button" class="btn btn-secondary btn-block" data-game-fallback-done>Done - I sang it</button>
        </div>
      </div>

      <div class="sing-result-card sing-scroller-result" data-game-result hidden>
        <div class="sing-result-head">
          <span class="tag tag-yellow">Game result</span>
          <strong data-game-score>0%</strong>
        </div>
        <p class="sing-scroller-stars" data-game-stars aria-label="0 stars">☆☆☆</p>
        <p class="sing-result-title" data-game-result-title></p>
        <p class="sing-result-detail" data-game-result-detail></p>
        <p class="sing-coin-line" data-game-coin></p>
        <button type="button" class="btn btn-secondary btn-block" data-game-again>Play again</button>
      </div>
    </section>`;
}

function hitMarkup() {
  const songs = hitSongList();
  const options = songs.length
    ? songs.map((song) => `<option value="${esc(song.id)}">${esc(song.artist)} — ${esc(song.title)} (${esc(simpleKeyLabel(song.key))})</option>`).join('')
    : '<option value="">No songs with a key found</option>';
  return `
    <section id="sing-hit" class="sheet sing-section" aria-labelledby="sing-hit-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Can you hit it?</p>
          <h2 id="sing-hit-title">Can you hit it?</h2>
        </div>
        <span class="sing-count">Song note challenge</span>
      </div>
      <p class="sing-lede">Pick a song from your library. A song key tells you the home notes of the song. We give you one target note from that key. Hear it, then sing "ah" softly. See how close you got. Fewer cents away means closer (cents are tiny pitch steps). Never strain for a high note. Pick another song if it feels tight.</p>

      <div class="sing-hit-picker">
        <label for="sing-hit-song">Pick a song</label>
        <select id="sing-hit-song" data-hit-song>${options}</select>
      </div>
      <p class="sing-hit-meta" data-hit-meta></p>

      <div class="sing-panel" data-hit-panel data-state="idle">
        <div class="sing-target-row">
          <div class="sing-target-block">
            <p class="sing-step-label" data-hit-step>Target note from the song key</p>
            <div class="sing-target-note sing-hit-target" data-hit-target aria-label="Target note">—</div>
            <p class="sing-vowel">Sing "ah" softly</p>
          </div>
          <div class="sing-live-now">
            <span class="sing-live-label">Heard</span>
            <strong data-hit-heard-note>—</strong>
            <small data-hit-heard-detail>waiting for "ah"</small>
          </div>
        </div>

        <div class="sing-meter" data-hit-meter data-tone="off" role="img" aria-label="Pitch bar. Left is flat, right is sharp.">
          <div class="sing-meter-track">
            <span class="sing-meter-mid" aria-hidden="true"></span>
            <span class="sing-meter-needle" aria-hidden="true"></span>
          </div>
          <div class="sing-meter-scale"><span>Flat</span><span>Target</span><span>Sharp</span></div>
        </div>

        <p class="sing-status" data-hit-status role="status" aria-live="polite">Pick a song and tap Start singing.</p>

        <div class="sing-controls">
          <button type="button" class="btn btn-primary" data-hit-toggle>Start singing</button>
          <button type="button" class="btn btn-secondary" data-hit-hear>${icon('wave')} Hear note</button>
        </div>
        <div class="sing-controls sing-controls-sub">
          <button type="button" class="btn btn-ghost btn-block" data-hit-fallback>Mic not working? Use fallback</button>
        </div>

        <div class="sing-fallback-box" data-hit-fallback-box hidden>
          <p><strong>No mic? Use your ears.</strong> Tap Hear note, sing it softly, then tap Done. No stars without the mic.</p>
          <button type="button" class="btn btn-secondary btn-block" data-hit-fallback-done>Done - I sang it</button>
        </div>
      </div>

      <div class="sing-result-card" data-hit-result hidden>
        <div class="sing-result-head">
          <span class="tag tag-yellow">Hit-it result</span>
          <strong data-hit-score>—</strong>
        </div>
        <p class="sing-scroller-stars" data-hit-stars aria-label="0 stars">☆☆☆</p>
        <p class="sing-result-title" data-hit-result-title></p>
        <p class="sing-result-detail" data-hit-result-detail></p>
        <p class="sing-coin-line" data-hit-coin></p>
        <button type="button" class="btn btn-secondary btn-block" data-hit-again>Try again</button>
      </div>

      <p class="sing-hit-best" data-hit-best></p>
    </section>`;
}

function throatMarkup() {
  const block = (when, title) => `
    <div class="sing-throat-group" data-throat-group="${when}">
      <h3>${title}</h3>
      <div class="sing-throat-options" role="group" aria-label="${title}">
        ${THROAT_OPTIONS.map((option) => `
          <button type="button" class="sing-throat-option" data-throat-when="${when}" data-throat-feel="${esc(option.id)}" aria-pressed="false">${esc(option.label)}</button>`).join('')}
      </div>
    </div>`;
  return `
    <section id="sing-throat" class="sheet sing-section sing-throat" aria-labelledby="sing-throat-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Throat check-in</p>
          <h2 id="sing-throat-title">How does your throat feel?</h2>
        </div>
        <span class="sing-count">Before + after</span>
      </div>
      <p class="sing-lede">A quick check before and after singing helps you look after your voice. Pick how it feels. If it hurts, stop and rest. ${esc(THROAT_NOTE)}</p>
      <p class="sing-throat-last" data-throat-last>No check-in yet.</p>
      <div class="sing-throat-groups">
        ${block('before', 'Before singing')}
        ${block('after', 'After singing')}
      </div>
      <div class="sing-throat-advice" data-throat-advice hidden role="status" aria-live="polite">
        <h3 data-throat-advice-title></h3>
        <p data-throat-advice-text></p>
        <p class="fineprint" data-throat-advice-note>${esc(THROAT_NOTE)}</p>
      </div>
    </section>`;
}

function screamPathMarkup() {
  return `
    <section id="sing-scream-path" class="sheet sing-section sing-scream-path" aria-labelledby="sing-scream-path-title">
      <div class="sing-warning sing-warning-top" role="alert">
        <span class="sing-warning-mark" aria-hidden="true">!</span>
        <div>
          <strong>SAFETY RULES</strong>
          <p>Never push through pain. Start quiet and short. Do not do a real hard scream.</p>
        </div>
      </div>

      <div class="section-head">
        <div>
          <p class="eyebrow">Safe scream steps</p>
          <h2 id="sing-scream-path-title">A safe rock sound path</h2>
        </div>
        <span class="sing-count">${SAFE_SCREAM_PATH.length} steps · quiet only</span>
      </div>
      <p class="sing-lede">This path builds a safe rock sound with breath and support. It does not teach a real hard scream. To sound like Corey Taylor, copy his breath, control and power, not a throat scream. Keep every step quiet and short.</p>

      <ul class="sing-path-rules">
        ${SAFE_SCREAM_RULES.map((rule) => `<li><span class="sing-care-dot" aria-hidden="true"></span><span>${esc(rule)}</span></li>`).join('')}
      </ul>

      <div class="sing-path-progress-row">
        <span class="sing-path-progress-text" data-path-progress>0 of ${SAFE_SCREAM_PATH.length} steps done</span>
        <button type="button" class="btn btn-ghost btn-small" data-path-goto-throat>Throat check-in</button>
      </div>

      <ol class="sing-path-steps">
        ${SAFE_SCREAM_PATH.map((step, index) => `
          <li class="sing-path-step" data-path-step="${esc(step.id)}">
            <span class="sing-scream-num" aria-hidden="true">${index + 1}</span>
            <div class="sing-path-step-body">
              <h3>${esc(step.title)}</h3>
              <p>${esc(step.text)}</p>
              <button type="button" class="btn btn-secondary btn-small" data-path-toggle="${esc(step.id)}" aria-pressed="false">Mark step done</button>
            </div>
          </li>`).join('')}
      </ol>
      <p class="fineprint">This is a safe practice path, not a test. Stop if anything hurts. General singing care, not medical advice.</p>
    </section>`;
}

function alongOptionsMarkup() {
  const groups = new Map();
  SONGS.forEach((song) => {
    if (!song || !song.id || !Array.isArray(song.sections) || !song.sections.length) return;
    const artist = song.artist || 'Other';
    if (!groups.has(artist)) groups.set(artist, []);
    groups.get(artist).push(song);
  });
  const artists = [...groups.keys()].sort((a, b) => a.localeCompare(b));
  const preferred = groups.has('Slipknot') ? (getSong('spiders') && groups.get('Slipknot').some((s) => s.id === 'spiders') ? 'spiders' : groups.get('Slipknot')[0].id) : null;
  let html = '';
  artists.forEach((artist) => {
    const songs = groups.get(artist).slice().sort((a, b) => String(a.title).localeCompare(String(b.title)));
    html += `<optgroup label="${esc(artist)}">`;
    songs.forEach((song) => {
      const selected = song.id === preferred ? ' selected' : '';
      html += `<option value="${esc(song.id)}"${selected}>${esc(song.title)}</option>`;
    });
    html += '</optgroup>';
  });
  return html;
}

function alongMarkup() {
  return `
    <section id="sing-along" class="sheet sing-section sing-along" aria-labelledby="sing-along-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Sing-along</p>
          <h2 id="sing-along-title">Sing with the chords</h2>
        </div>
        <span class="sing-count">Chords only · no lyrics</span>
      </div>
      <p class="sing-lede">Pick a song from your library. Follow the chord sections while you sing. The mic gives simple energy feedback (how strong and steady your voice sounds) and shows the note it hears. There are no lyrics here, only chords and section names.</p>

      <div class="sing-along-picker">
        <label for="sing-along-song">Pick a song</label>
        <select id="sing-along-song" data-along-song>${alongOptionsMarkup()}</select>
      </div>
      <div class="sing-along-meta" data-along-meta></div>

      <div class="sing-along-live">
        <span class="sing-live-dot" aria-hidden="true"></span>
        <span data-along-heard>Mic off</span>
        <div class="sing-along-energy">
          <span>Energy</span>
          <div class="sing-level" aria-hidden="true"><span data-along-level></span></div>
          <strong data-along-energy data-energy="off">Off</strong>
        </div>
      </div>

      <p class="sing-status" data-along-status role="status" aria-live="polite">Pick a song and sing along. The mic is optional.</p>

      <div class="sing-controls">
        <button type="button" class="btn btn-primary" data-along-toggle>Start energy feedback</button>
        <button type="button" class="btn btn-secondary" data-along-fallback>Mic off? Sing with the chart</button>
      </div>

      <div class="sing-along-chart" data-along-chart></div>
    </section>`;
}

function gameMidiToY(midi) {
  const clamped = Math.max(MIN_MIDI, Math.min(MAX_MIDI, Number(midi) || MIN_MIDI));
  const usable = STAGE_H - TOP_PAD - BOTTOM_PAD;
  return TOP_PAD + ((MAX_MIDI - clamped) / (MAX_MIDI - MIN_MIDI)) * usable;
}

function setText(el, text) {
  if (el && el.textContent !== text) el.textContent = text;
}

export function mountSingLab(view, hooks = {}) {
  const roots = {
    breath: view.querySelector('[data-sing-lab="breath"]'),
    games: view.querySelector('[data-sing-lab="games"]'),
    hit: view.querySelector('[data-sing-lab="hit-it"]'),
    throat: view.querySelector('[data-sing-lab="throat"]'),
    path: view.querySelector('[data-sing-lab="scream-path"]'),
    along: view.querySelector('[data-sing-lab="sing-along"]')
  };

  if (roots.breath) roots.breath.innerHTML = breathMarkup();
  if (roots.games) roots.games.innerHTML = gamesMarkup();
  if (roots.hit) roots.hit.innerHTML = hitMarkup();
  if (roots.throat) roots.throat.innerHTML = throatMarkup();
  if (roots.path) roots.path.innerHTML = screamPathMarkup();
  if (roots.along) roots.along.innerHTML = alongMarkup();

  let disposed = false;
  let labMic = null;
  let labAudioKind = null;
  let labAudioLoop = 0;
  let micSeq = 0;
  let toneOsc = null;
  let toneGain = null;
  let toneTimer = 0;

  function stopTone() {
    if (toneTimer) {
      window.clearTimeout(toneTimer);
      toneTimer = 0;
    }
    if (toneOsc) {
      try { toneOsc.stop(); } catch { /* already stopped */ }
      toneOsc = null;
    }
    if (toneGain) {
      try { toneGain.disconnect(); } catch { /* already gone */ }
      toneGain = null;
    }
  }

  function playLabTone(freq) {
    stopTone();
    if (!Number.isFinite(freq) || freq <= 0) return;
    try {
      const ctx = primeAudio();
      if (!ctx) return;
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
      toneTimer = window.setTimeout(() => { stopTone(); }, 1000);
    } catch {
      stopTone();
    }
  }

  function closeLabAudio() {
    if (labMic) {
      try { labMic.close(); } catch { /* already closed */ }
      labMic = null;
    }
    if (labAudioLoop) {
      window.clearInterval(labAudioLoop);
      labAudioLoop = 0;
    }
    labAudioKind = null;
  }

  function cancelLabMic() {
    micSeq += 1;
    closeLabAudio();
  }

  async function openLabMic(kind) {
    cancelLabMic();
    const seq = ++micSeq;
    let allowed = false;
    try {
      allowed = await ensureMicIntro();
    } catch {
      allowed = false;
    }
    if (disposed || seq !== micSeq) return { ok: false, reason: 'cancelled' };
    if (!allowed) return { ok: false, reason: 'denied' };
    try {
      const opened = await startMic({ fftSize: 4096 });
      if (disposed || seq !== micSeq) {
        try { opened.close(); } catch { /* already closed */ }
        return { ok: false, reason: 'cancelled' };
      }
      labMic = opened;
      labAudioKind = kind;
      if (!labAudioLoop) labAudioLoop = window.setInterval(labAudioTick, 100);
      return { ok: true };
    } catch (error) {
      if (disposed || seq !== micSeq) return { ok: false, reason: 'cancelled' };
      return { ok: false, reason: 'error', message: micErrorMessage(error) };
    }
  }

  function labAudioTick() {
    if (disposed || !labMic || !labAudioKind) return;
    let buffer;
    try {
      buffer = labMic.read();
    } catch {
      return;
    }
    if (labAudioKind === 'game') updateGameAudio(buffer, labMic.sampleRate, performance.now());
    else if (labAudioKind === 'hit') updateHitAudio(buffer, labMic.sampleRate, performance.now());
    else if (labAudioKind === 'along') updateAlongAudio(buffer, labMic.sampleRate);
  }

  // -------------------------------------------------------------------------
  // Breath drills
  // -------------------------------------------------------------------------

  const breathDom = new Map();
  const breathState = { activeId: null, startedAt: 0, timerId: 0 };

  function resetBreathCard(id, statusText = 'Not started.') {
    const entry = breathDom.get(id);
    if (!entry) return;
    entry.card.dataset.state = 'idle';
    entry.time.textContent = formatTime(entry.def.seconds);
    entry.bar.style.width = '0%';
    entry.progress.setAttribute('aria-valuenow', '0');
    entry.dot.style.left = '0%';
    entry.cues.forEach((cue) => cue.classList.remove('is-active'));
    entry.status.textContent = statusText;
    entry.toggle.textContent = 'Start drill';
    entry.toggle.disabled = false;
  }

  function paintBreath(entry, elapsed) {
    const total = Math.max(1, entry.def.seconds);
    const safe = Math.max(0, Math.min(total, elapsed));
    const percent = (safe / total) * 100;
    entry.time.textContent = formatTime(total - safe);
    entry.bar.style.width = `${percent.toFixed(1)}%`;
    entry.progress.setAttribute('aria-valuenow', String(Math.round(safe)));
    entry.dot.style.left = `${Math.min(100, percent).toFixed(1)}%`;
    let cueIndex = 0;
    entry.def.cues.forEach((cue, index) => {
      if (safe >= cue.at) cueIndex = index;
    });
    entry.cues.forEach((cue, index) => cue.classList.toggle('is-active', index === cueIndex));
  }

  function stopBreath(message = 'Stopped. Rest and start again when ready.') {
    if (!breathState.activeId) return;
    if (breathState.timerId) {
      window.clearInterval(breathState.timerId);
      breathState.timerId = 0;
    }
    const id = breathState.activeId;
    breathState.activeId = null;
    resetBreathCard(id, message);
  }

  function finishBreath() {
    if (!breathState.activeId) return;
    if (breathState.timerId) {
      window.clearInterval(breathState.timerId);
      breathState.timerId = 0;
    }
    const id = breathState.activeId;
    breathState.activeId = null;
    const entry = breathDom.get(id);
    if (!entry) return;
    const reward = recordSingPractice(`breath-${id}`, 1);
    entry.card.dataset.state = 'done';
    entry.time.textContent = '0:00';
    entry.bar.style.width = '100%';
    entry.progress.setAttribute('aria-valuenow', String(entry.def.seconds));
    entry.dot.style.left = '100%';
    entry.cues.forEach((cue) => cue.classList.remove('is-active'));
    entry.status.textContent = `Done! Breathe easy and rest.${reward.coins ? ' +1 coin' : ''}`;
    entry.toggle.textContent = 'Start again';
    entry.toggle.disabled = false;
    playSuccess();
  }

  function breathTick() {
    if (disposed || !breathState.activeId) return;
    const entry = breathDom.get(breathState.activeId);
    if (!entry) return;
    const elapsed = Math.max(0, (Date.now() - breathState.startedAt) / 1000);
    paintBreath(entry, elapsed);
    if (elapsed >= entry.def.seconds) finishBreath();
  }

  function startBreath(id) {
    if (disposed) return;
    const target = breathDom.get(id);
    if (!target) return;
    hooks.stopMain?.();
    stopTone();
    if (breathState.activeId) stopBreath('Stopped.');
    stopGame('Stopped.');
    stopHit('Stopped.');
    stopAlong('Mic off. Follow the chords and keep the beat.');
    cancelLabMic();
    breathDom.forEach((entry, cardId) => resetBreathCard(cardId, cardId === id ? 'Get ready. Follow the cue.' : 'Not started.'));
    breathState.activeId = id;
    breathState.startedAt = Date.now();
    target.card.dataset.state = 'active';
    target.toggle.textContent = 'Stop';
    target.status.textContent = 'Follow the moving dot and the highlighted cue. Keep it soft.';
    if (breathState.timerId) window.clearInterval(breathState.timerId);
    breathState.timerId = window.setInterval(breathTick, 150);
    breathTick();
  }

  if (roots.breath) {
    roots.breath.querySelectorAll('[data-breath]').forEach((card) => {
      const def = BREATH_DRILLS.find((drill) => drill.id === card.dataset.breath);
      if (!def) return;
      const entry = {
        card,
        def,
        time: card.querySelector('[data-breath-time]'),
        bar: card.querySelector('[data-breath-bar]'),
        dot: card.querySelector('[data-breath-dot]'),
        progress: card.querySelector('.sing-warmup-progress'),
        cues: [...card.querySelectorAll('[data-breath-cue]')],
        status: card.querySelector('[data-breath-status]'),
        toggle: card.querySelector('[data-breath-toggle]')
      };
      breathDom.set(def.id, entry);
      entry.toggle.addEventListener('click', () => {
        if (breathState.activeId === def.id) stopBreath('Stopped. Rest and start again when ready.');
        else startBreath(def.id);
      });
      resetBreathCard(def.id);
    });
  }

  // -------------------------------------------------------------------------
  // Pitch games
  // -------------------------------------------------------------------------

  const gameEls = roots.games ? {
    picks: [...roots.games.querySelectorAll('[data-game-pick]')],
    panel: roots.games.querySelector('[data-game-panel]'),
    step: roots.games.querySelector('[data-game-step]'),
    title: roots.games.querySelector('[data-game-title]'),
    vowel: roots.games.querySelector('[data-game-vowel]'),
    sub: roots.games.querySelector('[data-game-sub]'),
    stage: roots.games.querySelector('[data-game-stage]'),
    countdown: roots.games.querySelector('[data-game-countdown]'),
    countNum: roots.games.querySelector('[data-game-count-num]'),
    heard: roots.games.querySelector('[data-game-heard]'),
    cue: roots.games.querySelector('[data-game-cue]'),
    status: roots.games.querySelector('[data-game-status]'),
    toggle: roots.games.querySelector('[data-game-toggle]'),
    hear: roots.games.querySelector('[data-game-hear]'),
    hearLabel: roots.games.querySelector('[data-game-hear-label]'),
    fallback: roots.games.querySelector('[data-game-fallback]'),
    fallbackBox: roots.games.querySelector('[data-game-fallback-box]'),
    fallbackDone: roots.games.querySelector('[data-game-fallback-done]'),
    result: roots.games.querySelector('[data-game-result]'),
    score: roots.games.querySelector('[data-game-score]'),
    stars: roots.games.querySelector('[data-game-stars]'),
    resultTitle: roots.games.querySelector('[data-game-result-title]'),
    resultDetail: roots.games.querySelector('[data-game-result-detail]'),
    coin: roots.games.querySelector('[data-game-coin]'),
    again: roots.games.querySelector('[data-game-again]')
  } : null;

  const game = {
    index: 0,
    phase: 'idle',
    timeline: null,
    noteEls: [],
    trailEl: null,
    dotEl: null,
    matchNote: 'G3',
    countdownStart: 0,
    startedAt: 0,
    elapsed: 0,
    lastAudioAt: 0,
    inTuneMs: 0,
    voicedMs: 0,
    noteHits: [],
    samples: [],
    currentInTune: false,
    smoothCents: 0,
    hasCents: false,
    bestAbs: Infinity,
    bestCents: 0,
    ignoreUntil: 0,
    raf: 0
  };

  function currentGameDef() {
    return PITCH_GAMES[game.index] || PITCH_GAMES[0];
  }

  function pickMatchNote(def) {
    if (!def || def.mode !== 'match' || !Array.isArray(def.matchChoices) || !def.matchChoices.length) return null;
    return def.matchChoices[Math.floor(Math.random() * def.matchChoices.length)];
  }

  function buildGameTimeline() {
    const def = currentGameDef();
    let source = def.notes;
    if (def.mode === 'match') {
      const noteName = game.matchNote || 'G3';
      source = [{ note: noteName, beat: 0, beats: 4, midi: midiFor(noteName), freq: freqFor(noteName) }];
    }
    const beatSec = def.beatMs / 1000;
    const notes = source.map((note, index) => ({
      ...note,
      index,
      startSec: note.beat * beatSec,
      durSec: note.beats * beatSec,
      endSec: (note.beat + note.beats) * beatSec
    }));
    const totalBeats = notes.reduce((max, note) => Math.max(max, note.beat + note.beats), 0);
    const totalSec = totalBeats * beatSec;
    const pxPerSec = (STAGE_W - PLAYHEAD_X) / totalSec;
    const totalTargetMs = notes.reduce((sum, note) => sum + note.durSec * 1000, 0);
    return { def, notes, beatSec, totalSec, pxPerSec, totalTargetMs };
  }

  function activeGameNote(elapsed) {
    if (!game.timeline) return null;
    for (const note of game.timeline.notes) {
      if (elapsed >= note.startSec && elapsed < note.endSec) return note;
    }
    return null;
  }

  function setupGameStage() {
    if (!gameEls) return;
    const timeline = game.timeline;
    if (!timeline) return;
    const lanes = [['G3', 55], ['A3', 57], ['B3', 59], ['C4', 60]];
    const lanesMarkup = lanes.map(([name, midi]) => {
      const y = gameMidiToY(midi);
      return `<line x1="0" y1="${y.toFixed(1)}" x2="${STAGE_W}" y2="${y.toFixed(1)}"></line><text x="6" y="${(y - 5).toFixed(1)}">${name}</text>`;
    }).join('');
    const notesMarkup = timeline.notes.map((note, index) => `
      <g class="sing-scroller-note" data-game-note="${index}">
        <rect rx="10" ry="10"></rect>
        <text text-anchor="middle" dominant-baseline="middle">${esc(note.note)}</text>
      </g>`).join('');
    gameEls.stage.innerHTML = `
      <g class="sing-scroller-lanes">
        ${lanesMarkup}
        <line class="sing-scroller-playhead" x1="${PLAYHEAD_X}" y1="6" x2="${PLAYHEAD_X}" y2="${STAGE_H - 6}"></line>
      </g>
      ${notesMarkup}
      <polyline class="sing-scroller-trail" points=""></polyline>
      <circle class="sing-scroller-dot" cx="${PLAYHEAD_X}" cy="110" r="7" opacity="0"></circle>`;
    game.noteEls = [...gameEls.stage.querySelectorAll('[data-game-note]')].map((g) => ({
      g,
      rect: g.querySelector('rect'),
      text: g.querySelector('text')
    }));
    game.trailEl = gameEls.stage.querySelector('.sing-scroller-trail');
    game.dotEl = gameEls.stage.querySelector('.sing-scroller-dot');
    paintGameFrame(0);
  }

  function paintGameFrame(elapsed) {
    if (!gameEls || !game.timeline) return;
    const timeline = game.timeline;
    const safeElapsed = Math.max(0, Number(elapsed) || 0);
    const active = activeGameNote(safeElapsed);
    const activeIndex = active ? active.index : -1;
    timeline.notes.forEach((note, index) => {
      const el = game.noteEls[index];
      if (!el) return;
      const x = PLAYHEAD_X + (note.startSec - safeElapsed) * timeline.pxPerSec;
      const w = Math.max(18, note.durSec * timeline.pxPerSec - 4);
      const y = gameMidiToY(note.midi) - BAR_H / 2;
      el.rect.setAttribute('x', x.toFixed(1));
      el.rect.setAttribute('y', y.toFixed(1));
      el.rect.setAttribute('width', w.toFixed(1));
      el.rect.setAttribute('height', String(BAR_H));
      el.text.setAttribute('x', (x + w / 2).toFixed(1));
      el.text.setAttribute('y', (y + BAR_H / 2 + 1).toFixed(1));
      let state = 'upcoming';
      if (safeElapsed >= note.endSec) state = ((game.noteHits[index] || 0) > 0) ? 'done-hit' : 'done';
      else if (index === activeIndex) state = game.currentInTune ? 'hit' : 'active';
      el.g.dataset.state = state;
    });
    const points = [];
    for (const sample of game.samples) {
      if (safeElapsed - sample.t > TRAIL_SEC) continue;
      const rawX = PLAYHEAD_X + (sample.t - safeElapsed) * timeline.pxPerSec;
      const x = Math.min(PLAYHEAD_X, rawX);
      if (x < -20 || x > STAGE_W + 20) continue;
      points.push(`${x.toFixed(1)},${gameMidiToY(sample.midi).toFixed(1)}`);
    }
    if (game.trailEl) game.trailEl.setAttribute('points', points.join(' '));
    const latest = game.samples[game.samples.length - 1];
    const showDot = latest && safeElapsed - latest.t <= 0.45;
    if (game.dotEl) {
      if (showDot) {
        game.dotEl.setAttribute('cx', String(PLAYHEAD_X));
        game.dotEl.setAttribute('cy', gameMidiToY(latest.midi).toFixed(1));
        game.dotEl.setAttribute('opacity', '1');
      } else {
        game.dotEl.setAttribute('opacity', '0');
      }
    }
    gameEls.stage.classList.toggle('is-tune', !!game.currentInTune);
    const cueText = active
      ? `Sing "${timeline.def.vowel}" on ${active.note}`
      : safeElapsed > 0 ? 'Listen' : 'Get ready';
    setText(gameEls.cue, cueText);
  }

  function paintGameBest(id) {
    if (!roots.games) return;
    const el = roots.games.querySelector(`[data-game-best="${id}"]`);
    if (!el) return;
    const best = Number(labState.gameBest[id]) || 0;
    el.textContent = best ? starsText(best) : 'no stars yet';
  }

  function paintGameState(message = '') {
    if (!gameEls) return;
    const def = currentGameDef();
    setText(gameEls.step, `Game ${game.index + 1} of ${PITCH_GAMES.length}`);
    setText(gameEls.title, def.title);
    setText(gameEls.vowel, `"${def.vowel}"`);
    let sub = def.subtitle;
    if (def.mode === 'match') sub = `${def.subtitle} Target note: ${game.matchNote || '—'}.`;
    setText(gameEls.sub, sub);
    gameEls.hearLabel.textContent = def.mode === 'match'
      ? `Hear ${game.matchNote || 'note'}`
      : `Hear ${game.timeline && game.timeline.notes[0] ? game.timeline.notes[0].note : 'note'}`;

    gameEls.panel.dataset.state = game.phase;
    gameEls.toggle.disabled = game.phase === 'starting';
    gameEls.toggle.textContent = game.phase === 'idle' ? 'Start game'
      : game.phase === 'starting' ? 'Starting...'
      : game.phase === 'countdown' || game.phase === 'running' ? 'Stop'
      : 'Play again';

    if (message) {
      setText(gameEls.status, message);
    } else if (game.phase === 'idle') {
      setText(gameEls.status, def.mode === 'match'
        ? 'Tap Hear target note, then Start game. Sing "ah" softly.'
        : 'Tap Start game. Sing every note softly.');
    } else if (game.phase === 'starting') {
      setText(gameEls.status, 'Starting the mic... Tap Allow when your phone asks.');
    } else if (game.phase === 'countdown') {
      setText(gameEls.status, 'Get ready...');
    } else if (game.phase === 'running') {
      setText(gameEls.status, `Sing "${def.vowel}" softly and follow the notes. Stop any time.`);
    } else if (game.phase === 'complete') {
      setText(gameEls.status, 'Game complete. Read your result below.');
    }
  }

  function resetGameRoundState() {
    Object.assign(game, {
      countdownStart: 0,
      startedAt: 0,
      elapsed: 0,
      lastAudioAt: 0,
      inTuneMs: 0,
      voicedMs: 0,
      noteHits: [],
      samples: [],
      currentInTune: false,
      smoothCents: 0,
      hasCents: false,
      bestAbs: Infinity,
      bestCents: 0,
      ignoreUntil: 0
    });
  }

  async function startGame() {
    if (disposed || !gameEls) return;
    hooks.stopMain?.();
    stopTone();
    stopBreath('Stopped.');
    stopHit('Stopped.');
    stopAlong('Mic off. Follow the chords and keep the beat.');
    if (game.phase === 'starting' || game.phase === 'countdown' || game.phase === 'running') stopGame('Stopped.');
    const def = currentGameDef();
    if (def.mode === 'match') game.matchNote = pickMatchNote(def);
    resetGameRoundState();
    game.timeline = buildGameTimeline();
    game.noteHits = new Array(game.timeline.notes.length).fill(0);
    game.phase = 'starting';
    gameEls.result.hidden = true;
    gameEls.fallbackBox.hidden = true;
    gameEls.countdown.hidden = true;
    setText(gameEls.heard, 'Mic off');
    paintGameState('Starting the mic...');
    setupGameStage();
    const req = await openLabMic('game');
    if (disposed || game.phase !== 'starting') return;
    if (!req.ok) {
      cancelLabMic();
      game.phase = 'idle';
      gameEls.fallbackBox.hidden = false;
      const reason = req.message || 'The mic did not start.';
      paintGameState(req.reason === 'denied'
        ? 'Mic is off. Allow the mic for stars, or use the fallback below.'
        : `${reason}${/fallback/i.test(reason) ? '' : ' Use the fallback below.'}`);
      return;
    }
    game.phase = 'countdown';
    game.countdownStart = performance.now();
    gameEls.countdown.hidden = false;
    setText(gameEls.countNum, '3');
    if (def.mode === 'match') {
      game.ignoreUntil = performance.now() + 1100;
      playLabTone(freqFor(game.matchNote));
    }
    paintGameState();
    if (game.raf) cancelAnimationFrame(game.raf);
    game.raf = requestAnimationFrame(gameFrame);
  }

  function gameFrame(now) {
    if (disposed || !gameEls) return;
    if (game.phase === 'countdown') {
      const left = GAME_COUNTDOWN_MS - (now - game.countdownStart);
      if (left > 0) {
        setText(gameEls.countNum, String(Math.max(1, Math.ceil(left / 1000))));
        game.raf = requestAnimationFrame(gameFrame);
        return;
      }
      game.phase = 'running';
      gameEls.countdown.hidden = true;
      game.startedAt = now;
      game.elapsed = 0;
      game.lastAudioAt = 0;
      paintGameState();
      game.raf = requestAnimationFrame(gameFrame);
      return;
    }
    if (game.phase !== 'running') return;
    const elapsed = Math.max(0, (now - game.startedAt) / 1000);
    game.elapsed = elapsed;
    if (!game.timeline || elapsed >= game.timeline.totalSec) {
      paintGameFrame(game.timeline ? game.timeline.totalSec : 0);
      finishGame(false);
      return;
    }
    paintGameFrame(elapsed);
    game.raf = requestAnimationFrame(gameFrame);
  }

  function updateGameAudio(buffer, sampleRate, nowMs) {
    if (game.phase !== 'running' || !game.timeline) return;
    if (nowMs < game.ignoreUntil) return;
    const elapsed = Math.max(0, (performance.now() - game.startedAt) / 1000);
    if (elapsed <= 0 || elapsed > game.timeline.totalSec) return;
    const active = activeGameNote(elapsed);
    if (!active) return;
    const rms = bufferRms(buffer);
    if (rms < PITCH_OPTIONS.minRms) return;
    const result = detectPitch(buffer, sampleRate, PITCH_OPTIONS);
    if (!result) return;
    const cents = centsBetween(result.frequency, active.freq);
    if (!Number.isFinite(cents)) return;
    game.smoothCents = game.hasCents ? game.smoothCents * 0.65 + cents * 0.35 : cents;
    game.hasCents = true;
    const rawMidi = 69 + 12 * Math.log2(result.frequency / 440);
    game.samples.push({ t: elapsed, midi: rawMidi });
    if (game.samples.length > 180) game.samples.shift();
    const note = frequencyToNote(result.frequency);
    const away = Math.abs(Math.round(game.smoothCents));
    setText(gameEls.heard, `${note.name}${note.octave} · ${away} cents ${game.smoothCents < 0 ? 'flat' : 'sharp'}`);
    const dt = game.lastAudioAt ? Math.min(200, Math.max(0, nowMs - game.lastAudioAt)) : 100;
    game.lastAudioAt = nowMs;
    game.voicedMs += dt;
    if (Math.abs(game.smoothCents) <= IN_TUNE_CENTS) {
      game.inTuneMs += dt;
      game.noteHits[active.index] = (game.noteHits[active.index] || 0) + dt;
      game.currentInTune = true;
    } else {
      game.currentInTune = false;
    }
    const abs = Math.abs(game.smoothCents);
    if (abs < game.bestAbs) {
      game.bestAbs = abs;
      game.bestCents = game.smoothCents;
    }
  }

  function finishGame(fallback = false) {
    if (!gameEls || game.phase === 'complete') return;
    if (game.raf) {
      cancelAnimationFrame(game.raf);
      game.raf = 0;
    }
    cancelLabMic();
    gameEls.countdown.hidden = true;
    gameEls.fallbackBox.hidden = true;
    game.phase = 'complete';
    game.currentInTune = false;
    gameEls.stage.classList.remove('is-tune');
    const def = currentGameDef();
    const timeline = game.timeline;
    let stars = 0;
    let title = '';
    let detail = '';
    let scoreText = '';
    if (fallback) {
      title = 'Practice done';
      detail = 'Mic is off, so no stars this time. Hear the target note and sing it softly when you are ready.';
      scoreText = 'By ear';
    } else {
      const totalMs = timeline ? timeline.totalTargetMs : 0;
      const percent = totalMs ? Math.max(0, Math.min(100, Math.round((game.inTuneMs / totalMs) * 100))) : 0;
      scoreText = `${percent}%`;
      if (game.voicedMs < 120) {
        title = 'I did not hear a clear note.';
        detail = 'Move the phone closer, sing softly, and try again. Or use the fallback button.';
      } else {
        stars = starsForPercent(percent);
        title = stars >= 3 ? 'Great control!' : stars === 2 ? 'Nice and steady.' : stars === 1 ? 'Good try. Keep it soft.' : 'Every try helps. Rest and try again.';
        if (def.mode === 'match') {
          detail = Number.isFinite(game.bestAbs)
            ? `${closenessWords(game.bestCents)} Target was ${game.matchNote}.`
            : `Target was ${game.matchNote}. Keep it soft and try again.`;
        } else {
          detail = `You held the notes in tune for ${percent}% of the time. Soft and steady wins.`;
        }
      }
    }
    const reward = recordSingPractice(`game-${def.id}`, 1);
    if (!fallback && stars > 0) {
      const previous = Number(labState.gameBest[def.id]) || 0;
      if (stars > previous) {
        labState.gameBest[def.id] = stars;
        persistLabState();
        paintGameBest(def.id);
      }
    }
    gameEls.score.textContent = scoreText;
    gameEls.stars.textContent = fallback ? '☆☆☆' : starsText(stars);
    gameEls.stars.setAttribute('aria-label', fallback ? '0 stars' : `${stars} of 3 stars`);
    gameEls.resultTitle.textContent = title;
    gameEls.resultDetail.textContent = detail;
    gameEls.coin.textContent = reward.coins ? '+1 coin' : '';
    gameEls.result.hidden = false;
    setText(gameEls.heard, 'Mic off');
    setText(gameEls.cue, fallback ? 'No mic' : 'Done');
    paintGameState(fallback ? 'Practice done by ear. No stars this time.' : 'Game complete. Read your result below.');
    if (!fallback && stars > 0) playSuccess();
    else playStep();
  }

  function stopGame(message = 'Stopped. Tap Start game when ready.') {
    if (!gameEls) return;
    const active = game.phase === 'starting' || game.phase === 'countdown' || game.phase === 'running';
    if (!active) return;
    if (game.raf) {
      cancelAnimationFrame(game.raf);
      game.raf = 0;
    }
    cancelLabMic();
    gameEls.countdown.hidden = true;
    game.phase = 'idle';
    game.ignoreUntil = 0;
    game.currentInTune = false;
    game.samples = [];
    game.hasCents = false;
    setText(gameEls.heard, 'Mic off');
    setText(gameEls.cue, 'Get ready');
    gameEls.stage.classList.remove('is-tune');
    if (game.timeline) paintGameFrame(0);
    paintGameState(message);
  }

  function hearGameTarget() {
    if (disposed || !gameEls) return;
    const def = currentGameDef();
    const name = def.mode === 'match' ? game.matchNote : (def.notes[0] && def.notes[0].note);
    if (!name) return;
    const freq = freqFor(name);
    if (!freq) return;
    const now = performance.now();
    game.ignoreUntil = now + 1100;
    game.hasCents = false;
    game.smoothCents = 0;
    playLabTone(freq);
    setText(gameEls.cue, `Listen: ${name}`);
    if (game.phase === 'idle' || game.phase === 'complete') {
      paintGameState(`Listen to ${name}. Then tap ${game.phase === 'complete' ? 'Play again' : 'Start game'} and sing it softly.`);
    } else if (game.phase === 'running' || game.phase === 'countdown') {
      paintGameState(`Listen to ${name}. Then sing it back softly.`);
    }
  }

  function selectGame(next) {
    if (!gameEls) return;
    const def = PITCH_GAMES[next];
    if (!def || next === game.index) return;
    if (game.phase === 'starting' || game.phase === 'countdown' || game.phase === 'running') {
      stopGame('Stopped.');
    }
    game.index = next;
    game.phase = 'idle';
    resetGameRoundState();
    const nextDef = currentGameDef();
    if (nextDef.mode === 'match') game.matchNote = pickMatchNote(nextDef);
    game.timeline = buildGameTimeline();
    game.noteHits = new Array(game.timeline.notes.length).fill(0);
    gameEls.result.hidden = true;
    gameEls.fallbackBox.hidden = true;
    gameEls.countdown.hidden = true;
    gameEls.picks.forEach((button, index) => {
      const on = index === next;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    setText(gameEls.heard, 'Mic off');
    setText(gameEls.cue, 'Get ready');
    setupGameStage();
    paintGameState();
  }

  if (gameEls) {
    game.matchNote = pickMatchNote(currentGameDef());
    game.timeline = buildGameTimeline();
    game.noteHits = new Array(game.timeline.notes.length).fill(0);
    PITCH_GAMES.forEach((def) => paintGameBest(def.id));
    setupGameStage();
    paintGameState();

    gameEls.picks.forEach((button) => {
      button.addEventListener('click', () => {
        selectGame(Number(button.dataset.gamePick));
      });
    });
    gameEls.toggle.addEventListener('click', () => {
      if (game.phase === 'starting') return;
      if (game.phase === 'countdown' || game.phase === 'running') {
        stopGame('Stopped. Rest and start again when ready.');
        return;
      }
      startGame();
    });
    gameEls.hear.addEventListener('click', hearGameTarget);
    gameEls.again.addEventListener('click', () => { startGame(); });
    gameEls.fallback.addEventListener('click', () => {
      gameEls.fallbackBox.hidden = !gameEls.fallbackBox.hidden;
    });
    gameEls.fallbackDone.addEventListener('click', () => {
      if (game.phase === 'complete') return;
      if (game.phase === 'starting') {
        cancelLabMic();
        game.phase = 'idle';
      } else if (game.phase === 'countdown' || game.phase === 'running') {
        if (game.raf) {
          cancelAnimationFrame(game.raf);
          game.raf = 0;
        }
        cancelLabMic();
        gameEls.countdown.hidden = true;
        game.phase = 'idle';
      }
      if (!game.timeline) {
        game.timeline = buildGameTimeline();
        setupGameStage();
      }
      finishGame(true);
    });
  }

  // -------------------------------------------------------------------------
  // Can you hit it?
  // -------------------------------------------------------------------------

  const hitSongs = hitSongList();
  const hitEls = roots.hit ? {
    select: roots.hit.querySelector('[data-hit-song]'),
    meta: roots.hit.querySelector('[data-hit-meta]'),
    panel: roots.hit.querySelector('[data-hit-panel]'),
    target: roots.hit.querySelector('[data-hit-target]'),
    heardNote: roots.hit.querySelector('[data-hit-heard-note]'),
    heardDetail: roots.hit.querySelector('[data-hit-heard-detail]'),
    meter: roots.hit.querySelector('[data-hit-meter]'),
    status: roots.hit.querySelector('[data-hit-status]'),
    toggle: roots.hit.querySelector('[data-hit-toggle]'),
    hear: roots.hit.querySelector('[data-hit-hear]'),
    fallback: roots.hit.querySelector('[data-hit-fallback]'),
    fallbackBox: roots.hit.querySelector('[data-hit-fallback-box]'),
    fallbackDone: roots.hit.querySelector('[data-hit-fallback-done]'),
    result: roots.hit.querySelector('[data-hit-result]'),
    score: roots.hit.querySelector('[data-hit-score]'),
    stars: roots.hit.querySelector('[data-hit-stars]'),
    resultTitle: roots.hit.querySelector('[data-hit-result-title]'),
    resultDetail: roots.hit.querySelector('[data-hit-result-detail]'),
    coin: roots.hit.querySelector('[data-hit-coin]'),
    again: roots.hit.querySelector('[data-hit-again]'),
    best: roots.hit.querySelector('[data-hit-best]')
  } : null;

  const hit = {
    songId: hitSongs.length ? hitSongs[0].id : null,
    target: hitSongs.length ? hitTargetForSong(hitSongs[0]) : null,
    phase: 'idle',
    bestAbs: Infinity,
    bestCents: 0,
    smoothCents: 0,
    hasCents: false,
    holdSince: 0,
    ignoreUntil: 0
  };

  function currentHitSong() {
    return hitSongs.find((song) => song.id === hit.songId) || null;
  }

  function paintHitMeter(cents, active) {
    if (!hitEls || !hitEls.meter) return;
    if (!active) {
      hitEls.meter.style.setProperty('--sing-needle', '50%');
      hitEls.meter.dataset.tone = 'off';
      return;
    }
    const clamped = Math.max(-150, Math.min(150, Number(cents) || 0));
    const position = 50 + (clamped / 150) * 44;
    hitEls.meter.style.setProperty('--sing-needle', `${position.toFixed(2)}%`);
    hitEls.meter.dataset.tone = Math.abs(clamped) <= IN_TUNE_CENTS ? 'tune' : clamped < 0 ? 'flat' : 'sharp';
  }

  function paintHitBest() {
    if (!hitEls || !hitEls.best) return;
    const song = currentHitSong();
    const best = song ? labState.hitBest[song.id] : null;
    if (best && best.stars) {
      hitEls.best.textContent = `Best on this song: ${starsText(best.stars)} — ${best.cents} cents away.`;
    } else {
      hitEls.best.textContent = 'No saved score for this song yet.';
    }
  }

  function paintHitState(message = '') {
    if (!hitEls) return;
    const target = hit.target;
    hitEls.panel.dataset.state = hit.phase;
    hitEls.toggle.disabled = hit.phase === 'starting';
    hitEls.toggle.textContent = hit.phase === 'idle' ? 'Start singing'
      : hit.phase === 'starting' ? 'Starting...'
      : hit.phase === 'listening' ? 'Stop and see score'
      : 'Try again';
    if (message) {
      setText(hitEls.status, message);
    } else if (hit.phase === 'idle') {
      setText(hitEls.status, target
        ? `Tap Hear note, then Start singing. Sing "ah" softly on ${target.note}.`
        : 'No song with a key was found. Pick another song or use Sing-along.');
    } else if (hit.phase === 'starting') {
      setText(hitEls.status, 'Starting the mic... Tap Allow when your phone asks.');
    } else if (hit.phase === 'listening') {
      setText(hitEls.status, target
        ? `Listening. Sing "ah" softly on ${target.note}. Hold it steady for a moment.`
        : 'Listening.');
    } else if (hit.phase === 'complete') {
      setText(hitEls.status, 'Result below. Rest and try again when ready.');
    }
  }

  function paintHitSong(message = '') {
    if (!hitEls) return;
    const song = currentHitSong();
    const target = song ? hitTargetForSong(song) : null;
    hit.target = target;
    if (song) {
      setText(hitEls.meta, `${song.artist} — ${song.title}. Song key: ${simpleKeyLabel(song.key)}. Target note from the song key: ${target ? target.note : '—'}.`);
      hitEls.target.textContent = target ? target.note : '—';
      hitEls.target.setAttribute('aria-label', target ? `Target note ${target.note}` : 'No target note');
    } else {
      setText(hitEls.meta, 'Pick a song from the list.');
      hitEls.target.textContent = '—';
    }
    setText(hitEls.heardNote, '—');
    setText(hitEls.heardDetail, 'waiting for "ah"');
    paintHitMeter(0, false);
    paintHitBest();
    paintHitState(message || (song ? `Ready for ${song.title}. Hear the note, then sing it softly.` : 'Pick a song.'));
  }

  async function startHit() {
    if (disposed || !hitEls) return;
    if (!hit.target) {
      paintHitState('Pick a song with a key first.');
      return;
    }
    hooks.stopMain?.();
    stopTone();
    stopBreath('Stopped.');
    if (game.phase === 'starting' || game.phase === 'countdown' || game.phase === 'running') stopGame('Stopped.');
    stopAlong('Mic off. Follow the chords and keep the beat.');
    if (hit.phase === 'starting' || hit.phase === 'listening') stopHit('Stopped.');
    hit.phase = 'starting';
    hit.bestAbs = Infinity;
    hit.bestCents = 0;
    hit.smoothCents = 0;
    hit.hasCents = false;
    hit.holdSince = 0;
    hit.ignoreUntil = 0;
    hitEls.result.hidden = true;
    hitEls.fallbackBox.hidden = true;
    setText(hitEls.heardNote, '—');
    setText(hitEls.heardDetail, 'waiting for "ah"');
    paintHitMeter(0, false);
    paintHitState('Starting the mic...');
    const req = await openLabMic('hit');
    if (disposed || hit.phase !== 'starting') return;
    if (!req.ok) {
      cancelLabMic();
      hit.phase = 'idle';
      hitEls.fallbackBox.hidden = false;
      const reason = req.message || 'The mic did not start.';
      paintHitState(req.reason === 'denied'
        ? 'Mic is off. Allow the mic for your score, or use the fallback below.'
        : `${reason}${/fallback/i.test(reason) ? '' : ' Use the fallback below.'}`);
      return;
    }
    hit.phase = 'listening';
    hit.ignoreUntil = performance.now() + 250;
    paintHitState();
  }

  function updateHitAudio(buffer, sampleRate, now) {
    if (hit.phase !== 'listening' || !hit.target) return;
    if (now < hit.ignoreUntil) return;
    const rms = bufferRms(buffer);
    if (rms < PITCH_OPTIONS.minRms) {
      hit.holdSince = 0;
      return;
    }
    const result = detectPitch(buffer, sampleRate, PITCH_OPTIONS);
    if (!result) return;
    const cents = centsBetween(result.frequency, hit.target.freq);
    if (!Number.isFinite(cents)) return;
    hit.smoothCents = hit.hasCents ? hit.smoothCents * 0.65 + cents * 0.35 : cents;
    hit.hasCents = true;
    const abs = Math.abs(hit.smoothCents);
    if (abs < hit.bestAbs) {
      hit.bestAbs = abs;
      hit.bestCents = hit.smoothCents;
    }
    const note = frequencyToNote(result.frequency);
    setText(hitEls.heardNote, `${note.name}${note.octave}`);
    const away = Math.abs(Math.round(hit.smoothCents));
    const detail = away <= 3 ? 'on target' : `${away} cents ${hit.smoothCents < 0 ? 'flat' : 'sharp'}`;
    setText(hitEls.heardDetail, detail);
    paintHitMeter(hit.smoothCents, true);
    if (Math.abs(hit.smoothCents) <= IN_TUNE_CENTS) {
      if (!hit.holdSince) hit.holdSince = now;
      if (now - hit.holdSince >= HOLD_MS) finishHit(false, { matched: true });
    } else {
      hit.holdSince = 0;
    }
  }

  function finishHit(fallback = false, options = {}) {
    if (!hitEls || hit.phase === 'complete') return;
    cancelLabMic();
    hit.phase = 'complete';
    hit.holdSince = 0;
    hit.ignoreUntil = 0;
    const song = currentHitSong();
    if (!song || !hit.target) return;
    const targetNote = hit.target.note;
    paintHitMeter(0, false);
    setText(hitEls.heardDetail, 'result below');
    let stars = 0;
    let title = '';
    let detail = '';
    let scoreText = '';
    if (fallback) {
      title = 'Practice done';
      detail = `Mic is off. Tap Hear note and sing ${targetNote} softly when you are ready. No stars without the mic.`;
      scoreText = 'By ear';
    } else if (options.matched) {
      stars = 3;
      title = `You hit ${targetNote}!`;
      detail = 'Spot on. You matched the target note. Keep it soft and easy.';
      scoreText = 'Matched';
    } else if (!Number.isFinite(hit.bestAbs)) {
      title = 'No clear note heard.';
      detail = `Move the phone closer and sing "ah" softly on ${targetNote}. Or use the fallback button.`;
      scoreText = '—';
    } else {
      const abs = hit.bestAbs;
      stars = abs <= 30 ? 3 : abs <= 60 ? 2 : abs <= 120 ? 1 : 0;
      title = stars === 3 ? 'Very close!' : stars === 2 ? 'Nice try.' : stars === 1 ? 'Good effort.' : 'Keep it soft and try again.';
      detail = `${closenessWords(hit.bestCents)} Target was ${targetNote}.`;
      scoreText = `${Math.round(abs)} cents away`;
    }
    const rewardId = fallback ? 'hit-fallback' : `hit-${song.id}`;
    const reward = recordSingPractice(rewardId, 1);
    if (!fallback && stars > 0 && Number.isFinite(hit.bestAbs)) {
      const cents = Math.round(hit.bestAbs);
      const previous = labState.hitBest[song.id];
      if (!previous || stars > previous.stars || (stars === previous.stars && cents < previous.cents)) {
        labState.hitBest[song.id] = { stars, cents };
        persistLabState();
      }
    }
    paintHitBest();
    hitEls.score.textContent = scoreText;
    hitEls.stars.textContent = starsText(stars);
    hitEls.stars.setAttribute('aria-label', `${stars} of 3 stars`);
    hitEls.resultTitle.textContent = title;
    hitEls.resultDetail.textContent = detail;
    hitEls.coin.textContent = reward.coins ? '+1 coin' : '';
    hitEls.result.hidden = false;
    hitEls.fallbackBox.hidden = true;
    setText(hitEls.heardNote, '—');
    paintHitState(fallback ? 'Practice done by ear. No stars this time.' : 'Result below. Rest and try again when ready.');
    if (stars > 0) playSuccess();
    else playStep();
  }

  function stopHit(message = 'Stopped. Tap Start singing when ready.') {
    if (!hitEls) return;
    const active = hit.phase === 'starting' || hit.phase === 'listening';
    if (!active) return;
    cancelLabMic();
    hit.phase = 'idle';
    hit.holdSince = 0;
    hit.hasCents = false;
    hit.ignoreUntil = 0;
    paintHitMeter(0, false);
    setText(hitEls.heardNote, '—');
    setText(hitEls.heardDetail, 'waiting for "ah"');
    paintHitState(message);
  }

  function hearHitTarget() {
    if (disposed || !hitEls || !hit.target) return;
    hit.ignoreUntil = performance.now() + 1100;
    hit.holdSince = 0;
    hit.hasCents = false;
    hit.smoothCents = 0;
    playLabTone(hit.target.freq);
    if (hit.phase === 'listening') {
      paintHitState(`Listen to ${hit.target.note}. Then sing it back softly.`);
    } else if (hit.phase === 'idle' || hit.phase === 'complete') {
      paintHitState(`Listen to ${hit.target.note}. Then tap Start singing and sing it softly.`);
    }
  }

  function selectHitSong(songId) {
    if (!hitEls) return;
    if (hit.phase === 'starting' || hit.phase === 'listening') stopHit('Stopped.');
    hit.songId = songId;
    hit.phase = 'idle';
    hit.bestAbs = Infinity;
    hit.bestCents = 0;
    hit.hasCents = false;
    hit.holdSince = 0;
    hit.ignoreUntil = 0;
    hitEls.result.hidden = true;
    hitEls.fallbackBox.hidden = true;
    paintHitSong();
  }

  if (hitEls) {
    if (hit.songId) hitEls.select.value = hit.songId;
    paintHitSong();
    hitEls.select.addEventListener('change', () => selectHitSong(hitEls.select.value));
    hitEls.toggle.addEventListener('click', () => {
      if (hit.phase === 'starting') return;
      if (hit.phase === 'listening') {
        finishHit(false);
        return;
      }
      startHit();
    });
    hitEls.hear.addEventListener('click', hearHitTarget);
    hitEls.again.addEventListener('click', () => { startHit(); });
    hitEls.fallback.addEventListener('click', () => {
      hitEls.fallbackBox.hidden = !hitEls.fallbackBox.hidden;
    });
    hitEls.fallbackDone.addEventListener('click', () => {
      if (hit.phase === 'complete') return;
      if (hit.phase === 'starting' || hit.phase === 'listening') {
        cancelLabMic();
        hit.phase = 'idle';
      }
      finishHit(true);
    });
  }

  // -------------------------------------------------------------------------
  // Throat check-in
  // -------------------------------------------------------------------------

  const throatEls = roots.throat ? {
    buttons: [...roots.throat.querySelectorAll('[data-throat-feel]')],
    last: roots.throat.querySelector('[data-throat-last]'),
    advice: roots.throat.querySelector('[data-throat-advice]'),
    adviceTitle: roots.throat.querySelector('[data-throat-advice-title]'),
    adviceText: roots.throat.querySelector('[data-throat-advice-text]'),
    adviceNote: roots.throat.querySelector('[data-throat-advice-note]')
  } : null;

  function paintThroatLast() {
    if (!throatEls) return;
    const entries = Object.entries(labState.throat || {}).filter(([, value]) => value && value.feel);
    if (!entries.length) {
      setText(throatEls.last, 'No check-in yet.');
      return;
    }
    entries.sort((a, b) => (Number(b[1].at) || 0) - (Number(a[1].at) || 0));
    const [when, value] = entries[0];
    const option = THROAT_OPTIONS.find((item) => item.id === value.feel);
    setText(throatEls.last, `Last check: ${when === 'before' ? 'Before singing' : 'After singing'} · ${option ? option.label : value.feel}`);
  }

  function paintThroatSelection() {
    if (!throatEls) return;
    throatEls.buttons.forEach((button) => {
      const when = button.dataset.throatWhen;
      const saved = labState.throat[when];
      const on = Boolean(saved && saved.feel === button.dataset.throatFeel);
      button.classList.toggle('is-selected', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function showThroatAdvice(when, feel, coin = 0) {
    if (!throatEls) return;
    const option = THROAT_OPTIONS.find((item) => item.id === feel);
    if (!option) return;
    throatEls.advice.hidden = false;
    throatEls.advice.dataset.feel = feel;
    setText(throatEls.adviceTitle, `${when === 'before' ? 'Before singing' : 'After singing'}: ${option.label}`);
    setText(throatEls.adviceText, `${option.advice}${coin ? ' +1 coin' : ''}`);
    setText(throatEls.adviceNote, THROAT_NOTE);
  }

  if (throatEls) {
    paintThroatLast();
    paintThroatSelection();
    const entries = Object.entries(labState.throat || {}).filter(([, value]) => value && value.feel);
    if (entries.length) {
      entries.sort((a, b) => (Number(b[1].at) || 0) - (Number(a[1].at) || 0));
      showThroatAdvice(entries[0][0], entries[0][1].feel, 0);
    }
    throatEls.buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const when = button.dataset.throatWhen;
        const feel = button.dataset.throatFeel;
        if (!THROAT_OPTIONS.some((option) => option.id === feel)) return;
        labState.throat[when] = { feel, at: Date.now() };
        persistLabState();
        paintThroatSelection();
        paintThroatLast();
        const reward = recordSingPractice('throat-check', 1);
        showThroatAdvice(when, feel, reward.coins);
        if (feel === 'ok' || feel === 'rough') playStep();
        else playStep();
      });
    });
  }

  // -------------------------------------------------------------------------
  // Safe scream steps
  // -------------------------------------------------------------------------

  const pathEls = roots.path ? {
    cards: [...roots.path.querySelectorAll('[data-path-step]')],
    toggles: [...roots.path.querySelectorAll('[data-path-toggle]')],
    progress: roots.path.querySelector('[data-path-progress]'),
    gotoThroat: roots.path.querySelector('[data-path-goto-throat]')
  } : null;

  function paintPath(coin = 0) {
    if (!pathEls) return;
    let done = 0;
    pathEls.cards.forEach((card) => {
      const id = card.dataset.pathStep;
      const on = Boolean(labState.scream && labState.scream[id]);
      if (on) done += 1;
      card.classList.toggle('is-done', on);
      const button = card.querySelector('[data-path-toggle]');
      if (button) {
        button.textContent = on ? 'Done' : 'Mark step done';
        button.setAttribute('aria-pressed', on ? 'true' : 'false');
      }
    });
    const all = done === SAFE_SCREAM_PATH.length;
    setText(pathEls.progress, `${done} of ${SAFE_SCREAM_PATH.length} steps done${all ? ` · All done!${coin ? ' +1 coin' : ''}` : ''}`);
  }

  if (pathEls) {
    paintPath(0);
    pathEls.toggles.forEach((button) => {
      button.addEventListener('click', () => {
        const id = button.dataset.pathToggle;
        if (!SAFE_SCREAM_PATH.some((step) => step.id === id)) return;
        const wasAll = SAFE_SCREAM_PATH.every((step) => labState.scream[step.id]);
        labState.scream[id] = !labState.scream[id];
        persistLabState();
        const nowAll = SAFE_SCREAM_PATH.every((step) => labState.scream[step.id]);
        let coin = 0;
        if (nowAll && !wasAll) coin = recordSingPractice('scream-path', 1).coins;
        paintPath(coin);
        if (nowAll && !wasAll) playSuccess();
        else playStep();
      });
    });
    if (pathEls.gotoThroat) {
      pathEls.gotoThroat.addEventListener('click', () => {
        const target = view.querySelector('#sing-throat');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  // -------------------------------------------------------------------------
  // Sing-along
  // -------------------------------------------------------------------------

  const alongEls = roots.along ? {
    select: roots.along.querySelector('[data-along-song]'),
    meta: roots.along.querySelector('[data-along-meta]'),
    chart: roots.along.querySelector('[data-along-chart]'),
    heard: roots.along.querySelector('[data-along-heard]'),
    level: roots.along.querySelector('[data-along-level]'),
    energy: roots.along.querySelector('[data-along-energy]'),
    status: roots.along.querySelector('[data-along-status]'),
    toggle: roots.along.querySelector('[data-along-toggle]'),
    fallback: roots.along.querySelector('[data-along-fallback]')
  } : null;

  const along = {
    songId: alongEls && alongEls.select ? alongEls.select.value : null,
    phase: 'idle',
    currentSection: -1
  };

  function paintAlongSong(message = '') {
    if (!alongEls) return;
    const song = getSong(along.songId) || hitSongForAlong();
    if (!song) {
      alongEls.chart.innerHTML = '';
      setText(alongEls.meta, 'No songs with chord sections found.');
      return;
    }
    along.songId = song.id;
    const sections = Array.isArray(song.sections) ? song.sections : [];
    alongEls.meta.innerHTML = `
      <strong>${esc(song.artist)} — ${esc(song.title)}</strong>
      <span>${esc(song.key ? `Key: ${simpleKeyLabel(song.key)}` : 'Key not listed')} · ${sections.length} sections · ${song.bpm ? `${song.bpm} bpm` : 'Tempo not listed'} · Chords only, no lyrics</span>
      ${song.tuning && song.tuning.name && song.tuning.name !== 'Standard' ? `<em>Tuning: ${esc(song.tuning.name)}. Singing does not need guitar tuning.</em>` : ''}`;
    alongEls.chart.innerHTML = sections.map((section, index) => {
      const bars = Array.isArray(section.bars) ? section.bars : [];
      const shown = bars.slice(0, 8).map((bar) => {
        if (Array.isArray(bar)) return bar.join(' ');
        return String(bar || '');
      });
      const barText = shown.join('  |  ');
      const extra = bars.length > 8 ? `  … +${bars.length - 8} bars` : '';
      const repeat = section.repeat ? `x${section.repeat} ` : '';
      const bpm = section.bpm ? ` · ${section.bpm} bpm` : '';
      return `
        <button type="button" class="sing-along-section" data-along-section="${index}" aria-pressed="false">
          <span class="sing-along-section-head">
            <strong>${esc(section.name || `Section ${index + 1}`)}</strong>
            <small>${esc(repeat)}${bars.length} bars${esc(bpm)}</small>
          </span>
          <span class="sing-along-bars">${esc(barText || 'No chords listed')}${esc(extra)}</span>
        </button>`;
    }).join('');
    along.currentSection = -1;
    setText(alongEls.status, message || `Ready: ${song.artist} — ${song.title}. Sing with the chart. The mic is optional.`);
  }

  function hitSongForAlong() {
    const first = SONGS.find((song) => song && Array.isArray(song.sections) && song.sections.length);
    return first || null;
  }

  function stopAlong(message = 'Mic off. Follow the chords and keep the beat.') {
    if (!alongEls) return;
    const active = along.phase === 'starting' || along.phase === 'listening';
    if (!active) return;
    cancelLabMic();
    along.phase = 'idle';
    alongEls.toggle.disabled = false;
    alongEls.toggle.textContent = 'Start energy feedback';
    alongEls.level.style.width = '0%';
    setText(alongEls.energy, 'Off');
    if (alongEls.energy) alongEls.energy.dataset.energy = 'off';
    setText(alongEls.heard, 'Mic off');
    setText(alongEls.status, message);
  }

  async function startAlong() {
    if (disposed || !alongEls) return;
    hooks.stopMain?.();
    stopTone();
    stopBreath('Stopped.');
    if (game.phase === 'starting' || game.phase === 'countdown' || game.phase === 'running') stopGame('Stopped.');
    stopHit('Stopped.');
    if (along.phase === 'starting' || along.phase === 'listening') stopAlong('Mic off. Follow the chords and keep the beat.');
    along.phase = 'starting';
    alongEls.toggle.disabled = true;
    alongEls.toggle.textContent = 'Starting...';
    alongEls.level.style.width = '0%';
    setText(alongEls.energy, 'Off');
    if (alongEls.energy) alongEls.energy.dataset.energy = 'off';
    setText(alongEls.heard, 'Mic off');
    setText(alongEls.status, 'Starting the mic... Tap Allow when your phone asks.');
    const req = await openLabMic('along');
    if (disposed || along.phase !== 'starting') return;
    if (!req.ok) {
      cancelLabMic();
      along.phase = 'idle';
      alongEls.toggle.disabled = false;
      alongEls.toggle.textContent = 'Start energy feedback';
      const reason = req.message || 'The mic did not start.';
      setText(alongEls.status, req.reason === 'denied'
        ? 'Mic is off. Allow the mic for energy feedback, or sing with the chart without it.'
        : `${reason}${/fallback/i.test(reason) ? '' : ' Use the fallback below.'} The chart still works without the mic.`);
      return;
    }
    along.phase = 'listening';
    alongEls.toggle.disabled = false;
    alongEls.toggle.textContent = 'Stop energy feedback';
    setText(alongEls.heard, 'Hearing: quiet');
    setText(alongEls.status, 'Mic is on. Sing along and watch the energy bar. Keep it relaxed. Stop if anything hurts.');
  }

  function updateAlongAudio(buffer, sampleRate) {
    if (along.phase !== 'listening' || !alongEls) return;
    const rms = bufferRms(buffer);
    const level = micLevelPercent(rms);
    alongEls.level.style.width = `${Math.max(0, Math.min(100, level))}%`;
    let energy = 'quiet';
    let label = 'Quiet';
    if (rms >= 0.004 && level < 12) {
      energy = 'soft';
      label = 'Soft';
    } else if (level >= 12 && level <= 78) {
      energy = 'steady';
      label = 'Steady';
    } else if (level > 78) {
      energy = 'big';
      label = 'Big';
    }
    setText(alongEls.energy, label);
    if (alongEls.energy) alongEls.energy.dataset.energy = energy;
    let heardText = 'Hearing: quiet';
    if (rms >= PITCH_OPTIONS.minRms) {
      const result = detectPitch(buffer, sampleRate, PITCH_OPTIONS);
      if (result) {
        const note = frequencyToNote(result.frequency);
        heardText = `Heard ${note.name}${note.octave}`;
      } else {
        heardText = 'Hearing: sound';
      }
    }
    setText(alongEls.heard, heardText);
  }

  if (alongEls) {
    paintAlongSong();
    alongEls.select.addEventListener('change', () => {
      if (along.phase === 'starting' || along.phase === 'listening') {
        stopAlong('Mic off. New song picked. Follow the chords and keep the beat.');
      }
      along.songId = alongEls.select.value;
      paintAlongSong();
    });
    alongEls.chart.addEventListener('click', (event) => {
      const card = event.target.closest('[data-along-section]');
      if (!card) return;
      const index = Number(card.dataset.alongSection);
      if (!Number.isInteger(index)) return;
      along.currentSection = index;
      alongEls.chart.querySelectorAll('[data-along-section]').forEach((el, i) => {
        const on = i === index;
        el.classList.toggle('is-current', on);
        el.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      const song = getSong(along.songId);
      const section = song && Array.isArray(song.sections) ? song.sections[index] : null;
      const name = section && section.name ? section.name : `Section ${index + 1}`;
      setText(alongEls.status, `Following: ${name}. Keep the beat and stay relaxed.`);
    });
    alongEls.toggle.addEventListener('click', () => {
      if (along.phase === 'starting') return;
      if (along.phase === 'listening') stopAlong('Mic off. Follow the chords and keep the beat.');
      else startAlong();
    });
    alongEls.fallback.addEventListener('click', () => {
      if (along.phase === 'starting' || along.phase === 'listening') {
        stopAlong('Mic off. Follow the chords and keep the beat. The chart works without the mic.');
      } else {
        setText(alongEls.status, 'Mic off. Follow the chords and keep the beat. Tap any section to mark your place.');
      }
      playStep();
    });
  }

  // -------------------------------------------------------------------------
  // Shared controls and cleanup
  // -------------------------------------------------------------------------

  function stopAll() {
    if (disposed) return;
    cancelLabMic();
    stopTone();
    stopBreath('Stopped. Tap Start when ready.');
    stopGame('Stopped. Tap Start game when ready.');
    stopHit('Stopped. Tap Start singing when ready.');
    stopAlong('Mic off. Follow the chords and keep the beat.');
  }

  function onVisibility() {
    if (document.hidden && !disposed) stopAll();
  }
  document.addEventListener('visibilitychange', onVisibility);

  function destroy() {
    if (disposed) return;
    disposed = true;
    cancelLabMic();
    stopTone();
    if (breathState.timerId) {
      window.clearInterval(breathState.timerId);
      breathState.timerId = 0;
    }
    if (game.raf) {
      cancelAnimationFrame(game.raf);
      game.raf = 0;
    }
    document.removeEventListener('visibilitychange', onVisibility);
  }

  return { stopAll, destroy };
}
