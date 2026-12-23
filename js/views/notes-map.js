// Fretboard Note Map (#/learn/notes): six strings, frets 0 to 12, for small hands.
// Read-only page: no storage key. The chosen chord stays in memory for the page session.

import { CHORD_LIBRARY, LIBRARY_TYPES, libraryChord } from '../chord-library.js';
import { noteAt } from '../fretboard.js';
import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';

const DEFAULT_CHORD = 'E:minor';
const FRETS = Array.from({ length: 13 }, (_, fret) => fret);
const DOTTED_FRETS = new Set([3, 5, 7, 9, 12]);
const STRING_LABELS = { 6: 'low E', 5: 'A', 4: 'D', 3: 'G', 2: 'B', 1: 'high E' };
const ORDINALS = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th', 5: '5th', 6: '6th' };
const OPEN_MIDI = [40, 45, 50, 55, 59, 64];
const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const STRING_ORDER_RIGHT = [1, 2, 3, 4, 5, 6];
const STRING_ORDER_LEFT = [6, 5, 4, 3, 2, 1];
const OPEN_ORDER = [6, 5, 4, 3, 2, 1];

function shortStringLabel(number) {
  if (number === 1) return 'e';
  if (number === 6) return 'E';
  return STRING_LABELS[number] || '';
}

function placeText(fret) {
  return fret === 0 ? 'fret 0 (open)' : `fret ${fret}`;
}

function selectionText(stringNumber, fret, noteName) {
  const ordinal = ORDINALS[stringNumber] || `${stringNumber}th`;
  const label = STRING_LABELS[stringNumber] || '';
  return `${ordinal} string (${label}), ${placeText(fret)}: ${noteName}`;
}

function handedHint(leftHanded) {
  return leftHanded
    ? 'Left-handed view: string 6 (low E) is at the top and string 1 (high E) is at the bottom.'
    : 'Right-handed view: string 1 (high E) is at the top and string 6 (low E) is at the bottom.';
}

function chordById(id) {
  return libraryChord(id) || libraryChord(DEFAULT_CHORD) || CHORD_LIBRARY[0] || null;
}

function chordShapeForNotes(chord) {
  const shapes = chord && Array.isArray(chord.shapes) ? chord.shapes : [];
  return shapes.find((shape) => String(shape.label || '').toLowerCase() === 'open')
    || shapes.find((shape) => shape.isEasy)
    || shapes.find((shape) => shape.isDefault)
    || shapes[0]
    || null;
}

function shapeNoteNames(chord) {
  const shape = chordShapeForNotes(chord);
  const frets = shape ? (shape.frets || (shape.diagram && shape.diagram.frets) || []) : [];
  const names = [];
  frets.forEach((fret, index) => {
    const value = Number(fret);
    if (!Number.isFinite(value) || value < 0) return;
    const midi = OPEN_MIDI[index] + value;
    const pc = ((midi % 12) + 12) % 12;
    names.push(NOTE_NAMES[pc]);
  });
  return names;
}

function chordTypeNames(chord) {
  const type = LIBRARY_TYPES.find((item) => item.id === chord.type);
  if (!type) return [];
  const useFlats = /b/.test(String(chord.root || '')) || chord.root === 'F';
  const flatNames = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  const names = useFlats ? flatNames : NOTE_NAMES;
  return [...new Set((type.intervals || []).map((step) => ((chord.rootPc + step) % 12 + 12) % 12))].map((pc) => names[pc]);
}

function chordNotesText(chord) {
  if (!chord) return 'Chord notes: pick a chord to see its notes.';
  const notes = shapeNoteNames(chord);
  return `Chord notes: ${(notes.length ? notes : chordTypeNames(chord)).join(', ')}`;
}

function chordTonePcs(chord) {
  if (!chord) return new Set();
  const type = LIBRARY_TYPES.find((item) => item.id === chord.type);
  if (type && Array.isArray(type.intervals)) {
    return new Set(type.intervals.map((step) => ((chord.rootPc + step) % 12 + 12) % 12));
  }
  const notes = shapeNoteNames(chord);
  return new Set(notes.map((name) => NOTE_NAMES.indexOf(name)).filter((pc) => pc >= 0));
}

function chordOptionsMarkup() {
  return LIBRARY_TYPES.map((type) => {
    const chords = CHORD_LIBRARY.filter((chord) => chord.type === type.id);
    if (!chords.length) return '';
    return `<optgroup label="${esc(type.label)}">${chords.map((chord) => `<option value="${esc(chord.id)}" data-notes-chord-option>${esc(chord.name)}</option>`).join('')}</optgroup>`;
  }).join('');
}

function openStringsMarkup() {
  return OPEN_ORDER.map((number) => {
    const note = noteAt(number, 0);
    const label = STRING_LABELS[number];
    return `<li class="notes-open-item" data-notes-open-string="${number}">
        <span class="notes-open-label">${number} · ${esc(label)}</span>
        <strong class="notes-open-note">${esc(note ? note.name : '')}</strong>
      </li>`;
  }).join('');
}

