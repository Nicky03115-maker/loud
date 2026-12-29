// Me tab: progress, home-screen steps, and a way to start again.

import { LESSONS } from '../data.js';
import { LOOK_THEMES, PACK_THEMES, store } from '../store.js';
import { esc, topbar } from '../ui.js';
import { icon } from '../icons.js';
import { showToast } from '../toast.js';
import { playShred, playStep } from '../sound.js';
import { getExtras, getPracticeCalendar } from '../extras.js';
import { themePreviewMarkup, themeSwatchMarkup } from '../shop.js';
import { getWakeLockInfo, refreshWakeLock, subscribeWakeLock } from '../wake-lock.js';
import { runnerEntryHref } from '../setlist-runner.js';

const SHRED_MOVES = [
  { riff: 'CHUGGA CHUGGA!', move: 'Palm-mute chug', tip: 'Chug four times like a tiny angry train. Then stop.' },
  { riff: 'WIDDLY-WIDDLY!', move: 'Windmill strum', tip: 'Swing your strumming arm in a big circle. Watch the lamp.' },
  { riff: 'BWOOOOW!', move: 'Pick slide', tip: 'Slide your pick down the low string. Make a dinosaur noise.' },
  { riff: 'DUN-DUN-DUN!', move: 'Power stance', tip: 'Feet wide. Frown like a thundercloud. One big chord.' },
  { riff: 'SKREEE!', move: 'One-leg solo', tip: 'Lift one foot and play the fastest solo in your head.' },
  { riff: 'WEE-WOO-WEE!', move: 'Behind-the-head bend', tip: 'Pretend the guitar is behind your head. Bend a huge note.' },
  { riff: 'RUMBLE-RUMBLE!', move: 'Neck dive', tip: 'Dip the headstock down and let the low string growl.' },
  { riff: 'TAP-TAP-TAP!', move: 'Two-hand tapping', tip: 'Tap your fingers on the desk like a tiny drum solo.' },
  { riff: 'ZOOM-ZOOM!', move: 'Stage spin', tip: 'Spin on the spot once. Land on the beat.' },
  { riff: 'Grrrr-CHUG!', move: 'Duck face riff', tip: 'Pull the face of a rock star and nod slowly.' }
];

const CHORD_TEXT_OPTIONS = [
  { id: 'small', label: 'Small' },
  { id: 'medium', label: 'Medium' },
  { id: 'large', label: 'Large' }
];
const CHORD_TEXT_STATES = {
  small: 'Small. Chord names use less space on song pages and print sheets.',
  medium: 'Medium. Chord names use the normal size on song pages and print sheets.',
  large: 'Large. Chord names are bigger on song pages and print sheets.'
};

const ALL_THEMES = [...LOOK_THEMES, ...PACK_THEMES];

function lookMarkup(look) {
  const themes = ALL_THEMES;
  const chordTextSize = look.chordTextSize || 'medium';
  return `
    <section class="sheet look-card" aria-labelledby="look-title" data-look-card>
      <div class="section-head">
        <div>
          <p class="eyebrow">Look and feel</p>
          <h2 id="look-title">Make LOUD yours</h2>
        </div>
      </div>
      <p class="section-copy">Pick a color theme. It changes every tab and the tuner, and saves on this phone. All ${themes.length} color themes are ready to use.</p>
      ${themePreviewMarkup(themes.find((theme) => theme.id === look.theme) || themes[0])}
      <div class="theme-grid" role="group" aria-label="Color theme">
        ${themes.map((theme) => `
          <button type="button" class="theme-pick${theme.id === look.theme ? ' is-active' : ''}" data-theme-pick="${theme.id}" aria-pressed="${theme.id === look.theme ? 'true' : 'false'}" title="${esc(theme.note)}" aria-label="${esc(theme.name)}. ${esc(theme.note)}">
            ${themeSwatchMarkup(theme)}
            <span class="theme-pick-copy"><strong>${esc(theme.name)}</strong><small>${esc(theme.note)}</small></span>
            <span class="theme-tick" data-theme-tick aria-hidden="true">${theme.id === look.theme ? icon('check') : ''}</span>
          </button>`).join('')}
      </div>
      <label class="switch-row big-text-row" for="big-text-switch">
        <span class="switch-copy">
          <span class="switch-title">Bigger text</span>
          <span class="switch-sub">Make all text and buttons larger and easier to read.</span>
        </span>
        <input id="big-text-switch" type="checkbox" role="switch" data-big-text-toggle${look.bigText ? ' checked' : ''}>
        <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
      </label>
      <p class="fineprint" data-big-text-state>${look.bigText ? 'On. Text and buttons are larger.' : 'Off. Normal text size.'}</p>
      <div class="chord-text-setting" data-chord-text-setting>
        <p class="eyebrow">Chord chart text</p>
        <p class="chord-text-label" id="chord-text-label">Chord chart size</p>
        <p class="chord-text-copy" id="chord-text-copy">Change the chord names in the song chord chart and on printed chord sheets.</p>
        <div class="chord-text-picker" role="group" aria-labelledby="chord-text-label">
          ${CHORD_TEXT_OPTIONS.map((option) => {
            const on = chordTextSize === option.id;
            return `<button type="button" class="chord-text-btn${on ? ' is-active' : ''}" data-chord-text-size="${option.id}" aria-pressed="${on ? 'true' : 'false'}">${esc(option.label)}</button>`;
          }).join('')}
        </div>
        <p class="fineprint chord-text-state" data-chord-text-state aria-live="polite">${esc(CHORD_TEXT_STATES[chordTextSize] || CHORD_TEXT_STATES.medium)}</p>
      </div>
    </section>`;
}

