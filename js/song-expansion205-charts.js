// Full chord charts for the 100 songs in song-expansion205-defs.js.
// Chords only. No sung text or word cues.
// Every chart has 11 sections in song order, like the other full charts.
// All charts are in standard tuning with no capo.

import { EXPANSION205_DEFS, EXPANSION205_PATTERNS } from './song-expansion205-defs.js';

const NOTES = {
  "ERF_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Estonian runo-song and folk records often use voice, kannel, Hiiu kannel, talharpa, bagpipes, fiddle and accordion; these guitar charts outline the chord movement.",
  "LDF_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Latvian dainas and folk records often use voice, kokle, bagpipes, drums, fiddle and accordion; these guitar charts outline the chord movement.",
  "LSF_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Lithuanian sutartines and folk records often use voice, skudučiai, kanklės, drums, fiddle and accordion; these guitar charts outline the chord movement.",
  "WCF_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Welsh cerdd dant and folk records often use voice, triple harp, penillion singing, fiddle and flute; these guitar charts outline the chord movement.",
  "ISN_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Irish sean-nos and traditional records often use unaccompanied voice, fiddle, flute, tin whistle and harp; these guitar charts outline the chord movement."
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

export const EXPANSION205_CHARTS = Object.fromEntries(EXPANSION205_DEFS.map((def) => {
  const bpm = def[7];
  const options = def[10];
  return [def[0], makeChart({
    bpm,
    note: NOTES[options.note],
    pattern: EXPANSION205_PATTERNS[options.pattern],
    rep: options.repeat
  })];
}));
