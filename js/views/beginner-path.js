// Beginner Path: two stages of open chords in order. Stage 1 is Em, C, Am, G.
// Stage 2 is D, E, A. Teaching first. No game, no coins, no badges.
// Ticks save inside loud.goals.v1.

import { CHORD_LIBRARY } from '../chord-library.js';
import { chordDiagram } from '../diagrams.js';
import { SONGS } from '../song-data.js';
import { chartChordNames, looseChordName } from '../known-chords-filter.js';
import {
  BEGINNER_PATH_STEPS,
  getBeginnerPathTicks,
  resetBeginnerPath,
  setBeginnerPathTick
} from '../goals.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { showToast } from '../toast.js';
import { chordHearControlsMarkup, bindChordHearControls, stopHearChord } from '../chord-preview.js';

const STEP_DEFS = [
  {
    chord: 'Em',
    full: 'E minor',
    reason: 'Start with Em because it is the easiest shape and sounds full right away.',
    drillPair: ['Em', 'C'],
    drillLabel: 'Start the Em and C drill',
    drillNote: 'The trainer needs two chords, so this first drill adds C.'
  },
  {
    chord: 'C',
    full: 'C major',
    reason: 'Learn C next because it is a common open chord and only adds one finger.',
    drillPair: ['Em', 'C'],
    drillLabel: 'Drill Em and C',
    drillNote: ''
  },
  {
    chord: 'Am',
    full: 'A minor',
    reason: 'Learn Am next because it is close to C and uses the same two fingers.',
    drillPair: ['C', 'Am'],
    drillLabel: 'Drill C and Am',
    drillNote: ''
  },
  {
    chord: 'G',
    full: 'G major',
    reason: 'Learn G fourth because it is a little busier and works with Em, C and Am in songs.',
    drillPair: ['Am', 'G'],
    drillLabel: 'Drill Am and G',
    drillNote: ''
  },
  {
    chord: 'D',
    full: 'D major',
    reason: 'Learn D next because it is a bright open chord and a natural next step after G.',
    drillPair: ['G', 'D'],
    drillLabel: 'Drill G and D',
    drillNote: ''
  },
  {
    chord: 'E',
    full: 'E major',
    reason: 'Learn E next because it is close to D and a strong open chord.',
    drillPair: ['D', 'E'],
    drillLabel: 'Drill D and E',
    drillNote: ''
  },
  {
    chord: 'A',
    full: 'A major',
    reason: 'Learn A last because it uses three fingers in a tight row and works with D and E in songs.',
    drillPair: ['E', 'A'],
    drillLabel: 'Drill E and A',
    drillNote: ''
  }
];

const STAGE_DEFS = [
  { title: 'Stage 1: first four chords', chords: ['Em', 'C', 'Am', 'G'] },
  { title: 'Stage 2: next three chords', chords: ['D', 'E', 'A'] }
];

const STAGE_1_CHORDS = ['Em', 'C', 'Am', 'G'];

// Real library songs for each step. The Em step uses Eleanor Rigby (Em and C)
// and labels the one extra chord plainly. C uses the Em+C song, Am uses the
// Em+C+Am song, and G keeps Little Wing. The Stage 2 steps use Patience (D),
// Ain't Talkin' 'bout Love (E) and Breaking the Law (A), all with chords from
// Stage 1 plus that step's chord.
const PREFERRED_SONGS = {
  Em: 'eleanor-rigby',
  C: 'eleanor-rigby',
  Am: 'bellyache',
  G: 'little-wing',
  D: 'patience',
  E: 'aint-talkin-bout-love',
  A: 'breaking-the-law'
};

const STRING_NAMES = ['low E', 'A', 'D', 'G', 'B', 'high E'];
const FINGER_NAMES = { T: 'thumb', 1: 'index', 2: 'middle', 3: 'ring', 4: 'pinky' };

