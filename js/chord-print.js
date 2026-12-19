// Print my chords: one clean print-only sheet with the Easy chord diagram
// for every chord saved in Chords I know (loud.knownChords.v1), in the same
// order as the Chords page library list. Uses the app's print-only view
// pattern. No new storage keys, no coins, no badges.

import { CHORD_LIBRARY } from './chord-library.js';
import { chordDiagram } from './diagrams.js';
import { chordKnownInList, readSavedKnownChordList } from './known-chords-filter.js';
import { dayKey } from './extras.js';
import { esc } from './ui.js';
import { icon } from './icons.js';

// Same group order as CHORD_CATEGORIES on the Chords page.
const CHORD_CATEGORIES = ['open', 'barre', 'power', 'rest'];
const KNOWN_CHORDS_KEY = 'loud.knownChords.v1';

function chordCategory(chord) {
  if (chord.type === 'power') return 'power';
  if (chord.hasOpen || chord.easyOpen) return 'open';
  if (chord.hasBarre) return 'barre';
  return 'rest';
}

function chordEntries(knownList) {
  const entries = [];
  const seen = new Set();
  CHORD_CATEGORIES.forEach((category) => {
    CHORD_LIBRARY.forEach((chord) => {
      if (seen.has(chord.id) || chordCategory(chord) !== category) return;
      if (!chordKnownInList(chord, knownList)) return;
      const shape = chord.shapes.find((item) => item.isEasy) || chord.shapes[0];
      if (!shape) return;
      seen.add(chord.id);
      entries.push({ chord, shape });
    });
  });
  return entries;
}

function fretLine(shape) {
  const frets = Array.isArray(shape.frets) ? shape.frets : [];
  return frets.map((fret) => (fret < 0 ? 'X' : fret === 0 ? '0' : String(fret))).join(' ');
}

function fingerLine(shape) {
  const fingers = Array.isArray(shape.fingers) ? shape.fingers : [];
  return fingers.map((finger) => (finger && String(finger).trim() ? String(finger) : '-')).join(' ');
}

function printDateLabel(now) {
  const key = dayKey(now);
  const [year, month, day] = String(key || '').split('-').map(Number);
  if (!year || !month || !day) return key;
  try {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(new Date(year, month - 1, day, 12, 0, 0, 0));
  } catch {
    return key;
  }
}

export function buildChordPrintData(now = new Date()) {
  const entries = chordEntries(readSavedKnownChordList());
  return {
    dateKey: dayKey(now),
    dateLabel: printDateLabel(now),
    chords: entries.map(({ chord, shape }) => ({
      chord,
      shape,
      frets: fretLine(shape),
      fingers: fingerLine(shape)
    }))
  };
}

export function chordPrintMarkup(data) {
  if (!data || !Array.isArray(data.chords) || !data.chords.length) return '';
  const items = data.chords.map(({ chord, shape, frets, fingers }) => `
        <li class="chord-print-item" data-print-chord="${esc(chord.name)}" data-chord-id="${esc(chord.id)}" data-chord-category="${esc(chordCategory(chord))}" data-easy-shape="true">
          <div class="chord-print-name-row">
            <h2 class="chord-print-name">${esc(chord.name)}</h2>
            <p class="chord-print-full">${esc(chord.full)} · Easy</p>
          </div>
          <div class="chord-print-diagram chord-diagram">${chordDiagram(shape.diagram)}</div>
          <p class="chord-print-fingering">
            <span><strong>Frets 6 to 1:</strong> ${esc(frets)}</span>
            <span><strong>Fingers 6 to 1:</strong> ${esc(fingers)}</span>
          </p>
        </li>`).join('');
  return `
    <article class="chord-print-sheet" data-chord-print-sheet>
      <header class="chord-print-head">
        <p class="chord-print-kicker">LOUD · Guitar chords</p>
        <h1 class="chord-print-title">My chords</h1>
        <p class="chord-print-date" data-chord-print-date="${esc(data.dateKey)}">${esc(data.dateLabel)}</p>
        <p class="chord-print-legend" data-chord-print-legend><strong>Finger labels:</strong> T thumb · 1 index · 2 middle · 3 ring · 4 pinky · O open · X muted</p>
      </header>
      <ul class="chord-print-list" data-chord-print-list>${items}
      </ul>
    </article>`;
}

function removeOtherPrintViews() {
  for (const id of ['song-print-view', 'progress-print-view', 'practice-log-print-view', 'lesson-print-view']) {
    const old = document.getElementById(id);
    if (old) old.remove();
  }
}

function printView() {
  let el = document.getElementById('chord-print-view');
  if (!el) {
    el = document.createElement('div');
    el.id = 'chord-print-view';
    el.className = 'chord-print-view';
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
  }
  return el;
}

export function showChordPrint(now = new Date()) {
  const data = buildChordPrintData(now);
  if (!data.chords.length) {
    const old = document.getElementById('chord-print-view');
    if (old) old.remove();
    return null;
  }
  removeOtherPrintViews();
  const el = printView();
  el.innerHTML = chordPrintMarkup(data);
  return el;
}

export function chordPrintButtonMarkup() {
  const hasChords = chordEntries(readSavedKnownChordList()).length > 0;
  return `
        <div class="chord-print-row" data-chord-print-row>
          <button type="button" class="chord-print-btn" data-chord-print${hasChords ? '' : ' hidden'}>${icon('print')}<span>Print my chords</span></button>
          <p class="chord-print-hint" data-chord-print-hint${hasChords ? ' hidden' : ''}>Mark chords first in Songs I can play, then come back here.</p>
        </div>`;
}

export function bindChordPrint(view) {
  const btn = view.querySelector('[data-chord-print]');
  const hint = view.querySelector('[data-chord-print-hint]');
  if (!btn) return () => {};

  const sync = () => {
    const hasChords = chordEntries(readSavedKnownChordList()).length > 0;
    btn.hidden = !hasChords;
    if (hint) hint.hidden = hasChords;
  };
  const onPrint = () => {
    const el = showChordPrint();
    if (!el) {
      sync();
      return;
    }
    window.print();
  };
  const onKnownStorage = (event) => {
    if (!event || event.key === null || event.key === KNOWN_CHORDS_KEY) sync();
  };

  btn.addEventListener('click', onPrint);
  window.addEventListener('loud:known-chords', sync);
  window.addEventListener('storage', onKnownStorage);
  sync();
  return () => {
    btn.removeEventListener('click', onPrint);
    window.removeEventListener('loud:known-chords', sync);
    window.removeEventListener('storage', onKnownStorage);
    const el = document.getElementById('chord-print-view');
    if (el) el.remove();
  };
}
