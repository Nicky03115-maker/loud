// What to practice next: one pick and one button for the Home and Today cards.
// Reads only saved data from existing keys. It never writes to storage.
// Pick order: song in progress, song within reach, unknown chord, then a drill.
// Surprise me picks a playable song, Next 5 chord or Goes with progression in
// memory only. No new storage key.

import { CHORD_LIBRARY } from './chord-library.js';
import { SONGS } from './song-data.js';
import { chordHasDiagram } from './chord-of-day.js';
import { chordKnownInList, knownChordSet, looseChordName, readSavedKnownChordList } from './known-chords-filter.js';
import { nextChordsToLearn, readSavedKnownChordIds } from './chord-progress.js';
import { buildPracticeSections } from './song-practice.js';
import { CHORD_CHANGE_PRACTICE_PAIRS } from './chord-changes.js';
import { createChordPanelModal } from './chord-panel.js';
import { bindGoesWith, goesWithMarkup, goesWithProgressions, stopGoesWithPlayback } from './chord-goes-with.js';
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

function playableSongsFor(knownList) {
  if (!Array.isArray(knownList) || !knownList.length) return [];
  const allowed = knownChordSet(knownList);
  const entries = [];
  SONGS.forEach((song) => {
    if (!song || !song.id || !song.title) return;
    const chords = reachSongChordList(song);
    if (!chords.length) return;
    for (const chord of chords) {
      if (!allowed.has(chord.key)) return;
    }
    entries.push({ song });
  });
  entries.sort((a, b) => a.song.artist.localeCompare(b.song.artist)
    || a.song.title.localeCompare(b.song.title)
    || a.song.id.localeCompare(b.song.id));
  return entries;
}

let SURPRISE_SONG_CACHE = { key: '', options: [] };
let SURPRISE_PROGRESSION_OPTIONS = null;
const SURPRISE_KIND_ORDER = ['song', 'chord', 'progression'];

function surpriseSongOptions(knownList) {
  const list = Array.isArray(knownList) ? knownList : [];
  const key = list.join('\u0001');
  if (SURPRISE_SONG_CACHE.key === key) return SURPRISE_SONG_CACHE.options;
  const options = playableSongsFor(list).map(({ song }) => {
    const title = String(song.title || 'Song');
    const artist = String(song.artist || '').trim();
    return {
      kind: 'song',
      source: 'within-reach',
      surprise: true,
      id: String(song.id),
      title,
      artist,
      pick: artist ? `${title} by ${artist}` : title,
      reason: 'You know every chord in this song.',
      actionLabel: 'Open song',
      href: `#/songs/${encodeURIComponent(song.id)}`,
      surpriseKey: `song:${song.id}`
    };
  });
  SURPRISE_SONG_CACHE = { key, options };
  return options;
}

function surpriseChordOptions(knownIds = readSavedKnownChordIds()) {
  return nextChordsToLearn(knownIds, 5).map((chord) => ({
    kind: 'chord',
    source: 'next-five',
    surprise: true,
    chord: chord.name,
    chordId: chord.id,
    pick: `Learn ${chord.name}`,
    reason: 'Next in your list of chords to learn.',
    actionLabel: `See ${chord.name} shapes`,
    surpriseKey: `chord:${chord.id}`
  }));
}

function surpriseProgressionOptions() {
  if (SURPRISE_PROGRESSION_OPTIONS) return SURPRISE_PROGRESSION_OPTIONS;
  const options = [];
  CHORD_LIBRARY.forEach((chord) => {
    const data = goesWithProgressions(chord.name);
    if (!data || !Array.isArray(data.progressions)) return;
    data.progressions.forEach((progression, index) => {
      const chords = Array.isArray(progression.chords) ? progression.chords.slice() : [];
      if (chords.length < 3) return;
      const progressionId = progression.id || `${chord.id}:${index + 1}`;
      options.push({
        kind: 'progression',
        source: 'goes-with',
        surprise: true,
        chord: chord.name,
        chordId: chord.id,
        progression: chords.join(','),
        progressionChords: chords,
        progressionIndex: index,
        progressionId,
        pick: chords.join(', '),
        reason: `A short progression that goes with ${chord.name}.`,
        actionLabel: 'Open Goes with',
        surpriseKey: `progression:${progressionId}`
      });
    });
  });
  SURPRISE_PROGRESSION_OPTIONS = options;
  return options;
}

