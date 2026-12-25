// Full chord charts for the 100 songs in song-expansion204-defs.js.
// Chords only. No sung text or word cues.
// Every chart has 11 sections in song order, like the other full charts.
// All charts are in standard tuning with no capo.

import { EXPANSION204_DEFS, EXPANSION204_PATTERNS } from './song-expansion204-defs.js';

const NOTES = {
  "BPL_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Puerto Rican bomba and plena records often use barriles de bomba, panderetas, requinto, cuatro, trumpet, saxophone and call-and-response vocals; these guitar charts outline the chord movement.",
  "FSL_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Turkish fasil and Ottoman classical records often use tanbur, ney, ud, kemençe, kanun, kudüm and voice; these guitar charts outline the chord movement.",
  "PSM_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Korean pansori and minyo records often use voice, buk drum, gayageum, geomungo, daegeum and piri; these guitar charts outline the chord movement.",
  "BLG_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Bulgarian folk and women's choir records often use voices, gaida, kaval, gadulka, tambura and tapan; these guitar charts outline the chord movement.",
  "JGS_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Javanese gamelan and Sundanese kacapi records often use metallophones, gongs, kendang, rebab, suling and kacapi; these guitar charts outline the chord movement."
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
  const repeats = REPS[rep] || REP88;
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

export const EXPANSION204_CHARTS = Object.fromEntries(EXPANSION204_DEFS.map((def) => {
  const bpm = def[7];
  const options = def[10];
  return [def[0], makeChart({
    bpm,
    note: NOTES[options.note],
    pattern: EXPANSION204_PATTERNS[options.pattern],
    rep: options.repeat
  })];
}));
