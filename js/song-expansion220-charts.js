// Full chord charts for the 100 songs in song-expansion220-defs.js.
// Chords only. No sung text or word cues.
// Every chart has 11 sections in song order, like the other full charts.
// All charts are in standard tuning with no capo.

import { EXPANSION220_DEFS, EXPANSION220_PATTERNS } from './song-expansion220-defs.js';

const NOTES = {
  "SAY_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Swiss Appenzell yodel and folk groups often use yodel voices, accordion, violin, bass, dulcimer and guitar; these guitar charts outline the chord movement.",
  "ALB_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Albanian iso-polyphony and folk groups often use voices, clarinet, violin, lute, tambourine, bass and guitar; these guitar charts outline the chord movement.",
  "GTM_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Guatemalan marimba and son guatemalteco groups often use marimba, bass, drums, guiro, trumpet and guitar; these guitar charts outline the chord movement.",
  "KDF_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Kurdish dengbêj and folk groups often use voice, tembur, saz, duduk, kaval, frame drum, bass and guitar; these guitar charts outline the chord movement.",
  "TWH_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Taiwanese Hokkien and Hakka folk groups often use yueqin, erhu, flute, suona, bass, drums and guitar; these guitar charts outline the chord movement."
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

export const EXPANSION220_CHARTS = Object.fromEntries(EXPANSION220_DEFS.map((def) => {
  const bpm = def[7];
  const options = def[10];
  return [def[0], makeChart({
    bpm,
    note: NOTES[options.note],
    pattern: EXPANSION220_PATTERNS[options.pattern],
    rep: options.repeat
  })];
}));
