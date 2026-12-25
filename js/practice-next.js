// What to practice next: one pick and one button for the Home and Today cards.
// Reads only saved data from existing keys. It never writes to storage.
// Pick order: song in progress, song within reach, unknown chord, then a drill.

import { CHORD_LIBRARY } from './chord-library.js';
import { SONGS } from './song-data.js';
import { chordHasDiagram } from './chord-of-day.js';
import { chordKnownInList, knownChordSet, looseChordName, readSavedKnownChordList } from './known-chords-filter.js';
import { buildPracticeSections } from './song-practice.js';
import { CHORD_CHANGE_PRACTICE_PAIRS } from './chord-changes.js';
import { createChordPanelModal } from './chord-panel.js';
import { icon } from './icons.js';
import { esc } from './ui.js';

const PRACTICE_LOG_KEY = 'loud.practiceLog.v1';
const SONG_PRACTICE_KEY = 'loud.songPractice.v1';
const SONG_OPENED_KEY = 'loud.songOpened.v1';
const TODAY_KEY = 'loud.today.v1';
const EXTRAS_KEY = 'loud.extras.v1';

const SONG_BY_ID = new Map(SONGS.map((song) => [String(song.id), song]));
const SONG_BY_TITLE = new Map(SONGS.map((song) => [String(song.title || '').trim().toLowerCase(), song]));
const REACH_CHORDS_CACHE = new WeakMap();
const SECTION_CACHE = new WeakMap();

function readRaw(key) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function isObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function keysOf(value) {
  return isObject(value) ? Object.keys(value).filter((key) => value[key]) : [];
}

function latestStamp(values) {
  let latest = 0;
  if (!Array.isArray(values)) return latest;
  for (const value of values) {
    const number = Number(value);
    if (Number.isFinite(number) && number > latest) latest = number;
  }
  return latest;
}

function parseKnownList() {
  return readSavedKnownChordList();
}

function parseSongPractice(raw) {
  const root = isObject(raw) ? raw : {};
  const wrapped = isObject(root.songs);
  const songs = {};
  const source = wrapped ? root.songs : root;
  for (const [songId, sections] of Object.entries(source)) {
    if (!wrapped && ['updatedAt', 'steps', 'playAlong', 'easyVersion', 'songs'].includes(songId)) continue;
    if (typeof songId !== 'string' || !songId || !isObject(sections)) continue;
    const done = {};
    for (const [name, stamp] of Object.entries(sections)) {
      if (typeof name !== 'string' || !name || !stamp) continue;
      done[name] = typeof stamp === 'number' && Number.isFinite(stamp) ? stamp : true;
    }
    if (Object.keys(done).length) songs[songId] = done;
  }
  const steps = {};
  if (isObject(root.steps)) {
    for (const [songId, list] of Object.entries(root.steps)) {
      if (typeof songId !== 'string' || !songId || !isObject(list)) continue;
      const done = {};
      for (const step of [1, 2, 3]) {
        const stamp = list[String(step)];
        if (!stamp) continue;
        done[String(step)] = typeof stamp === 'number' && Number.isFinite(stamp) ? stamp : true;
      }
      if (Object.keys(done).length) steps[songId] = done;
    }
  }
  const playAlong = {};
  if (isObject(root.playAlong)) {
    for (const [songId, value] of Object.entries(root.playAlong)) {
      if (typeof songId === 'string' && songId && isObject(value)) playAlong[songId] = value;
    }
  }
  const easyVersion = {};
  if (isObject(root.easyVersion)) {
    for (const [songId, value] of Object.entries(root.easyVersion)) {
      if (typeof songId === 'string' && songId && value === true) easyVersion[songId] = true;
    }
  }
  return {
    songs,
    steps,
    playAlong,
    easyVersion,
    updatedAt: Number.isFinite(Number(root.updatedAt)) ? Math.max(0, Number(root.updatedAt)) : 0,
    hasActivity: Boolean(
      Object.keys(songs).length || Object.keys(steps).length
      || Object.keys(playAlong).length || Object.keys(easyVersion).length
    )
  };
}

function hasOpenedEntries(raw) {
  return keysOf(raw).length > 0;
}

function hasPracticeLogEntries(raw) {
  if (!Array.isArray(raw)) return false;
  return raw.some((entry) => isObject(entry) && typeof entry.date === 'string' && Number(entry.minutes) >= 1);
}

function hasTodayActivity(raw) {
  if (!isObject(raw)) return false;
  if (Number(raw.allDoneAt) > 0) return true;
  if (isObject(raw.done) && Object.values(raw.done).some(Boolean)) return true;
  return false;
}

