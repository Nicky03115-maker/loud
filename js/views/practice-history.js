// Practice history: every saved session from the existing practice log.
// Reads loud.practiceLog.v1 only. Clear history writes only that key.
// No new storage key and no new game.

import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { showToast } from '../toast.js';
import {
  formatPracticeDate,
  getPracticeHistoryData,
  practiceDateKey,
  practiceKindLabel,
  writePracticeLog
} from '../practice-timer.js';
import {
  buildPracticeMonth,
  calendarCardMarkup,
  calendarDetailMarkup,
  getPracticeCalendarData,
  shiftCalendarMonth
} from '../practice-calendar.js';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function historyDateLabel(dateKey) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateKey || ''));
  if (!match) return formatPracticeDate(dateKey);
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day, 12, 0, 0, 0);
  try {
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
  } catch {
    return `${MONTHS[month - 1] || match[2]} ${day}, ${year}`;
  }
}

function historyRowMarkup(entry, todayKey) {
  const kind = practiceKindLabel(entry);
  const rawKind = typeof entry.kind === 'string' && entry.kind ? entry.kind : 'timer';
  const date = historyDateLabel(entry.date);
  const isToday = entry.date === todayKey;
  const summary = entry.summary
    ? `<p class="ph-row-summary" data-history-summary>${esc(entry.summary)}</p>`
    : '';
  return `
    <li class="ph-row" data-history-row data-history-date="${esc(entry.date)}" data-history-kind="${esc(rawKind)}" data-history-minutes="${entry.minutes}">
      <div class="ph-row-top">
        <div class="ph-row-what">
          <time class="ph-row-date" datetime="${esc(entry.date)}">${esc(date)}${isToday ? '<span class="ph-today">Today</span>' : ''}</time>
          <span class="ph-kind" data-history-kind-label>${esc(kind)}</span>
        </div>
        <strong class="ph-row-min" data-history-row-minutes>${entry.minutes}<small> min</small></strong>
      </div>
      ${summary}
    </li>`;
}

function shortDateLabel(key) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(key || ''));
  if (!match) return key;
  return `${MONTHS[Number(match[2]) - 1] || match[2]} ${Number(match[3])}`;
}

function weekRangeLabel(data) {
  if (!data.weekStart || !data.weekEnd) return '';
  return `${shortDateLabel(data.weekStart)} to ${shortDateLabel(data.weekEnd)}`;
}

function weekDayMarkup(day) {
  const hasPractice = day.minutes > 0;
  let detail = '';
  if (hasPractice) {
    if (day.songs.length) {
      const songsText = day.songs.map((song) => (song.artist ? `${song.title} by ${song.artist}` : song.title)).join('; ');
      detail = `<span class="ph-week-day-songs" data-history-week-songs>Songs: ${esc(songsText)}</span>`;
    } else {
      detail = `<span class="ph-week-day-songs" data-history-week-songs>No songs logged</span>`;
    }
  } else {
    detail = `<span class="ph-week-day-none" data-history-week-none>No practice</span>`;
  }
  return `
    <li class="ph-week-day${day.isToday ? ' is-today' : ''}${hasPractice ? '' : ' is-none'}" data-history-week-day="${esc(day.key)}" data-history-week-day-name="${esc(day.weekdayLong)}" data-history-week-minutes="${day.minutes}" data-history-week-today="${day.isToday ? 'true' : 'false'}">
      <div class="ph-week-day-head">
        <span class="ph-week-day-name">${esc(day.weekdayLong)}</span>
        ${hasPractice ? `<span class="ph-week-day-min" data-history-week-day-min>${day.minutes}<small> min</small></span>` : ''}
      </div>
      ${detail}
    </li>`;
}

function mostSongsMarkup(songs) {
  if (!songs.length) return '<p class="ph-most-empty" data-history-most-empty>No songs logged yet.</p>';
  return `
    <ol class="ph-most-list" data-history-most-list>
      ${songs.map((song) => `
        <li class="ph-most-row" data-history-most-song data-history-most-minutes="${song.minutes}">
          <span class="ph-most-copy">
            <span class="ph-most-title" data-history-most-title>${esc(song.title)}</span>
            ${song.artist ? `<span class="ph-most-artist" data-history-most-artist>${esc(song.artist)}</span>` : ''}
          </span>
          <strong class="ph-most-min">${song.minutes}<small> min</small></strong>
        </li>`).join('')}
    </ol>`;
}

