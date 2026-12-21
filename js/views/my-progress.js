// My progress: one clear view of numbers the app already saves.
// This page only reads saved progress. The only new save is recent songs.

import { LESSONS } from '../data.js';
import { SONGS } from '../song-data.js';
import { CHORD_LIBRARY } from '../chord-library.js';
import { readKnownChordList } from '../known-chords-filter.js';
import { nextChordToLearn, nextChordToTry, chordSongCountLine } from '../next-chord.js';
import { RIFF_COURSE } from '../riff-course.js';
import { store } from '../store.js';
import { getBadges, getExtras, getThisWeek, removePracticeDay } from '../extras.js';
import { getPracticeSummary, removePracticeEntry } from '../practice-timer.js';
import { getRecentSongs } from '../recent-songs.js';
import { getGoalsSummary } from '../goals.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { avatarBadgeMarkup } from '../shop.js';
import { showToast } from '../toast.js';
import { bindProgressPrint, progressPrintButtonMarkup } from '../progress-print.js';
import { getNotedSongs, getSongStatusCounts } from '../song-notes.js';
import { artistKey } from '../playlist.js';
import { prepareSongsStatusFilter } from './songs.js';

const READY_SONGS = SONGS.filter((song) => song.fullSong);
const SONG_BY_ID = new Map(SONGS.map((song) => [song.id, song]));
const SONG_PRACTICE_KEY = 'loud.songPractice.v1';
const SONG_OPENED_KEY = 'loud.songOpened.v1';
const RECENT_SONGS_KEY = 'loud.recentSongs.v1';
const TOP_SONGS_LIMIT = 5;
const TOP_BANDS_LIMIT = 5;
const SONG_NOTES_LIMIT = 50;

let lastRandomId = '';

function readSavedJson(key) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function practiceSectionCounts() {
  const saved = readSavedJson(SONG_PRACTICE_KEY);
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return new Map();
  const hasWrapped = Object.prototype.hasOwnProperty.call(saved, 'songs');
  if (hasWrapped && (!saved.songs || typeof saved.songs !== 'object' || Array.isArray(saved.songs))) return new Map();
  const source = hasWrapped ? saved.songs : saved;
  const counts = new Map();
  for (const [songId, sections] of Object.entries(source)) {
    if (!songId || songId === 'updatedAt' || !sections || typeof sections !== 'object' || Array.isArray(sections)) continue;
    const count = Object.values(sections).filter(Boolean).length;
    if (count > 0) counts.set(songId, count);
  }
  return counts;
}

function openedCounts() {
  const counts = new Map();
  const recentOrder = new Map();
  const savedOpened = readSavedJson(SONG_OPENED_KEY);
  if (savedOpened && typeof savedOpened === 'object' && !Array.isArray(savedOpened)) {
    for (const [songId, value] of Object.entries(savedOpened)) {
      if (!SONG_BY_ID.has(songId) || !value) continue;
      const number = typeof value === 'number' && Number.isFinite(value) ? Math.floor(value) : 1;
      if (number > 0) counts.set(songId, Math.max(counts.get(songId) || 0, number));
    }
  }
  const recentSaved = readSavedJson(RECENT_SONGS_KEY);
  if (Array.isArray(recentSaved)) {
    const recentCounts = new Map();
    recentSaved.forEach((entry, index) => {
      const songId = entry && typeof entry.id === 'string' ? entry.id.trim() : '';
      if (!songId || !SONG_BY_ID.has(songId)) return;
      if (!recentOrder.has(songId)) recentOrder.set(songId, index);
      recentCounts.set(songId, (recentCounts.get(songId) || 0) + 1);
    });
    for (const [songId, count] of recentCounts) {
      counts.set(songId, Math.max(counts.get(songId) || 0, count));
    }
  }
  return { counts, recentOrder };
}

function getTopSongs() {
  const practice = practiceSectionCounts();
  const { counts: opened, recentOrder } = openedCounts();
  const ids = new Set([...practice.keys(), ...opened.keys()]);
  const rows = [];
  for (const songId of ids) {
    const song = SONG_BY_ID.get(songId);
    if (!song) continue;
    const sectionCount = practice.get(songId) || 0;
    const openCount = opened.get(songId) || 0;
    if (!sectionCount && !openCount) continue;
    rows.push({
      song,
      sectionCount,
      openCount,
      score: sectionCount + openCount,
      recentIndex: recentOrder.has(songId) ? recentOrder.get(songId) : Number.MAX_SAFE_INTEGER
    });
  }
  rows.sort((a, b) => b.score - a.score
    || b.sectionCount - a.sectionCount
    || b.openCount - a.openCount
    || a.recentIndex - b.recentIndex
    || a.song.title.localeCompare(b.song.title));
  return rows.slice(0, TOP_SONGS_LIMIT);
}

