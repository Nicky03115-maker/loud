// Full chord charts for the 100 songs in song-expansion212-defs.js.
// Chords only. No sung text or word cues.
// Every chart has 11 sections in song order, like the other full charts.
// All charts are in standard tuning with no capo.

import { EXPANSION212_DEFS, EXPANSION212_PATTERNS } from './song-expansion212-defs.js';

const NOTES = {
  "MOT_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Motown and Detroit soul records often use bright guitars, tambourine backbeats, piano pushes and layered vocal harmony; these guitar charts outline the chord movement.",
  "MPS_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Memphis soul and Stax records often use warm organ, horn punches, dry drums and gritty guitar grooves; these guitar charts outline the chord movement.",
  "GFU_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. G-funk and West Coast rap records often use sliding synth leads, deep bass, slow grooves and crisp drum machine clicks; these guitar charts outline the chord movement.",
  "ISC_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Isicathamiya and mbube groups often use deep bass voices, close vocal harmony, gentle swaying pulse and shared leads; these guitar charts outline the chord movement.",
  "CKB_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Carnatic kirtans and bhajans often use bright veena lines, hand drums, call-and-response refrains and ringing melodies; these guitar charts outline the chord movement."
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

export const EXPANSION212_CHARTS = Object.fromEntries(EXPANSION212_DEFS.map((def) => {
  const bpm = def[7];
  const options = def[10];
  return [def[0], makeChart({
    bpm,
    note: NOTES[options.note],
    pattern: EXPANSION212_PATTERNS[options.pattern],
    rep: options.repeat
  })];
}));
