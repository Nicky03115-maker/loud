// Full chord charts for the 100 songs in song-expansion213-defs.js.
// Chords only. No sung text or word cues.
// Every chart has 11 sections in song order, like the other full charts.
// All charts are in standard tuning with no capo.

import { EXPANSION213_DEFS, EXPANSION213_PATTERNS } from './song-expansion213-defs.js';

const NOTES = {
  "PRG_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Swedish progg and psych records often use modal guitar lines, warm organ, loose grooves and shared singing; these guitar charts outline the chord movement.",
  "MVD_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Spanish Movida records often use bright guitars, boxy drum machines, playful synths and urgent dance rhythms; these guitar charts outline the chord movement.",
  "NED_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Dutch Nederbeat records often use bright electric guitars, tight drums, organ fills and harmony vocals; these guitar charts outline the chord movement.",
  "HAM_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Hamburger Schule records often use clean guitars, dry drums, angular bass lines and clever, wordy pop arrangements; these guitar charts outline the chord movement.",
  "CLV_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Cleveland and Akron punk records often use raw guitars, cheap synths, driving bass and stark drumming; these guitar charts outline the chord movement."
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

export const EXPANSION213_CHARTS = Object.fromEntries(EXPANSION213_DEFS.map((def) => {
  const bpm = def[7];
  const options = def[10];
  return [def[0], makeChart({
    bpm,
    note: NOTES[options.note],
    pattern: EXPANSION213_PATTERNS[options.pattern],
    rep: options.repeat
  })];
}));
