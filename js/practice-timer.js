// Practice Timer data and helpers: short saved sessions, totals and formatting.
// The log is a small list of { date, minutes } entries in loud.practiceLog.v1.
// Guided sessions may add an optional kind and a short summary to an entry.

export const PRACTICE_LOG_KEY = 'loud.practiceLog.v1';
export const PRACTICE_PRESETS = [5, 10, 15, 20];
export const PRACTICE_DEFAULT_MINUTES = 10;
export const PRACTICE_RECENT_LIMIT = 5;
export const PRACTICE_MIN_SAVED_MS = 60 * 1000;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function validPracticeDateKey(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return '';
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day, 12, 0, 0, 0);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return '';
  return value;
}

export function practiceDateKey(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function cleanSongItem(value) {
  if (typeof value === 'string') {
    const title = value.trim().slice(0, 120);
    return title ? { title } : null;
  }
  if (!value || typeof value !== 'object') return null;
  const title = String(value.title || value.name || value.song || value.songTitle || '').trim().slice(0, 120);
  if (!title) return null;
  const item = { title };
  const artist = String(value.artist || value.band || value.songArtist || '').trim().slice(0, 120);
  if (artist) item.artist = artist;
  const id = String(value.id || value.songId || '').trim().slice(0, 120);
  if (id) item.id = id;
  const minutes = Number(value.minutes);
  if (Number.isFinite(minutes) && minutes > 0) item.minutes = Math.max(1, Math.round(minutes));
  return item;
}

function cleanEntrySongs(value) {
  let raw = [];
  if (Array.isArray(value.songs) && value.songs.length) raw = value.songs;
  else if (value.song !== undefined && value.song !== null) raw = [value.song];
  else if (typeof value.songTitle === 'string' && value.songTitle.trim()) {
    raw = [{ title: value.songTitle, artist: value.songArtist || value.artist, id: value.songId }];
  }
  return raw.map(cleanSongItem).filter(Boolean).slice(0, 8);
}

function cleanEntry(value) {
  if (!value || typeof value !== 'object') return null;
  const date = validPracticeDateKey(value.date);
  const minutes = Number(value.minutes);
  if (!date || !Number.isFinite(minutes) || minutes < 1) return null;
  const entry = { date, minutes: Math.max(1, Math.round(minutes)) };
  if (typeof value.kind === 'string' && /^[a-z0-9-]{1,32}$/.test(value.kind)) entry.kind = value.kind;
  if (typeof value.summary === 'string' && value.summary.trim()) entry.summary = value.summary.trim().slice(0, 280);
  const songs = cleanEntrySongs(value);
  if (songs.length) entry.songs = songs;
  return entry;
}

export function readPracticeLog() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const raw = window.localStorage.getItem(PRACTICE_LOG_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(cleanEntry).filter(Boolean);
  } catch {
    return [];
  }
}

export function writePracticeLog(entries) {
  const clean = (Array.isArray(entries) ? entries : []).map(cleanEntry).filter(Boolean);
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.setItem(PRACTICE_LOG_KEY, JSON.stringify(clean));
    return true;
  } catch {
    return false;
  }
}

export function removePracticeEntry(index) {
  const entries = readPracticeLog();
  const at = Number(index);
  if (!Number.isInteger(at) || at < 0 || at >= entries.length) {
    return { saved: true, removed: null, entries };
  }
  const [removed] = entries.splice(at, 1);
  const saved = writePracticeLog(entries);
  return { saved, removed, entries: saved ? entries : readPracticeLog() };
}

export function addPracticeSession(minutes, now = new Date(), extra = null) {
  const value = Math.max(1, Math.round(Number(minutes) || 0));
  if (!Number.isFinite(value) || value < 1) {
    return { saved: false, entry: null, entries: readPracticeLog() };
  }
  const base = { date: practiceDateKey(now), minutes: value };
  if (extra && typeof extra === 'object') {
    if (typeof extra.kind === 'string') base.kind = extra.kind;
    if (typeof extra.summary === 'string') base.summary = extra.summary;
    if (Array.isArray(extra.songs)) base.songs = extra.songs;
    else if (extra.song !== undefined && extra.song !== null) base.song = extra.song;
  }
  const entry = cleanEntry(base);
  const entries = readPracticeLog();
  entries.push(entry);
  const saved = writePracticeLog(entries);
  return { saved, entry, entries: saved ? entries : readPracticeLog() };
}

