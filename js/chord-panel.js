// Shared chord shapes panel. Song pages, Songs within reach and the chord
// library open this same panel: alternate shapes, finger labels, Hear it and
// Strum, with Escape and backdrop close.

import { CHORD_LIBRARY } from './chord-library.js';
import { chordDiagram } from './diagrams.js';
import { bindChordHearControls, chordHearControlsMarkup, stopHearChord } from './chord-preview.js';
import { bindGoesWith, goesWithMarkup, stopGoesWithPlayback } from './chord-goes-with.js';
import { looseChordName } from './known-chords-filter.js';
import { normalizeChordName } from './song-tools.js';
import { store } from './store.js';
import { esc } from './ui.js';

const LIB_BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));

function chordPanelVersionLabel(shape, index = 0) {
  if (!shape) return `Shape ${index + 1}`;
  if (shape.isEasy) return 'Easy version';
  if (shape.smallHand) return 'Small hand version';
  if (shape.barre) return 'Barre version';
  if (shape.isFull) return 'Full version';
  if (shape.label === 'Open') return 'Open version';
  if (shape.label === 'First position') return 'First position version';
  if (shape.label === 'Higher voicing') return 'Higher position version';
  if (shape.label === 'Voicing') return 'Other version';
  return `Shape ${index + 1}`;
}

function chordPanelDiagramFor(shape, name, capo = 0) {
  const source = shape && (shape.diagram || shape);
  if (!source || !Array.isArray(source.frets)) return null;
  const fingers = Array.isArray(source.fingers)
    ? source.fingers.slice()
    : (shape && Array.isArray(shape.fingers) ? shape.fingers.slice() : []);
  const diagram = {
    ...source,
    name,
    frets: source.frets.slice(),
    fingers,
    barre: source.barre || (shape && shape.barre) || null,
    startFret: source.startFret || (shape && shape.startFret) || 1
  };
  if (capo > 0) diagram.capo = capo;
  return diagram;
}

// The shape the panel shows for this chord: your saved shape when there is one,
// otherwise the easy shape that comes first in the library.
function chordPanelCurrentIndex(chord, easyPreferred = false) {
  if (!chord || !Array.isArray(chord.shapes) || !chord.shapes.length) return -1;
  const easyIndex = chord.shapes.findIndex((shape) => shape.isEasy || shape.isDefault);
  if (easyPreferred && easyIndex >= 0) return easyIndex;
  const saved = store.getChordShapes()[chord.name] || '';
  if (saved) {
    const savedIndex = chord.shapes.findIndex((shape) => Array.isArray(shape.frets) && shape.frets.join(',') === saved);
    if (savedIndex >= 0) return savedIndex;
  }
  return easyIndex >= 0 ? easyIndex : 0;
}

function chordPanelContent(name, chord, capo = 0, easyPreferred = false) {
  const shapes = chord && Array.isArray(chord.shapes) ? chord.shapes : [];
  const currentIndex = chordPanelCurrentIndex(chord, easyPreferred);
  const diagrams = shapes.map((shape) => chordPanelDiagramFor(shape, name, capo));
  const html = shapes.length
    ? shapes.map((shape, index) => {
      const diagram = diagrams[index];
      const label = chordPanelVersionLabel(shape, index);
      const current = index === currentIndex;
      const cardLabel = `${label}${current ? ', current shape' : ''}`;
      return `<article class="chord-panel-shape${current ? ' is-current' : ''}" data-chord-panel-shape="${index}" data-shape-label="${esc(label)}" data-current-shape="${current ? 'true' : 'false'}" aria-label="${esc(cardLabel)}">
        <div class="chord-panel-shape-head">
          <h3 class="chord-panel-version">${esc(label)}</h3>
          ${current ? '<span class="chord-panel-current" data-current-shape-mark>Current shape</span>' : ''}
        </div>
        <div class="chord-panel-diagram" data-chord-panel-diagram="${index}">${diagram ? chordDiagram(diagram) : ''}</div>
        <p class="chord-panel-legend" role="group" aria-label="Finger labels: T thumb, 1 index, 2 middle, 3 ring, 4 pinky"><span><b>T</b> thumb</span><span><b>1</b> index</span><span><b>2</b> middle</span><span><b>3</b> ring</span><span><b>4</b> pinky</span></p>
        ${diagram ? chordHearControlsMarkup({ name, chordId: chord ? chord.id : '', shapeIndex: index, surface: 'song-panel' }) : ''}
      </article>`;
    }).join('')
    : '<p class="chord-panel-empty" data-chord-panel-empty>No other shapes saved for this chord yet.</p>';
  return { shapes, currentIndex, diagrams, html };
}

export function resolveChordPanelChord(rawName) {
  const name = String(rawName || '').trim();
  if (!name) return null;
  const exact = LIB_BY_NAME.get(name) || LIB_BY_NAME.get(normalizeChordName(name));
  if (exact) return exact;
  if (name.includes('/')) {
    const base = name.split('/')[0].trim();
    const baseChord = base ? (LIB_BY_NAME.get(base) || LIB_BY_NAME.get(normalizeChordName(base))) : null;
    if (baseChord) return baseChord;
  }
  const loose = looseChordName(name);
  return loose ? (LIB_BY_NAME.get(loose) || null) : null;
}

