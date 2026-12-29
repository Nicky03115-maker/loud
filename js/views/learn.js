// Learn tab: the course hub and the single lesson screen.

import { LESSONS, getLesson } from '../data.js';
import { RIFF_COURSE } from '../riff-course.js';
import { store } from '../store.js';
import { chordGrid, detailTopbar, esc, stringStrip, topbar } from '../ui.js';
import { icon } from '../icons.js';
import { createDrill, drillMarkup, formatDrillTime } from '../drill.js';
import { showToast } from '../toast.js';
import { playSuccess } from '../sound.js';
import { stepListenMarkup, listenCoachMarkup, setupLessonListening } from '../lesson-listen.js';
import { hasLaneForLesson } from '../lane-lessons.js';
import { getExtras, getPracticeIdea, recordLessonDone, recordManualPracticeDay, recordPracticeIdea } from '../extras.js';
import { getPracticeStreakLine } from '../practice-timer.js';
import { getToday, todayDoneCount, todayNextStep, TODAY_STEP_LABELS, TODAY_TOTAL } from '../today.js';
import { bindLessonPrint, lessonPrintButtonMarkup } from '../lesson-print.js';
import { getChordOfDay } from '../chord-of-day.js';
import { bindChordOfDayCard, chordOfDayCardHTML } from '../chord-of-day-card.js';
import { bindPracticeNext, getPracticeNext, practiceNextMarkup } from '../practice-next.js';
import { bindDailyCheckIn, dailyCheckInHTML } from '../daily-check-in.js';
import { getRecentSongs } from '../recent-songs.js';
import { SONGS } from '../song-data.js';

const SONG_IDS = new Set(SONGS.map((song) => String(song.id)));

function lastOpenedSongCard() {
  const [lastSong] = getRecentSongs();
  if (!lastSong || !SONG_IDS.has(String(lastSong.id))) return '';
  return `<section class="sheet home-practice-streak-card home-last-song-card" data-home-last-song data-home-last-song-id="${esc(lastSong.id)}">
      <p class="home-practice-streak-line home-last-song-line" data-home-last-song-line>Last played: ${esc(lastSong.title)} by ${esc(lastSong.artist)}</p>
      <a class="btn btn-primary btn-block home-last-song-open" href="#/songs/${encodeURIComponent(lastSong.id)}" data-home-last-song-open>Open song</a>
    </section>`;
}

function pad(number) {
  return String(number).padStart(2, '0');
}

function doneCount() {
  return LESSONS.filter((lesson) => store.isDone(lesson.id)).length;
}

function skippedChordNames(lesson) {
  if (!lesson || !Array.isArray(lesson.steps)) return [];
  return store.skippedSteps(lesson.id)
    .map((index) => lesson.steps[index] && lesson.steps[index].skip)
    .filter(Boolean);
}

function skipSummary(names) {
  if (!names.length) return '';
  return names.length === 1 ? `${names[0]} waits for you` : `${names.join(', ')} wait for you`;
}

const GRADE_NOTES = {
  1: 'Start here',
  2: 'Chords, rhythm and riffs',
  3: 'Rock guitar skills',
  4: 'Barre, lead and tone',
  5: 'Barre, lead and songs',
  6: 'Metal, lead and full songs',
  7: 'Advanced rock and metal skills'
};

let activeGradeFilter = 'all';
let lastRandomLessonId = null;

function pickRandomLesson() {
  if (!LESSONS.length) return null;
  const pool = LESSONS.length > 1 && lastRandomLessonId
    ? LESSONS.filter((lesson) => lesson.id !== lastRandomLessonId)
    : LESSONS;
  const lesson = pool[Math.floor(Math.random() * pool.length)];
  lastRandomLessonId = lesson.id;
  return lesson;
}

function gradeOf(lesson) {
  return Number(lesson.grade) || 1;
}

function lessonRow(lesson, nextLesson) {
  const done = store.isDone(lesson.id);
  const skipped = skippedChordNames(lesson);
  const skipNote = skipped.length
    ? `<span class="lesson-skip-note">Skipped for now: ${esc(skipSummary(skipped))}</span>`
    : '';
  const isNext = Boolean(nextLesson) && nextLesson.id === lesson.id;
  const grade = gradeOf(lesson);
  const kicker = done
    ? `Done · Grade ${grade} · ${lesson.minutes} min`
    : isNext
      ? `Up next · Grade ${grade} · ${lesson.minutes} min`
      : `Grade ${grade} · Lesson ${lesson.number} · ${lesson.minutes} min`;
  return `
    <li data-lesson-grade="${grade}" data-lesson-id="${lesson.id}">
      <a class="lesson-row${done ? ' is-done' : ''}${isNext ? ' is-next' : ''}" href="#/lesson/${lesson.id}"${isNext ? ' aria-current="step"' : ''}>
        <span class="lesson-index" aria-hidden="true">${done ? icon('check') : pad(lesson.number)}</span>
        <span class="lesson-text">
          <span class="lesson-kicker">${esc(kicker)}</span>
          <span class="lesson-title">${esc(lesson.title)}</span>
          <span class="lesson-sub">${esc(lesson.subtitle)}</span>
          ${skipNote}
        </span>
        <span class="lesson-arrow" aria-hidden="true">${icon('arrowRight')}</span>
      </a>
    </li>`;
}

const DAILY_IDEAS = [
  { label: 'Tune all six strings', href: '#/tools/tuner', icon: 'wave' },
  { label: 'Clap 4 beats at 90 BPM', href: '#/tools/metronome', icon: 'metro' },
  { label: 'Play a ready song from Songs', href: '#/songs', icon: 'songs' },
  { label: 'Try a short drill in the lane', href: '#/lane', icon: 'play' },
  { label: 'Sing a soft 5-note pitch check', href: '#/sing', icon: 'sing' },
  { label: 'Look up an easy chord shape', href: '#/tools/chords', icon: 'grid' }
];

function todayName() {
  try {
    return new Intl.DateTimeFormat('en-GB', { weekday: 'long' }).format(new Date());
  } catch {
    return 'Today';
  }
}

function dailyIdea() {
  const day = Math.floor(Date.now() / 86400000);
  return DAILY_IDEAS[((day % DAILY_IDEAS.length) + DAILY_IDEAS.length) % DAILY_IDEAS.length];
}

function riffRow(riff, nextRiff) {
  const done = store.isRiffPassed(riff.id);
  const isNext = Boolean(nextRiff) && nextRiff.id === riff.id;
  const kicker = done
    ? `Passed · Riff ${riff.number} · ${riff.minutes} min`
    : isNext
      ? `Up next · Riff ${riff.number} · ${riff.level}`
      : `Riff ${riff.number} · ${riff.level} · ${riff.minutes} min`;
  return `
    <li>
      <a class="lesson-row riff-row${done ? ' is-done' : ''}${isNext ? ' is-next' : ''}" href="#/riff/${riff.id}"${isNext ? ' aria-current="step"' : ''}>
        <span class="lesson-index" aria-hidden="true">${done ? icon('check') : pad(riff.number)}</span>
        <span class="lesson-text">
          <span class="lesson-kicker">${esc(kicker)}</span>
          <span class="lesson-title">${esc(riff.title)}</span>
          <span class="lesson-sub">${esc(riff.artist)} · ${esc(riff.tagline)}</span>
        </span>
        <span class="lesson-arrow" aria-hidden="true">${icon('arrowRight')}</span>
      </a>
    </li>`;
}

function gradeStats(grade) {
  const list = LESSONS.filter((lesson) => gradeOf(lesson) === grade);
  const done = list.filter((lesson) => store.isDone(lesson.id)).length;
  return {
    done,
    total: list.length,
    percent: list.length ? Math.round((done / list.length) * 100) : 0
  };
}

