// Setlist practice runner helpers: valid song plan, top strip and step buttons.

import { SONGS } from './song-data.js';
import { store } from './store.js';
import { esc } from './ui.js';

const SONG_BY_ID = new Map(SONGS.map((song) => [String(song.id), song]));

export function setlistPlan(setlist = store.getSetlist()) {
  const ids = Array.isArray(setlist && setlist.songs) ? setlist.songs : [];
  const seen = new Set();
  const items = [];
  const missing = [];
  for (const raw of ids) {
    const id = String(raw || '');
    if (!id || seen.has(id)) continue;
    seen.add(id);
    const song = SONG_BY_ID.get(id);
    if (song) items.push(song);
    else missing.push(id);
  }
  return { items, missing };
}

export function runnerState() {
  const setlist = store.getSetlist();
  const { items, missing } = setlistPlan(setlist);
  const practice = store.getSetlistPractice();
  const validIds = new Set(items.map((song) => String(song.id)));
  const done = (practice && Array.isArray(practice.done) ? practice.done : []).filter((id) => validIds.has(id));
  const doneSet = new Set(done);
  const skipped = (practice && Array.isArray(practice.skipped) ? practice.skipped : [])
    .filter((id) => validIds.has(id) && !doneSet.has(id));
  const skippedSet = new Set(skipped);
  let status = practice && practice.status === 'done'
    ? 'done'
    : practice && practice.status === 'active'
      ? 'active'
      : 'idle';
  let index = -1;
  if (status === 'active') {
    index = items.findIndex((song) => String(song.id) === String(practice.currentId || ''));
    if (index < 0) {
      index = items.findIndex((song) => !doneSet.has(String(song.id)) && !skippedSet.has(String(song.id)));
    }
    if (index < 0) status = items.length ? 'done' : 'idle';
  }
  return {
    name: setlist.name,
    items,
    missing,
    total: items.length,
    practice,
    status,
    index,
    current: index >= 0 ? items[index] : null,
    done,
    skipped,
    doneCount: done.length,
    skippedCount: skipped.length,
    leftCount: Math.max(0, items.length - done.length - skipped.length)
  };
}

export function runnerHref(songId) {
  return `#/songs/${encodeURIComponent(String(songId))}/set`;
}

export function runnerEntryHref() {
  const state = runnerState();
  if (!state.total) return '#/setlist/practice';
  if (state.status === 'active' && state.current) return runnerHref(state.current.id);
  return runnerHref(state.items[0].id);
}

export function runnerStripMarkup(song) {
  const state = runnerState();
  const songId = String(song && song.id);
  const index = state.items.findIndex((item) => String(item.id) === songId);
  if (index < 0 || state.status !== 'active' || !state.current || String(state.current.id) !== songId) return '';
  const position = index + 1;
  const percent = Math.round((position / state.total) * 100);
  return `<section class="setlist-runner-strip" aria-label="Setlist practice" data-setlist-strip data-setlist-runner-strip>
    <div class="setlist-runner-head">
      <span class="setlist-runner-count" data-setlist-strip-label>Song ${position} of ${state.total}</span>
      <a class="setlist-runner-back" href="#/setlist" data-setlist-strip-back>${esc(state.name)}</a>
    </div>
    <div class="setlist-runner-song">
      <strong data-setlist-strip-title>${esc(song.title)}</strong>
      <span data-setlist-strip-artist>${esc(song.artist)}</span>
    </div>
    <div class="setlist-runner-progress" role="progressbar" aria-label="Setlist progress" aria-valuemin="0" aria-valuemax="${state.total}" aria-valuenow="${position}" data-setlist-progress>
      <span style="width:${percent}%"></span>
    </div>
    <div class="setlist-runner-actions">
      <button type="button" class="btn btn-secondary setlist-runner-btn" data-setlist-skip="${esc(song.id)}">Skip</button>
      <button type="button" class="btn btn-primary setlist-runner-btn" data-setlist-done="${esc(song.id)}">Done, next song</button>
    </div>
    <div class="setlist-runner-print-row">
      <button type="button" class="song-export-btn setlist-print-btn" data-setlist-print><span>Print setlist</span></button>
    </div>
  </section>`;
}

export function prepareRunnerForSong(song) {
  const songId = String((song && song.id) || '');
  if (!songId) return '';
  const setlist = store.getSetlist();
  if (!setlist.songs.includes(songId)) return '';
  const state = runnerState();
  if (!state.items.some((item) => String(item.id) === songId)) return '';
  store.ensureSetlistPractice(songId);
  return runnerStripMarkup(song);
}

export function bindRunnerStrip(view, song) {
  const onClick = (event) => {
    const skip = event.target.closest('[data-setlist-skip]');
    const done = event.target.closest('[data-setlist-done]');
    if (!skip && !done) return;
    const button = skip || done;
    const songId = String((song && song.id) || '');
    if (!songId) return;
    button.disabled = true;
    const state = runnerState();
    const index = state.items.findIndex((item) => String(item.id) === songId);
    const next = index >= 0 ? state.items[index + 1] || null : null;
    store.advanceSetlistPractice(songId, skip ? 'skip' : 'done', next ? next.id : '');
    if (next) window.location.hash = runnerHref(next.id);
    else window.location.hash = '#/setlist/practice';
  };
  view.addEventListener('click', onClick);
  return () => view.removeEventListener('click', onClick);
}
