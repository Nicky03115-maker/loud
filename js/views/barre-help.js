// Barre Chord Helper (#/barre-help): one barre chord at a time for small hands.
// Read-only page: no storage key. Shapes, diagrams and songs come from the app.

import { libraryChord } from '../chord-library.js';
import { chordDiagram } from '../diagrams.js';
import { chordHearControlsMarkup, bindChordHearControls, stopHearChord } from '../chord-preview.js';
import { esc, topbar } from '../ui.js';
import { icon } from '../icons.js';

const STRING_LABELS = { 6: 'low E', 5: 'A', 4: 'D', 3: 'G', 2: 'B', 1: 'thin e' };
const FINGER_NAMES = { T: 'thumb', 1: 'index', 2: 'middle', 3: 'ring', 4: 'pinky' };
const STEP_ORDER = [6, 5, 4, 3, 2, 1];

const STEPS = [
  {
    id: 'F:major',
    name: 'F',
    button: 'F',
    title: 'F major',
    position: 'First fret',
    barreFrets: [1, 3, 3, 2, 1, 1],
    barre: { fret: 1, from: 6, to: 1 },
    buzz: [
      { string: 'Thin e string', text: 'It usually buzzes first. Roll finger 1 onto its side and move it one hair closer to fret 1.' },
      { string: 'B string', text: 'The bar can lift here too. Press close behind fret 1 and keep finger 2 off the B string.' }
    ],
    ringExtra: { 3: 'Keep its tip clear of the B string.' }
  },
  {
    id: 'B:minor',
    name: 'Bm',
    button: 'Bm',
    title: 'B minor',
    position: 'Fret 2',
    barreFrets: [-1, 2, 4, 4, 3, 2],
    barre: { fret: 2, from: 5, to: 1 },
    buzz: [
      { string: 'Thin e string', text: 'The bar tip often lifts. Roll finger 1 onto its side and keep it close behind fret 2.' },
      { string: 'B string', text: 'Finger 2 can sit too far back. Put it close behind fret 3 and keep its tip off the thin e.' }
    ],
    ringExtra: { 2: 'Keep its tip clear of the thin e.' }
  },
  {
    id: 'Bb:major',
    name: 'Bb',
    button: 'Bb',
    title: 'B flat major',
    position: 'Fret 1',
    barreFrets: [-1, 1, 3, 3, 3, 1],
    barre: { fret: 1, from: 5, to: 1 },
    buzz: [
      { string: 'Thin e string', text: 'It usually buzzes at the bar tip. Roll finger 1 onto its side and move it closer to fret 1.' },
      { string: 'B string', text: 'Finger 4 is small and can sit too far back. Press close behind fret 3 and keep the tip firm.' }
    ],
    ringExtra: { 2: 'It is small, so press close behind fret 3.' }
  },
  {
    id: 'F#:minor',
    name: 'F#m',
    button: 'F#m',
    title: 'F sharp minor',
    position: 'Fret 2',
    barreFrets: [2, 4, 4, 2, 2, 2],
    barre: { fret: 2, from: 6, to: 1 },
    buzz: [
      { string: 'Thin e string', text: 'It usually buzzes first. Roll finger 1 onto its side and tuck it close behind fret 2.' },
      { string: 'D string', text: 'Finger 3 can sit too far back. Move it just behind fret 4 and keep it upright off the G string.' }
    ],
    ringExtra: { 4: 'Keep it upright so it stays off the G string.' }
  },
  {
    id: 'C#:minor',
    name: 'C#m',
    button: 'C#m',
    title: 'C sharp minor',
    position: 'Fret 4',
    barreFrets: [-1, 4, 6, 6, 5, 4],
    barre: { fret: 4, from: 5, to: 1 },
    buzz: [
      { string: 'Thin e string', text: 'The bar tip often buzzes. Roll finger 1 onto its side and keep it close behind fret 4.' },
      { string: 'B string', text: 'Finger 2 can lean on the thin e. Keep it upright and close behind fret 5.' }
    ],
    ringExtra: { 2: 'Keep its tip clear of the thin e.' }
  }
];