function calendarMarkup(calendar, extras) {
  const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const cells = calendar.cells.map((cell) => {
    if (!cell) return '<span class="cal-day is-blank" aria-hidden="true"></span>';
    const classes = `cal-day${cell.done ? ' is-done' : ''}${cell.today ? ' is-today' : ''}${cell.future ? ' is-future' : ''}`;
    const label = `${cell.label}${cell.done ? ', practiced' : ''}${cell.today ? ', today' : ''}`;
    return `<span class="${classes}" role="gridcell"${cell.today ? ' aria-current="date"' : ''} aria-label="${esc(label)}"><span class="cal-num">${cell.day}</span>${cell.done ? '<span class="cal-dot" aria-hidden="true"></span>' : ''}</span>`;
  }).join('');
  return `
    <section class="sheet streak-calendar-card" aria-labelledby="calendar-title" data-streak-calendar>
      <div class="section-head">
        <div>
          <p class="eyebrow">Streak calendar</p>
          <h2 id="calendar-title">Practice days</h2>
        </div>
        <span class="tag tag-yellow" data-calendar-month>${esc(calendar.monthLabel)}</span>
      </div>
      <div class="calendar-stats">
        <div class="calendar-stat">
          <span class="me-extra-icon" aria-hidden="true">${icon('flame')}</span>
          <span class="me-extra-label">Current streak</span>
          <strong data-current-streak>${extras.currentStreak} <small>${extras.currentStreak === 1 ? 'day' : 'days'}</small></strong>
        </div>
        <div class="calendar-stat">
          <span class="me-extra-icon" aria-hidden="true">${icon('trophy')}</span>
          <span class="me-extra-label">Best streak</span>
          <strong data-best-streak>${extras.bestStreak} <small>${extras.bestStreak === 1 ? 'day' : 'days'}</small></strong>
        </div>
      </div>
      <div class="streak-calendar" role="grid" aria-label="${esc(calendar.monthLabel)} practice calendar. ${calendar.practiced} ${calendar.practiced === 1 ? 'day' : 'days'} marked.">
        <div class="cal-weekdays" role="row">${calendar.weekdays.map((letter, index) => `<span role="columnheader" aria-label="${dayNames[index]}">${letter}</span>`).join('')}</div>
        <div class="cal-grid" role="rowgroup">${cells}</div>
      </div>
      <div class="cal-legend"><span><i class="cal-legend-dot" aria-hidden="true"></i> Filled day = practiced</span><span>${extras.todayDone ? 'Today is done.' : 'Play today to mark it.'}</span></div>
      <p class="fineprint">A streak counts days in a row. Everything saves on this phone.</p>
    </section>`;
}

const BACKUP_KEY = 'loud.backup.v1';
const BACKUP_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
// Progress only: no theme, look, sound, backup date or unknown local keys.
const PROGRESS_BACKUP_KEYS = [
  'loud.progress.v1',
  'loud.knownChords.v1',
  'loud.songNotes.v1',
  'loud.practiceLog.v1',
  'loud.setlist.v1',
  'loud.songPractice.v1',
  'loud.songOpened.v1',
  'loud.recentSongs.v1',
  'loud.gear.v1',
  'loud.goals.v1',
  'loud.dailyPlan.v1',
  'loud.metronome.v1',
  'loud.drumBeat.v1',
  'loud.tunerTuning.v1',
  'loud.tunerCalibration.v1',
  'loud.tunerCalibrationAuto.v1',
  'loud.tunerInTuneRange.v1',
  'loud.chordCalibration.v1',
  'loud.chordQuiz.v1',
  'loud.chordChanges.v1',
  'loud.capo.v1',
  'loud.practiceTimer.v1',
  'loud.chordShape.v1',
  'loud.earTraining.v1',
  'loud.chordEar.v1',
  'loud.today.v1',
  'loud.extras.v1',
  'loud.songMarks.v1',
  'loud.sectionMarks.v1',
  'loud.chordLibraryMarks.v1',
  'loud.riffCourse.v1',
  'loud.chordTrainer.v1',
  'loud.fretQuiz.v1',
  'loud.rhythmTap.v1',
  'loud.chordOfDay.v1',
  'loud.songOfDay.v1',
  'loud.speedBuilder.v1',
  'loud.singLab.v1'
];
const PROGRESS_BACKUP_SET = new Set(PROGRESS_BACKUP_KEYS);

function backupDateStamp(now = new Date()) {
  const pad = (value) => String(value).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function readBackupDate(value) {
  if (typeof value !== 'string') return '';
  let raw = value.trim();
  if (!raw) return '';
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed === 'string') raw = parsed;
    else if (parsed && typeof parsed === 'object' && typeof parsed.date === 'string') raw = parsed.date;
  } catch {
    // Plain date text is accepted too.
  }
  const match = /(\d{4})-(\d{2})-(\d{2})/.exec(raw);
  return match ? `${match[1]}-${match[2]}-${match[3]}` : '';
}

