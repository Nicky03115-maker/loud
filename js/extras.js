// Extras: practice streak, practice records and arcade stats.
// Everything saves in localStorage on this phone. No account, no server.

const EXTRAS_KEY = 'loud.extras.v1';

export const GAME_SECONDS = 45;

export const RIFF_LEVELS = [
  { id: 'warmup', name: 'Warm-up', short: 'Slow and steady', target: 6, travelMs: 1120, gapBase: 850, gapDrop: 200, doubleChance: 0.04, hitWindowMs: 220, note: 'Slow notes. Good for your first run.' },
  { id: 'garage', name: 'Garage', short: 'A bit faster', target: 12, travelMs: 930, gapBase: 690, gapDrop: 230, doubleChance: 0.15, hitWindowMs: 195, note: 'Faster notes and some two-lane pairs.' },
  { id: 'main', name: 'Main stage', short: 'Fast and loud', target: 20, travelMs: 760, gapBase: 560, gapDrop: 190, doubleChance: 0.25, hitWindowMs: 175, note: 'Fast notes and lots of two-lane pairs.' }
];

export const PRACTICE_IDEAS = [
  { id: 'em-10', title: 'Play the Em chord 10 times', how: 'Strum Em slowly. Count to 10. Let each one ring.', tag: 'No mic needed' },
  { id: 'hold-8', title: 'Hold a steady note for 8 seconds', how: 'Play any open string. Keep the sound steady and count to 8.', tag: 'No mic needed' },
  { id: 'lesson-step', title: 'Finish one lesson step', how: 'Open your next lesson and tick off one step.', tag: 'No mic needed' },
  { id: 'e-a-10', title: 'Change between E and A 10 times', how: 'Strum E, then A. That is one. Do 10 slow changes.', tag: 'No mic needed' },
  { id: 'clap-90', title: 'Clap 4 steady beats at 90 BPM', how: 'Use the metronome at 90 and clap on each click. Do it 4 times.', tag: 'No mic needed' },
  { id: 'g-8', title: 'Play the G chord 8 times', how: 'Use the open G shape. Strum slowly and keep it clean.', tag: 'No mic needed' },
  { id: 'hum-5', title: 'Hum a soft note for 5 seconds', how: 'Take a breath and hum gently. Stop if your throat tickles.', tag: 'No mic needed' },
  { id: 'song-chord', title: 'Play the first chord of one song 5 times', how: 'Open Songs and pick a song. Play its first chord 5 times.', tag: 'No mic needed' },
  { id: 'strum-20', title: 'Strum a steady 4-count for 20 seconds', how: 'Count 1, 2, 3, 4 and strum down each time. Keep it slow.', tag: 'No mic needed' },
  { id: 'check-string', title: 'Check one string by ear', how: 'Play the low E string and listen. Is it too high or too low?', tag: 'No mic needed' }
];

function emptyState() {
  return {
    practiceDays: {},
    bestStreak: 0,
    steps: {},
    drillsDone: {},
    lanes: {
      total: 0,
      songs: 0,
      lessonDrills: 0,
      bestScore: 0,
      perfect: 0
    },
    songsDone: {},
    tunedStrings: {},
    cleanNotes: 0,
    screamTried: false,
    game: { plays: 0, best: 0, totalScore: 0, lastScore: 0, levels: { warmup: false, garage: false, main: false } },
    daily: { day: '', doneAt: 0 }
  };
}

function int(value, fallback = 0) {
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0) return fallback;
  return Math.floor(number);
}

function flagMap(value) {
  const out = {};
  if (!value || typeof value !== 'object') return out;
  for (const [key, stamp] of Object.entries(value)) {
    if (typeof key === 'string' && key.length > 0 && key.length <= 160) {
      out[key] = typeof stamp === 'number' ? stamp : true;
    }
  }
  return out;
}

