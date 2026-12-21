// Chord review: known chords sorted by the last time they were played.
// Reads only saved practice history and the known-chords set. Stores nothing.
// Results stay in memory for the visit. Loaded lazily by the Chords page.

import { SONGS } from './song-data.js';
import { CHORD_LIBRARY } from './chord-library.js';
import { chartChordNames, chordNameForKnown, looseChordName, readActiveKnownChordList } from './known-chords-filter.js';
import { songsForChord } from './chord-songs.js';
import { chordPracticeSongsFor } from './chord-practice-songs.js';
import { CHORD_CHANGE_PRACTICE_PAIRS } from './chord-changes.js';
import { practiceDateKey, readPracticeLog } from './practice-timer.js';

export const CHORD_REVIEW_TOP_LIMIT = 4;

const SONG_PRACTICE_KEY = 'loud.songPractice.v1';
const CHORD_CHANGES_KEY = 'loud.chordChanges.v1';
const PRACTICE_LOG_KEY = 'loud.practiceLog.v1';
// Older saved marks can be the boolean true, which the store keeps as 1.
const MIN_REAL_TIMESTAMP = 946684800000;
const DAY_MS = 86400000;
const LIB_BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));
const reviewCache = new Map();

let songsById = null;

function readLocalRaw(key) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return '';
    return window.localStorage.getItem(key) || '';
  } catch {
    return '';
  }
}

function readLocalJson(key) {
  const raw = readLocalRaw(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function validTimestamp(value) {
  const number = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(number) || number < MIN_REAL_TIMESTAMP) return 0;
  return number;
}

function songMap() {
  if (!songsById) {
    songsById = new Map((Array.isArray(SONGS) ? SONGS : []).map((song) => [song.id, song]));
  }
  return songsById;
}

function sectionLooseChords(song, sectionName) {
  if (!song) return [];
  const names = new Set();
  const add = (token) => {
    const loose = looseChordName(token);
    if (loose) names.add(loose);
  };
  const sections = Array.isArray(song.sections) ? song.sections : [];
  if (sections.length) {
    const match = sections.find((section, index) => (
      section && String(section.name || `Section ${index + 1}`) === sectionName
    ));
    if (!match) return [];
    (match.bars || []).forEach((bar) => {
      (bar || []).forEach(add);
    });
    return [...names];
  }
  if (sectionName === 'Whole song') chartChordNames(song).forEach((name) => names.add(name));
  return [...names];
}

function savedSongPractice() {
  const saved = readLocalJson(SONG_PRACTICE_KEY);
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {};
  return saved.songs && typeof saved.songs === 'object' && !Array.isArray(saved.songs) ? saved.songs : saved;
}

function buildHistory() {
  const direct = new Map();
  const mark = (loose, ms) => {
    if (!loose || !ms) return;
    if (!direct.has(loose) || direct.get(loose) < ms) direct.set(loose, ms);
  };

  // Song practice sections: use the saved practice time and the chords in
  // that section of the full chart.
  const practice = savedSongPractice();
  for (const [songId, sections] of Object.entries(practice)) {
    if (!sections || typeof sections !== 'object' || Array.isArray(sections)) continue;
    const song = songMap().get(songId);
    if (!song) continue;
    for (const [sectionName, stamp] of Object.entries(sections)) {
      const ms = validTimestamp(stamp);
      if (!ms) continue;
      sectionLooseChords(song, sectionName).forEach((loose) => mark(loose, ms));
    }
  }

  // Chord change rounds: the saved history has one updatedAt time. Every
  // pair with a saved best score gets that time for its two chords.
  const changes = readLocalJson(CHORD_CHANGES_KEY);
  const changeMs = changes && typeof changes === 'object' ? validTimestamp(changes.updatedAt) : 0;
  const best = changes && changes.best && typeof changes.best === 'object' && !Array.isArray(changes.best)
    ? changes.best
    : {};
  if (changeMs) {
    for (const [pairId, score] of Object.entries(best)) {
      if (!(Number(score) > 0)) continue;
      const pair = CHORD_CHANGE_PRACTICE_PAIRS.find((item) => item.id === pairId);
      if (!pair) continue;
      mark(looseChordName(pair.a), changeMs);
      mark(looseChordName(pair.b), changeMs);
    }
  }

  // Practice log: use the latest logged practice day as the date for known
  // chords that have no song or chord-change history yet.
  let fallbackMs = 0;
  for (const entry of readPracticeLog()) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(entry && entry.date));
    if (!match) continue;
    const ms = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12, 0, 0, 0).getTime();
    if (Number.isFinite(ms) && ms > fallbackMs) fallbackMs = ms;
  }

  return { direct, fallbackMs };
}

