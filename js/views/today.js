// Today page: four small practice steps, daily ticks and a daily practice plan.

import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { showToast } from '../toast.js';
import { playSuccess } from '../sound.js';
import { getThisWeek, recordManualPracticeDay } from '../extras.js';
import { addPracticeSession, formatClock, getPracticeStreak, practiceDateKey, readPracticeLog } from '../practice-timer.js';
import { prepareSongsSearch } from './songs.js';
import { getGoalsSummary } from '../goals.js';
import { GUITAR_TIPS, getTipOfDay } from '../tip-of-day.js';
import { store } from '../store.js';
import { runnerEntryHref } from '../setlist-runner.js';
import { getSongOfDay, shuffleSongOfDay, songOfDayMeta } from '../song-of-the-day.js';
import { getRecentSongs } from '../recent-songs.js';
import { getComeBackSongs } from '../come-back.js';
import { getAllSongNotes, SONG_STATUSES } from '../song-notes.js';
import { SONGS } from '../song-data.js';
import { CHORD_LIBRARY } from '../chord-library.js';
import { chordTip, getChordOfDay, shapeLabel } from '../chord-of-day.js';
import { chartChordNames, chordKnownInList, chordNameForKnown, createKnownChordsMatcher, looseChordName, readActiveKnownChordList, readKnownChordList, readSavedKnownChordList } from '../known-chords-filter.js';
import { chordDiagram } from '../diagrams.js';
import { playChordShape, playChordSlowly, stopSlowChord } from '../chord-preview.js';
import {
  getToday,
  setTodaySongCatalog,
  todayDoneCount,
  todayStepHref,
  toggleTodayStep,
  TODAY_STEP_IDS,
  TODAY_TOTAL
} from '../today.js';
import {
  DAILY_PLAN_LABELS,
  DAILY_PLAN_MINUTES,
  DAILY_PLAN_STEP_IDS,
  DAILY_PLAN_TOTAL,
  dailyPlanDoneCount,
  getDailyPlan,
  shuffleDailyPlan,
  syncDailyPlanSong,
  toggleDailyPlanStep
} from '../daily-plan.js';

setTodaySongCatalog(SONGS);
const SONG_BY_ID = new Map(SONGS.map((song) => [String(song.id), song]));
const STATUS_LABEL = new Map(SONG_STATUSES.map((status) => [status.id, status.label]));
const LOG_PRACTICE_MINUTES = [5, 10, 15, 20, 30];
const PRACTICE_TIMER_KEY = 'loud.practiceTimer.v1';
const KNOWN_MATCHER = createKnownChordsMatcher(SONGS);
const PLAYABLE_SONG_LIMIT = 3;
const PLAYABLE_SHUFFLE_MIN = 6;
let playableShuffleStep = 0;
let playableShuffleDay = '';
let playableKnownSignature = '';

function todayDayNumber(now = new Date()) {
  return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
}

function resetPlayableShuffleForDay(now = new Date()) {
  const day = practiceDateKey(now);
  if (day !== playableShuffleDay) {
    playableShuffleDay = day;
    playableShuffleStep = 0;
  }
}

function playableChordCount(song) {
  return chartChordNames(song).length;
}

function playableTodayState(now = new Date(), avoidSongIds = null) {
  const savedKnown = readSavedKnownChordList();
  const signature = savedKnown.join('\u0001');
  if (signature !== playableKnownSignature) {
    playableKnownSignature = signature;
    playableShuffleStep = 0;
  }
  if (!savedKnown.length) return { state: 'none', savedKnown, songs: [], matches: 0, selected: [], canShuffle: false };
  const playableIds = KNOWN_MATCHER.prepare(savedKnown, { easy: false }).ids;
  const matches = SONGS.filter((song) => playableIds.has(song.id));
  if (!matches.length) return { state: 'zero', savedKnown, songs: [], matches: 0, selected: [], canShuffle: false };
  const avoid = avoidSongIds instanceof Set ? avoidSongIds : new Set(avoidSongIds || []);
  const unblocked = avoid.size ? matches.filter((song) => !avoid.has(String(song.id))) : matches;
  const want = Math.min(PLAYABLE_SONG_LIMIT, matches.length);
  const pool = unblocked.length >= want ? unblocked : matches;
  resetPlayableShuffleForDay(now);
  const total = pool.length;
  const start = (((todayDayNumber(now) + playableShuffleStep) * PLAYABLE_SONG_LIMIT) % total + total) % total;
  const selected = [];
  for (let index = 0; index < Math.min(PLAYABLE_SONG_LIMIT, total); index += 1) {
    selected.push(pool[(start + index) % total]);
  }
  return { state: 'some', savedKnown, songs: pool, matches: matches.length, selected, canShuffle: total >= PLAYABLE_SHUFFLE_MIN };
}

function playableTodayHTML(info) {
  if (info.state === 'none') {
    return `<a class="today-playable-empty" href="#/tools/chords" data-today-playable-empty data-today-playable-chords data-today-playable-state="none"><span>Mark the chords you know on the <strong>Chords page</strong> to see songs you can play right now.</span>${icon('arrowRight')}</a>`;
  }
  if (info.state === 'zero') {
    return `<a class="today-playable-empty" href="#/tools/chords" data-today-playable-empty data-today-playable-chords data-today-playable-state="zero"><span>No songs use only the chords you marked yet. Add a chord or two on the <strong>Chords page</strong>.</span>${icon('arrowRight')}</a>`;
  }
  const rows = info.selected.map((song) => {
    const count = playableChordCount(song);
    const countLabel = `${count} ${count === 1 ? 'chord' : 'chords'}`;
    return `
        <li class="today-playable-item" data-today-playable-item="${esc(song.id)}">
          <a class="today-playable-song" href="#/songs/${encodeURIComponent(song.id)}" data-today-playable-open="${esc(song.id)}" aria-label="${esc(song.title)} by ${esc(song.artist)}, ${countLabel}">
            <span class="today-playable-song-copy">
              <strong class="today-playable-song-title" data-today-playable-name>${esc(song.title)}</strong>
              <span class="today-playable-song-artist" data-today-playable-artist>${esc(song.artist)}</span>
            </span>
            <span class="today-playable-song-meta" data-today-playable-chords="${count}">${countLabel}</span>
            <span class="today-playable-arrow" aria-hidden="true">${icon('arrowRight')}</span>
          </a>
        </li>`;
  }).join('');
  return `
      <section class="sheet today-playable-card" aria-labelledby="today-playable-title" data-today-playable data-today-playable-state="some" data-today-playable-count="${info.matches}" data-today-playable-shown="${info.selected.length}">
        <p class="eyebrow">Chords I know</p>
        <h2 class="today-playable-title" id="today-playable-title" data-today-playable-heading>Songs you can play right now</h2>
        <p class="today-playable-copy" data-today-playable-copy>All of these songs use only the chords you marked as known.</p>
        <ol class="today-playable-list">${rows}
        </ol>
        <div class="today-playable-actions">
          <button type="button" class="btn btn-secondary today-playable-btn today-playable-shuffle" data-today-playable-shuffle aria-label="Show me 3 other songs you can play"${info.canShuffle ? '' : ' disabled aria-disabled="true" title="Need at least 6 matching songs for three others"'}>${icon('reset')} <span>Show me 3 others</span></button>
        </div>
      </section>`;
}

function tipOfDayCardHTML(text) {
  return `
    <section class="sheet today-tip-card" aria-labelledby="today-tip-title" data-today-tip-card>
      <div class="today-tip-head">
        <span class="today-tip-icon" aria-hidden="true">${icon('bolt')}</span>
        <p class="eyebrow today-tip-eyebrow" id="today-tip-title">Tip of the Day</p>
      </div>
      <p class="today-tip-text" data-today-tip-text aria-live="polite" aria-atomic="true">${esc(text)}</p>
      <div class="today-tip-foot">
        <button type="button" class="btn btn-secondary today-tip-btn" data-today-tip-next aria-label="Show another guitar tip">${icon('reset')} <span>Another tip</span></button>
      </div>
    </section>`;
}

function recentSongsForToday() {
  const notes = getAllSongNotes();
  const out = [];
  const seen = new Set();
  for (const item of getRecentSongs()) {
    const id = String(item && item.id || '');
    if (!id || seen.has(id)) continue;
    const song = SONG_BY_ID.get(id);
    if (!song) continue;
    seen.add(id);
    out.push({
      id: song.id,
      title: song.title,
      artist: song.artist,
      status: notes[song.id] && STATUS_LABEL.has(notes[song.id].status) ? notes[song.id].status : ''
    });
    if (out.length >= 3) break;
  }
  return out;
}

function recentSongsCardHTML(items) {
  if (!items.length) return '';
  return `
    <section class="sheet today-recent-card" aria-labelledby="today-recent-title" data-today-recent>
      <h2 class="today-recent-title" id="today-recent-title">Jump back in</h2>
      <ol class="today-recent-list">
        ${items.map((item) => {
          const label = STATUS_LABEL.get(item.status) || '';
          return `
          <li data-today-recent-item="${esc(item.id)}">
            <a class="today-recent-link" href="#/songs/${encodeURIComponent(item.id)}" data-today-recent-song="${esc(item.id)}">
              <span class="today-recent-copy">
                <strong>${esc(item.title)}</strong>
                <small>${esc(item.artist)}</small>
              </span>
              ${label ? `<span class="today-recent-status" data-today-recent-status="${esc(item.status)}">${esc(label)}</span>` : ''}
              <span class="today-recent-arrow" aria-hidden="true">${icon('arrowRight')}</span>
            </a>
          </li>`;
        }).join('')}
      </ol>
    </section>`;
}

function comeBackCardHTML(items) {
  const body = items.length
    ? `<ol class="today-recent-list today-comeback-list">
        ${items.map((item) => `
          <li data-today-comeback-item="${esc(item.id)}">
            <a class="today-recent-link today-comeback-link" href="#/songs/${encodeURIComponent(item.id)}" data-today-comeback-song="${esc(item.id)}">
              <span class="today-recent-copy">
                <strong>${esc(item.title)}</strong>
                <small>${esc(item.artist)}</small>
              </span>
              <span class="today-recent-arrow" aria-hidden="true">${icon('arrowRight')}</span>
            </a>
          </li>`).join('')}
      </ol>`
    : `<p class="today-comeback-empty" data-today-comeback-empty>Play a few songs and i will bring them back here.</p>`;
  return `
    <section class="sheet today-recent-card today-comeback-card" aria-labelledby="today-comeback-title" data-today-comeback data-today-comeback-state="${items.length ? 'songs' : 'empty'}">
      <h2 class="today-recent-title" id="today-comeback-title">Come back to these</h2>
      ${body}
    </section>`;
}

function dateLabel(now = new Date()) {
  try {
    return new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(now);
  } catch {
    return '';
  }
}

