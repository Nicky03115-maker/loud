// Practice mode for one song: pick a section, hear the click, play along.

import { resolveChord } from '../core-data.js';
import { store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { chordDiagram } from '../diagrams.js';
import { playClick } from '../metronome.js';
import { drumGuideFor, scheduleDrumBeat } from '../drum-beat.js';
import { scheduleChordBar } from '../chord-backing.js';
import { recordSongPracticeFinish, SONG_PRACTICE_COINS } from '../extras.js';
import { bindSongToolkit, songToolkitMarkup } from '../song-toolkit.js';
import {
  AUTO_ADVANCE_COUNT_IN,
  DEFAULT_PRACTICE_SPEED,
  PRACTICE_SPEEDS,
  buildPracticeSections,
  clampSongBpm,
  practiceBpm,
  sectionBarLabel,
  timeSignatureFor,
  totalPracticeBars
} from '../song-practice.js';

function speedMarkup(songBpm, speedPct) {
  return PRACTICE_SPEEDS.map((pct) => {
    const on = pct === speedPct;
    return `
      <button type="button" class="pm-speed-btn${on ? ' is-active' : ''}" data-pm-speed="${pct}" aria-pressed="${on ? 'true' : 'false'}">
        <strong>${pct}%</strong>
        <small>${practiceBpm(songBpm, pct)} BPM</small>
      </button>`;
  }).join('');
}

function partMarkup(song, sections, showWhole) {
  const totalBars = totalPracticeBars(sections);
  const parts = [];
  if (showWhole) {
    const allDone = sections.length > 0 && sections.every((section) => store.isSectionPracticeDone(song.id, section.name));
    parts.push(`
      <button type="button" class="pm-part is-active" data-pm-part="whole" aria-pressed="true" aria-label="Whole song, ${sections.length} sections, ${sectionBarLabel(totalBars)}${allDone ? ', all sections practiced' : ''}">
        <span class="pm-part-main">
          <strong class="pm-part-name">Whole song</strong>
          <small class="pm-part-bars">${sections.length} sections · ${sectionBarLabel(totalBars)}</small>
        </span>
        <span class="pm-part-tick${allDone ? ' is-done' : ''}" aria-hidden="true">${allDone ? icon('check') : ''}</span>
      </button>`);
  }
  sections.forEach((section) => {
    const done = store.isSectionPracticeDone(song.id, section.name);
    const barLabel = sectionBarLabel(section.barCount);
    parts.push(`
      <button type="button" class="pm-part${!showWhole && section.index === 0 ? ' is-active' : ''}" data-pm-part="${section.index}" aria-pressed="${!showWhole && section.index === 0 ? 'true' : 'false'}" aria-label="${esc(section.name)}, ${barLabel}${done ? ', practiced' : ''}">
        <span class="pm-part-main">
          <strong class="pm-part-name">${esc(section.name)}</strong>
          <small class="pm-part-bars">${barLabel}${section.repeat > 1 ? ` · ${section.repeat} passes` : ''}</small>
        </span>
        <span class="pm-part-tick${done ? ' is-done' : ''}" aria-hidden="true">${done ? icon('check') : ''}</span>
      </button>`);
  });
  return parts.join('');
}

export function renderSongPractice(view, song) {
  const sections = buildPracticeSections(song);
  const timeSig = timeSignatureFor(song);
  const songBpm = clampSongBpm(song.bpm);
  const totalBars = totalPracticeBars(sections);
  const showWhole = !(sections.length === 1 && sections[0].name === 'Whole song');
  let clickOn = true;
  let drumOn = store.getDrumBeatOn();
  let backingOn = false;
  let backingBus = null;
  let sessionAwards = new Set();

  let selected = showWhole ? -1 : 0;
  let speedPct = DEFAULT_PRACTICE_SPEED;
  let autoAdvance = true;
  let playing = false;
  let phase = 'idle';
  let queue = [];
  let queuePos = 0;
  let barIndex = 0;
  let beatIndex = 0;
  let countInLeft = 0;
  let countInTotal = 0;
  let countInMode = 'initial';
  let lastBarKey = '';
  let ctx = null;
  let schedulerId = 0;
  let nextTime = 0;
  let schedFinished = false;
  let runToken = 0;
  const visualTimers = new Set();
  let barEls = [];
  let beatEls = [];
  const reduceMotion = typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!sections.length) {
    view.innerHTML = `
      ${detailTopbar('#/songs', 'Songs', '<span class="tag tag-ghost">Practice mode</span>')}
      <header class="page-head">
        <p class="eyebrow">Practice mode</p>
        <h1 class="page-title">No sections yet.</h1>
        <p class="page-lede">This song has no sections to practice.</p>
      </header>
      <a class="btn btn-primary btn-block" href="#/songs/${encodeURIComponent(song.id)}">Back to song ${icon('arrowRight')}</a>`;
    return () => {};
  }

  const chartChordByName = new Map();
  (song.chords || []).forEach((ref) => {
    const chord = resolveChord(ref);
    if (chord && chord.name && !chartChordByName.has(chord.name)) chartChordByName.set(chord.name, chord);
  });
  const chordForName = (name) => chartChordByName.get(name) || resolveChord(name) || null;

  function sectionChordSequence(section) {
    const sourceBars = section && Array.isArray(section.patternBars) && section.patternBars.length
      ? section.patternBars
      : (section && Array.isArray(section.bars) ? section.bars : []);
    if (sourceBars.length) {
      const items = [];
      sourceBars.forEach((bar, barIndex) => {
        (Array.isArray(bar) ? bar : []).forEach((name) => {
          const chordName = String(name || '').trim();
          if (chordName) items.push({ name: chordName, barIndex });
        });
      });
      return { mappable: items.length > 0, items, patternBarCount: sourceBars.length };
    }
    const flat = Array.isArray(section && section.chords) ? section.chords : [];
    const items = flat
      .map((name) => String(name || '').trim())
      .filter(Boolean)
      .map((name) => ({ name, barIndex: null }));
    return { mappable: false, items, patternBarCount: 0 };
  }

  function chordsCardMarkup(section) {
    const sequence = sectionChordSequence(section);
    const tiles = sequence.items.map((item, index) => {
      const chord = chordForName(item.name);
      if (!chord) return '';
      const meta = sequence.mappable
        ? `<span class="pm-chord-bar"><span class="pm-chord-bar-label">Bar ${item.barIndex + 1}</span><span class="pm-chord-now">Playing</span></span>`
        : '';
      return `<div class="pm-chord-tile" data-pm-chord-tile data-pm-chord-index="${index}"${sequence.mappable ? ` data-pm-chord-bar="${item.barIndex}"` : ''}>
        <strong class="pm-chord-name">${esc(chord.name)}</strong>
        <div class="pm-chord-diagram" data-pm-chord-diagram>${chordDiagram(chord)}</div>
        ${meta}
      </div>`;
    }).filter(Boolean);
    const count = tiles.length;
    const countLabel = `${count} ${count === 1 ? 'chord' : 'chords'}`;
    const repeatNote = section.repeat > 1 ? ` The bar pattern repeats ${section.repeat} passes.` : '';
    const copy = sequence.mappable
      ? `Chords for ${esc(section.name)}, in playing order.${repeatNote} The highlight shows the bar that is playing now.`
      : `Chords for ${esc(section.name)}, in playing order. This chart lists no bar positions, so there is no highlight.`;
    return `<section class="sheet pm-chords-card" data-pm-chords-card data-pm-chords-mappable="${sequence.mappable ? 'true' : 'false'}" data-pm-chords-bars="${sequence.patternBarCount}" aria-labelledby="pm-chords-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Chord shapes</p>
          <h2 id="pm-chords-title" data-pm-chords-title>Chords in this section</h2>
        </div>
        <span class="tag tag-ghost" data-pm-chords-count>${countLabel}</span>
      </div>
      <p class="section-copy" data-pm-chords-copy>${copy}</p>
      ${tiles.length ? `<div class="pm-chord-grid" data-pm-chords-grid>${tiles.join('')}</div>` : '<p class="pm-chords-empty" data-pm-chords-empty>This section has no chords in the chart.</p>'}
    </section>`;
  }

  const previewSection = () => (selected >= 0 ? sections[selected] : sections[0]);
  const previewTitle = () => (selected >= 0 ? sections[selected].name : 'Whole song');
  const previewMeta = () => {
    if (selected >= 0) {
      return `Section ${selected + 1} of ${sections.length} · ${sectionBarLabel(sections[selected].barCount)} · ${practiceBpm(songBpm, speedPct)} BPM · ${timeSig.label}`;
    }
    return `${sections.length} sections in order · ${sectionBarLabel(totalBars)} · ${practiceBpm(songBpm, speedPct)} BPM · ${timeSig.label}`;
  };
  const sectionMeta = (section) => `Section ${section.index + 1} of ${sections.length} · ${sectionBarLabel(section.barCount)} · ${practiceBpm(songBpm, speedPct)} BPM · ${timeSig.label}`;
  const drumGuide = drumGuideFor(timeSig.label);
  const soundNoteCopy = () => {
    if (!store.getSoundOn()) {
      return backingOn
        ? 'App sounds are off in Me. The bars still move, but the click, drums and chords are silent.'
        : 'App sounds are off in Me. The bars still move, but the click and drums are silent.';
    }
    if (!backingOn) {
      if (clickOn && drumOn) return 'App sounds are on. You will hear the click and drum beat.';
      if (drumOn) return 'App sounds are on. You will hear the drum beat.';
      if (clickOn) return 'App sounds are on. You will hear the click.';
      return 'Click and drums are off. The bars still move.';
    }
    const heard = [];
    if (backingOn) heard.push('the backing chords');
    if (clickOn) heard.push('the click');
    if (drumOn) heard.push('the drum beat');
    if (!heard.length) return 'Click, drums and chord backing are off. The bars still move.';
    if (heard.length === 1) return `App sounds are on. You will hear ${heard[0]}.`;
    if (heard.length === 2) return `App sounds are on. You will hear ${heard[0]} and ${heard[1]}.`;
    return `App sounds are on. You will hear ${heard[0]}, ${heard[1]} and ${heard[2]}.`;
  };

  view.innerHTML = `
    ${detailTopbar(`#/songs/${encodeURIComponent(song.id)}`, 'Song', '<span class="tag tag-ghost">Practice mode</span>')}
    <header class="page-head pm-head">
      <p class="eyebrow">${esc(song.artist)}</p>
      <h1 class="page-title">Practice <span class="hero-hot">${esc(song.title)}.</span></h1>
      <p class="page-lede">Pick a part. LOUD clicks the beat. Start slow and speed up when you are ready.</p>
      <div class="pm-song-meta" aria-label="Song tempo and time signature">
        <span class="tag tag-yellow">${songBpm} BPM</span>
        <span class="tag">${timeSig.label}</span>
        <span class="tag tag-ghost">${sections.length} sections</span>
      </div>
    </header>

    ${songToolkitMarkup(song)}

    <section class="sheet pm-list-card" aria-labelledby="pm-pick-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Step 1</p>
          <h2 id="pm-pick-title">Pick a part</h2>
        </div>
        <span class="tag tag-ghost">${sectionBarLabel(totalBars)}</span>
      </div>
      <p class="section-copy">Pick one section, or play the whole song in order. A tick shows each part you finish.</p>
      <div class="pm-list" role="group" aria-label="Song sections">
        ${partMarkup(song, sections, showWhole)}
      </div>
    </section>

    <section class="sheet pm-stage" data-pm-stage data-phase="idle" aria-labelledby="pm-stage-title">
      <div class="section-head pm-stage-head">
        <div>
          <p class="eyebrow">Now practicing</p>
          <h2 id="pm-stage-title" class="pm-current" data-pm-current>${esc(previewTitle())}</h2>
        </div>
        <span class="tag tag-yellow" data-pm-current-tag>${timeSig.label} · ${practiceBpm(songBpm, speedPct)} BPM</span>
      </div>
      <p class="pm-current-meta" data-pm-current-meta>${esc(previewMeta())}</p>

      <div class="pm-countin" data-pm-countin hidden>
        <span class="pm-countin-label" data-pm-countin-label>Count in</span>
        <strong class="pm-countin-num" data-pm-countin-num>1</strong>
        <span class="pm-countin-sub" data-pm-countin-sub>of 4 beats</span>
      </div>

      <div class="pm-beats" data-pm-beats role="group" aria-label="Beats in the bar">
        ${Array.from({ length: timeSig.beats }, (_, index) => `<span class="pm-beat${index === 0 ? ' is-accent' : ''}" data-pm-beat="${index}">${index + 1}</span>`).join('')}
      </div>

      <div class="pm-bar-read">
        <span class="pm-bar-text" data-pm-bar-text>Bar 1</span>
        <span class="pm-bars-left" data-pm-bars-left></span>
      </div>
      <div class="pm-bars" data-pm-bars aria-label="Bars in this section"></div>

      <p class="pm-status" data-pm-status role="status" aria-live="polite">Ready. Pick a part and tap Play.</p>
      <p class="pm-reward" data-pm-reward hidden role="status" aria-live="polite"></p>

      <div class="pm-actions">
        <button type="button" class="btn btn-primary btn-block pm-play-btn" data-pm-play aria-pressed="false"><span class="toggle-icon toggle-play" aria-hidden="true"></span><span data-pm-play-label>Play</span></button>
        <div class="pm-nav-row">
          <button type="button" class="btn btn-secondary" data-pm-prev>Previous section</button>
          <button type="button" class="btn btn-secondary" data-pm-next>Next section</button>
        </div>
      </div>

      <label class="switch-row pm-auto-row" for="pm-auto-switch">
        <span class="switch-copy">
          <span class="switch-title">Auto-advance</span>
          <span class="switch-sub" data-pm-auto-copy>On. Next section starts after a short ${AUTO_ADVANCE_COUNT_IN}-beat count-in.</span>
        </span>
        <input id="pm-auto-switch" type="checkbox" role="switch" data-pm-auto checked>
        <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
      </label>
    </section>

    <div data-pm-chords-wrap>${chordsCardMarkup(previewSection())}</div>

    <section class="sheet pm-tempo-card" aria-labelledby="pm-tempo-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Step 2</p>
          <h2 id="pm-tempo-title">Set your speed</h2>
        </div>
        <span class="tag tag-ghost" data-pm-song-tempo>${songBpm} BPM · ${timeSig.label}</span>
      </div>
      <p class="section-copy">The click follows the song tempo and time signature. Start slow. Speed up when you are ready.</p>

      <div class="pm-speed-head">
        <div>
          <span class="pm-speed-label">Speed</span>
          <strong class="pm-real-bpm" data-pm-real-bpm>${practiceBpm(songBpm, speedPct)} BPM</strong>
        </div>
        <span class="pm-speed-of" data-pm-speed-of>${speedPct}% of song tempo</span>
      </div>
      <div class="pm-speed-grid" role="group" aria-label="Practice speed">
        ${speedMarkup(songBpm, speedPct)}
      </div>

      <div class="drum-controls pm-drum-controls" data-pm-audio-controls>
        <label class="switch-row drum-switch-row" for="pm-click-switch">
          <span class="switch-copy">
            <span class="switch-title">Metronome click</span>
            <span class="switch-sub">Click on each beat. Count-in stays click only.</span>
          </span>
          <input id="pm-click-switch" type="checkbox" role="switch" data-pm-click checked>
          <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
        </label>
        <label class="switch-row drum-switch-row" for="pm-drum-switch">
          <span class="switch-copy">
            <span class="switch-title">Drum beat</span>
            <span class="switch-sub">A built-in rock beat. Starts after the count-in.</span>
          </span>
          <input id="pm-drum-switch" type="checkbox" role="switch" data-pm-drums${drumOn ? ' checked' : ''}>
          <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
        </label>
        <label class="switch-row drum-switch-row" for="pm-backing-switch">
          <span class="switch-copy">
            <span class="switch-title">Play the chords</span>
            <span class="switch-sub">A rock-style strum of this song's chords. Follows the chosen part and loops.</span>
          </span>
          <input id="pm-backing-switch" type="checkbox" role="switch" aria-label="Play the chords" data-pm-backing>
          <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
        </label>
        <p class="drum-guide" data-pm-drum-guide>${esc(drumGuide)}</p>
      </div>

      <p class="pm-tempo-copy" data-pm-tempo-copy>Count-in: one bar of ${timeSig.label} (${timeSig.beats} beats). Next section count-in: ${AUTO_ADVANCE_COUNT_IN} beats.</p>
      <p class="pm-sound-note" data-pm-sound-note>${soundNoteCopy()}</p>
      <p class="fineprint">First finished section each day gives ${SONG_PRACTICE_COINS} coins. Ticks save on this phone.</p>
    </section>`;

  const stageEl = view.querySelector('[data-pm-stage]');
  const currentEl = view.querySelector('[data-pm-current]');
  const currentMetaEl = view.querySelector('[data-pm-current-meta]');
  const currentTagEl = view.querySelector('[data-pm-current-tag]');
  const countinEl = view.querySelector('[data-pm-countin]');
  const countinNumEl = view.querySelector('[data-pm-countin-num]');
  const countinLabelEl = view.querySelector('[data-pm-countin-label]');
  const countinSubEl = view.querySelector('[data-pm-countin-sub]');
  const beatsEl = view.querySelector('[data-pm-beats]');
  const barTextEl = view.querySelector('[data-pm-bar-text]');
  const barsLeftEl = view.querySelector('[data-pm-bars-left]');
  const barsEl = view.querySelector('[data-pm-bars]');
  const statusEl = view.querySelector('[data-pm-status]');
  const rewardEl = view.querySelector('[data-pm-reward]');
  const playBtn = view.querySelector('[data-pm-play]');
  const prevBtn = view.querySelector('[data-pm-prev]');
  const nextBtn = view.querySelector('[data-pm-next]');
  const autoInput = view.querySelector('[data-pm-auto]');
  const autoCopyEl = view.querySelector('[data-pm-auto-copy]');
  const realBpmEl = view.querySelector('[data-pm-real-bpm]');
  const speedOfEl = view.querySelector('[data-pm-speed-of]');
  const tempoCopyEl = view.querySelector('[data-pm-tempo-copy]');
  const soundNoteEl = view.querySelector('[data-pm-sound-note]');
  const clickInput = view.querySelector('[data-pm-click]');
  const drumInput = view.querySelector('[data-pm-drums]');
  const backingInput = view.querySelector('[data-pm-backing]');
  const chordsWrapEl = view.querySelector('[data-pm-chords-wrap]');
  let chordTileEls = [];
  let chordsSectionKey = '';
  const partEls = [...view.querySelectorAll('[data-pm-part]')];
  const speedBtns = [...view.querySelectorAll('[data-pm-speed]')];
  beatEls = [...beatsEl.querySelectorAll('[data-pm-beat]')];

  function nowSeconds() {
    if (ctx) return ctx.currentTime;
    if (typeof performance !== 'undefined' && typeof performance.now === 'function') return performance.now() / 1000;
    return Date.now() / 1000;
  }

  function closeAudio() {
    if (!ctx) return;
    backingBus = null;
    const old = ctx;
    ctx = null;
    try {
      if (typeof old.close === 'function') {
        const closed = old.close();
        if (closed && typeof closed.catch === 'function') closed.catch(() => {});
      }
    } catch { /* closing old audio should not block the page */ }
  }

  function clearTimers() {
    window.clearTimeout(schedulerId);
    schedulerId = 0;
    visualTimers.forEach((id) => window.clearTimeout(id));
    visualTimers.clear();
  }

  function scheduleVisual(fn, when, token) {
    const delay = Math.max(0, (when - nowSeconds()) * 1000);
    const id = window.setTimeout(() => {
      visualTimers.delete(id);
      if (!playing || token !== runToken) return;
      fn();
    }, delay);
    visualTimers.add(id);
  }

  function clearBeatHighlight() {
    beatEls.forEach((el) => el.classList.remove('is-active'));
    delete stageEl.dataset.beat;
  }

  function createBackingBus() {
    if (!ctx) return null;
    try {
      const bus = ctx.createGain();
      bus.gain.value = 0.9;
      bus.connect(ctx.destination);
      backingBus = bus;
      return bus;
    } catch {
      backingBus = null;
      return null;
    }
  }

  function muteBackingBus() {
    const old = backingBus;
    backingBus = null;
    if (!old) return;
    try { old.gain.value = 0; } catch { /* already gone */ }
    try { old.disconnect(); } catch { /* already gone */ }
  }

  function paintBackingState() {
    stageEl.dataset.backing = backingOn ? 'on' : 'off';
    stageEl.dataset.chordsPlaying = playing && phase === 'playing' && backingOn && store.getSoundOn() ? 'true' : 'false';
  }

  function paintChordHighlight(bar) {
    const card = chordsWrapEl ? chordsWrapEl.querySelector('[data-pm-chords-card]') : null;
    const patternBars = Number(card && card.dataset.pmChordsBars);
    const mappable = Boolean(card && card.dataset.pmChordsMappable === 'true' && patternBars > 0);
    const target = mappable && bar !== null && bar !== undefined ? Number(bar) % patternBars : null;
    chordTileEls.forEach((el) => {
      const on = target !== null && el.hasAttribute('data-pm-chord-bar') && Number(el.dataset.pmChordBar) === target;
      el.classList.toggle('is-playing', on);
      if (on) el.setAttribute('aria-current', 'true');
      else el.removeAttribute('aria-current');
    });
  }

  function paintChords(section, activeBar = null) {
    if (!chordsWrapEl || !section) return;
    const key = `${section.index}:${section.name}`;
    if (chordsSectionKey !== key) {
      chordsWrapEl.innerHTML = chordsCardMarkup(section);
      chordTileEls = [...chordsWrapEl.querySelectorAll('[data-pm-chord-tile]')];
      chordsSectionKey = key;
    }
    paintChordHighlight(activeBar);
  }

  function paintPlayButton() {
    playBtn.classList.toggle('btn-primary', !playing);
    playBtn.classList.toggle('btn-stop', playing);
    playBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    playBtn.setAttribute('aria-label', playing ? 'Stop practice' : 'Play practice');
    playBtn.innerHTML = playing
      ? '<span class="toggle-icon" aria-hidden="true"><span></span><span></span></span><span data-pm-play-label>Stop</span>'
      : '<span class="toggle-icon toggle-play" aria-hidden="true"></span><span data-pm-play-label>Play</span>';
  }

  function paintBusy() {
    partEls.forEach((el) => { el.disabled = playing; });
    speedBtns.forEach((el) => { el.disabled = playing; });
    autoInput.disabled = playing;
    paintNavButtons();
  }

  function activeSectionIndex() {
    if (playing && queue[queuePos]) return queue[queuePos].index;
    return selected >= 0 ? selected : -1;
  }

  function paintNavButtons() {
    const active = activeSectionIndex();
    if (playing) {
      prevBtn.disabled = active <= 0;
      nextBtn.disabled = active < 0 || active >= sections.length - 1;
    } else {
      prevBtn.disabled = !(selected > 0);
      nextBtn.disabled = !(selected === -1 ? sections.length > 0 : selected < sections.length - 1);
    }
  }

  function paintPartActive() {
    partEls.forEach((el) => {
      const value = el.dataset.pmPart;
      const on = value === 'whole' ? selected === -1 : Number(value) === selected;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function paintSpeed() {
    const realBpm = practiceBpm(songBpm, speedPct);
    realBpmEl.textContent = `${realBpm} BPM`;
    speedOfEl.textContent = `${speedPct}% of song tempo`;
    currentTagEl.textContent = `${timeSig.label} · ${realBpm} BPM`;
    tempoCopyEl.textContent = `Count-in: one bar of ${timeSig.label} (${timeSig.beats} beats). Next section count-in: ${AUTO_ADVANCE_COUNT_IN} beats.`;
    speedBtns.forEach((button) => {
      const on = Number(button.dataset.pmSpeed) === speedPct;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (!playing) currentMetaEl.textContent = previewMeta();
  }

  function paintAutoCopy() {
    autoCopyEl.textContent = autoAdvance
      ? `On. Next section starts after a short ${AUTO_ADVANCE_COUNT_IN}-beat count-in.`
      : 'Off. Practice stops at the end of the section.';
  }

  function renderBars(section) {
    barsEl.innerHTML = Array.from({ length: section.barCount }, (_, index) => (
      `<span class="pm-bar" data-pm-bar-index="${index}"><b>${index + 1}</b></span>`
    )).join('');
    barEls = [...barsEl.querySelectorAll('[data-pm-bar-index]')];
    if (typeof barsEl.scrollTo === 'function') barsEl.scrollTop = 0;
  }

  function scrollBarIntoView(index) {
    const active = barEls[index];
    if (!active || barsEl.scrollHeight <= barsEl.clientHeight + 4) return;
    const top = Math.max(0, active.offsetTop - barsEl.offsetTop - 4);
    if (typeof barsEl.scrollTo === 'function') {
      barsEl.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
    } else {
      barsEl.scrollTop = top;
    }
  }

  function partButton(sectionIndex) {
    return view.querySelector(`[data-pm-part="${sectionIndex}"]`);
  }

  function paintWholeTick() {
    const wholeBtn = view.querySelector('[data-pm-part="whole"]');
    if (!wholeBtn) return;
    const totalBars = totalPracticeBars(sections);
    const allDone = sections.every((section) => store.isSectionPracticeDone(song.id, section.name));
    wholeBtn.classList.toggle('is-done', allDone);
    wholeBtn.setAttribute('aria-label', `Whole song, ${sections.length} sections, ${sectionBarLabel(totalBars)}${allDone ? ', all sections practiced' : ''}`);
    const tick = wholeBtn.querySelector('.pm-part-tick');
    if (tick) {
      tick.classList.toggle('is-done', allDone);
      tick.innerHTML = allDone ? icon('check') : '';
    }
  }

  function paintPartTick(section, done) {
    const button = partButton(section.index);
    if (!button) return;
    button.classList.toggle('is-done', done);
    button.setAttribute('aria-label', `${section.name}, ${sectionBarLabel(section.barCount)}${done ? ', practiced' : ''}`);
    const tick = button.querySelector('.pm-part-tick');
    if (tick) {
      tick.classList.toggle('is-done', done);
      tick.innerHTML = done ? icon('check') : '';
    }
    paintWholeTick();
  }

  function paintReward(reward, markSaved) {
    const bits = [];
    if (reward.songPracticeCoins > 0) bits.push(`+${reward.songPracticeCoins} coins for your first finished section today.`);
    else bits.push("Today's practice coins are already saved.");
    if (reward.newDay && reward.dayCoins > 0) bits.push(`First practice today: +${reward.dayCoins} coins.`);
    if (!markSaved) bits.push('This phone did not save the tick.');
    rewardEl.hidden = false;
    rewardEl.textContent = bits.join(' ');
  }

  function paintIdle(message) {
    const first = previewSection();
    stageEl.dataset.phase = 'idle';
    stageEl.dataset.sectionIndex = selected >= 0 ? String(selected) : 'whole';
    delete stageEl.dataset.countin;
    delete stageEl.dataset.countinTotal;
    delete stageEl.dataset.bar;
    delete stageEl.dataset.beat;
    countinEl.hidden = true;
    currentEl.textContent = previewTitle();
    currentMetaEl.textContent = previewMeta();
    renderBars(first);
    barTextEl.textContent = selected >= 0 ? `Bar 1 of ${first.barCount}` : `Starts with ${first.name}`;
    barsLeftEl.textContent = sectionBarLabel(first.barCount);
    clearBeatHighlight();
    paintChords(first, null);
    statusEl.textContent = message || 'Ready. Pick a part and tap Play.';
    paintPartActive();
    paintNavButtons();
    paintBackingState();
  }

  function paintCountIn(count, total, label, section) {
    stageEl.dataset.phase = 'countin';
    stageEl.dataset.countin = String(count);
    stageEl.dataset.countinTotal = String(total);
    stageEl.dataset.sectionIndex = String(section.index);
    countinEl.hidden = false;
    countinNumEl.textContent = String(count);
    countinLabelEl.textContent = label;
    countinSubEl.textContent = `of ${total} beats`;
    currentEl.textContent = section.name;
    currentMetaEl.textContent = sectionMeta(section);
    clearBeatHighlight();
    paintChords(section, null);
    statusEl.textContent = label === 'Next section'
      ? `Next section: ${section.name}. Count in ${count} of ${total}.`
      : `Count in: ${count} of ${total}.`;
    paintBackingState();
  }

  function enterPlayingUi(section) {
    stageEl.dataset.phase = 'playing';
    delete stageEl.dataset.countin;
    delete stageEl.dataset.countinTotal;
    countinEl.hidden = true;
    currentEl.textContent = section.name;
    currentMetaEl.textContent = sectionMeta(section);
    renderBars(section);
    clearBeatHighlight();
    paintChords(section, 0);
    barTextEl.textContent = `Bar 1 of ${section.barCount}`;
    barsLeftEl.textContent = section.barCount === 1 ? 'Last bar' : `${section.barCount - 1} ${section.barCount - 1 === 1 ? 'bar' : 'bars'} left`;
    statusEl.textContent = `Playing ${section.name}. Bar 1 of ${section.barCount}.`;
    lastBarKey = '';
    paintBackingState();
  }

  function paintBeat(section, bar, beat) {
    stageEl.dataset.sectionIndex = String(section.index);
    stageEl.dataset.bar = String(bar);
    stageEl.dataset.beat = String(beat + 1);
    const key = `${section.index}:${bar}`;
    if (lastBarKey !== key) {
      lastBarKey = key;
      barEls.forEach((el, index) => {
        el.classList.toggle('is-current', index === bar);
        el.classList.toggle('is-past', index < bar);
      });
      barTextEl.textContent = `Bar ${bar + 1} of ${section.barCount}`;
      const left = section.barCount - bar - 1;
      barsLeftEl.textContent = left === 0 ? 'Last bar' : `${left} ${left === 1 ? 'bar' : 'bars'} left`;
      statusEl.textContent = `Playing ${section.name}. Bar ${bar + 1} of ${section.barCount}.`;
      scrollBarIntoView(bar);
      paintChords(section, bar);
    }
    beatEls.forEach((el, index) => el.classList.toggle('is-active', index === beat));
  }

  function finishPlayback(section, reason) {
    runToken += 1;
    playing = false;
    phase = 'idle';
    clearTimers();
    closeAudio();
    stageEl.dataset.phase = 'idle';
    stageEl.dataset.sectionIndex = String(section.index);
    delete stageEl.dataset.countin;
    delete stageEl.dataset.countinTotal;
    delete stageEl.dataset.bar;
    delete stageEl.dataset.beat;
    countinEl.hidden = true;
    paintBusy();
    paintPlayButton();
    currentEl.textContent = section.name;
    currentMetaEl.textContent = sectionMeta(section);
    renderBars(section);
    barEls.forEach((el) => el.classList.add('is-past'));
    barTextEl.textContent = 'Section finished';
    barsLeftEl.textContent = '0 bars left';
    clearBeatHighlight();
    paintChords(section, null);
    if (reason === 'autoOff') {
      statusEl.textContent = `${section.name} done. Auto-advance is off. Stopped at the end of the section. Marked as practiced.`;
    } else {
      statusEl.textContent = `${section.name} done. You finished the song in practice mode. Marked as practiced.`;
    }
    paintBackingState();
  }

  function markSectionComplete(section) {
    if (!section) return;
    const key = String(section.index);
    if (sessionAwards.has(key)) return;
    sessionAwards.add(key);
    const savedMark = store.markSectionPracticeDone(song.id, section.name);
    paintPartTick(section, true);
    const reward = recordSongPracticeFinish();
    paintReward(reward, savedMark);
  }

  function handleLoopWrap(endedSection, loopSection) {
    if (!playing) return;
    markSectionComplete(endedSection);
    enterPlayingUi(loopSection);
    paintBeat(loopSection, 0, 0);
    paintBackingState();
  }

  function handleSectionEnd(section, nextPos, reason) {
    if (!playing) return;
    markSectionComplete(section);
    if (nextPos >= 0) {
      const next = queue[nextPos];
      if (!next) return;
      stageEl.dataset.phase = 'countin';
      stageEl.dataset.sectionIndex = String(next.index);
      currentEl.textContent = next.name;
      currentMetaEl.textContent = sectionMeta(next);
      renderBars(next);
      barTextEl.textContent = `Bar 1 of ${next.barCount}`;
      barsLeftEl.textContent = sectionBarLabel(next.barCount);
      clearBeatHighlight();
      paintChords(next, null);
      lastBarKey = '';
      statusEl.textContent = `${section.name} done. Next: ${next.name}.`;
      return;
    }
    finishPlayback(section, reason);
  }

  function schedule() {
    if (!playing || schedFinished) return;
    const beatSec = 60 / practiceBpm(songBpm, speedPct);
    const horizon = nowSeconds() + 0.14;
    let guard = 0;
    const token = runToken;

    while (nextTime < horizon && guard < 64 && !schedFinished) {
      guard += 1;
      if (phase === 'countin') {
        const shown = countInTotal - countInLeft + 1;
        const accent = timeSig.accents.includes(shown - 1);
        if (ctx && store.getSoundOn() && clickOn) {
          try { playClick(ctx, nextTime, accent); } catch { /* keep the bars moving */ }
        }
        const when = nextTime;
        const section = queue[queuePos];
        const label = countInMode === 'advance' ? 'Next section' : 'Count in';
        scheduleVisual(() => paintCountIn(shown, countInTotal, label, section), when, token);
        nextTime += beatSec;
        countInLeft -= 1;
        if (countInLeft === 0) {
          const pos = queuePos;
          const nextSection = queue[pos];
          phase = 'playing';
          barIndex = 0;
          beatIndex = 0;
          scheduleVisual(() => enterPlayingUi(nextSection), nextTime, token);
        }
      } else {
        const section = queue[queuePos];
        if (!section) {
          schedFinished = true;
          break;
        }
        const accent = timeSig.accents.includes(beatIndex);
        if (ctx && store.getSoundOn()) {
          if (clickOn) {
            try { playClick(ctx, nextTime, accent); } catch { /* keep the bars moving */ }
          }
          if (drumOn) {
            try { scheduleDrumBeat(ctx, timeSig.label, beatIndex, nextTime, beatSec); } catch { /* keep the bars moving */ }
          }
          if (backingOn && beatIndex === 0) {
            const barChords = Array.isArray(section.bars[barIndex]) ? section.bars[barIndex] : [];
            try {
              scheduleChordBar(ctx, barChords, nextTime, beatSec, timeSig.beats, backingBus || ctx.destination);
            } catch { /* keep the bars moving */ }
          }
        }
        const when = nextTime;
        const paintBar = barIndex;
        const paintBeatIndex = beatIndex;
        scheduleVisual(() => paintBeat(section, paintBar, paintBeatIndex), when, token);
        nextTime += beatSec;
        beatIndex += 1;
        if (beatIndex >= timeSig.beats) {
          beatIndex = 0;
          barIndex += 1;
          if (barIndex >= section.barCount) {
            const endedSection = section;
            const canAdvance = autoAdvance && queuePos + 1 < queue.length;
            const isWholeSong = selected === -1;
            if (backingOn) {
              if (isWholeSong && autoAdvance && canAdvance) {
                const nextPos = queuePos + 1;
                scheduleVisual(() => handleSectionEnd(endedSection, nextPos, 'advance'), nextTime, token);
                queuePos = nextPos;
                barIndex = 0;
                beatIndex = 0;
                countInLeft = AUTO_ADVANCE_COUNT_IN;
                countInTotal = AUTO_ADVANCE_COUNT_IN;
                countInMode = 'advance';
                phase = 'countin';
              } else {
                const wrapToStart = isWholeSong && autoAdvance && queue.length > 1;
                const loopPos = wrapToStart ? 0 : queuePos;
                const loopSection = queue[loopPos] || queue[0] || endedSection;
                queuePos = loopPos;
                barIndex = 0;
                beatIndex = 0;
                phase = 'playing';
                scheduleVisual(() => handleLoopWrap(endedSection, loopSection), nextTime, token);
              }
            } else if (canAdvance) {
              const nextPos = queuePos + 1;
              scheduleVisual(() => handleSectionEnd(endedSection, nextPos, 'advance'), nextTime, token);
              queuePos = nextPos;
              barIndex = 0;
              beatIndex = 0;
              countInLeft = AUTO_ADVANCE_COUNT_IN;
              countInTotal = AUTO_ADVANCE_COUNT_IN;
              countInMode = 'advance';
              phase = 'countin';
            } else {
              schedFinished = true;
              const reason = autoAdvance ? 'songEnd' : 'autoOff';
              scheduleVisual(() => handleSectionEnd(endedSection, -1, reason), nextTime, token);
            }
          }
        }
      }
    }

    if (playing && !schedFinished) schedulerId = window.setTimeout(schedule, 25);
  }

  function createContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    try { return new AudioCtor(); } catch { return null; }
  }

  async function startPlayback() {
    if (playing) return;
    const token = ++runToken;
    playing = true;
    phase = 'countin';
    schedFinished = false;
    sessionAwards = new Set();
    muteBackingBus();
    queue = selected === -1 ? sections.slice() : sections.slice(selected);
    if (!queue.length) {
      playing = false;
      paintPlayButton();
      return;
    }
    queuePos = 0;
    barIndex = 0;
    beatIndex = 0;
    lastBarKey = '';
    countInLeft = timeSig.beats;
    countInTotal = timeSig.beats;
    countInMode = 'initial';
    rewardEl.hidden = true;
    rewardEl.textContent = '';

    const first = queue[0];
    stageEl.dataset.phase = 'countin';
    stageEl.dataset.sectionIndex = String(first.index);
    currentEl.textContent = first.name;
    currentMetaEl.textContent = sectionMeta(first);
    renderBars(first);
    barTextEl.textContent = `Bar 1 of ${first.barCount}`;
    barsLeftEl.textContent = sectionBarLabel(first.barCount);
    countinEl.hidden = true;
    clearBeatHighlight();
    paintChords(first, null);
    statusEl.textContent = `Get ready. Count in: one bar of ${timeSig.label} (${timeSig.beats} beats).`;
    paintBusy();
    paintPlayButton();
    paintBackingState();

    let audio = store.getSoundOn() ? createContext() : null;
    if (audio && typeof audio.resume === 'function') {
      try { await audio.resume(); } catch { /* some browsers wait for a tap */ }
    }
    if (token !== runToken || !playing) {
      if (audio) {
        try {
          if (typeof audio.close === 'function') {
            const closed = audio.close();
            if (closed && typeof closed.catch === 'function') closed.catch(() => {});
          }
        } catch { /* ignore */ }
      }
      return;
    }
    if (audio && audio.state && audio.state !== 'running') {
      try {
        if (typeof audio.close === 'function') {
          const closed = audio.close();
          if (closed && typeof closed.catch === 'function') closed.catch(() => {});
        }
      } catch { /* ignore */ }
      audio = null;
    }
    ctx = audio || null;
    backingBus = null;
    if (ctx) createBackingBus();
    if (!ctx && store.getSoundOn()) {
      soundNoteEl.textContent = 'This phone could not play sound. Follow the bars on screen.';
    }
    nextTime = nowSeconds() + 0.08;
    paintBackingState();
    schedule();
  }

  function stopPlayback(message) {
    if (!playing) return;
    runToken += 1;
    playing = false;
    phase = 'idle';
    clearTimers();
    closeAudio();
    paintBusy();
    paintPlayButton();
    paintIdle(message || 'Stopped. Tap Play when you are ready.');
  }

  function selectPart(nextSelected) {
    if (playing) return;
    selected = nextSelected;
    rewardEl.hidden = true;
    rewardEl.textContent = '';
    paintIdle();
  }

  function jumpSection(direction) {
    const wasPlaying = playing;
    const current = activeSectionIndex();
    let target;
    if (direction > 0) {
      target = current < 0 ? 0 : current + 1;
      if (target >= sections.length) return;
    } else {
      if (current <= 0) return;
      target = current - 1;
    }
    if (wasPlaying) stopPlayback('Stopped.');
    selected = target;
    rewardEl.hidden = true;
    rewardEl.textContent = '';
    paintIdle();
    if (wasPlaying) startPlayback();
  }

  function onPlayClick() {
    if (playing) stopPlayback();
    else startPlayback();
  }

  function onPrevClick() {
    jumpSection(-1);
  }

  function onNextClick() {
    jumpSection(1);
  }

  function onAutoChange() {
    if (playing) return;
    autoAdvance = autoInput.checked;
    autoCopyEl.textContent = autoAdvance
      ? `On. Next section starts after a short ${AUTO_ADVANCE_COUNT_IN}-beat count-in.`
      : 'Off. Practice stops at the end of the section.';
  }

  function onVisibility() {
    if (document.hidden && playing) stopPlayback('Stopped.');
  }

  function onClickChange() {
    clickOn = clickInput.checked;
    soundNoteEl.textContent = soundNoteCopy();
  }

  function onDrumChange() {
    drumOn = drumInput.checked;
    store.setDrumBeatOn(drumOn);
    soundNoteEl.textContent = soundNoteCopy();
  }

  function onBackingChange() {
    backingOn = backingInput.checked;
    if (!backingOn) muteBackingBus();
    else if (ctx && !backingBus) createBackingBus();
    soundNoteEl.textContent = soundNoteCopy();
    paintBackingState();
  }

  const onPartClick = (event) => {
    const button = event.currentTarget;
    const value = button.dataset.pmPart;
    selectPart(value === 'whole' ? -1 : Number(value));
  };
  const onSpeedClick = (event) => {
    if (playing) return;
    speedPct = Number(event.currentTarget.dataset.pmSpeed) || DEFAULT_PRACTICE_SPEED;
    paintSpeed();
  };

  partEls.forEach((button) => button.addEventListener('click', onPartClick));
  speedBtns.forEach((button) => button.addEventListener('click', onSpeedClick));
  playBtn.addEventListener('click', onPlayClick);
  prevBtn.addEventListener('click', onPrevClick);
  nextBtn.addEventListener('click', onNextClick);
  autoInput.addEventListener('change', onAutoChange);
  clickInput.addEventListener('change', onClickChange);
  drumInput.addEventListener('change', onDrumChange);
  backingInput.addEventListener('change', onBackingChange);
  document.addEventListener('visibilitychange', onVisibility);
  const cleanupSongToolkit = bindSongToolkit(view, song);

  paintAutoCopy();
  paintSpeed();
  paintIdle();

  return () => {
    runToken += 1;
    playing = false;
    phase = 'idle';
    clearTimers();
    closeAudio();
    partEls.forEach((button) => button.removeEventListener('click', onPartClick));
    speedBtns.forEach((button) => button.removeEventListener('click', onSpeedClick));
    playBtn.removeEventListener('click', onPlayClick);
    prevBtn.removeEventListener('click', onPrevClick);
    nextBtn.removeEventListener('click', onNextClick);
    autoInput.removeEventListener('change', onAutoChange);
    clickInput.removeEventListener('change', onClickChange);
    drumInput.removeEventListener('change', onDrumChange);
    backingInput.removeEventListener('change', onBackingChange);
    document.removeEventListener('visibilitychange', onVisibility);
    cleanupSongToolkit();
  };
}
