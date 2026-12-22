// My goals: small practice goals tracked from progress the app already saves.
// Data lives in loud.goals.v1 as active goals with start values and done goals with a date.
// Old or broken data is ignored, so the page still works.

import { LESSONS } from './data.js';
import { getSong } from './song-data.js';
import { buildPracticeSections } from './song-practice.js';
import { recordGoalDone } from './extras.js';

export const GOALS_KEY = 'loud.goals.v1';
export const BEGINNER_PATH_STEPS = ['Em', 'C', 'Am', 'G'];
export const MAX_ACTIVE_GOALS = 3;
export const MAX_DONE_GOALS = 20;
export const GOAL_COINS = 5;

const GRADE1 = LESSONS.filter((lesson) => (Number(lesson.grade) || 1) === 1);
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function readJson(key) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function obj(value) {
  return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
}

function list(value) {
  return Array.isArray(value) ? value : [];
}

function int(value, max = 999999) {
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0) return 0;
  return Math.min(max, Math.floor(number));
}

function countKeys(value) {
  return Object.keys(obj(value)).length;
}

function dateKey(date = new Date()) {
  const d = date instanceof Date && !Number.isNaN(date.getTime()) ? date : new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function goalDateLabel(key) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(key || ''));
  if (!match) return '';
  const month = MONTHS[Number(match[2]) - 1] || match[2];
  return `${Number(match[3])} ${month} ${match[1]}`;
}

// ---------------------------------------------------------------------------
// Live values from saved progress. These read the saved data fresh each time.
// ---------------------------------------------------------------------------

function doneLessons() {
  const done = obj(obj(readJson('loud.progress.v1')).done);
  return done;
}

function practiceSongsMap() {
  const raw = readJson('loud.songPractice.v1');
  const root = obj(raw);
  if (root.songs && typeof root.songs === 'object') return obj(root.songs);
  const direct = {};
  for (const [key, value] of Object.entries(root)) {
    if (key !== 'updatedAt' && value && typeof value === 'object' && !Array.isArray(value)) direct[key] = value;
  }
  return direct;
}

function finishedPracticeSongs() {
  const songs = practiceSongsMap();
  let total = 0;
  for (const [songId, sections] of Object.entries(songs)) {
    if (!songId || songId.length > 80) continue;
    const song = getSong(songId);
    if (!song) continue;
    let parts = [];
    try { parts = buildPracticeSections(song); } catch { parts = []; }
    if (!Array.isArray(parts) || !parts.length) continue;
    const done = obj(sections);
    if (parts.every((part) => part && part.name && done[part.name])) total += 1;
  }
  return Math.min(total, 9999);
}

function setlistCount() {
  const saved = readJson('loud.setlist.v1');
  const source = Array.isArray(saved) ? saved : (saved && typeof saved === 'object' ? saved.songs : []);
  const out = [];
  for (const raw of list(source)) {
    const id = typeof raw === 'string' ? raw.trim() : '';
    if (!id || id.length > 160 || out.includes(id)) continue;
    out.push(id);
  }
  return Math.min(out.length, 999);
}

function chordTrainerBest() {
  const best = obj(obj(readJson('loud.chordTrainer.v1')).best);
  let top = 0;
  for (const score of Object.values(best)) {
    const value = int(score, 9999);
    if (value > top) top = value;
  }
  return top;
}

function earRounds() {
  const data = obj(readJson('loud.earTraining.v1'));
  const higher = int(obj(data.higher).rounds, 99999);
  const chord = int(obj(data.chord).rounds, 99999);
  return Math.min(higher + chord, 99999);
}

function practiceSessions() {
  let total = 0;
  for (const entry of list(readJson('loud.practiceLog.v1'))) {
    if (!entry || typeof entry !== 'object') continue;
    if (typeof entry.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(entry.date)) continue;
    if (!(Number(entry.minutes) >= 1)) continue;
    total += 1;
  }
  return Math.min(total, 9999);
}

function extrasData() {
  return obj(readJson('loud.extras.v1'));
}

function practiceDays() {
  return Math.min(countKeys(extrasData().practiceDays), 9999);
}

function tunedStrings() {
  const keys = Object.keys(obj(extrasData().tunedStrings));
  return Math.min(keys.filter((key) => ['1', '2', '3', '4', '5', '6'].includes(key)).length, 6);
}

function drillsDone() {
  return Math.min(countKeys(extrasData().drillsDone), 9999);
}