function stepInfo(state, id) {
  const plan = state.plan;
  if (id === 'tune') {
    return {
      title: 'Tune up',
      icon: 'wave',
      sentence: 'Tune all six strings so your guitar sounds right.',
      detail: 'Tools · Tuner',
      action: 'Open tuner',
      href: todayStepHref(state, id)
    };
  }
  if (id === 'warmup') {
    const pair = plan.pair;
    return {
      title: 'Warm up',
      icon: 'metro',
      sentence: `Change between ${pair.a} and ${pair.b} on the click for 60 seconds.`,
      detail: pair.source === 'learned'
        ? 'Suggested pair from your chord marks · Chord Change Trainer'
        : 'Starter pair · Chord Change Trainer',
      action: 'Open trainer',
      href: todayStepHref(state, id)
    };
  }
  if (id === 'learn') {
    const learn = plan.learn;
    if (learn.type === 'riff') {
      return {
        title: 'Learn',
        icon: 'learn',
        sentence: `Try Riff ${learn.number}: ${learn.title}.`,
        detail: learn.detail || 'Next unpassed riff · Riff Course',
        action: 'Open riff',
        href: todayStepHref(state, id)
      };
    }
    return {
      title: 'Learn',
      icon: 'learn',
      sentence: `Do Lesson ${learn.number}: ${learn.title}.`,
      detail: learn.detail || 'Next lesson',
      action: 'Open lesson',
      href: todayStepHref(state, id)
    };
  }
  const song = plan.song;
  return {
    title: 'Play',
    icon: 'songs',
    sentence: song.artist ? `Play "${song.title}" by ${song.artist}.` : `Play "${song.title}".`,
    detail: `Picked because it is ${song.reason}.`,
    action: 'Open song',
    href: todayStepHref(state, id)
  };
}

function dailyPlanPick(state, id) {
  const items = state.items;
  if (id === 'warmup') return 'Guided hand warm-up';
  if (id === 'changes') return `${items.changes.a} → ${items.changes.b}`;
  if (id === 'learn') return items.learn.number ? `Lesson ${items.learn.number}: ${items.learn.title}` : items.learn.title;
  if (id === 'play') return items.play.artist ? `"${items.play.title}" by ${items.play.artist}` : `"${items.play.title}"`;
  return '';
}

function dailyPlanHref(state, id) {
  const item = state.items[id];
  return item && item.href ? item.href : '#/today';
}

function weeklyPracticeMinutes(now = new Date()) {
  const weekKeys = new Set(getThisWeek(now).map((day) => day.key));
  return readPracticeLog().reduce((total, entry) => (
    weekKeys.has(entry.date) ? total + entry.minutes : total
  ), 0);
}

function practiceWeekText(minutes) {
  return minutes > 0 ? `${minutes} min this week` : 'No minutes logged yet this week';
}

function dailyPlanWeekHTML(minutes) {
  return `<p class="daily-plan-week" data-daily-plan-week>${esc(practiceWeekText(minutes))}</p>`;
}

function dailyPlanCardHTML(state, now = new Date()) {
  const count = dailyPlanDoneCount(state);
  const percent = Math.round((count / DAILY_PLAN_TOTAL) * 100);
  const allDone = count === DAILY_PLAN_TOTAL;
  const weekMinutes = weeklyPracticeMinutes(now);
  return `
    <div class="daily-plan-head">
      <div>
        <p class="eyebrow">Daily Practice Plan</p>
        <h2 id="today-daily-plan-title">About 10 minutes</h2>
      </div>
      <span class="tag tag-yellow" data-daily-plan-count>${count} of ${DAILY_PLAN_TOTAL} done</span>
    </div>
    <div class="progress daily-plan-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${DAILY_PLAN_TOTAL}" aria-valuenow="${count}" aria-label="Daily Practice Plan progress" data-daily-plan-progress><span style="width:${percent}%" data-daily-plan-progress-fill></span></div>
    <ul class="daily-plan-list">
      ${DAILY_PLAN_STEP_IDS.map((id) => {
        const done = Boolean(state.ticks[id]);
        return `
        <li class="daily-plan-row${done ? ' is-done' : ''}" data-daily-plan-step="${id}">
          <label class="daily-plan-check" for="daily-plan-${id}">
            <input class="daily-plan-check-input" type="checkbox" id="daily-plan-${id}" data-daily-plan-check="${id}" aria-label="Mark ${esc(DAILY_PLAN_LABELS[id])} done"${done ? ' checked' : ''}>
          </label>
          <div class="daily-plan-copy">
            <div class="daily-plan-row-top">
              <strong>${esc(DAILY_PLAN_LABELS[id])}</strong>
              <span class="daily-plan-time">${DAILY_PLAN_MINUTES[id]} min</span>
            </div>
            <p class="daily-plan-pick" data-daily-plan-pick="${id}">${id === 'warmup' ? `<a class="daily-plan-pick-link" href="${esc(dailyPlanHref(state, id))}" data-daily-plan-warmup-link>${esc(dailyPlanPick(state, id))}</a>` : esc(dailyPlanPick(state, id))}</p>
          </div>
          <a class="daily-plan-open" href="${esc(dailyPlanHref(state, id))}" data-daily-plan-open="${id}" aria-label="Open ${esc(DAILY_PLAN_LABELS[id])}">Open ${icon('arrowRight')}</a>
        </li>`;
      }).join('')}
    </ul>
    <div class="daily-plan-week-row">
      ${dailyPlanWeekHTML(weekMinutes)}
      <button type="button" class="daily-plan-log-btn" data-log-practice-open aria-expanded="false" aria-controls="daily-plan-log-panel">${icon('clock')} <span>Log practice</span></button>
    </div>
    <div class="daily-plan-log-panel" id="daily-plan-log-panel" data-log-practice-panel hidden>
      <p class="log-practice-title" id="daily-plan-log-title">How many minutes?</p>
      <p class="log-practice-note">Pick your minutes, then tap Done.</p>
      <div class="log-practice-picks" role="group" aria-labelledby="daily-plan-log-title">
        ${LOG_PRACTICE_MINUTES.map((minutes) => `
          <button type="button" class="log-minute" data-log-practice-min="${minutes}" aria-pressed="false" aria-label="${minutes} minutes">
            <strong>${minutes}</strong><span>min</span>
          </button>`).join('')}
      </div>
      <div class="log-practice-actions">
        <button type="button" class="btn btn-primary log-practice-done" data-log-practice-done disabled aria-disabled="true">Done</button>
        <button type="button" class="btn btn-ghost log-practice-cancel" data-log-practice-cancel>Cancel</button>
      </div>
    </div>
    <div class="daily-plan-foot">
      <p class="daily-plan-complete" data-daily-plan-complete role="status"${allDone ? '' : ' hidden'}>${icon('check')} <span>Plan complete.</span></p>
      <button type="button" class="daily-plan-shuffle" data-daily-plan-shuffle>${icon('reset')} Shuffle plan</button>
    </div>`;
}

function lastSevenDayKeys(now = new Date()) {
  const keys = [];
  const base = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0);
  for (let i = 0; i < 7; i += 1) {
    keys.push(practiceDateKey(new Date(base.getFullYear(), base.getMonth(), base.getDate() - i, 12, 0, 0, 0)));
  }
  return keys;
}

function getTodayWeekSummary(now = new Date()) {
  const entries = readPracticeLog();
  const daysInWindow = new Set(lastSevenDayKeys(now));
  const activeDays = new Set();
  let minutes = 0;
  entries.forEach((entry) => {
    if (!daysInWindow.has(entry.date)) return;
    minutes += entry.minutes;
    activeDays.add(entry.date);
  });
  return { minutes, days: activeDays.size, hasEntries: entries.length > 0 };
}

function getMonthPracticeSummary(now = new Date()) {
  const todayKey = practiceDateKey(now);
  const monthPrefix = todayKey.slice(0, 7);
  const days = new Set();
  let minutes = 0;
  readPracticeLog().forEach((entry) => {
    if (!entry.date.startsWith(monthPrefix) || entry.date > todayKey) return;
    minutes += entry.minutes;
    days.add(entry.date);
  });
  return { minutes, days: days.size };
}

function practiceMonthText(days) {
  return `${days} ${days === 1 ? 'day' : 'days'} practiced this month`;
}

function bestDayOfWeek(days) {
  let best = null;
  days.forEach((day) => {
    if (day.minutes > 0 && (!best || day.minutes >= best.minutes)) best = day;
  });
  return best;
}

function dayNumberFromKey(key) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(key || ''));
  if (!match) return 0;
  return Math.floor(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])) / 86400000);
}

// One chord the player knows but has not played for a few days, from saved song practice.
function chordGapSuggestion(now = new Date()) {
  const known = readActiveKnownChordList();
  if (!known.length) return null;
  const todayKey = practiceDateKey(now);
  const todayNumber = dayNumberFromKey(todayKey);
  const lastKeyByChord = new Map();
  const practice = store.getSongPractice();
  const practiceSongs = practice && practice.songs && typeof practice.songs === 'object' ? practice.songs : {};
  const chordsBySong = new Map();
  for (const [songId, sections] of Object.entries(practiceSongs)) {
    if (!sections || typeof sections !== 'object') continue;
    const song = SONG_BY_ID.get(String(songId));
    if (!song) continue;
    if (!chordsBySong.has(song.id)) {
      chordsBySong.set(song.id, new Set((chartChordNames(song) || []).map(looseChordName).filter(Boolean)));
    }
    const chords = chordsBySong.get(song.id);
    if (!chords.size) continue;
    for (const stamp of Object.values(sections)) {
      const ms = Number(stamp);
      if (!Number.isFinite(ms) || ms < 946684800000) continue;
      const key = practiceDateKey(new Date(ms));
      if (key > todayKey) continue;
      chords.forEach((loose) => {
        if (!lastKeyByChord.has(loose) || lastKeyByChord.get(loose) < key) lastKeyByChord.set(loose, key);
      });
    }
  }
  let fallbackKey = '';
  readPracticeLog().forEach((entry) => {
    if (entry.date <= todayKey && entry.date > fallbackKey) fallbackKey = entry.date;
  });
  const seen = new Set();
  let best = null;
  for (const raw of known) {
    const name = chordNameForKnown(raw) || String(raw || '').trim();
    const loose = looseChordName(name);
    if (!name || !loose || seen.has(loose)) continue;
    seen.add(loose);
    const key = lastKeyByChord.get(loose) || fallbackKey;
    const days = key ? Math.max(0, todayNumber - dayNumberFromKey(key)) : null;
    const rank = days === null ? 9999 : days;
    if (!best || rank > best.rank) best = { name, days, rank };
  }
  if (!best || (best.days !== null && best.days < 2)) return null;
  const text = best.days === null
    ? `You have not played ${best.name} yet.`
    : `You have not played ${best.name} in ${best.days} ${best.days === 1 ? 'day' : 'days'}.`;
  return {
    text,
    linkText: `Try the ${best.name} songs.`,
    href: `#/songs?chord=${encodeURIComponent(best.name)}`,
    target: 'chord'
  };
}

