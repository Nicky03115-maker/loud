// Today page: four small practice steps, daily ticks and a 5-coin high five.

import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { showToast } from '../toast.js';
import { playSuccess } from '../sound.js';
import { getDailyChallenge, getExtras, recordTodayComplete, TODAY_COINS } from '../extras.js';
import { avatarBadgeMarkup } from '../shop.js';
import { getGoalsSummary } from '../goals.js';
import { store } from '../store.js';
import { getSongOfDay, shuffleSongOfDay, songOfDayMeta } from '../song-of-the-day.js';
import {
  getToday,
  todayDoneCount,
  todayStepHref,
  toggleTodayStep,
  TODAY_STEP_IDS,
  TODAY_TOTAL
} from '../today.js';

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

function celebrateCopy(reward) {
  if (!reward) {
    return { title: `All ${TODAY_TOTAL} done!`, line: '' };
  }
  if (reward.todayCoins > 0) {
    const extra = reward.dayCoins > 0 ? ` First practice today adds +${reward.dayCoins} coins.` : '';
    return {
      title: `All ${TODAY_TOTAL} done! +${reward.todayCoins} coins.`,
      line: `You finished all four steps.${extra}`
    };
  }
  return {
    title: `All ${TODAY_TOTAL} done!`,
    line: `You finished all four steps. Today's ${TODAY_COINS} coins are already saved.`
  };
}

export function renderToday(view) {
  const now = new Date();
  let state = getToday(now);
  let doneCount = todayDoneCount(state);
  let coinInfo = doneCount === TODAY_TOTAL ? recordTodayComplete(now) : null;
  const daily = getDailyChallenge(now);
  const extras = getExtras(now);
  const setlist = store.getSetlist();
  const setlistCount = setlist.songs.length;
  const goalsSummary = getGoalsSummary();
  const date = dateLabel(now);
  const yesterday = state.yesterday;
  const sotd = getSongOfDay(now);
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
      <div class="shop-badge-row">${avatarBadgeMarkup()}</div>
    </header>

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

    <section class="sheet today-sotd-card" aria-labelledby="today-sotd-title" data-sotd-card>
      ${songOfDayCardHTML(sotd.song, sotd.pool.length)}
    </section>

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
        <small>Five short warm-ups for small hands. Stretch, walk and loosen up before you play.</small>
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

    <a class="sheet today-finder-card today-shop-card" href="#/shop" data-today-shop-link>
      <span class="today-finder-icon today-shop-icon" aria-hidden="true">${icon('coin')}</span>
      <span class="today-finder-copy">
        <strong>Shop</strong>
        <small>${extras.coins} ${extras.coins === 1 ? 'coin' : 'coins'} · Customize your avatar and app colors. Unlock items with coins or tasks.</small>
      </span>
      <span class="today-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <p class="today-daily-line" data-today-daily>${icon('bolt')} <span>Optional daily challenge: <a href="#/learn">${esc(daily.title)}</a>${daily.done ? ' · done today' : ''}</span></p>`;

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
  const sotdCard = view.querySelector('[data-sotd-card]');
  if (sotdCard) {
    sotdCard.addEventListener('click', (event) => {
      const shuffleBtn = event.target.closest('[data-sotd-shuffle]');
      if (!shuffleBtn) return;
      const next = shuffleSongOfDay(new Date());
      sotdCard.innerHTML = songOfDayCardHTML(next.song, next.pool.length);
      const nextShuffle = sotdCard.querySelector('[data-sotd-shuffle]');
      if (nextShuffle) nextShuffle.focus();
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
        const hello = celebrateCopy(coinInfo);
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

  tickButtons.forEach((button) => {
    button.addEventListener('click', () => {
      state = toggleTodayStep(button.dataset.todayTick, new Date());
      const count = todayDoneCount(state);
      if (count === TODAY_TOTAL) {
        coinInfo = recordTodayComplete(new Date());
        if (coinInfo.todayCoins > 0) {
          showToast(`All ${TODAY_TOTAL} done! +${coinInfo.todayCoins} coins.`, 'ok');
          playSuccess();
        } else {
          showToast(`All ${TODAY_TOTAL} done! Today's coins are already saved.`, 'ok');
        }
      } else {
        coinInfo = null;
      }
      paint();
    });
  });

  paint();

  if (coinInfo && coinInfo.todayCoins > 0) {
    showToast(`All ${TODAY_TOTAL} done! +${coinInfo.todayCoins} coins.`, 'ok');
    playSuccess();
  }
}