function cleanState(value) {
  const base = emptyState();
  if (!value || typeof value !== 'object') return base;
  const lanes = value.lanes && typeof value.lanes === 'object' ? value.lanes : {};
  const game = value.game && typeof value.game === 'object' ? value.game : {};
  return {
    practiceDays: flagMap(value.practiceDays),
    bestStreak: int(value.bestStreak),
    steps: flagMap(value.steps),
    drillsDone: flagMap(value.drillsDone),
    lanes: {
      total: int(lanes.total),
      songs: int(lanes.songs),
      lessonDrills: int(lanes.lessonDrills),
      bestScore: int(lanes.bestScore),
      perfect: int(lanes.perfect)
    },
    songsDone: flagMap(value.songsDone),
    tunedStrings: flagMap(value.tunedStrings),
    cleanNotes: int(value.cleanNotes),
    screamTried: Boolean(value.screamTried),
    game: {
      plays: int(game.plays),
      best: int(game.best),
      totalScore: int(game.totalScore),
      lastScore: int(game.lastScore),
      levels: {
        warmup: Boolean(game.levels && game.levels.warmup),
        garage: Boolean(game.levels && game.levels.garage),
        main: Boolean(game.levels && game.levels.main)
      }
    },
    daily: {
      day: value.daily && typeof value.daily.day === 'string' ? value.daily.day.slice(0, 12) : '',
      doneAt: value.daily && Number.isFinite(Number(value.daily.doneAt)) ? Number(value.daily.doneAt) : 0
    }
  };
}

function loadState() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return emptyState();
    const raw = window.localStorage.getItem(EXTRAS_KEY);
    return raw ? cleanState(JSON.parse(raw)) : emptyState();
  } catch {
    return emptyState();
  }
}

let state = loadState();

function save() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.setItem(EXTRAS_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Dates and streak
// ---------------------------------------------------------------------------

export function dayKey(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function shiftDayKey(key, delta) {
  const [year, month, day] = String(key).split('-').map(Number);
  const date = new Date(year, month - 1, day + delta, 12, 0, 0, 0);
  return dayKey(date);
}

function dateFromKey(key) {
  const [year, month, day] = String(key).split('-').map(Number);
  return new Date(year, month - 1, day, 12, 0, 0, 0);
}

export function computeStreak(now = new Date()) {
  const days = state.practiceDays;
  const today = dayKey(now);
  const yesterday = shiftDayKey(today, -1);
  let cursor = days[today] ? today : days[yesterday] ? yesterday : null;
  let current = 0;
  let guard = 0;
  while (cursor && days[cursor] && guard < 2000) {
    current += 1;
    guard += 1;
    cursor = shiftDayKey(cursor, -1);
  }
  return {
    current,
    best: Math.max(state.bestStreak, current),
    todayDone: Boolean(days[today]),
    totalDays: Object.keys(days).length
  };
}

export function lastSevenDays(now = new Date()) {
  const today = dayKey(now);
  const out = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    const key = shiftDayKey(today, -offset);
    const date = dateFromKey(key);
    let label = key;
    try {
      label = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).format(date);
    } catch { /* keep the key */ }
    out.push({
      key,
      letter: ['S', 'M', 'T', 'W', 'T', 'F', 'S'][date.getDay()],
      done: Boolean(state.practiceDays[key]),
      today: offset === 0,
      label
    });
  }
  return out;
}

export function getThisWeek(now = new Date()) {
  const today = dayKey(now);
  const jsDay = now.getDay();
  const offsetToMonday = jsDay === 0 ? -6 : 1 - jsDay;
  const letters = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  return letters.map((letter, index) => {
    const key = shiftDayKey(today, offsetToMonday + index);
    const date = dateFromKey(key);
    let label = key;
    try {
      label = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'short' }).format(date);
    } catch { /* keep the key */ }
    return {
      key,
      letter,
      done: Boolean(state.practiceDays[key]),
      today: key === today,
      future: key > today,
      label
    };
  });
}

function pruneDays() {
  const keys = Object.keys(state.practiceDays).sort();
  if (keys.length > 400) {
    const keep = keys.slice(-400);
    const next = {};
    keep.forEach((key) => { next[key] = state.practiceDays[key]; });
    state.practiceDays = next;
  }
}

