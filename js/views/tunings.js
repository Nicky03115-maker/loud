// Other tunings helper page (#/learn/tunings, #/tunings).
// One card per tuning the song library uses, with string notes, change markers,
// safe tuning steps and song links. Read-only page: no storage key, no lyrics.

import { SONGS } from '../song-data.js';
import { TUNINGS } from '../tuner-engine.js';
import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';

const STANDARD_NOTES = ['E', 'A', 'D', 'G', 'B', 'E'];
const STRING_NUMBERS = [6, 5, 4, 3, 2, 1];
const PAGE_SIZE = 20;

// Keep the common tunings first, then the rest that the library uses.
const TUNING_ORDER = [
  'Standard',
  'Drop D',
  'Eb standard',
  'D standard',
  'Drop B',
  'Drop C',
  'Drop C#',
  'Drop Db',
  'Drop A',
  'C# standard',
  'Drop Bb'
];

const TUNING_COPY = {
  Standard: 'No change from standard tuning. Tune each string to E, A, D, G, B and E.',
  'Drop D': 'Only the low E goes down to D. Turn the peg slowly.',
  'Eb standard': 'All six strings go down one half step. This is also called E flat standard. Turn each peg slowly.',
  'D standard': 'All six strings go down two half steps. This is also called D standard. Turn each peg slowly.',
  'Drop B': 'All six strings change. The low string drops to B and the other five go lower too. Turn each peg slowly.',
  'Drop C': 'All six strings change. The low string drops to C, and the other five go down two half steps. Turn each peg slowly.',
  'Drop C#': 'All six strings change. The low string drops to C#, and the other five go down one half step. Same pitch as Drop Db. Turn each peg slowly.',
  'Drop Db': 'All six strings change. The low string drops to Db, and the other five go down one half step. Same pitch as Drop C#. Turn each peg slowly.',
  'Drop A': 'All six strings change. The low string drops to A, and the other five go lower too. Turn each peg slowly.',
  'C# standard': 'All six strings go down three half steps. Turn each peg slowly.',
  'Drop Bb': 'All six strings change. The low string drops to Bb, and the other five go down four half steps. Turn each peg slowly.'
};

const TUNER_TO_LIBRARY = {
  standard: 'Standard',
  'drop-d': 'Drop D',
  'half-step-down': 'Eb standard',
  'full-step-down': 'D standard',
  'drop-c': 'Drop C'
};

const SAFETY_STEPS = [
  ['Turn pegs slowly.', 'A small turn changes the note. Stop when the tuner shows the right note.'],
  ['Go a little below the note, then back up.', 'Turn the peg down past the note, then turn up to it. This helps the string stay in tune.'],
  ['Do not force a stuck peg.', 'If a peg will not turn, stop and ask an adult or a shop.'],
  ['Let new strings settle.', 'New strings stretch and go flat. Tune again after a few minutes and after you play.']
];

