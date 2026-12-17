// Full chord charts for the 88 songs in song-expansion5-defs.js.
// Every chart uses standard-tuning shapes so it can be played on an acoustic guitar.
// Original lower tunings and capo notes are in each chart note, with standard-tuning chords and no capo.
// Sections are in song order with bar counts and repeat marks, like the other full charts.

const STD = 'Standard tuning, no capo.';
const STD_OPEN = 'Standard tuning, no capo. Open chords suit an acoustic guitar.';
const STD_POWER = 'Standard tuning, no capo. Power chords keep the heavy sound simple on acoustic guitar.';
const EB_OPEN = 'Original uses Eb tuning. This chart is in standard tuning with open chords and no capo.';
const EB_POWER = 'Original uses Eb tuning. This chart is in standard tuning with power chords and no capo.';
const DROP_D_POWER = 'Original uses Drop D tuning. This chart is in standard tuning with power chords and no capo.';
const DROP_D_OPEN = 'Original uses Drop D tuning. This chart is in standard tuning with open chords and no capo.';
const DROP_C_POWER = 'Original uses Drop C tuning. This chart is in standard tuning with power chords and no capo.';
const DROP_B_POWER = 'Original uses Drop B tuning. This chart is in standard tuning with power chords and no capo.';
const LOW_POWER = 'Original uses a low tuning. This chart is in standard tuning with power chords and no capo.';
const LOW_STD = 'Original uses a low tuning. This chart is in standard tuning with easy standard shapes and no capo.';

const REP_SHORT = { intro: 1, verse: 2, pre: 1, chorus: 2, bridge: 1, solo: 1, final: 2, outro: 1 };
const REP80 = { intro: 1, verse: 3, pre: 2, chorus: 3, bridge: 2, solo: 2, final: 3, outro: 1 };
const REP88 = { intro: 2, verse: 3, pre: 2, chorus: 3, bridge: 2, solo: 2, final: 3, outro: 2 };
const REP89 = { intro: 1, verse: 3, pre: 2, chorus: 2, bridge: 2, solo: 2, final: 2, outro: 2 };
const REP_LONG = { intro: 2, verse: 4, pre: 2, chorus: 4, bridge: 4, solo: 4, final: 4, outro: 4 };
const REP_EXT = { intro: 2, verse: 4, pre: 2, chorus: 4, bridge: 4, solo: 6, final: 4, outro: 4 };
const REP_EPIC = { intro: 4, verse: 6, pre: 3, chorus: 6, bridge: 4, solo: 6, final: 6, outro: 4 };
const REP_HUGE = { intro: 4, verse: 8, pre: 4, chorus: 8, bridge: 4, solo: 8, final: 8, outro: 4 };

const barsOf = (text) => String(text).trim().split(/\s+/).filter((token) => token && token !== '|').map((token) => [token]);

const sec = (name, bars, repeat = 1) => ({
  name,
  bars: barsOf(bars),
  ...(repeat > 1 ? { repeat } : {})
});

const makeChart = ({ bpm, note, intro, verse, pre, chorus, bridge, solo, outro, rep = {} }) => {
  const repeats = {
    intro: rep.intro || 2,
    verse: rep.verse || 4,
    pre: rep.pre || 2,
    chorus: rep.chorus || 4,
    bridge: rep.bridge || 2,
    solo: rep.solo || 2,
    final: rep.final || 4,
    outro: rep.outro || 2
  };
  const sections = [
    sec('Intro', intro, repeats.intro),
    sec('Verse 1', verse, repeats.verse),
    sec('Pre-Chorus 1', pre, repeats.pre),
    sec('Chorus 1', chorus, repeats.chorus),
    sec('Verse 2', verse, repeats.verse),
    sec('Pre-Chorus 2', pre, repeats.pre),
    sec('Chorus 2', chorus, repeats.chorus),
    sec('Bridge', bridge, repeats.bridge),
    sec('Solo', solo, repeats.solo),
    sec('Chorus 3', chorus, repeats.final),
    sec('Outro', outro, repeats.outro)
  ];
  return { bpm, ...(note ? { note } : {}), sections };
};

const C = (bpm, note, s) => makeChart({
  bpm,
  note,
  intro: s.i,
  verse: s.v,
  pre: s.p,
  chorus: s.c,
  bridge: s.b,
  solo: s.so,
  outro: s.o,
  ...(s.r ? { rep: s.r } : {})
});

