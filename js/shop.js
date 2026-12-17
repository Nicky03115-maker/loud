// Shop: avatar items, color packs, task unlocks and coin spending.
// Everything saves in localStorage on this phone. No account, no server.

import { LESSONS } from './data.js';
import { SHOP_THEMES, store } from './store.js';
import { getExtras, spendCoins } from './extras.js';
import { icon } from './icons.js';

const SHOP_KEY = 'loud.shop.v1';

export const AVATAR_DEFAULTS = {
  hair: 'hair-spiky',
  shirt: 'shirt-black',
  hat: 'hat-none',
  guitar: 'guitar-orange',
  skin: 'skin-light'
};

// Each option is one cosmetic item. Default options are free.
// Other options unlock with coins or by finishing a task for free.
export const AVATAR_PARTS = [
  {
    id: 'hair',
    name: 'Hair',
    copy: 'Pick a hairstyle for your rock avatar.',
    options: [
      { id: 'hair-spiky', name: 'Spiky black', price: 0, task: null },
      { id: 'hair-long', name: 'Long brown', price: 30, task: 'lessons5' },
      { id: 'hair-mohawk', name: 'Green mohawk', price: 45, task: 'rhythm90' },
      { id: 'hair-bun', name: 'Top bun', price: 30, task: 'days3' },
      { id: 'hair-blonde', name: 'Blonde waves', price: 35, task: null }
    ]
  },
  {
    id: 'shirt',
    name: 'Shirt or jacket',
    copy: 'Choose what your avatar wears on stage.',
    options: [
      { id: 'shirt-black', name: 'Black band tee', price: 0, task: null },
      { id: 'shirt-flannel', name: 'Red flannel', price: 30, task: 'lessons5' },
      { id: 'shirt-leather', name: 'Leather jacket', price: 45, task: 'days3' },
      { id: 'shirt-hoodie', name: 'Purple hoodie', price: 30, task: null },
      { id: 'shirt-denim', name: 'Blue denim jacket', price: 35, task: null }
    ]
  },
  {
    id: 'hat',
    name: 'Hat or accessory',
    copy: 'Add a hat, sunglasses or a bandana.',
    options: [
      { id: 'hat-none', name: 'No hat', price: 0, task: null },
      { id: 'hat-cap', name: 'Rock cap', price: 25, task: null },
      { id: 'hat-beanie', name: 'Orange beanie', price: 25, task: 'game1' },
      { id: 'hat-sunglasses', name: 'Sunglasses', price: 30, task: null },
      { id: 'hat-bandana', name: 'Red bandana', price: 30, task: 'rhythm90' }
    ]
  },
  {
    id: 'guitar',
    name: 'Guitar color',
    copy: 'Pick the color of your electric guitar.',
    options: [
      { id: 'guitar-orange', name: 'Orange electric', price: 0, task: null },
      { id: 'guitar-blue', name: 'Blue electric', price: 40, task: 'game1' },
      { id: 'guitar-red', name: 'Red electric', price: 35, task: null },
      { id: 'guitar-white', name: 'White electric', price: 40, task: null },
      { id: 'guitar-green', name: 'Green electric', price: 40, task: 'rhythm90' }
    ]
  },
  {
    id: 'skin',
    name: 'Skin tone',
    copy: 'Choose the skin tone that fits you.',
    options: [
      { id: 'skin-light', name: 'Light', price: 0, task: null },
      { id: 'skin-tan', name: 'Tan', price: 20, task: null },
      { id: 'skin-olive', name: 'Olive', price: 20, task: null },
      { id: 'skin-brown', name: 'Brown', price: 20, task: null },
      { id: 'skin-deep', name: 'Deep brown', price: 20, task: null }
    ]
  }
];

const ALL_OPTIONS = new Map();
AVATAR_PARTS.forEach((part) => {
  part.options.forEach((option) => ALL_OPTIONS.set(option.id, option));
});

