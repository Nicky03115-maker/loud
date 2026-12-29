// Songs to practice this chord: read-only card for the chord page.
// Uses the shared song library and full chord charts already in the app.
// Exact chord names come first. When a chord has no exact songs, the card
// falls back to a close chord: same root, then same chord family, then the
// closest basic major or minor chord. Power-chord fallbacks are skipped.
// No saved state and no storage keys.

import { SONGS } from './song-data.js';
import { CHORD_LIBRARY, LIBRARY_ROOTS } from './chord-library.js';
import { icon } from './icons.js';
import { songChordSequence } from './song-chord-tips.js';
import { songChordNames } from './song-tools.js';
import { esc } from './ui.js';

export const CHORD_PRACTICE_SONG_LIMIT = 3;

const CHORD_BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));
const ROOT_ORDER = new Map(LIBRARY_ROOTS.map((root, index) => [root.name, index]));

const MINORISH_TYPES = new Set(['minor', 'm7', 'm6', 'm9', 'mmaj7', 'm7b5', 'dim', 'dim7']);

// Type order for a fallback with the same root. A basic major or minor chord
// comes first when it matches the sound of the target chord.
const ROOT_TYPE_ORDER = {
  minorish: ['minor', 'major', 'm7', 'm6', 'm9', 'mmaj7', 'm7b5', 'dim', 'dim7', 'dom7', 'maj7', 'six', 'add9', 'nine', 'sus2', 'sus4', 'aug'],
  other: ['major', 'minor', 'maj7', 'maj9', 'six', 'add9', 'dom7', 'm9', 'nine', 'm7', 'm6', 'mmaj7', 'sus2', 'sus4', 'dim', 'dim7', 'm7b5', 'aug']
};

// Same chord family. The target's own type comes first, then close types in
// that family (for example all minor chords, or all seventh chords).
const CHORD_FAMILIES = {
  major: ['major', 'maj7', 'six', 'add9'],
  minor: ['minor', 'm7', 'm6', 'm9', 'mmaj7'],
  power: ['power'],
  dom7: ['dom7', 'm7', 'maj7', 'dim7', 'm7b5', 'm9', 'mmaj7'],
  maj7: ['maj7', 'maj9', 'major', 'dom7', 'm7', 'six', 'add9', 'dim7', 'm7b5', 'm9', 'mmaj7'],
  m7: ['m7', 'minor', 'dom7', 'maj7', 'm6', 'm9', 'mmaj7', 'dim7', 'm7b5'],
  sus2: ['sus2', 'sus4'],
  sus4: ['sus4', 'sus2'],
  six: ['six', 'major', 'maj7', 'maj9', 'add9', 'm6', 'm9', 'nine'],
  m6: ['m6', 'minor', 'm7', 'm9', 'mmaj7', 'six'],
  add9: ['add9', 'major', 'maj7', 'maj9', 'six', 'nine', 'm9'],
  nine: ['nine', 'dom7', 'add9', 'maj9', 'maj7', 'm7', 'm9', 'six', 'm6'],
  dim: ['dim', 'dim7', 'm7b5'],
  aug: ['aug'],
  dim7: ['dim7', 'dim', 'm7b5', 'dom7', 'm7', 'maj7', 'mmaj7', 'm9'],
  m7b5: ['m7b5', 'dim', 'dim7', 'm7', 'dom7', 'minor', 'm6'],
  m9: ['m9', 'minor', 'm7', 'mmaj7', 'nine', 'm6'],
  mmaj7: ['mmaj7', 'minor', 'm7', 'maj7', 'maj9', 'm9', 'm6'],
  maj9: ['maj9', 'maj7', 'major', 'add9', 'nine', 'six', 'm9', 'mmaj7']
};

let statsCache = null;
let exactNamesCache = null;

function songPracticeStats() {
  if (statsCache) return statsCache;
  const list = [];
  const names = new Set();
  for (const song of Array.isArray(SONGS) ? SONGS : []) {
    if (!song || !song.id) continue;
    const chords = songChordNames(song);
    if (!chords.length) continue;
    for (const name of chords) names.add(name);
    const counts = new Map();
    for (const token of songChordSequence(song)) {
      if (!token) continue;
      counts.set(token, (counts.get(token) || 0) + 1);
    }
    list.push({ song, chords, distinct: chords.length, counts });
  }
  statsCache = list;
  exactNamesCache = names;
  return statsCache;
}

function rootDistance(a, b) {
  const diff = Math.abs(a - b) % 12;
  return Math.min(diff, 12 - diff);
}

function isFallbackCandidate(candidate, target) {
  if (!candidate || !target) return false;
  if (candidate.name === target.name) return false;
  // Never fall back to power-chord songs. They leave out the chord color.
  if (candidate.type === 'power') return false;
  return true;
}

function pickExactCandidate(target, candidates) {
  if (!exactNamesCache) songPracticeStats();
  for (const candidate of candidates) {
    if (isFallbackCandidate(candidate, target) && exactNamesCache.has(candidate.name)) return candidate;
  }
  return null;
}

function sameRootFallback(target) {
  const order = MINORISH_TYPES.has(target.type) ? ROOT_TYPE_ORDER.minorish : ROOT_TYPE_ORDER.other;
  const byType = new Map();
  for (const chord of CHORD_LIBRARY) {
    if (chord.root !== target.root || chord.name === target.name) continue;
    if (!byType.has(chord.type)) byType.set(chord.type, chord);
  }
  const ordered = [];
  for (const type of order) {
    if (byType.has(type)) {
      ordered.push(byType.get(type));
      byType.delete(type);
    }
  }
  for (const chord of byType.values()) ordered.push(chord);
  return pickExactCandidate(target, ordered);
}