function formatBackupDate(stamp) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(stamp || ''));
  if (!match) return '';
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return '';
  return `${BACKUP_MONTHS[month - 1]} ${day}, ${year}`;
}

function readLastBackupDate() {
  try {
    return readBackupDate(localStorage.getItem(BACKUP_KEY));
  } catch {
    return '';
  }
}

function lastBackupLineText() {
  const label = formatBackupDate(readLastBackupDate());
  return label ? `Last backup: ${label}` : 'Last backup: Not saved yet.';
}

function backupFileDate(file, backupData) {
  const name = String(file && file.name ? file.name : '');
  const fromName = /(\d{4})-(\d{2})-(\d{2})/.exec(name);
  if (fromName) return `${fromName[1]}-${fromName[2]}-${fromName[3]}`;
  if (file && Number.isFinite(file.lastModified) && file.lastModified > 0) return backupDateStamp(new Date(file.lastModified));
  return readBackupDate(backupData && backupData[BACKUP_KEY]);
}

function collectLoudBackup() {
  const data = {};
  for (const key of PROGRESS_BACKUP_KEYS) {
    try {
      const value = localStorage.getItem(key);
      if (typeof value !== 'string' || !value.trim()) continue;
      try {
        JSON.parse(value);
      } catch {
        continue;
      }
      data[key] = value;
    } catch {
      // Skip keys this browser will not let us read.
    }
  }
  return data;
}

function parseBackupProgress(text) {
  const raw = String(text || '').trim();
  if (!raw) throw new Error('Paste a progress copy or choose a file first.');
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    throw new Error('That copy is not valid progress JSON.');
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('That is not a LOUD progress file.');
  }
  const entries = {};
  for (const key of PROGRESS_BACKUP_KEYS) {
    if (!Object.prototype.hasOwnProperty.call(data, key)) continue;
    const value = data[key];
    if (typeof value !== 'string' || !value.trim()) continue;
    try {
      JSON.parse(value);
    } catch {
      continue;
    }
    entries[key] = value;
  }
  if (!Object.keys(entries).length) {
    throw new Error('That copy has no progress LOUD can restore.');
  }
  return entries;
}

function backupProgressCounts(entries) {
  const readEntry = (key) => {
    if (!entries || typeof entries[key] !== 'string') return null;
    try {
      return JSON.parse(entries[key]);
    } catch {
      return null;
    }
  };
  const known = readEntry('loud.knownChords.v1');
  const knownList = Array.isArray(known) ? known : (known && Array.isArray(known.chords) ? known.chords : []);
  const knownChords = knownList.filter((name) => typeof name === 'string' && name.trim()).length;
  const log = readEntry('loud.practiceLog.v1');
  const practiceSessions = Array.isArray(log) ? log.length : (log && Array.isArray(log.sessions) ? log.sessions.length : 0);
  const practice = readEntry('loud.songPractice.v1');
  let songTicks = 0;
  if (practice && typeof practice === 'object' && !Array.isArray(practice)) {
    const maps = [];
    if (practice.steps && typeof practice.steps === 'object' && !Array.isArray(practice.steps)) maps.push(practice.steps);
    if (practice.songs && typeof practice.songs === 'object' && !Array.isArray(practice.songs)) maps.push(practice.songs);
    if (!maps.length) {
      const legacy = {};
      for (const [key, value] of Object.entries(practice)) {
        if (key !== 'updatedAt' && value && typeof value === 'object' && !Array.isArray(value)) legacy[key] = value;
      }
      if (Object.keys(legacy).length) maps.push(legacy);
    }
    for (const map of maps) {
      for (const marks of Object.values(map)) {
        if (!marks || typeof marks !== 'object' || Array.isArray(marks)) continue;
        songTicks += Object.values(marks).filter(Boolean).length;
      }
    }
  }
  return { knownChords, practiceSessions, songTicks };
}

function backupSummaryText(entries) {
  const counts = backupProgressCounts(entries);
  const chordWord = counts.knownChords === 1 ? 'chord' : 'chords';
  const sessionWord = counts.practiceSessions === 1 ? 'session' : 'sessions';
  const tickWord = counts.songTicks === 1 ? 'tick' : 'ticks';
  return `${counts.knownChords} known ${chordWord}, ${counts.practiceSessions} practice ${sessionWord}, ${counts.songTicks} song ${tickWord}`;
}

function readBackupText(file) {
  if (file && typeof file.text === 'function') return file.text();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error || new Error('Could not read file'));
    reader.readAsText(file);
  });
}