function hasExtrasActivity(raw) {
  if (!isObject(raw)) return false;
  if (Number(raw.bestStreak) > 0 || Number(raw.cleanNotes) > 0 || raw.screamTried) return true;
  if (isObject(raw.daily) && Number(raw.daily.doneAt) > 0) return true;
  if (isObject(raw.game) && (Number(raw.game.plays) > 0 || Number(raw.game.best) > 0)) return true;
  if (isObject(raw.lanes) && ['total', 'songs', 'lessonDrills', 'bestScore', 'perfect'].some((key) => Number(raw.lanes[key]) > 0)) return true;
  return ['practiceDays', 'steps', 'drillsDone', 'songsDone', 'tunedStrings'].some((key) => keysOf(raw[key]).length > 0);
}

function hasAnySavedData(practice) {
  return parseKnownList().length > 0
    || hasPracticeLogEntries(readRaw(PRACTICE_LOG_KEY))
    || practice.hasActivity
    || hasOpenedEntries(readRaw(SONG_OPENED_KEY))
    || hasTodayActivity(readRaw(TODAY_KEY))
    || hasExtrasActivity(readRaw(EXTRAS_KEY));
}

function practiceSectionsFor(song) {
  if (!song) return [];
  if (SECTION_CACHE.has(song)) return SECTION_CACHE.get(song);
  let sections = [];
  try {
    sections = buildPracticeSections(song);
  } catch {
    sections = [];
  }
  if ((!Array.isArray(sections) || !sections.length) && Array.isArray(song.sections)) {
    sections = song.sections.map((section, index) => ({
      index,
      name: String(section && section.name || `Section ${index + 1}`)
    }));
  }
  if (!Array.isArray(sections)) sections = [];
  SECTION_CACHE.set(song, sections);
  return sections;
}

function songFinished(song, practice) {
  if (!song) return false;
  const id = String(song.id);
  const sections = practiceSectionsFor(song);
  const doneSections = practice.songs[id] || {};
  if (sections.length && sections.every((section) => Boolean(doneSections[section.name]))) return true;
  const doneSteps = practice.steps[id] || {};
  return Boolean(doneSteps['3']);
}

function songPracticeTime(practice, songId) {
  const stamps = [];
  const sections = practice.songs[songId];
  if (sections) stamps.push(...Object.values(sections));
  const steps = practice.steps[songId];
  if (steps) stamps.push(...Object.values(steps));
  let latest = latestStamp(stamps);
  if (!latest && practice.updatedAt > 0) latest = practice.updatedAt;
  return latest || 0;
}

function collectProgressSongs(practice) {
  const touched = new Map();
  let order = 0;
  const touch = (rawId, time = 0) => {
    const id = String(rawId || '').trim();
    const song = SONG_BY_ID.get(id);
    if (!song) return;
    const item = touched.get(id) || { song, time: 0, order: 0 };
    const stamp = Number(time);
    if (Number.isFinite(stamp) && stamp > item.time) item.time = stamp;
    item.order = order++;
    touched.set(id, item);
  };

  const opened = readRaw(SONG_OPENED_KEY);
  if (isObject(opened)) {
    for (const [songId, value] of Object.entries(opened)) {
      if (!value) continue;
      touch(songId, typeof value === 'number' ? value : 0);
    }
  }

  for (const [songId, sections] of Object.entries(practice.songs)) {
    touch(songId, songPracticeTime(practice, songId));
    if (!sections) continue;
  }
  for (const songId of Object.keys(practice.steps)) touch(songId, songPracticeTime(practice, songId));
  for (const songId of Object.keys(practice.playAlong)) touch(songId, practice.updatedAt);
  for (const songId of Object.keys(practice.easyVersion)) touch(songId, practice.updatedAt);

  const log = readRaw(PRACTICE_LOG_KEY);
  if (Array.isArray(log)) {
    for (const entry of log) {
      if (!isObject(entry)) continue;
      const songs = Array.isArray(entry.songs) ? entry.songs : (entry.song ? [entry.song] : []);
      for (const item of songs) {
        if (typeof item === 'string') {
          const titleMatch = SONG_BY_TITLE.get(item.trim().toLowerCase());
          if (titleMatch) touch(titleMatch.id, 0);
          continue;
        }
        if (!isObject(item)) continue;
        const id = item.id || item.songId || '';
        if (id && SONG_BY_ID.has(String(id))) {
          touch(id, 0);
          continue;
        }
        const title = String(item.title || item.song || item.name || '').trim().toLowerCase();
        const song = title ? SONG_BY_TITLE.get(title) : null;
        if (song) touch(song.id, 0);
      }
    }
  }

  return [...touched.values()].sort((a, b) => {
    if (a.time && b.time && a.time !== b.time) return b.time - a.time;
    if (a.time && !b.time) return -1;
    if (!a.time && b.time) return 1;
    return b.order - a.order;
  });
}

