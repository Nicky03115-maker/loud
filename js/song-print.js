// Print this song and save as text for song chord charts.
// Opens the existing print-only sheet as a clean screen preview with Print /
// Save PDF and Back to song. Black text on white. Chords only.
// No lyrics, no rewards, no microphone, no coins.

import { CHORD_LIBRARY } from './chord-library.js';
import { easyChordFor } from './core-data.js';
import { chordDiagram } from './diagrams.js';
import { esc } from './ui.js';
import { icon } from './icons.js';
import {
  difficultyInfo,
  isStandardTuning,
  keyInfo,
  normalizeChordName,
  transposeChordName,
  transposedChordsForSong
} from './song-tools.js';

const LIB_BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));

function cleanBars(bars) {
  return (Array.isArray(bars) ? bars : [])
    .map((bar) => (Array.isArray(bar) ? bar : [bar])
      .map((name) => String(name || '').trim())
      .filter(Boolean))
    .filter((bar) => bar.length);
}

function cleanSections(song) {
  const sections = Array.isArray(song && song.sections) && song.sections.length
    ? song.sections
    : null;
  if (sections) {
    return sections
      .map((section) => ({
        name: String((section && section.name) || 'Section').trim() || 'Section',
        repeat: Math.max(1, Math.round(Number(section && section.repeat) || 1)),
        bars: cleanBars(section && section.bars)
      }))
      .filter((section) => section.bars.length);
  }
  const progression = Array.isArray(song && song.progression) && song.progression.length
    ? song.progression
    : [(song && Array.isArray(song.chords) ? song.chords : [])
      .map((chord) => (typeof chord === 'string' ? chord : chord && chord.name))
      .filter(Boolean)];
  const bars = cleanBars(progression);
  return bars.length ? [{ name: 'Chart', repeat: 1, bars }] : [];
}

function transposeBars(bars, offset) {
  const semitones = Math.round(Number(offset) || 0);
  if (!semitones) return bars.map((bar) => bar.slice());
  return bars.map((bar) => bar.map((name) => transposeChordName(name, semitones)));
}

// Show a capo only when this chart really uses one. Notes that mention a capo
// on the original recording or another version do not count.
function capoLabel(song) {
  const raw = String((song && song.capo) || '').trim();
  if (!raw) return '';
  const match = raw.match(/capo\s+(?:on\s+)?fret\s*(\d+)/i);
  const chartCapo = /play the same chord shapes below the capo/i.test(raw)
    || /^\s*\d+\s*$/.test(raw);
  if (!chartCapo) return '';
  if (match) return `Capo on fret ${match[1]}`;
  const fret = Number(raw);
  return Number.isFinite(fret) && fret > 0 ? `Capo on fret ${Math.round(fret)}` : '';
}

function tuningLabel(song) {
  const tuning = (song && song.tuning) || {};
  const name = String(tuning.name || 'Standard').trim() || 'Standard';
  const notes = String(tuning.notes || '').trim();
  return notes ? `${name} (${notes})` : name;
}

function keyLabel(song, offset) {
  const steps = Math.round(Number(offset) || 0);
  const info = keyInfo(song, steps);
  if (song && song.key) return steps === 0 ? String(song.key).trim() : (info.compact || info.words || String(song.key).trim());
  return info.words || info.compact || 'Key not noted';
}

function diffLabel(song) {
  const info = difficultyInfo(song);
  const level = Number(song && song.difficulty && song.difficulty.level) || 1;
  return `${info.text} · Level ${level} out of 5`;
}

function bpmLabel(song) {
  const raw = Number(song && song.bpm);
  if (!Number.isFinite(raw) || raw <= 0) return 'Not noted';
  return `${Math.round(raw)} BPM`;
}

function printChord(refs, sections) {
  const chartNames = [];
  sections.forEach((section) => section.bars.forEach((bar) => bar.forEach((name) => {
    if (!chartNames.includes(name)) chartNames.push(name);
  })));
  const byName = new Map();
  refs.forEach((chord) => { if (chord && chord.name && !byName.has(chord.name)) byName.set(chord.name, chord); });
  return chartNames.map((name) => byName.get(name)).filter(Boolean);
}

function libraryChordForName(rawName) {
  const name = String(rawName || '').trim();
  if (!name) return null;
  const candidates = [];
  const add = (value) => {
    const text = String(value || '').trim();
    if (text && !candidates.includes(text)) candidates.push(text);
  };
  add(name);
  const normalized = normalizeChordName(name);
  add(normalized);
  const base = normalized.split('/')[0].trim();
  add(base);
  add(normalizeChordName(base));
  for (const candidate of candidates) {
    const lib = LIB_BY_NAME.get(candidate);
    if (lib) return lib;
  }
  return null;
}