function tuningSlug(name) {
  return String(name).toLowerCase()
    .replace(/#/g, '-sharp')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function notesOf(tuning) {
  const tokens = String((tuning && tuning.notes) || '').trim().split(/\s+/).filter(Boolean);
  return tokens.length === 6 ? tokens : STANDARD_NOTES.slice();
}

function buildGroups(songs) {
  const map = new Map();
  songs.forEach((song) => {
    const tuning = song.tuning || {};
    const name = String(tuning.name || 'Standard').trim() || 'Standard';
    if (!map.has(name)) {
      map.set(name, {
        name,
        slug: tuningSlug(name),
        notes: notesOf(tuning),
        songs: []
      });
    }
    map.get(name).songs.push(song);
  });
  const rank = (name) => {
    const index = TUNING_ORDER.indexOf(name);
    return index === -1 ? TUNING_ORDER.length : index;
  };
  return [...map.values()].sort((a, b) => {
    const ra = rank(a.name);
    const rb = rank(b.name);
    if (ra !== rb) return ra - rb;
    if (a.songs.length !== b.songs.length) return b.songs.length - a.songs.length;
    return a.name.localeCompare(b.name);
  });
}

function changeList(notes) {
  return notes.map((note, index) => ({
    number: STRING_NUMBERS[index],
    from: STANDARD_NOTES[index],
    to: note,
    changed: note.toLowerCase() !== STANDARD_NOTES[index].toLowerCase()
  }));
}

function changedSummary(changes) {
  const changed = changes.filter((item) => item.changed);
  if (!changed.length) return 'No strings change from standard.';
  const list = changed.map((item) => `${item.number} (${item.from} to ${item.to})`);
  if (changed.length === STRING_NUMBERS.length) return 'All 6 strings change from standard.';
  if (changed.length === 1) return `Only string ${list[0]} changes from standard.`;
  return `${changed.length} strings change from standard: ${list.join(', ')}.`;
}

function handedCopy(leftHanded) {
  return leftHanded
    ? {
        tag: 'Left-handed view',
        note: 'Your left hand strums and your right hand frets. String numbers stay the same: string 6 is the thick low string and string 1 is the thin high string. Turn the peg for each string name shown.'
      }
    : {
        tag: 'Right-handed view',
        note: 'Your right hand strums and your left hand frets. String numbers stay the same: string 6 is the thick low string and string 1 is the thin high string. Turn the peg for each string name shown.'
      };
}

function stringsMarkup(group) {
  return changeList(group.notes).map((item, index) => {
    const edge = index === 0 ? ' Thickest string.' : index === STRING_NUMBERS.length - 1 ? ' Thinnest string.' : '';
    const label = item.changed
      ? `String ${item.number}: ${item.to}. Changed from ${item.from}.${edge}`
      : `String ${item.number}: ${item.to}. Same as standard.${edge}`;
    return `<li class="tunings-string${item.changed ? ' is-changed' : ' is-same'}" data-tunings-string="${item.number}" data-note="${esc(item.to)}" data-standard-note="${esc(item.from)}" data-changed="${item.changed ? 'true' : 'false'}" aria-label="${esc(label)}">
          <span class="tunings-string-head">String ${item.number}</span>
          <strong class="tunings-string-note">${esc(item.to)}</strong>
          <span class="tunings-string-flag">${item.changed ? 'Changed' : 'Same'}</span>
          ${item.changed ? `<span class="tunings-string-was">was ${esc(item.from)}</span>` : ''}
        </li>`;
  }).join('');
}

function songRowsMarkup(group, limit) {
  return group.songs.slice(0, limit).map((song) => `
            <li class="tunings-song-item">
              <a class="tunings-song-link" href="#/songs/${encodeURIComponent(song.id)}" data-tunings-song="${esc(song.id)}" data-tunings-song-tuning="${esc(group.slug)}">
                <span class="tunings-song-title">${esc(song.title)}</span>
                <span class="tunings-song-artist">${esc(song.artist)}</span>
              </a>
            </li>`).join('');
}

function songsSummary(group, visible) {
  return visible >= group.songs.length
    ? `All ${group.songs.length.toLocaleString('en-US')} ${group.songs.length === 1 ? 'song' : 'songs'} shown.`
    : `Showing ${visible.toLocaleString('en-US')} of ${group.songs.length.toLocaleString('en-US')} songs.`;
}

function cardMarkup(group, index, total) {
  const changes = changeList(group.notes);
  const changedNumbers = changes.filter((item) => item.changed).map((item) => item.number);
  const plain = TUNING_COPY[group.name]
    || `All strings shown here use ${group.name}. Turn any changed peg slowly.`;
  const count = group.songs.length;
  const visible = Math.min(count, PAGE_SIZE);
  const more = count > PAGE_SIZE;
  return `
      <section class="sheet tunings-card" id="tuning-${esc(group.slug)}" data-tuning-card="${esc(group.slug)}" data-tuning-name="${esc(group.name)}" data-tuning-notes="${esc(group.notes.join(' '))}" data-tuning-count="${count}" data-changed-strings="${changedNumbers.join(' ')}" aria-labelledby="tuning-${esc(group.slug)}-title">
        <div class="section-head tunings-card-head">
          <div>
            <p class="eyebrow">Tuning ${index + 1} of ${total}</p>
            <h2 id="tuning-${esc(group.slug)}-title">${esc(group.name)}</h2>
          </div>
          <span class="tag tag-yellow tunings-count" data-tunings-count="${count}">${count.toLocaleString('en-US')} ${count === 1 ? 'song' : 'songs'}</span>
        </div>
        <p class="tunings-card-sub">Open string notes, low to high (string 6 to string 1).</p>
        <p class="tunings-plain" data-tunings-plain>${esc(plain)}</p>
        <ol class="tunings-strings" aria-label="Open string notes for ${esc(group.name)}, from low to high">${stringsMarkup(group)}
        </ol>
        <p class="tunings-change-line" data-tunings-change-line>${esc(changedSummary(changes))}</p>

        <div class="tunings-songs" data-tunings-songs="${esc(group.slug)}">
          <div class="tunings-songs-head">
            <h3>Songs in this tuning</h3>
            <span class="tunings-showing" data-tunings-showing role="status">${esc(songsSummary(group, visible))}</span>
          </div>
          <ul class="tunings-song-list" data-tunings-song-list>${songRowsMarkup(group, visible)}
          </ul>
          ${more ? `<button type="button" class="btn btn-secondary tunings-more-btn" data-tunings-more="${esc(group.slug)}" aria-label="Show more songs in ${esc(group.name)}">Show more</button>` : ''}
        </div>
      </section>`;
}

function openTunerNote(groups) {
  const libraryNames = new Set(groups.map((group) => group.name.toLowerCase()));
  const missingOpen = TUNINGS
    .filter((tuning) => !TUNER_TO_LIBRARY[tuning.id] && !libraryNames.has(String(tuning.name).toLowerCase()))
    .map((tuning) => tuning.name);
  if (!missingOpen.length) return '';
  const names = missingOpen.length === 1
    ? missingOpen[0]
    : `${missingOpen.slice(0, -1).join(', ')} or ${missingOpen[missingOpen.length - 1]}`;
  return `<p class="tunings-open-note" data-tunings-open-note>No song in the library uses ${esc(names)} yet. The tuner still has ${missingOpen.length === 1 ? 'it' : 'both'}.</p>`;
}

export function renderTunings(view) {
  const groups = buildGroups(SONGS);
  const totalSongs = SONGS.length;
  const openNote = openTunerNote(groups);
  let leftHanded = store.getLeftHanded();
  const safety = SAFETY_STEPS.map(([head, body]) => `
          <li data-tunings-safety-step><strong>${esc(head)}</strong> ${esc(body)}</li>`).join('');

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('wave')} ${groups.length} tunings</span>`)}
    <div class="tunings-page" data-tunings-page data-handed="${leftHanded ? 'left' : 'right'}" data-tunings-total="${groups.length}" data-tunings-song-total="${totalSongs}">
      <header class="page-head tunings-head">
        <p class="eyebrow">Learn · Tuning helper</p>
        <h1 class="page-title">Other tunings.</h1>
        <p class="page-lede">Songs in the library use ${groups.length} tunings across ${totalSongs.toLocaleString('en-US')} songs. Pick a tuning to see the six string notes, the strings that change, and songs you can play.</p>
        <div class="tunings-links">
          <a class="btn btn-primary tunings-link-btn" href="#/tools/tuner" data-tunings-link="tuner">Open the tuner ${icon('arrowRight')}</a>
          <a class="btn btn-secondary tunings-link-btn" href="#/learn" data-tunings-link="learn">Go to Learn ${icon('arrowRight')}</a>
        </div>
        <div class="tunings-handed-row">
          <span class="tag tag-ghost" data-tunings-handed-tag></span>
          <p class="tunings-handed-note" data-tunings-handed-note></p>
        </div>
      </header>

      <section class="sheet tunings-safety" data-tunings-safety aria-labelledby="tunings-safety-title">
        <div class="section-head">
          <div>
            <p class="eyebrow">Before you turn a peg</p>
            <h2 id="tunings-safety-title">Tune down safely</h2>
          </div>
          <span class="tag tag-yellow">${icon('info')} Go slow</span>
        </div>
        <ul class="tunings-safety-list">${safety}
        </ul>
        <p class="tunings-safety-copy">Tune one string at a time. Pluck the string, watch the tuner, and turn the peg for that string. Your blue Ashthorpe C86 acoustic-electric uses the same six strings.</p>
      </section>

      <div class="tunings-cards" data-tunings-cards>
        ${groups.map((group, index) => cardMarkup(group, index, groups.length)).join('')}
      </div>
      ${openNote}

      <p class="fineprint tunings-foot">Nothing on this page is saved. Chords only. Tune one string at a time, and use the tuner to check each note.</p>
    </div>`;

  const pageEl = view.querySelector('[data-tunings-page]');
  const tagEl = view.querySelector('[data-tunings-handed-tag]');
  const noteEl = view.querySelector('[data-tunings-handed-note]');
  const groupBySlug = new Map(groups.map((group) => [group.slug, group]));
  // Show more state stays in memory for this visit only. No storage key is written.
  const shown = new Map();

  function paintHanded() {
    const copy = handedCopy(leftHanded);
    if (pageEl) pageEl.dataset.handed = leftHanded ? 'left' : 'right';
    if (tagEl) tagEl.textContent = copy.tag;
    if (noteEl) noteEl.textContent = copy.note;
  }

  function paintSongs(slug) {
    const group = groupBySlug.get(slug);
    const wrap = pageEl ? pageEl.querySelector(`[data-tunings-songs="${slug}"]`) : null;
    if (!group || !wrap) return;
    const visible = Math.min(group.songs.length, shown.get(slug) || PAGE_SIZE);
    const list = wrap.querySelector('[data-tunings-song-list]');
    const showing = wrap.querySelector('[data-tunings-showing]');
    const moreBtn = wrap.querySelector('[data-tunings-more]');
    if (list) list.innerHTML = songRowsMarkup(group, visible);
    if (showing) showing.textContent = songsSummary(group, visible);
    if (moreBtn) {
      const hasMore = visible < group.songs.length;
      moreBtn.hidden = !hasMore;
      moreBtn.setAttribute('aria-label', `Show more songs in ${group.name}`);
    }
  }

  function onMoreClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    const button = target ? target.closest('[data-tunings-more]') : null;
    if (!button || !pageEl || !pageEl.contains(button)) return;
    const slug = button.dataset.tuningsMore;
    const group = groupBySlug.get(slug);
    if (!group) return;
    const current = shown.get(slug) || PAGE_SIZE;
    shown.set(slug, Math.min(group.songs.length, current + PAGE_SIZE));
    paintSongs(slug);
  }

  function onHandedChange(event) {
    const next = event && event.detail && typeof event.detail.leftHanded === 'boolean'
      ? event.detail.leftHanded
      : store.getLeftHanded();
    leftHanded = Boolean(next);
    paintHanded();
  }

  if (pageEl) pageEl.addEventListener('click', onMoreClick);
  window.addEventListener('loud:left-handed', onHandedChange);
  paintHanded();

  return function cleanupTunings() {
    if (pageEl) pageEl.removeEventListener('click', onMoreClick);
    window.removeEventListener('loud:left-handed', onHandedChange);
  };
}