function laneRuns() {
  return Math.min(int(obj(extrasData().lanes).total, 99999), 99999);
}

function lessonsDone() {
  const done = doneLessons();
  return LESSONS.filter((lesson) => done[lesson.id]).length;
}

function grade1Done() {
  const done = doneLessons();
  return GRADE1.filter((lesson) => done[lesson.id]).length;
}

function songSections() {
  const songs = practiceSongsMap();
  let total = 0;
  for (const sections of Object.values(songs)) total += countKeys(sections);
  return Math.min(total, 99999);
}

function chordsLearned() {
  return Math.min(countKeys(obj(readJson('loud.chordLibraryMarks.v1')).learned), 9999);
}

function chordQuiz() {
  return obj(readJson('loud.chordQuiz.v1'));
}

const METRICS = {
  lessons: lessonsDone,
  grade1: grade1Done,
  songSections,
  practiceSongs: finishedPracticeSongs,
  setlist: setlistCount,
  chordsLearned,
  quizBest: () => int(chordQuiz().best, 10),
  quizRounds: () => int(chordQuiz().rounds, 99999),
  trainerBest: chordTrainerBest,
  rhythmRounds: () => int(obj(readJson('loud.rhythmTap.v1')).rounds, 99999),
  earRounds,
  drills: drillsDone,
  laneRuns,
  days: practiceDays,
  sessions: practiceSessions,
  tuned: tunedStrings
};

export function metricValue(name) {
  try {
    const fn = METRICS[name];
    const value = fn ? Number(fn()) : 0;
    return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
  } catch {
    return 0;
  }
}

// ---------------------------------------------------------------------------
// Goal presets, grouped for easy picking.
// mode 'add' counts new progress from the start value. mode 'total' counts a total.
// ---------------------------------------------------------------------------

export const GOAL_GROUPS = [
  {
    id: 'lessons',
    title: 'Lessons',
    icon: 'learn',
    blurb: 'Small steps from Learn.',
    goals: [
      { id: 'lessons-3', title: 'Finish 3 lessons', target: 3, metric: 'lessons', mode: 'add', how: 'Open Learn. Finish any lesson and mark it done.' },
      { id: 'lessons-5', title: 'Finish 5 lessons', target: 5, metric: 'lessons', mode: 'add', how: 'Open Learn. Finish any lesson and mark it done.' },
      { id: 'grade1-all', title: 'Finish all Grade 1 lessons', target: GRADE1.length, metric: 'grade1', mode: 'total', how: 'Finish every lesson in Grade 1.' }
    ]
  },
  {
    id: 'songs',
    title: 'Songs',
    icon: 'songs',
    blurb: 'Play parts and whole songs.',
    goals: [
      { id: 'song-sections-10', title: 'Practice 10 song sections', target: 10, metric: 'songSections', mode: 'add', how: 'Open a song in Practice mode and finish a section.' },
      { id: 'practice-song-1', title: 'Finish a song in Practice mode', target: 1, metric: 'practiceSongs', mode: 'add', how: 'Open a song, pick Whole song and play it to the end.' },
      { id: 'setlist-3', title: 'Build a setlist of 3 songs', target: 3, metric: 'setlist', mode: 'total', how: 'Open a song and tap Add to setlist.' }
    ]
  },
  {
    id: 'chords',
    title: 'Chords',
    icon: 'grid',
    blurb: 'Learn shapes and change faster.',
    goals: [
      { id: 'chords-learned-10', title: 'Learn 10 chords in the chord library', target: 10, metric: 'chordsLearned', mode: 'total', how: 'Open Tools, pick Chords and mark a chord as learned.' },
      { id: 'trainer-beat-best', title: 'Chord Change Trainer: beat your best', target: 1, metric: 'trainerBest', mode: 'add', how: 'Open Chord Change Trainer and score more changes than your best.' }
    ]
  },
  {
    id: 'drills',
    title: 'Drills',
    icon: 'metro',
    blurb: 'Quick skill games.',
    goals: [
      { id: 'rhythm-run-1', title: 'Finish a run in Rhythm Tap', target: 1, metric: 'rhythmRounds', mode: 'add', how: 'Open Rhythm Tap. Tap one pattern to the end.' },
      { id: 'rhythm-run-5', title: 'Finish 5 runs in Rhythm Tap', target: 5, metric: 'rhythmRounds', mode: 'add', how: 'Open Rhythm Tap and finish a run. Any pattern.' },
      { id: 'ear-rounds-5', title: 'Ear training: finish 5 rounds', target: 5, metric: 'earRounds', mode: 'add', how: 'Open Ear Training and finish a round.' },
      { id: 'drills-3', title: 'Hit the goal in 3 practice drills', target: 3, metric: 'drills', mode: 'add', how: 'Open a lesson drill and reach its goal.' },
      { id: 'lane-run-1', title: 'Finish a run in the scrolling lane', target: 1, metric: 'laneRuns', mode: 'add', how: 'Open the lane and play to the end.' }
    ]
  },
  {
    id: 'days',
    title: 'Days',
    icon: 'flame',
    blurb: 'Small habits that add up.',
    goals: [
      { id: 'days-3', title: 'Practice on 3 different days', target: 3, metric: 'days', mode: 'add', how: 'Do one practice step on three days.' },
      { id: 'timer-3', title: 'Save 3 Practice Timer sessions', target: 3, metric: 'sessions', mode: 'add', how: 'Open Practice Timer and save a session.' },
      { id: 'tuner-3', title: 'Tune 3 strings with the tuner', target: 3, metric: 'tuned', mode: 'total', how: 'Open Tools, start the tuner and lock a string in tune.' }
    ]
  }
];

