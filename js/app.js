// App shell: bottom tabs, hash router, and page cleanup.

import { getLesson, getSong } from './data.js';
import { getRiff } from './riff-course.js';
import { icon } from './icons.js';
import { topbar } from './ui.js';
import { showToast } from './toast.js';
import { initUpdateNotice } from './update-notice.js';
import { initBackToTop } from './back-to-top.js';
import { installTapSounds } from './sound.js';
import { store } from './store.js';
import { renderLearn, renderLesson } from './views/learn.js';
import { renderRiffLesson } from './views/riffs.js';
import { renderTools } from './views/tools.js';
import { renderSongs, renderSong, renderBand, getBand } from './views/songs.js';
import { renderSongPractice } from './views/song-practice.js';
import { renderSongFinder } from './views/song-finder.js';
import { renderSing } from './views/sing.js';
import { renderMe } from './views/me.js';
import { renderMyProgress } from './views/my-progress.js';
import { renderShop } from './views/shop.js';
import { renderGoals } from './views/goals.js';
import { renderSetlist } from './views/setlist.js';
import { renderCalibrationHub, renderTunerCalibration, renderChordCalibration } from './views/calibration.js';
import { renderGear } from './views/gear.js';
import { renderBadges } from './views/badges.js';
import { renderChordTrainer } from './views/trainer.js';
import { renderChordChanges } from './views/chord-changes.js';
import { renderCommonChordChanges } from './views/common-chord-changes.js';
import { renderChordQuiz } from './views/chord-quiz.js';
import { renderFretboard } from './views/fretboard.js';
import { renderScales } from './views/scales.js';
import { renderStrumming } from './views/strumming.js';
import { renderRhythmTap } from './views/rhythm-tap.js';
import { renderEarTraining } from './views/ear-training.js';
import { renderChordsByEar } from './views/chords-by-ear.js';
import { renderProgressionBuilder } from './views/progression-builder.js';
import { renderPracticeTimer } from './views/practice-timer.js';
import { renderWarmups } from './views/warmups.js';
import { renderCapo } from './views/capo.js';
import { renderToday } from './views/today.js';
import { renderGame } from './views/game.js';
import { renderLaneHub, renderLane } from './views/lane.js';
import { getLaneChart } from './lane-engine.js';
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
  if (section === 'shop') return { name: 'shop', tab: 'me' };
  if (section === 'setlist') return { name: 'setlist', tab: 'songs' };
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
    return { name: 'strumming', tab: 'learn' };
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
  if (section === 'practice-timer' || (section === 'learn' && parts[1] === 'practice-timer')) {
    return { name: 'practiceTimer', tab: 'learn' };
  }
  if (section === 'warmups' || (section === 'learn' && parts[1] === 'warmups')) {
    return { name: 'warmups', tab: 'learn' };
  }
  if (section === 'capo' || (section === 'learn' && parts[1] === 'capo')) {
    return { name: 'capo', tab: 'learn' };
  }
  if (section === 'lane') {
    if (parts[1] === 'lesson' && parts[2]) return { name: 'lane', laneKind: 'lesson', laneId: parts[2], tab: 'learn' };
    if (parts[1] === 'song' && parts[2]) return { name: 'lane', laneKind: 'song', laneId: parts[2], tab: 'songs' };
    return { name: 'laneHub', tab: 'learn' };
  }
  if (section === 'fretboard') return { name: 'fretboard', tab: 'tools' };
  if (section === 'scales') return { name: 'scales', tab: 'learn' };
  if (section === 'tools') return { name: 'tools', tool: parts[1] || 'tuner', tab: 'tools' };
  if (section === 'bands' || section === 'band') {
    if (parts[1]) return { name: 'band', id: parts[1], tab: 'songs' };
    return { name: 'bands', tab: 'songs' };
  }
  if (section === 'songs' || section === 'song') {
    if (parts[1] && parts[2] === 'set') return { name: 'song', id: parts[1], tab: 'songs', setMode: true };
    if (parts[1] && parts[2] === 'practice') return { name: 'songPractice', id: parts[1], tab: 'songs' };
    if (section === 'songs') {
      if (parts[1]) return { name: 'song', id: parts[1], tab: 'songs' };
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

function renderRoute() {
  if (cleanup) {
    try { cleanup(); } catch { /* cleanup should never block the next page */ }
    cleanup = null;
  }

  const route = parseRoute();
  let title = 'LOUD';
  let assignedCleanup = null;

  if (route.name === 'today') {
    assignedCleanup = renderToday(view);
    title = "Today's practice";
  } else if (route.name === 'lesson') {
    const lesson = getLesson(route.id);
    if (lesson) {
      assignedCleanup = renderLesson(view, lesson);
      title = `Lesson ${lesson.number}: ${lesson.title}`;
    } else {
      ({ title } = renderMissing());
    }
  } else if (route.name === 'riff') {
    const riff = getRiff(route.id);
    if (riff) {
      assignedCleanup = renderRiffLesson(view, riff);
      title = `Riff ${riff.number}: ${riff.title}`;
    } else {
      ({ title } = renderMissing());
    }
  } else if (route.name === 'chordChanges') {
    assignedCleanup = renderChordChanges(view, { pairId: route.pairId || '' });
    title = 'Chord Change Challenge';
  } else if (route.name === 'commonChordChanges') {
    renderCommonChordChanges(view);
    title = 'Most common chord changes';
  } else if (route.name === 'chordTrainer') {
    assignedCleanup = renderChordTrainer(view, { pairA: route.pairA, pairB: route.pairB });
    title = 'Chord Change Trainer';
  } else if (route.name === 'chordQuiz') {
    assignedCleanup = renderChordQuiz(view);
    title = 'Chord Quiz';
  } else if (route.name === 'strumming') {
    assignedCleanup = renderStrumming(view);
    title = 'Strumming Patterns';
  } else if (route.name === 'rhythmTap') {
    assignedCleanup = renderRhythmTap(view);
    title = 'Rhythm Tap';
  } else if (route.name === 'earTraining') {
    assignedCleanup = renderEarTraining(view);
    title = 'Ear Training';
  } else if (route.name === 'chordsByEar') {
    assignedCleanup = renderChordsByEar(view);
    title = 'Chords by Ear';
  } else if (route.name === 'progressions') {
    assignedCleanup = renderProgressionBuilder(view);
    title = 'Chord Progression Builder';
  } else if (route.name === 'practiceTimer') {
    assignedCleanup = renderPracticeTimer(view);
    title = 'Practice Timer';
  } else if (route.name === 'warmups') {
    assignedCleanup = renderWarmups(view);
    title = 'Finger Warm-Ups';
  } else if (route.name === 'capo') {
    renderCapo(view);
    title = 'Capo Helper';
  } else if (route.name === 'laneHub') {
    renderLaneHub(view);
    title = 'Scrolling lane';
  } else if (route.name === 'lane') {
    const chart = getLaneChart(route.laneKind, route.laneId);
    if (chart) {
      assignedCleanup = renderLane(view, chart);
      title = `${chart.title} lane`;
    } else {
      ({ title } = renderMissing());
    }
  } else if (route.name === 'fretboard') {
    assignedCleanup = renderFretboard(view);
    title = 'Fretboard map';
  } else if (route.name === 'scales') {
    assignedCleanup = renderScales(view);
    title = 'Scale Explorer';
  } else if (route.name === 'tools') {
    assignedCleanup = renderTools(view, route.tool);
    title = 'Tools';
  } else if (route.name === 'songFinder') {
    renderSongFinder(view);
    title = 'Songs I can play now';
  } else if (route.name === 'songs') {
    assignedCleanup = renderSongs(view, { chordFilter: route.chord || null });
    title = 'Songs';
  } else if (route.name === 'bands') {
    assignedCleanup = renderSongs(view, { initialView: 'bands' });
    title = 'Bands';
  } else if (route.name === 'band') {
    const band = getBand(route.id);
    if (band) {
      assignedCleanup = renderBand(view, band);
      title = band.name;
    } else {
      ({ title } = renderMissing());
    }
  } else if (route.name === 'setlist') {
    assignedCleanup = renderSetlist(view);
    title = 'My setlist';
  } else if (route.name === 'song') {
    const song = getSong(route.id);
    if (song) {
      assignedCleanup = renderSong(view, song, { setMode: Boolean(route.setMode) });
      title = `${song.title} by ${song.artist}`;
    } else {
      ({ title } = renderMissing());
    }
  } else if (route.name === 'songPractice') {
    const song = getSong(route.id);
    if (song) {
      assignedCleanup = renderSongPractice(view, song);
      title = `Practice ${song.title}`;
    } else {
      ({ title } = renderMissing());
    }
  } else if (route.name === 'sing') {
    assignedCleanup = renderSing(view);
    title = 'Sing';
  } else if (route.name === 'myProgress') {
    renderMyProgress(view);
    title = 'My progress';
  } else if (route.name === 'goals') {
    assignedCleanup = renderGoals(view);
    title = 'My goals';
  } else if (route.name === 'shop') {
    renderShop(view);
    title = 'Shop';
  } else if (route.name === 'me') {
    renderMe(view);
    title = 'Me';
  } else if (route.name === 'calibration') {
    renderCalibrationHub(view);
    title = 'Calibration';
  } else if (route.name === 'calTuner') {
    assignedCleanup = renderTunerCalibration(view);
    title = 'Tuner calibration';
  } else if (route.name === 'calChords') {
    assignedCleanup = renderChordCalibration(view);
    title = 'Chord calibration';
  } else if (route.name === 'gear') {
    renderGear(view);
    title = 'My gear';
  } else if (route.name === 'badges') {
    assignedCleanup = renderBadges(view);
    title = 'Badges';
  } else if (route.name === 'game') {
    assignedCleanup = renderGame(view);
    title = 'Riff Rush';
  } else if (route.name === 'learn') {
    renderLearn(view);
    title = 'Learn guitar';
  } else {
    ({ title } = renderMissing());
  }

  cleanup = typeof assignedCleanup === 'function' ? assignedCleanup : null;
  view.dataset.route = route.name;
  setWakeRoute(route);
  const showBackToTop = route.name === 'songs'
    || route.name === 'bands'
    || route.name === 'band'
    || route.name === 'learn'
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
