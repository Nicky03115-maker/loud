// Guided 10-minute practice session: four short blocks, one screen at a time.
// Teaching first. No coins, no badges, no game. Saves minutes in the existing
// loud.practiceLog.v1 and marks the existing practice day for the streak.

import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { playBeep } from '../sound.js';
import { addPracticeSession, formatClock } from '../practice-timer.js';
import { recordManualPracticeDay } from '../extras.js';
import { getSong, SONGS } from '../song-data.js';
import { BEGINNER_PATH_STEPS, getBeginnerPathTicks } from '../goals.js';
import {
  chartChordNames,
  knownChordSet,
  looseChordName,
  readSavedKnownChordList
} from '../known-chords-filter.js';

export const SESSION_PATH_SONGS = {
  Em: 'eleanor-rigby',
  C: 'eleanor-rigby',
  Am: 'bellyache',
  G: 'little-wing',
  D: 'patience',
  E: 'aint-talkin-bout-love',
  A: 'breaking-the-law'
};

const STEP_PAIRS = {
  Em: ['Em', 'C'],
  C: ['Em', 'C'],
  Am: ['C', 'Am'],
  G: ['Am', 'G'],
  D: ['G', 'D'],
  E: ['D', 'E'],
  A: ['E', 'A']
};

const BLOCK_SECONDS = {
  warmup: 60,
  drill: 120,
  song: 300,
  quiet: 120
};

const BLOCK_ORDER = ['warmup', 'drill', 'song', 'quiet'];

function stepList() {
  return Array.isArray(BEGINNER_PATH_STEPS) && BEGINNER_PATH_STEPS.length
    ? BEGINNER_PATH_STEPS
    : ['Em', 'C', 'Am', 'G'];
}

export function currentBeginnerStep(ticks = getBeginnerPathTicks()) {
  const steps = stepList();
  const missing = steps.find((chord) => !ticks || !ticks[chord]);
  const chord = missing || steps[steps.length - 1] || 'G';
  const index = Math.max(0, steps.indexOf(chord));
  return { chord, index, pair: STEP_PAIRS[chord] || ['Em', 'C'] };
}

function easyChordsFor(song) {
  const out = [];
  const seen = new Set();
  const list = song && song.easyVersion && Array.isArray(song.easyVersion.chords)
    ? song.easyVersion.chords
    : [];
  list.forEach((raw) => {
    const name = typeof raw === 'string' ? raw : (raw && raw.name);
    const clean = looseChordName(name);
    if (!clean || seen.has(clean)) return;
    seen.add(clean);
    out.push(clean);
  });
  return out;
}

function songEntry(song) {
  if (!song || !song.id || !song.title) return null;
  const main = chartChordNames(song);
  const easy = easyChordsFor(song);
  if (!main.length && !easy.length) return null;
  return { song, main, easy };
}

function chordSetFor(entry, allowed) {
  if (!entry || !allowed || !allowed.size) return null;
  if (entry.main.length && entry.main.every((name) => allowed.has(name))) {
    return { mode: 'main', chords: entry.main };
  }
  if (entry.easy.length && entry.easy.every((name) => allowed.has(name))) {
    return { mode: 'easy', chords: entry.easy };
  }
  return null;
}

function songScore(song) {
  const level = song && song.difficulty ? Number(song.difficulty.level) || 9 : 9;
  const bpm = Number(song && song.bpm) || 999;
  return level * 1000 + bpm;
}

function compareSongRows(a, b) {
  return songScore(a.entry.song) - songScore(b.entry.song)
    || a.entry.song.title.localeCompare(b.entry.song.title)
    || a.entry.song.id.localeCompare(b.entry.song.id);
}

function pathSongFor(stepChord) {
  const id = SESSION_PATH_SONGS[stepChord] || SESSION_PATH_SONGS.Em;
  return songEntry(getSong(id)) || songEntry(SONGS.find((song) => song && song.id === id));
}

function fallbackPathPick(stepChord, source, note) {
  const entry = pathSongFor(stepChord);
  if (!entry) return null;
  const chords = entry.easy.length ? entry.easy : entry.main;
  return {
    source,
    song: entry.song,
    chords,
    mode: entry.easy.length ? 'easy' : 'main',
    note
  };
}

