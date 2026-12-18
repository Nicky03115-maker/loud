// Extras: practice streak, coins, badges and arcade stats.
// Everything saves in localStorage on this phone. No account, no server.

import { LESSONS } from './data.js';
import { RIFF_COURSE } from './riff-course.js';
import { store } from './store.js';
import { FOCUSED_BADGE_SESSIONS, PRACTICE_COIN_MINUTES, PRACTICE_COINS, getPracticeSummary } from './practice-timer.js';

const EXTRAS_KEY = 'loud.extras.v1';

export const STEP_COINS = 2;
export const LESSON_COINS = 10;
export const DRILL_COINS = 4;
export const LANE_COINS = 4;
export const LANE_PAID_PER_DAY = 2;
export const DAY_COINS = 5;
export const GAME_COST = 0;
export const GAME_HIT_COINS = 1;
export const GAME_HIT_POINTS = 1;
export const SHRED_COINS = 1;
export const SHRED_POINTS = 1;
export const GAME_SECONDS = 45;
export const DAILY_COINS = 3;
export const RIFF_COINS = 3;
export const TRAINER_COINS = 3;
export const TRAINER_BADGE_ROUNDS = 5;
export const QUIZ_COINS = 3;
export const QUIZ_BADGE_ROUNDS = 5;
export const FRET_COINS = 3;
export const FRET_BADGE_ROUNDS = 5;
export const SONG_PRACTICE_COINS = 3;
export const EAR_COINS = 3;
export const CHORD_EAR_COINS = 3;
export const RHYTHM_COINS = 3;
export const TODAY_COINS = 5;
export const GOAL_COINS = 5;

export const RIFF_LEVELS = [
  { id: 'warmup', name: 'Warm-up', short: 'Slow and steady', target: 6, travelMs: 1120, gapBase: 850, gapDrop: 200, doubleChance: 0.04, hitWindowMs: 220, note: 'Slow notes. Good for your first run.' },
  { id: 'garage', name: 'Garage', short: 'A bit faster', target: 12, travelMs: 930, gapBase: 690, gapDrop: 230, doubleChance: 0.15, hitWindowMs: 195, note: 'Faster notes and some two-lane pairs.' },
  { id: 'main', name: 'Main stage', short: 'Fast and loud', target: 20, travelMs: 760, gapBase: 560, gapDrop: 190, doubleChance: 0.25, hitWindowMs: 175, note: 'Fast notes and lots of two-lane pairs.' }
];

