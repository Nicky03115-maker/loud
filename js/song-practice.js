// Practice mode data for song pages. Uses the song tempo and time signature.

export const PRACTICE_SPEEDS = Object.freeze([50, 60, 70, 80, 90, 100]);
export const AUTO_ADVANCE_COUNT_IN = 4;
export const DEFAULT_PRACTICE_SPEED = 100;

const TIME_SIGNATURES = {
  '2/4': { label: '2/4', beats: 2, accents: [0] },
  '3/4': { label: '3/4', beats: 3, accents: [0] },
  '4/4': { label: '4/4', beats: 4, accents: [0] },
  '5/4': { label: '5/4', beats: 5, accents: [0] },
  '6/8': { label: '6/8', beats: 6, accents: [0, 3] },
  '7/8': { label: '7/8', beats: 7, accents: [0] },
  '9/8': { label: '9/8', beats: 9, accents: [0, 3, 6] },
  '12/8': { label: '12/8', beats: 12, accents: [0, 3, 6, 9] }
};

const DEFAULT_TIME_SIGNATURE = TIME_SIGNATURES['4/4'];

export function clampSongBpm(value) {
  const number = Math.round(Number(value));
  if (!Number.isFinite(number)) return 90;
  return Math.max(40, Math.min(240, number));
}

export function practiceBpm(songBpm, speedPct) {
  const bpm = clampSongBpm(songBpm);
  const pct = Math.max(10, Math.min(100, Math.round(Number(speedPct) || 100)));
  return Math.max(1, Math.round((bpm * pct) / 100));
}

// Feature 299: Slow start uses 60 percent of the song BPM, rounded to the
// nearest whole BPM, and never goes under 40 BPM. A song with no BPM has no
// Slow start value.
export function slowStartBpm(songBpm) {
  const bpm = Number(songBpm);
  if (songBpm === null || songBpm === undefined || !Number.isFinite(bpm) || bpm <= 0) return null;
  const slow = Math.round((bpm * 60) / 100);
  return Math.max(40, slow);
}

// The chart data has no time signature field. Use any time signature already
// written in the song notes, and use 4/4 when the song does not name one.
export function timeSignatureFor(song) {
  if (!song || typeof song !== 'object') return { ...DEFAULT_TIME_SIGNATURE };
  const parts = [
    song.chartNote,
    song.notice && song.notice.text,
    song.hard,
    song.learnFirst,
    song.blurb,
    song.listen,
    song.capo
  ];
  for (const part of parts) {
    if (typeof part !== 'string' || !part) continue;
    const match = part.match(/\b(12\/8|9\/8|7\/8|6\/8|5\/4|4\/4|3\/4|2\/4)\b/);
    if (match && TIME_SIGNATURES[match[1]]) return { ...TIME_SIGNATURES[match[1]] };
  }
  return { ...DEFAULT_TIME_SIGNATURE };
}

export function buildPracticeSections(song) {
  if (!song || typeof song !== 'object') return [];
  const rawSections = Array.isArray(song.sections) && song.sections.length
    ? song.sections
    : [{
        name: 'Whole song',
        bars: Array.isArray(song.progression) && song.progression.length
          ? song.progression
          : (Array.isArray(song.chords) ? [song.chords.map((chord) => chord.name)] : [])
      }];

  return rawSections.map((section, index) => {
    const baseBars = (Array.isArray(section.bars) ? section.bars : [])
      .map((bar) => (Array.isArray(bar) ? bar.map(String).filter(Boolean) : []))
      .filter((bar) => bar.length);
    if (!baseBars.length) return null;
    const repeat = Math.max(1, Math.min(64, Math.round(Number(section.repeat) || 1)));
    const bars = [];
    for (let round = 0; round < repeat; round += 1) {
      baseBars.forEach((bar) => bars.push(bar.slice()));
    }
    return {
      index,
      name: String(section.name || `Section ${index + 1}`),
      repeat,
      barCount: bars.length,
      bars,
      patternBars: baseBars.map((bar) => bar.slice()),
      patternBarCount: baseBars.length
    };
  }).filter(Boolean).map((section, index) => ({ ...section, index }));
}

export function totalPracticeBars(sections) {
  return (Array.isArray(sections) ? sections : []).reduce((sum, section) => sum + (Number(section.barCount) || 0), 0);
}

export function sectionBarLabel(count) {
  const bars = Math.max(0, Math.round(Number(count) || 0));
  return `${bars} ${bars === 1 ? 'bar' : 'bars'}`;
}


// v667 Feature 330: shared song-page Tap tempo control. It uses module memory
// only, needs 3 taps with no gap over 3 seconds, averages the gaps, rounds and
// clamps to 40..240 BPM, and updates any existing metronome at that tempo
// without starting it or saving it. Leaving, printing or hiding resets it.
export const SONG_TAP_MIN_BPM = 40;
export const SONG_TAP_MAX_BPM = 240;
export const SONG_TAP_GAP_MS = 3000;
export const SONG_TAP_MIN_TAPS = 3;

