// Practice calendar month view for the Practice history page.
// Reads only loud.practiceLog.v1 and loud.songPractice.v1. Stores nothing.
// No new storage key, no writes, no games, no lyrics.

import { SONGS } from './song-data.js';
import { icon } from './icons.js';

export const PRACTICE_CALENDAR_LOG_KEY = 'loud.practiceLog.v1';
export const PRACTICE_CALENDAR_SONG_KEY = 'loud.songPractice.v1';

export const CAL_MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];
const CAL_MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const CAL_DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const CAL_WEEKDAYS = [
  { short: 'Mon', long: 'Monday' },
  { short: 'Tue', long: 'Tuesday' },
  { short: 'Wed', long: 'Wednesday' },
  { short: 'Thu', long: 'Thursday' },
  { short: 'Fri', long: 'Friday' },
  { short: 'Sat', long: 'Saturday' },
  { short: 'Sun', long: 'Sunday' }
];

const MIN_STAMP = Date.UTC(2000, 0, 1);
const MAX_STAMP = Date.UTC(2100, 0, 1);
const MAX_DAY_SONGS = 24;
const MAX_SONG_MINUTES = 99999;
const SONG_INFO = new Map(
  (Array.isArray(SONGS) ? SONGS : []).map((song) => [
    String(song && song.id ? song.id : ''),
    { title: String(song && song.title ? song.title : ''), artist: String(song && song.artist ? song.artist : '') }
  ])
);

function pad2(value) {
  return String(value).padStart(2, '0');
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function cleanText(value, max = 120) {
  if (typeof value === 'string') {
    const text = value.trim();
    return text ? text.slice(0, max) : '';
  }
  if (typeof value === 'number' && Number.isFinite(value)) return String(value).slice(0, max);
  return '';
}

function positiveMinutes(value) {
  const number = Number(value);
  if (!Number.isFinite(number) || number <= 0) return 0;
  return Math.min(MAX_SONG_MINUTES, Math.max(1, Math.round(number)));
}

export function calendarDateKey(date = new Date()) {
  const d = date instanceof Date && !Number.isNaN(date.getTime()) ? date : new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function validDateKey(value) {
  if (typeof value !== 'string') return '';
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return '';
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1900 || year > 2200 || month < 1 || month > 12 || day < 1 || day > 31) return '';
  const date = new Date(year, month - 1, day, 12, 0, 0, 0);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return '';
  return `${match[1]}-${match[2]}-${match[3]}`;
}

function readSavedJson(key) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(key);
    if (typeof raw !== 'string' || !raw.trim()) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function parseStamp(value) {
  if (typeof value === 'number') {
    if (!Number.isFinite(value) || value < MIN_STAMP || value > MAX_STAMP) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    const year = date.getFullYear();
    if (year < 2000 || year > 2100) return '';
    return calendarDateKey(date);
  }
  if (typeof value === 'string') {
    const text = value.trim();
    if (!text) return '';
    const direct = validDateKey(text);
    if (direct) return direct;
    if (/^\d{10,}$/.test(text)) return parseStamp(Number(text));
    if (/^\d{4}-\d{2}-\d{2}T/.test(text)) {
      const date = new Date(text);
      if (!Number.isNaN(date.getTime())) {
        const year = date.getFullYear();
        if (year >= 2000 && year <= 2100) return calendarDateKey(date);
      }
    }
  }
  return '';
}

function parseSongItem(raw) {
  if (typeof raw === 'string') {
    const title = cleanText(raw);
    return title ? { title } : null;
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const title = cleanText(raw.title) || cleanText(raw.name) || cleanText(raw.song) || cleanText(raw.songTitle);
  if (!title) return null;
  const song = { title };
  const artist = cleanText(raw.artist) || cleanText(raw.band) || cleanText(raw.songArtist);
  if (artist) song.artist = artist;
  const minutes = positiveMinutes(raw.minutes);
  if (minutes) song.minutes = minutes;
  return song;
}

// Song names in older summaries use double quotes: "Title" by Artist.
function parseSummarySongs(summary) {
  const out = [];
  if (typeof summary !== 'string' || !summary) return out;
  const re = /["“]([^"”]{1,120})["”](?:\s+by\s+([^.,;·"”]{1,120}))?/g;
  let match;
  while ((match = re.exec(summary))) {
    const title = cleanText(match[1]);
    if (!title) continue;
    const artist = cleanText(match[2]);
    out.push(artist ? { title, artist } : { title });
  }
  return out;
}

