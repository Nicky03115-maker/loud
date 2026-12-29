// Per-song chord change tips for LOUD song pages. Chords only. Read-only:
// no saved state and no storage key. The table covers the 60 most common
// chord-change pairs in the library. Every habit line is checked against the
// standard-tuning Easy shapes in chord-library.js. Pairs outside this table
// use a short general line instead of an invented tip.

import { esc } from './ui.js';

export const CHORD_CHANGE_GENERAL_TIP = 'Keep fingers low to the strings and move slowly.';

export const CHORD_CHANGE_TIPS = Object.freeze({
  'G5>A5': 'Move hand to A root; keep fingers low to the strings.',
  'G>D': 'Keep D string open; keep fingers low to the strings.',
  'E5>G5': 'Move fingers up 3 frets; keep fingers low to the strings.',
  'D5>F5': 'Move hand to low E root; keep fingers low to the strings.',
  'D>A': 'Keep G string fret 2 planted; keep fingers low to the strings.',
  'Em>C': 'Keep D string fret 2 planted; keep fingers low to the strings.',
  'F5>G5': 'Move fingers up 2 frets; keep fingers low to the strings.',
  'D>Em': 'Keep thumb behind neck first; keep fingers low to the strings.',
  'F>C': 'Keep B string fret 1 planted; keep fingers low to the strings.',
  'C>G': 'Keep G string open; keep fingers low to the strings.',
  'A>D': 'Keep G string fret 2 planted; keep fingers low to the strings.',
  'E5>F5': 'Move fingers up 1 fret; keep fingers low to the strings.',
  'Am>F': 'Keep G string fret 2 planted; keep fingers low to the strings.',
  'G>Am': 'Keep thumb behind neck first; keep fingers low to the strings.',
  'Bb5>D5': 'Move hand to D root; keep fingers low to the strings.',
  'C5>D5': 'Move hand to D root; keep fingers low to the strings.',
  'C5>E5': 'Move hand to low E root; keep fingers low to the strings.',
  'A5>C5': 'Move fingers up 3 frets; keep fingers low to the strings.',
  'F5>A5': 'Move hand to A root; keep fingers low to the strings.',
  'Em>G': 'Keep G and B strings open; keep fingers low to the strings.',
  'C>Dm': 'Keep thumb behind neck first; keep fingers low to the strings.',
  'Dm>Bb': 'Keep B string fret 3 planted; keep fingers low to the strings.',
  'Bm>G': 'Keep A string fret 2 planted; keep fingers low to the strings.',
  'A>Bm': 'Keep thumb behind neck first; keep fingers low to the strings.',
  'Dm>F': 'Keep G string fret 2 planted; keep fingers low to the strings.',
  'G>A': 'Keep thumb behind neck first; keep fingers low to the strings.',
  'A>G': 'Keep thumb behind neck first; keep fingers low to the strings.',
  'A5>E5': 'Keep D string fret 2 planted; keep fingers low to the strings.',
  'G5>B5': 'Move hand to A root; keep fingers low to the strings.',
  'Bb5>C5': 'Move fingers up 2 frets; keep fingers low to the strings.',
  'C>D': 'Keep thumb behind neck first; keep fingers low to the strings.',
  'Bb>C': 'Keep thumb behind neck first; keep fingers low to the strings.',
  'E>A': 'Keep high e string open; keep fingers low to the strings.',
  'Bb>F': 'Keep thumb behind neck first; keep fingers low to the strings.',
  'D>E': 'Keep thumb behind neck first; keep fingers low to the strings.',
  'E>F#m': 'Keep thumb behind neck first; keep fingers low to the strings.',
  'B7>E': 'Keep B string open; keep fingers low to the strings.',
  'A>B7': 'Keep G string fret 2 planted; keep fingers low to the strings.',
  'A>E': 'Keep high e string open; keep fingers low to the strings.',
  'G5>E5': 'Move fingers down 3 frets; keep fingers low to the strings.',
  'F5>D5': 'Move hand to D root; keep fingers low to the strings.',
  'G>C': 'Keep G string open; keep fingers low to the strings.',
  'D>G': 'Keep D string open; keep fingers low to the strings.',
  'Am>C': 'Keep B string fret 1 planted; keep fingers low to the strings.',
  'G>Dm': 'Keep D string open; keep fingers low to the strings.',
  'F5>E5': 'Move fingers down 1 fret; keep fingers low to the strings.',
  'D>C': 'Keep thumb behind neck first; keep fingers low to the strings.',
  'E>D': 'Keep thumb behind neck first; keep fingers low to the strings.',
  'C>Am': 'Keep B string fret 1 planted; keep fingers low to the strings.',
  'D5>A5': 'Keep G string fret 2 planted; keep fingers low to the strings.',
  'D5>E5': 'Move hand to low E root; keep fingers low to the strings.',
  'B7>A': 'Keep G string fret 2 planted; keep fingers low to the strings.',
  'E>B': 'Keep thumb behind neck first; keep fingers low to the strings.',
  'C#m>A': 'Keep B string fret 2 planted; keep fingers low to the strings.',
  'B>C#m': 'Keep thumb behind neck first; keep fingers low to the strings.',
  'C5>Eb5': 'Move fingers up 3 frets; keep fingers low to the strings.',
  'A5>B5': 'Move fingers up 2 frets; keep fingers low to the strings.',
  'B5>D5': 'Move hand to D root; keep fingers low to the strings.',
  'F>G': 'Keep thumb behind neck first; keep fingers low to the strings.',
  'D5>C5': 'Keep thumb behind neck first; keep fingers low to the strings.',
});

