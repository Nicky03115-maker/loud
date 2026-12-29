// Songs tab: a searchable browser with All songs, Favorites and Bands views,
// plus one song page with chords, easy acoustic version, practice chart and lane.

import { easyChordFor, resolveChord } from '../core-data.js';
import { RIFF_NOTE, SONGS } from '../song-data.js';
import { V396_DEFS } from '../song-catalog.js';
import { artistKey, normalizeName, songKey } from '../playlist.js';
import { store } from '../store.js';
import { bindRunnerStrip, prepareRunnerForSong, runnerStripMarkup, setlistPlan } from '../setlist-runner.js';
import { chordGrid, detailTopbar, difficultyPips, esc, topbar } from '../ui.js';
import { CHORD_LIBRARY } from '../chord-library.js';
import { createChordPanelModal } from '../chord-panel.js';
import { defaultShapeIndex, shapeList } from '../chord-switch.js';
import { mountSongChordCheck, songChordCheckMarkup } from '../song-chord-check.js';
import { chordDiagram } from '../diagrams.js';
import { chartChordNames, chordIdForKnown, chordKnownInList, chordNameForKnown, createKnownChordsMatcher, looseChordName, readSavedKnownChordList } from '../known-chords-filter.js';
import { icon } from '../icons.js';
import { hasLaneForSong } from '../lane-engine.js';
import { bindSectionPractice } from '../section-timer.js';
import { bindSongToolkit, songToolkitMarkup } from '../song-toolkit.js';
import { bindSetlistPrint, bindSongPrint, songExportMarkup } from '../song-print.js';
import { bindSongNotes, getAllSongNotes, getSongHardSpots, getSongStatusCounts, songNotesMarkup, toggleSongHardSpot } from '../song-notes.js';
import { chordChangeTipsMarkup } from '../song-chord-tips.js';
import { chordHearControlsMarkup, bindChordHearControls, stopHearChord } from '../chord-preview.js';
import { mountSongHearChords } from '../song-hear-chords.js';
import { buildPracticeSections } from '../song-practice.js';
import { showToast } from '../toast.js';
import { getRecentSongHistory, recordRecentSong } from '../recent-songs.js';
import { EXPANSION101_DEFS } from '../song-expansion101-defs.js';
import { EXPANSION104_DEFS } from '../song-expansion104-defs.js';
import { EXPANSION105_DEFS } from '../song-expansion105-defs.js';
import { EXPANSION106_DEFS } from '../song-expansion106-defs.js';
import { EXPANSION107_DEFS } from '../song-expansion107-defs.js';
import { EXPANSION108_DEFS } from '../song-expansion108-defs.js';
import { EXPANSION109_DEFS } from '../song-expansion109-defs.js';
import { EXPANSION110_DEFS } from '../song-expansion110-defs.js';
import { EXPANSION111_DEFS } from '../song-expansion111-defs.js';
import { EXPANSION112_DEFS } from '../song-expansion112-defs.js';
import { EXPANSION113_DEFS } from '../song-expansion113-defs.js';
import { EXPANSION114_DEFS } from '../song-expansion114-defs.js';
import { EXPANSION115_DEFS } from '../song-expansion115-defs.js';
import { EXPANSION116_DEFS } from '../song-expansion116-defs.js';
import { EXPANSION117_DEFS } from '../song-expansion117-defs.js';
import { EXPANSION118_DEFS } from '../song-expansion118-defs.js';
import { EXPANSION119_DEFS } from '../song-expansion119-defs.js';
import { EXPANSION120_DEFS } from '../song-expansion120-defs.js';
import { EXPANSION121_DEFS } from '../song-expansion121-defs.js';
import { EXPANSION122_DEFS } from '../song-expansion122-defs.js';
import { EXPANSION123_DEFS } from '../song-expansion123-defs.js';
import { EXPANSION124_DEFS } from '../song-expansion124-defs.js';
import { EXPANSION125_DEFS } from '../song-expansion125-defs.js';
import { EXPANSION126_DEFS } from '../song-expansion126-defs.js';
import { EXPANSION127_DEFS } from '../song-expansion127-defs.js';
import { EXPANSION128_DEFS } from '../song-expansion128-defs.js';
import { EXPANSION129_DEFS } from '../song-expansion129-defs.js';
import { EXPANSION130_DEFS } from '../song-expansion130-defs.js';
import { EXPANSION131_DEFS } from '../song-expansion131-defs.js';
import { EXPANSION132_DEFS } from '../song-expansion132-defs.js';
import { EXPANSION133_DEFS } from '../song-expansion133-defs.js';
import { EXPANSION134_DEFS } from '../song-expansion134-defs.js';
import { EXPANSION135_DEFS } from '../song-expansion135-defs.js';
import { EXPANSION136_DEFS } from '../song-expansion136-defs.js';
import { EXPANSION137_DEFS } from '../song-expansion137-defs.js';
import { EXPANSION138_DEFS } from '../song-expansion138-defs.js';
import { EXPANSION139_DEFS } from '../song-expansion139-defs.js';
import { EXPANSION140_DEFS } from '../song-expansion140-defs.js';
import { EXPANSION141_DEFS } from '../song-expansion141-defs.js';
import { EXPANSION142_DEFS } from '../song-expansion142-defs.js';
import { EXPANSION143_DEFS } from '../song-expansion143-defs.js';
import { EXPANSION144_DEFS } from '../song-expansion144-defs.js';
import { EXPANSION191_DEFS } from '../song-expansion191-defs.js';
import { EXPANSION195_DEFS } from '../song-expansion195-defs.js';
import { EXPANSION196_DEFS } from '../song-expansion196-defs.js';
import { EXPANSION198_DEFS } from '../song-expansion198-defs.js';
import { EXPANSION199_DEFS } from '../song-expansion199-defs.js';
import { EXPANSION200_DEFS } from '../song-expansion200-defs.js';
import { EXPANSION201_DEFS } from '../song-expansion201-defs.js';
import { EXPANSION202_DEFS } from '../song-expansion202-defs.js';
import { EXPANSION225_DEFS } from '../song-expansion225-defs.js';
import { EXPANSION224_DEFS } from '../song-expansion224-defs.js';
import { EXPANSION223_DEFS } from '../song-expansion223-defs.js';
import { EXPANSION222_DEFS } from '../song-expansion222-defs.js';
import { EXPANSION221_DEFS } from '../song-expansion221-defs.js';
import { EXPANSION220_DEFS } from '../song-expansion220-defs.js';
import { EXPANSION219_DEFS } from '../song-expansion219-defs.js';
import { EXPANSION218_DEFS } from '../song-expansion218-defs.js';
import { EXPANSION217_DEFS } from '../song-expansion217-defs.js';
import { EXPANSION216_DEFS } from '../song-expansion216-defs.js';
import { EXPANSION215_DEFS } from '../song-expansion215-defs.js';
import { EXPANSION214_DEFS } from '../song-expansion214-defs.js';
import { EXPANSION213_DEFS } from '../song-expansion213-defs.js';
import { EXPANSION212_DEFS } from '../song-expansion212-defs.js';
import { EXPANSION211_DEFS } from '../song-expansion211-defs.js';
import { EXPANSION210_DEFS } from '../song-expansion210-defs.js';
import { EXPANSION209_DEFS } from '../song-expansion209-defs.js';
import { EXPANSION208_DEFS } from '../song-expansion208-defs.js';
import { EXPANSION207_DEFS } from '../song-expansion207-defs.js';
import { EXPANSION206_DEFS } from '../song-expansion206-defs.js';
import { EXPANSION205_DEFS } from '../song-expansion205-defs.js';
import { EXPANSION204_DEFS } from '../song-expansion204-defs.js';
import { EXPANSION203_DEFS } from '../song-expansion203-defs.js';
import { EXPANSION197_DEFS } from '../song-expansion197-defs.js';
import { EXPANSION194_DEFS } from '../song-expansion194-defs.js';
import { EXPANSION193_DEFS } from '../song-expansion193-defs.js';
import { EXPANSION192_DEFS } from '../song-expansion192-defs.js';
import { EXPANSION190_DEFS } from '../song-expansion190-defs.js';
import { EXPANSION189_DEFS } from '../song-expansion189-defs.js';
import { EXPANSION188_DEFS } from '../song-expansion188-defs.js';
import { EXPANSION187_DEFS } from '../song-expansion187-defs.js';
import { EXPANSION186_DEFS } from '../song-expansion186-defs.js';
import { EXPANSION185_DEFS } from '../song-expansion185-defs.js';
import { EXPANSION184_DEFS } from '../song-expansion184-defs.js';
import { EXPANSION183_DEFS } from '../song-expansion183-defs.js';
import { EXPANSION182_DEFS } from '../song-expansion182-defs.js';
import { EXPANSION181_DEFS } from '../song-expansion181-defs.js';
import { EXPANSION180_DEFS } from '../song-expansion180-defs.js';
import { EXPANSION179_DEFS } from '../song-expansion179-defs.js';
import { EXPANSION178_DEFS } from '../song-expansion178-defs.js';
import { EXPANSION177_DEFS } from '../song-expansion177-defs.js';
import { EXPANSION176_DEFS } from '../song-expansion176-defs.js';
import { EXPANSION175_DEFS } from '../song-expansion175-defs.js';
import { EXPANSION174_DEFS } from '../song-expansion174-defs.js';
import { EXPANSION173_DEFS } from '../song-expansion173-defs.js';
import { EXPANSION172_DEFS } from '../song-expansion172-defs.js';
import { EXPANSION171_DEFS } from '../song-expansion171-defs.js';
import { EXPANSION170_DEFS } from '../song-expansion170-defs.js';
import { EXPANSION169_DEFS } from '../song-expansion169-defs.js';
import { EXPANSION168_DEFS } from '../song-expansion168-defs.js';
import { EXPANSION167_DEFS } from '../song-expansion167-defs.js';
import { EXPANSION166_DEFS } from '../song-expansion166-defs.js';
import { EXPANSION165_DEFS } from '../song-expansion165-defs.js';
import { EXPANSION164_DEFS } from '../song-expansion164-defs.js';
import { EXPANSION163_DEFS } from '../song-expansion163-defs.js';
import { EXPANSION162_DEFS } from '../song-expansion162-defs.js';
import { EXPANSION161_DEFS } from '../song-expansion161-defs.js';
import { EXPANSION160_DEFS } from '../song-expansion160-defs.js';
import { EXPANSION159_DEFS } from '../song-expansion159-defs.js';
import { EXPANSION158_DEFS } from '../song-expansion158-defs.js';
import { EXPANSION157_DEFS } from '../song-expansion157-defs.js';
import { EXPANSION156_DEFS } from '../song-expansion156-defs.js';
import { EXPANSION155_DEFS } from '../song-expansion155-defs.js';
import { EXPANSION154_DEFS } from '../song-expansion154-defs.js';
import { EXPANSION153_DEFS } from '../song-expansion153-defs.js';
import { EXPANSION152_DEFS } from '../song-expansion152-defs.js';
import { EXPANSION151_DEFS } from '../song-expansion151-defs.js';
import { EXPANSION150_DEFS } from '../song-expansion150-defs.js';
import { EXPANSION149_DEFS } from '../song-expansion149-defs.js';
import { EXPANSION148_DEFS } from '../song-expansion148-defs.js';
import { EXPANSION147_DEFS } from '../song-expansion147-defs.js';
import { EXPANSION146_DEFS } from '../song-expansion146-defs.js';
import { EXPANSION145_DEFS } from '../song-expansion145-defs.js';
import { EXPANSION103_DEFS } from '../song-expansion103-defs.js';
import { EXPANSION102_DEFS } from '../song-expansion102-defs.js';
import { EXPANSION100_DEFS } from '../song-expansion100-defs.js';
import { EXPANSION99_DEFS } from '../song-expansion99-defs.js';
import { EXPANSION98_DEFS } from '../song-expansion98-defs.js';
import { EXPANSION97_DEFS } from '../song-expansion97-defs.js';
import { EXPANSION96_DEFS } from '../song-expansion96-defs.js';
import { EXPANSION95_DEFS } from '../song-expansion95-defs.js';
import { EXPANSION94_DEFS } from '../song-expansion94-defs.js';
import { EXPANSION93_DEFS } from '../song-expansion93-defs.js';
import { EXPANSION92_DEFS } from '../song-expansion92-defs.js';
import { EXPANSION91_DEFS } from '../song-expansion91-defs.js';
import { EXPANSION90_DEFS } from '../song-expansion90-defs.js';
import { EXPANSION89_DEFS } from '../song-expansion89-defs.js';
import { EXPANSION88_DEFS } from '../song-expansion88-defs.js';
import { EXPANSION87_DEFS } from '../song-expansion87-defs.js';
import { EXPANSION86_DEFS } from '../song-expansion86-defs.js';
import { EXPANSION85_DEFS } from '../song-expansion85-defs.js';
import { EXPANSION84_DEFS } from '../song-expansion84-defs.js';
import { EXPANSION83_DEFS } from '../song-expansion83-defs.js';
import { EXPANSION82_DEFS } from '../song-expansion82-defs.js';
import { EXPANSION81_DEFS } from '../song-expansion81-defs.js';
import { EXPANSION80_DEFS } from '../song-expansion80-defs.js';
import { EXPANSION79_DEFS } from '../song-expansion79-defs.js';
import { EXPANSION78_DEFS } from '../song-expansion78-defs.js';
import { EXPANSION77_DEFS } from '../song-expansion77-defs.js';
import { EXPANSION76_DEFS } from '../song-expansion76-defs.js';
import { EXPANSION75_DEFS } from '../song-expansion75-defs.js';
import {
  capoFinderFor,
  capoForOriginalShapes,
  chordFingeringCost,
  difficultyInfo,
  isStandardTuning,
  keyInfo,
  normalizeChordName,
  simpleKeyLabel,
  songChordNames,
  transposedChordForSong,
  transposedChordsForSong,
  transposedEasyChordsForSong,
  transposedEasyNames,
  transposeChordName,
  transposeWords
} from '../song-tools.js';

// Left-handed mode flips the tab lines so the thick low string is on top.
function mirrorTab(tab) {
  return String(tab)
    .split('\n\n')
    .map((system) => system.split('\n').reverse().join('\n'))
    .join('\n\n');
}

// Swap "Top line = ..." and "Bottom line = ..." in legends that name the lines.
function mirrorLegend(legend) {
  const top = legend.match(/Top line = [^.]+\./);
  const bottom = legend.match(/Bottom line = [^.]+\./);
  if (!top || !bottom) return legend;
  const flippedTop = bottom[0].replace(/^Bottom line/, 'Top line');
  const flippedBottom = top[0].replace(/^Top line/, 'Bottom line');
  return legend
    .replace(top[0], '__TOP_LINE__')
    .replace(bottom[0], '__BOTTOM_LINE__')
    .replace('__TOP_LINE__', flippedTop)
    .replace('__BOTTOM_LINE__', flippedBottom);
}

const SONG_SORT_OPTIONS = [
  { value: 'az', label: 'A to Z' },
  { value: 'newest', label: 'Newest first' },
  { value: 'fewest', label: 'Fewest chords first' },
  { value: 'tempo', label: 'Slowest tempo first' }
];
const SONG_SORT_VALUES = new Set(SONG_SORT_OPTIONS.map((option) => option.value));

function normalizeSongSort(value) {
  return SONG_SORT_VALUES.has(value) ? value : 'az';
}

function songSortLabel(value) {
  const mode = normalizeSongSort(value);
  return (SONG_SORT_OPTIONS.find((option) => option.value === mode) || SONG_SORT_OPTIONS[0]).label;
}

const BROWSER = {
  view: 'all',
  query: '',
  bandQuery: '',
  bandPlay: false,
  sort: 'az',
  filters: { artist: '', difficulty: '', tuning: '', key: '', chordLimit: '', status: '', learned: false, favourite: false, new: false, known: false, recent: false, chord: '' }
};

// Recently added: the newest songs from the latest song-expansion files, newest first.
// Add each new expansion at the front. Inside a file, later rows were added later.
const RECENT_ADDED_FILES = [
  EXPANSION225_DEFS,
  EXPANSION224_DEFS,
  EXPANSION223_DEFS,
  EXPANSION222_DEFS,
  EXPANSION221_DEFS,
  EXPANSION220_DEFS,
  EXPANSION219_DEFS,
  EXPANSION218_DEFS,
  EXPANSION217_DEFS,
  EXPANSION216_DEFS,
  EXPANSION215_DEFS,
  EXPANSION214_DEFS,
  EXPANSION213_DEFS,
  EXPANSION212_DEFS,
  EXPANSION211_DEFS,
  EXPANSION210_DEFS,
  EXPANSION209_DEFS,
  EXPANSION208_DEFS,
  EXPANSION207_DEFS,
  EXPANSION206_DEFS,
  EXPANSION205_DEFS,
  EXPANSION204_DEFS,
  EXPANSION203_DEFS,
  EXPANSION202_DEFS,
  EXPANSION201_DEFS,
  EXPANSION200_DEFS,
  EXPANSION199_DEFS,
  EXPANSION198_DEFS,
  EXPANSION197_DEFS,
  EXPANSION196_DEFS,
  EXPANSION195_DEFS,
  EXPANSION194_DEFS,
  EXPANSION193_DEFS,
  EXPANSION192_DEFS,
  EXPANSION191_DEFS,
  EXPANSION190_DEFS,
  EXPANSION189_DEFS,
  EXPANSION188_DEFS,
  EXPANSION187_DEFS,
  EXPANSION186_DEFS,
  EXPANSION185_DEFS,
  EXPANSION184_DEFS,
  EXPANSION183_DEFS,
  EXPANSION182_DEFS,
  EXPANSION181_DEFS,
  EXPANSION180_DEFS,
  EXPANSION179_DEFS,
  EXPANSION178_DEFS,
  EXPANSION177_DEFS,
  EXPANSION176_DEFS,
  EXPANSION175_DEFS,
  EXPANSION174_DEFS,
  EXPANSION173_DEFS,
  EXPANSION172_DEFS,
  EXPANSION171_DEFS,
  EXPANSION170_DEFS,
  EXPANSION169_DEFS,
  EXPANSION168_DEFS,
  EXPANSION167_DEFS,
  EXPANSION166_DEFS,
  EXPANSION165_DEFS,
  EXPANSION164_DEFS,
  EXPANSION163_DEFS,
  EXPANSION162_DEFS,
  EXPANSION161_DEFS,
  EXPANSION160_DEFS,
  EXPANSION159_DEFS,
  EXPANSION158_DEFS,
  V396_DEFS,
  EXPANSION157_DEFS,
  EXPANSION156_DEFS,
  EXPANSION155_DEFS,
  EXPANSION154_DEFS,
  EXPANSION153_DEFS,
  EXPANSION152_DEFS,
  EXPANSION151_DEFS,
  EXPANSION150_DEFS,
  EXPANSION149_DEFS,
  EXPANSION148_DEFS,
  EXPANSION147_DEFS,
  EXPANSION146_DEFS,
  EXPANSION145_DEFS,
  EXPANSION144_DEFS,
  EXPANSION143_DEFS,
  EXPANSION142_DEFS,
  EXPANSION141_DEFS,
  EXPANSION140_DEFS,
  EXPANSION139_DEFS,
  EXPANSION138_DEFS,
  EXPANSION137_DEFS,
  EXPANSION136_DEFS,
  EXPANSION135_DEFS,
  EXPANSION134_DEFS,
  EXPANSION133_DEFS,
  EXPANSION132_DEFS,
  EXPANSION131_DEFS,
  EXPANSION130_DEFS,
  EXPANSION129_DEFS,
  EXPANSION128_DEFS,
  EXPANSION127_DEFS,
  EXPANSION126_DEFS,
  EXPANSION125_DEFS,
  EXPANSION124_DEFS,
  EXPANSION123_DEFS,
  EXPANSION122_DEFS,
  EXPANSION121_DEFS,
  EXPANSION120_DEFS,
  EXPANSION119_DEFS,
  EXPANSION118_DEFS,
  EXPANSION117_DEFS,
  EXPANSION116_DEFS,
  EXPANSION115_DEFS,
  EXPANSION114_DEFS,
  EXPANSION113_DEFS,
  EXPANSION112_DEFS,
  EXPANSION111_DEFS,
  EXPANSION110_DEFS,
  EXPANSION109_DEFS,
  EXPANSION108_DEFS,
  EXPANSION107_DEFS,
  EXPANSION106_DEFS,
  EXPANSION105_DEFS,
  EXPANSION104_DEFS,
  EXPANSION103_DEFS,
  EXPANSION102_DEFS,
  EXPANSION101_DEFS,
  EXPANSION100_DEFS,
  EXPANSION99_DEFS,
  EXPANSION98_DEFS,
  EXPANSION97_DEFS,
  EXPANSION96_DEFS,
  EXPANSION95_DEFS,
  EXPANSION94_DEFS,
  EXPANSION93_DEFS,
  EXPANSION92_DEFS,
  EXPANSION91_DEFS,
  EXPANSION90_DEFS,
  EXPANSION89_DEFS,
  EXPANSION88_DEFS,
  EXPANSION87_DEFS,
  EXPANSION86_DEFS,
  EXPANSION85_DEFS,
  EXPANSION84_DEFS,
  EXPANSION83_DEFS,
  EXPANSION82_DEFS,
  EXPANSION81_DEFS,
  EXPANSION80_DEFS,
  EXPANSION79_DEFS,
  EXPANSION78_DEFS,
  EXPANSION77_DEFS,
  EXPANSION76_DEFS,
  EXPANSION75_DEFS
];
const RECENT_ADDED_LIMIT = 100;
const RECENT_ADDED_IDS = (() => {
  const ids = [];
  for (const defs of RECENT_ADDED_FILES) {
    for (let index = defs.length - 1; index >= 0 && ids.length < RECENT_ADDED_LIMIT; index -= 1) {
      ids.push(defs[index][0]);
    }
    if (ids.length >= RECENT_ADDED_LIMIT) break;
  }
  return ids;
})();
const RECENT_ADDED_RANK = new Map(RECENT_ADDED_IDS.map((id, index) => [id, index]));
const RECENT_SEARCH_KEY = 'loud.recentSearches.v1';
const RECENT_SEARCH_LIMIT = 5;

function normalizeRecentSearches(value) {
  if (!Array.isArray(value)) return [];
  const list = [];
  const seen = new Set();
  value.forEach((item) => {
    if (typeof item !== 'string') return;
    const query = item.trim();
    if (!query) return;
    const folded = query.toLowerCase();
    if (seen.has(folded)) return;
    seen.add(folded);
    list.push(query);
  });
  return list.slice(0, RECENT_SEARCH_LIMIT);
}

function readRecentSearches() {
  try {
    const raw = localStorage.getItem(RECENT_SEARCH_KEY);
    if (!raw) return [];
    return normalizeRecentSearches(JSON.parse(raw));
  } catch {
    return [];
  }
}

function saveRecentSearches(list) {
  const clean = normalizeRecentSearches(list);
  try {
    localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(clean));
  } catch {
    // Storage can be blocked in private mode. Keep the in-memory list usable.
  }
  return clean;
}

function recordRecentSearch(raw) {
  const query = String(raw || '').trim();
  const current = readRecentSearches();
  if (!query) return current;
  const folded = query.toLowerCase();
  return saveRecentSearches([query, ...current.filter((item) => item.toLowerCase() !== folded)]);
}

function clearRecentSearches() {
  return saveRecentSearches([]);
}

const MAX_KEY_STEPS = 7;
const BAND_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const CHART_BY_KEY = new Map();
const SONG_BY_ID = new Map();
SONGS.forEach((song) => {
  CHART_BY_KEY.set(songKey(song.artist, song.title), song);
  SONG_BY_ID.set(song.id, song);
});
const LIB_BY_NAME = new Map(CHORD_LIBRARY.map((chord) => [chord.name, chord]));
const LIB_BY_ID = new Map(CHORD_LIBRARY.map((chord) => [chord.id, chord]));
const CHORD_ROOT_ALIASES = { 'D#': 'Eb', 'G#': 'Ab', 'Db': 'C#', 'Gb': 'F#', 'A#': 'Bb' };
const EASY_STRETCH_LIMIT = 2;

function songUsesStandardTuning(song) {
  const name = String((song && song.tuning && song.tuning.name) || '').trim().toLowerCase();
  return !name || name === 'standard';
}

