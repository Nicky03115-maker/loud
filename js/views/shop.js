// Shop page: coins, rock avatar items, task unlocks and app color packs.

import { LOOK_THEMES, SHOP_THEMES, store } from '../store.js';
import {
  GAME_PAID_RUNS_PER_DAY,
  GAME_RUN_COINS,
  SHRED_COINS,
  SHRED_PAID_PER_DAY,
  getExtras
} from '../extras.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { showToast } from '../toast.js';
import {
  AVATAR_PARTS,
  avatarSvg,
  buyShopItem,
  equipAvatar,
  equipThemePack,
  getAvatar,
  getTaskInfo,
  isItemOwned,
  themePreviewMarkup,
  themeSwatchMarkup
} from '../shop.js';

function coinWord(count) {
  return count === 1 ? 'coin' : 'coins';
}

function taskMarkup(task) {
  if (!task) return '<p class="shop-task shop-task-none">Coins only · no task</p>';
  return `<p class="shop-task${task.done ? ' is-done' : ''}" data-shop-task="${esc(task.id)}">
    <span class="shop-task-icon" aria-hidden="true">${icon(task.done ? 'check' : 'clock')}</span>
    <span>${task.done ? 'Task done: ' : 'Task: '}${esc(task.text)}</span>
  </p>`;
}

function priceMarkup(price) {
  if (price <= 0) return '<span class="shop-price">Free</span>';
  return `<span class="shop-price">${icon('coin')} ${price} ${coinWord(price)}</span>`;
}

function stateTag(equipped, owned) {
  const label = equipped ? 'Equipped' : owned ? 'Owned' : 'Locked';
  return `<span class="tag shop-state" data-shop-state-label>${label}</span>`;
}

function actionMarkup({ equipped, owned, canAfford, price, action, id, category, kind }) {
  if (equipped) {
    return `<button type="button" class="btn btn-secondary shop-action" disabled>${icon('check')} Equipped</button>`;
  }
  if (owned) {
    return `<button type="button" class="btn btn-primary shop-action" data-shop-action="equip" data-shop-id="${esc(id)}"${category ? ` data-shop-category="${esc(category)}"` : ''} data-shop-kind="${esc(kind)}">${kind === 'theme' ? 'Use' : 'Equip'}</button>`;
  }
  return `<button type="button" class="btn btn-primary shop-action" data-shop-action="buy" data-shop-id="${esc(id)}"${category ? ` data-shop-category="${esc(category)}"` : ''} data-shop-kind="${esc(kind)}"${canAfford ? '' : ' disabled'}>${icon('coin')} Buy · ${price}</button>`;
}

function needMarkup(owned, canAfford, price, coins, task) {
  if (owned || canAfford) return '';
  const missing = Math.max(0, price - coins);
  return `<p class="shop-need">Need ${missing} more ${coinWord(missing)}${task ? ' or finish the task' : ''}.</p>`;
}

function avatarItemMarkup(category, option, avatar, coins) {
  const owned = isItemOwned(option);
  const equipped = avatar[category.id] === option.id;
  const task = option.task ? getTaskInfo(option.task) : null;
  const canAfford = coins >= option.price;
  const status = equipped ? 'equipped' : owned ? 'owned' : 'locked';
  const preview = { ...avatar, [category.id]: option.id };
  return `<article class="shop-item${equipped ? ' is-equipped' : ''}${owned ? ' is-owned' : ' is-locked'}" data-shop-item="${esc(option.id)}" data-shop-state="${status}">
    <div class="shop-item-art" aria-hidden="true">${avatarSvg(preview, 86)}</div>
    <div class="shop-item-main">
      <div class="shop-item-top">
        <h3>${esc(option.name)}</h3>
        ${stateTag(equipped, owned)}
      </div>
      ${priceMarkup(option.price)}
      ${taskMarkup(task)}
      ${needMarkup(owned, canAfford, option.price, coins, task)}
      <div class="shop-item-action">${actionMarkup({ equipped, owned, canAfford, price: option.price, action: 'equip', id: option.id, category: category.id, kind: 'avatar' })}</div>
    </div>
  </article>`;
}

