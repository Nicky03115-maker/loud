// My goals page: pick up to 3 small goals. Progress comes from saved practice data.

import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { showToast } from '../toast.js';
import {
  GOAL_GROUPS,
  MAX_ACTIVE_GOALS,
  addGoal,
  removeGoal,
  checkGoals,
  goalDateLabel
} from '../goals.js';

function pctStyle(pct) {
  return `width:${Math.max(0, Math.min(100, Math.round(Number(pct) || 0)))}%`;
}

function activeCard(item) {
  const p = item.progress;
  return `
    <article class="sheet goal-card" data-goal-card="${esc(item.id)}" data-goal-state="active">
      <div class="goal-card-head">
        <div class="goal-title-wrap">
          <p class="eyebrow">${esc(item.preset.groupTitle)}</p>
          <h3>${esc(item.preset.title)}</h3>
        </div>
        <button type="button" class="goal-remove-btn" data-goal-remove="${esc(item.id)}" data-goal-kind="active" aria-label="Remove goal: ${esc(item.preset.title)}">Remove</button>
      </div>
      <div class="goal-progress-row">
        <strong data-goal-progress>${p.current} / ${p.target}</strong>
        <span class="goal-progress-label" data-goal-percent>${p.pct}%</span>
      </div>
      <div class="progress goal-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${p.target}" aria-valuenow="${p.current}" aria-label="${esc(item.preset.title)} progress" data-goal-bar><span style="${pctStyle(p.pct)}" data-goal-fill></span></div>
      <p class="goal-how">${esc(item.preset.how)}</p>
    </article>`;
}

function doneCard(item) {
  const label = goalDateLabel(item.date) || item.date;
  return `
    <article class="sheet goal-card is-done" data-goal-card="${esc(item.id)}" data-goal-state="done">
      <div class="goal-card-head">
        <div class="goal-title-wrap">
          <p class="eyebrow">${esc(item.preset.groupTitle)}</p>
          <h3>${esc(item.preset.title)}</h3>
        </div>
        <span class="goal-done-badge" data-goal-done-badge>${icon('check')} Done</span>
      </div>
      <p class="goal-cheer">${icon('trophy')} Great job! You did it.</p>
      <p class="goal-done-date">Done on ${esc(label)}</p>
      <button type="button" class="goal-remove-btn" data-goal-remove="${esc(item.id)}" data-goal-kind="done" aria-label="Remove finished goal: ${esc(item.preset.title)}">Remove</button>
    </article>`;
}

function pickerMarkup(activeIds, doneIds, full) {
  return GOAL_GROUPS.map((group) => `
    <section class="sheet goals-group" data-goal-group="${esc(group.id)}" aria-labelledby="goals-group-${esc(group.id)}">
      <div class="goals-group-head">
        <span class="goals-group-icon" aria-hidden="true">${icon(group.icon)}</span>
        <div>
          <p class="eyebrow">${esc(group.blurb)}</p>
          <h2 id="goals-group-${esc(group.id)}">${esc(group.title)}</h2>
        </div>
      </div>
      <div class="goal-pick-list">
        ${group.goals.map((goal) => {
          const isActive = activeIds.has(goal.id);
          const isDone = doneIds.has(goal.id);
          const disabled = isActive || isDone || full;
          const label = isActive ? 'Added' : isDone ? 'Done' : 'Add';
          const aria = isActive
            ? `${goal.title} is already added`
            : isDone
              ? `${goal.title} is already done`
              : full
                ? `Cannot add ${goal.title}. You already have ${MAX_ACTIVE_GOALS} goals.`
                : `Add goal: ${goal.title}`;
          return `
            <div class="goal-row" data-goal-preset="${esc(goal.id)}">
              <div class="goal-row-copy">
                <strong>${esc(goal.title)}</strong>
                <small>${esc(goal.how)}</small>
              </div>
              <button type="button" class="goal-add-btn" data-goal-add="${esc(goal.id)}" aria-label="${esc(aria)}"${disabled ? ' disabled' : ''}>${label}</button>
            </div>`;
        }).join('')}
      </div>
    </section>`).join('');
}

function signature(state) {
  return JSON.stringify({
    active: state.active.map((item) => [item.id, item.progress.current, item.progress.target, item.progress.pct]),
    done: state.done.map((item) => [item.id, item.date])
  });
}

