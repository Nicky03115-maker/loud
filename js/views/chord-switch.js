// Chord Switch Helper (#/tools/chord-switch, alias #/chord-switch).
// Read-only page: pair and shape choices stay in memory and storage is never written.

import { chordDiagram } from '../diagrams.js';
import { icon } from '../icons.js';
import { detailTopbar, esc } from '../ui.js';
import { store } from '../store.js';
import { playHearChord, stopHearChord } from '../chord-preview.js';
import { readSavedKnownChordList, chordKnownInList } from '../known-chords-filter.js';
import {
  CHORD_SWITCH_DEFAULT_FROM,
  CHORD_SWITCH_DEFAULT_TO,
  chordSwitchChord,
  chordSwitchGroups,
  shapeList,
  shapeLabel,
  shapeIsSaved,
  shapeId,
  defaultShapeIndex,
  diagramForShape,
  switchWords,
  nextFocusPair
} from '../chord-switch.js';

const HEAR_HOLD_SECONDS = 1.1;
const GAP_MS = 420;
const READY_STATUS = 'Tap Hear the change when you are ready.';

function chordOptionsMarkup(selected) {
  return chordSwitchGroups().map((group) => `
    <optgroup label="${esc(group.label)}">
      ${group.chords.map((chord) => `<option value="${esc(chord.name)}"${chord.name === selected ? ' selected' : ''}>${esc(chord.name)} · ${esc(chord.full)}</option>`).join('')}
    </optgroup>`).join('');
}

function shapeCardMarkup(side, label) {
  return `
    <article class="cs-card" data-cs-card="${side}">
      <div class="cs-card-top">
        <span class="cs-side-label">${esc(label)}</span>
        <span class="cs-your-shape" data-cs-your-shape="${side}" hidden>Your shape</span>
      </div>
      <h2 class="cs-chord-name" data-cs-name="${side}"></h2>
      <p class="cs-chord-full" data-cs-full="${side}"></p>
      <div class="cs-diagram" data-cs-diagram="${side}"></div>
      <label class="cs-shape-field">
        <span class="cs-field-label">Shape</span>
        <select class="cs-select cs-shape-select" data-cs-shape="${side}" aria-label="${esc(label)} shape"></select>
      </label>
    </article>`;
}