function chordByName(name) {
  return CHORD_LIBRARY.find((chord) => chord.name === name) || null;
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

function songScore(song) {
  const level = song && song.difficulty ? Number(song.difficulty.level) || 9 : 9;
  const bpm = Number(song && song.bpm) || 999;
  return level * 1000 + bpm;
}

function fallbackSong(allowed, newest, used) {
  const rows = SONGS
    .filter((song) => song && song.id && !used.has(song.id))
    .map((song) => ({ song, main: chartChordNames(song), easy: easyChordsFor(song) }))
    .filter((row) => row.main.length || row.easy.length);
  const exactMain = rows.filter((row) => row.main.length && row.main.every((name) => allowed.has(name)));
  if (exactMain.length) {
    exactMain.sort((a, b) => songScore(a.song) - songScore(b.song) || a.song.title.localeCompare(b.song.title));
    return { song: exactMain[0].song, mode: 'main', chords: exactMain[0].main };
  }
  const exactEasy = rows.filter((row) => row.easy.length && row.easy.every((name) => allowed.has(name)));
  if (exactEasy.length) {
    exactEasy.sort((a, b) => songScore(a.song) - songScore(b.song) || a.song.title.localeCompare(b.song.title));
    return { song: exactEasy[0].song, mode: 'easy', chords: exactEasy[0].easy };
  }
  const withNewest = rows.filter((row) => row.easy.includes(newest) || row.main.includes(newest));
  const pool = withNewest.length ? withNewest : rows;
  pool.sort((a, b) => {
    const aChords = a.easy.length ? a.easy : a.main;
    const bChords = b.easy.length ? b.easy : b.main;
    const aExtra = aChords.filter((name) => !allowed.has(name)).length;
    const bExtra = bChords.filter((name) => !allowed.has(name)).length;
    return aExtra - bExtra || songScore(a.song) - songScore(b.song) || a.song.title.localeCompare(b.song.title);
  });
  const first = pool[0];
  if (!first) return null;
  const useEasy = first.easy.length > 0;
  return { song: first.song, mode: 'one-new', chords: useEasy ? first.easy : first.main };
}

function pickSongs() {
  const used = new Set();
  const picks = [];
  for (let index = 0; index < STEP_DEFS.length; index += 1) {
    const def = STEP_DEFS[index];
    const allowed = index < STAGE_1_CHORDS.length
      ? new Set(BEGINNER_PATH_STEPS.slice(0, index + 1))
      : new Set([...STAGE_1_CHORDS, def.chord]);
    let picked = null;
    const wanted = PREFERRED_SONGS[def.chord];
    const preferred = wanted ? SONGS.find((song) => song && song.id === wanted) : null;
    if (preferred) {
      const main = chartChordNames(preferred);
      const easy = easyChordsFor(preferred);
      if (main.length && main.every((name) => allowed.has(name))) {
        picked = { song: preferred, mode: 'main', chords: main };
      } else if (easy.length && easy.every((name) => allowed.has(name))) {
        picked = { song: preferred, mode: 'easy', chords: easy };
      } else if (easy.length) {
        picked = { song: preferred, mode: 'one-new', chords: easy };
      } else {
        picked = { song: preferred, mode: 'one-new', chords: main };
      }
    }
    if (!picked) picked = fallbackSong(allowed, def.chord, used);
    if (!picked) continue;
    used.add(picked.song.id);
    const extras = picked.chords.filter((name) => !allowed.has(name));
    picks.push({ ...picked, extras });
  }
  return picks;
}

function shapeTitle(shape) {
  return shape.position || shape.label || 'Fingering';
}

function shapeNumberText(shape) {
  const fallback = shape.diagram && Array.isArray(shape.diagram.frets) ? shape.diagram.frets : shape.frets;
  const frets = Array.isArray(fallback) ? fallback : [];
  const fingers = Array.isArray(shape.fingers) ? shape.fingers : [];
  const barre = shape.barre || null;
  const groups = new Map();
  const add = (finger, text) => {
    if (!finger) return;
    const key = String(finger);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(text);
  };
  if (barre && barre.finger) {
    add(barre.finger, `barre at fret ${barre.fret} across strings ${barre.from} to ${barre.to}`);
  }
  frets.forEach((fret, index) => {
    if (fret <= 0) return;
    const coveredByBarre = barre
      && fret === barre.fret
      && 6 - index >= barre.to
      && 6 - index <= barre.from;
    if (coveredByBarre) return;
    const finger = fingers[index];
    if (!finger) return;
    add(finger, `${STRING_NAMES[index] || `string ${6 - index}`} string fret ${fret}`);
  });
  const order = ['T', '1', '2', '3', '4'];
  const parts = [];
  order.forEach((finger) => {
    if (!groups.has(finger)) return;
    const name = FINGER_NAMES[finger] ? `${finger} (${FINGER_NAMES[finger]})` : finger;
    parts.push(`${name} on ${groups.get(finger).join(', ')}`);
  });
  if (parts.length) return `Finger numbers: ${parts.join(' · ')}.`;
  if (fretListAllOpen(frets)) return 'Finger numbers: none. Play all open strings.';
  return 'Finger numbers: shown in the dots and barre.';
}

function fretListAllOpen(frets) {
  return frets.length > 0 && frets.every((fret) => fret === 0);
}

function shapesMarkup(chord, shapes) {
  return shapes.map((shape, index) => {
    const label = shape.isEasy ? 'Easy version' : shape.label;
    return `
      <figure class="bp-shape${shape.isEasy ? ' is-easy' : ''}" data-bp-shape="${esc(shape.position || shape.label || index)}" data-bp-shape-easy="${shape.isEasy ? 'true' : 'false'}">
        <figcaption class="bp-shape-head">
          <span class="bp-shape-label">${esc(label)}</span>
          <span class="bp-shape-pos">${esc(shapeTitle(shape))}</span>
        </figcaption>
        <div class="bp-shape-diagram chord-diagram" data-bp-diagram-chord="${esc(chord.name)}" data-bp-diagram-index="${index}">${chordDiagram(shape.diagram)}</div>
        ${chordHearControlsMarkup({ name: chord.name, shapeIndex: index, surface: 'beginner-shape' })}
        <p class="bp-shape-fingers" data-bp-fingers="${esc(shape.fingers ? shape.fingers.filter(Boolean).join('') : '')}">${esc(shapeNumberText(shape))}</p>
        ${shape.tip ? `<p class="bp-shape-tip">${esc(shape.tip)}</p>` : ''}
      </figure>`;
  }).join('');
}

function songMarkup(pick) {
  const song = pick.song;
  const mode = pick.mode;
  const displayChords = pick.chords;
  const extras = pick.extras || [];
  const count = displayChords.length;
  const bpm = Number(song.bpm) || 0;
  const modeLabel = mode === 'main' ? 'Full chart' : 'Easy version';
  const chordChips = displayChords.map((name) => {
    const extra = extras.includes(name);
    return `<span class="bp-song-chip${extra ? ' is-new' : ''}">${esc(name)}${extra ? ' · new' : ''}</span>`;
  }).join('');
  const extraLine = extras.length === 1
    ? `This easy version needs one more chord: <strong>${esc(extras[0])}</strong>.`
    : extras.length > 1
      ? `This easy version needs more chords: <strong>${esc(extras.join(', '))}</strong>.`
      : 'Uses only the chords you have learned so far.';
  return `
    <div class="bp-song-card" data-bp-song-card data-bp-song-mode="${esc(mode)}"${extras.length ? ` data-bp-song-extra="${esc(extras.join(','))}"` : ''}>
      <div class="bp-song-head">
        <div>
          <p class="eyebrow">Song at this step</p>
          <h3 class="bp-song-title">${esc(song.title)}</h3>
          <p class="bp-song-artist">${esc(song.artist)}</p>
        </div>
        <span class="tag tag-ghost">${esc(modeLabel)}</span>
      </div>
      <div class="bp-song-meta">
        <span data-bp-song-chords-count="${count}" data-bp-song-chords="${esc(displayChords.join(','))}">${count} ${count === 1 ? 'chord' : 'chords'}</span>
        <span aria-hidden="true">·</span>
        <span data-bp-song-bpm="${bpm}">${bpm} BPM</span>
      </div>
      <div class="bp-song-chords" role="list" aria-label="Chords in this song: ${esc(displayChords.join(', '))}">${chordChips}</div>
      <p class="bp-song-note${extras.length ? ' is-extra' : ''}" data-bp-song-note>${extraLine}</p>
    </div>`;
}

function stepMarkup(def, index, chord, shapeList, pick) {
  const bigShape = shapeList.find((shape) => shape.isEasy) || shapeList[0];
  const drillA = def.drillPair[0];
  const drillB = def.drillPair[1];
  const drillKey = `${drillA}/${drillB}`;
  const song = pick.song;
  const songHref = `#/songs/${encodeURIComponent(song.id)}`;
  const drillHref = `#/chord-trainer/${encodeURIComponent(drillA)}/${encodeURIComponent(drillB)}`;
  return `
    <article class="sheet bp-step-card" data-bp-step="${esc(def.chord)}" data-bp-index="${index}" data-bp-state="locked" aria-labelledby="bp-step-title-${index}">
      <div class="bp-step-head">
        <span class="bp-step-number" aria-hidden="true">${index + 1}</span>
        <div class="bp-step-heading">
          <p class="eyebrow">Step ${index + 1} of ${BEGINNER_PATH_STEPS.length}</p>
          <h3 id="bp-step-title-${index}" class="bp-step-title"><span class="bp-chord-name">${esc(def.chord)}</span> <span class="bp-chord-full">${esc(chord.full || def.full)}</span></h3>
        </div>
        <span class="tag tag-ghost bp-state-tag" data-bp-state-tag>Locked</span>
      </div>
      <p class="bp-reason" data-bp-reason>${esc(def.reason)}</p>

      <div class="bp-diagram-block">
        <figure class="bp-big-figure">
          <div class="bp-big-top">
            <span class="tag tag-yellow">Easy version</span>
            <span class="bp-big-label">${esc(bigShape.position || bigShape.label || 'Easy shape')}</span>
          </div>
          <div class="bp-big-diagram chord-diagram" data-bp-big-diagram data-bp-diagram-chord="${esc(def.chord)}" data-bp-diagram-index="${shapeList.indexOf(bigShape)}">${chordDiagram(bigShape.diagram)}</div>
          ${chordHearControlsMarkup({ name: def.chord, shapeIndex: shapeList.indexOf(bigShape), surface: 'beginner-big' })}
          <figcaption class="bp-big-caption">Big diagram: ${esc(def.chord)} easy version. Finger numbers T, 1, 2, 3 and 4 are shown on the dots.</figcaption>
        </figure>

        <div class="bp-shapes">
          <div class="bp-shapes-head">
            <h3>Every fingering in the chord library</h3>
            <span class="section-meta" data-bp-shape-count="${shapeList.length}">${shapeList.length} ${shapeList.length === 1 ? 'shape' : 'shapes'}</span>
          </div>
          <div class="bp-shape-grid">${shapesMarkup(chord, shapeList)}</div>
          <p class="bp-shape-legend-note">T = thumb · 1 = index · 2 = middle · 3 = ring · 4 = pinky</p>
        </div>
      </div>

      ${songMarkup(pick)}

      <div class="bp-actions">
        <a class="btn btn-primary bp-btn" href="${drillHref}" data-bp-drill="${esc(drillKey)}" aria-disabled="true" tabindex="-1">${icon('play')} ${esc(def.drillLabel)}</a>
        <a class="btn btn-secondary bp-btn" href="${songHref}" data-bp-song-open="${esc(song.id)}" aria-disabled="true" tabindex="-1">${icon('songs')} Open song: ${esc(song.title)}</a>
      </div>
      ${def.drillNote ? `<p class="bp-action-note">${esc(def.drillNote)}</p>` : ''}

      <div class="bp-step-foot">
        <label class="bp-tick">
          <input class="bp-tick-input" type="checkbox" data-bp-tick="${esc(def.chord)}" aria-label="I can play ${esc(def.chord)}">
          <span class="bp-tick-box" aria-hidden="true">${icon('check')}</span>
          <span class="bp-tick-text">I can play this</span>
        </label>
        <p class="bp-lock-note" data-bp-lock-note>Tick the step before this one to open it.</p>
      </div>
    </article>`;
}

export function renderBeginnerPath(view) {
  let ticks = getBeginnerPathTicks();
  const picks = pickSongs();
  const steps = STEP_DEFS.map((def, index) => ({
    def,
    chord: chordByName(def.chord),
    pick: picks[index] || null
  })).filter((step) => step.chord && step.pick);

  const cardByChord = new Map();
  steps.forEach((step, index) => {
    const shapeList = Array.isArray(step.chord.shapes) ? step.chord.shapes : [];
    cardByChord.set(step.def.chord, stepMarkup(step.def, index, step.chord, shapeList, step.pick));
  });
  const stageCards = STAGE_DEFS.map((stage, stageIndex) => {
    const cardsHtml = stage.chords.map((chord) => cardByChord.get(chord) || '').join('');
    return `
      <section class="bp-stage" data-bp-stage="${stageIndex + 1}" aria-labelledby="bp-stage-${stageIndex + 1}-title">
        <h2 class="bp-stage-title" id="bp-stage-${stageIndex + 1}-title">${esc(stage.title)}</h2>
        <div class="bp-stage-steps">${cardsHtml}</div>
      </section>`;
  }).join('');

  view.innerHTML = `
    <div class="bp-page" data-bp-page>
      ${detailTopbar('#/learn', 'Learn', '<span class="tag tag-ghost">Beginner Path</span>')}
      <header class="page-head bp-head">
        <p class="eyebrow">Beginner Path</p>
        <h1 class="page-title">Seven chords <span class="bp-title-hot">in order.</span></h1>
        <p class="page-lede">Learn one chord at a time in two stages. Stage 1 is Em, C, Am and G. Stage 2 adds D, E and A. See each shape, try the drill and play a real song. Go at your own speed.</p>
      </header>

      <section class="sheet bp-progress-card" aria-labelledby="bp-progress-title" data-bp-progress-card>
        <div class="bp-progress-top">
          <div>
            <p class="eyebrow">Your progress</p>
            <h2 id="bp-progress-title" class="bp-progress-heading">Beginner Path</h2>
            <p class="bp-progress-line" data-bp-progress role="status" aria-live="polite"></p>
          </div>
          <button type="button" class="btn btn-ghost bp-reset-btn" data-bp-reset>Reset</button>
        </div>
        <div class="progress bp-progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${BEGINNER_PATH_STEPS.length}" aria-valuenow="0" aria-label="Beginner Path steps done" data-bp-progress-bar><span data-bp-progress-fill style="width:0%"></span></div>
        <div class="bp-reset-confirm" data-bp-reset-confirm hidden>
          <p>Clear all seven Beginner Path ticks? Your goals and other progress stay saved.</p>
          <div class="bp-confirm-actions">
            <button type="button" class="btn btn-primary bp-confirm-btn" data-bp-reset-yes>Yes, clear ticks</button>
            <button type="button" class="btn btn-secondary bp-confirm-btn" data-bp-reset-no>Keep my ticks</button>
          </div>
        </div>
        <div class="bp-legend-row">
          <span class="bp-legend-title">Finger labels on every diagram</span>
          <div class="finger-legend bp-legend" role="group" aria-label="Finger labels and diagram key">
            <span><b>T</b> thumb</span>
            <span><b>1</b> index</span>
            <span><b>2</b> middle</span>
            <span><b>3</b> ring</span>
            <span><b>4</b> pinky</span>
          </div>
        </div>
      </section>

      <a class="sheet bp-session-link" href="#/practice-session" data-bp-practice-session>
        <span class="bp-session-icon" aria-hidden="true">${icon('clock')}</span>
        <span class="bp-session-copy">
          <strong>10-minute guided session</strong>
          <small>Warm up, your chord change drill, one song and a quiet finish. One block at a time.</small>
        </span>
        <span class="bp-session-arrow" aria-hidden="true">${icon('arrowRight')}</span>
      </a>

      <div class="bp-steps" data-bp-steps>
        ${stageCards}
      </div>
      <p class="bp-next-line" data-bp-next hidden>What to learn next: open <a class="bp-next-link" href="#/tools/chords" data-bp-next-link>Chord review</a> to see all seven chords; the next thing to learn is barre chords.</p>
      <p class="bp-page-note">Chords only. Ticks save on this phone inside your goals. Other pages stay open at all times.</p>
    </div>`;

  const root = view.querySelector('[data-bp-page]');
  if (!root) return () => {};
  const cards = Array.from(root.querySelectorAll('[data-bp-step]'));
  const progressLineEl = root.querySelector('[data-bp-progress]');
  const progressBar = root.querySelector('[data-bp-progress-bar]');
  const progressFill = root.querySelector('[data-bp-progress-fill]');
  const resetConfirm = root.querySelector('[data-bp-reset-confirm]');
  const nextLine = root.querySelector('[data-bp-next]');
  const stepByChord = new Map(steps.map((step, index) => [step.def.chord, { ...step, index }]));

  function isDone(chord) {
    return ticks[chord] === true;
  }

  function isOpen(index) {
    if (index === 0) return true;
    const previous = steps[index - 1];
    const current = steps[index];
    return Boolean(previous && isDone(previous.def.chord)) || Boolean(current && isDone(current.def.chord));
  }

  function doneCount() {
    return steps.filter((step) => isDone(step.def.chord)).length;
  }

  function paint() {
    let count = 0;
    cards.forEach((card) => {
      const chord = card.dataset.bpStep;
      const index = Number(card.dataset.bpIndex);
      const done = isDone(chord);
      const open = isOpen(index);
      const state = open ? (done ? 'done' : 'open') : 'locked';
      if (done) count += 1;
      card.dataset.bpState = state;
      card.dataset.bpOpen = open ? 'true' : 'false';
      card.classList.toggle('is-locked', !open);
      card.classList.toggle('is-done', done);
      const tag = card.querySelector('[data-bp-state-tag]');
      if (tag) {
        tag.textContent = !open ? 'Locked' : done ? 'Done' : 'Open';
        tag.classList.toggle('tag-done', open && done);
        tag.classList.toggle('tag-ghost', !done);
      }
      const tick = card.querySelector('[data-bp-tick]');
      if (tick) {
        tick.checked = done;
        tick.disabled = !open;
      }
      card.querySelectorAll('.bp-btn').forEach((link) => {
        if (open) {
          link.removeAttribute('aria-disabled');
          link.removeAttribute('tabindex');
        } else {
          link.setAttribute('aria-disabled', 'true');
          link.setAttribute('tabindex', '-1');
        }
      });
      const lockNote = card.querySelector('[data-bp-lock-note]');
      if (lockNote) {
        lockNote.hidden = open;
        const prev = index > 0 ? steps[index - 1].def.chord : '';
        lockNote.textContent = ownLockText(index, prev);
      }
    });
    const total = steps.length || BEGINNER_PATH_STEPS.length;
    if (progressLineEl) {
      if (count === 0) progressLineEl.textContent = `0 of ${total} steps done. Start with Em.`;
      else if (count >= total) progressLineEl.textContent = `${count} of ${total} steps done. You can play all seven chords!`;
      else {
        const nextIndex = steps.findIndex((step) => !isDone(step.def.chord));
        const nextName = nextIndex >= 0 ? steps[nextIndex].def.chord : '';
        progressLineEl.textContent = `${count} of ${total} steps done. Next: ${nextName}.`;
      }
    }
    if (progressBar) progressBar.setAttribute('aria-valuenow', String(count));
    if (progressFill) progressFill.style.width = `${Math.round((count / total) * 100)}%`;
    if (nextLine) nextLine.hidden = !(total > 0 && count >= total);
  }

  function ownLockText(index, prev) {
    if (index <= 0) return '';
    return `Tick ${prev} to open this step.`;
  }

  function refreshDiagrams() {
    root.querySelectorAll('[data-bp-diagram-chord]').forEach((el) => {
      const chord = chordByName(el.dataset.bpDiagramChord);
      if (!chord) return;
      const idx = Number(el.dataset.bpDiagramIndex);
      const shape = Array.isArray(chord.shapes) ? chord.shapes[idx] : null;
      if (shape && shape.diagram) el.innerHTML = chordDiagram(shape.diagram);
    });
  }

  function onTickChange(event) {
    const input = event.target instanceof Element ? event.target.closest('[data-bp-tick]') : null;
    if (!input) return;
    const step = input.dataset.bpTick;
    if (!stepByChord.has(step)) return;
    const on = Boolean(input.checked);
    const result = setBeginnerPathTick(step, on);
    if (result && result.ok) {
      ticks = result.ticks || {};
    } else {
      // Keep the page usable when storage is blocked.
      if (on) ticks = { ...ticks, [step]: true };
      else {
        const next = { ...ticks };
        delete next[step];
        ticks = next;
      }
      showToast('Could not save the tick on this phone. It still works on this page.', 'info');
    }
    paint();
  }

  function onRootClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    const lockedLink = target.closest('.bp-step-card.is-locked .bp-btn');
    if (lockedLink) {
      event.preventDefault();
      const card = lockedLink.closest('[data-bp-step]');
      const index = card ? Number(card.dataset.bpIndex) : -1;
      const prev = index > 0 ? steps[index - 1].def.chord : '';
      showToast(`Tick ${prev} first to open this step.`, 'info');
      return;
    }
    if (target.closest('[data-bp-reset]')) {
      resetConfirm.hidden = false;
      const yes = resetConfirm.querySelector('[data-bp-reset-yes]');
      if (yes) yes.focus();
      return;
    }
    if (target.closest('[data-bp-reset-no]')) {
      resetConfirm.hidden = true;
      return;
    }
    if (target.closest('[data-bp-reset-yes]')) {
      const result = resetBeginnerPath();
      if (result && result.ok) ticks = result.ticks || {};
      else {
        ticks = {};
        showToast('Could not clear the saved ticks. Try again.', 'info');
      }
      resetConfirm.hidden = true;
      paint();
      showToast('Beginner Path ticks cleared. Your goals are still saved.', 'ok');
    }
  }

  const resolveBeginnerDiagram = (group) => {
    const figure = group ? group.closest('.bp-shape, .bp-big-figure') : null;
    const diagram = figure ? figure.querySelector('[data-bp-diagram-chord]') : null;
    if (!diagram || !diagram.dataset.bpDiagramChord) return null;
    const chord = chordByName(diagram.dataset.bpDiagramChord);
    const index = Number(diagram.dataset.bpDiagramIndex);
    const shape = chord && Array.isArray(chord.shapes) ? chord.shapes[index] : null;
    return shape && shape.diagram ? shape.diagram : null;
  };
  const cleanupChordHear = bindChordHearControls(root, { getDiagram: resolveBeginnerDiagram });
  root.addEventListener('change', onTickChange);
  root.addEventListener('click', onRootClick);
  window.addEventListener('loud:left-handed', refreshDiagrams);
  paint();

  return function cleanupBeginnerPath() {
    cleanupChordHear();
    stopHearChord();
    root.removeEventListener('change', onTickChange);
    root.removeEventListener('click', onRootClick);
    window.removeEventListener('loud:left-handed', refreshDiagrams);
  };
}
