// Metronome with a clear click and 4/4, 3/4 or 6/8 bars.
// Uses Web Audio so the click stays steady and works offline.

export const METRONOME_SIGNATURES = ['4/4', '3/4', '6/8'];
const BEATS_BY_SIGNATURE = { '4/4': 4, '3/4': 3, '6/8': 6 };

function clampBpm(value) {
  const number = Math.round(Number(value));
  if (!Number.isFinite(number)) return 100;
  return Math.min(220, Math.max(40, number));
}

function cleanSignature(value) {
  return METRONOME_SIGNATURES.includes(value) ? value : '4/4';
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
export function playClick(ctx, time, accent, medium = false) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(accent ? 1560 : medium ? 1240 : 1040, time);
  const peak = accent ? 0.26 : medium ? 0.215 : 0.17;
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
  const onSignatureChange = options.onSignatureChange || (() => {});
  let bpm = clampBpm(options.bpm || 100);
  let signature = cleanSignature(options.signature);
  let beats = BEATS_BY_SIGNATURE[signature];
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
    dotsWrap: root.querySelector('.beat-dots'),
    dots: Array.from(root.querySelectorAll('[data-beat-dot]')),
    sigButtons: Array.from(root.querySelectorAll('[data-metro-sig]')),
    presets: Array.from(scope.querySelectorAll('[data-quick]'))
  };

  function paintDots() {
    if (!el.dotsWrap) {
      el.dots = Array.from(root.querySelectorAll('[data-beat-dot]'));
      return;
    }
    el.dotsWrap.dataset.beats = String(beats);
    el.dotsWrap.innerHTML = Array.from({ length: beats }, (_, index) => (
      `<span class="beat-dot${index === 0 ? ' is-accent' : ''}" data-beat-dot><span>${index + 1}</span></span>`
    )).join('');
    el.dots = Array.from(el.dotsWrap.querySelectorAll('[data-beat-dot]'));
  }

  function paintSignature() {
    root.dataset.signature = signature;
    el.sigButtons.forEach((button) => {
      const selected = button.dataset.metroSig === signature;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    if (el.hint) {
      if (signature === '6/8') {
        el.hint.textContent = '6 beats in a bar. Beat 1 is strongest. Beat 4 is a little stronger than the rest.';
      } else if (signature === '3/4') {
        el.hint.textContent = '3 beats in a bar. The first click is higher.';
      } else {
        el.hint.textContent = '4 beats in a bar. The first click is higher.';
      }
    }
  }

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

  function setSignature(value) {
    const next = cleanSignature(value);
    if (next === signature) {
      paintSignature();
      return;
    }
    signature = next;
    beats = BEATS_BY_SIGNATURE[signature];
    paintDots();
    paintSignature();
    clearActiveBeat();
    if (playing) {
      stop();
      start();
    } else {
      beat = 0;
    }
    onSignatureChange(signature);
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
      const medium = signature === '6/8' && beat === 3;
      const shownBeat = beat;
      const when = nextNoteTime;
      playClick(ctx, when, accent, medium);

      const delay = Math.max(0, (when - ctx.currentTime) * 1000);
      const visualId = window.setTimeout(() => {
        visualTimers.delete(visualId);
        if (playing) paintActiveBeat(shownBeat);
      }, delay);
      visualTimers.add(visualId);

      nextNoteTime += 60 / bpm;
      beat = (beat + 1) % beats;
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

  function onSignature(event) {
    setSignature(event.currentTarget.dataset.metroSig);
  }

  el.range.addEventListener('input', onRange);
  el.minus.addEventListener('click', onMinus);
  el.plus.addEventListener('click', onPlus);
  el.toggle.addEventListener('click', toggle);
  el.presets.forEach((button) => button.addEventListener('click', onPreset));
  el.sigButtons.forEach((button) => button.addEventListener('click', onSignature));

  el.range.value = String(bpm);
  paintDots();
  paintSignature();
  paintBpm();
  paintPlaying();
  clearActiveBeat();

  return {
    setBpm(value) {
      setBpm(value);
    },
    setSignature(value) {
      setSignature(value);
    },
    destroy() {
      stop();
      el.range.removeEventListener('input', onRange);
      el.minus.removeEventListener('click', onMinus);
      el.plus.removeEventListener('click', onPlus);
      el.toggle.removeEventListener('click', toggle);
      el.presets.forEach((button) => button.removeEventListener('click', onPreset));
      el.sigButtons.forEach((button) => button.removeEventListener('click', onSignature));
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