export function getSurpriseSources(knownList = parseKnownList(), knownIds = readSavedKnownChordIds()) {
  const list = Array.isArray(knownList) ? knownList : [];
  return {
    song: surpriseSongOptions(list),
    chord: surpriseChordOptions(knownIds),
    progression: surpriseProgressionOptions()
  };
}

export function surprisePickKey(pick) {
  if (!pick) return '';
  if (pick.surpriseKey) return String(pick.surpriseKey);
  if (pick.kind === 'song' && pick.id) return `song:${pick.id}`;
  if (pick.kind === 'chord') return `chord:${pick.chordId || pick.chord || ''}`;
  if (pick.kind === 'progression') {
    return `progression:${pick.progressionId || `${pick.chordId || pick.chord || ''}:${pick.progressionIndex || 0}`}`;
  }
  if (pick.kind === 'drill' && pick.pairId) return `drill:${pick.pairId}`;
  return `${pick.kind || 'pick'}:${pick.id || pick.chord || pick.pick || ''}`;
}

export function pickSurprisePick(sources, lastShown = '', random = Math.random) {
  const list = sources && typeof sources === 'object' ? sources : {};
  let groups = SURPRISE_KIND_ORDER.map((kind) => ({
    kind,
    items: Array.isArray(list[kind]) ? list[kind] : []
  })).filter((group) => group.items.length > 0);
  if (!groups.length) return null;
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);
  const lastKey = typeof lastShown === 'string' ? lastShown : surprisePickKey(lastShown);
  if (total <= 1) return groups[0].items[0] || null;
  const withoutLast = groups.map((group) => ({
    ...group,
    items: lastKey ? group.items.filter((item) => surprisePickKey(item) !== lastKey) : group.items
  })).filter((group) => group.items.length > 0);
  if (withoutLast.length) groups = withoutLast;
  const rand = typeof random === 'function' ? random : Math.random;
  const pickIndex = (length) => {
    const value = Number(rand());
    if (!Number.isFinite(value)) return 0;
    return Math.min(length - 1, Math.max(0, Math.floor(value * length)));
  };
  const group = groups[pickIndex(groups.length)] || groups[0];
  return group.items[pickIndex(group.items.length)] || group.items[0] || null;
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

function practiceNextActionHTML(pick) {
  if (pick.kind === 'song' || pick.kind === 'drill') {
    return `<a class="btn btn-primary btn-block practice-next-action" href="${attr(pick.href)}" data-practice-next-action data-practice-next-href="${attr(pick.href)}">${esc(pick.actionLabel)} ${icon('arrowRight')}</a>`;
  }
  if (pick.kind === 'progression') {
    return `<button type="button" class="btn btn-primary btn-block practice-next-action" data-practice-next-action data-practice-next-progression="${attr(pick.progression || '')}" data-practice-next-progression-index="${attr(pick.progressionIndex == null ? '' : pick.progressionIndex)}" data-practice-next-chord="${attr(pick.chord || '')}" data-practice-next-chord-id="${attr(pick.chordId || '')}" aria-haspopup="dialog">${icon('pick')} <span>${esc(pick.actionLabel || 'Open Goes with')}</span></button>`;
  }
  return `<button type="button" class="btn btn-primary btn-block practice-next-action" data-practice-next-action data-practice-next-chord="${attr(pick.chord)}" data-practice-next-chord-id="${attr(pick.chordId || '')}" aria-haspopup="dialog">${icon('grid')} <span>${esc(pick.actionLabel)}</span></button>`;
}

function practiceNextBodyHTML(pick) {
  return `<p class="practice-next-line"><strong class="practice-next-pick" data-practice-next-pick>${esc(pick.pick)}</strong><span class="practice-next-reason" data-practice-next-reason>${esc(pick.reason)}</span></p>
      ${practiceNextActionHTML(pick)}`;
}