export function renderGoals(view) {
  let lastCompleted = [];
  let lastSig = '';

  function paint(state) {
    const activeIds = new Set(state.active.map((item) => item.id));
    const doneIds = new Set(state.done.map((item) => item.id));
    const full = state.active.length >= MAX_ACTIVE_GOALS;
    const activeCards = state.active.length
      ? state.active.map(activeCard).join('')
      : '<p class="goals-empty" data-goals-empty>No goals yet. Pick one below. You can pick 3 at a time.</p>';
    const doneCards = state.done.length
      ? state.done.map(doneCard).join('')
      : '<p class="goals-empty" data-goals-done-empty>No finished goals yet. Reach a goal and it will show here.</p>';
    const cheer = lastCompleted.length
      ? `<section class="sheet goals-cheer" data-goals-cheer role="status" aria-live="polite">
          <span class="goals-cheer-icon" aria-hidden="true">${icon('trophy')}</span>
          <div>
            <p class="eyebrow">Goal done</p>
            <h2>Great job!</h2>
            ${lastCompleted.map((item) => `<p class="goals-cheer-line" data-goals-cheer-line="${esc(item.id)}">${esc(item.title)}.${item.coins ? ` +${item.coins} coins.` : ''}</p>`).join('')}
          </div>
        </section>`
      : '';

    view.innerHTML = `
      ${detailTopbar('#/me', 'Me', '<span class="top-chip"><span class="top-chip-dot" aria-hidden="true"></span>Saved on this phone</span>')}
      <header class="page-head goals-head">
        <p class="eyebrow">My goals</p>
        <h1 class="page-title">My goals.</h1>
        <p class="page-lede">Pick up to 3 small goals. LOUD counts your progress by itself. Reach a goal to earn coins.</p>
      </header>
      <p class="goals-top-line" data-goals-top-line>${state.active.length} of ${MAX_ACTIVE_GOALS} goals picked · ${state.done.length} done</p>
      ${cheer}
      <section class="sheet goals-active-card" aria-labelledby="goals-active-title" data-goals-active>
        <div class="section-head goals-section-head">
          <div>
            <p class="eyebrow">On the go</p>
            <h2 id="goals-active-title">Your goals</h2>
          </div>
          <span class="tag tag-yellow" data-goals-count>${state.active.length} / ${MAX_ACTIVE_GOALS}</span>
        </div>
        <div class="goals-card-list">
          ${activeCards}
        </div>
      </section>
      <section class="sheet goals-done-card" aria-labelledby="goals-done-title" data-goals-done>
        <div class="section-head goals-section-head">
          <div>
            <p class="eyebrow">Finished</p>
            <h2 id="goals-done-title">Done goals</h2>
          </div>
          <span class="tag tag-ghost" data-goals-done-count>${state.done.length}</span>
        </div>
        <div class="goals-card-list">
          ${doneCards}
        </div>
      </section>
      <section class="goals-pick-section" aria-labelledby="goals-pick-title" data-goals-pick>
        <div class="section-head">
          <div>
            <p class="eyebrow">Pick a goal</p>
            <h2 id="goals-pick-title">Choose a small goal</h2>
          </div>
        </div>
        ${full ? `<p class="goals-full-note" data-goals-full>You have ${MAX_ACTIVE_GOALS} goals on the go. Remove one to add another.</p>` : ''}
        ${pickerMarkup(activeIds, doneIds, full)}
      </section>`;

    lastSig = signature(state);
  }

  function tick() {
    const state = checkGoals();
    if (state.completed.length) lastCompleted = state.completed;
    if (signature(state) !== lastSig) {
      paint(state);
      if (state.completed.length) showToast('Goal done!', 'ok');
    }
  }

  function onClick(event) {
    const addBtn = event.target.closest('[data-goal-add]');
    if (addBtn && view.contains(addBtn)) {
      const result = addGoal(addBtn.dataset.goalAdd);
      if (!result.ok) {
        const message = result.reason === 'full'
          ? `You can have ${MAX_ACTIVE_GOALS} goals at once. Remove one first.`
          : result.reason === 'exists'
            ? 'That goal is already picked.'
            : 'That goal could not be saved.';
        showToast(message, 'info');
        return;
      }
      const state = checkGoals();
      lastCompleted = state.completed;
      paint(state);
      if (!state.completed.length) showToast('Goal added.', 'ok');
      return;
    }
    const removeBtn = event.target.closest('[data-goal-remove]');
    if (removeBtn && view.contains(removeBtn)) {
      const kind = removeBtn.dataset.goalKind === 'done' ? 'done' : 'active';
      removeGoal(removeBtn.dataset.goalRemove, kind);
      const state = checkGoals();
      lastCompleted = state.completed;
      paint(state);
      showToast('Goal removed.', 'info');
    }
  }

  const initial = checkGoals();
  lastCompleted = initial.completed;
  paint(initial);

  view.addEventListener('click', onClick);
  const timer = window.setInterval(tick, 1000);
  window.addEventListener('focus', tick);
  window.addEventListener('storage', tick);

  return () => {
    window.clearInterval(timer);
    view.removeEventListener('click', onClick);
    window.removeEventListener('focus', tick);
    window.removeEventListener('storage', tick);
  };
}