// Round to the nearest minute. A session under 1 minute is not saved (0).
export function roundSessionMinutes(elapsedMs) {
  const ms = Math.max(0, Number(elapsedMs) || 0);
  if (ms < PRACTICE_MIN_SAVED_MS) return 0;
  return Math.max(1, Math.round(ms / 60000));
}

// Countdowns round up so a new 10 minute timer shows 10:00. Elapsed clocks round down.
export function formatClock(ms, ceil = false) {
  const safe = Math.max(0, Number(ms) || 0);
  const totalSeconds = ceil ? Math.ceil(safe / 1000) : Math.floor(safe / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function formatPracticeDate(dateKey, todayKey = '') {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateKey));
  if (!match) return String(dateKey || '');
  const month = MONTHS[Number(match[2]) - 1] || match[2];
  const label = `${Number(match[3])} ${month} ${match[1]}`;
  return todayKey && dateKey === todayKey ? `Today · ${label}` : label;
}

function shiftPracticeDate(key, delta) {
  const [year, month, day] = String(key).split('-').map(Number);
  const date = new Date(year, month - 1, day + delta, 12, 0, 0, 0);
  return practiceDateKey(date);
}

// Count days with saved practice time. The run can end today or yesterday.
export function getPracticeStreak(now = new Date()) {
  const todayKey = practiceDateKey(now);
  const days = new Set();
  readPracticeLog().forEach((entry) => {
    if (entry.minutes > 0 && entry.date <= todayKey) days.add(entry.date);
  });
  if (!days.size) {
    return { hasHistory: false, current: 0, best: 0, todayDone: false, aliveFromYesterday: false, todayKey };
  }
  const sorted = [...days].sort();
  let best = 0;
  let run = 0;
  let previous = '';
  sorted.forEach((key) => {
    run = previous && shiftPracticeDate(previous, 1) === key ? run + 1 : 1;
    if (run > best) best = run;
    previous = key;
  });
  const yesterdayKey = shiftPracticeDate(todayKey, -1);
  let cursor = days.has(todayKey) ? todayKey : (days.has(yesterdayKey) ? yesterdayKey : null);
  let current = 0;
  while (cursor && days.has(cursor)) {
    current += 1;
    cursor = shiftPracticeDate(cursor, -1);
  }
  return {
    hasHistory: true,
    current,
    best: Math.max(best, current),
    todayDone: days.has(todayKey),
    aliveFromYesterday: current > 0 && !days.has(todayKey),
    todayKey
  };
}

// Plain Home streak line. It reads loud.practiceLog.v1 only and writes nothing.
export function getPracticeStreakLine(now = new Date()) {
  const streak = getPracticeStreak(now);
  if (!streak.hasHistory || streak.current < 1) return 'Practice streak: start today.';
  if (streak.current === 1) return 'Practice streak: 1 day.';
  return `Practice streak: ${streak.current} days in a row.`;
}

export function getPracticeSummary(now = new Date()) {
  const entries = readPracticeLog();
  const todayKey = practiceDateKey(now);
  let totalMinutes = 0;
  let todayMinutes = 0;
  let todaySessions = 0;
  entries.forEach((entry) => {
    totalMinutes += entry.minutes;
    if (entry.date === todayKey) {
      todayMinutes += entry.minutes;
      todaySessions += 1;
    }
  });
  return {
    entries,
    totalSessions: entries.length,
    totalMinutes,
    todayMinutes,
    todaySessions,
    todayKey,
    recent: entries.slice(-PRACTICE_RECENT_LIMIT).reverse()
  };
}

