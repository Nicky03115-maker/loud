// Shared Chord of the day card for the Home page and the Today page.
// Uses the existing chord shapes panel, Goes with module and chord sounds.
// State stays in loud.chordOfDay.v1 and loud.knownChords.v1. No new keys.

import { chordDiagram } from './diagrams.js';
import { icon } from './icons.js';
import { esc } from './ui.js';
import { showToast } from './toast.js';
import { store } from './store.js';
import { chordKnownInList, readKnownChordList, readSavedKnownChordList } from './known-chords-filter.js';
import { chordTip, getChordOfDay, shapeLabel } from './chord-of-day.js';
import { bindChordHearControls, playChordSlowly, stopHearChord, stopSlowChord } from './chord-preview.js';
import { bindGoesWith, goesWithMarkup, stopGoesWithPlayback } from './chord-goes-with.js';
import { createChordPanelModal } from './chord-panel.js';

function shapeDiagramFor(chord, shape) {
  const source = shape && (shape.diagram || shape);
  if (!source || !Array.isArray(source.frets)) return null;
  return {
    ...source,
    name: chord.name,
    frets: source.frets.slice(),
    fingers: Array.isArray(source.fingers)
      ? source.fingers.slice()
      : (shape && Array.isArray(shape.fingers) ? shape.fingers.slice() : []),
    barre: source.barre || (shape && shape.barre) || null,
    startFret: source.startFret || (shape && shape.startFret) || 1
  };
}

function cotdHistoryHTML(cotd) {
  const items = Array.isArray(cotd && cotd.history)
    ? cotd.history.filter((item) => item && item.name && Number.isFinite(item.shapeCount) && item.shapeCount > 0)
    : [];
  if (!items.length) return '';
  const streak = Number.isFinite(cotd.streak) && cotd.streak > 0 ? Math.round(cotd.streak) : 0;
  const streakHTML = streak > 0
    ? `<p class="cotd-streak" data-cotd-streak>${streak} day${streak === 1 ? '' : 's'} in a row</p>`
    : '';
  const chips = items.map((item) => {
    const shapeText = `${item.shapeCount} shape${item.shapeCount === 1 ? '' : 's'}`;
    return `<button type="button" class="cotd-history-chip" data-cotd-history-chip data-cotd-history-chord="${esc(item.name)}" data-cotd-history-chord-id="${esc(item.chordId || item.chord || '')}" data-cotd-history-date="${esc(item.date || '')}" data-cotd-history-shapes="${item.shapeCount}" aria-label="Open shapes for ${esc(item.name)}, ${shapeText}"><span class="cotd-history-name">${esc(item.name)}</span><span class="cotd-history-count">${shapeText}</span></button>`;
  }).join('');
  return `<div class="cotd-history" data-cotd-history>${streakHTML}<div class="cotd-history-row" data-cotd-history-row role="group" aria-label="Recent chords">${chips}</div></div>`;
}

