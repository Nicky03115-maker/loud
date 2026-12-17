// Full chord charts for the 100 songs in song-expansion21-defs.js.
// Every chart uses standard-tuning shapes so it can be played on an acoustic guitar.
// Original tunings are in the chart note, with standard-tuning chords and no capo.
// Sections are in song order with bar counts and repeat marks, like the other full charts.

import { EXPANSION21_DEFS, EXPANSION21_PATTERNS } from './song-expansion21-defs.js';

const STD_OPEN = 'Standard tuning, no capo. Open chords suit an acoustic guitar.';
const STD_MIX = 'Standard tuning, no capo. Open and barre chords suit an acoustic guitar.';
const STD_POWER = 'Standard tuning, no capo. Power chords keep the heavy sound simple on acoustic guitar.';
const EB_MIX = 'Original uses Eb tuning. This chart is in standard tuning with open and barre chords and no capo.';
const EB_POWER = 'Original uses Eb tuning. This chart is in standard tuning with power chords and no capo.';
const DROP_D_POWER = 'Original uses Drop D tuning. This chart is in standard tuning with power chords and no capo.';
const DROP_CS_POWER = 'Original uses Drop C# tuning. This chart is in standard tuning with power chords and no capo.';
const DROP_C_POWER = 'Original uses Drop C tuning. This chart is in standard tuning with power chords and no capo.';
const DROP_B_POWER = 'Original uses Drop B tuning. This chart is in standard tuning with power chords and no capo.';
const DROP_A_POWER = 'Original uses Drop A tuning. This chart is in standard tuning with power chords and no capo.';
const CS_POWER = 'Original uses C# standard tuning. This chart is in standard tuning with power chords and no capo.';

const NOTES = {
  STD_OPEN, STD_MIX, STD_POWER, EB_MIX, EB_POWER,
  DROP_D_POWER, DROP_CS_POWER, DROP_C_POWER, DROP_B_POWER, DROP_A_POWER, CS_POWER
};

const REP80 = { intro: 1, verse: 3, pre: 2, chorus: 3, bridge: 2, solo: 2, final: 3, outro: 1 };
const REP88 = { intro: 2, verse: 3, pre: 2, chorus: 3, bridge: 2, solo: 2, final: 3, outro: 2 };
const REP_LONG = { intro: 2, verse: 4, pre: 2, chorus: 4, bridge: 4, solo: 4, final: 4, outro: 4 };

const REPS = { REP80, REP88, REP_LONG };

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

export const EXPANSION21_CHARTS = Object.fromEntries(EXPANSION21_DEFS.map((def) => {
  const bpm = def[7];
  const options = def[10];
  return [def[0], makeChart({
    bpm,
    note: NOTES[options.note] || STD_OPEN,
    pattern: EXPANSION21_PATTERNS[options.pattern],
    rep: options.repeat
  })];
}));