// Read the marked known chords and the current Beginner Path step. The path
// song wins when the marked chords cover it; then songs that fit both the
// marked chords and the path step; then any full song using marked chords.
export function pickSessionSong(stepChord, stepIndex) {
  const entry = pathSongFor(stepChord);
  const knownList = readSavedKnownChordList();
  const known = knownChordSet(knownList);

  if (!known.size) {
    return fallbackPathPick(
      stepChord,
      'path-empty',
      'No chords are marked known yet, so this block uses your Beginner Path song.'
    );
  }

  const pathMatch = chordSetFor(entry, known);
  if (pathMatch) {
    return {
      source: 'path-known',
      song: entry.song,
      chords: pathMatch.chords,
      mode: pathMatch.mode,
      note: 'Uses only chords you marked known and fits your Beginner Path step.'
    };
  }

  const stepAllowed = knownChordSet(stepList().slice(0, stepIndex + 1));
  const candidates = [];
  SONGS.forEach((song) => {
    const row = songEntry(song);
    if (!row) return;
    const knownMatch = chordSetFor(row, known);
    if (!knownMatch) return;
    candidates.push({
      entry: row,
      knownMatch,
      stepMatch: chordSetFor(row, stepAllowed)
    });
  });

  const stepCandidates = candidates.filter((row) => row.stepMatch);
  const pool = stepCandidates.length ? stepCandidates : candidates;
  if (pool.length) {
    pool.sort(compareSongRows);
    const pick = pool[0];
    const match = pick.stepMatch || pick.knownMatch;
    return {
      source: pick.stepMatch ? 'step-known' : 'known',
      song: pick.entry.song,
      chords: match.chords,
      mode: match.mode,
      note: pick.stepMatch
        ? 'Uses only chords you marked known and fits your Beginner Path step.'
        : 'Uses only chords you marked known.'
    };
  }

  return fallbackPathPick(
    stepChord,
    'path-no-match',
    'No full song uses only your marked chords yet, so this block uses your Beginner Path song.'
  );
}

function songMeta(song) {
  return {
    id: song.id,
    title: song.title,
    artist: song.artist || '',
    href: `#/songs/${encodeURIComponent(song.id)}`
  };
}

function chordChips(chords) {
  return chords.map((name) => `<span class="ps-chip" data-session-song-chord>${esc(name)}</span>`).join('');
}

function songMarkup(pick, compact = false) {
  const meta = songMeta(pick.song);
  return `
    <div class="ps-song${compact ? ' is-compact' : ''}" data-session-song-card data-session-song-id="${esc(meta.id)}" data-session-song-source="${esc(pick.source)}">
      <div class="ps-song-copy">
        <p class="ps-song-kicker">${compact ? 'Song for the quiet finish' : 'Your song'}</p>
        <h3 class="ps-song-title" data-session-song-title>${esc(meta.title)}</h3>
        <p class="ps-song-artist" data-session-song-artist>${esc(meta.artist)}</p>
      </div>
      <div class="ps-chips" data-session-song-chords aria-label="Chords: ${esc(pick.chords.join(', '))}">${chordChips(pick.chords)}</div>
      <p class="ps-source-note" data-session-song-note>${esc(pick.note)}</p>
      <a class="btn btn-secondary btn-block ps-extra-link" href="${meta.href}" data-session-song-link>Open ${compact ? 'the song' : 'song'} ${icon('arrowRight')}</a>
    </div>`;
}