export function renderMe(view) {
  const total = LESSONS.length;
  const done = LESSONS.filter((lesson) => store.isDone(lesson.id)).length;
  const percent = Math.round((done / total) * 100);
  const next = LESSONS.find((lesson) => !store.isDone(lesson.id)) || null;
  const gear = store.getGear();
  const leftHanded = store.getLeftHanded();
  const soundOn = store.getSoundOn();
  const keepAwake = store.getKeepAwake();
  const wakeInfo = getWakeLockInfo();
  const keepAwakeNote = wakeInfo.supported
    ? 'This device could not keep the screen on right now.'
    : 'This device cannot keep the screen on.';
  const extras = getExtras();
  const look = store.getLook();
  const calendar = getPracticeCalendar();

  view.innerHTML = `
    ${topbar('Saved on this phone')}
    <header class="page-head me-head">
      <p class="eyebrow">Your corner</p>
      <h1 class="page-title">Hey, Nicky.</h1>
      <p class="page-lede">This is your guitar corner. It stays on this phone. No account. No cloud.</p>
      <p class="me-today-row"><a class="me-today-link" href="#/today" data-me-today-link>${icon('check')} Today <span>4-step plan</span> ${icon('arrowRight')}</a></p>
    </header>

    <section class="me-progress-card" aria-label="Your progress">
      <div class="me-progress-body">
        <div class="ring" style="--p:${percent}%" role="img" aria-label="${done} of ${total} lessons done, ${percent} percent">
          <div class="ring-inner"><strong>${percent}%</strong><span>${done}/${total}</span></div>
        </div>
        <div class="me-progress-copy">
          <p class="eyebrow">Your progress</p>
          <h2>${done === 0 ? 'Your first lesson is ready.' : done === total ? 'Course complete!' : `${done} of ${total} lessons done.`}</h2>
          <p>${next ? `Next up: ${esc(next.title)} · ${next.minutes} min.` : 'You finished every lesson. Pick a song and make some noise.'}</p>
        </div>
      </div>
      <div class="stat-grid me-stat-grid">
        <div class="stat-card">
          <span class="stat-label">Lessons done</span>
          <strong>${done}<small>/${total}</small></strong>
        </div>
        <div class="stat-card">
          <span class="stat-label">Course complete</span>
          <strong>${percent}<small>%</small></strong>
        </div>
      </div>
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}" aria-label="Course progress"><span style="width:${percent}%"></span></div>
    </section>

    <section class="sheet gear-mini-card" data-me-gear-card>
      <div class="section-head">
        <div>
          <p class="eyebrow">My gear</p>
          <h2>${gear.nickname ? esc(gear.nickname) : 'Your guitar and amp'}</h2>
        </div>
        <span class="tag tag-ghost">Left-handed</span>
      </div>
      <p class="gear-mini-lede">See your setup picture, plug-in steps, sound setup and care.</p>
      <dl class="gear-summary">
        <div>
          <dt>Guitar</dt>
          <dd>${gear.guitar ? esc(gear.guitar) : 'Not set yet'}</dd>
        </div>
        <div>
          <dt>Amp</dt>
          <dd>${gear.amp ? esc(gear.amp) : 'Not set yet'}</dd>
        </div>
      </dl>
      ${gear.note ? `<p class="fineprint">Note: ${esc(gear.note)}</p>` : ''}
      <a class="btn btn-primary btn-block" href="#/me/gear">Open my gear ${icon('arrowRight')}</a>
    </section>

    <section class="sheet me-progress-link-card" data-me-progress-card>
      <div class="section-head">
        <div>
          <p class="eyebrow">My progress</p>
          <h2>See how far you have come</h2>
        </div>
        <span class="tag tag-ghost">Saved</span>
      </div>
      <p class="gear-mini-lede">Songs learned, lessons done, streaks, goals and practice minutes in one place.</p>
      <a class="btn btn-primary btn-block" href="#/my-progress" data-my-progress-link>Open my progress ${icon('arrowRight')}</a>
      <a class="btn btn-secondary btn-block me-history-link" href="#/practice-history" data-me-history-link>Practice history ${icon('arrowRight')}</a>
      <div class="me-setlist-links">
        <a class="btn btn-secondary" href="#/setlist" data-me-setlist-link>My setlist</a>
        <a class="btn btn-secondary" href="${runnerEntryHref()}" data-me-setlist-practice-link>Practice setlist</a>
      </div>
    </section>

    ${lookMarkup(look)}

    ${calendarMarkup(calendar, extras)}

    <section class="sheet me-extras-card" aria-labelledby="me-extras-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Extras</p>
          <h2 id="me-extras-title">Streaks and practice</h2>
        </div>
      </div>
      <div class="me-extras-stats">
        <div class="me-extra-stat">
          <span class="me-extra-icon" aria-hidden="true">${icon('flame')}</span>
          <span class="me-extra-label">Current streak</span>
          <strong>${extras.currentStreak} <small>${extras.currentStreak === 1 ? 'day' : 'days'}</small></strong>
        </div>
        <div class="me-extra-stat">
          <span class="me-extra-icon" aria-hidden="true">${icon('trophy')}</span>
          <span class="me-extra-label">Best streak</span>
          <strong>${extras.bestStreak} <small>${extras.bestStreak === 1 ? 'day' : 'days'}</small></strong>
        </div>
      </div>
      <div class="me-extras-links">
        <a class="btn btn-primary" href="#/me/game">${icon('game')} Riff Rush <small>3 levels · 45 seconds</small></a>
        <a class="btn btn-secondary" href="#/my-progress">${icon('star')} My progress <small>Real practice stats</small></a>
      </div>
      <p class="fineprint">Streaks save on this phone. Each practice day counts once.</p>
    </section>

    <section class="sheet next-step-card">
      <p class="eyebrow">Next step</p>
      ${next
        ? `<h2>Lesson ${next.number}: ${esc(next.title)}</h2>
           <p>${esc(next.subtitle)}. ${next.minutes} min.</p>
           <a class="btn btn-primary btn-block" href="#/lesson/${next.id}">Open lesson ${next.number} ${icon('arrowRight')}</a>`
        : `<h2>Course complete!</h2>
           <p>You finished all ${total} lessons. Play a song and make some noise.</p>
           <a class="btn btn-primary btn-block" href="#/songs">Pick a song ${icon('arrowRight')}</a>`}
    </section>

    <section class="sheet setting-card">
      <p class="eyebrow">Handedness</p>
      <h2>Left-handed mode</h2>
      <label class="switch-row" for="left-handed-switch">
        <span class="switch-copy">
          <span class="switch-title">Left-handed mode</span>
          <span class="switch-sub">Mirror chord diagrams, tabs and the tuner headstock.</span>
        </span>
        <input id="left-handed-switch" type="checkbox" role="switch" data-left-handed-toggle${leftHanded ? ' checked' : ''}>
        <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
      </label>
      <p class="fineprint" data-left-handed-state>${leftHanded ? 'On. Diagrams and tabs are mirrored for you.' : 'Off. Diagrams and tabs show the right-handed view.'}</p>
    </section>

    <section class="sheet setting-card sound-card">
      <p class="eyebrow">Sound and feel</p>
      <h2>App sounds</h2>
      <label class="switch-row" for="sound-switch">
        <span class="switch-copy">
          <span class="switch-title">Taps and chimes</span>
          <span class="switch-sub">Short ticks on taps and a small chime when you pass a step or song.</span>
        </span>
        <input id="sound-switch" type="checkbox" role="switch" data-sound-toggle${soundOn ? ' checked' : ''}>
        <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
      </label>
      <p class="fineprint" data-sound-state>${soundOn ? 'On. Sounds stay quiet while the mic is listening.' : 'Off. The app is silent.'}</p>
    </section>

    <section class="sheet setting-card keep-awake-card" aria-labelledby="keep-awake-title" data-keep-awake-card>
      <p class="eyebrow">Screen</p>
      <h2 id="keep-awake-title">Keep the screen on</h2>
      <label class="switch-row" for="keep-awake-switch">
        <span class="switch-copy">
          <span class="switch-title">Keep the screen on while I practice</span>
          <span class="switch-sub">Stops the screen going dark on the practice timer, the metronome, a lesson and a song page.</span>
        </span>
        <input id="keep-awake-switch" type="checkbox" role="switch" data-keep-awake-toggle${keepAwake ? ' checked' : ''}>
        <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
      </label>
      <p class="fineprint keep-awake-note" data-keep-awake-note${wakeInfo.supported && !wakeInfo.failed ? ' hidden' : ''}>${esc(keepAwakeNote)}</p>
    </section>

    <section class="sheet setting-card cal-entry-card" aria-labelledby="me-cal-title">
      <p class="eyebrow">Calibration</p>
      <h2 id="me-cal-title">Calibration</h2>
      <p class="cal-entry-copy">Teach LOUD how your guitar sounds, or set the numbers by hand.</p>
      <div class="cal-entry-links">
        <a class="cal-entry-link" href="#/me/calibration/tuner">
          <span class="cal-entry-icon" aria-hidden="true">${icon('wave')}</span>
          <span class="cal-entry-text"><strong>Tuner calibration</strong><small>Auto listen or manual cents for six strings.</small></span>
          <span class="cal-entry-arrow" aria-hidden="true">${icon('arrowRight')}</span>
        </a>
        <a class="cal-entry-link" href="#/me/calibration/chords">
          <span class="cal-entry-icon" aria-hidden="true">${icon('grid')}</span>
          <span class="cal-entry-text"><strong>Chord calibration</strong><small>Auto learn your chord sound or set match numbers.</small></span>
          <span class="cal-entry-arrow" aria-hidden="true">${icon('arrowRight')}</span>
        </a>
      </div>
    </section>

    <section class="sheet shred-card" aria-labelledby="shred-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Shred button</p>
          <h2 id="shred-title">Need a silly break?</h2>
        </div>
        <span class="tag tag-yellow">No mic</span>
      </div>
      <p class="shred-lede">Press the button for a random air-guitar move. No mic. No guitar needed. It is just for fun.</p>
      <div class="shred-result" data-shred-result aria-live="polite">
        <span class="shred-riff" data-shred-riff>READY?</span>
        <strong data-shred-move>Hit the button</strong>
        <p data-shred-tip>No guitar needed. No mic. Just noise in your head.</p>
      </div>
      <button type="button" class="btn btn-primary btn-block shred-btn" data-shred-btn>${icon('bolt')} Hit the shred button</button>
    </section>

    <section class="sheet install-card">
      <p class="eyebrow">Home screen</p>
      <h2>Put LOUD on your iPhone</h2>
      <ol class="install-steps">
        <li><span>1</span><p>Open this page in <strong>Safari</strong>.</p></li>
        <li><span>2</span><p>Tap the <strong>Share</strong> button. It is the square with an arrow pointing up.</p></li>
        <li><span>3</span><p>Scroll down and tap <strong>Add to Home Screen</strong>, then tap <strong>Add</strong>.</p></li>
      </ol>
      <p class="fineprint">After the first load, the app works without internet. Song videos still need internet.</p>
    </section>

    <section class="sheet about-card">
      <p class="eyebrow">About</p>
      <h2>Free, loud, and yours.</h2>
      <p>No sign-in. No accounts. No ads. Nothing to pay. Your progress is saved in this browser on this phone.</p>
      <p class="fineprint hidden-trigger" data-version-line>LOUD · Version 1.0 · Piece 1</p>
    </section>

    ${done > 0 ? '<button type="button" class="btn btn-ghost btn-block reset-btn" data-reset-progress>Reset my progress</button>' : ''}

    <section class="sheet me-backup-card" aria-labelledby="me-backup-title" data-me-backup-card>
      <div class="section-head">
        <div>
          <p class="eyebrow">Backup</p>
          <h2 id="me-backup-title">Save and restore progress</h2>
        </div>
      </div>
      <div class="me-backup-actions">
        <button type="button" class="btn btn-primary" data-backup-save>${icon('download')} Save a copy of my progress</button>
        <button type="button" class="btn btn-secondary" data-backup-restore>${icon('reset')} Bring back my progress</button>
      </div>
      <p class="me-backup-help">Your progress file stays on your device. Nothing is uploaded anywhere.</p>
      <input type="file" class="me-backup-file" accept=".json,application/json" data-backup-file hidden>
      <p class="me-backup-last" data-backup-last aria-live="polite">${esc(lastBackupLineText())}</p>
      <div class="me-backup-paste">
        <label class="me-backup-paste-label" for="me-backup-paste">Or paste the backup text here</label>
        <textarea id="me-backup-paste" class="me-backup-paste-box" data-backup-paste rows="3" spellcheck="false" autocomplete="off" placeholder="Paste saved progress text"></textarea>
        <button type="button" class="btn btn-secondary me-backup-paste-btn" data-backup-paste-check>Check pasted text</button>
      </div>
      <p class="me-backup-error" data-backup-error role="alert" hidden></p>
      <div class="me-backup-preview" data-backup-preview hidden>
        <p class="me-backup-preview-title">Check this copy before you restore it</p>
        <p class="me-backup-summary" data-backup-summary></p>
        <p class="me-backup-preview-date" data-backup-preview-date hidden></p>
        <p class="me-backup-preview-note">This puts the progress in this copy back on this device. Your theme and the app files stay as they are.</p>
        <div class="me-backup-confirm-actions">
          <button type="button" class="btn btn-primary" data-backup-confirm>Restore this copy</button>
          <button type="button" class="btn btn-secondary" data-backup-cancel>Cancel</button>
        </div>
      </div>
      <p class="me-backup-result" data-backup-result role="status" aria-live="polite" hidden></p>
    </section>`;

  const leftSwitch = view.querySelector('[data-left-handed-toggle]');
  const leftState = view.querySelector('[data-left-handed-state]');
  if (leftSwitch) {
    leftSwitch.addEventListener('change', () => {
      const saved = store.setLeftHanded(leftSwitch.checked);
      if (leftState) {
        leftState.textContent = leftSwitch.checked
          ? 'On. Diagrams and tabs are mirrored for you.'
          : 'Off. Diagrams and tabs show the right-handed view.';
      }
      showToast(leftSwitch.checked ? 'Left-handed mode on.' : 'Left-handed mode off.', saved ? 'ok' : 'info');
    });
  }

  const soundSwitch = view.querySelector('[data-sound-toggle]');
  const soundState = view.querySelector('[data-sound-state]');
  if (soundSwitch) {
    soundSwitch.addEventListener('change', () => {
      const on = soundSwitch.checked;
      const saved = store.setSoundOn(on);
      if (soundState) soundState.textContent = on ? 'On. Sounds stay quiet while the mic is listening.' : 'Off. The app is silent.';
      if (on) playStep();
      showToast(on ? 'Sounds on.' : 'Sounds off.', saved ? 'ok' : 'info');
    });
  }

  const keepAwakeSwitch = view.querySelector('[data-keep-awake-toggle]');
  const keepAwakeNoteEl = view.querySelector('[data-keep-awake-note]');
  const updateKeepAwakeNote = (info = getWakeLockInfo()) => {
    if (!keepAwakeNoteEl) return;
    if (!info.supported) {
      keepAwakeNoteEl.textContent = 'This device cannot keep the screen on.';
      keepAwakeNoteEl.hidden = false;
    } else if (info.failed) {
      keepAwakeNoteEl.textContent = 'This device could not keep the screen on right now.';
      keepAwakeNoteEl.hidden = false;
    } else {
      keepAwakeNoteEl.hidden = true;
    }
  };
  const unsubscribeWakeLock = subscribeWakeLock(updateKeepAwakeNote);
  if (keepAwakeSwitch) {
    keepAwakeSwitch.addEventListener('change', () => {
      const on = keepAwakeSwitch.checked;
      const saved = store.setKeepAwake(on);
      refreshWakeLock();
      updateKeepAwakeNote();
      showToast(on ? 'Keep awake on.' : 'Keep awake off.', saved ? 'ok' : 'info');
    });
  }

  const themeButtons = Array.from(view.querySelectorAll('[data-theme-pick]'));
  themeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.themePick;
      const saved = store.setTheme(id);
      themeButtons.forEach((item) => {
        const on = item.dataset.themePick === id;
        item.classList.toggle('is-active', on);
        item.setAttribute('aria-pressed', on ? 'true' : 'false');
        const tick = item.querySelector('[data-theme-tick]');
        if (tick) tick.innerHTML = on ? icon('check') : '';
      });
      const picked = ALL_THEMES.find((theme) => theme.id === id);
      const preview = view.querySelector('[data-theme-preview]');
      const previewName = view.querySelector('[data-theme-preview-name]');
      if (preview && picked) preview.setAttribute('aria-label', `Live preview of ${picked.name}`);
      if (previewName && picked) previewName.textContent = picked.name;
      showToast(`Theme: ${picked ? picked.name : 'Dark'}.${saved ? '' : ' This browser did not save it.'}`, saved ? 'ok' : 'info');
    });
  });

  const bigSwitch = view.querySelector('[data-big-text-toggle]');
  const bigState = view.querySelector('[data-big-text-state]');
  if (bigSwitch) {
    bigSwitch.addEventListener('change', () => {
      const on = bigSwitch.checked;
      const saved = store.setBigText(on);
      if (bigState) bigState.textContent = on ? 'On. Text and buttons are larger.' : 'Off. Normal text size.';
      showToast(on ? 'Bigger text on.' : 'Bigger text off.', saved ? 'ok' : 'info');
    });
  }

  const chordButtons = [...view.querySelectorAll('[data-chord-text-size]')];
  const chordState = view.querySelector('[data-chord-text-state]');
  chordButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const size = button.dataset.chordTextSize;
      const saved = store.setChordTextSize(size);
      const current = store.getChordTextSize();
      chordButtons.forEach((item) => {
        const on = item.dataset.chordTextSize === current;
        item.classList.toggle('is-active', on);
        item.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (chordState) chordState.textContent = CHORD_TEXT_STATES[current] || CHORD_TEXT_STATES.medium;
      const label = CHORD_TEXT_OPTIONS.find((option) => option.id === current);
      showToast(`Chord chart text: ${label ? label.label : 'Medium'}.${saved ? '' : ' This browser did not save it.'}`, saved ? 'ok' : 'info');
    });
  });

  const shredBtn = view.querySelector('[data-shred-btn]');
  const shredResult = view.querySelector('[data-shred-result]');
  const shredRiffEl = view.querySelector('[data-shred-riff]');
  const shredMoveEl = view.querySelector('[data-shred-move]');
  const shredTipEl = view.querySelector('[data-shred-tip]');
  let lastShred = -1;
  if (shredBtn && shredResult) {
    shredBtn.addEventListener('click', () => {
      let index = Math.floor(Math.random() * SHRED_MOVES.length);
      if (index === lastShred) index = (index + 1) % SHRED_MOVES.length;
      lastShred = index;
      const pick = SHRED_MOVES[index];
      if (shredRiffEl) shredRiffEl.textContent = pick.riff;
      if (shredMoveEl) shredMoveEl.textContent = pick.move;
      if (shredTipEl) shredTipEl.textContent = pick.tip;
      shredResult.classList.remove('is-pop');
      void shredResult.offsetWidth;
      shredResult.classList.add('is-pop');
      shredBtn.classList.remove('is-hit');
      void shredBtn.offsetWidth;
      shredBtn.classList.add('is-hit');
      playShred();
    });
  }

  const reset = view.querySelector('[data-reset-progress]');
  if (reset) {
    reset.addEventListener('click', () => {
      const ok = window.confirm(`Reset your progress? All ${total} lessons will be marked as not done.`);
      if (!ok) return;
      store.resetProgress();
      showToast('Progress reset. Fresh start!');
      window.location.hash = '#/learn';
    });
  }

  const backupSave = view.querySelector('[data-backup-save]');
  const backupRestore = view.querySelector('[data-backup-restore]');
  const backupFile = view.querySelector('[data-backup-file]');
  const backupPaste = view.querySelector('[data-backup-paste]');
  const backupPasteCheck = view.querySelector('[data-backup-paste-check]');
  const backupPreview = view.querySelector('[data-backup-preview]');
  const backupSummary = view.querySelector('[data-backup-summary]');
  const backupPreviewDate = view.querySelector('[data-backup-preview-date]');
  const backupConfirm = view.querySelector('[data-backup-confirm]');
  const backupCancel = view.querySelector('[data-backup-cancel]');
  const backupError = view.querySelector('[data-backup-error]');
  const backupResult = view.querySelector('[data-backup-result]');
  let pendingBackup = null;

  function showBackupError(message) {
    pendingBackup = null;
    if (backupPreview) backupPreview.hidden = true;
    if (backupResult) {
      backupResult.hidden = true;
      backupResult.textContent = '';
    }
    if (backupError) {
      backupError.textContent = String(message || 'That progress copy could not be read.');
      backupError.hidden = false;
    }
  }

  function showBackupPreview(entries, dateLabel) {
    pendingBackup = entries;
    if (backupError) {
      backupError.hidden = true;
      backupError.textContent = '';
    }
    if (backupResult) {
      backupResult.hidden = true;
      backupResult.textContent = '';
    }
    if (backupSummary) backupSummary.textContent = backupSummaryText(entries);
    if (backupPreviewDate) {
      backupPreviewDate.textContent = dateLabel ? `Saved on ${dateLabel}` : '';
      backupPreviewDate.hidden = !dateLabel;
    }
    if (backupPreview) backupPreview.hidden = false;
    if (backupConfirm) backupConfirm.focus({ preventScroll: true });
  }

  function checkPastedBackup() {
    let entries;
    try {
      entries = parseBackupProgress(backupPaste ? backupPaste.value : '');
    } catch (error) {
      showBackupError(error && error.message ? error.message : 'That pasted text could not be read.');
      return;
    }
    showBackupPreview(entries, '');
  }

  if (backupSave) {
    backupSave.addEventListener('click', () => {
      try {
        const stamp = backupDateStamp();
        localStorage.setItem(BACKUP_KEY, stamp);
        const backup = collectLoudBackup();
        const lastLine = view.querySelector('[data-backup-last]');
        if (lastLine) lastLine.textContent = lastBackupLineText();
        if (backupPreview) backupPreview.hidden = true;
        if (backupError) backupError.hidden = true;
        if (backupResult) backupResult.hidden = true;
        pendingBackup = null;
        const fileName = `loud-progress-${stamp}.json`;
        const blob = new Blob([`${JSON.stringify(backup, null, 2)}\n`], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 5000);
        showToast('Progress copy saved.', 'ok');
      } catch (error) {
        showBackupError('Could not save a progress copy here.');
      }
    });
  }

  if (backupRestore && backupFile) {
    backupRestore.addEventListener('click', () => {
      if (backupPaste && backupPaste.value.trim()) {
        checkPastedBackup();
        return;
      }
      backupFile.value = '';
      backupFile.click();
    });
    backupFile.addEventListener('change', async () => {
      const file = backupFile.files && backupFile.files[0];
      if (!file) return;
      backupFile.value = '';
      let text;
      try {
        text = await readBackupText(file);
      } catch (error) {
        showBackupError('That file could not be read.');
        return;
      }
      let entries;
      try {
        entries = parseBackupProgress(text);
      } catch (error) {
        showBackupError(error && error.message ? error.message : 'That file is not a LOUD progress file.');
        return;
      }
      const dateLabel = formatBackupDate(backupFileDate(file, null));
      showBackupPreview(entries, dateLabel);
    });
  }

  if (backupPasteCheck) {
    backupPasteCheck.addEventListener('click', checkPastedBackup);
  }
  if (backupPaste) {
    backupPaste.addEventListener('input', () => {
      if (backupError) backupError.hidden = true;
    });
  }
  if (backupConfirm) {
    backupConfirm.addEventListener('click', () => {
      if (!pendingBackup) {
        showBackupError('Choose or paste a progress copy first.');
        return;
      }
      const entries = pendingBackup;
      let summary = '';
      try {
        for (const [key, value] of Object.entries(entries)) {
          if (!PROGRESS_BACKUP_SET.has(key)) continue;
          localStorage.setItem(key, value);
        }
        summary = backupSummaryText(entries);
      } catch (error) {
        showBackupError('Could not restore this progress copy on this device.');
        return;
      }
      pendingBackup = null;
      if (backupPreview) backupPreview.hidden = true;
      if (backupError) {
        backupError.hidden = true;
        backupError.textContent = '';
      }
      if (backupPaste) backupPaste.value = '';
      if (backupResult) {
        backupResult.textContent = `Progress restored: ${summary}.`;
        backupResult.hidden = false;
      }
    });
  }
  if (backupCancel) {
    backupCancel.addEventListener('click', () => {
      pendingBackup = null;
      if (backupPreview) backupPreview.hidden = true;
      if (backupError) backupError.hidden = true;
      if (backupResult) backupResult.hidden = true;
    });
  }

  // Hidden tuner calibration: tap the version line 5 times, or press and hold it.
  const versionLine = view.querySelector('[data-version-line]');
  let calTaps = 0;
  let calTapTimer = 0;
  let pressTimer = 0;

  function openCalibration() {
    window.clearTimeout(calTapTimer);
    calTapTimer = 0;
    calTaps = 0;
    window.clearTimeout(pressTimer);
    pressTimer = 0;
    window.location.hash = '#/me/calibration/tuner';
  }

  if (versionLine) {
    versionLine.addEventListener('click', () => {
      calTaps += 1;
      window.clearTimeout(calTapTimer);
      if (calTaps >= 5) {
        openCalibration();
        return;
      }
      calTapTimer = window.setTimeout(() => {
        calTaps = 0;
        calTapTimer = 0;
      }, 2600);
    });

    versionLine.addEventListener('pointerdown', () => {
      window.clearTimeout(pressTimer);
      pressTimer = window.setTimeout(openCalibration, 700);
    });
    const cancelPress = () => {
      window.clearTimeout(pressTimer);
      pressTimer = 0;
    };
    versionLine.addEventListener('pointerup', cancelPress);
    versionLine.addEventListener('pointercancel', cancelPress);
    versionLine.addEventListener('pointerleave', cancelPress);
  }

  return () => {
    unsubscribeWakeLock();
  };
}
