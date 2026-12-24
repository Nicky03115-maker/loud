// Shared pieces of HTML used by more than one screen.

import { easyChordFor, resolveChord } from './core-data.js';
import { chordDiagram } from './diagrams.js';
import { icon } from './icons.js';

export function esc(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function brand() {
  return `
    <a class="brand" href="#/learn" aria-label="LOUD home">
      <span class="brand-mark">${icon('bolt')}</span>
      <span class="brand-copy">
        <span class="brand-word">LOUD</span>
        <span class="brand-sub">Guitar lab</span>
      </span>
    </a>`;
}

export function topbar(right = 'Offline ready') {
  return `
    <div class="topline">
      ${brand()}
      <span class="top-chip"><span class="top-chip-dot" aria-hidden="true"></span>${esc(right)}</span>
    </div>`;
}

export function detailTopbar(href, label, rightHtml = '') {
  return `
    <div class="topline detail-bar">
      <a class="back-link" href="${esc(href)}">${icon('arrowLeft')}<span>${esc(label)}</span></a>
      ${rightHtml}
    </div>`;
}

export function chordGrid(refs, options = {}) {
  const single = refs.length === 1 ? ' is-single' : '';
  const hasEasy = refs.some((ref) => Boolean(easyChordFor(ref)));
  return `<div class="chord-grid${options.compact ? ' is-compact' : ''}${single}${hasEasy ? ' has-easy-chord' : ''}">${refs.map((ref) => chordTile(ref, options)).join('')}</div>`;
}

export function chordTile(ref, options = {}) {
  const chord = resolveChord(ref);
  const compact = options.compact ? ' is-compact' : '';
  const name = chord && chord.name ? chord.name : String(ref && ref.name ? ref.name : ref || '').trim();
  if (!chord || !Array.isArray(chord.frets) || !chord.frets.length) {
    return `
    <article class="chord-card is-no-shape${compact}" data-chord="${esc((chord && chord.id) || name)}" data-chord-no-shape>
      <div class="chord-head">
        <h3>${esc(name)}</h3>
        <span class="chord-full">${esc((chord && chord.full) || name)}</span>
      </div>
      <p class="chord-panel-empty chord-no-shape" data-chord-no-shape-note>No other shapes saved for this chord yet.</p>
    </article>`;
  }
  const easy = easyChordFor(chord);
  const savedShapes = options.savedShapes && typeof options.savedShapes === 'object' ? options.savedShapes : null;
  const savedShape = savedShapes ? (savedShapes[chord.name] || (ref && ref.name ? savedShapes[ref.name] : '')) : '';
  const shapeMark = savedShape
    ? `<span class="chord-shape-mark" data-chord-shape-mark="${esc(chord.name)}" role="img" aria-label="Your shape saved" title="Your shape saved"><span class="chord-shape-dot" aria-hidden="true"></span></span>`
    : '';
  const tuningChip = options.showTuning && chord.tuning
    ? `<span class="chord-tuning">${esc(chord.tuningLabel || 'Special tuning')}</span>`
    : '';
  const head = `
      <div class="chord-head">
        <h3>${esc(chord.name)}${shapeMark}</h3>
        <span class="chord-full">${esc(chord.full)}</span>
        ${tuningChip}
      </div>`;
  if (easy) {
    const fullTip = !options.hideTip && chord.tip
      ? `<p class="chord-variant-tip">${esc(chord.tip)}</p>`
      : '';
    return `
    <article class="chord-card has-easy${compact}" data-chord="${esc(chord.id)}">
      ${head}
      <div class="chord-variants">
        <div class="chord-variant is-easy">
          <span class="chord-variant-label">Easy</span>
          <div class="chord-diagram">${chordDiagram(easy)}</div>
          <p class="chord-variant-tip">${esc(easy.tip)}</p>
        </div>
        <div class="chord-variant is-full">
          <span class="chord-variant-label">Full</span>
          <div class="chord-diagram">${chordDiagram(chord)}</div>
          ${fullTip}
        </div>
      </div>
    </article>`;
  }
  const tip = !options.hideTip && chord.tip ? `<p class="chord-tip">${esc(chord.tip)}</p>` : '';
  return `
    <article class="chord-card${compact}">
      ${head}
      <div class="chord-diagram">${chordDiagram(chord)}</div>
      ${tip}
    </article>`;
}

export function stringStrip(strip) {
  const widths = [4.8, 4.0, 3.2, 2.5, 1.9, 1.3];
  const cells = strip.labels.map((label, index) => `
    <div class="string-cell">
      <span class="string-line" style="width:${widths[index] || 2}px" aria-hidden="true"></span>
      <strong>${esc(label)}</strong>
      <small>STR ${6 - index}</small>
    </div>`).join('');
  return `
    <div class="string-strip-wrap">
      <div class="string-strip" role="img" aria-label="Open strings from thickest to thinnest: ${esc(strip.labels.join(', '))}">
        ${cells}
      </div>
      ${strip.caption ? `<p class="strip-caption">${esc(strip.caption)}</p>` : ''}
    </div>`;
}

export function difficultyPips(level, label) {
  const pips = Array.from({ length: 5 }, (_, index) => (
    `<span class="pip${index < level ? ' is-on' : ''}"></span>`
  )).join('');
  return `<span class="pips" role="img" aria-label="Difficulty: ${esc(label)}, ${level} out of 5">${pips}</span>`;
}