function resolveStep(step) {
  const chord = libraryChord(step.id);
  const shapes = chord && Array.isArray(chord.shapes) ? chord.shapes : [];
  const key = step.barreFrets.join(',');
  const barreShape = shapes.find((shape) => shape.frets.join(',') === key)
    || shapes.find((shape) => shape.barre && shape.barre.fret === step.barre.fret && shape.barre.from === step.barre.from && shape.barre.to === step.barre.to)
    || shapes.find((shape) => shape.barre)
    || null;
  const easyShape = shapes.find((shape) => shape.isEasy)
    || shapes.find((shape) => String(shape.label || '').toLowerCase() === 'easy')
    || shapes.find((shape) => shape !== barreShape)
    || shapes[0]
    || null;
  return { step, chord, shapes, barreShape, easyShape };
}

function barreStringsText(barre) {
  if (barre.from === 6 && barre.to === 1) return 'All 6 strings · low E to thin e';
  return `Strings ${barre.from} to ${barre.to} · ${STRING_LABELS[barre.from]} to ${STRING_LABELS[barre.to]}`;
}

function barreFingerText(finger) {
  const name = FINGER_NAMES[finger];
  return name ? `Finger ${finger} (${name})` : `Finger ${finger}`;
}

function tipsFor(step, barre) {
  return [
    `Roll the bar slightly onto the side of the index finger. Finger ${barre.finger} presses with its hard edge, not the soft pad.`,
    'Keep your thumb low on the back of the neck, near the middle. Do not squeeze.',
    `Press close behind the fret wire at fret ${barre.fret} and use the least pressure that still rings.`
  ];
}

function ringHint(step, index, fret, finger, barre) {
  const stringNumber = 6 - index;
  if (fret === -1) return 'Muted. Do not strum it. Start on the A string.';
  if (fret === 0) return 'Open. Let it ring without pressing it.';
  const coveredByBarre = barre
    && fret === barre.fret
    && stringNumber >= barre.to
    && stringNumber <= barre.from;
  if (coveredByBarre) {
    const base = `Finger ${barre.finger} bar at fret ${fret}. Pluck it alone. It should ring clear.`;
    if (index === 5) return `${base} Roll the bar onto its side if it buzzes.`;
    return base;
  }
  const extra = step.ringExtra && step.ringExtra[stringNumber] ? ` ${step.ringExtra[stringNumber]}` : '';
  return `Finger ${finger} at fret ${fret}. Pluck it alone.${extra}`;
}

function ringListMarkup(resolved) {
  const { step, barreShape } = resolved;
  const barre = barreShape.barre;
  return STEP_ORDER.map((stringNumber) => {
    const index = 6 - stringNumber;
    const fret = barreShape.frets[index];
    const finger = barreShape.fingers ? barreShape.fingers[index] : '';
    const label = `String ${stringNumber} · ${STRING_LABELS[stringNumber]}`;
    return `<li data-barre-ring-string="${stringNumber}">
        <span class="barre-h-ring-string">${esc(label)}</span>
        <span class="barre-h-ring-hint">${esc(ringHint(step, index, fret, finger, barre))}</span>
      </li>`;
  }).join('');
}

