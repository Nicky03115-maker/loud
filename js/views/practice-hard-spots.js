// Practice my hard spots (#/practice-hard-spots, #/learn/practice-hard-spots):
// lists every section marked Hard across all songs, newest song first, and
// walks the list one section at a time. Reads loud.songNotes.v1 only.
// State stays in memory. No writes, no new storage keys, chords only.

import { icon } from '../icons.js';
import { detailTopbar, esc } from '../ui.js';
import { store } from '../store.js';
import { getAllSongNotes } from '../song-notes.js';
import { getSong } from '../song-data.js';
import { SONG_RECENCY_RANK } from '../song-catalog.js';

const EMPTY_MESSAGE = 'Mark a section as Hard on any song page and it will show up here.';
const COMPLETE_MESSAGE = 'You went through all your hard spots.';

function chordNamesForSection(song, section) {
  const names = [];
  const seen = new Set();
  const add = (value) => {
    const name = String(value || '').trim();
    if (!name || seen.has(name)) return;
    seen.add(name);
    names.push(name);
  };
  if (section && Array.isArray(section.bars)) {
    for (const bar of section.bars) {
      if (Array.isArray(bar)) {
        for (const chord of bar) add(chord);
      } else {
        add(bar);
      }
    }
  }
  if (!names.length && section && Array.isArray(section.chords)) {
    for (const chord of section.chords) add(chord && typeof chord === 'object' ? chord.name : chord);
  }
  if (!names.length && Array.isArray(song.chords)) {
    for (const chord of song.chords) add(chord && typeof chord === 'object' ? chord.name : chord);
  }
  return names;
}

function recencyOrder(songId) {
  const order = SONG_RECENCY_RANK.get(songId);
  return Number.isFinite(order) ? order : Number.MAX_SAFE_INTEGER;
}

function collectHardSpots() {
  const notes = getAllSongNotes();
  const perSong = [];
  for (const [songId, entry] of Object.entries(notes)) {
    const spots = Array.isArray(entry && entry.hardSpots) ? entry.hardSpots : [];
    if (!spots.length) continue;
    const song = getSong(songId);
    if (!song || !Array.isArray(song.sections) || !song.sections.length) continue;
    const indexes = [...new Set(spots)]
      .filter((index) => Number.isInteger(index) && index >= 0 && index < song.sections.length)
      .sort((a, b) => a - b);
    if (!indexes.length) continue;
    const items = [];
    for (const sectionIndex of indexes) {
      const section = song.sections[sectionIndex];
      const sectionName = section && typeof section.name === 'string' ? section.name.trim() : '';
      if (!sectionName) continue;
      items.push({
        songId,
        song,
        sectionIndex,
        sectionName,
        chords: chordNamesForSection(song, section)
      });
    }
    if (items.length) perSong.push({ songId, song, items });
  }
  perSong.sort((a, b) => {
    const byAge = recencyOrder(a.songId) - recencyOrder(b.songId);
    if (byAge) return byAge;
    const byTitle = a.song.title.localeCompare(b.song.title);
    if (byTitle) return byTitle;
    return a.song.artist.localeCompare(b.song.artist);
  });
  return perSong.flatMap((group) => group.items);
}

function chordListMarkup(chords, attribute) {
  const label = chords.length ? `Chords: ${chords.join(', ')}` : 'Chords: none listed';
  const chips = chords.length
    ? chords.map((chord) => `<span class="phs-chord">${esc(chord)}</span>`).join(' ')
    : '<span class="phs-chord phs-chord-none">No chords listed</span>';
  return `<span class="phs-chords" ${attribute} aria-label="${esc(label)}">${chips}</span>`;
}

function rowMarkup(entry) {
  const href = `#/songs/${encodeURIComponent(entry.songId)}?section=${entry.sectionIndex}`;
  return `<li class="phs-row-item">
    <a class="phs-row" href="${href}" data-phs-row data-phs-song-id="${esc(entry.songId)}" data-phs-song-title="${esc(entry.song.title)}" data-phs-section-index="${entry.sectionIndex}" data-phs-section-name="${esc(entry.sectionName)}" data-phs-chords="${esc(entry.chords.join(', '))}">
      <span class="song-sections-hard-mark phs-mark" aria-hidden="true"></span>
      <span class="phs-row-copy">
        <strong class="phs-row-title" data-phs-row-title>${esc(entry.song.title)}</strong>
        <span class="phs-row-artist">${esc(entry.song.artist)}</span>
        <span class="phs-row-section" data-phs-row-section>${esc(entry.sectionName)}</span>
        ${chordListMarkup(entry.chords, 'data-phs-row-chords')}
      </span>
      <span class="phs-row-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>
  </li>`;
}

function listMarkup(entries) {
  const songCount = new Set(entries.map((entry) => entry.songId)).size;
  const spotLabel = entries.length === 1 ? 'hard spot' : 'hard spots';
  const songLabel = songCount === 1 ? 'song' : 'songs';
  return `<section class="sheet phs-card phs-list-card" aria-labelledby="phs-list-title">
    <div class="section-head phs-list-head">
      <div>
        <p class="eyebrow">Your marked sections</p>
        <h2 id="phs-list-title">${entries.length} ${spotLabel}</h2>
      </div>
      <span class="tag tag-ghost">${songCount} ${songLabel}</span>
    </div>
    <button type="button" class="btn btn-primary btn-block phs-start" data-phs-start>Start</button>
    <ol class="phs-list" data-phs-list>
      ${entries.map(rowMarkup).join('')}
    </ol>
  </section>`;
}

