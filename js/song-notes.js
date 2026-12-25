// Per-song practice status and short notes, saved on this phone.
// The data lives in localStorage under loud.songNotes.v1.

import { esc } from './ui.js';
import { icon } from './icons.js';

export const SONG_NOTES_KEY = 'loud.songNotes.v1';
export const SONG_NOTE_MAX = 240;
const HARD_SPOTS_MAX = 400;
export const SONG_STATUSES = [
  { id: 'learning', label: 'Learning' },
  { id: 'almost', label: 'Almost' },
  { id: 'got-it', label: 'Got it' }
];
const STATUS_IDS = new Set(SONG_STATUSES.map((status) => status.id));

function cleanNote(value) {
  return typeof value === 'string' ? value.slice(0, SONG_NOTE_MAX) : '';
}

function cleanHardSpots(value) {
  if (!Array.isArray(value)) return [];
  const seen = new Set();
  const out = [];
  for (const raw of value) {
    let number = NaN;
    if (typeof raw === 'number') number = raw;
    else if (typeof raw === 'string' && raw.trim() !== '') number = Number(raw);
    else if (raw && typeof raw === 'object' && !Array.isArray(raw)) number = Number(raw.index);
    if (!Number.isFinite(number) || number < 0) continue;
    const index = Math.floor(number);
    if (seen.has(index)) continue;
    seen.add(index);
    out.push(index);
    if (out.length >= HARD_SPOTS_MAX) break;
  }
  return out.sort((a, b) => a - b);
}

function cleanEntry(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const status = STATUS_IDS.has(value.status) ? value.status : '';
  const note = cleanNote(value.note);
  const hardSpots = cleanHardSpots(value.hardSpots);
  if (!status && !note && !hardSpots.length) return null;
  const entry = { status, note };
  const updatedAt = Number.isFinite(value.updatedAt) && value.updatedAt > 0 ? Math.floor(value.updatedAt) : 0;
  if (updatedAt) entry.updatedAt = updatedAt;
  if (hardSpots.length) entry.hardSpots = hardSpots;
  return entry;
}

function readAll() {
  try {
    const raw = window.localStorage.getItem(SONG_NOTES_KEY);
    if (!raw) return {};
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {};
    const out = {};
    for (const [id, value] of Object.entries(saved)) {
      if (typeof id !== 'string' || !id || id.length > 160) continue;
      const entry = cleanEntry(value);
      if (entry) out[id] = entry;
    }
    return out;
  } catch {
    return {};
  }
}

function writeAll(all) {
  try {
    if (!Object.keys(all).length) {
      window.localStorage.removeItem(SONG_NOTES_KEY);
      return true;
    }
    window.localStorage.setItem(SONG_NOTES_KEY, JSON.stringify(all));
    return true;
  } catch {
    return false;
  }
}

export function getSongNote(id) {
  const entry = readAll()[String(id || '')];
  return entry ? { ...entry } : { status: '', note: '' };
}

export function getAllSongNotes() {
  const all = readAll();
  const out = {};
  for (const [id, entry] of Object.entries(all)) out[id] = { ...entry };
  return out;
}

// Section indexes marked hard on a song. The marks live in the same per-song
// entry as the practice status and note, so no extra storage key is used.
export function getSongHardSpots(id) {
  const entry = readAll()[String(id || '')];
  return entry && Array.isArray(entry.hardSpots) ? entry.hardSpots.slice() : [];
}

function cleanSpotIndex(value) {
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? Math.floor(number) : -1;
}

export function setSongHardSpot(id, index, hard) {
  const key = String(id || '');
  const spot = cleanSpotIndex(index);
  if (!key || key.length > 160 || spot < 0) return false;
  const all = readAll();
  const current = all[key] || { status: '', note: '' };
  const spots = new Set(cleanHardSpots(current.hardSpots));
  if (hard) spots.add(spot);
  else spots.delete(spot);
  const nextSpots = [...spots].sort((a, b) => a - b);
  const next = { ...current };
  if (nextSpots.length) next.hardSpots = nextSpots;
  else delete next.hardSpots;
  // Keep the old note, status and updatedAt exactly as they were.
  delete all[key];
  if (nextSpots.length || next.status || next.note) all[key] = next;
  return writeAll(all);
}

export function toggleSongHardSpot(id, index) {
  const spot = cleanSpotIndex(index);
  const spots = getSongHardSpots(id);
  if (spot < 0) return { ok: false, marked: false, spots };
  const marked = !spots.includes(spot);
  const ok = setSongHardSpot(id, spot, marked);
  if (!ok) return { ok: false, marked: spots.includes(spot), spots };
  return { ok: true, marked, spots: getSongHardSpots(id) };
}

// Every song with note text, newest first. Saves without a time stamp fall
// back to the saved order, with the most recently added entry first.
export function getNotedSongs() {
  return Object.entries(readAll())
    .map(([id, entry], index) => ({
      id,
      note: entry.note.trim(),
      updatedAt: entry.updatedAt || 0,
      index
    }))
    .filter((item) => item.note)
    .sort((a, b) => (b.updatedAt - a.updatedAt) || (b.index - a.index))
    .map(({ id, note }) => ({ id, note }));
}

