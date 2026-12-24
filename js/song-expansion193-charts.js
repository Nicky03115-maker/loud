// Full chord charts for the 100 songs in song-expansion193-defs.js.
// Chords only. No sung text or word cues.
// Every chart has 11 sections in song order, like the other full charts.

import { EXPANSION193_DEFS, EXPANSION193_PATTERNS } from './song-expansion193-defs.js';

const NOTES = {
  "MDC_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Madchester and baggy records often use electric guitar, bass, drums, tambourine, keyboards and dance beats.",
  "NSL_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Northern soul records often use electric guitar, bass, drums, horns, piano and soul vocals.",
  "BRS_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Trip-hop and Bristol sound records often use electric guitar, bass, keyboards, samples, turntables and drums.",
  "ACJ_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Acid jazz and rare groove records often use electric guitar, bass, drums, horns, organ and keyboards.",
  "ITD_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Italo disco and Euro disco records often use synthesizers, drum machines, bass, electric guitar and bright vocals."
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

export const EXPANSION193_CHARTS = Object.fromEntries(EXPANSION193_DEFS.map((def) => {
  const bpm = def[7];
  const options = def[10];
  return [def[0], makeChart({
    bpm,
    note: NOTES[options.note] || NOTES.MDC_OPEN,
    pattern: EXPANSION193_PATTERNS[options.pattern],
    rep: options.repeat
  })];
}));
