// Old songs to revisit. Reads only loud.songOpened.v1 and loud.songPractice.v1.
// This file never writes to storage.

import { SONGS } from './song-data.js';

const OPENED_KEY = 'loud.songOpened.v1';
const PRACTICE_KEY = 'loud.songPractice.v1';
const DEFAULT_LIMIT = 3;
const SONG_BY_ID = new Map(SONGS.map((song) => [String(song.id), song]));

function readSaved(key) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function positiveTime(value) {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) return value;
  if (typeof value === 'string' && value.trim()) {
    const number = Number(value);
    if (Number.isFinite(number) && number > 0) return number;
  }
  return null;
}

// Returns up to limit songs, oldest touch first. Opened songs keep their saved
// key order (earlier key means opened longer ago). Practiced songs use the
// newest section timestamp for that song.
export function getComeBackSongs(limit = DEFAULT_LIMIT) {
  const cap = Math.max(0, Math.min(Number(limit) || DEFAULT_LIMIT, 50));
  const byId = new Map();
  let openedIndex = 0;
  let practiceIndex = 0;
  const maxIndex = Number.MAX_SAFE_INTEGER;

  function addSong(rawId, source, time) {
    const id = String(rawId || '').trim();
    const song = SONG_BY_ID.get(id);
    if (!song) return;
    let item = byId.get(id);
    if (!item) {
      item = { song, time: null, openedIndex: maxIndex, practiceIndex: maxIndex };
      byId.set(id, item);
    }
    if (time !== null) item.time = item.time === null ? time : Math.max(item.time, time);
    if (source === 'opened') item.openedIndex = Math.min(item.openedIndex, openedIndex++);
    else item.practiceIndex = Math.min(item.practiceIndex, practiceIndex++);
  }

  const opened = readSaved(OPENED_KEY);
  if (opened && typeof opened === 'object' && !Array.isArray(opened)) {
    for (const [rawId, value] of Object.entries(opened)) {
      if (!value) continue;
      addSong(rawId, 'opened', positiveTime(value));
    }
  }

  const practice = readSaved(PRACTICE_KEY);
  if (practice && typeof practice === 'object' && !Array.isArray(practice)) {
    const wrapped = Object.prototype.hasOwnProperty.call(practice, 'songs');
    const source = wrapped ? practice.songs : practice;
    if (source && typeof source === 'object' && !Array.isArray(source)) {
      for (const [rawId, sections] of Object.entries(source)) {
        if (rawId === 'updatedAt' || !sections || typeof sections !== 'object' || Array.isArray(sections)) continue;
        let lastTime = null;
        let touched = false;
        for (const stamp of Object.values(sections)) {
          if (stamp === true) {
            touched = true;
            continue;
          }
          const time = positiveTime(stamp);
          if (time !== null) {
            touched = true;
            lastTime = lastTime === null ? time : Math.max(lastTime, time);
          }
        }
        if (!touched) continue;
        addSong(rawId, 'practice', lastTime);
      }
    }
  }

  const items = [...byId.values()].sort((a, b) => {
    const aTimed = a.time !== null;
    const bTimed = b.time !== null;
    if (aTimed !== bTimed) return aTimed ? 1 : -1;
    if (aTimed && a.time !== b.time) return a.time - b.time;
    if (a.openedIndex !== b.openedIndex) return a.openedIndex - b.openedIndex;
    if (a.practiceIndex !== b.practiceIndex) return a.practiceIndex - b.practiceIndex;
    return a.song.title.localeCompare(b.song.title);
  });

  return items.slice(0, cap).map(({ song }) => ({
    id: song.id,
    title: song.title,
    artist: song.artist
  }));
}
