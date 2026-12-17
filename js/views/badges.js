// Badges screen: every badge. Locked ones show how to unlock them.

import { getBadges } from '../extras.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';

function fmt(value) {
  const number = Math.max(0, Math.round(Number(value) || 0));
  return String(number).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function renderBadges(view) {
  const badges = getBadges();
  const unlocked = badges.filter((badge) => badge.unlocked).length;
  const total = badges.length;
  const percent = total ? Math.round((unlocked / total) * 100) : 0;
  const locked = badges.filter((badge) => !badge.unlocked);
  const next = locked.slice().sort((a, b) => (b.pct - a.pct) || (b.current - a.current))[0] || null;

  const cards = badges.map((badge) => {
    const state = badge.unlocked ? 'Unlocked' : 'Locked';
    const count = badge.unlocked ? 'Done' : `${fmt(badge.current)} / ${fmt(badge.target)}`;
    return `
      <li class="badge-card ${badge.unlocked ? 'is-unlocked' : 'is-locked'}" aria-label="${esc(badge.name)}. ${esc(state)}. ${esc(badge.how)}">
        <div class="badge-top">
          <span class="badge-icon" aria-hidden="true">${icon(badge.icon)}</span>
          <span class="badge-state">${badge.unlocked ? `${icon('check')} Unlocked` : `${icon('lock')} Locked`}</span>
        </div>
        <h2 class="badge-name">${esc(badge.name)}</h2>
        <p class="badge-how">${esc(badge.how)}</p>
        <div class="badge-progress-row">
          <div class="progress badge-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${badge.target}" aria-valuenow="${badge.current}" aria-label="${esc(badge.name)} progress"><span style="width:${badge.pct}%"></span></div>
          <span class="badge-count">${count}</span>
        </div>
      </li>`;
  }).join('');

  view.innerHTML = `
    ${detailTopbar('#/me', 'Me', `<span class="top-chip"><span class="top-chip-dot" aria-hidden="true"></span><span>${unlocked}/${total} badges</span></span>`)}
    <header class="page-head badges-head">
      <p class="eyebrow">Extras</p>
      <h1 class="page-title">Badges</h1>
      <p class="page-lede">You have ${unlocked} of ${total} badges. Every badge is here: unlocked ones and locked ones. Each line tells you how to earn it.</p>
    </header>

    <section class="badge-overview" aria-label="Badge progress">
      <div class="badge-overview-top">
        <span data-badge-total-line><strong data-badges-unlocked>${unlocked}</strong> of <span data-badges-total>${total}</span> badges</span>
        <span>${percent}%</span>
      </div>
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${unlocked}" aria-label="Badges unlocked"><span style="width:${percent}%"></span></div>
      ${next
        ? `<p class="badge-next">${icon('bolt')}<span>Next badge: <strong>${esc(next.name)}</strong> · ${esc(next.how)}</span></p>`
        : `<p class="badge-next">${icon('trophy')}<span>All badges unlocked. You are a certified riff machine!</span></p>`}
    </section>

    <ul class="badge-grid">
      ${cards}
    </ul>

    <p class="page-note">Badges save on this phone. Nothing is sent anywhere.</p>`;

  return () => {};
}
