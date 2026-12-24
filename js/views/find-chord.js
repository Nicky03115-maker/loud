// Find a Chord by Shape (#/learn/find-chord, #/find-chord):
// a tappable vertical neck (frets 0 to 5) that matches the in-memory chord library.
// Read-only page: reads the shared left-handed setting and keeps all taps in memory.

import { libraryChord } from '../chord-library.js';
import { chordDiagram } from '../diagrams.js';
import { bindChordHearControls, chordHearControlsMarkup, stopHearChord } from '../chord-preview.js';
import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import {
  FIND_CHORD_EXAMPLES,
  FIND_CHORD_FRETS,
  chordPageHref,
  chordStateFromFrets,
  emptyChordState,
  findChordMatches,
  handedHintText,
  stringStateAt,
  stringLongNameForNumber,
  stringNameForNumber,
  stringOrderForHanded,
  stringStateText,
  toggleStringSetting
} from '../chord-finder.js';

const FRET_ROWS = FIND_CHORD_FRETS.filter((fret) => fret > 0);

function cellMarkup(state, number, kind, fret) {
  const value = stringStateAt(state, number);
  const active = kind === 'muted' ? value === -1 : value === fret;
  const longName = stringLongNameForNumber(number);
  const action = kind === 'open' ? 'open string' : kind === 'muted' ? 'muted' : `fret ${fret}`;
  const label = `String ${number} (${longName}), ${action}`;
  const inner = kind === 'muted'
    ? '<span class="fc-mute-mark" aria-hidden="true">Muted</span>'
    : kind === 'open'
      ? '<span class="fc-open-mark" aria-hidden="true">Open</span>'
      : `<span class="fc-note-dot" aria-hidden="true">${active ? fret : ''}</span>`;
  return `<button type="button" class="fc-cell fc-cell-${kind}${active ? ' is-active' : ''}" data-fc-cell data-fc-kind="${kind}" data-string="${number}" data-fret="${fret}" aria-pressed="${active ? 'true' : 'false'}" aria-label="${esc(label)}" title="${esc(kind === 'open' ? 'Open string' : kind === 'muted' ? 'Muted' : `Fret ${fret}`)}">${inner}</button>`;
}

function rowMarkup(leftHanded, rail, cellsHtml, cls) {
  const railHtml = `<span class="fc-rail" aria-hidden="true">${esc(rail)}</span>`;
  return `<div class="fc-neck-row ${cls}">${leftHanded ? cellsHtml + railHtml : railHtml + cellsHtml}</div>`;
}

function neckMarkup(leftHanded, state) {
  const order = stringOrderForHanded(leftHanded);
  const handed = leftHanded ? 'left' : 'right';
  const rows = [];
  const openCells = order.map((number) => cellMarkup(state, number, 'open', 0)).join('');
  rows.push(rowMarkup(leftHanded, '0', openCells, 'fc-open-row'));
  for (const fret of FRET_ROWS) {
    const cells = order.map((number) => cellMarkup(state, number, 'fret', fret)).join('');
    rows.push(rowMarkup(leftHanded, String(fret), cells, 'fc-fret-row'));
  }
  const muteCells = order.map((number) => cellMarkup(state, number, 'muted', -1)).join('');
  rows.push(rowMarkup(leftHanded, '×', muteCells, 'fc-mute-row'));
  const footCells = order.map((number) => {
    const value = stringStateAt(state, number);
    return `<div class="fc-string-foot" data-fc-string-foot="${number}"><span class="fc-string-state" data-fc-string-status="${number}">${esc(stringStateText(value))}</span><strong class="fc-string-name" data-fc-string-name="${number}">${esc(stringNameForNumber(number))}</strong></div>`;
  }).join('');
  rows.push(rowMarkup(leftHanded, '', footCells, 'fc-foot-row'));
  const label = `Chord shape neck, frets 0 to 5. ${handedHintText(leftHanded)} Tap a fret space to add or take off a finger. Tap Open for an open string or Muted to mute a string.`;
  return `<div class="fc-neck" data-fc-neck data-handed="${handed}" role="group" aria-label="${esc(label)}">${rows.join('')}</div>`;
}

