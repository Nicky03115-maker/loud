// Print and Save as text for song chord charts.
// Builds a clean print-only view and a plain .txt file. Chords only.
// No lyrics, no rewards, no microphone, no coins.

import { easyChordFor } from './core-data.js';
import { chordDiagram } from './diagrams.js';
import { esc } from './ui.js';
import { icon } from './icons.js';
import { difficultyInfo, keyInfo, transposeChordName, transposedChordsForSong } from './song-tools.js';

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

function capoLabel(song) {
  const raw = String((song && song.capo) || '').trim();
  if (!raw || /no capo/i.test(raw)) return 'No capo';
  return raw;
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
  return info.compact || info.words || 'Key not noted';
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
    lines.push(`Capo: ${data.capo}`);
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
    `Capo: ${data.capo}`,
    `Tuning: ${data.tuning}`,
    ''
  ];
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

function printChordsMarkup(chords) {
  if (!chords.length) return '';
  const names = chords.map((chord) => chord.name);
  return `
      <section class="song-print-chords" aria-label="Chord diagrams">
        <h2 class="song-print-chords-title">Chord diagrams</h2>
        <div class="song-print-chord-strip" aria-label="Chord diagrams for ${esc(names.join(', '))}">
          ${chords.map((chord) => {
            const shape = easyChordFor(chord) || chord;
            return `
            <figure class="song-print-chord-card" data-print-chord="${esc(chord.name)}">
              <figcaption class="song-print-chord-name">${esc(chord.name)}</figcaption>
              <div class="chord-diagram">${chordDiagram(shape)}</div>
            </figure>`;
          }).join('')}
        </div>
      </section>`;
}

function printSongMarkup(song, offset) {
  const data = printDataForSong(song, offset);
  const idAttr = data.id ? ` data-print-song="${esc(data.id)}"` : '';
  return `
    <article class="song-print-song"${idAttr}>
      <header class="song-print-head">
        <h1 class="song-print-title">${esc(data.title)}</h1>
        <p class="song-print-artist">${esc(data.artist)}</p>
        <dl class="song-print-facts">
          <div><dt>Key</dt><dd>${esc(data.key)}</dd></div>
          <div><dt>BPM</dt><dd>${esc(data.bpm)}</dd></div>
          <div><dt>Capo</dt><dd>${esc(data.capo)}</dd></div>
          <div><dt>Tuning</dt><dd>${esc(data.tuning)}</dd></div>
          <div><dt>Difficulty</dt><dd>${esc(data.difficulty)}</dd></div>
        </dl>
      </header>
      ${printChordsMarkup(data.chords)}
      <div class="song-print-sections">
        ${data.sections.map((section) => `
          <section class="song-print-section">
            <div class="song-print-section-head">
              <h2>${esc(section.name)}</h2>
              ${section.repeat > 1 ? `<span class="song-print-repeat">x${section.repeat}</span>` : ''}
            </div>
            ${printBarsMarkup(section.bars)}
          </section>`).join('')}
      </div>
    </article>`;
}

function printView() {
  const oldLessonPrint = document.getElementById('lesson-print-view');
  if (oldLessonPrint) oldLessonPrint.remove();
  const oldProgressPrint = document.getElementById('progress-print-view');
  if (oldProgressPrint) oldProgressPrint.remove();
  const oldPracticeLogPrint = document.getElementById('practice-log-print-view');
  if (oldPracticeLogPrint) oldPracticeLogPrint.remove();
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

export function showSongPrint(song, offset = 0) {
  const el = printView();
  el.innerHTML = printSongMarkup(song, offset);
  return el;
}

export function showSetlistPrint(title, songs) {
  const list = (Array.isArray(songs) ? songs : []).filter(Boolean);
  if (!list.length) return null;
  const el = printView();
  const setTitle = String(title || 'My setlist').trim() || 'My setlist';
  el.innerHTML = `
    <header class="song-print-setlist-head">
      <p class="song-print-setlist-label">Setlist</p>
      <h1 class="song-print-setlist-title">${esc(setTitle)}</h1>
      <p class="song-print-setlist-count">${list.length} ${list.length === 1 ? 'song' : 'songs'}</p>
    </header>
    ${list.map((song) => printSongMarkup(song, 0)).join('')}`;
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
    window.print();
  };
  const onSave = () => {
    downloadTextFile(songTextFilename(song), songChartText(song, currentOffset(view)));
  };

  printBtn?.addEventListener('click', onPrint);
  saveBtn?.addEventListener('click', onSave);
  return () => {
    printBtn?.removeEventListener('click', onPrint);
    saveBtn?.removeEventListener('click', onSave);
  };
}

export function bindSetlistPrint(view, options = {}) {
  const btn = view.querySelector('[data-setlist-print]');
  if (!btn) return () => {};
  const onPrint = () => {
    const songs = typeof options.getSongs === 'function' ? options.getSongs() : [];
    const title = typeof options.getTitle === 'function' ? options.getTitle() : 'My setlist';
    if (!Array.isArray(songs) || !songs.length) return;
    showSetlistPrint(title, songs);
    window.print();
  };
  btn.addEventListener('click', onPrint);
  return () => btn.removeEventListener('click', onPrint);
}