export function isLearningSong(id) {
  return getSongNote(id).status === 'learning';
}

export function getSongStatusCounts() {
  const counts = { learning: 0, almost: 0, 'got-it': 0 };
  const all = readAll();
  for (const entry of Object.values(all)) {
    if (entry.status && Object.prototype.hasOwnProperty.call(counts, entry.status)) counts[entry.status] += 1;
  }
  return counts;
}

function updateSongNote(id, patch) {
  const key = String(id || '');
  if (!key || key.length > 160) return { ok: false, entry: { status: '', note: '' } };
  const all = readAll();
  const current = all[key] || { status: '', note: '' };
  const clean = cleanEntry({ ...current, ...patch, updatedAt: Date.now() });
  // Move a saved song to the end so the saved order matches the newest edit.
  delete all[key];
  if (clean) all[key] = clean;
  const ok = writeAll(all);
  return { ok, entry: clean || { status: '', note: '' } };
}

export function setSongStatus(id, status) {
  const next = STATUS_IDS.has(status) ? status : '';
  return updateSongNote(id, { status: next }).ok;
}

export function setSongNote(id, note) {
  return updateSongNote(id, { note: cleanNote(String(note || '')) }).ok;
}

export function songNotesMarkup(song) {
  const record = getSongNote(song.id);
  const buttons = SONG_STATUSES.map(({ id, label }) => {
    const on = record.status === id;
    return `
      <button type="button" class="song-status-btn${on ? ' is-on' : ''}" data-song-status="${id}" aria-pressed="${on ? 'true' : 'false'}">
        <span class="song-status-check" aria-hidden="true">${icon('check')}</span><span>${esc(label)}</span>
      </button>`;
  }).join('');
  return `
    <section class="sheet song-notes-card" data-song-notes data-song-id="${esc(song.id)}" aria-labelledby="song-notes-title">
      <div class="song-notes-head">
        <div class="song-notes-head-copy">
          <p class="eyebrow">Practice status</p>
          <h2 id="song-notes-title">My practice notes</h2>
        </div>
        <span class="song-notes-saved" data-song-notes-saved role="status" aria-live="polite"></span>
      </div>
      <div class="song-status-picker" role="group" aria-label="Practice status for ${esc(song.title)}">${buttons}</div>
      <label class="song-notes-label" for="song-notes-input">Short notes</label>
      <textarea class="song-notes-input" id="song-notes-input" data-song-notes-input rows="2" maxlength="${SONG_NOTE_MAX}" placeholder="Tricky changes, parts to practice, capo reminders...">${esc(record.note)}</textarea>
      <div class="song-notes-foot">
        <span class="song-notes-hint">Saved on this phone. The Learning filter on the Songs page finds songs marked Learning.</span>
        <span class="song-notes-count" data-song-notes-count>${record.note.length}/${SONG_NOTE_MAX}</span>
      </div>
    </section>`;
}

export function bindSongNotes(view, song) {
  const root = view.querySelector('[data-song-notes]');
  if (!root) return () => {};
  const buttons = [...root.querySelectorAll('[data-song-status]')];
  const input = root.querySelector('[data-song-notes-input]');
  const saved = root.querySelector('[data-song-notes-saved]');
  const count = root.querySelector('[data-song-notes-count]');
  let current = getSongNote(song.id);
  let clearTimer = 0;

  const announce = (text, isError = false) => {
    if (!saved) return;
    saved.textContent = text;
    saved.classList.toggle('is-error', Boolean(isError));
    if (clearTimer) window.clearTimeout(clearTimer);
    clearTimer = window.setTimeout(() => {
      saved.textContent = '';
      saved.classList.remove('is-error');
      clearTimer = 0;
    }, 2400);
  };

  const paint = () => {
    buttons.forEach((button) => {
      const on = current.status === button.dataset.songStatus;
      button.classList.toggle('is-on', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const status = button.dataset.songStatus;
      const next = current.status === status ? '' : status;
      const ok = setSongStatus(song.id, next);
      if (!ok) {
        announce('Could not save on this phone.', true);
        return;
      }
      current = getSongNote(song.id);
      paint();
      const info = SONG_STATUSES.find((item) => item.id === next);
      announce(next && info ? `Saved: ${info.label}.` : 'Status cleared.');
    });
  });

  if (input) {
    input.addEventListener('input', () => {
      const value = input.value.slice(0, SONG_NOTE_MAX);
      if (input.value !== value) input.value = value;
      const ok = setSongNote(song.id, value);
      current = { ...current, note: value };
      if (count) count.textContent = `${value.length}/${SONG_NOTE_MAX}`;
      announce(ok ? 'Notes saved.' : 'Could not save on this phone.', !ok);
    });
  }

  paint();
  return () => {
    if (clearTimer) {
      window.clearTimeout(clearTimer);
      clearTimer = 0;
    }
  };
}
