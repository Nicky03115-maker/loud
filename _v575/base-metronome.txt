// Metronome with a clear click and 4/4, 3/4, 2/4 or 6/8 bars.
// Uses Web Audio so the click stays steady and works offline.

export const METRONOME_SIGNATURES = ['4/4', '3/4', '2/4', '6/8'];
export const METRONOME_BEATS = [4, 3, 2, 6];
export const METRONOME_RHYTHMS = ['quarter', 'eighth', 'triplet'];
export const METRONOME_SOUNDS = ['plain', 'wood', 'drum'];
export const METRONOME_COUNT_IN_OPTIONS = [0, 1];
export const METRONOME_DEFAULTS = Object.freeze({
  bpm: 100,
  timeSignature: '4/4',
  beatsPerBar: 4,
  accentFirstBeat: true,
  subdivision: false,
  rhythm: 'quarter',
  volume: 100,
  sound: 'plain',
  countInBars: 0
});
const BEATS_BY_SIGNATURE = { '4/4': 4, '3/4': 3, '2/4': 2, '6/8': 6 };
const SIGNATURE_BY_BEATS = { 4: '4/4', 3: '3/4', 2: '2/4', 6: '6/8' };

export const SPEED_BUILDER_KEY = 'loud.speedBuilder.v1';
export const SPEED_BUILDER_STEP_BPM = 4;
export const SPEED_BUILDER_DEFAULTS = Object.freeze({
  enabled: false,
  startBpm: 60,
  targetBpm: 100,
  bars: 4
});
const SPEED_BPM_MIN = 40;
const SPEED_BPM_MAX = 220;
const SPEED_BARS_MIN = 1;
const SPEED_BARS_MAX = 32;

function clampBpm(value) {
  const number = Math.round(Number(value));
  if (!Number.isFinite(number)) return 100;
  return Math.min(220, Math.max(40, number));
}

function clampSpeedBpm(value, fallback) {
  if (value === null || value === undefined) return fallback;
  if (typeof value === 'string' && value.trim() === '') return fallback;
  const number = Math.round(Number(value));
  if (!Number.isFinite(number)) return fallback;
  return Math.min(SPEED_BPM_MAX, Math.max(SPEED_BPM_MIN, number));
}

function clampSpeedBars(value, fallback = SPEED_BUILDER_DEFAULTS.bars) {
  if (value === null || value === undefined) return fallback;
  if (typeof value === 'string' && value.trim() === '') return fallback;
  const number = Math.round(Number(value));
  if (!Number.isFinite(number)) return fallback;
  return Math.min(SPEED_BARS_MAX, Math.max(SPEED_BARS_MIN, number));
}

function normalizeSpeedBuilder(saved) {
  const source = saved && typeof saved === 'object' ? saved : {};
  const startBpm = clampSpeedBpm(source.startBpm, SPEED_BUILDER_DEFAULTS.startBpm);
  let targetBpm = clampSpeedBpm(source.targetBpm, SPEED_BUILDER_DEFAULTS.targetBpm);
  if (targetBpm < startBpm) targetBpm = startBpm;
  return {
    enabled: source.enabled === true,
    startBpm,
    targetBpm,
    bars: clampSpeedBars(source.bars)
  };
}

export function readSpeedBuilderSettings() {
  if (typeof window === 'undefined' || !window.localStorage) return { ...SPEED_BUILDER_DEFAULTS };
  try {
    const raw = window.localStorage.getItem(SPEED_BUILDER_KEY);
    if (!raw) return { ...SPEED_BUILDER_DEFAULTS };
    return normalizeSpeedBuilder(JSON.parse(raw));
  } catch {
    return { ...SPEED_BUILDER_DEFAULTS };
  }
}

function writeSpeedBuilderSettings(settings) {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(SPEED_BUILDER_KEY, JSON.stringify(normalizeSpeedBuilder(settings)));
  } catch {
    // Storage can be blocked. The controls still work for this visit.
  }
}

function cleanSignature(value) {
  return METRONOME_SIGNATURES.includes(value) ? value : '4/4';
}

function cleanBeats(value, fallbackSignature) {
  const number = Number(value);
  if (number === 2 || number === 3 || number === 4 || number === 6) return number;
  if (fallbackSignature && BEATS_BY_SIGNATURE[fallbackSignature]) return BEATS_BY_SIGNATURE[fallbackSignature];
  return 4;
}