function parseEntrySongs(entry) {
  let rawSongs = [];
  if (Array.isArray(entry.songs)) rawSongs = entry.songs;
  else if (entry.songs && typeof entry.songs === 'object') rawSongs = [entry.songs];
  else if (Array.isArray(entry.song)) rawSongs = entry.song;
  else if (entry.song !== undefined && entry.song !== null) rawSongs = [entry.song];
  else if (typeof entry.songTitle === 'string' && entry.songTitle.trim()) {
    rawSongs = [{
      title: entry.songTitle,
      artist: entry.songArtist || entry.artist,
      minutes: entry.songMinutes
    }];
  }
  const songs = rawSongs.map(parseSongItem).filter(Boolean).slice(0, 16);
  if (!songs.length) {
    parseSummarySongs(entry.summary).forEach((item) => {
      const song = parseSongItem(item);
      if (song && songs.length < 16) songs.push(song);
    });
  }
  return songs;
}

function ensureDay(days, dateKey) {
  let day = days.get(dateKey);
  if (!day) {
    day = { date: dateKey, minutes: 0, hasMinutes: false, songs: [], songIndex: new Map() };
    days.set(dateKey, day);
  }
  return day;
}

function addSongToDay(day, song) {
  if (!song || !song.title) return;
  const key = song.title.toLowerCase().replace(/\s+/g, ' ');
  const index = day.songIndex.get(key);
  const minutes = positiveMinutes(song.minutes);
  if (index === undefined) {
    if (day.songs.length >= MAX_DAY_SONGS) return;
    day.songIndex.set(key, day.songs.length);
    day.songs.push({
      title: song.title,
      artist: song.artist || '',
      minutes
    });
    return;
  }
  const existing = day.songs[index];
  if (!existing.artist && song.artist) existing.artist = song.artist;
  if (minutes) existing.minutes += minutes;
}

function logEntries(raw) {
  if (Array.isArray(raw)) return raw;
  if (!raw || typeof raw !== 'object') return [];
  if (Array.isArray(raw.sessions)) return raw.sessions;
  if (Array.isArray(raw.entries)) return raw.entries;
  if (typeof raw.date === 'string') return [raw];
  const out = [];
  for (const [key, value] of Object.entries(raw)) {
    const date = validDateKey(key);
    if (!date) continue;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      out.push({ ...value, date: validDateKey(value.date) || date });
    } else {
      out.push({ date, minutes: value });
    }
  }
  return out;
}

function addLogEntries(raw, days, flags) {
  for (const entry of logEntries(raw)) {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
    const date = validDateKey(entry.date);
    if (!date) continue;
    const day = ensureDay(days, date);
    const songs = parseEntrySongs(entry);
    let entryMinutes = positiveMinutes(entry.minutes);
    const songMinutes = songs.reduce((sum, song) => sum + (song.minutes || 0), 0);
    if (!entryMinutes && songMinutes > 0) entryMinutes = Math.min(MAX_SONG_MINUTES, songMinutes);
    if (entryMinutes > 0) {
      day.minutes += entryMinutes;
      day.hasMinutes = true;
      flags.hasMinutes = true;
    }
    if (songs.length === 1 && !songs[0].minutes && entryMinutes > 0) songs[0].minutes = entryMinutes;
    songs.forEach((song) => addSongToDay(day, song));
  }
}