function stringsSetText(count) {
  if (count === 0) return '0 strings set. Tap a fret space or Try one to start.';
  if (count === 1) return '1 string set. Tap one more string.';
  return `${count} strings set.`;
}

function resultCountLabel(matches) {
  if (matches.status === 'exact') return `${matches.exactTotal} ${matches.exactTotal === 1 ? 'shape' : 'shapes'}`;
  if (matches.status === 'closest') {
    if (matches.closestShown === matches.closestTotal) {
      return `${matches.closestTotal} ${matches.closestTotal === 1 ? 'shape' : 'shapes'}`;
    }
    return `${matches.closestShown} of ${matches.closestTotal} shapes`;
  }
  return '0 shapes';
}

function resultCardMarkup(entry, kind) {
  const { chord, shape, shapeIndex } = entry;
  const href = chordPageHref(chord);
  const label = shape.label || shape.position || 'Shape';
  const diagram = shape.diagram ? chordDiagram(shape.diagram) : '';
  const name = href
    ? `<a class="fc-result-name" href="${esc(href)}" data-fc-result-link="${esc(chord.id)}" aria-label="Open ${esc(chord.name)} chord page">${esc(chord.name)}</a>`
    : `<strong class="fc-result-name" data-fc-result-name="${esc(chord.name)}">${esc(chord.name)}</strong>`;
  return `<article class="fc-result" data-fc-result data-result-kind="${kind}" data-chord-id="${esc(chord.id)}" data-chord-name="${esc(chord.name)}" data-shape-index="${entry.shapeIndex}" data-result-label="${esc(label)}">
      <div class="fc-result-top">
        ${name}
        <span class="fc-result-label" data-fc-result-label>${esc(label)}</span>
      </div>
      <div class="fc-result-figure">
        <div class="fc-result-diagram chord-diagram" data-fc-result-diagram>${diagram}</div>
        ${chordHearControlsMarkup({ name: chord.name, chordId: chord.id, shapeIndex, surface: 'find-chord' })}
      </div>
    </article>`;
}