function cleanAccent(value) {
  return typeof value === 'boolean' ? value : true;
}

function cleanSubdivision(value) {
  return value === true;
}

function cleanRhythm(value, legacySubdivision = false) {
  if (value === 'quarter' || value === 'eighth' || value === 'triplet') return value;
  if (value === 'eighth-notes') return 'eighth';
  if (value === 'eighth-note-triplets' || value === 'triplets') return 'triplet';
  return legacySubdivision === true ? 'eighth' : 'quarter';
}

function cleanVolumePercent(value) {
  if (value === null || value === undefined || value === '') return 100;
  const number = Number(value);
  if (!Number.isFinite(number)) return 100;
  return Math.min(100, Math.max(0, Math.round(number)));
}

function cleanSound(value) {
  if (value === 'wood' || value === 'drum') return value;
  return 'plain';
}

function cleanCountInBars(value) {
  const number = Math.round(Number(value));
  return number === 1 ? 1 : 0;
}

// Each sound has its own waveform, pitch band and length so the three clicks are
// clearly different by ear. Volume scales every peak, and accent makes beat 1 higher.
const CLICK_SPECS = {
  plain: {
    type: 'square',
    accent: 1560,
    medium: 1240,
    normal: 1040,
    accentPeak: 0.26,
    mediumPeak: 0.215,
    normalPeak: 0.17,
    attack: 0.002,
    decay: 0.05,
    stop: 0.06,
    drop: 0
  },
  wood: {
    type: 'triangle',
    accent: 900,
    medium: 740,
    normal: 620,
    accentPeak: 0.32,
    mediumPeak: 0.26,
    normalPeak: 0.21,
    attack: 0.001,
    decay: 0.09,
    stop: 0.11,
    drop: 0.82
  },
  drum: {
    type: 'sine',
    accent: 155,
    medium: 132,
    normal: 110,
    accentPeak: 0.48,
    mediumPeak: 0.4,
    normalPeak: 0.32,
    attack: 0.003,
    decay: 0.22,
    stop: 0.24,
    drop: 0.65
  }
};

function tempoWord(bpm) {
  if (bpm < 60) return 'Very slow';
  if (bpm < 80) return 'Slow';
  if (bpm < 110) return 'Steady';
  if (bpm < 135) return 'Rock';
  if (bpm < 170) return 'Fast';
  return 'Shred';
}

