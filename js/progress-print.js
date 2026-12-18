// Printable My Progress report and blank Weekly Practice Log.
// Builds clean print-only sheets. No coins, no microphone, no new rewards.
// The weekly log is blank and reads no saved data.

import { LESSONS } from './data.js';
import { CHORD_CHANGE_PRACTICE_PAIRS } from './chord-changes.js';
import { dayKey, getBadges, getExtras } from './extras.js';
import { getAllSongNotes } from './song-notes.js';
import { chordNameForKnown } from './known-chords-filter.js';
import { store } from './store.js';
import { esc } from './ui.js';
import { icon } from './icons.js';

const SONG_MARKS_KEY = 'loud.songMarks.v1';
const OPENED_KEY = 'loud.songOpened.v1';
const KNOWN_CHORDS_KEY = 'loud.knownChords.v1';
const CHORD_CHANGES_KEY = 'loud.chordChanges.v1';
const MAX_LESSON_NAMES = 24;
const PRACTICE_LOG_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

function readJson(key) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function readFlagMap(value, maxLength = 160) {
  const out = {};
  if (!value || typeof value !== 'object' || Array.isArray(value)) return out;
  for (const [key, on] of Object.entries(value)) {
    if (typeof key === 'string' && key.length > 0 && key.length <= maxLength && on) out[key] = true;
  }
  return out;
}

function readKnownChordNames() {
  const saved = readJson(KNOWN_CHORDS_KEY);
  const source = Array.isArray(saved) ? saved : (saved && Array.isArray(saved.chords) ? saved.chords : []);
  const out = [];
  for (const raw of source) {
    const name = chordNameForKnown(raw);
    if (!name || name.length > 16 || out.includes(name)) continue;
    out.push(name);
    if (out.length >= 80) break;
  }
  return out;
}

function readChordChangeBest() {
  const saved = readJson(CHORD_CHANGES_KEY);
  const source = saved && saved.best && typeof saved.best === 'object' && !Array.isArray(saved.best) ? saved.best : {};
  const out = {};
  for (const [key, score] of Object.entries(source)) {
    if (typeof key !== 'string' || !/^[a-z0-9-]{1,24}$/.test(key)) continue;
    const number = Number(score);
    if (Number.isFinite(number) && number > 0) out[key] = Math.min(999, Math.floor(number));
  }
  return out;
}

function printDateLabel(now) {
  const key = dayKey(now);
  const [year, month, day] = key.split('-').map(Number);
  if (!year || !month || !day) return key;
  try {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(new Date(year, month - 1, day, 12, 0, 0, 0));
  } catch {
    return key;
  }
}

function dayCount(value) {
  const count = Math.max(0, Math.round(Number(value) || 0));
  return `${count} ${count === 1 ? 'day' : 'days'}`;
}

function changeCount(value) {
  const count = Math.max(0, Math.round(Number(value) || 0));
  return `${count} ${count === 1 ? 'change' : 'changes'}`;
}

export function buildProgressPrintData(now = new Date()) {
  const extras = getExtras(now);
  const notes = getAllSongNotes();
  const statusCounts = { learning: 0, almost: 0, 'got-it': 0 };
  for (const entry of Object.values(notes)) {
    if (entry && entry.status && Object.prototype.hasOwnProperty.call(statusCounts, entry.status)) {
      statusCounts[entry.status] += 1;
    }
  }

  const marks = readJson(SONG_MARKS_KEY);
  const favorites = readFlagMap(marks && marks.favourites);
  const opened = readFlagMap(readJson(OPENED_KEY));
  const best = readChordChangeBest();
  const chordScores = CHORD_CHANGE_PRACTICE_PAIRS
    .filter((pair) => Number(best[pair.id]) > 0)
    .map((pair) => ({ id: pair.id, label: pair.label, score: Number(best[pair.id]) }));

  const completedLessons = LESSONS.filter((lesson) => store.isDone(lesson.id));
  const badges = getBadges();
  const earnedBadges = badges.filter((badge) => badge.unlocked);

  const data = {
    dateKey: dayKey(now),
    dateLabel: printDateLabel(now),
    streak: {
      current: extras.currentStreak,
      longest: extras.bestStreak
    },
    songs: {
      opened: Object.keys(opened).length,
      learning: statusCounts.learning,
      almost: statusCounts.almost,
      gotIt: statusCounts['got-it'],
      favorites: Object.keys(favorites).length
    },
    knownChords: readKnownChordNames(),
    chordScores,
    lessons: {
      done: completedLessons.length,
      total: LESSONS.length,
      names: completedLessons.map((lesson) => lesson.title)
    },
    badges: {
      earned: earnedBadges.length,
      total: badges.length,
      names: earnedBadges.map((badge) => badge.name)
    }
  };

  data.hasStreak = data.streak.current > 0 || data.streak.longest > 0;
  data.hasSongs = data.songs.opened > 0 || data.songs.learning > 0 || data.songs.almost > 0
    || data.songs.gotIt > 0 || data.songs.favorites > 0;
  data.hasChords = data.knownChords.length > 0;
  data.hasChordScores = data.chordScores.length > 0;
  data.hasLessons = data.lessons.done > 0;
  data.hasBadges = data.badges.earned > 0;
  data.hasAny = data.hasStreak || data.hasSongs || data.hasChords || data.hasChordScores
    || data.hasLessons || data.hasBadges;
  return data;
}

