// Practice Timer data and helpers: short saved sessions, totals and formatting.
// The log is a small list of { date, minutes } entries in loud.practiceLog.v1.
// Guided sessions may add an optional kind and a short summary to an entry.

export const PRACTICE_LOG_KEY = 'loud.practiceLog.v1';
export const PRACTICE_PRESETS = [5, 10, 15, 20];
export const PRACTICE_DEFAULT_MINUTES = 10;
export const PRACTICE_COIN_MINUTES = 10;
export const PRACTICE_COINS = 3;
export const FOCUSED_BADGE_SESSIONS = 5;
export const PRACTICE_RECENT_LIMIT = 5;
export const PRACTICE_MIN_SAVED_MS = 60 * 1000;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function practiceDateKey(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function cleanEntry(value) {
  if (!value || typeof value !== 'object') return null;
  const date = typeof value.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value.date) ? value.date : '';
  const minutes = Number(value.minutes);
  if (!date || !Number.isFinite(minutes) || minutes < 1) return null;
  const entry = { date, minutes: Math.max(1, Math.round(minutes)) };
  if (typeof value.kind === 'string' && /^[a-z0-9-]{1,32}$/.test(value.kind)) entry.kind = value.kind;
  if (typeof value.summary === 'string' && value.summary.trim()) entry.summary = value.summary.trim().slice(0, 280);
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