function cleanToken(value) {
  return String(value == null ? '' : value).trim();
}

// Flatten the song's full chord chart in playing order, including written
// repeats. Same-chord repeats are not chord changes.
export function songChordSequence(song) {
  const tokens = [];
  const add = (value) => {
    const text = cleanToken(value);
    if (text) tokens.push(text);
  };
  const sections = Array.isArray(song && song.sections) && song.sections.length ? song.sections : null;
  if (sections) {
    for (const section of sections) {
      const repeat = Math.max(1, Math.round(Number(section && section.repeat) || 1));
      for (let pass = 0; pass < repeat; pass += 1) {
        for (const bar of (section.bars || [])) {
          for (const name of (Array.isArray(bar) ? bar : [bar])) add(name);
        }
      }
    }
  } else if (Array.isArray(song && song.progression)) {
    for (const bar of song.progression) {
      for (const name of (Array.isArray(bar) ? bar : [bar])) add(name);
    }
  }
  return tokens;
}

function countChordChanges(tokens, counts, firstSeen, sequenceStart) {
  let sequence = sequenceStart;
  for (let index = 0; index + 1 < tokens.length; index += 1) {
    const from = tokens[index];
    const to = tokens[index + 1];
    if (!from || !to || from === to) continue;
    const key = from + '>' + to;
    if (!counts.has(key)) {
      counts.set(key, 0);
      firstSeen.set(key, sequence);
      sequence += 1;
    }
    counts.set(key, counts.get(key) + 1);
  }
  return sequence;
}

function rankedChordChangePairs(counts, firstSeen, limit) {
  return [...counts.entries()]
    .map(([key, count]) => {
      const splitAt = key.indexOf('>');
      return { from: key.slice(0, splitAt), to: key.slice(splitAt + 1), count, order: firstSeen.get(key) };
    })
    .sort((a, b) => b.count - a.count || a.order - b.order)
    .slice(0, Math.max(0, limit));
}

// Count each ordered change (from a to b), then sort by count. Equal counts
// keep the order in which the change first appears in the chart.
export function topChordChangePairs(song, limit = 3) {
  const counts = new Map();
  const firstSeen = new Map();
  countChordChanges(songChordSequence(song), counts, firstSeen, 0);
  return rankedChordChangePairs(counts, firstSeen, limit);
}

// Count ordered changes across a whole library of songs with the same rule.
export function topChordChangePairsAcrossSongs(songs, limit = 10) {
  const counts = new Map();
  const firstSeen = new Map();
  let sequence = 0;
  for (const song of Array.isArray(songs) ? songs : []) {
    sequence = countChordChanges(songChordSequence(song), counts, firstSeen, sequence);
  }
  return rankedChordChangePairs(counts, firstSeen, limit);
}

export function chordChangeTipFor(from, to) {
  const key = cleanToken(from) + '>' + cleanToken(to);
  return Object.prototype.hasOwnProperty.call(CHORD_CHANGE_TIPS, key)
    ? CHORD_CHANGE_TIPS[key]
    : CHORD_CHANGE_GENERAL_TIP;
}

export function chordChangeTipsFor(song, limit = 3) {
  return topChordChangePairs(song, limit).map((pair) => {
    const key = pair.from + '>' + pair.to;
    const written = Object.prototype.hasOwnProperty.call(CHORD_CHANGE_TIPS, key);
    return {
      ...pair,
      label: pair.from + ' to ' + pair.to,
      tip: written ? CHORD_CHANGE_TIPS[key] : CHORD_CHANGE_GENERAL_TIP,
      source: written ? 'table' : 'general'
    };
  });
}

export function chordChangeTipsMarkup(song) {
  const tips = chordChangeTipsFor(song, 3);
  const rows = tips.map((item) => `
      <li class="song-chord-tip" data-chord-tip="${esc(item.from)}>${esc(item.to)}" data-tip-source="${item.source}" data-pair-count="${item.count}">
        <span class="song-chord-tip-pair">${esc(item.label)}</span>
        <p class="song-chord-tip-line">${esc(item.tip)}</p>
      </li>`).join('');
  const body = tips.length
    ? `<ol class="song-chord-tip-list">${rows}
      </ol>`
    : '<p class="song-chord-tip-empty">This chart has one chord, so there are no chord changes to practice.</p>';
  return `
    <section class="song-chord-tips-card" data-song-chord-tips aria-labelledby="song-chord-tips-title">
      <h2 id="song-chord-tips-title">Chord change tips</h2>
      ${body}
    </section>`;
}
