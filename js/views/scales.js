// Scale Explorer page: pick a root and a scale, then see its notes on the neck.

import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import {
  MAX_SCALE_FRET,
  SCALES,
  SCALE_ROOTS,
  rootNote,
  scaleById,
  scaleNoteNames,
  scaleRows,
  scaleTip
} from '../scales.js';

const DEFAULT_ROOT = 'A';
const DEFAULT_SCALE = 'minor-pentatonic';
const FRETS = Array.from({ length: MAX_SCALE_FRET + 1 }, (_, fret) => fret);

function handedHint(leftHanded) {
  return leftHanded
    ? 'Left-handed view: string 1 (thin e) at the top, string 6 (thick E) at the bottom.'
    : 'Right-handed view: string 6 (thick E) at the top, string 1 (thin e) at the bottom.';
}

function rootButtonsMarkup(selected) {
  return SCALE_ROOTS.map((root) => {
    const on = root === selected;
    return `<button type="button" class="scale-pick scale-root-btn${on ? ' is-active' : ''}" data-scale-root="${esc(root)}" aria-pressed="${on ? 'true' : 'false'}">${esc(root)}</button>`;
  }).join('');
}

function scaleButtonsMarkup(selected) {
  return SCALES.map((scale) => {
    const on = scale.id === selected;
    return `<button type="button" class="scale-pick scale-mode-btn${on ? ' is-active' : ''}" data-scale-mode="${esc(scale.id)}" aria-pressed="${on ? 'true' : 'false'}">${esc(scale.name)}</button>`;
  }).join('');
}

function boardMarkup(root, scaleId, leftHanded) {
  const rootName = rootNote(root);
  const scale = scaleById(scaleId);
  const rows = scaleRows(rootName, scale.id, leftHanded);
  const handed = leftHanded ? 'left' : 'right';
  const orderCopy = leftHanded
    ? 'string 1 (thin e) at the top, string 6 (thick E) at the bottom'
    : 'string 6 (thick E) at the top, string 1 (thin e) at the bottom';
  const label = `${rootName} ${scale.name.toLowerCase()} scale on the fretboard, frets 0 to 12. ${leftHanded ? 'Left-handed' : 'Right-handed'} view, ${orderCopy}.`;

  const headRow = `<div class="fb-row fb-fret-row scale-fret-row" aria-hidden="true">
      <span class="fb-string-head">String</span>
      ${FRETS.map((fret) => `<span class="fb-fret-num">${fret}</span>`).join('')}
    </div>`;

  const stringRows = rows.map((row) => {
    const cells = row.cells.map((cell) => {
      if (!cell.inScale) {
        return `<span class="scale-off" data-scale-off data-string="${row.number}" data-fret="${cell.fret}" aria-hidden="true"></span>`;
      }
      const place = cell.fret === 0 ? 'open' : `fret ${cell.fret}`;
      const role = cell.isRoot ? ', root note' : '';
      return `<span class="scale-note${cell.isRoot ? ' is-root' : ''}" data-scale-note data-string="${row.number}" data-fret="${cell.fret}" data-note="${esc(cell.note)}" role="img" aria-label="${esc(`String ${row.number}, ${place}: ${cell.note}${role}`)}">${esc(cell.note)}</span>`;
    }).join('');
    return `<div class="fb-row fb-string-row scale-string-row" data-scale-string-row="${row.number}">
      <span class="fb-string-label" aria-hidden="true"><b>${row.number}</b><small>${esc(row.openName)}</small></span>
      ${cells}
    </div>`;
  }).join('');

  return `<div class="fb-board scale-board" style="--fb-cols:${FRETS.length}" data-scale-board data-handed="${handed}" data-root="${esc(rootName)}" data-scale="${esc(scale.id)}" role="img" aria-label="${esc(label)}">
    ${headRow}
    ${stringRows}
  </div>`;
}

