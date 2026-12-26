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

// Plain words for the shared shapes panel. Built only from the shape frets,
// fingers and barre, so every chord uses the same rules and Nicky's labels.
const HOW_STRING_NAMES = ['low E', 'A', 'D', 'G', 'B', 'high E'];
const HOW_FINGER_ORDER = { T: 0, 1: 1, 2: 2, 3: 3, 4: 4 };

function howOrdinal(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return String(value);
  const lastTwo = Math.abs(number) % 100;
  const lastOne = Math.abs(number) % 10;
  if (lastTwo >= 11 && lastTwo <= 13) return `${number}th`;
  if (lastOne === 1) return `${number}st`;
  if (lastOne === 2) return `${number}nd`;
  if (lastOne === 3) return `${number}rd`;
  return `${number}th`;
}

function howFingerLabel(value) {
  const raw = value === null || value === undefined ? '' : String(value).trim();
  if (!raw || raw === '0') return '';
  const label = raw.toUpperCase() === 'T' ? 'T' : raw;
  return Object.prototype.hasOwnProperty.call(HOW_FINGER_ORDER, label) ? label : '';
}

function howFingerText(label) {
  return label === 'T' ? 'T (thumb)' : label;
}

function howListText(names) {
  if (names.length <= 1) return names[0] || '';
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

function howBarreStep(barre) {
  if (!barre) return '';
  const fret = Number(barre.fret);
  const from = Number(barre.from);
  const to = Number(barre.to);
  if (!Number.isInteger(fret) || fret < 1) return '';
  if (!Number.isInteger(from) || !Number.isInteger(to) || from < 1 || to < 1 || from > 6 || to > 6) return '';
  const highString = Math.max(from, to);
  const lowString = Math.min(from, to);
  const names = [];
  for (let stringNo = highString; stringNo >= lowString; stringNo -= 1) {
    names.push(HOW_STRING_NAMES[6 - stringNo]);
  }
  if (!names.length) return '';
  const finger = howFingerLabel(barre.finger) || '1';
  const across = names.length === 6
    ? 'all six strings'
    : (names.length === 1 ? `the ${names[0]} string` : `the ${howListText(names)} strings`);
  return `Lay finger ${howFingerText(finger)} flat across ${across} at the ${howOrdinal(fret)} fret.`;
}

function chordPanelHowMarkup(shape, diagram, name, index) {
  const source = shape || {};
  const frets = Array.isArray(diagram && diagram.frets)
    ? diagram.frets
    : (Array.isArray(source.frets) ? source.frets : []);
  const fingers = Array.isArray(diagram && diagram.fingers) && diagram.fingers.length === 6
    ? diagram.fingers
    : (Array.isArray(source.fingers) ? source.fingers : []);
  const attributes = `data-chord-panel-how data-chord-panel-how-shape="${index}" data-chord-panel-how-chord="${esc(name)}"`;

  const hasFingerData = frets.length === 6
    && fingers.length === 6
    && fingers.some((finger, stringIndex) => frets[stringIndex] > 0 && Boolean(howFingerLabel(finger)));
  if (!hasFingerData) {
    return `<section class="chord-panel-how is-empty" ${attributes} data-chord-panel-how-state="empty" aria-label="How to play it">
      <p class="chord-panel-how-empty" data-chord-panel-how-empty>This shape has no finger order yet.</p>
    </section>`;
  }

  const barre = (diagram && diagram.barre) || source.barre || null;
  const steps = [];
  const barreStep = howBarreStep(barre);
  if (barreStep) steps.push(barreStep);

  const coveredByBarre = new Set();
  if (barre) {
    const barreFret = Number(barre.fret);
    const barreFrom = Math.max(Number(barre.from), Number(barre.to));
    const barreTo = Math.min(Number(barre.from), Number(barre.to));
    for (let stringIndex = 0; stringIndex < 6; stringIndex += 1) {
      const stringNo = 6 - stringIndex;
      if (frets[stringIndex] === barreFret && stringNo >= barreTo && stringNo <= barreFrom) {
        coveredByBarre.add(stringIndex);
      }
    }
  }

  const fingerGroups = new Map();
  for (let stringIndex = 0; stringIndex < 6; stringIndex += 1) {
    const fret = frets[stringIndex];
    if (!(fret > 0) || coveredByBarre.has(stringIndex)) continue;
    const label = howFingerLabel(fingers[stringIndex]);
    if (!label) continue;
    if (!fingerGroups.has(label)) fingerGroups.set(label, []);
    fingerGroups.get(label).push({
      stringNo: 6 - stringIndex,
      stringName: HOW_STRING_NAMES[stringIndex],
      fret
    });
  }

  const orderedLabels = [...fingerGroups.keys()]
    .sort((a, b) => HOW_FINGER_ORDER[a] - HOW_FINGER_ORDER[b]);
  for (const label of orderedLabels) {
    const entries = fingerGroups.get(label).slice().sort((a, b) => b.stringNo - a.stringNo);
    const fingerText = howFingerText(label);
    const sameFret = entries.every((entry) => entry.fret === entries[0].fret);
    const nextToStrings = entries.every((entry, entryIndex) => (
      entryIndex === 0 || Math.abs(entry.stringNo - entries[entryIndex - 1].stringNo) === 1
    ));
    if (entries.length > 1 && sameFret && nextToStrings) {
      const names = entries.map((entry) => entry.stringName);
      steps.push(`Lay finger ${fingerText} flat across the ${howListText(names)} strings at the ${howOrdinal(entries[0].fret)} fret.`);
    } else {
      for (const entry of entries) {
        steps.push(`Put finger ${fingerText} on the ${howOrdinal(entry.fret)} fret of the ${entry.stringName} string.`);
      }
    }
  }

  const soundingNames = [];
  const quietNames = [];
  for (let stringIndex = 0; stringIndex < 6; stringIndex += 1) {
    if (frets[stringIndex] >= 0) soundingNames.push(HOW_STRING_NAMES[stringIndex]);
    else if (frets[stringIndex] === -1) quietNames.push(HOW_STRING_NAMES[stringIndex]);
  }
  const stepRows = steps
    .map((step, stepIndex) => `<li class="chord-panel-how-step" data-chord-panel-how-step="${stepIndex}">${esc(step)}</li>`)
    .join('');
  const article = /^[AEF]/i.test(String(name || '').trim()) ? 'an' : 'a';
  const quietRow = quietNames.length
    ? `<p class="chord-panel-how-line chord-panel-how-quiet" data-chord-panel-how-quiet>Keep these quiet: ${esc(quietNames.join(', '))}</p>`
    : '';
  return `<section class="chord-panel-how" ${attributes} data-chord-panel-how-state="ready" aria-label="How to play it">
    <h4 class="chord-panel-how-title" data-chord-panel-how-title>How to play it</h4>
    <ol class="chord-panel-how-list" data-chord-panel-how-list>${stepRows}</ol>
    <p class="chord-panel-how-line chord-panel-how-ring" data-chord-panel-how-ring>Let these strings ring: ${esc(soundingNames.join(', '))}</p>
    ${quietRow}
    <p class="chord-panel-how-line chord-panel-how-chord" data-chord-panel-how-chord-line>That is ${esc(article)} ${esc(name)} chord.</p>
  </section>`;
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
        ${chordPanelHowMarkup(shape, diagram, name, index)}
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
