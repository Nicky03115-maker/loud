// Full chord charts for the 100 songs in song-expansion194-defs.js.
// Chords only. No sung text or word cues.
// Every chart has 11 sections in song order, like the other full charts.

import { EXPANSION194_DEFS, EXPANSION194_PATTERNS } from './song-expansion194-defs.js';

const NOTES = {
  "AMP_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Amapiano records often use piano, log-drum bass, percussion, synths and smooth vocals.",
  "BHG_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Punjabi bhangra and pop records often use dhol drums, tumbi, guitars, keyboards and bright vocals.",
  "KPP_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. K-pop records often use synths, drum machines, bass, guitars and layered vocals.",
  "RGT_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Reggaeton records often use drum machines, dembow beats, synths, bass and Spanish vocals.",
  "GRM_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. UK grime records often use sparse drum beats, sub bass, synths and fast spoken verses."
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

export const EXPANSION194_CHARTS = Object.fromEntries(EXPANSION194_DEFS.map((def) => {
  const bpm = def[7];
  const options = def[10];
  return [def[0], makeChart({
    bpm,
    note: NOTES[options.note] || NOTES.AMP_OPEN,
    pattern: EXPANSION194_PATTERNS[options.pattern],
    rep: options.repeat
  })];
}));