export function renderChordSwitch(root) {
  let slots = {
    from: makeSlot(CHORD_SWITCH_DEFAULT_FROM),
    to: makeSlot(CHORD_SWITCH_DEFAULT_TO)
  };

  root.innerHTML = `
    ${detailTopbar('#/tools/chords', 'Chords', `<span class="tag tag-yellow">${icon('tools')} Chord Switch Helper</span>`)}
    <div class="cs-page" data-chord-switch data-cs-from="Em" data-cs-to="C" data-cs-playing="false">
      <header class="page-head cs-head">
        <p class="eyebrow">Tools · Chord Switch Helper</p>
        <h1 class="page-title cs-title">Chord switch helper</h1>
        <p class="page-lede">Pick two chords. See both shapes side by side. Learn which fingers stay down and which fingers move.</p>
      </header>

      <section class="sheet cs-panel cs-pickers" aria-label="Pick two chords">
        <div class="cs-picker-grid">
          <label class="cs-field">
            <span class="cs-field-label">From</span>
            <select class="cs-select" data-cs-chord="from" aria-label="From chord">${chordOptionsMarkup(slots.from.chord.name)}</select>
          </label>
          <label class="cs-field">
            <span class="cs-field-label">To</span>
            <select class="cs-select" data-cs-chord="to" aria-label="To chord">${chordOptionsMarkup(slots.to.chord.name)}</select>
          </label>
        </div>
        <p class="cs-current-choice" data-cs-current-choice>From <strong data-cs-current-from>Em</strong> to <strong data-cs-current-to>C</strong>.</p>
      </section>

      <section class="sheet cs-panel cs-stage" aria-label="Chord shapes and finger moves">
        <div class="cs-shapes" data-cs-shapes>
          ${shapeCardMarkup('from', 'From')}
          ${shapeCardMarkup('to', 'To')}
        </div>
        <p class="cs-known-line" data-cs-known-both hidden></p>
        <div class="cs-words" data-cs-words role="status" aria-live="polite"></div>
      </section>

      <section class="sheet cs-panel cs-sound" aria-label="Hear the change">
        <div class="cs-sound-head">
          <h2>Hear the change</h2>
          <p class="cs-sound-copy">Plays <strong data-cs-hint-from>Em</strong>, then a short gap, then <strong data-cs-hint-to>C</strong>.</p>
        </div>
        <div class="cs-actions" role="group" aria-label="Chord switch controls">
          <button type="button" class="btn btn-primary cs-btn-wide" data-cs-hear>${icon('play')}<span>Hear the change</span></button>
          <button type="button" class="btn btn-secondary cs-btn-wide" data-cs-again>${icon('reset')}<span>Again</span></button>
          <div class="cs-actions-row">
            <button type="button" class="btn btn-secondary" data-cs-swap>${icon('reset')}<span>Swap</span></button>
            <button type="button" class="btn btn-secondary" data-cs-next-pair>${icon('arrowRight')}<span>Next pair</span></button>
          </div>
        </div>
        <p class="cs-play-status" data-cs-play-status role="status" aria-live="polite">${READY_STATUS}</p>
        <p class="cs-hint">Next pair goes through Em, C, Am, G, A, D and E. Swap flips the two chords. Your saved shape is used when you have one.</p>
      </section>
      <p class="page-note cs-note">Chords only. Nothing on this page is saved.</p>
    </div>`;

  const pageEl = root.querySelector('[data-chord-switch]');
  const wordsEl = root.querySelector('[data-cs-words]');
  const knownEl = root.querySelector('[data-cs-known-both]');
  const playStatusEl = root.querySelector('[data-cs-play-status]');
  const currentFromEl = root.querySelector('[data-cs-current-from]');
  const currentToEl = root.querySelector('[data-cs-current-to]');
  const hintFromEl = root.querySelector('[data-cs-hint-from]');
  const hintToEl = root.querySelector('[data-cs-hint-to]');

  let sequence = 0;
  let gapTimer = 0;
  let playing = false;
  let destroyed = false;

  function makeSlot(name) {
    let chord = chordSwitchChord(name);
    if (!chord) chord = chordSwitchChord(CHORD_SWITCH_DEFAULT_FROM);
    if (!chord) {
      const firstGroup = chordSwitchGroups()[0];
      chord = firstGroup && firstGroup.chords[0] ? firstGroup.chords[0] : null;
    }
    const shapes = chord ? shapeList(chord) : [];
    const shapeIndex = chord ? defaultShapeIndex(chord, store.getChordShape(chord.name)) : 0;
    return { chord, shapes, shapeIndex };
  }

  function selectedShape(slot) {
    if (!slot || !slot.shapes.length) return null;
    return slot.shapes[slot.shapeIndex] || slot.shapes[0] || null;
  }

  function setStatus(text) {
    if (playStatusEl) playStatusEl.textContent = text;
  }

  function setPlaying(value) {
    playing = Boolean(value);
    if (pageEl) pageEl.dataset.csPlaying = playing ? 'true' : 'false';
  }

  function stopSequence(nextStatus = '') {
    sequence += 1;
    if (gapTimer) {
      window.clearTimeout(gapTimer);
      gapTimer = 0;
    }
    const wasPlaying = playing;
    setPlaying(false);
    stopHearChord();
    if (nextStatus) setStatus(nextStatus);
    else if (wasPlaying) setStatus('Stopped.');
  }

  function paintSide(side) {
    const slot = slots[side];
    const card = root.querySelector(`[data-cs-card="${side}"]`);
    if (!slot || !slot.chord) return;
    const shape = selectedShape(slot);
    const chordSelect = root.querySelector(`[data-cs-chord="${side}"]`);
    if (chordSelect) chordSelect.value = slot.chord.name;
    const nameEl = root.querySelector(`[data-cs-name="${side}"]`);
    if (nameEl) nameEl.textContent = slot.chord.name;
    const fullEl = root.querySelector(`[data-cs-full="${side}"]`);
    if (fullEl) fullEl.textContent = slot.chord.full || '';
    const shapeSelect = root.querySelector(`[data-cs-shape="${side}"]`);
    if (shapeSelect) {
      if (shapeSelect.dataset.csChordFor !== slot.chord.name || shapeSelect.options.length !== slot.shapes.length) {
        shapeSelect.innerHTML = slot.shapes
          .map((item, index) => `<option value="${index}">${index + 1}. ${esc(shapeLabel(item, index))}</option>`)
          .join('');
        shapeSelect.dataset.csChordFor = slot.chord.name;
      }
      shapeSelect.value = String(slot.shapeIndex);
      shapeSelect.disabled = slot.shapes.length < 2;
      shapeSelect.setAttribute('aria-label', `${side === 'from' ? 'From' : 'To'} shape for ${slot.chord.name}`);
    }
    const diagramHolder = root.querySelector(`[data-cs-diagram="${side}"]`);
    if (diagramHolder) {
      const diagram = shape ? diagramForShape(slot.chord, shape) : null;
      diagramHolder.innerHTML = diagram
        ? chordDiagram(diagram)
        : '<p class="cs-no-shape">No shape for this chord.</p>';
    }
    const savedId = store.getChordShape(slot.chord.name);
    const yours = shape ? shapeIsSaved(shape, savedId) : false;
    const yourTag = root.querySelector(`[data-cs-your-shape="${side}"]`);
    if (yourTag) yourTag.hidden = !yours;
    if (card) {
      card.dataset.csCardChord = slot.chord.name;
      card.dataset.csShapeIndex = String(slot.shapeIndex);
      card.dataset.csShapeId = shape ? shapeId(shape) : '';
      card.dataset.csYourShape = yours ? 'true' : 'false';
    }
  }

  function paintWords() {
    if (!wordsEl) return;
    const words = switchWords(
      slots.from.chord,
      selectedShape(slots.from),
      slots.to.chord,
      selectedShape(slots.to)
    );
    wordsEl.textContent = words;
  }

  function paintKnownLine() {
    if (!knownEl) return;
    let both = false;
    try {
      const savedKnown = readSavedKnownChordList();
      both = savedKnown.length > 0
        && Boolean(slots.from.chord && slots.to.chord)
        && chordKnownInList(slots.from.chord, savedKnown)
        && chordKnownInList(slots.to.chord, savedKnown);
    } catch {
      both = false;
    }
    knownEl.hidden = !both;
    knownEl.textContent = both ? 'You know both of these.' : '';
  }

  function paint() {
    if (!slots.from.chord || !slots.to.chord) return;
    const fromName = slots.from.chord.name;
    const toName = slots.to.chord.name;
    paintSide('from');
    paintSide('to');
    if (currentFromEl) currentFromEl.textContent = fromName;
    if (currentToEl) currentToEl.textContent = toName;
    if (hintFromEl) hintFromEl.textContent = fromName;
    if (hintToEl) hintToEl.textContent = toName;
    if (pageEl) {
      pageEl.dataset.csFrom = fromName;
      pageEl.dataset.csTo = toName;
    }
    paintWords();
    paintKnownLine();
  }

  function refreshDiagrams() {
    ['from', 'to'].forEach((side) => {
      const slot = slots[side];
      const shape = selectedShape(slot);
      const holder = root.querySelector(`[data-cs-diagram="${side}"]`);
      if (!slot || !slot.chord || !shape || !holder) return;
      holder.innerHTML = chordDiagram(diagramForShape(slot.chord, shape));
    });
  }

  function startSequence() {
    stopSequence();
    const fromName = slots.from.chord.name;
    const toName = slots.to.chord.name;
    const fromShape = selectedShape(slots.from);
    const toShape = selectedShape(slots.to);
    const fromDiagram = fromShape ? diagramForShape(slots.from.chord, fromShape) : null;
    const toDiagram = toShape ? diagramForShape(slots.to.chord, toShape) : null;
    if (!fromDiagram || !toDiagram) {
      setStatus('No chord shape to hear on this pair.');
      return;
    }
    if (!store.getSoundOn()) {
      setStatus('Sound is off. Turn it on in Me to hear chords.');
      return;
    }
    const mine = sequence;
    setPlaying(true);
    setStatus(`Playing ${fromName}, then ${toName}.`);
    const fromStarted = playHearChord(fromDiagram, {
      holdSeconds: HEAR_HOLD_SECONDS,
      onBlocked: () => {
        if (destroyed || mine !== sequence) return;
        setPlaying(false);
        setStatus('Sound is blocked. Tap Hear the change once more to allow sound.');
      },
      onDone: (info) => {
        if (destroyed || mine !== sequence) return;
        if (!info || info.reason !== 'ended') {
          setPlaying(false);
          if (info && info.reason === 'stopped') setStatus('Stopped.');
          return;
        }
        setStatus(`Next up: ${toName}.`);
        gapTimer = window.setTimeout(() => {
          gapTimer = 0;
          if (destroyed || mine !== sequence) return;
          setStatus(`Playing ${toName}.`);
          const toStarted = playHearChord(toDiagram, {
            holdSeconds: HEAR_HOLD_SECONDS,
            onBlocked: () => {
              if (destroyed || mine !== sequence) return;
              setPlaying(false);
              setStatus('Sound is blocked. Tap Hear the change once more to allow sound.');
            },
            onDone: (info2) => {
              if (destroyed || mine !== sequence) return;
              setPlaying(false);
              if (info2 && info2.reason === 'ended') setStatus(`Played ${fromName}, then ${toName}.`);
              else if (info2 && info2.reason === 'stopped') setStatus('Stopped.');
            }
          });
          if (!toStarted) {
            if (destroyed || mine !== sequence) return;
            setPlaying(false);
            setStatus('Sound could not play right now. Tap Hear the change to try again.');
          }
        }, GAP_MS);
      }
    });
    if (!fromStarted) {
      if (destroyed || mine !== sequence) return;
      setPlaying(false);
      setStatus(store.getSoundOn()
        ? 'Sound could not play right now. Tap Hear the change to try again.'
        : 'Sound is off. Turn it on in Me to hear chords.');
    }
  }

  function onChordPick(side, value) {
    const nextChord = chordSwitchChord(value);
    if (!nextChord) {
      paint();
      return;
    }
    stopSequence(READY_STATUS);
    slots[side] = makeSlot(nextChord.name);
    paint();
  }

  function onShapePick(side, value) {
    const slot = slots[side];
    const index = Number(value);
    if (!slot || !Number.isInteger(index) || index < 0 || index >= slot.shapes.length) {
      paint();
      return;
    }
    stopSequence(READY_STATUS);
    slot.shapeIndex = index;
    paint();
  }

  function swapPair() {
    stopSequence(READY_STATUS);
    const oldFrom = slots.from;
    slots.from = slots.to;
    slots.to = oldFrom;
    paint();
  }

  function nextPair() {
    stopSequence(READY_STATUS);
    const next = nextFocusPair(slots.from.chord.name, slots.to.chord.name);
    slots = { from: makeSlot(next.from), to: makeSlot(next.to) };
    paint();
  }

  const onClick = (event) => {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    const button = target.closest('[data-cs-hear], [data-cs-again], [data-cs-swap], [data-cs-next-pair]');
    if (!button) return;
    if (button.hasAttribute('data-cs-hear') || button.hasAttribute('data-cs-again')) {
      startSequence();
      return;
    }
    if (button.hasAttribute('data-cs-swap')) {
      swapPair();
      return;
    }
    nextPair();
  };

  const onChange = (event) => {
    const target = event.target;
    if (!target || typeof target.matches !== 'function') return;
    if (target.matches('[data-cs-chord]')) {
      onChordPick(target.dataset.csChord, target.value);
      return;
    }
    if (target.matches('[data-cs-shape]')) onShapePick(target.dataset.csShape, target.value);
  };

  const onHashChange = () => {
    stopSequence();
  };

  const onPageHide = () => {
    stopSequence();
  };

  const onBeforeUnload = () => {
    stopSequence();
  };

  const onVisibility = () => {
    if (document.hidden || document.visibilityState === 'hidden') stopSequence();
  };

  root.addEventListener('click', onClick);
  root.addEventListener('change', onChange);
  window.addEventListener('loud:left-handed', refreshDiagrams);
  window.addEventListener('hashchange', onHashChange);
  window.addEventListener('pagehide', onPageHide);
  window.addEventListener('beforeunload', onBeforeUnload);
  document.addEventListener('visibilitychange', onVisibility);

  paint();

  return function cleanupChordSwitch() {
    destroyed = true;
    stopSequence();
    root.removeEventListener('click', onClick);
    root.removeEventListener('change', onChange);
    window.removeEventListener('loud:left-handed', refreshDiagrams);
    window.removeEventListener('hashchange', onHashChange);
    window.removeEventListener('pagehide', onPageHide);
    window.removeEventListener('beforeunload', onBeforeUnload);
    document.removeEventListener('visibilitychange', onVisibility);
  };
}
