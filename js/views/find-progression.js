// Find Songs by Progression (#/find-progression, #/learn/find-progression):
// up to four chord picks in order, matched anywhere in a library song chart.
// State and results stay in memory. The existing left-handed setting is read
// for layout only. No setting or storage key is added.

import { icon } from '../icons.js';
import { detailTopbar, esc } from '../ui.js';
import { store } from '../store.js';
import {
  PROGRESSION_CHORD_GROUPS,
  PROGRESSION_EMPTY_MESSAGE,
  PROGRESSION_EXAMPLE,
  PROGRESSION_MAX_SLOTS,
  PROGRESSION_PAGE_SIZE,
  findSongsByProgressionAsync,
  normalizeProgressionRun
} from '../find-progression.js';

let LIBRARY_DATA_PROMISE = null;

function loadLibraryData() {
  if (!LIBRARY_DATA_PROMISE) {
    LIBRARY_DATA_PROMISE = Promise.all([
      import('../song-data.js'),
      import('../song-full-charts.js')
    ]).then(([data, charts]) => ({
      songs: data.SONGS,
      fullCharts: charts.FULL_CHARTS
    })).catch((error) => {
      LIBRARY_DATA_PROMISE = null;
      throw error;
    });
  }
  return LIBRARY_DATA_PROMISE;
}

function chordOptionsMarkup(slotIndex) {
  const optional = slotIndex > 0;
  // Optional slots need an enabled empty choice so they can be cleared from the picker too.
  const first = optional
    ? '<option value="">No chord</option>'
    : '<option value="" disabled selected>Choose a chord</option>';
  const groups = PROGRESSION_CHORD_GROUPS.map((group) => {
    const options = group.chords
      .map((name) => `<option value="${esc(name)}">${esc(name)}</option>`)
      .join('');
    return `<optgroup label="${esc(group.label)}">${options}</optgroup>`;
  }).join('');
  return `${first}${groups}`;
}

function slotMarkup(slotIndex) {
  const optional = slotIndex > 0;
  const label = `Chord ${slotIndex + 1}`;
  const clearButton = optional
    ? `<button type="button" class="fp-clear-btn" data-fp-clear="${slotIndex}" aria-label="Clear ${esc(label.toLowerCase())}" disabled>Clear</button>`
    : '';
  return `
    <div class="fp-slot" data-fp-slot-card="${slotIndex}">
      <label class="fp-slot-label" for="fp-slot-${slotIndex}">
        <span>${esc(label)}</span>
        <span class="fp-slot-tag">${optional ? 'Optional' : 'Required'}</span>
      </label>
      <div class="fp-slot-row">
        <select id="fp-slot-${slotIndex}" class="fp-select" data-fp-slot="${slotIndex}" aria-label="${esc(label)}${optional ? ' optional' : ' required'}">${chordOptionsMarkup(slotIndex)}</select>
        ${clearButton}
      </div>
    </div>`;
}

function runText(run) {
  return run.join(', ');
}

function onlyCountText(count) {
  return `${count} ${count === 1 ? 'chord' : 'chords'}`;
}

function timesText(count) {
  return `${count} ${count === 1 ? 'time' : 'times'}`;
}

function resultRowMarkup(entry) {
  const song = entry.song;
  const href = `#/songs/${encodeURIComponent(song.id)}`;
  const only = entry.onlyRunChords
    ? '<span class="fp-only-label" data-fp-only-label>Only these chords</span>'
    : '';
  const aria = `Open ${song.title} by ${song.artist}. ${onlyCountText(entry.chordCount)}. Run appears ${timesText(entry.occurrences)}.${entry.onlyRunChords ? ' Only these chords.' : ''}`;
  return `
    <li class="fp-result-item">
      <a class="fp-row" href="${href}" data-fp-row data-fp-song-id="${esc(song.id)}" data-fp-title="${esc(song.title)}" data-fp-artist="${esc(song.artist)}" data-fp-chord-count="${entry.chordCount}" data-fp-occurrences="${entry.occurrences}" data-fp-first-index="${entry.firstIndex}" data-fp-only="${entry.onlyRunChords ? '1' : '0'}" aria-label="${esc(aria)}">
        <span class="fp-row-copy">
          <strong class="fp-row-title">${esc(song.title)}</strong>
          <span class="fp-row-artist">${esc(song.artist)}</span>
          <span class="fp-row-meta">
            <span class="fp-row-chords" data-fp-row-chords>${esc(onlyCountText(entry.chordCount))}</span>
            <span class="fp-row-times" data-fp-row-times>${esc(timesText(entry.occurrences))}</span>
            ${only}
          </span>
        </span>
        <span class="fp-row-arrow" aria-hidden="true">${icon('arrowRight')}</span>
      </a>
    </li>`;
}