function getPracticeWeekSuggestion(now, summary, streak) {
  if (!summary.hasEntries) {
    return { text: 'No practice recorded yet.', linkText: 'Start a practice session.', href: '#/practice-timer', target: 'practice' };
  }
  if (streak.current >= 3) {
    const dayWord = streak.current === 1 ? 'day' : 'days';
    return { text: `You practiced ${streak.current} ${dayWord} in a row. Keep the streak.`, linkText: 'Try a warm-up.', href: '#/warmups', target: 'warmup' };
  }
  const chord = chordGapSuggestion(now);
  if (chord) return chord;
  const todayKey = practiceDateKey(now);
  const practicedToday = readPracticeLog().some((entry) => entry.date === todayKey && entry.minutes > 0);
  if (!practicedToday) {
    const weekWord = summary.minutes === 1 ? 'minute' : 'minutes';
    return {
      text: summary.minutes > 0 ? `You practiced ${summary.minutes} ${weekWord} this week.` : 'No minutes logged yet this week.',
      linkText: 'Start a practice session.',
      href: '#/practice-timer',
      target: 'practice'
    };
  }
  const best = bestDayOfWeek(lastSevenDaysData(now));
  if (best) {
    const minuteWord = best.minutes === 1 ? 'minute' : 'minutes';
    return {
      text: `Your best day this week is ${best.weekdayLong} with ${best.minutes} ${minuteWord}.`,
      linkText: 'Try a warm-up.',
      href: '#/warmups',
      target: 'warmup'
    };
  }
  return { text: 'Add a session today to build your week.', linkText: 'Start a practice session.', href: '#/practice-timer', target: 'practice' };
}

function weekLinesHTML(summary, now = new Date()) {
  const streak = getPracticeStreak(now);
  const month = getMonthPracticeSummary(now);
  const best = bestDayOfWeek(lastSevenDaysData(now));
  const minWord = summary.minutes === 1 ? 'minute' : 'minutes';
  const streakWord = streak.current === 1 ? 'day' : 'days';
  const monthWord = month.minutes === 1 ? 'minute' : 'minutes';
  const bestText = best
    ? `${best.weekdayLong}, ${best.minutes} ${best.minutes === 1 ? 'minute' : 'minutes'}`
    : 'None yet';
  return `
    <p class="today-week-line" data-practice-week-total-line><span class="today-week-line-label">This week's total:</span> <strong data-practice-week-total>${summary.minutes} ${minWord}</strong></p>
    <p class="today-week-line" data-practice-week-best-line><span class="today-week-line-label">Best day this week:</span> <strong data-practice-week-best>${esc(bestText)}</strong></p>
    <p class="today-week-line" data-practice-week-streak-line><span class="today-week-line-label">Days in a row:</span> <strong data-practice-week-streak>${streak.current} ${streakWord}</strong></p>
    <p class="today-week-line today-month-line" data-practice-week-month-line><span class="today-week-line-label">Month to date:</span> <strong data-practice-week-month>${month.minutes} ${monthWord}</strong><span class="today-month-days"> · <span data-today-month-line data-today-month-days="${month.days}">${esc(practiceMonthText(month.days))}</span></span></p>`;
}

function todayWeekCardHTML(summary, now = new Date()) {
  const streak = getPracticeStreak(now);
  const suggestion = getPracticeWeekSuggestion(now, summary, streak);
  const empty = !summary.hasEntries;
  return `
    <div class="today-week-head">
      <div>
        <p class="eyebrow">Practice summary</p>
        <h2 id="today-week-title">This week</h2>
      </div>
      <span class="today-week-tag">Last 7 days</span>
    </div>
    <div class="today-week-bars" data-practice-week-chart role="group" aria-label="Practice minutes for the last 7 days">
      ${todayWeekBarsHTML(now)}
    </div>
    <div class="today-week-empty" data-practice-week-empty${empty ? '' : ' hidden'}>
      <p class="today-week-empty-line" data-practice-week-empty-line>No practice recorded yet. <a class="today-week-action" href="#/practice-timer" data-practice-week-start>Start a practice session</a></p>
    </div>
    <div class="today-week-summary" data-practice-week-summary${empty ? ' hidden' : ''}>
      ${weekLinesHTML(summary, now)}
      <p class="today-week-suggestion" data-practice-week-suggestion>
        <span class="today-week-suggestion-text" data-practice-week-suggestion-text>${esc(suggestion.text)}</span>
        <a class="today-week-action today-week-suggestion-link" href="${esc(suggestion.href)}" data-practice-week-suggestion-link data-practice-week-suggestion-target="${esc(suggestion.target || '')}">${esc(suggestion.linkText)}</a>
      </p>
    </div>
    <p class="today-week-history-line"><a class="today-week-action" href="#/practice-history" data-today-history-link>Practice history ${icon('arrowRight')}</a></p>`;
}

function readSavedTimerState() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(PRACTICE_TIMER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const status = parsed.status === 'running' || parsed.status === 'paused' ? parsed.status : '';
    if (!status) return null;
    const elapsedMs = Math.max(0, Number(parsed.elapsedMs) || 0);
    const startedAt = Math.max(0, Number(parsed.startedAt) || 0);
    if (status === 'running' && startedAt > 0) return { status, elapsedMs, startedAt };
    return { status: 'paused', elapsedMs, startedAt: 0 };
  } catch {
    return null;
  }
}

function writeSavedTimerState(state) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.setItem(PRACTICE_TIMER_KEY, JSON.stringify({
      version: 1,
      status: state.status,
      elapsedMs: Math.max(0, Math.round(Number(state.elapsedMs) || 0)),
      startedAt: Math.max(0, Math.round(Number(state.startedAt) || 0)),
      updatedAt: Date.now()
    }));
    return true;
  } catch {
    return false;
  }
}

function clearSavedTimerState() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) window.localStorage.removeItem(PRACTICE_TIMER_KEY);
  } catch {
    // Keep the timer usable when storage is blocked.
  }
}

function lastSevenDaysData(now = new Date()) {
  const keys = lastSevenDayKeys(now).slice().reverse();
  const totals = new Map();
  readPracticeLog().forEach((entry) => {
    totals.set(entry.date, (totals.get(entry.date) || 0) + entry.minutes);
  });
  const todayKey = practiceDateKey(now);
  return keys.map((key) => {
    const [year, month, day] = key.split('-').map(Number);
    const date = new Date(year, (month || 1) - 1, day || 1, 12, 0, 0, 0);
    let weekday = '';
    let weekdayLong = '';
    try {
      weekday = new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date);
      weekdayLong = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(date);
    } catch {
      weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()] || '';
      weekdayLong = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][date.getDay()] || '';
    }
    return {
      key,
      day: day || 0,
      minutes: totals.get(key) || 0,
      isToday: key === todayKey,
      weekday: weekday || key,
      weekdayLong: weekdayLong || weekday || key
    };
  });
}

function todayWeekBarsHTML(now = new Date()) {
  const days = lastSevenDaysData(now);
  const maxMinutes = Math.max(1, ...days.map((day) => day.minutes));
  return days.map((day) => {
    const height = day.minutes > 0 ? Math.max(6, Math.round((day.minutes / maxMinutes) * 44)) : 2;
    const minuteWord = day.minutes === 1 ? 'minute' : 'minutes';
    const label = `${day.isToday ? 'Today, ' : ''}${day.weekday}, ${day.key}: ${day.minutes} ${minuteWord}`;
    return `
      <div class="today-week-bar${day.isToday ? ' is-today' : ''}${day.minutes === 0 ? ' is-zero' : ''}" data-practice-week-bar="${day.key}" data-practice-week-minutes="${day.minutes}" data-practice-week-today="${day.isToday ? 'true' : 'false'}" data-practice-week-day-name="${esc(day.weekday)}" role="img" aria-label="${esc(label)}">
        <span class="today-week-bar-value" data-practice-week-value>${day.minutes}</span>
        <span class="today-week-bar-track" aria-hidden="true"><span class="today-week-bar-fill" style="height:${height}px"></span></span>
        <span class="today-week-bar-day" data-practice-week-day>${esc(day.weekday)}</span>
      </div>`;
  }).join('');
}

function practiceTimerCardHTML() {
  return `
    <div class="today-timer-head">
      <div>
        <p class="eyebrow">Time played</p>
        <h2 id="today-timer-title">Practice timer</h2>
        <p class="today-timer-lede">Start when you pick up the guitar. Stop when you finish.</p>
      </div>
      <span class="today-timer-phase" data-today-timer-phase>Ready</span>
    </div>
    <div class="today-timer-display-wrap">
      <span class="today-timer-display-label" data-today-timer-label>Practice time</span>
      <strong class="today-timer-display" data-today-timer-display role="timer" aria-live="off" aria-label="0 minutes and 0 seconds">00:00</strong>
    </div>
    <div class="today-timer-main">
      <button type="button" class="btn btn-primary today-timer-btn today-timer-start" data-today-timer-start aria-label="Start practice">Start practice</button>
    </div>
    <div class="today-timer-secondary" data-today-timer-secondary hidden>
      <button type="button" class="btn btn-secondary today-timer-btn today-timer-pause" data-today-timer-pause hidden disabled aria-disabled="true">Pause</button>
      <button type="button" class="today-timer-discard" data-today-timer-discard hidden>Discard</button>
    </div>
    <p class="today-timer-status" data-today-timer-status role="status" aria-live="polite">Ready when you are.</p>`;
}

const RIFF_LIB_BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));
const RIFF_PICK_STEP = 37;

function riffSectionFor(song) {
  const wants = ['Chorus 1', 'Chorus', 'Verse 1', 'Verse'];
  const all = Array.isArray(song.sections) ? song.sections : [];
  const candidates = [];
  for (const name of wants) {
    const sec = all.find((item) => item.name === name);
    if (sec) candidates.push(sec);
  }
  if (!candidates.length) {
    for (const sec of all) if (/^(verse|chorus)\b/i.test(sec.name)) candidates.push(sec);
  }
  let best = null;
  for (const sec of candidates) {
    const bars = Array.isArray(sec.bars) ? sec.bars : [];
    if (!bars.length || bars.length > 8) continue;
    const seq = [];
    let ok = true;
    for (const bar of bars) {
      for (const raw of (bar || [])) {
        const name = String(raw || '').trim();
        const lib = RIFF_LIB_BY_NAME.get(name);
        if (!lib || !Array.isArray(lib.shapes) || !lib.shapes.length) { ok = false; break; }
        if (seq[seq.length - 1] !== name) seq.push(name);
      }
      if (!ok) break;
    }
    if (!ok || seq.length < 2 || seq.length > 8) continue;
    if (!best || bars.length < best.bars || (bars.length === best.bars && seq.length < best.chips.length)) {
      best = { sectionName: sec.name, bars: bars.length, chips: seq };
    }
  }
  return best;
}

function buildRiffPool() {
  const pool = [];
  for (const song of SONGS) {
    const level = Number(song && song.difficulty && song.difficulty.level) || 0;
    if (level < 1 || level > 2) continue;
    const easy = song && song.easyVersion && Array.isArray(song.easyVersion.chords) ? song.easyVersion.chords : [];
    if (!easy.length) continue;
    if (!(song.tuning && song.tuning.name === 'Standard')) continue;
    const riff = riffSectionFor(song);
    if (!riff) continue;
    pool.push({ song, sectionName: riff.sectionName, chips: riff.chips });
  }
  pool.sort((a, b) => a.song.id.localeCompare(b.song.id));
  return pool;
}

const RIFF_POOL = buildRiffPool();

