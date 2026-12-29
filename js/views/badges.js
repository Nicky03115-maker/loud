// Old badges route: a short pointer to the real progress page.

import { detailTopbar } from '../ui.js';
import { icon } from '../icons.js';

export function renderBadges(view) {
  view.innerHTML = `
    ${detailTopbar('#/me', 'Me', '<span class="tag tag-ghost">Moved</span>')}
    <header class="page-head">
      <p class="eyebrow">Page moved</p>
      <h1 class="page-title">My progress</h1>
      <p class="page-lede">This page is gone. Your real practice progress is in My progress: songs learned, lessons done, goals, streaks, practice minutes and this week.</p>
    </header>
    <section class="sheet">
      <p>My progress reads the practice data saved on this phone. Nothing new is needed.</p>
      <a class="btn btn-primary btn-block" href="#/my-progress" data-moved-progress-link>Open My progress ${icon('arrowRight')}</a>
      <a class="btn btn-secondary btn-block" href="#/today" data-moved-today-link>Open Today ${icon('arrowRight')}</a>
    </section>`;
  return () => {};
}
