// Full chord charts for the 24 songs in song-expansion22-defs.js.
// Chords only. No lyrics or words.
// Songs are from The Chamber 106.6 (GTA VI) and Channel X (GTA V).
// Every chart has 11 sections in song order, like the other full charts.

import { EXPANSION22_DEFS, EXPANSION22_PATTERNS } from './song-expansion22-defs.js';

const CH_STD_POWER = 'The Chamber 106.6 (GTA VI). Standard tuning, no capo. Power chords keep the heavy sound simple on acoustic guitar.';
const CH_STD_MIX = 'The Chamber 106.6 (GTA VI). Standard tuning, no capo. Open and barre chords suit an acoustic guitar.';
const CH_EB_POWER = 'The Chamber 106.6 (GTA VI). Original uses Eb tuning. This chart is in standard tuning with power chords and no capo.';
const CH_B_POWER = 'The Chamber 106.6 (GTA VI). Original uses low B tuning. This chart is in standard tuning with power chords and no capo.';
const CX_STD_POWER = 'Channel X (GTA V). Standard tuning, no capo. Power chords keep the punk sound simple on acoustic guitar.';
const CX_STD_MIX = 'Channel X (GTA V). Standard tuning, no capo. Open and barre chords suit an acoustic guitar.';

const NOTES = {
  CH_STD_POWER, CH_STD_MIX, CH_EB_POWER, CH_B_POWER,
  CX_STD_POWER, CX_STD_MIX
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

export const EXPANSION22_CHARTS = Object.fromEntries(EXPANSION22_DEFS.map((def) => {
  const bpm = def[7];
  const options = def[10];
  return [def[0], makeChart({
    bpm,
    note: NOTES[options.note] || CH_STD_POWER,
    pattern: EXPANSION22_PATTERNS[options.pattern],
    rep: options.repeat
  })];
}));