export const DAILY_CHALLENGES = [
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

const STREAK_MILESTONES = [
  [3, 10],
  [7, 20],
  [14, 35],
  [30, 60],
  [60, 100]
];

function emptyState() {
  return {
    coins: 0,
    coinsEarned: 0,
    coinsSpent: 0,
    practiceDays: {},
    bestStreak: 0,
    steps: {},
    drillsDone: {},
    lanes: {
      total: 0,
      songs: 0,
      lessonDrills: 0,
      bestScore: 0,
      perfect: 0,
      paidByDay: {}
    },
    songsDone: {},
    tunedStrings: {},
    cleanNotes: 0,
    screamTried: false,
    game: { plays: 0, best: 0, totalScore: 0, lastScore: 0, levels: { warmup: false, garage: false, main: false } },
    daily: { day: '', doneAt: 0 },
    shredUses: 0,
    gamePaidByDay: {},
    shredPaidByDay: {},
    rewards: {},
    milestones: {}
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

function countMap(value) {
  const out = {};
  if (!value || typeof value !== 'object') return out;
  for (const [key, count] of Object.entries(value)) {
    if (typeof key !== 'string' || key.length === 0 || key.length > 20) continue;
    const number = int(count);
    if (number > 0) out[key] = number;
  }
  return out;
}

function cleanState(value) {
  const base = emptyState();
  if (!value || typeof value !== 'object') return base;
  const lanes = value.lanes && typeof value.lanes === 'object' ? value.lanes : {};
  const game = value.game && typeof value.game === 'object' ? value.game : {};
  return {
    coins: int(value.coins),
    coinsEarned: int(value.coinsEarned),
    coinsSpent: int(value.coinsSpent),
    practiceDays: flagMap(value.practiceDays),
    bestStreak: int(value.bestStreak),
    steps: flagMap(value.steps),
    drillsDone: flagMap(value.drillsDone),
    lanes: {
      total: int(lanes.total),
      songs: int(lanes.songs),
      lessonDrills: int(lanes.lessonDrills),
      bestScore: int(lanes.bestScore),
      perfect: int(lanes.perfect),
      paidByDay: flagMap(lanes.paidByDay)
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
    },
    shredUses: int(value.shredUses),
    gamePaidByDay: countMap(value.gamePaidByDay),
    shredPaidByDay: countMap(value.shredPaidByDay),
    rewards: flagMap(value.rewards),
    milestones: flagMap(value.milestones)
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
    return { newDay: false, coins: 0, bonusCoins: 0, streak: computeStreak(now) };
  }
  state.practiceDays[today] = Date.now();
  pruneDays();
  const streak = computeStreak(now);
  state.bestStreak = Math.max(state.bestStreak, streak.current);
  let bonusCoins = 0;
  STREAK_MILESTONES.forEach(([days, coins]) => {
    const key = String(days);
    if (streak.current >= days && !state.milestones[key]) {
      state.milestones[key] = true;
      bonusCoins += coins;
    }
  });
  const coins = DAY_COINS + bonusCoins;
  state.coins += coins;
  state.coinsEarned += coins;
  return { newDay: true, coins, bonusCoins, streak: { ...streak, best: Math.max(state.bestStreak, streak.current) } };
}

function addCoins(amount) {
  const coins = int(amount);
  if (coins <= 0) return 0;
  state.coins += coins;
  state.coinsEarned += coins;
  return coins;
}

function awardOnce(type, id, amount) {
  if (!id) return 0;
  const key = `${type}:${id}`;
  if (state.rewards[key]) return 0;
  state.rewards[key] = true;
  return addCoins(amount);
}

// ---------------------------------------------------------------------------
// Practice records
// ---------------------------------------------------------------------------

// One Mic check step ticked (by mic or by hand).
export function recordLessonStep(lessonId, stepIndex, now = new Date()) {
  const day = touchToday(now);
  const id = `${lessonId}:${stepIndex}`;
  state.steps[id] = true;
  const stepCoins = awardOnce('step', id, STEP_COINS);
  const saved = save();
  return {
    saved,
    coins: day.coins + stepCoins,
    stepCoins,
    newDay: day.newDay,
    streak: computeStreak(now)
  };
}

// A lesson was marked done. Pays once for each lesson.
export function recordLessonDone(lessonId, now = new Date()) {
  const day = touchToday(now);
  const lessonCoins = awardOnce('lesson', lessonId, LESSON_COINS);
  const saved = save();
  return {
    saved,
    coins: day.coins + lessonCoins,
    lessonCoins,
    newDay: day.newDay,
    streak: computeStreak(now)
  };
}

// A Riff Course riff was passed. Pays once for each riff.
export function recordRiffPass(riffId, now = new Date()) {
  const day = touchToday(now);
  const riffCoins = awardOnce('riff', riffId, RIFF_COINS);
  const saved = save();
  return {
    saved,
    coins: day.coins + riffCoins,
    riffCoins,
    newDay: day.newDay,
    streak: computeStreak(now)
  };
}

// A Chord Change Trainer round ran to the end. Pays 3 coins on the first finished round each day.
export function recordTrainerFinish(now = new Date()) {
  const day = touchToday(now);
  const trainerCoins = awardOnce('trainer', dayKey(now), TRAINER_COINS);
  const saved = save();
  return {
    saved,
    coins: day.coins + trainerCoins,
    dayCoins: day.coins,
    trainerCoins,
    newDay: day.newDay,
    streak: computeStreak(now)
  };
}

// A Chord Quiz round ran to the end. Pays 3 coins on the first finished quiz each day.
export function recordQuizFinish(now = new Date()) {
  const day = touchToday(now);
  const quizCoins = awardOnce('quiz', dayKey(now), QUIZ_COINS);
  const saved = save();
  return {
    saved,
    coins: day.coins + quizCoins,
    dayCoins: day.coins,
    quizCoins,
    newDay: day.newDay,
    streak: computeStreak(now)
  };
}

// A song section ran to the end in practice mode. Pays 3 coins on the first finished section each day.
export function recordSongPracticeFinish(now = new Date()) {
  const day = touchToday(now);
  const songPracticeCoins = awardOnce('songPractice', dayKey(now), SONG_PRACTICE_COINS);
  const saved = save();
  return {
    saved,
    coins: day.coins + songPracticeCoins,
    dayCoins: day.coins,
    songPracticeCoins,
    newDay: day.newDay,
    streak: computeStreak(now)
  };
}

// A Fretboard quiz ran to the end. Pays 3 coins on the first finished quiz each day.
export function recordFretQuizFinish(now = new Date()) {
  const day = touchToday(now);
  const fretCoins = awardOnce('fretQuiz', dayKey(now), FRET_COINS);
  const saved = save();
  return {
    saved,
    coins: day.coins + fretCoins,
    dayCoins: day.coins,
    fretCoins,
    newDay: day.newDay,
    streak: computeStreak(now)
  };
}

// An Ear Training round ran to the end. Pays 3 coins on the first finished round each day.
export function recordEarTrainingFinish(now = new Date()) {
  const day = touchToday(now);
  const earCoins = awardOnce('earTraining', dayKey(now), EAR_COINS);
  const saved = save();
  return {
    saved,
    coins: day.coins + earCoins,
    dayCoins: day.coins,
    earCoins,
    newDay: day.newDay,
    streak: computeStreak(now)
  };
}

// A Chords by Ear round ran to the end. Pays 3 coins on the first finished round each day.
export function recordChordEarFinish(now = new Date()) {
  const day = touchToday(now);
  const chordEarCoins = awardOnce('chordEar', dayKey(now), CHORD_EAR_COINS);
  const saved = save();
  return {
    saved,
    coins: day.coins + chordEarCoins,
    dayCoins: day.coins,
    chordEarCoins,
    newDay: day.newDay,
    streak: computeStreak(now)
  };
}

// A Rhythm Tap run ran to the end. Pays 3 coins on the first finished run each day.
export function recordRhythmTapFinish(now = new Date()) {
  const day = touchToday(now);
  const rhythmCoins = awardOnce('rhythmTap', dayKey(now), RHYTHM_COINS);
  const saved = save();
  return {
    saved,
    coins: day.coins + rhythmCoins,
    dayCoins: day.coins,
    rhythmCoins,
    newDay: day.newDay,
    streak: computeStreak(now)
  };
}

// A Practice Timer session was saved. Pays 3 coins on the first saved session of 10 minutes or more each day.
export function recordPracticeFinish(minutes, now = new Date()) {
  const amount = Number(minutes) || 0;
  if (amount < PRACTICE_COIN_MINUTES) {
    return { saved: true, coins: 0, practiceCoins: 0, dayCoins: 0, newDay: false, already: true, streak: computeStreak(now) };
  }
  const practiceCoins = awardOnce('practiceTimer', dayKey(now), PRACTICE_COINS);
  const saved = practiceCoins > 0 ? save() : true;
  return {
    saved,
    coins: practiceCoins,
    practiceCoins,
    dayCoins: 0,
    newDay: false,
    already: practiceCoins === 0,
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

// A manual practice log entry keeps the day for the streak. No coins or rewards.
export function recordManualPracticeDay(now = new Date()) {
  const today = dayKey(now);
  if (state.practiceDays[today]) {
    return { saved: true, newDay: false, streak: computeStreak(now) };
  }
  state.practiceDays[today] = Date.now();
  pruneDays();
  const streak = computeStreak(now);
  state.bestStreak = Math.max(state.bestStreak, streak.current);
  const saved = save();
  return { saved, newDay: true, streak: computeStreak(now) };
}

// All four Today steps are ticked. Pays 5 coins once per day and keeps the practice day.
export function recordTodayComplete(now = new Date()) {
  const day = touchToday(now);
  const todayCoins = awardOnce('today', dayKey(now), TODAY_COINS);
  const saved = save();
  return {
    saved,
    coins: day.coins + todayCoins,
    dayCoins: day.coins,
    todayCoins,
    newDay: day.newDay,
    already: todayCoins === 0,
    streak: computeStreak(now)
  };
}

// A timed practice drill hit its goal. Pays once for each lesson drill.
export function recordDrillWin(lessonId, now = new Date()) {
  const day = touchToday(now);
  if (lessonId) state.drillsDone[lessonId] = true;
  const drillCoins = awardOnce('drill', lessonId, DRILL_COINS);
  const saved = save();
  return {
    saved,
    coins: day.coins + drillCoins,
    drillCoins,
    newDay: day.newDay,
    streak: computeStreak(now)
  };
}

// A scrolling lane run finished. Pays for the first two lane runs each day.
export function recordLaneRun({ kind, id, score, scoringOn } = {}, now = new Date()) {
  const day = touchToday(now);
  const today = dayKey(now);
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
  const paidToday = int(state.lanes.paidByDay[today]);
  let laneCoins = 0;
  if (paidToday < LANE_PAID_PER_DAY) {
    laneCoins = addCoins(LANE_COINS);
    state.lanes.paidByDay[today] = paidToday + 1;
  }
  // Keep only the last 30 days of lane pay counts.
  const paidKeys = Object.keys(state.lanes.paidByDay).sort();
  if (paidKeys.length > 30) {
    const next = {};
    paidKeys.slice(-30).forEach((key) => { next[key] = state.lanes.paidByDay[key]; });
    state.lanes.paidByDay = next;
  }
  const saved = save();
  return {
    saved,
    coins: day.coins + laneCoins,
    laneCoins,
    newDay: day.newDay,
    alreadyPaid: laneCoins === 0,
    streak: computeStreak(now)
  };
}

// A goal was finished for the first time. Pays 5 coins once for each goal id.
export function recordGoalDone(goalId) {
  const id = typeof goalId === 'string' ? goalId.trim().slice(0, 60) : '';
  if (!id) return { coins: 0, awarded: false, saved: false };
  const coins = awardOnce('goal', id, GOAL_COINS);
  const saved = coins > 0 ? save() : true;
  return { coins, awarded: coins > 0, saved };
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

// Small one-time coin reward for a Sing lab tool (warmup, breath, game, range, check-in).
// Each tool id pays at most 1 coin, so the reward stays fair and small.
export function recordSingPractice(id, coins = 1) {
  const amount = Math.max(0, Math.min(1, int(coins)));
  const award = awardOnce('sing', id, amount);
  save();
  return { coins: award };
}

// ---------------------------------------------------------------------------
// Arcade and Shred Button
// ---------------------------------------------------------------------------

export function spendCoins(amount) {
  const cost = int(amount);
  if (cost <= 0) return true;
  if (state.coins < cost) return false;
  state.coins -= cost;
  state.coinsSpent += cost;
  save();
  return true;
}

export function riffLevel(id) {
  return RIFF_LEVELS.find((level) => level.id === id) || RIFF_LEVELS[0];
}

export function didPassLevel(levelId, score, stopped = false) {
  if (stopped) return false;
  return Math.round(Number(score) || 0) >= riffLevel(levelId).target;
}

export function recordGameRun({ score, levelId, stopped = false, now = new Date() } = {}) {
  const value = int(score);
  const previousBest = state.game.best;
  const level = levelId ? riffLevel(levelId) : null;
  void now;
  state.game.plays += 1;
  state.game.lastScore = value;
  state.game.totalScore += value;
  if (value > state.game.best) state.game.best = value;
  let levelPassedNow = false;
  if (level && didPassLevel(level.id, value, stopped)) {
    levelPassedNow = !state.game.levels[level.id];
    state.game.levels[level.id] = true;
  }
  // Every hit is worth 1 point and 1 coin. There is no daily run cap.
  const coinsAwarded = addCoins(value);
  save();
  return {
    newBest: value > previousBest,
    previousBest,
    best: state.game.best,
    level: level ? level.id : null,
    levelPassed: level ? Boolean(state.game.levels[level.id]) : false,
    levelPassedNow,
    levelTarget: level ? level.target : 0,
    coinsAwarded,
    coins: state.coins,
    hits: value,
    points: value,
    dailyLimitReached: false,
    stopped
  };
}

// One small optional challenge each day. It never needs a microphone.
export function getDailyChallenge(now = new Date()) {
  const key = dayKey(now);
  const [year, month, day] = key.split('-').map(Number);
  const stamp = Math.floor(Date.UTC(year, month - 1, day) / 86400000);
  const index = ((stamp % DAILY_CHALLENGES.length) + DAILY_CHALLENGES.length) % DAILY_CHALLENGES.length;
  const challenge = DAILY_CHALLENGES[index];
  const done = state.daily.day === key && Boolean(state.daily.doneAt);
  return { ...challenge, day: key, done, coins: DAILY_COINS };
}

export function recordDailyChallenge(now = new Date()) {
  const key = dayKey(now);
  const challenge = getDailyChallenge(now);
  if (state.daily.day === key && state.daily.doneAt) {
    touchToday(now);
    save();
    return { already: true, done: true, coins: 0, challengeCoins: 0, newDay: false, challenge, streak: computeStreak(now) };
  }
  const day = touchToday(now);
  state.daily = { day: key, doneAt: Date.now() };
  const coins = addCoins(DAILY_COINS);
  save();
  return {
    already: false,
    done: true,
    coins: day.coins + coins,
    challengeCoins: coins,
    newDay: day.newDay,
    challenge,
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
  let practised = 0;
  for (let blank = 0; blank < offset; blank += 1) cells.push(null);
  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day, 12, 0, 0, 0);
    const key = dayKey(date);
    const done = Boolean(state.practiceDays[key]);
    if (done) practised += 1;
    let label = key;
    try { label = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'long' }).format(date); } catch { /* keep the key */ }
    cells.push({ day, key, done, today: key === todayKey, future: key > todayKey, label });
  }
  let monthLabel = `${month + 1}/${year}`;
  try { monthLabel = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' }).format(first); } catch { /* keep the short label */ }
  return { year, month, monthLabel, weekdays: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], cells, practised };
}

export function recordShredPress(now = new Date()) {
  void now;
  // Every press is worth 1 coin and 1 point. There is no daily press cap.
  state.shredUses += 1;
  const coins = addCoins(SHRED_COINS);
  save();
  return {
    coins,
    points: SHRED_POINTS,
    uses: state.shredUses,
    shredPoints: state.shredUses * SHRED_POINTS,
    balance: state.coins,
    dailyLimitReached: false
  };
}

export function recordShredUse() {
  return recordShredPress().uses;
}

// ---------------------------------------------------------------------------
// Summary for Home and Me
// ---------------------------------------------------------------------------

export function getExtras(now = new Date()) {
  const streak = computeStreak(now);
  return {
    coins: state.coins,
    coinsEarned: state.coinsEarned,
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
    gameHitCoins: GAME_HIT_COINS,
    gameHitPoints: GAME_HIT_POINTS,
    shredUses: state.shredUses,
    shredPoints: state.shredUses * SHRED_POINTS,
    shredCoins: SHRED_COINS,
    shredPointsPerPress: SHRED_POINTS,
    gameCost: GAME_COST,
    gameSeconds: GAME_SECONDS
  };
}

// ---------------------------------------------------------------------------
// Badges
// ---------------------------------------------------------------------------

function lessonGrade(lesson) {
  return Number(lesson.grade) || 1;
}

function gradeList(grade) {
  return LESSONS.filter((lesson) => lessonGrade(lesson) === grade);
}

export function getBadges() {
  const doneIds = new Set(LESSONS.filter((lesson) => store.isDone(lesson.id)).map((lesson) => lesson.id));
  const lessonsDone = doneIds.size;
  const totalLessons = LESSONS.length;
  const grade1 = gradeList(1);
  const grade2 = gradeList(2);
  const grade3 = gradeList(3);
  const grade4 = gradeList(4);
  const grade5 = gradeList(5);
  const grade6 = gradeList(6);
  const grade7 = gradeList(7);
  const doneIn = (list) => list.filter((lesson) => doneIds.has(lesson.id)).length;
  const uniqueSteps = Object.keys(state.steps).length;
  const uniqueDrills = Object.keys(state.drillsDone).length;
  const uniqueSongs = Object.keys(state.songsDone).length;
  const riffsPassed = RIFF_COURSE.filter((riff) => store.isRiffPassed(riff.id)).length;
  const trainerRounds = store.getChordTrainer().rounds;
  const quizData = store.getChordQuiz();
  const quizRounds = quizData.rounds;
  const quizPerfects = quizData.perfects;
  const fretQuizData = store.getFretQuiz();
  const fretRounds = fretQuizData.rounds;
  const earData = store.getEarTraining();
  const earPerfects = earData.higher.perfects + earData.chord.perfects;
  const tunedStrings = Object.keys(state.tunedStrings).filter((key) => ['1', '2', '3', '4', '5', '6'].includes(key)).length;
  const streak = computeStreak();
  const bestStreak = streak.best;
  const practice = getPracticeSummary();

  const defs = [
    { id: 'first-lesson', name: 'First Noise', how: 'Finish your first lesson.', icon: 'check', current: lessonsDone, target: 1 },
    { id: 'lessons-5', name: 'Getting Loud', how: 'Finish 5 lessons.', icon: 'bolt', current: lessonsDone, target: 5 },
    { id: 'lessons-10', name: 'Ten Times Louder', how: 'Finish 10 lessons.', icon: 'star', current: lessonsDone, target: 10 },
    { id: 'lessons-all', name: 'Course Crusher', how: `Finish all ${totalLessons} lessons.`, icon: 'trophy', current: lessonsDone, target: totalLessons },
    { id: 'riff-player', name: 'Riff Player', how: 'Pass 5 riffs in the Riff Course.', icon: 'bolt', current: riffsPassed, target: 5 },
    { id: 'riff-master', name: 'Riff Master', how: `Pass all ${RIFF_COURSE.length} riffs in the Riff Course.`, icon: 'trophy', current: riffsPassed, target: RIFF_COURSE.length },
    { id: 'chord-switcher', name: 'Chord Switcher', how: `Finish ${TRAINER_BADGE_ROUNDS} Chord Change Trainer rounds.`, icon: 'metro', current: trainerRounds, target: TRAINER_BADGE_ROUNDS },
    { id: 'chord-sharp', name: 'Chord Sharp', how: `Get 10 out of 10 once, or finish ${QUIZ_BADGE_ROUNDS} Chord Quiz rounds.`, icon: 'star', current: quizRounds, target: QUIZ_BADGE_ROUNDS, forceUnlocked: quizPerfects >= 1 },
    { id: 'fretboard-map', name: 'Fretboard Map', how: `Finish ${FRET_BADGE_ROUNDS} Fretboard quizzes.`, icon: 'grid', current: fretRounds, target: FRET_BADGE_ROUNDS },
    { id: 'golden-ears', name: 'Golden Ears', how: 'Get a perfect round in Higher or Lower (12/12) or Hear the Chord (10/10).', icon: 'wave', current: earPerfects, target: 1 },
    { id: 'focused', name: 'Focused', how: `Save ${FOCUSED_BADGE_SESSIONS} Practice Timer sessions.`, icon: 'clock', current: practice.totalSessions, target: FOCUSED_BADGE_SESSIONS },
    { id: 'grade-1', name: 'Grade 1 Rocker', how: `Finish all ${grade1.length} lessons in Grade 1.`, icon: 'star', current: doneIn(grade1), target: grade1.length },
    { id: 'grade-2', name: 'Chord Crusher', how: `Finish all ${grade2.length} lessons in Grade 2.`, icon: 'star', current: doneIn(grade2), target: grade2.length },
    { id: 'grade-3', name: 'Fretboard Wizard', how: `Finish all ${grade3.length} lessons in Grade 3.`, icon: 'trophy', current: doneIn(grade3), target: grade3.length },
    { id: 'grade-4', name: 'Grade 4 Guitarist', how: `Finish all ${grade4.length} lessons in Grade 4.`, icon: 'trophy', current: doneIn(grade4), target: grade4.length },
    { id: 'grade-5', name: 'Grade 5 Guitarist', how: `Finish all ${grade5.length} lessons in Grade 5.`, icon: 'trophy', current: doneIn(grade5), target: grade5.length },
    { id: 'grade-6', name: 'Grade 6 Guitarist', how: `Finish all ${grade6.length} lessons in Grade 6.`, icon: 'trophy', current: doneIn(grade6), target: grade6.length },
    { id: 'grade-7', name: 'Grade 7 Guitarist', how: `Finish all ${grade7.length} lessons in Grade 7.`, icon: 'trophy', current: doneIn(grade7), target: grade7.length },
    { id: 'first-step', name: 'First Step', how: 'Tick off one Mic check step.', icon: 'check', current: uniqueSteps, target: 1 },
    { id: 'steps-20', name: 'Step Machine', how: 'Tick off 20 different Mic check steps.', icon: 'wave', current: uniqueSteps, target: 20 },
    { id: 'first-drill', name: 'Drill Starter', how: 'Hit the goal in a timed practice drill.', icon: 'clock', current: uniqueDrills, target: 1 },
    { id: 'drills-10', name: 'Drill Boss', how: 'Hit the goal in 10 different practice drills.', icon: 'clock', current: uniqueDrills, target: 10 },
    { id: 'first-lane', name: 'First Lane', how: 'Finish a run in the scrolling lane.', icon: 'play', current: state.lanes.total, target: 1 },
    { id: 'first-song-lane', name: 'Song Lane', how: 'Finish a song in the scrolling lane.', icon: 'songs', current: state.lanes.songs, target: 1 },
    { id: 'songs-5', name: 'Five Songs', how: 'Finish 5 different song lanes.', icon: 'songs', current: uniqueSongs, target: 5 },
    { id: 'first-lesson-lane', name: 'Lesson on Rails', how: 'Finish a lesson drill in the scrolling lane.', icon: 'metro', current: state.lanes.lessonDrills, target: 1 },
    { id: 'lane-90', name: 'Lane Sharpshooter', how: 'Score 90% or more on a lane with mic scoring on.', icon: 'bolt', current: state.lanes.perfect, target: 1 },
    { id: 'streak-3', name: 'Flame On', how: 'Practice 3 days in a row.', icon: 'flame', current: bestStreak, target: 3 },
    { id: 'streak-7', name: 'Week of Loud', how: 'Practice 7 days in a row.', icon: 'flame', current: bestStreak, target: 7 },
    { id: 'streak-14', name: 'Two Week Thunder', how: 'Practice 14 days in a row.', icon: 'flame', current: bestStreak, target: 14 },
    { id: 'streak-30', name: 'Thirty Day Storm', how: 'Practice 30 days in a row.', icon: 'flame', current: bestStreak, target: 30 },
    { id: 'tuner-all', name: 'In Tune', how: 'Tune all six strings in the tuner.', icon: 'wave', current: tunedStrings, target: 6 },
    { id: 'sing-clean', name: 'Clean Note', how: 'Sing one clean note in a pitch check.', icon: 'sing', current: state.cleanNotes, target: 1 },
    { id: 'sing-10', name: 'Ten Clean Notes', how: 'Sing 10 clean notes.', icon: 'sing', current: state.cleanNotes, target: 10 },
    { id: 'sing-scream', name: 'Quiet Riot', how: 'Try a quiet fry squeak and log it in Sing.', icon: 'bolt', current: state.screamTried ? 1 : 0, target: 1 },
    { id: 'game-first', name: 'Arcade Rookie', how: 'Play one run of Riff Rush.', icon: 'game', current: state.game.plays, target: 1 },
    { id: 'game-ace', name: 'Riff Rush Ace', how: 'Hit 20 notes in one Riff Rush run.', icon: 'trophy', current: state.game.best, target: 20 },
    { id: 'coins-50', name: 'Coin Collector', how: 'Earn 50 coins in total.', icon: 'coin', current: state.coinsEarned, target: 50 },
    { id: 'shred', name: 'Shred Button', how: 'Press the Shred Button in Me.', icon: 'bolt', current: state.shredUses, target: 1 }
  ];

  return defs.map((def) => {
    const raw = int(def.current);
    const unlocked = Boolean(def.forceUnlocked) || raw >= def.target;
    const current = Math.max(0, Math.min(raw, def.target));
    return {
      ...def,
      current: unlocked ? def.target : current,
      unlocked,
      pct: def.target > 0 ? Math.round((unlocked ? 1 : Math.min(1, raw / def.target)) * 100) : 0
    };
  });
}

// The next locked badge, using the same order as the Badges page.
export function getNextBadge(badges = getBadges()) {
  const locked = badges.filter((badge) => !badge.unlocked);
  return locked.slice().sort((a, b) => (b.pct - a.pct) || (b.current - a.current))[0] || null;
}