export function renderScales(view) {
  const leftHanded = store.getLeftHanded();
  let root = DEFAULT_ROOT;
  let scaleId = DEFAULT_SCALE;

  const initialScale = scaleById(scaleId);
  const initialNotes = scaleNoteNames(root, scaleId);

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('bolt')} 12 roots · 7 scales</span>`)}
    <header class="page-head scale-head">
      <p class="eyebrow">Scale Explorer</p>
      <h1 class="page-title">Find your <span class="hero-hot">notes.</span></h1>
      <p class="page-lede">Pick a root note and a scale. See every note on the neck from the open string to fret 12.</p>
    </header>

    <section class="sheet scale-card" aria-labelledby="scale-picker-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Build a scale</p>
          <h2 id="scale-picker-title">Root and scale</h2>
        </div>
        <span class="tag tag-ghost">Standard tuning</span>
      </div>
      <p class="scale-field-label" id="scale-root-label">Root note</p>
      <div class="scale-root-grid" role="group" aria-labelledby="scale-root-label" data-scale-roots>
        ${rootButtonsMarkup(root)}
      </div>
      <p class="scale-field-label" id="scale-mode-label">Scale</p>
      <div class="scale-mode-grid" role="group" aria-labelledby="scale-mode-label" data-scale-modes>
        ${scaleButtonsMarkup(scaleId)}
      </div>
    </section>

    <section class="sheet scale-card scale-board-card" aria-labelledby="scale-board-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">The neck</p>
          <h2 id="scale-board-title" data-scale-title>${esc(`${root} ${initialScale.name.toLowerCase()}`)}</h2>
        </div>
        <span class="tag tag-yellow" data-scale-count>${initialNotes.length} notes</span>
      </div>
      <p class="scale-notes" data-scale-notes aria-live="polite">Notes: ${esc(initialNotes.join(' '))}</p>
      <p class="scale-formula" data-scale-formula>Scale steps: ${esc(initialScale.formula)}</p>
      <div class="scale-legend" aria-hidden="true">
        <span><i class="scale-swatch is-root"></i>Root note</span>
        <span><i class="scale-swatch"></i>Scale note</span>
        <span><i class="scale-swatch is-off"></i>Not in scale</span>
      </div>
      <p class="fb-scroll-hint scale-scroll-hint">Swipe the fretboard sideways to see all 12 frets.</p>
      <div class="fb-scroll scale-scroll" tabindex="0" role="region" aria-label="Scale fretboard. Swipe sideways to see frets 0 to 12." data-scale-scroll>
        ${boardMarkup(root, scaleId, leftHanded)}
      </div>
      <p class="scale-handed-note" data-scale-handed-note>${esc(handedHint(leftHanded))}</p>
      <div class="scale-tip-box">
        <p class="eyebrow">Box 1 tip</p>
        <p class="scale-tip" data-scale-tip aria-live="polite">${esc(scaleTip(root, scaleId))}</p>
      </div>
    </section>`;

  const rootGroup = view.querySelector('[data-scale-roots]');
  const modeGroup = view.querySelector('[data-scale-modes]');
  const boardWrap = view.querySelector('[data-scale-scroll]');
  const titleEl = view.querySelector('[data-scale-title]');
  const notesEl = view.querySelector('[data-scale-notes]');
  const formulaEl = view.querySelector('[data-scale-formula]');
  const countEl = view.querySelector('[data-scale-count]');
  const tipEl = view.querySelector('[data-scale-tip]');

  function update() {
    const scale = scaleById(scaleId);
    const notes = scaleNoteNames(root, scaleId);

    rootGroup.querySelectorAll('[data-scale-root]').forEach((button) => {
      const on = button.dataset.scaleRoot === root;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    modeGroup.querySelectorAll('[data-scale-mode]').forEach((button) => {
      const on = button.dataset.scaleMode === scale.id;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    titleEl.textContent = `${root} ${scale.name.toLowerCase()}`;
    notesEl.textContent = `Notes: ${notes.join(' ')}`;
    formulaEl.textContent = `Scale steps: ${scale.formula}`;
    countEl.textContent = `${notes.length} notes`;
    tipEl.textContent = scaleTip(root, scale.id);
    boardWrap.innerHTML = boardMarkup(root, scale.id, leftHanded);
  }

  rootGroup.addEventListener('click', (event) => {
    const button = event.target.closest('[data-scale-root]');
    if (!button) return;
    root = button.dataset.scaleRoot;
    update();
  });

  modeGroup.addEventListener('click', (event) => {
    const button = event.target.closest('[data-scale-mode]');
    if (!button) return;
    scaleId = button.dataset.scaleMode;
    update();
  });

  return () => {};
}
