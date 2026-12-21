// Counts the songs that each chord Nicky does not know yet would unlock.
// Uses the same loose chord names as the Songs filter and Today playable card.
// The chart index is built once per visit, after first paint, in small slices.
// Results stay in memory for the visit. This module stores nothing.

import { SONGS } from './song-data.js';
import { CHORD_LIBRARY } from './chord-library.js';
import { chartChordNames, knownChordSet, looseChordName } from './known-chords-filter.js';

const LIBRARY_LOOSE = CHORD_LIBRARY.map((chord) => ({
  chord,
  loose: looseChordName(chord.name)
}));
const GROUP_CHUNK_SIZE = 700;
let chartGroups = null;
let chartGroupsPromise = null;
const countsCache = new Map();

function addSongToGroups(map, song) {
  if (!song || !song.id) return;
  const chords = chartChordNames(song);
  if (!chords.length) return;
  const sorted = chords.slice().sort();
  const key = sorted.join('\u0001');
  let group = map.get(key);
  if (!group) {
    group = { chords: sorted, count: 0 };
    map.set(key, group);
  }
  group.count += 1;
}

function groupsFromMap(map) {
  return [...map.values()];
}

function collectGroupsSync(songs) {
  const map = new Map();
  for (const song of songs) addSongToGroups(map, song);
  return groupsFromMap(map);
}

function buildGroupsAsync(songs) {
  return new Promise((resolve) => {
    const map = new Map();
    let index = 0;
    const step = () => {
      const end = Math.min(songs.length, index + GROUP_CHUNK_SIZE);
      for (; index < end; index += 1) addSongToGroups(map, songs[index]);
      if (index < songs.length) {
        setTimeout(step, 0);
      } else {
        chartGroups = groupsFromMap(map);
        resolve(chartGroups);
      }
    };
    setTimeout(step, 0);
  });
}

function ensureGroupsSync(songs = SONGS) {
  if (songs !== SONGS) return collectGroupsSync(songs);
  if (!chartGroups) chartGroups = collectGroupsSync(SONGS);
  return chartGroups;
}

export function knownChordSignature(knownList) {
  return [...knownChordSet(knownList)].sort().join('|');
}

function makeResult(knownSet, groups, signature) {
  const counts = new Map();
  for (const group of groups) {
    let unknown = '';
    let unknownCount = 0;
    for (const name of group.chords) {
      if (knownSet.has(name)) continue;
      unknown = name;
      unknownCount += 1;
      if (unknownCount > 1) break;
    }
    if (unknownCount === 1) {
      counts.set(unknown, (counts.get(unknown) || 0) + group.count);
    }
  }
  const seenLoose = new Set();
  let top = null;
  for (const { chord, loose } of LIBRARY_LOOSE) {
    if (!loose || seenLoose.has(loose)) continue;
    seenLoose.add(loose);
    if (knownSet.has(loose)) continue;
    const count = counts.get(loose) || 0;
    if (!top || count > top.count) top = { chord, loose, count };
  }
  return { signature, known: knownSet, counts, top };
}

// Look up a cached result only. Never starts a chart scan or blocks first paint.
export function getChordUnlocks(knownList) {
  const signature = knownChordSignature(knownList);
  if (countsCache.has(signature)) return countsCache.get(signature);
  if (!chartGroups) return null;
  const result = makeResult(knownChordSet(knownList), chartGroups, signature);
  countsCache.set(signature, result);
  return result;
}

// Start or reuse the one-time chart scan. The first run waits for a frame and
// then works in short slices so scrolling and taps stay free.
export function prepareChordUnlockCounts(knownList, options = {}) {
  const signature = knownChordSignature(knownList);
  if (countsCache.has(signature)) return Promise.resolve(countsCache.get(signature));
  const finish = () => {
    if (countsCache.has(signature)) return countsCache.get(signature);
    const groups = options.songs && options.songs !== SONGS
      ? collectGroupsSync(options.songs)
      : chartGroups;
    const result = makeResult(knownChordSet(knownList), groups, signature);
    if (!options.songs || options.songs === SONGS) countsCache.set(signature, result);
    return result;
  };
  if (options.sync) {
    ensureGroupsSync(options.songs || SONGS);
    return Promise.resolve(finish());
  }
  return new Promise((resolve) => {
    const start = () => {
      if (chartGroups) {
        resolve(finish());
        return;
      }
      if (!chartGroupsPromise) chartGroupsPromise = buildGroupsAsync(SONGS);
      chartGroupsPromise.then(() => resolve(finish()));
    };
    if (options.immediate) {
      start();
    } else if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(() => window.setTimeout(start, 0));
    } else {
      setTimeout(start, 0);
    }
  });
}

export function chordUnlockInfo(chord, result) {
  if (!chord || !result) return null;
  const loose = looseChordName(chord.name);
  if (!loose || result.known.has(loose)) return null;
  return {
    loose,
    count: result.counts.get(loose) || 0,
    isTop: Boolean(result.top && result.top.chord.id === chord.id)
  };
}

export function chordUnlockLine(count) {
  const number = Math.max(0, Math.round(Number(count) || 0));
  return `Unlocks ${number.toLocaleString('en-US')} ${number === 1 ? 'song' : 'songs'}`;
}

// Pure helper for checks and tests with a custom song list.
export function computeChordUnlocks(knownList, songs = SONGS) {
  const groups = ensureGroupsSync(songs);
  return makeResult(knownChordSet(knownList), groups, knownChordSignature(knownList));
}