export function renderFindProgression(view) {
  const slots = Array(PROGRESSION_MAX_SLOTS).fill('');
  let matches = [];
  let shown = 0;
  let searchToken = 0;
  let disposed = false;
  let leftHanded = store.getLeftHanded();

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('grid')} Chords only</span>`)}
    <div class="fp-page" data-find-progression-page data-handed="${leftHanded ? 'left' : 'right'}">
      <header class="page-head fp-head">
        <p class="eyebrow">Find songs by progression</p>
        <h1 class="page-title">Find songs by progression</h1>
        <p class="page-lede">Pick up to 4 chords in order. See songs that use that run anywhere in their chart.</p>
      </header>

      <section class="sheet fp-picker-card" aria-labelledby="fp-picker-title">
        <div class="section-head fp-section-head">
          <div>
            <p class="eyebrow">Your run</p>
            <h2 id="fp-picker-title">Pick chords in order</h2>
          </div>
          <span class="tag tag-ghost">Up to 4</span>
        </div>
        <div class="fp-example-row">
          <span class="fp-topline" data-fp-topline>Try a run:</span>
          <button type="button" class="fp-example-btn" data-fp-example aria-label="Fill the slots with G, D, Em, C">G, D, Em, C</button>
        </div>
        <div class="fp-slots" data-fp-slots role="group" aria-label="Chord slots in order">
          ${Array.from({ length: PROGRESSION_MAX_SLOTS }, (_, index) => slotMarkup(index)).join('')}
        </div>
        <p class="fineprint fp-memory-note">Your picks stay on this page only. Nothing is saved.</p>
      </section>

      <section class="sheet fp-results-card" aria-labelledby="fp-results-title">
        <div class="section-head fp-section-head">
          <div>
            <p class="eyebrow">Matches</p>
            <h2 id="fp-results-title">Songs that use this run</h2>
          </div>
          <span class="tag tag-ghost" data-fp-count>0 songs</span>
        </div>
        <p class="fp-status" data-fp-status data-kind="idle" role="status" aria-live="polite">Pick a chord to start.</p>
        <p class="fp-empty" data-fp-empty hidden>${esc(PROGRESSION_EMPTY_MESSAGE)}</p>
        <ol class="fp-results" data-fp-results></ol>
        <button type="button" class="btn btn-secondary fp-more" data-fp-more hidden>Show more</button>
      </section>
      <p class="page-note">Chords only. Your picks stay on this page only. Nothing is saved.</p>
    </div>`;

  const pageEl = view.querySelector('[data-find-progression-page]');
  const selectEls = [...view.querySelectorAll('[data-fp-slot]')];
  const clearEls = [...view.querySelectorAll('[data-fp-clear]')];
  const exampleEl = view.querySelector('[data-fp-example]');
  const statusEl = view.querySelector('[data-fp-status]');
  const resultsEl = view.querySelector('[data-fp-results]');
  const emptyEl = view.querySelector('[data-fp-empty]');
  const countEl = view.querySelector('[data-fp-count]');
  const moreEl = view.querySelector('[data-fp-more]');

  function paintHanded() {
    pageEl.dataset.handed = leftHanded ? 'left' : 'right';
  }

  function syncSelects() {
    selectEls.forEach((select, index) => {
      select.value = slots[index] || '';
    });
  }

  function updateClearButtons() {
    clearEls.forEach((button) => {
      const index = Number(button.dataset.fpClear);
      button.disabled = !slots[index];
    });
  }

  function resetResults() {
    matches = [];
    shown = 0;
    pageEl.dataset.state = 'idle';
    statusEl.dataset.kind = 'idle';
    statusEl.textContent = 'Pick a chord to start.';
    countEl.textContent = '0 songs';
    resultsEl.innerHTML = '';
    emptyEl.hidden = true;
    moreEl.hidden = true;
  }

  function setLoading(run) {
    matches = [];
    shown = 0;
    pageEl.dataset.state = 'loading';
    pageEl.dataset.fpRun = runText(run);
    statusEl.dataset.kind = 'loading';
    statusEl.textContent = 'Searching the song library...';
    countEl.textContent = 'Searching';
    resultsEl.innerHTML = '';
    emptyEl.hidden = true;
    moreEl.hidden = true;
  }

  function paintResults(run) {
    const total = matches.length;
    if (!total) {
      pageEl.dataset.state = 'empty';
      statusEl.dataset.kind = 'empty';
      statusEl.textContent = `0 songs for ${runText(run)}.`;
      countEl.textContent = '0 songs';
      resultsEl.innerHTML = '';
      emptyEl.hidden = false;
      moreEl.hidden = true;
      return;
    }
    pageEl.dataset.state = 'results';
    statusEl.dataset.kind = 'results';
    statusEl.textContent = total <= shown
      ? `${total} ${total === 1 ? 'song' : 'songs'} found for ${runText(run)}.`
      : `Showing ${shown} of ${total} songs for ${runText(run)}.`;
    countEl.textContent = `${total} ${total === 1 ? 'song' : 'songs'}`;
    resultsEl.innerHTML = matches.slice(0, shown).map(resultRowMarkup).join('');
    emptyEl.hidden = true;
    moreEl.hidden = shown >= total;
  }

  function scheduleSearch() {
    const token = ++searchToken;
    const run = normalizeProgressionRun(slots);
    if (!run.length) {
      resetResults();
      return;
    }
    setLoading(run);
    const startSearch = async () => {
      // Paint the loading line before the library loads or the scan starts.
      await new Promise((resolve) => setTimeout(resolve, 24));
      if (disposed || token !== searchToken) return;
      let library;
      try {
        library = await loadLibraryData();
      } catch {
        if (disposed || token !== searchToken) return;
        matches = [];
        shown = 0;
        pageEl.dataset.state = 'error';
        statusEl.dataset.kind = 'error';
        statusEl.textContent = 'Could not load the song library. Try again.';
        countEl.textContent = '0 songs';
        resultsEl.innerHTML = '';
        emptyEl.hidden = true;
        moreEl.hidden = true;
        return;
      }
      if (disposed || token !== searchToken) return;
      const result = await findSongsByProgressionAsync({
        songs: library.songs,
        fullCharts: library.fullCharts,
        run,
        chunkSize: 300,
        isCancelled: () => disposed || token !== searchToken
      });
      if (disposed || token !== searchToken || result.canceled) return;
      matches = result.matches;
      shown = Math.min(PROGRESSION_PAGE_SIZE, matches.length);
      paintResults(result.run);
    };
    startSearch();
  }

  function onViewClick(event) {
    const target = event.target instanceof Element
      ? event.target.closest('[data-fp-clear], [data-fp-example], [data-fp-more]')
      : null;
    if (!target || !view.contains(target)) return;

    if (target === exampleEl) {
      slots.splice(0, PROGRESSION_MAX_SLOTS, ...PROGRESSION_EXAMPLE);
      syncSelects();
      updateClearButtons();
      scheduleSearch();
      return;
    }

    if (target === moreEl) {
      if (shown < matches.length) {
        shown = Math.min(matches.length, shown + PROGRESSION_PAGE_SIZE);
        paintResults(normalizeProgressionRun(slots));
      }
      return;
    }

    const index = Number(target.dataset.fpClear);
    if (!Number.isInteger(index) || index <= 0 || index >= PROGRESSION_MAX_SLOTS) return;
    slots[index] = '';
    syncSelects();
    updateClearButtons();
    selectEls[index]?.focus({ preventScroll: true });
    scheduleSearch();
  }

  function onViewChange(event) {
    const select = event.target instanceof Element ? event.target.closest('[data-fp-slot]') : null;
    if (!select) return;
    const index = Number(select.dataset.fpSlot);
    if (!Number.isInteger(index) || index < 0 || index >= PROGRESSION_MAX_SLOTS) return;
    slots[index] = select.value || '';
    updateClearButtons();
    scheduleSearch();
  }

  function onHandedChange() {
    leftHanded = store.getLeftHanded();
    paintHanded();
  }

  view.addEventListener('click', onViewClick);
  view.addEventListener('change', onViewChange);
  window.addEventListener('loud:left-handed', onHandedChange);
  syncSelects();
  updateClearButtons();
  paintHanded();
  resetResults();

  return function cleanupFindProgression() {
    disposed = true;
    searchToken += 1;
    view.removeEventListener('click', onViewClick);
    view.removeEventListener('change', onViewChange);
    window.removeEventListener('loud:left-handed', onHandedChange);
  };
}