export function practiceNextMarkup(pick, options = {}) {
  const idPrefix = options.idPrefix || 'practice-next';
  if (!pick || pick.kind === 'empty') {
    return `<div class="practice-next-root" data-practice-next-root data-practice-next-state="empty">
      <p class="practice-next-empty" data-practice-next-empty>What to practice next will show after you open a song or mark a chord as known.</p>
    </div>`;
  }
  const sectionName = pick.section && pick.section.name ? pick.section.name : '';
  const missing = Array.isArray(pick.missing) ? pick.missing.join(', ') : '';
  return `<div class="practice-next-root" data-practice-next-root data-practice-next-state="${attr(pick.kind)}">
    <section class="practice-next-card" aria-labelledby="${attr(idPrefix)}-title" data-practice-next-card data-practice-next-kind="${attr(pick.kind)}" data-practice-next-source="${attr(pick.source || '')}" data-practice-next-song="${attr(pick.id || '')}" data-practice-next-section="${attr(sectionName)}" data-practice-next-chord="${attr(pick.chord || '')}" data-practice-next-missing="${attr(missing)}" data-practice-next-href="${attr(pick.href || '')}" data-practice-next-progression="${attr(pick.progression || '')}" data-practice-next-progression-index="${attr(pick.progressionIndex == null ? '' : pick.progressionIndex)}" data-practice-next-surprise-mode="${pick.surprise ? 'true' : 'false'}">
      <div class="practice-next-head">
        <p class="eyebrow practice-next-eyebrow" id="${attr(idPrefix)}-title">What to practice next</p>
        <button type="button" class="practice-next-surprise" data-practice-next-surprise aria-label="Surprise me. Show a random practice pick.">${icon('pick')} <span>Surprise me</span></button>
      </div>
      <div class="practice-next-body" data-practice-next-body aria-live="polite">${practiceNextBodyHTML(pick)}</div>
    </section>
  </div>`;
}

