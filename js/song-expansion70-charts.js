// Full chord charts for the 100 songs in song-expansion70-defs.js.
// Chords only. No lyrics or words.
// Every chart has 11 sections in song order, like the other full charts.

import { EXPANSION70_DEFS, EXPANSION70_PATTERNS } from './song-expansion70-defs.js';

const NOTES = {
  STD_POWER: 'Standard tuning, no capo. Power chords keep the riff simple on acoustic guitar.',
  STD_MIX: 'Standard tuning, no capo. Open and barre chords suit an acoustic guitar.',
  STD_OPEN: 'Standard tuning, no capo. Easy open chords suit an acoustic guitar.',
  STD_STONER: 'Standard tuning, no capo. Open riffs, seventh chords and power chords suit an acoustic guitar.',
  STD_ANATOLIAN: 'Standard tuning, no capo. Minor and major chords suit an acoustic guitar.'
};

const REP80 = { intro: 1, verse: 3, pre: 2, chorus: 3, bridge: 2, solo: 2, final: 3, outro: 1 };
const REP88 = { intro: 2, verse: 3, pre: 2, chorus: 3, bridge: 2, solo: 2, final: 3, outro: 2 };

const REPS = { REP80, REP88 };

const barsOf = (text) => String(text).trim().split(/\s+/).filter((token) => token && token !== '|').map((token) => [token]);

const sec = (name, bars, repeat = 1) => ({
  name,
  bars: barsOf(bars),
  ...(repeat > 1 ? { repeat } : {})
});

const makeChart = ({ bpm, note, pattern, rep }) => {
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

export const EXPANSION70_CHARTS = Object.fromEntries(EXPANSION70_DEFS.map((def) => {
  const bpm = def[7];
  const options = def[10];
  return [def[0], makeChart({
    bpm,
    note: NOTES[options.note] || NOTES.STD_POWER,
    pattern: EXPANSION70_PATTERNS[options.pattern],
    rep: options.repeat
  })];
}));