export function buildSessionPlan() {
  const step = currentBeginnerStep();
  const [pairA, pairB] = step.pair;
  const songPick = pickSessionSong(step.chord, step.index);
  const fallbackSong = songPick && songPick.song ? songPick : {
    source: 'path-empty',
    song: getSong(SESSION_PATH_SONGS[step.chord] || SESSION_PATH_SONGS.Em),
    chords: [],
    mode: 'main',
    note: 'No chords are marked known yet, so this block uses your Beginner Path song.'
  };
  const song = fallbackSong.song || { id: 'eleanor-rigby', title: 'Eleanor Rigby', artist: 'The Beatles' };
  const title = song.title;
  const artist = song.artist || '';
  const drillHref = `#/chord-trainer/${encodeURIComponent(pairA)}/${encodeURIComponent(pairB)}`;

  return [
    {
      id: 'warmup',
      name: 'Warm up the hands',
      shortName: 'Warm up the hands',
      seconds: BLOCK_SECONDS.warmup,
      durationMs: BLOCK_SECONDS.warmup * 1000,
      sentence: 'Shake out your hands and open and close them slowly.',
      extraHtml: `<p class="ps-helper" data-session-warmup-note>Same gentle hand warm-up as Finger Warm-Ups. Stop if anything hurts.</p>`,
      did: 'hands warm-up'
    },
    {
      id: 'drill',
      name: 'Chord change drill',
      shortName: 'Chord change drill',
      seconds: BLOCK_SECONDS.drill,
      durationMs: BLOCK_SECONDS.drill * 1000,
      sentence: `Change between ${pairA} and ${pairB} slowly, one clean change at a time.`,
      extraHtml: `
        <div class="ps-drill" data-session-drill data-session-pair="${esc(`${pairA}/${pairB}`)}">
          <p class="ps-helper">Your Beginner Path step: <strong>${esc(step.chord)}</strong>. Pair: <strong>${esc(pairA)} → ${esc(pairB)}</strong>.</p>
          <a class="btn btn-secondary btn-block ps-extra-link" href="${drillHref}" data-session-drill-link>Open the ${esc(pairA)} → ${esc(pairB)} drill ${icon('arrowRight')}</a>
        </div>`,
      did: `${pairA} → ${pairB} chord changes`
    },
    {
      id: 'song',
      name: 'Play your song',
      shortName: 'Play your song',
      seconds: BLOCK_SECONDS.song,
      durationMs: BLOCK_SECONDS.song * 1000,
      sentence: `Play the chords for "${title}"${artist ? ` by ${artist}` : ''} slowly.`,
      extraHtml: songMarkup(fallbackSong, false),
      did: artist ? `"${title}" by ${artist}` : `"${title}"`,
      songSource: fallbackSong.source,
      songId: song.id,
      songTitle: title,
      songArtist: artist,
      songChords: fallbackSong.chords
    },
    {
      id: 'quiet',
      name: 'Quiet finish',
      shortName: 'Quiet finish',
      seconds: BLOCK_SECONDS.quiet,
      durationMs: BLOCK_SECONDS.quiet * 1000,
      sentence: `Play the chords for "${title}" slowly once. No pressure.`,
      extraHtml: songMarkup(fallbackSong, true),
      did: 'quiet finish',
      songSource: fallbackSong.source,
      songId: song.id
    }
  ];
}

function joinWords(parts) {
  if (!parts.length) return '';
  if (parts.length === 1) return parts[0];
  if (parts.length === 2) return `${parts[0]} and ${parts[1]}`;
  return `${parts.slice(0, -1).join(', ')}, and ${parts[parts.length - 1]}`;
}