function easyShapeFromLibrary(lib, name) {
  const easy = (lib && Array.isArray(lib.shapes) ? lib.shapes : []).find((shape) => shape && shape.isEasy);
  if (!easy) return null;
  const source = easy.diagram && Array.isArray(easy.diagram.frets) ? easy.diagram : easy;
  if (!source || !Array.isArray(source.frets)) return null;
  return {
    ...source,
    name,
    fingers: source.fingers || easy.fingers || [],
    barre: source.barre || easy.barre || null,
    startFret: source.startFret || easy.startFret,
    variant: 'Easy'
  };
}

function easyVersionNoteFromShape(shape) {
  if (!shape) return '';
  const fingers = new Set((shape.fingers || [])
    .map((finger) => String(finger))
    .filter((finger) => /^[T1-4]$/.test(finger)));
  const count = fingers.size;
  const frets = Array.isArray(shape.frets) ? shape.frets : [];
  const hasOpen = frets.includes(0);
  const hasBarre = Boolean(shape.barre);
  if (hasBarre) return count ? `Easy version: ${count}-finger small barre` : 'Easy version: small barre';
  if (hasOpen) return count ? `Easy version: ${count}-finger open` : 'Easy version: open shape';
  return count ? `Easy version: ${count}-finger` : 'Easy version: shape';
}

function printChordShape(song, chord) {
  const name = chord && chord.name ? chord.name : '';
  // Standard tuning songs use the same checked Easy shape from the chord
  // library that the rest of the app shows. Other tunings keep the chart's
  // own tuning-aware shape so the diagram stays correct.
  if (isStandardTuning(song)) {
    const lib = libraryChordForName(name);
    const easyShape = lib ? easyShapeFromLibrary(lib, name) : null;
    if (easyShape) {
      return { shape: easyShape, easyNote: easyVersionNoteFromShape(easyShape), easy: true };
    }
  }
  const legacyEasy = easyChordFor(chord);
  const shape = legacyEasy || chord;
  return {
    shape: { ...shape, name },
    easyNote: legacyEasy ? easyVersionNoteFromShape(shape) : '',
    easy: Boolean(legacyEasy)
  };
}

export function printDataForSong(song, offset = 0) {
  const steps = Math.round(Number(offset) || 0);
  const title = String((song && song.title) || '').trim() || 'Song';
  const artist = String((song && song.artist) || '').trim() || 'Unknown artist';
  const sections = cleanSections(song).map((section) => ({
    name: section.name,
    repeat: section.repeat,
    bars: transposeBars(section.bars, steps)
  }));
  return {
    id: song && song.id ? String(song.id) : '',
    title,
    artist,
    key: keyLabel(song, steps),
    bpm: bpmLabel(song),
    capo: capoLabel(song),
    tuning: tuningLabel(song),
    difficulty: diffLabel(song),
    offset: steps,
    chords: printChord(transposedChordsForSong(song, steps), sections),
    sections
  };
}