function boardMarkup(leftHanded, chord, selected) {
  const order = leftHanded ? STRING_ORDER_LEFT : STRING_ORDER_RIGHT;
  const handed = leftHanded ? 'left' : 'right';
  const tonePcs = chordTonePcs(chord);
  const headCells = FRETS.map((fret) => `<span class="notes-fret-head${DOTTED_FRETS.has(fret) ? ' has-dot' : ''}${fret >= 1 && fret <= 5 ? ' is-easy-head' : ''}${fret >= 6 ? ' is-high-head' : ''}" data-notes-fret-head="${fret}" aria-hidden="true">${fret}</span>`).join('');
  const dotCells = FRETS.map((fret) => `<span class="notes-dot-cell" data-notes-dot-fret="${fret}" aria-hidden="true">${DOTTED_FRETS.has(fret) ? '<i class="notes-fret-dot" data-notes-fret-dot></i>' : ''}</span>`).join('');
  const rows = order.map((number) => {
    const cells = FRETS.map((fret) => {
      const note = noteAt(number, fret);
      if (!note) return '';
      const easyZone = fret >= 1 && fret <= 5;
      const highZone = fret >= 6;
      const inChord = tonePcs.has(note.pc);
      const isSelected = Boolean(selected && selected.string === number && selected.fret === fret);
      const classes = [
        'notes-spot',
        easyZone ? 'is-easy-zone' : '',
        highZone ? 'is-high-zone' : '',
        fret === 0 ? 'is-open' : '',
        inChord ? 'is-chord' : '',
        isSelected ? 'is-selected' : ''
      ].filter(Boolean).join(' ');
      const aria = selectionText(number, fret, note.name);
      return `<button type="button" class="${classes}" data-notes-spot data-string="${number}" data-fret="${fret}" data-note="${esc(note.name)}" data-pc="${note.pc}" aria-pressed="${isSelected ? 'true' : 'false'}" aria-label="${esc(aria)}">${esc(note.name)}</button>`;
    }).join('');
    return `<div class="notes-row notes-string-row" data-notes-string-row="${number}">
        <span class="notes-string-label" aria-hidden="true"><b>${number}</b><small>${esc(shortStringLabel(number))}</small></span>
        ${cells}
      </div>`;
  }).join('');
  const label = `Fretboard note map, frets 0 to 12. ${leftHanded ? 'Left-handed view. String 6 (low E) at the top, string 1 (high E) at the bottom.' : 'Right-handed view. String 1 (high E) at the top, string 6 (low E) at the bottom.'}`;
  return `<div class="notes-board" data-notes-board data-handed="${handed}" role="group" aria-label="${esc(label)}">
      <div class="notes-row notes-head-row" aria-hidden="true">
        <span class="notes-corner">Fret</span>
        ${headCells}
      </div>
      <div class="notes-row notes-dot-row" data-notes-dot-line aria-hidden="true">
        <span class="notes-corner"></span>
        ${dotCells}
      </div>
      ${rows}
    </div>`;
}

