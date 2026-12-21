// My setlist: one saved list of songs, with search, order and set mode links.

import { SONGS } from '../song-data.js';
import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { bindSetlistPrint, setlistText } from '../song-print.js';

const SONG_BY_ID = new Map(SONGS.map((song) => [song.id, song]));
const MAX_RESULTS = 20;

function normalize(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function itemsFor(setlist) {
  return setlist.songs.map((id) => SONG_BY_ID.get(id)).filter(Boolean);
}

function totalLine(items) {
  const count = items.length;
  if (!count) return '0 songs.';
  const avgSeconds = items.reduce((sum, song) => sum + (Number(song.estimatedSeconds) || 0), 0) / count;
  const minutes = avgSeconds > 0 ? Math.max(1, Math.round(avgSeconds / 60)) : 0;
  if (count === 1) return `1 song.${minutes ? ` About ${minutes} ${minutes === 1 ? 'minute' : 'minutes'}.` : ''}`;
  return `${count} songs.${minutes ? ` About ${minutes} minutes a song.` : ''}`;
}

function titleOf(id) {
  const song = SONG_BY_ID.get(String(id || ''));
  return song ? song.title : 'song';
}

function startMarkup(items) {
  if (!items.length) return '';
  return `<a class="btn btn-primary btn-block setlist-start-btn" href="#/songs/${encodeURIComponent(items[0].id)}/set" data-setlist-start>${icon('play')} Start set</a>`;
}

function emptyMarkup() {
  return `<div class="sheet setlist-empty" data-setlist-empty>
    <p>Your setlist is empty. Add songs from the <a class="setlist-empty-link" href="#/songs" data-setlist-add-songs-link>Songs page</a>.</p>
    <button type="button" class="btn btn-secondary btn-block" data-setlist-find>${icon('songs')} Search songs</button>
  </div>`;
}

async function copyPlainText(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back to a selected text box below.
    }
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.left = '0';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.focus();
    area.select();
    area.setSelectionRange(0, area.value.length);
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function chordCountFor(song) {
  const list = Array.isArray(song && song.chords) ? song.chords : [];
  return new Set(list.map((chord) => (typeof chord === 'string' ? chord : chord && chord.name)).filter(Boolean)).size;
}

function rowMarkup(song, index, total) {
  const diffLabel = song.difficulty.label || song.difficulty.bucket || 'Medium';
  const keyLabel = song.key || 'Key not noted';
  const title = esc(song.title);
  const chordCount = chordCountFor(song);
  return `<li class="setlist-row" data-setlist-row="${esc(song.id)}">
    <div class="setlist-copy">
      <a class="setlist-title" href="#/songs/${encodeURIComponent(song.id)}">${title}</a>
      <span class="setlist-artist">${esc(song.artist)}</span>
      <span class="setlist-meta">
        <span class="setlist-chip setlist-chip-count">${chordCount} ${chordCount === 1 ? 'chord' : 'chords'}</span>
        <span class="setlist-chip setlist-chip-diff">${esc(diffLabel)}</span>
        <span class="setlist-chip setlist-chip-key">${esc(keyLabel)}</span>
      </span>
    </div>
    <div class="setlist-row-actions">
      <button type="button" class="setlist-icon-btn" data-setlist-up="${esc(song.id)}" aria-label="Move ${title} up" title="Move up"${index === 0 ? ' disabled' : ''}><span aria-hidden="true">&#8593;</span><span>Up</span></button>
      <button type="button" class="setlist-icon-btn" data-setlist-down="${esc(song.id)}" aria-label="Move ${title} down" title="Move down"${index === total - 1 ? ' disabled' : ''}><span aria-hidden="true">&#8595;</span><span>Down</span></button>
      <button type="button" class="setlist-remove-btn" data-setlist-remove="${esc(song.id)}" aria-label="Remove ${title} from your setlist">Remove</button>
    </div>
  </li>`;
}

function listMarkup(items) {
  if (!items.length) return emptyMarkup();
  return `<ol class="sheet setlist-list" data-setlist-list>${items.map((song, index) => rowMarkup(song, index, items.length)).join('')}</ol>`;
}

function resultMarkup(song) {
  const diffLabel = song.difficulty.label || song.difficulty.bucket || 'Medium';
  const keyLabel = song.key || 'Key not noted';
  const title = esc(song.title);
  return `<li class="setlist-result" data-setlist-result="${esc(song.id)}">
    <div class="setlist-result-copy">
      <strong>${title}</strong>
      <span>${esc(song.artist)} · ${esc(diffLabel)} · ${esc(keyLabel)}</span>
    </div>
    <button type="button" class="setlist-add-btn" data-setlist-add="${esc(song.id)}" aria-label="Add ${title} to your setlist">Add</button>
  </li>`;
}

function searchMarkup(rawQuery, setIds) {
  const query = rawQuery.trim();
  if (!query) {
    return { count: 'Type a song or band name to add songs.', html: '' };
  }
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  if (!tokens.length) return { count: 'Type a song or band name to add songs.', html: '' };
  const matches = [];
  let total = 0;
  for (const song of SONGS) {
    if (setIds.has(song.id)) continue;
    const haystack = normalize(`${song.title} ${song.artist}`);
    if (!tokens.every((token) => haystack.includes(token))) continue;
    total += 1;
    if (matches.length < MAX_RESULTS) matches.push(song);
  }
  if (!total) {
    return { count: `No songs match “${query}”.`, html: '' };
  }
  const extra = total > MAX_RESULTS ? ` Showing the first ${MAX_RESULTS}; type more to narrow the list.` : '';
  return {
    count: `${total} ${total === 1 ? 'song' : 'songs'} found.${extra}`,
    html: `<ul class="setlist-results-list">${matches.map(resultMarkup).join('')}</ul>`
  };
}

export function renderSetlist(view) {
  const initial = store.getSetlist();
  const initialItems = itemsFor(initial);

  view.innerHTML = `
    ${detailTopbar('#/songs', 'Songs', '<span class="tag tag-ghost">Setlist</span>')}
    <header class="page-head setlist-head">
      <p class="eyebrow">My setlist</p>
      <h1 class="page-title" data-setlist-title>${esc(initial.name)}</h1>
      <p class="page-lede">Build a set order for your next practice or gig. Add songs, move them, then start the set.</p>
    </header>

    <section class="sheet setlist-top-card" aria-labelledby="setlist-top-title">
      <label class="setlist-name-field" for="setlist-name-input">
        <span class="setlist-field-label">Setlist name</span>
        <input id="setlist-name-input" class="setlist-name-input" type="text" maxlength="40" autocomplete="off" spellcheck="false" value="${esc(initial.name)}" data-setlist-name aria-label="Setlist name">
      </label>
      <p id="setlist-top-title" class="setlist-total" data-setlist-total>${esc(totalLine(initialItems))}</p>
      <div data-setlist-start-wrap>${startMarkup(initialItems)}</div>
      <button type="button" class="song-export-btn setlist-print-btn" data-setlist-print${initialItems.length ? '' : ' disabled'}>${icon('print')}<span>Print setlist</span></button>
      <button type="button" class="song-export-btn setlist-print-btn setlist-copy-btn" data-setlist-copy${initialItems.length ? '' : ' disabled'} aria-label="${initialItems.length ? 'Copy setlist as text' : 'Your setlist is empty'}">${icon('grid')}<span>${initialItems.length ? 'Copy setlist' : 'Your setlist is empty'}</span></button>
      <button type="button" class="song-export-btn setlist-print-btn setlist-clear-btn" data-setlist-clear${initialItems.length ? '' : ' disabled'}>Clear setlist</button>
      <p class="setlist-status" data-setlist-status role="status" aria-live="polite"></p>
    </section>

    <section class="setlist-list-section" aria-label="Songs in your setlist" data-setlist-list-wrap>${listMarkup(initialItems)}</section>

    <section class="sheet setlist-add-card" aria-labelledby="setlist-add-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Add songs</p>
          <h2 id="setlist-add-title">Search songs</h2>
        </div>
      </div>
      <label class="setlist-search" for="setlist-search-input">
        <span class="setlist-field-label">Song, band or artist</span>
        <input id="setlist-search-input" class="setlist-search-input" type="search" inputmode="search" autocomplete="off" spellcheck="false" placeholder="Search song, band or artist" data-setlist-search aria-label="Search songs to add to your setlist">
      </label>
      <p class="setlist-result-count" data-setlist-result-count></p>
      <div class="setlist-results" data-setlist-results></div>
    </section>`;

  const titleEl = view.querySelector('[data-setlist-title]');
  const nameInput = view.querySelector('[data-setlist-name]');
  const totalEl = view.querySelector('[data-setlist-total]');
  const startWrap = view.querySelector('[data-setlist-start-wrap]');
  const statusEl = view.querySelector('[data-setlist-status]');
  const listWrap = view.querySelector('[data-setlist-list-wrap]');
  const searchInput = view.querySelector('[data-setlist-search]');
  const resultCount = view.querySelector('[data-setlist-result-count]');
  const resultsEl = view.querySelector('[data-setlist-results]');
  const printBtn = view.querySelector('[data-setlist-print]');
  const copyBtn = view.querySelector('[data-setlist-copy]');
  const clearBtn = view.querySelector('[data-setlist-clear]');

  function setMessage(text) {
    if (statusEl) statusEl.textContent = text;
  }

  function paintResults() {
    const query = searchInput ? searchInput.value : '';
    const info = searchMarkup(query, new Set(store.getSetlist().songs));
    if (resultCount) resultCount.textContent = info.count;
    if (resultsEl) resultsEl.innerHTML = info.html;
  }

  function refresh() {
    const current = store.getSetlist();
    const items = itemsFor(current);
    if (titleEl) titleEl.textContent = current.name;
    if (nameInput && document.activeElement !== nameInput) nameInput.value = current.name;
    if (totalEl) totalEl.textContent = totalLine(items);
    if (startWrap) startWrap.innerHTML = startMarkup(items);
    if (printBtn) printBtn.disabled = items.length === 0;
    if (copyBtn) {
      copyBtn.disabled = items.length === 0;
      copyBtn.setAttribute('aria-label', items.length ? 'Copy setlist as text' : 'Your setlist is empty');
      const copyLabel = copyBtn.querySelector('span');
      if (copyLabel) copyLabel.textContent = items.length ? 'Copy setlist' : 'Your setlist is empty';
    }
    if (clearBtn) clearBtn.disabled = items.length === 0;
    if (listWrap) listWrap.innerHTML = listMarkup(items);
    paintResults();
  }

  async function onCopy() {
    const current = store.getSetlist();
    const items = itemsFor(current);
    if (!items.length) {
      setMessage('Your setlist is empty.');
      return;
    }
    const ok = await copyPlainText(setlistText(current.name, items));
    setMessage(ok ? 'Setlist copied as text.' : 'Could not copy the setlist. Try again.');
  }

  function onClick(event) {
    const copy = event.target.closest('[data-setlist-copy]');
    if (copy) {
      if (copy.disabled || !store.getSetlist().songs.length) return;
      onCopy();
      return;
    }
    const up = event.target.closest('[data-setlist-up]');
    if (up) {
      const id = up.dataset.setlistUp;
      if (store.moveSetlistSong(id, -1)) {
        setMessage(`Moved ${titleOf(id)} up.`);
        refresh();
      }
      return;
    }
    const down = event.target.closest('[data-setlist-down]');
    if (down) {
      const id = down.dataset.setlistDown;
      if (store.moveSetlistSong(id, 1)) {
        setMessage(`Moved ${titleOf(id)} down.`);
        refresh();
      }
      return;
    }
    const remove = event.target.closest('[data-setlist-remove]');
    if (remove) {
      const id = remove.dataset.setlistRemove;
      store.removeFromSetlist(id);
      setMessage(`Removed ${titleOf(id)} from your setlist.`);
      refresh();
      return;
    }
    const clear = event.target.closest('[data-setlist-clear]');
    if (clear) {
      if (!store.getSetlist().songs.length) return;
      if (!window.confirm('Clear your setlist?')) return;
      store.clearSetlist();
      setMessage('Setlist cleared.');
      refresh();
      return;
    }
    const add = event.target.closest('[data-setlist-add]');
    if (add) {
      const id = add.dataset.setlistAdd;
      store.addToSetlist(id);
      setMessage(`Added ${titleOf(id)} to your setlist.`);
      refresh();
      if (searchInput) searchInput.focus();
      return;
    }
    const find = event.target.closest('[data-setlist-find]');
    if (find && searchInput) {
      searchInput.scrollIntoView({ block: 'center' });
      searchInput.focus();
    }
  }

  const onSearch = () => paintResults();

  const onNameInput = () => {
    if (!nameInput) return;
    store.setSetlistName(nameInput.value);
    const current = store.getSetlist();
    if (titleEl) titleEl.textContent = nameInput.value.trim() || current.name;
  };

  const onNameBlur = () => {
    if (!nameInput) return;
    store.setSetlistName(nameInput.value);
    const current = store.getSetlist();
    nameInput.value = current.name;
    if (titleEl) titleEl.textContent = current.name;
  };

  const onNameKey = (event) => {
    if (event.key === 'Enter' && nameInput) {
      event.preventDefault();
      nameInput.blur();
    }
  };

  view.addEventListener('click', onClick);
  if (searchInput) searchInput.addEventListener('input', onSearch);
  if (nameInput) {
    nameInput.addEventListener('input', onNameInput);
    nameInput.addEventListener('blur', onNameBlur);
    nameInput.addEventListener('keydown', onNameKey);
  }
  paintResults();
  const cleanupSetlistPrint = bindSetlistPrint(view, {
    getTitle: () => store.getSetlist().name,
    getSongs: () => itemsFor(store.getSetlist())
  });

  return () => {
    cleanupSetlistPrint();
    view.removeEventListener('click', onClick);
    if (searchInput) searchInput.removeEventListener('input', onSearch);
    if (nameInput) {
      nameInput.removeEventListener('input', onNameInput);
      nameInput.removeEventListener('blur', onNameBlur);
      nameInput.removeEventListener('keydown', onNameKey);
    }
  };
}