function songInfoFor(songId) {
  const key = String(songId || '').trim();
  const info = SONG_INFO.get(key);
  if (info && info.title) return info;
  const pretty = key.replace(/[-_]+/g, ' ').trim();
  return { title: pretty || key || 'Saved song', artist: '' };
}

function addSongAt(days, songId, dateKey, minutes = 0) {
  if (!dateKey) return;
  const day = ensureDay(days, dateKey);
  const info = songInfoFor(songId);
  const mins = positiveMinutes(minutes);
  addSongToDay(day, { title: info.title, artist: info.artist, minutes: mins });
  return day;
}

function isMetadataKey(key) {
  return ['minutes', 'seconds', 'timeSpent', 'date', 'at', 'timestamp', 'lastPracticed', 'title', 'artist', 'name'].includes(key);
}

function addSongPractice(raw, days, flags) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return;
  const wrapped = raw.songs && typeof raw.songs === 'object' && !Array.isArray(raw.songs);
  let songMap = null;
  if (wrapped) {
    songMap = raw.songs;
  } else {
    songMap = {};
    for (const [key, value] of Object.entries(raw)) {
      if (['updatedAt', 'steps', 'playAlong', 'easyVersion'].includes(key)) continue;
      if (value && typeof value === 'object' && !Array.isArray(value)) songMap[key] = value;
    }
  }

  for (const [songId, sections] of Object.entries(songMap)) {
    if (!songId || songId === 'updatedAt') continue;
    if (typeof sections === 'number' || typeof sections === 'string') {
      addSongAt(days, songId, parseStamp(sections));
      continue;
    }
    if (!sections || typeof sections !== 'object' || Array.isArray(sections)) continue;

    const explicitKey = parseStamp(sections.date ?? sections.at ?? sections.timestamp ?? sections.lastPracticed);
    const rawSeconds = Number(sections.seconds);
    const explicitMinutes = positiveMinutes(sections.minutes ?? (rawSeconds > 0 ? rawSeconds / 60 : 0));
    if (explicitKey) {
      const day = addSongAt(days, songId, explicitKey, explicitMinutes);
      if (explicitMinutes > 0 && day) {
        day.minutes += explicitMinutes;
        day.hasMinutes = true;
        flags.hasMinutes = true;
      }
    }
    for (const [sectionName, stamp] of Object.entries(sections)) {
      if (isMetadataKey(sectionName)) continue;
      const dateKey = parseStamp(stamp);
      if (dateKey) addSongAt(days, songId, dateKey);
    }
  }

  const stepMap = raw.steps && typeof raw.steps === 'object' && !Array.isArray(raw.steps) ? raw.steps : null;
  if (stepMap) {
    for (const [songId, steps] of Object.entries(stepMap)) {
      if (!songId || !steps || typeof steps !== 'object' || Array.isArray(steps)) continue;
      for (const [stepName, stamp] of Object.entries(steps)) {
        if (isMetadataKey(stepName)) continue;
        const dateKey = parseStamp(stamp);
        if (dateKey) addSongAt(days, songId, dateKey);
      }
    }
  }
}

export function getPracticeCalendarData() {
  const days = new Map();
  const flags = { hasMinutes: false };
  addLogEntries(readSavedJson(PRACTICE_CALENDAR_LOG_KEY), days, flags);
  addSongPractice(readSavedJson(PRACTICE_CALENDAR_SONG_KEY), days, flags);
  let hasAnyMinutes = flags.hasMinutes;
  for (const day of days.values()) {
    if (day.hasMinutes || day.minutes > 0) hasAnyMinutes = true;
    day.songs = day.songs.slice(0, MAX_DAY_SONGS);
  }
  return { days, hasAnyPractice: days.size > 0, hasAnyMinutes };
}

export function shiftCalendarMonth(year, month, delta) {
  const total = (Number(year) || 0) * 12 + (Number(month) || 0) + (Number(delta) || 0);
  const nextYear = Math.floor(total / 12);
  const nextMonth = ((total % 12) + 12) % 12;
  return { year: nextYear, month: nextMonth };
}

