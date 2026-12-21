// Me tab: progress, home-screen steps, and a way to start again.

import { LESSONS } from '../data.js';
import { LOOK_THEMES, store } from '../store.js';
import { esc, topbar } from '../ui.js';
import { icon } from '../icons.js';
import { showToast } from '../toast.js';
import { playShred, playStep } from '../sound.js';
import { GAME_HIT_COINS, SHRED_COINS, SHRED_POINTS, getBadges, getExtras, getPracticeCalendar, recordShredPress } from '../extras.js';
import { avatarBadgeMarkup, getUnlockedThemePacks, themePreviewMarkup, themeSwatchMarkup } from '../shop.js';
import { getWakeLockInfo, refreshWakeLock, subscribeWakeLock } from '../wake-lock.js';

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

function lookMarkup(look, unlockedPacks = []) {
  const themes = [...LOOK_THEMES, ...unlockedPacks];
  const chordTextSize = look.chordTextSize || 'medium';
  return `
    <section class="sheet look-card" aria-labelledby="look-title" data-look-card>
      <div class="section-head">
        <div>
          <p class="eyebrow">Look and feel</p>
          <h2 id="look-title">Make LOUD yours</h2>
        </div>
      </div>
      <p class="section-copy">Pick a color theme. It changes every tab and the tuner, and saves on this phone. ${unlockedPacks.length} extra ${unlockedPacks.length === 1 ? 'color pack' : 'color packs'} unlocked. More colors and avatar items are in the Shop.</p>
      ${themePreviewMarkup(themes.find((theme) => theme.id === look.theme) || themes[0])}
      <div class="theme-grid" role="group" aria-label="Color theme">
        ${themes.map((theme) => `
          <button type="button" class="theme-pick${theme.id === look.theme ? ' is-active' : ''}" data-theme-pick="${theme.id}" aria-pressed="${theme.id === look.theme ? 'true' : 'false'}" title="${esc(theme.note)}" aria-label="${esc(theme.name)}. ${esc(theme.note)}">
            ${themeSwatchMarkup(theme)}
            <span class="theme-pick-copy"><strong>${esc(theme.name)}</strong><small>${esc(theme.note)}</small></span>
            <span class="theme-tick" data-theme-tick aria-hidden="true">${theme.id === look.theme ? icon('check') : ''}</span>
          </button>`).join('')}
      </div>
      <p class="fineprint look-shop-line"><a class="inline-link" href="#/shop" data-look-shop-link>Open the Shop for more colors and your avatar</a></p>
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
      <div class="streak-calendar" role="grid" aria-label="${esc(calendar.monthLabel)} practice calendar. ${calendar.practised} ${calendar.practised === 1 ? 'day' : 'days'} marked.">
        <div class="cal-weekdays" role="row">${calendar.weekdays.map((letter, index) => `<span role="columnheader" aria-label="${dayNames[index]}">${letter}</span>`).join('')}</div>
        <div class="cal-grid" role="rowgroup">${cells}</div>
      </div>
      <div class="cal-legend"><span><i class="cal-legend-dot" aria-hidden="true"></i> Filled day = practiced</span><span>${extras.todayDone ? 'Today is done.' : 'Play today to mark it.'}</span></div>
      <p class="fineprint">A streak counts days in a row. Everything saves on this phone.</p>
    </section>`;
}