function firstSectionToPractice(song, practice) {
  const sections = practiceSectionsFor(song);
  const done = practice.songs[String(song.id)] || {};
  const open = sections.find((section) => !done[section.name]) || sections[0] || null;
  const name = open && open.name ? String(open.name) : 'Whole song';
  return {
    name,
    index: open && Number.isFinite(Number(open.index)) ? Number(open.index) : 0
  };
}

function pickInProgressSong(practice) {
  for (const item of collectProgressSongs(practice)) {
    if (songFinished(item.song, practice)) continue;
    const song = item.song;
    const section = firstSectionToPractice(song, practice);
    const artist = String(song.artist || '').trim();
    return {
      kind: 'song',
      source: 'in-progress',
      id: String(song.id),
      title: String(song.title || 'Song'),
      artist,
      section,
      pick: artist ? `${song.title} by ${artist} · ${section.name}` : `${song.title} · ${section.name}`,
      reason: `You started this song. Practice ${section.name}.`,
      actionLabel: 'Open song',
      href: `#/songs/${encodeURIComponent(song.id)}`
    };
  }
  return null;
}

function reachSongChordList(song) {
  if (!song) return [];
  if (REACH_CHORDS_CACHE.has(song)) return REACH_CHORDS_CACHE.get(song);
  const out = [];
  const seen = new Set();
  const add = (raw) => {
    const name = typeof raw === 'string' ? raw.trim() : (raw && raw.name ? String(raw.name).trim() : '');
    if (!name) return;
    const key = looseChordName(name);
    if (!key || seen.has(key)) return;
    seen.add(key);
    out.push({ key, name });
  };
  if (Array.isArray(song.sections) && song.sections.length) {
    song.sections.forEach((section) => {
      (section.bars || []).forEach((bar) => (bar || []).forEach(add));
    });
  } else if (Array.isArray(song.progression) && song.progression.length) {
    song.progression.forEach((bar) => (bar || []).forEach(add));
  } else if (Array.isArray(song.chords)) {
    song.chords.forEach(add);
  }
  REACH_CHORDS_CACHE.set(song, out);
  return out;
}

// Same rules and sort order as the Songs within reach list: one or two missing
// chart chords, then one missing first, then artist, title and id.
function reachSongsFor(knownList) {
  if (!Array.isArray(knownList) || !knownList.length) return [];
  const allowed = knownChordSet(knownList);
  const entries = [];
  SONGS.forEach((song) => {
    if (!song || !song.id || !song.title) return;
    const chords = reachSongChordList(song);
    if (!chords.length) return;
    const missing = [];
    for (const chord of chords) {
      if (allowed.has(chord.key)) continue;
      missing.push(chord.name);
      if (missing.length > 2) break;
    }
    if (missing.length === 1 || missing.length === 2) entries.push({ song, missing });
  });
  entries.sort((a, b) => a.missing.length - b.missing.length
    || a.song.artist.localeCompare(b.song.artist)
    || a.song.title.localeCompare(b.song.title)
    || a.song.id.localeCompare(b.song.id));
  return entries;
}

function pickReachSong(knownList) {
  const entry = reachSongsFor(knownList)[0];
  if (!entry) return null;
  const song = entry.song;
  const missing = entry.missing;
  const pick = song.artist ? `${song.title} by ${song.artist}` : String(song.title);
  const missingLine = missing.length === 1
    ? `Add ${missing[0]}.`
    : `Add ${missing[0]} and ${missing[1]}.`;
  return {
    kind: 'song',
    source: 'within-reach',
    id: String(song.id),
    title: String(song.title),
    artist: String(song.artist || ''),
    missing,
    pick,
    reason: `You know all but ${missing.length === 1 ? 'one chord' : 'two chords'}. ${missingLine}`,
    actionLabel: 'Open song',
    href: `#/songs/${encodeURIComponent(song.id)}`
  };
}

function pickUnknownChord(knownList) {
  const chord = CHORD_LIBRARY.find((item) => chordHasDiagram(item) && !chordKnownInList(item, knownList));
  if (!chord) return null;
  return {
    kind: 'chord',
    source: 'new-chord',
    chord: chord.name,
    chordId: chord.id,
    pick: `Learn ${chord.name}`,
    reason: `You have not marked ${chord.name} as known yet.`,
    actionLabel: `See ${chord.name} shapes`
  };
}