function sameFamilyFallback(target) {
  const family = CHORD_FAMILIES[target.type] || [target.type];
  const rankType = new Map(family.map((type, index) => [type, index]));
  const candidates = CHORD_LIBRARY.filter((chord) => (
    chord.name !== target.name
    && chord.type !== 'power'
    && rankType.has(chord.type)
  )).map((chord) => ({
    chord,
    typeRank: rankType.get(chord.type),
    dist: rootDistance(target.rootPc, chord.rootPc),
    rootRank: ROOT_ORDER.has(chord.root) ? ROOT_ORDER.get(chord.root) : 99
  }));
  candidates.sort((a, b) => a.typeRank - b.typeRank || a.dist - b.dist || a.rootRank - b.rootRank);
  return pickExactCandidate(target, candidates.map((item) => item.chord));
}

function closestBasicFallback(target) {
  // Closest basic chord to a chord is its own major or minor chord.
  const order = MINORISH_TYPES.has(target.type) ? ['minor', 'major'] : ['major', 'minor'];
  const candidates = [];
  for (const type of order) {
    const chord = CHORD_LIBRARY.find((item) => item.root === target.root && item.type === type);
    if (chord) candidates.push(chord);
  }
  return pickExactCandidate(target, candidates);
}

function fallbackFor(target) {
  for (const [kind, finder] of [
    ['root', sameRootFallback],
    ['family', sameFamilyFallback],
    ['basic', closestBasicFallback]
  ]) {
    const chord = finder(target);
    if (chord) return { chord, kind };
  }
  return null;
}

function practiceMatches(name) {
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
  return matches;
}

function sortPracticeMatches(matches) {
  matches.sort((a, b) => a.distinct - b.distinct || b.uses - a.uses);
  return matches;
}

// Returns the total library song count for this exact chord and up to `limit`
// practice songs. Songs with fewer different chords come first, then songs
// that use the target chord more often. Ties keep the library order.
// If no songs use the chord by exact name, a same-root, same-family, or
// closest basic-chord fallback is used and marked with fallback fields.
export function chordPracticeSongsFor(chord, limit = CHORD_PRACTICE_SONG_LIMIT) {
  const name = typeof chord === 'string' ? chord.trim() : String(chord && chord.name ? chord.name : '').trim();
  const cap = Math.max(0, Math.floor(Number(limit) || 0));
  if (!name) return { name: '', total: 0, songs: [] };
  const exact = sortPracticeMatches(practiceMatches(name));
  if (exact.length) {
    return {
      name,
      total: exact.length,
      songs: cap > 0 ? exact.slice(0, cap) : []
    };
  }
  const target = (chord && typeof chord === 'object' && chord.root && chord.type ? chord : CHORD_BY_NAME.get(name));
  const fallback = target ? fallbackFor(target) : null;
  if (!fallback) return { name, total: 0, songs: [] };
  const relatedName = fallback.chord.name;
  const related = sortPracticeMatches(practiceMatches(relatedName));
  if (!related.length) return { name, total: 0, songs: [] };
  return {
    name,
    total: related.length,
    songs: cap > 0 ? related.slice(0, cap) : [],
    fallback: true,
    fallbackKind: fallback.kind,
    fallbackName: relatedName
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
  const rows = result.songs.map((entry, index) => practiceRowMarkup(entry, index)).join('');
  if (result.fallback) {
    const fallbackName = result.fallbackName;
    const intro = `No songs use ${name} by name. These use ${fallbackName} instead.`;
    const body = `<ol class="chord-practice-list" data-chord-practice-list>${rows}
      </ol>`;
    return `
    <section class="chord-practice-card" data-chord-practice-card data-chord-practice-id="${esc(chord.id || '')}" data-chord-practice-name="${esc(name)}" data-chord-practice-total="${total}" data-chord-practice-fallback="true" data-chord-practice-fallback-kind="${esc(result.fallbackKind || '')}" data-chord-practice-fallback-name="${esc(fallbackName)}" aria-labelledby="${esc(titleId)}">
      <div class="chord-practice-head">
        <div class="chord-practice-heading">
          <p class="eyebrow chord-practice-eyebrow">Practice this chord</p>
          <h2 class="chord-practice-title" id="${esc(titleId)}">Songs to practice this chord</h2>
        </div>
      </div>
      <p class="chord-practice-intro chord-practice-fallback" data-chord-practice-intro data-chord-practice-fallback-label>${esc(intro)}</p>
      ${body}
      <p class="chord-practice-note">Closest match first: fewest different chords, then most uses of ${esc(fallbackName)}. ${total} ${total === 1 ? 'song uses' : 'songs use'} ${esc(fallbackName)} in the library.</p>
    </section>`;
  }
  const intro = `${total} ${total === 1 ? 'song' : 'songs'} in the library ${total === 1 ? 'uses' : 'use'} ${name}`;
  const body = rows
    ? `<ol class="chord-practice-list" data-chord-practice-list>${rows}
      </ol>`
    : `<p class="chord-practice-empty" data-chord-practice-empty>No songs use ${esc(name)} by name, and no close chord match has songs yet. Try another chord.</p>`;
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
