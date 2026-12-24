// Full chord charts for the 100 songs in song-expansion201-defs.js.
// Chords only. No sung text or word cues.
// Every chart has 11 sections in song order, like the other full charts.

import { EXPANSION201_DEFS, EXPANSION201_PATTERNS } from './song-expansion201-defs.js';

const NOTES = {
  "GOG_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Washington, D.C. go-go records often use drum kits, congas, cowbell, synth bass, keyboards, horns and call-and-response vocals; these guitar charts outline the chord movement.",
  "NOL_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. New Orleans brass band and street funk records often use trumpet, trombone, tuba, saxophone, snare drum, bass drum and group vocals; these guitar charts outline the chord movement.",
  "CHI_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and add9 shapes plus open-chord Easy versions. Chicago house records often use drum machines, synth bass, piano or electric piano, string pads and soulful vocals; these guitar charts outline the chord movement.",
  "DET_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and suspended shapes plus open-chord Easy versions. Detroit techno records often use drum machines, synth bass, pads, sequencers and sampled textures; these guitar charts outline the chord movement.",
  "CBR_OPEN": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and suspended shapes plus open-chord Easy versions. Cape Breton fiddle and Atlantic Canadian folk records often use fiddle, piano, guitar, mandolin, whistle, bass and group vocals; these guitar charts outline the chord movement."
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

export const EXPANSION201_CHARTS = Object.fromEntries(EXPANSION201_DEFS.map((def) => {
  const bpm = def[7];
  const options = def[10];
  return [def[0], makeChart({
    bpm,
    note: NOTES[options.note],
    pattern: EXPANSION201_PATTERNS[options.pattern],
    rep: options.repeat
  })];
}));