function knownLibraryChords(knownList) {
  const seen = new Set();
  const out = [];
  const list = Array.isArray(knownList) ? knownList : readActiveKnownChordList();
  for (const raw of list) {
    const name = chordNameForKnown(raw) || String(raw || '').trim();
    if (!name || seen.has(name)) continue;
    const chord = LIB_BY_NAME.get(name);
    if (!chord) continue;
    seen.add(name);
    out.push(chord);
  }
  return out;
}

function practiceHrefFor(chord, loose) {
  const direct = songsForChord(chord.name, 1);
  if (direct.songs && direct.songs[0]) {
    return `#/songs/${encodeURIComponent(direct.songs[0].id)}`;
  }
  const practice = chordPracticeSongsFor(chord, 1);
  const entry = practice && practice.songs ? practice.songs[0] : null;
  if (entry && entry.song) {
    return `#/songs/${encodeURIComponent(entry.song.id)}`;
  }
  const pair = CHORD_CHANGE_PRACTICE_PAIRS.find((item) => (
    looseChordName(item.a) === loose || looseChordName(item.b) === loose
  ));
  if (pair) return `#/chordchanges/${encodeURIComponent(pair.id)}`;
  return `#/tools/chords/${encodeURIComponent(chord.id)}`;
}

function startOfLocalDay(ms) {
  const date = new Date(ms);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

function daysSince(lastPlayed, now) {
  if (!lastPlayed) return null;
  const diff = startOfLocalDay(now) - startOfLocalDay(lastPlayed);
  return Math.max(0, Math.round(diff / DAY_MS));
}

export function formatChordReviewDays(days) {
  if (days === null || days === undefined || !Number.isFinite(Number(days))) return 'Never played';
  const count = Math.max(0, Math.round(Number(days)));
  if (count === 0) return 'Today';
  if (count === 1) return '1 day ago';
  return `${count} days ago`;
}

export function chordReviewCacheKey(knownList, now = Date.now()) {
  const list = Array.isArray(knownList) ? knownList : [];
  return [
    list.join('\u0001'),
    readLocalRaw(SONG_PRACTICE_KEY),
    readLocalRaw(CHORD_CHANGES_KEY),
    readLocalRaw(PRACTICE_LOG_KEY),
    practiceDateKey(new Date(now))
  ].join('\u0002');
}

// Read the current known-chord review. The result is cached in memory for
// the visit, keyed by the known list, saved history and today's date.
export function getChordReview(knownList = readActiveKnownChordList(), now = Date.now()) {
  const key = chordReviewCacheKey(knownList, now);
  if (reviewCache.has(key)) return reviewCache.get(key);

  const { direct, fallbackMs } = buildHistory();
  const items = knownLibraryChords(knownList).map((chord, order) => {
    const loose = looseChordName(chord.name);
    const directMs = direct.get(loose) || 0;
    const lastPlayed = directMs || fallbackMs || 0;
    const days = daysSince(lastPlayed, now);
    const href = practiceHrefFor(chord, loose);
    return {
      id: chord.id,
      name: chord.name,
      full: chord.full,
      lastPlayed,
      days,
      when: formatChordReviewDays(days),
      href,
      target: href.startsWith('#/songs/') ? 'song' : href.startsWith('#/chordchanges/') ? 'drill' : 'chord',
      source: directMs ? 'history' : fallbackMs ? 'log' : 'none',
      order
    };
  });
  items.sort((a, b) => (b.lastPlayed - a.lastPlayed) || (a.order - b.order));

  const result = { items, total: items.length, topLimit: CHORD_REVIEW_TOP_LIMIT, signature: key };
  if (reviewCache.size > 24) reviewCache.clear();
  reviewCache.set(key, result);
  return result;
}

export function prepareChordReview(knownList = readActiveKnownChordList()) {
  return new Promise((resolve) => {
    const run = () => resolve(getChordReview(knownList));
    if (typeof window !== 'undefined' && typeof window.setTimeout === 'function') window.setTimeout(run, 0);
    else setTimeout(run, 0);
  });
}