export function buildPracticeMonth(data, year, month, todayKey) {
  const safeYear = Number.isInteger(year) ? year : new Date().getFullYear();
  const safeMonth = Number.isInteger(month) && month >= 0 && month <= 11 ? month : 0;
  const first = new Date(safeYear, safeMonth, 1, 12, 0, 0, 0);
  const daysInMonth = new Date(safeYear, safeMonth + 1, 0, 12, 0, 0, 0).getDate();
  const leadingBlanks = (first.getDay() + 6) % 7;
  const prefix = `${safeYear}-${pad2(safeMonth + 1)}-`;
  const cells = [];
  let daysPracticed = 0;
  let monthMinutes = 0;

  for (let i = 0; i < leadingBlanks; i += 1) cells.push(null);
  for (let dayNumber = 1; dayNumber <= daysInMonth; dayNumber += 1) {
    const key = `${prefix}${pad2(dayNumber)}`;
    const saved = data && data.days ? data.days.get(key) : null;
    const hasPractice = Boolean(saved);
    const hasMinutes = Boolean(hasPractice && saved.hasMinutes);
    const minutes = hasPractice ? Math.max(0, Number(saved.minutes) || 0) : 0;
    if (hasPractice) daysPracticed += 1;
    if (hasMinutes) monthMinutes += minutes;
    cells.push({
      day: dayNumber,
      key,
      hasPractice,
      hasMinutes,
      minutes: hasMinutes ? minutes : null,
      isToday: key === todayKey,
      songs: hasPractice ? (saved.songs || []) : []
    });
  }

  return {
    year: safeYear,
    month: safeMonth,
    label: `${CAL_MONTH_NAMES[safeMonth]} ${safeYear}`,
    weekdays: CAL_WEEKDAYS,
    leadingBlanks,
    cells,
    daysPracticed,
    monthMinutes,
    hasMinutes: Boolean(data && data.hasAnyMinutes),
    todayKey
  };
}

function fullDateLabel(dateKey) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (!match) return dateKey;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12, 0, 0, 0);
  return `${CAL_DAY_NAMES[date.getDay()]}, ${CAL_MONTH_NAMES[Number(match[2]) - 1]} ${Number(match[3])}, ${Number(match[1])}`;
}

function shortDateLabel(dateKey) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (!match) return dateKey;
  return `${CAL_MONTH_SHORT[Number(match[2]) - 1] || match[2]} ${Number(match[3])}`;
}

export function calendarSummaryText(model) {
  const dayWord = model.daysPracticed === 1 ? 'day' : 'days';
  let text = `${model.daysPracticed} ${dayWord} practiced this month`;
  if (model.hasMinutes) {
    const minuteWord = model.monthMinutes === 1 ? 'minute' : 'minutes';
    text += ` · ${model.monthMinutes} ${minuteWord} this month`;
  }
  return text;
}

export function calendarDetailMarkup(model, data, selectedKey) {
  const cell = selectedKey && Array.isArray(model.cells)
    ? model.cells.find((item) => item && item.key === selectedKey)
    : null;
  if (!cell) return '<p class="ph-cal-hint" data-cal-hint>Tap a day to see its practice.</p>';
  if (!cell.hasPractice) {
    return '<p class="ph-cal-detail-line" data-cal-detail-empty>No practice on this day</p>';
  }
  const songs = (cell.songs || []).slice(0, 5);
  const songsText = songs.length
    ? songs.map((song) => `${song.title}${song.minutes > 0 ? ` (${song.minutes} min)` : ''}`).join(', ')
    : 'No songs logged';
  const totalText = cell.hasMinutes ? ` · ${cell.minutes} min total` : '';
  return `<p class="ph-cal-detail-line" data-cal-detail-practice data-cal-detail-date="${escapeHtml(cell.key)}"><strong class="ph-cal-detail-date">${escapeHtml(shortDateLabel(cell.key))}:</strong> <span class="ph-cal-detail-songs" data-cal-detail-songs>${escapeHtml(songsText)}</span>${totalText ? `<span class="ph-cal-detail-total" data-cal-detail-total>${escapeHtml(totalText)}</span>` : ''}</p>`;
}