function touchToday(now = new Date()) {
  const today = dayKey(now);
  if (state.practiceDays[today]) {
    return { newDay: false, streak: computeStreak(now) };
  }
  state.practiceDays[today] = Date.now();
  pruneDays();
  const streak = computeStreak(now);
  state.bestStreak = Math.max(state.bestStreak, streak.current);
  return { newDay: true, streak: { ...streak, best: Math.max(state.bestStreak, streak.current) } };
}

// ---------------------------------------------------------------------------
// Practice records
// ---------------------------------------------------------------------------

// One Mic check step ticked (by mic or by hand).
export function recordLessonStep(lessonId, stepIndex, now = new Date()) {
  const day = touchToday(now);
  const id = `${lessonId}:${stepIndex}`;
  state.steps[id] = true;
  const saved = save();
  return {
    saved,
    newDay: day.newDay,
    streak: computeStreak(now)
  };
}

// A lesson was marked done.
export function recordLessonDone(lessonId, now = new Date()) {
  void lessonId;
  const day = touchToday(now);
  const saved = save();
  return {
    saved,
    newDay: day.newDay,
    streak: computeStreak(now)
  };
}

// Mark today as a practice day from a finished real exercise.
export function markPracticeDay(now = new Date()) {
  const day = touchToday(now);
  const saved = day.newDay ? save() : true;
  return {
    saved,
    newDay: day.newDay,
    streak: computeStreak(now)
  };
}

// Remove a practice day when its last logged session is deleted.
export function removePracticeDay(dateKey) {
  if (!dateKey || !state.practiceDays || !state.practiceDays[dateKey]) {
    return { saved: true, changed: false, streak: computeStreak() };
  }
  delete state.practiceDays[dateKey];
  const saved = save();
  return { saved, changed: true, streak: computeStreak() };
}

// A manual practice log entry keeps the day for the streak.
export function recordManualPracticeDay(now = new Date()) {
  return markPracticeDay(now);
}

// A timed practice drill hit its goal.
export function recordDrillWin(lessonId, now = new Date()) {
  const day = touchToday(now);
  if (lessonId) state.drillsDone[lessonId] = true;
  const saved = save();
  return {
    saved,
    newDay: day.newDay,
    streak: computeStreak(now)
  };
}

// A scrolling lane run finished. Saves real run counts and best score.
export function recordLaneRun({ kind, id, score, scoringOn } = {}, now = new Date()) {
  const day = touchToday(now);
  state.lanes.total += 1;
  if (kind === 'song') {
    state.lanes.songs += 1;
    if (id) state.songsDone[id] = true;
  } else {
    state.lanes.lessonDrills += 1;
  }
  if (scoringOn && Number.isFinite(Number(score))) {
    const pct = Math.max(0, Math.min(100, Math.round(Number(score))));
    state.lanes.bestScore = Math.max(state.lanes.bestScore, pct);
    if (pct >= 90) state.lanes.perfect += 1;
  }
  const saved = save();
  return {
    saved,
    newDay: day.newDay,
    streak: computeStreak(now)
  };
}

// Each string locked in tune at least once.
export function recordTunerString(stringNumber) {
  const key = String(stringNumber);
  if (!['1', '2', '3', '4', '5', '6'].includes(key)) return 0;
  state.tunedStrings[key] = true;
  save();
  return Object.keys(state.tunedStrings).length;
}

// A clean matched note in the Sing tab.
export function recordCleanNote() {
  state.cleanNotes += 1;
  save();
  return state.cleanNotes;
}

// The safe fry-scream try button in Sing.
export function recordScreamTry() {
  state.screamTried = true;
  save();
  return true;
}

// ---------------------------------------------------------------------------
// Riff Rush
// ---------------------------------------------------------------------------

export function riffLevel(id) {
  return RIFF_LEVELS.find((level) => level.id === id) || RIFF_LEVELS[0];
}

export function didPassLevel(levelId, score, stopped = false) {
  if (stopped) return false;
  return Math.round(Number(score) || 0) >= riffLevel(levelId).target;
}

