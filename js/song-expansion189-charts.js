// Full chord charts for the 100 songs in song-expansion189-defs.js.
// Chords only. No sung text or word cues.
// Every chart has 11 sections in song order, like the other full charts.

import { EXPANSION189_DEFS, EXPANSION189_PATTERNS } from './song-expansion189-defs.js';

const NOTES = {
  "TRO_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Korean trot songs often use a ppongjjak rhythm with accordion, guitar and a steady two-beat pulse.",
  "VBL_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Vietnamese bolero songs use slow, swaying guitar arpeggios and a steady bass pulse.",
  "ARB_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Turkish arabesk songs often use darbuka, strings and a dramatic minor-key melody.",
  "RAI_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Rai and chaabi groups use accordion, mandole, banjo and hand drums; these charts use guitar shapes.",
  "DMB_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Dominican merengue bands use tambora, güira and accordion; bachata bands use requinto guitar and bongo drums."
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

export const EXPANSION189_CHARTS = Object.fromEntries(EXPANSION189_DEFS.map((def) => {
  const bpm = def[7];
  const options = def[10];
  return [def[0], makeChart({
    bpm,
    note: NOTES[options.note] || NOTES.TRO_OPEN,
    pattern: EXPANSION189_PATTERNS[options.pattern],
    rep: options.repeat
  })];
}));