export function calendarCardMarkup(model, data, selectedKey = '') {
  const empty = !data || !data.hasAnyPractice;
  if (empty) {
    return `
      <section class="sheet ph-cal-card" aria-labelledby="ph-cal-title" data-practice-calendar data-cal-state="empty">
        <div class="section-head ph-cal-head">
          <div>
            <p class="eyebrow">Practice calendar</p>
            <h2 id="ph-cal-title">Practice by month</h2>
          </div>
        </div>
        <p class="ph-cal-empty" data-cal-empty>No practice saved yet</p>
      </section>`;
  }
  const cells = model.cells.map((cell) => {
    if (!cell) return '<span class="ph-cal-blank" aria-hidden="true"></span>';
    const selected = selectedKey === cell.key;
    const classes = `ph-cal-day${cell.hasPractice ? ' is-practiced' : ''}${cell.isToday ? ' is-today' : ''}${selected ? ' is-selected' : ''}`;
    const label = [fullDateLabel(cell.key)];
    if (cell.hasPractice) {
      label.push('practiced');
      if (cell.hasMinutes) label.push(`${cell.minutes} ${cell.minutes === 1 ? 'minute' : 'minutes'}`);
    } else {
      label.push('no practice');
    }
    if (cell.isToday) label.push('today');
    return `<button type="button" class="${classes}" data-cal-day data-cal-date="${escapeHtml(cell.key)}" data-cal-practiced="${cell.hasPractice ? 'true' : 'false'}" aria-label="${escapeHtml(label.join(', '))}"${cell.isToday ? ' aria-current="date"' : ''} aria-pressed="${selected ? 'true' : 'false'}"><span class="ph-cal-num">${cell.day}</span>${cell.hasPractice ? '<span class="ph-cal-dot" data-cal-dot aria-hidden="true"></span>' : ''}</button>`;
  }).join('');
  return `
    <section class="sheet ph-cal-card" aria-labelledby="ph-cal-title" data-practice-calendar data-cal-state="ready" data-cal-month="${model.year}-${pad2(model.month + 1)}">
      <div class="section-head ph-cal-head">
        <div>
          <p class="eyebrow">Practice calendar</p>
          <h2 id="ph-cal-title">Practice by month</h2>
        </div>
      </div>
      <div class="ph-cal-controls">
        <button type="button" class="ph-cal-arrow" data-cal-prev aria-label="Previous month">${icon('arrowLeft')}</button>
        <strong class="ph-cal-month" data-cal-month-label aria-live="polite">${escapeHtml(model.label)}</strong>
        <button type="button" class="ph-cal-arrow" data-cal-next aria-label="Next month">${icon('arrowRight')}</button>
      </div>
      <p class="ph-cal-summary" data-cal-summary>${escapeHtml(calendarSummaryText(model))}</p>
      <div class="ph-cal-calendar" role="grid" aria-label="${escapeHtml(model.label)} practice calendar. ${model.daysPracticed} ${model.daysPracticed === 1 ? 'day' : 'days'} marked.">
        <div class="ph-cal-weekdays" role="row">${model.weekdays.map((weekday) => `<span role="columnheader" aria-label="${escapeHtml(weekday.long)}">${escapeHtml(weekday.short)}</span>`).join('')}</div>
        <div class="ph-cal-days" role="rowgroup">${cells}</div>
      </div>
      <div class="ph-cal-detail" data-cal-detail aria-live="polite">${calendarDetailMarkup(model, data, selectedKey)}</div>
    </section>`;
}