export function songTextFilename(song) {
  const base = String((song && song.title) || 'song')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/['\u2019]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${base || 'song'}-chords.txt`;
}

export function setlistText(title, songs) {
  const list = (Array.isArray(songs) ? songs : []).filter(Boolean);
  if (!list.length) return '';
  const setTitle = String(title || 'My setlist').trim() || 'My setlist';
  const lines = [setTitle, `${list.length} ${list.length === 1 ? 'song' : 'songs'}`, ''];
  list.forEach((song, index) => {
    const data = printDataForSong(song, 0);
    lines.push(`${index + 1}. ${data.title}`);
    lines.push(`Artist: ${data.artist}`);
    const chordNames = data.chords.map((chord) => chord.name);
    lines.push(`Chords: ${chordNames.length ? chordNames.join(' ') : 'None noted'}`);
    lines.push(`Key: ${data.key}`);
    lines.push(`Capo: ${data.capo || 'No capo'}`);
    lines.push(`Tuning: ${data.tuning}`);
    lines.push('');
    data.sections.forEach((section, sectionIndex) => {
      lines.push(section.repeat > 1 ? `${section.name} (x${section.repeat})` : section.name);
      for (let barIndex = 0; barIndex < section.bars.length; barIndex += 4) {
        const cells = section.bars.slice(barIndex, barIndex + 4).map((bar) => bar.join(' '));
        lines.push(`| ${cells.join(' | ')} |`);
      }
      if (sectionIndex < data.sections.length - 1) lines.push('');
    });
    lines.push('');
  });
  return `${lines.join('\n').trimEnd()}\n`;
}

export function songChartText(song, offset = 0) {
  const data = printDataForSong(song, offset);
  const lines = [
    data.title,
    `Artist: ${data.artist}`,
    `Key: ${data.key}`,
    `Tempo: ${data.bpm}`,
    `Tuning: ${data.tuning}`
  ];
  if (data.capo) lines.push(`Capo: ${data.capo}`);
  lines.push('');
  data.sections.forEach((section) => {
    lines.push(section.repeat > 1 ? `${section.name} (x${section.repeat})` : section.name);
    for (let index = 0; index < section.bars.length; index += 4) {
      const cells = section.bars.slice(index, index + 4).map((bar) => bar.join(' '));
      lines.push(`| ${cells.join(' | ')} |`);
    }
    lines.push('');
  });
  return `${lines.join('\n').trimEnd()}\n`;
}

function printBarsMarkup(bars) {
  const rows = [];
  for (let index = 0; index < bars.length; index += 4) {
    const cells = bars.slice(index, index + 4);
    while (cells.length < 4) cells.push(null);
    rows.push(`<div class="song-print-bar-row">${cells.map((bar) => (
      bar
        ? `<span class="song-print-bar">${bar.map((name) => `<span class="song-print-chord">${esc(name)}</span>`).join(' ')}</span>`
        : '<span class="song-print-bar is-empty" aria-hidden="true"></span>'
    )).join('')}</div>`);
  }
  return rows.join('');
}

function printChordsMarkup(song, chords) {
  if (!chords.length) return '';
  const names = chords.map((chord) => chord.name);
  return `
      <section class="song-print-chords" aria-label="Chord diagrams">
        <h2 class="song-print-chords-title">Chord diagrams</h2>
        <div class="song-print-chord-strip" aria-label="Chord diagrams for ${esc(names.join(', '))}">
          ${chords.map((chord) => {
            const data = printChordShape(song, chord);
            const hasShape = Boolean(data && data.shape && Array.isArray(data.shape.frets) && data.shape.frets.length);
            return `
            <figure class="song-print-chord-card" data-print-chord="${esc(chord.name)}" data-print-easy="${data.easy ? 'true' : 'false'}">
              <figcaption class="song-print-chord-name">${esc(chord.name)}</figcaption>
              ${hasShape ? `<div class="chord-diagram">${chordDiagram(data.shape)}</div>` : '<p class="song-print-chord-empty" data-print-chord-empty>No other shapes saved for this chord yet.</p>'}
              ${data.easyNote ? `<p class="song-print-chord-easy" data-print-easy-note>${esc(data.easyNote)}</p>` : ''}
            </figure>`;
          }).join('')}
        </div>
        <p class="song-print-legend" data-print-legend><strong>Finger labels:</strong> T thumb · 1 index · 2 middle · 3 ring · 4 pinky · O open · X muted</p>
      </section>`;
}

function printSongMarkup(song, offset, options = {}) {
  const data = printDataForSong(song, offset);
  const idAttr = data.id ? ` data-print-song="${esc(data.id)}"` : '';
  const position = String(options.position || '').trim();
  const rawBpm = Number(song && song.bpm);
  const hasTempo = Number.isFinite(rawBpm) && rawBpm > 0;
  const showTempo = !options.omitMissingTempo || hasTempo;
  return `
    <article class="song-print-song"${idAttr}>
      <header class="song-print-head">
        ${position ? `<p class="song-print-position" data-print-position>${esc(position)}</p>` : ''}
        <h1 class="song-print-title" data-print-title>${esc(data.title)}</h1>
        <p class="song-print-artist" data-print-artist>${esc(data.artist)}</p>
        <dl class="song-print-facts">
          <div data-print-fact="key"><dt>Key</dt><dd>${esc(data.key)}</dd></div>
          <div data-print-fact="tuning"><dt>Tuning</dt><dd>${esc(data.tuning)}</dd></div>
          ${data.capo ? `<div data-print-fact="capo"><dt>Capo</dt><dd>${esc(data.capo)}</dd></div>` : ''}
          ${showTempo ? `<div data-print-fact="tempo"><dt>Tempo</dt><dd>${esc(data.bpm)}</dd></div>` : ''}
        </dl>
      </header>
      ${printChordsMarkup(song, data.chords)}
      <div class="song-print-sections">
        ${data.sections.map((section) => `
          <section class="song-print-section" data-print-section>
            <div class="song-print-section-head">
              <h2>${esc(section.name)}</h2>
              ${section.repeat > 1 ? `<span class="song-print-repeat">x${section.repeat}</span>` : ''}
            </div>
            ${printBarsMarkup(section.bars)}
          </section>`).join('')}
      </div>
    </article>`;
}

function songPrintToolbarMarkup(backLabel = 'Back to song') {
  return `
    <div class="song-print-toolbar" data-song-print-toolbar>
      <button type="button" class="song-print-tool-btn song-print-back" data-song-print-close>${esc(backLabel)}</button>
      <span class="song-print-toolbar-title">Print sheet</span>
      <button type="button" class="song-print-tool-btn song-print-run" data-song-print-run>Print / Save PDF</button>
    </div>`;
}

function printRoot() {
  for (const id of ['progress-print-view', 'practice-log-print-view', 'lesson-print-view', 'chord-print-view']) {
    const old = document.getElementById(id);
    if (old) old.remove();
  }
  let el = document.getElementById('song-print-view');
  if (!el) {
    el = document.createElement('div');
    el.id = 'song-print-view';
    el.className = 'song-print-view';
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
  }
  return el;
}

function printView() {
  const existing = document.getElementById('song-print-view');
  if (existing && existing.classList.contains('is-open')) hideSongPrint(false);
  const el = printRoot();
  el.className = 'song-print-view';
  el.setAttribute('aria-hidden', 'true');
  el.removeAttribute('role');
  el.removeAttribute('aria-modal');
  el.removeAttribute('aria-label');
  el.removeAttribute('tabindex');
  return el;
}

let printReturnFocus = null;
let printKeyHandler = null;

export function hideSongPrint(restoreFocus = true) {
  const el = document.getElementById('song-print-view');
  if (el) {
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
  }
  if (printKeyHandler) {
    document.removeEventListener('keydown', printKeyHandler);
    printKeyHandler = null;
  }
  document.body.classList.remove('song-print-open');
  const app = document.querySelector('.app');
  if (app && 'inert' in app) app.inert = false;
  const focusTarget = printReturnFocus;
  printReturnFocus = null;
  if (restoreFocus && focusTarget && focusTarget.isConnected && typeof focusTarget.focus === 'function') {
    try { focusTarget.focus({ preventScroll: true }); } catch { /* keep the song page unchanged */ }
  }
}

export function showSongPrint(song, offset = 0) {
  const data = printDataForSong(song, offset);
  const existing = document.getElementById('song-print-view');
  if (!existing || !existing.classList.contains('is-open')) {
    const active = document.activeElement;
    printReturnFocus = active && active !== document.body ? active : null;
  }
  const el = printRoot();
  el.className = 'song-print-view is-open';
  el.removeAttribute('data-print-kind');
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', `Print sheet for ${data.title}`);
  el.setAttribute('aria-hidden', 'false');
  el.setAttribute('tabindex', '-1');
  el.innerHTML = `${songPrintToolbarMarkup()}
    <div class="song-print-scroll">
      <div class="song-print-paper">${printSongMarkup(song, offset)}</div>
    </div>`;
  document.body.classList.add('song-print-open');
  const app = document.querySelector('.app');
  if (app && 'inert' in app) app.inert = true;
  if (printKeyHandler) document.removeEventListener('keydown', printKeyHandler);
  printKeyHandler = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      hideSongPrint();
    }
  };
  document.addEventListener('keydown', printKeyHandler);
  const closeBtn = el.querySelector('[data-song-print-close]');
  const runBtn = el.querySelector('[data-song-print-run]');
  if (closeBtn) {
    closeBtn.onclick = (event) => {
      event.preventDefault();
      hideSongPrint();
    };
  }
  if (runBtn) {
    runBtn.onclick = (event) => {
      event.preventDefault();
      window.print();
    };
  }
  if (closeBtn) {
    try { closeBtn.focus({ preventScroll: true }); } catch { closeBtn.focus(); }
  }
  return el;
}