function panelMarkup(resolved, index, total) {
  const { step, chord, shapes, barreShape, easyShape } = resolved;
  const barre = barreShape.barre;
  const barreIndex = shapes.indexOf(barreShape);
  const easyIndex = shapes.indexOf(easyShape);
  const tips = tipsFor(step, barre);
  const buzz = step.buzz.map((line) => `<li><strong>${esc(line.string)}:</strong> ${esc(line.text)}</li>`).join('');
  return `
    <section class="sheet barre-h-panel" id="barre-h-panel-${index}" data-barre-panel="${index}" data-barre-chord="${esc(step.name)}" aria-labelledby="barre-h-title-${index}"${index === 0 ? '' : ' hidden'}>
      <div class="barre-h-panel-head">
        <div>
          <p class="eyebrow">Step ${index + 1} of ${total} · ${esc(step.position)}</p>
          <h2 id="barre-h-title-${index}">${esc(step.title)}</h2>
        </div>
        <span class="tag tag-yellow">${icon('pick')} Fret ${barre.fret}</span>
      </div>

      <div class="barre-h-diagram" data-barre-diagram data-barre-chord-id="${esc(chord.id)}" data-barre-shape-index="${barreIndex}">
        <div class="barre-h-diagram-svg" data-barre-svg>${chordDiagram(barreShape.diagram)}</div>
        ${chordHearControlsMarkup({ name: step.name, chordId: chord.id, shapeIndex: barreIndex, surface: 'barre-help' })}
      </div>
      <p class="barre-h-legend">Finger marks: T thumb · 1 index · 2 middle · 3 ring · 4 pinky.</p>

      <div class="barre-h-facts">
        <div class="barre-h-fact">
          <span class="barre-h-fact-label">Bar finger</span>
          <strong class="barre-h-fact-value">${esc(barreFingerText(barre.finger))}</strong>
        </div>
        <div class="barre-h-fact">
          <span class="barre-h-fact-label">Bar fret</span>
          <strong class="barre-h-fact-value">Fret ${barre.fret}</strong>
        </div>
        <div class="barre-h-fact">
          <span class="barre-h-fact-label">Strings the bar covers</span>
          <strong class="barre-h-fact-value">${esc(barreStringsText(barre))}</strong>
        </div>
      </div>

      <section class="barre-h-block" aria-labelledby="barre-h-tips-title-${index}">
        <h3 id="barre-h-tips-title-${index}">Three tips</h3>
        <ol class="barre-h-tips">${tips.map((tip) => `<li>${esc(tip)}</li>`).join('')}</ol>
      </section>

      <section class="barre-h-block barre-h-buzz" aria-labelledby="barre-h-buzz-title-${index}">
        <h3 id="barre-h-buzz-title-${index}">If it buzzes</h3>
        <ul class="barre-h-buzz-list">${buzz}</ul>
      </section>

      <section class="barre-h-block barre-h-easy" aria-labelledby="barre-h-easy-title-${index}">
        <div class="barre-h-block-head">
          <div>
            <p class="eyebrow">Easy version</p>
            <h3 id="barre-h-easy-title-${index}">Play ${esc(step.name)} without the full bar</h3>
          </div>
          <span class="tag">${esc(easyShape.label || 'Easy')}</span>
        </div>
        <div class="barre-h-easy-grid">
          <div class="barre-h-easy-figure" data-barre-diagram data-barre-chord-id="${esc(chord.id)}" data-barre-shape-index="${easyIndex}">
            <div class="barre-h-easy-diagram" data-barre-svg>${chordDiagram(easyShape.diagram)}</div>
            ${chordHearControlsMarkup({ name: step.name, chordId: chord.id, shapeIndex: easyIndex, surface: 'barre-help-easy' })}
          </div>
          <div class="barre-h-easy-copy">
            <p class="barre-h-easy-tip">${esc(easyShape.tip || 'The easiest known shape for this chord.')}</p>
            <p class="barre-h-easy-shape">${esc(easyShape.position || easyShape.label || '')}</p>
          </div>
        </div>
        <div class="barre-h-songs" data-barre-songs="${esc(chord.id)}">
          <p class="barre-h-songs-loading">Loading songs that use this easy shape...</p>
        </div>
      </section>

      <section class="barre-h-block barre-h-ring" aria-labelledby="barre-h-ring-title-${index}">
        <h3 id="barre-h-ring-title-${index}">Ring check</h3>
        <p class="barre-h-ring-copy">Pluck one string at a time. Check each string rings clear.</p>
        <ul class="barre-h-ring-list">${ringListMarkup(resolved)}</ul>
      </section>
    </section>`;
}