function riffDateKey(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function riffDayNumber(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
}

function riffPositiveMod(value, base) {
  return ((value % base) + base) % base;
}

// The daily pick depends only on the date, so it needs no storage.
function pickRiffOfDay(now = new Date(), offset = 0) {
  if (!RIFF_POOL.length) return null;
  const day = riffDayNumber(now);
  const base = riffPositiveMod(day * RIFF_PICK_STEP + 11, RIFF_POOL.length);
  const index = riffPositiveMod(base + Math.round(Number(offset) || 0), RIFF_POOL.length);
  const entry = RIFF_POOL[index];
  return { day: riffDateKey(now), song: entry.song, sectionName: entry.sectionName, chips: entry.chips };
}

function riffOfDayCardHTML(riff) {
  if (!riff || !riff.song) return '';
  const savedShapes = store.getChordShapes();
  const chips = riff.chips.map((name) => {
    const lib = RIFF_LIB_BY_NAME.get(name);
    if (!lib) return '';
    const href = `#/tools/chords/${encodeURIComponent(lib.id)}`;
    const saved = Boolean(savedShapes && (savedShapes[name] || savedShapes[lib.name]));
    const aria = `Open ${name} chord${saved ? ', your shape saved' : ''}`;
    const dot = saved
      ? `<span class="song-know-shape-dot riff-shape-dot" data-riff-shape="${esc(name)}" role="img" aria-label="Your shape saved" title="Your shape saved"></span>`
      : '';
    return `<a class="song-know-chip riff-chip" href="${href}" data-riff-chord="${esc(name)}" data-chord-page="${esc(lib.id)}" aria-label="${esc(aria)}"><span>${esc(name)}</span>${dot}</a>`;
  }).join('');
  return `
    <div class="riff-head">
      <p class="eyebrow">Riff of the day</p>
      <h2 class="riff-song-title" id="today-riff-title" data-riff-song-title>${esc(riff.song.title)}</h2>
      <p class="riff-artist" data-riff-artist>${esc(riff.song.artist)}</p>
    </div>
    <p class="riff-section-label" data-riff-section-label>${esc(riff.sectionName)}</p>
    <div class="riff-chips" data-riff-chips>${chips}</div>
    <div class="riff-actions">
      <a class="btn btn-primary riff-open" href="#/songs/${encodeURIComponent(riff.song.id)}" data-riff-open>Open the song ${icon('arrowRight')}</a>
      <button type="button" class="btn btn-secondary riff-another" data-riff-another>${icon('reset')} <span>Another one</span></button>
    </div>`;
}

function chordOfDayCardHTML(cotd) {
  if (!cotd || !cotd.chord || !cotd.shape) return '';
  const { chord, shape, song } = cotd;
  const known = chordKnownInList(chord, readKnownChordList());
  const line = song
    ? `Used in <a class="cotd-song-link" href="#/songs/${encodeURIComponent(song.id)}" data-cotd-song-link>${esc(song.title)}</a> by ${esc(song.artist)}.`
    : esc(chordTip(shape));
  return `
    <div class="cotd-main">
      <div class="cotd-copy">
        <p class="eyebrow">Chord of the Day</p>
        <h2 class="cotd-title" id="today-cotd-title" data-cotd-title>${esc(chord.name)}</h2>
        <p class="cotd-meta" data-cotd-meta>${esc(chord.full)} · <b>${esc(shapeLabel(shape))}</b></p>
        <div class="cotd-actions">
          <button type="button" class="btn btn-secondary cotd-hear" data-cotd-hear aria-label="Hear ${esc(chord.name)} chord">${icon('play')} Hear it</button>
          <button type="button" class="btn btn-secondary cotd-slow" data-cotd-slow aria-pressed="false" aria-label="Play ${esc(chord.name)} slowly, one note at a time from the lowest string to the highest">${icon('play')} <span data-slow-label>Play it slowly</span></button>
          <button type="button" class="btn btn-secondary cotd-know${known ? ' is-known' : ''}" data-cotd-know data-cotd-known="${known ? 'true' : 'false'}" aria-pressed="${known ? 'true' : 'false'}" aria-label="${known ? `${esc(chord.name)} is in Chords I know. Tap to remove it.` : `I know this one: add ${esc(chord.name)} to Chords I know.`}">${known ? `${icon('check')} <span>Known</span>` : '<span>I know this one</span>'}</button>
        </div>
      </div>
      <div class="cotd-diagram" data-cotd-diagram>${chordDiagram(shape.diagram)}</div>
    </div>
    <p class="cotd-line" data-cotd-line>${line}</p>`;
}

function songOfDayCardHTML(song, poolCount) {
  if (!song) return '';
  const meta = songOfDayMeta(song);
  const poolLine = poolCount > 1
    ? `${poolCount} songs in today's pool. Shuffle picks another one for today.`
    : "One song in today's pool.";
  return `
    <div class="sotd-head">
      <p class="eyebrow">Song of the Day</p>
      <h2 class="sotd-title" id="today-sotd-title" data-sotd-title>${esc(meta.title)}</h2>
      <p class="sotd-artist" data-sotd-artist>${esc(meta.artist)}</p>
    </div>
    <div class="sotd-facts">
      <div class="sotd-fact"><span>Difficulty</span><strong data-sotd-diff>${esc(meta.difficulty)}</strong></div>
      <div class="sotd-fact"><span>Key</span><strong data-sotd-key>${esc(meta.key)}</strong></div>
      <div class="sotd-fact"><span>Capo</span><strong data-sotd-capo>${esc(meta.capo)}</strong></div>
      <div class="sotd-fact"><span>Tuning</span><strong data-sotd-tuning>${esc(meta.tuning)}</strong></div>
    </div>
    <p class="sotd-reason" data-sotd-reason>${esc(meta.reason)}</p>
    <div class="sotd-actions">
      <a class="btn btn-primary sotd-open" href="#/songs/${encodeURIComponent(song.id)}" data-sotd-open>Open song ${icon('arrowRight')}</a>
      <button type="button" class="btn btn-secondary sotd-shuffle" data-sotd-shuffle>${icon('reset')} Shuffle</button>
    </div>
    <p class="sotd-pool" data-sotd-pool>${esc(poolLine)}</p>`;
}

function summaryCopy(count) {
  if (count >= TODAY_TOTAL) {
    return {
      eyebrow: 'All done',
      title: 'You did all four!',
      line: "Today's practice is complete. Great job."
    };
  }
  if (count === 0) {
    return {
      eyebrow: "Let's start",
      title: 'Start with one small step.',
      line: 'Do any step first. Tap Done when it is finished.'
    };
  }
  return {
    eyebrow: 'You are going',
    title: `${count} of ${TODAY_TOTAL} done.`,
    line: 'Keep going. One small step at a time.'
  };
}

function celebrateCopy() {
  return {
    title: `All ${TODAY_TOTAL} done!`,
    line: 'You finished all four steps. Great job.'
  };
}

function setlistChordCount(song) {
  const list = Array.isArray(song && song.chords) ? song.chords : [];
  return new Set(list.map((chord) => (typeof chord === 'string' ? chord : chord && chord.name)).filter(Boolean)).size;
}

function todaySetlistBodyHTML(items, index) {
  const count = items.length;
  const song = count ? items[((Number(index) || 0) % count + count) % count] : null;
  if (!song) {
    return `<div class="today-setlist-empty-wrap" data-today-setlist-empty>
      <p class="today-setlist-empty">Your setlist is empty. Add songs from the Songs page.</p>
      <div class="today-setlist-actions">
        <a class="btn btn-secondary today-setlist-btn" href="#/songs" data-today-setlist-add-songs>Add songs</a>
        <a class="today-setlist-open" href="#/setlist" data-today-setlist-open>My setlist</a>
        <a class="today-setlist-open" href="${runnerEntryHref()}" data-today-setlist-practice>Practice setlist</a>
      </div>
    </div>`;
  }
  const chordCount = setlistChordCount(song);
  const meta = `${esc(song.artist)}${chordCount ? ` · ${chordCount} ${chordCount === 1 ? 'chord' : 'chords'}` : ''}`;
  return `<div class="today-setlist-song">
      <p class="today-setlist-kicker" data-today-setlist-kicker>Next song</p>
      <a class="today-setlist-title" href="#/songs/${encodeURIComponent(song.id)}" data-today-setlist-song-link="${esc(song.id)}">${esc(song.title)}</a>
      <p class="today-setlist-meta" data-today-setlist-meta>${meta}</p>
    </div>
    <div class="today-setlist-actions">
      <button type="button" class="btn btn-primary today-setlist-next-btn" data-today-setlist-next${count <= 1 ? ' disabled aria-disabled="true" title="Only one song in your setlist"' : ''}><span>Next song</span>${icon('arrowRight')}</button>
      <a class="today-setlist-open" href="#/setlist" data-today-setlist-open>My setlist</a>
      <a class="today-setlist-open" href="${runnerEntryHref()}" data-today-setlist-practice>Practice setlist</a>
    </div>`;
}

function todaySetlistCardHTML(items, index) {
  const count = items.length;
  const safeIndex = count ? ((Number(index) || 0) % count + count) % count : 0;
  const song = count ? items[safeIndex] : null;
  const label = song ? `${safeIndex + 1} of ${count}` : '';
  return `<section class="sheet today-setlist-next-card" aria-labelledby="today-setlist-next-title" data-today-setlist-card data-today-setlist-state="${song ? 'saved' : 'empty'}" data-today-setlist-count="${count}" data-today-setlist-position="${song ? safeIndex + 1 : 0}" data-today-setlist-song="${song ? esc(song.id) : ''}">
    <div class="today-setlist-head">
      <div>
        <p class="eyebrow">My setlist</p>
        <h2 id="today-setlist-next-title">Setlist</h2>
      </div>
      <span class="tag tag-ghost today-setlist-pos" data-today-setlist-pos${song ? '' : ' hidden'}>${esc(label)}</span>
    </div>
    <div class="today-setlist-body" data-today-setlist-body aria-live="polite">${todaySetlistBodyHTML(items, safeIndex)}</div>
  </section>`;
}

export function renderToday(view) {
  const now = new Date();
  let tipOffset = 0;
  let state = getToday(now);
  let doneCount = todayDoneCount(state);
  if (doneCount === TODAY_TOTAL) recordManualPracticeDay(now);
  let dailyPlan = getDailyPlan(now);
  const setlist = store.getSetlist();
  const setlistCount = setlist.songs.length;
  const setlistNextItems = setlist.songs.map((id) => SONG_BY_ID.get(String(id))).filter(Boolean);
  const goalsSummary = getGoalsSummary();
  const date = dateLabel(now);
  const yesterday = state.yesterday;
  const sotd = getSongOfDay(now);
  const cotd = getChordOfDay(now);
  let riffOffset = 0;
  let riff = pickRiffOfDay(now);
  const recentSongs = recentSongsForToday();
  const comeBackSongs = getComeBackSongs(3);
  const todayWeek = getTodayWeekSummary(now);
  const avoidSongIds = new Set();
  const avoidSong = (id) => { if (id) avoidSongIds.add(String(id)); };
  avoidSong(sotd && sotd.song && sotd.song.id);
  avoidSong(state && state.plan && state.plan.song && state.plan.song.id);
  avoidSong(dailyPlan && dailyPlan.items && dailyPlan.items.play && dailyPlan.items.play.id);
  avoidSong(cotd && cotd.song && cotd.song.id);
  avoidSong(riff && riff.song && riff.song.id);
  avoidSong(setlistNextItems[0] && setlistNextItems[0].id);
  recentSongs.forEach((item) => avoidSong(item.id));
  comeBackSongs.forEach((item) => avoidSong(item.id));
  const playableCard = playableTodayState(now, avoidSongIds);
  const steps = TODAY_STEP_IDS.map((id, index) => ({
    id,
    index,
    ...stepInfo(state, id),
    done: Boolean(state.done[id])
  }));

  const yesterdayHTML = yesterday
    ? `<p class="today-yesterday" data-today-yesterday>${icon('check')} You finished ${yesterday.done} of ${TODAY_TOTAL} yesterday.</p>`
    : '';

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow" data-today-top-tag>${doneCount === TODAY_TOTAL ? 'All done' : `${doneCount} of ${TODAY_TOTAL} done`}</span>`)}
    <header class="page-head today-page-head">
      <p class="eyebrow">Today · ${esc(date)}</p>
      <h1 class="page-title">Today's practice</h1>
      <p class="page-lede">Four small steps. Tap Done when you finish each one. No microphone needed.</p>
    </header>

    <section class="sheet today-practice-timer" aria-labelledby="today-timer-title" data-today-timer data-today-timer-state="idle">
      ${practiceTimerCardHTML(now)}
    </section>

    <nav class="today-shortcut-row" aria-label="Quick shortcuts" data-today-shortcuts>
      <a class="today-shortcut-chip" href="#/tools/metronome" data-today-metronome-link aria-label="Open the metronome on the Tools page">${icon('metro')}<span>Metronome</span></a>
    </nav>

    <section class="sheet today-search-card" aria-label="Search songs" data-today-search-card>
      <form class="today-search-form" role="search" aria-label="Search songs" data-today-search-form>
        <span class="today-search-icon" aria-hidden="true">${icon('songs')}</span>
        <input id="today-song-search" class="today-search-input" type="search" inputmode="search" autocomplete="off" spellcheck="false" placeholder="Search songs or bands" aria-label="Search song, band or artist" data-today-search>
        <button type="submit" class="today-search-btn" data-today-search-submit>Search</button>
      </form>
    </section>

    ${tipOfDayCardHTML(getTipOfDay(now, tipOffset))}

    <section class="sheet today-summary-card" aria-labelledby="today-summary-title">
      <div class="today-summary-body">
        <div class="ring today-ring" style="--p:0%" data-today-ring role="img" aria-label="0 of ${TODAY_TOTAL} steps done">
          <div class="ring-inner"><strong data-today-ring-count>0/${TODAY_TOTAL}</strong><span>done</span></div>
        </div>
        <div class="today-summary-copy">
          <p class="eyebrow" data-today-summary-eyebrow></p>
          <h2 id="today-summary-title" data-today-summary-title></h2>
          <p class="today-summary-line" data-today-summary-line></p>
        </div>
      </div>
      <div class="progress today-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${TODAY_TOTAL}" aria-valuenow="0" aria-label="Today's practice progress" data-today-progress><span style="width:0%" data-today-progress-fill></span></div>
      ${yesterdayHTML}
      <div class="today-celebrate" data-today-celebrate role="status" aria-live="polite" hidden>
        <span class="today-celebrate-icon" aria-hidden="true">${icon('trophy')}</span>
        <div class="today-celebrate-copy">
          <strong data-today-celebrate-title></strong>
          <p data-today-celebrate-line></p>
        </div>
      </div>
    </section>

    <section class="sheet daily-plan-card" aria-labelledby="today-daily-plan-title" data-daily-plan-card>
      ${dailyPlanCardHTML(dailyPlan, now)}
    </section>

    <section class="sheet today-week-card" aria-labelledby="today-week-title" data-today-week data-today-week-total-minutes="${todayWeek.minutes}" data-today-week-total-days="${todayWeek.days}" data-today-week-empty="${todayWeek.hasEntries ? 'false' : 'true'}">
      ${todayWeekCardHTML(todayWeek, now)}
    </section>

    <div class="today-playable-slot" data-today-playable-slot aria-live="polite">
      ${playableTodayHTML(playableCard)}
    </div>

    ${todaySetlistCardHTML(setlistNextItems, 0)}

    <section class="sheet today-cotd-card" aria-labelledby="today-cotd-title" data-cotd-card>
      ${chordOfDayCardHTML(cotd)}
    </section>

    <section class="sheet today-sotd-card" aria-labelledby="today-sotd-title" data-sotd-card>
      ${songOfDayCardHTML(sotd.song, sotd.pool.length)}
    </section>

    ${riff ? `<section class="sheet today-riff-card" aria-labelledby="today-riff-title" data-riff-card data-riff-day="${esc(riff.day)}" data-riff-song="${esc(riff.song.id)}" data-riff-section="${esc(riff.sectionName)}">
      ${riffOfDayCardHTML(riff)}
    </section>` : ''}

    ${recentSongsCardHTML(recentSongs)}

    ${comeBackCardHTML(comeBackSongs)}

    <section class="today-steps-section" aria-labelledby="today-steps-title">
      <div class="section-head">
        <h2 id="today-steps-title">Your four steps</h2>
        <span class="section-meta" data-today-steps-meta></span>
      </div>
      <ol class="today-step-list">
        ${steps.map((step) => `
          <li class="today-step-card${step.done ? ' is-done' : ''}" data-today-step="${step.id}">
            <div class="today-step-head">
              <span class="today-step-num" aria-hidden="true" data-today-step-num>${step.done ? icon('check') : step.index + 1}</span>
              <div class="today-step-copy">
                <p class="eyebrow">Step ${step.index + 1}</p>
                <h3>${esc(step.title)}</h3>
              </div>
            </div>
            <p class="today-step-line">${esc(step.sentence)}</p>
            <p class="today-step-detail">${esc(step.detail)}</p>
            <div class="today-step-actions">
              <a class="btn btn-primary today-open-btn" href="${esc(step.href)}" data-today-open="${step.id}">${esc(step.action)} ${icon('arrowRight')}</a>
              <button type="button" class="today-tick-btn${step.done ? ' is-done' : ''}" data-today-tick="${step.id}" aria-pressed="${step.done ? 'true' : 'false'}">
                <span class="today-tick-box" aria-hidden="true" data-today-tick-icon>${step.done ? icon('check') : ''}</span>
                <span>Done</span>
              </button>
            </div>
          </li>`).join('')}
      </ol>
    </section>

    <a class="sheet today-finder-card today-warmups-card" href="#/warmups" data-today-warmups-link>
      <span class="today-finder-icon" aria-hidden="true">${icon('heart')}</span>
      <span class="today-finder-copy">
        <strong>Finger Warm-Ups</strong>
        <small>One guided warm-up for small hands: 5 steps, 30 seconds each, with a countdown and no sound.</small>
      </span>
      <span class="today-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="sheet today-finder-card today-barre-card" href="#/barre-help" data-today-barre-help-link>
      <span class="today-finder-icon" aria-hidden="true">${icon('heart')}</span>
      <span class="today-finder-copy">
        <strong>Barre Chord Helper</strong>
        <small>F, Bm, Bb, F#m and C#m one at a time. Small-hand tips, ring check and easy shapes.</small>
      </span>
      <span class="today-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="sheet today-finder-card today-barre-strength-card" href="#/learn/barre-strength" data-today-barre-strength-link>
      <span class="today-finder-icon" aria-hidden="true">${icon('clock')}</span>
      <span class="today-finder-copy">
        <strong>Barre Chord Strength</strong>
        <small>Three short hand holds with a 20-second timer. Build strength for a barre chord.</small>
      </span>
      <span class="today-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="sheet today-finder-card today-notes-card" href="#/learn/notes" data-today-notes-link>
      <span class="today-finder-icon" aria-hidden="true">${icon('grid')}</span>
      <span class="today-finder-copy">
        <strong>Fretboard Note Map</strong>
        <small>Find the notes on the neck. Start on frets 1 to 5 and tap any spot.</small>
      </span>
      <span class="today-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="sheet today-finder-card today-strum-trainer-card" href="#/learn/strum" data-today-strum-trainer-link>
      <span class="today-finder-icon" aria-hidden="true">${icon('pick')}</span>
      <span class="today-finder-copy">
        <strong>Strum Pattern Trainer</strong>
        <small>Four patterns from easy to rock. Watch each arrow light on the beat with a steady click and count-in.</small>
      </span>
      <span class="today-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="sheet today-finder-card today-fingerpick-trainer-card" href="#/learn/fingerpick" data-today-fingerpick-trainer-link>
      <span class="today-finder-icon" aria-hidden="true">${icon('pick')}</span>
      <span class="today-finder-copy">
        <strong>Fingerpicking Pattern Trainer</strong>
        <small>Three patterns from easy to Travis style. Watch each finger step light on the beat with a steady click and count-in.</small>
      </span>
      <span class="today-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="sheet today-finder-card today-finger-independence-card" href="#/learn/finger-independence" data-today-finger-independence-link>
      <span class="today-finder-icon" aria-hidden="true">${icon('pick')}</span>
      <span class="today-finder-copy">
        <strong>Finger independence</strong>
        <small>Three short drills for the fretting hand. Watch each finger light on a slow click from 40 to 80 BPM.</small>
      </span>
      <span class="today-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="sheet today-finder-card today-find-chord-card" href="#/learn/find-chord" data-today-find-chord-link>
      <span class="today-finder-icon" aria-hidden="true">${icon('grid')}</span>
      <span class="today-finder-copy">
        <strong>Find a Chord by Shape</strong>
        <small>Tap where your fingers go. See the chord name, a small diagram and the closest shapes that fit.</small>
      </span>
      <span class="today-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="sheet today-finder-card today-find-progression-card" href="#/learn/find-progression" data-today-find-progression-link>
      <span class="today-finder-icon" aria-hidden="true">${icon('pick')}</span>
      <span class="today-finder-copy">
        <strong>Find songs by progression</strong>
        <small>Pick up to 4 chords in order. See library songs that use that run anywhere in their chart.</small>
      </span>
      <span class="today-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="sheet today-finder-card today-scales-card" href="#/learn/scales" data-today-scales-link data-today-scale-trainer-link>
      <span class="today-finder-icon" aria-hidden="true">${icon('grid')}</span>
      <span class="today-finder-copy">
        <strong>Scale Trainer</strong>
        <small>Three scales in A on the neck. Tap a lit note to see its name, then play up and down with a steady click.</small>
      </span>
      <span class="today-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="sheet today-finder-card today-gear-check-card" href="#/learn/gear-check" data-today-gear-check-link>
      <span class="today-finder-icon" aria-hidden="true">${icon('check')}</span>
      <span class="today-finder-copy">
        <strong>Guitar check-up</strong>
        <small>It buzzes, will not stay in tune or feels hard to press? Try simple steps at home and know when to ask a shop.</small>
      </span>
      <span class="today-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="sheet today-finder-card today-progressions-card" href="#/learn/progressions" data-today-progression-trainer-link>
      <span class="today-finder-icon" aria-hidden="true">${icon('metro')}</span>
      <span class="today-finder-copy">
        <strong>Chord Progression Trainer</strong>
        <small>Practice Em and C, G D Em C, 12-bar blues in A and more with a steady click and a count-in.</small>
      </span>
      <span class="today-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="sheet today-finder-card" href="#/songs-i-can-play" data-today-finder-link>
      <span class="today-finder-icon" aria-hidden="true">${icon('songs')}</span>
      <span class="today-finder-copy">
        <strong>Songs I can play now</strong>
        <small>Pick the chords you know. See songs you can play.</small>
      </span>
      <span class="today-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="sheet today-finder-card today-setlist-card" href="#/setlist" data-today-setlist-link>
      <span class="today-finder-icon" aria-hidden="true">${icon('pick')}</span>
      <span class="today-finder-copy">
        <strong>${esc(setlist.name)}</strong>
        <small>${setlistCount ? `${setlistCount} ${setlistCount === 1 ? 'song' : 'songs'} in your setlist. Pick the order and start.` : 'Build a set for your next practice or gig.'}</small>
      </span>
      <span class="today-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="sheet today-finder-card today-goals-card" href="#/goals" data-today-goals-link>
      <span class="today-finder-icon" aria-hidden="true">${icon('star')}</span>
      <span class="today-finder-copy">
        <strong>My goals</strong>
        <small>${esc(goalsSummary.line)}</small>
      </span>
      <span class="today-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="sheet today-finder-card today-rhythm-card" href="#/rhythm-tap" data-today-rhythm-link>
      <span class="today-finder-icon" aria-hidden="true">${icon('metro')}</span>
      <span class="today-finder-copy">
        <strong>Rhythm Tap</strong>
        <small>Tap a strumming pattern for 8 bars. A drum bar counts you in.</small>
      </span>
      <span class="today-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="sheet today-finder-card today-quiz-card" href="#/chord-quiz" data-today-quiz-link data-today-chord-quiz>
      <span class="today-finder-icon" aria-hidden="true">${icon('star')}</span>
      <span class="today-finder-copy">
        <strong>Chord quiz</strong>
        <small>Name the chord or find its shape. 10 quick questions. No microphone needed.</small>
      </span>
      <span class="today-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

`;

  const searchForm = view.querySelector('[data-today-search-form]');
  const searchInput = view.querySelector('[data-today-search]');
  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const query = searchInput.value.trim();
      if (!query) {
        searchInput.focus();
        return;
      }
      prepareSongsSearch(query);
      window.location.hash = '#/songs';
    });
  }

  const setlistCardEl = view.querySelector('[data-today-setlist-card]');
  let setlistNextIndex = 0;
  function paintSetlistCard() {
    if (!setlistCardEl) return;
    const count = setlistNextItems.length;
    const safeIndex = count ? ((setlistNextIndex % count) + count) % count : 0;
    const song = count ? setlistNextItems[safeIndex] : null;
    const posEl = setlistCardEl.querySelector('[data-today-setlist-pos]');
    const bodyEl = setlistCardEl.querySelector('[data-today-setlist-body]');
    setlistCardEl.dataset.todaySetlistState = song ? 'saved' : 'empty';
    setlistCardEl.dataset.todaySetlistCount = String(count);
    setlistCardEl.dataset.todaySetlistPosition = String(song ? safeIndex + 1 : 0);
    setlistCardEl.dataset.todaySetlistSong = song ? song.id : '';
    if (posEl) {
      posEl.textContent = song ? `${safeIndex + 1} of ${count}` : '';
      posEl.hidden = !song;
    }
    if (bodyEl) bodyEl.innerHTML = todaySetlistBodyHTML(setlistNextItems, safeIndex);
  }
  function onSetlistCardClick(event) {
    const nextBtn = event.target.closest('[data-today-setlist-next]');
    if (!nextBtn || nextBtn.disabled || setlistNextItems.length <= 1) return;
    setlistNextIndex = (setlistNextIndex + 1) % setlistNextItems.length;
    paintSetlistCard();
    const freshNext = setlistCardEl ? setlistCardEl.querySelector('[data-today-setlist-next]') : null;
    if (freshNext && !freshNext.disabled) freshNext.focus();
  }
  if (setlistCardEl) {
    setlistCardEl.addEventListener('click', onSetlistCardClick);
    paintSetlistCard();
  }

  const playableSlotEl = view.querySelector('[data-today-playable-slot]');
  function paintPlayableCard() {
    if (!playableSlotEl) return null;
    const info = playableTodayState(now, avoidSongIds);
    playableSlotEl.innerHTML = playableTodayHTML(info);
    return info;
  }
  if (playableSlotEl) {
    playableSlotEl.addEventListener('click', (event) => {
      const shuffleBtn = event.target.closest('[data-today-playable-shuffle]');
      if (!shuffleBtn || shuffleBtn.disabled) return;
      const info = playableTodayState(now, avoidSongIds);
      if (info.state !== 'some' || !info.canShuffle) return;
      playableShuffleStep += 1;
      paintPlayableCard();
      const nextShuffle = playableSlotEl.querySelector('[data-today-playable-shuffle]');
      if (nextShuffle && !nextShuffle.disabled) nextShuffle.focus();
    });
  }
  const onPlayableKnownChange = () => {
    playableShuffleStep = 0;
    if (view.isConnected) paintPlayableCard();
  };
  const onPlayableStorage = (event) => {
    if (event.key === 'loud.knownChords.v1' || event.key === null) onPlayableKnownChange();
  };
  window.addEventListener('loud:known-chords', onPlayableKnownChange);
  window.addEventListener('storage', onPlayableStorage);

  const tipNextBtn = view.querySelector('[data-today-tip-next]');
  const tipTextEl = view.querySelector('[data-today-tip-text]');
  if (tipNextBtn && tipTextEl) {
    tipNextBtn.addEventListener('click', () => {
      tipOffset = (tipOffset + 1) % GUITAR_TIPS.length;
      tipTextEl.textContent = getTipOfDay(now, tipOffset);
    });
  }

  const ring = view.querySelector('[data-today-ring]');
  const ringCount = view.querySelector('[data-today-ring-count]');
  const progress = view.querySelector('[data-today-progress]');
  const fill = view.querySelector('[data-today-progress-fill]');
  const eyebrow = view.querySelector('[data-today-summary-eyebrow]');
  const summaryTitle = view.querySelector('[data-today-summary-title]');
  const summaryLine = view.querySelector('[data-today-summary-line]');
  const stepsMeta = view.querySelector('[data-today-steps-meta]');
  const topTag = view.querySelector('[data-today-top-tag]');
  const celebrate = view.querySelector('[data-today-celebrate]');
  const celebrateTitle = view.querySelector('[data-today-celebrate-title]');
  const celebrateLine = view.querySelector('[data-today-celebrate-line]');
  const tickButtons = new Map(Array.from(view.querySelectorAll('[data-today-tick]')).map((button) => [button.dataset.todayTick, button]));
  const planCard = view.querySelector('[data-daily-plan-card]');
  const planCount = planCard ? planCard.querySelector('[data-daily-plan-count]') : null;
  const planProgress = planCard ? planCard.querySelector('[data-daily-plan-progress]') : null;
  const planFill = planCard ? planCard.querySelector('[data-daily-plan-progress-fill]') : null;
  const planComplete = planCard ? planCard.querySelector('[data-daily-plan-complete]') : null;
  const planShuffle = planCard ? planCard.querySelector('[data-daily-plan-shuffle]') : null;
  const planChecks = planCard
    ? Array.from(planCard.querySelectorAll('[data-daily-plan-check]'))
    : [];
  const planWeekEl = planCard ? planCard.querySelector('[data-daily-plan-week]') : null;
  const logOpenBtn = planCard ? planCard.querySelector('[data-log-practice-open]') : null;
  const logPanel = planCard ? planCard.querySelector('[data-log-practice-panel]') : null;
  const logMinButtons = logPanel ? Array.from(logPanel.querySelectorAll('[data-log-practice-min]')) : [];
  const logDoneBtn = logPanel ? logPanel.querySelector('[data-log-practice-done]') : null;
  const logCancelBtn = logPanel ? logPanel.querySelector('[data-log-practice-cancel]') : null;
  let logMinutes = 0;
  const cotdCard = view.querySelector('[data-cotd-card]');
  const cotdHear = cotdCard ? cotdCard.querySelector('[data-cotd-hear]') : null;
  const cotdSlow = cotdCard ? cotdCard.querySelector('[data-cotd-slow]') : null;
  function paintCotdSlow(playing) {
    if (!cotdSlow || !cotd || !cotd.chord) return;
    cotdSlow.classList.toggle('is-playing', playing);
    cotdSlow.setAttribute('aria-pressed', playing ? 'true' : 'false');
    cotdSlow.setAttribute('aria-label', playing
      ? `Stop playing ${cotd.chord.name} slowly`
      : `Play ${cotd.chord.name} slowly, one note at a time from the lowest string to the highest`);
    const label = cotdSlow.querySelector('[data-slow-label]');
    if (label) label.textContent = playing ? 'Stop' : 'Play it slowly';
  }
  function onCotdSlow() {
    if (!cotd || !cotd.shape || !cotdSlow) return;
    if (cotdSlow.classList.contains('is-playing')) {
      stopSlowChord();
      paintCotdSlow(false);
      return;
    }
    const played = playChordSlowly(cotd.shape.diagram, {
      onDone: () => paintCotdSlow(false)
    });
    paintCotdSlow(played);
  }
  if (cotdCard && cotdHear && cotd.shape) {
    cotdHear.addEventListener('click', () => {
      stopSlowChord();
      const played = playChordShape(cotd.shape.diagram);
      if (!played) {
        showToast(store.getSoundOn()
          ? 'This phone could not play the sound. Read the diagram instead.'
          : 'Sound is off. Turn it on in Me to hear chords.');
      }
    });
  }
  if (cotdCard && cotdSlow && cotd.shape) {
    cotdSlow.addEventListener('click', onCotdSlow);
  }
  const cotdKnow = cotdCard ? cotdCard.querySelector('[data-cotd-know]') : null;
  function paintCotdKnow(known) {
    if (!cotdKnow || !cotd || !cotd.chord) return;
    const chord = cotd.chord;
    cotdKnow.classList.toggle('is-known', known);
    cotdKnow.classList.toggle('is-on', known);
    cotdKnow.dataset.cotdKnown = known ? 'true' : 'false';
    cotdKnow.setAttribute('aria-pressed', known ? 'true' : 'false');
    cotdKnow.setAttribute('aria-label', known
      ? `${chord.name} is in Chords I know. Tap to remove it.`
      : `I know this one: add ${chord.name} to Chords I know.`);
    cotdKnow.innerHTML = known ? `${icon('check')} <span>Known</span>` : '<span>I know this one</span>';
  }
  if (cotdCard && cotdKnow && cotd && cotd.chord) {
    cotdKnow.addEventListener('click', () => {
      const chord = cotd.chord;
      let storedRaw = null;
      try {
        const raw = window.localStorage.getItem('loud.knownChords.v1');
        if (raw !== null) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) storedRaw = parsed;
          else if (parsed && Array.isArray(parsed.chords)) storedRaw = parsed.chords;
        }
      } catch {
        storedRaw = null;
      }
      const stored = storedRaw === null
        ? []
        : storedRaw.filter((entry) => typeof entry === 'string' && entry.trim()).map((entry) => entry.trim());
      const current = stored.length ? stored : readKnownChordList();
      const known = chordKnownInList(chord, current);
      const next = known
        ? current.filter((entry) => !chordKnownInList(chord, [entry]))
        : [...stored, chord.id];
      const saved = store.setKnownChords(next);
      paintCotdKnow(!known);
      if (!saved) {
        showToast('This browser did not let the app save that chord.', 'info');
      } else {
        showToast(known ? `${chord.name} removed from Chords I know.` : `${chord.name} added to Chords I know.`, 'ok');
      }
    });
  }
  const sotdCard = view.querySelector('[data-sotd-card]');
  if (sotdCard) {
    sotdCard.addEventListener('click', (event) => {
      const shuffleBtn = event.target.closest('[data-sotd-shuffle]');
      if (!shuffleBtn) return;
      const next = shuffleSongOfDay(new Date());
      dailyPlan = syncDailyPlanSong(next.song, new Date());
      paintDailyPlan();
      sotdCard.innerHTML = songOfDayCardHTML(next.song, next.pool.length);
      const nextShuffle = sotdCard.querySelector('[data-sotd-shuffle]');
      if (nextShuffle) nextShuffle.focus();
    });
  }

  const riffCard = view.querySelector('[data-riff-card]');
  if (riffCard) {
    riffCard.addEventListener('click', (event) => {
      const anotherBtn = event.target.closest('[data-riff-another]');
      if (!anotherBtn) return;
      riffOffset += 1;
      riff = pickRiffOfDay(new Date(), riffOffset);
      if (!riff) return;
      riffCard.dataset.riffDay = riff.day;
      riffCard.dataset.riffSong = riff.song.id;
      riffCard.dataset.riffSection = riff.sectionName;
      riffCard.innerHTML = riffOfDayCardHTML(riff);
      const nextAnother = riffCard.querySelector('[data-riff-another]');
      if (nextAnother) nextAnother.focus();
    });
  }

  function paint() {
    const count = todayDoneCount(state);
    const percent = Math.round((count / TODAY_TOTAL) * 100);
    const allDone = count === TODAY_TOTAL;
    const copy = summaryCopy(count);

    if (ring) {
      ring.style.setProperty('--p', `${percent}%`);
      ring.setAttribute('aria-label', `${count} of ${TODAY_TOTAL} steps done`);
    }
    if (ringCount) ringCount.textContent = `${count}/${TODAY_TOTAL}`;
    if (progress) progress.setAttribute('aria-valuenow', String(count));
    if (fill) fill.style.width = `${percent}%`;
    if (eyebrow) eyebrow.textContent = copy.eyebrow;
    if (summaryTitle) summaryTitle.textContent = copy.title;
    if (summaryLine) summaryLine.textContent = copy.line;
    if (stepsMeta) stepsMeta.textContent = `${count} of ${TODAY_TOTAL} done`;
    if (topTag) topTag.textContent = allDone ? 'All done' : `${count} of ${TODAY_TOTAL} done`;

    if (celebrate) {
      celebrate.hidden = !allDone;
      if (allDone) {
        const hello = celebrateCopy();
        if (celebrateTitle) celebrateTitle.textContent = hello.title;
        if (celebrateLine) celebrateLine.textContent = hello.line;
      }
    }

    steps.forEach((step) => {
      const done = Boolean(state.done[step.id]);
      const card = view.querySelector(`[data-today-step="${step.id}"]`);
      const num = card ? card.querySelector('[data-today-step-num]') : null;
      const button = tickButtons.get(step.id);
      if (card) card.classList.toggle('is-done', done);
      if (num) num.innerHTML = done ? icon('check') : String(step.index + 1);
      if (button) {
        button.classList.toggle('is-done', done);
        button.setAttribute('aria-pressed', done ? 'true' : 'false');
        button.setAttribute('aria-label', done ? `Mark ${step.title} as not done` : `Mark ${step.title} as done`);
        const tickIcon = button.querySelector('[data-today-tick-icon]');
        if (tickIcon) tickIcon.innerHTML = done ? icon('check') : '';
      }
    });
  }

  function paintDailyPlan() {
    if (!planCard) return;
    const count = dailyPlanDoneCount(dailyPlan);
    const percent = Math.round((count / DAILY_PLAN_TOTAL) * 100);
    if (planCount) planCount.textContent = `${count} of ${DAILY_PLAN_TOTAL} done`;
    if (planProgress) planProgress.setAttribute('aria-valuenow', String(count));
    if (planFill) planFill.style.width = `${percent}%`;
    if (planComplete) planComplete.hidden = count !== DAILY_PLAN_TOTAL;
    planChecks.forEach((checkbox) => {
      const id = checkbox.dataset.dailyPlanCheck;
      const done = Boolean(dailyPlan.ticks[id]);
      checkbox.checked = done;
      const row = checkbox.closest('[data-daily-plan-step]');
      if (row) row.classList.toggle('is-done', done);
    });
    DAILY_PLAN_STEP_IDS.forEach((id) => {
      const pick = planCard.querySelector(`[data-daily-plan-pick="${id}"]`);
      if (pick && id === 'warmup') {
        let warmupLink = pick.querySelector('[data-daily-plan-warmup-link]');
        if (!warmupLink) {
          warmupLink = document.createElement('a');
          warmupLink.className = 'daily-plan-pick-link';
          warmupLink.dataset.dailyPlanWarmupLink = '';
          pick.replaceChildren(warmupLink);
        }
        warmupLink.textContent = dailyPlanPick(dailyPlan, id);
        warmupLink.setAttribute('href', dailyPlanHref(dailyPlan, id));
      } else if (pick) {
        pick.textContent = dailyPlanPick(dailyPlan, id);
      }
      const link = planCard.querySelector(`[data-daily-plan-open="${id}"]`);
      if (link) link.setAttribute('href', dailyPlanHref(dailyPlan, id));
    });
  }

  planChecks.forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
      const before = dailyPlanDoneCount(dailyPlan);
      dailyPlan = toggleDailyPlanStep(checkbox.dataset.dailyPlanCheck, new Date());
      const after = dailyPlanDoneCount(dailyPlan);
      paintDailyPlan();
      if (after === DAILY_PLAN_TOTAL && before < DAILY_PLAN_TOTAL) {
        showToast('Daily Practice Plan complete!', 'ok');
        playSuccess();
      }
    });
  });

  if (planShuffle) {
    planShuffle.addEventListener('click', () => {
      dailyPlan = shuffleDailyPlan(new Date());
      paintDailyPlan();
    });
  }

  function paintLogPanel() {
    logMinButtons.forEach((button) => {
      const on = Number(button.dataset.logPracticeMin) === logMinutes;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (logDoneBtn) {
      const empty = logMinutes < 1;
      logDoneBtn.disabled = empty;
      logDoneBtn.setAttribute('aria-disabled', empty ? 'true' : 'false');
    }
  }

  function openLogPanel() {
    if (!logPanel) return;
    logMinutes = 0;
    logPanel.hidden = false;
    if (logOpenBtn) {
      logOpenBtn.setAttribute('aria-expanded', 'true');
      logOpenBtn.classList.add('is-open');
    }
    paintLogPanel();
  }

  function closeLogPanel() {
    logMinutes = 0;
    if (logPanel) logPanel.hidden = true;
    if (logOpenBtn) {
      logOpenBtn.setAttribute('aria-expanded', 'false');
      logOpenBtn.classList.remove('is-open');
    }
    paintLogPanel();
  }

  if (logOpenBtn && logPanel) {
    logOpenBtn.addEventListener('click', () => {
      if (logPanel.hidden) openLogPanel();
      else closeLogPanel();
    });
  }

  logMinButtons.forEach((button) => {
    button.addEventListener('click', () => {
      logMinutes = Number(button.dataset.logPracticeMin) || 0;
      paintLogPanel();
    });
  });

  if (logDoneBtn && logPanel) {
    logDoneBtn.addEventListener('click', () => {
      if (logMinutes < 1) return;
      const minutes = logMinutes;
      const practiceNow = new Date();
      const result = addPracticeSession(minutes, practiceNow);
      if (!result.saved) {
        showToast('Could not save this practice session.', 'info');
        return;
      }
      recordManualPracticeDay(practiceNow);
      paintTodayWeek();
      paintPracticeWeek(practiceNow);
      closeLogPanel();
      showToast(`Saved ${minutes} ${minutes === 1 ? 'minute' : 'minutes'} of practice.`, 'ok');
      playSuccess();
    });
  }

  if (logCancelBtn) logCancelBtn.addEventListener('click', closeLogPanel);

  const timerCardEl = view.querySelector('[data-today-timer]');
  const timerDisplayEl = timerCardEl ? timerCardEl.querySelector('[data-today-timer-display]') : null;
  const timerLabelEl = timerCardEl ? timerCardEl.querySelector('[data-today-timer-label]') : null;
  const timerStatusEl = timerCardEl ? timerCardEl.querySelector('[data-today-timer-status]') : null;
  const timerPhaseEl = timerCardEl ? timerCardEl.querySelector('[data-today-timer-phase]') : null;
  const timerStartBtn = timerCardEl ? timerCardEl.querySelector('[data-today-timer-start]') : null;
  const timerPauseBtn = timerCardEl ? timerCardEl.querySelector('[data-today-timer-pause]') : null;
  const timerDiscardBtn = timerCardEl ? timerCardEl.querySelector('[data-today-timer-discard]') : null;
  const timerSecondaryEl = timerCardEl ? timerCardEl.querySelector('[data-today-timer-secondary]') : null;
  let timerActive = false;
  let timerRunning = false;
  let timerElapsedMs = 0;
  let timerRunStartedAt = 0;
  let timerIntervalId = 0;

  function timerTotalMs(nowMs = Date.now()) {
    return timerElapsedMs + (timerRunning ? Math.max(0, nowMs - timerRunStartedAt) : 0);
  }

  function stopTimerTicker() {
    if (timerIntervalId) {
      window.clearInterval(timerIntervalId);
      timerIntervalId = 0;
    }
  }

  function startTimerTicker() {
    stopTimerTicker();
    timerIntervalId = window.setInterval(tickTodayTimer, 250);
  }

  function setTimerStatus(text) {
    if (timerStatusEl) timerStatusEl.textContent = text;
  }

  function paintTodayTimer(total = timerActive ? timerTotalMs() : 0) {
    const paused = timerActive && !timerRunning;
    const shown = timerActive ? Math.max(0, total) : 0;
    if (timerDisplayEl) {
      const text = formatClock(shown);
      if (timerDisplayEl.textContent !== text) timerDisplayEl.textContent = text;
      const seconds = Math.floor(shown / 1000);
      timerDisplayEl.setAttribute('aria-label', `${Math.floor(seconds / 60)} minutes and ${seconds % 60} seconds`);
    }
    if (timerLabelEl) timerLabelEl.textContent = paused ? 'Paused' : 'Practice time';
    const phase = !timerActive ? 'idle' : timerRunning ? 'running' : 'paused';
    if (timerPhaseEl) timerPhaseEl.textContent = phase === 'idle' ? 'Ready' : phase === 'running' ? 'Running' : 'Paused';
    if (timerCardEl) {
      timerCardEl.dataset.todayTimerState = phase;
      timerCardEl.dataset.todayTimerElapsedMs = String(Math.round(shown));
      timerCardEl.classList.toggle('is-running', phase === 'running');
      timerCardEl.classList.toggle('is-paused', phase === 'paused');
    }
    if (timerStartBtn) {
      timerStartBtn.textContent = timerActive ? 'Stop' : 'Start practice';
      timerStartBtn.setAttribute('aria-label', timerActive ? 'Stop practice' : 'Start practice');
      timerStartBtn.classList.toggle('today-timer-stop', timerActive);
      timerStartBtn.classList.toggle('today-timer-start', !timerActive);
    }
    if (timerSecondaryEl) timerSecondaryEl.hidden = !timerActive;
    if (timerPauseBtn) {
      timerPauseBtn.hidden = !timerActive;
      timerPauseBtn.disabled = !timerActive;
      timerPauseBtn.setAttribute('aria-disabled', !timerActive ? 'true' : 'false');
      timerPauseBtn.textContent = paused ? 'Resume' : 'Pause';
      timerPauseBtn.setAttribute('aria-label', paused ? 'Resume practice' : 'Pause practice');
    }
    if (timerDiscardBtn) timerDiscardBtn.hidden = !timerActive;
  }

  function finishTodayTimer() {
    if (!timerActive) return;
    const nowMs = Date.now();
    const total = timerTotalMs(nowMs);
    const minutes = Math.floor(total / 60000);
    stopTimerTicker();
    if (minutes < 1) {
      timerActive = false;
      timerRunning = false;
      timerElapsedMs = 0;
      timerRunStartedAt = 0;
      clearSavedTimerState();
      setTimerStatus('Under 1 minute. Nothing saved.');
      paintTodayTimer(0);
      return;
    }
    const now = new Date(nowMs);
    const result = addPracticeSession(minutes, now);
    if (!result.saved) {
      timerRunning = false;
      timerRunStartedAt = 0;
      timerElapsedMs = total;
      timerActive = true;
      writeSavedTimerState({ status: 'paused', elapsedMs: total, startedAt: 0 });
      setTimerStatus('Could not save this session. Try Stop again.');
      paintTodayTimer(total);
      return;
    }
    timerActive = false;
    timerRunning = false;
    timerElapsedMs = 0;
    timerRunStartedAt = 0;
    clearSavedTimerState();
    paintTodayWeek();
    paintPracticeWeek(now);
    const minuteLabel = `${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`;
    setTimerStatus(`Saved ${minuteLabel}.`);
    showToast(`Saved ${minuteLabel} of practice.`, 'ok');
    paintTodayTimer(0);
  }

  function tickTodayTimer() {
    if (!timerActive || !timerRunning) return;
    paintTodayTimer(timerTotalMs());
  }

  function startTodayTimer() {
    if (!timerCardEl || timerActive) return;
    stopTimerTicker();
    timerActive = true;
    timerRunning = true;
    timerElapsedMs = 0;
    timerRunStartedAt = Date.now();
    writeSavedTimerState({ status: 'running', elapsedMs: 0, startedAt: timerRunStartedAt });
    setTimerStatus('Timer running.');
    paintTodayTimer(0);
    startTimerTicker();
  }

  function pauseTodayTimer() {
    if (!timerActive || !timerRunning) return;
    const total = timerTotalMs(Date.now());
    stopTimerTicker();
    timerElapsedMs = total;
    timerRunStartedAt = 0;
    timerRunning = false;
    writeSavedTimerState({ status: 'paused', elapsedMs: total, startedAt: 0 });
    setTimerStatus('Paused. Tap Resume to keep going.');
    paintTodayTimer(total);
  }

  function resumeTodayTimer() {
    if (!timerActive || timerRunning) return;
    timerRunStartedAt = Date.now();
    timerRunning = true;
    writeSavedTimerState({ status: 'running', elapsedMs: timerElapsedMs, startedAt: timerRunStartedAt });
    setTimerStatus('Timer running.');
    paintTodayTimer(timerElapsedMs);
    startTimerTicker();
  }

  function onTodayTimerPause() {
    if (!timerActive) return;
    if (timerRunning) pauseTodayTimer();
    else resumeTodayTimer();
  }

  function discardTodayTimer() {
    if (!timerActive) return;
    stopTimerTicker();
    timerActive = false;
    timerRunning = false;
    timerElapsedMs = 0;
    timerRunStartedAt = 0;
    clearSavedTimerState();
    setTimerStatus('Practice discarded. Nothing saved.');
    paintTodayTimer(0);
  }

  const todayWeekCardEl = view.querySelector('[data-today-week]');

  function paintTodayWeek() {
    if (!todayWeekCardEl) return;
    const now = new Date();
    const summary = getTodayWeekSummary(now);
    const streak = getPracticeStreak(now);
    const month = getMonthPracticeSummary(now);
    const best = bestDayOfWeek(lastSevenDaysData(now));
    const suggestion = getPracticeWeekSuggestion(now, summary, streak);
    const empty = !summary.hasEntries;
    const minWord = summary.minutes === 1 ? 'minute' : 'minutes';
    const streakWord = streak.current === 1 ? 'day' : 'days';
    const monthWord = month.minutes === 1 ? 'minute' : 'minutes';
    const bestText = best
      ? `${best.weekdayLong}, ${best.minutes} ${best.minutes === 1 ? 'minute' : 'minutes'}`
      : 'None yet';
    todayWeekCardEl.dataset.todayWeekTotalMinutes = String(summary.minutes);
    todayWeekCardEl.dataset.todayWeekTotalDays = String(summary.days);
    todayWeekCardEl.dataset.todayWeekEmpty = empty ? 'true' : 'false';
    const chartEl = todayWeekCardEl.querySelector('[data-practice-week-chart]');
    if (chartEl) chartEl.innerHTML = todayWeekBarsHTML(now);
    const emptyEl = todayWeekCardEl.querySelector('[data-practice-week-empty]');
    if (emptyEl) emptyEl.hidden = !empty;
    const summaryEl = todayWeekCardEl.querySelector('[data-practice-week-summary]');
    if (summaryEl) summaryEl.hidden = empty;
    const totalEl = todayWeekCardEl.querySelector('[data-practice-week-total]');
    if (totalEl) totalEl.textContent = `${summary.minutes} ${minWord}`;
    const bestEl = todayWeekCardEl.querySelector('[data-practice-week-best]');
    if (bestEl) bestEl.textContent = bestText;
    const streakEl = todayWeekCardEl.querySelector('[data-practice-week-streak]');
    if (streakEl) streakEl.textContent = `${streak.current} ${streakWord}`;
    const monthEl = todayWeekCardEl.querySelector('[data-practice-week-month]');
    if (monthEl) monthEl.textContent = `${month.minutes} ${monthWord}`;
    const monthLineEl = todayWeekCardEl.querySelector('[data-today-month-line]');
    if (monthLineEl) {
      monthLineEl.textContent = practiceMonthText(month.days);
      monthLineEl.dataset.todayMonthDays = String(month.days);
    }
    const suggestionTextEl = todayWeekCardEl.querySelector('[data-practice-week-suggestion-text]');
    if (suggestionTextEl) suggestionTextEl.textContent = suggestion.text;
    const suggestionLinkEl = todayWeekCardEl.querySelector('[data-practice-week-suggestion-link]');
    if (suggestionLinkEl) {
      suggestionLinkEl.textContent = suggestion.linkText;
      suggestionLinkEl.setAttribute('href', suggestion.href);
      suggestionLinkEl.dataset.practiceWeekSuggestionTarget = suggestion.target || '';
    }
  }

  function paintPracticeWeek(now = new Date()) {
    if (planWeekEl) planWeekEl.textContent = practiceWeekText(weeklyPracticeMinutes(now));
  }

  const onTodayWeekStorage = (event) => {
    if (event.key === 'loud.practiceLog.v1' || event.key === null) {
      paintTodayWeek();
      paintPracticeWeek();
    }
  };
  window.addEventListener('storage', onTodayWeekStorage);

  function onTodayTimerVisible() {
    if (timerActive && timerRunning) tickTodayTimer();
  }

  function onTodayTimerVisibility() {
    if (document.visibilityState === 'visible') onTodayTimerVisible();
  }

  if (timerCardEl) {
    if (timerStartBtn) {
      timerStartBtn.addEventListener('click', () => {
        if (timerActive) finishTodayTimer();
        else startTodayTimer();
      });
    }
    if (timerPauseBtn) timerPauseBtn.addEventListener('click', onTodayTimerPause);
    if (timerDiscardBtn) timerDiscardBtn.addEventListener('click', discardTodayTimer);
    document.addEventListener('visibilitychange', onTodayTimerVisibility);
    window.addEventListener('focus', onTodayTimerVisible);
    window.addEventListener('pageshow', onTodayTimerVisible);
    const savedTimer = readSavedTimerState();
    if (savedTimer) {
      timerActive = true;
      timerRunning = savedTimer.status === 'running';
      timerElapsedMs = savedTimer.elapsedMs;
      timerRunStartedAt = savedTimer.startedAt;
      setTimerStatus(timerRunning ? 'Timer running.' : 'Paused. Tap Resume to keep going.');
      paintTodayTimer(timerTotalMs());
      if (timerRunning) startTimerTicker();
    } else {
      paintTodayTimer(0);
    }
  }

  tickButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const wasAll = todayDoneCount(state) === TODAY_TOTAL;
      state = toggleTodayStep(button.dataset.todayTick, new Date());
      const count = todayDoneCount(state);
      if (count === TODAY_TOTAL) {
        recordManualPracticeDay(new Date());
        if (!wasAll) {
          showToast(`All ${TODAY_TOTAL} done! Great job.`, 'ok');
          playSuccess();
        }
      }
      paint();
    });
  });

  paint();
  paintDailyPlan();
  paintTodayWeek();
  paintPracticeWeek();

  return () => {
    stopTimerTicker();
    document.removeEventListener('visibilitychange', onTodayTimerVisibility);
    window.removeEventListener('focus', onTodayTimerVisible);
    window.removeEventListener('pageshow', onTodayTimerVisible);
    stopSlowChord();
    if (cotdSlow) cotdSlow.removeEventListener('click', onCotdSlow);
    window.removeEventListener('loud:known-chords', onPlayableKnownChange);
    window.removeEventListener('storage', onPlayableStorage);
    window.removeEventListener('storage', onTodayWeekStorage);
    if (setlistCardEl) setlistCardEl.removeEventListener('click', onSetlistCardClick);
  };
}