function setlistPrintableSongs(songs) {
  return (Array.isArray(songs) ? songs : []).filter((song) => {
    if (!song) return false;
    if (!Array.isArray(song.sections) || !song.sections.length) return false;
    const data = printDataForSong(song, 0);
    return data.sections.length > 0 && data.chords.length > 0;
  });
}

export function showSetlistPrint(title, songs) {
  const list = setlistPrintableSongs(songs);
  if (!list.length) return null;
  const existing = document.getElementById('song-print-view');
  if (!existing || !existing.classList.contains('is-open')) {
    const active = document.activeElement;
    printReturnFocus = active && active !== document.body ? active : null;
  }
  const el = printRoot();
  const setTitle = String(title || 'My setlist').trim() || 'My setlist';
  const count = list.length;
  const dateLabel = `Printed ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`;
  el.className = 'song-print-view is-open';
  el.setAttribute('data-print-kind', 'setlist');
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', `Print sheet for ${setTitle}`);
  el.setAttribute('aria-hidden', 'false');
  el.setAttribute('tabindex', '-1');
  el.innerHTML = `${songPrintToolbarMarkup('Back to setlist')}
    <div class="song-print-scroll">
      <div class="song-print-paper">
        <header class="song-print-setlist-head" data-print-setlist-head>
          <h1 class="song-print-setlist-title" data-print-setlist-title>${esc(setTitle)}</h1>
          <p class="song-print-setlist-date" data-print-setlist-date>${esc(dateLabel)}</p>
          <p class="song-print-setlist-count" data-print-setlist-count>${count} ${count === 1 ? 'song' : 'songs'}</p>
        </header>
        ${list.map((song, index) => printSongMarkup(song, 0, {
          position: `Song ${index + 1} of ${count}`,
          omitMissingTempo: true
        })).join('')}
      </div>
    </div>`;
  document.body.classList.add('song-print-open');
  const app = document.querySelector('.app');
  if (app && 'inert' in app) app.inert = true;
  if (printKeyHandler) document.removeEventListener('keydown', printKeyHandler);
  printKeyHandler = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      hideSongPrint();
    }
  };
  document.addEventListener('keydown', printKeyHandler);
  const closeBtn = el.querySelector('[data-song-print-close]');
  const runBtn = el.querySelector('[data-song-print-run]');
  if (closeBtn) {
    closeBtn.onclick = (event) => {
      event.preventDefault();
      hideSongPrint();
      if (window.location.hash !== '#/setlist') window.location.hash = '#/setlist';
    };
  }
  if (runBtn) {
    runBtn.onclick = (event) => {
      event.preventDefault();
      window.print();
    };
  }
  if (closeBtn) {
    try { closeBtn.focus({ preventScroll: true }); } catch { closeBtn.focus(); }
  }
  return el;
}

