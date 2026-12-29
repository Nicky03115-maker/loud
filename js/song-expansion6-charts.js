// Full chord charts for the 78 songs in song-expansion6-defs.js.
// Every chart uses standard-tuning shapes so it can be played on an acoustic guitar.
// Original lower tunings and capo notes are in each chart note, with standard-tuning chords and no capo.
// Sections are in song order with bar counts and repeat marks, like the other full charts.

const STD_OPEN = 'Standard tuning, no capo. Open chords suit an acoustic guitar.';
const STD_POWER = 'Standard tuning, no capo. Power chords keep the heavy sound simple on acoustic guitar.';
const STD_MIX = 'Standard tuning, no capo. Open and barre chords suit an acoustic guitar.';
const EB_OPEN = 'Original uses Eb tuning. This chart is in standard tuning with open chords and no capo.';
const EB_POWER = 'Original uses Eb tuning. This chart is in standard tuning with power chords and no capo.';
const DROP_D_POWER = 'Original uses Drop D tuning. This chart is in standard tuning with power chords and no capo.';
const DROP_B_POWER = 'Original uses Drop B tuning. This chart is in standard tuning with power chords and no capo.';
const LOW_POWER = 'Original uses a low tuning. This chart is in standard tuning with power chords and no capo.';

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

export const EXPANSION6_CHARTS = {
  // Slipknot
  eeyore: C(135, LOW_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 E5 G5 E5', p: 'C5 D5 E5 E5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5'
  }),
  'butchers-hook': C(135, LOW_POWER, {
    i: 'E5 E5 E5 F5', v: 'E5 E5 F5 E5', p: 'C5 D5 E5 F5', c: 'E5 G5 A5 B5', b: 'F5 E5 D5 E5', so: 'E5 E5 F5 G5', o: 'E5 E5 E5 E5'
  }),
  'all-hope-is-gone': C(140, DROP_B_POWER, {
    i: 'B5 B5 D5 D5', v: 'B5 B5 D5 D5', p: 'G5 A5 B5 B5', c: 'B5 D5 E5 F#5', b: 'D5 E5 B5 B5', so: 'B5 B5 D5 D5', o: 'B5 D5 B5 B5', r: REP_LONG
  }),
  'child-of-burning-time': C(125, DROP_B_POWER, {
    i: 'E5 E5 E5 E5', v: 'E5 F5 E5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 F5 E5 E5', so: 'E5 F5 E5 G5', o: 'E5 E5 E5 E5', r: REP_LONG
  }),
  aov: C(150, DROP_B_POWER, {
    i: 'B5 B5 D5 B5', v: 'B5 B5 D5 B5', p: 'G5 A5 B5 B5', c: 'B5 D5 E5 F#5', b: 'D5 E5 B5 B5', so: 'B5 B5 D5 D5', o: 'B5 B5 B5 B5', r: REP_EPIC
  }),
  nomadic: C(120, LOW_POWER, {
    i: 'D5 F5 D5 D5', v: 'D5 F5 D5 D5', p: 'Bb5 C5 D5 D5', c: 'D5 F5 G5 A5', b: 'Bb5 C5 D5 D5', so: 'D5 F5 D5 D5', o: 'D5 D5 D5 D5'
  }),
  'red-flag': C(145, DROP_B_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 E5 G5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'F5 E5 D5 E5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5', r: REP_LONG
  }),
  'hive-mind': C(150, DROP_B_POWER, {
    i: 'B5 B5 C5 B5', v: 'B5 B5 C5 B5', p: 'G5 A5 B5 B5', c: 'B5 D5 E5 F#5', b: 'D5 C5 B5 B5', so: 'B5 B5 C5 D5', o: 'B5 B5 B5 B5', r: REP_EPIC
  }),
  warranty: C(130, LOW_POWER, {
    i: 'E5 G5 E5 E5', v: 'E5 G5 E5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'F5 E5 D5 E5', so: 'E5 G5 E5 G5', o: 'E5 E5 E5 E5'
  }),
  'de-sade': C(150, LOW_POWER, {
    i: 'E5 E5 E5 F5', v: 'E5 E5 F5 E5', p: 'C5 D5 E5 F5', c: 'E5 G5 A5 B5', b: 'D5 C5 B5 A5', so: 'E5 E5 F5 G5', o: 'E5 E5 E5 E5', r: REP_LONG
  }),
  adderall: C(100, STD_OPEN, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em C G D', o: 'Em C G D'
  }),
  'the-chapeltown-rag': C(180, LOW_POWER, {
    i: 'E5 E5 F5 E5', v: 'E5 E5 F5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 E5 F5 G5', o: 'E5 E5 E5 E5', r: REP_EPIC
  }),

  // Limp Bizkit
  counterfeit: C(100, STD_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 E5 G5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 G5 A5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5', r: REP80
  }),
  'livin-it-up': C(105, DROP_D_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 D5 F5 D5', p: 'Bb5 C5 D5 D5', c: 'D5 F5 G5 A5', b: 'Bb5 A5 G5 F5', so: 'D5 D5 F5 G5', o: 'D5 F5 D5 D5', r: REP80
  }),
  'build-a-bridge': C(80, STD_OPEN, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am Em C D', c: 'Em C G D', b: 'Am C G D', so: 'Em C G D', o: 'Em C G D', r: REP80
  }),

  // Audioslave
  'what-you-are': C(110, STD_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 E5 G5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5', r: REP80
  }),
  'out-of-exile': C(120, STD_OPEN, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em C G D', o: 'Em C G D'
  }),
  'heavens-dead': C(70, STD_OPEN, {
    i: 'Am F C G', v: 'Am F C G', p: 'Dm Am F G', c: 'Am F C G', b: 'F C G Am', so: 'Am F C G', o: 'Am F C G', r: REP_SHORT
  }),

  // Staind
  'right-here': C(90, STD_OPEN, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em C G D', o: 'Em C G D', r: REP80
  }),
  epiphany: C(90, STD_OPEN, {
    i: 'D A G A', v: 'D A G A', p: 'Bm G D A', c: 'D A G A', b: 'G A D D', so: 'D A G A', o: 'D A D D', r: REP80
  }),
  believe: C(105, DROP_D_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 D5 F5 D5', p: 'Bb5 C5 D5 D5', c: 'D5 F5 G5 A5', b: 'F5 G5 A5 A5', so: 'D5 D5 F5 D5', o: 'D5 D5 D5 D5', r: REP80
  }),

  // Godsmack
  'straight-out-of-line': C(105, DROP_D_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 D5 F5 D5', p: 'Bb5 C5 D5 D5', c: 'D5 F5 G5 A5', b: 'Bb5 A5 G5 F5', so: 'D5 F5 D5 D5', o: 'D5 D5 D5 D5', r: REP80
  }),
  'when-legends-rise': C(140, STD_OPEN, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em C G D', o: 'Em C G D'
  }),
  'sick-of-life': C(120, DROP_D_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 D5 F5 D5', p: 'C5 D5 F5 G5', c: 'D5 F5 G5 A5', b: 'Bb5 A5 G5 F5', so: 'D5 D5 F5 D5', o: 'D5 D5 D5 D5'
  }),

  // Five Finger Death Punch
  'jekyll-and-hyde': C(130, LOW_POWER, {
    i: 'E5 E5 F5 E5', v: 'E5 E5 F5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 E5 F5 G5', o: 'E5 E5 E5 E5'
  }),
  'wash-it-all-away': C(120, LOW_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 E5 G5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5'
  }),
  'never-enough': C(140, LOW_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 D5 F5 D5', p: 'Bb5 C5 D5 D5', c: 'D5 F5 G5 A5', b: 'Bb5 A5 G5 F5', so: 'D5 D5 F5 G5', o: 'D5 D5 D5 D5'
  }),

  // Ice Nine Kills
  'the-shower-scene': C(150, LOW_POWER, {
    i: 'E5 E5 F5 E5', v: 'E5 E5 F5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 E5 F5 G5', o: 'E5 E5 E5 E5'
  }),
  'rainy-day': C(140, LOW_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 E5 G5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5'
  }),
  'the-jig-is-up': C(160, LOW_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 D5 F5 D5', p: 'Bb5 C5 D5 D5', c: 'D5 F5 G5 A5', b: 'F5 G5 A5 A5', so: 'D5 D5 F5 G5', o: 'D5 D5 D5 D5'
  }),

  // Slayer
  'south-of-heaven': C(100, EB_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 E5 G5 E5', p: 'D5 E5 G5 A5', c: 'E5 G5 A5 B5', b: 'D5 E5 G5 E5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5'
  }),
  'angel-of-death': C(180, EB_POWER, {
    i: 'E5 F5 E5 F5', v: 'E5 F5 E5 F5', p: 'E5 G5 F5 E5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 F5 E5 G5', o: 'E5 E5 E5 E5', r: REP_EPIC
  }),
  'seasons-in-the-abyss': C(105, EB_POWER, {
    i: 'D5 F5 D5 D5', v: 'D5 F5 D5 D5', p: 'Bb5 C5 D5 D5', c: 'D5 F5 G5 A5', b: 'F5 G5 A5 A5', so: 'D5 F5 D5 D5', o: 'D5 D5 D5 D5', r: REP_LONG
  }),

  // Megadeth
  'peace-sells': C(140, STD_POWER, {
    i: 'E5 E5 E5 D5', v: 'E5 E5 E5 D5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'C5 D5 E5 D5', so: 'E5 E5 E5 D5', o: 'E5 E5 E5 E5'
  }),
  'a-tout-le-monde': C(80, STD_MIX, {
    i: 'Dm Bb F C', v: 'Dm Bb F C', p: 'Bb C Dm Dm', c: 'Dm Bb F C', b: 'Bb C Dm Dm', so: 'Dm Bb F C', o: 'Dm Bb F C', r: REP80
  }),
  'holy-wars-the-punishment-due': C(180, STD_POWER, {
    i: 'E5 E5 F5 E5', v: 'E5 E5 F5 E5', p: 'E5 G5 A5 B5', c: 'E5 G5 F5 E5', b: 'D5 E5 F5 G5', so: 'E5 E5 F5 G5', o: 'E5 E5 E5 E5', r: REP_HUGE
  }),

  // Anthrax
  madhouse: C(160, STD_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 E5 G5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5', r: REP_LONG
  }),
  antisocial: C(145, STD_POWER, {
    i: 'E5 E5 G5 A5', v: 'E5 E5 G5 A5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 G5 A5', so: 'E5 E5 G5 A5', o: 'E5 E5 E5 E5', r: REP_LONG
  }),
  'i-am-the-law': C(165, STD_POWER, {
    i: 'E5 F5 E5 F5', v: 'E5 F5 E5 F5', p: 'E5 G5 A5 B5', c: 'E5 G5 F5 E5', b: 'D5 E5 F5 G5', so: 'E5 F5 E5 G5', o: 'E5 E5 E5 E5', r: REP_EPIC
  }),

  // Mötley Crüe
  'dr-feelgood': C(140, EB_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 E5 G5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5', r: REP_LONG
  }),
  'home-sweet-home': C(75, EB_OPEN, {
    i: 'C G Am F', v: 'C G Am F', p: 'Dm Am F G', c: 'C G Am F', b: 'Dm C F G', so: 'C G Am F', o: 'C G F C', r: REP_SHORT
  }),
  'girls-girls-girls': C(145, EB_POWER, {
    i: 'E5 G5 A5 G5', v: 'E5 G5 A5 G5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 G5 A5', so: 'E5 G5 A5 G5', o: 'E5 E5 E5 E5', r: REP_LONG
  }),

  // Def Leppard
  photograph: C(125, STD_OPEN, {
    i: 'G D Em C', v: 'G D Em C', p: 'C D Em Em', c: 'G D Em C', b: 'Am C G D', so: 'G D Em C', o: 'G D G G'
  }),
  'bringin-on-the-heartbreak': C(100, STD_MIX, {
    i: 'Am F C G', v: 'Am F C G', p: 'Dm Am F G', c: 'Am F C G', b: 'Dm C G Am', so: 'Am F C G', o: 'Am F C G', r: REP80
  }),
  'animal-def-leppard': C(120, STD_POWER, {
    i: 'E5 E5 G5 A5', v: 'E5 E5 G5 A5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 G5 A5', so: 'E5 E5 G5 A5', o: 'E5 E5 E5 E5'
  }),

  // Scorpions
  'wind-of-change': C(75, STD_OPEN, {
    i: 'C G Am F', v: 'C G Am F', p: 'Dm Am F G', c: 'C G Am F', b: 'Am F C G', so: 'C G Am F', o: 'C G Am F', r: REP89
  }),
  'still-loving-you': C(65, STD_OPEN, {
    i: 'Am F C G', v: 'Am F C G', p: 'Dm Am F G', c: 'Am F C G', b: 'F G Am Am', so: 'Am F C G', o: 'Am F C G', r: REP80
  }),
  'no-one-like-you': C(125, STD_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 E5 G5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 G5 A5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5'
  }),

  // Whitesnake
  'is-this-love': C(80, STD_MIX, {
    i: 'G D Em C', v: 'G D Em C', p: 'Am C G D', c: 'G D Em C', b: 'Am C G D', so: 'G D Em C', o: 'G D G G', r: REP80
  }),
  'still-of-the-night': C(140, EB_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 E5 G5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5', r: REP_EPIC
  }),

  // Van Halen
  panama: C(145, EB_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 E5 G5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5'
  }),
  'runnin-with-the-devil': C(95, EB_POWER, {
    i: 'E5 E5 D5 E5', v: 'E5 E5 D5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 G5 A5', so: 'E5 E5 D5 E5', o: 'E5 E5 E5 E5', r: REP80
  }),

  // AC/DC
  'the-jack': C(120, STD_OPEN, {
    i: 'E A E A', v: 'E A E B7', p: 'A B7 E E', c: 'E A B7 E', b: 'A E B7 E', so: 'E A E A', o: 'E A E E', r: REP_LONG
  }),
  'shot-down-in-flames': C(145, STD_OPEN, {
    i: 'A A G D', v: 'A A G D', p: 'A G D A', c: 'A G D A', b: 'G D A A', so: 'A A G D', o: 'A G D A'
  }),

  // Motörhead
  bomber: C(145, STD_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 E5 G5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5'
  }),
  'whorehouse-blues': C(100, STD_OPEN, {
    i: 'E E A E', v: 'E E A E', p: 'A A E E', c: 'E A B7 E', b: 'A E B7 E', so: 'E A E A', o: 'E A E E', r: REP80
  }),

  // Journey
  'dont-stop-believin': C(120, STD_OPEN, {
    i: 'G D Em C', v: 'G D Em C', p: 'G D Em C', c: 'G D Em C', b: 'Em C G D', so: 'G D Em C', o: 'G D Em C'
  }),
  faithfully: C(70, STD_OPEN, {
    i: 'C G Am F', v: 'C G Am F', p: 'F C G Am', c: 'C G Am F', b: 'Am F C G', so: 'C G Am F', o: 'C G F C', r: REP_SHORT
  }),

  // Cream
  'sunshine-of-your-love': C(115, STD_OPEN, {
    i: 'D C D C', v: 'D C D C', p: 'G D C D', c: 'D C D C', b: 'G D C D', so: 'D C D C', o: 'D C D C'
  }),
  'white-room': C(110, STD_OPEN, {
    i: 'D C G D', v: 'D C G D', p: 'G C D D', c: 'D C G D', b: 'C G D D', so: 'D C G D', o: 'D C D D'
  }),

  // The Rolling Stones
  'paint-it-black': C(160, STD_OPEN, {
    i: 'Em B7 Em B7', v: 'Em B7 Em B7', p: 'G D Em Em', c: 'Em B7 Em B7', b: 'G D A Em', so: 'Em B7 Em B7', o: 'Em B7 Em Em'
  }),
  'wild-horses': C(75, STD_OPEN, {
    i: 'G Am G Am', v: 'G Am C D', p: 'G Am C D', c: 'G Am C D', b: 'Am C G D', so: 'G Am C D', o: 'G Am G G', r: REP80
  }),

  // The Clash
  'should-i-stay-or-should-i-go': C(115, STD_OPEN, {
    i: 'D D G D', v: 'D D G D', p: 'G A D D', c: 'D G A D', b: 'G A D D', so: 'D D G D', o: 'D G D D', r: REP80
  }),
  'london-calling': C(140, STD_OPEN, {
    i: 'Em Em G Em', v: 'Em Em G Em', p: 'C D Em G', c: 'Em G C D', b: 'C D Em Em', so: 'Em Em G Em', o: 'Em G Em Em'
  }),

  // Ramones
  'blitzkrieg-bop': C(160, STD_OPEN, {
    i: 'A A D E', v: 'A A D E', p: 'A D E A', c: 'A D E A', b: 'D E A A', so: 'A A D E', o: 'A D E A', r: REP80
  }),
  'i-wanna-be-sedated': C(160, STD_OPEN, {
    i: 'G G C G', v: 'G G C G', p: 'C D G G', c: 'G C D G', b: 'C D G G', so: 'G G C G', o: 'G C G G', r: REP80
  }),

  // Sex Pistols
  'anarchy-in-the-uk': C(140, STD_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 E5 G5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5'
  }),
  'pretty-vacant': C(150, STD_POWER, {
    i: 'E5 G5 A5 G5', v: 'E5 G5 A5 G5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 G5 A5', so: 'E5 G5 A5 G5', o: 'E5 E5 E5 E5'
  }),

  // Everclear
  wonderful: C(90, STD_OPEN, {
    i: 'C G Am F', v: 'C G Am F', p: 'F C G Am', c: 'C G Am F', b: 'Am F C G', so: 'C G Am F', o: 'C G Am F', r: REP80
  }),
  'i-will-buy-you-a-new-life': C(130, STD_OPEN, {
    i: 'G D Em C', v: 'G D Em C', p: 'C D Em Em', c: 'G D Em C', b: 'Am C G D', so: 'G D Em C', o: 'G D G G'
  }),

  // Lit
  miserable: C(140, STD_OPEN, {
    i: 'G D Em C', v: 'G D Em C', p: 'C D Em Em', c: 'G D Em C', b: 'Am C G D', so: 'G D Em C', o: 'G D G G'
  }),
  'a-place-in-the-sun': C(140, STD_OPEN, {
    i: 'D A G D', v: 'D A G D', p: 'G A D D', c: 'D A G D', b: 'G A D D', so: 'D A G D', o: 'D A D D'
  }),

  // Bowling for Soup
  '1985': C(140, STD_OPEN, {
    i: 'G D Em C', v: 'G D Em C', p: 'C D Em Em', c: 'G D Em C', b: 'Am C G D', so: 'G D Em C', o: 'G D G G', r: REP88
  }),
  'girl-all-the-bad-guys-want': C(150, STD_OPEN, {
    i: 'D A G A', v: 'D A G A', p: 'Bm G D A', c: 'D A G A', b: 'Bm G D A', so: 'D A G A', o: 'D A D D'
  }),

  // Jimmy Eat World
  sweetness: C(150, STD_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 G5 A5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 G5 A5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5'
  }),
  'hear-you-me': C(75, STD_OPEN, {
    i: 'C G Am F', v: 'C G Am F', p: 'F C G Am', c: 'C G Am F', b: 'Am F C G', so: 'C G Am F', o: 'C G F C', r: REP_SHORT
  }),

  // The All-American Rejects
  'move-along': C(160, STD_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 G5 D5 A5', p: 'E5 G5 D5 A5', c: 'E5 G5 D5 A5', b: 'C5 D5 E5 G5', so: 'E5 G5 D5 A5', o: 'E5 E5 E5 E5', r: REP_LONG
  }),
  'dirty-little-secret': C(150, STD_OPEN, {
    i: 'G D Em C', v: 'G D Em C', p: 'C D Em Em', c: 'G D Em C', b: 'Am C G D', so: 'G D Em C', o: 'G D G G'
  })
};