function gradeStatus(stats) {
  if (!stats.total || stats.done === 0) return { key: 'not-started', label: 'Not started' };
  if (stats.done >= stats.total) return { key: 'done', label: 'Done' };
  return { key: 'in-progress', label: 'In progress' };
}

export function renderLearn(view) {
  const total = LESSONS.length;
  const count = doneCount();
  const percent = Math.round((count / total) * 100);
  const nextLesson = LESSONS.find((lesson) => !store.isDone(lesson.id)) || null;
  const allDone = !nextLesson;
  const nextSkipped = nextLesson ? skippedChordNames(nextLesson) : [];
  const idea = dailyIdea();
  const day = todayName();
  const todayHref = allDone ? '#/songs' : `#/lesson/${nextLesson.id}`;
  const todayCta = allDone
    ? `Pick a song ${icon('arrowRight')}`
    : `${count === 0 ? 'Start lesson 1' : `Continue lesson ${nextLesson.number}`} ${icon('arrowRight')}`;
  const todayEyebrow = allDone
    ? 'Free play · Course complete'
    : `Up next · Lesson ${nextLesson.number} · ${nextLesson.minutes} min`;
  const todayTitle = allDone ? 'Pick a song and make it loud.' : esc(nextLesson.title);
  const todayLine = allDone
    ? 'You finished every lesson. Choose a ready song from Songs and run it in the lane.'
    : `Today: ${esc(nextLesson.subtitle)}. Do it slowly 3 times, then tick it off.`;
  const practiceNext = getPracticeNext(new Date());
  const practiceStreakLine = getPracticeStreakLine(new Date());
  const extras = getExtras();
  const practiceIdea = getPracticeIdea();
  const todayPlan = getToday();
  const todayPlanDone = todayDoneCount(todayPlan);
  const todayPlanAllDone = todayPlanDone === TODAY_TOTAL;
  const todayPlanNext = todayNextStep(todayPlan);
  const todayPlanPercent = Math.round((todayPlanDone / TODAY_TOTAL) * 100);
  if (todayPlanAllDone) recordManualPracticeDay();
  const riffDone = RIFF_COURSE.filter((riff) => store.isRiffPassed(riff.id)).length;
  const riffPercent = Math.round((riffDone / RIFF_COURSE.length) * 100);
  const nextRiff = RIFF_COURSE.find((riff) => !store.isRiffPassed(riff.id)) || null;
  const streakDays = `${extras.currentStreak} ${extras.currentStreak === 1 ? 'day' : 'days'}`;
  const streakSub = extras.todayDone
    ? 'Done today. Keep it hot.'
    : extras.currentStreak > 0
      ? 'Play today to keep it.'
      : 'Play a step or a lane today.';
  const weekDots = extras.week.map((item) => `
    <span class="streak-day${item.done ? ' is-done' : ''}${item.today ? ' is-today' : ''}" title="${esc(item.label)}"></span>`).join('');
  const cotd = getChordOfDay(new Date());

  const grades = [...new Set(LESSONS.map(gradeOf))].sort((a, b) => a - b);
  const gradeSummary = grades.map((grade) => ({ grade, ...gradeStats(grade) }));
  const currentGrade = gradeSummary.find((item) => item.done < item.total)?.grade ?? null;
  const gradeOverviewItems = gradeSummary.map((stats) => {
    const { grade, done, total: gradeTotal, percent: gradePercent } = stats;
    const status = gradeStatus(stats);
    const isCurrent = grade === currentGrade;
    return `
      <li class="grade-overview-row${isCurrent ? ' is-current' : ''}${status.key === 'done' ? ' is-done' : ''}" data-grade-row="${grade}"${isCurrent ? ' aria-current="true"' : ''}>
        <div class="grade-overview-row-head">
          <span class="grade-overview-grade">
            <span class="grade-overview-name">Grade ${grade}</span>
            ${isCurrent ? '<span class="tag tag-yellow grade-here-tag" data-grade-here>You are here</span>' : ''}
          </span>
          <span class="grade-overview-count" data-grade-count>${done}/${gradeTotal} done</span>
        </div>
        <div class="progress grade-overview-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${gradeTotal}" aria-valuenow="${done}" aria-label="Grade ${grade} progress"><span style="width:${gradePercent}%"></span></div>
        <div class="grade-overview-row-foot">
          <span class="grade-overview-note">${esc(GRADE_NOTES[grade] || 'Keep going')}</span>
          <span class="grade-overview-status" data-grade-status="${status.key}">${status.label}</span>
        </div>
      </li>`;
  }).join('');
  const overviewNextHref = allDone ? '#/songs' : `#/lesson/${nextLesson.id}`;
  const overviewNextTitle = allDone ? 'All grades done · Pick a song' : esc(nextLesson.title);
  const overviewNextMeta = allDone
    ? 'Free play'
    : `Grade ${gradeOf(nextLesson)} · Lesson ${nextLesson.number} · ${nextLesson.minutes} min`;
  const courseItems = [];
  let lastGrade = 0;
  LESSONS.forEach((lesson) => {
    const grade = gradeOf(lesson);
    if (grade !== lastGrade) {
      lastGrade = grade;
      const stats = gradeStats(grade);
      courseItems.push(`
        <li class="course-grade-head" data-grade-head="${grade}">
          <div class="grade-head-top">
            <span class="course-grade-name">Grade ${grade}</span>
            <span class="course-grade-note">${esc(GRADE_NOTES[grade] || 'Keep going')}</span>
          </div>
          <div class="grade-progress-row">
            <div class="progress grade-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${stats.total}" aria-valuenow="${stats.done}" aria-label="Grade ${grade} progress"><span style="width:${stats.percent}%"></span></div>
            <span class="grade-progress-count">${stats.done}/${stats.total} done</span>
          </div>
        </li>`);
    }
    courseItems.push(lessonRow(lesson, nextLesson));
  });

  view.innerHTML = `
    ${topbar('Offline ready')}
    <section class="sheet home-practice-streak-card" data-home-practice-streak>
      <p class="home-practice-streak-line" data-home-practice-streak-line>${esc(practiceStreakLine)}</p>
    </section>
    ${lastOpenedSongCard()}
    ${dailyCheckInHTML()}
    ${chordOfDayCardHTML(cotd, { idPrefix: 'home-cotd', className: 'learn-cotd-card' })}
    <section class="learn-lane-card learn-today-card${todayPlanAllDone ? ' is-done' : ''}" aria-labelledby="learn-today-title" data-learn-today-card>
      <div class="section-head">
        <div>
          <p class="eyebrow">Today · ${esc(day)}</p>
          <h2 id="learn-today-title">Today's practice</h2>
        </div>
        <span class="tag tag-yellow">${todayPlanAllDone ? `${icon('check')} All done` : `${todayPlanDone} of ${TODAY_TOTAL} done`}</span>
      </div>
      ${practiceNextMarkup(practiceNext, { idPrefix: 'home-practice-next' })}
      <p class="learn-today-line">${todayPlanAllDone ? `You finished all ${TODAY_TOTAL} steps today. Great job.` : todayPlanNext ? `Next: ${esc(TODAY_STEP_LABELS[todayPlanNext])}. Four small steps: tune, warm up, learn and play.` : 'Four small steps to get you playing today.'}</p>
      <div class="progress learn-today-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${TODAY_TOTAL}" aria-valuenow="${todayPlanDone}" aria-label="Today's practice progress"><span style="width:${todayPlanPercent}%"></span></div>
      <a class="btn btn-primary btn-block" href="#/today" data-learn-today-open>Open Today ${icon('arrowRight')}</a>
      <a class="btn btn-secondary btn-block learn-hard-spots-btn" href="#/practice-hard-spots" data-learn-hard-spots-open>Practice my hard spots ${icon('arrowRight')}</a>
    </section>

    <section class="sheet learn-search-card" aria-label="Search lessons" data-learn-search-card>
      <div class="song-search learn-search">
        <label class="song-search-label" for="lesson-search-input">Search lessons</label>
        <div class="learn-search-row">
          <input id="lesson-search-input" type="search" inputmode="search" autocomplete="off" spellcheck="false" placeholder="Search lessons by topic" value="" data-lesson-search aria-label="Search lessons by topic">
          <button type="button" class="song-clear-btn learn-search-clear" data-lesson-search-clear hidden>Clear</button>
        </div>
      </div>
      <p class="learn-search-count" data-lesson-search-count role="status" aria-live="polite" hidden></p>
    </section>
    <section class="sheet grade-overview-card" aria-labelledby="grade-overview-title" data-grade-overview>
      <div class="section-head">
        <div>
          <p class="eyebrow">Course map</p>
          <h2 id="grade-overview-title">Grade overview</h2>
        </div>
      </div>
      ${count > 0 ? `
      <div class="grade-overview-total" data-grade-overall-progress>
        <div class="grade-overview-total-head">
          <span class="grade-overview-total-label" data-grade-overall-label>${count} of ${total} lessons done</span>
          <span class="grade-overview-total-percent">${percent}%</span>
        </div>
        <div class="progress grade-overview-total-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${count}" aria-label="${count} of ${total} lessons done" data-grade-overall-bar><span style="width:${percent}%" data-grade-overall-fill></span></div>
      </div>` : ''}
      <ol class="grade-overview-list">
        ${gradeOverviewItems}
      </ol>
      <a class="grade-overview-next" href="${overviewNextHref}" data-grade-next-link>
        <span class="grade-overview-next-label">Next up</span>
        <span class="grade-overview-next-title">${overviewNextTitle} ${icon('arrowRight')}</span>
        <span class="grade-overview-next-meta">${esc(overviewNextMeta)}</span>
      </a>
      <button type="button" class="btn btn-secondary btn-block learn-random-btn" data-learn-random-lesson>${icon('reset')} Random lesson ${icon('arrowRight')}</button>
    </section>

    <header class="page-head home-head">
      <div class="home-intro">
        <p class="eyebrow">Hey Nicky · ${esc(day)}</p>
        <h1 class="hero-title">Ready to<br><span class="hero-hot">make noise?</span></h1>
        <p class="hero-lede">${total} short lessons. Real riffs. No sign-up. No ads. Nothing to pay.</p>
      </div>

      <section class="home-streak${extras.todayDone ? ' is-hot' : ''}${extras.currentStreak === 0 ? ' is-cold' : ''}" aria-label="Practice streak: ${esc(streakDays)}. Best streak: ${extras.bestStreak} days. ${esc(streakSub)}">
        <span class="streak-flame" aria-hidden="true">${icon('flame')}</span>
        <span class="streak-copy">
          <span class="streak-kicker">Practice streak</span>
          <strong>${extras.currentStreak} <small>${extras.currentStreak === 1 ? 'day' : 'days'}</small></strong>
          <span class="streak-sub">${esc(streakSub)}</span>
        </span>
        <span class="streak-week" aria-hidden="true">${weekDots}</span>
      </section>

      <section class="today-card${allDone ? ' is-complete' : ''}" aria-labelledby="today-title">
        <div class="today-top">
          <span class="tag tag-yellow">${icon('bolt')} Today's practice idea</span>
          <span class="today-date">${esc(day)}</span>
        </div>
        <div class="today-body">
          <div class="today-copy">
            <p class="eyebrow">${todayEyebrow}</p>
            <h2 id="today-title">${todayTitle}</h2>
            <p class="today-line">${todayLine}</p>
            ${nextSkipped.length ? `<p class="next-skip-note">Skipped for now: ${esc(skipSummary(nextSkipped))}</p>` : ''}
          </div>
          <div class="ring" style="--p:${percent}%" role="img" aria-label="${count} of ${total} lessons done, ${percent} percent">
            <div class="ring-inner"><strong>${percent}%</strong><span>${count}/${total}</span></div>
          </div>
        </div>
        <a class="btn btn-primary btn-block hero-start-btn" href="${todayHref}">${todayCta}</a>
        ${allDone ? `<a class="btn btn-ghost btn-block today-review" href="#/lesson/parts">Review from lesson 1</a>` : ''}
        <div class="today-quick">
          <span class="today-quick-label">Warm-up</span>
          <a href="${idea.href}">${icon(idea.icon)} ${esc(idea.label)} ${icon('arrowRight')}</a>
        </div>
      </section>

      <div class="hero-progress">
        <div class="hero-progress-label"><span>Course progress</span><strong>${count} / ${total} lessons</strong></div>
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${count}" aria-label="Lessons done"><span style="width:${percent}%"></span></div>
      </div>
    </header>

    <section class="learn-lane-card bp-learn-card" aria-labelledby="learn-beginner-path-title" data-learn-beginner-path>
      <div class="section-head">
        <div>
          <p class="eyebrow">Start here · Beginner Path</p>
          <h2 id="learn-beginner-path-title">Learn seven chords in order.</h2>
        </div>
        <span class="tag tag-yellow">${icon('learn')} 7 steps</span>
      </div>
      <p>Start with Stage 1: Em, C, Am and G. Then Stage 2 adds D, E and A. See every fingering, a short drill and a real song for each step. Chords only. Go at your own speed.</p>
      <a class="btn btn-primary btn-block" href="#/beginner-path" data-learn-beginner-path-open>Open Beginner Path ${icon('arrowRight')}</a>
    </section>

    <section class="learn-lane-card ps-learn-card" aria-labelledby="learn-practice-session-title" data-learn-practice-session-card>
      <div class="section-head">
        <div>
          <p class="eyebrow">New · Guided practice session</p>
          <h2 id="learn-practice-session-title">One thing at a time.</h2>
        </div>
        <span class="tag tag-yellow">${icon('clock')} 10 min</span>
      </div>
      <p>Four short blocks: warm up the hands, a chord change drill, one song and a quiet finish. The screen tells you what to do now and how long is left.</p>
      <a class="btn btn-primary btn-block" href="#/practice-session" data-learn-practice-session>Start 10-minute session ${icon('arrowRight')}</a>
    </section>

    <section class="sheet daily-card${practiceIdea.done ? ' is-done' : ''}" data-practice-idea aria-labelledby="practice-idea-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Extra practice idea · ${practiceIdea.done ? 'Done today' : 'One small idea'}</p>
          <h2 id="practice-idea-title">${esc(practiceIdea.title)}</h2>
        </div>
        <span class="tag tag-yellow">${icon('bolt')} Optional</span>
      </div>
      <p class="daily-how">${esc(practiceIdea.how)}</p>
      <div class="daily-meta">
        <span class="daily-tag">${icon('wave')} ${esc(practiceIdea.tag)}</span>
        <span class="daily-status" data-practice-idea-status role="status" aria-live="polite">${practiceIdea.done ? 'Done today. Come back tomorrow for a new one.' : 'Optional. Do it in a few minutes.'}</span>
      </div>
      <button type="button" class="btn ${practiceIdea.done ? 'btn-done' : 'btn-primary'} btn-block" data-practice-idea-done${practiceIdea.done ? ' disabled' : ''}>${practiceIdea.done ? `${icon('check')} Done today` : 'I did it'}</button>
      <p class="fineprint">A new practice idea comes each day. It never blocks a lesson. No microphone needed.</p>
    </section>

    <section class="learn-lane-card learn-trainer-card learn-warmups-card" aria-labelledby="learn-warmups-title" data-learn-warmups-card>
      <div class="section-head">
        <div>
          <p class="eyebrow">Before you play · Finger Warm-Ups</p>
          <h2 id="learn-warmups-title">Wake up your hands.</h2>
        </div>
        <span class="tag tag-yellow">${icon('clock')} 5 steps · 30 sec each</span>
      </div>
      <p>One guided warm-up for small hands: 5 steps, 30 seconds each, with a countdown and no sound. You strum with your left hand and fret with your right hand.</p>
      <div class="trainer-learn-facts" aria-hidden="true">
        <span>5 steps</span>
        <span>Countdown · no sound</span>
        <span>Left-handed</span>
      </div>
      <a class="btn btn-primary btn-block" href="#/warmups" data-learn-warmups-open>Open Finger Warm-Ups ${icon('arrowRight')}</a>
    </section>

    <a class="trainer-tools-link capo-h-link" href="#/capo" data-learn-capo-link>
      <span class="trainer-tools-icon" aria-hidden="true">${icon('pick')}</span>
      <span class="trainer-tools-copy">
        <strong>Capo Helper</strong>
        <span>Pick a capo fret. See the chord each shape sounds like and find your key.</span>
      </span>
      <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="trainer-tools-link barre-h-link" href="#/barre-help" data-learn-barre-help-link>
      <span class="trainer-tools-icon" aria-hidden="true">${icon('heart')}</span>
      <span class="trainer-tools-copy">
        <strong>Barre Chord Helper</strong>
        <span>One barre chord at a time for small hands: F, Bm, Bb, F#m and C#m, with tips, a ring check and easy versions.</span>
      </span>
      <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="trainer-tools-link barre-strength-link" href="#/learn/barre-strength" data-learn-barre-strength-link>
      <span class="trainer-tools-icon" aria-hidden="true">${icon('clock')}</span>
      <span class="trainer-tools-copy">
        <strong>Barre Chord Strength</strong>
        <span>Three short holds with a 20-second timer. Build hand strength for a barre chord.</span>
      </span>
      <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="trainer-tools-link notes-map-link" href="#/learn/notes" data-learn-notes-link>
      <span class="trainer-tools-icon" aria-hidden="true">${icon('grid')}</span>
      <span class="trainer-tools-copy">
        <strong>Fretboard Note Map</strong>
        <span>Learn where the notes are on the neck. Start on frets 1 to 5 and tap any spot.</span>
      </span>
      <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="trainer-tools-link strum-trainer-link" href="#/learn/strum" data-learn-strum-trainer-link>
      <span class="trainer-tools-icon" aria-hidden="true">${icon('pick')}</span>
      <span class="trainer-tools-copy">
        <strong>Strum Pattern Trainer</strong>
        <span>Four patterns, easy to hard. Watch the arrows light on the beat with a steady click and a four-beat count-in.</span>
      </span>
      <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="trainer-tools-link fingerpick-trainer-link" href="#/learn/fingerpick" data-learn-fingerpick-trainer-link>
      <span class="trainer-tools-icon" aria-hidden="true">${icon('pick')}</span>
      <span class="trainer-tools-copy">
        <strong>Fingerpicking Pattern Trainer</strong>
        <span>Three patterns, easy to hard. Watch each finger step light on the beat with a steady click and a four-beat count-in.</span>
      </span>
      <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="trainer-tools-link finger-independence-link" href="#/learn/finger-independence" data-learn-finger-independence-link>
      <span class="trainer-tools-icon" aria-hidden="true">${icon('pick')}</span>
      <span class="trainer-tools-copy">
        <strong>Finger independence</strong>
        <span>Three short drills for the fretting hand: Spider walk, Two finger walk and One finger at a time, with a slow click.</span>
      </span>
      <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="trainer-tools-link find-chord-link" href="#/learn/find-chord" data-learn-find-chord-link>
      <span class="trainer-tools-icon" aria-hidden="true">${icon('grid')}</span>
      <span class="trainer-tools-copy">
        <strong>Find a Chord by Shape</strong>
        <span>Tap where your fingers go. See the chord name, a small diagram and the closest shapes that fit.</span>
      </span>
      <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="trainer-tools-link find-progression-link" href="#/learn/find-progression" data-learn-find-progression-link>
      <span class="trainer-tools-icon" aria-hidden="true">${icon('pick')}</span>
      <span class="trainer-tools-copy">
        <strong>Find songs by progression</strong>
        <span>Pick up to 4 chords in order. Find library songs that use that run anywhere in their chart.</span>
      </span>
      <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="trainer-tools-link prog-trainer-link" href="#/learn/progressions" data-learn-progression-trainer-link>
      <span class="trainer-tools-icon" aria-hidden="true">${icon('metro')}</span>
      <span class="trainer-tools-copy">
        <strong>Chord Progression Trainer</strong>
        <span>Practice common rock loops with a steady click, four-beat count-in and two beats per chord.</span>
      </span>
      <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="trainer-tools-link" href="#/progression-builder" data-learn-prog-open data-learn-progression-builder-link>
      <span class="trainer-tools-icon" aria-hidden="true">${icon('grid')}</span>
      <span class="trainer-tools-copy">
        <strong>Chord Progression Builder</strong>
        <span>Pick a key and style. See four chords, hear the loop, and shuffle for more.</span>
      </span>
      <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="trainer-tools-link scale-tools-link" href="#/learn/scales" data-learn-scales-link data-learn-scale-trainer-link>
      <span class="trainer-tools-icon" aria-hidden="true">${icon('grid')}</span>
      <span class="trainer-tools-copy">
        <strong>Scale Trainer</strong>
        <span>Three scales in A. Find the notes on the neck, tap to see each name, and play up and down with a steady click.</span>
      </span>
      <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <a class="trainer-tools-link gear-check-tools-link" href="#/learn/gear-check" data-learn-gear-check-link>
      <span class="trainer-tools-icon" aria-hidden="true">${icon('check')}</span>
      <span class="trainer-tools-copy">
        <strong>Guitar check-up</strong>
        <span>Figure out why your guitar buzzes, slips out of tune or feels hard to press. Simple steps for home and when to ask a shop.</span>
      </span>
      <span class="trainer-tools-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <section class="learn-lane-card learn-trainer-card" aria-labelledby="learn-trainer-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">New · Chord Change Trainer</p>
          <h2 id="learn-trainer-title">Switch chords on the beat</h2>
        </div>
        <span class="tag tag-yellow">${icon('metro')} 60 sec</span>
      </div>
      <p>Pick two chords. Hold one, then change on the click. Keep going for 60 seconds. No microphone needed.</p>
      <div class="trainer-learn-facts" aria-hidden="true">
        <span>Em → C</span>
        <span>Slow · Medium · Fast</span>
        <span>Best scores saved</span>
      </div>
      <a class="btn btn-primary btn-block" href="#/chord-trainer">Open Chord Change Trainer ${icon('arrowRight')}</a>
    </section>

    <section class="learn-lane-card learn-trainer-card learn-changes-card" aria-labelledby="learn-changes-title" data-learn-changes-card>
      <div class="section-head">
        <div>
          <p class="eyebrow">New · Chord Change Challenge</p>
          <h2 id="learn-changes-title">One minute. How many changes?</h2>
        </div>
        <span class="tag tag-yellow">${icon('clock')} 60 sec</span>
      </div>
      <p>Pick a pair, tap on each clean change, and see your best score. No microphone needed.</p>
      <div class="trainer-learn-facts" aria-hidden="true">
        <span>Em → C · G → C</span>
        <span>8 pairs + random</span>
        <span>Best scores saved</span>
      </div>
      <a class="btn btn-primary btn-block" href="#/chordchanges" data-learn-changes-open>Open Chord Change Challenge ${icon('arrowRight')}</a>
    </section>

    <section class="learn-lane-card learn-trainer-card learn-quiz-card" aria-labelledby="learn-quiz-title" data-learn-quiz-card>
      <div class="section-head">
        <div>
          <p class="eyebrow">New · Chord Quiz</p>
          <h2 id="learn-quiz-title">Name it. Find it.</h2>
        </div>
        <span class="tag tag-yellow">${icon('star')} 10 questions</span>
      </div>
      <p>See a chord shape or a chord name. Tap the right answer. Start with easy chords. No microphone needed.</p>
      <div class="trainer-learn-facts" aria-hidden="true">
        <span>Em · C · Am · G</span>
        <span>Name or find</span>
        <span>Best score saved</span>
      </div>
      <a class="btn btn-primary btn-block" href="#/chord-quiz" data-learn-quiz-open>Open Chord Quiz ${icon('arrowRight')}</a>
    </section>

    <section class="learn-lane-card learn-trainer-card learn-strum-card" aria-labelledby="learn-strum-title" data-learn-strum-card>
      <div class="section-head">
        <div>
          <p class="eyebrow">New · Strumming Patterns</p>
          <h2 id="learn-strum-title">Strum on the beat.</h2>
        </div>
        <span class="tag tag-yellow">${icon('bolt')} 5 patterns</span>
      </div>
      <p>See the arrows on beats 1 2 3 4. Play along with the click. Made for left-handed players. No guitar or microphone needed.</p>
      <div class="trainer-learn-facts" aria-hidden="true">
        <span>Filled down arrow · open up arrow</span>
        <span>Uses the metronome tempo</span>
        <span>Start and Stop</span>
      </div>
      <a class="btn btn-primary btn-block" href="#/strumming" data-learn-strum-open>Open Strumming Patterns ${icon('arrowRight')}</a>
    </section>

    <section class="learn-lane-card learn-trainer-card learn-rhythm-card" aria-labelledby="learn-rhythm-title" data-learn-rhythm-card>
      <div class="section-head">
        <div>
          <p class="eyebrow">New · Rhythm Tap</p>
          <h2 id="learn-rhythm-title">Tap the strum.</h2>
        </div>
        <span class="tag tag-yellow">${icon('metro')} 8 bars</span>
      </div>
      <p>Pick a strumming pattern and a speed. Tap the big pad on each D or U. A drum bar counts you in. No guitar or microphone needed.</p>
      <div class="trainer-learn-facts" aria-hidden="true">
        <span>D down · U up</span>
        <span>50 to 120 BPM</span>
        <span>Best scores saved</span>
      </div>
      <a class="btn btn-primary btn-block" href="#/rhythm-tap" data-learn-rhythm-open>Open Rhythm Tap ${icon('arrowRight')}</a>
    </section>

    <section class="learn-lane-card learn-trainer-card learn-ear-card" aria-labelledby="learn-ear-title" data-learn-ear-card>
      <div class="section-head">
        <div>
          <p class="eyebrow">New · Ear Training</p>
          <h2 id="learn-ear-title">Hear the chord.</h2>
        </div>
        <span class="tag tag-yellow">${icon('wave')} 3 / 4 / 6</span>
      </div>
      <p>Hear one chord. Tap its name. See the easy shape. No guitar or microphone needed.</p>
      <div class="trainer-learn-facts" aria-hidden="true">
        <span>3, 4 or 6 choices</span>
        <span>Known or all chords</span>
        <span>Session tally</span>
      </div>
      <a class="btn btn-primary btn-block" href="#/ear-training" data-learn-ear-open>Open Ear Training ${icon('arrowRight')}</a>
    </section>

    <section class="learn-lane-card learn-trainer-card learn-cbe-card" aria-labelledby="learn-cbe-title" data-learn-cbe-card>
      <div class="section-head">
        <div>
          <p class="eyebrow">New · Chords by Ear</p>
          <h2 id="learn-cbe-title">Hear the chord.</h2>
        </div>
        <span class="tag tag-yellow">${icon('wave')} 5 levels</span>
      </div>
      <p>Listen to one chord and tap the name you hear. Start with Em or Am. Then try open chords, power chords and up or down.</p>
      <div class="trainer-learn-facts" aria-hidden="true">
        <span>Em or Am · Major or minor</span>
        <span>Open and power chords</span>
        <span>Best scores saved</span>
      </div>
      <a class="btn btn-primary btn-block" href="#/chords-by-ear" data-learn-cbe-open>Open Chords by Ear ${icon('arrowRight')}</a>
    </section>

    <section class="learn-lane-card learn-trainer-card learn-timer-card" aria-labelledby="learn-timer-title" data-learn-timer-card>
      <div class="section-head">
        <div>
          <p class="eyebrow">New · Practice Timer</p>
          <h2 id="learn-timer-title">Focus for a few minutes.</h2>
        </div>
        <span class="tag tag-yellow">${icon('clock')} 5 to 20 min</span>
      </div>
      <p>Pick a short timer and practice. The timer keeps going if your phone locks. See your real practice minutes add up. No microphone needed.</p>
      <div class="trainer-learn-facts" aria-hidden="true">
        <span>5, 10, 15 or 20 min</span>
        <span>Open timer counts up</span>
        <span>Saved minutes</span>
      </div>
      <a class="btn btn-primary btn-block" href="#/practice-timer" data-learn-timer-open>Open Practice Timer ${icon('arrowRight')}</a>
    </section>

    <section class="riff-course-section" aria-labelledby="riff-course-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">New · 10 short riffs</p>
          <h2 id="riff-course-title">Riff Course</h2>
        </div>
        <span class="section-meta">${riffDone}/${RIFF_COURSE.length} passed</span>
      </div>
      <p class="riff-course-lede">Famous riffs from easy to hard. Start on one string, then try two-note power chords. Pass a riff to mark it done.</p>
      <div class="riff-course-progress-row">
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${RIFF_COURSE.length}" aria-valuenow="${riffDone}" aria-label="Riff Course progress"><span style="width:${riffPercent}%"></span></div>
        <span class="riff-course-count">${riffDone}/${RIFF_COURSE.length}</span>
      </div>
      <ol class="lesson-list riff-list">
        ${RIFF_COURSE.map((riff) => riffRow(riff, nextRiff)).join('')}
      </ol>
      <p class="page-note">Passed riffs save on this phone. Go at your own speed.</p>
    </section>

    <details class="songs-help learn-help" data-learn-help>
      <summary>
        <span class="songs-help-title">${icon('info')} Help: lessons, Mic checks and the lane</span>
        <span class="songs-help-chev" aria-hidden="true">${icon('arrowRight')}</span>
      </summary>
      <div class="songs-help-body">
        <dl>
          <div><dt>Lessons</dt><dd>Each lesson has short steps and one practice drill. Do the drill, then tap Mark lesson done when it feels ready.</dd></div>
          <div><dt>Grade filter</dt><dd>Use the grade buttons above the course list to show one grade at a time. Tap All to see every lesson from Grade 1 to Grade 7.</dd></div>
          <div><dt>Mic checks</dt><dd>These are optional. Use the mic to tick a step, or tap "I played it, tick it" instead. No microphone is needed.</dd></div>
          <div><dt>Today plan</dt><dd>Four small steps: tune up, warm up, learn and play. Tap Done on each one. Finishing all four marks today as a practice day.</dd></div>
          <div><dt>Extra practice idea</dt><dd>One small practice idea each day. It takes a few minutes. It is optional.</dd></div>
          <div><dt>Riff Course</dt><dd>10 short riffs from easy to hard. Each riff has big string and fret numbers, a slow and faster speed, an optional mic check and a pass check. Passed riffs save on this phone.</dd></div>
          <div><dt>Chord Change Trainer</dt><dd>Pick two chords and change between them on the click for 60 seconds. Choose Slow, Medium or Fast and 1, 2 or 4 beats for each chord. It saves your best score for each pair. No microphone is needed.</dd></div>
          <div><dt>Chord Quiz</dt><dd>Tap the chord name or chord shape for 10 quick questions. Start with easy chords, or turn on All chords. Your best score saves on this phone. No microphone is needed.</dd></div>
          <div><dt>Strumming Patterns</dt><dd>Pick one of 5 patterns and watch the arrows on beats 1 to 4. Filled arrows are down. Open arrows are up. Tap Start to play and Stop to stop. The tempo is the same as the metronome, and Tap tempo sets it by tapping. No guitar or microphone is needed.</dd></div>
          <div><dt>Rhythm Tap</dt><dd>Pick a strumming pattern and a speed from 50 to 120 BPM. Tap the big pad on each D or U for 8 bars. A drum bar counts you in. The app scores each tap as on time, close, early or late and saves your best score for each pattern and speed. No guitar or microphone is needed.</dd></div>
          <div><dt>Ear Training</dt><dd>Hear one chord, then tap its name. Pick 3, 4 or 6 choices, and pick all known chords, only chords you marked as known, or all chords in the app. Tap Play again to hear the chord. After each answer you see right or wrong, the chord name, its easy diagram and the finger labels T, 1, 2, 3 and 4. Tap Hear it again to listen once more. A session tally shows right out of tried and the last 10 answers as green or red dots. Settings save on this phone. No guitar or microphone is needed.</dd></div>
          <div><dt>Chords by Ear</dt><dd>Five short listening levels to help you spot chords in songs. Start with Em or Am, then try major or minor, open chords, power chords and up or down. Each round has 10 questions. Tap Replay to hear the chord again. After a wrong answer, tap Play both to compare the chords. Best scores save for every level on this phone. No guitar or microphone is needed.</dd></div>
          <div><dt>Chord Progression Trainer</dt><dd>Pick a common rock loop, such as Em and C, G D Em C or 12-bar blues in A. Tap Start for a four-beat count-in, then each chord gets one bar with a steady click. Set the tempo from 50 to 120 BPM in 5 BPM steps, turn on Two beats per chord to change faster, or turn Count-in off. Your last loop, tempo and beats per chord save on this phone. Chords only. No lyrics and no microphone.</dd></div>
          <div><dt>Chord Progression Builder</dt><dd>Pick a key and a style: Punk, Rock, Metal, Ballad or Blues. See four chord cards with diagrams and roman numerals. Tap Hear it to play the loop, or Shuffle for another progression in the same key and style. Left-handed diagrams follow your setting in Me. Chords only. No lyrics and no microphone.</dd></div>
          <div><dt>Practice Timer</dt><dd>Pick 5, 10, 15 or 20 minutes, or pick Open to count up. Tap Start, Pause, Resume or Finish. The timer keeps counting if your phone locks or the tab is hidden. Finish saves the session on this phone, rounded to the nearest minute. A session under 1 minute is not saved. No microphone is needed.</dd></div>
          <div><dt>Finger Warm-Ups</dt><dd>One guided warm-up for small hands: 5 steps, 30 seconds each, with a countdown and no sound. You strum with your left hand and fret with your right hand. No guitar or microphone is needed.</dd></div>
          <div><dt>Scrolling lane</dt><dd>Notes roll down to the line. Tap a lane or use the keys. Turn mic scoring off for silent practice.</dd></div>
        </dl>
      </div>
    </details>

    <section class="course-section" aria-labelledby="course-title">
      <div class="section-head">
        <h2 id="course-title">The course</h2>
        <span class="section-meta" data-course-meta>In order · ${total} lessons</span>
      </div>
      <div class="grade-filter-row" role="group" aria-label="Filter lessons by grade" data-grade-filter-row>
        <button type="button" class="grade-filter-btn${activeGradeFilter === 'all' ? ' is-active' : ''}" data-grade-filter="all" aria-pressed="${activeGradeFilter === 'all' ? 'true' : 'false'}">All</button>
        ${grades.map((grade) => {
          const on = activeGradeFilter === String(grade);
          return `<button type="button" class="grade-filter-btn${on ? ' is-active' : ''}" data-grade-filter="${grade}" aria-pressed="${on ? 'true' : 'false'}">Grade ${grade}</button>`;
        }).join('')}
      </div>
      <p class="grade-filter-note" data-grade-filter-note role="status" aria-live="polite">${activeGradeFilter === 'all' ? `Showing all grades · ${total} lessons` : `Showing Grade ${activeGradeFilter} · ${gradeStats(Number(activeGradeFilter)).total} lessons`}</p>
      <ol class="lesson-list" data-course-list>
        ${courseItems.join('')}
      </ol>
      <div class="learn-search-empty" data-lesson-search-empty hidden>
        <strong>No lessons match.</strong>
        <p>Try another topic, like power chord, strumming or chords.</p>
        <button type="button" class="song-clear-btn learn-search-empty-clear" data-lesson-search-clear-empty>Clear search</button>
      </div>
      <p class="page-note">Progress saves on this phone. Tap any lesson to open it again.</p>
    </section>

    <section class="learn-lane-card" aria-labelledby="learn-lane-title">
      <p class="eyebrow">New · Scrolling lane</p>
      <h2 id="learn-lane-title">Play in time with the scrolling lane</h2>
      <p>Notes and chords roll to the orange line. Use it on lesson drills and easy songs. The mic can score your hits, or switch scoring off for silent practice.</p>
      <a class="btn btn-secondary btn-block" href="#/lane">Open the scrolling lane ${icon('arrowRight')}</a>
    </section>`;

  const gradeButtons = Array.from(view.querySelectorAll('[data-grade-filter]'));
  const gradeNote = view.querySelector('[data-grade-filter-note]');
  const gradeHeads = Array.from(view.querySelectorAll('[data-grade-head]'));
  const gradeLessons = Array.from(view.querySelectorAll('[data-lesson-grade]'));
  const searchCard = view.querySelector('[data-learn-search-card]');
  const searchInput = view.querySelector('[data-lesson-search]');
  const searchClear = view.querySelector('[data-lesson-search-clear]');
  const searchClearEmpty = view.querySelector('[data-lesson-search-clear-empty]');
  const searchCount = view.querySelector('[data-lesson-search-count]');
  const searchEmpty = view.querySelector('[data-lesson-search-empty]');
  const courseSection = view.querySelector('.course-section');
  const courseMeta = view.querySelector('[data-course-meta]');
  const gradeFilterRow = view.querySelector('[data-grade-filter-row]');
  const normalNodes = Array.from(view.children).filter((node) => node !== searchCard && node !== courseSection && !node.classList.contains('topline'));

  function paintGradeFilter() {
    const selected = activeGradeFilter;
    const all = selected === 'all';
    gradeHeads.forEach((item) => {
      item.hidden = !all && item.dataset.gradeHead !== selected;
    });
    gradeLessons.forEach((item) => {
      item.hidden = !all && item.dataset.lessonGrade !== selected;
    });
    gradeButtons.forEach((btn) => {
      const on = btn.dataset.gradeFilter === selected;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (gradeNote) {
      gradeNote.textContent = all
        ? `Showing all grades · ${total} lessons`
        : `Showing Grade ${selected} · ${gradeStats(Number(selected)).total} lessons`;
    }
  }

  gradeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeGradeFilter = btn.dataset.gradeFilter === 'all' ? 'all' : btn.dataset.gradeFilter;
      paintGradeFilter();
    });
  });
  paintGradeFilter();

  const randomBtn = view.querySelector('[data-learn-random-lesson]');
  if (randomBtn) {
    randomBtn.addEventListener('click', () => {
      const lesson = pickRandomLesson();
      if (!lesson) return;
      window.location.hash = `#/lesson/${lesson.id}`;
    });
  }

  function lessonMatchesQuery(lesson, words) {
    const haystack = `${lesson.title || ''} ${lesson.subtitle || ''}`.toLowerCase();
    return words.every((word) => haystack.includes(word));
  }

  function paintLessonSearch() {
    const raw = searchInput ? searchInput.value : '';
    const query = raw.trim().toLowerCase();
    const searching = query.length > 0;
    if (searchClear) searchClear.hidden = !searching;
    if (!searching) {
      normalNodes.forEach((node) => { node.hidden = false; });
      if (gradeFilterRow) gradeFilterRow.hidden = false;
      if (gradeNote) gradeNote.hidden = false;
      if (courseMeta) courseMeta.hidden = false;
      if (searchCount) { searchCount.hidden = true; searchCount.textContent = ''; }
      if (searchEmpty) searchEmpty.hidden = true;
      paintGradeFilter();
      return;
    }
    const words = query.split(/\s+/).filter(Boolean);
    const matchedLessons = LESSONS.filter((lesson) => lessonMatchesQuery(lesson, words));
    const matchedIds = new Set(matchedLessons.map((lesson) => lesson.id));
    const matchedGrades = new Set(matchedLessons.map((lesson) => String(gradeOf(lesson))));
    normalNodes.forEach((node) => { node.hidden = true; });
    if (gradeFilterRow) gradeFilterRow.hidden = true;
    if (gradeNote) gradeNote.hidden = true;
    if (courseMeta) courseMeta.hidden = true;
    gradeHeads.forEach((item) => { item.hidden = !matchedGrades.has(item.dataset.gradeHead); });
    gradeLessons.forEach((item) => { item.hidden = !matchedIds.has(item.dataset.lessonId); });
    if (searchCount) {
      searchCount.textContent = `${matchedLessons.length} ${matchedLessons.length === 1 ? 'lesson matches' : 'lessons match'}`;
      searchCount.hidden = false;
    }
    if (searchEmpty) searchEmpty.hidden = matchedLessons.length > 0;
  }

  function clearLessonSearch() {
    if (!searchInput) return;
    searchInput.value = '';
    paintLessonSearch();
    searchInput.focus({ preventScroll: true });
  }

  if (searchInput) {
    searchInput.addEventListener('input', paintLessonSearch);
    searchInput.addEventListener('search', paintLessonSearch);
  }
  if (searchClear) searchClear.addEventListener('click', clearLessonSearch);
  if (searchClearEmpty) searchClearEmpty.addEventListener('click', clearLessonSearch);
  paintLessonSearch();

  const ideaBtn = view.querySelector('[data-practice-idea-done]');
  const ideaCard = view.querySelector('[data-practice-idea]');
  const ideaStatus = view.querySelector('[data-practice-idea-status]');
  if (ideaBtn) {
    ideaBtn.addEventListener('click', () => {
      const result = recordPracticeIdea();
      if (result.already) return;
      ideaBtn.disabled = true;
      ideaBtn.className = 'btn btn-done btn-block';
      ideaBtn.innerHTML = `${icon('check')} Done today`;
      if (ideaCard) ideaCard.classList.add('is-done');
      if (ideaStatus) ideaStatus.textContent = 'Done today. Come back tomorrow for a new one.';
      showToast(result.saved ? 'Practice idea done! Saved on this phone.' : 'Practice idea done! This phone did not save it.', 'ok');
    });
  }

  const cleanupDailyCheckIn = bindDailyCheckIn(view);
  const cleanupChordOfDay = bindChordOfDayCard(view, { cotd });
  const cleanupPracticeNext = bindPracticeNext(view, practiceNext);
  return () => {
    cleanupDailyCheckIn();
    cleanupChordOfDay();
    cleanupPracticeNext();
  };
}