// Shared chord shapes panel for song pages, Songs within reach and the chord library.
export function createChordPanelModal(view, options = {}) {
  const getSong = typeof options.getSong === 'function' ? options.getSong : () => null;
  const getCapo = typeof options.getCapo === 'function' ? options.getCapo : null;
  const getEasyInfo = typeof options.getEasyInfo === 'function' ? options.getEasyInfo : null;
  let backdrop = null;
  let state = null;
  let cleanupHear = null;
  let cleanupGoesWith = null;
  let restoreTrigger = null;

  function closePanel(restoreFocus = true) {
    if (!backdrop) return;
    stopHearChord();
    stopGoesWithPlayback('stopped');
    if (cleanupHear) {
      const cleanup = cleanupHear;
      cleanupHear = null;
      try { cleanup(); } catch { /* ignore cleanup errors */ }
    }
    if (cleanupGoesWith) {
      const cleanup = cleanupGoesWith;
      cleanupGoesWith = null;
      try { cleanup(); } catch { /* ignore cleanup errors */ }
    }
    document.removeEventListener('keydown', onDocKeyDown, true);
    window.removeEventListener('loud:left-handed', onLeftHanded);
    window.removeEventListener('storage', onStorage);
    backdrop.remove();
    backdrop = null;
    state = null;
    let trigger = restoreTrigger;
    restoreTrigger = null;
    if (restoreFocus && trigger && !trigger.isConnected) {
      const chordId = trigger.dataset ? (trigger.dataset.chordId || trigger.dataset.chordCard || '') : '';
      const chordName = trigger.dataset ? (trigger.dataset.chordName || '') : '';
      const rows = view && typeof view.querySelectorAll === 'function'
        ? Array.from(view.querySelectorAll('[data-chord-row]'))
        : [];
      trigger = rows.find((row) => (
        (chordId && row.dataset.chordId === chordId)
        || (chordName && row.dataset.chordName === chordName)
      )) || null;
    }
    if (restoreFocus && trigger && trigger.isConnected) {
      try { trigger.focus({ preventScroll: true }); } catch { /* focus stays where it is */ }
    }
  }

  function onDocKeyDown(event) {
    if (event.key !== 'Escape' || !backdrop) return;
    event.preventDefault();
    event.stopPropagation();
    closePanel(true);
  }

  function onLeftHanded() {
    if (!backdrop || !state) return;
    backdrop.querySelectorAll('[data-chord-panel-diagram]').forEach((wrap) => {
      const index = Number(wrap.dataset.chordPanelDiagram);
      const diagram = state.diagrams[index];
      if (diagram) wrap.innerHTML = chordDiagram(diagram);
    });
  }

  function onStorage(event) {
    if (!backdrop) return;
    if (event.key !== 'loud.leftHanded.v1' && event.key !== null) return;
    onLeftHanded();
  }

  function openPanel(rawName, trigger) {
    const name = String(rawName || '').trim();
    if (!name) return;
    if (backdrop) closePanel(false);
    stopHearChord();
    stopGoesWithPlayback('stopped');
    const chord = options.looseFallback
      ? resolveChordPanelChord(name)
      : (LIB_BY_NAME.get(name) || LIB_BY_NAME.get(normalizeChordName(name)) || null);
    const song = getSong();
    const runtimeCapo = song ? Number(view.querySelector('.song-view')?.dataset.capo) : NaN;
    const capo = song
      ? (Number.isFinite(runtimeCapo) && runtimeCapo > 0
        ? runtimeCapo
        : (getCapo ? getCapo(song) : 0))
      : 0;
    const origName = trigger && trigger.dataset && trigger.dataset.origChord ? trigger.dataset.origChord : name;
    const easyInfo = song && getEasyInfo ? getEasyInfo(song, origName) : null;
    const content = chordPanelContent(name, chord, capo, Boolean(easyInfo && easyInfo.status === 'changed'));
    const goesWithHtml = chord ? goesWithMarkup(chord.name, { surface: 'panel', capo }) : '';
    state = { name, chord, capo, diagrams: content.diagrams };
    restoreTrigger = trigger || null;
    const node = document.createElement('div');
    node.className = 'chord-panel-backdrop';
    node.setAttribute('data-chord-panel-backdrop', '');
    node.innerHTML = `<section class="chord-panel" role="dialog" aria-modal="true" aria-labelledby="song-chord-panel-title" aria-describedby="song-chord-panel-hint" data-chord-panel data-chord-name="${esc(name)}">
      <header class="chord-panel-head">
        <div class="chord-panel-headcopy">
          <p class="chord-panel-kicker">Chord shapes</p>
          <h2 class="chord-panel-title" id="song-chord-panel-title" data-chord-panel-title>${esc(name)}</h2>
          <p class="chord-panel-hint" id="song-chord-panel-hint">Pick the one that fits your hand.</p>
        </div>
        <button type="button" class="chord-panel-close" data-chord-panel-close aria-label="Close chord shapes">Close</button>
      </header>
      <div class="chord-panel-body" data-chord-panel-body>${content.html}${goesWithHtml}</div>
    </section>`;
    document.body.appendChild(node);
    backdrop = node;
    const closeBtn = node.querySelector('[data-chord-panel-close]');
    if (closeBtn) {
      closeBtn.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        closePanel(true);
      });
    }
    node.addEventListener('click', (event) => {
      if (event.target === node) closePanel(true);
    });
    cleanupHear = bindChordHearControls(node, {
      getDiagram: (group) => {
        const index = Number(group && group.dataset ? group.dataset.hearShapeIndex : NaN);
        if (!state || !Number.isFinite(index)) return null;
        return state.diagrams[index] || null;
      }
    });
    cleanupGoesWith = chord
      ? bindGoesWith(node, {
          capo,
          onOpenChord: (nextName, trigger) => { openPanel(nextName, trigger); }
        })
      : null;
    document.addEventListener('keydown', onDocKeyDown, true);
    window.addEventListener('loud:left-handed', onLeftHanded);
    window.addEventListener('storage', onStorage);
    if (closeBtn && typeof closeBtn.focus === 'function') {
      try { closeBtn.focus({ preventScroll: true }); } catch { /* focus stays where it is */ }
    }
  }

  return { openPanel, closePanel };
}
