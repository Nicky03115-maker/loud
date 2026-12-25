// Full chord charts for the 100 songs in song-expansion203-defs.js.
// Chords only. No sung text or word cues.
// Every chart has 11 sections in song order, like the other full charts.
// All charts are in standard tuning with no capo.

import { EXPANSION203_DEFS, EXPANSION203_PATTERNS } from './song-expansion203-defs.js';

const NOTES = {
  "TUV_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Tuvan and Siberian throat-singing records often use khoomei vocals, igil, doshpuluur, byzaanchy, khomuz and frame drums; these guitar charts outline the chord movement.",
  "SAM_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and suspended shapes plus open-chord Easy versions. Sámi joik and Nordic folk records often use joik vocals, frame drums, flute, synth pads, guitar and bass; these guitar charts outline the chord movement.",
  "GEO_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and suspended shapes plus open-chord Easy versions. Georgian polyphonic folk records often use three-part vocal harmony, panduri, chonguri, doli, duduk and bass; these guitar charts outline the chord movement.",
  "CUE_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and suspended shapes plus open-chord Easy versions. Chilean cueca and tonada records often use guitar, harp, accordion, pandero, hand claps and two-part singing; these guitar charts outline the chord movement.",
  "GUA_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and suspended shapes plus open-chord Easy versions. Paraguayan guarania and polka records often use guitar, Paraguayan harp, accordion, violin and two-part vocals; these guitar charts outline the chord movement."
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

export const EXPANSION203_CHARTS = Object.fromEntries(EXPANSION203_DEFS.map((def) => {
  const bpm = def[7];
  const options = def[10];
  return [def[0], makeChart({
    bpm,
    note: NOTES[options.note],
    pattern: EXPANSION203_PATTERNS[options.pattern],
    rep: options.repeat
  })];
}));