export function chordOfDayCardHTML(cotd, options = {}) {
  if (!cotd || !cotd.chord || !cotd.shape) return '';
  const { chord, shape, song, day = '', seen = false } = cotd;
  const idPrefix = options.idPrefix || 'cotd';
  const extraClass = options.className ? ` ${options.className}` : '';
  const known = chordKnownInList(chord, readKnownChordList());
  const diagram = shapeDiagramFor(chord, shape);
  if (!diagram) return '';
  const line = song
    ? `Used in <a class="cotd-song-link" href="#/songs/${encodeURIComponent(song.id)}" data-cotd-song-link>${esc(song.title)}</a> by ${esc(song.artist)}.`
    : esc(chordTip(shape));
  const seenHTML = seen
    ? '<p class="cotd-seen" data-cotd-seen-line>You have seen this chord before</p>'
    : '';
  const historyHTML = cotdHistoryHTML(cotd);
  return `
    <section class="sheet cotd-card${extraClass}" aria-labelledby="${esc(idPrefix)}-title" data-cotd-card data-cotd-day="${esc(day)}" data-cotd-chord="${esc(chord.name)}" data-cotd-chord-id="${esc(chord.id)}" data-cotd-seen="${seen ? 'true' : 'false'}">
      <div class="cotd-head">
        <p class="eyebrow">Chord of the day</p>
      </div>
      <div class="cotd-main">
        <div class="cotd-copy">
          <h2 class="cotd-title" id="${esc(idPrefix)}-title" data-cotd-title>${esc(chord.name)}</h2>
          <p class="cotd-lead" data-cotd-lead>Today's chord: ${esc(chord.name)}</p>
          <p class="cotd-meta" data-cotd-meta>${esc(chord.full)} · <b>${esc(shapeLabel(shape))}</b></p>
          ${seenHTML}
        </div>
        <div class="cotd-diagram" data-cotd-diagram>${chordDiagram(diagram)}</div>
      </div>
      <div class="cotd-actions" data-hear-group data-hear-chord="${esc(chord.name)}" data-hear-chord-id="${esc(chord.id)}" data-cotd-actions data-hear-state="idle">
        <button type="button" class="btn btn-secondary cotd-btn cotd-hear chord-hear-btn chord-hear-btn--play" data-cotd-hear data-hear-play aria-pressed="false" aria-label="Hear ${esc(chord.name)} chord">${icon('play')} <span>Hear it</span></button>
        <button type="button" class="btn btn-secondary cotd-btn cotd-strum chord-hear-btn chord-hear-btn--strum" data-cotd-strum data-hear-strum aria-pressed="false" aria-label="Strum ${esc(chord.name)} chord">${icon('play')} <span>Strum</span></button>
        <button type="button" class="btn btn-secondary cotd-btn cotd-shapes" data-cotd-shapes aria-label="See all shapes for ${esc(chord.name)}">${icon('grid')} <span>See all shapes</span></button>
        <button type="button" class="btn btn-secondary cotd-btn cotd-goes-with-btn" data-cotd-goes-with aria-expanded="false" aria-controls="${esc(idPrefix)}-goes-with" aria-label="Goes with ${esc(chord.name)}">${icon('pick')} <span>Goes with</span></button>
        <button type="button" class="btn btn-secondary cotd-btn cotd-slow" data-cotd-slow aria-pressed="false" aria-label="Play ${esc(chord.name)} slowly, one note at a time from the lowest string to the highest">${icon('play')} <span data-slow-label>Play it slowly</span></button>
        <button type="button" class="btn btn-secondary cotd-btn cotd-know${known ? ' is-known' : ''}" data-cotd-know data-cotd-known="${known ? 'true' : 'false'}" aria-pressed="${known ? 'true' : 'false'}" aria-label="${known ? `${esc(chord.name)} is in Chords I know. Tap to remove it.` : `I know this one: add ${esc(chord.name)} to Chords I know.`}">${known ? `${icon('check')} <span>Known</span>` : '<span>I know this one</span>'}</button>
        <p class="chord-hear-status cotd-hear-status" data-chord-hear-status role="status" aria-live="polite"></p>
      </div>
      <p class="cotd-line" data-cotd-line>${line}</p>
      ${historyHTML}
      <div class="cotd-goes-with-slot" id="${esc(idPrefix)}-goes-with" data-cotd-goes-with-slot hidden></div>
    </section>`;
}