function walkMarkup(entry, index, total, complete) {
  if (complete) {
    return `<section class="sheet phs-card phs-walk-card phs-complete-card" data-phs-walk data-phs-complete="true">
      <div class="phs-walk-top">
        <p class="eyebrow">Walkthrough done</p>
        <button type="button" class="btn btn-secondary phs-done" data-phs-done>Done</button>
      </div>
      <p class="phs-complete-line" data-phs-complete-line>${COMPLETE_MESSAGE}</p>
      <div class="phs-walk-actions is-single">
        <button type="button" class="btn btn-secondary phs-nav-btn" data-phs-prev>Previous</button>
      </div>
    </section>`;
  }
  return `<section class="sheet phs-card phs-walk-card" data-phs-walk data-phs-complete="false">
    <div class="phs-walk-top">
      <p class="eyebrow phs-walk-progress" data-phs-progress>Section ${index + 1} of ${total}</p>
      <button type="button" class="btn btn-secondary phs-done" data-phs-done>Done</button>
    </div>
    <div class="phs-walk-spot">
      <strong class="phs-walk-song" data-phs-walk-song>${esc(entry.song.title)}</strong>
      <span class="phs-walk-artist">${esc(entry.song.artist)}</span>
      <h2 class="phs-walk-section" data-phs-walk-section>${esc(entry.sectionName)}</h2>
      ${chordListMarkup(entry.chords, 'data-phs-walk-chords')}
    </div>
    <div class="phs-walk-actions">
      <button type="button" class="btn btn-secondary phs-nav-btn" data-phs-prev${index === 0 ? ' disabled' : ''}>Previous</button>
      <button type="button" class="btn btn-primary phs-nav-btn" data-phs-next>Next</button>
    </div>
  </section>`;
}

export function renderPracticeHardSpots(view) {
  const entries = collectHardSpots();
  let index = 0;
  let walking = false;
  let complete = false;
  let disposed = false;

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('grid')} Chords only</span>`)}
    <div class="phs-page" data-practice-hard-spots-page data-handed="${store.getLeftHanded() ? 'left' : 'right'}" data-phs-state="list" data-phs-total="${entries.length}">
      <header class="page-head phs-head">
        <p class="eyebrow">Guided practice</p>
        <h1 class="page-title">Practice my hard spots</h1>
        <p class="page-lede">Work through the sections you marked Hard, one at a time.</p>
      </header>
      <div class="phs-body" data-phs-body></div>
    </div>`;

  const pageEl = view.querySelector('[data-practice-hard-spots-page]');
  const bodyEl = view.querySelector('[data-phs-body]');

  function stateName() {
    if (!entries.length) return 'empty';
    if (complete) return 'complete';
    if (walking) return 'walk';
    return 'list';
  }

  function paint() {
    if (!pageEl || !bodyEl) return;
    const state = stateName();
    pageEl.dataset.phsState = state;
    if (entries.length) {
      pageEl.dataset.phsIndex = String(Math.max(0, Math.min(entries.length - 1, index)));
    } else {
      delete pageEl.dataset.phsIndex;
    }
    if (!entries.length) {
      bodyEl.innerHTML = `<section class="sheet phs-card phs-empty-card" data-phs-empty><p class="phs-empty" data-phs-empty-line>${EMPTY_MESSAGE}</p></section>`;
      return;
    }
    if (walking || complete) {
      bodyEl.innerHTML = walkMarkup(entries[index], index, entries.length, complete);
      return;
    }
    bodyEl.innerHTML = listMarkup(entries);
  }

  function stopWalk() {
    walking = false;
    complete = false;
    index = 0;
  }

  function onClick(event) {
    const target = event.target && typeof event.target.closest === 'function'
      ? event.target.closest('[data-phs-start], [data-phs-next], [data-phs-prev], [data-phs-done]')
      : null;
    if (!target || !view.contains(target)) return;
    if (target.hasAttribute('data-phs-start')) {
      if (!entries.length) return;
      walking = true;
      complete = false;
      index = 0;
      paint();
      return;
    }
    if (target.hasAttribute('data-phs-next')) {
      if (!walking || complete) return;
      if (index >= entries.length - 1) complete = true;
      else index += 1;
      paint();
      return;
    }
    if (target.hasAttribute('data-phs-prev')) {
      if (complete) {
        complete = false;
        walking = true;
        index = Math.max(0, entries.length - 1);
        paint();
        return;
      }
      if (!walking || index <= 0) return;
      index -= 1;
      paint();
      return;
    }
    if (target.hasAttribute('data-phs-done')) {
      stopWalk();
      paint();
    }
  }

  function applyHanded() {
    if (!pageEl || disposed) return;
    pageEl.dataset.handed = store.getLeftHanded() ? 'left' : 'right';
  }

  function onVisibility() {
    if (!document.hidden) return;
    if (!walking && !complete) return;
    stopWalk();
    if (!disposed && view.isConnected) paint();
  }

  function onStorage(event) {
    if (event.key === 'loud.leftHanded.v1' || event.key === null) applyHanded();
  }

  view.addEventListener('click', onClick);
  window.addEventListener('loud:left-handed', applyHanded);
  window.addEventListener('storage', onStorage);
  document.addEventListener('visibilitychange', onVisibility);

  paint();

  return () => {
    disposed = true;
    stopWalk();
    view.removeEventListener('click', onClick);
    window.removeEventListener('loud:left-handed', applyHanded);
    window.removeEventListener('storage', onStorage);
    document.removeEventListener('visibilitychange', onVisibility);
  };
}
