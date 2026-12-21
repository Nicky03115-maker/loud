// Today's practice plan: four small steps that reset each day.
// The plan and ticks save in loud.today.v1 on this phone. No account, no server.

import { LESSONS } from './data.js';
import { RIFF_COURSE } from './riff-course.js';
import { PLAYLIST, songKey } from './playlist.js';
import { CHORD_LIBRARY } from './chord-library.js';
import { TRAINER_QUICK } from './chord-trainer.js';
import { store } from './store.js';

const TODAY_KEY = 'loud.today.v1';

export const TODAY_TOTAL = 4;
export const TODAY_STEP_IDS = ['tune', 'warmup', 'learn', 'play'];
export const TODAY_STEP_LABELS = {
  tune: 'Tune up',
  warmup: 'Warm up',
  learn: 'Learn',
  play: 'Play'
};

// The song catalog is set by the Today page, which loads song data itself.
// The Learn home only needs the step count and next step, so it never waits
// for the full song library.
let todaySongs = [];
let chartByKey = new Map();

export function setTodaySongCatalog(songs) {
  todaySongs = Array.isArray(songs) ? songs : [];
  chartByKey = new Map();
  todaySongs.forEach((song) => { chartByKey.set(songKey(song.artist, song.title), song); });
}

function dateKey(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function shiftDateKey(key, delta) {
  const [year, month, day] = String(key).split('-').map(Number);
  return dateKey(new Date(year, month - 1, day + delta, 12, 0, 0, 0));
}

function dayNumber(now) {
  return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
}

function emptyDone() {
  return { tune: false, warmup: false, learn: false, play: false };
}

function cleanDone(value) {
  const done = emptyDone();
  if (value && typeof value === 'object') {
    TODAY_STEP_IDS.forEach((id) => { done[id] = Boolean(value[id]); });
  }
  return done;
}

function cleanAutoOff(value) {
  const off = {};
  if (value && typeof value === 'object') {
    TODAY_STEP_IDS.forEach((id) => { if (value[id]) off[id] = true; });
  }
  return off;
}

function countDone(done) {
  return TODAY_STEP_IDS.filter((id) => done && done[id]).length;
}

function cleanYesterday(value) {
  if (!value || typeof value !== 'object' || typeof value.day !== 'string' || !value.day) return null;
  let count = 0;
  if (typeof value.done === 'number') count = value.done;
  else if (value.done && typeof value.done === 'object') count = TODAY_STEP_IDS.filter((id) => value.done[id]).length;
  count = Math.max(0, Math.min(TODAY_TOTAL, Math.round(Number(count) || 0)));
  return { day: value.day.slice(0, 10), done: count };
}

function cleanReason(value) {
  const text = String(value || 'a ready song to try');
  if (/my playlist/i.test(text)) return 'next in your song list';
  return text.replace(/favourite/gi, 'favorite');
}

function cleanPlan(plan) {
  if (!plan || typeof plan !== 'object') return null;
  const pair = plan.pair;
  const learn = plan.learn;
  const song = plan.song;
  if (!pair || typeof pair.a !== 'string' || !pair.a || typeof pair.b !== 'string' || !pair.b) return null;
  if (!learn || !['lesson', 'riff'].includes(learn.type) || typeof learn.id !== 'string' || !learn.id) return null;
  if (!song || typeof song.id !== 'string' || !song.id) return null;
  return {
    pair: {
      a: pair.a.slice(0, 32),
      b: pair.b.slice(0, 32),
      source: pair.source === 'learned' ? 'learned' : 'starter'
    },
    learn: {
      type: learn.type,
      id: learn.id.slice(0, 80),
      number: Math.max(0, Math.round(Number(learn.number) || 0)),
      title: String(learn.title || '').slice(0, 120),
      grade: Math.max(1, Math.round(Number(learn.grade) || 1)),
      detail: String(learn.detail || '').slice(0, 120),
      auto: learn.auto !== false
    },
    song: {
      id: song.id.slice(0, 160),
      title: String(song.title || '').slice(0, 160),
      artist: String(song.artist || '').slice(0, 160),
      reason: cleanReason(song.reason).slice(0, 80)
    }
  };
}

function readToday() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(TODAY_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    return data && typeof data === 'object' ? data : null;
  } catch {
    return null;
  }
}