export function bindPracticeNext(view, pick = null) {
  const scope = view && typeof view.querySelector === 'function' ? view : (typeof document !== 'undefined' ? (document.getElementById('view') || document) : null);
  if (!scope) return () => {};
  const root = scope.querySelector ? scope.querySelector('[data-practice-next-root]') : null;
  if (!root) return () => {};
  const card = root.querySelector('[data-practice-next-card]');
  const body = root.querySelector('[data-practice-next-body]');
  if (!card || !body) return () => {};
  const modal = createChordPanelModal(scope, { looseFallback: true });
  let currentPick = pick && pick.kind ? pick : null;
  let lastShownKey = currentPick ? surprisePickKey(currentPick) : '';
  let cleanupGoesWith = null;
  let goesBackdrop = null;
  let goesTrigger = null;
  let disposed = false;

  function closeGoesPanel(restoreFocus = true) {
    if (!goesBackdrop) return;
    stopGoesWithPlayback('stopped');
    if (cleanupGoesWith) {
      const cleanup = cleanupGoesWith;
      cleanupGoesWith = null;
      try { cleanup(); } catch { /* keep the page usable */ }
    }
    document.removeEventListener('keydown', onGoesKeyDown);
    const node = goesBackdrop;
    goesBackdrop = null;
    node.remove();
    const trigger = goesTrigger;
    goesTrigger = null;
    if (restoreFocus && trigger && trigger.isConnected) {
      try { trigger.focus({ preventScroll: true }); } catch { /* focus stays where it is */ }
    }
  }

  function onGoesKeyDown(event) {
    if (event.key !== 'Escape' || !goesBackdrop) return;
    if (document.querySelector('[data-chord-panel]')) return;
    event.preventDefault();
    event.stopPropagation();
    closeGoesPanel(true);
  }

  function openGoesPanel(trigger, pickData) {
    if (disposed || !pickData || pickData.kind !== 'progression') return;
    closeGoesPanel(false);
    const chordName = String(pickData.chord || '');
    if (!chordName) return;
    const chords = Array.isArray(pickData.progressionChords)
      ? pickData.progressionChords.slice()
      : String(pickData.progression || '').split(',').map((name) => name.trim()).filter(Boolean);
    const progressText = chords.join(', ');
    const backdrop = document.createElement('div');
    backdrop.className = 'chord-panel-backdrop practice-next-goes-backdrop';
    backdrop.setAttribute('data-practice-next-goes-backdrop', '');
    backdrop.innerHTML = `<section class="chord-panel practice-next-goes-panel" role="dialog" aria-modal="true" aria-labelledby="practice-next-goes-title" data-practice-next-goes-panel data-practice-next-goes-chord="${attr(chordName)}" data-practice-next-goes-progression="${attr(pickData.progression || '')}" data-practice-next-goes-index="${attr(pickData.progressionIndex == null ? '' : pickData.progressionIndex)}">
      <header class="chord-panel-head">
        <div class="chord-panel-headcopy">
          <p class="chord-panel-kicker">Surprise progression</p>
          <h2 class="chord-panel-title" id="practice-next-goes-title" data-practice-next-goes-title>${esc(progressText)}</h2>
          <p class="chord-panel-hint">Goes with ${esc(chordName)}. Start on ${esc(chordName)}.</p>
        </div>
        <button type="button" class="chord-panel-close" data-practice-next-goes-close aria-label="Close Goes with">Close</button>
      </header>
      <div class="chord-panel-body practice-next-goes-body">${goesWithMarkup(chordName, { surface: 'panel' })}</div>
    </section>`;
    document.body.appendChild(backdrop);
    goesBackdrop = backdrop;
    goesTrigger = trigger || null;
    const closeBtn = backdrop.querySelector('[data-practice-next-goes-close]');
    if (closeBtn) {
      closeBtn.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        closeGoesPanel(true);
      });
    }
    backdrop.addEventListener('click', (event) => { if (event.target === backdrop) closeGoesPanel(true); });
    const picked = String(pickData.progression || '');
    backdrop.querySelectorAll('[data-goes-with-row]').forEach((row) => {
      if (picked && row.dataset.goesWithProgression === picked) row.classList.add('is-surprise-pick');
    });
    cleanupGoesWith = bindGoesWith(backdrop, {
      onOpenChord: (name, chordTrigger) => { modal.openPanel(name, chordTrigger); }
    });
    document.addEventListener('keydown', onGoesKeyDown);
    if (closeBtn && typeof closeBtn.focus === 'function') {
      try { closeBtn.focus({ preventScroll: true }); } catch { /* focus stays where it is */ }
    }
  }

  function paintSurprise(nextPick) {
    currentPick = nextPick;
    lastShownKey = surprisePickKey(nextPick);
    root.dataset.practiceNextState = nextPick.kind || '';
    const sectionName = nextPick.section && nextPick.section.name ? nextPick.section.name : '';
    const missing = Array.isArray(nextPick.missing) ? nextPick.missing.join(', ') : '';
    card.dataset.practiceNextKind = nextPick.kind || '';
    card.dataset.practiceNextSource = nextPick.source || '';
    card.dataset.practiceNextSong = nextPick.id || '';
    card.dataset.practiceNextSection = sectionName;
    card.dataset.practiceNextChord = nextPick.chord || '';
    card.dataset.practiceNextMissing = missing;
    card.dataset.practiceNextHref = nextPick.href || '';
    card.dataset.practiceNextProgression = nextPick.progression || '';
    card.dataset.practiceNextProgressionIndex = nextPick.progressionIndex == null ? '' : String(nextPick.progressionIndex);
    card.dataset.practiceNextSurpriseMode = nextPick.surprise ? 'true' : 'false';
    body.innerHTML = practiceNextBodyHTML(nextPick);
  }

  function onRootClick(event) {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    const surpriseBtn = target.closest('[data-practice-next-surprise]');
    if (surpriseBtn && root.contains(surpriseBtn)) {
      event.preventDefault();
      const nextPick = pickSurprisePick(getSurpriseSources(), lastShownKey, Math.random);
      if (!nextPick) return;
      paintSurprise(nextPick);
      return;
    }
    const action = target.closest('[data-practice-next-action]');
    if (!action || !root.contains(action)) return;
    const kind = currentPick && currentPick.kind ? currentPick.kind : (card.dataset.practiceNextKind || '');
    if (kind === 'chord') {
      event.preventDefault();
      const chordName = currentPick && currentPick.chord ? currentPick.chord : (action.dataset.practiceNextChord || '');
      if (chordName) modal.openPanel(chordName, action);
      return;
    }
    if (kind === 'progression') {
      event.preventDefault();
      openGoesPanel(action, currentPick);
    }
  }

  root.addEventListener('click', onRootClick);
  return () => {
    disposed = true;
    root.removeEventListener('click', onRootClick);
    closeGoesPanel(false);
    try { modal.closePanel(false); } catch { /* keep the page usable */ }
  };
}
