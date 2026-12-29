// Chord Progression Builder: pick a key and style, see four chord cards,
// hear the loop, and shuffle through the style's progressions.

import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { showToast } from '../toast.js';
import { chordDiagram } from '../diagrams.js';
import { playChordShape } from '../chord-preview.js';
import {
  PROGRESSION_KEYS,
  PROGRESSION_STYLES,
  getKey,
  getStyle,
  getProgressions
} from '../progression-builder.js';

function keyButtonsMarkup(activeKeyId) {
  return PROGRESSION_KEYS.map((key) => `
    <button type="button" class="pb-key-btn${key.id === activeKeyId ? ' is-active' : ''}" data-pb-key="${esc(key.id)}" aria-pressed="${key.id === activeKeyId ? 'true' : 'false'}" title="${esc(key.full)}">${esc(key.label)}</button>`).join('');
}

function styleButtonsMarkup(activeStyleId) {
  return PROGRESSION_STYLES.map((style) => `
    <button type="button" class="pb-style-btn${style.id === activeStyleId ? ' is-active' : ''}" data-pb-style="${esc(style.id)}" aria-pressed="${style.id === activeStyleId ? 'true' : 'false'}">${esc(style.name)}</button>`).join('');
}

function chordCardsMarkup(progression) {
  return progression.cards.map((chord, index) => {
    const diagram = chord.diagram ? chordDiagram(chord.diagram) : '';
    const shapeLabel = chord.shapeLabel || 'Easy shape';
    return `
      <article class="pb-chord-card" data-pb-card="${index}" data-pb-roman="${esc(chord.roman)}" data-pb-chord="${esc(chord.name)}" data-pb-chord-id="${esc(chord.chord ? chord.chord.id : '')}" data-pb-shape="${esc(shapeLabel)}" aria-label="Chord ${index + 1}: ${esc(chord.name)}, ${esc(chord.roman)}">
        <div class="pb-chord-top">
          <span class="pb-roman">${esc(chord.roman)}</span>
          <span class="pb-shape-tag">${esc(shapeLabel)}</span>
        </div>
        <strong class="pb-chord-name">${esc(chord.name)}</strong>
        <div class="pb-diagram" data-pb-diagram>${diagram}</div>
        <span class="pb-chord-full">${esc(chord.shapePosition || chord.full || chord.name)}</span>
      </article>`;
  }).join('');
}

function barStripMarkup(progression) {
  if (!progression.isBlues) return '';
  return `
    <div class="pb-bar-strip" data-pb-bar-strip aria-label="12-bar form">
      ${progression.bars.map((bar, index) => `
        <span class="pb-bar-cell" data-pb-bar="${index}" data-pb-bar-roman="${esc(bar.roman)}">
          <strong>${esc(bar.roman)}</strong>
          <span>${esc(bar.name)}</span>
        </span>`).join('')}
    </div>`;
}

