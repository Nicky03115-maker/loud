// Full chord charts for the 100 songs in song-expansion200-defs.js.
// Chords only. No sung text or word cues.
// Every chart has 11 sections in song order, like the other full charts.

import { EXPANSION200_DEFS, EXPANSION200_PATTERNS } from './song-expansion200-defs.js';

const NOTES = {
  "JID_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Japanese idol pop records often use bright synths, electric and acoustic guitar, bass, drums, strings and layered group vocals.",
  "MAN_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh chords and barre shapes plus open-chord Easy versions. Mandarin and Taiwan pop records often use acoustic guitar, piano, strings, bass, drums and smooth Mandarin vocals.",
  "NDW_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Neue Deutsche Welle records often use bright electric guitar, synth lines, bass, drums and playful German new wave vocals.",
  "ICE_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and add9 colors plus open-chord Easy versions. Icelandic indie pop and folk records often use acoustic and electric guitar, piano, strings, bass, drums and airy vocals.",
  "SAL_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre and seventh shapes plus open-chord Easy versions. New York salsa and boogaloo records often use piano, horns, bass, timbales, congas, bongos and call-and-response vocals; these guitar charts outline the chord movement."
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

export const EXPANSION200_CHARTS = Object.fromEntries(EXPANSION200_DEFS.map((def) => {
  const bpm = def[7];
  const options = def[10];
  return [def[0], makeChart({
    bpm,
    note: NOTES[options.note],
    pattern: EXPANSION200_PATTERNS[options.pattern],
    rep: options.repeat
  })];
}));