export const GOAL_PRESETS = GOAL_GROUPS.flatMap((group) => group.goals.map((goal) => ({
  ...goal,
  group: group.id,
  groupTitle: group.title
})));

const PRESET_BY_ID = new Map(GOAL_PRESETS.map((goal) => [goal.id, goal]));

export function goalPreset(id) {
  return PRESET_BY_ID.get(String(id || '')) || null;
}

function progressFor(preset, entry) {
  const target = Math.max(1, Number(preset.target) || 1);
  const now = metricValue(preset.metric);
  if (preset.mode === 'total') {
    const current = Math.min(now, target);
    return {
      current,
      target,
      start: int(entry && entry.start),
      raw: now,
      pct: Math.min(100, Math.round((current / target) * 100)),
      done: now >= target
    };
  }
  const start = int(entry && entry.start);
  const made = Math.max(0, now - start);
  const current = Math.min(made, target);
  return {
    current,
    target,
    start,
    raw: now,
    pct: Math.min(100, Math.round((current / target) * 100)),
    done: made >= target
  };
}

// ---------------------------------------------------------------------------
// Saved goal data
// ---------------------------------------------------------------------------

function cleanBeginnerPath(value) {
  const source = obj(value);
  const rawTicks = source.ticks && typeof source.ticks === 'object' && !Array.isArray(source.ticks)
    ? source.ticks
    : source;
  const ticks = {};
  for (const step of BEGINNER_PATH_STEPS) {
    if (rawTicks[step] === true) ticks[step] = true;
  }
  return { ticks };
}

export function cleanGoals(value) {
  const out = { active: [], done: [] };
  if (!value || typeof value !== 'object' || Array.isArray(value)) return out;
  const used = new Set();
  for (const raw of list(value.active)) {
    if (out.active.length >= MAX_ACTIVE_GOALS) break;
    if (!raw || typeof raw !== 'object') continue;
    const preset = goalPreset(raw.id);
    if (!preset) continue;
    if (used.has(preset.id)) continue;
    out.active.push({
      id: preset.id,
      start: int(raw.start, 1000000000),
      addedAt: int(raw.addedAt, 9999999999999)
    });
    used.add(preset.id);
  }
  for (const raw of list(value.done)) {
    if (out.done.length >= MAX_DONE_GOALS) break;
    if (!raw || typeof raw !== 'object') continue;
    const preset = goalPreset(raw.id);
    if (!preset) continue;
    if (used.has(preset.id)) continue;
    const doneAt = int(raw.doneAt, 9999999999999);
    const date = typeof raw.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.date)
      ? raw.date
      : dateKey(doneAt ? new Date(doneAt) : new Date());
    out.done.push({
      id: preset.id,
      start: int(raw.start, 1000000000),
      doneAt,
      date
    });
    used.add(preset.id);
  }
  if (value.beginnerPath && typeof value.beginnerPath === 'object' && !Array.isArray(value.beginnerPath)) {
    out.beginnerPath = cleanBeginnerPath(value.beginnerPath);
  }
  return out;
}

export function loadGoals() {
  return cleanGoals(readJson(GOALS_KEY));
}

