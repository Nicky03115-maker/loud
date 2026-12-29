// Daily Practice Plan: a short 10-minute routine that links the app's practice
// tools into four steps. Picks and ticks stay fixed for the day and save on
// this phone in loud.dailyPlan.v1. No account, no server, no coins.

import { LESSONS } from './data.js';
import { CHORD_CHANGE_PRACTICE_PAIRS } from './chord-changes.js';
import { getSongOfDay } from './song-of-the-day.js';
import { store } from './store.js';
import { WARMUPS } from './views/warmups.js';

export const DAILY_PLAN_KEY = 'loud.dailyPlan.v1';
export const DAILY_PLAN_TOTAL = 4;
export const DAILY_PLAN_STEP_IDS = ['warmup', 'changes', 'learn', 'play'];
export const DAILY_PLAN_LABELS = {
  warmup: 'Warm up',
  changes: 'Chord changes',
  learn: 'Learn',
  play: 'Play'
};
export const DAILY_PLAN_MINUTES = {
  warmup: 2,
  changes: 2,
  learn: 3,
  play: 3
};

function dateKey(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function dayNumber(now) {
  return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
}

function emptyTicks() {
  return { warmup: false, changes: false, learn: false, play: false };
}

function cleanTicks(value) {
  const ticks = emptyTicks();
  if (value && typeof value === 'object') {
    DAILY_PLAN_STEP_IDS.forEach((id) => { ticks[id] = Boolean(value[id]); });
  }
  return ticks;
}

function warmupPool() {
  const twoMinute = WARMUPS.filter((item) => item && item.seconds === 120);
  return twoMinute.length ? twoMinute : WARMUPS;
}

function toWarmup(warmup) {
  return {
    id: warmup.id,
    title: warmup.title,
    minutes: DAILY_PLAN_MINUTES.warmup,
    href: '#/warmups'
  };
}

function toChanges(pair) {
  return {
    id: pair.id,
    a: pair.a,
    b: pair.b,
    label: pair.label || `${pair.a} → ${pair.b}`,
    minutes: DAILY_PLAN_MINUTES.changes,
    href: `#/chordchanges/${encodeURIComponent(pair.id)}`
  };
}

function toLesson(lesson) {
  return {
    id: lesson.id,
    number: Math.max(0, Math.round(Number(lesson.number) || 0)),
    title: String(lesson.title || 'Lesson').slice(0, 140),
    minutes: DAILY_PLAN_MINUTES.learn,
    href: `#/lesson/${encodeURIComponent(lesson.id)}`
  };
}

function toPlay(song) {
  if (!song || typeof song.id !== 'string' || !song.id) {
    return {
      id: '',
      title: 'Pick a song from Songs',
      artist: '',
      minutes: DAILY_PLAN_MINUTES.play,
      href: '#/songs'
    };
  }
  return {
    id: song.id,
    title: String(song.title || 'Song').slice(0, 160),
    artist: String(song.artist || '').slice(0, 160),
    minutes: DAILY_PLAN_MINUTES.play,
    href: `#/songs/${encodeURIComponent(song.id)}`
  };
}

function pickWarmup(dayNum) {
  const pool = warmupPool();
  if (!pool.length) {
    return { id: 'stretches', title: 'Finger stretches and hand shakes', seconds: 120 };
  }
  const index = ((dayNum % pool.length) + pool.length) % pool.length;
  return pool[index];
}

function pickChanges(dayNum) {
  const bestData = store.getChordChanges();
  const best = bestData && bestData.best ? bestData.best : {};
  const scored = CHORD_CHANGE_PRACTICE_PAIRS.map((pair) => ({
    pair,
    score: Math.max(0, Number(best[pair.id] || 0))
  }));
  const fresh = scored.filter((item) => item.score <= 0);
  let pool = fresh;
  if (!pool.length) {
    const lowest = Math.min(...scored.map((item) => item.score));
    pool = scored.filter((item) => item.score === lowest);
  }
  if (!pool.length) pool = scored;
  const index = ((dayNum % pool.length) + pool.length) % pool.length;
  return pool[index].pair;
}

function pickLesson(dayNum) {
  const fresh = LESSONS.filter((lesson) => !store.isDone(lesson.id));
  if (fresh.length) {
    const lowestGrade = Math.min(...fresh.map((lesson) => Number(lesson.grade) || 1));
    const pool = fresh.filter((lesson) => (Number(lesson.grade) || 1) === lowestGrade);
    const index = ((dayNum % pool.length) + pool.length) % pool.length;
    return pool[index];
  }
  if (!LESSONS.length) {
    return { id: 'parts', number: 1, title: 'Parts of the guitar' };
  }
  const index = ((dayNum % LESSONS.length) + LESSONS.length) % LESSONS.length;
  return LESSONS[index];
}

function cleanWarmup(raw) {
  if (!raw || typeof raw !== 'object' || typeof raw.id !== 'string' || !raw.id) return null;
  return {
    id: raw.id.slice(0, 60),
    title: String(raw.title || raw.id).slice(0, 140),
    minutes: DAILY_PLAN_MINUTES.warmup,
    href: '#/warmups'
  };
}

function cleanChanges(raw) {
  if (!raw || typeof raw !== 'object' || typeof raw.id !== 'string' || !raw.id) return null;
  const pair = CHORD_CHANGE_PRACTICE_PAIRS.find((item) => item.id === raw.id);
  const a = String(raw.a || (pair && pair.a) || '').slice(0, 24);
  const b = String(raw.b || (pair && pair.b) || '').slice(0, 24);
  if (!a || !b) return null;
  return {
    id: raw.id.slice(0, 24),
    a,
    b,
    label: String(raw.label || `${a} → ${b}`).slice(0, 48),
    minutes: DAILY_PLAN_MINUTES.changes,
    href: `#/chordchanges/${encodeURIComponent(raw.id)}`
  };
}

function cleanLesson(raw) {
  if (!raw || typeof raw !== 'object' || typeof raw.id !== 'string' || !raw.id) return null;
  return {
    id: raw.id.slice(0, 80),
    number: Math.max(0, Math.round(Number(raw.number) || 0)),
    title: String(raw.title || 'Lesson').slice(0, 140),
    minutes: DAILY_PLAN_MINUTES.learn,
    href: `#/lesson/${encodeURIComponent(raw.id)}`
  };
}

function cleanPlay(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const id = typeof raw.id === 'string' ? raw.id.slice(0, 160) : '';
  if (!id) {
    return {
      id: '',
      title: 'Pick a song from Songs',
      artist: '',
      minutes: DAILY_PLAN_MINUTES.play,
      href: '#/songs'
    };
  }
  return {
    id,
    title: String(raw.title || 'Song').slice(0, 160),
    artist: String(raw.artist || '').slice(0, 160),
    minutes: DAILY_PLAN_MINUTES.play,
    href: `#/songs/${encodeURIComponent(id)}`
  };
}

function cleanItems(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const warmup = cleanWarmup(raw.warmup);
  const changes = cleanChanges(raw.changes);
  const learn = cleanLesson(raw.learn);
  const play = cleanPlay(raw.play);
  if (!warmup || !changes || !learn || !play) return null;
  return { warmup, changes, learn, play };
}

function readPlan() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(DAILY_PLAN_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    return data && typeof data === 'object' ? data : null;
  } catch {
    return null;
  }
}

