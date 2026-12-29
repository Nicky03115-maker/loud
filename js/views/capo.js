// Capo Helper: pick a capo fret, see what each shape really sounds like,
// and find the key and the I, IV, V, vi shapes for a home chord.

import {
  CAPO_MAX,
  CAPO_MIN,
  CAPO_SHAPES,
  HOME_SHAPES,
  capoLabel,
  capoShapeCards,
  clampCapo,
  keyToolResult
} from '../capo-helper.js';
import { chordDiagram } from '../diagrams.js';
import { icon } from '../icons.js';
import { detailTopbar, esc } from '../ui.js';

const FRETS = Array.from({ length: CAPO_MAX - CAPO_MIN + 1 }, (_, index) => CAPO_MIN + index);

function capoCountNote(capo) {
  if (capo === 0) {
    return 'No capo is on. When you add a capo, it sits on that fret. Count frets from the capo: fret 1 is the first fret after the clamp.';
  }
  return `The capo sits on fret ${capo}. Count frets from the capo: fret 1 is the first fret after the clamp.`;
}

function shapeCardsMarkup(cards) {
  return cards.map((card) => `
    <article class="capo-h-shape-card" data-capo-shape-card="${esc(card.shape)}" data-capo-sounding-card="${esc(card.sounding)}">
      <div class="capo-h-shape-copy">
        <span class="capo-h-kicker">Shape to hold</span>
        <strong class="capo-h-shape-name">${esc(card.shape)}</strong>
        <p class="capo-h-hold-hear">Hold <b>${esc(card.shape)}</b>, hear <b>${esc(card.sounding)}</b></p>
        <span class="capo-h-sound-pill">Sounds like ${esc(card.sounding)}</span>
      </div>
      <div class="capo-h-shape-diagram">
        <div class="chord-diagram">${card.diagram ? chordDiagram(card.diagram) : ''}</div>
        <span class="capo-h-diagram-note">${esc(card.sounding)} chord · you hear this</span>
      </div>
    </article>`).join('');
}

function keyResultMarkup(result) {
  const shapes = result.chords.map((chord) => chord.shape).join(', ');
  const sounds = result.chords.map((chord) => chord.sounding).join(', ');
  return `
    <div class="capo-h-key-banner">
      <div class="capo-h-key-main">
        <span class="capo-h-kicker">The key you hear</span>
        <strong class="capo-h-key-name" data-capo-key>Key ${esc(result.key)}</strong>
        <span class="capo-h-key-full">${esc(result.keyFull)} · Home shape ${esc(result.home)}</span>
      </div>
      <span class="capo-h-key-chip">${esc(capoLabel(result.capo))}</span>
    </div>
    <p class="capo-h-key-summary">Key <b>${esc(result.key)}</b>. Hold <b>${esc(shapes)}</b>. Hear <b>${esc(sounds)}</b>.</p>
    <div class="capo-h-key-chords" role="list">
      ${result.chords.map((chord) => `
        <div class="capo-h-key-row" role="listitem" data-capo-key-row="${esc(chord.roman)}" data-capo-hold="${esc(chord.shape)}" data-capo-hear="${esc(chord.sounding)}">
          <span class="capo-h-degree">${esc(chord.roman)}</span>
          <span class="capo-h-pair">
            <small>Hold</small>
            <strong>${esc(chord.shape)}</strong>
          </span>
          <span class="capo-h-arrow" aria-hidden="true">→</span>
          <span class="capo-h-pair is-hear">
            <small>Hear</small>
            <strong>${esc(chord.sounding)}</strong>
          </span>
        </div>`).join('')}
    </div>`;
}