function themeItemMarkup(theme, coins, currentTheme) {
  const owned = isItemOwned(theme);
  const equipped = currentTheme === theme.id;
  const task = theme.task ? getTaskInfo(theme.task) : null;
  const canAfford = coins >= theme.price;
  const status = equipped ? 'equipped' : owned ? 'owned' : 'locked';
  return `<article class="shop-theme-tile${equipped ? ' is-equipped' : ''}${owned ? ' is-owned' : ' is-locked'}" data-shop-item="${esc(theme.id)}" data-shop-state="${status}">
    <div class="shop-theme-tile-top">
      ${themeSwatchMarkup(theme)}
      ${stateTag(equipped, owned)}
    </div>
    <h3>${esc(theme.name)}</h3>
    <p class="shop-theme-note">${esc(theme.note)}</p>
    ${priceMarkup(theme.price)}
    ${taskMarkup(task)}
    ${needMarkup(owned, canAfford, theme.price, coins, task)}
    <div class="shop-item-action">${actionMarkup({ equipped, owned, canAfford, price: theme.price, action: 'equip', id: theme.id, category: '', kind: 'theme' })}</div>
  </article>`;
}

export function renderShop(view) {
  function paint(keepScroll = false) {
    const scrollY = window.scrollY;
    const extras = getExtras();
    const coins = extras.coins;
    const avatar = getAvatar();
    const currentTheme = store.getTheme();

    const avatarSections = AVATAR_PARTS.map((category) => `
      <section class="sheet shop-section" aria-labelledby="shop-${esc(category.id)}-title" data-shop-category="${esc(category.id)}">
        <div class="section-head">
          <div>
            <p class="eyebrow">Avatar · ${esc(category.name)}</p>
            <h2 id="shop-${esc(category.id)}-title">${esc(category.name)}</h2>
          </div>
        </div>
        <p class="section-copy">${esc(category.copy)}</p>
        <div class="shop-grid">
          ${category.options.map((option) => avatarItemMarkup(category, option, avatar, coins)).join('')}
        </div>
      </section>`).join('');

    view.innerHTML = `
      ${detailTopbar('#/me', 'Me', `<span class="top-chip"><span class="top-chip-dot" aria-hidden="true"></span><span data-shop-top-coins>${coins} ${coinWord(coins)}</span></span>`)}
      <header class="page-head shop-head">
        <p class="eyebrow">Cosmetics</p>
        <h1 class="page-title">Shop</h1>
        <p class="page-lede">Customize your rock avatar and app colors. Buy with coins, or finish a task on an item to unlock it for free.</p>
      </header>

      <section class="sheet shop-wallet" aria-labelledby="shop-wallet-title" data-shop-wallet>
        <div class="shop-wallet-main">
          <span class="shop-wallet-icon" aria-hidden="true">${icon('coin')}</span>
          <div>
            <p class="eyebrow">Your coin bank</p>
            <h2 id="shop-wallet-title"><span data-shop-coins>${coins}</span> ${coinWord(coins)}</h2>
          </div>
        </div>
        <p class="shop-wallet-note">Coins are already saved on this phone. Task unlocks are free and never take coins. Items you unlock stay unlocked.</p>
        <div class="shop-wallet-actions">
          <a class="btn btn-secondary" href="#/me/game" data-shop-game-link>${icon('game')} Riff Rush <small>+${GAME_RUN_COINS} a full run</small></a>
          <a class="btn btn-secondary" href="#/me" data-shop-shred-link>${icon('bolt')} Shred Button <small>+${SHRED_COINS} a press</small></a>
        </div>
        <p class="fineprint">Riff Rush pays +${GAME_RUN_COINS} coins for a full run, up to ${GAME_PAID_RUNS_PER_DAY} paid runs a day. The Shred Button pays +${SHRED_COINS} coin a press, up to ${SHRED_PAID_PER_DAY} a day.</p>
      </section>

      <section class="sheet shop-avatar-card" aria-labelledby="shop-avatar-title" data-shop-avatar-card>
        <div class="shop-avatar-preview" data-shop-avatar-preview>${avatarSvg(avatar, 128)}</div>
        <div class="shop-avatar-copy">
          <p class="eyebrow">Your look</p>
          <h2 id="shop-avatar-title">Rock avatar</h2>
          <p>Pick hair, shirt or jacket, hat or accessory, guitar color and skin tone. Your avatar saves on this phone and shows on Me, Today and My progress.</p>
        </div>
      </section>

      ${avatarSections}

      <section class="sheet shop-section shop-themes-section" aria-labelledby="shop-themes-title" data-shop-category="theme">
        <div class="section-head">
          <div>
            <p class="eyebrow">App colors</p>
            <h2 id="shop-themes-title">Background colors</h2>
          </div>
          <span class="tag tag-ghost">${SHOP_THEMES.length} shop packs</span>
        </div>
        <p class="section-copy">${SHOP_THEMES.length} color packs in the Shop reskin every tab and the tuner. Dark, Hot orange, Blue and High contrast stay free and selectable in Me.</p>
        ${themePreviewMarkup([...LOOK_THEMES, ...SHOP_THEMES].find((item) => item.id === currentTheme))}
        <h3 class="shop-theme-group-title">Solid colors</h3>
        <div class="shop-theme-grid" data-shop-theme-grid="solid">
          ${SHOP_THEMES.filter((theme) => !theme.duo).map((theme) => themeItemMarkup(theme, coins, currentTheme)).join('')}
        </div>
        <h3 class="shop-theme-group-title">Two-tone packs</h3>
        <div class="shop-theme-grid" data-shop-theme-grid="duo">
          ${SHOP_THEMES.filter((theme) => theme.duo).map((theme) => themeItemMarkup(theme, coins, currentTheme)).join('')}
        </div>
        <p class="fineprint">Unlocked color packs also show in Me under Look and feel. <a class="inline-link" href="#/me" data-shop-me-link>Open Me</a></p>
      </section>`;

    view.querySelectorAll('[data-shop-action]').forEach((button) => {
      button.addEventListener('click', () => {
        const action = button.dataset.shopAction;
        const id = button.dataset.shopId;
        const category = button.dataset.shopCategory || '';
        const kind = button.dataset.shopKind;
        if (action === 'buy') {
          const result = buyShopItem(id);
          if (result.ok) {
            const name = result.item.name;
            showToast(kind === 'theme' ? `Unlocked ${name}. Tap Use to apply it.` : `Unlocked ${name}. Tap Equip to wear it.`, 'ok');
            paint(true);
          } else if (result.reason === 'coins') {
            showToast(`Not enough coins yet. Riff Rush, the Shred Button and tasks earn coins.`, 'info');
          } else {
            showToast('That item is already unlocked.', 'info');
          }
          return;
        }
        if (action === 'equip') {
          if (kind === 'theme') {
            const theme = SHOP_THEMES.find((item) => item.id === id);
            const ok = equipThemePack(id);
            if (ok) {
              showToast(`Color pack: ${theme ? theme.name : 'selected'}.`, 'ok');
              paint(true);
            } else {
              showToast('That color pack is locked. Unlock it with coins or its task first.', 'info');
            }
            return;
          }
          const part = AVATAR_PARTS.find((item) => item.id === category);
          const option = part ? part.options.find((item) => item.id === id) : null;
          const ok = equipAvatar(category, id);
          if (ok) {
            showToast(`${option ? option.name : 'Item'} equipped.`, 'ok');
            paint(true);
          } else {
            showToast('That item is locked. Unlock it with coins or its task first.', 'info');
          }
        }
      });
    });

    if (keepScroll) window.scrollTo(0, scrollY);
  }

  paint();
}
