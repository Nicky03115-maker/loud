// Metronome with a clear click and four beats in a bar.
// Uses Web Audio so the click stays steady and works offline.

function clampBpm(value) {
  const number = Math.round(Number(value));
  if (!Number.isFinite(number)) return 100;
  return Math.min(220, Math.max(40, number));
}

function tempoWord(bpm) {
  if (bpm < 60) return 'Very slow';
  if (bpm < 80) return 'Slow';
  if (bpm < 110) return 'Steady';
  if (bpm < 135) return 'Rock';
  if (bpm < 170) return 'Fast';
  return 'Shred';
}

// One click sound, shared by the metronome, Chord Change Trainer and Strumming Patterns.
export function playClick(ctx, time, accent) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(accent ? 1560 : 1040, time);
  const peak = accent ? 0.26 : 0.17;
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(peak, time + 0.002);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(time);
  osc.stop(time + 0.06);
  osc.addEventListener('ended', () => {
    try { gain.disconnect(); } catch { /* already gone */ }
  });
}

function createAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return null;
  return new AudioCtor();
}

export function createMetronome(root, options = {}) {
  const scope = root.closest('.tool-panel') || root;
  const onChange = options.onChange || (() => {});
  let bpm = clampBpm(options.bpm || 100);
  let playing = false;
  let ctx = null;
  let schedulerId = 0;
  let nextNoteTime = 0;
  let beat = 0;
  const visualTimers = new Set();

  const el = {
    num: root.querySelector('[data-metro-num]'),
    word: root.querySelector('[data-metro-word]'),
    range: root.querySelector('[data-metro-range]'),
    minus: root.querySelector('[data-metro-minus]'),
    plus: root.querySelector('[data-metro-plus]'),
    toggle: root.querySelector('[data-metro-toggle]'),
    hint: root.querySelector('[data-metro-hint]'),
    dots: Array.from(root.querySelectorAll('[data-beat-dot]')),
    presets: Array.from(scope.querySelectorAll('[data-quick]'))
  };

  function paintActiveBeat(index) {
    el.dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
    });
  }

  function clearActiveBeat() {
    paintActiveBeat(-1);
  }

  function paintBpm() {
    el.num.textContent = String(bpm);
    el.word.textContent = tempoWord(bpm);
    el.range.value = String(bpm);
    el.range.style.setProperty('--fill', `${((bpm - 40) / 180) * 100}%`);
    el.range.setAttribute('aria-valuetext', `${bpm} beats per minute, ${tempoWord(bpm)}`);
    el.presets.forEach((button) => {
      button.classList.toggle('is-active', Number(button.dataset.quick) === bpm);
    });
  }

  function paintPlaying() {
    root.dataset.playing = playing ? 'true' : 'false';
    el.toggle.setAttribute('aria-pressed', playing ? 'true' : 'false');
    el.toggle.classList.toggle('btn-primary', !playing);
    el.toggle.classList.toggle('btn-stop', playing);
    el.toggle.innerHTML = playing
      ? '<span class="toggle-icon" aria-hidden="true"><span></span><span></span></span> Stop click'
      : '<span class="toggle-icon toggle-play" aria-hidden="true"></span> Start click';
  }

  function setBpm(value) {
    bpm = clampBpm(value);
    paintBpm();
    onChange(bpm);
  }

  function ensureContext() {
    if (ctx) return ctx;
    ctx = createAudioContext();
    return ctx;
  }

  function schedule() {
    if (!playing || !ctx) return;
    while (nextNoteTime < ctx.currentTime + 0.12) {
      const accent = beat === 0;
      const shownBeat = beat;
      const when = nextNoteTime;
      playClick(ctx, when, accent);

      const delay = Math.max(0, (when - ctx.currentTime) * 1000);
      const visualId = window.setTimeout(() => {
        visualTimers.delete(visualId);
        if (playing) paintActiveBeat(shownBeat);
      }, delay);
      visualTimers.add(visualId);

      nextNoteTime += 60 / bpm;
      beat = (beat + 1) % 4;
    }
    schedulerId = window.setTimeout(schedule, 25);
  }

  async function start() {
    const audio = ensureContext();
    if (!audio) {
      el.hint.textContent = 'This browser cannot play sound. Open the app in Safari and try again.';
      return;
    }
    try {
      await audio.resume();
    } catch {
      // Some browsers reject resume before the first click. Scheduling still tries.
    }
    if (ctx !== audio) return;
    playing = true;
    beat = 0;
    nextNoteTime = audio.currentTime + 0.06;
    clearActiveBeat();
    paintPlaying();
    schedule();
  }

  function stop() {
    playing = false;
    window.clearTimeout(schedulerId);
    schedulerId = 0;
    visualTimers.forEach((id) => window.clearTimeout(id));
    visualTimers.clear();
    clearActiveBeat();
    paintPlaying();
  }

  function toggle() {
    if (playing) stop();
    else start();
  }

  function onRange() {
    setBpm(el.range.value);
  }

  function onMinus() {
    setBpm(bpm - 1);
  }

  function onPlus() {
    setBpm(bpm + 1);
  }

  function onPreset(event) {
    setBpm(event.currentTarget.dataset.quick);
  }

  el.range.addEventListener('input', onRange);
  el.minus.addEventListener('click', onMinus);
  el.plus.addEventListener('click', onPlus);
  el.toggle.addEventListener('click', toggle);
  el.presets.forEach((button) => button.addEventListener('click', onPreset));

  el.range.value = String(bpm);
  paintBpm();
  paintPlaying();
  clearActiveBeat();

  return {
    setBpm(value) {
      setBpm(value);
    },
    destroy() {
      stop();
      el.range.removeEventListener('input', onRange);
      el.minus.removeEventListener('click', onMinus);
      el.plus.removeEventListener('click', onPlus);
      el.toggle.removeEventListener('click', toggle);
      el.presets.forEach((button) => button.removeEventListener('click', onPreset));
      if (ctx) {
        const old = ctx;
        ctx = null;
        old.close().catch(() => {});
      }
    }
  };
}