// One click sound, shared by the metronome, Chord Change Trainer, Strumming Patterns,
// Play along and Loop a section. The volume argument is optional and defaults to full.
// The sound argument is optional too: plain keeps the original click for every caller.
export function playClick(ctx, time, accent, medium = false, volume = 1, sound = 'plain') {
  const level = Math.min(1, Math.max(0, Number(volume)));
  if (!Number.isFinite(level) || level <= 0) return;
  const key = cleanSound(sound);
  const spec = CLICK_SPECS[key];
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = spec.type;
  const frequency = accent ? spec.accent : medium ? spec.medium : spec.normal;
  osc.frequency.setValueAtTime(frequency, time);
  if (spec.drop > 0) {
    osc.frequency.exponentialRampToValueAtTime(frequency * spec.drop, time + spec.decay * 0.65);
  }
  const peak = (accent ? spec.accentPeak : medium ? spec.mediumPeak : spec.normalPeak) * level;
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(peak, time + spec.attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + spec.decay);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(time);
  osc.stop(time + spec.stop);
  osc.addEventListener('ended', () => {
    try { gain.disconnect(); } catch { /* already gone */ }
  });
  return { osc, gain, sound: key };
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
  const onAccentChange = options.onAccentChange || (() => {});
  const onSubdivisionChange = options.onSubdivisionChange || (() => {});
  const onRhythmChange = options.onRhythmChange || (() => {});
  const onVolumeChange = options.onVolumeChange || (() => {});
  const onSoundChange = options.onSoundChange || (() => {});
  const onCountInChange = options.onCountInChange || (() => {});
  let bpm = clampBpm(options.bpm || 100);
  let signature = cleanSignature(options.signature);
  let beats = cleanBeats(options.beatsPerBar, signature);
  signature = SIGNATURE_BY_BEATS[beats];
  let accentFirstBeat = cleanAccent(options.accentFirstBeat !== undefined ? options.accentFirstBeat : options.accent);
  let leftHanded = options.leftHanded !== false;
  let rhythm = cleanRhythm(options.rhythm, options.subdivision === true);
  let volume = cleanVolumePercent(options.volume);
  let sound = cleanSound(options.sound);
  let countInBars = cleanCountInBars(options.countInBars);
  let countInTotal = countInBars;
  let countInLeft = 0;
  let countInDone = false;
  let playing = false;
  let ctx = null;
  let schedulerId = 0;
  let nextNoteTime = 0;
  let beat = 0;
  let runToken = 0;
  const activeClicks = new Set();
  const visualTimers = new Set();
  const speedRoot = scope && typeof scope.querySelector === 'function' ? scope.querySelector('[data-speed-builder]') : null;
  let speed = speedRoot ? readSpeedBuilderSettings() : { ...SPEED_BUILDER_DEFAULTS, enabled: false };
  let speedBarsDone = 0;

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
    presets: Array.from(scope.querySelectorAll('[data-quick]')),
    accent: root.querySelector('[data-metro-accent]'),
    accentState: root.querySelector('[data-metro-accent-state]'),
    rhythmButtons: Array.from(root.querySelectorAll('[data-metro-rhythm]')),
    soundButtons: Array.from(root.querySelectorAll('[data-metro-sound]')),
    countInButtons: Array.from(root.querySelectorAll('[data-metro-countin]')),
    status: root.querySelector('[data-metro-status]'),
    volume: root.querySelector('[data-metro-volume]'),
    volumeValue: root.querySelector('[data-metro-volume-value]'),
    bigBeats: root.querySelector('[data-metro-big-beats]')
  };

  const speedEl = speedRoot ? {
    toggle: speedRoot.querySelector('[data-speed-toggle]'),
    state: speedRoot.querySelector('[data-speed-toggle-state]'),
    start: speedRoot.querySelector('[data-speed-start]'),
    target: speedRoot.querySelector('[data-speed-target]'),
    bars: speedRoot.querySelector('[data-speed-bars]'),
    status: speedRoot.querySelector('[data-speed-status]'),
    line: speedRoot.querySelector('[data-speed-line]'),
    atTarget: speedRoot.querySelector('[data-speed-at-target]')
  } : null;

  function applyHandedness() {
    const handed = leftHanded ? 'left' : 'right';
    root.dataset.handed = handed;
    if (el.dotsWrap) el.dotsWrap.dataset.handed = handed;
    if (el.bigBeats) el.bigBeats.dataset.handed = handed;
  }

  function paintDots() {
    if (!el.dotsWrap) {
      el.dots = Array.from(root.querySelectorAll('[data-beat-dot]'));
      return;
    }
    el.dotsWrap.dataset.beats = String(beats);
    if (el.bigBeats) {
      el.bigBeats.dataset.beats = String(beats);
      el.bigBeats.dataset.accent = accentFirstBeat ? 'on' : 'off';
    }
    applyHandedness();
    el.dotsWrap.innerHTML = Array.from({ length: beats }, (_, index) => (
      `<span class="beat-dot${accentFirstBeat && index === 0 ? ' is-accent' : ''}" data-beat-dot data-beat-index="${index}"><span>${index + 1}</span></span>`
    )).join('');
    el.dots = Array.from(el.dotsWrap.querySelectorAll('[data-beat-dot]'));
  }

  function paintOptions() {
    root.dataset.accent = accentFirstBeat ? 'on' : 'off';
    applyHandedness();
    root.dataset.subdivision = rhythm !== 'quarter' ? 'on' : 'off';
    root.dataset.rhythm = rhythm;
    root.dataset.volume = String(volume);
    root.dataset.sound = sound;
    root.dataset.countIn = String(countInBars);
    root.dataset.beats = String(beats);
    if (el.bigBeats) {
      el.bigBeats.dataset.beats = String(beats);
      el.bigBeats.dataset.accent = accentFirstBeat ? 'on' : 'off';
    }
    if (el.accent) el.accent.checked = accentFirstBeat;
    if (el.accentState) el.accentState.textContent = accentFirstBeat ? 'On' : 'Off';
    el.rhythmButtons.forEach((button) => {
      const selected = button.dataset.metroRhythm === rhythm;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    el.soundButtons.forEach((button) => {
      const selected = cleanSound(button.dataset.metroSound) === sound;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    el.countInButtons.forEach((button) => {
      const selected = cleanCountInBars(button.dataset.metroCountin) === countInBars;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    if (el.volume) {
      el.volume.value = String(volume);
      el.volume.style.setProperty('--fill', `${volume}%`);
      el.volume.setAttribute('aria-valuetext', volume === 0 ? 'Volume off' : `Volume ${volume} percent`);
    }
    if (el.volumeValue) el.volumeValue.textContent = volume === 0 ? 'Off' : `${volume}%`;
  }

  function paintSignature() {
    root.dataset.signature = signature;
    el.sigButtons.forEach((button) => {
      const selected = button.dataset.metroSig === signature;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    if (el.hint) {
      if (!accentFirstBeat) {
        el.hint.textContent = `${beats} beats in a bar. Accent is off.`;
      } else if (signature === '6/8') {
        el.hint.textContent = '6 eighth-note clicks in a bar. Beat 1 is louder and higher. The other clicks are even.';
      } else {
        el.hint.textContent = `${beats} beats in a bar. Beat 1 is louder and higher.`;
      }
    }
  }

  function paintCountInStatus(barNumber = 0, counting = false) {
    const isCounting = playing && counting && barNumber > 0;
    root.dataset.countingIn = isCounting ? 'true' : 'false';
    if (!el.status) return;
    if (isCounting) {
      el.status.hidden = false;
      el.status.textContent = countInTotal > 1
        ? `Counting in: bar ${barNumber} of ${countInTotal}.`
        : 'Counting in: 1 bar.';
    } else if (playing && countInDone && countInTotal > 0) {
      el.status.hidden = false;
      el.status.textContent = 'Count-in done.';
    } else {
      el.status.hidden = true;
      el.status.textContent = '';
    }
  }

  function paintActiveBeat(index) {
    el.dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
    });
    if (el.dotsWrap) el.dotsWrap.dataset.activeBeat = index >= 0 ? String(index + 1) : '0';
    root.dataset.beat = index >= 0 ? String(index + 1) : '0';
  }

  function clearActiveBeat() {
    paintActiveBeat(-1);
  }

  function paintBpm() {
    root.dataset.bpm = String(bpm);
    el.num.textContent = String(bpm);
    el.word.textContent = tempoWord(bpm);
    el.range.value = String(bpm);
    el.range.style.setProperty('--fill', `${((bpm - 40) / 180) * 100}%`);
    el.range.setAttribute('aria-valuetext', `${bpm} beats per minute, ${tempoWord(bpm)}`);
    el.presets.forEach((button) => {
      button.classList.toggle('is-active', Number(button.dataset.quick) === bpm);
    });
  }

  function paintSpeed(forceInputs = false) {
    if (!speedRoot || !speedEl) return;
    const showStatus = speed.enabled && playing;
    const atTarget = showStatus && bpm >= speed.targetBpm;
    speedRoot.dataset.enabled = speed.enabled ? 'true' : 'false';
    speedRoot.dataset.running = showStatus ? 'true' : 'false';
    speedRoot.dataset.bpm = String(bpm);
    speedRoot.dataset.target = String(speed.targetBpm);
    speedRoot.dataset.atTarget = atTarget ? 'true' : 'false';
    if (speedEl.toggle) speedEl.toggle.checked = speed.enabled;
    if (speedEl.state) speedEl.state.textContent = speed.enabled ? 'On' : 'Off';
    if (speedEl.start && (forceInputs || document.activeElement !== speedEl.start)) speedEl.start.value = String(speed.startBpm);
    if (speedEl.target && (forceInputs || document.activeElement !== speedEl.target)) speedEl.target.value = String(speed.targetBpm);
    if (speedEl.bars && (forceInputs || document.activeElement !== speedEl.bars)) speedEl.bars.value = String(speed.bars);
    if (speedEl.status) speedEl.status.hidden = !showStatus;
    if (speedEl.line) speedEl.line.textContent = `Speed ${bpm}, target ${speed.targetBpm}`;
    if (speedEl.atTarget) {
      speedEl.atTarget.hidden = !atTarget;
      speedEl.atTarget.textContent = `at ${speed.targetBpm}`;
    }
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

  function setBpm(value, options = {}) {
    bpm = clampBpm(value);
    paintBpm();
    paintSpeed(Boolean(options.forceInputs));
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
    paintOptions();
    clearActiveBeat();
    if (playing) {
      stop();
      start();
    } else {
      beat = 0;
    }
    onSignatureChange(signature);
  }

  function setAccentFirstBeat(value) {
    const next = cleanAccent(value);
    if (next === accentFirstBeat) {
      paintOptions();
      return;
    }
    accentFirstBeat = next;
    if (el.dots[0]) el.dots[0].classList.toggle('is-accent', accentFirstBeat);
    paintSignature();
    paintOptions();
    onAccentChange(accentFirstBeat);
  }

  function setLeftHanded(value) {
    const next = value === true;
    if (next === leftHanded) {
      applyHandedness();
      return;
    }
    leftHanded = next;
    applyHandedness();
  }

  function onLeftHandedChange(event) {
    if (event && event.detail && typeof event.detail.leftHanded === 'boolean') {
      setLeftHanded(event.detail.leftHanded);
    }
  }

  function setRhythm(value) {
    const next = cleanRhythm(value, rhythm !== 'quarter');
    if (next === rhythm) {
      paintOptions();
      return;
    }
    rhythm = next;
    paintOptions();
    onRhythmChange(rhythm);
    onSubdivisionChange(rhythm !== 'quarter');
  }

  function setSubdivision(value) {
    setRhythm(cleanSubdivision(value) ? 'eighth' : 'quarter');
  }

  function setVolume(value) {
    const next = cleanVolumePercent(value);
    if (next === volume) {
      paintOptions();
      return;
    }
    volume = next;
    paintOptions();
    onVolumeChange(volume);
  }

  function setSound(value) {
    const next = cleanSound(value);
    if (next === sound) {
      paintOptions();
      return;
    }
    sound = next;
    paintOptions();
    onSoundChange(sound);
  }

  function setCountInBars(value) {
    const next = cleanCountInBars(value);
    if (next === countInBars) {
      paintOptions();
      return;
    }
    countInBars = next;
    paintOptions();
    onCountInChange(countInBars);
    if (!playing) paintCountInStatus();
  }

  function setBeatsPerBar(value) {
    setSignature(SIGNATURE_BY_BEATS[cleanBeats(value, signature)]);
  }

  function ensureContext() {
    if (ctx) return ctx;
    ctx = createAudioContext();
    return ctx;
  }

  function silenceActiveClicks() {
    activeClicks.forEach(({ osc, gain }) => {
      try { osc.stop(); } catch { /* already stopped */ }
      try { osc.disconnect(); } catch { /* already gone */ }
      try { gain.disconnect(); } catch { /* already gone */ }
    });
    activeClicks.clear();
  }

  function schedule() {
    if (!playing || !ctx) return;
    while (nextNoteTime < ctx.currentTime + 0.12) {
      const beatDuration = 60 / bpm;
      const level = volume / 100;
      // 6/8 always plays six even eighth-note clicks per bar.
      const subCount = signature === '6/8' ? 1 : rhythm === 'triplet' ? 3 : rhythm === 'eighth' ? 2 : 1;
      const subStep = beatDuration / subCount;
      const shownBeat = beat;
      const when = nextNoteTime;
      const inCountIn = countInLeft > 0;
      const countInBarForBeat = inCountIn ? countInTotal - countInLeft + 1 : 0;
      if (level > 0) {
        for (let sub = 0; sub < subCount; sub += 1) {
          const isMain = sub === 0;
          const accent = inCountIn ? beat === 0 && isMain : accentFirstBeat && beat === 0 && isMain;
          try {
            const click = playClick(ctx, when + sub * subStep, accent, false, level, sound);
            if (click) {
              activeClicks.add(click);
              click.osc.addEventListener('ended', () => activeClicks.delete(click), { once: true });
            }
          } catch { /* keep the beat moving */ }
        }
      }

      const delay = Math.max(0, (when - ctx.currentTime) * 1000);
      const visualId = window.setTimeout(() => {
        visualTimers.delete(visualId);
        if (!playing) return;
        paintActiveBeat(shownBeat);
        if (inCountIn) paintCountInStatus(countInBarForBeat, true);
        else if (countInDone) paintCountInStatus();
      }, delay);
      visualTimers.add(visualId);

      const lastBeatOfBar = beat === beats - 1;
      if (inCountIn) {
        if (lastBeatOfBar) {
          countInLeft -= 1;
          if (countInLeft <= 0) {
            countInLeft = 0;
            countInDone = true;
          }
        }
      } else if (lastBeatOfBar && speedRoot && speed.enabled) {
        speedBarsDone += 1;
        if (speedBarsDone >= speed.bars) {
          speedBarsDone = 0;
          if (bpm < speed.targetBpm) {
            bpm = Math.min(speed.targetBpm, bpm + SPEED_BUILDER_STEP_BPM);
            paintBpm();
            paintSpeed();
            onChange(bpm);
          }
        }
      }
      nextNoteTime += beatDuration;
      beat = (beat + 1) % beats;
    }
    schedulerId = window.setTimeout(schedule, 25);
  }

  async function start(startOptions = {}) {
    const keepBpm = startOptions.keepBpm === true;
    const token = ++runToken;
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
    if (token !== runToken || ctx !== audio) return;
    silenceActiveClicks();
    playing = true;
    speedBarsDone = 0;
    countInTotal = countInBars;
    countInLeft = countInBars;
    countInDone = false;
    if (speedRoot && speed.enabled && !keepBpm) {
      bpm = clampBpm(speed.startBpm);
      paintBpm();
      paintSpeed();
      onChange(bpm);
    }
    beat = 0;
    nextNoteTime = audio.currentTime + 0.06;
    clearActiveBeat();
    paintPlaying();
    paintSpeed();
    paintCountInStatus(1, countInLeft > 0);
    schedule();
  }

  function stop() {
    runToken += 1;
    playing = false;
    countInLeft = 0;
    countInDone = false;
    window.clearTimeout(schedulerId);
    schedulerId = 0;
    visualTimers.forEach((id) => window.clearTimeout(id));
    visualTimers.clear();
    silenceActiveClicks();
    clearActiveBeat();
    paintPlaying();
    paintSpeed();
    paintCountInStatus();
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

  function onAccentToggle() {
    setAccentFirstBeat(Boolean(el.accent && el.accent.checked));
  }

  function onRhythmClick(event) {
    setRhythm(event.currentTarget.dataset.metroRhythm);
  }

  function onSoundClick(event) {
    setSound(event.currentTarget.dataset.metroSound);
  }

  function onCountInClick(event) {
    setCountInBars(event.currentTarget.dataset.metroCountin);
  }

  function onVisibilityChange() {
    if (document.visibilityState === 'hidden') stop();
  }

  function onPageHide() {
    stop();
  }

  function onBeforeUnload() {
    stop();
  }

  function onVolumeInput() {
    setVolume(el.volume ? el.volume.value : volume);
  }

  function readSpeedInputs() {
    const startBpm = clampSpeedBpm(
      speedEl.start ? speedEl.start.value : speed.startBpm,
      speed.startBpm
    );
    const targetValue = clampSpeedBpm(
      speedEl.target ? speedEl.target.value : speed.targetBpm,
      speed.targetBpm
    );
    const bars = clampSpeedBars(
      speedEl.bars ? speedEl.bars.value : speed.bars,
      speed.bars
    );
    return { ...speed, startBpm, targetBpm: Math.max(startBpm, targetValue), bars };
  }

  function onSpeedToggle() {
    if (!speedRoot || !speedEl) return;
    speed = { ...speed, enabled: Boolean(speedEl.toggle && speedEl.toggle.checked) };
    writeSpeedBuilderSettings(speed);
    if (speed.enabled) {
      speedBarsDone = 0;
      bpm = clampBpm(speed.startBpm);
      paintBpm();
      onChange(bpm);
    }
    paintSpeed(true);
  }

  function onSpeedInput(event) {
    if (!speedRoot || !speedEl) return;
    const next = readSpeedInputs();
    const startChanged = next.startBpm !== speed.startBpm;
    const targetChanged = next.targetBpm !== speed.targetBpm;
    const barsChanged = next.bars !== speed.bars;
    if (!startChanged && !targetChanged && !barsChanged) {
      if (event.type === 'change') paintSpeed(true);
      return;
    }
    speed = next;
    writeSpeedBuilderSettings(speed);
    if (startChanged) {
      speedBarsDone = 0;
      if (speed.enabled) {
        bpm = clampBpm(speed.startBpm);
        paintBpm();
        onChange(bpm);
      }
    } else if (barsChanged) {
      speedBarsDone = 0;
    } else if (targetChanged && speed.enabled && bpm > speed.targetBpm) {
      bpm = speed.targetBpm;
      paintBpm();
      onChange(bpm);
    }
    paintSpeed(event.type === 'change');
  }

  el.range.addEventListener('input', onRange);
  el.minus.addEventListener('click', onMinus);
  el.plus.addEventListener('click', onPlus);
  el.toggle.addEventListener('click', toggle);
  el.presets.forEach((button) => button.addEventListener('click', onPreset));
  el.sigButtons.forEach((button) => button.addEventListener('click', onSignature));
  if (el.accent) el.accent.addEventListener('change', onAccentToggle);
  el.rhythmButtons.forEach((button) => button.addEventListener('click', onRhythmClick));
  el.soundButtons.forEach((button) => button.addEventListener('click', onSoundClick));
  el.countInButtons.forEach((button) => button.addEventListener('click', onCountInClick));
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('pagehide', onPageHide);
  window.addEventListener('beforeunload', onBeforeUnload);
  window.addEventListener('loud:left-handed', onLeftHandedChange);
  if (el.volume) {
    el.volume.addEventListener('input', onVolumeInput);
    el.volume.addEventListener('change', onVolumeInput);
  }
  if (speedEl) {
    if (speedEl.toggle) speedEl.toggle.addEventListener('change', onSpeedToggle);
    [speedEl.start, speedEl.target, speedEl.bars].forEach((input) => {
      if (!input) return;
      input.addEventListener('input', onSpeedInput);
      input.addEventListener('change', onSpeedInput);
    });
  }

  el.range.value = String(bpm);
  applyHandedness();
  paintDots();
  paintSignature();
  paintOptions();
  paintBpm();
  paintSpeed(true);
  paintPlaying();
  paintCountInStatus();
  clearActiveBeat();

  return {
    setBpm(value) {
      setBpm(value);
    },
    setSignature(value) {
      setSignature(value);
    },
    setBeatsPerBar(value) {
      setBeatsPerBar(value);
    },
    setAccentFirstBeat(value) {
      setAccentFirstBeat(value);
    },
    setLeftHanded(value) {
      setLeftHanded(value);
    },
    setRhythm(value) {
      setRhythm(value);
    },
    setSubdivision(value) {
      setSubdivision(value);
    },
    setVolume(value) {
      setVolume(value);
    },
    setSound(value) {
      setSound(value);
    },
    setCountInBars(value) {
      setCountInBars(value);
    },
    getSettings() {
      return { bpm, signature, beatsPerBar: beats, accentFirstBeat, subdivision: rhythm !== 'quarter', rhythm, volume, sound, countInBars };
    },
    start(startOptions) {
      return start(startOptions);
    },
    isPlaying() {
      return playing;
    },
    destroy() {
      stop();
      el.range.removeEventListener('input', onRange);
      el.minus.removeEventListener('click', onMinus);
      el.plus.removeEventListener('click', onPlus);
      el.toggle.removeEventListener('click', toggle);
      el.presets.forEach((button) => button.removeEventListener('click', onPreset));
      el.sigButtons.forEach((button) => button.removeEventListener('click', onSignature));
      if (el.accent) el.accent.removeEventListener('change', onAccentToggle);
      el.rhythmButtons.forEach((button) => button.removeEventListener('click', onRhythmClick));
      el.soundButtons.forEach((button) => button.removeEventListener('click', onSoundClick));
      el.countInButtons.forEach((button) => button.removeEventListener('click', onCountInClick));
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('beforeunload', onBeforeUnload);
      window.removeEventListener('loud:left-handed', onLeftHandedChange);
      if (el.volume) {
        el.volume.removeEventListener('input', onVolumeInput);
        el.volume.removeEventListener('change', onVolumeInput);
      }
      if (speedEl) {
        if (speedEl.toggle) speedEl.toggle.removeEventListener('change', onSpeedToggle);
        [speedEl.start, speedEl.target, speedEl.bars].forEach((input) => {
          if (!input) return;
          input.removeEventListener('input', onSpeedInput);
          input.removeEventListener('change', onSpeedInput);
        });
      }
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