export function songTapTempoMarkup(leftHanded = false) {
  const handed = leftHanded ? 'left' : 'right';
  return `<div class="song-tap" data-song-tap-tempo data-song-tap-state="idle" data-handed="${handed}">
        <button type="button" class="song-tap-btn" data-song-tap data-no-sound aria-label="Tap tempo: tap in time with the song">Tap tempo</button>
        <p class="song-tap-count-line"><span class="song-tap-count" data-song-tap-count>0 taps counted</span></p>
        <p class="song-tap-status" data-song-tap-status role="status" aria-live="polite">Tap 3 times in time with the song.</p>
      </div>`;
}

export function songTapTempoReadoutMarkup() {
  return '<span class="song-tempo-tap" data-song-tap-bpm-line>Tap <strong data-song-tap-bpm>--</strong> BPM</span>';
}

export function bindSongTapTempo(root, options = {}) {
  const button = root && typeof root.querySelector === 'function' ? root.querySelector('[data-song-tap]') : null;
  if (!button) {
    const noop = () => {};
    noop.reset = () => {};
    return noop;
  }
  const scope = (root.closest && root.closest('.song-fact-bpm, .pm-tempo-card')) || root.parentElement || root;
  const bpmEl = scope.querySelector('[data-song-tap-bpm]');
  const lineEl = scope.querySelector('[data-song-tap-bpm-line]');
  const countEl = root.querySelector('[data-song-tap-count]');
  const statusEl = root.querySelector('[data-song-tap-status]');
  const rawSongBpm = Number(options.songBpm);
  const songBpm = Number.isFinite(rawSongBpm) && rawSongBpm > 0 ? Math.round(rawSongBpm) : null;
  const defaultStatus = 'Tap 3 times in time with the song.';
  let taps = [];
  let disposed = false;

  function notify(value) {
    if (typeof options.onTempo === 'function') {
      try { options.onTempo(value); } catch { /* keep tap tempo usable */ }
    }
  }

  function paintReadout(value) {
    if (bpmEl) bpmEl.textContent = value === null ? '--' : String(value);
    if (lineEl) {
      lineEl.dataset.tapBpm = value === null ? '' : String(value);
      lineEl.dataset.tapActive = value === null ? 'false' : 'true';
      lineEl.classList.toggle('is-active', value !== null);
    }
  }

  function paintCount(count) {
    if (countEl) countEl.textContent = `${count} ${count === 1 ? 'tap' : 'taps'} counted`;
  }

  function paintState(state) {
    root.dataset.songTapState = state;
  }

  function reset(message) {
    taps = [];
    paintReadout(null);
    paintCount(0);
    paintState('idle');
    if (statusEl) statusEl.textContent = message || defaultStatus;
    notify(null);
  }

  function tap() {
    if (disposed) return;
    const now = performance.now();
    const last = taps.length ? taps[taps.length - 1] : null;
    if (last !== null && now - last > SONG_TAP_GAP_MS) {
      taps = [];
      paintReadout(null);
      paintCount(0);
      notify(null);
    }
    taps.push(now);
    const count = taps.length;
    paintCount(count);
    if (count < SONG_TAP_MIN_TAPS) {
      paintState('counting');
      if (statusEl) {
        const left = SONG_TAP_MIN_TAPS - count;
        statusEl.textContent = left === 1 ? 'Tap 1 more time.' : `Tap ${left} more times.`;
      }
      return;
    }
    const intervals = [];
    for (let i = 1; i < taps.length; i += 1) intervals.push(taps[i] - taps[i - 1]);
    const average = intervals.reduce((sum, value) => sum + value, 0) / intervals.length;
    const raw = average > 0 ? 60000 / average : NaN;
    const rounded = Number.isFinite(raw) ? Math.round(raw) : NaN;
    if (!Number.isFinite(rounded)) {
      reset(defaultStatus);
      return;
    }
    const bpm = Math.min(SONG_TAP_MAX_BPM, Math.max(SONG_TAP_MIN_BPM, rounded));
    paintReadout(bpm);
    paintState('active');
    if (statusEl) statusEl.textContent = `Tempo in use: Tap ${bpm} BPM.`;
    notify(bpm);
  }

  const onVisibility = () => {
    if (document.hidden || document.visibilityState === 'hidden') reset(defaultStatus);
  };
  const onPrintOpen = () => reset(defaultStatus);
  const onLeave = () => reset(defaultStatus);
  button.addEventListener('click', tap);
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('loud:song-print-open', onPrintOpen);
  window.addEventListener('pagehide', onLeave);
  paintReadout(null);
  paintCount(0);
  paintState('idle');
  if (statusEl && !statusEl.textContent.trim()) statusEl.textContent = defaultStatus;

  const cleanup = () => {
    if (disposed) return;
    reset(defaultStatus);
    disposed = true;
    button.removeEventListener('click', tap);
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('loud:song-print-open', onPrintOpen);
    window.removeEventListener('pagehide', onLeave);
  };
  cleanup.reset = () => reset(defaultStatus);
  cleanup.songBpm = songBpm;
  return cleanup;
}