export function renderLesson(view, lesson) {
  const index = LESSONS.findIndex((item) => item.id === lesson.id);
  const prev = index > 0 ? LESSONS[index - 1] : null;
  const next = index < LESSONS.length - 1 ? LESSONS[index + 1] : null;
  const total = LESSONS.length;
  const done = store.isDone(lesson.id);
  const count = doneCount();
  const { drill } = lesson;

  const steps = lesson.steps.map((step, stepIndex) => {
    const skipped = step.skip ? store.isSkipped(lesson.id, stepIndex) : false;
    const pattern = step.pattern ? `
        <div class="step-pattern" role="group" aria-label="${esc(step.pattern.label || 'Practice pattern')}">
          <span class="step-pattern-label">${esc(step.pattern.label || 'Pattern')}</span>
          <div class="step-pattern-items">${(step.pattern.items || []).map((item) => `<span class="step-pattern-item">${esc(item)}</span>`).join('')}</div>
        </div>` : '';
    const tab = step.tab ? `
        <div class="step-pattern step-tab" role="group" aria-label="${esc(step.tab.label || 'TAB example')}">
          <span class="step-pattern-label">${esc(step.tab.label || 'TAB example')}</span>
          <pre class="step-tab-lines">${esc((step.tab.lines || []).join('\n'))}</pre>
        </div>` : '';
    const tips = step.smallHands || step.lefty || step.ifHard ? `
        <div class="step-tips">
          ${step.smallHands ? `<p class="step-tip"><strong>Small hands:</strong> ${esc(step.smallHands)}</p>` : ''}
          ${step.lefty ? `<p class="step-tip"><strong>Left-handed:</strong> ${esc(step.lefty)}</p>` : ''}
          ${step.ifHard ? `<p class="step-tip"><strong>If it feels hard:</strong> ${esc(step.ifHard)}</p>` : ''}
        </div>` : '';
    const skip = step.skip ? `
      <div class="step-skip-row">
        <button type="button" class="step-skip-btn" data-skip-step="${stepIndex}" aria-pressed="${skipped ? 'true' : 'false'}">${skipped ? 'Bring it back' : 'Skip for now'}</button>
        <span class="step-skip-status" data-skip-status="${stepIndex}"${skipped ? '' : ' hidden'}>Skipped for now. ${esc(step.skip)} waits for you on the lesson card.</span>
      </div>` : '';
    return `
    <li class="step${skipped ? ' is-skipped' : ''}" data-step-index="${stepIndex}">
      <span class="step-n" aria-hidden="true">${stepIndex + 1}</span>
      <div class="step-main">
        <h3>${esc(step.title)}</h3>
        <p>${esc(step.text)}</p>
        ${pattern}
        ${tab}
        ${tips}
        ${step.link ? `<a class="inline-link" href="${esc(step.link.href)}">${esc(step.link.label)} ${icon('arrowRight')}</a>` : ''}
        ${step.strip ? stringStrip(step.strip) : ''}
        ${step.listen ? stepListenMarkup(step.listen, stepIndex) : ''}
      </div>
      ${step.diagrams ? `<div class="step-diagrams">${chordGrid(step.diagrams, { compact: true, hideTip: true })}</div>` : ''}
      ${skip}
    </li>`;
  }).join('');

  view.innerHTML = `
    ${detailTopbar('#/learn', 'All lessons', `<span class="top-chip"><span class="top-chip-dot" aria-hidden="true"></span><span data-top-done>${count}/${total} done</span></span>`)}
    <article class="lesson-view">
      <header class="lesson-hero">
        <span class="lesson-watermark" aria-hidden="true">${pad(lesson.number)}</span>
        <p class="eyebrow">Lesson ${lesson.number} of ${total} · ${lesson.minutes} min · ${esc(lesson.kicker)}</p>
        <h1>${esc(lesson.title)}</h1>
        <p class="lesson-intro">${esc(lesson.intro)}</p>
      </header>

      ${lessonPrintButtonMarkup()}

      ${listenCoachMarkup(lesson)}

      <ol class="steps-card">
        ${steps}
      </ol>

      <section class="drill-card" aria-labelledby="drill-title">
        <div class="drill-top">
          <span class="tag tag-yellow">Practice drill</span>
          <span class="drill-limit">${icon('clock')} ${formatDrillTime(drill.seconds)}</span>
        </div>
        <h2 id="drill-title">${esc(drill.title)}</h2>
        <p class="drill-goal">${esc(drill.goal)}</p>
        ${drill.bpm ? `<p class="drill-goal drill-bpm" data-drill-bpm><strong>BPM targets:</strong> ${esc(drill.bpm)}</p>` : ''}
        ${drill.diagrams ? `<div class="drill-chords">${chordGrid(drill.diagrams, { compact: true, hideTip: true })}</div>` : ''}
        ${drillMarkup(drill)}
        ${hasLaneForLesson(lesson.id) ? `<a class="btn btn-secondary btn-block drill-lane-link" href="#/lane/lesson/${lesson.id}" data-drill-lane-link>${icon('play')} Open this drill in the scrolling lane</a>` : ''}
        <p class="drill-tip"><strong>Tip:</strong> ${esc(drill.tip)}</p>
      </section>

      <section class="finish-card${done ? ' is-done' : ''}" data-finish-card aria-labelledby="finish-title">
        <span class="finish-check" aria-hidden="true">${icon('check')}</span>
        <div class="finish-copy">
          <p class="eyebrow" data-finish-eyebrow>${done ? 'Nice work' : 'Ready to tick it off?'}</p>
          <h2 id="finish-title" data-finish-title>${done ? 'Lesson complete!' : 'Finished the drill?'}</h2>
          <p data-finish-text>${done ? 'This lesson is saved on this phone.' : 'If you can do the drill, mark this lesson as done. It saves on this phone.'}</p>
        </div>
        <button type="button" class="btn ${done ? 'btn-done' : 'btn-primary'} btn-block" data-finish-btn${done ? ' disabled' : ''}>
          ${done ? `${icon('check')} Lesson done` : 'Mark lesson done'}
        </button>
        <button type="button" class="btn-text finish-undo" data-undo-btn${done ? '' : ' hidden'}>Undo</button>
      </section>

      <nav class="lesson-nav" aria-label="Lesson navigation">
        ${prev
          ? `<a class="btn btn-ghost" href="#/lesson/${prev.id}">${icon('arrowLeft')} Lesson ${prev.number}</a>`
          : `<a class="btn btn-ghost" href="#/learn">${icon('arrowLeft')} Course</a>`}
        ${next
          ? `<a class="btn btn-secondary btn-next" href="#/lesson/${next.id}">Next: ${esc(next.title)} ${icon('arrowRight')}</a>`
          : `<a class="btn btn-secondary btn-next" href="#/songs">Try a song ${icon('arrowRight')}</a>`}
      </nav>
    </article>`;

  const drillController = createDrill(view, drill, { lessonId: lesson.id });
  const destroyLessonPrint = bindLessonPrint(view, lesson);
  const card = view.querySelector('[data-finish-card]');
  const finishBtn = view.querySelector('[data-finish-btn]');
  const undoBtn = view.querySelector('[data-undo-btn]');
  const topDone = view.querySelector('[data-top-done]');
  const eyebrow = view.querySelector('[data-finish-eyebrow]');
  const title = view.querySelector('[data-finish-title]');
  const text = view.querySelector('[data-finish-text]');

  function paintFinish(isDone) {
    card.classList.toggle('is-done', isDone);
    eyebrow.textContent = isDone ? 'Nice work' : 'Ready to tick it off?';
    title.textContent = isDone ? 'Lesson complete!' : 'Finished the drill?';
    text.textContent = isDone
      ? 'This lesson is saved on this phone.'
      : 'If you can do the drill, mark this lesson as done. It saves on this phone.';
    finishBtn.className = `btn ${isDone ? 'btn-done' : 'btn-primary'} btn-block`;
    finishBtn.innerHTML = isDone ? `${icon('check')} Lesson done` : 'Mark lesson done';
    finishBtn.disabled = isDone;
    undoBtn.hidden = !isDone;
    topDone.textContent = `${doneCount()}/${total} done`;
  }

  function onFinish() {
    if (store.isDone(lesson.id)) return;
    const saved = store.markDone(lesson.id);
    recordLessonDone(lesson.id);
    paintFinish(true);
    playSuccess();
    showToast(saved ? 'Lesson saved on this phone. Nice work!' : 'Lesson ticked off. This browser did not let the app save it.');
  }

  function onUndo() {
    store.unmarkDone(lesson.id);
    paintFinish(false);
    showToast('Lesson marked as not done.');
  }

  finishBtn.addEventListener('click', onFinish);
  undoBtn.addEventListener('click', onUndo);

  function onSkipClick(event) {
    const btn = event.currentTarget;
    const stepIndex = Number(btn.dataset.skipStep);
    const step = lesson.steps[stepIndex];
    if (!step || !step.skip) return;
    const willSkip = !store.isSkipped(lesson.id, stepIndex);
    const saved = willSkip ? store.skipStep(lesson.id, stepIndex) : store.unskipStep(lesson.id, stepIndex);
    btn.textContent = willSkip ? 'Bring it back' : 'Skip for now';
    btn.setAttribute('aria-pressed', willSkip ? 'true' : 'false');
    const li = btn.closest('.step');
    if (li) li.classList.toggle('is-skipped', willSkip);
    const status = view.querySelector(`[data-skip-status="${stepIndex}"]`);
    if (status) status.hidden = !willSkip;
    if (!saved) {
      showToast('This browser did not let the app save it.');
      return;
    }
    showToast(willSkip
      ? `${step.skip} skipped for now. It waits for you on the lesson card.`
      : `${step.skip} is back in this lesson.`);
  }

  const skipButtons = Array.from(view.querySelectorAll('[data-skip-step]'));
  skipButtons.forEach((btn) => btn.addEventListener('click', onSkipClick));

  const listenController = setupLessonListening({
    view,
    lesson,
    onAllDone() {
      if (!store.isDone(lesson.id)) {
        const saved = store.markDone(lesson.id);
        recordLessonDone(lesson.id);
        paintFinish(true);
        playSuccess();
        showToast(saved
          ? 'All Mic checks ticked. Lesson saved on this phone!'
          : 'All Mic checks ticked. This browser did not let the app save it.', 'ok');
      } else {
        paintFinish(true);
      }
    }
  });

  return () => {
    destroyLessonPrint();
    listenController.destroy();
    drillController.destroy();
    finishBtn.removeEventListener('click', onFinish);
    undoBtn.removeEventListener('click', onUndo);
    skipButtons.forEach((btn) => btn.removeEventListener('click', onSkipClick));
  };
}