// A small beat clock for the Chord Change Trainer. It uses the same click sound
// and the same steady scheduling as the metronome, without the metronome buttons.
export function createClickLoop(options = {}) {
  const onBeat = options.onBeat || (() => {});
  const accentEvery = Math.max(1, Math.round(Number(options.accentEvery) || 4));
  let bpm = clampBpm(options.bpm || 60);
  let playing = false;
  let ctx = null;
  let schedulerId = 0;
  let nextNoteTime = 0;
  let beat = 0;
  let runToken = 0;
  const visualTimers = new Set();

  function clearTimers() {
    window.clearTimeout(schedulerId);
    schedulerId = 0;
    visualTimers.forEach((id) => window.clearTimeout(id));
    visualTimers.clear();
  }

  function emitBeat(shownBeat) {
    if (!playing) return;
    try {
      onBeat(shownBeat);
    } catch {
      // A beat callback should never stop the click.
    }
  }

  function scheduleFallback() {
    if (!playing) return;
    const shownBeat = beat;
    beat = (beat + 1) % accentEvery;
    emitBeat(shownBeat);
    schedulerId = window.setTimeout(scheduleFallback, 60000 / bpm);
  }

  function schedule() {
    if (!playing || !ctx) return;
    while (nextNoteTime < ctx.currentTime + 0.12) {
      const accent = beat === 0;
      const shownBeat = beat;
      const when = nextNoteTime;
      playClick(ctx, when, accent);

      const delay = Math.max(0, (when - ctx.currentTime) * 1000);
      const visualId = window.setTimeout(() => {
        visualTimers.delete(visualId);
        emitBeat(shownBeat);
      }, delay);
      visualTimers.add(visualId);

      nextNoteTime += 60 / bpm;
      beat = (beat + 1) % accentEvery;
    }
    schedulerId = window.setTimeout(schedule, 25);
  }

  async function start() {
    if (playing) return;
    const token = ++runToken;
    if (!ctx) ctx = createAudioContext();
    if (ctx) {
      try {
        await ctx.resume();
      } catch {
        // Some browsers reject resume before the first click. Scheduling still tries.
      }
    }
    if (token !== runToken) return;
    playing = true;
    beat = 0;
    if (!ctx) {
      // No Web Audio here: keep the visual beat moving with plain timers.
      schedulerId = window.setTimeout(() => {
        if (!playing) return;
        beat = 0;
        scheduleFallback();
      }, 60);
      return;
    }
    nextNoteTime = ctx.currentTime + 0.06;
    schedule();
  }

  function stop() {
    runToken += 1;
    playing = false;
    clearTimers();
  }

  function setBpm(value) {
    bpm = clampBpm(value);
  }

  function destroy() {
    stop();
    if (ctx) {
      const old = ctx;
      ctx = null;
      try { old.close().catch(() => {}); } catch { /* already closed */ }
    }
  }

  return {
    start,
    stop,
    setBpm,
    destroy,
    isPlaying() {
      return playing;
    }
  };
}