function writePlan(state) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.setItem(DAILY_PLAN_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function buildDailyPlan(now = new Date()) {
  const today = dateKey(now);
  const day = dayNumber(now);
  const sotd = getSongOfDay(now);
  return {
    day: today,
    date: today,
    items: {
      warmup: toWarmup(pickWarmup(day)),
      changes: toChanges(pickChanges(day)),
      learn: toLesson(pickLesson(day)),
      play: toPlay(sotd && sotd.song)
    },
    ticks: emptyTicks(),
    completeAt: 0,
    shuffles: 0
  };
}

export function getDailyPlan(now = new Date()) {
  const today = dateKey(now);
  const saved = readPlan();
  const savedDay = saved
    ? (typeof saved.day === 'string' ? saved.day : (typeof saved.date === 'string' ? saved.date : ''))
    : '';
  const items = saved ? cleanItems(saved.items || saved.plan) : null;

  if (saved && savedDay === today && items) {
    const ticks = cleanTicks(saved.ticks || saved.done);
    const count = DAILY_PLAN_STEP_IDS.filter((id) => ticks[id]).length;
    return {
      day: today,
      date: today,
      items,
      ticks,
      completeAt: count === DAILY_PLAN_TOTAL ? Math.max(0, Number(saved.completeAt) || 0) : 0,
      shuffles: Math.max(0, Math.round(Number(saved.shuffles) || 0))
    };
  }

  const state = buildDailyPlan(now);
  writePlan(state);
  return state;
}

export function toggleDailyPlanStep(stepId, now = new Date()) {
  const state = getDailyPlan(now);
  if (!DAILY_PLAN_STEP_IDS.includes(stepId)) return state;
  state.ticks[stepId] = !state.ticks[stepId];
  const count = dailyPlanDoneCount(state);
  state.completeAt = count === DAILY_PLAN_TOTAL ? (state.completeAt || Date.now()) : 0;
  writePlan(state);
  return state;
}

export function dailyPlanDoneCount(state) {
  if (!state || !state.ticks) return 0;
  return DAILY_PLAN_STEP_IDS.filter((id) => state.ticks[id]).length;
}

export function shuffleDailyPlan(now = new Date()) {
  const state = getDailyPlan(now);
  const pool = warmupPool();
  const warmupIndex = pool.findIndex((item) => item.id === state.items.warmup.id);
  const nextWarmup = pool.length > 1
    ? pool[(warmupIndex + 1 + pool.length) % pool.length]
    : pool[0];
  const pairs = CHORD_CHANGE_PRACTICE_PAIRS;
  const pairIndex = pairs.findIndex((pair) => pair.id === state.items.changes.id);
  const nextPair = pairs.length > 1
    ? pairs[(pairIndex + 1 + pairs.length) % pairs.length]
    : pairs[0];

  state.items = {
    ...state.items,
    warmup: toWarmup(nextWarmup || state.items.warmup),
    changes: toChanges(nextPair || state.items.changes)
  };
  state.ticks = { ...state.ticks, warmup: false, changes: false };
  state.completeAt = 0;
  state.shuffles = (Number(state.shuffles) || 0) + 1;
  writePlan(state);
  return state;
}

export function syncDailyPlanSong(song, now = new Date()) {
  const state = getDailyPlan(now);
  if (!song || typeof song.id !== 'string' || !song.id) return state;
  if (state.items.play.id === song.id) return state;
  state.items = { ...state.items, play: toPlay(song) };
  state.ticks = { ...state.ticks, play: false };
  state.completeAt = 0;
  writePlan(state);
  return state;
}
