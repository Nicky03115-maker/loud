// Full chord charts for the 41 Christmas songs in song-expansion23-defs.js.
// Chords only. No lyrics or words.
// Rock and metal Christmas songs have 11 sections in song order.
// Classic carols and easy acoustic songs have 8 clean sections for quick playing.
// All charts use standard-tuning shapes. Original tunings and capo use are in each note.

import { EXPANSION23_DEFS, EXPANSION23_PATTERNS } from './song-expansion23-defs.js';

const NOTES = {
  STD_ROCK: 'Standard tuning, no capo. Power chords keep the heavy sound simple on acoustic guitar.',
  STD_MIX: 'Standard tuning, no capo. Open and barre chords suit an acoustic guitar.',
  STD_OPEN: 'Standard tuning, no capo. Easy open chords for acoustic guitar.',
  ORIG_EB: 'Original uses Eb tuning. This chart is in standard tuning with power chords and no capo.',
  ORIG_LOW: 'Original uses low tuning. This chart is in standard tuning with power chords and no capo.',
  CAROL: 'Standard tuning, no capo. Traditional Christmas carol with easy open chords.',
  OPEN_SONG: 'Standard tuning, no capo. Christmas song with easy open chords.',
  CAPO2_D: 'Standard tuning with a capo on fret 2. Original recording is in D major. Play the chord shapes below the capo.'
};

const REP80 = { intro: 1, verse: 3, pre: 2, chorus: 3, bridge: 2, solo: 2, final: 3, outro: 1 };
const REP88 = { intro: 2, verse: 3, pre: 2, chorus: 3, bridge: 2, solo: 2, final: 3, outro: 2 };
const REP_SHORT = { intro: 1, verse: 2, pre: 1, chorus: 2, bridge: 1, solo: 1, final: 2, outro: 1 };
const REPS = { REP80, REP88, REP_SHORT };

const barsOf = (text) => String(text).trim().split(/\s+/).filter((token) => token && token !== '|').map((token) => [token]);

const sec = (name, bars, repeat = 1) => ({
  name,
  bars: barsOf(bars),
  ...(repeat > 1 ? { repeat } : {})
});

const makeRockChart = ({ bpm, note, pattern, rep }) => {
  const p = pattern;
  const repeats = REPS[rep] || REP80;
  const sections = [
    sec('Intro', p.i, repeats.intro),
    sec('Verse 1', p.v, repeats.verse),
    sec('Pre-Chorus 1', p.p, repeats.pre),
    sec('Chorus 1', p.c, repeats.chorus),
    sec('Verse 2', p.v, repeats.verse),
    sec('Pre-Chorus 2', p.p, repeats.pre),
    sec('Chorus 2', p.c, repeats.chorus),
    sec('Bridge', p.b, repeats.bridge),
    sec('Solo', p.so, repeats.solo),
    sec('Chorus 3', p.c, repeats.final),
    sec('Outro', p.o, repeats.outro)
  ];
  return { bpm, note, sections };
};

const makeCarolChart = ({ bpm, note, pattern }) => {
  const p = pattern;
  const sections = [
    sec('Intro', p.i, 1),
    sec('Verse 1', p.v, 2),
    sec('Chorus 1', p.c, 2),
    sec('Verse 2', p.v, 2),
    sec('Chorus 2', p.c, 2),
    sec('Bridge', p.b, 1),
    sec('Chorus 3', p.c, 2),
    sec('Outro', p.o, 1)
  ];
  return { bpm, note, sections };
};

export const EXPANSION23_CHARTS = Object.fromEntries(EXPANSION23_DEFS.map((def) => {
  const bpm = def[7];
  const options = def[10];
  const pattern = EXPANSION23_PATTERNS[options.pattern];
  const chart = options.kind === 'carol'
    ? makeCarolChart({ bpm, note: NOTES[options.note] || NOTES.CAROL, pattern })
    : makeRockChart({ bpm, note: NOTES[options.note] || NOTES.STD_ROCK, pattern, rep: options.repeat });
  return [def[0], chart];
}));
