// Shared chord shapes panel. Song pages, Songs within reach and the chord
// library open this same panel: alternate shapes, finger labels, Hear it and
// Strum, with Escape and backdrop close.

import { CHORD_LIBRARY } from './chord-library.js';
import { chordDiagram } from './diagrams.js';
import { bindChordHearControls, chordHearControlsMarkup, stopHearChord } from './chord-preview.js';
import { bindGoesWith, goesWithMarkup, stopGoesWithPlayback } from './chord-goes-with.js';
import { looseChordName, readSavedKnownChordList } from './known-chords-filter.js';
import { normalizeChordName } from './song-tools.js';
import { store } from './store.js';
import { esc } from './ui.js';

const LIB_BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));
const PANEL_SONG_INITIAL = 8;
const PANEL_SONG_STEP = 10;
let chordSongsModulePromise = null;

function loadChordSongsModule() {
  if (!chordSongsModulePromise) {
    chordSongsModulePromise = import('./chord-songs.js').catch((error) => {
      chordSongsModulePromise = null;
      throw error;
    });
  }
  return chordSongsModulePromise;
}

function chordPanelSongsMarkup(chordName) {
  return `<section class="chord-panel-songs" data-chord-panel-songs data-chord-panel-songs-state="loading" data-chord-panel-songs-chord="${esc(chordName)}" data-chord-panel-songs-total="0" data-chord-panel-songs-shown="0" data-chord-panel-songs-expanded="false" aria-label="Songs that use this chord">
    <div class="section-head chord-panel-songs-head">
      <div>
        <p class="eyebrow">Songs that use this chord</p>
        <h2 class="chord-panel-songs-title">Songs with ${esc(chordName)}</h2>
      </div>
      <span class="tag tag-ghost chord-panel-songs-tag">${esc(chordName)}</span>
    </div>
    <div class="chord-panel-songs-body" data-chord-panel-songs-body>
      <p class="chord-panel-songs-loading" data-chord-panel-songs-loading>Loading songs...</p>
    </div>
  </section>`;
}

function chordPanelCountLine(total, chordName) {
  return `${Number(total).toLocaleString('en-US')} ${total === 1 ? 'song uses' : 'songs use'} ${chordName}`;
}

