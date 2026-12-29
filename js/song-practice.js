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