function statsMarkup(data) {
  return `
    <dl class="progress-print-stats">
      <div data-progress-print-stat="songs-opened"><dt>Songs opened</dt><dd>${data.songs.opened}</dd></div>
      <div data-progress-print-stat="learning"><dt>Learning</dt><dd>${data.songs.learning}</dd></div>
      <div data-progress-print-stat="almost"><dt>Almost</dt><dd>${data.songs.almost}</dd></div>
      <div data-progress-print-stat="got-it"><dt>Got it</dt><dd>${data.songs.gotIt}</dd></div>
      <div data-progress-print-stat="favorites"><dt>Favorites</dt><dd>${data.songs.favorites}</dd></div>
    </dl>`;
}

function sectionsMarkup(data) {
  const parts = [];

  if (data.hasStreak) {
    parts.push(`
      <section class="progress-print-section" data-progress-print-section="streak">
        <h2>Practice streak</h2>
        <dl class="progress-print-stats">
          <div data-progress-print-stat="current-streak"><dt>Current streak</dt><dd>${esc(dayCount(data.streak.current))}</dd></div>
          <div data-progress-print-stat="longest-streak"><dt>Longest streak</dt><dd>${esc(dayCount(data.streak.longest))}</dd></div>
        </dl>
      </section>`);
  }

  if (data.hasSongs) {
    parts.push(`
      <section class="progress-print-section" data-progress-print-section="songs">
        <h2>Songs</h2>
        ${statsMarkup(data)}
      </section>`);
  }

  if (data.hasChords) {
    parts.push(`
      <section class="progress-print-section" data-progress-print-section="chords">
        <h2>Chords I know</h2>
        <p class="progress-print-line" data-progress-print-known-total><strong>Total chords:</strong> ${data.knownChords.length}</p>
        <p class="progress-print-chords" data-progress-print-chords>${data.knownChords.map(esc).join(' · ')}</p>
      </section>`);
  }

  if (data.hasChordScores) {
    parts.push(`
      <section class="progress-print-section" data-progress-print-section="chord-changes">
        <h2>Best Chord Change Challenge scores</h2>
        <ul class="progress-print-scores" data-progress-print-scores>
          ${data.chordScores.map((row) => `
            <li data-progress-print-pair="${esc(row.id)}">
              <span class="progress-print-pair">${esc(row.label)}</span>
              <span class="progress-print-score">${esc(changeCount(row.score))}</span>
            </li>`).join('')}
        </ul>
      </section>`);
  }

  if (data.hasLessons || data.hasBadges) {
    const lessonNames = data.hasLessons && data.lessons.done <= MAX_LESSON_NAMES
      ? `<p class="progress-print-names" data-progress-print-lesson-names>${data.lessons.names.map(esc).join(' · ')}</p>`
      : '';
    parts.push(`
      <section class="progress-print-section" data-progress-print-section="lessons-badges">
        <h2>Lessons and badges</h2>
        ${data.hasLessons ? `
          <div class="progress-print-subblock" data-progress-print-lessons>
            <p class="progress-print-line"><strong>Lessons completed:</strong> ${data.lessons.done} of ${data.lessons.total}</p>
            ${lessonNames}
          </div>` : ''}
        ${data.hasBadges ? `
          <div class="progress-print-subblock" data-progress-print-badges>
            <p class="progress-print-line"><strong>Badges earned:</strong> ${data.badges.earned} of ${data.badges.total}</p>
            <p class="progress-print-names" data-progress-print-badge-names>${data.badges.names.map(esc).join(' · ')}</p>
          </div>` : ''}
      </section>`);
  }

  if (!data.hasAny) {
    parts.push('<p class="progress-print-empty" data-progress-print-empty>No saved progress yet. One small step today is a great start.</p>');
  }

  return parts.join('');
}