function totalsMarkup(data) {
  const hasHistory = data.entries.length > 0;
  const summaryBody = hasHistory
    ? `
      <div class="ph-week" data-history-this-week>
        <div class="ph-week-head">
          <h3>This week</h3>
          <span class="ph-week-range" data-history-week-range>${esc(weekRangeLabel(data))}</span>
        </div>
        <div class="ph-week-stats">
          <div class="ph-week-stat">
            <span class="ph-week-stat-label">Total minutes</span>
            <strong><span data-history-week-total>${data.weekMinutes}</span><small> min</small></strong>
          </div>
          <div class="ph-week-stat">
            <span class="ph-week-stat-label">Days practiced</span>
            <strong data-history-week-days>${data.weekDaysPracticed}</strong>
          </div>
        </div>
        <ul class="ph-week-days" data-history-week-list>
          ${data.weekDays.map(weekDayMarkup).join('')}
        </ul>
      </div>
      <div class="ph-most" data-history-most-songs>
        <h3>Most practiced songs</h3>
        ${mostSongsMarkup(data.mostPracticedSongs)}
      </div>`
    : `
      <div class="ph-summary-empty" data-history-summary-empty>
        <p>No practice yet. Practice one song, then come back to see your summary.</p>
      </div>`;
  return `
    <section class="sheet ph-totals-card" aria-labelledby="ph-totals-title" data-history-totals data-history-summary>
      <div class="section-head">
        <div>
          <p class="eyebrow">Practice summary</p>
          <h2 id="ph-totals-title">Your practice summary</h2>
        </div>
      </div>
      ${summaryBody}
      <div class="ph-totals-grid">
        <div class="ph-total">
          <span class="ph-total-label">Sessions this week</span>
          <strong data-history-total="sessions-week">${data.weekSessions}</strong>
        </div>
        <div class="ph-total">
          <span class="ph-total-label">Minutes this week</span>
          <strong><span data-history-total="minutes-week">${data.weekMinutes}</span><small> min</small></strong>
        </div>
        <div class="ph-total">
          <span class="ph-total-label">Minutes all time</span>
          <strong><span data-history-total="minutes-all">${data.totalMinutes}</span><small> min</small></strong>
        </div>
        <div class="ph-total">
          <span class="ph-total-label">Longest session</span>
          <strong><span data-history-total="longest">${data.longestMinutes}</span><small> min</small></strong>
        </div>
      </div>
    </section>`;
}

function barsMarkup(data) {
  const maxMinutes = Math.max(1, ...data.days.map((day) => day.minutes));
  const bars = data.days.map((day) => {
    const height = day.minutes > 0 ? Math.max(10, Math.round((day.minutes / maxMinutes) * 52)) : 3;
    const minuteWord = day.minutes === 1 ? 'minute' : 'minutes';
    const label = `${day.isToday ? 'Today, ' : ''}${day.weekday} ${day.day}: ${day.minutes} ${minuteWord}`;
    return `
      <div class="ph-bar-day${day.isToday ? ' is-today' : ''}${day.minutes === 0 ? ' is-zero' : ''}" data-history-bar="${esc(day.key)}" data-history-minutes="${day.minutes}" data-history-today="${day.isToday ? 'true' : 'false'}" role="img" aria-label="${esc(label)}">
        <span class="ph-bar-value" data-history-bar-value>${day.minutes}</span>
        <span class="ph-bar-track" aria-hidden="true"><span class="ph-bar-fill" style="height:${height}px"></span></span>
        <span class="ph-bar-daylabel" data-history-bar-day>${esc(day.weekday)}</span>
        <span class="ph-bar-num">${day.day}</span>
      </div>`;
  }).join('');
  return `
    <section class="sheet ph-bars-card" aria-labelledby="ph-bars-title" data-history-bars>
      <div class="section-head">
        <div>
          <p class="eyebrow">Last 7 days</p>
          <h2 id="ph-bars-title">Minutes by day</h2>
        </div>
        <span class="tag tag-ghost">On this phone</span>
      </div>
      <div class="ph-bars" role="group" aria-label="Practice minutes for the last 7 days">
        ${bars}
      </div>
    </section>`;
}