const PRACTICE_KIND_LABELS = {
  timer: 'Timer',
  'practice-timer': 'Timer',
  'open-timer': 'Timer',
  'guided-session': 'Guided session',
  'guided-practice': 'Guided session',
  'practice-session': 'Guided session',
  guided: 'Guided session',
  'song-practice': 'Song practice',
  song: 'Song practice',
  'chord-drill': 'Chord drill',
  'chord-practice': 'Chord drill',
  drill: 'Chord drill'
};

// Older entries have no kind and came from a plain timer. Unknown kinds still
// show a short readable label instead of breaking the list.
export function practiceKindLabel(entry) {
  const raw = entry && typeof entry.kind === 'string' ? entry.kind.trim().toLowerCase() : '';
  if (!raw) return 'Timer';
  if (PRACTICE_KIND_LABELS[raw]) return PRACTICE_KIND_LABELS[raw];
  const words = raw.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!words) return 'Practice';
  return words.split(' ').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ').slice(0, 40);
}

function practiceDayLabel(key) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
  if (!match) return key;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12, 0, 0, 0);
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return weekdays[date.getDay()] || key;
}

function practiceWeekdayLong(key) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
  if (!match) return key;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12, 0, 0, 0);
  try {
    return new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(date);
  } catch {
    return ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][date.getDay()] || key;
  }
}

// Song names in older summaries use double quotes: "Title" by Artist.
function parseSummarySongs(summary) {
  const out = [];
  if (typeof summary !== 'string' || !summary) return out;
  const re = /["“]([^"”]{1,120})["”](?:\s+by\s+([^.,;·"”]{1,120}))?/g;
  let match;
  while ((match = re.exec(summary))) {
    const title = match[1].trim();
    if (!title) continue;
    const artist = match[2] ? match[2].trim().replace(/\s+/g, ' ') : '';
    out.push(artist ? { title, artist } : { title });
  }
  return out;
}

function entrySongs(entry) {
  const out = [];
  const seen = new Set();
  const add = (title, artist, minutes) => {
    const cleanTitle = String(title || '').trim();
    if (!cleanTitle) return;
    const cleanArtist = String(artist || '').trim();
    const key = `${cleanTitle.toLowerCase()}\u0001${cleanArtist.toLowerCase()}`;
    if (seen.has(key)) return;
    seen.add(key);
    const item = { title: cleanTitle };
    if (cleanArtist) item.artist = cleanArtist;
    const mins = Number(minutes);
    if (Number.isFinite(mins) && mins > 0) item.minutes = Math.max(1, Math.round(mins));
    out.push(item);
  };
  const list = Array.isArray(entry.songs) ? entry.songs : [];
  list.forEach((item) => {
    if (item && typeof item === 'object') add(item.title || item.name || item.song, item.artist || item.band, item.minutes);
    else if (typeof item === 'string') add(item, '');
  });
  if (!out.length) parseSummarySongs(entry.summary).forEach((item) => add(item.title, item.artist));
  return out;
}

function mostPracticedSongs(entries) {
  const totals = new Map();
  const add = (title, artist, minutes) => {
    const cleanTitle = String(title || '').trim();
    if (!cleanTitle || !(minutes > 0)) return;
    const cleanArtist = String(artist || '').trim();
    const key = cleanTitle.toLowerCase();
    const current = totals.get(key) || { title: cleanTitle, artist: cleanArtist, minutes: 0 };
    if (!current.artist && cleanArtist) current.artist = cleanArtist;
    current.minutes += minutes;
    totals.set(key, current);
  };
  entries.forEach((entry) => {
    const songs = entrySongs(entry);
    if (!songs.length) return;
    const minutes = Math.max(0, Number(entry.minutes) || 0);
    if (!minutes) return;
    const allHaveMinutes = songs.every((song) => Number.isFinite(song.minutes) && song.minutes > 0);
    if (allHaveMinutes) {
      songs.forEach((song) => add(song.title, song.artist, song.minutes));
      return;
    }
    if (songs.length === 1) {
      add(songs[0].title, songs[0].artist, minutes);
      return;
    }
    const base = Math.floor(minutes / songs.length);
    let extra = minutes - (base * songs.length);
    songs.forEach((song) => {
      const share = base + (extra > 0 ? 1 : 0);
      if (extra > 0) extra -= 1;
      add(song.title, song.artist, share);
    });
  });
  return [...totals.values()]
    .filter((song) => song.minutes > 0)
    .sort((a, b) => b.minutes - a.minutes || a.title.localeCompare(b.title) || a.artist.localeCompare(b.artist))
    .slice(0, 5);
}

