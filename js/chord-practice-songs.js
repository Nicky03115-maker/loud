// Songs to practice this chord: read-only card for the chord page.
// Uses the shared song library and full chord charts already in the app.
// No saved state and no storage keys.

import { SONGS } from './data.js';
import { icon } from './icons.js';
import { songChordSequence } from './song-chord-tips.js';
import { songChordNames } from './song-tools.js';
import { esc } from './ui.js';

export const CHORD_PRACTICE_SONG_LIMIT = 3;

let statsCache = null;

function songPracticeStats() {
  if (statsCache) return statsCache;
  const list = [];
  for (const song of Array.isArray(SONGS) ? SONGS : []) {
    if (!song || !song.id) continue;
    const chords = songChordNames(song);
    if (!chords.length) continue;
    const counts = new Map();
    for (const token of songChordSequence(song)) {
      if (!token) continue;
      counts.set(token, (counts.get(token) || 0) + 1);
    }
    list.push({ song, chords, distinct: chords.length, counts });
  }
  statsCache = list;
  return statsCache;
}

// Returns the total library song count for this exact chord and up to `limit`
// practice songs. Songs with fewer different chords come first, then songs
// that use the target chord more often. Ties keep the library order.
export function chordPracticeSongsFor(chord, limit = CHORD_PRACTICE_SONG_LIMIT) {
  const name = typeof chord === 'string' ? chord.trim() : String(chord && chord.name ? chord.name : '').trim();
  const cap = Math.max(0, Math.floor(Number(limit) || 0));
  if (!name) return { name: '', total: 0, songs: [] };
  const matches = [];
  for (const entry of songPracticeStats()) {
    if (!entry.chords.includes(name)) continue;
    matches.push({
      song: entry.song,
      chords: entry.chords,
      distinct: entry.distinct,
      uses: entry.counts.get(name) || 0
    });
  }
  const total = matches.length;
  matches.sort((a, b) => a.distinct - b.distinct || b.uses - a.uses);
  return {
    name,
    total,
    songs: cap > 0 ? matches.slice(0, cap) : []
  };
}

function practiceRowMarkup(entry, index) {
  const song = entry.song;
  const chordNames = entry.chords;
  return `
    <li class="chord-practice-row" data-chord-practice-row data-rank="${index + 1}" data-song-id="${esc(song.id)}" data-chord-count="${entry.distinct}" data-target-count="${entry.uses}">
      <a class="chord-practice-link" href="#/songs/${encodeURIComponent(song.id)}" data-chord-practice-song="${esc(song.id)}" aria-label="Open ${esc(song.title)} by ${esc(song.artist)}">
        <span class="chord-practice-row-head">
          <span class="chord-practice-song">${esc(song.title)}</span>
          <span class="chord-practice-open">${icon('arrowRight')}<span>Open song</span></span>
        </span>
        <span class="chord-practice-artist">${esc(song.artist)}</span>
        <span class="chord-practice-chords-label">Full chord list</span>
        <span class="chord-practice-chords" role="list" aria-label="Full chord list: ${esc(chordNames.join(', '))}">
          ${chordNames.map((name) => `<span class="chord-practice-chord" role="listitem">${esc(name)}</span>`).join('')}
        </span>
      </a>
    </li>`;
}

export function chordPracticeSongsMarkup(chord) {
  const name = chord && chord.name ? String(chord.name).trim() : '';
  if (!name) return '';
  const result = chordPracticeSongsFor(chord);
  const total = result.total;
  const safeId = String(chord.id || name).replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '').toLowerCase();
  const titleId = `chord-practice-title-${safeId}`;
  const intro = `${total} ${total === 1 ? 'song' : 'songs'} in the library ${total === 1 ? 'uses' : 'use'} ${name}`;
  const rows = result.songs.map((entry, index) => practiceRowMarkup(entry, index)).join('');
  const body = rows
    ? `<ol class="chord-practice-list" data-chord-practice-list>${rows}
      </ol>`
    : `<p class="chord-practice-empty" data-chord-practice-empty>No songs in the library use ${esc(name)} yet. Try another chord.</p>`;
  return `
    <section class="chord-practice-card" data-chord-practice-card data-chord-practice-id="${esc(chord.id || '')}" data-chord-practice-name="${esc(name)}" data-chord-practice-total="${total}" aria-labelledby="${esc(titleId)}">
      <div class="chord-practice-head">
        <div class="chord-practice-heading">
          <p class="eyebrow chord-practice-eyebrow">Practice this chord</p>
          <h2 class="chord-practice-title" id="${esc(titleId)}">Songs to practice this chord</h2>
        </div>
      </div>
      <p class="chord-practice-intro" data-chord-practice-intro>${esc(intro)}</p>
      ${body}
      <p class="chord-practice-note">Simplest songs first: fewest different chords, then most uses of ${esc(name)}. Exact chord names from each full chart.</p>
    </section>`;
}