export function progressPrintMarkup(data) {
  return `
    <article class="progress-print-sheet" data-progress-print-sheet>
      <header class="progress-print-head">
        <p class="progress-print-kicker">LOUD · Guitar progress</p>
        <h1 class="progress-print-title">My Progress</h1>
        <p class="progress-print-date" data-progress-print-date="${esc(data.dateKey)}">${esc(data.dateLabel)}</p>
      </header>
      ${sectionsMarkup(data)}
      <p class="progress-print-keep" data-progress-print-keep>Keep going!</p>
    </article>`;
}

function printView() {
  let el = document.getElementById('progress-print-view');
  if (!el) {
    el = document.createElement('div');
    el.id = 'progress-print-view';
    el.className = 'progress-print-view';
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
  }
  return el;
}

export function practiceLogMarkup() {
  const rows = PRACTICE_LOG_DAYS.map((day) => `
    <div class="practice-log-row" data-practice-log-day="${day}">
      <span class="practice-log-day">${day}</span>
      <span class="practice-log-cell" data-practice-log-date></span>
      <span class="practice-log-cell" data-practice-log-what></span>
      <span class="practice-log-cell" data-practice-log-minutes></span>
      <span class="practice-log-cell practice-log-check-cell"><span class="practice-log-checkbox" role="img" aria-label="Check box"></span></span>
    </div>`).join('');
  return `
    <article class="practice-log-sheet" data-practice-log-sheet>
      <header class="practice-log-head">
        <h1 class="practice-log-title">Weekly Practice Log</h1>
        <p class="practice-log-week">
          <span class="practice-log-week-label">Week of</span>
          <span class="practice-log-week-line" aria-hidden="true"></span>
        </p>
      </header>
      <div class="practice-log-table">
        <div class="practice-log-headings">
          <span class="practice-log-head-day">Day</span>
          <span class="practice-log-head-date">Date</span>
          <span class="practice-log-head-what">What to practice</span>
          <span class="practice-log-head-minutes">Minutes</span>
          <span class="practice-log-head-check">Done</span>
        </div>
        <div class="practice-log-rows" data-practice-log-rows>
          ${rows}
        </div>
      </div>
    </article>`;
}

function practiceLogView() {
  const oldProgressPrint = document.getElementById('progress-print-view');
  if (oldProgressPrint) oldProgressPrint.remove();
  const oldSongPrint = document.getElementById('song-print-view');
  if (oldSongPrint) oldSongPrint.remove();
  let el = document.getElementById('practice-log-print-view');
  if (!el) {
    el = document.createElement('div');
    el.id = 'practice-log-print-view';
    el.className = 'practice-log-view';
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
  }
  return el;
}

export function showProgressPrint(now = new Date()) {
  const oldSongPrint = document.getElementById('song-print-view');
  if (oldSongPrint) oldSongPrint.remove();
  const oldPracticeLogPrint = document.getElementById('practice-log-print-view');
  if (oldPracticeLogPrint) oldPracticeLogPrint.remove();
  const el = printView();
  el.innerHTML = progressPrintMarkup(buildProgressPrintData(now));
  return el;
}

export function showPracticeLogPrint() {
  const el = practiceLogView();
  el.innerHTML = practiceLogMarkup();
  return el;
}

export function progressPrintButtonMarkup() {
  return `
    <div class="progress-print-row" data-progress-print-row>
      <button type="button" class="progress-print-btn" data-progress-print>${icon('print')}<span>Print my progress</span></button>
      <button type="button" class="progress-print-btn" data-practice-log-print>${icon('print')}<span>Print practice log</span></button>
    </div>`;
}

export function bindProgressPrint(view) {
  const btn = view.querySelector('[data-progress-print]');
  const logBtn = view.querySelector('[data-practice-log-print]');
  const onPrint = () => {
    showProgressPrint();
    window.print();
  };
  const onLogPrint = () => {
    showPracticeLogPrint();
    window.print();
  };
  btn?.addEventListener('click', onPrint);
  logBtn?.addEventListener('click', onLogPrint);
  return () => {
    btn?.removeEventListener('click', onPrint);
    logBtn?.removeEventListener('click', onLogPrint);
  };
}