// One read for the practice history page. Newest entries come first, same-day
// entries keep the newest save first, and broken entries are already skipped.
export function getPracticeHistoryData(now = new Date()) {
  const entries = readPracticeLog();
  const todayKey = practiceDateKey(now);
  const jsDay = now.getDay();
  const mondayOffset = jsDay === 0 ? -6 : 1 - jsDay;
  const weekStart = shiftPracticeDate(todayKey, mondayOffset);
  const weekEnd = shiftPracticeDate(weekStart, 6);
  let totalMinutes = 0;
  let weekMinutes = 0;
  let weekSessions = 0;
  let longestMinutes = 0;
  entries.forEach((entry) => {
    totalMinutes += entry.minutes;
    if (entry.minutes > longestMinutes) longestMinutes = entry.minutes;
    if (entry.date >= weekStart && entry.date <= weekEnd && entry.date <= todayKey) {
      weekMinutes += entry.minutes;
      weekSessions += 1;
    }
  });
  const totalsByDay = new Map();
  entries.forEach((entry) => {
    totalsByDay.set(entry.date, (totalsByDay.get(entry.date) || 0) + entry.minutes);
  });
  const days = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    const key = shiftPracticeDate(todayKey, -offset);
    days.push({
      key,
      day: Number(key.slice(8, 10)),
      weekday: practiceDayLabel(key),
      minutes: totalsByDay.get(key) || 0,
      isToday: key === todayKey
    });
  }
  const weekKeys = [];
  for (let offset = 0; offset < 7; offset += 1) weekKeys.push(shiftPracticeDate(weekStart, offset));
  const weekTotalsByDay = new Map();
  const weekSongsByDay = new Map();
  entries.forEach((entry) => {
    if (entry.date < weekStart || entry.date > weekEnd || entry.date > todayKey) return;
    weekTotalsByDay.set(entry.date, (weekTotalsByDay.get(entry.date) || 0) + entry.minutes);
    const daySongs = weekSongsByDay.get(entry.date) || [];
    entrySongs(entry).forEach((song) => {
      const existing = daySongs.find((item) => item.title.toLowerCase() === song.title.toLowerCase());
      if (existing) {
        if (!existing.artist && song.artist) existing.artist = song.artist;
      } else {
        daySongs.push(song);
      }
    });
    weekSongsByDay.set(entry.date, daySongs);
  });
  const weekDays = weekKeys.map((key) => {
    const minutes = weekTotalsByDay.get(key) || 0;
    return {
      key,
      day: Number(key.slice(8, 10)),
      weekday: practiceDayLabel(key),
      weekdayLong: practiceWeekdayLong(key),
      minutes,
      isToday: key === todayKey,
      isFuture: key > todayKey,
      songs: minutes > 0 ? (weekSongsByDay.get(key) || []) : []
    };
  });
  const weekDaysPracticed = weekDays.filter((day) => day.minutes > 0).length;
  const mostSongs = mostPracticedSongs(entries);
  const sorted = entries
    .map((entry, index) => ({ ...entry, index }))
    .sort((a, b) => (a.date === b.date ? b.index - a.index : (a.date < b.date ? 1 : -1)));
  return {
    todayKey,
    weekStart,
    weekEnd,
    entries: sorted,
    totalSessions: entries.length,
    totalMinutes,
    weekSessions,
    weekMinutes,
    longestMinutes,
    weekDays,
    weekDaysPracticed,
    mostPracticedSongs: mostSongs,
    days
  };
}