function rhythmBestAccuracy() {
  const best = store.getRhythmTap().best || {};
  let top = 0;
  Object.values(best).forEach((entry) => {
    const value = Math.max(0, Math.min(100, Math.round(Number(entry && entry.accuracy) || 0)));
    if (value > top) top = value;
  });
  return top;
}

const TASKS = {
  lessons5: {
    label: 'Finish 5 lessons',
    read() {
      const done = LESSONS.filter((lesson) => store.isDone(lesson.id)).length;
      const current = Math.min(done, 5);
      return { current, target: 5, text: `Finish 5 lessons (${current}/5)` };
    }
  },
  days3: {
    label: 'Practice on 3 days',
    read() {
      const days = getExtras().totalDays;
      const current = Math.min(days, 3);
      return { current, target: 3, text: `Practice on 3 days (${current}/3)` };
    }
  },
  game1: {
    label: 'Play Riff Rush once',
    read() {
      const plays = getExtras().game.plays;
      const current = Math.min(plays, 1);
      return { current, target: 1, text: `Play Riff Rush once (${current}/1)` };
    }
  },
  rhythm90: {
    label: 'Hit 90% on Rhythm Tap',
    read() {
      const best = rhythmBestAccuracy();
      return { current: Math.min(best, 90), target: 90, text: `Hit 90% on Rhythm Tap (best ${best}%)` };
    }
  }
};

export function getTaskInfo(taskId) {
  const task = TASKS[taskId];
  if (!task) return null;
  const info = task.read();
  return {
    id: taskId,
    label: task.label,
    current: info.current,
    target: info.target,
    text: info.text,
    done: info.current >= info.target
  };
}

function loadShopState() {
  const base = { owned: {}, avatar: { ...AVATAR_DEFAULTS } };
  try {
    if (typeof window === 'undefined' || !window.localStorage) return base;
    const raw = window.localStorage.getItem(SHOP_KEY);
    if (!raw) return base;
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== 'object') return base;
    const owned = {};
    if (saved.owned && typeof saved.owned === 'object') {
      Object.entries(saved.owned).forEach(([id, on]) => {
        if (on && typeof id === 'string' && id.length <= 40) owned[id] = true;
      });
    }
    const avatar = { ...AVATAR_DEFAULTS };
    if (saved.avatar && typeof saved.avatar === 'object') {
      AVATAR_PARTS.forEach((part) => {
        const id = saved.avatar[part.id];
        if (part.options.some((option) => option.id === id)) avatar[part.id] = id;
      });
    }
    return { owned, avatar };
  } catch {
    return base;
  }
}

let shop = loadShopState();

function saveShop() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.setItem(SHOP_KEY, JSON.stringify(shop));
    return true;
  } catch {
    return false;
  }
}

export function isItemOwned(item) {
  if (!item) return false;
  if (item.price === 0) return true;
  if (shop.owned[item.id]) return true;
  if (item.task) {
    const info = getTaskInfo(item.task);
    if (info && info.done) return true;
  }
  return false;
}

export function getAvatar() {
  const avatar = {};
  AVATAR_PARTS.forEach((part) => {
    const picked = AVATAR_PARTS.find((item) => item.id === part.id);
    const optionId = shop.avatar[part.id];
    const option = picked.options.find((item) => item.id === optionId);
    avatar[part.id] = option && isItemOwned(option) ? option.id : AVATAR_DEFAULTS[part.id];
  });
  return avatar;
}

export function buyShopItem(itemId) {
  const option = ALL_OPTIONS.get(itemId);
  const theme = SHOP_THEMES.find((item) => item.id === itemId);
  const item = option || theme;
  if (!item) return { ok: false, reason: 'missing' };
  if (isItemOwned(item)) return { ok: false, reason: 'owned', item };
  const price = Math.max(0, Math.round(Number(item.price) || 0));
  if (price > 0 && !spendCoins(price)) return { ok: false, reason: 'coins', item };
  shop.owned[itemId] = true;
  saveShop();
  return { ok: true, item, price };
}