function songsMarkup(chord, match) {
  if (!match || !match.total) {
    return `<p class="barre-h-songs-empty">No songs in the library use ${esc(chord.name)} yet.</p>`;
  }
  const rows = match.songs.map((song) => `
    <li class="barre-h-song-item">
      <a class="barre-h-song-link" href="#/songs/${encodeURIComponent(song.id)}" data-barre-song="${esc(song.id)}">
        <span class="barre-h-song-title">${esc(song.title)}</span>
        <span class="barre-h-song-artist">${esc(song.artist)}</span>
      </a>
    </li>`).join('');
  const more = match.more > 0
    ? `<p class="barre-h-songs-more">+${match.more.toLocaleString('en-US')} more songs with ${esc(chord.name)} in the library.</p>`
    : '';
  return `
    <p class="barre-h-songs-title">Songs for the easy ${esc(chord.name)} shape</p>
    <p class="barre-h-songs-count">${match.total.toLocaleString('en-US')} ${match.total === 1 ? 'song uses' : 'songs use'} ${esc(chord.name)}. Tap one to open it.</p>
    <ul class="barre-h-song-list">${rows}</ul>
    ${more}`;
}

async function fillSongs(root) {
  if (!root) return;
  try {
    const { songsForChord } = await import('../chord-songs.js');
    if (!root.isConnected) return;
    root.querySelectorAll('[data-barre-songs]').forEach((slot) => {
      const chord = libraryChord(slot.dataset.barreSongs);
      if (!chord) return;
      slot.innerHTML = songsMarkup(chord, songsForChord(chord.name, 6));
    });
  } catch (error) {
    if (!root.isConnected) return;
    root.querySelectorAll('[data-barre-songs]').forEach((slot) => {
      if (slot.querySelector('.barre-h-songs-loading')) {
        slot.innerHTML = '<p class="barre-h-songs-empty">Songs could not load right now.</p>';
      }
    });
  }
}