function paintChordPanelSongs(section, songsState) {
  if (!section || !songsState) return;
  const body = section.querySelector('[data-chord-panel-songs-body]');
  if (!body) return;
  const total = songsState.rows.length;
  const visible = Math.min(total, Math.max(PANEL_SONG_INITIAL, songsState.visible || PANEL_SONG_INITIAL));
  songsState.visible = visible;
  section.dataset.chordPanelSongsState = 'ready';
  section.dataset.chordPanelSongsTotal = String(total);
  section.dataset.chordPanelSongsShown = String(visible);
  section.dataset.chordPanelSongsExpanded = String(visible > PANEL_SONG_INITIAL && total > PANEL_SONG_INITIAL ? 'true' : 'false');
  if (!total) {
    body.innerHTML = '<p class="chord-panel-songs-empty" data-chord-panel-songs-empty>No song in the library uses this chord yet.</p>';
    return;
  }
  const shown = songsState.rows.slice(0, visible);
  const rowsHtml = shown.map(({ song, unknownCount }) => `<li class="chord-panel-songs-item"><a class="chord-panel-songs-row" href="#/songs/${encodeURIComponent(song.id)}" data-chord-panel-song="${esc(song.id)}" data-chord-panel-song-title="${esc(song.title)}" data-chord-panel-song-unknown="${unknownCount}"><span class="chord-panel-songs-copy"><span class="chord-panel-songs-song">${esc(song.title)}</span><span class="chord-panel-songs-artist">${esc(song.artist)}</span></span><span class="chord-panel-songs-unknown">${unknownCount} unknown</span></a></li>`).join('');
  const more = visible < total
    ? `<button type="button" class="chord-panel-songs-more" data-chord-panel-songs-more aria-label="Show more songs with ${esc(songsState.chordName)}">Show more</button>`
    : '';
  body.innerHTML = `<p class="chord-panel-songs-count" data-chord-panel-songs-count>${esc(chordPanelCountLine(total, songsState.chordName))}</p><ul class="chord-panel-songs-list" data-chord-panel-songs-list>${rowsHtml}</ul>${more}`;
}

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
  let songRequestSeq = 0;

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
    window.removeEventListener('loud:known-chords', refreshPanelSongs);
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

  function refreshPanelSongs() {
    if (!backdrop || !state || !state.songs || !state.songs.songsUsingChord) return;
    const songsState = state.songs;
    const result = songsState.songsUsingChord(songsState.chordName, { knownList: readSavedKnownChordList() });
    songsState.rows = result.songs;
    const section = backdrop.querySelector('[data-chord-panel-songs]');
    paintChordPanelSongs(section, songsState);
  }

  function onStorage(event) {
    if (!backdrop) return;
    if (event.key === 'loud.knownChords.v1' || event.key === null) refreshPanelSongs();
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
    const songChordName = chord ? chord.name : name;
    const songsHtml = chordPanelSongsMarkup(songChordName);
    const songsState = { chordName: songChordName, rows: [], visible: PANEL_SONG_INITIAL, songsUsingChord: null };
    const songsRequest = ++songRequestSeq;
    state = { name, chord, capo, diagrams: content.diagrams, songs: songsState };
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
      <div class="chord-panel-body" data-chord-panel-body>${content.html}${goesWithHtml}${songsHtml}</div>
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
      if (event.target === node) {
        closePanel(true);
        return;
      }
      const target = event.target;
      if (!target || typeof target.closest !== 'function') return;
      const moreBtn = target.closest('[data-chord-panel-songs-more]');
      if (moreBtn && node.contains(moreBtn)) {
        event.preventDefault();
        const activeSongs = state && state.songs;
        if (!activeSongs) return;
        activeSongs.visible = Math.min(activeSongs.rows.length, (activeSongs.visible || PANEL_SONG_INITIAL) + PANEL_SONG_STEP);
        const section = node.querySelector('[data-chord-panel-songs]');
        paintChordPanelSongs(section, activeSongs);
        const nextMore = node.querySelector('[data-chord-panel-songs-more]');
        if (nextMore) {
          try { nextMore.focus({ preventScroll: true }); } catch { /* focus stays where it is */ }
        }
        return;
      }
      const songLink = target.closest('[data-chord-panel-song]');
      if (songLink && node.contains(songLink)) {
        event.preventDefault();
        const href = songLink.getAttribute('href') || '';
        closePanel(false);
        if (href) {
          try { window.location.hash = href; } catch { window.location.href = href; }
        }
      }
    });
    loadChordSongsModule().then((module) => {
      if (!backdrop || backdrop !== node || !state || state.songs !== songsState || songsRequest !== songRequestSeq) return;
      songsState.songsUsingChord = module.songsUsingChord;
      const result = module.songsUsingChord(songChordName, { knownList: readSavedKnownChordList() });
      songsState.chordName = result.chordName || songChordName;
      songsState.rows = result.songs;
      paintChordPanelSongs(node.querySelector('[data-chord-panel-songs]'), songsState);
    }).catch(() => {
      if (!backdrop || backdrop !== node || !state || state.songs !== songsState || songsRequest !== songRequestSeq) return;
      songsState.rows = [];
      const section = node.querySelector('[data-chord-panel-songs]');
      if (section) {
        section.dataset.chordPanelSongsState = 'ready';
        section.dataset.chordPanelSongsTotal = '0';
        section.dataset.chordPanelSongsShown = '0';
        const body = section.querySelector('[data-chord-panel-songs-body]');
        if (body) body.innerHTML = '<p class="chord-panel-songs-empty" data-chord-panel-songs-empty>No song in the library uses this chord yet.</p>';
      }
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
    window.addEventListener('loud:known-chords', refreshPanelSongs);
    window.addEventListener('storage', onStorage);
    if (closeBtn && typeof closeBtn.focus === 'function') {
      try { closeBtn.focus({ preventScroll: true }); } catch { /* focus stays where it is */ }
    }
  }

  return { openPanel, closePanel };
}