export function equipAvatar(categoryId, optionId) {
  const part = AVATAR_PARTS.find((item) => item.id === categoryId);
  if (!part) return false;
  const option = part.options.find((item) => item.id === optionId);
  if (!option || !isItemOwned(option)) return false;
  shop.avatar[categoryId] = optionId;
  saveShop();
  return true;
}

export function isThemePackOwned(themeId) {
  const theme = SHOP_THEMES.find((item) => item.id === themeId);
  return Boolean(theme && isItemOwned(theme));
}

export function getUnlockedThemePacks() {
  return SHOP_THEMES.filter((theme) => isItemOwned(theme));
}

export function equipThemePack(themeId) {
  const theme = SHOP_THEMES.find((item) => item.id === themeId);
  if (!theme || !isItemOwned(theme)) return false;
  const saved = store.setTheme(themeId);
  return saved;
}


export function themeSwatchMarkup(theme) {
  const id = theme && theme.id ? theme.id : 'dark';
  return `<span class="theme-swatch theme-swatch-${id}" aria-hidden="true"><i></i><i></i><i></i></span>`;
}

export function themePreviewMarkup(theme) {
  const name = theme && theme.name ? theme.name : 'Dark';
  return `<div class="theme-preview" data-theme-preview aria-label="Live preview of ${name}">
    <div class="theme-preview-top">
      <p class="eyebrow">Live preview</p>
      <strong data-theme-preview-name>${name}</strong>
    </div>
    <div class="theme-preview-stage" aria-hidden="true">
      <div class="theme-preview-copy">
        <strong>Ready to tune</strong>
        <span>Cards, buttons, meter and tuner follow this pack.</span>
      </div>
      <div class="theme-preview-ui">
        <span class="theme-preview-btn">Start tuner</span>
        <span class="theme-preview-chip">String 3 · G</span>
      </div>
      <div class="theme-preview-tuner">
        <span class="theme-preview-peg"></span>
        <span class="theme-preview-post"></span>
        <span class="theme-preview-string"></span>
        <span class="theme-preview-arrow"></span>
      </div>
    </div>
  </div>`;
}

export function avatarBadgeMarkup() {
  const avatar = getAvatar();
  return `<a class="avatar-badge" href="#/shop" data-avatar-badge aria-label="Open the Shop and change your rock avatar">
    <span class="avatar-badge-art" aria-hidden="true">${avatarSvg(avatar, 44)}</span>
    <span class="avatar-badge-copy"><small>Your avatar</small><strong>Shop</strong></span>
    ${icon('arrowRight')}
  </a>`;
}

const SKINS = {
  'skin-light': { main: '#f4c7a1', shadow: '#d39d76' },
  'skin-tan': { main: '#dba477', shadow: '#b57b52' },
  'skin-olive': { main: '#c99262', shadow: '#9c6a42' },
  'skin-brown': { main: '#a36a44', shadow: '#7c4b2d' },
  'skin-deep': { main: '#6f452d', shadow: '#4e2e1c' }
};

const SHIRTS = {
  'shirt-black': { main: '#1f1c27', dark: '#0d0c12', collar: '#383444', trim: '#ff5a1f' },
  'shirt-flannel': { main: '#b7332f', dark: '#7d1d1d', collar: '#e6c3b0', trim: '#ffd447' },
  'shirt-leather': { main: '#24201d', dark: '#0f0d0b', collar: '#4c4540', trim: '#c9c2b8' },
  'shirt-hoodie': { main: '#6b3fb5', dark: '#3e2170', collar: '#d8c7f5', trim: '#ffd447' },
  'shirt-denim': { main: '#2d5d8c', dark: '#1a3b5c', collar: '#b8d4ee', trim: '#ffd447' }
};

