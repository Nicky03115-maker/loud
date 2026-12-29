// Song of the Day: one beginner-friendly song per day, with a same-day pool.
// The pool favors bands Nicky likes, skips songs he has already opened when
// possible, and stays fixed for the day. Shuffle picks another song from the
// same pool. Everything saves on this phone in loud.songOfDay.v1.

import { SONGS } from './song-data.js';
import { store } from './store.js';
import { chartCapoFor, difficultyInfo, easyChordNames, keyInfo } from './song-tools.js';

const SOTD_KEY = 'loud.songOfDay.v1';
const POOL_SIZE = 12;

// Bands Nicky likes. Names are normalized so "The Offspring" matches "Offspring"
// and "blink-182" matches "Blink-182".
const LIKED_BANDS = [
  'Rage Against the Machine',
  'Slipknot',
  'Metallica',
  'Pantera',
  'AC/DC',
  'Nirvana',
  'Green Day',
  'Blink-182',
  'Foo Fighters',
  'System of a Down',
  'Linkin Park',
  'Alice In Chains',
  'Pearl Jam',
  'Offspring',
  'Limp Bizkit',
  'Korn',
  'Deftones',
  'Misfits',
  'Ramones'
];

function normalizeArtist(name) {
  return String(name || '')
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/^the /, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const LIKED_SET = new Set(LIKED_BANDS.map(normalizeArtist));
const SONG_BY_ID = new Map(SONGS.map((song) => [song.id, song]));

function dateKey(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function dayNumber(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
}

function isPlayable(song) {
  const level = Number(song && song.difficulty && song.difficulty.level) || 0;
  const easy = song && song.easyVersion && Array.isArray(song.easyVersion.chords) ? song.easyVersion.chords : [];
  return level >= 1 && level <= 2 && easy.length > 0;
}

function isLikedBand(song) {
  return LIKED_SET.has(normalizeArtist(song.artist));
}

function sortSongs(list) {
  return list.slice().sort((a, b) => (
    a.artist.localeCompare(b.artist)
    || a.title.localeCompare(b.title)
    || a.id.localeCompare(b.id)
  ));
}

function rotateTake(list, start, count, used) {
  const out = [];
  if (!list.length || count <= 0) return out;
  const offset = ((start % list.length) + list.length) % list.length;
  for (let index = 0; index < list.length && out.length < count; index += 1) {
    const song = list[(offset + index) % list.length];
    if (used.has(song.id)) continue;
    used.add(song.id);
    out.push(song);
  }
  return out;
}

function readState() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(SOTD_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') return null;
    if (typeof data.day !== 'string' || !data.day) return null;
    if (typeof data.id !== 'string' || !data.id) return null;
    if (!Array.isArray(data.pool) || !data.pool.length) return null;
    const pool = data.pool.filter((id) => typeof id === 'string' && SONG_BY_ID.has(id));
    if (!pool.length || !pool.includes(data.id)) return null;
    return { day: data.day, id: data.id, pool };
  } catch {
    return null;
  }
}

function writeState(state) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.setItem(SOTD_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function buildPool(now, previousId = '') {
  const candidates = SONGS.filter(isPlayable);
  const unopened = candidates.filter((song) => !store.isSongOpened(song.id));
  const source = unopened.length ? unopened : candidates;
  const liked = sortSongs(source.filter(isLikedBand));
  const others = sortSongs(source.filter((song) => !isLikedBand(song)));
  const likedLevel1 = liked.filter((song) => song.difficulty.level === 1);
  const likedLevel2 = liked.filter((song) => song.difficulty.level === 2);
  const otherLevel1 = others.filter((song) => song.difficulty.level === 1);
  const otherLevel2 = others.filter((song) => song.difficulty.level === 2);
  const day = dayNumber(now);
  const used = new Set();
  const pool = [];
  const add = (list, start, count) => {
    pool.push(...rotateTake(list, start, count, used));
  };

  // 8 liked songs and 4 other songs when the library has enough. Include
  // beginner (level 1) and easy (level 2) songs in both groups.
  add(likedLevel1, day * 2, 2);
  add(likedLevel2, day * 5, 6);
  add(otherLevel1, day * 3, 1);
  add(otherLevel2, day * 7, 3);
  if (pool.length < POOL_SIZE) add(liked, day * 11, POOL_SIZE - pool.length);
  if (pool.length < POOL_SIZE) add(others, day * 13, POOL_SIZE - pool.length);

  return pool;
}

export function getSongOfDay(now = new Date()) {
  const today = dateKey(now);
  const saved = readState();
  if (saved && saved.day === today) {
    const pool = saved.pool.map((id) => SONG_BY_ID.get(id)).filter(Boolean);
    const song = SONG_BY_ID.get(saved.id);
    if (song && pool.some((item) => item.id === song.id)) {
      return { day: today, song, pool };
    }
  }

  const previousId = saved && saved.day !== today ? saved.id : '';
  const pool = buildPool(now);
  if (!pool.length) return { day: today, song: null, pool: [] };
  let index = ((dayNumber(now) % pool.length) + pool.length) % pool.length;
  if (pool.length > 1 && previousId && pool[index].id === previousId) {
    index = (index + 1) % pool.length;
  }
  const song = pool[index];
  writeState({ day: today, id: song.id, pool: pool.map((item) => item.id) });
  return { day: today, song, pool };
}

export function shuffleSongOfDay(now = new Date()) {
  const current = getSongOfDay(now);
  if (!current.song || current.pool.length <= 1) return current;
  const currentId = current.song.id;
  const unopened = current.pool.filter((song) => song.id !== currentId && !store.isSongOpened(song.id));
  const choices = unopened.length ? unopened : current.pool.filter((song) => song.id !== currentId);
  if (!choices.length) return current;
  const next = choices[Math.floor(Math.random() * choices.length)];
  writeState({ day: current.day, id: next.id, pool: current.pool.map((item) => item.id) });
  return { ...current, song: next };
}

function capoLabel(song) {
  const fret = chartCapoFor(song);
  if (fret > 0) return `Capo ${fret}`;
  const note = `${(song && song.capo) || ''} ${(song && song.easyVersion && song.easyVersion.capo) || ''}`;
  const match = note.match(/capo\s+(?:on\s+)?(?:fret\s+)?(\d+)/i);
  const parsed = match ? Number(match[1]) : 0;
  return parsed > 0 ? `Capo ${parsed}` : 'No capo';
}

export function songOfDayReason(song) {
  const diff = difficultyInfo(song);
  const easy = easyChordNames(song);
  const pair = easy.slice(0, 2).join(' and ');
  const level = Number(song && song.difficulty && song.difficulty.level) || 2;
  const prefix = level === 1 ? 'Beginner' : 'Easy';
  let kind = `${prefix} open chords`;
  if (diff.reason === 'power chords only') kind = `${prefix} power chords`;
  else if (diff.reason === 'open and power chords') kind = `${prefix} open and power chords`;
  else if (diff.reason === 'mostly open chords' || diff.reason === 'open chords only' || diff.reason === 'simple chords and a slow beat') {
    kind = `${prefix} open chords`;
  } else if (diff.reason) {
    kind = `${prefix} ${diff.reason}`;
  }
  return pair ? `${kind}, great for ${pair} practice.` : `${kind}.`;
}

export function songOfDayMeta(song) {
  const diff = difficultyInfo(song);
  const key = keyInfo(song, 0);
  const level = Number(song && song.difficulty && song.difficulty.level) || 1;
  return {
    title: song.title,
    artist: song.artist,
    difficulty: `${diff.label} · Level ${level}`,
    key: key.simple || 'Key not noted',
    capo: capoLabel(song),
    tuning: (song.tuning && song.tuning.name) || 'Standard',
    reason: songOfDayReason(song)
  };
}

export const SONG_OF_DAY_KEY = SOTD_KEY;