export function bindChordOfDayCard(view, options = {}) {
  const scope = view || document;
  const card = scope && scope.matches && scope.matches('[data-cotd-card]')
    ? scope
    : (scope && scope.querySelector ? scope.querySelector('[data-cotd-card]') : null);
  if (!card) return () => {};
  const cotd = options.cotd || getChordOfDay(options.now instanceof Date ? options.now : new Date());
  const chord = cotd && cotd.chord;
  const shape = cotd && cotd.shape;
  const diagram = chord && shape ? shapeDiagramFor(chord, shape) : null;
  if (!chord || !shape || !diagram) return () => {};

  const actions = card.querySelector('[data-cotd-actions]');
  const diagramEl = card.querySelector('[data-cotd-diagram]');
  const shapesBtn = card.querySelector('[data-cotd-shapes]');
  const goesWithBtn = card.querySelector('[data-cotd-goes-with]');
  const goesWithSlot = card.querySelector('[data-cotd-goes-with-slot]');
  const slowBtn = card.querySelector('[data-cotd-slow]');
  const knowBtn = card.querySelector('[data-cotd-know]');
  const historyChips = Array.from(card.querySelectorAll('[data-cotd-history-chip]'));
  const modal = createChordPanelModal(view || document.getElementById('view') || card, { looseFallback: true });
  const cleanupHear = bindChordHearControls(card, { getDiagram: () => diagram });
  let cleanupGoesWith = null;
  let goesWithOpen = false;
  let disposed = false;

  function paintSlow(playing) {
    if (!slowBtn) return;
    slowBtn.classList.toggle('is-playing', playing);
    slowBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    slowBtn.setAttribute('aria-label', playing
      ? `Stop playing ${chord.name} slowly`
      : `Play ${chord.name} slowly, one note at a time from the lowest string to the highest`);
    const label = slowBtn.querySelector('[data-slow-label]');
    if (label) label.textContent = playing ? 'Stop' : 'Play it slowly';
  }

  function closeGoesWith() {
    if (!goesWithSlot) return;
    stopGoesWithPlayback('stopped');
    if (cleanupGoesWith) {
      const cleanup = cleanupGoesWith;
      cleanupGoesWith = null;
      try { cleanup(); } catch { /* keep the card usable */ }
    }
    goesWithSlot.hidden = true;
    goesWithSlot.innerHTML = '';
    goesWithOpen = false;
    if (goesWithBtn) goesWithBtn.setAttribute('aria-expanded', 'false');
  }

  function toggleGoesWith() {
    if (!goesWithSlot || !goesWithBtn) return;
    if (goesWithOpen) {
      closeGoesWith();
      return;
    }
    stopHearChord();
    stopSlowChord();
    paintSlow(false);
    closeGoesWith();
    goesWithSlot.innerHTML = goesWithMarkup(chord.name, { surface: 'panel' });
    goesWithSlot.hidden = false;
    goesWithOpen = true;
    goesWithBtn.setAttribute('aria-expanded', 'true');
    cleanupGoesWith = bindGoesWith(goesWithSlot, {
      onOpenChord: (name, trigger) => {
        modal.openPanel(name, trigger);
      }
    });
  }

  function onShapes() {
    modal.openPanel(chord.name, shapesBtn);
  }

  function onHistoryChip(event) {
    const chip = event.currentTarget;
    const name = chip && chip.dataset ? (chip.dataset.cotdHistoryChord || '') : '';
    if (!name) return;
    stopHearChord();
    stopSlowChord();
    paintSlow(false);
    modal.openPanel(name, chip);
  }

  function onSlow() {
    if (!slowBtn) return;
    if (slowBtn.classList.contains('is-playing')) {
      stopSlowChord();
      paintSlow(false);
      return;
    }
    const played = playChordSlowly(diagram, { onDone: () => paintSlow(false) });
    paintSlow(played);
  }

  function paintKnown(known) {
    if (!knowBtn) return;
    knowBtn.classList.toggle('is-known', known);
    knowBtn.dataset.cotdKnown = known ? 'true' : 'false';
    knowBtn.setAttribute('aria-pressed', known ? 'true' : 'false');
    knowBtn.setAttribute('aria-label', known
      ? `${chord.name} is in Chords I know. Tap to remove it.`
      : `I know this one: add ${chord.name} to Chords I know.`);
    knowBtn.innerHTML = known ? `${icon('check')} <span>Known</span>` : '<span>I know this one</span>';
  }

  function onKnow() {
    const saved = readSavedKnownChordList();
    const base = saved.length ? saved : readKnownChordList();
    const known = chordKnownInList(chord, base);
    const next = known
      ? base.filter((entry) => !chordKnownInList(chord, [entry]))
      : [...base, chord.id];
    const didSave = store.setKnownChords(next);
    paintKnown(!known);
    if (!didSave) showToast('This browser did not let the app save that chord.', 'info');
    else showToast(known ? `${chord.name} removed from Chords I know.` : `${chord.name} added to Chords I know.`, 'ok');
  }

  function onLeftHanded() {
    if (!diagramEl) return;
    diagramEl.innerHTML = chordDiagram(diagram);
  }

  function onStorage(event) {
    if (event.key !== 'loud.leftHanded.v1' && event.key !== null) return;
    onLeftHanded();
  }

  function stopAllSounds() {
    stopHearChord();
    stopSlowChord();
    paintSlow(false);
    stopGoesWithPlayback('stopped');
  }

  function onVisibility() {
    if (document.visibilityState === 'hidden' || document.hidden) stopAllSounds();
  }

  function onRouteChange() {
    stopAllSounds();
  }

  if (shapesBtn) shapesBtn.addEventListener('click', onShapes);
  if (goesWithBtn) goesWithBtn.addEventListener('click', toggleGoesWith);
  if (slowBtn) slowBtn.addEventListener('click', onSlow);
  if (knowBtn) knowBtn.addEventListener('click', onKnow);
  historyChips.forEach((chip) => chip.addEventListener('click', onHistoryChip));
  if (actions && slowBtn) paintSlow(false);
  window.addEventListener('loud:left-handed', onLeftHanded);
  window.addEventListener('storage', onStorage);
  window.addEventListener('hashchange', onRouteChange);
  window.addEventListener('pagehide', onRouteChange);
  window.addEventListener('beforeunload', onRouteChange);
  document.addEventListener('visibilitychange', onVisibility);

  return () => {
    if (disposed) return;
    disposed = true;
    stopAllSounds();
    if (cleanupHear) {
      const cleanup = cleanupHear;
      try { cleanup(); } catch { /* ignore cleanup errors */ }
    }
    closeGoesWith();
    try { modal.closePanel(false); } catch { /* ignore close errors */ }
    if (shapesBtn) shapesBtn.removeEventListener('click', onShapes);
    if (goesWithBtn) goesWithBtn.removeEventListener('click', toggleGoesWith);
    if (slowBtn) slowBtn.removeEventListener('click', onSlow);
    if (knowBtn) knowBtn.removeEventListener('click', onKnow);
    historyChips.forEach((chip) => chip.removeEventListener('click', onHistoryChip));
    window.removeEventListener('loud:left-handed', onLeftHanded);
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('hashchange', onRouteChange);
    window.removeEventListener('pagehide', onRouteChange);
    window.removeEventListener('beforeunload', onRouteChange);
    document.removeEventListener('visibilitychange', onVisibility);
  };
}
