// Loop practice for one song section. Counts in, shows the bars, repeats the
// section until Stop, and can click on every beat at the section tempo.

import { primeAudio } from './mic.js';
import { store } from './store.js';
import { icon } from './icons.js';

function esc(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function cleanSections(song) {
  const list = Array.isArray(song.sections) && song.sections.length
    ? song.sections
    : [{
        name: 'Whole song',
        bpm: song.bpm,
        bars: (song.progression && song.progression.length)
          ? song.progression
          : [song.chords.map((chord) => chord.name)]
      }];
  return list
    .map((section) => ({
      name: String(section.name || 'Section'),
      bpm: Math.max(40, Math.min(220, Math.round(Number(section.bpm) || Number(song.bpm) || 90))),
      bars: (section.bars || [])
        .map((bar) => (Array.isArray(bar) ? bar.map(String).filter(Boolean) : []))
        .filter((bar) => bar.length)
    }))
    .filter((section) => section.bars.length);
}

function defaultIndex(sections) {
  const find = (pattern) => sections.findIndex((section) => pattern.test(section.name));
  const verse1 = find(/^verse\s*1$/i);
  if (verse1 >= 0) return verse1;
  const verse = find(/^verse\b/i);
  if (verse >= 0) return verse;
  const chorus1 = find(/^chorus\s*1$/i);
  if (chorus1 >= 0) return chorus1;
  const chorus = find(/^chorus\b/i);
  if (chorus >= 0) return chorus;
  return 0;
}

function barsMarkup(section, mapChord = (name) => name) {
  return section.bars.map((bar, index) => `
    <div class="loop-bar" data-loop-bar-index="${index}">
      <span class="loop-bar-num">Bar ${index + 1}</span>
      <span class="loop-bar-chords">${bar.map((name) => `<span class="loop-chord" data-orig-chord="${esc(name)}">${esc(mapChord(name))}</span>`).join('')}</span>
    </div>`).join('');
}

export function sectionLoopMarkup(song) {
  const sections = cleanSections(song);
  if (!sections.length) return '';
  const pick = defaultIndex(sections);
  const section = sections[pick];
  return `
    <section class="sheet song-section song-loop-section" data-song-loop data-state="idle" aria-labelledby="loop-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Loop practice</p>
          <h2 id="loop-title">Loop one section</h2>
        </div>
        <span class="tag tag-yellow" data-loop-tag>${section.bars.length} ${section.bars.length === 1 ? 'bar' : 'bars'}</span>
      </div>
      <p class="section-copy">Pick a part of the song. LOUD counts 3, 2, 1, then loops the chords until you stop.</p>
      <p class="chart-key-note" data-chart-key-note hidden></p>
      <div class="loop-picker">
        <label class="song-field loop-field">
          <span class="song-field-label">Section</span>
          <select data-loop-section aria-label="Pick a section to loop">
            ${sections.map((item, index) => (
              `<option value="${index}"${index === pick ? ' selected' : ''}>${esc(item.name)} · ${item.bars.length} ${item.bars.length === 1 ? 'bar' : 'bars'}</option>`
            )).join('')}
          </select>
        </label>
        <label class="loop-click-toggle">
          <input type="checkbox" data-loop-click>
          <span class="loop-click-copy"><strong>Click with the beat</strong><small>Optional. Hear a metronome click at this section's tempo.</small></span>
        </label>
      </div>
      <div class="loop-display">
        <div class="loop-top">
          <span class="loop-section-name" data-loop-name>${esc(section.name)}</span>
          <span class="loop-tempo" data-loop-tempo>${section.bpm} BPM</span>
        </div>
        <p class="loop-status" data-loop-status role="status" aria-live="polite">Ready. Pick a section and tap Start loop.</p>
        <div class="loop-count" data-loop-count aria-hidden="true" hidden>3</div>
        <div class="loop-bars" data-loop-bars>${barsMarkup(section)}</div>
        <div class="loop-meta">
          <span class="loop-bar-count" data-loop-bar>Bar 1 of ${section.bars.length}</span>
          <span class="loop-round" data-loop-round>Loop 0</span>
        </div>
      </div>
      <div class="loop-actions">
        <button type="button" class="btn btn-primary btn-block" data-loop-start>Start loop</button>
        <button type="button" class="btn btn-stop btn-block" data-loop-stop hidden>Stop loop</button>
      </div>
      <div class="loop-mark-row">
        <button type="button" class="btn btn-ghost loop-mark-btn" data-loop-mark aria-pressed="false">${icon('check')} <span data-loop-mark-label>Mark section as practised</span></button>
        <button type="button" class="btn btn-ghost loop-reset-btn" data-loop-reset disabled>Reset this section</button>
      </div>
      <p class="loop-mark-status" data-loop-mark-status role="status" aria-live="polite"></p>
      <p class="fineprint loop-fineprint">No words. Just the chords for the section. Stop anytime.</p>
    </section>`;
}

export function bindSectionLoop(view, song, options = {}) {
  const root = view.querySelector('[data-song-loop]');
  if (!root) return () => {};
  const undo = options.undo || null;
  const sections = cleanSections(song);
  if (!sections.length) return () => {};
  const select = root.querySelector('[data-loop-section]');
  const clickInput = root.querySelector('[data-loop-click]');
  const tagEl = root.querySelector('[data-loop-tag]');
  const display = root.querySelector('.loop-display');
  const nameEl = root.querySelector('[data-loop-name]');
  const tempoEl = root.querySelector('[data-loop-tempo]');
  const statusEl = root.querySelector('[data-loop-status]');
  const countEl = root.querySelector('[data-loop-count]');
  const barsWrap = root.querySelector('[data-loop-bars]');
  const barEl = root.querySelector('[data-loop-bar]');
  const roundEl = root.querySelector('[data-loop-round]');
  const startBtn = root.querySelector('[data-loop-start]');
  const stopBtn = root.querySelector('[data-loop-stop]');
  const markBtn = root.querySelector('[data-loop-mark]');
  const markLabel = root.querySelector('[data-loop-mark-label]');
  const resetSectionBtn = root.querySelector('[data-loop-reset]');
  const markStatus = root.querySelector('[data-loop-mark-status]');
  if (!select || !barsWrap || !startBtn || !stopBtn) return () => {};

  const reduceMotion = typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const timers = new Set();
  let running = false;
  let selected = Math.max(0, Math.min(sections.length - 1, Number(select.value) || 0));
  let barEls = [...barsWrap.querySelectorAll('[data-loop-bar-index]')];
  let mapChord = (name) => name;

  function later(fn, ms) {
    const id = window.setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
  }

  function clearTimers() {
    timers.forEach((id) => window.clearTimeout(id));
    timers.clear();
  }

  function playClick(accent) {
    try {
      const audio = primeAudio();
      if (!audio) return;
      const time = audio.currentTime + 0.001;
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(accent ? 1560 : 1040, time);
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.exponentialRampToValueAtTime(accent ? 0.22 : 0.14, time + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.045);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(time);
      osc.stop(time + 0.055);
      osc.addEventListener('ended', () => {
        try { gain.disconnect(); } catch { /* already gone */ }
      });
    } catch {
      // The visual loop still works if sound is not available.
    }
  }

  function highlightBar(index, scroll = true) {
    barEls.forEach((el, i) => el.classList.toggle('is-current', i === index));
    const active = barEls[index];
    if (!active) return;
    if (scroll && barsWrap.scrollHeight > barsWrap.clientHeight + 4) {
      const top = Math.max(0, active.offsetTop - barsWrap.offsetTop - 6);
      if (typeof barsWrap.scrollTo === 'function') {
        barsWrap.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
      } else {
        barsWrap.scrollTop = top;
      }
    }
  }

  function clearHighlight() {
    barEls.forEach((el) => el.classList.remove('is-current'));
    if (barsWrap) barsWrap.scrollTop = 0;
  }

  function paintMeta(index, round) {
    const section = sections[selected];
    if (barEl) barEl.textContent = index >= 0 ? `Bar ${index + 1} of ${section.bars.length}` : `Bar 1 of ${section.bars.length}`;
    if (roundEl) roundEl.textContent = `Loop ${round}`;
  }

  function paintMark() {
    const marked = store.isSectionPractised(song.id, selected);
    if (markBtn) {
      markBtn.classList.toggle('is-on', marked);
      markBtn.setAttribute('aria-pressed', marked ? 'true' : 'false');
    }
    if (markLabel) markLabel.textContent = marked ? 'Marked as practised' : 'Mark section as practised';
    if (resetSectionBtn) resetSectionBtn.disabled = !marked;
    if (markStatus) markStatus.textContent = marked ? `${sections[selected].name} is marked as practised.` : '';
  }

  function setSectionMark(on, index = selected, { fromUndo = false } = {}) {
    const previous = store.isSectionPractised(song.id, index);
    if (previous === on) return;
    store.setSectionPractised(song.id, index, on);
    paintMark();
    const name = sections[index].name;
    if (fromUndo) {
      if (statusEl) statusEl.textContent = on ? `Undid reset. ${name} is marked as practised again.` : `Undid mark. ${name} is not marked now.`;
      return;
    }
    if (undo) undo.push(on ? 'section mark' : 'section reset', () => setSectionMark(!on, index, { fromUndo: true }));
  }

  function paintSection() {
    const section = sections[selected] || sections[0];
    select.value = String(selected);
    if (tagEl) tagEl.textContent = `${section.bars.length} ${section.bars.length === 1 ? 'bar' : 'bars'}`;
    if (nameEl) nameEl.textContent = section.name;
    if (tempoEl) tempoEl.textContent = `${section.bpm} BPM`;
    barsWrap.innerHTML = barsMarkup(section, mapChord);
    barEls = [...barsWrap.querySelectorAll('[data-loop-bar-index]')];
    clearHighlight();
    paintMeta(-1, 0);
    paintMark();
  }

  function startBar(index, round) {
    if (!running) return;
    const section = sections[selected] || sections[0];
    const bars = section.bars;
    const beatMs = 60000 / section.bpm;
    const barMs = beatMs * 4;
    highlightBar(index);
    paintMeta(index, round);
    if (display) display.dataset.bar = String(index);
    if (clickInput && clickInput.checked) {
      for (let beat = 0; beat < 4; beat += 1) {
        later(() => {
          if (running && clickInput.checked) playClick(beat === 0);
        }, beat * beatMs);
      }
    }
    later(() => {
      if (!running) return;
      if (index + 1 < bars.length) startBar(index + 1, round);
      else startBar(0, round + 1);
    }, barMs);
  }

  function startLoop() {
    if (running) return;
    running = true;
    clearTimers();
    root.dataset.state = 'countdown';
    select.disabled = true;
    startBtn.hidden = true;
    stopBtn.hidden = false;
    clearHighlight();
    paintMeta(-1, 0);
    if (statusEl) statusEl.textContent = 'Get ready...';
    let count = 3;
    if (countEl) {
      countEl.hidden = false;
      countEl.textContent = String(count);
    }
    if (clickInput && clickInput.checked) playClick(true);
    [2, 1].forEach((next, index) => {
      later(() => {
        if (!running) return;
        count = next;
        if (countEl) countEl.textContent = String(count);
        if (clickInput && clickInput.checked) playClick(false);
      }, (index + 1) * 700);
    });
    const section = sections[selected] || sections[0];
    const leadMs = 3 * 700;
    later(() => {
      if (!running) return;
      if (countEl) countEl.hidden = true;
      root.dataset.state = 'running';
      if (statusEl) statusEl.textContent = `Loop is on: ${section.name}. Play along.`;
      startBar(0, 1);
    }, leadMs);
  }

  function stopLoop(message) {
    const wasRunning = running;
    running = false;
    clearTimers();
    if (countEl) countEl.hidden = true;
    root.dataset.state = 'idle';
    select.disabled = false;
    startBtn.hidden = false;
    stopBtn.hidden = true;
    clearHighlight();
    paintMeta(-1, 0);
    if (display) delete display.dataset.bar;
    if (wasRunning || message) {
      if (statusEl) statusEl.textContent = message || 'Stopped. Pick a section and tap Start loop when you are ready.';
    }
  }

  function onSectionChange() {
    if (running) return;
    selected = Math.max(0, Math.min(sections.length - 1, Number(select.value) || 0));
    paintSection();
    if (statusEl) statusEl.textContent = 'Ready. Tap Start loop when you are ready.';
  }

  function onMark() {
    if (!markBtn) return;
    const next = !store.isSectionPractised(song.id, selected);
    setSectionMark(next, selected);
    if (statusEl) statusEl.textContent = next
      ? `${sections[selected].name} marked as practised.`
      : `${sections[selected].name} is not marked now.`;
  }

  function onResetSection() {
    if (!resetSectionBtn || resetSectionBtn.disabled) return;
    if (!store.isSectionPractised(song.id, selected)) return;
    setSectionMark(false, selected);
    if (statusEl) statusEl.textContent = `Practice mark cleared for ${sections[selected].name}.`;
  }

  function onStart() {
    startLoop();
  }

  function onStop() {
    stopLoop();
  }

  function onVisibility() {
    if (document.hidden && running) stopLoop('Stopped.');
  }

  select.addEventListener('change', onSectionChange);
  startBtn.addEventListener('click', onStart);
  stopBtn.addEventListener('click', onStop);
  if (markBtn) markBtn.addEventListener('click', onMark);
  if (resetSectionBtn) resetSectionBtn.addEventListener('click', onResetSection);
  document.addEventListener('visibilitychange', onVisibility);
  paintSection();

  function setChords(map) {
    mapChord = typeof map === 'function' ? map : (name) => name;
    if (running) stopLoop('Key changed. Loop stopped.');
    paintSection();
  }

  const cleanup = function cleanupSectionLoop() {
    running = false;
    clearTimers();
    select.removeEventListener('change', onSectionChange);
    startBtn.removeEventListener('click', onStart);
    stopBtn.removeEventListener('click', onStop);
    if (markBtn) markBtn.removeEventListener('click', onMark);
    if (resetSectionBtn) resetSectionBtn.removeEventListener('click', onResetSection);
    document.removeEventListener('visibilitychange', onVisibility);
  };
  cleanup.setChords = setChords;
  return cleanup;
}
