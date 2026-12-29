// Full chord charts for the 100 songs in song-expansion202-defs.js.
// Chords only. No sung text or word cues.
// Every chart has 11 sections in song order, like the other full charts.

import { EXPANSION202_DEFS, EXPANSION202_PATTERNS } from './song-expansion202-defs.js';

const NOTES = {
  "KWA_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh shapes plus open-chord Easy versions. Kwaito records often use drum machines, synth bass, keyboards, brass stabs and group vocals; these guitar charts outline the chord movement.",
  "SUN_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and minor shapes plus open-chord Easy versions. Sungura bands often use lead guitar, rhythm guitar, bass, drums and group vocals; these guitar charts outline the chord movement.",
  "NAP_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and minor shapes plus open-chord Easy versions. Neapolitan song records often use mandolin, guitar, accordion, strings, flute and voices; these guitar charts outline the chord movement.",
  "TAN_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and minor shapes plus open-chord Easy versions. Tango records often use bandoneon, violin, piano, double bass and voice; these guitar charts outline the chord movement.",
  "CHO_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Choro records often use flute, saxophone, mandolin, cavaquinho, guitar, pandeiro and double bass; these guitar charts outline the chord movement."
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

export const EXPANSION202_CHARTS = Object.fromEntries(EXPANSION202_DEFS.map((def) => {
  const bpm = def[7];
  const options = def[10];
  return [def[0], makeChart({
    bpm,
    note: NOTES[options.note],
    pattern: EXPANSION202_PATTERNS[options.pattern],
    rep: options.repeat
  })];
}));