export function renderPracticeSession(view) {
  let blocks = [];
  let mode = 'idle';
  let blockIndex = 0;
  let running = false;
  let remainingMs = 0;
  let endsAt = 0;
  let lastTickAt = 0;
  let elapsedMs = 0;
  let tickerId = 0;
  let beeps = 0;
  let completed = [];
  let skipped = [];

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('clock')} 10 min</span>`)}
    <div class="ps-page" data-practice-session data-session-state="idle" data-session-block="" data-session-block-index="" data-session-beeps="0">
      <header class="page-head ps-head">
        <p class="eyebrow">Guided practice session</p>
        <h1 class="page-title">One thing <span class="ps-title-hot">at a time.</span></h1>
        <p class="page-lede">Ten minutes in four short blocks. The screen tells you what to do now and how long is left. Just practice.</p>
      </header>

      <section class="sheet ps-intro" data-session-intro aria-labelledby="ps-intro-title">
        <div class="ps-intro-head">
          <span class="ps-intro-icon" aria-hidden="true">${icon('clock')}</span>
          <div>
            <p class="eyebrow">10 minutes · 4 blocks</p>
            <h2 id="ps-intro-title">Your session</h2>
          </div>
        </div>
        <ol class="ps-plan-list" data-session-plan>
          <li data-session-plan-step="warmup" data-session-plan-minutes="1"><span>Warm up the hands</span><strong>1 min</strong></li>
          <li data-session-plan-step="drill" data-session-plan-minutes="2"><span>Chord change drill</span><strong>2 min</strong></li>
          <li data-session-plan-step="song" data-session-plan-minutes="5"><span>Play your song</span><strong>5 min</strong></li>
          <li data-session-plan-step="quiet" data-session-plan-minutes="2"><span>Quiet finish</span><strong>2 min</strong></li>
        </ol>
        <button type="button" class="btn btn-primary btn-block ps-start-btn" data-session-start>Start session</button>
        <p class="ps-status" data-session-status role="status" aria-live="polite">Ready when you are.</p>
        <p class="fineprint">Pause or skip any block. You can leave the page at any time. Nothing new is saved until you finish.</p>
      </section>

      <section class="sheet ps-card" data-session-card aria-labelledby="ps-block-name" hidden>
        <div class="ps-card-top">
          <p class="eyebrow" data-session-block-count>Block 1 of 4</p>
          <span class="tag tag-ghost" data-session-phase-tag>Running</span>
        </div>
        <h2 id="ps-block-name" class="ps-block-name" data-session-block-name tabindex="-1">Warm up the hands</h2>
        <p class="ps-sentence" data-session-sentence>Shake out your hands and open and close them slowly.</p>
        <div class="ps-extra" data-session-extra></div>
        <div class="ps-clock-box">
          <span class="ps-clock-label">Time left in this block</span>
          <strong class="ps-clock" data-session-clock role="timer" aria-live="off">01:00</strong>
          <span class="ps-session-left" data-session-total-left>10:00 left in the session</span>
        </div>
        <div class="progress ps-progress" role="progressbar" aria-label="Block countdown" aria-valuemin="0" aria-valuemax="60" aria-valuenow="60" data-session-progress><span style="width:100%" data-session-progress-fill></span></div>
        <div class="ps-actions">
          <button type="button" class="btn btn-primary btn-block ps-next-btn" data-session-next>Next</button>
          <div class="ps-sub-actions">
            <button type="button" class="btn btn-secondary ps-pause-btn" data-session-pause aria-pressed="false">Pause</button>
            <button type="button" class="btn btn-ghost ps-skip-btn" data-session-skip>Skip this block</button>
          </div>
        </div>
        <p class="ps-status" data-session-status role="status" aria-live="polite"></p>
      </section>

      <section class="sheet ps-summary" data-session-summary aria-labelledby="ps-summary-title" hidden>
        <div class="ps-summary-icon" aria-hidden="true">${icon('check')}</div>
        <p class="eyebrow">Session done</p>
        <h2 id="ps-summary-title">Nice work.</h2>
        <p class="ps-summary-time" data-session-summary-time role="status" aria-live="polite">You practiced 10 minutes.</p>
        <p class="ps-summary-did" data-session-summary-did></p>
        <p class="ps-summary-song" data-session-summary-song></p>
        <p class="ps-summary-saved" data-session-summary-saved></p>
        <div class="ps-summary-actions">
          <button type="button" class="btn btn-primary btn-block" data-session-restart>Start another session</button>
          <a class="btn btn-secondary btn-block" href="#/practice-history" data-session-history-link>View practice history ${icon('arrowRight')}</a>
          <a class="btn btn-secondary btn-block" href="#/learn" data-session-back>Back to Learn</a>
        </div>
      </section>
    </div>`;

  const root = view.querySelector('[data-practice-session]');
  if (!root) return () => {};
  const introEl = root.querySelector('[data-session-intro]');
  const card = root.querySelector('[data-session-card]');
  const summaryEl = root.querySelector('[data-session-summary]');
  const startBtn = root.querySelector('[data-session-start]');
  const restartBtn = root.querySelector('[data-session-restart]');
  const nextBtn = root.querySelector('[data-session-next]');
  const pauseBtn = root.querySelector('[data-session-pause]');
  const skipBtn = root.querySelector('[data-session-skip]');
  const blockCountEl = root.querySelector('[data-session-block-count]');
  const blockNameEl = root.querySelector('[data-session-block-name]');
  const sentenceEl = root.querySelector('[data-session-sentence]');
  const extraEl = root.querySelector('[data-session-extra]');
  const clockEl = root.querySelector('[data-session-clock]');
  const totalLeftEl = root.querySelector('[data-session-total-left]');
  const progressEl = root.querySelector('[data-session-progress]');
  const progressFill = root.querySelector('[data-session-progress-fill]');
  const phaseTagEl = root.querySelector('[data-session-phase-tag]');
  const cardStatusEl = card.querySelector('[data-session-status]');
  const introStatusEl = introEl.querySelector('[data-session-status]');
  const summaryTimeEl = root.querySelector('[data-session-summary-time]');
  const summaryDidEl = root.querySelector('[data-session-summary-did]');
  const summarySongEl = root.querySelector('[data-session-summary-song]');
  const summarySavedEl = root.querySelector('[data-session-summary-saved]');

  function stopTicker() {
    if (tickerId) {
      window.clearInterval(tickerId);
      tickerId = 0;
    }
  }

  function startTicker() {
    stopTicker();
    tickerId = window.setInterval(tick, 250);
  }

  function totalLeftMs() {
    if (!blocks.length) return 0;
    const future = blocks.slice(blockIndex + 1).reduce((total, block) => total + block.durationMs, 0);
    return Math.max(0, Math.min(remainingMs, blocks[blockIndex].durationMs)) + future;
  }

  function paintClock() {
    if (!blocks.length) return;
    const block = blocks[blockIndex];
    const safeRemaining = Math.max(0, Math.min(remainingMs, block.durationMs));
    const text = formatClock(safeRemaining, true);
    const secondsLeft = Math.ceil(safeRemaining / 1000);
    clockEl.textContent = text;
    clockEl.setAttribute('aria-label', `${Math.floor(secondsLeft / 60)} minutes and ${secondsLeft % 60} seconds left in this block`);
    totalLeftEl.textContent = `${formatClock(totalLeftMs(), true)} left in the session`;
    progressEl.setAttribute('aria-valuemax', String(block.seconds));
    progressEl.setAttribute('aria-valuenow', String(secondsLeft));
    const percent = block.durationMs > 0 ? Math.max(0, Math.min(100, (safeRemaining / block.durationMs) * 100)) : 0;
    progressFill.style.width = `${percent}%`;
    root.dataset.sessionRemaining = String(secondsLeft);
  }

  function setStatus(text) {
    if (card.hidden) introStatusEl.textContent = text;
    else cardStatusEl.textContent = text;
  }

  function paintBlock() {
    if (!blocks.length) return;
    const block = blocks[blockIndex];
    blockCountEl.textContent = `Block ${blockIndex + 1} of ${blocks.length}`;
    blockNameEl.textContent = block.name;
    sentenceEl.textContent = block.sentence;
    extraEl.innerHTML = block.extraHtml || '';
    nextBtn.textContent = blockIndex >= blocks.length - 1 ? 'Finish' : 'Next';
    nextBtn.setAttribute('aria-label', blockIndex >= blocks.length - 1 ? 'Finish session' : `Next block: ${blocks[blockIndex + 1].name}`);
    root.dataset.sessionBlock = block.id;
    root.dataset.sessionBlockIndex = String(blockIndex + 1);
    if (block.songSource) root.dataset.sessionSongSource = block.songSource;
    if (block.songId) root.dataset.sessionSongId = block.songId;
    if (block.id === 'drill') root.dataset.sessionPair = block.extraHtml.match(/data-session-pair="([^"]+)"/)?.[1] || '';
    paintClock();
  }

  function paintState() {
    root.dataset.sessionState = mode;
    card.dataset.sessionState = mode;
    const paused = mode === 'paused';
    phaseTagEl.textContent = mode === 'running' ? 'Running' : paused ? 'Paused' : mode === 'done' ? 'Done' : 'Ready';
    card.classList.toggle('is-paused', paused);
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    pauseBtn.setAttribute('aria-label', paused ? 'Resume this block' : 'Pause this block');
    pauseBtn.disabled = mode !== 'running' && mode !== 'paused';
    nextBtn.disabled = mode !== 'running' && mode !== 'paused';
    skipBtn.disabled = mode !== 'running' && mode !== 'paused';
  }

  function playEndBeep() {
    if (!store.getSoundOn()) return;
    try { playBeep(); } catch { /* keep the session usable if audio is blocked */ }
    beeps += 1;
    root.dataset.sessionBeeps = String(beeps);
  }

  function captureElapsed() {
    if (!running) return;
    const now = Date.now();
    const spent = Math.max(0, now - lastTickAt);
    elapsedMs += spent;
    lastTickAt = now;
  }

  function beginBlock(index) {
    if (!blocks.length) return;
    blockIndex = Math.max(0, Math.min(index, blocks.length - 1));
    const block = blocks[blockIndex];
    remainingMs = block.durationMs;
    endsAt = Date.now() + remainingMs;
    lastTickAt = Date.now();
    running = true;
    mode = 'running';
    introEl.hidden = true;
    summaryEl.hidden = true;
    card.hidden = false;
    paintBlock();
    paintState();
    setStatus(`Block ${blockIndex + 1} of ${blocks.length}. Do only this block.`);
    startTicker();
  }

  function finishSession() {
    stopTicker();
    running = false;
    mode = 'done';
    card.hidden = true;
    summaryEl.hidden = false;
    root.dataset.sessionBlock = '';
    root.dataset.sessionBlockIndex = '';
    root.dataset.sessionState = 'done';

    const minutes = Math.max(1, Math.round(elapsedMs / 60000));
    const didParts = completed.map((id) => blocks.find((block) => block.id === id)?.did).filter(Boolean);
    const skippedParts = skipped.map((id) => blocks.find((block) => block.id === id)?.shortName?.toLowerCase()).filter(Boolean);
    const didText = didParts.length
      ? `You did: ${joinWords(didParts)}.`
      : 'You skipped the blocks this time.';
    const skippedText = skippedParts.length && didParts.length
      ? ` You skipped: ${joinWords(skippedParts)}.`
      : '';
    const timeText = `You practiced ${minutes} ${minutes === 1 ? 'minute' : 'minutes'}.`;
    const summaryStore = `Guided session · ${minutes} min · ${didParts.length ? joinWords(didParts) : 'all blocks skipped'}.`;
    const now = new Date();
    const songBlock = blocks.find((block) => block.id === 'song' && block.songTitle);
    const completedIds = new Set(completed);
    const didSong = completedIds.has('song') || completedIds.has('quiet');
    const savedSongs = songBlock && didSong
      ? [{ id: songBlock.songId, title: songBlock.songTitle, artist: songBlock.songArtist || '' }]
      : [];
    const savedResult = addPracticeSession(minutes, now, {
      kind: 'guided-session',
      summary: summaryStore,
      songs: savedSongs
    });
    let daySaved = false;
    if (savedResult.saved) {
      try {
        const day = recordManualPracticeDay(now);
        daySaved = Boolean(day && day.saved !== false);
      } catch { daySaved = false; }
    }

    const songLine = songBlock
      ? `Song: "${songBlock.songTitle}"${songBlock.songArtist ? ` by ${songBlock.songArtist}` : ''}. Chords: ${songBlock.songChords.join(', ')}.`
      : '';
    summaryTimeEl.textContent = timeText;
    summaryDidEl.textContent = `${didText}${skippedText}`;
    summarySongEl.textContent = songLine;
    summarySongEl.hidden = !songLine;
    summarySavedEl.textContent = savedResult.saved
      ? 'Saved to your practice log. Your streak and week card count it.'
      : 'Could not save this session on this phone.';
    root.dataset.sessionMinutes = String(minutes);
    root.dataset.sessionSaved = savedResult.saved ? 'true' : 'false';
    root.dataset.sessionDaySaved = daySaved ? 'true' : 'false';
    setStatus('');
  }

  function completeCurrent(natural = false) {
    if (!blocks.length || mode === 'done') return;
    const block = blocks[blockIndex];
    if (natural) playEndBeep();
    if (skipped.includes(block.id)) {
      // Already recorded by skipBlock.
    } else {
      completed.push(block.id);
    }
    if (blockIndex >= blocks.length - 1) {
      finishSession();
      return;
    }
    beginBlock(blockIndex + 1);
  }

  function tick() {
    if (mode !== 'running' || !running) return;
    const now = Date.now();
    const left = endsAt - now;
    if (left > 0) {
      elapsedMs += Math.max(0, now - lastTickAt);
      lastTickAt = now;
      remainingMs = left;
      paintClock();
      return;
    }
    elapsedMs += Math.max(0, endsAt - lastTickAt);
    lastTickAt = now;
    remainingMs = 0;
    completeCurrent(true);
  }

  function startSession() {
    if (mode === 'running' || mode === 'paused') return;
    stopTicker();
    blocks = buildSessionPlan();
    blockIndex = 0;
    remainingMs = blocks[0]?.durationMs || 0;
    elapsedMs = 0;
    beeps = 0;
    completed = [];
    skipped = [];
    delete root.dataset.sessionSongSource;
    delete root.dataset.sessionSongId;
    delete root.dataset.sessionPair;
    root.dataset.sessionBeeps = '0';
    introEl.hidden = true;
    summaryEl.hidden = true;
    beginBlock(0);
  }

  function pauseSession() {
    if (mode !== 'running' || !running) return;
    const now = Date.now();
    elapsedMs += Math.max(0, now - lastTickAt);
    lastTickAt = now;
    remainingMs = Math.max(0, endsAt - now);
    running = false;
    mode = 'paused';
    stopTicker();
    paintClock();
    paintState();
    setStatus('Paused. The clock is stopped. Tap Resume when you are ready.');
  }

  function resumeSession() {
    if (mode !== 'paused' || running) return;
    endsAt = Date.now() + remainingMs;
    lastTickAt = Date.now();
    running = true;
    mode = 'running';
    paintState();
    setStatus('Running again. Do only this block.');
    startTicker();
  }

  function nextBlock() {
    if (mode !== 'running' && mode !== 'paused') return;
    captureElapsed();
    stopTicker();
    running = false;
    const block = blocks[blockIndex];
    if (!skipped.includes(block.id) && !completed.includes(block.id)) completed.push(block.id);
    if (blockIndex >= blocks.length - 1) finishSession();
    else beginBlock(blockIndex + 1);
  }

  function skipBlock() {
    if (mode !== 'running' && mode !== 'paused') return;
    captureElapsed();
    stopTicker();
    running = false;
    const block = blocks[blockIndex];
    if (!skipped.includes(block.id)) skipped.push(block.id);
    if (blockIndex >= blocks.length - 1) {
      finishSession();
      return;
    }
    beginBlock(blockIndex + 1);
    setStatus(`Skipped. Now block ${blockIndex + 1} of ${blocks.length}.`);
  }

  function restartSession() {
    stopTicker();
    mode = 'idle';
    running = false;
    blocks = [];
    blockIndex = 0;
    remainingMs = 0;
    elapsedMs = 0;
    completed = [];
    skipped = [];
    card.hidden = true;
    summaryEl.hidden = true;
    introEl.hidden = false;
    root.dataset.sessionState = 'idle';
    root.dataset.sessionBlock = '';
    root.dataset.sessionBlockIndex = '';
    root.dataset.sessionBeeps = '0';
    introStatusEl.textContent = 'Ready when you are.';
    startBtn.focus({ preventScroll: true });
  }

  function onKeyDown(event) {
    if (event.key === 'Escape' && (mode === 'running' || mode === 'paused')) {
      event.preventDefault();
      window.location.hash = '#/learn';
    }
  }

  function togglePause() {
    if (mode === 'running') pauseSession();
    else if (mode === 'paused') resumeSession();
  }

  startBtn.addEventListener('click', startSession);
  restartBtn.addEventListener('click', restartSession);
  nextBtn.addEventListener('click', nextBlock);
  pauseBtn.addEventListener('click', togglePause);
  skipBtn.addEventListener('click', skipBlock);
  document.addEventListener('keydown', onKeyDown);

  paintState();
  paintClock();

  return () => {
    stopTicker();
    startBtn.removeEventListener('click', startSession);
    restartBtn.removeEventListener('click', restartSession);
    nextBtn.removeEventListener('click', nextBlock);
    pauseBtn.removeEventListener('click', togglePause);
    skipBtn.removeEventListener('click', skipBlock);
    document.removeEventListener('keydown', onKeyDown);
  };
}