function writeToday(state) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.setItem(TODAY_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function learnedChordNames() {
  const marks = store.getChordMarks().learned || {};
  const names = [];
  CHORD_LIBRARY.forEach((chord) => {
    if (marks[chord.id]) names.push(chord.name);
  });
  const position = (name) => {
    const index = TRAINER_QUICK.indexOf(name);
    return index === -1 ? TRAINER_QUICK.length : index;
  };
  return [...new Set(names)].sort((a, b) => position(a) - position(b) || a.localeCompare(b));
}

function pickPair(dayNum) {
  const learned = learnedChordNames();
  let pairs = [];

  if (learned.length >= 2) {
    for (let index = 0; index < learned.length; index += 1) {
      const a = learned[index];
      const b = learned[(index + 1) % learned.length];
      if (a !== b) pairs.push({ a, b, source: 'learned' });
    }
  } else if (learned.length === 1) {
    const first = learned[0];
    const backups = ['Em', 'C', 'Am', 'G'].filter((name) => name !== first).slice(0, 3);
    pairs = backups.map((b) => ({ a: first, b, source: 'learned' }));
  }

  if (!pairs.length) {
    pairs = [
      { a: 'Em', b: 'C', source: 'starter' },
      { a: 'Em', b: 'Am', source: 'starter' }
    ];
  }

  const index = ((dayNum % pairs.length) + pairs.length) % pairs.length;
  return pairs[index];
}

function lessonGrade(lesson) {
  return Number(lesson && lesson.grade) || 1;
}

function chooseLearn() {
  const grade1 = LESSONS.filter((lesson) => lessonGrade(lesson) === 1);
  const grade1Done = grade1.length > 0 && grade1.every((lesson) => store.isDone(lesson.id));

  if (grade1Done) {
    const riff = RIFF_COURSE.find((item) => !store.isRiffPassed(item.id));
    if (riff) {
      return {
        type: 'riff',
        id: riff.id,
        number: riff.number,
        title: riff.title,
        grade: 1,
        detail: `Grade 1 lessons done · Next unpassed riff`,
        auto: true
      };
    }
  }

  const next = LESSONS.find((lesson) => !store.isDone(lesson.id));
  if (next) {
    const grade = lessonGrade(next);
    return {
      type: 'lesson',
      id: next.id,
      number: next.number,
      title: next.title,
      grade,
      detail: `Next lesson · Lesson ${next.number} · Grade ${grade}`,
      auto: true
    };
  }

  const first = LESSONS[0] || { id: 'parts', number: 1, title: 'Your first sound', grade: 1 };
  return {
    type: 'lesson',
    id: first.id,
    number: first.number || 1,
    title: first.title || 'Your first sound',
    grade: lessonGrade(first),
    detail: 'Start again from Lesson 1',
    auto: false
  };
}

function chooseSong() {
  for (const item of PLAYLIST) {
    const chart = chartByKey.get(item.key);
    if (!chart) continue;
    if (!store.isSongMarked(chart.id, 'learned')) {
      return { id: chart.id, title: chart.title, artist: chart.artist, reason: 'next in your song list' };
    }
  }

  const favourite = todaySongs.find((song) => store.isSongMarked(song.id, 'favourite') && !store.isSongMarked(song.id, 'learned'));
  if (favourite) {
    return { id: favourite.id, title: favourite.title, artist: favourite.artist, reason: 'a favorite you have not learned' };
  }

  const newSong = todaySongs.find((song) => song.isNew && !store.isSongOpened(song.id) && !store.isSongMarked(song.id, 'learned'));
  if (newSong) {
    return { id: newSong.id, title: newSong.title, artist: newSong.artist, reason: 'a new song to try' };
  }

  const markedNew = todaySongs.find((song) => song.isNew && !store.isSongMarked(song.id, 'learned'));
  if (markedNew) {
    return { id: markedNew.id, title: markedNew.title, artist: markedNew.artist, reason: 'a new song to try' };
  }

  const fallback = todaySongs.find((song) => !store.isSongMarked(song.id, 'learned')) || todaySongs[0];
  if (fallback) {
    return { id: fallback.id, title: fallback.title, artist: fallback.artist, reason: 'a ready song to try' };
  }

  return { id: '', title: 'A song', artist: '', reason: 'a ready song to try' };
}

export function buildTodayPlan(now = new Date()) {
  return {
    pair: pickPair(dayNumber(now)),
    learn: chooseLearn(),
    song: chooseSong()
  };
}

function applyAutoTicks(state, now) {
  let changed = false;

  if (!state.done.warmup && !state.autoOff.warmup) {
    const trainer = store.getChordTrainer();
    if (trainer.updatedAt && dateKey(new Date(trainer.updatedAt)) === dateKey(now)) {
      state.done.warmup = true;
      changed = true;
    }
  }

  if (!state.done.learn && !state.autoOff.learn && state.plan.learn && state.plan.learn.auto !== false) {
    const learn = state.plan.learn;
    const finished = learn.type === 'riff' ? store.isRiffPassed(learn.id) : store.isDone(learn.id);
    if (finished) {
      state.done.learn = true;
      changed = true;
    }
  }

  if (changed && countDone(state.done) === TODAY_TOTAL && !state.allDoneAt) {
    state.allDoneAt = Date.now();
  }

  return changed;
}

export function getToday(now = new Date()) {
  const today = dateKey(now);
  const previous = shiftDateKey(today, -1);
  const saved = readToday();
  let state;
  let dirty = false;

  if (saved && saved.day === today) {
    const plan = cleanPlan(saved.plan);
    state = {
      day: today,
      plan: plan || buildTodayPlan(now),
      done: cleanDone(saved.done),
      autoOff: cleanAutoOff(saved.autoOff),
      allDoneAt: Math.max(0, Number(saved.allDoneAt) || 0),
      yesterday: cleanYesterday(saved.yesterday)
    };
    if (!plan) dirty = true;
  } else {
    let yesterday = null;
    if (saved) {
      if (saved.day === previous) {
        yesterday = { day: previous, done: countDone(cleanDone(saved.done)) };
      } else {
        const kept = cleanYesterday(saved.yesterday);
        if (kept && kept.day === previous) yesterday = kept;
      }
    }
    state = {
      day: today,
      plan: buildTodayPlan(now),
      done: emptyDone(),
      autoOff: {},
      allDoneAt: 0,
      yesterday
    };
    dirty = true;
  }

  if (applyAutoTicks(state, now)) dirty = true;
  if (dirty) writeToday(state);
  return state;
}

export function toggleTodayStep(stepId, now = new Date()) {
  const state = getToday(now);
  if (!TODAY_STEP_IDS.includes(stepId)) return state;

  const next = !state.done[stepId];
  state.done[stepId] = next;
  if (!state.autoOff) state.autoOff = {};
  if (next) delete state.autoOff[stepId];
  else state.autoOff[stepId] = true;

  state.allDoneAt = countDone(state.done) === TODAY_TOTAL ? (state.allDoneAt || Date.now()) : 0;
  writeToday(state);
  return state;
}

export function todayDoneCount(state) {
  return countDone(state.done);
}

export function todayNextStep(state) {
  return TODAY_STEP_IDS.find((id) => !state.done[id]) || null;
}

export function todayStepHref(state, stepId) {
  if (stepId === 'tune') return '#/tools/tuner';
  if (stepId === 'warmup') {
    const pair = state.plan.pair;
    return `#/chord-trainer/${encodeURIComponent(pair.a)}/${encodeURIComponent(pair.b)}`;
  }
  if (stepId === 'learn') {
    const learn = state.plan.learn;
    return learn.type === 'riff'
      ? `#/riff/${encodeURIComponent(learn.id)}`
      : `#/lesson/${encodeURIComponent(learn.id)}`;
  }
  if (stepId === 'play') return `#/songs/${encodeURIComponent(state.plan.song.id)}`;
  return '#/learn';
}