export function recordGameRun({ score, levelId, stopped = false, now = new Date() } = {}) {
  void now;
  const value = int(score);
  const previousBest = state.game.best;
  const level = levelId ? riffLevel(levelId) : null;
  state.game.plays += 1;
  state.game.lastScore = value;
  state.game.totalScore += value;
  if (value > state.game.best) state.game.best = value;
  let levelPassedNow = false;
  if (level && didPassLevel(level.id, value, stopped)) {
    levelPassedNow = !state.game.levels[level.id];
    state.game.levels[level.id] = true;
  }
  const saved = save();
  return {
    saved,
    newBest: value > previousBest,
    previousBest,
    best: state.game.best,
    level: level ? level.id : null,
    levelPassed: level ? Boolean(state.game.levels[level.id]) : false,
    levelPassedNow,
    levelTarget: level ? level.target : 0,
    hits: value,
    stopped
  };
}

// One small optional practice idea each day. It never needs a microphone.
export function getPracticeIdea(now = new Date()) {
  const key = dayKey(now);
  const [year, month, day] = key.split('-').map(Number);
  const stamp = Math.floor(Date.UTC(year, month - 1, day) / 86400000);
  const index = ((stamp % PRACTICE_IDEAS.length) + PRACTICE_IDEAS.length) % PRACTICE_IDEAS.length;
  const idea = PRACTICE_IDEAS[index];
  const done = state.daily.day === key && Boolean(state.daily.doneAt);
  return { ...idea, day: key, done };
}

export function recordPracticeIdea(now = new Date()) {
  const key = dayKey(now);
  const idea = getPracticeIdea(now);
  if (state.daily.day === key && state.daily.doneAt) {
    touchToday(now);
    save();
    return { already: true, saved: true, done: true, newDay: false, idea, streak: computeStreak(now) };
  }
  const day = touchToday(now);
  state.daily = { day: key, doneAt: Date.now() };
  const saved = save();
  return {
    already: false,
    saved,
    done: true,
    newDay: day.newDay,
    idea,
    streak: computeStreak(now)
  };
}

// Simple Monday-first calendar for the current month. Days practised are marked.
export function getPracticeCalendar(now = new Date()) {
  const year = now.getFullYear();
  const month = now.getMonth();
  const first = new Date(year, month, 1, 12, 0, 0, 0);
  const daysInMonth = new Date(year, month + 1, 0, 12, 0, 0, 0).getDate();
  const offset = (first.getDay() + 6) % 7;
  const todayKey = dayKey(now);
  const cells = [];
  let practiced = 0;
  for (let blank = 0; blank < offset; blank += 1) cells.push(null);
  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day, 12, 0, 0, 0);
    const key = dayKey(date);
    const done = Boolean(state.practiceDays[key]);
    if (done) practiced += 1;
    let label = key;
    try { label = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'long' }).format(date); } catch { /* keep the key */ }
    cells.push({ day, key, done, today: key === todayKey, future: key > todayKey, label });
  }
  let monthLabel = `${month + 1}/${year}`;
  try { monthLabel = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' }).format(first); } catch { /* keep the short label */ }
  return { year, month, monthLabel, weekdays: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], cells, practiced };
}

// ---------------------------------------------------------------------------
// Summary for Home, Me and My progress
// ---------------------------------------------------------------------------

export function getExtras(now = new Date()) {
  const streak = computeStreak(now);
  return {
    currentStreak: streak.current,
    bestStreak: streak.best,
    todayDone: streak.todayDone,
    totalDays: streak.totalDays,
    week: lastSevenDays(now),
    screamTried: state.screamTried,
    game: { ...state.game, levels: { ...state.game.levels } },
    lanes: {
      total: state.lanes.total,
      songs: state.lanes.songs,
      lessonDrills: state.lanes.lessonDrills,
      bestScore: state.lanes.bestScore,
      perfect: state.lanes.perfect
    },
    gameSeconds: GAME_SECONDS
  };
}