function pageMarkup(now, calendarState = {}) {
  const data = getPracticeHistoryData(now);
  const calendarData = getPracticeCalendarData();
  const calendarYear = Number.isInteger(calendarState.year) ? calendarState.year : now.getFullYear();
  const calendarMonth = Number.isInteger(calendarState.month) ? calendarState.month : now.getMonth();
  const calendarModel = buildPracticeMonth(calendarData, calendarYear, calendarMonth, data.todayKey);
  const calendarSelected = typeof calendarState.selectedKey === 'string' ? calendarState.selectedKey : '';
  const hasHistory = data.entries.length > 0;
  const countLabel = `${data.entries.length} ${data.entries.length === 1 ? 'session' : 'sessions'}`;
  const listBody = hasHistory
    ? `
      <ol class="ph-list" data-history-list>
        ${data.entries.map((entry) => historyRowMarkup(entry, data.todayKey)).join('')}
      </ol>
      <button type="button" class="btn btn-secondary btn-block ph-clear-btn" data-history-clear>Clear history</button>
      <p class="fineprint">Clear history removes only these saved sessions. Other saved data on this phone stays as it is.</p>`
    : `
      <div class="ph-empty" data-history-empty>
        <p>No practice history yet. Finish a session and it will show here.</p>
        <a class="btn btn-primary btn-block" href="#/practice-session" data-history-empty-guided>Start the 10-minute guided session ${icon('arrowRight')}</a>
      </div>`;

  return `
    ${detailTopbar('#/me', 'Me', '<span class="tag tag-ghost">On this phone</span>')}
    <div class="ph-page" data-history-page>
      <header class="page-head ph-head">
        <p class="eyebrow">Practice history</p>
        <h1 class="page-title">Your practice <span class="hero-hot">history.</span></h1>
        <p class="page-lede">Your week at a glance, most practiced songs and every saved session from this phone. No account. No cloud.</p>
      </header>

      ${totalsMarkup(data)}
      ${barsMarkup(data)}

      <div class="ph-cal-mount" data-cal-mount>${calendarCardMarkup(calendarModel, calendarData, calendarSelected)}</div>

      <section class="sheet ph-list-card" aria-labelledby="ph-list-title" data-history-list-card>
        <div class="section-head">
          <div>
            <p class="eyebrow">Saved sessions</p>
            <h2 id="ph-list-title">Past sessions</h2>
          </div>
          ${hasHistory ? `<span class="tag tag-ghost" data-history-count>${esc(countLabel)}</span>` : ''}
        </div>
        ${listBody}
      </section>
    </div>`;
}

export function renderPracticeHistory(view) {
  const start = new Date();
  let cursorYear = start.getFullYear();
  let cursorMonth = start.getMonth();
  let selectedKey = '';

  function calendarParts() {
    const now = new Date();
    const data = getPracticeCalendarData();
    const model = buildPracticeMonth(data, cursorYear, cursorMonth, practiceDateKey(now));
    return { data, model };
  }

  function paintCalendar() {
    const mount = view.querySelector('[data-cal-mount]');
    if (!mount) return;
    const { data, model } = calendarParts();
    mount.innerHTML = calendarCardMarkup(model, data, selectedKey);
  }

  function bindCalendar() {
    const mount = view.querySelector('[data-cal-mount]');
    if (!mount) return;
    mount.addEventListener('click', (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;
      const prevBtn = target.closest('[data-cal-prev]');
      if (prevBtn) {
        const next = shiftCalendarMonth(cursorYear, cursorMonth, -1);
        cursorYear = next.year;
        cursorMonth = next.month;
        selectedKey = '';
        paintCalendar();
        return;
      }
      const nextBtn = target.closest('[data-cal-next]');
      if (nextBtn) {
        const next = shiftCalendarMonth(cursorYear, cursorMonth, 1);
        cursorYear = next.year;
        cursorMonth = next.month;
        selectedKey = '';
        paintCalendar();
        return;
      }
      const dayBtn = target.closest('[data-cal-day]');
      if (!dayBtn) return;
      selectedKey = dayBtn.dataset.calDate || '';
      const { data, model } = calendarParts();
      mount.querySelectorAll('[data-cal-day]').forEach((button) => {
        const on = button.dataset.calDate === selectedKey;
        button.classList.toggle('is-selected', on);
        button.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      const detail = mount.querySelector('[data-cal-detail]');
      if (detail) detail.innerHTML = calendarDetailMarkup(model, data, selectedKey);
    });
  }

  function paint() {
    view.innerHTML = pageMarkup(new Date(), { year: cursorYear, month: cursorMonth, selectedKey });
    bindCalendar();
    const clearBtn = view.querySelector('[data-history-clear]');
    if (!clearBtn) return;
    clearBtn.addEventListener('click', () => {
      const ok = window.confirm('Clear all practice history? This removes every saved session shown here.');
      if (!ok) return;
      if (!writePracticeLog([])) {
        showToast('Could not clear practice history.', 'info');
        return;
      }
      showToast('Practice history cleared.', 'ok');
      selectedKey = '';
      paint();
    });
  }

  paint();
  return () => {};
}