export function songExportMarkup() {
  return `
    <div class="song-export-row" data-song-export-row role="group" aria-label="Print this song and save chord chart">
      <button type="button" class="song-export-btn" data-song-print>${icon('print')}<span>Print this song</span></button>
      <button type="button" class="song-export-btn" data-song-save-text>${icon('download')}<span>Save as text</span></button>
    </div>`;
}

function downloadTextFile(filename, text) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function currentOffset(view) {
  const songView = view.querySelector('.song-view');
  const value = Number(songView && songView.dataset ? songView.dataset.keyOffset : 0);
  return Number.isFinite(value) ? value : 0;
}

export function bindSongPrint(view, song) {
  const printBtn = view.querySelector('[data-song-print]');
  const saveBtn = view.querySelector('[data-song-save-text]');
  if (!printBtn && !saveBtn) return () => {};

  const onPrint = () => {
    showSongPrint(song, currentOffset(view));
  };
  const onSave = () => {
    downloadTextFile(songTextFilename(song), songChartText(song, currentOffset(view)));
  };

  printBtn?.addEventListener('click', onPrint);
  saveBtn?.addEventListener('click', onSave);
  return () => {
    printBtn?.removeEventListener('click', onPrint);
    saveBtn?.removeEventListener('click', onSave);
    const el = document.getElementById('song-print-view');
    if (el && el.classList.contains('is-open')) hideSongPrint(false);
  };
}

export function bindSetlistPrint(view, options = {}) {
  if (!view) return () => {};
  const onClick = (event) => {
    const btn = event.target && typeof event.target.closest === 'function' ? event.target.closest('[data-setlist-print]') : null;
    if (!btn || !view.contains(btn) || btn.disabled) return;
    event.preventDefault();
    const songs = typeof options.getSongs === 'function' ? options.getSongs() : [];
    const title = typeof options.getTitle === 'function' ? options.getTitle() : 'My setlist';
    const printed = setlistPrintableSongs(songs);
    if (!printed.length) return;
    showSetlistPrint(title, printed);
  };
  view.addEventListener('click', onClick);
  return () => {
    view.removeEventListener('click', onClick);
    const el = document.getElementById('song-print-view');
    if (el && el.classList.contains('is-open')) hideSongPrint(false);
  };
}