function libraryChordForEasy(name) {
  const raw = String(name || '').trim();
  if (!raw) return null;
  const exact = LIB_BY_NAME.get(raw);
  if (exact) return exact;
  if (raw.includes('/')) return null;
  const match = raw.match(/^([A-G][#b]?)(.*)$/);
  if (!match) return null;
  const alias = CHORD_ROOT_ALIASES[match[1]];
  if (!alias) return null;
  return LIB_BY_NAME.get(`${alias}${match[2]}`) || null;
}

function libraryEasyShapeForName(name) {
  const lib = libraryChordForEasy(name);
  if (!lib || !Array.isArray(lib.shapes)) return null;
  const shape = lib.shapes.find((item) => item && item.isEasy) || null;
  if (!shape) return null;
  const source = shape.diagram && Array.isArray(shape.diagram.frets) ? shape.diagram : shape;
  if (!source || !Array.isArray(source.frets)) return null;
  return {
    ...source,
    name: lib.name,
    fingers: Array.isArray(source.fingers) ? source.fingers.slice() : (Array.isArray(shape.fingers) ? shape.fingers.slice() : []),
    barre: source.barre || shape.barre || null,
    startFret: source.startFret || shape.startFret,
    variant: 'Easy'
  };
}

function savedShapeFretsFor(name) {
  const raw = String(store.getChordShape(name) || '').trim();
  if (!raw) return null;
  const tail = raw.slice(raw.lastIndexOf(':') + 1);
  const frets = tail.split(',').map((part) => Number(part));
  if (frets.length !== 6 || !frets.every((fret) => Number.isInteger(fret) && fret >= -1 && fret <= 24)) return null;
  return frets;
}

function rawChartChordFor(song, name) {
  const rawList = Array.isArray(song && song.chords) ? song.chords : [];
  return rawList.find((chord) => chord && chord.name === name) || resolveChord(name) || null;
}

function currentChartShapeFor(song, name) {
  const raw = rawChartChordFor(song, name);
  if (!raw) return { raw: null, shape: null };
  const source = raw.diagram && Array.isArray(raw.diagram.frets) ? raw.diagram : raw;
  if (!source || !Array.isArray(source.frets)) return { raw, shape: null };
  const savedFrets = savedShapeFretsFor(name);
  if (savedFrets) {
    const lib = libraryChordForEasy(name);
    const savedShape = lib && Array.isArray(lib.shapes)
      ? lib.shapes.find((shape) => Array.isArray(shape.frets) && shape.frets.join(',') === savedFrets.join(','))
      : null;
    return {
      raw,
      shape: {
        frets: savedFrets,
        barre: savedShape ? (savedShape.barre || null) : (source.barre || null),
        fingers: savedShape && Array.isArray(savedShape.fingers) ? savedShape.fingers.slice() : (source.fingers || []),
        name
      }
    };
  }
  return {
    raw,
    shape: {
      frets: source.frets.slice(),
      barre: source.barre || null,
      fingers: Array.isArray(source.fingers) ? source.fingers.slice() : [],
      name
    }
  };
}

function chartShapeNeedsEasy(shape, raw) {
  if (!shape || !Array.isArray(shape.frets) || !shape.frets.length) return false;
  const group = raw && raw.group;
  if (group === 'power' || /5$/.test(String((raw && raw.name) || ''))) return false;
  if (shape.barre) return true;
  const fretted = shape.frets.filter((fret) => Number.isInteger(fret) && fret > 0);
  if (fretted.length >= 2) {
    const min = Math.min(...fretted);
    const max = Math.max(...fretted);
    if (max - min > EASY_STRETCH_LIMIT) return true;
  }
  return false;
}

function buildEasyVersionPlan(song) {
  const plan = new Map();
  if (!song) return plan;
  const standard = songUsesStandardTuning(song);
  const seen = new Set();
  const addPlan = (name) => {
    if (!name || seen.has(name)) return;
    seen.add(name);
    const { raw, shape } = currentChartShapeFor(song, name);
    if (!raw || !shape) return;
    if (raw.tuning && raw.tuningLabel) return;
    if (!chartShapeNeedsEasy(shape, raw)) return;
    const easyShape = standard ? libraryEasyShapeForName(name) : null;
    if (!easyShape) {
      plan.set(name, { status: 'none', name });
      return;
    }
    if (Array.isArray(easyShape.frets) && easyShape.frets.length === shape.frets.length
      && easyShape.frets.every((fret, index) => fret === shape.frets[index]) && !shape.barre) {
      return;
    }
    plan.set(name, { status: 'changed', name, shape: easyShape });
  };
  songChartChordNames(song).forEach(addPlan);
  if (Array.isArray(song.chords)) song.chords.forEach((chord) => addPlan(chord && chord.name));
  return plan;
}

function easyChangedCountFor(plan) {
  let count = 0;
  if (plan && typeof plan.values === 'function') {
    for (const item of plan.values()) if (item && item.status === 'changed') count += 1;
  }
  return count;
}

function easyCountLine(count) {
  const n = Math.max(0, Math.round(Number(count) || 0));
  return `${n} ${n === 1 ? 'chord' : 'chords'} changed to easier shapes.`;
}

function chordForEasyDisplay(chord, plan) {
  if (!chord) return chord;
  const info = plan && plan.get(chord.name);
  if (!info || info.status !== 'changed' || !info.shape) return chord;
  const shape = info.shape;
  return {
    ...chord,
    id: `${chord.id || chord.name}:easy-swap`,
    name: chord.name,
    full: chord.full || chord.name,
    group: 'open',
    frets: shape.frets.slice(),
    fingers: Array.isArray(shape.fingers) ? shape.fingers.slice() : [],
    barre: shape.barre || null,
    startFret: shape.startFret,
    variant: 'Easy',
    easyShape: null,
    tip: 'Easy shape from the chord library.'
  };
}

function normalizeChordFilter(raw) {
  const value = String(raw || '').trim();
  if (!value) return '';
  const exact = LIB_BY_NAME.get(value) || LIB_BY_ID.get(value) || LIB_BY_NAME.get(chordNameForKnown(value));
  if (exact) return exact.name;
  const loose = looseChordName(value);
  if (!loose) return '';
  const match = CHORD_LIBRARY.find((chord) => looseChordName(chord.name) === loose);
  return match ? match.name : '';
}

// Map a chart chord name to its card on the Chords page. Exact names win.
// Enharmonic names (D#5) and slash chords (A/C#) fall back to the closest card.
function chordPageIdForName(name) {
  const raw = String(name || '').trim();
  if (!raw) return '';
  const exact = LIB_BY_NAME.get(raw);
  if (exact) return exact.id;
  const match = raw.match(/^([A-G][#b]?)(.*)$/);
  if (match && CHORD_ROOT_ALIASES[match[1]]) {
    const canonical = LIB_BY_NAME.get(`${CHORD_ROOT_ALIASES[match[1]]}${match[2]}`);
    if (canonical) return canonical.id;
  }
  return chordIdForKnown(looseChordName(raw));
}

// Distinct chord names in the main chart, in chart order.
function songChartChordNames(song) {
  const names = [];
  const seen = new Set();
  const add = (raw) => {
    const name = typeof raw === 'string' ? raw.trim() : (raw && raw.name ? String(raw.name).trim() : '');
    if (!name || seen.has(name)) return;
    seen.add(name);
    names.push(name);
  };
  if (Array.isArray(song.sections) && song.sections.length) {
    song.sections.forEach((section) => {
      (section.bars || []).forEach((bar) => (bar || []).forEach(add));
    });
  } else if (Array.isArray(song.progression) && song.progression.length) {
    song.progression.forEach((bar) => (bar || []).forEach(add));
  } else if (Array.isArray(song.chords)) {
    song.chords.forEach(add);
  }
  return names;
}

const CHORD_SUMMARY_VISIBLE_LIMIT = 8;

// One entry per different chart chord, in first-appearance order. Counts use
// the same expanded section repeats that the chord chart on the page shows.
function chartChordSummaryEntries(song, shapeFor = null) {
  const counts = new Map();
  const order = [];
  chordLinesFor(song).forEach((line) => {
    (line.chords || []).forEach((raw) => {
      const original = typeof raw === 'string' ? raw.trim() : (raw && raw.name ? String(raw.name).trim() : '');
      if (!original) return;
      const shaped = typeof shapeFor === 'function' ? shapeFor(original) : null;
      const name = String((shaped && shaped.name) || original).trim();
      if (!name) return;
      if (!counts.has(name)) {
        order.push(name);
        counts.set(name, { name, original, count: 0 });
      }
      counts.get(name).count += 1;
    });
  });
  return order.map((name) => counts.get(name));
}

function libraryChordForChartName(name) {
  const raw = String(name || '').trim();
  if (!raw) return null;
  const direct = LIB_BY_NAME.get(raw)
    || LIB_BY_NAME.get(normalizeChordName(raw))
    || libraryChordForEasy(raw);
  if (direct) return direct;
  if (!raw.includes('/')) return null;
  const base = raw.split('/')[0].trim();
  if (!base) return null;
  return LIB_BY_NAME.get(base)
    || LIB_BY_NAME.get(normalizeChordName(base))
    || libraryChordForEasy(base)
    || null;
}

function libraryShapeCountForChord(name) {
  const chord = libraryChordForChartName(name);
  return chord && Array.isArray(chord.shapes) ? chord.shapes.length : 0;
}

const SONG_CHORD_CHECK_LIMIT = 6;

// First-appearance chart chords for the song page mic check, up to 6.
// Uses the same saved-shape preference as the Chord check page.
function songChordCheckSteps(song) {
  const rawNames = songChartChordNames(song);
  const steps = [];
  for (const raw of rawNames) {
    const chord = libraryChordForChartName(raw);
    if (!chord) continue;
    const shapes = shapeList(chord);
    if (!shapes.length) continue;
    const savedShapeId = store.getChordShape(chord.name);
    const shapeIndex = defaultShapeIndex(chord, savedShapeId);
    const shape = shapes[shapeIndex] || shapes[0];
    steps.push({ name: raw, chord, shape, shapeIndex, savedShapeId });
    if (steps.length >= SONG_CHORD_CHECK_LIMIT) break;
  }
  return {
    steps,
    total: rawNames.length,
    limited: rawNames.length > SONG_CHORD_CHECK_LIMIT
  };
}

function chordSummaryRowMarkup(entry) {
  const shapeCount = libraryShapeCountForChord(entry.name);
  const countText = `${entry.count} ${entry.count === 1 ? 'time' : 'times'}`;
  const shapeText = shapeCount > 0
    ? `${shapeCount} ${shapeCount === 1 ? 'shape' : 'shapes'}`
    : 'No shape yet';
  const aria = `${entry.name}, ${countText} in the charts, ${shapeCount > 0 ? `${shapeText} in the library` : 'no shape yet'}. Tap to show shapes.`;
  return `<li class="chord-summary-item">
    <button type="button" class="chord-summary-row" data-chord-summary-open="${esc(entry.name)}" data-orig-chord="${esc(entry.original)}" data-chord-summary-count="${entry.count}" data-chord-summary-shapes="${shapeCount}" aria-label="${esc(aria)}">
      <span class="chord-summary-name">${esc(entry.name)}</span>
      <span class="chord-summary-meta">
        <span class="chord-summary-times">${esc(countText)}</span>
        <span class="chord-summary-shapes${shapeCount > 0 ? '' : ' is-missing'}">${esc(shapeText)}</span>
      </span>
    </button>
  </li>`;
}

function chordSummaryMarkup(song, chordCheckData = null) {
  const entries = chartChordSummaryEntries(song);
  if (!entries.length) return '';
  const otherTuning = !songUsesStandardTuning(song);
  const tuningNote = otherTuning
    ? `<p class="chord-summary-tuning" data-chord-summary-tuning>This song is in another tuning: <strong>${esc(song.tuning.name)}</strong> (${esc(song.tuning.notes)}).</p>`
    : '';
  const visible = entries.slice(0, CHORD_SUMMARY_VISIBLE_LIMIT).map(chordSummaryRowMarkup).join('');
  const toggle = entries.length > CHORD_SUMMARY_VISIBLE_LIMIT
    ? `<button type="button" class="btn btn-secondary chord-summary-toggle" data-chord-summary-toggle aria-expanded="false">Show all ${entries.length} chords</button>`
    : '';
  const checkBlock = songChordCheckMarkup(chordCheckData || songChordCheckSteps(song));
  return `
    <section class="sheet song-chord-summary" data-chord-summary data-chord-summary-expanded="false" aria-labelledby="chord-summary-title">
      <div class="chord-summary-head">
        <div>
          <p class="eyebrow">Chart summary</p>
          <h2 id="chord-summary-title">Chords in this song</h2>
        </div>
        <span class="chord-summary-total" data-chord-summary-total>${entries.length} ${entries.length === 1 ? 'chord' : 'chords'}</span>
      </div>
      ${tuningNote}
      <ol class="chord-summary-list" data-chord-summary-list>${visible}</ol>
      ${toggle}
      ${checkBlock}
    </section>`;
}

const CHORD_MATCHES_PAGE_SIZE = 10;
const CHORD_MATCH_CACHE = new Map();
let SONG_CHART_MATCH_GROUPS = null;

// Distinct chart chords for any library song, in first-appearance order.
// This reads the same chart sections, progression and chords as the song page.
function songChartMatchNames(song) {
  const names = [];
  const seen = new Set();
  const add = (raw) => {
    const name = typeof raw === 'string' ? raw.trim() : (raw && raw.name ? String(raw.name).trim() : '');
    if (!name || seen.has(name)) return;
    seen.add(name);
    names.push(name);
  };
  if (Array.isArray(song.sections) && song.sections.length) {
    song.sections.forEach((section) => {
      (section.bars || []).forEach((bar) => (bar || []).forEach(add));
    });
  } else if (Array.isArray(song.progression) && song.progression.length) {
    song.progression.forEach((bar) => (bar || []).forEach(add));
  } else if (Array.isArray(song.chords)) {
    song.chords.forEach(add);
  }
  return names;
}

// Group the library by exact chord set. There are only a few hundred groups,
// so each key change checks the groups instead of all 19,786 songs.
function songChartMatchGroups() {
  if (SONG_CHART_MATCH_GROUPS) return SONG_CHART_MATCH_GROUPS;
  const groups = new Map();
  for (const item of SONGS) {
    const chords = songChartMatchNames(item);
    if (!chords.length) continue;
    const key = chords.slice().sort().join('\u0001');
    let group = groups.get(key);
    if (!group) {
      group = { chords, chordCount: chords.length, songs: [] };
      groups.set(key, group);
    }
    group.songs.push(item);
  }
  SONG_CHART_MATCH_GROUPS = [...groups.values()];
  return SONG_CHART_MATCH_GROUPS;
}

function compareChordMatchRows(a, b) {
  return a.chordCount - b.chordCount
    || a.song.title.localeCompare(b.song.title, undefined, { sensitivity: 'base' })
    || a.song.artist.localeCompare(b.song.artist, undefined, { sensitivity: 'base' })
    || String(a.song.id).localeCompare(String(b.song.id));
}

// Other songs that use only the current chord set (0 extra), then songs that
// need exactly one extra chord. Memory only; the cache is cleared as needed.
function songsWithTheseChords(song, currentNames) {
  if (!song || !Array.isArray(currentNames) || !currentNames.length) return [];
  const own = new Set(currentNames);
  const cacheKey = `${song.id}|${currentNames.slice().sort().join('\u0001')}`;
  if (CHORD_MATCH_CACHE.has(cacheKey)) return CHORD_MATCH_CACHE.get(cacheKey);
  const exact = [];
  const close = [];
  for (const group of songChartMatchGroups()) {
    let extra = '';
    let extraCount = 0;
    for (const chord of group.chords) {
      if (own.has(chord)) continue;
      extraCount += 1;
      if (extraCount === 1) extra = chord;
      else break;
    }
    if (extraCount > 1) continue;
    const target = extraCount === 0 ? exact : close;
    for (const item of group.songs) {
      if (item.id === song.id) continue;
      target.push({
        song: item,
        chordCount: group.chordCount,
        needs: extraCount === 1 ? extra : ''
      });
    }
  }
  exact.sort(compareChordMatchRows);
  close.sort(compareChordMatchRows);
  const result = exact.concat(close);
  if (CHORD_MATCH_CACHE.size >= 24) CHORD_MATCH_CACHE.clear();
  CHORD_MATCH_CACHE.set(cacheKey, result);
  return result;
}

function songChordMatchRowMarkup(entry) {
  const song = entry.song;
  const needs = entry.needs || '';
  const href = `#/songs/${encodeURIComponent(song.id)}`;
  const needsMarkup = needs
    ? `<span class="song-chord-match-needs" data-song-chord-match-need="${esc(needs)}"><span class="song-chord-match-needs-label">Needs:</span> ${esc(needs)}</span>`
    : '';
  const aria = `${song.title} by ${song.artist}${needs ? `. Needs ${needs}` : ''}. Open song`;
  return `<li class="song-chord-match-item">
    <a class="song-chord-match-row" href="${href}" data-song-chord-match-row data-song-chord-match-id="${esc(song.id)}" data-song-chord-match-title="${esc(song.title)}" data-song-chord-match-artist="${esc(song.artist)}" data-song-chord-match-extra="${needs ? '1' : '0'}" data-song-chord-match-needs="${esc(needs)}" aria-label="${esc(aria)}">
      <span class="song-chord-match-copy">
        <span class="song-chord-match-title">${esc(song.title)}</span>
        <span class="song-chord-match-artist">${esc(song.artist)}</span>
      </span>
      ${needsMarkup}
      <span class="song-chord-match-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>
  </li>`;
}

function songsWithChordsMarkup(song) {
  const matches = songsWithTheseChords(song, chartChordSummaryEntries(song).map((entry) => entry.name));
  const shown = matches.slice(0, CHORD_MATCHES_PAGE_SIZE);
  const countText = `${matches.length} ${matches.length === 1 ? 'song' : 'songs'}`;
  const hasMore = matches.length > shown.length;
  return `
    <details class="sheet song-chord-matches" data-song-chord-matches data-song-chord-matches-total="${matches.length}" data-song-chord-matches-shown="${shown.length}" open aria-labelledby="song-chord-matches-title">
      <summary class="song-chord-matches-summary">
        <span class="song-chord-matches-head">
          <span class="eyebrow">Chord match</span>
          <span class="song-chord-matches-title" id="song-chord-matches-title">Songs with these chords</span>
        </span>
        <span class="song-chord-matches-chevron" aria-hidden="true">${icon('arrowRight')}</span>
      </summary>
      <div class="song-chord-matches-body">
        <p class="song-chord-matches-intro">
          <span>Songs you can play with these chords</span>
          <span class="song-chord-matches-count" data-song-chord-matches-count>${esc(countText)}</span>
        </p>
        <ol class="song-chord-matches-list" data-song-chord-matches-list${matches.length ? '' : ' hidden'}>${shown.map(songChordMatchRowMarkup).join('')}</ol>
        <p class="song-chord-matches-empty" data-song-chord-matches-empty${matches.length ? ' hidden' : ''}>No other song uses only these chords yet.</p>
        <button type="button" class="btn btn-secondary song-chord-matches-more" data-song-chord-matches-more${hasMore ? '' : ' hidden'}>Show more</button>
      </div>
    </details>`;
}

// Easiest chord to start on: lowest fingering cost, then fewest fingers.
function easiestChordForNames(names) {
  let easiest = '';
  let bestCost = Infinity;
  let bestFingers = Infinity;
  for (const name of names) {
    const cost = chordFingeringCost(name);
    const chord = resolveChord(name);
    const shape = chord ? (easyChordFor(chord) || chord) : null;
    const fingers = shape && Array.isArray(shape.fingers)
      ? shape.fingers.filter((finger) => Number(finger) > 0).length
      : 99;
    if (cost < bestCost || (cost === bestCost && fingers < bestFingers)) {
      bestCost = cost;
      bestFingers = fingers;
      easiest = name;
    }
  }
  return easiest;
}

// Chords in this song: one chip per distinct chart chord, with known ones checked.
// Reads the saved Chords I know list only. Missing or empty means none known.
function songKnownChordsMarkup(song, chartNames = null) {
  const names = chartNames && chartNames.length ? chartNames : songChartChordNames(song);
  if (!names.length) return '';
  const knownList = readSavedKnownChordList();
  const savedShapes = store.getChordShapes();
  const entries = names.map((name) => {
    const pageId = chordPageIdForName(name);
    const known = pageId ? chordKnownInList(pageId, knownList) : chordKnownInList(name, knownList);
    const lib = pageId ? LIB_BY_ID.get(pageId) : null;
    const hasShape = Boolean(savedShapes[name] || (lib && savedShapes[lib.name]));
    return { name, pageId, known, hasShape };
  });
  const total = entries.length;
  const knownCount = entries.filter((entry) => entry.known).length;
  const allKnown = knownCount === total;
  const easiest = knownCount === 0 ? easiestChordForNames(entries.map((entry) => entry.name)) : '';
  const countText = allKnown
    ? 'You know every chord in this song.'
    : knownCount === 0
      ? `You do not know any of these chords yet.${easiest ? ` Start with ${easiest}.` : ''}`
      : `You know ${knownCount} of ${total} ${total === 1 ? 'chord' : 'chords'} in this song.`;
  const chips = entries.map((entry) => {
    const href = entry.pageId
      ? `#/tools/chords/${encodeURIComponent(entry.pageId)}`
      : '#/tools/chords';
    const aria = `${entry.name}${entry.known ? ', known' : ''}${entry.hasShape ? ', your shape saved' : ''}. Open ${entry.name} chord`;
    const shapeMark = entry.hasShape
      ? `<span class="song-know-shape-dot" data-song-know-shape="${esc(entry.name)}" role="img" aria-label="Your shape saved" title="Your shape saved"></span>`
      : '';
    return `<a class="song-know-chip${entry.known ? ' is-known' : ''}" href="${href}" data-song-know-chord="${esc(entry.name)}" data-chord-page="${esc(entry.pageId)}"${entry.known ? ' data-known="true"' : ''} aria-label="${esc(aria)}">${entry.known ? `<span class="song-know-tick" aria-hidden="true">${icon('check')}</span>` : ''}<span>${esc(entry.name)}</span>${shapeMark}</a>`;
  }).join('');
  const unlearned = entries.filter((entry) => !entry.known);
  const unlearnedLine = unlearned.length
    ? `<p class="song-know-unlearned" data-song-know-unlearned data-song-know-unlearned-count="${unlearned.length}"><span class="song-know-unlearned-label">Chords in this song you have not learned yet:</span> ${unlearned.map((entry) => {
      const href = entry.pageId
        ? `#/tools/chords/${encodeURIComponent(entry.pageId)}`
        : '#/tools/chords';
      return `<a class="song-know-unlearned-link" href="${href}" data-song-know-unlearned-chord="${esc(entry.name)}" data-chord-page="${esc(entry.pageId)}" aria-label="Open ${esc(entry.name)} chord">${esc(entry.name)}</a>`;
    }).join('<span class="song-know-sep" aria-hidden="true">, </span>')}</p>`
    : '';
  return `
    <section class="song-know" data-song-know data-song-know-total="${total}" data-song-know-known="${knownCount}" aria-labelledby="song-know-count">
      <p class="eyebrow">Chords in this song</p>
      <p class="song-know-count" id="song-know-count" data-song-know-count${allKnown ? ' data-song-know-all-known' : ''}${knownCount === 0 ? ' data-song-know-none' : ''}>${esc(countText)}</p>
      <div class="song-know-chips">${chips}</div>
      ${unlearnedLine}
      ${knownCount === 0 ? '<p class="song-know-hint">Tap a chord to learn it.</p>' : ''}
    </section>`;
}

const KNOWN_MATCHER = createKnownChordsMatcher(SONGS);
let KNOWN_FILTER_STATE = { list: [], allowed: new Set(), ids: new Set() };

// Songs within reach: songs with one or two chart chords left to learn.
// Uses the same loose chord matching as the Songs I can play now filter.
const REACH_PAGE_SIZE = 10;
const REACH_SONG_CHORDS_CACHE = new WeakMap();

function reachSongChordList(song) {
  if (!song) return [];
  if (REACH_SONG_CHORDS_CACHE.has(song)) return REACH_SONG_CHORDS_CACHE.get(song);
  const out = [];
  const seen = new Set();
  const add = (raw) => {
    const name = typeof raw === 'string' ? raw.trim() : (raw && raw.name ? String(raw.name).trim() : '');
    if (!name) return;
    const key = looseChordName(name);
    if (!key || seen.has(key)) return;
    seen.add(key);
    out.push({ key, name });
  };
  if (Array.isArray(song.sections) && song.sections.length) {
    song.sections.forEach((section) => {
      (section.bars || []).forEach((bar) => (bar || []).forEach(add));
    });
  } else if (Array.isArray(song.progression) && song.progression.length) {
    song.progression.forEach((bar) => (bar || []).forEach(add));
  } else if (Array.isArray(song.chords)) {
    song.chords.forEach(add);
  }
  REACH_SONG_CHORDS_CACHE.set(song, out);
  return out;
}

function reachSongsFor(savedList) {
  if (!Array.isArray(savedList) || !savedList.length) return [];
  const allowed = KNOWN_MATCHER.prepare(savedList, { easy: false }).allowed;
  const entries = [];
  SONGS.forEach((song) => {
    if (!song || !song.id || !song.title) return;
    const chords = reachSongChordList(song);
    if (!chords.length) return;
    const missing = [];
    for (const chord of chords) {
      if (allowed.has(chord.key)) continue;
      missing.push(chord.name);
      if (missing.length > 2) break;
    }
    if (missing.length === 1 || missing.length === 2) entries.push({ song, missing });
  });
  entries.sort((a, b) => a.missing.length - b.missing.length
    || a.song.artist.localeCompare(b.song.artist)
    || a.song.title.localeCompare(b.song.title)
    || a.song.id.localeCompare(b.song.id));
  return entries;
}

function reachRowMarkup(entry) {
  const song = entry.song;
  const id = String(song.id);
  const href = `#/songs/${encodeURIComponent(id)}`;
  const missing = entry.missing.map((name) => `<button type="button" class="songs-reach-chord" data-reach-chord="${esc(name)}" aria-label="Open ${esc(name)} chord shapes">${esc(name)}</button>`).join('');
  return `<li class="songs-reach-row" data-songs-reach-row data-reach-song-id="${esc(id)}" data-reach-missing="${entry.missing.length}">
    <a class="songs-reach-song-link" href="${href}" data-reach-song-link="${esc(id)}">
      <span class="songs-reach-song-title">${esc(song.title)}</span>
      <span class="songs-reach-song-artist">${esc(song.artist)}</span>
    </a>
    <p class="songs-reach-needs"><span class="songs-reach-needs-label">You need:</span> ${missing}</p>
  </li>`;
}

function bucketFor(song) {
  if (song.difficulty.bucket) return song.difficulty.bucket;
  const level = song.difficulty.level;
  return level <= 2 ? 'Easy' : level === 3 ? 'Medium' : 'Hard';
}

function chartChords(song) {
  const list = Array.isArray(song && song.chords) ? song.chords : [];
  return [...new Set(list.map((chord) => chord.name))];
}

// Count the distinct chords in the chart itself. The shared loose chord name
// ignores repeats, section labels, capo spellings, slash basses, extensions
// and enharmonic variants such as Db and C#.
const CHART_CHORD_COUNT_CACHE = new WeakMap();
function chartChordCount(song) {
  if (!song) return Number.MAX_SAFE_INTEGER;
  if (!CHART_CHORD_COUNT_CACHE.has(song)) {
    CHART_CHORD_COUNT_CACHE.set(song, chartChordNames(song).length);
  }
  return CHART_CHORD_COUNT_CACHE.get(song);
}

function formatDuration(seconds) {
  const total = Math.max(0, Math.round(Number(seconds) || 0));
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

function pairKey(artist, title) {
  return songKey(artist, title);
}

function allSongEntries() {
  return SONGS.map((song) => ({
    key: songKey(song.artist, song.title),
    title: song.title,
    artist: song.artist,
    chart: song
  }));
}

function bandSortKey(name) {
  return artistKey(name);
}

function bandLetterFor(name) {
  const first = bandSortKey(name).charAt(0).toUpperCase();
  return first >= 'A' && first <= 'Z' ? first : '';
}

function bandGroups(entries) {
  const map = new Map();
  for (const entry of entries) {
    const key = artistKey(entry.artist);
    if (!map.has(key)) {
      map.set(key, { key, name: entry.chart ? entry.chart.artist : entry.artist, entries: [] });
    }
    const group = map.get(key);
    if (entry.chart) group.name = entry.chart.artist;
    group.entries.push(entry);
  }
  return [...map.values()].sort((a, b) => bandSortKey(a.name).localeCompare(bandSortKey(b.name)) || a.name.localeCompare(b.name));
}

let BAND_GROUPS_CACHE = null;
function allBandGroups() {
  if (!BAND_GROUPS_CACHE) BAND_GROUPS_CACHE = bandGroups(songEntries());
  return BAND_GROUPS_CACHE;
}

let TOTAL_BAND_COUNT = null;
function totalBandCount() {
  if (TOTAL_BAND_COUNT == null) {
    const seen = new Set();
    for (const entry of songEntries()) {
      seen.add(artistKey(entry.chart ? entry.chart.artist : entry.artist));
    }
    TOTAL_BAND_COUNT = seen.size;
  }
  return TOTAL_BAND_COUNT;
}

function searchText(entry) {
  return normalizeName([
    entry.title,
    entry.artist,
    entry.chart ? entry.chart.title : '',
    entry.chart ? entry.chart.artist : ''
  ].join(' '));
}

function matchesQuery(entry, query) {
  const words = normalizeName(query).split(' ').filter(Boolean);
  if (!words.length) return true;
  const haystack = searchText(entry);
  return words.every((word) => haystack.includes(word));
}

// Close matches for fast typing. Exact matches stay first and use the old code above.
const CLOSE_MATCH_LIMIT = 20;
const CLOSE_MATCH_MIN_LETTERS = 4;
const CLOSE_SONG_CACHE = new Map();
const CLOSE_SONG_PROFILE_CACHE = new WeakMap();
const CLOSE_BAND_PROFILE_CACHE = new Map();

function fuzzyLetterLimit(length) {
  if (length >= 8) return 2;
  if (length >= 5) return 1;
  return 0;
}

// Bounded edit distance with one adjacent-letter swap counted as one edit.
// Returns cutoff + 1 when the distance is too large.
function editDistance(a, b, cutoff) {
  if (a === b) return 0;
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > cutoff) return cutoff + 1;
  if (cutoff === 0) return 1;
  let prev2 = new Array(lb + 1).fill(0);
  let prev = new Array(lb + 1);
  let curr = new Array(lb + 1);
  for (let j = 0; j <= lb; j += 1) prev[j] = j;
  for (let i = 1; i <= la; i += 1) {
    curr[0] = i;
    const ca = a.charCodeAt(i - 1);
    for (let j = 1; j <= lb; j += 1) {
      const cb = b.charCodeAt(j - 1);
      const cost = ca === cb ? 0 : 1;
      let value = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && ca === b.charCodeAt(j - 2) && a.charCodeAt(i - 2) === cb) {
        const swap = prev2[j - 2] + 1;
        if (swap < value) value = swap;
      }
      curr[j] = value;
    }
    const swap = prev2;
    prev2 = prev;
    prev = curr;
    curr = swap;
  }
  return prev[lb] <= cutoff ? prev[lb] : cutoff + 1;
}

// Fuzzy text keeps apostrophes and hyphens joined, so dont finds Don't.
function fuzzyNormalize(value) {
  return String(value || '')
    .replace(/Æ/g, 'AE')
    .replace(/æ/g, 'ae')
    .replace(/Ø/g, 'O')
    .replace(/ø/g, 'o')
    .replace(/&/g, ' and ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’`\-‐‑‒–—]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function fuzzyQueryParts(query) {
  const words = fuzzyNormalize(query).split(' ').filter(Boolean);
  const compact = words.join('');
  return { words, compact, enabled: compact.length >= CLOSE_MATCH_MIN_LETTERS };
}

function fuzzyProfileFor(fields) {
  const tokens = new Set();
  const compacts = new Set();
  fields.forEach((value) => {
    const norm = fuzzyNormalize(value);
    if (!norm) return;
    norm.split(' ').forEach((word) => { if (word) tokens.add(word); });
    compacts.add(norm.replace(/ /g, ''));
  });
  return { tokens: [...tokens], compacts: [...compacts] };
}

function songFuzzyProfile(entry) {
  let profile = CLOSE_SONG_PROFILE_CACHE.get(entry);
  if (!profile) {
    profile = fuzzyProfileFor([entry.title, entry.artist]);
    CLOSE_SONG_PROFILE_CACHE.set(entry, profile);
  }
  return profile;
}

function bandFuzzyProfile(name) {
  const norm = normalizeName(name);
  let profile = CLOSE_BAND_PROFILE_CACHE.get(norm);
  if (!profile) {
    profile = fuzzyProfileFor([name]);
    CLOSE_BAND_PROFILE_CACHE.set(norm, profile);
  }
  return profile;
}

// One wrong, missing or extra letter for words of 5+ letters; two for 8+.
// Spaces and punctuation do not count, so AC/DC matches acdc.
function fuzzyMatchScore(profile, parts) {
  if (!parts.enabled) return -1;
  let best = Infinity;
  const wholeLimit = fuzzyLetterLimit(parts.compact.length);
  for (const compact of profile.compacts) {
    if (Math.abs(compact.length - parts.compact.length) > wholeLimit) continue;
    const dist = editDistance(parts.compact, compact, wholeLimit);
    if (dist <= wholeLimit && dist < best) best = dist;
  }
  let total = 0;
  let all = true;
  for (const word of parts.words) {
    const limit = fuzzyLetterLimit(word.length);
    let wordBest = Infinity;
    for (const token of profile.tokens) {
      if (Math.abs(token.length - word.length) > limit) continue;
      const dist = editDistance(word, token, limit);
      if (dist <= limit && dist < wordBest) {
        wordBest = dist;
        if (dist === 0) break;
      }
    }
    if (wordBest > 0) {
      for (const compact of profile.compacts) {
        if (Math.abs(compact.length - word.length) > limit) continue;
        const dist = editDistance(word, compact, limit);
        if (dist <= limit && dist < wordBest) {
          wordBest = dist;
          if (dist === 0) break;
        }
      }
    }
    if (wordBest === Infinity) {
      all = false;
      break;
    }
    total += wordBest;
  }
  if (all && total < best) best = total;
  return Number.isFinite(best) ? best : -1;
}

function closeSongMatches(query) {
  const cacheKey = fuzzyNormalize(query);
  if (CLOSE_SONG_CACHE.has(cacheKey)) return CLOSE_SONG_CACHE.get(cacheKey);
  const parts = fuzzyQueryParts(query);
  if (!parts.enabled) return [];
  const results = [];
  for (const entry of songEntries()) {
    const score = fuzzyMatchScore(songFuzzyProfile(entry), parts);
    if (score >= 0) results.push({ entry, score });
  }
  results.sort((a, b) => a.score - b.score
    || a.entry.artist.localeCompare(b.entry.artist)
    || a.entry.title.localeCompare(b.entry.title));
  if (CLOSE_SONG_CACHE.size >= 12) CLOSE_SONG_CACHE.clear();
  CLOSE_SONG_CACHE.set(cacheKey, results);
  return results;
}

function closeMatchesHeadingHTML(count, kind) {
  const noun = kind === 'bands' ? (count === 1 ? 'band' : 'bands') : (count === 1 ? 'song' : 'songs');
  return `
    <div class="song-close-head" data-close-matches-heading data-close-match-count="${count}">
      <h2 class="song-close-heading">Close matches</h2>
      <span class="song-close-note">${count} ${noun} shown</span>
    </div>`;
}

function emptyFilters() {
  return { artist: '', difficulty: '', tuning: '', key: '', chordLimit: '', status: '', learned: false, favourite: false, new: false, known: false, recent: false, chord: '' };
}

const STATUS_FILTERS = new Set(['learning', 'almost', 'got-it']);

export function prepareSongsStatusFilter(status) {
  BROWSER.view = 'all';
  BROWSER.query = '';
  BROWSER.bandQuery = '';
  BROWSER.bandPlay = false;
  BROWSER.filters = { ...emptyFilters(), status: STATUS_FILTERS.has(status) ? status : '' };
}

export function prepareSongsSearch(query) {
  BROWSER.view = 'all';
  BROWSER.query = String(query || '').trim();
  BROWSER.bandQuery = '';
  BROWSER.bandPlay = false;
  BROWSER.filters = emptyFilters();
}

let ENTRY_CACHE = null;
let NOTE_STATUS_BY_ID = null;
function songEntries() {
  if (!ENTRY_CACHE) ENTRY_CACHE = allSongEntries();
  return ENTRY_CACHE;
}

function refreshNoteStatusCache() {
  const all = getAllSongNotes();
  NOTE_STATUS_BY_ID = new Map(Object.entries(all).map(([id, entry]) => [id, entry.status || '']));
}

function markIdForEntry(entry) {
  return entry.chart ? entry.chart.id : entry.key;
}

function isFavouriteEntry(entry) {
  return store.isSongMarked(markIdForEntry(entry), 'favourite');
}

function isLearnedEntry(entry) {
  return store.isSongMarked(markIdForEntry(entry), 'learned');
}

function isStatusEntry(entry, status) {
  if (!entry.chart || !status) return false;
  if (!NOTE_STATUS_BY_ID) refreshNoteStatusCache();
  return NOTE_STATUS_BY_ID.get(entry.chart.id) === status;
}

function hasActiveFilters() {
  const filter = BROWSER.filters;
  return Boolean(filter.artist || filter.difficulty || filter.tuning || filter.key || filter.chordLimit || filter.status || filter.learned || filter.favourite || filter.new || filter.known || filter.recent || filter.chord);
}

function filterStateActive() {
  return Boolean(BROWSER.query.trim()) || hasActiveFilters();
}

function activeFilterCount() {
  const filter = BROWSER.filters;
  let count = BROWSER.query.trim() ? 1 : 0;
  ['artist', 'difficulty', 'tuning', 'key'].forEach((key) => { if (filter[key]) count += 1; });
  if (filter.status) count += 1;
  ['learned', 'favourite', 'new', 'known', 'recent'].forEach((key) => { if (filter[key]) count += 1; });
  if (filter.chordLimit) count += 1;
  if (filter.chord) count += 1;
  return count;
}

// Read only the chords marked as known in loud.knownChords.v1. No saved list
// means no playable matches, never the starter chords.
function prepareKnownFilter() {
  const savedList = readSavedKnownChordList();
  if (!savedList.length) {
    KNOWN_FILTER_STATE = { list: [], allowed: new Set(), ids: new Set() };
    return KNOWN_FILTER_STATE;
  }
  KNOWN_FILTER_STATE = KNOWN_MATCHER.prepare(savedList, { easy: false });
  return KNOWN_FILTER_STATE;
}

// Match count for the Songs I can play now chip with the current search and
// other filters. Sorting does not change the count. Reads no new storage.
function currentKnownMatchCount() {
  const savedList = readSavedKnownChordList();
  if (!savedList.length) return 0;
  const ids = KNOWN_MATCHER.prepare(savedList, { easy: false }).ids;
  const withoutKnown = { ...BROWSER.filters, known: false };
  return songEntries().filter((entry) => entry.chart
    && ids.has(entry.chart.id)
    && matchesQuery(entry, BROWSER.query)
    && matchesFilters(entry, withoutKnown)).length;
}

function matchesFilters(entry, filter) {
  const chart = entry.chart;
  if (filter.artist) {
    const artist = chart ? chart.artist : entry.artist;
    if (artist !== filter.artist) return false;
  }
  if (filter.difficulty) {
    if (!chart || bucketFor(chart) !== filter.difficulty) return false;
  }
  if (filter.chordLimit) {
    const limit = Number(filter.chordLimit);
    if (!chart || !(limit > 0) || chartChordCount(chart) > limit) return false;
  }
  if (filter.tuning) {
    if (!chart) return false;
    const standard = chart.tuning.name === 'Standard';
    if (filter.tuning === 'standard' && !standard) return false;
    if (filter.tuning === 'other' && standard) return false;
  }
  if (filter.key) {
    if (!chart) return false;
    if (filter.key === '__none__') {
      if (chart.key) return false;
    } else if ((chart.key || '') !== filter.key) {
      return false;
    }
  }
  if (filter.status && !isStatusEntry(entry, filter.status)) return false;
  if (filter.learned && !isLearnedEntry(entry)) return false;
  if (filter.favourite && !isFavouriteEntry(entry)) return false;
  if (filter.new && !(chart && chart.isNew && !store.isSongOpened(chart.id))) return false;
  if (filter.recent && !(chart && RECENT_ADDED_RANK.has(chart.id))) return false;
  if (filter.known) {
    if (!chart) return false;
    if (!KNOWN_FILTER_STATE.ids.has(chart.id)) return false;
  }
  if (filter.chord) {
    if (!chart) return false;
    const key = looseChordName(filter.chord);
    if (!key || !chartChordNames(chart).includes(key)) return false;
  }
  return true;
}

function matchesEntry(entry) {
  return matchesQuery(entry, BROWSER.query) && matchesFilters(entry, BROWSER.filters);
}

function chordCountForSort(entry) {
  return entry.chart ? chartChordCount(entry.chart) : Number.MAX_SAFE_INTEGER;
}

function tempoForSort(entry) {
  const bpm = entry.chart ? Number(entry.chart.bpm) : NaN;
  return Number.isFinite(bpm) && bpm > 0 ? bpm : Number.MAX_SAFE_INTEGER;
}

function titleSortCompare(a, b) {
  return a.title.localeCompare(b.title) || a.artist.localeCompare(b.artist) || a.key.localeCompare(b.key);
}

// Sort modes from the Songs page control. Ties always fall back to title A to Z.
// Songs without a tempo go after every song that has one.
function sortedRows(rows) {
  const mode = normalizeSongSort(BROWSER.sort);
  if (mode === 'newest') {
    return rows.slice().sort((a, b) => {
      const aRank = a.chart ? RECENT_ADDED_RANK.get(a.chart.id) : undefined;
      const bRank = b.chart ? RECENT_ADDED_RANK.get(b.chart.id) : undefined;
      return (aRank ?? Number.MAX_SAFE_INTEGER) - (bRank ?? Number.MAX_SAFE_INTEGER) || titleSortCompare(a, b);
    });
  }
  if (mode === 'fewest') {
    return rows.slice().sort((a, b) => chordCountForSort(a) - chordCountForSort(b) || titleSortCompare(a, b));
  }
  if (mode === 'tempo') {
    return rows.slice().sort((a, b) => tempoForSort(a) - tempoForSort(b) || titleSortCompare(a, b));
  }
  return rows.slice().sort(titleSortCompare);
}

function recentlyAddedMatchCount() {
  const filter = BROWSER.filters;
  const withoutRecent = { ...filter, recent: false };
  return songEntries()
    .filter((entry) => entry.chart && RECENT_ADDED_RANK.has(entry.chart.id))
    .filter((entry) => matchesQuery(entry, BROWSER.query) && matchesFilters(entry, withoutRecent)).length;
}

let LAST_RANDOM_ID = '';
let LAST_RANDOM_BAND_KEY = '';

function pickRandomBand() {
  const groups = bandGroups(songEntries());
  let pool = groups;
  if (pool.length > 1 && LAST_RANDOM_BAND_KEY) {
    const withoutLast = pool.filter((group) => group.key !== LAST_RANDOM_BAND_KEY);
    if (withoutLast.length) pool = withoutLast;
  }
  const pick = pool[Math.floor(Math.random() * pool.length)];
  if (!pick) return;
  LAST_RANDOM_BAND_KEY = pick.key;
  window.location.hash = `#/bands/${encodeURIComponent(pick.key)}`;
}

function pickRandomSong() {
  let pool = songEntries().filter((entry) => entry.chart);
  if (!pool.length) return;
  if (pool.length > 1 && LAST_RANDOM_ID) {
    const withoutLast = pool.filter((entry) => entry.chart.id !== LAST_RANDOM_ID);
    if (withoutLast.length) pool = withoutLast;
  }
  const pick = pool[Math.floor(Math.random() * pool.length)];
  const song = pick.chart;
  LAST_RANDOM_ID = song.id;
  showToast(`Random song: ${song.title} by ${song.artist}`, 'ok', {
    actionLabel: 'Pick another',
    onAction: pickRandomSong,
    duration: 6000
  });
  window.location.hash = `#/songs/${encodeURIComponent(song.id)}`;
}

function artistValues() {
  return [...new Set(songEntries().map((entry) => (entry.chart ? entry.chart.artist : entry.artist)))].sort((a, b) => a.localeCompare(b));
}

function keyValues() {
  const values = new Set();
  songEntries().forEach((entry) => {
    if (entry.chart && entry.chart.key) values.add(entry.chart.key);
  });
  return [...values].sort((a, b) => simpleKeyLabel(a).localeCompare(simpleKeyLabel(b)));
}

function noMatchHTML(message = 'Try another song title or band, or tap Clear all filters.') {
  if (BROWSER.filters.known && !KNOWN_FILTER_STATE.list.length) {
    return `<div class="known-empty-line" data-known-empty data-known-empty-state="no-known-chords" role="status"><p>Mark chords as known in <a class="known-empty-link" href="#/tools/chords" data-known-review-link>Chord review</a> first.</p></div>`;
  }
  if (BROWSER.filters.known) {
    return `<div class="song-empty" data-known-empty><strong>No songs match your filters.</strong><p>No songs with these chords yet. Add more chords to your set or clear a filter.</p></div>`;
  }
  return `<div class="song-empty"><strong>No songs match your filters.</strong><p>${esc(message)}</p></div>`;
}

function knownFilterNoteHTML() {
  return `
    <div class="known-filter-note" data-known-filter-note hidden>
      <span class="known-filter-set">Your known chords: <strong data-known-chords></strong></span>
      <span class="known-filter-count" data-known-count></span>
      <a class="known-filter-change" href="#/songs-i-can-play" data-known-change>Change my chords</a>
    </div>`;
}

function favouriteButtonHTML(markId, title, on) {
  return `<button type="button" class="song-fav-btn${on ? ' is-on' : ''}" data-song-fav="${esc(markId)}" data-song-title="${esc(title)}" aria-pressed="${on ? 'true' : 'false'}" aria-label="${on ? 'Remove' : 'Add'} ${esc(title)} ${on ? 'from' : 'to'} favorites" title="${on ? 'Favorite saved' : 'Add to favorites'}">${icon('heart')}</button>`;
}

function entryRowHTML(entry, options = {}) {
  const chart = entry.chart;
  const markId = markIdForEntry(entry);
  const favourite = store.isSongMarked(markId, 'favourite');
  const learned = store.isSongMarked(markId, 'learned');
  const isNew = Boolean(chart && chart.isNew && !store.isSongOpened(chart.id));
  const artist = chart ? chart.artist : entry.artist;
  const title = chart ? chart.title : entry.title;
  if (!chart) {
    return `
      <div class="song-row-wrap" data-song-row="${esc(markId)}">
        <article class="song-row is-soon" data-song-key="${esc(entry.key)}" data-ready="false">
          <div class="song-row-main">
            <span class="song-row-artist">${esc(artist)}</span>
            <strong class="song-row-title">${esc(title)}</strong>
            <div class="song-row-meta">
              ${options.bandStats ? bandRowStatsHTML(null) : ''}
              <span class="song-soon">Coming soon</span>
              <span class="song-chip is-soon">Chords TBC</span>
            </div>
          </div>
        </article>
        ${favouriteButtonHTML(markId, title, favourite)}
      </div>`;
  }
  const diff = difficultyInfo(chart);
  const bucket = diff.label;
  const chords = chartChords(chart);
  const needsChords = chartChordNames(chart);
  const needsText = needsChords.length ? needsChords.join(' ') : 'No chords';
  const lengthLabel = chart.fullSong
    ? `Full song · ${chart.sectionCount} sections`
    : `Short chart · ${(chart.progression || []).length || 4} bars`;
  return `
    <div class="song-row-wrap" data-song-row="${esc(markId)}">
      <a class="song-row is-ready theme-${chart.theme}" href="#/songs/${esc(chart.id)}" data-song-key="${esc(entry.key)}" data-ready="true" data-chart-id="${esc(chart.id)}">
        <div class="song-row-main">
          <span class="song-row-artist">${esc(chart.artist)}</span>
          <strong class="song-row-title">${esc(chart.title)}</strong>
          <div class="song-row-meta">
            ${options.bandStats ? bandRowStatsHTML(chart) : ''}
            <span class="song-diff" data-diff="${bucket.toLowerCase()}" data-song-diff>${esc(diff.text)}</span>
            ${isNew ? '<span class="song-new-flag">New</span>' : ''}
            ${learned ? `<span class="song-mark-flag">${icon('check')} Learned</span>` : ''}
            <span class="song-length${chart.fullSong ? ' is-full' : ''}">${esc(lengthLabel)}</span>
            <span class="song-chips">${chords.map((name) => `<span class="song-chip">${esc(name)}</span>`).join('')}</span>
            <span class="song-ready">${icon('check')} Ready</span>
          </div>
          <p class="song-row-needs" data-song-row-needs="${esc(needsText)}"><strong>Needs:</strong> ${esc(needsText)}</p>
        </div>
        <span class="song-row-go" aria-hidden="true">${icon('arrowRight')}</span>
      </a>
      ${favouriteButtonHTML(markId, title, favourite)}
    </div>`;
}

function favouritesHTML() {
  const all = songEntries();
  const favourites = all.filter(isFavouriteEntry);
  const rows = favourites.filter((entry) => matchesEntry(entry));
  const ordered = sortedRows(rows);
  const ready = rows.filter((entry) => entry.chart).length;
  const active = filterStateActive();
  let html;
  if (BROWSER.filters.known && !KNOWN_FILTER_STATE.list.length) {
    html = noMatchHTML();
  } else if (!favourites.length) {
    html = `<div class="song-empty"><strong>No favorites yet.</strong><p>Tap the heart on any song to save it here. It stays on this phone and works offline.</p></div>`;
  } else if (!rows.length) {
    html = noMatchHTML('No favorite song matches these filters. Tap Clear all filters to see all favorites.');
  } else {
    html = ordered.map((entry) => entryRowHTML(entry)).join('');
  }
  const count = !favourites.length
    ? '0 favorites'
    : active
      ? `${rows.length} of ${favourites.length} favorite songs match · ${ready} ready`
      : `${favourites.length} favorites · ${favourites.filter((entry) => entry.chart).length} ready`;
  return { html, count, countLabel: 'Favorites', matchCount: rows.length };
}

const SONG_PAGE_SIZE = 50;
let ALL_SONGS_PAGE_STATE = null;

function songPageShowingText(shown, total) {
  return `Showing ${shown.toLocaleString('en-US')} of ${total.toLocaleString('en-US')}`;
}

function allSongsHTML(limit = SONG_PAGE_SIZE) {
  const all = songEntries();
  const rows = all.filter((entry) => matchesEntry(entry));
  const ready = rows.filter((entry) => entry.chart).length;
  const active = filterStateActive();
  const sorted = sortedRows(rows);
  const emptyCopy = BROWSER.filters.recent
    ? 'No recently added songs match these filters. Try a different search or filter, or tap Clear all filters.'
    : undefined;
  const exactIds = new Set(rows.map(markIdForEntry));
  const closeRows = closeSongMatches(BROWSER.query)
    .filter(({ entry }) => !exactIds.has(markIdForEntry(entry)) && matchesFilters(entry, BROWSER.filters))
    .slice(0, CLOSE_MATCH_LIMIT)
    .map(({ entry }) => entry);
  // Recently added keeps its full list. Other All songs results show 50 at a time.
  const paged = !BROWSER.filters.recent;
  const pageLimit = paged ? Math.min(Math.max(1, limit), sorted.length) : sorted.length;
  const visibleRows = paged ? sorted.slice(0, pageLimit) : sorted;
  ALL_SONGS_PAGE_STATE = paged ? { sorted, shown: visibleRows.length } : null;
  let html = visibleRows.map((entry) => entryRowHTML(entry)).join('');
  if (paged && sorted.length > 0) {
    const hasMore = visibleRows.length < sorted.length;
    html += `
      <div class="song-page-foot" data-song-page-foot>
        <p class="song-showing" data-song-showing>${esc(songPageShowingText(visibleRows.length, sorted.length))}</p>
        ${hasMore ? '<button type="button" class="btn btn-secondary song-show-more" data-song-show-more>Show more</button>' : ''}
      </div>`;
  }
  if (closeRows.length) {
    html += closeMatchesHeadingHTML(closeRows.length, 'songs') + closeRows.map((entry) => entryRowHTML(entry)).join('');
  }
  if (!html) html = noMatchHTML(emptyCopy);
  const baseCount = BROWSER.filters.recent
    ? `${rows.length} of ${RECENT_ADDED_IDS.length} recently added songs · ${ready} ready`
    : active
      ? `${rows.length} of ${all.length} songs match · ${ready} ready`
      : `${all.length} songs · ${ready} ready`;
  const count = closeRows.length
    ? `${baseCount} · ${closeRows.length} close ${closeRows.length === 1 ? 'match' : 'matches'}`
    : baseCount;
  return { html, count, countLabel: 'All songs', matchCount: rows.length, closeMatchCount: closeRows.length };
}

function bandMatchesQuery(name, query = BROWSER.bandQuery) {
  const raw = String(query || '').trim();
  if (!raw) return true;
  const needle = normalizeName(raw);
  if (!needle) return String(name || '').toLowerCase().includes(raw.toLowerCase());
  return normalizeName(name).includes(needle);
}

function bandNoMatchHTML() {
  const playOn = Boolean(BROWSER.bandPlay);
  const searching = String(BROWSER.bandQuery || '').trim() !== '';
  const copy = playOn
    ? (searching
      ? 'Try another band name, or tap Clear to show all bands.'
      : 'Add more chords on the <a class="known-play-link" href="#/tools/chords">Chords page</a>, or tap Clear to show all bands.')
    : 'Try another band name, or tap Clear search.';
  const label = playOn ? 'Clear' : 'Clear search';
  return `
    <div class="song-empty band-empty" data-band-empty>
      <strong>No bands match.</strong>
      <p>${copy}</p>
      <button type="button" class="btn btn-secondary band-empty-clear" data-band-search-clear data-band-empty-clear>${label}</button>
    </div>`;
}

function bandKnownEmptyHTML() {
  return `
    <div class="song-empty band-empty band-known-empty" data-band-known-empty>
      <strong>Mark chords you know first.</strong>
      <p>Open the <a class="known-play-link" href="#/tools/chords">Chords page</a> and mark the chords you know. Then come back to find bands you can play.</p>
      <a class="btn btn-secondary band-empty-clear" href="#/tools/chords" data-band-known-chords>Open Chords</a>
    </div>`;
}

function bandSearchPanelHTML() {
  const query = BROWSER.bandQuery || '';
  const playOn = Boolean(BROWSER.bandPlay);
  return `
    <div class="band-search-panel" data-band-search-panel${BROWSER.view === 'bands' ? '' : ' hidden'}>
      <div class="song-search band-search">
        <label class="song-search-label" for="band-search-input">Search bands</label>
        <div class="band-search-row">
          <input id="band-search-input" type="search" inputmode="search" autocomplete="off" spellcheck="false" placeholder="Type a band name" value="${esc(query)}" data-band-search aria-label="Search bands by name">
          <button type="button" class="song-clear-btn band-search-clear" data-band-search-clear${query.trim() ? '' : ' hidden'}>Clear</button>
          <button type="button" class="song-filter-chip band-play-chip${playOn ? ' is-on' : ''}" data-band-play-toggle aria-pressed="${playOn ? 'true' : 'false'}">${icon('check')} <span>Bands you can play</span> <span class="song-filter-count" data-band-play-count hidden></span></button>
          <button type="button" class="btn btn-secondary songs-surprise-btn band-random-btn" data-band-random aria-label="Pick a random band from the full library">${icon('bolt')} Random band</button>
        </div>
      </div>
      <p class="band-search-count" data-band-search-count aria-live="polite" hidden></p>
    </div>`;
}

function bandKnownLineHTML(group, playableIds, noSavedKnown) {
  if (noSavedKnown) return '';
  const total = group.songs.length;
  const playable = group.songs.filter((entry) => entry.chart && playableIds.has(entry.chart.id)).length;
  if (!playable) {
    return `
      <p class="band-known-line" data-band-known-line data-band-known-state="zero" data-band-known-playable="0" data-band-known-total="${total}">
        <span class="known-play-copy">No songs here yet with the chords you know.</span>
        <a class="known-play-link" href="#/tools/chords" data-band-known-chords>Chords page</a>
      </p>`;
  }
  const state = playable === total ? 'all' : 'some';
  return `
    <p class="band-known-line" data-band-known-line data-band-known-state="${state}" data-band-known-playable="${playable}" data-band-known-total="${total}">
      <span class="known-play-copy">You can play <strong>${playable}</strong> of <strong>${total}</strong> ${total === 1 ? 'song' : 'songs'} here.</span>
    </p>`;
}

function bandGroupHTML(group, active, playableIds, noSavedKnown, lazy = false) {
  const groupReady = group.songs.filter((entry) => entry.chart).length;
  const groupPct = group.songs.length ? Math.round((groupReady / group.songs.length) * 100) : 0;
  const letter = bandLetterFor(group.name);
  const songsBody = lazy
    ? ''
    : `${bandKnownLineHTML(group, playableIds, noSavedKnown)}
            ${group.songs.map((entry) => entryRowHTML(entry)).join('')}`;
  return `
        <details class="band-group" data-band-group="${esc(group.key)}"${letter ? ` data-band-letter="${letter}"` : ''}${active ? ' open' : ''}>
          <summary>
            <span class="band-group-name">${esc(group.name)}</span>
            <span class="band-group-meta">${groupReady} ready · ${group.songs.length} ${group.songs.length === 1 ? 'song' : 'songs'}</span>
            <span class="band-meter" aria-hidden="true"><span style="width:${groupPct}%"></span></span>
            <span class="band-group-chevron" aria-hidden="true">${icon('arrowRight')}</span>
          </summary>
          <div class="band-group-songs"${lazy ? ' data-band-songs-pending="1"' : ''}>${songsBody}</div>
        </details>`;
}

function bandsHTML() {
  const all = songEntries();
  const matching = all.filter((entry) => matchesEntry(entry));
  const allGroups = bandGroups(matching).map((group) => {
    const ordered = sortedRows(group.entries);
    return { ...group, entries: ordered, songs: ordered };
  });
  const totalBands = totalBandCount();
  const bandSearchRaw = String(BROWSER.bandQuery || '').trim();
  const bandSearchActive = bandSearchRaw !== '';
  const bandPlayOn = Boolean(BROWSER.bandPlay);
  const savedKnown = readSavedKnownChordList();
  const noSavedKnown = savedKnown.length === 0;
  const playableIds = noSavedKnown ? new Set() : KNOWN_MATCHER.prepare(savedKnown, { easy: false }).ids;
  const isPlayableGroup = (group) => group.songs.some((entry) => entry.chart && playableIds.has(entry.chart.id));
  const playableBandTotal = noSavedKnown ? 0 : allGroups.filter(isPlayableGroup).length;
  const playableGroups = bandPlayOn && !noSavedKnown ? allGroups.filter(isPlayableGroup) : allGroups;
  const groups = bandSearchActive
    ? playableGroups.filter((group) => bandMatchesQuery(group.name, bandSearchRaw))
    : playableGroups;
  const bandParts = fuzzyQueryParts(bandSearchRaw);
  let closeGroups = [];
  if (bandSearchActive && bandParts.enabled) {
    const exactKeys = new Set(groups.map((group) => group.key));
    const scored = [];
    playableGroups.forEach((group) => {
      if (exactKeys.has(group.key)) return;
      const score = fuzzyMatchScore(bandFuzzyProfile(group.name), bandParts);
      if (score >= 0) scored.push({ group, score });
    });
    scored.sort((a, b) => a.score - b.score
      || bandSortKey(a.group.name).localeCompare(bandSortKey(b.group.name))
      || a.group.name.localeCompare(b.group.name));
    closeGroups = scored.slice(0, CLOSE_MATCH_LIMIT).map((item) => item.group);
  }
  const ready = groups.reduce((sum, group) => sum + group.songs.filter((entry) => entry.chart).length, 0);
  const visibleSongs = groups.reduce((sum, group) => sum + group.songs.length, 0);
  const playableSongs = groups.reduce((sum, group) => sum + group.songs.filter((entry) => entry.chart && playableIds.has(entry.chart.id)).length, 0);
  const active = filterStateActive();
  const showKnownEmpty = bandPlayOn && noSavedKnown;
  const visibleGroups = [...groups, ...closeGroups];
  const lettersWithBands = new Set(visibleGroups.map((group) => bandLetterFor(group.name)).filter(Boolean));
  const index = `
    <nav class="band-index" data-band-index aria-label="Jump to bands by letter">
      ${BAND_LETTERS.map((letter) => {
        const has = lettersWithBands.has(letter);
        return `<button type="button" class="band-index-btn" data-band-jump="${letter}"${has ? '' : ' disabled'} aria-label="${has ? `Jump to bands starting with ${letter}` : `No bands starting with ${letter}`}">${letter}</button>`;
      }).join('')}
    </nav>`;
  const hasBandGroups = Boolean(groups.length || closeGroups.length);
  const html = showKnownEmpty
    ? bandKnownEmptyHTML()
    : index + (hasBandGroups ? '' : ((bandPlayOn || bandSearchActive) ? bandNoMatchHTML() : noMatchHTML()));
  const bandPlan = hasBandGroups && !showKnownEmpty
    ? { groups, closeGroups, active, playableIds, noSavedKnown, lazy: !active }
    : null;
  const closeSuffix = closeGroups.length
    ? ` · ${closeGroups.length} close ${closeGroups.length === 1 ? 'match' : 'matches'}`
    : '';
  let count;
  if (showKnownEmpty) {
    count = '0 bands you can play · Mark chords on the Chords page';
  } else if (bandPlayOn && bandSearchActive) {
    count = `${groups.length} of ${totalBands} bands match · ${playableSongs} ${playableSongs === 1 ? 'song' : 'songs'} you can play${closeSuffix}`;
  } else if (bandPlayOn) {
    count = `${groups.length} of ${totalBands} bands you can play · ${playableSongs} ${playableSongs === 1 ? 'song' : 'songs'} you can play`;
  } else if (bandSearchActive) {
    count = `${groups.length} of ${totalBands} bands match · ${visibleSongs} ${visibleSongs === 1 ? 'song' : 'songs'} · ${ready} ready${closeSuffix}`;
  } else if (active) {
    count = `${visibleSongs} ${visibleSongs === 1 ? 'song matches' : 'songs match'} in ${groups.length} ${groups.length === 1 ? 'band' : 'bands'} · ${ready} ready`;
  } else {
    count = `${groups.length} bands · ${all.length} songs · ${all.filter((entry) => entry.chart).length} ready`;
  }
  let bandSearchCountText = '';
  if (!showKnownEmpty && (bandSearchActive || bandPlayOn)) {
    const bandWord = groups.length === 1 ? 'band' : 'bands';
    bandSearchCountText = bandPlayOn && !bandSearchActive
      ? `${groups.length} ${bandWord} you can play`
      : `${groups.length} ${bandWord} match${closeSuffix}`;
  }
  return {
    html,
    bandPlan,
    count,
    countLabel: 'Bands',
    matchCount: visibleSongs,
    bandMatchCount: groups.length,
    closeMatchCount: closeGroups.length,
    bandQueryActive: bandSearchActive,
    bandPlayActive: bandPlayOn,
    bandPlayKnownNone: showKnownEmpty,
    bandPlayCountLabel: noSavedKnown ? '' : String(playableBandTotal),
    bandSearchCountText
  };
}

function browserParts(limit = SONG_PAGE_SIZE) {
  if (BROWSER.view === 'favourites') {
    ALL_SONGS_PAGE_STATE = null;
    return favouritesHTML();
  }
  if (BROWSER.view === 'bands') {
    ALL_SONGS_PAGE_STATE = null;
    return bandsHTML();
  }
  return allSongsHTML(limit);
}

function browserProgress() {
  if (BROWSER.view === 'favourites') {
    const favourites = songEntries().filter(isFavouriteEntry);
    const ready = favourites.filter((entry) => entry.chart).length;
    return {
      label: 'Favorites with charts',
      text: `${ready} / ${favourites.length}`,
      pct: favourites.length ? Math.round((ready / favourites.length) * 100) : 0
    };
  }
  const all = songEntries();
  const ready = all.filter((entry) => entry.chart).length;
  return {
    label: 'All songs with charts',
    text: `${ready} / ${all.length}`,
    pct: Math.round((ready / Math.max(1, all.length)) * 100)
  };
}

function optionsHTML(options, current) {
  return options.map(({ value, label }) => (
    `<option value="${esc(value)}"${value === current ? ' selected' : ''}>${esc(label)}</option>`
  )).join('');
}

function videoFrameHTML(song) {
  const online = navigator.onLine !== false;
  if (!online) {
    return `
      <div class="video-offline">
        <span class="video-offline-icon">${icon('play')}</span>
        <strong>Video needs internet</strong>
        <span>You are offline. The chords and riff on this page still work.</span>
      </div>`;
  }
  const src = `https://www.youtube-nocookie.com/embed/${song.video.id}?rel=0&playsinline=1`;
  return `
    <div class="video-embed">
      <iframe
        src="${src}"
        title="${esc(song.video.title)}"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen></iframe>
    </div>`;
}

function bindVideo(view, song) {
  const holder = view.querySelector('[data-video-holder]');
  if (!holder) return () => {};
  const update = () => { holder.innerHTML = videoFrameHTML(song); };
  window.addEventListener('online', update);
  window.addEventListener('offline', update);
  return () => {
    window.removeEventListener('online', update);
    window.removeEventListener('offline', update);
  };
}

function chordLinesFor(song) {
  if (song.fullSong && Array.isArray(song.sections) && song.sections.length) {
    const lines = [];
    song.sections.forEach((section, sectionIndex) => {
      const repeat = Math.max(1, Number(section.repeat) || 1);
      for (let repeatIndex = 0; repeatIndex < repeat; repeatIndex += 1) {
        section.bars.forEach((bar, barIndex) => {
          lines.push({
            chords: bar.slice(),
            bars: 1,
            bpm: section.bpm || song.bpm || 90,
            sectionIndex,
            sectionName: section.name,
            repeat,
            repeatIndex,
            barIndex,
            sectionBarCount: section.bars.length,
            isSectionStart: repeatIndex === 0 && barIndex === 0
          });
        });
      }
    });
    return lines;
  }
  const progression = (song.progression || [song.chords.map((chord) => chord.name)])
    .filter((bar) => bar && bar.length);
  const bars = progression.length ? progression : [song.chords.map((chord) => chord.name)];
  const total = bars.length >= 4 ? bars.length : 4;
  return Array.from({ length: total }, (_, index) => ({
    chords: bars[index % bars.length].slice(),
    bars: 2
  }));
}

// The chart's valid sections, keeping each section's chart index so duplicate
// names and long songs stay distinct.
function songSectionsFor(song) {
  const out = [];
  if (!Array.isArray(song.sections)) return out;
  song.sections.forEach((section, index) => {
    if (!section || typeof section.name !== 'string') return;
    const name = section.name.trim();
    if (name) out.push({ index, name });
  });
  return out;
}

function songSectionItemMarkup(section, marked) {
  const name = section.name;
  const marker = marked ? '<span class="song-sections-hard-mark" data-song-hard-mark aria-hidden="true"></span>' : '';
  return `<div class="song-sections-item${marked ? ' is-hard' : ''}" data-song-section-item="${section.index}">
    <button type="button" class="song-sections-link" data-song-section-jump="${section.index}" data-song-section-index="${section.index}" data-song-section-name="${esc(name)}" data-song-section-target="song-section-${section.index}" aria-pressed="false" aria-label="Jump to ${esc(name)}">${marker}${esc(name)}</button>
    <button type="button" class="song-sections-flag${marked ? ' is-on' : ''}" data-song-hard-flag="${section.index}" data-song-section-flag="${section.index}" aria-pressed="${marked ? 'true' : 'false'}" aria-label="${marked ? `Clear hard mark for ${esc(name)}` : `Mark ${esc(name)} as hard`}">Hard</button>
  </div>`;
}

function songHardSpotsMarkup(sections, hardSpots, leftHanded) {
  const marked = sections.filter((section) => hardSpots.has(section.index));
  if (!marked.length) return '';
  const handed = leftHanded ? 'left' : 'right';
  const items = marked.map((section) => `<button type="button" class="song-hard-spot-link" data-song-hard-jump="${section.index}" data-song-section-name="${esc(section.name)}" aria-label="Jump to hard spot: ${esc(section.name)}"><span class="song-sections-hard-mark" aria-hidden="true"></span>${esc(section.name)}</button>`).join(' ');
  const practice = '<a class="song-hard-spots-practice" href="#/practice-hard-spots" data-song-hard-practice>Practice my hard spots</a>';
  return `<p class="song-hard-spots" data-song-hard-spots data-handed="${handed}"><span class="song-hard-spots-label">Hard spots</span> ${items} ${practice}</p>`;
}

// One-row section jump control at the top of the song page. Buttons follow the
// chart order and use the chart's own section names. Marked hard sections move
// to the front with a small marker. The row scrolls sideways on small phones
// and wraps on wide screens.
function songSectionsNavMarkup(song) {
  const sections = songSectionsFor(song);
  if (!sections.length) return '';
  const hardSpots = new Set(getSongHardSpots(song.id));
  const leftHanded = store.getLeftHanded();
  const ordered = [
    ...sections.filter((section) => hardSpots.has(section.index)),
    ...sections.filter((section) => !hardSpots.has(section.index))
  ];
  const items = ordered.map((section) => songSectionItemMarkup(section, hardSpots.has(section.index))).join('');
  const hardLine = songHardSpotsMarkup(sections, hardSpots, leftHanded);
  return `
    <nav class="song-sections-nav" data-song-sections data-handed="${leftHanded ? 'left' : 'right'}" aria-label="Jump to a section">
      <div class="song-sections-row" data-song-sections-row role="group" aria-label="Song sections">${items}</div>${hardLine}
    </nav>`;
}

const CHORD_STRIP_VISIBLE_LIMIT = CHORD_SUMMARY_VISIBLE_LIMIT;

// One chord list per section, with each chord shown once in chart order.
// Short charts have no sections, so they use one chart-wide list.
function chordStripSectionsFor(song) {
  const lines = chordLinesFor(song);
  const full = Boolean(song.fullSong && Array.isArray(song.sections) && song.sections.length);
  const groups = new Map();
  lines.forEach((line) => {
    const sectionIndex = full && Number.isFinite(Number(line.sectionIndex)) ? Number(line.sectionIndex) : 0;
    if (!groups.has(sectionIndex)) {
      groups.set(sectionIndex, {
        index: sectionIndex,
        name: full ? (line.sectionName || `Section ${sectionIndex + 1}`) : 'Chart',
        chords: [],
        seen: new Set()
      });
    }
    const group = groups.get(sectionIndex);
    (line.chords || []).forEach((raw) => {
      const name = typeof raw === 'string' ? raw.trim() : (raw && raw.name ? String(raw.name).trim() : '');
      if (!name || group.seen.has(name)) return;
      group.seen.add(name);
      group.chords.push(name);
    });
  });
  return [...groups.values()].map((group) => ({
    index: group.index,
    name: group.name,
    chords: group.chords
  }));
}

function chordStripMarkup(song) {
  const sections = chordStripSectionsFor(song);
  if (!sections.length) return '';
  const inner = sections.map((section, sectionPosition) => {
    const visible = section.chords.slice(0, CHORD_STRIP_VISIBLE_LIMIT);
    const more = Math.max(0, section.chords.length - visible.length);
    const buttons = visible.map((name) => `<button type="button" class="song-chord-strip-chord" data-strip-chord data-orig-chord="${esc(name)}" aria-haspopup="dialog" aria-label="Choose a shape for ${esc(name)}"><span class="wc-chord-name">${esc(name)}</span></button>`).join('');
    const moreMarkup = more > 0 ? `<span class="song-chord-strip-more" data-strip-more>+${more} more</span>` : '';
    const hidden = sectionPosition === 0 ? '' : ' hidden';
    return `<div class="song-chord-strip-section" data-strip-section-index="${section.index}" data-strip-section-name="${esc(section.name)}"${hidden}>
      <div class="song-chord-strip-head">
        <span class="song-chord-strip-label" data-strip-label>${esc(section.name)}</span>
        ${moreMarkup}
      </div>
      <div class="song-chord-strip-chords" data-strip-chords>${buttons}</div>
    </div>`;
  }).join('');
  return `<div class="song-chord-strip-anchor" data-song-chord-strip-anchor>
      <div class="song-chord-strip" data-song-chord-strip role="region" aria-label="Chords in ${esc(sections[0].name)}" hidden>
        ${inner}
      </div>
    </div>`;
}

function chordsInOrderMarkup(song) {
  const lines = chordLinesFor(song);
  const full = Boolean(song.fullSong && Array.isArray(song.sections) && song.sections.length);
  const sections = full ? song.sections : [];
  const settings = store.getChordsSettings(song.id);
  const easyOn = store.getSongEasyVersion(song.id);
  const easyPlan = easyOn ? buildEasyVersionPlan(song) : new Map();
  const easyChanged = easyChangedCountFor(easyPlan);
  const easyChordMarkup = (name) => {
    const info = easyOn ? easyPlan.get(name) : null;
    const status = info ? info.status : '';
    const cls = status ? ` is-easy-${status}` : '';
    const mark = status === 'changed'
      ? '<span class="wc-chord-mark is-easy" data-wc-easy-mark="changed">Easy</span>'
      : status === 'none'
        ? '<span class="wc-chord-mark is-none" data-wc-easy-mark="none">No easier shape</span>'
        : '';
    const aria = status === 'changed'
      ? `Choose a shape for ${name}. Easy shape swapped in.`
      : status === 'none'
        ? `Choose a shape for ${name}. No easier shape saved.`
        : `Choose a shape for ${name}`;
    return `<button type="button" class="wc-chord${cls}" data-wc-chord data-orig-chord="${esc(name)}"${status ? ` data-easy-status="${status}"` : ''} aria-haspopup="dialog" aria-label="${esc(aria)}"><span class="wc-chord-name">${esc(name)}</span>${mark}</button>`;
  };
  const practisedSections = new Set(
    sections.filter((section) => store.isSectionPracticeDone(song.id, section.name)).map((section) => section.name)
  );
  const linesMarkup = lines.map((line, index) => {
    const done = line.isSectionStart && practisedSections.has(line.sectionName);
    const heading = full && line.isSectionStart ? `
      <div class="wc-section-head${done ? ' is-practised' : ''}" id="song-section-${line.sectionIndex}" data-song-section-anchor="${line.sectionIndex}" data-wc-section-head="${line.sectionIndex}" tabindex="-1">
        <span class="wc-section-name">${esc(line.sectionName)}</span>
        ${done ? `<span class="wc-section-tick" role="img" aria-label="Practiced in practice mode">${icon('check')}</span>` : ''}
        ${line.repeat > 1 ? `<span class="wc-section-repeat">x${line.repeat}</span>` : ''}
        <span class="wc-section-meta">${line.sectionBarCount} ${line.sectionBarCount === 1 ? 'bar' : 'bars'}</span>
        <button type="button" class="wc-section-practice-btn" data-section-practice-btn="${line.sectionIndex}" aria-expanded="false" aria-controls="section-practice-${esc(song.id)}-${line.sectionIndex}">Practice this</button>
      </div>` : '';
    return `${heading}
    <div class="wc-line${index === 0 ? ' is-active' : ''}" data-wc-line="${index}" aria-current="${index === 0 ? 'true' : 'false'}" tabindex="0">
      <span class="wc-chords">${line.chords.map(easyChordMarkup).join('')}</span>
    </div>`;
  }).join('');
  const tagText = full ? `Full song · ${sections.length} sections` : `${lines.length} chord bars`;
  const copy = full
    ? 'Full chord chart for the whole song. Tap a section to jump to it. Turn chords on or off with the switch below. Auto-scroll moves through every section at the song tempo.'
    : 'Chord changes in order. Turn chords on or off with the switch below. Auto-scroll moves to the next chord bar at the song tempo.';
  const autoCopy = full
    ? 'Move through the whole song. Slows or speeds up for each section.'
    : 'Move to the next chord bar at the song tempo.';
  const fineprint = full
    ? 'Auto-scroll follows the full chart at each section tempo. It is a guide, not synced to a recording.'
    : 'Auto-scroll is a guide at the song tempo, not synced to a recording.';
  return `
    <section class="sheet song-section song-wc-section" id="chords-in-order" data-easy-version="${easyOn ? 'on' : 'off'}" data-easy-changed="${easyChanged}" aria-labelledby="wc-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Chords in order</p>
          <h2 id="wc-title">Follow the chords</h2>
        </div>
        <span class="tag tag-yellow">${esc(tagText)}</span>
      </div>
              <p class="section-copy">${esc(copy)}</p>
      <p class="chart-key-note" data-chart-key-note hidden></p>
      <p class="wc-easy-count" data-easy-count-line role="status" aria-live="polite"${easyOn ? '' : ' hidden'}>${easyOn ? esc(easyCountLine(easyChanged)) : ''}</p>
      ${chordStripMarkup(song)}
      <div class="wc-timeline" data-wc-timeline data-chords="${settings.chords ? 'on' : 'off'}" data-follow="off" data-easy-version="${easyOn ? 'on' : 'off'}" data-easy-changed="${easyChanged}" tabindex="0" aria-label="Chord changes timeline">
        <div class="wc-lines" data-wc-lines>${linesMarkup}</div>
        <p class="wc-empty" data-wc-empty hidden>Chords are off. Turn Chords on below.</p>
      </div>
      <p class="wc-follow-line" data-wc-follow-line role="status" aria-live="polite" hidden></p>
      <div class="wc-foot">
        <span class="wc-now" data-wc-now>Bar 1 of ${lines.length}</span>
        <span class="wc-tempo" data-wc-tempo>${Math.round(Number(song.bpm) || 90)} BPM guide</span>
      </div>
      <div class="wc-controls">
        <label class="lane-switch wc-switch wc-easy-switch" for="wc-easy-${esc(song.id)}">
          <input id="wc-easy-${esc(song.id)}" type="checkbox" data-wc-easy ${easyOn ? 'checked' : ''}>
          <span class="lane-switch-track" aria-hidden="true"><span></span></span>
          <span class="lane-switch-copy"><strong>Easy version</strong><small>Swap hard chords to the easiest saved shape.</small></span>
        </label>
        <label class="lane-switch wc-switch" for="wc-chords-${esc(song.id)}">
          <input id="wc-chords-${esc(song.id)}" type="checkbox" data-wc-chords ${settings.chords ? 'checked' : ''}>
          <span class="lane-switch-track" aria-hidden="true"><span></span></span>
          <span class="lane-switch-copy"><strong>Chords</strong><small>Show chord names in the bar.</small></span>
        </label>
        <label class="lane-switch wc-switch" for="wc-auto-${esc(song.id)}">
          <input id="wc-auto-${esc(song.id)}" type="checkbox" data-wc-auto>
          <span class="lane-switch-track" aria-hidden="true"><span></span></span>
          <span class="lane-switch-copy"><strong>Auto-scroll</strong><small>${esc(autoCopy)}</small></span>
        </label>
      </div>
      <div class="wc-actions">
        <button type="button" class="btn btn-ghost btn-block wc-default-btn" data-wc-save-default>Save as default for all songs</button>
        <p class="wc-saved" data-wc-saved role="status" aria-live="polite"></p>
      </div>
      <p class="fineprint wc-fineprint">${esc(fineprint)}</p>
    </section>`;
}

function bindChordsInOrder(view, song) {
  const section = view.querySelector('#chords-in-order');
  if (!section) return () => {};
  const lines = chordLinesFor(song);
  const full = Boolean(song.fullSong && Array.isArray(song.sections) && song.sections.length);
  const chordsInput = section.querySelector('[data-wc-chords]');
  const autoInput = section.querySelector('[data-wc-auto]');
  const easyInput = section.querySelector('[data-wc-easy]');
  const easyCountEl = section.querySelector('[data-easy-count-line]');
  const saveDefaultBtn = section.querySelector('[data-wc-save-default]');
  const savedEl = section.querySelector('[data-wc-saved]');
  const timeline = section.querySelector('[data-wc-timeline]');
  const linesWrap = section.querySelector('[data-wc-lines]');
  const emptyEl = section.querySelector('[data-wc-empty]');
  const nowEl = section.querySelector('[data-wc-now]');
  const tempoEl = section.querySelector('[data-wc-tempo]');
  const sectionHeads = [...section.querySelectorAll('[data-wc-section-head]')];
  const lineEls = [...section.querySelectorAll('[data-wc-line]')];
  const followLineEl = section.querySelector('[data-wc-follow-line]');
  const chordElsByLine = lineEls.map((el) => [...el.querySelectorAll('.wc-chord')]);
  const bpm = Math.max(40, Math.min(220, Math.round(Number(song.bpm) || 90)));
  const reduceMotion = typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeIndex = 0;
  let autoOn = false;
  let autoTimer = 0;
  let followOwner = null;
  let followScope = null;
  let followLastKey = '';
  let followLastLine = -1;

  function setTimelineScroll(top) {
    const prev = timeline.style.scrollBehavior;
    timeline.style.scrollBehavior = 'auto';
    timeline.scrollTop = Math.max(0, top);
    timeline.style.scrollBehavior = prev;
  }

  function clearFollowVisuals() {
    lineEls.forEach((el, i) => {
      el.classList.remove('is-follow-past', 'is-follow-current');
      for (const chip of chordElsByLine[i] || []) chip.classList.remove('is-follow-past', 'is-follow-current');
    });
    if (followLineEl) {
      followLineEl.hidden = true;
      followLineEl.textContent = '';
    }
    timeline.dataset.follow = 'off';
    followLastKey = '';
    followLastLine = -1;
  }

  function makeFollowScope(scope) {
    if (!lines.length) return null;
    const raw = scope && typeof scope === 'object' ? scope : {};
    const mode = raw.mode === 'loop' ? 'loop' : 'song';
    const sectionIndex = Number.isInteger(raw.sectionIndex) ? raw.sectionIndex : null;
    if (mode === 'loop' && sectionIndex !== null) {
      const indices = [];
      lines.forEach((line, index) => {
        if (line.sectionIndex === sectionIndex) indices.push(index);
      });
      if (!indices.length) return null;
      return { mode, sectionIndex, indices, indexSet: new Set(indices) };
    }
    const indices = lines.map((_, index) => index);
    return { mode: 'song', sectionIndex: null, indices, indexSet: new Set(indices) };
  }

  function followStatusFor(info, lineIndex, chordIndex) {
    const line = lines[lineIndex];
    if (!line) return null;
    const sectionName = line.sectionName || 'Song';
    let group = info.indices;
    if (info.mode !== 'loop') {
      const sameSection = info.indices.filter((index) => lines[index].sectionIndex === line.sectionIndex);
      if (line.repeatIndex !== undefined && sameSection.length) {
        const sameRepeat = sameSection.filter((index) => lines[index].repeatIndex === line.repeatIndex);
        group = sameRepeat.length ? sameRepeat : sameSection;
      } else if (sameSection.length) {
        group = sameSection;
      }
    }
    let total = 0;
    let before = 0;
    for (const index of group) {
      const count = lines[index] ? lines[index].chords.length : 0;
      total += count;
      if (index < lineIndex) before += count;
    }
    const maxChord = Math.max(0, line.chords.length - 1);
    const clamped = Math.max(0, Math.min(maxChord, Number(chordIndex) || 0));
    return {
      sectionName,
      chordNumber: before + clamped + 1,
      chordTotal: Math.max(total, clamped + 1),
      chordIndex: clamped
    };
  }

  const follow = {
    start(scope) {
      const info = makeFollowScope(scope);
      const owner = {};
      followOwner = owner;
      clearFollowVisuals();
      followScope = info;
      return owner;
    },
    update(owner, data = {}) {
      if (!owner || owner !== followOwner || !followScope) return false;
      const info = followScope;
      let lineIndex;
      if (info.mode === 'loop') {
        const offset = Math.max(0, Math.min(info.indices.length - 1, Number(data.index) || 0));
        lineIndex = info.indices[offset];
      } else {
        lineIndex = Math.max(0, Math.min(lines.length - 1, Number(data.lineIndex !== undefined ? data.lineIndex : data.index) || 0));
      }
      if (!info.indexSet.has(lineIndex)) return false;
      const line = lines[lineIndex];
      if (!line) return false;
      const status = followStatusFor(info, lineIndex, data.chordIndex);
      if (!status) return false;
      const chip = chordElsByLine[lineIndex][status.chordIndex];
      const chipLabel = chip && chip.querySelector ? chip.querySelector('.wc-chord-name') : null;
      const chordName = String(data.chordName || (chipLabel ? chipLabel.textContent : chip && chip.textContent) || line.chords[status.chordIndex] || '').trim();
      const key = `${lineIndex}:${status.chordIndex}:${chordName}`;
      if (key === followLastKey) return true;
      lineEls.forEach((el, i) => {
        const inScope = info.indexSet.has(i);
        el.classList.toggle('is-follow-past', inScope && i < lineIndex);
        el.classList.toggle('is-follow-current', i === lineIndex);
      });
      chordElsByLine.forEach((chips, i) => {
        const inScope = info.indexSet.has(i);
        chips.forEach((chip, j) => {
          const past = inScope && (i < lineIndex || (i === lineIndex && j < status.chordIndex));
          chip.classList.toggle('is-follow-past', past);
          chip.classList.toggle('is-follow-current', i === lineIndex && j === status.chordIndex);
        });
      });
      timeline.dataset.follow = 'on';
      if (followLineEl) {
        followLineEl.textContent = `${status.sectionName}, chord ${status.chordNumber} of ${status.chordTotal}: ${chordName}`;
        followLineEl.hidden = false;
      }
      if (followLastLine !== lineIndex) {
        const activeEl = lineEls[lineIndex];
        if (activeEl) {
          const top = Math.max(0, activeEl.offsetTop - timeline.clientHeight * 0.3);
          setTimelineScroll(top);
        }
        followLastLine = lineIndex;
      }
      followLastKey = key;
      return true;
    },
    clear(owner, options = {}) {
      if (owner && owner !== followOwner) return;
      clearFollowVisuals();
      if (options && options.reset) {
        setTimelineScroll(0);
        if (lines.length) setActive(0, { scroll: false });
      }
    },
    stop(owner) {
      if (owner && owner !== followOwner) return;
      clearFollowVisuals();
      followOwner = null;
      followScope = null;
      setTimelineScroll(0);
      if (lines.length) setActive(0, { scroll: false });
    }
  };

  function setSaved(text) {
    if (savedEl) savedEl.textContent = text;
  }

  let easyOn = Boolean(easyInput && easyInput.checked);
  let easyPlan = easyOn ? buildEasyVersionPlan(song) : new Map();

  function paintEasy() {
    const plan = easyOn ? easyPlan : new Map();
    const changed = easyChangedCountFor(plan);
    if (easyCountEl) {
      easyCountEl.hidden = !easyOn;
      easyCountEl.textContent = easyOn ? easyCountLine(changed) : '';
    }
    if (timeline) {
      timeline.dataset.easyVersion = easyOn ? 'on' : 'off';
      timeline.dataset.easyChanged = String(changed);
    }
    section.dataset.easyVersion = easyOn ? 'on' : 'off';
    section.dataset.easyChanged = String(changed);
    const songView = view.querySelector('.song-view');
    if (songView) songView.dataset.easyVersion = easyOn ? 'on' : 'off';
    if (easyInput) easyInput.checked = easyOn;
    lineEls.forEach((el, lineIndex) => {
      (chordElsByLine[lineIndex] || []).forEach((chip) => {
        const orig = chip.dataset.origChord || '';
        const info = easyOn ? plan.get(orig) : null;
        const nameNode = chip.querySelector('.wc-chord-name');
        const shown = (nameNode ? nameNode.textContent : chip.textContent).trim() || orig;
        let mark = chip.querySelector('[data-wc-easy-mark]');
        chip.classList.toggle('is-easy-changed', Boolean(info && info.status === 'changed'));
        chip.classList.toggle('is-easy-none', Boolean(info && info.status === 'none'));
        if (info) chip.dataset.easyStatus = info.status;
        else delete chip.dataset.easyStatus;
        if (info) {
          if (!mark) {
            mark = document.createElement('span');
            chip.appendChild(mark);
          }
          mark.className = `wc-chord-mark ${info.status === 'changed' ? 'is-easy' : 'is-none'}`;
          mark.dataset.wcEasyMark = info.status;
          mark.textContent = info.status === 'changed' ? 'Easy' : 'No easier shape';
        } else if (mark) {
          mark.remove();
        }
        chip.setAttribute('aria-label', info && info.status === 'changed'
          ? `Choose a shape for ${shown}. Easy shape swapped in.`
          : info && info.status === 'none'
            ? `Choose a shape for ${shown}. No easier shape saved.`
            : `Choose a shape for ${shown}`);
      });
    });
  }

  function applyVisibility() {
    const chordsOn = Boolean(chordsInput.checked);
    timeline.dataset.chords = chordsOn ? 'on' : 'off';
    linesWrap.hidden = !chordsOn;
    emptyEl.hidden = chordsOn;
    if (!chordsOn && autoOn) stopAuto();
  }

  function scrollToActive() {
    const el = lineEls[activeIndex];
    if (!el) return;
    const top = Math.max(0, el.offsetTop - timeline.clientHeight * 0.2);
    if (typeof timeline.scrollTo === 'function') {
      timeline.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
    } else {
      timeline.scrollTop = top;
    }
  }

  function setActive(index, options = {}) {
    if (!lineEls.length) return;
    activeIndex = Math.max(0, Math.min(lineEls.length - 1, index));
    lineEls.forEach((el, i) => {
      const on = i === activeIndex;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-current', on ? 'true' : 'false');
    });
    const line = lines[activeIndex];
    if (nowEl) {
      nowEl.textContent = full && line
        ? `Bar ${activeIndex + 1} of ${lineEls.length} · ${line.sectionName}`
        : `Bar ${activeIndex + 1} of ${lineEls.length}`;
    }
    if (tempoEl) {
      const tempo = Math.max(40, Math.min(240, Math.round(Number(line && line.bpm) || bpm)));
      tempoEl.textContent = `${tempo} BPM guide`;
    }
    if (full && line) {
      sectionHeads.forEach((head) => {
        head.classList.toggle('is-current', Number(head.dataset.wcSectionHead) === line.sectionIndex);
      });
    }
    if (options.scroll !== false) scrollToActive();
  }

  function lineDurationMs(index) {
    const line = lines[index] || lines[0];
    const bars = Math.max(1, Number(line && line.bars) || 2);
    const tempo = Math.max(40, Math.min(240, Math.round(Number(line && line.bpm) || bpm)));
    return (bars * 4 * 60000) / tempo;
  }

  function clearAutoTimer() {
    if (autoTimer) {
      window.clearTimeout(autoTimer);
      autoTimer = 0;
    }
  }

  function scheduleAuto() {
    clearAutoTimer();
    if (!autoOn) return;
    autoTimer = window.setTimeout(() => {
      autoTimer = 0;
      if (!autoOn) return;
      if (activeIndex + 1 >= lineEls.length) {
        if (full) {
          stopAuto();
          setSaved('End of song. Auto-scroll stopped.');
          return;
        }
        setActive(0);
        scheduleAuto();
        return;
      }
      setActive(activeIndex + 1);
      scheduleAuto();
    }, lineDurationMs(activeIndex));
  }

  function startAuto() {
    if (!lineEls.length) return;
    autoOn = true;
    autoInput.checked = true;
    setSaved('Auto-scroll on. It moves at the song tempo.');
    scheduleAuto();
  }

  function stopAuto() {
    autoOn = false;
    autoInput.checked = false;
    clearAutoTimer();
  }

  chordsInput.addEventListener('change', () => {
    store.setChordsSetting(song.id, chordsInput.checked);
    applyVisibility();
    setSaved('Saved for this song.');
  });

  const onEasyInputChange = () => {
    easyOn = easyInput.checked;
    easyPlan = easyOn ? buildEasyVersionPlan(song) : new Map();
    store.setSongEasyVersion(song.id, easyOn);
    paintEasy();
    try { view.dispatchEvent(new CustomEvent('loud:song-easy-change')); } catch { /* keep the page usable */ }
    setSaved(easyOn ? 'Easy version on. Saved for this song.' : 'Easy version off. Saved for this song.');
  };
  if (easyInput) easyInput.addEventListener('change', onEasyInputChange);

  autoInput.addEventListener('change', () => {
    if (autoInput.checked) startAuto();
    else {
      stopAuto();
      setSaved('Auto-scroll off.');
    }
  });

  saveDefaultBtn.addEventListener('click', () => {
    store.setChordsDefault({ chords: chordsInput.checked });
    setSaved('Saved as default for all songs.');
  });

  lineEls.forEach((el, index) => {
    el.addEventListener('click', (event) => {
      const chordBtn = event.target && typeof event.target.closest === 'function'
        ? event.target.closest('[data-wc-chord]')
        : null;
      if (chordBtn) return;
      setActive(index);
      if (autoOn) scheduleAuto();
    });
    el.addEventListener('keydown', (event) => {
      if (event.target !== el) return;
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      setActive(index);
      if (autoOn) scheduleAuto();
    });
  });

  const onSectionJump = (event) => {
    const sectionIndex = Number(event && event.detail && event.detail.index);
    const target = lines.findIndex((line) => line.sectionIndex === sectionIndex);
    if (target < 0) return;
    setActive(target, { scroll: false });
    if (autoOn) scheduleAuto();
  };
  view.addEventListener('loud:song-section-jump', onSectionJump);

  applyVisibility();
  paintEasy();
  setActive(0, { scroll: false });

  function cleanupChordsInOrder() {
    if (easyInput) easyInput.removeEventListener('change', onEasyInputChange);
    view.removeEventListener('loud:song-section-jump', onSectionJump);
    clearAutoTimer();
    clearFollowVisuals();
    followOwner = null;
    followScope = null;
  }
  cleanupChordsInOrder.follow = follow;
  return cleanupChordsInOrder;
}

function bindSongChordStrip(view, song) {
  const section = view.querySelector('#chords-in-order');
  const strip = view.querySelector('[data-song-chord-strip]');
  const anchor = view.querySelector('[data-song-chord-strip-anchor]');
  if (!section || !strip || !anchor) return () => {};
  const timeline = section.querySelector('[data-wc-timeline]');
  const topline = view.querySelector('.topline');
  const chordsInput = section.querySelector('[data-wc-chords]');
  if (!timeline) return () => {};
  const lines = chordLinesFor(song);
  const full = Boolean(song.fullSong && Array.isArray(song.sections) && song.sections.length);
  const lineEls = [...section.querySelectorAll('[data-wc-line]')];
  const sectionEls = [...strip.querySelectorAll('[data-strip-section-index]')];
  let currentSection = -1;
  let lastTop = -1;
  let visible = false;
  let raf = 0;

  function topbarHeight() {
    if (!topline) return 0;
    const rect = topline.getBoundingClientRect();
    return Math.max(0, Math.round(rect.height));
  }

  function sectionIndexForLine(index) {
    if (!full) return 0;
    const line = lines[index];
    const value = line ? Number(line.sectionIndex) : 0;
    return Number.isFinite(value) ? value : 0;
  }

  function paintStrip(sectionIndex) {
    if (sectionIndex === currentSection) return;
    let chosen = null;
    sectionEls.forEach((el) => {
      const on = Number(el.dataset.stripSectionIndex) === sectionIndex;
      el.hidden = !on;
      if (on) chosen = el;
    });
    if (!chosen && sectionEls.length) {
      chosen = sectionEls[0];
      chosen.hidden = false;
      sectionIndex = Number(chosen.dataset.stripSectionIndex) || 0;
    }
    currentSection = sectionIndex;
    if (!chosen) return;
    const name = chosen.dataset.stripSectionName || '';
    strip.setAttribute('aria-label', name ? `Chords in ${name}` : 'Chords in the current section');
    strip.dataset.stripSection = name;
    strip.dataset.stripSectionIndex = String(sectionIndex);
  }

  function sectionAtReadingPoint(headerBottom, stripHeight) {
    if (!lineEls.length) return 0;
    const timelineRect = timeline.getBoundingClientRect();
    const visibleTop = Math.max(timelineRect.top, headerBottom + stripHeight + 4);
    const visibleBottom = Math.min(timelineRect.bottom, window.innerHeight - 1);
    const span = Math.max(0, visibleBottom - visibleTop);
    let probe = visibleTop + Math.min(16, Math.max(0, span * 0.25));
    if (probe >= visibleBottom) probe = Math.max(timelineRect.top + 1, visibleBottom - 1);
    if (probe >= timelineRect.bottom) probe = timelineRect.bottom - 1;
    if (probe <= timelineRect.top) probe = timelineRect.top + 1;
    const rects = lineEls.map((el) => el.getBoundingClientRect());
    let targetIndex = -1;
    let firstBelow = -1;
    let lastAbove = -1;
    for (let i = 0; i < rects.length; i += 1) {
      const rect = rects[i];
      if (rect.bottom <= timelineRect.top || rect.top >= timelineRect.bottom) continue;
      if (rect.top <= probe && rect.bottom > probe) {
        targetIndex = i;
        break;
      }
      if (rect.top > probe && (firstBelow < 0 || rect.top < rects[firstBelow].top)) firstBelow = i;
      if (rect.bottom <= probe && (lastAbove < 0 || rect.bottom > rects[lastAbove].bottom)) lastAbove = i;
    }
    if (targetIndex < 0) targetIndex = firstBelow >= 0 ? firstBelow : (lastAbove >= 0 ? lastAbove : 0);
    return sectionIndexForLine(targetIndex);
  }

  function update() {
    raf = 0;
    if (!view.isConnected || !section.isConnected) return;
    const top = topbarHeight();
    if (top !== lastTop) {
      lastTop = top;
      anchor.style.setProperty('--song-strip-top', `${top}px`);
    }
    const chordsOn = chordsInput ? Boolean(chordsInput.checked) : true;
    const timelineRect = timeline.getBoundingClientRect();
    const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    const shouldShow = chordsOn && scrollY > 4
      && timelineRect.top < top - 0.5
      && timelineRect.bottom > top + 1;
    if (!shouldShow) {
      if (!strip.hidden) strip.hidden = true;
      visible = false;
      strip.dataset.stripVisible = 'false';
      return;
    }
    if (strip.hidden) strip.hidden = false;
    visible = true;
    strip.dataset.stripVisible = 'true';
    const stripHeight = strip.getBoundingClientRect().height;
    paintStrip(sectionAtReadingPoint(top, stripHeight));
  }

  function schedule() {
    if (raf) return;
    raf = window.requestAnimationFrame(update);
  }

  function immediate() {
    if (raf) {
      window.cancelAnimationFrame(raf);
      raf = 0;
    }
    update();
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  timeline.addEventListener('scroll', schedule, { passive: true });
  if (chordsInput) chordsInput.addEventListener('change', schedule);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', schedule);
  immediate();

  return () => {
    if (raf) window.cancelAnimationFrame(raf);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    timeline.removeEventListener('scroll', schedule);
    if (chordsInput) chordsInput.removeEventListener('change', schedule);
    if (window.visualViewport) window.visualViewport.removeEventListener('resize', schedule);
    if (strip) strip.hidden = true;
  };
}

function bindSongSections(view, song) {
  const nav = view.querySelector('[data-song-sections]');
  if (!nav) return () => {};
  const row = nav.querySelector('[data-song-sections-row]');
  const sections = songSectionsFor(song);
  if (!row || !sections.length) return () => {};
  const validIndexes = new Set(sections.map((section) => section.index));
  const firstSection = sections[0].index;
  const lastSection = sections[sections.length - 1].index;
  let hardSpots = new Set(getSongHardSpots(song.id).filter((index) => validIndexes.has(index)));
  let leftHanded = store.getLeftHanded();
  const topbar = view.querySelector('.topline');
  const chartSection = view.querySelector('#chords-in-order');
  const timeline = chartSection ? chartSection.querySelector('[data-wc-timeline]') : null;
  const strip = view.querySelector('[data-song-chord-strip]');
  const lineEls = chartSection ? [...chartSection.querySelectorAll('[data-wc-line]')] : [];
  const chartLines = chordLinesFor(song);
  const lineSections = chartLines.map((line) => {
    const value = Number(line && line.sectionIndex);
    return Number.isFinite(value) ? value : 0;
  });
  let current = firstSection;
  let raf = 0;

  function getLinks() {
    return [...row.querySelectorAll('[data-song-section-jump]')];
  }

  function paintCurrent() {
    const links = getLinks();
    if (!links.length) return;
    let target = links.find((btn) => Number(btn.dataset.songSectionJump) === current);
    if (!target) {
      target = links.find((btn) => Number(btn.dataset.songSectionJump) === firstSection) || links[0];
      current = Number(target.dataset.songSectionJump);
    }
    links.forEach((btn) => {
      const on = Number(btn.dataset.songSectionJump) === current;
      btn.classList.toggle('is-active', on);
      btn.classList.toggle('is-current', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on) btn.setAttribute('aria-current', 'true');
      else btn.removeAttribute('aria-current');
    });
    nav.dataset.songSectionCurrent = String(current);
    nav.dataset.songSectionCurrentName = target.dataset.songSectionName || target.textContent.trim();
  }

  function renderNavContent() {
    const ordered = [
      ...sections.filter((section) => hardSpots.has(section.index)),
      ...sections.filter((section) => !hardSpots.has(section.index))
    ];
    row.innerHTML = ordered.map((section) => songSectionItemMarkup(section, hardSpots.has(section.index))).join('');
    const oldLine = nav.querySelector('[data-song-hard-spots]');
    if (oldLine) oldLine.remove();
    const line = songHardSpotsMarkup(sections, hardSpots, leftHanded);
    if (line) nav.insertAdjacentHTML('beforeend', line);
    nav.dataset.handed = leftHanded ? 'left' : 'right';
    paintCurrent();
  }

  function headerBottom() {
    if (!topbar) return 0;
    const rect = topbar.getBoundingClientRect();
    if (!rect.height) return 0;
    return Math.max(0, Math.min(window.innerHeight, rect.bottom));
  }

  function revealButton(btn) {
    if (!btn || row.scrollWidth <= row.clientWidth + 1) return;
    const rowRect = row.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const center = row.scrollLeft + (btnRect.left - rowRect.left) - (row.clientWidth - btnRect.width) / 2;
    const max = Math.max(0, row.scrollWidth - row.clientWidth);
    const left = Math.max(0, Math.min(max, center));
    if (Math.abs(row.scrollLeft - left) <= 1) return;
    if (typeof row.scrollTo === 'function') row.scrollTo({ left, behavior: 'auto' });
    else row.scrollLeft = left;
  }

  function setCurrent(index, options = {}) {
    const links = getLinks();
    if (!links.length) return;
    const wanted = Number(index);
    const next = validIndexes.has(wanted) ? wanted : firstSection;
    if (next === current && !options.force) return;
    current = next;
    paintCurrent();
    const target = links.find((btn) => Number(btn.dataset.songSectionJump) === current);
    if (target && options.reveal !== false) revealButton(target);
  }

  function readingSectionIndex() {
    if (!getLinks().length) return firstSection;
    if (!timeline || !lineEls.length) return firstSection;
    const tRect = timeline.getBoundingClientRect();
    if (tRect.height <= 0) return firstSection;
    if (tRect.top >= window.innerHeight || tRect.bottom <= 0) return firstSection;
    const hb = headerBottom();
    if (tRect.bottom <= hb + 1) return lastSection;
    const stripHeight = strip && !strip.hidden ? strip.getBoundingClientRect().height : 0;
    const visibleTop = Math.max(tRect.top, hb + stripHeight + 4);
    const visibleBottom = Math.min(tRect.bottom, window.innerHeight - 1);
    if (visibleBottom <= visibleTop) return tRect.top < hb ? lastSection : firstSection;
    const span = visibleBottom - visibleTop;
    let probe = visibleTop + Math.min(16, Math.max(0, span * 0.25));
    if (probe >= visibleBottom) probe = Math.max(tRect.top + 1, visibleBottom - 1);
    if (probe >= tRect.bottom) probe = tRect.bottom - 1;
    if (probe <= tRect.top) probe = tRect.top + 1;
    const rects = lineEls.map((el) => el.getBoundingClientRect());
    let targetIndex = -1;
    let firstBelow = -1;
    let lastAbove = -1;
    for (let i = 0; i < rects.length; i += 1) {
      const rect = rects[i];
      if (rect.bottom <= tRect.top || rect.top >= tRect.bottom) continue;
      if (rect.top <= probe && rect.bottom > probe) {
        targetIndex = i;
        break;
      }
      if (rect.top > probe && (firstBelow < 0 || rect.top < rects[firstBelow].top)) firstBelow = i;
      if (rect.bottom <= probe && (lastAbove < 0 || rect.bottom > rects[lastAbove].bottom)) lastAbove = i;
    }
    if (targetIndex < 0) targetIndex = firstBelow >= 0 ? firstBelow : (lastAbove >= 0 ? lastAbove : 0);
    const sectionIndex = lineSections[targetIndex];
    if (!Number.isFinite(sectionIndex)) return firstSection;
    return validIndexes.has(sectionIndex) ? sectionIndex : firstSection;
  }

  function scrollToSection(index) {
    const head = view.querySelector(`[data-song-section-anchor="${index}"]`);
    const hb = headerBottom();
    let targetTop;
    if (head && timeline && head.getClientRects().length) {
      const tRect = timeline.getBoundingClientRect();
      const headTopInContent = head.getBoundingClientRect().top - tRect.top + timeline.scrollTop;
      const maxTimeline = Math.max(0, timeline.scrollHeight - timeline.clientHeight);
      const nextTimeline = Math.max(0, Math.min(maxTimeline, headTopInContent - 10));
      const previousBehavior = timeline.style.scrollBehavior;
      timeline.style.scrollBehavior = 'auto';
      timeline.scrollTop = nextTimeline;
      timeline.style.scrollBehavior = previousBehavior;
      const afterTop = timeline.getBoundingClientRect().top + (headTopInContent - nextTimeline);
      targetTop = window.scrollY + afterTop - hb - 10;
    } else if (head) {
      targetTop = window.scrollY + head.getBoundingClientRect().top - hb - 10;
    } else if (chartSection) {
      targetTop = window.scrollY + chartSection.getBoundingClientRect().top - hb - 10;
    } else {
      return;
    }
    const maxWindow = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const top = Math.max(0, Math.min(maxWindow, Math.round(targetTop)));
    window.scrollTo({ top, behavior: 'auto' });
  }

  function jumpToSection(index) {
    const value = Number(index);
    if (!Number.isFinite(value) || !validIndexes.has(value)) return;
    setCurrent(value, { force: true, reveal: true });
    scrollToSection(value);
    view.dispatchEvent(new CustomEvent('loud:song-section-jump', { detail: { index: value } }));
  }

  function sync() {
    raf = 0;
    if (!view.isConnected) return;
    setCurrent(readingSectionIndex());
  }

  function schedule() {
    if (raf) return;
    raf = window.requestAnimationFrame(sync);
  }

  function onHanded(event) {
    const next = event && event.detail && typeof event.detail.leftHanded === 'boolean'
      ? event.detail.leftHanded
      : store.getLeftHanded();
    leftHanded = Boolean(next);
    nav.dataset.handed = leftHanded ? 'left' : 'right';
    const line = nav.querySelector('[data-song-hard-spots]');
    if (line) line.dataset.handed = leftHanded ? 'left' : 'right';
  }

  function onHandedStorage(event) {
    if (event.key !== 'loud.leftHanded.v1' && event.key !== null) return;
    let next = store.getLeftHanded();
    try {
      const raw = window.localStorage.getItem('loud.leftHanded.v1');
      const saved = raw ? JSON.parse(raw) : null;
      if (saved && typeof saved.leftHanded === 'boolean') next = saved.leftHanded;
    } catch { /* keep the app setting */ }
    onHanded({ detail: { leftHanded: next } });
  }

  function onClick(event) {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    const flag = target.closest('[data-song-hard-flag]');
    if (flag && nav.contains(flag)) {
      event.preventDefault();
      const index = Number(flag.dataset.songHardFlag);
      if (!Number.isFinite(index) || !validIndexes.has(index)) return;
      const wasMarked = hardSpots.has(index);
      const result = toggleSongHardSpot(song.id, index);
      if (!result || !result.ok) {
        showToast('Could not save hard spots on this phone.', 'info');
        return;
      }
      hardSpots = new Set((result.spots || []).filter((spot) => validIndexes.has(spot)));
      renderNavContent();
      const nextFlag = row.querySelector(`[data-song-hard-flag="${index}"]`);
      if (nextFlag) {
        try { nextFlag.focus({ preventScroll: true }); } catch { nextFlag.focus(); }
      }
      // Bring a newly marked section to the front of the row.
      if (!wasMarked) row.scrollLeft = 0;
      return;
    }
    const hardJump = target.closest('[data-song-hard-jump]');
    if (hardJump && nav.contains(hardJump)) {
      event.preventDefault();
      jumpToSection(Number(hardJump.dataset.songHardJump));
      return;
    }
    const btn = target.closest('[data-song-section-jump]');
    if (!btn || !nav.contains(btn)) return;
    jumpToSection(Number(btn.dataset.songSectionJump));
  }

  renderNavContent();
  nav.addEventListener('click', onClick);
  window.addEventListener('loud:left-handed', onHanded);
  window.addEventListener('storage', onHandedStorage);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  if (timeline) timeline.addEventListener('scroll', schedule, { passive: true });
  if (chartSection) chartSection.addEventListener('change', schedule);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', schedule);
  setCurrent(firstSection, { force: true, reveal: false });
  sync();

  const cleanup = () => {
    if (raf) window.cancelAnimationFrame(raf);
    nav.removeEventListener('click', onClick);
    window.removeEventListener('loud:left-handed', onHanded);
    window.removeEventListener('storage', onHandedStorage);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    if (timeline) timeline.removeEventListener('scroll', schedule);
    if (chartSection) chartSection.removeEventListener('change', schedule);
    if (window.visualViewport) window.visualViewport.removeEventListener('resize', schedule);
  };
  cleanup.jumpToSection = jumpToSection;
  return cleanup;
}

const CAPO_MAX_FRET = 7;
const CAPO_ROOT_PCS = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 };

function clampCapoFret(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(CAPO_MAX_FRET, Math.round(n)));
}

function libraryChordSuffix(lib) {
  return lib.name.startsWith(lib.root) ? lib.name.slice(lib.root.length) : '';
}

// Find the closest chord in the 228-chord library. Exact library chords win.
// Slash chords fall back to the same family and root without the slash bass.
function closestLibraryChordName(rawName) {
  const normalized = normalizeChordName(String(rawName || '').trim());
  if (LIB_BY_NAME.has(normalized)) return { name: normalized, fallback: false, from: normalized };
  if (!normalized) return { name: '', fallback: false, from: '' };
  const base = normalizeChordName(String(normalized).split('/')[0].trim());
  if (LIB_BY_NAME.has(base)) return { name: base, fallback: true, from: normalized };
  const match = base.match(/^([A-G][#b]?)(.*)$/);
  if (!match) return { name: base, fallback: true, from: normalized };
  const pc = CAPO_ROOT_PCS[match[1]];
  const suffix = match[2];
  const rootPc = Number.isFinite(pc) ? pc : 0;
  let pool = CHORD_LIBRARY.filter((lib) => libraryChordSuffix(lib) === suffix);
  if (!pool.length) {
    const minorish = /^m(?!aj)/.test(suffix);
    pool = CHORD_LIBRARY.filter((lib) => lib.type === (minorish ? 'minor' : 'major'));
  }
  if (!pool.length) pool = CHORD_LIBRARY;
  let best = pool[0];
  let bestDistance = Infinity;
  pool.forEach((lib) => {
    const diff = Math.abs(Number(lib.rootPc) - rootPc);
    const distance = Math.min(diff, 12 - diff);
    if (distance < bestDistance) {
      best = lib;
      bestDistance = distance;
    }
  });
  return { name: best.name, fallback: true, from: normalized };
}

function capoShapeForName(name, steps, strict = false) {
  const original = String(name || '').trim();
  if (!original) return { name: '', fallback: false, from: '' };
  const moved = Number(steps) === 0 ? original : transposeChordName(original, steps);
  if (!strict) return { name: moved, fallback: false, from: original };
  return closestLibraryChordName(moved);
}

function capoChordObject(name) {
  const legacy = resolveChord(name);
  if (legacy && legacy.frets) return legacy;
  const lib = LIB_BY_NAME.get(name) || LIB_BY_NAME.get(normalizeChordName(name));
  if (!lib) return null;
  const shape = lib.shapes[0];
  return {
    id: `${lib.id}:capo`,
    name: lib.name,
    full: lib.full,
    group: lib.type === 'power' ? 'power' : (shape.barre ? 'barre' : 'open'),
    frets: shape.frets.slice(),
    fingers: shape.fingers.slice(),
    barre: shape.barre || null,
    startFret: shape.startFret,
    tip: ''
  };
}

function manualCapoResult(song, offset, capo) {
  const steps = offset + (keyInfo(song, 0).baseCapo || 0) - capo;
  const shapes = [];
  const seen = new Set();
  songChordNames(song).forEach((name) => {
    const mapped = capoShapeForName(name, steps, true);
    if (!mapped.name || seen.has(mapped.name)) return;
    seen.add(mapped.name);
    shapes.push(mapped.name);
  });
  return {
    supported: true,
    capo,
    shapes,
    shapeRefs: shapes.map(capoChordObject).filter(Boolean),
    line: `Play these shapes with capo on ${capo}.`,
    fretLabel: `Capo on ${capo}`,
    easy: false
  };
}

function capoOptionsMarkup() {
  return Array.from({ length: CAPO_MAX_FRET + 1 }, (_, fret) => `<option value="${fret}"${fret === 0 ? ' selected' : ''}>${fret === 0 ? 'No capo' : fret}</option>`).join('');
}

function capoBodyHTML(song, offset = 0, manualCapo = 0) {
  const result = (!isStandardTuning(song) || manualCapo === 0)
    ? capoFinderFor(song, offset)
    : manualCapoResult(song, offset, manualCapo);
  if (!result.supported) {
    return `
      <div class="capo-unsupported">
        <span class="tag tag-yellow">Standard tuning only</span>
        <p>${esc(result.message)}</p>
        <p class="fineprint">Tune your guitar to standard if you want to use a capo with this song. The original tuning note above stays the same.</p>
      </div>`;
  }
  const info = keyInfo(song, offset);
  const chips = result.shapes.map((name) => `<span class="song-chip capo-shape-chip">${esc(name)}</span>`).join('');
  const diagrams = result.shapeRefs.length
    ? `<div class="capo-diagrams">${chordGrid(result.shapeRefs, { compact: true, hideTip: true })}</div>`
    : '';
  const capoCopy = result.capo > 0
    ? `Put the capo on fret ${result.capo}. Play these shapes below the capo.`
    : 'Play these shapes as written. No clamp needed.';
  return `
    <div class="capo-result${result.capo > 0 ? ' has-capo' : ''}" data-capo-result data-capo-fret="${result.capo}">
      <div class="capo-headline">
        <span class="capo-fret-pill">${esc(result.fretLabel)}</span>
        <p class="capo-line">${esc(result.line)}</p>
      </div>
      <div class="capo-shapes" aria-label="Shapes to play">${chips}</div>
      <p class="capo-copy">${esc(capoCopy)} They sound in ${esc(info.words)}.</p>
      ${diagrams}
      <p class="fineprint">${result.capo > 0 ? `Capo on fret ${result.capo}.` : 'No capo needed.'} Shapes use standard tuning. Tuning: ${esc(song.tuning.name)} (${esc(song.tuning.notes)}).</p>
    </div>`;
}

function keyChangerMarkup(song) {
  const info = keyInfo(song, 0);
  const originalLine = info.derived
    ? `Original key: not noted. Using first chord ${info.firstChord}${info.baseCapo ? ` with capo ${info.baseCapo}` : ''}.`
    : `Original key: ${info.originalSimple}`;
  return `
    <section class="sheet song-section key-changer" data-key-changer aria-labelledby="key-changer-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Key changer</p>
          <h2 id="key-changer-title">Change the key</h2>
        </div>
        <span class="tag tag-ghost" data-key-offset-tag>Original key</span>
      </div>
      <div class="key-panel" data-key-panel>
        <div class="key-now-row" data-key-line>
          <span class="key-now-label">Key:</span>
          <strong class="key-now-value" data-key-now-value>${esc(info.simple)}</strong>
        </div>
        <p class="capo-helper-line" data-capo-line hidden aria-live="polite"></p>
        <div class="key-shapes-row" data-capo-actions hidden>
          <button type="button" class="btn btn-secondary key-shapes-btn" data-show-capo-shapes hidden>Show those shapes</button>
          <button type="button" class="btn btn-ghost key-shapes-btn" data-show-key-shapes hidden>Back to key shapes</button>
        </div>
        <div class="key-controls" role="group" aria-label="Change song key">
          <button type="button" class="btn btn-ghost key-step" data-key-down aria-label="Move down one half step">Down 1 half step</button>
          <button type="button" class="btn btn-ghost key-step" data-key-up aria-label="Move up one half step">Up 1 half step</button>
          <button type="button" class="btn btn-secondary key-reset" data-key-reset disabled>Back to original</button>
        </div>
        <div class="key-capo-helper" data-capo-helper>
          <div class="key-capo-row">
            <label class="key-capo-label" for="song-capo-select">Capo</label>
            <select class="key-capo-select" id="song-capo-select" data-capo-select aria-label="Capo fret">
              ${capoOptionsMarkup()}
            </select>
            <button type="button" class="btn btn-ghost key-capo-reset" data-capo-reset>No capo</button>
          </div>
          <p class="key-capo-note">Pick capo 1 to 7 to play shapes that sound in the song's original key.</p>
          <p class="capo-fallback-note" data-capo-fallback-note hidden></p>
        </div>
        <div class="key-now" data-key-now>
          <span class="key-now-original" data-key-original>${esc(originalLine)}</span>
          <span class="key-now-tuning" data-key-tuning>Tuning: ${esc(song.tuning.name)} (${esc(song.tuning.notes)})</span>
          <span class="key-now-move" data-key-move hidden></span>
        </div>
        <p class="key-status" data-key-status role="status" aria-live="polite">Ready. Tap Down or Up to move the song.</p>
        <p class="key-follow-line" data-key-follow-line>Hear the chords, Play along, Loop a section and Easy version follow the chords shown. Print uses the current key chords, not capo shapes.</p>
        <p class="fineprint">One tap moves every chord by one half step (one fret). Your original key and tuning stay shown here. You can move up to ${MAX_KEY_STEPS} half steps each way. Leaving this page resets the key and capo.</p>
      </div>
    </section>`;
}

function capoFinderMarkup(song) {
  return `
    <section class="sheet song-section capo-finder" data-capo-finder aria-labelledby="capo-finder-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Capo finder</p>
          <h2 id="capo-finder-title">Use easy shapes with a capo</h2>
        </div>
      </div>
      <p class="section-copy">A capo is a clamp that holds the strings down at a fret. Put it on and play easy shapes. The sound stays in the song's key. It works with standard tuning only.</p>
      <div data-capo-body>${capoBodyHTML(song, 0)}</div>
    </section>`;
}

function createSongUndo(view) {
  const btn = view.querySelector('[data-song-undo]');
  const stack = [];
  function paint() {
    if (!btn) return;
    const last = stack[stack.length - 1];
    btn.disabled = stack.length === 0;
    btn.setAttribute('aria-label', last ? `Undo ${last.label}` : 'Undo last change');
    btn.title = last ? `Undo ${last.label}` : 'Undo last change';
  }
  function push(label, undoFn) {
    if (typeof undoFn !== 'function') return;
    stack.push({ label, undo: undoFn });
    if (stack.length > 12) stack.shift();
    paint();
  }
  const handler = () => {
    const item = stack.pop();
    if (!item) return;
    item.undo();
    paint();
  };
  if (btn) btn.addEventListener('click', handler);
  paint();
  return {
    push,
    destroy() {
      if (btn) btn.removeEventListener('click', handler);
      stack.length = 0;
    }
  };
}

function songMarksMarkup(song) {
  const favourite = store.isSongMarked(song.id, 'favourite');
  const learned = store.isSongMarked(song.id, 'learned');
  const inSet = store.isInSetlist(song.id);
  return `
    <div class="song-marks-row" data-song-marks>
      <button type="button" class="song-mark-btn${favourite ? ' is-on' : ''}" data-song-fav-toggle aria-pressed="${favourite ? 'true' : 'false'}" aria-label="${favourite ? 'Remove' : 'Add'} ${esc(song.title)} ${favourite ? 'from' : 'to'} favorites">${icon('heart')}<span data-song-fav-label>${favourite ? 'Favorite saved' : 'Add to favorites'}</span></button>
      <button type="button" class="song-mark-btn is-learn${learned ? ' is-on' : ''}" data-song-learned-toggle aria-pressed="${learned ? 'true' : 'false'}">${icon('check')}<span data-song-learned-label>${learned ? 'Learned' : 'Mark as learned'}</span></button>
      <button type="button" class="song-mark-btn is-set${inSet ? ' is-on' : ''}" data-song-setlist-toggle aria-pressed="${inSet ? 'true' : 'false'}" aria-label="${inSet ? 'Remove' : 'Add'} ${esc(song.title)} ${inSet ? 'from' : 'to'} your setlist">${icon('pick')}<span data-song-setlist-label>${inSet ? 'In your setlist' : 'Add to setlist'}</span></button>
      <button type="button" class="song-mark-btn song-undo-btn" data-song-undo disabled aria-label="Undo last change">${icon('reset')}<span>Undo</span></button>
      <span class="song-mark-status" data-song-mark-status role="status" aria-live="polite"></span>
    </div>`;
}

function bindSongMarks(view, song, undo, onSetlistChange) {
  const favBtn = view.querySelector('[data-song-fav-toggle]');
  const learnBtn = view.querySelector('[data-song-learned-toggle]');
  const setBtn = view.querySelector('[data-song-setlist-toggle]');
  const status = view.querySelector('[data-song-mark-status]');
  if (!favBtn || !learnBtn) return () => {};
  const paintFav = () => {
    const on = store.isSongMarked(song.id, 'favourite');
    favBtn.classList.toggle('is-on', on);
    favBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    favBtn.setAttribute('aria-label', `${on ? 'Remove' : 'Add'} ${song.title} ${on ? 'from' : 'to'} favorites`);
    const label = favBtn.querySelector('[data-song-fav-label]');
    if (label) label.textContent = on ? 'Favorite saved' : 'Add to favorites';
  };
  const paintLearn = () => {
    const on = store.isSongMarked(song.id, 'learned');
    learnBtn.classList.toggle('is-on', on);
    learnBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    learnBtn.setAttribute('aria-label', on ? `Unmark ${song.title} as learned` : `Mark ${song.title} as learned`);
    const label = learnBtn.querySelector('[data-song-learned-label]');
    if (label) label.textContent = on ? 'Learned' : 'Mark as learned';
  };
  const paintSet = () => {
    if (!setBtn) return;
    const on = store.isInSetlist(song.id);
    setBtn.classList.toggle('is-on', on);
    setBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    setBtn.setAttribute('aria-label', `${on ? 'Remove' : 'Add'} ${song.title} ${on ? 'from' : 'to'} your setlist`);
    const label = setBtn.querySelector('[data-song-setlist-label]');
    if (label) label.textContent = on ? 'In your setlist' : 'Add to setlist';
  };
  if (setBtn) {
    setBtn.addEventListener('click', () => {
      const previous = store.isInSetlist(song.id);
      const next = !previous;
      if (next) store.addToSetlist(song.id);
      else store.removeFromSetlist(song.id);
      paintSet();
      if (onSetlistChange) onSetlistChange();
      if (status) status.textContent = next
        ? 'Added to your setlist. Open My setlist on the Songs page to see it.'
        : 'Removed from your setlist.';
      if (undo) undo.push('setlist', () => {
        if (previous) store.addToSetlist(song.id);
        else store.removeFromSetlist(song.id);
        paintSet();
        if (onSetlistChange) onSetlistChange();
        if (status) status.textContent = previous ? 'Undid change. The song is in your setlist again.' : 'Undid change. The song is out of your setlist.';
        showToast(previous ? 'Undid change. Song added to your setlist again.' : 'Undid change. Song removed from your setlist.');
      });
    });
  }
  favBtn.addEventListener('click', () => {
    const previous = store.isSongMarked(song.id, 'favourite');
    const next = !previous;
    store.setSongMarked(song.id, 'favourite', next);
    paintFav();
    if (status) status.textContent = next
      ? 'Saved to Favorites. Open Favorites on the Songs page to find it fast.'
      : 'Removed from Favorites.';
    if (undo) undo.push('favourite', () => {
      store.setSongMarked(song.id, 'favourite', previous);
      paintFav();
      if (status) status.textContent = previous ? 'Undid change. Favorite is back.' : 'Undid change. Favorite removed.';
      showToast(previous ? 'Undid change. Favorite is back.' : 'Undid change. Favorite removed.');
    });
  });
  learnBtn.addEventListener('click', () => {
    const previous = store.isSongMarked(song.id, 'learned');
    const next = !previous;
    store.setSongMarked(song.id, 'learned', next);
    paintLearn();
    if (status) status.textContent = next
      ? 'Marked as learned. The Learned filter on the Songs page finds it.'
      : 'Unmarked as learned.';
    if (undo) undo.push('learned mark', () => {
      store.setSongMarked(song.id, 'learned', previous);
      paintLearn();
      if (status) status.textContent = previous ? 'Undid change. Marked as learned again.' : 'Undid change. Learned mark removed.';
      showToast(previous ? 'Undid change. Learned mark is back.' : 'Undid change. Learned mark removed.');
    });
  });
  paintFav();
  paintLearn();
  paintSet();
  return () => {};
}

function bindSongTools(view, song, cleanupSectionLoop, undo) {
  const root = view.querySelector('[data-key-changer]');
  if (!root) return () => {};
  const downBtn = root.querySelector('[data-key-down]');
  const upBtn = root.querySelector('[data-key-up]');
  const resetBtn = root.querySelector('[data-key-reset]');
  const nowVal = root.querySelector('[data-key-now-value]');
  const moveEl = root.querySelector('[data-key-move]');
  const tagEl = root.querySelector('[data-key-offset-tag]');
  const statusEl = root.querySelector('[data-key-status]');
  const capoSelect = root.querySelector('[data-capo-select]');
  const capoReset = root.querySelector('[data-capo-reset]');
  const capoLine = root.querySelector('[data-capo-line]');
  const capoActions = root.querySelector('[data-capo-actions]');
  const showCapoBtn = root.querySelector('[data-show-capo-shapes]');
  const backBtn = root.querySelector('[data-show-key-shapes]');
  const capoFallbackNote = root.querySelector('[data-capo-fallback-note]');
  const capoBody = view.querySelector('[data-capo-body]');
  const hardestEl = view.querySelector('[data-song-hardest-chord]');
  const factValue = view.querySelector('[data-key-fact-value]');
  const factSub = view.querySelector('[data-key-fact-sub]');
  const chartNotes = [...view.querySelectorAll('[data-chart-key-note]')];
  const easyPattern = view.querySelector('[data-easy-pattern-text]');
  const baseKey = keyInfo(song, 0);
  const baseCapo = baseKey.baseCapo || 0;
  const standardTuning = isStandardTuning(song);
  const originalDetail = baseKey.derived
    ? `Original key: not noted (first chord ${baseKey.firstChord}${baseCapo ? ` with capo ${baseCapo}` : ''}).`
    : `Original key: ${baseKey.originalSimple}.`;
  let offset = 0;
  let manualCapo = 0;
  let capoShown = false;
  let knownShapesApplied = false;
  let summaryExpanded = false;
  const summarySection = view.querySelector('[data-chord-summary]');
  const summaryListEl = summarySection ? summarySection.querySelector('[data-chord-summary-list]') : null;
  const summaryTotalEl = summarySection ? summarySection.querySelector('[data-chord-summary-total]') : null;
  const summaryToggleEl = summarySection ? summarySection.querySelector('[data-chord-summary-toggle]') : null;
  const matchSection = view.querySelector('[data-song-chord-matches]');
  const matchListEl = matchSection ? matchSection.querySelector('[data-song-chord-matches-list]') : null;
  const matchMoreEl = matchSection ? matchSection.querySelector('[data-song-chord-matches-more]') : null;
  const matchEmptyEl = matchSection ? matchSection.querySelector('[data-song-chord-matches-empty]') : null;
  const matchCountEl = matchSection ? matchSection.querySelector('[data-song-chord-matches-count]') : null;
  let matchLimit = CHORD_MATCHES_PAGE_SIZE;
  let matchNames = [];
  let matchSignature = '';

  function paintChordSummary(entries = chartChordSummaryEntries(song, shapeFor)) {
    if (!summarySection || !summaryListEl) return;
    if (summaryTotalEl) {
      summaryTotalEl.textContent = `${entries.length} ${entries.length === 1 ? 'chord' : 'chords'}`;
    }
    const visibleCount = summaryExpanded ? entries.length : CHORD_SUMMARY_VISIBLE_LIMIT;
    summaryListEl.innerHTML = entries.slice(0, visibleCount).map(chordSummaryRowMarkup).join('');
    if (summaryToggleEl) {
      const canExpand = entries.length > CHORD_SUMMARY_VISIBLE_LIMIT;
      summaryToggleEl.hidden = !canExpand;
      summaryToggleEl.setAttribute('aria-expanded', summaryExpanded ? 'true' : 'false');
      summaryToggleEl.textContent = canExpand
        ? (summaryExpanded ? `Show first ${CHORD_SUMMARY_VISIBLE_LIMIT}` : `Show all ${entries.length} chords`)
        : '';
    }
    summarySection.dataset.chordSummaryExpanded = summaryExpanded ? 'true' : 'false';
  }

  function paintChordMatches(names) {
    if (!matchSection || !matchListEl) return;
    matchNames = Array.isArray(names) ? names : [];
    const signature = matchNames.slice().sort().join('\u0001');
    if (signature !== matchSignature) {
      matchSignature = signature;
      matchLimit = CHORD_MATCHES_PAGE_SIZE;
    }
    const matches = songsWithTheseChords(song, matchNames);
    const visible = matches.slice(0, matchLimit);
    const total = matches.length;
    matchListEl.innerHTML = visible.map(songChordMatchRowMarkup).join('');
    matchListEl.hidden = total === 0;
    if (matchEmptyEl) matchEmptyEl.hidden = total > 0;
    if (matchCountEl) matchCountEl.textContent = `${total} ${total === 1 ? 'song' : 'songs'}`;
    if (matchMoreEl) {
      const hasMore = total > visible.length;
      matchMoreEl.hidden = !hasMore;
      matchMoreEl.disabled = !hasMore;
    }
    matchSection.dataset.songChordMatchesTotal = String(total);
    matchSection.dataset.songChordMatchesShown = String(visible.length);
  }

  function suggestedCapo() {
    return standardTuning ? capoForOriginalShapes(song, offset) : 0;
  }

  function activeCapo() {
    const suggested = suggestedCapo();
    if (capoShown && suggested > 0) return suggested;
    return manualCapo > 0 ? manualCapo : 0;
  }

  function shapeFor(name) {
    const capo = activeCapo();
    if (capo > 0) return capoShapeForName(name, offset + baseCapo - capo, true);
    return {
      name: offset === 0 ? name : transposeChordName(name, offset),
      fallback: false,
      from: name
    };
  }

  function addFallback(fallbackMap, shape) {
    if (!shape || !shape.fallback || !shape.from || !shape.name) return;
    if (!fallbackMap.has(shape.from)) fallbackMap.set(shape.from, { from: shape.from, to: shape.name });
  }

  function easySwapFor(chord, originalName, plan) {
    if (!chord || !Array.isArray(chord.frets) || !chord.frets.length) return chord;
    const info = plan && plan.get(originalName);
    if (!info || info.status !== 'changed') return chord;
    const shape = libraryEasyShapeForName(chord.name);
    if (!shape) return chord;
    return {
      ...chord,
      id: `${chord.id || chord.name}:easy-swap`,
      name: chord.name,
      full: chord.full || chord.name,
      group: 'open',
      frets: shape.frets.slice(),
      fingers: Array.isArray(shape.fingers) ? shape.fingers.slice() : [],
      barre: shape.barre || null,
      startFret: shape.startFret,
      variant: 'Easy',
      easyShape: null,
      tip: 'Easy shape from the chord library.'
    };
  }

  function sync() {
    const info = keyInfo(song, offset);
    const suggested = suggestedCapo();
    const capo = activeCapo();
    const capoActive = capo > 0;
    const shapeSteps = capoActive ? offset + baseCapo - capo : offset;
    if (nowVal) nowVal.textContent = info.simple;
    if (tagEl) {
      const size = Math.abs(offset);
      tagEl.textContent = offset !== 0
        ? (capoActive ? `Capo ${capo}` : `${size} half ${size === 1 ? 'step' : 'steps'} ${offset > 0 ? 'up' : 'down'}`)
        : (capoActive ? `Capo ${capo}` : 'Original key');
    }
    root.classList.toggle('is-changed', offset !== 0 || capoActive);
    if (moveEl) {
      if (offset === 0 && !capoActive) {
        moveEl.hidden = true;
        moveEl.textContent = '';
      } else {
        moveEl.hidden = false;
        moveEl.textContent = capoActive
          ? `Chart changed: capo ${capo} shapes. It will sound in ${info.simple}. ${originalDetail}`
          : `Chart changed: moved ${transposeWords(offset)}. ${originalDetail}`;
      }
    }
    if (downBtn) downBtn.disabled = offset <= -MAX_KEY_STEPS;
    if (upBtn) upBtn.disabled = offset >= MAX_KEY_STEPS;
    if (resetBtn) resetBtn.disabled = offset === 0 && capo === 0;
    if (factValue && song.key) {
      factValue.textContent = offset === 0 ? song.key : info.compact;
      if (factSub) {
        if (offset === 0) {
          factSub.textContent = capoActive ? `${song.tuning.name} tuning · Capo ${capo}` : `${song.tuning.name} tuning`;
        } else {
          factSub.textContent = `${info.simple} · Original key: ${baseKey.originalSimple}${capoActive ? ` · Capo ${capo}` : ''}`;
        }
      }
    }
    chartNotes.forEach((note) => {
      note.hidden = offset === 0 && !capoActive;
      if (offset === 0 && !capoActive) {
        note.textContent = '';
      } else {
        note.textContent = capoActive
          ? `Chart changed: capo ${capo} shapes. It will sound in ${info.simple}. ${originalDetail}`
          : `Chart changed: chords are now in ${info.simple}. ${originalDetail}`;
      }
    });
    const fallbackMap = new Map();
    view.querySelectorAll('[data-orig-chord]').forEach((el) => {
      const original = el.dataset.origChord;
      if (!original) return;
      const shape = shapeFor(original);
      const shown = shape.name || original;
      const labelEl = el.querySelector('.wc-chord-name');
      if (labelEl) labelEl.textContent = shown;
      else el.textContent = shown;
      if (el.hasAttribute('data-wc-chord')) {
        const easyStatus = el.dataset.easyStatus || '';
        el.setAttribute('aria-label', easyStatus === 'changed'
          ? `Choose a shape for ${shown}. Easy shape swapped in.`
          : easyStatus === 'none'
            ? `Choose a shape for ${shown}. No easier shape saved.`
            : `Choose a shape for ${shown}`);
      } else if (el.hasAttribute('data-strip-chord')) {
        el.setAttribute('aria-label', `Choose a shape for ${shown}`);
      }
      if (shape.fallback) {
        el.dataset.capoFallback = shape.name;
        addFallback(fallbackMap, shape);
      } else {
        delete el.dataset.capoFallback;
      }
    });
    const easyOnNow = store.getSongEasyVersion(song.id);
    const easyPlanNow = easyOnNow ? buildEasyVersionPlan(song) : null;
    const usedGrid = view.querySelector('[data-chord-grid="used"]');
    if (usedGrid) {
      if (capoActive) {
        const sourceChords = song.chords || [];
        const refs = sourceChords.map((chord) => {
          const origName = typeof chord === 'string' ? chord : chord && chord.name;
          if (!origName) return null;
          const shape = capoShapeForName(origName, shapeSteps, true);
          addFallback(fallbackMap, shape);
          if (!shape.name) return null;
          const obj = capoChordObject(shape.name);
          return obj ? easySwapFor(obj, origName, easyPlanNow) : null;
        }).filter(Boolean);
        usedGrid.innerHTML = chordGrid(refs, { showTuning: false, savedShapes: store.getChordShapes() });
      } else if (offset === 0) {
        usedGrid.innerHTML = chordGrid(transposedChordsForSong(song, 0).map((chord) => chordForEasyDisplay(chord, easyPlanNow)), {
          showTuning: Boolean(song.chords.some((chord) => chord.tuning)),
          savedShapes: store.getChordShapes()
        });
      } else {
        const refs = (song.chords || []).map((origChord) => {
          const origName = typeof origChord === 'string' ? origChord : origChord && origChord.name;
          const chord = transposedChordForSong(song, origChord, offset);
          if (!chord) return null;
          return easySwapFor(chord, origName, easyPlanNow);
        }).filter(Boolean);
        usedGrid.innerHTML = chordGrid(refs, {
          showTuning: Boolean(song.chords.some((chord) => chord.tuning)),
          savedShapes: store.getChordShapes()
        });
      }
    }
    if (hardestEl) {
      const names = songChordNames(song).map((name) => shapeFor(name).name).filter(Boolean);
      const hardest = hardestChordForNames(names);
      if (hardest) hardestEl.textContent = `Hardest chord here: ${hardest}.`;
    }
    const learnCard = view.querySelector('[data-song-learn-card]');
    if (learnCard) {
      const sectionEl = learnCard.querySelector('[data-learn-hardest-section]');
      const sectionName = hardestSectionForSections(buildPracticeSections(song), shapeSteps);
      if (sectionEl && sectionName) sectionEl.textContent = sectionName;
      const chordEl = learnCard.querySelector('[data-learn-hardest-chord]');
      if (chordEl) {
        const names = songChordNames(song).map((name) => shapeFor(name).name).filter(Boolean);
        const hardest = hardestChordForNames(names);
        if (hardest) chordEl.textContent = hardest;
      }
    }
    const easyGrid = view.querySelector('[data-chord-grid="easy"]');
    if (easyGrid) {
      if (capoActive) {
        const sourceNames = ((song.easyVersion && song.easyVersion.chords) || [])
          .map((chord) => (typeof chord === 'string' ? chord : chord && chord.name))
          .filter(Boolean);
        const refs = sourceNames.map((name) => {
          const shape = capoShapeForName(name, shapeSteps, true);
          addFallback(fallbackMap, shape);
          return shape.name ? capoChordObject(shape.name) : null;
        }).filter(Boolean);
        easyGrid.innerHTML = chordGrid(refs, { compact: true });
      } else {
        easyGrid.innerHTML = chordGrid(transposedEasyChordsForSong(song, offset), { compact: true });
      }
    }
    if (easyPattern) {
      if (offset === 0 && !capoActive) {
        const names = transposedEasyNames(song, 0);
        easyPattern.textContent = (song.easyVersion && song.easyVersion.pattern) || `${names.join(' → ')} · 4 slow down-strums per chord`;
      } else {
        const names = ((song.easyVersion && song.easyVersion.chords) || [])
          .map((chord) => {
            const name = typeof chord === 'string' ? chord : chord && chord.name;
            return name ? shapeFor(name).name : '';
          })
          .filter(Boolean);
        easyPattern.textContent = `${names.join(' → ')} · 4 slow down-strums per chord`;
      }
    }
    if (capoBody) capoBody.innerHTML = capoBodyHTML(song, offset, capo);
    if (cleanupSectionLoop && typeof cleanupSectionLoop.setChords === 'function') {
      cleanupSectionLoop.setChords((name) => shapeFor(name).name, capo);
    }
    if (capoSelect) {
      capoSelect.value = String(capo);
      capoSelect.disabled = !standardTuning;
    }
    if (capoReset) capoReset.disabled = capo === 0;
    if (showCapoBtn) {
      showCapoBtn.hidden = !(suggested > 0 && capo !== suggested);
      showCapoBtn.disabled = !standardTuning;
    }
    if (backBtn) backBtn.hidden = !(capo > 0);
    if (capoActions) capoActions.hidden = !((suggested > 0 && capo !== suggested) || capo > 0);
    if (capoLine) {
      if (!standardTuning) {
        capoLine.hidden = false;
        capoLine.textContent = `Capo works in standard tuning only. This song is in ${song.tuning.name}.`;
      } else if (suggested > 0 && (capo === 0 || capo === suggested)) {
        capoLine.hidden = false;
        capoLine.textContent = `Capo ${suggested} and play the shapes shown.`;
      } else if (capo > 0) {
        const hasKnownKey = Boolean(String(song.key || '').trim());
        capoLine.hidden = false;
        capoLine.textContent = hasKnownKey
          ? `Capo ${capo}. Play these shapes. It will sound in ${info.simple}.`
          : `Capo ${capo}. Play these shapes.`;
      } else {
        capoLine.hidden = true;
        capoLine.textContent = '';
      }
    }
    if (capoFallbackNote) {
      const entries = [...fallbackMap.values()];
      if (capoActive && entries.length) {
        capoFallbackNote.hidden = false;
        capoFallbackNote.textContent = `Closest shapes in the same family: ${entries.map((entry) => `${entry.from} → ${entry.to}`).join(', ')}.`;
      } else {
        capoFallbackNote.hidden = true;
        capoFallbackNote.textContent = '';
      }
    }
    const summaryEntries = chartChordSummaryEntries(song, shapeFor);
    paintChordSummary(summaryEntries);
    paintChordMatches(summaryEntries.map((entry) => entry.name));
    const knownSection = view.querySelector('[data-song-know]');
    if (knownSection && (capoActive || offset !== 0 || knownShapesApplied)) {
      const knownNames = songChartChordNames(song).map((name) => shapeFor(name).name).filter(Boolean);
      knownSection.outerHTML = songKnownChordsMarkup(song, knownNames);
      knownShapesApplied = capoActive || offset !== 0;
    }
    const songView = view.querySelector('.song-view');
    if (songView) {
      songView.dataset.keyOffset = String(offset);
      songView.dataset.capo = String(capo);
      songView.dataset.capoShown = capoShown ? 'on' : 'off';
    }
  }

  function currentState() {
    return { offset, manualCapo, capoShown };
  }

  function applyState(state, message = '') {
    offset = Math.max(-MAX_KEY_STEPS, Math.min(MAX_KEY_STEPS, Number(state && state.offset) || 0));
    manualCapo = clampCapoFret(state && state.manualCapo);
    capoShown = Boolean(state && state.capoShown);
    sync();
    if (statusEl && message) statusEl.textContent = message;
  }

  function setOffset(next, message = '') {
    const clamped = Math.max(-MAX_KEY_STEPS, Math.min(MAX_KEY_STEPS, next));
    offset = clamped;
    if (capoShown) {
      const suggested = suggestedCapo();
      if (suggested > 0) manualCapo = suggested;
      else {
        capoShown = false;
        manualCapo = 0;
      }
    }
    sync();
    if (statusEl) {
      if (message) {
        statusEl.textContent = message;
      } else if (offset === 0 && activeCapo() === 0) {
        statusEl.textContent = 'Back to the original key. The chord chart is reset.';
      } else if (offset === 0) {
        statusEl.textContent = `Key is still original. Capo ${activeCapo()} shapes are shown.`;
      } else {
        statusEl.textContent = `Chart changed to ${keyInfo(song, offset).simple}. Moved ${transposeWords(offset)} from the ${baseKey.derived ? 'original chart' : 'original key'}.`;
      }
    }
  }

  function changeOffset(next) {
    const previous = currentState();
    const clamped = Math.max(-MAX_KEY_STEPS, Math.min(MAX_KEY_STEPS, next));
    if (clamped === offset) return;
    setOffset(clamped);
    if (undo) undo.push('key change', () => {
      applyState(previous, `Undid key change. Chart is back to ${keyInfo(song, previous.offset).simple}.`);
      showToast(`Undid key change. Back to ${keyInfo(song, previous.offset).simple}.`);
    });
  }

  function setCapoState(nextManual, nextShown, message = '') {
    manualCapo = clampCapoFret(nextManual);
    capoShown = Boolean(nextShown);
    sync();
    if (statusEl) {
      const capo = activeCapo();
      if (message) statusEl.textContent = message;
      else if (capo === 0) statusEl.textContent = 'No capo. The chord shapes are back as written.';
      else statusEl.textContent = `Capo set to ${capo}.`;
    }
  }

  function changeCapo(next) {
    const previous = currentState();
    const clamped = clampCapoFret(next);
    if (clamped === manualCapo && !capoShown) return;
    setCapoState(clamped, false);
    if (undo) undo.push('capo change', () => {
      const wasZero = previous.manualCapo === 0 && !previous.capoShown;
      applyState(previous, wasZero ? 'Undid capo change. Capo is back to 0.' : `Undid capo change. Capo is back to ${previous.manualCapo}.`);
      showToast(wasZero ? 'Undid capo change. Capo is back to 0.' : `Undid capo change. Capo is back to ${previous.manualCapo}.`);
    });
  }

  const onReset = () => {
    const previous = currentState();
    if (offset === 0 && manualCapo === 0 && !capoShown) return;
    summaryExpanded = false;
    applyState({ offset: 0, manualCapo: 0, capoShown: false }, 'Back to the original key. The chord chart is reset.');
    if (undo) undo.push('key reset', () => {
      applyState(previous, 'Undid reset.');
      showToast('Undid reset.');
    });
  };

  const onShowCapoShapes = () => {
    const suggested = suggestedCapo();
    if (suggested <= 0) return;
    const previous = currentState();
    manualCapo = suggested;
    capoShown = true;
    sync();
    if (statusEl) statusEl.textContent = `Now showing capo ${suggested} shapes. They sound in ${keyInfo(song, offset).simple}.`;
    if (undo) undo.push('capo shapes', () => {
      applyState(previous, 'Undid capo shapes.');
      showToast('Undid capo shapes.');
    });
  };

  const onBackToKeyShapes = () => {
    const previous = currentState();
    manualCapo = 0;
    capoShown = false;
    sync();
    if (statusEl) statusEl.textContent = `Showing key shapes in ${keyInfo(song, offset).simple}.`;
    if (undo) undo.push('capo shapes', () => {
      applyState(previous, 'Undid shape change.');
      showToast('Undid shape change.');
    });
  };

  const onCapoSelect = () => changeCapo(Number(capoSelect ? capoSelect.value : 0));
  const onCapoReset = () => changeCapo(0);
  if (capoSelect) capoSelect.addEventListener('change', onCapoSelect);
  if (capoReset) capoReset.addEventListener('click', onCapoReset);
  if (showCapoBtn) showCapoBtn.addEventListener('click', onShowCapoShapes);
  if (backBtn) backBtn.addEventListener('click', onBackToKeyShapes);
  const onSummaryToggle = () => {
    summaryExpanded = !summaryExpanded;
    paintChordSummary();
  };
  if (summaryToggleEl) summaryToggleEl.addEventListener('click', onSummaryToggle);
  const onMatchesMore = () => {
    matchLimit += CHORD_MATCHES_PAGE_SIZE;
    paintChordMatches(matchNames);
  };
  if (matchMoreEl) matchMoreEl.addEventListener('click', onMatchesMore);
  downBtn.addEventListener('click', () => changeOffset(offset - 1));
  upBtn.addEventListener('click', () => changeOffset(offset + 1));
  resetBtn.addEventListener('click', onReset);
  const onEasyChange = () => sync();
  view.addEventListener('loud:song-easy-change', onEasyChange);
  sync();
  return () => {
    view.removeEventListener('loud:song-easy-change', onEasyChange);
    if (summaryToggleEl) summaryToggleEl.removeEventListener('click', onSummaryToggle);
    if (matchMoreEl) matchMoreEl.removeEventListener('click', onMatchesMore);
    if (capoSelect) capoSelect.removeEventListener('change', onCapoSelect);
    if (capoReset) capoReset.removeEventListener('click', onCapoReset);
    if (showCapoBtn) showCapoBtn.removeEventListener('click', onShowCapoShapes);
    if (backBtn) backBtn.removeEventListener('click', onBackToKeyShapes);
  };
}

const RECENT_SONGS_ROW_LIMIT = 6;

function recentHistoryCardData(entry) {
  const id = String(entry && entry.id || '').trim();
  const title = String(entry && entry.title || '').trim();
  const artist = String(entry && entry.artist || '').trim();
  if (!id || !title || !artist) return null;
  const song = SONG_BY_ID.get(id) || CHART_BY_KEY.get(songKey(artist, title)) || null;
  const count = song ? chartChordCount(song) : 0;
  const hasCount = Boolean(song) && Number.isFinite(count) && count > 0 && count < Number.MAX_SAFE_INTEGER;
  const firstChord = song ? (chartChords(song)[0] || '') : '';
  const countText = hasCount ? `${count} ${count === 1 ? 'chord' : 'chords'}` : '';
  const firstText = firstChord ? `Starts on ${firstChord}` : '';
  const metaText = [countText, firstText].filter(Boolean).join(' · ') || 'Chord count not listed';
  return { id, title, artist, count: hasCount ? count : 0, hasCount, firstChord, countText, firstText, metaText };
}

function recentHistoryCardMarkup(item, handed) {
  const href = `#/songs/${encodeURIComponent(item.id)}`;
  const metaParts = [];
  if (item.countText) metaParts.push(`<span class="songs-recent-chords" data-songs-recent-chords-text>${esc(item.countText)}</span>`);
  if (item.firstText) metaParts.push(`<span class="songs-recent-first-chord" data-songs-recent-first-chord-text>${esc(item.firstText)}</span>`);
  const meta = metaParts.length ? metaParts.join('<span class="songs-recent-meta-sep" aria-hidden="true"> · </span>') : 'Chord count not listed';
  const aria = `${item.title} by ${item.artist}. ${item.metaText}. Open song`;
  return `<li class="songs-recent-item" data-songs-recent-item>
    <a class="songs-recent-card" href="${href}" data-songs-recent-card data-songs-recent-id="${esc(item.id)}" data-songs-recent-title="${esc(item.title)}" data-songs-recent-artist="${esc(item.artist)}" data-songs-recent-chords="${item.hasCount ? item.count : ''}" data-songs-recent-first-chord="${esc(item.firstChord)}" data-handed="${handed}" aria-label="${esc(aria)}">
      <span class="songs-recent-copy">
        <strong class="songs-recent-song-title">${esc(item.title)}</strong>
        <span class="songs-recent-song-artist">${esc(item.artist)}</span>
        <span class="songs-recent-song-meta">${meta}</span>
      </span>
      <span class="songs-recent-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>
  </li>`;
}

function recentHistoryRowMarkup(history, expanded, handed) {
  const items = history.map(recentHistoryCardData).filter(Boolean);
  if (!items.length) return '';
  const shown = expanded ? items : items.slice(0, RECENT_SONGS_ROW_LIMIT);
  const expandedAttr = expanded ? 'true' : 'false';
  return `<section class="sheet songs-recent" data-songs-recent data-songs-recent-total="${items.length}" data-songs-recent-shown="${shown.length}" data-songs-recent-expanded="${expandedAttr}" data-handed="${handed}" aria-labelledby="songs-recent-title">
        <div class="songs-recent-head">
          <h2 class="songs-recent-title" id="songs-recent-title">Songs you played last</h2>
          <button type="button" class="songs-recent-see-all" data-songs-recent-see-all aria-expanded="${expandedAttr}" aria-controls="songs-recent-list">See all</button>
        </div>
        <ol class="songs-recent-list" id="songs-recent-list" data-songs-recent-list>${shown.map((item) => recentHistoryCardMarkup(item, handed)).join('')}</ol>
      </section>`;
}

export function renderSongs(view, options = {}) {
  if (options.chordFilter) {
    BROWSER.view = 'all';
    BROWSER.query = '';
    BROWSER.bandQuery = '';
    BROWSER.bandPlay = false;
    BROWSER.filters = { ...emptyFilters(), chord: normalizeChordFilter(options.chordFilter) };
  } else if (options.chordFilter === null && BROWSER.filters.chord) {
    BROWSER.filters.chord = '';
  }
  BROWSER.sort = normalizeSongSort(BROWSER.sort);
  if (options.initialView) BROWSER.view = options.initialView;
  const entries = songEntries();
  refreshNoteStatusCache();
  const artists = artistValues();
  const keys = keyValues();
  const filter = BROWSER.filters;
  const favCount = entries.filter(isFavouriteEntry).length;
  const statusCounts = getSongStatusCounts();
  const setlist = store.getSetlist();
  const setlistCount = setlist.songs.length;
  prepareKnownFilter();
  const recentCount = recentlyAddedMatchCount();
  let recentSearches = readRecentSearches();
  const recentHistory = getRecentSongHistory();
  let recentExpanded = false;
  let visibleCount = SONG_PAGE_SIZE;
  const initial = browserParts(visibleCount);
  const initialProgress = browserProgress();
  const activeCount = activeFilterCount();
  const initialKnownCount = currentKnownMatchCount();

  view.innerHTML = `
    ${topbar(`${entries.length} songs`)}
    <header class="page-head songs-head">
      <div class="songs-head-row">
        <div class="songs-head-copy">
          <p class="eyebrow">Song room</p>
          <h1 class="page-title">Songs</h1>
        </div>
        <div class="songs-head-actions">
          <button type="button" class="btn btn-secondary songs-surprise-btn band-random-btn" data-band-random-header${BROWSER.view === 'bands' ? ' hidden' : ''} aria-label="Pick a random band from the full library">${icon('bolt')} Random band</button>
          <button type="button" class="btn btn-secondary songs-surprise-btn songs-random-btn" data-songs-random data-songs-surprise aria-label="Pick a random song from the whole library">${icon('bolt')} Random song</button>
        </div>
      </div>
      <p class="page-lede">Start with all songs. Search, filter by band, key or difficulty, or open Favorites. Ready songs open a full chart, lane and easy acoustic version.</p>
    </header>

    <details class="songs-help" data-songs-help>
      <summary>
        <span class="songs-help-title">${icon('info')} Help: difficulty, key, capo and favorites</span>
        <span class="songs-help-chev" aria-hidden="true">${icon('arrowRight')}</span>
      </summary>
      <div class="songs-help-body">
        <dl>
          <div><dt>Difficulty</dt><dd>Easy has open chords and simple changes. Medium adds barre chords (one finger across strings) or faster changes. Hard has fast changes and harder shapes.</dd></div>
          <div><dt>Key</dt><dd>The key is the home sound of a song. Open a song and use Key changer to move it up or down in half steps. One half step is one fret.</dd></div>
          <div><dt>Capo</dt><dd>A capo is a clamp that holds the strings at a fret. Capo finder tells you where to put it and which easy shapes to play so you stay in the song's key. It works in standard tuning only.</dd></div>
          <div><dt>Favorites</dt><dd>Tap the heart on a song to save it. Open Favorites to see saved songs fast. Tap Mark as learned on a song page when you can play it. Everything saves on this phone and works offline.</dd></div>
        </dl>
      </div>
    </details>

    <a class="sheet songs-finder-card" href="#/songs-i-can-play" data-songs-finder-link>
      <span class="songs-finder-icon" aria-hidden="true">${icon('songs')}</span>
      <span class="songs-finder-copy">
        <strong>Songs I can play now</strong>
        <small>Pick the chords you know. See songs that use only those chords.</small>
      </span>
      <span class="songs-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <div data-songs-reach-slot></div>

    <a class="sheet songs-finder-card songs-setlist-card" href="#/setlist" data-songs-setlist-link>
      <span class="songs-finder-icon" aria-hidden="true">${icon('pick')}</span>
      <span class="songs-finder-copy">
        <strong>${esc(setlist.name)}</strong>
        <small>${setlistCount ? `${setlistCount} ${setlistCount === 1 ? 'song' : 'songs'} saved. Open your setlist to reorder, rename or start the set.` : 'Build a set for your next practice or gig. Add songs from here or from any song page.'}</small>
      </span>
      <span class="songs-finder-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>

    <section class="song-browser" aria-label="Song browser">
      <label class="song-search" for="song-search-input">
        <span class="song-search-label">Search</span>
        <input id="song-search-input" type="search" inputmode="search" autocomplete="off" spellcheck="false" placeholder="Search song, band or artist" value="${esc(BROWSER.query)}" data-song-search aria-label="Search song, band or artist">
      </label>
      <div class="recent-searches" data-recent-searches role="group" aria-label="Recent searches" hidden>
        <div class="recent-searches-head">
          <span class="recent-searches-label">Recent searches</span>
          <button type="button" class="recent-searches-clear" data-recent-searches-clear>Clear</button>
        </div>
        <div class="recent-searches-chips" data-recent-searches-chips></div>
      </div>
      <div class="song-views" role="tablist" aria-label="Song views">
        <button type="button" class="song-view-btn${BROWSER.view === 'all' ? ' is-active' : ''}" role="tab" aria-selected="${BROWSER.view === 'all' ? 'true' : 'false'}" data-song-view="all">
          All songs <span class="song-view-count">${entries.length}</span>
        </button>
        <button type="button" class="song-view-btn${BROWSER.view === 'favourites' ? ' is-active' : ''}" role="tab" aria-selected="${BROWSER.view === 'favourites' ? 'true' : 'false'}" data-song-view="favourites">
          Favorites <span class="song-view-count" data-fav-count>${favCount}</span>
        </button>
        <button type="button" class="song-view-btn${BROWSER.view === 'bands' ? ' is-active' : ''}" role="tab" aria-selected="${BROWSER.view === 'bands' ? 'true' : 'false'}" data-song-view="bands">
          Bands <span class="song-view-count">${totalBandCount()}</span>
        </button>
      </div>
      ${recentHistoryRowMarkup(recentHistory, recentExpanded, store.getLeftHanded() ? 'left' : 'right')}
      ${bandSearchPanelHTML()}
      <div class="browser-progress" data-browser-progress>
        <div class="browser-progress-label"><span data-progress-label>${esc(initialProgress.label)}</span><strong data-progress-text>${esc(initialProgress.text)}</strong></div>
        <div class="progress" aria-hidden="true"><span data-progress-bar style="width:${initialProgress.pct}%"></span></div>
      </div>
      <div class="song-filters" data-song-filters>
        <div class="song-filter-grid">
          <label class="song-filter-field" for="song-filter-artist">
            <span class="song-filter-label">Artist or band</span>
            <select id="song-filter-artist" data-song-filter="artist">
              <option value="">Any artist</option>
              ${artists.map((name) => `<option value="${esc(name)}"${filter.artist === name ? ' selected' : ''}>${esc(name)}</option>`).join('')}
            </select>
          </label>
          <label class="song-filter-field" for="song-filter-difficulty">
            <span class="song-filter-label">Difficulty</span>
            <select id="song-filter-difficulty" data-song-filter="difficulty">
              <option value="">Any difficulty</option>
              ${['Easy', 'Medium', 'Hard'].map((name) => `<option value="${name}"${filter.difficulty === name ? ' selected' : ''}>${name}</option>`).join('')}
            </select>
          </label>
          <label class="song-filter-field" for="song-filter-tuning">
            <span class="song-filter-label">Tuning</span>
            <select id="song-filter-tuning" data-song-filter="tuning">
              <option value="">Any tuning</option>
              <option value="standard"${filter.tuning === 'standard' ? ' selected' : ''}>Standard tuning</option>
              <option value="other"${filter.tuning === 'other' ? ' selected' : ''}>Other tunings</option>
            </select>
          </label>
          <label class="song-filter-field" for="song-filter-key">
            <span class="song-filter-label">Key</span>
            <select id="song-filter-key" data-song-filter="key">
              <option value="">Any key</option>
              ${keys.map((key) => `<option value="${esc(key)}"${filter.key === key ? ' selected' : ''}>${esc(simpleKeyLabel(key))}</option>`).join('')}
              <option value="__none__"${filter.key === '__none__' ? ' selected' : ''}>No key noted</option>
            </select>
          </label>
          <label class="song-filter-field" for="song-filter-chord-limit">
            <span class="song-filter-label">Chords in song</span>
            <select id="song-filter-chord-limit" data-song-filter="chordLimit">
              <option value=""${filter.chordLimit === '' ? ' selected' : ''}>Any chords</option>
              <option value="4"${filter.chordLimit === '4' ? ' selected' : ''}>4 chords or fewer</option>
              <option value="3"${filter.chordLimit === '3' ? ' selected' : ''}>3 chords or fewer</option>
              <option value="2"${filter.chordLimit === '2' ? ' selected' : ''}>2 chords or fewer</option>
            </select>
          </label>
        </div>
        <div class="song-sort-row" data-song-sort-row>
          <div class="song-sort-field" data-song-sort-field>
            <span class="song-filter-label" id="song-sort-label">Sort</span>
            <button type="button" class="song-sort-btn" data-song-sort-button aria-haspopup="true" aria-expanded="false" aria-controls="song-sort-menu" aria-labelledby="song-sort-label song-sort-value">
              <span class="song-sort-value" id="song-sort-value" data-song-sort-label>Sort: ${esc(songSortLabel(BROWSER.sort))}</span>
            </button>
            <div class="song-sort-menu" id="song-sort-menu" data-song-sort-menu role="group" aria-label="Sort songs" hidden>
              ${SONG_SORT_OPTIONS.map((option) => `<button type="button" class="song-sort-option${BROWSER.sort === option.value ? ' is-active' : ''}" data-song-sort-option="${option.value}" aria-pressed="${BROWSER.sort === option.value ? 'true' : 'false'}">${esc(option.label)}</button>`).join('')}
            </div>
          </div>
          <div class="song-sort-chips" role="group" aria-label="Quick filters">
            <button type="button" class="song-filter-chip song-beginner-chip${filter.chordLimit === '4' ? ' is-on' : ''}" data-song-beginner-filter data-song-filter-toggle="fewChords" aria-pressed="${filter.chordLimit === '4' ? 'true' : 'false'}">${icon('grid')} 4 chords or fewer</button>
            <button type="button" class="song-filter-chip song-now-chip${filter.known ? ' is-on' : ''}" data-song-filter-toggle="known" aria-pressed="${filter.known ? 'true' : 'false'}">${icon('grid')} Songs I can play now <span class="song-filter-count" data-known-filter-count>${initialKnownCount}</span></button>
          </div>
        </div>
        <div class="song-filter-chips" role="group" aria-label="Quick filters">
          <button type="button" class="song-filter-chip${filter.status === 'learning' ? ' is-on' : ''}" data-song-filter-toggle="learning" data-song-status-filter="learning" aria-pressed="${filter.status === 'learning' ? 'true' : 'false'}">${icon('learn')} Learning <span class="song-filter-count" data-learning-filter-count>${statusCounts.learning}</span></button>
          <button type="button" class="song-filter-chip${filter.status === 'almost' ? ' is-on' : ''}" data-song-filter-toggle="almost" data-song-status-filter="almost" aria-pressed="${filter.status === 'almost' ? 'true' : 'false'}">${icon('clock')} Almost <span class="song-filter-count" data-almost-filter-count>${statusCounts.almost}</span></button>
          <button type="button" class="song-filter-chip${filter.status === 'got-it' ? ' is-on' : ''}" data-song-filter-toggle="got-it" data-song-status-filter="got-it" aria-pressed="${filter.status === 'got-it' ? 'true' : 'false'}">${icon('check')} Got it <span class="song-filter-count" data-got-it-filter-count>${statusCounts['got-it']}</span></button>
          <button type="button" class="song-filter-chip${filter.learned ? ' is-on' : ''}" data-song-filter-toggle="learned" aria-pressed="${filter.learned ? 'true' : 'false'}">${icon('check')} Learned</button>
          <button type="button" class="song-filter-chip${filter.favourite ? ' is-on' : ''}" data-song-filter-toggle="favourite" aria-pressed="${filter.favourite ? 'true' : 'false'}">${icon('heart')} Favorite</button>
          <button type="button" class="song-filter-chip${filter.new ? ' is-on' : ''}" data-song-filter-toggle="new" aria-pressed="${filter.new ? 'true' : 'false'}">${icon('bolt')} New</button>
          <button type="button" class="song-filter-chip${filter.recent ? ' is-on' : ''}" data-song-filter-toggle="recent" aria-pressed="${filter.recent ? 'true' : 'false'}">${icon('clock')} Recently added <span class="song-filter-count" data-recent-filter-count>${recentCount}</span></button>
        </div>
        <div class="song-filter-foot">
          <span class="song-filter-active" data-filter-active>${activeCount ? `${activeCount} filter${activeCount === 1 ? '' : 's'} on` : 'No filters on'}</span>
          <button type="button" class="song-clear-btn" data-song-clear-filters${activeCount ? '' : ' disabled'}>Clear all filters</button>
        </div>
      </div>
      <p class="song-count" data-song-count aria-live="polite">${esc(initial.count)}</p>
    </section>

    ${knownFilterNoteHTML()}

    <div class="known-filter-note chord-filter-note" data-chord-filter-note${filter.chord ? '' : ' hidden'}>
      <span class="known-filter-set">Songs with chord: <strong data-chord-filter-name>${esc(filter.chord)}</strong></span>
      <span class="known-filter-count" data-chord-filter-count></span>
      <button type="button" class="known-filter-change chord-filter-clear" data-chord-filter-clear>Clear chord filter</button>
    </div>

    <section class="song-list song-browser-list" aria-label="Song list" data-song-list>
      ${initial.html}
    </section>

    <p class="songs-top-link-row" data-songs-top-link-row${BROWSER.view === 'bands' ? ' hidden' : ''}>
      <a class="songs-top-link" href="#/songs" data-songs-top-link>Back to top</a>
    </p>

    <p class="page-note">Ready songs have a full practice chart: chords in playing order, easy and full shapes where needed, an easy acoustic version, chord changes in order, and a scrolling lane with fret numbers. Charts use main chords and original patterns. No lyrics. No copied tabs. Every song in the library has a full chart.</p>`;

  const listEl = view.querySelector('[data-song-list]');
  let bandChunkTimer = null;
  let pendingBandJump = '';
  let activeBandPlan = null;
  let activeBandGroupMap = null;
  const topLinkRow = view.querySelector('[data-songs-top-link-row]');
  const topLink = view.querySelector('[data-songs-top-link]');
  const countEl = view.querySelector('[data-song-count]');
  const searchInput = view.querySelector('[data-song-search]');
  const recentEl = view.querySelector('[data-recent-searches]');
  const recentChipsEl = view.querySelector('[data-recent-searches-chips]');
  const recentClearEl = view.querySelector('[data-recent-searches-clear]');
  const recentRowEl = view.querySelector('[data-songs-recent]');
  const recentListEl = view.querySelector('[data-songs-recent-list]');
  const recentSeeAllEl = view.querySelector('[data-songs-recent-see-all]');
  const recentItems = recentHistory.map(recentHistoryCardData).filter(Boolean);
  const tabs = [...view.querySelectorAll('[data-song-view]')];
  const filterEls = [...view.querySelectorAll('[data-song-filter]')];
  const sortFieldEl = view.querySelector('[data-song-sort-field]');
  const sortButton = view.querySelector('[data-song-sort-button]');
  const sortMenu = view.querySelector('[data-song-sort-menu]');
  const sortLabelEl = view.querySelector('[data-song-sort-label]');
  const sortOptionEls = [...view.querySelectorAll('[data-song-sort-option]')];
  const toggleEls = [...view.querySelectorAll('[data-song-filter-toggle]')];
  const clearBtn = view.querySelector('[data-song-clear-filters]');
  const activeEl = view.querySelector('[data-filter-active]');
  const favCountEl = view.querySelector('[data-fav-count]');
  const recentCountEl = view.querySelector('[data-recent-filter-count]');
  const randomBtn = view.querySelector('[data-songs-random]');
  const bandRandomHeaderBtn = view.querySelector('[data-band-random-header]');
  const bandRandomBtns = [...view.querySelectorAll('[data-band-random], [data-band-random-header]')];
  const knownNoteEl = view.querySelector('[data-known-filter-note]');
  const knownChordsEl = view.querySelector('[data-known-chords]');
  const knownCountEl = view.querySelector('[data-known-count]');
  const knownFilterCountEl = view.querySelector('[data-known-filter-count]');
  const chordNoteEl = view.querySelector('[data-chord-filter-note]');
  const chordNoteNameEl = view.querySelector('[data-chord-filter-name]');
  const chordNoteCountEl = view.querySelector('[data-chord-filter-count]');
  const chordClearBtn = view.querySelector('[data-chord-filter-clear]');
  const bandSearchPanel = view.querySelector('[data-band-search-panel]');
  const bandSearchInput = view.querySelector('[data-band-search]');
  const bandSearchClear = view.querySelector('[data-band-search-clear]');
  const bandSearchCount = view.querySelector('[data-band-search-count]');
  const bandPlayToggle = view.querySelector('[data-band-play-toggle]');
  const bandPlayCount = view.querySelector('[data-band-play-count]');
  const reachSlot = view.querySelector('[data-songs-reach-slot]');
  let reachShown = REACH_PAGE_SIZE;
  let reachKey = '';
  let reachEntries = [];

  // The recent songs row reads loud.recentSongs.v1 once for this page visit.
  // See all expands the same list in place and writes nothing.
  const paintRecentRow = () => {
    if (!recentRowEl || !recentListEl) return;
    const handed = store.getLeftHanded() ? 'left' : 'right';
    const shown = recentExpanded ? recentItems : recentItems.slice(0, RECENT_SONGS_ROW_LIMIT);
    recentListEl.innerHTML = shown.map((item) => recentHistoryCardMarkup(item, handed)).join('');
    recentRowEl.dataset.songsRecentShown = String(shown.length);
    recentRowEl.dataset.songsRecentExpanded = recentExpanded ? 'true' : 'false';
    recentRowEl.dataset.handed = handed;
    if (recentSeeAllEl) {
      recentSeeAllEl.setAttribute('aria-expanded', recentExpanded ? 'true' : 'false');
      recentSeeAllEl.textContent = recentExpanded ? 'Show less' : 'See all';
    }
  };
  const onRecentSeeAll = () => {
    if (!recentRowEl) return;
    recentExpanded = !recentExpanded;
    paintRecentRow();
    if (recentSeeAllEl) {
      try { recentSeeAllEl.focus({ preventScroll: true }); } catch { /* keep focus */ }
    }
  };
  if (recentSeeAllEl) recentSeeAllEl.addEventListener('click', onRecentSeeAll);
  const syncRecentHanded = (leftHanded) => {
    if (!recentRowEl) return;
    const handed = leftHanded ? 'left' : 'right';
    recentRowEl.dataset.handed = handed;
    recentRowEl.querySelectorAll('[data-songs-recent-card]').forEach((card) => { card.dataset.handed = handed; });
  };
  const onRecentHanded = (event) => {
    const next = event && event.detail && typeof event.detail.leftHanded === 'boolean'
      ? event.detail.leftHanded
      : store.getLeftHanded();
    syncRecentHanded(next);
  };
  const onRecentHandedStorage = (event) => {
    if (event.key !== 'loud.leftHanded.v1' && event.key !== null) return;
    onRecentHanded();
  };
  window.addEventListener('loud:left-handed', onRecentHanded);
  window.addEventListener('storage', onRecentHandedStorage);

  const paintReach = () => {
    if (!reachSlot) return;
    const saved = readSavedKnownChordList();
    if (!saved.length) {
      reachKey = '';
      reachEntries = [];
      reachSlot.innerHTML = '';
      return;
    }
    const key = saved.join('\u0001');
    if (key !== reachKey) {
      reachKey = key;
      reachEntries = reachSongsFor(saved);
    }
    const total = reachEntries.length;
    const shown = Math.min(reachShown, total);
    const rows = reachEntries.slice(0, shown).map(reachRowMarkup).join('');
    const more = shown < total
      ? '<button type="button" class="btn btn-secondary songs-reach-more" data-reach-show-more>Show more</button>'
      : '';
    const body = total === 0
      ? '<p class="songs-reach-empty" data-songs-reach-empty>No songs yet. Mark the chords you know and more songs will show up here.</p>'
      : `<ol class="songs-reach-list" data-songs-reach-list>${rows}</ol>${more}`;
    reachSlot.innerHTML = `<section class="sheet songs-reach" data-songs-reach data-songs-reach-total="${total}" data-songs-reach-shown="${shown}" aria-labelledby="songs-reach-title">
      <h2 class="songs-reach-heading" id="songs-reach-title">Songs within reach</h2>
      <p class="songs-reach-intro" data-songs-reach-intro>You know every chord in these songs but one or two.</p>
      ${body}
    </section>`;
  };

  const onReachSlotClick = (event) => {
    const target = event.target;
    if (!target || typeof target.closest !== 'function' || !reachSlot) return;
    const moreBtn = target.closest('[data-reach-show-more]');
    if (moreBtn && reachSlot.contains(moreBtn)) {
      event.preventDefault();
      reachShown = Math.min(reachShown + REACH_PAGE_SIZE, Math.max(reachEntries.length, REACH_PAGE_SIZE));
      paintReach();
      const nextMore = reachSlot.querySelector('[data-reach-show-more]');
      if (nextMore) {
        try { nextMore.focus({ preventScroll: true }); } catch { /* focus stays where it is */ }
      }
      return;
    }
    if (target.closest('[data-reach-chord]') || target.closest('[data-reach-song-link]')) return;
    const row = target.closest('[data-songs-reach-row]');
    if (!row || !reachSlot.contains(row)) return;
    const id = row.dataset.reachSongId || '';
    if (!id) return;
    event.preventDefault();
    window.location.hash = `#/songs/${encodeURIComponent(id)}`;
  };
  if (reachSlot) reachSlot.addEventListener('click', onReachSlotClick);
  const cleanupReachChordPanel = bindReachChordPanel(view);
  if (randomBtn) randomBtn.addEventListener('click', pickRandomSong);
  bandRandomBtns.forEach((button) => button.addEventListener('click', pickRandomBand));
  if (topLink) {
    topLink.addEventListener('click', (event) => {
      event.preventDefault();
      window.scrollTo(0, 0);
    });
  }

  function cancelBandChunks() {
    if (bandChunkTimer != null) {
      window.clearTimeout(bandChunkTimer);
      bandChunkTimer = null;
    }
  }

  // Bands build after the header and first band group are on screen. Each
  // chunk adds a small set of band groups so the page stays responsive.
  function startBandChunks(plan) {
    cancelBandChunks();
    pendingBandJump = '';
    activeBandPlan = plan;
    activeBandGroupMap = plan && plan.lazy
      ? new Map([...plan.groups, ...plan.closeGroups].map((group) => [group.key, group]))
      : null;
    if (!plan) return;
    listEl.dataset.bandRenderState = 'building';
    let mainIndex = 0;
    let closeIndex = 0;
    let headingAdded = plan.closeGroups.length === 0;
    const appendBatch = (limit) => {
      let left = limit;
      const parts = [];
      while (left > 0 && mainIndex < plan.groups.length) {
        parts.push(bandGroupHTML(plan.groups[mainIndex], plan.active, plan.playableIds, plan.noSavedKnown, plan.lazy));
        mainIndex += 1;
        left -= 1;
      }
      if (left > 0 && mainIndex >= plan.groups.length && !headingAdded) {
        parts.push(closeMatchesHeadingHTML(plan.closeGroups.length, 'bands'));
        headingAdded = true;
      }
      while (left > 0 && closeIndex < plan.closeGroups.length) {
        parts.push(bandGroupHTML(plan.closeGroups[closeIndex], plan.active, plan.playableIds, plan.noSavedKnown, plan.lazy));
        closeIndex += 1;
        left -= 1;
      }
      if (parts.length) listEl.insertAdjacentHTML('beforeend', parts.join(''));
      return mainIndex >= plan.groups.length && closeIndex >= plan.closeGroups.length;
    };
    const finishBandChunks = () => {
      listEl.dataset.bandRenderState = 'ready';
      if (pendingBandJump) {
        const letter = pendingBandJump;
        pendingBandJump = '';
        const target = letter ? listEl.querySelector(`.band-group[data-band-letter="${letter}"]`) : null;
        if (target) target.scrollIntoView({ block: 'start', inline: 'nearest', behavior: 'auto' });
      }
    };
    if (appendBatch(24)) {
      finishBandChunks();
      return;
    }
    const runBandChunk = () => {
      bandChunkTimer = null;
      if (!view.isConnected) return;
      if (appendBatch(100)) finishBandChunks();
      else bandChunkTimer = window.setTimeout(runBandChunk, 0);
    };
    bandChunkTimer = window.setTimeout(runBandChunk, 16);
  }

  function fillBandGroup(details) {
    if (!details || !details.open || !details.classList.contains('band-group')) return;
    const songsEl = details.querySelector('[data-band-songs-pending]');
    if (!songsEl || !activeBandPlan || !activeBandGroupMap) return;
    const group = activeBandGroupMap.get(details.dataset.bandGroup);
    if (!group) return;
    songsEl.removeAttribute('data-band-songs-pending');
    songsEl.innerHTML = `${bandKnownLineHTML(group, activeBandPlan.playableIds, activeBandPlan.noSavedKnown)}${group.songs.map((entry) => entryRowHTML(entry)).join('')}`;
  }
  const onBandToggle = (event) => {
    const details = event.target;
    if (details && details.classList && details.classList.contains('band-group')) fillBandGroup(details);
  };
  const onBandSummaryClick = (event) => {
    const summary = event.target.closest ? event.target.closest('.band-group > summary') : null;
    if (!summary) return;
    const details = summary.parentElement;
    window.setTimeout(() => fillBandGroup(details), 0);
  };
  listEl.addEventListener('toggle', onBandToggle, true);
  listEl.addEventListener('click', onBandSummaryClick);

  const syncBandSearch = (next = {}) => {
    if (!bandSearchPanel) return;
    bandSearchPanel.hidden = BROWSER.view !== 'bands';
    if (bandSearchInput && bandSearchInput.value !== BROWSER.bandQuery) bandSearchInput.value = BROWSER.bandQuery;
    const searching = BROWSER.view === 'bands' && String(BROWSER.bandQuery || '').trim() !== '';
    if (bandSearchClear) bandSearchClear.hidden = !searching;
    const playOn = Boolean(BROWSER.bandPlay);
    if (bandPlayToggle) {
      bandPlayToggle.classList.toggle('is-on', playOn);
      bandPlayToggle.setAttribute('aria-pressed', playOn ? 'true' : 'false');
    }
    if (bandPlayCount) {
      const badge = BROWSER.view === 'bands' && typeof next.bandPlayCountLabel === 'string' ? next.bandPlayCountLabel : '';
      bandPlayCount.hidden = badge === '';
      bandPlayCount.textContent = badge;
    }
    if (bandSearchCount) {
      const text = BROWSER.view === 'bands' && typeof next.bandSearchCountText === 'string' ? next.bandSearchCountText : '';
      bandSearchCount.hidden = !text;
      bandSearchCount.textContent = text;
    }
  };

  const onKnownChange = () => {
    if (!view.isConnected) return;
    reachShown = REACH_PAGE_SIZE;
    reachKey = '';
    paintReach();
    if (BROWSER.filters.known || BROWSER.view === 'bands') refresh();
    else {
      prepareKnownFilter();
      syncControls();
    }
  };
  const onKnownStorage = (event) => {
    if (event.key === 'loud.knownChords.v1' || event.key === null) onKnownChange();
  };
  window.addEventListener('storage', onKnownStorage);
  window.addEventListener('loud:known-chords', onKnownChange);

  const syncKnownNote = (matchCount) => {
    if (!knownNoteEl) return;
    const on = Boolean(BROWSER.filters.known) && KNOWN_FILTER_STATE.list.length > 0;
    knownNoteEl.hidden = !on;
    if (!on) return;
    if (knownChordsEl) knownChordsEl.textContent = KNOWN_FILTER_STATE.list.join(' ');
    if (knownCountEl) {
      knownCountEl.textContent = `${matchCount} ${matchCount === 1 ? 'song matches' : 'songs match'}`;
    }
  };

  const syncChordNote = (matchCount) => {
    if (!chordNoteEl) return;
    const on = Boolean(BROWSER.filters.chord);
    chordNoteEl.hidden = !on;
    if (!on) return;
    if (chordNoteNameEl) chordNoteNameEl.textContent = BROWSER.filters.chord;
    if (chordNoteCountEl) {
      chordNoteCountEl.textContent = `${matchCount} ${matchCount === 1 ? 'song matches' : 'songs match'}`;
    }
  };

  const cleanChordHash = () => {
    const hash = window.location.hash || '';
    if (!hash.includes('?chord=')) return;
    const clean = `#/${hash.replace(/^#\/?/, '').split('?')[0]}`;
    try { window.history.replaceState(null, '', clean); } catch { /* keep the filter usable */ }
  };

  if (chordClearBtn) {
    chordClearBtn.addEventListener('click', () => {
      BROWSER.filters.chord = '';
      cleanChordHash();
      refresh();
    });
  }

  let recentSearchTimer = 0;

  const renderRecentSearches = () => {
    if (!recentEl || !recentChipsEl) return;
    recentChipsEl.innerHTML = recentSearches.map((query) => `
      <button type="button" class="recent-search-chip" data-recent-search="${esc(query)}" title="${esc(query)}">${esc(query)}</button>`).join('');
    recentEl.hidden = recentSearches.length === 0 || BROWSER.query.trim() !== '';
  };

  const cancelRecentSearchTimer = () => {
    if (!recentSearchTimer) return;
    window.clearTimeout(recentSearchTimer);
    recentSearchTimer = 0;
  };

  const commitRecentSearch = (raw) => {
    cancelRecentSearchTimer();
    const query = String(raw || '').trim();
    if (!query) return;
    recentSearches = recordRecentSearch(query);
    if (view.isConnected) renderRecentSearches();
  };

  const closeSortMenu = (focusButton = false) => {
    if (!sortMenu) return;
    sortMenu.hidden = true;
    if (sortButton) {
      sortButton.setAttribute('aria-expanded', 'false');
      sortButton.classList.remove('is-open');
      if (focusButton) sortButton.focus();
    }
  };

  const syncControls = () => {
    if (searchInput.value !== BROWSER.query) searchInput.value = BROWSER.query;
    filterEls.forEach((el) => {
      el.value = BROWSER.filters[el.dataset.songFilter] || '';
    });
    if (sortFieldEl) sortFieldEl.hidden = BROWSER.view === 'bands';
    if (topLinkRow) topLinkRow.hidden = BROWSER.view === 'bands';
    if (BROWSER.view === 'bands') closeSortMenu();
    if (sortLabelEl) sortLabelEl.textContent = `Sort: ${songSortLabel(BROWSER.sort)}`;
    sortOptionEls.forEach((btn) => {
      const on = btn.dataset.songSortOption === BROWSER.sort;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    toggleEls.forEach((el) => {
      const beginner = el.hasAttribute('data-song-beginner-filter');
      const status = el.dataset.songStatusFilter;
      const on = beginner
        ? BROWSER.filters.chordLimit === '4'
        : status
          ? BROWSER.filters.status === status
          : Boolean(BROWSER.filters[el.dataset.songFilterToggle]);
      el.classList.toggle('is-on', on);
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const count = activeFilterCount();
    if (clearBtn) clearBtn.disabled = count === 0;
    if (activeEl) activeEl.textContent = count ? `${count} filter${count === 1 ? '' : 's'} on` : 'No filters on';
    if (recentCountEl) recentCountEl.textContent = String(recentlyAddedMatchCount());
    if (knownFilterCountEl) knownFilterCountEl.textContent = String(currentKnownMatchCount());
  };

  const refresh = () => {
    visibleCount = SONG_PAGE_SIZE;
    prepareKnownFilter();
    const next = browserParts(visibleCount);
    const progress = browserProgress();
    cancelBandChunks();
    listEl.innerHTML = next.html;
    startBandChunks(next.bandPlan);
    countEl.textContent = next.count;
    syncKnownNote(next.matchCount);
    syncChordNote(next.matchCount);
    syncBandSearch(next);
    const progressLabel = view.querySelector('[data-progress-label]');
    const progressText = view.querySelector('[data-progress-text]');
    const progressBar = view.querySelector('[data-progress-bar]');
    if (progressLabel) progressLabel.textContent = progress.label;
    if (progressText) progressText.textContent = progress.text;
    if (progressBar) progressBar.style.width = `${progress.pct}%`;
    if (favCountEl) favCountEl.textContent = String(songEntries().filter(isFavouriteEntry).length);
    tabs.forEach((tab) => {
      const on = tab.dataset.songView === BROWSER.view;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (bandRandomHeaderBtn) bandRandomHeaderBtn.hidden = BROWSER.view === 'bands';
    syncControls();
    renderRecentSearches();
  };

  const clearBandSearch = () => {
    BROWSER.bandQuery = '';
    if (bandSearchInput) {
      bandSearchInput.value = '';
      bandSearchInput.focus();
    }
    refresh();
  };

  if (bandSearchInput) {
    bandSearchInput.addEventListener('input', () => {
      BROWSER.bandQuery = bandSearchInput.value;
      refresh();
    });
  }

  if (bandSearchClear) {
    bandSearchClear.addEventListener('click', (event) => {
      event.preventDefault();
      clearBandSearch();
    });
  }

  if (bandPlayToggle) {
    bandPlayToggle.addEventListener('click', () => {
      BROWSER.bandPlay = !BROWSER.bandPlay;
      refresh();
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      BROWSER.view = tab.dataset.songView;
      refresh();
    });
  });

  searchInput.addEventListener('input', () => {
    BROWSER.query = searchInput.value;
    cancelRecentSearchTimer();
    refresh();
    const query = BROWSER.query.trim();
    if (!query) return;
    recentSearchTimer = window.setTimeout(() => {
      recentSearchTimer = 0;
      commitRecentSearch(query);
    }, 650);
  });

  searchInput.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    commitRecentSearch(searchInput.value);
  });

  searchInput.addEventListener('change', () => {
    commitRecentSearch(searchInput.value);
  });

  if (recentChipsEl) {
    recentChipsEl.addEventListener('click', (event) => {
      const chip = event.target.closest('[data-recent-search]');
      if (!chip) return;
      const query = chip.dataset.recentSearch || '';
      if (!query.trim()) return;
      cancelRecentSearchTimer();
      BROWSER.query = query;
      searchInput.value = query;
      refresh();
    });
  }

  if (recentClearEl) {
    recentClearEl.addEventListener('click', () => {
      cancelRecentSearchTimer();
      recentSearches = clearRecentSearches();
      renderRecentSearches();
    });
  }

  filterEls.forEach((el) => {
    el.addEventListener('change', () => {
      BROWSER.filters[el.dataset.songFilter] = el.value;
      refresh();
    });
  });

  if (sortButton && sortMenu) {
    sortButton.addEventListener('click', (event) => {
      event.stopPropagation();
      const open = sortMenu.hidden;
      sortMenu.hidden = !open;
      sortButton.setAttribute('aria-expanded', open ? 'true' : 'false');
      sortButton.classList.toggle('is-open', open);
    });
    sortMenu.addEventListener('click', (event) => {
      const option = event.target.closest('[data-song-sort-option]');
      if (!option) return;
      BROWSER.sort = normalizeSongSort(option.dataset.songSortOption);
      closeSortMenu(true);
      refresh();
    });
  }

  const onSortDocumentClick = (event) => {
    if (!sortMenu || sortMenu.hidden) return;
    if (sortFieldEl && sortFieldEl.contains(event.target)) return;
    closeSortMenu();
  };
  const onSortDocumentKeydown = (event) => {
    if (event.key !== 'Escape' || !sortMenu || sortMenu.hidden) return;
    event.preventDefault();
    closeSortMenu(true);
  };
  document.addEventListener('click', onSortDocumentClick);
  document.addEventListener('keydown', onSortDocumentKeydown);

  toggleEls.forEach((el) => {
    el.addEventListener('click', () => {
      if (el.hasAttribute('data-song-beginner-filter')) {
        BROWSER.filters.chordLimit = BROWSER.filters.chordLimit === '4' ? '' : '4';
      } else {
        const status = el.dataset.songStatusFilter;
        if (status) {
          BROWSER.filters.status = BROWSER.filters.status === status ? '' : status;
        } else {
          const key = el.dataset.songFilterToggle;
          BROWSER.filters[key] = !BROWSER.filters[key];
        }
      }
      refresh();
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      BROWSER.query = '';
      BROWSER.filters = emptyFilters();
      cleanChordHash();
      refresh();
    });
  }

  listEl.addEventListener('click', (event) => {
    const showMoreBtn = event.target.closest('[data-song-show-more]');
    if (showMoreBtn) {
      event.preventDefault();
      if (BROWSER.view !== 'all' || BROWSER.filters.recent) return;
      const state = ALL_SONGS_PAGE_STATE;
      if (!state || visibleCount >= state.sorted.length) return;
      const foot = listEl.querySelector('[data-song-page-foot]');
      if (!foot) return;
      const start = visibleCount;
      const end = Math.min(start + SONG_PAGE_SIZE, state.sorted.length);
      foot.insertAdjacentHTML('beforebegin', state.sorted.slice(start, end).map((entry) => entryRowHTML(entry)).join(''));
      visibleCount = end;
      state.shown = end;
      const showingEl = foot.querySelector('[data-song-showing]');
      if (showingEl) showingEl.textContent = songPageShowingText(end, state.sorted.length);
      if (end >= state.sorted.length) {
        const more = foot.querySelector('[data-song-show-more]');
        if (more) more.remove();
      }
      return;
    }
    if (event.target.closest('[data-band-empty-clear]')) {
      event.preventDefault();
      BROWSER.bandPlay = false;
      BROWSER.bandQuery = '';
      if (bandSearchInput) bandSearchInput.value = '';
      refresh();
      if (bandSearchInput) bandSearchInput.focus();
      return;
    }
    if (event.target.closest('[data-band-search-clear]')) {
      event.preventDefault();
      clearBandSearch();
      return;
    }
    const jump = event.target.closest('[data-band-jump]');
    if (jump) {
      if (jump.disabled) return;
      const letter = jump.dataset.bandJump;
      const target = letter ? listEl.querySelector(`.band-group[data-band-letter="${letter}"]`) : null;
      if (target) target.scrollIntoView({ block: 'start', inline: 'nearest', behavior: 'auto' });
      else if (letter && listEl.dataset.bandRenderState === 'building') pendingBandJump = letter;
      return;
    }
    const btn = event.target.closest('[data-song-fav]');
    if (!btn) return;
    event.preventDefault();
    event.stopPropagation();
    const id = btn.dataset.songFav;
    const title = btn.dataset.songTitle || 'song';
    const next = !store.isSongMarked(id, 'favourite');
    store.setSongMarked(id, 'favourite', next);
    view.querySelectorAll('[data-song-fav]').forEach((item) => {
      if (item.dataset.songFav !== id) return;
      item.classList.toggle('is-on', next);
      item.setAttribute('aria-pressed', next ? 'true' : 'false');
      item.setAttribute('aria-label', `${next ? 'Remove' : 'Add'} ${title} ${next ? 'from' : 'to'} favorites`);
      item.title = next ? 'Favorite saved' : 'Add to favorites';
    });
    if (favCountEl) favCountEl.textContent = String(songEntries().filter(isFavouriteEntry).length);
    if ((BROWSER.view === 'favourites' && !next) || (BROWSER.filters.favourite && !next)) {
      refresh();
    } else {
      syncControls();
    }
  });

  syncControls();
  syncKnownNote(initial.matchCount);
  syncChordNote(initial.matchCount);
  syncBandSearch(initial);
  renderRecentSearches();
  paintReach();
  startBandChunks(initial.bandPlan);

  return () => {
    ALL_SONGS_PAGE_STATE = null;
    cancelBandChunks();
    cleanupReachChordPanel();
    if (reachSlot) reachSlot.removeEventListener('click', onReachSlotClick);
    listEl.removeEventListener('toggle', onBandToggle, true);
    listEl.removeEventListener('click', onBandSummaryClick);
    window.removeEventListener('storage', onKnownStorage);
    window.removeEventListener('loud:known-chords', onKnownChange);
    window.removeEventListener('loud:left-handed', onRecentHanded);
    window.removeEventListener('storage', onRecentHandedStorage);
    if (recentSeeAllEl) recentSeeAllEl.removeEventListener('click', onRecentSeeAll);
    document.removeEventListener('click', onSortDocumentClick);
    document.removeEventListener('keydown', onSortDocumentKeydown);
    bandRandomBtns.forEach((button) => button.removeEventListener('click', pickRandomBand));
  };
}

export function getBand(bandKey) {
  const key = artistKey(String(bandKey || ''));
  if (!key) return null;
  return allBandGroups().find((group) => group.key === key) || null;
}

function bandTempoValue(chart) {
  const bpm = chart ? Number(chart.bpm) : NaN;
  return Number.isFinite(bpm) && bpm > 0 ? Math.round(bpm) : null;
}

function bandRowStatsHTML(chart) {
  const count = chart ? chartChordCount(chart) : 0;
  const hasChords = Boolean(chart) && count > 0 && count < Number.MAX_SAFE_INTEGER;
  const chordText = hasChords ? `${count} ${count === 1 ? 'chord' : 'chords'}` : 'No chord data';
  const bpm = bandTempoValue(chart);
  const tempoText = bpm ? `${bpm} BPM` : 'Tempo not listed';
  return `
    <span class="song-row-stat${hasChords ? '' : ' is-missing'}" data-band-row-chords="${hasChords ? count : 'none'}">${esc(chordText)}</span>
    <span class="song-row-stat${bpm ? '' : ' is-missing'}" data-band-row-tempo="${bpm || 'none'}">${esc(tempoText)}</span>`;
}

function bandLowestChordCount(entries) {
  const counts = entries
    .filter((entry) => entry.chart)
    .map((entry) => chartChordCount(entry.chart))
    .filter((count) => count > 0 && count < Number.MAX_SAFE_INTEGER);
  return counts.length ? Math.min(...counts) : null;
}

// Band page practice status v511: saved known chords only, no writes.
// Playable songs use only known chords. Closest songs miss one or two chords,
// the same one-or-two-chord reach rule used on the Songs page.
const BAND_PRACTICE_CHORD_LIMIT = 4;
const BAND_PRACTICE_CLOSE_LIMIT = 5;
const BAND_PRACTICE_MAX_MISSING = 2;

function bandPracticeFor(entries) {
  const list = Array.isArray(entries) ? entries : [];
  const saved = readSavedKnownChordList();
  if (!saved.length) return { noKnown: true, playable: [], close: [], total: list.length };
  const allowed = KNOWN_MATCHER.prepare(saved, { easy: false }).allowed;
  const playable = [];
  const close = [];
  list.forEach((entry) => {
    const chart = entry && entry.chart;
    if (!chart || !chart.id || !chart.title) return;
    const chords = reachSongChordList(chart);
    if (!chords.length) return;
    const missing = [];
    chords.forEach((chord) => {
      if (!allowed.has(chord.key)) missing.push(chord.name);
    });
    if (!missing.length) playable.push({ chart, chords });
    else if (missing.length <= BAND_PRACTICE_MAX_MISSING) close.push({ chart, missing });
  });
  const byTitle = (a, b) => a.chart.title.localeCompare(b.chart.title, undefined, { sensitivity: 'base' })
    || String(a.chart.id).localeCompare(String(b.chart.id));
  playable.sort(byTitle);
  close.sort((a, b) => a.missing.length - b.missing.length || byTitle(a, b));
  return { noKnown: false, playable, close, total: list.length };
}

function bandPracticePlayableRowHTML(item, handed) {
  const chart = item.chart;
  const names = item.chords.map((chord) => chord.name);
  const long = names.length > BAND_PRACTICE_CHORD_LIMIT;
  const chordText = long
    ? `${names.length} ${names.length === 1 ? 'chord' : 'chords'}`
    : names.join(', ');
  return `<li class="band-practice-item">
    <a class="band-practice-row" href="#/songs/${encodeURIComponent(chart.id)}" data-band-practice-row="playable" data-band-practice-song="${esc(chart.id)}" data-band-practice-chord-count="${names.length}" data-band-practice-chord-text="${esc(chordText)}" data-handed="${handed}" aria-label="${esc(`${chart.title}. Chords: ${names.join(', ')}. Open song`)}">
      <span class="band-practice-copy">
        <strong class="band-practice-name">${esc(chart.title)}</strong>
        <span class="band-practice-meta${long ? ' is-count' : ''}" data-band-practice-chords="${esc(names.join(', '))}">${esc(chordText)}</span>
      </span>
      <span class="band-practice-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>
  </li>`;
}

function bandPracticeCloseRowHTML(item, handed) {
  const chart = item.chart;
  const missingText = item.missing.join(', ');
  return `<li class="band-practice-item">
    <a class="band-practice-row band-practice-row-close" href="#/songs/${encodeURIComponent(chart.id)}" data-band-practice-row="close" data-band-practice-song="${esc(chart.id)}" data-band-practice-missing="${esc(missingText)}" data-band-practice-missing-count="${item.missing.length}" data-handed="${handed}" aria-label="${esc(`${chart.title}. Needs: ${missingText}. Open song`)}">
      <span class="band-practice-copy">
        <strong class="band-practice-name">${esc(chart.title)}</strong>
        <span class="band-practice-needs" data-band-practice-needs>Needs: ${esc(missingText)}</span>
      </span>
      <span class="band-practice-arrow" aria-hidden="true">${icon('arrowRight')}</span>
    </a>
  </li>`;
}

function bandPracticeMarkup(entries) {
  const data = bandPracticeFor(entries);
  const handed = store.getLeftHanded() ? 'left' : 'right';
  if (data.noKnown) {
    return `<div class="sheet band-practice-card band-practice-line-card" data-band-practice data-band-practice-state="no-known" data-handed="${handed}">
      <p class="band-practice-line" data-band-practice-empty>Mark chords you know on the <a class="band-practice-link" href="#/tools/chords" data-band-practice-chords-link>Chords page</a> to track this band.</p>
    </div>`;
  }
  if (!data.playable.length && !data.close.length) {
    return `<div class="sheet band-practice-card band-practice-line-card" data-band-practice data-band-practice-state="no-close" data-handed="${handed}">
      <p class="band-practice-line" data-band-practice-empty>No songs here are playable or close yet. Add more chords on the <a class="band-practice-link" href="#/tools/chords" data-band-practice-chords-link>Chords page</a>.</p>
    </div>`;
  }
  const allPlayable = data.playable.length > 0 && data.playable.length === data.total;
  const state = allPlayable ? 'all-playable' : data.playable.length ? 'some-playable' : 'close-only';
  let html = `<section class="sheet band-practice-card" data-band-practice data-band-practice-state="${state}" data-handed="${handed}" aria-label="Band practice status">`;
  if (data.playable.length) {
    html += `<h2 class="band-practice-title" data-band-practice-heading="playable">Songs you can play now</h2>
      <ul class="band-practice-list" data-band-practice-playable-list>${data.playable.map((item) => bandPracticePlayableRowHTML(item, handed)).join('')}</ul>`;
    if (allPlayable) {
      html += '<p class="band-practice-all" data-band-practice-all>You can play every song by this band.</p>';
    }
  }
  if (!allPlayable && data.close.length) {
    html += `<h2 class="band-practice-title" data-band-practice-heading="close">Closest to playable</h2>
      <ul class="band-practice-list" data-band-practice-close-list>${data.close.slice(0, BAND_PRACTICE_CLOSE_LIMIT).map((item) => bandPracticeCloseRowHTML(item, handed)).join('')}</ul>`;
  }
  html += '</section>';
  return html;
}

function bandNextInfo(bandKey, listContext) {
  const groups = allBandGroups();
  if (!groups.length) return null;
  const byKey = new Map(groups.map((group) => [group.key, group]));
  const contextKeys = listContext && Array.isArray(listContext.keys)
    ? [...new Set(listContext.keys)].filter((key) => byKey.has(key))
    : [];
  if (contextKeys.length > 1) {
    const index = contextKeys.indexOf(bandKey);
    if (index >= 0) {
      const nextKey = contextKeys[(index + 1) % contextKeys.length];
      if (nextKey && nextKey !== bandKey) return { ...byKey.get(nextKey), source: 'list' };
    }
  }
  const index = groups.findIndex((group) => group.key === bandKey);
  const next = index >= 0 ? groups[(index + 1) % groups.length] : groups[0];
  if (!next || (groups.length === 1 && next.key === bandKey)) return null;
  return { key: next.key, name: next.name, source: 'alphabetical' };
}

export function renderBand(view, band, options = {}) {
  const songs = band.entries
    .slice()
    .sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: 'base' }));
  const ready = songs.filter((entry) => entry.chart).length;
  const lowest = bandLowestChordCount(songs);
  const lowestLine = lowest != null
    ? `<p class="band-lowest-chords" data-band-lowest-chords="${lowest}">Lowest chord count: ${lowest}</p>`
    : '<p class="band-lowest-chords is-empty" data-band-lowest-chords="none">No chord data yet</p>';
  const nextBand = bandNextInfo(band.key, options && options.listContext);
  const nextLink = nextBand ? `
      <a class="btn btn-secondary band-next-link" href="#/bands/${encodeURIComponent(nextBand.key)}" data-band-next="${esc(nextBand.key)}" data-band-next-source="${esc(nextBand.source)}" aria-label="Next band: ${esc(nextBand.name)}">
        <span class="band-next-copy">
          <span class="band-next-kicker">Next band</span>
          <strong class="band-next-name">${esc(nextBand.name)}</strong>
        </span>
        ${icon('arrowRight')}
      </a>` : '';
  view.innerHTML = `
    ${detailTopbar('#/bands', 'Bands', '<span class="tag tag-hero">Band</span>')}
    <header class="page-head songs-head band-page-head">
      <div class="songs-head-row">
        <div class="songs-head-copy">
          <p class="eyebrow">Band page</p>
          <h1 class="page-title">${esc(band.name)}</h1>
        </div>
      </div>
      <p class="page-lede">${songs.length} ${songs.length === 1 ? 'song' : 'songs'} ready to play. Open a song for the full chart and easy acoustic version.</p>
      ${lowestLine}
    </header>
    <div class="band-practice-host" data-band-practice-host>${bandPracticeMarkup(songs)}</div>
    <section class="song-browser band-page" data-band-page="${esc(band.key)}" aria-label="${esc(band.name)} songs">
      <p class="song-count" data-band-page-count>${songs.length} ${songs.length === 1 ? 'song' : 'songs'} · ${ready} ready</p>
      <div class="song-list song-browser-list" data-band-page-list>
        ${songs.map((entry) => entryRowHTML(entry, { bandStats: true })).join('')}
      </div>
    </section>
    <nav class="lesson-nav song-nav band-nav" aria-label="Band navigation">
      <a class="btn btn-ghost" href="#/bands">${icon('arrowLeft')} All bands</a>
      <a class="btn btn-secondary" href="#/songs">All songs ${icon('arrowRight')}</a>${nextLink}
    </nav>`;
  const list = view.querySelector('[data-band-page-list]');
  const practiceHost = view.querySelector('[data-band-practice-host]');
  const syncBandPracticeHanded = (leftHanded) => {
    if (!practiceHost) return;
    const handed = leftHanded ? 'left' : 'right';
    const root = practiceHost.querySelector('[data-band-practice]');
    if (root) root.dataset.handed = handed;
    practiceHost.querySelectorAll('[data-band-practice-row]').forEach((row) => { row.dataset.handed = handed; });
  };
  const paintBandPractice = () => {
    if (!practiceHost) return;
    practiceHost.innerHTML = bandPracticeMarkup(songs);
    syncBandPracticeHanded(store.getLeftHanded());
  };
  const onBandPracticeKnown = () => paintBandPractice();
  const onBandPracticeHanded = (event) => {
    const next = event && event.detail && typeof event.detail.leftHanded === 'boolean'
      ? event.detail.leftHanded
      : store.getLeftHanded();
    syncBandPracticeHanded(next);
  };
  const onBandPracticeStorage = (event) => {
    if (event.key === 'loud.knownChords.v1' || event.key === null) paintBandPractice();
    else if (event.key === 'loud.leftHanded.v1') syncBandPracticeHanded(store.getLeftHanded());
  };
  window.addEventListener('loud:known-chords', onBandPracticeKnown);
  window.addEventListener('loud:left-handed', onBandPracticeHanded);
  window.addEventListener('storage', onBandPracticeStorage);
  const onClick = (event) => {
    const btn = event.target.closest('[data-song-fav]');
    if (!btn) return;
    event.preventDefault();
    event.stopPropagation();
    const id = btn.dataset.songFav;
    const title = btn.dataset.songTitle || 'song';
    const next = !store.isSongMarked(id, 'favourite');
    store.setSongMarked(id, 'favourite', next);
    view.querySelectorAll('[data-song-fav]').forEach((item) => {
      if (item.dataset.songFav !== id) return;
      item.classList.toggle('is-on', next);
      item.setAttribute('aria-pressed', next ? 'true' : 'false');
      item.setAttribute('aria-label', `${next ? 'Remove' : 'Add'} ${title} ${next ? 'from' : 'to'} favorites`);
      item.title = next ? 'Favorite saved' : 'Add to favorites';
    });
  };
  if (list) list.addEventListener('click', onClick);
  return () => {
    if (list) list.removeEventListener('click', onClick);
    window.removeEventListener('loud:known-chords', onBandPracticeKnown);
    window.removeEventListener('loud:left-handed', onBandPracticeHanded);
    window.removeEventListener('storage', onBandPracticeStorage);
  };
}

function hardestChordForNames(names) {
  let hardest = '';
  let bestCost = -Infinity;
  for (const name of names) {
    const cost = chordFingeringCost(name);
    if (cost > bestCost) {
      bestCost = cost;
      hardest = name;
    }
  }
  return hardest;
}

function hardestChordMarkup(song) {
  const name = hardestChordForNames(songChordNames(song));
  if (!name) return '';
  return `<p class="song-hardest-chord" data-song-hardest-chord>Hardest chord here: ${esc(name)}.</p>`;
}

// Chords in first-play order from the full chart, then the short progression.
function orderedLearnChordNames(song) {
  const names = [];
  const seen = new Set();
  const add = (raw) => {
    const name = String(raw || '').trim();
    if (!name || seen.has(name)) return;
    seen.add(name);
    names.push(name);
  };
  (Array.isArray(song.sections) ? song.sections : []).forEach((section) => {
    (section && Array.isArray(section.bars) ? section.bars : []).forEach((bar) => {
      (Array.isArray(bar) ? bar : []).forEach(add);
    });
  });
  if (!names.length && Array.isArray(song.progression)) {
    song.progression.forEach((bar) => (Array.isArray(bar) ? bar : []).forEach(add));
  }
  if (!names.length) songChordNames(song).forEach(add);
  return names;
}

// Hardest section uses the same chordFingeringCost scale as hardestChordForNames.
// The highest chord cost wins. A higher average cost breaks ties.
function hardestSectionForSections(sections, offset = 0) {
  let best = '';
  let bestMax = -Infinity;
  let bestAvg = -Infinity;
  (Array.isArray(sections) ? sections : []).forEach((section) => {
    let max = -Infinity;
    let sum = 0;
    let count = 0;
    (Array.isArray(section.bars) ? section.bars : []).forEach((bar) => {
      (Array.isArray(bar) ? bar : []).forEach((raw) => {
        const name = String(raw || '').trim();
        if (!name) return;
        const cost = chordFingeringCost(offset === 0 ? name : transposeChordName(name, offset));
        if (!Number.isFinite(cost)) return;
        count += 1;
        sum += cost;
        if (cost > max) max = cost;
      });
    });
    if (!count) return;
    const avg = sum / count;
    if (max > bestMax || (max === bestMax && avg > bestAvg + 1e-9)) {
      best = String(section.name || '').trim();
      bestMax = max;
      bestAvg = avg;
    }
  });
  return best;
}

// Section with the most chord changes. Ties go to the fastest change rate.
function practiceSectionWithMostChanges(sections) {
  let best = null;
  (Array.isArray(sections) ? sections : []).forEach((section, order) => {
    const bars = Array.isArray(section && section.bars) ? section.bars : [];
    let changes = 0;
    let chordCount = 0;
    let previous = '';
    bars.forEach((bar) => {
      (Array.isArray(bar) ? bar : []).forEach((raw) => {
        const name = String(raw || '').trim();
        if (!name) return;
        chordCount += 1;
        if (previous && previous !== name) changes += 1;
        previous = name;
      });
    });
    if (!chordCount) return;
    const barCount = Math.max(1, bars.length);
    const candidate = {
      index: Number.isFinite(Number(section.index)) ? Number(section.index) : order,
      name: String(section.name || `Section ${order + 1}`).trim() || `Section ${order + 1}`,
      changes,
      rate: changes / barCount
    };
    if (!best || candidate.changes > best.changes || (candidate.changes === best.changes && candidate.rate > best.rate + 1e-9)) {
      best = candidate;
    }
  });
  return best;
}

function capoFretForSong(song) {
  const text = String((song && song.capo) || '');
  const match = text.match(/capo\s+(?:on\s+)?fret\s*(\d+)|capo\s*(\d+)/i);
  const fret = match ? Number(match[1] || match[2]) : 0;
  return Number.isFinite(fret) && fret > 0 ? Math.min(12, Math.round(fret)) : 0;
}

function practiceChordCardData(song, name, knownList) {
  const pageId = chordPageIdForName(name);
  const capo = capoFretForSong(song);
  const known = pageId ? chordKnownInList(pageId, knownList) : chordKnownInList(name, knownList);
  const lib = LIB_BY_NAME.get(name) || (pageId ? LIB_BY_ID.get(pageId) : null);
  const rawList = Array.isArray(song && song.chords) ? song.chords : [];
  const raw = rawList.find((chord) => chord && chord.name === name) || resolveChord(name) || null;
  let diagram = null;
  let label = 'Easy way';
  if (lib && Array.isArray(lib.shapes) && lib.shapes.length) {
    const shape = lib.shapes.find((item) => item.isEasy) || lib.shapes[0];
    const source = shape && (shape.diagram || shape);
    if (source && Array.isArray(source.frets)) {
      diagram = {
        ...source,
        name,
        variant: shape.isEasy ? 'Easy' : (shape.label || 'Shape'),
        frets: source.frets,
        fingers: source.fingers,
        barre: source.barre || shape.barre || null,
        startFret: source.startFret || shape.startFret,
        ...(capo ? { capo } : {})
      };
    }
    label = shape.isEasy ? 'Easy way' : (shape.position || 'Shape');
  }
  if (!diagram && raw) {
    const easy = easyChordFor(raw);
    const shape = easy || raw;
    const source = shape && shape.frets ? shape : (shape && shape.diagram ? shape.diagram : null);
    if (source && Array.isArray(source.frets)) {
      diagram = { ...source, name, variant: easy ? 'Easy' : (source.variant || ''), ...(capo ? { capo } : {}) };
      label = easy ? 'Easy way' : 'Shape';
    }
  }
  return { name, known, pageId, diagram, label };
}

function songPracticeDoneMarkup(step, done) {
  return `<label class="song-learn-done">
    <input type="checkbox" class="song-learn-done-check" data-song-practice-done="${step}"${done ? ' checked' : ''}>
    <span class="song-learn-done-box" aria-hidden="true">${icon('check')}</span>
    <span class="song-learn-done-text">Done</span>
  </label>`;
}

function learnStepsMarkup(song, sections) {
  const chordNames = orderedLearnChordNames(song);
  const sectionList = Array.isArray(sections) ? sections : [];
  if (!chordNames.length || !sectionList.length) return '';
  const hardestSection = practiceSectionWithMostChanges(sectionList);
  if (!hardestSection) return '';
  const knownList = readSavedKnownChordList();
  const steps = store.getSongPracticeSteps(song.id);
  const doneCount = [1, 2, 3].filter((step) => steps[step]).length;
  const openStep = [1, 2, 3].find((step) => !steps[step]) || 1;
  const chordCards = chordNames.map((name) => {
    const data = practiceChordCardData(song, name, knownList);
    const diagram = data.diagram
      ? `<div class="chord-diagram" data-song-practice-diagram="${esc(name)}">${chordDiagram(data.diagram)}</div>
        ${chordHearControlsMarkup({ name, chordId: data.pageId || '', surface: 'practice' })}`
      : '';
    const status = data.known
      ? '<p class="song-learn-known">Known chord</p>'
      : `<a class="song-learn-review" href="#/tools/chords" data-learn-chord-review="${esc(name)}" aria-label="Open ${esc(name)} in Chord review">Chord review</a>`;
    return `<article class="song-learn-chord" data-learn-chord="${esc(name)}" data-song-practice-easy="${esc(data.label)}">
      <div class="song-learn-chord-head"><strong>${esc(name)}</strong><span>${esc(data.label)}</span></div>
      ${diagram}
      ${status}
    </article>`;
  }).join('');
  const stepList = [
    { num: 1, title: 'Chords' },
    { num: 2, title: 'Hardest part' },
    { num: 3, title: 'Whole song' }
  ];
  const stepsMarkup = stepList.map(({ num, title }) => {
    const done = Boolean(steps[num]);
    const isOpen = num === openStep;
    let body = '';
    if (num === 1) {
      body = `<p class="song-learn-lead">Play each chord slowly. Use the easy shape.</p>
        <div class="finger-legend" role="group" aria-label="Finger labels and diagram key">
          <span><b>T</b> thumb</span><span><b>1</b> index</span><span><b>2</b> middle</span><span><b>3</b> ring</span><span><b>4</b> pinky</span><span><b class="is-mark">O</b> open</span><span><b class="is-mark">X</b> muted</span>
        </div>
        <div class="song-learn-chord-grid" data-song-practice-chords>${chordCards}</div>
        ${songPracticeDoneMarkup(1, done)}`;
    } else if (num === 2) {
      body = `<p class="song-learn-lead">Most chord changes: <strong data-song-practice-section>${esc(hardestSection.name)}</strong>.</p>
        <p class="song-learn-sub">Loop this section at 70%, then 85%.</p>
        <div class="song-learn-actions song-learn-actions-loop">
          <button type="button" class="btn btn-primary song-learn-action" data-song-practice-loop="70" data-song-practice-section-index="${hardestSection.index}">Loop at 70%</button>
          <button type="button" class="btn btn-secondary song-learn-action" data-song-practice-loop="85" data-song-practice-section-index="${hardestSection.index}">Loop at 85%</button>
        </div>
        ${songPracticeDoneMarkup(2, done)}`;
    } else {
      body = `<p class="song-learn-lead">Play the whole song at 70% speed. A count-in plays first.</p>
        <button type="button" class="btn btn-primary song-learn-action song-learn-action-wide" data-song-practice-play-along="70">${icon('play')} Start Play along at 70%</button>
        <p class="song-learn-sub" data-song-practice-full-speed>Try full speed when step 3 feels easy.</p>
        ${songPracticeDoneMarkup(3, done)}`;
    }
    return `<li class="song-learn-step${isOpen ? ' is-open' : ''}${done ? ' is-done' : ''}" data-learn-step="${num}" data-step-done="${done ? 'true' : 'false'}">
      <h3 class="song-learn-step-heading">
        <button type="button" class="song-learn-step-toggle" data-song-step-toggle="${num}" aria-expanded="${isOpen ? 'true' : 'false'}" aria-controls="song-learn-step-${num}">
          <span class="song-learn-step-num" aria-hidden="true">${num}</span>
          <span class="song-learn-step-title">${title}</span>
          <span class="song-learn-step-arrow" aria-hidden="true">${icon('arrowRight')}</span>
        </button>
      </h3>
      <div class="song-learn-step-body" id="song-learn-step-${num}" data-song-step-body="${num}"${isOpen ? '' : ' hidden'}>
        ${body}
      </div>
    </li>`;
  }).join('');
  return `
      <section class="sheet song-learn-card" id="song-learn-card" data-song-learn-card data-song-practice-panel data-open-step="${openStep}" hidden aria-labelledby="song-learn-title">
        <div class="song-learn-head">
          <div class="song-learn-head-copy">
            <p class="eyebrow">Practice this song</p>
            <h2 id="song-learn-title">Learn this in 3 steps</h2>
          </div>
          <button type="button" class="song-learn-close" data-song-practice-close>Close</button>
        </div>
        <p class="song-learn-progress" data-song-practice-progress role="status"${doneCount ? '' : ' hidden'}>${doneCount ? `Step ${doneCount} of 3 done` : ''}</p>
        <ol class="song-learn-steps">${stepsMarkup}</ol>
        <p class="song-learn-more"><a class="song-learn-more-link" href="#/songs/${encodeURIComponent(song.id)}/practice" data-song-practice-link>Open full practice page</a></p>
      </section>`;
}

function bindSongPracticeOrder(view, song, actions = {}) {
  const panel = view.querySelector('[data-song-practice-panel]');
  const openBtn = view.querySelector('[data-song-practice-open]');
  if (!panel || !openBtn) return () => {};
  const progressEl = panel.querySelector('[data-song-practice-progress]');
  const stepButtons = [...panel.querySelectorAll('[data-song-step-toggle]')];
  let openStep = Number(panel.dataset.openStep) || 1;
  let stepsDone = store.getSongPracticeSteps(song.id);
  const closest = (target, selector) => (target && typeof target.closest === 'function' ? target.closest(selector) : null);
  const doneInput = (step) => panel.querySelector(`[data-song-practice-done="${step}"]`);
  const stepEl = (step) => panel.querySelector(`[data-learn-step="${step}"]`);
  const paintOpen = () => {
    stepButtons.forEach((button) => {
      const step = Number(button.dataset.songStepToggle);
      const open = step === openStep;
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      const item = stepEl(step);
      if (item) item.classList.toggle('is-open', open);
      const body = panel.querySelector(`[data-song-step-body="${step}"]`);
      if (body) body.hidden = !open;
    });
    panel.dataset.openStep = String(openStep);
  };
  const paintDone = () => {
    [1, 2, 3].forEach((step) => {
      const input = doneInput(step);
      if (input) input.checked = Boolean(stepsDone[step]);
      const item = stepEl(step);
      if (item) {
        item.dataset.stepDone = stepsDone[step] ? 'true' : 'false';
        item.classList.toggle('is-done', Boolean(stepsDone[step]));
      }
    });
    const count = [1, 2, 3].filter((step) => stepsDone[step]).length;
    if (progressEl) {
      progressEl.textContent = count ? `Step ${count} of 3 done` : '';
      progressEl.hidden = count === 0;
    }
  };
  const openPanel = () => {
    panel.hidden = false;
    openBtn.setAttribute('aria-expanded', 'true');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (typeof panel.scrollIntoView === 'function') panel.scrollIntoView({ block: 'start', behavior: motion });
  };
  const closePanel = (focusOpen = true) => {
    stopHearChord();
    panel.hidden = true;
    openBtn.setAttribute('aria-expanded', 'false');
    if (focusOpen && typeof openBtn.focus === 'function') openBtn.focus({ preventScroll: true });
  };
  const onOpenClick = () => {
    if (panel.hidden) {
      if (typeof actions.stopHear === 'function') actions.stopHear();
      openPanel();
    } else closePanel(false);
  };
  const onPanelClick = (event) => {
    if (typeof actions.stopHear === 'function') actions.stopHear();
    if (closest(event.target, '[data-song-practice-close]')) {
      closePanel(true);
      return;
    }
    const stepBtn = closest(event.target, '[data-song-step-toggle]');
    if (stepBtn) {
      const step = Number(stepBtn.dataset.songStepToggle);
      if ([1, 2, 3].includes(step)) {
        stopHearChord();
        openStep = step;
        paintOpen();
      }
      return;
    }
    const loopBtn = closest(event.target, '[data-song-practice-loop]');
    if (loopBtn) {
      const sectionIndex = Number(loopBtn.dataset.songPracticeSectionIndex);
      const speed = Number(loopBtn.dataset.songPracticeLoop);
      if (typeof actions.openLoopAt === 'function') Promise.resolve(actions.openLoopAt(sectionIndex, speed)).catch(() => {});
      return;
    }
    const playBtn = closest(event.target, '[data-song-practice-play-along]');
    if (playBtn) {
      const speed = Number(playBtn.dataset.songPracticePlayAlong) || 70;
      if (typeof actions.openPlayAlongAt === 'function') Promise.resolve(actions.openPlayAlongAt(speed)).catch(() => {});
    }
  };
  const onChange = (event) => {
    const input = closest(event.target, '[data-song-practice-done]');
    if (!input) return;
    const step = Number(input.dataset.songPracticeDone);
    if (![1, 2, 3].includes(step)) return;
    const done = Boolean(input.checked);
    stepsDone = { ...stepsDone, [step]: done };
    store.setSongPracticeStepDone(song.id, step, done);
    paintDone();
    if (done) {
      const nextStep = [1, 2, 3].find((candidate) => !stepsDone[candidate]);
      if (nextStep) {
        openStep = nextStep;
        paintOpen();
      }
    }
  };
  const onKeyDown = (event) => {
    if (event.key === 'Escape' && !panel.hidden) closePanel(true);
  };
  const onLeftHanded = () => {
    const knownList = readSavedKnownChordList();
    panel.querySelectorAll('.song-learn-chord').forEach((card) => {
      const name = card.dataset.learnChord || '';
      const data = practiceChordCardData(song, name, knownList);
      const wrap = card.querySelector('.chord-diagram');
      if (wrap && data.diagram) wrap.innerHTML = chordDiagram(data.diagram);
    });
  };
  const cleanupChordHear = bindChordHearControls(panel, {
    getDiagram: (group) => {
      const card = closest(group, '.song-learn-chord');
      const name = card ? card.dataset.learnChord : '';
      if (!name) return null;
      const data = practiceChordCardData(song, name, readSavedKnownChordList());
      return data.diagram || null;
    }
  });
  openBtn.addEventListener('click', onOpenClick);
  panel.addEventListener('click', onPanelClick);
  panel.addEventListener('change', onChange);
  panel.addEventListener('keydown', onKeyDown);
  window.addEventListener('loud:left-handed', onLeftHanded);
  paintOpen();
  paintDone();
  return () => {
    cleanupChordHear();
    stopHearChord();
    openBtn.removeEventListener('click', onOpenClick);
    panel.removeEventListener('click', onPanelClick);
    panel.removeEventListener('change', onChange);
    panel.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('loud:left-handed', onLeftHanded);
  };
}

// Song callbacks for the shared chord shapes panel in ../chord-panel.js.
function bindChordPanel(view, song) {
  const section = view.querySelector('#chords-in-order');
  if (!section) return () => {};
  const modal = createChordPanelModal(view, {
    getSong: () => song,
    looseFallback: true,
    getCapo: capoFretForSong,
    getEasyInfo: (songData, origName) => (
      store.getSongEasyVersion(songData.id) ? buildEasyVersionPlan(songData).get(origName) : null
    )
  });
  function onChordOpenClick(event) {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    const chordBtn = target.closest('[data-wc-chord], [data-strip-chord]');
    if (chordBtn && section.contains(chordBtn)) {
      event.preventDefault();
      event.stopPropagation();
      const chordNameEl = chordBtn.querySelector('.wc-chord-name');
      const panelName = (chordNameEl ? chordNameEl.textContent : chordBtn.textContent).trim();
      modal.openPanel(panelName, chordBtn);
      return;
    }
    const summaryBtn = target.closest('[data-chord-summary-open]');
    if (!summaryBtn || !view.contains(summaryBtn)) return;
    event.preventDefault();
    event.stopPropagation();
    const summaryName = String(summaryBtn.dataset.chordSummaryOpen || '').trim();
    if (summaryName) modal.openPanel(summaryName, summaryBtn);
  }
  view.addEventListener('click', onChordOpenClick);
  return () => {
    view.removeEventListener('click', onChordOpenClick);
    modal.closePanel(false);
  };
}

function bindReachChordPanel(view) {
  const slot = view.querySelector('[data-songs-reach-slot]');
  if (!slot) return () => {};
  const modal = createChordPanelModal(view, { looseFallback: true });
  function onReachChordClick(event) {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    const chordBtn = target.closest('[data-reach-chord]');
    if (!chordBtn || !slot.contains(chordBtn)) return;
    event.preventDefault();
    event.stopPropagation();
    const name = String(chordBtn.dataset.reachChord || '').trim();
    if (name) modal.openPanel(name, chordBtn);
  }
  slot.addEventListener('click', onReachChordClick);
  return () => {
    slot.removeEventListener('click', onReachChordClick);
    modal.closePanel(false);
  };
}

function songMoreMarkup(song) {
  const key = artistKey(song.artist);
  const others = SONGS
    .filter((item) => item.id !== song.id && artistKey(item.artist) === key)
    .sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: 'base' }));
  if (!others.length) return '';
  const list = others.slice(0, 8);
  return `
    <details class="song-more" data-song-more>
      <summary class="song-more-btn">
        <span class="song-more-icon" aria-hidden="true">${icon('songs')}</span>
        <span class="song-more-label">More from ${esc(song.artist)}</span>
        <span class="song-more-chevron" aria-hidden="true">${icon('arrowRight')}</span>
      </summary>
      <nav class="song-more-panel" aria-label="More songs from ${esc(song.artist)}">
        <ul class="song-more-list">
          ${list.map((item) => {
            const meta = [item.key, item.bpm ? `${Math.round(Number(item.bpm))} BPM` : ''].filter(Boolean).join(' · ');
            return `
            <li>
              <a class="song-more-link" href="#/songs/${encodeURIComponent(item.id)}" data-song-more-link="${esc(item.id)}">
                <span class="song-more-song">
                  <span class="song-more-title">${esc(item.title)}</span>
                  ${meta ? `<span class="song-more-meta">${esc(meta)}</span>` : ''}
                </span>
                <span class="song-more-arrow" aria-hidden="true">${icon('arrowRight')}</span>
              </a>
            </li>`;
          }).join('')}
        </ul>
      </nav>
    </details>`;
}

function songFingeringsMarkup(song, chords) {
  const names = [...new Set(chords.map((chord) => normalizeChordName(chord.name)))];
  const blocks = names.map((name) => {
    const lib = LIB_BY_NAME.get(name);
    if (!lib) return '';
    const shapes = lib.shapes.slice(0, 3);
    return `
      <div class="fingering-chord" data-fingering-chord="${esc(name)}">
        <div class="fingering-chord-head"><h3>${esc(name)}</h3><span>${esc(lib.full)}</span></div>
        <div class="fingering-shapes">
          ${shapes.map((shape) => `
            <figure class="fingering-shape">
              <div class="chord-diagram">${chordDiagram({ ...shape.diagram, name })}</div>
              <figcaption>${esc(shape.position)}</figcaption>
            </figure>`).join('')}
        </div>
      </div>`;
  }).filter(Boolean);
  if (!blocks.length) return '';
  return `
    <details class="song-fingerings" data-song-fingerings>
      <summary>
        <span>More fingerings for each chord</span>
        <span class="song-fingerings-count">${blocks.length} chords · up to 3 shapes each</span>
      </summary>
      <div class="song-fingerings-body">
        <div class="finger-legend" role="group" aria-label="Finger labels and diagram key">
          <span><b>T</b> thumb</span>
          <span><b>1</b> index</span>
          <span><b>2</b> middle</span>
          <span><b>3</b> ring</span>
          <span><b>4</b> pinky</span>
          <span><b class="is-mark">O</b> open</span>
          <span><b class="is-mark">X</b> muted</span>
        </div>
        <p class="fineprint">Shapes for the song's original chords. Use the shape that feels best for your hand.</p>
        <div class="fingering-list">${blocks.join('')}</div>
      </div>
    </details>`;
}

function bigChordsMarkup(bigOn) {
  return `
    <div class="song-big-chords-row" data-big-chords-row>
      <label class="switch-row song-big-chords-switch" for="song-big-chords-switch">
        <span class="switch-copy">
          <span class="switch-title">Big chords</span>
          <span class="switch-sub">Make each chord diagram and chord name larger.</span>
        </span>
        <input id="song-big-chords-switch" type="checkbox" role="switch" data-big-chords-toggle${bigOn ? ' checked' : ''} aria-label="Big chords">
        <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
      </label>
      <p class="fineprint song-big-chords-state" data-big-chords-state aria-live="polite">${bigOn ? 'On. Chord diagrams and names are larger.' : 'Off. Normal chord size.'}</p>
    </div>`;
}

function bindBigChords(view) {
  const songView = view.querySelector('.song-view');
  const toggle = view.querySelector('[data-big-chords-toggle]');
  const status = view.querySelector('[data-big-chords-state]');
  if (!songView || !toggle) return () => {};
  const paint = (on) => {
    songView.dataset.bigChords = on ? 'on' : 'off';
    toggle.checked = on;
    toggle.setAttribute('aria-checked', on ? 'true' : 'false');
    if (status) status.textContent = on ? 'On. Chord diagrams and names are larger.' : 'Off. Normal chord size.';
  };
  paint(Boolean(store.getBigChords()));
  const onChange = () => {
    const on = Boolean(toggle.checked);
    store.setBigChords(on);
    paint(on);
  };
  toggle.addEventListener('change', onChange);
  return () => toggle.removeEventListener('change', onChange);
}

export function renderSong(view, song, options = {}) {
  const chords = song.chords.map(resolveChord);
  const easyOn = store.getSongEasyVersion(song.id);
  const easyPlan = easyOn ? buildEasyVersionPlan(song) : new Map();
  const displayChords = chords.map((chord) => chordForEasyDisplay(chord, easyPlan));
  const allPower = chords.every((chord) => chord.group === 'power');
  const chordTitle = chords.length === 1
    ? (allPower ? 'Power chord used' : 'Chord used')
    : (allPower ? 'Power chords used' : 'Chords used');
  const wasNew = Boolean(song.isNew && !store.isSongOpened(song.id));
  if (wasNew) store.markSongOpened(song.id);
  recordRecentSong(song);
  const topTag = wasNew ? 'New song' : song.firstWeek ? 'First week' : 'Ready song';
  const leftHanded = store.getLeftHanded();
  const bigChords = Boolean(store.getBigChords());
  const savedShapes = store.getChordShapes();
  const tabText = leftHanded ? mirrorTab(song.riff.tab) : song.riff.tab;
  const legendText = leftHanded ? mirrorLegend(song.riff.legend) : song.riff.legend;
  const diff = difficultyInfo(song);
  const bucket = diff.label;
  const rawBpmValue = Number(song.bpm);
  const hasBpm = Number.isFinite(rawBpmValue) && rawBpmValue > 0;
  const songBpm = hasBpm ? Math.round(rawBpmValue) : null;
  const metroBpm = hasBpm ? Math.min(220, Math.max(40, songBpm)) : null;
  const bpmClamped = hasBpm && metroBpm !== songBpm;
  const progression = (song.progression || [song.chords.map((chord) => chord.name)]).filter((bar) => bar && bar.length);
  const easy = song.easyVersion;
  const easyChords = (easy.chords || []).map(resolveChord);
  const hasVideo = Boolean(song.video && song.video.id);
  const practiceSections = buildPracticeSections(song);
  const practiceDone = practiceSections.filter((section) => store.isSectionPracticeDone(song.id, section.name)).length;
  const setMode = Boolean(options && options.setMode);
  const setStrip = setMode ? prepareRunnerForSong(song) : '';
  const inSetAtTop = setStrip !== '';
  const practiceOrder = learnStepsMarkup(song, practiceSections);
  const songChordCheck = songChordCheckSteps(song);

  view.innerHTML = `
    ${detailTopbar(inSetAtTop ? '#/setlist' : '#/songs', inSetAtTop ? 'My setlist' : 'Songs', `<span class="tag tag-hero${song.firstWeek ? ' tag-firstweek' : ''}">${esc(topTag)}</span>`)}
    ${setMode ? `<div data-setlist-strip-slot>${setStrip}</div>` : ''}
    <article class="song-view theme-${song.theme}" data-big-chords="${bigChords ? 'on' : 'off'}" data-easy-version="${easyOn ? 'on' : 'off'}">
      ${songSectionsNavMarkup(song)}
      <header class="song-hero">
        <p class="eyebrow">${esc(song.artist)}</p>
        <h1>${esc(song.title)}</h1>
        ${songMoreMarkup(song)}
        ${songExportMarkup(song)}
        <p class="song-hero-blurb">${esc(song.blurb)}</p>
        <p class="song-listen"><span class="listen-label">Listen for</span>${esc(song.listen)}</p>
        <div class="song-practice-cta" data-song-practice-cta>
          ${practiceOrder ? `<button type="button" class="btn btn-primary btn-block song-practice-open" data-song-practice-open aria-expanded="false" aria-controls="song-learn-card">${icon('play')} Practice this song</button>` : ''}
          <button type="button" class="btn btn-secondary btn-block song-play-along-open" data-song-play-along-open aria-expanded="false" aria-controls="song-play-along-panel">${icon('play')} Play along</button>
          <button type="button" class="btn btn-secondary btn-block song-section-loop-open" data-song-section-loop-open aria-expanded="false" aria-controls="song-section-loop-panel">${icon('reset')} Loop a section</button>
          <div class="song-hear-chords" data-song-hear-chords>
            <button type="button" class="btn btn-secondary btn-block song-hear-chords-btn" data-hear-chords-btn aria-pressed="false" aria-label="Hear the chords">Hear the chords</button>
            <p class="song-hear-chords-status" data-hear-chords-status role="status" aria-live="polite">Ready.</p>
            <p class="song-hear-chords-help">Chords only, in order. Tap Stop any time.</p>
          </div>
          <p class="song-practice-note" data-song-practice-note>${practiceDone > 0 ? `${icon('check')} ${practiceDone} of ${practiceSections.length} sections practiced.` : 'Pick a section. Use the click at any speed.'}</p>
        </div>
        <div class="song-facts">
          <div class="song-fact">
            <span class="fact-label">Difficulty</span>
            <div class="fact-value">${difficultyPips(song.difficulty.level, bucket)}<span class="song-diff" data-diff="${bucket.toLowerCase()}">${esc(diff.text)}</span></div>
            <span class="fact-sub">Level ${song.difficulty.level} out of 5</span>
          </div>
          <div class="song-fact song-fact-tuning">
            <div class="fact-label-row">
              <span class="fact-label">Tuning</span>
              <a class="song-tuner-btn" href="#/tools/tuner" data-song-tuner aria-label="Open the tuner to tune your guitar">${icon('wave')}<span>Tuner</span></a>
            </div>
            <div class="fact-value"><strong>${esc(song.tuning.name)}</strong></div>
            <span class="fact-sub">${esc(song.tuning.notes)}</span>
          </div>
          ${song.key ? `
          <div class="song-fact" data-key-fact>
            <span class="fact-label">Key</span>
            <div class="fact-value"><strong data-key-fact-value>${esc(song.key)}</strong></div>
            <span class="fact-sub" data-key-fact-sub>${esc(song.tuning.name)} tuning</span>
          </div>` : ''}
          ${hasBpm ? `
          <div class="song-fact song-fact-bpm" data-song-bpm="${songBpm}">
            <div class="fact-label-row">
              <span class="fact-label">BPM</span>
              <a class="song-metronome-btn" href="#/tools/metronome" data-song-metronome data-bpm="${metroBpm}" aria-label="Open the metronome at ${metroBpm} beats per minute">${icon('metro')}<span>Metronome</span></a>
              <a class="song-metronome-btn song-strumming-btn" href="#/strumming?bpm=${metroBpm}" data-song-strumming data-bpm="${metroBpm}" aria-label="Open the strumming helper at ${metroBpm} beats per minute">${icon('bolt')}<span>Strum pattern</span></a>
            </div>
            <div class="fact-value"><strong>${songBpm}</strong></div>
            <span class="fact-sub">${bpmClamped ? `Metronome uses ${metroBpm} BPM` : 'Beats per minute'}</span>
          </div>` : ''}
          <div class="song-fact">
            <span class="fact-label">Length</span>
            <div class="fact-value"><strong>${song.fullSong ? 'Full song' : 'Short chart'}</strong></div>
            <span class="fact-sub">${song.fullSong ? `${song.sectionCount} sections · about ${formatDuration(song.estimatedSeconds)}` : `${progression.length} bars`}</span>
          </div>
        </div>
        ${songMarksMarkup(song)}
      </header>

      <div id="song-play-along-panel" class="song-play-along-panel" data-song-play-along-panel hidden></div>
      <div id="song-section-loop-panel" class="song-section-loop-panel" data-song-section-loop-panel hidden></div>

      ${practiceOrder}

      ${chordChangeTipsMarkup(song)}

      ${songNotesMarkup(song)}

      ${songToolkitMarkup(song)}

      ${song.notice ? `
        <section class="tuning-notice" aria-labelledby="tuning-notice-title">
          <span class="notice-bolt" aria-hidden="true">${icon('bolt')}</span>
          <div class="notice-copy">
            <h2 id="tuning-notice-title">${esc(song.notice.title)}</h2>
            <p>${esc(song.notice.text)}</p>
            ${song.notice.link ? `<a class="inline-link" href="${esc(song.notice.link.href)}">${esc(song.notice.link.label)} ${icon('arrowRight')}</a>` : ''}
          </div>
        </section>` : ''}

      ${song.capo ? `
        <section class="song-capo" aria-label="Capo">
          <span class="tag tag-yellow">Capo</span>
          <p>${esc(song.capo)}</p>
        </section>` : ''}

      ${song.chartNote ? `
        <section class="song-capo" aria-label="Tuning note">
          <span class="tag tag-yellow">Tuning note</span>
          <p>${esc(song.chartNote)}</p>
        </section>` : ''}

      ${keyChangerMarkup(song)}

      ${capoFinderMarkup(song)}

      ${songKnownChordsMarkup(song)}

      ${chordsInOrderMarkup(song)}

      ${chordSummaryMarkup(song, songChordCheck)}

      ${songsWithChordsMarkup(song)}

      <section class="song-guide" aria-label="Song guide">
        <div class="song-guide-card">
          <p class="eyebrow">Learn this first</p>
          <p>${esc(song.learnFirst)}</p>
        </div>
        <div class="song-guide-card">
          <p class="eyebrow">What makes this song hard</p>
          <p>${esc(song.hard)}</p>
        </div>
      </section>

      <section class="sheet song-section" aria-labelledby="chords-title">
        <p class="eyebrow">01 · Learn the shapes</p>
        <h2 id="chords-title">${chordTitle}</h2>
        <p class="section-copy">${esc(song.chordNote)}</p>
        <p class="chart-key-note" data-chart-key-note hidden></p>
        <div class="song-order" aria-label="Chords in playing order">
          <span class="song-order-label">Playing order</span>
          <div class="song-order-bars">
            ${progression.map((bar) => `<span class="song-order-bar">${bar.map((name) => `<span class="song-chip" data-orig-chord="${esc(name)}">${esc(name)}</span>`).join('')}</span>`).join('<span class="song-order-sep" aria-hidden="true">|</span>')}
          </div>
        </div>
        ${bigChordsMarkup(bigChords)}
        <div data-chord-grid="used">${chordGrid(displayChords, { showTuning: Boolean(song.chords.some((chord) => chord.tuning)), savedShapes })}</div>
        ${hardestChordMarkup(song)}
        ${songFingeringsMarkup(song, chords)}
      </section>

      <section class="sheet song-section song-easy-section" aria-labelledby="easy-title">
        <div class="section-head">
          <div>
            <p class="eyebrow">02 · Easy acoustic version</p>
            <h2 id="easy-title">Beginner acoustic version</h2>
          </div>
          <span class="tag tag-yellow">Open chords</span>
        </div>
        <p class="section-copy">${esc(easy.text)}</p>
        <p class="chart-key-note" data-chart-key-note hidden></p>
        <div class="song-order song-order-easy" aria-label="Easy acoustic chords in playing order">
          <span class="song-order-label">Easy chord order</span>
          <div class="song-order-bars">
            <span class="song-order-bar">${easyChords.map((chord) => `<span class="song-chip" data-orig-chord="${esc(chord.name)}">${esc(chord.name)}</span>`).join('')}</span>
          </div>
        </div>
        <p class="song-easy-pattern"><strong>Pattern:</strong> <span data-easy-pattern-text>${esc(easy.pattern)}</span></p>
        <div data-chord-grid="easy">${chordGrid(easyChords, { compact: true })}</div>
        <p class="fineprint">Short acoustic version. Use open shapes and the easy shape where shown. ${esc(easy.capo || 'No capo needed.')}</p>
      </section>

      <section class="riff-card" aria-labelledby="riff-title">
        <div class="riff-top">
          <p class="eyebrow">03 · Practice chart</p>
          <span class="riff-tags">
            ${leftHanded ? '<span class="tag tag-ghost">Left-handed view</span>' : ''}
            <span class="tag tag-yellow">Original pattern</span>
          </span>
        </div>
        <h2 id="riff-title">${esc(song.riff.title)}</h2>
        <p class="riff-blurb">${esc(song.riff.blurb)}</p>
        <div class="tab-wrap">
          <pre class="riff-tab" tabindex="0" data-handed="${leftHanded ? 'left' : 'right'}" aria-label="Practice chart tab for ${esc(song.title)}">${esc(tabText)}</pre>
        </div>
        <p class="tab-legend">${esc(legendText)}</p>
        <ul class="riff-tips">
          ${song.riff.tips.map((tip) => `<li>${icon('bolt')}<span>${esc(tip)}</span></li>`).join('')}
        </ul>
        ${song.riff.audioNote ? `<p class="riff-extra">${esc(song.riff.audioNote)}</p>` : ''}
        ${hasLaneForSong(song.id) ? `
          <div class="riff-lane-cta">
            <p class="eyebrow">Scrolling lane</p>
            <p class="riff-lane-copy">${song.fullSong ? 'Play the full song as chord blocks with fret numbers roll to the line.' : 'Play this practice chart as chord blocks with fret numbers roll to the line.'} Pick 0.5x, 0.75x or 1x. Use Easy or Hard hold mode. The mic can score your hits.</p>
            <a class="btn btn-primary btn-block" href="#/lane/song/${song.id}" data-song-lane-link>${icon('play')} Open this song in the lane</a>
          </div>` : ''}
        <p class="riff-note">${esc(RIFF_NOTE)}</p>
      </section>

      ${hasVideo ? `
        <section class="sheet video-section" aria-labelledby="video-title">
          <div class="section-head">
            <div>
              <p class="eyebrow">04 · Watch and listen</p>
              <h2 id="video-title">Play-along video</h2>
            </div>
          </div>
          <div class="video-holder" data-video-holder>${videoFrameHTML(song)}</div>
          <p class="video-caption"><strong>${esc(song.video.by)}</strong> · ${esc(song.video.note)}</p>
          <a class="btn btn-secondary btn-block" href="https://www.youtube.com/watch?v=${encodeURIComponent(song.video.id)}" target="_blank" rel="noopener noreferrer">
            Open on YouTube ${icon('arrowUpRight')}
          </a>
          <p class="fineprint">The video needs internet. The chords, riff and tuner work offline.</p>
        </section>` : ''}

      <nav class="lesson-nav song-nav" aria-label="Song navigation">
        <a class="btn btn-ghost" href="#/songs">${icon('arrowLeft')} Songs</a>
        <a class="btn btn-secondary" href="#/tools/tuner">Open tuner ${icon('arrowRight')}</a>
      </nav>
    </article>`;

  const metroBtn = view.querySelector('[data-song-metronome]');
  const onMetroClick = () => {
    if (!metroBtn) return;
    store.setMetronomeBpm(metroBtn.dataset.bpm);
  };
  if (metroBtn) metroBtn.addEventListener('click', onMetroClick);
  const strumBtn = view.querySelector('[data-song-strumming]');
  const onStrumClick = () => {
    if (!strumBtn) return;
    store.setMetronomeBpm(strumBtn.dataset.bpm);
  };
  if (strumBtn) strumBtn.addEventListener('click', onStrumClick);
  const undo = createSongUndo(view);
  const cleanupVideo = bindVideo(view, song);
  const cleanupSongSections = bindSongSections(view, song);
  const cleanupChordsInOrder = bindChordsInOrder(view, song);
  const cleanupChordStrip = bindSongChordStrip(view, song);
  const cleanupChordPanel = bindChordPanel(view, song);
  const cleanupSongChordCheck = mountSongChordCheck(view.querySelector('[data-song-chord-check]'), songChordCheck);
  const cleanupSectionPractice = bindSectionPractice(view);
  let sectionLoopCleanup = null;
  let sectionLoopLoading = false;
  let sectionLoopChordMap = (name) => name;
  let playAlongCleanup = null;
  let playAlongLoading = false;
  let playAlongChordMap = (name) => name;
  let hearChordsCleanup = null;
  let sectionLoopCapo = 0;
  const sectionLoopBridge = {
    setChords(map, capoFret = 0) {
      sectionLoopChordMap = typeof map === 'function' ? map : (name) => name;
      playAlongChordMap = sectionLoopChordMap;
      const nextCapo = Math.round(Number(capoFret) || 0);
      sectionLoopCapo = Number.isFinite(nextCapo) && nextCapo > 0 ? nextCapo : 0;
      if (sectionLoopCleanup && typeof sectionLoopCleanup.setChords === 'function') {
        sectionLoopCleanup.setChords(sectionLoopChordMap);
      }
      if (playAlongCleanup && typeof playAlongCleanup.setChords === 'function') {
        playAlongCleanup.setChords(playAlongChordMap);
      }
      if (hearChordsCleanup && typeof hearChordsCleanup.setChords === 'function') {
        hearChordsCleanup.setChords(sectionLoopChordMap);
      }
      if (hearChordsCleanup && typeof hearChordsCleanup.setCapo === 'function') {
        hearChordsCleanup.setCapo(() => sectionLoopCapo);
      }
    }
  };
  const cleanupSongTools = bindSongTools(view, song, sectionLoopBridge, undo);
  const cleanupSongPrint = bindSongPrint(view, song);
  const cleanupSongNotes = bindSongNotes(view, song);
  const cleanupSongToolkit = bindSongToolkit(view, song);
  const cleanupSongMarks = bindSongMarks(view, song, undo, () => {
    if (!setMode) return;
    const slot = view.querySelector('[data-setlist-strip-slot]');
    if (slot) slot.innerHTML = runnerStripMarkup(song);
  });
  const cleanupRunnerStrip = setMode ? bindRunnerStrip(view, song) : () => {};
  const cleanupSetlistPrint = setMode ? bindSetlistPrint(view, {
    getTitle: () => store.getSetlist().name,
    getSongs: () => setlistPlan().items
  }) : () => {};
  const cleanupBigChords = bindBigChords(view);
  const playAlongBtn = view.querySelector('[data-song-play-along-open]');
  const playAlongPanel = view.querySelector('[data-song-play-along-panel]');
  let songDisposed = false;
  const stopHearChords = () => {
    if (hearChordsCleanup && typeof hearChordsCleanup.stop === 'function') {
      try { hearChordsCleanup.stop(); } catch { /* ignore stop errors */ }
    }
  };
  const pausePlayAlongForHear = () => {
    if (!playAlongCleanup || !playAlongPanel) return;
    const stageEl = playAlongPanel.querySelector('[data-play-along-stage]');
    const phase = stageEl && stageEl.dataset.phase;
    if (phase === 'playing' || phase === 'countin') {
      const toggle = playAlongPanel.querySelector('[data-play-along-toggle]');
      if (toggle) toggle.click();
    }
  };
  const onPlayAlongClick = async () => {
    if (!playAlongBtn || !playAlongPanel || songDisposed) return;
    stopHearChords();
    if (playAlongCleanup) {
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      playAlongPanel.scrollIntoView({ block: 'start', behavior: motion });
      return;
    }
    if (playAlongLoading) return;
    playAlongLoading = true;
    playAlongBtn.setAttribute('aria-busy', 'true');
    try {
      const { mountSongPlayAlong } = await import('../song-play-along.js');
      if (songDisposed || !view.isConnected || !view.contains(playAlongPanel)) return;
      playAlongPanel.hidden = false;
      playAlongCleanup = mountSongPlayAlong(playAlongPanel, song, { mapChord: playAlongChordMap, followChart: cleanupChordsInOrder.follow });
      playAlongBtn.setAttribute('aria-expanded', 'true');
      playAlongBtn.setAttribute('aria-busy', 'false');
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      playAlongPanel.scrollIntoView({ block: 'start', behavior: motion });
    } catch {
      playAlongLoading = false;
      playAlongBtn.setAttribute('aria-busy', 'false');
      if (!songDisposed && playAlongPanel) {
        playAlongPanel.hidden = false;
        playAlongPanel.innerHTML = '<section class="sheet song-section song-play-along"><p class="fineprint">Play along could not load. Refresh the page and try again.</p></section>';
      }
    }
  };
  if (playAlongBtn) playAlongBtn.addEventListener('click', onPlayAlongClick);
  const sectionLoopBtn = view.querySelector('[data-song-section-loop-open]');
  const sectionLoopPanel = view.querySelector('[data-song-section-loop-panel]');
  const closeSectionLoop = (moveFocus = false) => {
    if (sectionLoopCleanup) {
      try { sectionLoopCleanup(); } catch { /* ignore cleanup errors */ }
      sectionLoopCleanup = null;
    }
    if (sectionLoopPanel) {
      sectionLoopPanel.hidden = true;
      sectionLoopPanel.innerHTML = '';
    }
    if (sectionLoopBtn) {
      sectionLoopBtn.setAttribute('aria-expanded', 'false');
      sectionLoopBtn.setAttribute('aria-busy', 'false');
      if (moveFocus) sectionLoopBtn.focus();
    }
    sectionLoopLoading = false;
  };
  const onSectionLoopClick = async () => {
    if (!sectionLoopBtn || !sectionLoopPanel || songDisposed) return;
    stopHearChords();
    if (sectionLoopCleanup) {
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      sectionLoopPanel.scrollIntoView({ block: 'start', behavior: motion });
      return;
    }
    if (sectionLoopLoading) return;
    sectionLoopLoading = true;
    sectionLoopBtn.setAttribute('aria-busy', 'true');
    try {
      const { mountSectionLoop } = await import('../song-loop.js');
      if (songDisposed || !view.isConnected || !view.contains(sectionLoopPanel)) {
        sectionLoopLoading = false;
        sectionLoopBtn.setAttribute('aria-busy', 'false');
        return;
      }
      sectionLoopPanel.hidden = false;
      sectionLoopCleanup = mountSectionLoop(sectionLoopPanel, song, {
        mapChord: sectionLoopChordMap,
        followChart: cleanupChordsInOrder.follow,
        onClose: () => closeSectionLoop(true)
      });
      sectionLoopBtn.setAttribute('aria-expanded', 'true');
      sectionLoopBtn.setAttribute('aria-busy', 'false');
      sectionLoopLoading = false;
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      sectionLoopPanel.scrollIntoView({ block: 'start', behavior: motion });
    } catch {
      sectionLoopLoading = false;
      sectionLoopBtn.setAttribute('aria-busy', 'false');
      if (!songDisposed && sectionLoopPanel) {
        sectionLoopPanel.hidden = false;
        sectionLoopPanel.innerHTML = '<section class="sheet song-section song-section-loop"><p class="fineprint">Section loop could not load. Refresh the page and try again.</p></section>';
      }
    }
  };
  if (sectionLoopBtn) sectionLoopBtn.addEventListener('click', onSectionLoopClick);
  const waitFor = async (test, tries = 40) => {
    for (let i = 0; i < tries; i += 1) {
      if (test()) return true;
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
    return Boolean(test());
  };
  const openSectionLoopAt = async (sectionIndex, speedPercent) => {
    if (!sectionLoopBtn || !sectionLoopPanel || songDisposed) return false;
    stopHearChords();
    if (!sectionLoopCleanup) {
      await onSectionLoopClick();
      await waitFor(() => sectionLoopCleanup || !sectionLoopLoading);
    }
    if (songDisposed || !sectionLoopCleanup) return false;
    const pick = sectionLoopPanel.querySelector(`[data-loop-pick="${Number(sectionIndex)}"]`);
    if (!pick) return false;
    pick.click();
    const speedInput = sectionLoopPanel.querySelector('[data-loop-speed]');
    const speed = Math.round(Number(speedPercent));
    if (speedInput && Number.isFinite(speed)) {
      speedInput.value = String(Math.max(50, Math.min(100, speed)));
      speedInput.dispatchEvent(new Event('input', { bubbles: true }));
      speedInput.dispatchEvent(new Event('change', { bubbles: true }));
    }
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    sectionLoopPanel.scrollIntoView({ block: 'start', behavior: motion });
    return true;
  };
  const startPlayAlongAt = async (percent = 70) => {
    if (!playAlongBtn || !playAlongPanel || songDisposed) return false;
    stopHearChords();
    if (playAlongCleanup) {
      try { playAlongCleanup(); } catch { /* ignore cleanup errors */ }
      playAlongCleanup = null;
      playAlongPanel.hidden = true;
      playAlongPanel.innerHTML = '';
      playAlongBtn.setAttribute('aria-expanded', 'false');
      playAlongBtn.setAttribute('aria-busy', 'false');
      playAlongLoading = false;
    }
    if (!playAlongCleanup) {
      await onPlayAlongClick();
      await waitFor(() => playAlongCleanup || !playAlongLoading);
    }
    if (songDisposed || !playAlongCleanup) return false;
    const percentInput = playAlongPanel.querySelector('[data-play-along-percent]');
    if (percentInput) {
      const rawPercent = Number(percent);
      const pct = Math.max(50, Math.min(100, Math.round((Number.isFinite(rawPercent) ? rawPercent : 70) / 5) * 5));
      percentInput.value = String(pct);
      percentInput.dispatchEvent(new Event('input', { bubbles: true }));
      percentInput.dispatchEvent(new Event('change', { bubbles: true }));
    }
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    playAlongPanel.scrollIntoView({ block: 'start', behavior: motion });
    return true;
  };
  const hearChords = mountSongHearChords(view.querySelector('[data-song-hear-chords]'), song, {
    followChart: cleanupChordsInOrder.follow,
    mapChord: sectionLoopChordMap,
    getCapo: () => sectionLoopCapo,
    onBeforeStart: () => {
      pausePlayAlongForHear();
      closeSectionLoop(false);
      const chordsInput = view.querySelector('[data-wc-chords]');
      if (chordsInput && !chordsInput.checked) {
        chordsInput.checked = true;
        chordsInput.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
  });
  hearChordsCleanup = hearChords;
  const onViewPointerDown = (event) => {
    if (!hearChordsCleanup || !hearChordsCleanup.isPlaying()) return;
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    if (target.closest('[data-song-play-along-panel]')
      || target.closest('[data-song-section-loop-panel]')
      || target.closest('[data-hear-play]')
      || target.closest('[data-hear-strum]')
      || target.closest('[data-song-practice-open]')
      || target.closest('[data-song-play-along-open]')
      || target.closest('[data-song-section-loop-open]')) {
      stopHearChords();
    }
  };
  view.addEventListener('pointerdown', onViewPointerDown, true);
  const cleanupPracticeOrder = bindSongPracticeOrder(view, song, {
    openLoopAt: openSectionLoopAt,
    openPlayAlongAt: startPlayAlongAt,
    stopHear: stopHearChords
  });
  const refreshSongKnown = () => {
    const section = view.querySelector('[data-song-know]');
    if (section) section.outerHTML = songKnownChordsMarkup(song);
  };
  const onKnownStorage = (event) => {
    if (event.key === 'loud.knownChords.v1' || event.key === null) refreshSongKnown();
  };
  window.addEventListener('loud:known-chords', refreshSongKnown);
  window.addEventListener('storage', onKnownStorage);
  let initialSectionRaf = 0;
  let initialSectionTimer = 0;
  const rawInitialSection = options ? options.section : '';
  const initialSectionRaw = rawInitialSection === '' || rawInitialSection === null || rawInitialSection === undefined ? -1 : Number(rawInitialSection);
  const initialSection = Number.isInteger(initialSectionRaw) && initialSectionRaw >= 0 ? initialSectionRaw : -1;
  if (initialSection >= 0 && typeof cleanupSongSections.jumpToSection === 'function') {
    initialSectionRaf = window.requestAnimationFrame(() => {
      initialSectionRaf = 0;
      initialSectionTimer = window.setTimeout(() => {
        initialSectionTimer = 0;
        if (songDisposed) return;
        const maxSection = Array.isArray(song.sections) ? song.sections.length - 1 : -1;
        if (initialSection > maxSection) return;
        cleanupSongSections.jumpToSection(initialSection);
      }, 0);
    });
  }
  return () => {
    songDisposed = true;
    if (initialSectionRaf) window.cancelAnimationFrame(initialSectionRaf);
    if (initialSectionTimer) window.clearTimeout(initialSectionTimer);
    window.removeEventListener('loud:known-chords', refreshSongKnown);
    window.removeEventListener('storage', onKnownStorage);
    if (metroBtn) metroBtn.removeEventListener('click', onMetroClick);
    if (strumBtn) strumBtn.removeEventListener('click', onStrumClick);
    if (playAlongBtn) playAlongBtn.removeEventListener('click', onPlayAlongClick);
    if (sectionLoopBtn) sectionLoopBtn.removeEventListener('click', onSectionLoopClick);
    cleanupPracticeOrder();
    if (playAlongCleanup) {
      playAlongCleanup();
      playAlongCleanup = null;
    }
    closeSectionLoop(false);
    view.removeEventListener('pointerdown', onViewPointerDown, true);
    if (hearChordsCleanup) {
      try { hearChordsCleanup(); } catch { /* ignore cleanup errors */ }
      hearChordsCleanup = null;
    }
    cleanupVideo();
    cleanupSongSections();
    cleanupSongChordCheck();
    cleanupChordPanel();
    cleanupChordStrip();
    cleanupChordsInOrder();
    cleanupSectionPractice();
    cleanupSongTools();
    cleanupSongPrint();
    cleanupSongNotes();
    cleanupSongToolkit();
    cleanupSongMarks();
    cleanupRunnerStrip();
    cleanupSetlistPrint();
    cleanupBigChords();
    undo.destroy();
  };
}
