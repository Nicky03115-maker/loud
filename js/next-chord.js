// Picks the next chord to learn from the chords saved in loud.knownChords.v1.
// Uses the same loose chord names and song counts as the Chords page and Songs filter.

import { CHORD_LIBRARY, libraryChord } from './chord-library.js';
import { knownChordSet, looseChordName, readKnownChordList, readSavedKnownChordList } from './known-chords-filter.js';
import { songsForChord } from './chord-songs.js';

let counts = null;

function chordSongCount(name) {
  if (!counts) {
    counts = new Map();
    CHORD_LIBRARY.forEach((chord) => {
      counts.set(chord.name, songsForChord(chord.name, 0).total);
    });
  }
  return counts.get(name) || 0;
}

export function nextChordToLearn() {
  const saved = readSavedKnownChordList();
  if (!saved.length) {
    const em = libraryChord('E:minor') || CHORD_LIBRARY.find((chord) => chord.name === 'Em');
    if (!em) return { chord: null, count: 0, state: 'all-known' };
    return { chord: em, count: chordSongCount(em.name), state: 'first' };
  }
  const known = knownChordSet(saved);
  let best = null;
  let bestCount = -1;
  CHORD_LIBRARY.forEach((chord) => {
    if (known.has(looseChordName(chord.name))) return;
    const count = chordSongCount(chord.name);
    if (!best || count > bestCount) {
      best = chord;
      bestCount = count;
    }
  });
  if (!best) return { chord: null, count: 0, state: 'all-known' };
  return { chord: best, count: Math.max(0, bestCount), state: 'next' };
}

// Picks a chord Nicky has not learned yet. Uses the starter open chords when
// loud.knownChords.v1 has not been saved. Reads only and stores nothing.
export function nextChordToTry() {
  const known = knownChordSet(readKnownChordList());
  let best = null;
  let bestCount = -1;
  CHORD_LIBRARY.forEach((chord) => {
    if (known.has(looseChordName(chord.name))) return;
    const count = chordSongCount(chord.name);
    if (!best || count > bestCount) {
      best = chord;
      bestCount = count;
    }
  });
  if (!best) return { chord: null, count: 0, state: 'all-known' };
  return { chord: best, count: Math.max(0, bestCount), state: 'next' };
}

export function chordSongCountLine(count) {
  const number = Math.max(0, Math.round(Number(count) || 0));
  return `This chord is in ${number} ${number === 1 ? 'song' : 'songs'}.`;
}
