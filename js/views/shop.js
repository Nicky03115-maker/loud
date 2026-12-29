// Old shop route: a short pointer to the real pages.

import { detailTopbar } from '../ui.js';
import { icon } from '../icons.js';

export function renderShop(view) {
  view.innerHTML = `
    ${detailTopbar('#/me', 'Me', '<span class="tag tag-ghost">Moved</span>')}
    <header class="page-head">
      <p class="eyebrow">Page moved</p>
      <h1 class="page-title">Practice pages</h1>
      <p class="page-lede">This page is gone. Open Me for your color themes and practice settings, or Today for your practice steps.</p>
    </header>
    <section class="sheet">
      <p>All color themes are now ready to use in Me under Look and feel. Your songs, lessons, goals and practice history are in the same places as before.</p>
      <a class="btn btn-primary btn-block" href="#/me" data-moved-me-link>Open Me ${icon('arrowRight')}</a>
      <a class="btn btn-secondary btn-block" href="#/today" data-moved-today-link>Open Today ${icon('arrowRight')}</a>
    </section>`;
  return () => {};
}
