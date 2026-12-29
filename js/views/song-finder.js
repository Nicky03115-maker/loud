// Songs I can play now: pick the chords you know and see matching songs.

import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { difficultyInfo, simpleKeyLabel } from '../song-tools.js';
import { chordIdForKnown, chordNameForKnown } from '../known-chords-filter.js';
import {
  FINDER_CHORDS,
  FINDER_CHORD_SET,
  PRESET_KNOWN_CHORDS,
  findSongsForChords
} from '../song-finder.js';

function pickerMarkup() {
  return ['basic', 'other'].map((groupId) => {
    const chords = FINDER_CHORDS.filter((chord) => chord.group === groupId);
    if (!chords.length) return '';
    const heading = groupId === 'basic' ? 'Open and basic' : 'Other chords';
    return `
      <div class="sf-picker-group" data-sf-group="${groupId}">
        <h3 class="sf-picker-heading">${heading}</h3>
        <div class="sf-picker-grid">
          ${chords.map((chord) => `
            <button type="button" class="sf-chord-btn" data-sf-chord="${esc(chord.name)}" aria-pressed="false" aria-label="${esc(chord.name)} chord">${esc(chord.name)}</button>`).join('')}
        </div>
      </div>`;
  }).join('');
}

function songRowMarkup(item) {
  const { song, chords, newChord = '' } = item;
  const diff = difficultyInfo(song);
  const keyText = song.key ? simpleKeyLabel(song.key) : 'key not noted';
  return `
    <a class="sf-song" href="#/songs/${encodeURIComponent(song.id)}" data-sf-song="${esc(song.id)}">
      <div class="sf-song-head">
        <div class="sf-song-copy">
          <h3 class="sf-song-title">${esc(song.title)}</h3>
          <p class="sf-song-artist">${esc(song.artist)}</p>
        </div>
        <span class="sf-song-arrow" aria-hidden="true">${icon('arrowRight')}</span>
      </div>
      <div class="sf-song-meta">
        <span class="sf-meta sf-diff">${esc(diff.text)}</span>
        <span class="sf-meta">${esc(keyText)}</span>
        <span class="sf-meta">${esc(song.bpm)} BPM</span>
      </div>
      ${newChord ? `<p class="sf-new-note">${icon('info')} <span>Needs one new chord: <strong>${esc(newChord)}</strong></span></p>` : ''}
      <div class="sf-song-chords" role="list" aria-label="Chords used: ${esc(chords.join(', '))}">
        ${chords.map((name) => `<span class="sf-chord-chip${name === newChord ? ' is-new' : ''}" role="listitem">${esc(name)}</span>`).join('')}
      </div>
    </a>`;
}