export function renderNotesMap(view) {
  let leftHanded = store.getLeftHanded();
  let chordId = DEFAULT_CHORD;
  let selected = null;

  const initialChord = chordById(chordId);
  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('pick')} Small hands</span>`)}
    <div class="notes-page">
      <header class="page-head notes-head">
        <p class="eyebrow">Notes on the neck · Small hands</p>
        <h1 class="page-title">Fretboard Note Map</h1>
        <p class="page-lede">Tap any spot on the neck to see the note, the string and the fret. Pick a chord to light up every spot that belongs to it.</p>
      </header>

      <section class="sheet notes-picker-card" aria-labelledby="notes-picker-title">
        <div class="section-head notes-picker-head">
          <div>
            <p class="eyebrow">Chord picker</p>
            <h2 id="notes-picker-title">Pick a chord</h2>
          </div>
          <div class="notes-picker-tags">
            <span class="tag tag-ghost" data-notes-chord-count>${CHORD_LIBRARY.length} chords</span>
            <span class="tag tag-yellow" data-notes-chord-current>${esc(initialChord ? `${initialChord.name} · ${initialChord.full}` : '')}</span>
          </div>
        </div>
        <label class="notes-field-label" for="notes-chord-select">Chord</label>
        <select id="notes-chord-select" class="notes-select" data-notes-chord aria-label="Pick a chord">
          ${chordOptionsMarkup()}
        </select>
      </section>

      <section class="sheet notes-board-card" aria-labelledby="notes-board-title">
        <div class="section-head notes-board-head">
          <div>
            <p class="eyebrow">The neck</p>
            <h2 id="notes-board-title">Six strings, frets 0 to 12</h2>
          </div>
          <span class="tag tag-ghost" data-notes-handed-tag>${leftHanded ? 'Left-handed view' : 'Right-handed view'}</span>
        </div>
        <p class="notes-easy-line" data-notes-easy-line><strong>Start on the easy side.</strong> Small hands can stay in frets 1 to 5 while learning.</p>
        <p class="notes-chord-notes" data-notes-chord-notes aria-live="polite">${esc(chordNotesText(initialChord))}</p>
        <p class="notes-selection" data-notes-selection role="status" aria-live="polite">Tap any spot on the neck to see its note.</p>
        <p class="notes-scroll-hint">Swipe the neck sideways to see all 13 frets.</p>
        <div class="notes-scroll" tabindex="0" role="region" aria-label="Fretboard note map. Swipe sideways to see frets 0 to 12." data-notes-scroll>
          <div data-notes-board-wrap>${boardMarkup(leftHanded, initialChord, selected)}</div>
        </div>
        <div class="notes-open-wrap">
          <p class="notes-open-title">Open string notes</p>
          <ul class="notes-open-list" data-notes-open-strings aria-label="Open string notes from low E to high E">
            ${openStringsMarkup()}
          </ul>
        </div>
        <p class="notes-handed-note" data-notes-handed-note>${esc(handedHint(leftHanded))}</p>
      </section>
      <p class="page-note">Chords only. Nothing on this page is saved.</p>
    </div>`;

  const select = view.querySelector('[data-notes-chord]');
  const boardWrap = view.querySelector('[data-notes-board-wrap]');
  const chordNotesEl = view.querySelector('[data-notes-chord-notes]');
  const chordCurrentEl = view.querySelector('[data-notes-chord-current]');
  const selectionEl = view.querySelector('[data-notes-selection]');
  const handedTag = view.querySelector('[data-notes-handed-tag]');
  const handedNoteEl = view.querySelector('[data-notes-handed-note]');
  const scrollEl = view.querySelector('[data-notes-scroll]');
  if (select) select.value = chordId;

  const paintSelectionText = () => {
    if (!selectionEl) return;
    if (!selected) {
      selectionEl.textContent = 'Tap any spot on the neck to see its note.';
      return;
    }
    const note = noteAt(selected.string, selected.fret);
    selectionEl.textContent = note ? selectionText(selected.string, selected.fret, note.name) : 'Tap any spot on the neck to see its note.';
  };

  const paintSelectedClasses = () => {
    if (!boardWrap) return;
    boardWrap.querySelectorAll('[data-notes-spot]').forEach((spot) => {
      const on = Boolean(selected && Number(spot.dataset.string) === selected.string && Number(spot.dataset.fret) === selected.fret);
      spot.classList.toggle('is-selected', on);
      spot.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  };

  const paintBoard = () => {
    const chord = chordById(chordId);
    if (boardWrap) boardWrap.innerHTML = boardMarkup(leftHanded, chord, selected);
    if (handedNoteEl) handedNoteEl.textContent = handedHint(leftHanded);
    if (handedTag) handedTag.textContent = leftHanded ? 'Left-handed view' : 'Right-handed view';
    if (scrollEl) {
      scrollEl.setAttribute('aria-label', `Fretboard note map. ${leftHanded ? 'Left-handed view.' : 'Right-handed view.'} Swipe sideways to see frets 0 to 12.`);
    }
  };

  const paintChord = () => {
    const chord = chordById(chordId);
    if (chordNotesEl) chordNotesEl.textContent = chordNotesText(chord);
    if (chordCurrentEl) chordCurrentEl.textContent = chord ? `${chord.name} · ${chord.full}` : '';
    paintBoard();
  };

  const onClick = (event) => {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    const spot = target.closest('[data-notes-spot]');
    if (!spot) return;
    selected = { string: Number(spot.dataset.string), fret: Number(spot.dataset.fret) };
    paintSelectionText();
    paintSelectedClasses();
  };

  const onChordChange = () => {
    if (!select) return;
    chordId = libraryChord(select.value) ? select.value : DEFAULT_CHORD;
    paintChord();
    paintSelectionText();
  };

  const onHandedChange = (event) => {
    const next = event && event.detail && typeof event.detail.leftHanded === 'boolean'
      ? event.detail.leftHanded
      : store.getLeftHanded();
    leftHanded = Boolean(next);
    paintBoard();
    paintSelectionText();
  };

  view.addEventListener('click', onClick);
  if (select) select.addEventListener('change', onChordChange);
  window.addEventListener('loud:left-handed', onHandedChange);
  paintChord();
  paintSelectionText();

  return function cleanupNotesMap() {
    view.removeEventListener('click', onClick);
    if (select) select.removeEventListener('change', onChordChange);
    window.removeEventListener('loud:left-handed', onHandedChange);
  };
}
