// App shell: bottom tabs, hash router, and page cleanup.
// Each page module loads only when its route opens, so the first screen
// does not parse lesson, song, chart or tool code it does not use.

import { icon } from './icons.js';
import { topbar } from './ui.js';
import { showToast } from './toast.js';
import { initUpdateNotice } from './update-notice.js';
import { initBackToTop } from './back-to-top.js';
import { installTapSounds } from './sound.js';
import { store } from './store.js';
import { initWakeLock, setWakeRoute } from './wake-lock.js';

const TABS = [
  { id: 'learn', label: 'Learn' },
  { id: 'tools', label: 'Tools' },
  { id: 'songs', label: 'Songs' },
  { id: 'sing', label: 'Sing' },
  { id: 'me', label: 'Me' }
];

const view = document.getElementById('view');
const tabbar = document.getElementById('tabbar');
const backToTop = initBackToTop();
let cleanup = null;
let bandListContext = null;

tabbar.innerHTML = TABS.map((tab) => `
  <a class="tab" href="#/${tab.id}" data-tab="${tab.id}">
    <span class="tab-icon">${icon(tab.id)}</span>
    <span class="tab-label">${tab.label}</span>
  </a>`).join('');

function setActiveTab(tabId) {
  tabbar.querySelectorAll('[data-tab]').forEach((link) => {
    const on = link.dataset.tab === tabId;
    link.classList.toggle('is-active', on);
    if (on) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function routeHash() {
  const full = window.location.hash.replace(/^#\/?/, '');
  const queryIndex = full.indexOf('?');
  const pathPart = queryIndex === -1 ? full : full.slice(0, queryIndex);
  const queryPart = queryIndex === -1 ? '' : full.slice(queryIndex + 1);
  const raw = pathPart.replace(/\/+$/, '');
  const parts = !raw ? [] : raw.split('/').filter(Boolean).map((part) => {
    try { return decodeURIComponent(part); } catch { return part; }
  });
  let query = new URLSearchParams();
  if (queryPart) {
    try { query = new URLSearchParams(queryPart); } catch { /* keep the route usable */ }
  }
  return { parts, query };
}

function partsOfHash() {
  return routeHash().parts;
}

function parseRoute() {
  const { parts, query } = routeHash();
  const section = parts[0] || 'learn';

  if (section === 'today') return { name: 'today', tab: 'learn' };
  if (section === 'chords') return { name: 'tools', tool: 'chords', tab: 'tools' };
  if (section === 'songs-i-can-play') return { name: 'songFinder', tab: 'songs' };
  if (section === 'my-progress') return { name: 'myProgress', tab: 'me' };
  if (section === 'goals') return { name: 'goals', tab: 'me' };
  if (section === 'beginner-path') return { name: 'beginnerPath', tab: 'learn' };
  if (section === 'shop') return { name: 'shop', tab: 'me' };
  if (section === 'setlist') {
    if (parts[1] === 'practice') return { name: 'setlistPractice', tab: 'songs' };
    return { name: 'setlist', tab: 'songs' };
  }
  if (section === 'lesson') return { name: 'lesson', id: parts[1] || '', tab: 'learn' };
  if (section === 'riff') return { name: 'riff', id: parts[1] || '', tab: 'learn' };
  if (section === 'chordchanges' || (section === 'learn' && parts[1] === 'chordchanges')) {
    const offset = section === 'chordchanges' ? 1 : 2;
    return { name: 'chordChanges', pairId: parts[offset] || '', tab: 'learn' };
  }
  if (section === 'chord-trainer' || (section === 'learn' && parts[1] === 'chord-trainer')) {
    const offset = section === 'chord-trainer' ? 1 : 2;
    return { name: 'chordTrainer', pairA: parts[offset] || '', pairB: parts[offset + 1] || '', tab: 'learn' };
  }
  if (section === 'common-chord-changes' || (section === 'learn' && parts[1] === 'common-chord-changes')) {
    return { name: 'commonChordChanges', tab: 'tools' };
  }
  if (section === 'chord-quiz' || (section === 'learn' && parts[1] === 'chord-quiz')) {
    return { name: 'chordQuiz', tab: 'learn' };
  }
  if (section === 'strumming' || (section === 'learn' && parts[1] === 'strumming')) {
    return { name: 'strumming', tab: 'learn', bpm: query.get('bpm') || '' };
  }
  if (section === 'strum' || (section === 'learn' && parts[1] === 'strum')) {
    return { name: 'strumTrainer', tab: 'learn' };
  }
  if (section === 'fingerpick' || (section === 'learn' && parts[1] === 'fingerpick')) {
    return { name: 'fingerpickTrainer', tab: 'learn' };
  }
  if (section === 'finger-independence' || (section === 'learn' && parts[1] === 'finger-independence')) {
    return { name: 'fingerIndependence', tab: 'learn' };
  }
  if (section === 'find-chord' || (section === 'learn' && parts[1] === 'find-chord')) {
    return { name: 'findChord', tab: 'learn' };
  }
  if (section === 'find-progression' || (section === 'learn' && parts[1] === 'find-progression')) {
    return { name: 'findProgression', tab: 'learn' };
  }
  if (section === 'practice-hard-spots' || (section === 'learn' && parts[1] === 'practice-hard-spots')) {
    return { name: 'practiceHardSpots', tab: 'learn' };
  }
  if (section === 'rhythm-tap' || (section === 'learn' && parts[1] === 'rhythm-tap')) {
    return { name: 'rhythmTap', tab: 'learn' };
  }
  if (section === 'ear-training' || (section === 'learn' && parts[1] === 'ear-training')) {
    return { name: 'earTraining', tab: 'learn' };
  }
  if (section === 'chords-by-ear' || (section === 'learn' && parts[1] === 'chords-by-ear')) {
    return { name: 'chordsByEar', tab: 'learn' };
  }
  if (section === 'progressions' || (section === 'learn' && parts[1] === 'progressions')) {
    return { name: 'progressions', tab: 'learn' };
  }
  if (section === 'progression-builder' || (section === 'learn' && parts[1] === 'progression-builder')) {
    return { name: 'progressionBuilder', tab: 'learn' };
  }
  if (section === 'practice-timer' || (section === 'learn' && parts[1] === 'practice-timer')) {
    return { name: 'practiceTimer', tab: 'learn' };
  }
  if (section === 'practice-session' || (section === 'learn' && parts[1] === 'practice-session')) {
    return { name: 'practiceSession', tab: 'learn' };
  }
  if (section === 'practice-history' || (section === 'learn' && parts[1] === 'practice-history')) {
    return { name: 'practiceHistory', tab: 'me' };
  }
  if (section === 'warmups' || (section === 'learn' && parts[1] === 'warmups')) {
    return { name: 'warmups', tab: 'learn' };
  }
  if (section === 'capo' || (section === 'learn' && parts[1] === 'capo')) {
    return { name: 'capo', tab: 'learn' };
  }
  if (section === 'barre-strength' || (section === 'learn' && parts[1] === 'barre-strength')) {
    return { name: 'barreStrength', tab: 'learn' };
  }
  if (section === 'barre-help' || (section === 'learn' && parts[1] === 'barre-help')) {
    return { name: 'barreHelp', tab: 'learn' };
  }
  if (section === 'gear-check' || (section === 'learn' && parts[1] === 'gear-check')) {
    return { name: 'gearCheck', tab: 'learn' };
  }
  if (section === 'tunings' || (section === 'learn' && parts[1] === 'tunings')) {
    return { name: 'tunings', tab: 'learn' };
  }
  if (section === 'notes' || (section === 'learn' && parts[1] === 'notes')) {
    return { name: 'notesMap', tab: 'learn' };
  }
  if (section === 'lane') {
    if (parts[1] === 'lesson' && parts[2]) return { name: 'lane', laneKind: 'lesson', laneId: parts[2], tab: 'learn' };
    if (parts[1] === 'song' && parts[2]) return { name: 'lane', laneKind: 'song', laneId: parts[2], tab: 'songs' };
    return { name: 'laneHub', tab: 'learn' };
  }
  if (section === 'fretboard') return { name: 'fretboard', tab: 'tools' };
  if (section === 'scales' || (section === 'learn' && parts[1] === 'scales')) return { name: 'scales', tab: 'learn' };
  if (section === 'tuner') return { name: 'tools', tool: 'tuner', tab: 'tools' };
  if (section === 'chord-switch' || (section === 'tools' && parts[1] === 'chord-switch')) {
    return { name: 'chordSwitch', tab: 'tools' };
  }
  if (section === 'chord-check' || (section === 'tools' && parts[1] === 'chord-check')) {
    return { name: 'chordCheck', tab: 'tools' };
  }
  if (section === 'sing-it-back' || (section === 'tools' && parts[1] === 'sing-it-back')) {
    return { name: 'singItBack', tab: 'sing' };
  }
  if (section === 'tools') return { name: 'tools', tool: parts[1] || 'tuner', tab: 'tools' };
  if (section === 'bands' || section === 'band') {
    if (parts[1]) return { name: 'band', id: parts[1], tab: 'songs' };
    return { name: 'bands', tab: 'songs' };
  }
  if (section === 'songs' || section === 'song') {
    if (parts[1] && parts[2] === 'set') return { name: 'song', id: parts[1], tab: 'songs', setMode: true };
    if (parts[1] && parts[2] === 'practice') return { name: 'songPractice', id: parts[1], tab: 'songs' };
    if (section === 'songs') {
      if (parts[1]) return { name: 'song', id: parts[1], tab: 'songs', section: query.get('section') || '' };
      return { name: 'songs', tab: 'songs', chord: query.get('chord') || '' };
    }
  }
  if (section === 'sing') return { name: 'sing', tab: 'sing' };
  if (section === 'me') {
    if (parts[1] === 'calibration') {
      if (parts[2] === 'tuner') return { name: 'calTuner', tab: 'me' };
      if (parts[2] === 'chords') return { name: 'calChords', tab: 'me' };
      return { name: 'calibration', tab: 'me' };
    }
    if (parts[1] === 'gear') return { name: 'gear', tab: 'me' };
    if (parts[1] === 'badges') return { name: 'badges', tab: 'me' };
    if (parts[1] === 'game') return { name: 'game', tab: 'me' };
    return { name: 'me', tab: 'me' };
  }
  if (section === 'learn') return { name: 'learn', tab: 'learn' };
  return { name: 'missing', tab: 'learn' };
}

function renderMissing() {
  view.innerHTML = `
    ${topbar('Lost the beat')}
    <header class="page-head">
      <p class="eyebrow">Not found</p>
      <h1 class="page-title">Lost the beat.</h1>
      <p class="page-lede">That page is not here. Head back to your lessons and keep playing.</p>
    </header>
    <a class="btn btn-primary btn-block" href="#/learn">Back to Learn ${icon('arrowRight')}</a>`;
  return { title: 'Not found', tab: 'learn' };
}

let routeToken = 0;

async function loadRoute(...paths) {
  return Promise.all(paths.map((path) => import(path)));
}

async function renderRoute() {
  if (cleanup) {
    try { cleanup(); } catch { /* cleanup should never block the next page */ }
    cleanup = null;
  }

  const token = ++routeToken;
  const stale = () => token !== routeToken;
  const route = parseRoute();
  if (route.name !== 'band') bandListContext = null;
  let title = 'LOUD';
  let assignedCleanup = null;

  if (route.name === 'today') {
    const [, { renderToday }] = await loadRoute('./song-data.js', './views/today.js');
    if (stale()) return;
    assignedCleanup = renderToday(view);
    title = "Today's practice";
  } else if (route.name === 'lesson') {
    const [{ getLesson }, { renderLesson }] = await loadRoute('./data.js', './views/learn.js');
    if (stale()) return;
    const lesson = getLesson(route.id);
    if (lesson) {
      assignedCleanup = renderLesson(view, lesson);
      title = `Lesson ${lesson.number}: ${lesson.title}`;
    } else {
      ({ title } = renderMissing());
    }
  } else if (route.name === 'riff') {
    const [{ getRiff }, { renderRiffLesson }] = await loadRoute('./riff-course.js', './views/riffs.js');
    if (stale()) return;
    const riff = getRiff(route.id);
    if (riff) {
      assignedCleanup = renderRiffLesson(view, riff);
      title = `Riff ${riff.number}: ${riff.title}`;
    } else {
      ({ title } = renderMissing());
    }
  } else if (route.name === 'chordChanges') {
    const [{ renderChordChanges }] = await loadRoute('./views/chord-changes.js');
    if (stale()) return;
    assignedCleanup = renderChordChanges(view, { pairId: route.pairId || '' });
    title = 'Chord Change Challenge';
  } else if (route.name === 'commonChordChanges') {
    const [{ renderCommonChordChanges }] = await loadRoute('./views/common-chord-changes.js');
    if (stale()) return;
    renderCommonChordChanges(view);
    title = 'Most common chord changes';
  } else if (route.name === 'chordTrainer') {
    const [{ renderChordTrainer }] = await loadRoute('./views/trainer.js');
    if (stale()) return;
    assignedCleanup = renderChordTrainer(view, { pairA: route.pairA, pairB: route.pairB });
    title = 'Chord Change Trainer';
  } else if (route.name === 'chordQuiz') {
    const [{ renderChordQuiz }] = await loadRoute('./views/chord-quiz.js');
    if (stale()) return;
    assignedCleanup = renderChordQuiz(view);
    title = 'Chord Quiz';
  } else if (route.name === 'strumming') {
    const [{ renderStrumming }] = await loadRoute('./views/strumming.js');
    if (stale()) return;
    assignedCleanup = renderStrumming(view, { bpm: route.bpm });
    title = 'Strumming Patterns';
  } else if (route.name === 'strumTrainer') {
    const [{ renderStrumTrainer }] = await loadRoute('./views/strum-trainer.js');
    if (stale()) return;
    assignedCleanup = renderStrumTrainer(view);
    title = 'Strum Pattern Trainer';
  } else if (route.name === 'fingerpickTrainer') {
    const [{ renderFingerpickTrainer }] = await loadRoute('./views/fingerpick-trainer.js');
    if (stale()) return;
    assignedCleanup = renderFingerpickTrainer(view);
    title = 'Fingerpicking Pattern Trainer';
  } else if (route.name === 'fingerIndependence') {
    const [{ renderFingerIndependence }] = await loadRoute('./views/finger-independence.js');
    if (stale()) return;
    assignedCleanup = renderFingerIndependence(view);
    title = 'Finger independence';
  } else if (route.name === 'findChord') {
    const [{ renderFindChord }] = await loadRoute('./views/find-chord.js');
    if (stale()) return;
    assignedCleanup = renderFindChord(view);
    title = 'Find a chord by shape';
  } else if (route.name === 'findProgression') {
    const [{ renderFindProgression }] = await loadRoute('./views/find-progression.js');
    if (stale()) return;
    assignedCleanup = renderFindProgression(view);
    title = 'Find songs by progression';
  } else if (route.name === 'practiceHardSpots') {
    const [{ renderPracticeHardSpots }] = await loadRoute('./views/practice-hard-spots.js');
    if (stale()) return;
    assignedCleanup = renderPracticeHardSpots(view);
    title = 'Practice my hard spots';
  } else if (route.name === 'rhythmTap') {
    const [{ renderRhythmTap }] = await loadRoute('./views/rhythm-tap.js');
    if (stale()) return;
    assignedCleanup = renderRhythmTap(view);
    title = 'Rhythm Tap';
  } else if (route.name === 'earTraining') {
    const [{ renderEarTraining }] = await loadRoute('./views/ear-training.js');
    if (stale()) return;
    assignedCleanup = renderEarTraining(view);
    title = 'Ear Training';
  } else if (route.name === 'chordsByEar') {
    const [{ renderChordsByEar }] = await loadRoute('./views/chords-by-ear.js');
    if (stale()) return;
    assignedCleanup = renderChordsByEar(view);
    title = 'Chords by Ear';
  } else if (route.name === 'progressions') {
    const [{ renderProgressions }] = await loadRoute('./views/progressions.js');
    if (stale()) return;
    assignedCleanup = renderProgressions(view);
    title = 'Chord Progression Trainer';
  } else if (route.name === 'progressionBuilder') {
    const [{ renderProgressionBuilder }] = await loadRoute('./views/progression-builder.js');
    if (stale()) return;
    assignedCleanup = renderProgressionBuilder(view);
    title = 'Chord Progression Builder';
  } else if (route.name === 'practiceTimer') {
    const [{ renderPracticeTimer }] = await loadRoute('./views/practice-timer.js');
    if (stale()) return;
    assignedCleanup = renderPracticeTimer(view);
    title = 'Practice Timer';
  } else if (route.name === 'practiceSession') {
    const [{ renderPracticeSession }] = await loadRoute('./views/practice-session.js');
    if (stale()) return;
    assignedCleanup = renderPracticeSession(view);
    title = 'Guided practice session';
  } else if (route.name === 'practiceHistory') {
    const [{ renderPracticeHistory }] = await loadRoute('./views/practice-history.js');
    if (stale()) return;
    assignedCleanup = renderPracticeHistory(view);
    title = 'Practice history';
  } else if (route.name === 'warmups') {
    const [{ renderWarmups }] = await loadRoute('./views/warmups.js');
    if (stale()) return;
    assignedCleanup = renderWarmups(view);
    title = 'Finger Warm-Ups';
  } else if (route.name === 'capo') {
    const [{ renderCapo }] = await loadRoute('./views/capo.js');
    if (stale()) return;
    renderCapo(view);
    title = 'Capo Helper';
  } else if (route.name === 'barreStrength') {
    const [{ renderBarreStrength }] = await loadRoute('./views/barre-strength.js');
    if (stale()) return;
    assignedCleanup = renderBarreStrength(view);
    title = 'Barre chord strength';
  } else if (route.name === 'barreHelp') {
    const [{ renderBarreHelp }] = await loadRoute('./views/barre-help.js');
    if (stale()) return;
    assignedCleanup = renderBarreHelp(view);
    title = 'Barre Chord Helper';
  } else if (route.name === 'gearCheck') {
    const [{ renderGearCheck }] = await loadRoute('./views/gear-check.js');
    if (stale()) return;
    renderGearCheck(view);
    title = 'Guitar check-up';
  } else if (route.name === 'tunings') {
    const [{ renderTunings }] = await loadRoute('./views/tunings.js');
    if (stale()) return;
    assignedCleanup = renderTunings(view);
    title = 'Other tunings';
  } else if (route.name === 'notesMap') {
    const [{ renderNotesMap }] = await loadRoute('./views/notes-map.js');
    if (stale()) return;
    assignedCleanup = renderNotesMap(view);
    title = 'Fretboard Note Map';
  } else if (route.name === 'laneHub') {
    const [{ renderLaneHub }] = await loadRoute('./views/lane.js');
    if (stale()) return;
    renderLaneHub(view);
    title = 'Scrolling lane';
  } else if (route.name === 'lane') {
    const [{ getLaneChart }, { renderLane }] = await loadRoute('./lane-engine.js', './views/lane.js');
    if (stale()) return;
    const chart = getLaneChart(route.laneKind, route.laneId);
    if (chart) {
      assignedCleanup = renderLane(view, chart);
      title = `${chart.title} lane`;
    } else {
      ({ title } = renderMissing());
    }
  } else if (route.name === 'fretboard') {
    const [{ renderFretboard }] = await loadRoute('./views/fretboard.js');
    if (stale()) return;
    assignedCleanup = renderFretboard(view);
    title = 'Fretboard map';
  } else if (route.name === 'scales') {
    const [{ renderScales }] = await loadRoute('./views/scales.js');
    if (stale()) return;
    assignedCleanup = renderScales(view);
    title = 'Scale Trainer';
  } else if (route.name === 'chordSwitch') {
    const [{ renderChordSwitch }] = await loadRoute('./views/chord-switch.js');
    if (stale()) return;
    assignedCleanup = renderChordSwitch(view);
    title = 'Chord Switch Helper';
  } else if (route.name === 'chordCheck') {
    const [{ renderChordCheck }] = await loadRoute('./views/chord-check.js');
    if (stale()) return;
    assignedCleanup = renderChordCheck(view);
    title = 'Chord check';
  } else if (route.name === 'singItBack') {
    const [{ renderSingItBack }] = await loadRoute('./views/sing-it-back.js');
    if (stale()) return;
    assignedCleanup = renderSingItBack(view);
    title = 'Sing it back';
  } else if (route.name === 'tools') {
    const [{ renderTools }] = await loadRoute('./views/tools.js');
    if (stale()) return;
    assignedCleanup = renderTools(view, route.tool);
    title = 'Tools';
  } else if (route.name === 'songFinder') {
    const [{ renderSongFinder }] = await loadRoute('./views/song-finder.js');
    if (stale()) return;
    renderSongFinder(view);
    title = 'Songs I can play now';
  } else if (route.name === 'songs') {
    const [, { renderSongs }] = await loadRoute('./song-data.js', './views/songs.js');
    if (stale()) return;
    assignedCleanup = renderSongs(view, { chordFilter: route.chord || null });
    title = 'Songs';
  } else if (route.name === 'bands') {
    const [, { renderSongs }] = await loadRoute('./song-data.js', './views/songs.js');
    if (stale()) return;
    assignedCleanup = renderSongs(view, { initialView: 'bands' });
    title = 'Bands';
  } else if (route.name === 'band') {
    const [, { getBand, renderBand }] = await loadRoute('./song-data.js', './views/songs.js');
    if (stale()) return;
    const band = getBand(route.id);
    if (band) {
      assignedCleanup = renderBand(view, band, { listContext: bandListContext });
      title = band.name;
    } else {
      ({ title } = renderMissing());
    }
  } else if (route.name === 'setlist') {
    const [{ renderSetlist }] = await loadRoute('./views/setlist.js');
    if (stale()) return;
    assignedCleanup = renderSetlist(view);
    title = 'My setlist';
  } else if (route.name === 'setlistPractice') {
    const [{ renderSetlistPractice }] = await loadRoute('./views/setlist.js');
    if (stale()) return;
    assignedCleanup = renderSetlistPractice(view);
    title = 'Setlist practice';
  } else if (route.name === 'song') {
    const [{ getSong }, { renderSong }] = await loadRoute('./song-data.js', './views/songs.js');
    if (stale()) return;
    const song = getSong(route.id);
    if (song) {
      assignedCleanup = renderSong(view, song, { setMode: Boolean(route.setMode), section: route.section || '' });
      title = `${song.title} by ${song.artist}`;
    } else {
      ({ title } = renderMissing());
    }
  } else if (route.name === 'songPractice') {
    const [{ getSong }, { renderSongPractice }] = await loadRoute('./song-data.js', './views/song-practice.js');
    if (stale()) return;
    const song = getSong(route.id);
    if (song) {
      assignedCleanup = renderSongPractice(view, song);
      title = `Practice ${song.title}`;
    } else {
      ({ title } = renderMissing());
    }
  } else if (route.name === 'sing') {
    const [{ renderSing }] = await loadRoute('./views/sing.js');
    const { mountSingItBackLink } = await import('./sing-it-back.js');
    if (stale()) return;
    assignedCleanup = renderSing(view);
    mountSingItBackLink(view);
    title = 'Sing';
  } else if (route.name === 'myProgress') {
    const [{ renderMyProgress }] = await loadRoute('./views/my-progress.js');
    if (stale()) return;
    renderMyProgress(view);
    title = 'My progress';
  } else if (route.name === 'goals') {
    const [{ renderGoals }] = await loadRoute('./views/goals.js');
    if (stale()) return;
    assignedCleanup = renderGoals(view);
    title = 'My goals';
  } else if (route.name === 'shop') {
    const [{ renderShop }] = await loadRoute('./views/shop.js');
    if (stale()) return;
    renderShop(view);
    title = 'Practice pages';
  } else if (route.name === 'me') {
    const [{ renderMe }] = await loadRoute('./views/me.js');
    if (stale()) return;
    renderMe(view);
    title = 'Me';
  } else if (route.name === 'calibration') {
    const [{ renderCalibrationHub }] = await loadRoute('./views/calibration.js');
    if (stale()) return;
    renderCalibrationHub(view);
    title = 'Calibration';
  } else if (route.name === 'calTuner') {
    const [{ renderTunerCalibration }] = await loadRoute('./views/calibration.js');
    if (stale()) return;
    assignedCleanup = renderTunerCalibration(view);
    title = 'Tuner calibration';
  } else if (route.name === 'calChords') {
    const [{ renderChordCalibration }] = await loadRoute('./views/calibration.js');
    if (stale()) return;
    assignedCleanup = renderChordCalibration(view);
    title = 'Chord calibration';
  } else if (route.name === 'gear') {
    const [{ renderGear }] = await loadRoute('./views/gear.js');
    if (stale()) return;
    renderGear(view);
    title = 'My gear';
  } else if (route.name === 'badges') {
    const [{ renderBadges }] = await loadRoute('./views/badges.js');
    if (stale()) return;
    assignedCleanup = renderBadges(view);
    title = 'My progress';
  } else if (route.name === 'game') {
    const [{ renderGame }] = await loadRoute('./views/game.js');
    if (stale()) return;
    assignedCleanup = renderGame(view);
    title = 'Riff Rush';
  } else if (route.name === 'beginnerPath') {
    const [{ renderBeginnerPath }] = await loadRoute('./views/beginner-path.js');
    if (stale()) return;
    assignedCleanup = renderBeginnerPath(view);
    title = 'Beginner Path';
  } else if (route.name === 'learn') {
    const [{ renderLearn }] = await loadRoute('./views/learn.js');
    if (stale()) return;
    renderLearn(view);
    title = 'Learn guitar';
  } else {
    ({ title } = renderMissing());
  }

  if (stale()) return;
  cleanup = typeof assignedCleanup === 'function' ? assignedCleanup : null;
  view.dataset.route = route.name;
  view.dataset.routeHash = window.location.hash || '#/learn';
  setWakeRoute(route);
  const showBackToTop = route.name === 'songs'
    || route.name === 'bands'
    || route.name === 'band'
    || route.name === 'learn'
    || route.name === 'beginnerPath'
    || route.name === 'barreStrength'
    || route.name === 'barreHelp'
    || route.name === 'tunings'
    || route.name === 'notesMap'
    || route.name === 'findChord'
    || route.name === 'findProgression'
    || route.name === 'practiceHardSpots'
    || route.name === 'song'
    || route.name === 'myProgress'
    || (route.name === 'tools' && route.tool === 'chords');
  view.dataset.backToTop = showBackToTop ? 'on' : 'off';
  setActiveTab(route.tab);
  document.title = `${title} · LOUD`;
  window.scrollTo(0, 0);
  backToTop.setEnabled(showBackToTop);
  view.classList.remove('page-enter');
  void view.offsetWidth;
  view.classList.add('page-enter');
}

store.applyLookSettings();
installTapSounds();
initWakeLock();

if (!window.location.hash) {
  window.history.replaceState(null, '', '#/learn');
}

function bandListContextFromLink(link) {
  const list = link.closest('[data-mp-bands-list], [data-band-nav-list]');
  if (!list) return null;
  const keys = [...new Set([...list.querySelectorAll('a[data-mp-band-link], a[data-band-list-link]')]
    .map((item) => item.getAttribute('data-mp-band-link') || item.getAttribute('data-band-list-link'))
    .filter(Boolean))];
  return keys.length > 1
    ? { keys, source: list.hasAttribute('data-mp-bands-list') ? 'top-bands' : 'band-list' }
    : null;
}

document.addEventListener('click', (event) => {
  const target = event.target instanceof Element ? event.target : null;
  const link = target ? target.closest('a[data-mp-band-link], a[data-band-list-link]') : null;
  if (!link) return;
  const nextContext = bandListContextFromLink(link);
  if (nextContext) bandListContext = nextContext;
}, true);

window.addEventListener('hashchange', renderRoute);
window.addEventListener('offline', () => showToast('You are offline. Lessons and tools still work.', 'info'));
window.addEventListener('online', () => showToast('Back online. Videos work again.', 'ok'));

tabbar.addEventListener('click', (event) => {
  const link = event.target.closest('a[data-tab]');
  if (!link) return;
  if (link.getAttribute('href') === window.location.hash) window.scrollTo(0, 0);
});

initUpdateNotice();

renderRoute();