export function renderBarreHelp(root) {
  const resolved = STEPS.map(resolveStep).filter((item) => item.chord && item.barreShape && item.easyShape);
  const total = resolved.length;
  const firstTitle = resolved[0] ? resolved[0].step.title : 'F major';
  root.innerHTML = `
    ${topbar('Barre Chord Helper')}
    <div class="barre-h-page">
      <header class="page-head barre-h-head">
        <p class="eyebrow">Barre Chord Helper · Small hands</p>
        <h1 class="page-title">One barre at a time.</h1>
        <p class="page-lede">Start with F major at the first fret. Then B minor, B flat major, F sharp minor and C sharp minor. Each step has a big diagram, three tips, a ring check and an easy version with songs.</p>
      </header>

      <div class="sheet barre-h-picker">
        <p class="eyebrow">Pick a chord</p>
        <div class="barre-h-step-grid" role="group" aria-label="Barre chords in order">
          ${resolved.map((item, index) => `
            <button type="button" class="barre-h-step-btn${index === 0 ? ' is-active' : ''}" data-barre-step-button="${index}" aria-pressed="${index === 0 ? 'true' : 'false'}">
              <strong>${esc(item.step.button)}</strong>
              <span>Fret ${item.barreShape.barre.fret}</span>
            </button>`).join('')}
        </div>
        <p class="barre-h-hint">Go in order. Stay on one chord until it rings, then move on.</p>
      </div>
      <p class="barre-h-status" data-barre-status role="status" aria-live="polite">Showing ${esc(firstTitle)}, step 1 of ${total}.</p>

      ${resolved.map((item, index) => panelMarkup(item, index, total)).join('')}

      <nav class="barre-h-nav" aria-label="Barre chord steps">
        <button type="button" class="btn btn-secondary" data-barre-prev disabled aria-disabled="true">${icon('arrowLeft')} Previous</button>
        <button type="button" class="btn btn-primary" data-barre-next><span data-barre-next-label>Next: ${esc(resolved[1] ? resolved[1].step.title : '')}</span> ${icon('arrowRight')}</button>
      </nav>
      <p class="page-note">No microphone needed. Nothing on this page is saved.</p>
    </div>`;

  const buttons = Array.from(root.querySelectorAll('[data-barre-step-button]'));
  const panels = Array.from(root.querySelectorAll('[data-barre-panel]'));
  const prevBtn = root.querySelector('[data-barre-prev]');
  const nextBtn = root.querySelector('[data-barre-next]');
  const nextLabel = root.querySelector('[data-barre-next-label]');
  const statusEl = root.querySelector('[data-barre-status]');
  let activeIndex = 0;

  const paintStep = (nextIndex) => {
    if (!panels.length) return;
    const index = Math.max(0, Math.min(panels.length - 1, Number(nextIndex) || 0));
    if (index !== activeIndex) stopHearChord();
    activeIndex = index;
    root.dataset.barreActive = String(index);
    buttons.forEach((button, i) => {
      const on = i === index;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    panels.forEach((panel, i) => {
      panel.hidden = i !== index;
    });
    if (prevBtn) {
      prevBtn.disabled = index === 0;
      prevBtn.setAttribute('aria-disabled', index === 0 ? 'true' : 'false');
    }
    if (nextBtn) {
      const last = index === panels.length - 1;
      nextBtn.disabled = last;
      nextBtn.setAttribute('aria-disabled', last ? 'true' : 'false');
    }
    if (nextLabel) {
      const nextStep = resolved[index + 1];
      nextLabel.textContent = nextStep ? `Next: ${nextStep.step.title}` : 'Last chord';
    }
    if (statusEl) {
      const current = panels[index];
      const title = current ? current.querySelector(`#barre-h-title-${index}`) : null;
      statusEl.textContent = `Showing ${title ? title.textContent.trim() : 'barre chord'}, step ${index + 1} of ${panels.length}.`;
    }
  };

  const onClick = (event) => {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    const stepButton = target.closest('[data-barre-step-button]');
    if (stepButton) {
      paintStep(Number(stepButton.dataset.barreStepButton));
      return;
    }
    if (target.closest('[data-barre-prev]')) {
      paintStep(activeIndex - 1);
      return;
    }
    if (target.closest('[data-barre-next]')) {
      paintStep(activeIndex + 1);
    }
  };
  root.addEventListener('click', onClick);

  const refreshDiagrams = () => {
    root.querySelectorAll('[data-barre-diagram]').forEach((wrap) => {
      const chord = libraryChord(wrap.dataset.barreChordId);
      const shapes = chord && Array.isArray(chord.shapes) ? chord.shapes : [];
      const shape = shapes[Number(wrap.dataset.barreShapeIndex)];
      const holder = wrap.querySelector('[data-barre-svg]');
      if (shape && shape.diagram && holder) holder.innerHTML = chordDiagram(shape.diagram);
    });
  };
  window.addEventListener('loud:left-handed', refreshDiagrams);

  const resolveDiagram = (group) => {
    const wrap = group && typeof group.closest === 'function' ? group.closest('[data-barre-diagram]') : null;
    if (!wrap) return null;
    const chord = libraryChord(wrap.dataset.barreChordId);
    const shapes = chord && Array.isArray(chord.shapes) ? chord.shapes : [];
    const shape = shapes[Number(wrap.dataset.barreShapeIndex)];
    return shape && shape.diagram ? shape.diagram : null;
  };
  const cleanupChordHear = bindChordHearControls(root, { getDiagram: resolveDiagram });
  paintStep(0);
  void fillSongs(root);

  return function cleanupBarreHelp() {
    cleanupChordHear();
    stopHearChord();
    root.removeEventListener('click', onClick);
    window.removeEventListener('loud:left-handed', refreshDiagrams);
  };
}