export function renderSongFinder(view) {
  const saved = Array.from(new Set(
    store.getKnownChords()
      .map((entry) => chordNameForKnown(entry))
      .filter((name) => FINDER_CHORD_SET.has(name))
  ));
  const savedSet = new Set(saved);
  let selected = FINDER_CHORDS.filter((chord) => savedSet.has(chord.name)).map((chord) => chord.name);
  let includeOneNew = false;

  const saveKnown = (names) => {
    const picked = new Set(names);
    const others = [];
    store.getKnownChords().forEach((entry) => {
      const name = chordNameForKnown(entry);
      if (!name || picked.has(name) || FINDER_CHORD_SET.has(name) || others.includes(name)) return;
      others.push(name);
    });
    const merged = [...names, ...others].map((name) => chordIdForKnown(name) || name);
    return store.setKnownChords(merged);
  };

  view.innerHTML = `
    ${detailTopbar('#/songs', 'Songs', '<span class="tag tag-ghost">Chord finder</span>')}
    <header class="page-head sf-head">
      <p class="eyebrow">Song room</p>
      <h1 class="page-title">Songs I can play now</h1>
      <p class="page-lede">Tap the chords you know. We show songs that use only those chords. Your pick saves on this phone.</p>
    </header>

    <section class="sheet sf-picker-card" aria-labelledby="sf-picker-title">
      <div class="sf-card-head">
        <div>
          <p class="eyebrow">Step 1</p>
          <h2 id="sf-picker-title">Pick your chords</h2>
        </div>
        <span class="tag tag-ghost" data-sf-picked-count>0 on</span>
      </div>
      <p class="section-copy">Turn on every chord you know. Tap it again to turn it off.</p>
      <p class="sf-count" data-sf-count role="status" aria-live="polite"></p>
      <div class="sf-picker-actions">
        <button type="button" class="btn btn-secondary sf-preset-btn" data-sf-preset>Start with what you know</button>
        <button type="button" class="btn btn-ghost sf-clear-btn" data-sf-clear>Clear chords</button>
      </div>
      <label class="sf-search" for="sf-search-input">
        <span class="sf-search-label">Search chords</span>
        <input id="sf-search-input" class="sf-search-input" type="search" inputmode="search" autocomplete="off" spellcheck="false" placeholder="Search chords, like Em or Bm" data-sf-search aria-label="Search chords">
      </label>
      <div class="sf-picker" data-sf-picker>${pickerMarkup()}</div>
      <p class="sf-empty-search" data-sf-empty-search hidden>No chords match that search.</p>
    </section>

    <section class="sf-results-section" aria-labelledby="sf-results-title">
      <div class="sf-results-head">
        <h2 id="sf-results-title">Songs you can play</h2>
        <span class="section-meta sf-results-meta" data-sf-results-meta></span>
      </div>
      <div class="sf-toggle-wrap">
        <label class="switch-row sf-toggle-row" for="sf-one-new">
          <span class="switch-copy">
            <span class="switch-title">Show songs with one new chord too</span>
            <span class="switch-sub">Songs that need just one more chord. The new chord is named on each song.</span>
          </span>
          <input id="sf-one-new" type="checkbox" role="switch" data-sf-one-new>
          <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
        </label>
      </div>
      <p class="sf-extra-count" data-sf-extra-count hidden></p>
      <div class="sf-results" data-sf-results></div>
    </section>

    <p class="page-note">Results use each song's full chord chart. Slash chords count as their base chord, like C/E as C. N.C. is ignored. Your chords save on this phone.</p>`;

  const pickerEl = view.querySelector('[data-sf-picker]');
  const countEl = view.querySelector('[data-sf-count]');
  const pickedCountEl = view.querySelector('[data-sf-picked-count]');
  const resultsEl = view.querySelector('[data-sf-results]');
  const resultsMetaEl = view.querySelector('[data-sf-results-meta]');
  const extraCountEl = view.querySelector('[data-sf-extra-count]');
  const clearBtn = view.querySelector('[data-sf-clear]');
  const presetBtn = view.querySelector('[data-sf-preset]');
  const searchInput = view.querySelector('[data-sf-search]');
  const emptySearchEl = view.querySelector('[data-sf-empty-search]');
  const toggleInput = view.querySelector('[data-sf-one-new]');

  const syncPickerState = () => {
    const onSet = new Set(selected);
    pickerEl.querySelectorAll('[data-sf-chord]').forEach((button) => {
      const on = onSet.has(button.dataset.sfChord);
      button.classList.toggle('is-on', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    clearBtn.disabled = selected.length === 0;
    pickedCountEl.textContent = `${selected.length} on`;
  };

  const applySearch = () => {
    const query = searchInput.value.trim().toLowerCase();
    let shown = 0;
    pickerEl.querySelectorAll('[data-sf-group]').forEach((group) => {
      let groupShown = 0;
      group.querySelectorAll('[data-sf-chord]').forEach((button) => {
        const match = !query || button.dataset.sfChord.toLowerCase().includes(query);
        button.hidden = !match;
        if (match) {
          groupShown += 1;
          shown += 1;
        }
      });
      group.hidden = groupShown === 0;
    });
    emptySearchEl.hidden = shown > 0;
  };

  const render = () => {
    const result = findSongsForChords(selected, includeOneNew);
    const chordCount = selected.length;
    const songCount = result.playable.length;
    countEl.textContent = `You have ${chordCount} chord${chordCount === 1 ? '' : 's'} on. You can play ${songCount} song${songCount === 1 ? '' : 's'} now.`;

    if (includeOneNew && result.extras.length) {
      extraCountEl.hidden = false;
      extraCountEl.textContent = `${result.extras.length} more song${result.extras.length === 1 ? '' : 's'} need${result.extras.length === 1 ? 's' : ''} one new chord.`;
    } else if (!includeOneNew && result.extraTotal > 0) {
      extraCountEl.hidden = false;
      extraCountEl.textContent = `Turn on "Show songs with one new chord too" to see ${result.extraTotal} more song${result.extraTotal === 1 ? '' : 's'}.`;
    } else {
      extraCountEl.hidden = true;
      extraCountEl.textContent = '';
    }

    resultsMetaEl.textContent = includeOneNew && result.extras.length
      ? `${songCount} now · ${result.extras.length} one-new`
      : `${songCount} now`;

    const parts = [];
    if (result.playable.length) {
      parts.push(`
        <div class="sf-result-group" data-sf-group-now>
          <div class="sf-result-group-head">
            <h3>Songs you can play now</h3>
            <span>${result.playable.length}</span>
          </div>
          ${result.playable.map(songRowMarkup).join('')}
        </div>`);
    }
    if (includeOneNew && result.extras.length) {
      parts.push(`
        <div class="sf-result-group sf-extra-group" data-sf-group-extra>
          <div class="sf-result-group-head">
            <h3>With one new chord</h3>
            <span>${result.extras.length}</span>
          </div>
          ${result.extras.map(songRowMarkup).join('')}
        </div>`);
    }
    if (!parts.length) {
      if (!selected.length) {
        parts.push(`<div class="sf-empty" data-sf-empty><strong>No chords on yet.</strong><span>Tap the chords you know above. Or tap "Start with what you know" to try Em, C, Am and G.</span></div>`);
      } else {
        parts.push(`<div class="sf-empty" data-sf-empty><strong>No songs use only those chords yet.</strong><span>Try more chords${result.extraTotal ? ', or turn on "Show songs with one new chord too"' : ''}.</span></div>`);
      }
    }
    resultsEl.innerHTML = parts.join('');
  };

  pickerEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-sf-chord]');
    if (!button) return;
    const name = button.dataset.sfChord;
    const next = new Set(selected);
    if (next.has(name)) next.delete(name);
    else next.add(name);
    selected = FINDER_CHORDS.filter((chord) => next.has(chord.name)).map((chord) => chord.name);
    saveKnown(selected);
    syncPickerState();
    render();
  });

  presetBtn.addEventListener('click', () => {
    selected = PRESET_KNOWN_CHORDS.slice();
    saveKnown(selected);
    syncPickerState();
    render();
  });

  clearBtn.addEventListener('click', () => {
    selected = [];
    saveKnown(selected);
    syncPickerState();
    render();
  });

  searchInput.addEventListener('input', applySearch);

  toggleInput.addEventListener('change', () => {
    includeOneNew = toggleInput.checked;
    render();
  });

  syncPickerState();
  render();
}