export function renderProgressionBuilder(view) {
  let keyId = 'G';
  let styleId = 'rock';
  let progressionIndex = 0;
  let playing = false;
  let runToken = 0;
  const timers = new Set();

  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('bolt')} Practice tool</span>`)}
    <div class="pb-page" data-pb-page>
      <header class="page-head pb-head">
        <p class="eyebrow">Chord Progression Builder</p>
        <h1 class="page-title">Build a <span class="hero-hot">rock loop.</span></h1>
        <p class="page-lede">Pick a key and a style. See four chords, hear the loop, and shuffle for another progression.</p>
      </header>

      <section class="sheet pb-picker" aria-labelledby="pb-key-title">
        <div class="section-head">
          <div>
            <p class="eyebrow">Key</p>
            <h2 id="pb-key-title">Pick a key</h2>
          </div>
          <span class="tag tag-ghost" data-pb-key-current></span>
        </div>
        <div class="pb-key-grid" data-pb-keys></div>

        <div class="section-head pb-style-head">
          <div>
            <p class="eyebrow">Style</p>
            <h2 id="pb-style-title">Pick a style</h2>
          </div>
          <span class="tag tag-ghost" data-pb-style-current></span>
        </div>
        <div class="pb-style-grid" data-pb-styles></div>
      </section>

      <section class="sheet pb-stage" data-pb-stage aria-labelledby="pb-prog-title">
        <div class="section-head pb-stage-head">
          <div>
            <p class="eyebrow" data-pb-position></p>
            <h2 id="pb-prog-title" data-pb-prog-name></h2>
          </div>
          <span class="tag tag-ghost" data-pb-key-label></span>
        </div>
        <p class="pb-tip" data-pb-tip></p>
        <div class="pb-chords" data-pb-chords></div>
        <div class="pb-bars" data-pb-bars></div>
        <div class="pb-controls">
          <button type="button" class="btn btn-primary pb-hear" data-pb-hear aria-pressed="false">${icon('play')} <span>Hear it</span></button>
          <button type="button" class="btn btn-secondary pb-shuffle" data-pb-shuffle>${icon('reset')} <span>Shuffle</span></button>
        </div>
        <p class="pb-status" data-pb-status role="status" aria-live="polite">Ready. Tap Hear it to play the loop.</p>
      </section>

      <section class="sheet pb-explain" aria-labelledby="pb-explain-title">
        <div class="section-head">
          <div>
            <p class="eyebrow">How it works</p>
            <h2 id="pb-explain-title">Roman numerals</h2>
          </div>
        </div>
        <p>Roman numerals name each chord by its place in the key. Uppercase means a major chord. Lowercase means a minor chord. A 7 means a seventh chord.</p>
        <p>Every progression here uses chords from the key you pick. Use the small-hand or easy shape shown on each card. Chords only. No lyrics.</p>
      </section>
    </div>`;

  const keysEl = view.querySelector('[data-pb-keys]');
  const stylesEl = view.querySelector('[data-pb-styles]');
  const keyCurrentEl = view.querySelector('[data-pb-key-current]');
  const styleCurrentEl = view.querySelector('[data-pb-style-current]');
  const stageEl = view.querySelector('[data-pb-stage]');
  const positionEl = view.querySelector('[data-pb-position]');
  const nameEl = view.querySelector('[data-pb-prog-name]');
  const keyLabelEl = view.querySelector('[data-pb-key-label]');
  const tipEl = view.querySelector('[data-pb-tip]');
  const chordsEl = view.querySelector('[data-pb-chords]');
  const barsEl = view.querySelector('[data-pb-bars]');
  const statusEl = view.querySelector('[data-pb-status]');
  const hearBtn = view.querySelector('[data-pb-hear]');
  const shuffleBtn = view.querySelector('[data-pb-shuffle]');

  function currentList() {
    return getProgressions(keyId, styleId);
  }

  function clearHighlight() {
    view.querySelectorAll('.pb-chord-card.is-sounding').forEach((card) => card.classList.remove('is-sounding'));
    view.querySelectorAll('.pb-bar-cell.is-current').forEach((bar) => bar.classList.remove('is-current'));
  }

  function highlight(cardIndex, barIndex) {
    clearHighlight();
    const card = view.querySelector(`[data-pb-card="${cardIndex}"]`);
    if (card) card.classList.add('is-sounding');
    if (barIndex !== null && barIndex !== undefined) {
      const bar = view.querySelector(`[data-pb-bar="${barIndex}"]`);
      if (bar) bar.classList.add('is-current');
    }
  }

  function updateHearButton() {
    if (!hearBtn) return;
    hearBtn.classList.toggle('is-playing', playing);
    hearBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
  }

  function stopPlayback() {
    runToken += 1;
    playing = false;
    timers.forEach((id) => window.clearTimeout(id));
    timers.clear();
    clearHighlight();
    updateHearButton();
  }

  function renderPickers() {
    keysEl.innerHTML = keyButtonsMarkup(keyId);
    stylesEl.innerHTML = styleButtonsMarkup(styleId);
    keyCurrentEl.textContent = getKey(keyId).full;
    styleCurrentEl.textContent = getStyle(styleId).name;
  }

  function renderStage() {
    const list = currentList();
    if (!list.length) return;
    progressionIndex = ((progressionIndex % list.length) + list.length) % list.length;
    const progression = list[progressionIndex];
    const key = getKey(keyId);
    const style = getStyle(styleId);
    positionEl.textContent = `Progression ${progressionIndex + 1} of ${list.length}`;
    nameEl.textContent = progression.name;
    keyLabelEl.textContent = `Key ${key.full}`;
    tipEl.textContent = progression.tip;
    chordsEl.innerHTML = chordCardsMarkup(progression);
    barsEl.innerHTML = barStripMarkup(progression);
    barsEl.hidden = !progression.isBlues;
    stageEl.dataset.pbStageKey = key.id;
    stageEl.dataset.pbStageStyle = style.id;
    stageEl.dataset.pbProgression = progression.id;
    stageEl.dataset.pbChords = progression.cards.map((chord) => chord.name).join(',');
    stageEl.dataset.pbRomans = progression.cards.map((chord) => chord.roman).join('-');
    statusEl.textContent = progression.isBlues
      ? '12-bar form. Tap Hear it to play all 12 bars.'
      : 'Ready. Tap Hear it to play the loop.';
    clearHighlight();
    updateHearButton();
  }

  keysEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-pb-key]');
    if (!button) return;
    const nextKey = button.dataset.pbKey;
    if (!nextKey || nextKey === keyId) return;
    stopPlayback();
    keyId = nextKey;
    progressionIndex = 0;
    renderPickers();
    renderStage();
  });

  stylesEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-pb-style]');
    if (!button) return;
    const nextStyle = button.dataset.pbStyle;
    if (!nextStyle || nextStyle === styleId) return;
    stopPlayback();
    styleId = nextStyle;
    progressionIndex = 0;
    renderPickers();
    renderStage();
  });

  shuffleBtn.addEventListener('click', () => {
    const list = currentList();
    if (!list.length) return;
    stopPlayback();
    progressionIndex = (progressionIndex + 1) % list.length;
    renderStage();
  });

  hearBtn.addEventListener('click', () => {
    stopPlayback();
    const list = currentList();
    if (!list.length) return;
    const progression = list[((progressionIndex % list.length) + list.length) % list.length];
    if (!store.getSoundOn()) {
      statusEl.textContent = 'Sound is off. Turn it on in Me.';
      showToast('Sound is off. Turn it on in Me.', 'info');
      return;
    }
    const token = runToken;
    playing = true;
    updateHearButton();
    statusEl.textContent = progression.isBlues
      ? 'Playing the 12-bar blues...'
      : 'Playing the loop...';
    const barSec = (60 / progression.bpm) * 4;
    const totalMs = progression.bars.length * barSec * 1000;
    progression.bars.forEach((bar, index) => {
      const delay = index * barSec * 1000;
      const id = window.setTimeout(() => {
        timers.delete(id);
        if (token !== runToken) return;
        const cardIndex = progression.barCards[index] ?? 0;
        highlight(cardIndex, progression.isBlues ? index : null);
        const card = progression.cards[cardIndex];
        if (card && card.diagram) {
          try {
            playChordShape(card.diagram);
          } catch {
            // Keep the highlight moving if audio is not ready.
          }
        }
      }, delay);
      timers.add(id);
    });
    const endId = window.setTimeout(() => {
      timers.delete(endId);
      if (token !== runToken) return;
      playing = false;
      clearHighlight();
      updateHearButton();
      statusEl.textContent = 'Done. Tap Hear it again or Shuffle for another loop.';
    }, totalMs);
    timers.add(endId);
  });

  renderPickers();
  renderStage();

  return () => {
    runToken += 1;
    playing = false;
    timers.forEach((id) => window.clearTimeout(id));
    timers.clear();
  };
}