const GUITARS = {
  'guitar-orange': { main: '#ff6a1a', dark: '#a83d08' },
  'guitar-blue': { main: '#3ea6ff', dark: '#1560a8' },
  'guitar-red': { main: '#e63946', dark: '#8f1a25' },
  'guitar-white': { main: '#f1efe8', dark: '#a8a49a' },
  'guitar-green': { main: '#4dff9a', dark: '#138a4c' }
};

export function avatarSvg(avatar = {}, size = 96) {
  const pick = { ...AVATAR_DEFAULTS, ...(avatar || {}) };
  const skin = SKINS[pick.skin] || SKINS['skin-light'];
  const shirt = SHIRTS[pick.shirt] || SHIRTS['shirt-black'];
  const guitar = GUITARS[pick.guitar] || GUITARS['guitar-orange'];

  const longHair = pick.hair === 'hair-long'
    ? `<path d="M40 42 C35 58 37 76 44 88 L53 83 C46 70 46 56 46 46 Z" fill="#6b3f25"/>
       <path d="M76 42 C81 58 79 76 72 88 L63 83 C70 70 70 56 70 46 Z" fill="#6b3f25"/>`
    : '';

  let frontHair = '';
  if (pick.hair === 'hair-long') {
    frontHair = `<path d="M40 43 C41 27 75 27 76 43 C70 35 65 34 58 34 C51 34 46 35 40 43 Z" fill="#6b3f25"/>`;
  } else if (pick.hair === 'hair-mohawk') {
    frontHair = `<path d="M42 43 C43 35 50 32 58 32 C66 32 73 35 74 43 C70 38 65 37 58 37 C51 37 46 38 42 43 Z" fill="#25222d"/>
      <path d="M48 35 L50 18 L55 29 L59 14 L63 29 L67 18 L69 35 Z" fill="#4dff9a"/>`;
  } else if (pick.hair === 'hair-bun') {
    frontHair = `<circle cx="58" cy="17" r="7.5" fill="#4a2c1d"/>
      <rect x="52" y="23" width="12" height="3" rx="1.5" fill="#2d1a10"/>
      <path d="M41 43 C42 28 74 28 75 43 C70 35 65 34 58 34 C51 34 46 35 41 43 Z" fill="#4a2c1d"/>`;
  } else if (pick.hair === 'hair-blonde') {
    frontHair = `<path d="M39 44 C37 28 48 23 58 23 C68 23 79 28 77 44 C74 36 69 35 64 37 C62 32 54 32 52 37 C47 35 42 36 39 44 Z" fill="#e8c15a"/>
      <path d="M40 44 C36 51 40 56 44 54 M76 44 C80 51 76 56 72 54" stroke="#c99d38" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  } else {
    frontHair = `<path d="M41 43 L39 27 L47 32 L51 20 L57 31 L62 19 L67 31 L73 23 L75 33 L78 28 L76 43 C70 36 64 35 58 35 C52 35 47 37 41 43 Z" fill="#1c171c"/>`;
  }

  let hat = '';
  if (pick.hat === 'hat-cap') {
    hat = `<path d="M40 33 C43 20 72 19 76 34 Z" fill="#e0452f"/>
      <path d="M72 33 C82 32 90 35 91 38 C82 40 74 38 70 36 Z" fill="#b72f20"/>
      <circle cx="58" cy="21" r="2.4" fill="#ffd447"/>`;
  } else if (pick.hat === 'hat-beanie') {
    hat = `<path d="M40 36 C40 20 76 20 76 36 Z" fill="#ff7a1f"/>
      <rect x="39" y="30" width="38" height="8" rx="4" fill="#ffb347"/>
      <circle cx="58" cy="18" r="4.5" fill="#ffd447"/>`;
  } else if (pick.hat === 'hat-sunglasses') {
    hat = `<rect x="44" y="40" width="13" height="7" rx="3" fill="#15121a"/>
      <rect x="59" y="40" width="13" height="7" rx="3" fill="#15121a"/>
      <path d="M57 43 H59 M44 42 H40 M72 42 H76" stroke="#15121a" stroke-width="2" fill="none"/>`;
  } else if (pick.hat === 'hat-bandana') {
    hat = `<path d="M40 37 C46 28 70 28 76 37 L75 43 C68 36 48 36 41 43 Z" fill="#e23b3b"/>
      <path d="M75 39 L84 36 L81 45 Z" fill="#e23b3b"/>
      <circle cx="50" cy="36" r="1.4" fill="#fff"/>
      <circle cx="60" cy="34" r="1.4" fill="#fff"/>
      <circle cx="68" cy="37" r="1.4" fill="#fff"/>`;
  }

  const shirtDetail = pick.shirt === 'shirt-leather'
    ? `<path d="M58 82 V108" stroke="${shirt.trim}" stroke-width="1.6" stroke-dasharray="3 3"/>`
    : pick.shirt === 'shirt-hoodie'
      ? `<path d="M52 81 L55 94 M64 81 L61 94" stroke="${shirt.collar}" stroke-width="2" stroke-linecap="round"/>`
      : `<path d="M56 88 L60 92 L58 98 L66 91 L62 87 Z" fill="${shirt.trim}"/>`;

  return `<svg class="avatar-svg" viewBox="0 0 120 120" width="${size}" height="${size}" role="img" aria-label="Rock guitar avatar" focusable="false">
    <circle cx="60" cy="60" r="56" fill="#17131f"/>
    <circle cx="60" cy="60" r="56" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
    ${longHair}
    <path d="M28 111 C30 91 42 78 58 77 C74 78 86 91 88 111 Z" fill="${shirt.main}" stroke="${shirt.dark}" stroke-width="2.5"/>
    <path d="M50 77 L58 85 L66 77 Z" fill="${shirt.collar}"/>
    ${shirtDetail}
    <rect x="52" y="59" width="12" height="19" rx="5" fill="${skin.shadow}"/>
    <circle cx="40" cy="45" r="3.6" fill="${skin.main}"/>
    <circle cx="76" cy="45" r="3.6" fill="${skin.main}"/>
    <ellipse cx="58" cy="43" rx="17" ry="19" fill="${skin.main}"/>
    <circle cx="52" cy="43" r="1.8" fill="#1c1518"/>
    <circle cx="64" cy="43" r="1.8" fill="#1c1518"/>
    <path d="M48 38 Q52 36 55 38 M61 38 Q64 36 68 38" stroke="#3a2620" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M53 51 Q58 55 63 51" stroke="#6b2e26" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    ${frontHair}
    ${hat}
    <g>
      <polygon points="68,84 96,52 101,57 74,89" fill="#2a211c"/>
      <rect x="94" y="42" width="13" height="9" rx="2" transform="rotate(-40 100 46)" fill="#3b2c22"/>
      <circle cx="108" cy="44" r="1.8" fill="#d8d2c8"/>
      <circle cx="105" cy="41" r="1.8" fill="#d8d2c8"/>
      <ellipse cx="62" cy="94" rx="22" ry="14" transform="rotate(-26 62 94)" fill="${guitar.main}" stroke="${guitar.dark}" stroke-width="2.5"/>
      <ellipse cx="64" cy="91" rx="6.5" ry="4.5" transform="rotate(-26 64 91)" fill="#211812"/>
      <rect x="57" y="101" width="12" height="4" rx="2" transform="rotate(-26 63 103)" fill="#dfe3ea"/>
      <path d="M52 88 L92 61" stroke="rgba(255,255,255,0.4)" stroke-width="1.2" fill="none"/>
      <circle cx="86" cy="65" r="5" fill="${skin.main}" stroke="${skin.shadow}" stroke-width="1.5"/>
    </g>
  </svg>`;
}