function pickDrill(now = new Date()) {
  const pairs = CHORD_CHANGE_PRACTICE_PAIRS;
  if (!Array.isArray(pairs) || !pairs.length) return null;
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  const pair = pairs[((day % pairs.length) + pairs.length) % pairs.length];
  return {
    kind: 'drill',
    source: 'all-known',
    pairId: pair.id,
    pick: `${pair.label || `${pair.a} → ${pair.b}`} chord change drill`,
    reason: 'You know every chord. Keep them sharp with one minute of changes.',
    actionLabel: 'Start drill',
    href: `#/chordchanges/${encodeURIComponent(pair.id)}`
  };
}

export function getPracticeNext(now = new Date()) {
  const practice = parseSongPractice(readRaw(SONG_PRACTICE_KEY));
  if (!hasAnySavedData(practice)) return { kind: 'empty', source: 'empty' };
  const knownList = parseKnownList();
  return pickInProgressSong(practice)
    || pickReachSong(knownList)
    || pickUnknownChord(knownList)
    || pickDrill(now)
    || { kind: 'empty', source: 'empty' };
}

function attr(value) {
  return esc(String(value === undefined || value === null ? '' : value));
}

export function practiceNextMarkup(pick, options = {}) {
  const idPrefix = options.idPrefix || 'practice-next';
  if (!pick || pick.kind === 'empty') {
    return `<div class="practice-next-root" data-practice-next-root data-practice-next-state="empty">
      <p class="practice-next-empty" data-practice-next-empty>What to practice next will show after you open a song or mark a chord as known.</p>
    </div>`;
  }
  const isChord = pick.kind === 'chord';
  const action = pick.kind === 'song' || pick.kind === 'drill'
    ? `<a class="btn btn-primary btn-block practice-next-action" href="${attr(pick.href)}" data-practice-next-action data-practice-next-href="${attr(pick.href)}">${esc(pick.actionLabel)} ${icon('arrowRight')}</a>`
    : `<button type="button" class="btn btn-primary btn-block practice-next-action" data-practice-next-action data-practice-next-chord="${attr(pick.chord)}" data-practice-next-chord-id="${attr(pick.chordId || '')}" aria-haspopup="dialog">${icon('grid')} <span>${esc(pick.actionLabel)}</span></button>`;
  const sectionName = pick.section && pick.section.name ? pick.section.name : '';
  const missing = Array.isArray(pick.missing) ? pick.missing.join(', ') : '';
  return `<div class="practice-next-root" data-practice-next-root data-practice-next-state="${attr(pick.kind)}">
    <section class="practice-next-card" aria-labelledby="${attr(idPrefix)}-title" data-practice-next-card data-practice-next-kind="${attr(pick.kind)}" data-practice-next-source="${attr(pick.source || '')}" data-practice-next-song="${attr(pick.id || '')}" data-practice-next-section="${attr(sectionName)}" data-practice-next-chord="${attr(pick.chord || '')}" data-practice-next-missing="${attr(missing)}" data-practice-next-href="${attr(pick.href || '')}">
      <p class="eyebrow practice-next-eyebrow" id="${attr(idPrefix)}-title">What to practice next</p>
      <p class="practice-next-line"><strong class="practice-next-pick" data-practice-next-pick>${esc(pick.pick)}</strong><span class="practice-next-reason" data-practice-next-reason>${esc(pick.reason)}</span></p>
      ${action}
    </section>
  </div>`;
}

export function bindPracticeNext(view, pick = null) {
  const scope = view && typeof view.querySelector === 'function' ? view : (typeof document !== 'undefined' ? (document.getElementById('view') || document) : null);
  if (!scope) return () => {};
  const root = scope.querySelector ? scope.querySelector('[data-practice-next-root]') : null;
  if (!root) return () => {};
  const action = root.querySelector('[data-practice-next-action]');
  const card = root.querySelector('[data-practice-next-card]');
  const kind = pick && pick.kind ? pick.kind : (card && card.dataset ? card.dataset.practiceNextKind : '');
  const chordName = pick && pick.chord ? pick.chord : (action && action.dataset ? action.dataset.practiceNextChord : '');
  if (!action || kind !== 'chord' || !chordName) return () => {};
  const modal = createChordPanelModal(scope, { looseFallback: true });
  const onClick = () => modal.openPanel(chordName, action);
  action.addEventListener('click', onClick);
  return () => {
    action.removeEventListener('click', onClick);
    try { modal.closePanel(false); } catch { /* keep the page usable */ }
  };
}