function topSongCountLabel(item) {
  const parts = [];
  if (item.sectionCount > 0) {
    parts.push(`practiced ${item.sectionCount} ${item.sectionCount === 1 ? 'section' : 'sections'}`);
  }
  if (item.openCount > 0) {
    parts.push(item.openCount === 1 ? 'opened once' : `opened ${item.openCount} times`);
  }
  return parts.join(' · ');
}

function getTopBands() {
  const practice = practiceSectionCounts();
  const bands = new Map();
  for (const [songId, sectionCount] of practice) {
    const song = SONG_BY_ID.get(songId);
    if (!song || !sectionCount) continue;
    const name = typeof song.artist === 'string' ? song.artist.trim() : '';
    const key = name ? artistKey(name) : '';
    if (!key) continue;
    if (!bands.has(key)) bands.set(key, { key, name, sectionCount: 0, songCount: 0 });
    const band = bands.get(key);
    band.sectionCount += sectionCount;
    band.songCount += 1;
  }
  return [...bands.values()]
    .sort((a, b) => b.sectionCount - a.sectionCount
      || b.songCount - a.songCount
      || a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }))
    .slice(0, TOP_BANDS_LIMIT);
}

function fmt(value) {
  const number = Math.max(0, Math.round(Number(value) || 0));
  return String(number).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function dayWord(count) {
  return count === 1 ? 'day' : 'days';
}

function totalPracticeTimeLine(totalMinutes) {
  const minutes = Math.max(0, Math.round(Number(totalMinutes) || 0));
  if (!minutes) return 'No practice time logged yet. Log practice on Today and your total will show here.';
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (!hours) return `You have practiced ${rest} ${rest === 1 ? 'minute' : 'minutes'} in all.`;
  const hourText = `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
  return rest
    ? `You have practiced ${hourText} and ${rest} ${rest === 1 ? 'minute' : 'minutes'} in all.`
    : `You have practiced ${hourText} in all.`;
}

function recentPracticeLabel(dateKey) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateKey));
  if (!match) return String(dateKey || '');
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12, 0, 0, 0);
  try {
    return new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).format(date);
  } catch {
    return `${match[2]}/${match[3]}`;
  }
}

function trainerBestInfo() {
  const best = store.getChordTrainer().best || {};
  let pick = null;
  for (const [key, score] of Object.entries(best)) {
    const value = Number(score) || 0;
    if (value <= 0) continue;
    if (!pick || value > pick.score) pick = { key, score: value };
  }
  if (!pick) return { score: 0, pair: '' };
  return {
    score: pick.score,
    pair: pick.key.split('|').filter(Boolean).join(' → ')
  };
}

const CAL_WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const CAL_WEEKDAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

function calendarMonthLabel(year, month) {
  const first = new Date(year, month, 1, 12, 0, 0, 0);
  try {
    return new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(first);
  } catch {
    return `${month + 1}/${year}`;
  }
}

function buildPracticeCalendar(year, month, entries, todayKey, selectedKey) {
  const first = new Date(year, month, 1, 12, 0, 0, 0);
  const daysInMonth = new Date(year, month + 1, 0, 12, 0, 0, 0).getDate();
  const offset = (first.getDay() + 6) % 7;
  const minutesByDate = new Map();
  for (const entry of entries) {
    if (!entry || typeof entry.date !== 'string') continue;
    const minutes = Number(entry.minutes);
    if (!Number.isFinite(minutes) || minutes < 1) continue;
    minutesByDate.set(entry.date, (minutesByDate.get(entry.date) || 0) + minutes);
  }
  const cells = [];
  for (let blank = 0; blank < offset; blank += 1) cells.push({ blank: true });
  let practisedDays = 0;
  let selected = null;
  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day, 12, 0, 0, 0);
    const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const minutes = Math.max(0, Math.round(minutesByDate.get(key) || 0));
    const done = minutes > 0;
    if (done) practisedDays += 1;
    let label = key;
    try {
      label = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' }).format(date);
    } catch { /* keep the date key */ }
    const cell = {
      day,
      key,
      minutes,
      done,
      today: key === todayKey,
      future: key > todayKey,
      selected: done && key === selectedKey,
      label
    };
    if (cell.selected) selected = cell;
    cells.push(cell);
  }
  let summary;
  if (!entries.length) {
    summary = { kind: 'no-data', text: 'Your practice days will show up here.' };
  } else if (selected) {
    summary = {
      kind: 'selected',
      key: selected.key,
      minutes: selected.minutes,
      text: `${selected.label}: ${selected.minutes} ${selected.minutes === 1 ? 'minute' : 'minutes'} practiced.`
    };
  } else if (!practisedDays) {
    summary = { kind: 'empty-month', text: 'No practice days this month.' };
  } else {
    summary = { kind: 'hint', text: 'Tap a marked day to see its minutes.' };
  }
  return {
    year,
    month,
    monthLabel: calendarMonthLabel(year, month),
    monthKey: `${year}-${String(month + 1).padStart(2, '0')}`,
    cells,
    practisedDays,
    summary
  };
}

function calendarBodyMarkup(calendar) {
  const cellsMarkup = calendar.cells.map((cell) => {
    if (cell.blank) return '<span class="cal-day is-blank" aria-hidden="true"></span>';
    const classes = `cal-day${cell.done ? ' is-done' : ''}${cell.today ? ' is-today' : ''}${cell.future ? ' is-future' : ''}${cell.selected ? ' is-selected' : ''}`;
    const dayMarkup = `<span class="cal-num">${cell.day}</span>`;
    if (cell.done) {
      const minuteWord = cell.minutes === 1 ? 'minute' : 'minutes';
      const label = `${cell.label}, ${cell.minutes} ${minuteWord} practiced. Show total minutes.`;
      return `<button type="button" class="${classes}" role="gridcell" data-mp-cal-day="${cell.key}" data-minutes="${cell.minutes}" aria-pressed="${cell.selected ? 'true' : 'false'}"${cell.today ? ' aria-current="date"' : ''} aria-label="${esc(label)}">${dayMarkup}<span class="cal-dot" aria-hidden="true"></span></button>`;
    }
    const label = `${cell.label}${cell.today ? ', today' : ''}`;
    return `<span class="${classes}" role="gridcell"${cell.today ? ' aria-current="date"' : ''} aria-label="${esc(label)}">${dayMarkup}</span>`;
  }).join('');
  const { summary } = calendar;
  const stateAttrs = summary.kind === 'selected'
    ? ` data-mp-cal-detail data-mp-cal-date="${esc(summary.key)}" data-mp-cal-minutes="${summary.minutes}"`
    : summary.kind === 'no-data'
      ? ' data-mp-cal-empty'
      : summary.kind === 'empty-month'
        ? ' data-mp-cal-empty-month'
        : ' data-mp-cal-hint';
  return `
      <div class="streak-calendar mp-cal-grid" role="grid" aria-label="${esc(`${calendar.monthLabel} practice calendar. ${calendar.practisedDays} ${dayWord(calendar.practisedDays)} marked.`)}">
        <div class="cal-weekdays" role="row">${CAL_WEEKDAYS.map((letter, index) => `<span role="columnheader" aria-label="${CAL_WEEKDAY_NAMES[index]}">${letter}</span>`).join('')}</div>
        <div class="cal-grid" role="rowgroup">${cellsMarkup}</div>
      </div>
      <p class="mp-cal-line mp-cal-line-${summary.kind}" data-mp-cal-line data-mp-cal-state="${summary.kind}"${stateAttrs} aria-live="polite">${esc(summary.text)}</p>`;
}

function calendarCardMarkup(calendar) {
  return `
    <section class="sheet mp-calendar-card" aria-labelledby="mp-calendar-title" data-mp-calendar data-mp-cal-month-key="${calendar.monthKey}">
      <div class="section-head mp-cal-head">
        <div>
          <p class="eyebrow">Practice days</p>
          <h2 id="mp-calendar-title">Practice calendar</h2>
        </div>
      </div>
      <div class="mp-cal-nav" role="group" aria-label="Change month">
        <button type="button" class="mp-cal-arrow" data-mp-cal-prev aria-label="Previous month" title="Previous month">${icon('arrowLeft')}</button>
        <span class="tag tag-yellow mp-cal-month" data-mp-cal-month aria-live="polite">${esc(calendar.monthLabel)}</span>
        <button type="button" class="mp-cal-arrow" data-mp-cal-next aria-label="Next month" title="Next month">${icon('arrowRight')}</button>
      </div>
      <div data-mp-cal-body>${calendarBodyMarkup(calendar)}</div>
    </section>`;
}

function bindPracticeCalendar(view, state, entries, todayKey) {
  const card = view.querySelector('[data-mp-calendar]');
  if (!card) return;
  const body = card.querySelector('[data-mp-cal-body]');
  const monthEl = card.querySelector('[data-mp-cal-month]');
  if (!body || !monthEl) return;
  const paint = () => {
    const calendar = buildPracticeCalendar(state.year, state.month, entries, todayKey, state.selectedKey);
    card.dataset.mpCalMonthKey = calendar.monthKey;
    monthEl.textContent = calendar.monthLabel;
    body.innerHTML = calendarBodyMarkup(calendar);
  };
  const moveMonth = (delta) => {
    const next = new Date(state.year, state.month + delta, 1, 12, 0, 0, 0);
    state.year = next.getFullYear();
    state.month = next.getMonth();
    state.selectedKey = '';
    paint();
  };
  card.querySelector('[data-mp-cal-prev]')?.addEventListener('click', () => moveMonth(-1));
  card.querySelector('[data-mp-cal-next]')?.addEventListener('click', () => moveMonth(1));
  body.addEventListener('click', (event) => {
    const button = event.target && typeof event.target.closest === 'function'
      ? event.target.closest('[data-mp-cal-day]')
      : null;
    if (!button || !body.contains(button)) return;
    const key = button.dataset.mpCalDay || '';
    if (!key) return;
    state.selectedKey = key;
    paint();
    const again = body.querySelector(`[data-mp-cal-day="${key}"]`);
    if (again && typeof again.focus === 'function') again.focus({ preventScroll: true });
  });
}

export function renderMyProgress(view) {
  const now = new Date();
  const extras = getExtras(now);
  const week = getThisWeek(now);
  const badges = getBadges();
  const badgesUnlocked = badges.filter((badge) => badge.unlocked).length;
  const readyTotal = READY_SONGS.length;
  const songMarks = store.getSongMarks();
  const songsLearned = READY_SONGS.filter((song) => songMarks.learned[song.id]).length;
  const statusCounts = getSongStatusCounts();
  const statusChips = [
    { id: 'learning', label: 'Learning', count: statusCounts.learning },
    { id: 'almost', label: 'Almost', count: statusCounts.almost },
    { id: 'got-it', label: 'Got it', count: statusCounts['got-it'] }
  ];
  const lessonsTotal = LESSONS.length;
  const lessonsDone = LESSONS.filter((lesson) => store.isDone(lesson.id)).length;
  const riffsTotal = RIFF_COURSE.length;
  const riffsPassed = RIFF_COURSE.filter((riff) => store.isRiffPassed(riff.id)).length;
  const trainer = trainerBestInfo();
  const practice = getPracticeSummary(now);
  const totalPracticeLine = totalPracticeTimeLine(practice.totalMinutes);
  const knownChordsCount = readKnownChordList().length;
  const nextChordPick = nextChordToLearn();
  const nextChordTry = nextChordToTry();
  const nextChordLine = nextChordPick.chord
    ? `
    <section class="sheet mp-next-chord" data-mp-next-chord data-mp-next-chord-state="${esc(nextChordPick.state)}" aria-labelledby="mp-next-chord-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Most used chord you don't know</p>
          <h2 id="mp-next-chord-title">${esc(nextChordPick.chord.name)} · ${esc(nextChordPick.chord.full)}</h2>
        </div>
      </div>
      <p class="mp-next-chord-count" data-mp-next-chord-count>${esc(chordSongCountLine(nextChordPick.count))}</p>
      <div class="mp-next-chord-links">
        <a class="btn btn-secondary" href="#/tools/chords/${encodeURIComponent(nextChordPick.chord.id)}" data-mp-next-chord-open>Open ${esc(nextChordPick.chord.name)} chord</a>
        <a class="btn btn-primary" href="#/songs?chord=${encodeURIComponent(nextChordPick.chord.name)}" data-mp-next-chord-songs>See songs with ${esc(nextChordPick.chord.name)}</a>
      </div>
    </section>`
    : '';
  const notedSongs = getNotedSongs()
    .map((item) => ({ ...item, song: SONG_BY_ID.get(item.id) }))
    .filter((item) => item.song);
  const notedTotal = notedSongs.length;
  const shownNotes = notedSongs.slice(0, SONG_NOTES_LIMIT);
  const notesMore = notedTotal - shownNotes.length;
  const totalDays = extras.totalDays;
  const thisWeekDone = week.filter((day) => day.done).length;
  const recent = getRecentSongs();
  const setlist = store.getSetlist();
  const setlistCount = setlist.songs.length;
  const goalsSummary = getGoalsSummary();
  if (!lastRandomId) lastRandomId = recent[0] ? recent[0].id : '';
  const topSongs = getTopSongs();
  const topSongsMarkup = topSongs.length >= 2
    ? `<ol class="mp-top-list" data-mp-top-list>${topSongs.map((item) => `
        <li data-mp-top-item="${esc(item.song.id)}" data-mp-top-practiced="${item.sectionCount}" data-mp-top-opened="${item.openCount}">
          <a class="mp-top-link" href="#/songs/${encodeURIComponent(item.song.id)}" data-mp-top-song="${esc(item.song.id)}">
            <span class="mp-top-copy">
              <strong>${esc(item.song.title)}</strong>
              <small>${esc(item.song.artist)}</small>
              <span class="mp-top-count" data-mp-top-label>${esc(topSongCountLabel(item))}</span>
            </span>
            <span class="mp-top-arrow" aria-hidden="true">${icon('arrowRight')}</span>
          </a>
        </li>`).join('')}</ol>`
    : `<p class="mp-empty mp-top-empty" data-mp-top-empty>Open a song and practice it to see your top songs here.</p>
      <a class="btn btn-secondary btn-block mp-top-songs-btn" href="#/songs" data-mp-top-songs-link>Open Songs ${icon('arrowRight')}</a>`;
  const topBands = getTopBands();
  const topBandsMarkup = topBands.length
    ? `<ol class="mp-top-list" data-mp-bands-list>${topBands.map((band) => `
        <li data-mp-band-item="${esc(band.key)}" data-mp-band-sections="${band.sectionCount}" data-mp-band-songs="${band.songCount}">
          <a class="mp-top-link" href="#/bands/${encodeURIComponent(band.key)}" data-mp-band-link="${esc(band.key)}">
            <span class="mp-top-copy">
              <strong>${esc(band.name)}</strong>
              <small>${esc(`${band.songCount} ${band.songCount === 1 ? 'song' : 'songs'}`)}</small>
              <span class="mp-top-count" data-mp-band-label>${esc(`${band.sectionCount} ${band.sectionCount === 1 ? 'section' : 'sections'} practiced`)}</span>
            </span>
            <span class="mp-top-arrow" aria-hidden="true">${icon('arrowRight')}</span>
          </a>
        </li>`).join('')}</ol>`
    : '<p class="mp-empty mp-top-empty mp-bands-empty" data-mp-bands-empty>Bands you play most appear after your first practice session.</p>';

  const recentMarkup = recent.length
    ? `<ol class="mp-recent-list">${recent.map((item) => `
        <li data-mp-recent-item="${esc(item.id)}">
          <a class="mp-recent-link" href="#/songs/${encodeURIComponent(item.id)}" data-recent-song="${esc(item.id)}">
            <span class="mp-recent-copy"><strong>${esc(item.title)}</strong><small>${esc(item.artist)}</small></span>
            ${icon('arrowRight')}
          </a>
        </li>`).join('')}</ol>`
    : '<p class="mp-empty" data-mp-recent-empty>No songs yet. Open a song and it will show here.</p>';

  const songNotesMarkup = shownNotes.length
    ? `<ol class="mp-notes-list" data-mp-notes-list>${shownNotes.map(({ song, note }) => `
        <li class="mp-note-row" data-mp-note-row="${esc(song.id)}">
          <a class="mp-note-link" href="#/songs/${encodeURIComponent(song.id)}" data-mp-note-song="${esc(song.id)}">
            <span class="mp-note-copy"><strong class="mp-note-title">${esc(song.title)}</strong><small class="mp-note-artist">${esc(song.artist)}</small></span>
            <span class="mp-note-arrow" aria-hidden="true">${icon('arrowRight')}</span>
          </a>
          <p class="mp-note-text" data-mp-note-text>${esc(note)}</p>
        </li>`).join('')}</ol>${notesMore > 0 ? `<p class="mp-notes-more" data-mp-notes-more>and ${notesMore} more</p>` : ''}`
    : '<p class="mp-empty mp-notes-empty" data-mp-notes-empty>No song notes yet. Add a note on any song page and it will show here.</p>';

  const weekMarkup = week.map((day) => {
    const label = `${day.label}${day.done ? ', practiced' : ''}${day.today ? ', today' : ''}`;
    const classes = `mp-day${day.done ? ' is-done' : ''}${day.today ? ' is-today' : ''}${day.future ? ' is-future' : ''}`;
    return `<div class="${classes}" role="listitem" data-mp-day="${esc(day.key)}" data-done="${day.done ? 'true' : 'false'}" aria-label="${esc(label)}">
      <span class="mp-dot" aria-hidden="true"></span>
      <span class="mp-day-letter" aria-hidden="true">${esc(day.letter)}</span>
    </div>`;
  }).join('');

  const minutesByDate = new Map();
  practice.entries.forEach((entry) => {
    minutesByDate.set(entry.date, (minutesByDate.get(entry.date) || 0) + entry.minutes);
  });
  const weekMinutes = week.map((day) => ({
    ...day,
    minutes: minutesByDate.get(day.key) || 0
  }));
  const weekTotalMinutes = weekMinutes.reduce((total, day) => total + day.minutes, 0);
  const weekPeakMinutes = Math.max(1, ...weekMinutes.map((day) => day.minutes));
  const recentPractice = practice.entries
    .map((entry, index) => ({ ...entry, index }))
    .sort((a, b) => (a.date === b.date ? b.index - a.index : (a.date < b.date ? 1 : -1)))
    .slice(0, 10);
  const recentPracticeMarkup = recentPractice.length
    ? `<ul class="mp-practice-list" data-mp-practice-list>${recentPractice.map((entry) => {
        const label = recentPracticeLabel(entry.date);
        return `
          <li class="mp-practice-row" data-mp-practice-row data-practice-date="${esc(entry.date)}" data-practice-minutes="${entry.minutes}">
            <span class="mp-practice-text">${esc(label)} · ${entry.minutes} min</span>
            <button type="button" class="mp-practice-remove" data-mp-practice-remove="${entry.index}" aria-label="Remove practice entry: ${esc(label)}, ${entry.minutes} min" title="Remove practice entry">×</button>
          </li>`;
      }).join('')}</ul>`
    : '<p class="mp-empty mp-practice-empty" data-mp-practice-empty>No practice logged yet. Use Log practice on Today.</p>';

  const weekMinutesMarkup = weekMinutes.map((day) => {
    const percent = day.minutes > 0 ? Math.max(8, Math.round((day.minutes / weekPeakMinutes) * 100)) : 0;
    const label = `${day.label}: ${day.minutes} ${day.minutes === 1 ? 'minute' : 'minutes'} practiced`;
    const classes = `mp-minute-day${day.today ? ' is-today' : ''}${day.future ? ' is-future' : ''}${day.minutes > 0 ? ' has-minutes' : ''}`;
    return `<div class="${classes}" role="listitem" data-mp-minute-day="${esc(day.key)}" data-minutes="${day.minutes}" aria-label="${esc(label)}" title="${esc(label)}">
      <span class="mp-minute-track" aria-hidden="true"><span class="mp-minute-bar" style="--h:${percent}%"></span></span>
      <span class="mp-minute-letter" aria-hidden="true">${esc(day.letter)}</span>
    </div>`;
  }).join('');

  const calendarState = { year: now.getFullYear(), month: now.getMonth(), selectedKey: '' };
  const practiceCalendar = buildPracticeCalendar(calendarState.year, calendarState.month, practice.entries, practice.todayKey, calendarState.selectedKey);
  const practiceCalendarMarkup = calendarCardMarkup(practiceCalendar);

  view.innerHTML = `
    ${detailTopbar('#/me', 'Me', '<span class="top-chip"><span class="top-chip-dot" aria-hidden="true"></span>Saved on this phone</span>')}
    <header class="page-head mp-head">
      <p class="eyebrow">My progress</p>
      <h1 class="page-title">My progress.</h1>
      <p class="page-lede">Look how far you have come. Every song, lesson and practice day adds up. This page reads what already saves on this phone.</p>
      ${progressPrintButtonMarkup()}
      <div class="shop-badge-row">${avatarBadgeMarkup()}</div>
    </header>

    <a class="sheet songs-finder-card mp-setlist-card" href="#/setlist" data-mp-setlist-link>
      <span class="songs-finder-icon" aria-hidden="true">${icon('pick')}</span>
      <span class="songs-finder-copy">
        <strong>${esc(setlist.name)}</strong>
        <small>${setlistCount ? `${setlistCount} ${setlistCount === 1 ? 'song' : 'songs'} in your setlist. Pick the order and start.` : 'Build a set for your next practice or gig.'}</small>
      </span>
      <span class="songs-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    ${nextChordLine}

    <a class="sheet songs-finder-card mp-goals-card" href="#/goals" data-mp-goals-link>
      <span class="songs-finder-icon" aria-hidden="true">${icon('star')}</span>
      <span class="songs-finder-copy">
        <strong>My goals</strong>
        <small>${esc(goalsSummary.line)}</small>
      </span>
      <span class="songs-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <section class="sheet mp-top-card" aria-labelledby="mp-top-title" data-mp-top>
      <div class="section-head">
        <div>
          <p class="eyebrow">Most opened or practiced</p>
          <h2 id="mp-top-title">Your top songs</h2>
        </div>
      </div>
      ${topSongsMarkup}
    </section>

    <section class="sheet mp-top-card mp-bands-card" aria-labelledby="mp-bands-title" data-mp-bands>
      <div class="section-head">
        <div>
          <p class="eyebrow">Practice by band</p>
          <h2 id="mp-bands-title">Bands you play most</h2>
        </div>
      </div>
      ${topBandsMarkup}
      <p class="mp-bands-next" data-mp-bands-next data-mp-bands-next-state="${esc(nextChordTry.state)}">
        <span class="mp-bands-next-label">Next chord to try:</span>
        ${nextChordTry.chord
          ? `<a class="mp-bands-next-link" href="#/tools/chords/${encodeURIComponent(nextChordTry.chord.id)}" data-mp-bands-next-chord="${esc(nextChordTry.chord.name)}">${esc(nextChordTry.chord.name)}</a>`
          : '<span class="mp-bands-next-none" data-mp-bands-next-all-known>You know every chord.</span>'}
      </p>
    </section>

    <section class="sheet mp-status-card" aria-labelledby="mp-status-title" data-mp-song-status>
      <div class="section-head mp-status-head">
        <div>
          <p class="eyebrow">Practice status</p>
          <h2 id="mp-status-title">Songs by status</h2>
        </div>
      </div>
      <div class="mp-status-chips" role="group" aria-label="Songs by practice status">
        ${statusChips.map((status) => `
          <a class="mp-status-chip" href="#/songs" data-mp-status-chip="${status.id}" aria-label="${status.label}: ${fmt(status.count)} ${status.count === 1 ? 'song' : 'songs'}">
            <span class="mp-status-chip-label">${status.label}</span>
            <span class="mp-status-chip-count" data-mp-status-count="${status.id}">${fmt(status.count)}</span>
          </a>`).join('')}
      </div>
    </section>

    <section class="sheet mp-notes-card" aria-labelledby="mp-notes-title" data-mp-notes>
      <div class="section-head">
        <div>
          <p class="eyebrow">Practice notes</p>
          <h2 id="mp-notes-title">My song notes</h2>
        </div>
      </div>
      ${songNotesMarkup}
    </section>

    <section class="sheet mp-tiles-card" aria-labelledby="mp-numbers-title" data-mp-numbers>
      <div class="section-head">
        <div>
          <p class="eyebrow">Your numbers</p>
          <h2 id="mp-numbers-title">The score so far</h2>
        </div>
      </div>
      <div class="mp-tile-grid">
        <div class="stat-card mp-tile" data-mp-stat="songs-learned">
          <span class="stat-label">Songs learned</span>
          <strong data-mp-value="songs-learned">${songsLearned}<small>/${readyTotal}</small></strong>
          <span class="mp-tile-sub">marked learned</span>
        </div>
        <div class="stat-card mp-tile" data-mp-stat="known-chords">
          <span class="stat-label">Chords I know</span>
          <strong data-mp-value="known-chords">${knownChordsCount}<small>/${CHORD_LIBRARY.length}</small></strong>
          <span class="mp-tile-sub">in your chord list</span>
        </div>
        <div class="stat-card mp-tile" data-mp-stat="lessons-done">
          <span class="stat-label">Lessons done</span>
          <strong data-mp-value="lessons-done">${lessonsDone}<small>/${lessonsTotal}</small></strong>
          <span class="mp-tile-sub">of all lessons</span>
        </div>
        <div class="stat-card mp-tile" data-mp-stat="riffs-passed">
          <span class="stat-label">Riffs passed</span>
          <strong data-mp-value="riffs-passed">${riffsPassed}<small>/${riffsTotal}</small></strong>
          <span class="mp-tile-sub">of Riff Course</span>
        </div>
        <div class="stat-card mp-tile" data-mp-stat="trainer-best">
          <span class="stat-label">Chord trainer best</span>
          <strong data-mp-value="trainer-best">${trainer.score} <small>${trainer.score === 1 ? 'change' : 'changes'}</small></strong>
          <span class="mp-tile-sub" data-mp-trainer-pair>${trainer.score ? esc(trainer.pair) : 'No pair yet'}</span>
        </div>
        <div class="stat-card mp-tile" data-mp-stat="current-streak">
          <span class="stat-label">Current streak</span>
          <strong data-mp-value="current-streak">${extras.currentStreak} <small>${dayWord(extras.currentStreak)}</small></strong>
          <span class="mp-tile-sub">days in a row</span>
        </div>
        <div class="stat-card mp-tile" data-mp-stat="best-streak">
          <span class="stat-label">Best streak</span>
          <strong data-mp-value="best-streak">${extras.bestStreak} <small>${dayWord(extras.bestStreak)}</small></strong>
          <span class="mp-tile-sub">your best run</span>
        </div>
        <div class="stat-card mp-tile" data-mp-stat="badges">
          <span class="stat-label">Badges</span>
          <strong data-mp-value="badges">${badgesUnlocked}<small>/${badges.length}</small></strong>
          <span class="mp-tile-sub">badges earned</span>
        </div>
        <div class="stat-card mp-tile" data-mp-stat="coins">
          <span class="stat-label">Coins</span>
          <strong data-mp-value="coins">${fmt(extras.coins)}</strong>
          <span class="mp-tile-sub">in your coin bank</span>
        </div>
        <div class="stat-card mp-tile" data-mp-stat="practice-minutes">
          <span class="stat-label">Total practice minutes</span>
          <strong data-mp-value="practice-minutes">${fmt(practice.totalMinutes)}<small> min</small></strong>
          <span class="mp-tile-sub">from Practice Timer</span>
        </div>
      </div>
      ${trainer.score === 0 ? '<p class="mp-empty mp-empty-small" data-mp-trainer-empty>No trainer score yet. Finish a round and your best pair will show here.</p>' : ''}
    </section>

    <section class="sheet mp-minutes-card" aria-labelledby="mp-minutes-title" data-mp-minutes>
      <div class="section-head mp-minutes-head">
        <div>
          <p class="eyebrow">Practice minutes</p>
          <h2 id="mp-minutes-title">This week</h2>
        </div>
      </div>
      <div class="mp-minutes-bars" role="list" aria-label="Minutes practiced each day this week">
        ${weekMinutesMarkup}
      </div>
      <p class="mp-minutes-line" data-mp-minutes-total>${fmt(weekTotalMinutes)} min this week</p>
      <p class="mp-total-time" data-mp-total-time>${esc(totalPracticeLine)}</p>
    </section>

    <section class="sheet mp-practice-card" aria-labelledby="mp-practice-title" data-mp-practice>
      <div class="section-head">
        <div>
          <p class="eyebrow">Practice log</p>
          <h2 id="mp-practice-title">Recent practice</h2>
        </div>
      </div>
      ${recentPracticeMarkup}
    </section>

    <section class="sheet mp-week-card" aria-labelledby="mp-week-title" data-mp-week>
      <div class="mp-week-head">
        <p class="eyebrow">Practice days</p>
        <a class="mp-practice-link" href="#/practice-timer" data-mp-practice-timer-link>${icon('clock')} Practice Timer ${icon('arrowRight')}</a>
      </div>
      <div class="section-head">
        <div>
          <h2 id="mp-week-title"><span data-mp-total-days>${totalDays}</span> ${dayWord(totalDays)} practiced in total</h2>
        </div>
        <span class="tag tag-ghost">This week</span>
      </div>
      <div class="mp-week" role="list" aria-label="Practice days this week">
        ${weekMarkup}
      </div>
      <p class="mp-week-line" data-mp-week-line>${totalDays === 0
        ? 'No practice days yet. Do one small step today and light a dot.'
        : `${thisWeekDone} ${dayWord(thisWeekDone)} this week. Keep it going.`}</p>
    </section>

    ${practiceCalendarMarkup}

    <section class="sheet mp-recent-card" aria-labelledby="mp-recent-title" data-mp-recent>
      <div class="section-head">
        <div>
          <p class="eyebrow">Jump back in</p>
          <h2 id="mp-recent-title">Last songs you opened</h2>
        </div>
      </div>
      ${recentMarkup}
    </section>

    <section class="sheet mp-pick-card" aria-labelledby="mp-pick-title" data-mp-pick>
      <div class="section-head">
        <div>
          <p class="eyebrow">Surprise me</p>
          <h2 id="mp-pick-title">Pick a random song</h2>
        </div>
      </div>
      <p class="section-copy">Pick from all ${READY_SONGS.length} ready songs and jump straight to its chords.</p>
      <button type="button" class="btn btn-primary btn-block mp-pick-btn" data-pick-random>Pick a random song ${icon('arrowRight')}</button>
      <p class="mp-pick-result" data-pick-result aria-live="polite">Picking from all ${READY_SONGS.length} ready songs.</p>
    </section>`;

  const pickButton = view.querySelector('[data-pick-random]');
  const pickResult = view.querySelector('[data-pick-result]');

  bindProgressPrint(view);
  bindPracticeCalendar(view, calendarState, practice.entries, practice.todayKey);

  view.querySelectorAll('[data-mp-status-chip]').forEach((chip) => {
    chip.addEventListener('click', () => {
      prepareSongsStatusFilter(chip.dataset.mpStatusChip);
    });
  });

  view.querySelectorAll('[data-mp-practice-remove]').forEach((button) => {
    button.addEventListener('click', () => {
      const index = Number(button.dataset.mpPracticeRemove);
      if (!Number.isInteger(index)) return;
      const ok = window.confirm('Remove this practice entry?');
      if (!ok) return;
      const result = removePracticeEntry(index);
      if (!result.removed || !result.saved) {
        showToast('Could not remove this entry.', 'info');
        return;
      }
      const dayStillLogged = result.entries.some((entry) => entry.date === result.removed.date);
      if (!dayStillLogged) removePracticeDay(result.removed.date);
      showToast('Practice entry removed.', 'ok');
      renderMyProgress(view);
    });
  });

  if (pickButton) {
    pickButton.addEventListener('click', () => {
      const poolSongs = READY_SONGS;
      if (!poolSongs.length) {
        if (pickResult) pickResult.textContent = 'No songs to pick from yet. Open All songs and try later.';
        return;
      }
      let choices = poolSongs;
      if (poolSongs.length > 1 && lastRandomId) {
        const others = poolSongs.filter((song) => song.id !== lastRandomId);
        if (others.length) choices = others;
      }
      const pick = choices[Math.floor(Math.random() * choices.length)];
      lastRandomId = pick.id;
      if (pickResult) pickResult.textContent = `Opening ${pick.title}...`;
      window.location.hash = `#/songs/${encodeURIComponent(pick.id)}`;
    });
  }
}