export function renderFindChord(view) {
  let state = emptyChordState();
  const initialMessage = findChordMatches(state).message;

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('grid')} Chords only</span>`)}
    <div class="fc-page" data-find-chord-page>
      <header class="page-head fc-head">
        <p class="eyebrow">Find a chord by shape</p>
        <h1 class="page-title">Find a chord by shape</h1>
        <p class="page-lede">Tap where your fingers go. LOUD names the chord and shows a small diagram. No guitar or microphone needed.</p>
      </header>

      <section class="sheet fc-example-card" aria-labelledby="fc-example-title">
        <div class="section-head fc-section-head">
          <div>
            <p class="eyebrow">Try one</p>
            <h2 id="fc-example-title">Start with a known shape</h2>
          </div>
          <span class="tag tag-ghost">${FIND_CHORD_EXAMPLES.length} examples</span>
        </div>
        <div class="fc-examples" data-fc-examples role="group" aria-label="Try one example chord shape">
          ${FIND_CHORD_EXAMPLES.map((example) => `<button type="button" class="fc-example-btn" data-fc-example="${esc(example.id)}" data-chord-id="${esc(example.chordId)}" aria-label="Try ${esc(example.title)}">${esc(example.label)}</button>`).join('')}
        </div>
      </section>

      <section class="sheet fc-neck-card" aria-labelledby="fc-neck-title">
        <div class="section-head fc-section-head">
          <div>
            <p class="eyebrow">The neck</p>
            <h2 id="fc-neck-title">Tap a fret space</h2>
          </div>
          <span class="tag tag-ghost" data-fc-handed-tag>Left-handed view</span>
        </div>
        <p class="fc-help">Tap a fret space to add a finger. Tap it again to take it off. Use the <strong>0</strong> row for an open string and the <strong>×</strong> row to mute a string.</p>
        <p class="fc-handed-line" data-fc-handed-note></p>
        <p class="fc-status" data-fc-status role="status" aria-live="polite">0 strings set. Tap a fret space or Try one to start.</p>
        <div class="fc-neck-wrap" data-fc-neck-wrap></div>
        <div class="fc-neck-actions">
          <button type="button" class="btn btn-secondary fc-clear-btn" data-fc-clear>Clear</button>
          <p class="fineprint fc-memory-note">Your taps stay on this page only. Nothing is saved.</p>
        </div>
      </section>

      <section class="sheet fc-results-card" aria-labelledby="fc-results-title">
        <div class="section-head fc-section-head">
          <div>
            <p class="eyebrow">Matches</p>
            <h2 id="fc-results-title">Chord shapes</h2>
          </div>
          <span class="tag tag-ghost" data-fc-result-count>0 shapes</span>
        </div>
        <p class="fc-results-status" data-fc-results-status data-kind="need-more" role="status" aria-live="polite">${esc(initialMessage)}</p>
        <div class="fc-results" data-fc-results></div>
      </section>
      <p class="page-note">Chords only. Your taps stay on this page only.</p>
    </div>`;

  const neckWrap = view.querySelector('[data-fc-neck-wrap]');
  const handedTag = view.querySelector('[data-fc-handed-tag]');
  const handedNote = view.querySelector('[data-fc-handed-note]');
  const statusEl = view.querySelector('[data-fc-status]');
  const resultsEl = view.querySelector('[data-fc-results]');
  const resultsStatusEl = view.querySelector('[data-fc-results-status]');
  const resultCountEl = view.querySelector('[data-fc-result-count]');

  let leftHanded = store.getLeftHanded();

  const unbindHear = bindChordHearControls(resultsEl, {
    getDiagram(group) {
      const chord = libraryChord(group.dataset.hearChordId || '');
      const shapeIndex = Number(group.dataset.hearShapeIndex);
      const shape = chord && Array.isArray(chord.shapes) ? chord.shapes[shapeIndex] : null;
      return shape && shape.diagram ? shape.diagram : null;
    }
  });

  function paint(options = {}) {
    leftHanded = store.getLeftHanded();
    const matches = findChordMatches(state);
    handedTag.textContent = leftHanded ? 'Left-handed view' : 'Right-handed view';
    handedNote.textContent = handedHintText(leftHanded);
    neckWrap.innerHTML = neckMarkup(leftHanded, state);
    statusEl.textContent = options.status || stringsSetText(matches.setCount);
    resultsEl.dataset.state = matches.status;
    resultsStatusEl.dataset.kind = matches.status;
    resultsStatusEl.textContent = matches.message;
    resultCountEl.textContent = resultCountLabel(matches);
    const entries = matches.status === 'exact' ? matches.exact : matches.status === 'closest' ? matches.closest : [];
    resultsEl.innerHTML = entries.map((entry) => resultCardMarkup(entry, matches.status)).join('');
  }

  function refocusCell(number, kind, fret) {
    const button = neckWrap.querySelector(`[data-fc-cell][data-string="${number}"][data-fc-kind="${kind}"][data-fret="${fret}"]`);
    if (button) button.focus({ preventScroll: true });
  }

  function onViewClick(event) {
    const target = event.target instanceof Element ? event.target.closest('[data-fc-cell], [data-fc-example], [data-fc-clear]') : null;
    if (!target || !view.contains(target)) return;

    if (target.hasAttribute('data-fc-clear')) {
      stopHearChord();
      state = emptyChordState();
      paint({ status: 'Cleared. Tap a fret space or Try one to start.' });
      return;
    }

    if (target.hasAttribute('data-fc-example')) {
      const example = FIND_CHORD_EXAMPLES.find((item) => item.id === target.dataset.fcExample);
      if (!example) return;
      stopHearChord();
      state = chordStateFromFrets(example.frets);
      paint({ status: `Filled ${example.title}. Change any finger to try another shape.` });
      return;
    }

    if (target.hasAttribute('data-fc-cell')) {
      const number = Number(target.dataset.string);
      const kind = target.dataset.fcKind;
      const fret = Number(target.dataset.fret);
      stopHearChord();
      state = toggleStringSetting(state, number, fret);
      paint();
      refocusCell(number, kind, fret);
    }
  }

  function onHandedChange() {
    stopHearChord();
    paint();
  }

  view.addEventListener('click', onViewClick);
  window.addEventListener('loud:left-handed', onHandedChange);
  paint();

  return function cleanupFindChord() {
    view.removeEventListener('click', onViewClick);
    window.removeEventListener('loud:left-handed', onHandedChange);
    unbindHear();
    stopHearChord();
  };
}