export const EXPANSION5_CHARTS = {
  // Slipknot
  'everything-ends': C(140, DROP_B_POWER, {
    i: 'E5 E5 D5 D5', v: 'E5 E5 D5 E5', p: 'C5 D5 E5 E5', c: 'E5 G5 D5 A5', b: 'F5 E5 D5 E5', so: 'E5 E5 D5 G5', o: 'E5 E5 D5 D5'
  }),
  metabolic: C(150, DROP_B_POWER, {
    i: 'E5 F5 E5 F5', v: 'E5 E5 G5 F5', p: 'C5 D5 E5 F5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 F5 E5 G5', o: 'E5 E5 F5 E5'
  }),
  'skin-ticket': C(80, DROP_B_POWER, {
    i: 'E5 E5 E5 E5', v: 'E5 G5 E5 G5', p: 'E5 F5 E5 D5', c: 'E5 G5 A5 G5', b: 'C5 D5 E5 E5', so: 'E5 G5 F5 E5', o: 'E5 E5 E5 E5', r: REP80
  }),
  'new-abortion': C(160, DROP_B_POWER, {
    i: 'E5 E5 F5 F5', v: 'E5 F5 G5 F5', p: 'E5 D5 E5 F5', c: 'E5 G5 A5 B5', b: 'F5 E5 D5 E5', so: 'E5 F5 E5 G5', o: 'E5 E5 F5 E5'
  }),
  'wherein-lies-continue': C(130, DROP_B_POWER, {
    i: 'B5 B5 D5 D5', v: 'B5 D5 E5 D5', p: 'G5 A5 B5 B5', c: 'B5 D5 E5 F#5', b: 'D5 E5 D5 B5', so: 'B5 B5 D5 D5', o: 'B5 D5 B5 B5'
  }),
  'the-negative-one': C(150, LOW_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 F5 G5 F5', p: 'F5 G5 A5 A5', c: 'D5 F5 G5 A5', b: 'Bb5 A5 G5 F5', so: 'D5 D5 F5 G5', o: 'D5 D5 D5 D5'
  }),
  'critical-darling': C(135, DROP_B_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 G5 A5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 B5 A5', b: 'F5 E5 D5 E5', so: 'E5 G5 E5 G5', o: 'E5 E5 E5 E5'
  }),
  'birth-of-the-cruel': C(130, LOW_POWER, {
    i: 'E5 E5 F5 E5', v: 'E5 G5 F5 E5', p: 'C5 D5 E5 E5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 F5 E5 G5', o: 'E5 E5 E5 E5'
  }),
  'the-dying-song': C(140, LOW_POWER, {
    i: 'E5 E5 G5 A5', v: 'E5 G5 A5 E5', p: 'A5 G5 E5 F5', c: 'E5 G5 A5 B5', b: 'C5 D5 E5 G5', so: 'E5 G5 A5 E5', o: 'E5 G5 E5 E5'
  }),
  scissors: C(85, DROP_B_POWER, {
    i: 'E5 E5 D5 D5', v: 'E5 E5 D5 D5', p: 'E5 F5 E5 D5', c: 'E5 G5 F5 E5', b: 'D5 E5 D5 E5', so: 'E5 E5 D5 D5', o: 'E5 E5 E5 E5', r: REP80
  }),
  'get-this': C(145, DROP_B_POWER, {
    i: 'B5 B5 C5 B5', v: 'B5 B5 D5 B5', p: 'C5 D5 B5 B5', c: 'B5 D5 E5 F#5', b: 'G5 F#5 E5 D5', so: 'B5 C5 B5 D5', o: 'B5 B5 B5 B5'
  }),
  'a-liars-funeral': C(120, LOW_POWER, {
    i: 'E5 E5 E5 E5', v: 'E5 F5 E5 E5', p: 'E5 F5 G5 F5', c: 'E5 G5 A5 B5', b: 'D5 C5 B5 A5', so: 'E5 F5 E5 G5', o: 'E5 E5 E5 E5', r: REP_EPIC
  }),

  // Metallica
  'spit-out-the-bone': C(190, STD_POWER, {
    i: 'E5 E5 F5 E5', v: 'E5 F5 G5 E5', p: 'E5 G5 F5 E5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 E5', so: 'E5 F5 G5 A5', o: 'E5 E5 E5 E5', r: REP_HUGE
  }),
  'bleeding-me': C(72, EB_OPEN, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em C G D', o: 'Em C D Em', r: REP80
  }),

  // Rage Against The Machine
  'settle-for-nothing': C(140, DROP_D_POWER, {
    i: 'D5 D5 D5 C5', v: 'D5 C5 F5 G5', p: 'D5 F5 G5 A5', c: 'D5 C5 G5 D5', b: 'F5 G5 D5 C5', so: 'D5 D5 C5 D5', o: 'D5 D5 D5 D5', r: REP88
  }),
  snakecharmer: C(108, LOW_POWER, {
    i: 'E5 E5 E5 G5', v: 'E5 G5 A5 G5', p: 'E5 F5 E5 G5', c: 'E5 A5 G5 E5', b: 'C5 D5 E5 E5', so: 'E5 G5 A5 G5', o: 'E5 E5 E5 E5', r: REP80
  }),

  // Pantera
  'a-new-level': C(105, LOW_POWER, {
    i: 'D5 D5 F5 F5', v: 'D5 F5 G5 F5', p: 'F5 G5 A5 A5', c: 'D5 F5 G5 A5', b: 'Bb5 A5 G5 F5', so: 'D5 D5 F5 G5', o: 'D5 F5 D5 D5', r: REP80
  }),
  'the-great-southern-trendkill': C(145, DROP_D_POWER, {
    i: 'E5 E5 E5 E5', v: 'E5 E5 F5 E5', p: 'E5 F5 G5 E5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 E5', so: 'E5 E5 F5 G5', o: 'E5 E5 E5 E5', r: REP_LONG
  }),

  // Tool
  jambi: C(105, DROP_D_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 F5 G5 F5', p: 'F5 G5 A5 A5', c: 'D5 F5 G5 A5', b: 'Bb5 A5 G5 F5', so: 'D5 F5 G5 A5', o: 'D5 D5 D5 D5', r: REP_EXT
  }),
  parabola: C(130, DROP_B_POWER, {
    i: 'B5 B5 D5 B5', v: 'B5 D5 E5 D5', p: 'G5 A5 B5 B5', c: 'B5 D5 E5 F#5', b: 'D5 E5 D5 B5', so: 'B5 B5 D5 B5', o: 'B5 B5 B5 B5', r: REP_EXT
  }),

  // Deftones
  hexagram: C(140, LOW_POWER, {
    i: 'F5 F5 F5 F5', v: 'F5 F5 Eb5 F5', p: 'F5 Eb5 Db5 Eb5', c: 'F5 Ab5 Bb5 F5', b: 'Db5 Eb5 F5 F5', so: 'F5 F5 Eb5 F5', o: 'F5 F5 F5 F5'
  }),
  ohms: C(130, LOW_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 F5 G5 F5', p: 'F5 G5 A5 A5', c: 'D5 F5 G5 A5', b: 'Bb5 A5 G5 F5', so: 'D5 F5 G5 F5', o: 'D5 D5 D5 D5'
  }),

  // Korn
  adidas: C(115, LOW_POWER, {
    i: 'C5 C5 Eb5 C5', v: 'C5 Eb5 F5 Eb5', p: 'Ab5 Bb5 C5 C5', c: 'C5 Eb5 F5 G5', b: 'F5 Eb5 C5 Bb5', so: 'C5 C5 Eb5 C5', o: 'C5 C5 C5 C5', r: REP_SHORT
  }),
  'coming-undone': C(125, LOW_POWER, {
    i: 'C5 C5 Eb5 C5', v: 'C5 Eb5 F5 G5', p: 'Ab5 Bb5 C5 Eb5', c: 'C5 F5 Eb5 G5', b: 'F5 Eb5 C5 Bb5', so: 'C5 C5 Eb5 F5', o: 'C5 Eb5 C5 C5', r: REP80
  }),

  // System Of A Down
  'suite-pee': C(125, LOW_POWER, {
    i: 'C5 C5 Eb5 C5', v: 'C5 Eb5 F5 G5', p: 'C5 Bb5 Ab5 G5', c: 'C5 Eb5 F5 G5', b: 'F5 Eb5 C5 Bb5', so: 'C5 C5 Eb5 C5', o: 'C5 C5 C5 C5', r: REP80
  }),
  'question-soad': C(105, LOW_POWER, {
    i: 'C5 C5 Ab5 Bb5', v: 'C5 Eb5 F5 C5', p: 'Ab5 Bb5 C5 C5', c: 'C5 Eb5 F5 G5', b: 'Bb5 Ab5 G5 F5', so: 'C5 Eb5 F5 C5', o: 'C5 C5 C5 C5', r: REP80
  }),

  // Alice In Chains
  'dam-that-river': C(150, EB_POWER, {
    i: 'E5 E5 D5 E5', v: 'E5 G5 A5 E5', p: 'E5 G5 A5 B5', c: 'E5 A5 B5 E5', b: 'D5 E5 G5 A5', so: 'E5 E5 D5 E5', o: 'E5 E5 E5 E5'
  }),
  'rain-when-i-die': C(68, LOW_STD, {
    i: 'Bm G D A', v: 'Bm G D A', p: 'Em G D A', c: 'Bm G D A', b: 'Em C G D', so: 'Bm G D A', o: 'Bm G D A', r: REP80
  }),

  // Soundgarden
  'loud-love': C(130, STD_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 G5 A5 E5', p: 'E5 G5 A5 B5', c: 'E5 G5 A5 E5', b: 'D5 E5 G5 A5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5'
  }),
  'like-suicide': C(90, LOW_STD, {
    i: 'Dm Bb F C', v: 'Dm Bb F C', p: 'F C Dm Bb', c: 'Dm Bb F C', b: 'Bb C Dm Dm', so: 'Dm Bb F C', o: 'Dm Bb F C', r: REP80
  }),

  // Stone Sour
  'say-youll-haunt-me': C(130, STD_OPEN, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am Em C D', c: 'Em C G D', b: 'Am C G D', so: 'Em C G D', o: 'Em C G D'
  }),
  'song-3': C(148, STD_OPEN, {
    i: 'Am F C G', v: 'Am F C G', p: 'Dm Am F G', c: 'C G Am F', b: 'Am F C G', so: 'Am F C G', o: 'Am F C G', r: REP_LONG
  }),

  // Papa Roach
  'broken-home': C(105, DROP_D_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 F5 G5 F5', p: 'F5 G5 A5 A5', c: 'D5 F5 G5 A5', b: 'Bb5 A5 G5 F5', so: 'D5 D5 F5 G5', o: 'D5 D5 D5 D5', r: REP80
  }),
  'getting-away-with-murder': C(140, LOW_POWER, {
    i: 'E5 E5 E5 D5', v: 'E5 G5 A5 E5', p: 'E5 G5 A5 B5', c: 'E5 A5 G5 E5', b: 'D5 E5 G5 A5', so: 'E5 E5 D5 E5', o: 'E5 E5 E5 E5'
  }),

  // Rob Zombie
  superbeast: C(125, LOW_POWER, {
    i: 'C5 C5 Eb5 C5', v: 'C5 Eb5 F5 C5', p: 'Ab5 Bb5 C5 Eb5', c: 'C5 F5 Eb5 G5', b: 'F5 Eb5 C5 Bb5', so: 'C5 C5 Eb5 F5', o: 'C5 C5 Bb5 C5'
  }),
  'living-dead-girl': C(130, LOW_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 G5 A5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 E5 G5 A5', o: 'E5 E5 E5 E5'
  }),

  // Ghost
  cirice: C(82, STD_OPEN, {
    i: 'Em D C B7', v: 'Em D C B7', p: 'C D Em Em', c: 'Em D C B7', b: 'Am Em C D', so: 'Em D C D', o: 'Em D Em Em'
  }),
  'mary-on-a-cross': C(130, STD_OPEN, {
    i: 'C G Am F', v: 'C G Am F', p: 'Dm Am F G', c: 'C G Am F', b: 'F C G Am', so: 'C G Am F', o: 'C G Am F'
  }),

  // Sleep Token
  alkaline: C(100, LOW_STD, {
    i: 'Bm G D A', v: 'Bm G D A', p: 'Em G D A', c: 'Bm G D A', b: 'Em C G D', so: 'Bm G D A', o: 'Bm G D A', r: REP80
  }),
  'the-offering': C(105, LOW_STD, {
    i: 'Am F C G', v: 'Am F C G', p: 'Dm Am F G', c: 'F C G Am', b: 'Am F C G', so: 'Am F C G', o: 'Am F Am Am'
  }),

  // Rise Against
  'swing-life-away': C(90, STD_OPEN, {
    i: 'D A G D', v: 'D A G D', p: 'Bm G D A', c: 'D A G D', b: 'Bm G D A', so: 'D A G D', o: 'D A G D', r: REP_SHORT
  }),
  'ready-to-fall': C(160, STD_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 G5 D5 A5', p: 'E5 G5 D5 A5', c: 'E5 G5 D5 A5', b: 'C5 D5 E5 G5', so: 'E5 G5 D5 A5', o: 'E5 E5 E5 E5', r: REP_EXT
  }),

  // Sum 41
  'the-hell-song': C(175, STD_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 F5 G5 F5', p: 'F5 G5 A5 A5', c: 'D5 F5 G5 A5', b: 'Bb5 A5 G5 F5', so: 'D5 D5 F5 G5', o: 'D5 D5 D5 D5', r: REP_EXT
  }),
  pieces: C(165, STD_OPEN, {
    i: 'G D Em C', v: 'G D Em C', p: 'C D Em Em', c: 'G D Em C', b: 'Am C G D', so: 'G D Em C', o: 'G D G G'
  }),

  // My Chemical Romance
  'im-not-okay-i-promise': C(170, STD_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 F5 G5 F5', p: 'F5 G5 A5 A5', c: 'D5 F5 G5 A5', b: 'Bb5 A5 G5 F5', so: 'D5 D5 F5 G5', o: 'D5 D5 D5 D5'
  }),
  helena: C(170, STD_OPEN, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am Em C D', c: 'Em C G D', b: 'Am C G D', so: 'Em C G D', o: 'Em C G D'
  }),

  // Evanescence
  'going-under': C(125, DROP_D_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 F5 G5 F5', p: 'Bb5 C5 D5 D5', c: 'D5 F5 G5 A5', b: 'F5 G5 A5 A5', so: 'D5 F5 G5 D5', o: 'D5 D5 D5 D5'
  }),
  'call-me-when-youre-sober': C(100, STD_OPEN, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em C G D', o: 'Em C G D', r: REP80
  }),

  // Halestorm
  'i-get-off': C(105, DROP_D_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 F5 G5 F5', p: 'F5 G5 A5 A5', c: 'D5 F5 G5 A5', b: 'Bb5 A5 G5 F5', so: 'D5 F5 G5 F5', o: 'D5 D5 D5 D5', r: REP80
  }),
  'heres-to-us': C(75, STD_OPEN, {
    i: 'G D Em C', v: 'G D Em C', p: 'C D Em Em', c: 'G D Em C', b: 'Am C G D', so: 'G D Em C', o: 'G D G G', r: REP_SHORT
  }),

  // Bring Me The Horizon
  throne: C(135, LOW_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 F5 G5 F5', p: 'Bb5 C5 D5 D5', c: 'D5 F5 G5 A5', b: 'F5 G5 A5 A5', so: 'D5 F5 G5 D5', o: 'D5 D5 D5 D5'
  }),
  drown: C(145, LOW_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 G5 A5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 B5 A5', b: 'F5 E5 D5 E5', so: 'E5 G5 E5 G5', o: 'E5 E5 E5 E5', r: REP_LONG
  }),

  // Pink Floyd
  'wish-you-were-here': C(62, STD_OPEN, {
    i: 'Em7 G Em7 G', v: 'Em7 G Em7 G', p: 'C D Am G', c: 'C D Am G', b: 'Em7 G C D', so: 'C D Am G', o: 'Em7 G Em7 G', r: REP89
  }),
  'comfortably-numb': C(63, STD_OPEN, {
    i: 'Bm A G Em', v: 'Bm A G Em', p: 'Bm A G Em', c: 'D A E A', b: 'Em Bm C G', so: 'Bm A G Em', o: 'Bm A G Em', r: REP89
  }),

  // Queen
  'crazy-little-thing-called-love': C(165, STD_OPEN, {
    i: 'D G C G', v: 'D G C G', p: 'D G C G', c: 'D G C G', b: 'Bb C D D', so: 'D G C G', o: 'D G D D'
  }),
  'under-pressure': C(114, STD_OPEN, {
    i: 'D A G A', v: 'D A G A', p: 'Bm A G A', c: 'D A G A', b: 'D A Bm G', so: 'D A G A', o: 'D A G A'
  }),

  // Guns N' Roses
  patience: C(60, STD_OPEN, {
    i: 'G C D G', v: 'G C D G', p: 'G C D G', c: 'G C D G', b: 'Em C D G', so: 'G C D G', o: 'G C D G', r: REP89
  }),
  'knockin-on-heavens-door': C(70, STD_OPEN, {
    i: 'G D Am G', v: 'G D Am G', p: 'G D Am G', c: 'G D C G', b: 'G D Am G', so: 'G D C G', o: 'G D Am G', r: REP80
  }),

  // Led Zeppelin
  'rock-and-roll': C(165, STD_OPEN, {
    i: 'A A D A', v: 'A A D A', p: 'D A E A', c: 'A D E A', b: 'D A E A', so: 'A A D A', o: 'A D A A'
  }),
  'immigrant-song': C(115, STD_POWER, {
    i: 'F#5 F#5 F#5 E5', v: 'F#5 F#5 A5 E5', p: 'F#5 A5 B5 E5', c: 'F#5 E5 F#5 A5', b: 'A5 B5 F#5 F#5', so: 'F#5 F#5 F#5 E5', o: 'F#5 F#5 F#5 F#5', r: REP_SHORT
  }),

  // Black Sabbath
  'heaven-and-hell': C(120, STD_POWER, {
    i: 'E5 E5 G5 D5', v: 'E5 E5 G5 D5', p: 'E5 G5 A5 E5', c: 'E5 G5 D5 A5', b: 'G5 D5 E5 E5', so: 'E5 G5 A5 E5', o: 'E5 E5 E5 E5', r: REP_EPIC
  }),
  'children-of-the-grave': C(135, STD_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 E5 G5 A5', p: 'E5 G5 A5 B5', c: 'E5 G5 A5 E5', b: 'D5 E5 G5 A5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5', r: REP_EXT
  }),

  // Ozzy Osbourne
  'mama-im-coming-home': C(75, STD_OPEN, {
    i: 'G D Em C', v: 'G D Em C', p: 'C D G Em', c: 'G D Em C', b: 'Am C G D', so: 'G D Em C', o: 'G D G G', r: REP89
  }),
  'shot-in-the-dark': C(128, STD_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 G5 A5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 G5 A5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5'
  }),

  // Judas Priest
  painkiller: C(190, STD_POWER, {
    i: 'E5 E5 F5 E5', v: 'E5 F5 E5 F5', p: 'E5 F5 G5 E5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 E5 F5 G5', o: 'E5 E5 E5 E5', r: REP_HUGE
  }),
  'youve-got-another-thing-comin': C(140, STD_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 G5 A5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 G5 A5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5'
  }),

  // Iron Maiden
  'fear-of-the-dark': C(120, STD_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 G5 A5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 G5 A5 E5', o: 'E5 E5 E5 E5', r: REP_EPIC
  }),
  'wasted-years': C(155, STD_OPEN, {
    i: 'Em C G D', v: 'Em C G D', p: 'D C G D', c: 'G D Em C', b: 'Em C G D', so: 'Em C G D', o: 'Em C G D', r: REP_EPIC
  }),

  // Green Day
  'geek-stink-breath': C(170, STD_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 G5 A5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 G5 A5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5', r: REP88
  }),
  'bang-bang': C(160, STD_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 F5 G5 F5', p: 'Bb5 C5 D5 D5', c: 'D5 F5 G5 A5', b: 'F5 G5 A5 A5', so: 'D5 F5 G5 D5', o: 'D5 D5 D5 D5'
  }),

  // blink-182
  josie: C(185, STD_OPEN, {
    i: 'D A G A', v: 'D A G A', p: 'Bm G D A', c: 'D A G A', b: 'Bm G D A', so: 'D A G A', o: 'D A D D'
  }),
  'first-date': C(160, STD_OPEN, {
    i: 'D A G A', v: 'D A G A', p: 'Bm G D A', c: 'D A G A', b: 'Bm G D A', so: 'D A G A', o: 'D A D A'
  }),

  // Foo Fighters
  'ill-stick-around': C(140, STD_POWER, {
    i: 'G5 G5 A5 G5', v: 'G5 A5 B5 A5', p: 'C5 D5 G5 G5', c: 'G5 A5 B5 D5', b: 'A5 G5 C5 D5', so: 'G5 G5 A5 G5', o: 'G5 G5 G5 G5'
  }),
  rope: C(135, STD_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 F5 G5 F5', p: 'Bb5 C5 D5 D5', c: 'D5 F5 G5 A5', b: 'F5 G5 A5 A5', so: 'D5 F5 G5 D5', o: 'D5 D5 D5 D5'
  }),

  // Pearl Jam
  go: C(180, STD_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 G5 A5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 G5 A5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5'
  }),
  wishlist: C(130, STD_OPEN, {
    i: 'G C D G', v: 'G C D G', p: 'Em C G D', c: 'G C D G', b: 'Em C G D', so: 'G C D G', o: 'G C D G'
  }),

  // Nirvana
  'territorial-pissings': C(160, DROP_D_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 F5 G5 F5', p: 'Bb5 C5 D5 D5', c: 'D5 F5 G5 A5', b: 'F5 G5 A5 A5', so: 'D5 F5 G5 D5', o: 'D5 D5 D5 D5', r: REP_SHORT
  }),
  'scentless-apprentice': C(130, LOW_POWER, {
    i: 'C5 C5 Eb5 C5', v: 'C5 Eb5 F5 G5', p: 'Ab5 Bb5 C5 Eb5', c: 'C5 F5 Eb5 G5', b: 'F5 Eb5 C5 Bb5', so: 'C5 C5 Eb5 F5', o: 'C5 Eb5 C5 C5'
  }),

  // Weezer
  'my-name-is-jonas': C(150, STD_OPEN, {
    i: 'G D Em C', v: 'G D Em C', p: 'C D Em G', c: 'G D Em C', b: 'Em C G D', so: 'G D Em C', o: 'G D G G'
  }),
  'hash-pipe': C(150, STD_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 G5 A5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 G5 A5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5'
  }),

  // The Offspring
  'gotta-get-away': C(160, STD_OPEN, {
    i: 'D A G A', v: 'D A G A', p: 'G A D D', c: 'D A G A', b: 'G A D D', so: 'D A G A', o: 'D A D D'
  }),
  hammerhead: C(180, STD_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 G5 A5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 G5 A5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5', r: REP_EXT
  }),

  // Eagles
  'hotel-california': C(75, STD_OPEN, {
    i: 'Bm F# A E', v: 'Bm F# A E', p: 'G D Em F#', c: 'G D F# Bm', b: 'Bm F# A E', so: 'G D Em F#', o: 'Bm F# A E'
  }),
  'take-it-easy': C(140, STD_OPEN, {
    i: 'G D C G', v: 'G D C G', p: 'G Em C D', c: 'G D C G', b: 'Em C G D', so: 'G D C G', o: 'G D G G'
  }),

  // Lynyrd Skynyrd
  'simple-man': C(105, STD_OPEN, {
    i: 'C G Am Am', v: 'C G Am Am', p: 'C G Am Am', c: 'C G Am Am', b: 'C G D D', so: 'C G Am Am', o: 'C G Am G', r: REP_LONG
  }),
  'tuesdays-gone': C(80, STD_OPEN, {
    i: 'G D Em C', v: 'G D Em C', p: 'C G D Em', c: 'G D Em C', b: 'Am C G D', so: 'G D Em C', o: 'G D G G', r: REP_LONG
  }),

  // The Beatles
  'let-it-be': C(75, STD_OPEN, {
    i: 'C G Am F', v: 'C G Am F', p: 'C F C G', c: 'C G Am F', b: 'Am G F C', so: 'C G Am F', o: 'C G F C', r: REP_SHORT
  }),
  'here-comes-the-sun': C(110, STD_OPEN, {
    i: 'D G A D', v: 'D G A D', p: 'Bm G D A', c: 'D G A D', b: 'Bm G A D', so: 'D G A D', o: 'D G D D', r: REP80
  })
};