function saveGoals(data) {
  const clean = cleanGoals(data);
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.setItem(GOALS_KEY, JSON.stringify(clean));
    return true;
  } catch {
    return false;
  }
}

// Beginner Path ticks live inside loud.goals.v1 so no new storage key is added.
export function getBeginnerPathTicks() {
  const data = loadGoals();
  return data.beginnerPath && data.beginnerPath.ticks ? { ...data.beginnerPath.ticks } : {};
}

export function setBeginnerPathTick(step, on) {
  const key = BEGINNER_PATH_STEPS.includes(step) ? step : '';
  if (!key) return { ok: false, reason: 'unknown', ticks: getBeginnerPathTicks() };
  const data = loadGoals();
  const ticks = cleanBeginnerPath(data.beginnerPath).ticks;
  if (on) ticks[key] = true;
  else delete ticks[key];
  data.beginnerPath = { ticks };
  const saved = saveGoals(data);
  return { ok: saved, reason: saved ? '' : 'save', ticks: getBeginnerPathTicks() };
}

export function resetBeginnerPath() {
  const data = loadGoals();
  data.beginnerPath = { ticks: {} };
  const saved = saveGoals(data);
  return { ok: saved, reason: saved ? '' : 'save', ticks: getBeginnerPathTicks() };
}

export function addGoal(id, now = new Date()) {
  const preset = goalPreset(id);
  if (!preset) return { ok: false, reason: 'unknown' };
  const data = loadGoals();
  if (data.active.some((item) => item.id === preset.id)) return { ok: false, reason: 'exists' };
  if (data.done.some((item) => item.id === preset.id)) return { ok: false, reason: 'exists' };
  if (data.active.length >= MAX_ACTIVE_GOALS) return { ok: false, reason: 'full' };
  data.active.push({
    id: preset.id,
    start: metricValue(preset.metric),
    addedAt: now.getTime()
  });
  const saved = saveGoals(data);
  return { ok: saved, reason: saved ? '' : 'save', data: loadGoals() };
}

export function removeGoal(id, kind = 'active') {
  const target = String(id || '');
  const data = loadGoals();
  if (kind === 'done') data.done = data.done.filter((item) => item.id !== target);
  else data.active = data.active.filter((item) => item.id !== target);
  const saved = saveGoals(data);
  return { ok: saved, data: loadGoals() };
}

// Build the page state. Completed goals move to done and pay coins once.
export function checkGoals(now = new Date()) {
  const data = loadGoals();
  const completed = [];
  const active = [];
  for (const item of data.active) {
    const preset = goalPreset(item.id);
    if (!preset) continue;
    const progress = progressFor(preset, item);
    if (progress.done) {
      data.done.unshift({
        id: item.id,
        start: item.start,
        doneAt: now.getTime(),
        date: dateKey(now)
      });
      completed.push({ id: item.id, title: preset.title, coins: 0 });
    } else {
      active.push({ ...item, preset, progress });
    }
  }
  if (completed.length) {
    data.active = active.map(({ id, start, addedAt }) => ({ id, start, addedAt }));
    data.done = data.done.slice(0, MAX_DONE_GOALS);
    saveGoals(data);
    for (const item of completed) {
      try {
        const award = recordGoalDone(item.id);
        item.coins = award && award.coins ? award.coins : 0;
      } catch {
        item.coins = 0;
      }
    }
  } else {
    data.active = active.map(({ id, start, addedAt }) => ({ id, start, addedAt }));
  }
  const done = data.done.map((item) => ({ ...item, preset: goalPreset(item.id) })).filter((item) => item.preset);
  return { active, done, completed };
}

// Light read for the Today and My progress link cards. It never changes saved data.
export function getGoalsSummary() {
  const data = loadGoals();
  const active = [];
  for (const item of data.active) {
    const preset = goalPreset(item.id);
    if (!preset) continue;
    active.push({ id: item.id, title: preset.title, progress: progressFor(preset, item) });
  }
  const doneCount = data.done.length;
  let line = 'Pick up to 3 small goals. LOUD counts your progress.';
  if (active.length) {
    const first = active[0];
    line = `${active.length} of ${MAX_ACTIVE_GOALS} goals on the go: ${first.title} (${first.progress.current} / ${first.progress.target})`;
  } else if (doneCount) {
    line = `${doneCount} ${doneCount === 1 ? 'goal' : 'goals'} done. Pick a new one.`;
  }
  return { activeCount: active.length, doneCount, active, line };
}