export function renderCapo(view) {
  let capo = 0;
  let home = 'G';

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('tools')} Capo Helper</span>`)}
    <div class="capo-h-page" data-capo-current-fret="0" data-capo-current-home="G">
    <header class="page-head capo-h-head">
      <p class="eyebrow">Capo Helper</p>
      <h1 class="page-title">Hold easy. <span class="hero-hot">Hear higher.</span></h1>
      <p class="page-lede">Pick a capo fret to see what each shape really sounds like. Then find the key that fits your voice.</p>
    </header>

    <section class="sheet capo-h-picker" aria-labelledby="capo-h-picker-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Step 1</p>
          <h2 id="capo-h-picker-title">Capo fret</h2>
        </div>
        <span class="tag tag-yellow" data-capo-fret-label>No capo</span>
      </div>
      <p class="section-copy">Pick 0 for no capo, or 1 to 7 for the fret where the clamp sits.</p>
      <div class="capo-h-fret-grid" role="group" aria-label="Capo fret">
        ${FRETS.map((fret) => `
          <button type="button" class="capo-h-fret-btn" data-capo-fret="${fret}" aria-pressed="${fret === 0 ? 'true' : 'false'}">
            <strong>${fret}</strong>
            <span>${fret === 0 ? 'No capo' : `Fret ${fret}`}</span>
          </button>`).join('')}
      </div>
    </section>

    <section class="sheet capo-h-shapes" aria-labelledby="capo-h-shapes-title">
      <p class="eyebrow">On this fret</p>
      <h2 id="capo-h-shapes-title">Shapes you know, with this capo</h2>
      <p class="section-copy">Hold a shape you know. The diagram shows the chord you hear, not the shape to hold.</p>
      <p class="capo-h-note" data-capo-count-note>${esc(capoCountNote(capo))}</p>
      <div class="capo-h-shapes-grid" data-capo-shapes-list></div>
    </section>

    <section class="sheet capo-h-key" aria-labelledby="capo-h-key-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">What key am I in?</p>
          <h2 id="capo-h-key-title">Find your home key</h2>
        </div>
        <span class="tag tag-yellow" data-capo-key-tag>No capo</span>
      </div>
      <p class="section-copy">Pick a home chord shape. See the key you hear and the four common chords as shapes to hold.</p>
      <div class="capo-h-home-wrap">
        <span class="capo-h-field-label" id="capo-h-home-label">Home chord shape</span>
        <div class="capo-h-home-grid" role="group" aria-labelledby="capo-h-home-label">
          ${HOME_SHAPES.map((shape) => `
            <button type="button" class="capo-h-home-btn" data-capo-home="${esc(shape)}" aria-pressed="${shape === home ? 'true' : 'false'}">${esc(shape)}</button>`).join('')}
        </div>
      </div>
      <div class="capo-h-key-result" data-capo-key-result aria-live="polite"></div>
    </section>

    <section class="sheet capo-h-explain" aria-labelledby="capo-h-explain-title">
      <p class="eyebrow">How it works</p>
      <h2 id="capo-h-explain-title">One half step per fret.</h2>
      <p>A capo raises every chord by one half step per fret. Hold shapes you know, and sing higher or lower to fit your voice. With capo on fret 2, every shape sounds 2 half steps higher: hold G and hear A.</p>
      <p class="fineprint">The capo clamps the strings at that fret. Count frets from the capo: fret 1 is the first fret after the clamp. Diagrams use standard tuning and show the sounding chord. Chords only.</p>
    </section>
    </div>`;

  const pageEl = view.querySelector('.capo-h-page');
  const fretBtns = Array.from(view.querySelectorAll('[data-capo-fret]'));
  const homeBtns = Array.from(view.querySelectorAll('[data-capo-home]'));
  const fretLabel = view.querySelector('[data-capo-fret-label]');
  const keyTag = view.querySelector('[data-capo-key-tag]');
  const countNote = view.querySelector('[data-capo-count-note]');
  const shapesList = view.querySelector('[data-capo-shapes-list]');
  const keyResult = view.querySelector('[data-capo-key-result]');

  function paint() {
    const fret = clampCapo(capo);
    const label = capoLabel(fret);
    fretLabel.textContent = label;
    keyTag.textContent = label;
    countNote.textContent = capoCountNote(fret);
    fretBtns.forEach((button) => {
      const on = Number(button.dataset.capoFret) === fret;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    homeBtns.forEach((button) => {
      const on = button.dataset.capoHome === home;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    shapesList.innerHTML = shapeCardsMarkup(capoShapeCards(fret));
    keyResult.innerHTML = keyResultMarkup(keyToolResult(home, fret));
    pageEl.dataset.capoCurrentFret = String(fret);
    pageEl.dataset.capoCurrentHome = home;
  }

  view.querySelector('.capo-h-fret-grid').addEventListener('click', (event) => {
    const button = event.target.closest('[data-capo-fret]');
    if (!button) return;
    capo = clampCapo(button.dataset.capoFret);
    paint();
  });

  view.querySelector('.capo-h-home-grid').addEventListener('click', (event) => {
    const button = event.target.closest('[data-capo-home]');
    if (!button) return;
    home = button.dataset.capoHome;
    paint();
  });

  paint();
}