const BACKUP_KEY = 'loud.backup.v1';
const BACKUP_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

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
  for (let index = 0; index < localStorage.length; index += 1) {
    const key = localStorage.key(index);
    if (key && key.startsWith('loud.')) data[key] = localStorage.getItem(key);
  }
  return data;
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
  const badges = getBadges();
  const badgesUnlocked = badges.filter((badge) => badge.unlocked).length;
  const look = store.getLook();
  const unlockedPacks = getUnlockedThemePacks();
  const calendar = getPracticeCalendar();

  view.innerHTML = `
    ${topbar('Saved on this phone')}
    <header class="page-head me-head">
      <p class="eyebrow">Your corner</p>
      <h1 class="page-title">Hey, Nicky.</h1>
      <p class="page-lede">This is your guitar corner. It stays on this phone. No account. No cloud.</p>
      <p class="me-today-row"><a class="me-today-link" href="#/today" data-me-today-link>${icon('check')} Today <span>4-step plan</span> ${icon('arrowRight')}</a></p>
      <div class="me-shop-row">
        ${avatarBadgeMarkup()}
        <a class="me-shop-coins" href="#/shop" data-me-shop-link>${icon('coin')} ${extras.coins} ${extras.coins === 1 ? 'coin' : 'coins'} <span>Shop</span> ${icon('arrowRight')}</a>
      </div>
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
      <p class="gear-mini-lede">Songs learned, lessons done, streaks, badges and coins in one place.</p>
      <a class="btn btn-primary btn-block" href="#/my-progress" data-my-progress-link>Open my progress ${icon('arrowRight')}</a>
    </section>

    ${lookMarkup(look, unlockedPacks)}

    ${calendarMarkup(calendar, extras)}

    <section class="sheet me-extras-card" aria-labelledby="me-extras-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Extras</p>
          <h2 id="me-extras-title">Streaks, badges and coins</h2>
        </div>
        <a class="inline-link extras-badges-link" href="#/me/badges">${icon('trophy')} Badges</a>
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
        <div class="me-extra-stat">
          <span class="me-extra-icon" aria-hidden="true">${icon('coin')}</span>
          <span class="me-extra-label">Coins</span>
          <strong data-me-coins>${extras.coins}</strong>
        </div>
        <div class="me-extra-stat">
          <span class="me-extra-icon" aria-hidden="true">${icon('trophy')}</span>
          <span class="me-extra-label">Badges</span>
          <strong>${badgesUnlocked}<small>/${badges.length}</small></strong>
        </div>
      </div>
      <div class="me-extras-links">
        <a class="btn btn-secondary" href="#/me/badges">${icon('trophy')} Badges <small>${badgesUnlocked} of ${badges.length}</small></a>
        <a class="btn btn-primary" href="#/me/game">${icon('game')} Riff Rush <small>3 levels · earn coins</small></a>
        <a class="btn btn-secondary" href="#/shop" data-me-shop-link>${icon('star')} Shop <small>Avatar & colors</small></a>
      </div>
      <p class="fineprint">Streaks save on this phone. Coins come from steps, lanes, riffs, streaks, the daily challenge, Riff Rush and the Shred Button. Riff Rush pays +${GAME_HIT_COINS} coin for every hit. No daily cap. Shred pays +${SHRED_COINS} coin and +${SHRED_POINTS} point a press. No daily cap.</p>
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
      <p class="shred-lede">Press the button for a random air-guitar move. Each press pays +${SHRED_COINS} coin and +${SHRED_POINTS} point. No daily cap. It is just for fun.</p>
      <div class="shred-result" data-shred-result aria-live="polite">
        <span class="shred-riff" data-shred-riff>READY?</span>
        <strong data-shred-move>Hit the button</strong>
        <p data-shred-tip>No guitar needed. No mic. Just noise in your head.</p>
      </div>
      <button type="button" class="btn btn-primary btn-block shred-btn" data-shred-btn>${icon('bolt')} Hit the shred button</button>
      <p class="shred-coins" data-shred-coins role="status" aria-live="polite">Shred points: ${extras.shredPoints}. Each press earns +${SHRED_COINS} coin and +${SHRED_POINTS} point. No daily cap.</p>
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
          <h2 id="me-backup-title">Back up my progress</h2>
        </div>
      </div>
      <div class="me-backup-actions">
        <button type="button" class="btn btn-primary" data-backup-save>${icon('download')} Save a backup</button>
        <button type="button" class="btn btn-secondary" data-backup-restore>${icon('reset')} Restore a backup</button>
      </div>
      <input type="file" class="me-backup-file" accept=".json,application/json" data-backup-file hidden>
      <p class="me-backup-last" data-backup-last aria-live="polite">${esc(lastBackupLineText())}</p>
      <p class="me-backup-help">Progress is saved on this device only. Save a backup before clearing Safari data or switching phones.</p>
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
      const picked = [...LOOK_THEMES, ...unlockedPacks].find((theme) => theme.id === id);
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
  const shredCoinsEl = view.querySelector('[data-shred-coins]');
  const meCoinsEl = view.querySelector('[data-me-coins]');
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
      const reward = recordShredPress();
      if (meCoinsEl) meCoinsEl.textContent = String(reward.balance);
      if (shredCoinsEl) {
        shredCoinsEl.textContent = `You got +${reward.coins} coin and +${reward.points} point! Shred points: ${reward.shredPoints}. You have ${reward.balance} ${reward.balance === 1 ? 'coin' : 'coins'}.`;
      }
      showToast(`Shred! +${reward.coins} coin, +${reward.points} point.`, 'ok');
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
  if (backupSave) {
    backupSave.addEventListener('click', () => {
      try {
        const stamp = backupDateStamp();
        localStorage.setItem(BACKUP_KEY, stamp);
        const backup = collectLoudBackup();
        const lastLine = view.querySelector('[data-backup-last]');
        if (lastLine) lastLine.textContent = lastBackupLineText();
        const fileName = `loud-backup-${stamp}.json`;
        const blob = new Blob([`${JSON.stringify(backup, null, 2)}\n`], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast('Backup saved.', 'ok');
      } catch (error) {
        showToast('Could not save a backup here.', 'info');
      }
    });
  }

  if (backupRestore && backupFile) {
    backupRestore.addEventListener('click', () => {
      backupFile.value = '';
      backupFile.click();
    });
    backupFile.addEventListener('change', async () => {
      const file = backupFile.files && backupFile.files[0];
      if (!file) return;
      backupFile.value = '';
      let data;
      try {
        const text = await readBackupText(file);
        data = JSON.parse(text);
      } catch (error) {
        showToast('That file is not valid JSON.', 'info');
        return;
      }
      if (!data || typeof data !== 'object' || Array.isArray(data)) {
        showToast('That file is not a LOUD backup.', 'info');
        return;
      }
      const keys = Object.keys(data);
      const loudKeys = keys.filter((key) => key.startsWith('loud.'));
      if (!loudKeys.length) {
        showToast('That backup has no loud.* keys.', 'info');
        return;
      }
      if (loudKeys.some((key) => typeof data[key] !== 'string')) {
        showToast('That backup has values that are not text.', 'info');
        return;
      }
      const dateLabel = formatBackupDate(backupFileDate(file, data)) || 'Unknown date';
      const itemLabel = `${loudKeys.length} ${loudKeys.length === 1 ? 'item' : 'items'}`;
      const ok = window.confirm(`Restore this backup?\nFile date: ${dateLabel}\nThis backup holds ${itemLabel}.\n\nThis replaces your saved LOUD data on this phone.`);
      if (!ok) return;
      try {
        for (const key of Object.keys(localStorage)) {
          if (key.startsWith('loud.')) localStorage.removeItem(key);
        }
        loudKeys.forEach((key) => localStorage.setItem(key, data[key]));
      } catch (error) {
        showToast('Could not restore this backup.', 'info');
        return;
      }
      showToast('Backup restored.', 'ok');
      window.setTimeout(() => window.location.reload(), 1600);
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
