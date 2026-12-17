// Full chord charts for the 72 songs in song-expansion4-defs.js.
// Every chart uses standard-tuning shapes so it can be played on an acoustic guitar.
// Original lower tunings are noted in each chart, with standard-tuning chords and no capo.
// Sections are in song order with bar counts and repeat marks, like the other full charts.

const STD = 'Standard tuning, no capo.';
const STD_OPEN = 'Standard tuning, no capo. Open chords suit an acoustic guitar.';
const STD_POWER = 'Standard tuning, no capo. Power chords keep the heavy sound simple on acoustic guitar.';
const EB_OPEN = 'Original uses Eb tuning. This chart is in standard tuning with open chords and no capo.';
const LOW_OPEN = 'Original uses a low tuning. This chart is in standard tuning with open chords and no capo.';
const LOW_POWER = 'Original uses a low tuning. This chart is in standard tuning with power chords and no capo.';
const DROP_D_OPEN = 'Original uses Drop D tuning. This chart is in standard tuning with open chords and no capo.';
const DROP_D_POWER = 'Original uses Drop D tuning. This chart is in standard tuning with power chords and no capo.';
const DROP_C_POWER = 'Original uses Drop C tuning. This chart is in standard tuning with power chords and no capo.';
const DROP_B_POWER = 'Original uses Drop B tuning. This chart is in standard tuning with power chords and no capo.';

const REP88 = { intro: 2, verse: 3, pre: 2, chorus: 3, bridge: 2, solo: 2, final: 3, outro: 2 };
const REP80 = { intro: 1, verse: 3, pre: 2, chorus: 3, bridge: 2, solo: 2, final: 3, outro: 1 };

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

export const EXPANSION4_CHARTS = {
  // Slipknot
  purity: C(140, DROP_B_POWER, {
    i: 'E5 E5 G5 G5', v: 'E5 E5 D5 D5', p: 'C5 D5 E5 E5', c: 'E5 G5 D5 A5', b: 'A5 E5 C5 D5', so: 'E5 E5 G5 G5', o: 'E5 E5 D5 D5'
  }),
  'me-inside': C(130, DROP_B_POWER, {
    i: 'E5 G5 E5 G5', v: 'E5 E5 F5 G5', p: 'C5 D5 E5 E5', c: 'E5 G5 A5 E5', b: 'F5 E5 D5 E5', so: 'E5 G5 E5 G5', o: 'E5 E5 D5 E5'
  }),
  'no-life': C(150, DROP_B_POWER, {
    i: 'E5 E5 F5 E5', v: 'E5 E5 G5 A5', p: 'C5 D5 E5 E5', c: 'E5 G5 F5 E5', b: 'A5 G5 F5 E5', so: 'E5 E5 F5 G5', o: 'E5 E5 D5 E5'
  }),
  'only-one': C(130, DROP_B_POWER, {
    i: 'E5 G5 A5 E5', v: 'E5 E5 G5 D5', p: 'E5 F5 G5 A5', c: 'E5 G5 D5 A5', b: 'C5 D5 E5 G5', so: 'E5 G5 A5 E5', o: 'E5 D5 E5 E5'
  }),
  prosthetics: C(110, DROP_B_POWER, {
    i: 'E5 E5 D5 D5', v: 'E5 E5 G5 G5', p: 'E5 F5 E5 D5', c: 'E5 G5 F5 D5', b: 'C5 D5 E5 E5', so: 'E5 E5 D5 D5', o: 'E5 E5 E5 E5'
  }),
  iowa: C(80, DROP_B_POWER, {
    i: 'E5 E5 E5 E5', v: 'E5 E5 F5 E5', p: 'E5 E5 G5 E5', c: 'E5 F5 E5 E5', b: 'D5 E5 D5 E5', so: 'E5 E5 F5 E5', o: 'E5 E5 E5 E5', r: REP80
  }),
  'the-shape': C(130, DROP_B_POWER, {
    i: 'E5 F5 E5 G5', v: 'E5 F5 E5 D5', p: 'C5 D5 E5 E5', c: 'E5 G5 F5 A5', b: 'D5 E5 F5 G5', so: 'E5 F5 E5 G5', o: 'E5 F5 E5 E5'
  }),
  'the-blister-exists': C(150, DROP_B_POWER, {
    i: 'E5 E5 G5 E5', v: 'E5 E5 A5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'F5 E5 D5 E5', so: 'E5 E5 G5 E5', o: 'E5 E5 D5 E5'
  }),
  'three-nil': C(140, DROP_B_POWER, {
    i: 'E5 G5 F5 E5', v: 'E5 G5 A5 E5', p: 'C5 D5 E5 E5', c: 'E5 G5 A5 B5', b: 'F5 G5 E5 D5', so: 'E5 G5 F5 E5', o: 'E5 G5 E5 E5'
  }),
  'opium-of-the-people': C(130, DROP_B_POWER, {
    i: 'E5 E5 C5 D5', v: 'E5 E5 G5 A5', p: 'C5 D5 E5 G5', c: 'E5 G5 D5 A5', b: 'F5 E5 C5 D5', so: 'E5 E5 C5 D5', o: 'E5 E5 G5 E5'
  }),
  'gematria-the-killing-name': C(180, DROP_B_POWER, {
    i: 'E5 F5 E5 G5', v: 'E5 F5 E5 A5', p: 'C5 D5 E5 F5', c: 'E5 G5 A5 B5', b: 'F5 E5 D5 E5', so: 'E5 F5 E5 G5', o: 'E5 F5 E5 E5'
  }),
  yen: C(90, LOW_OPEN, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am C G D', c: 'Em C G B7', b: 'Am Em C D', so: 'Em C G D', o: 'Em C G D', r: REP80
  }),

  // Rage Against the Machine
  'ashes-in-the-fall': C(100, DROP_D_POWER, {
    i: 'D5 D5 F5 G5', v: 'D5 F5 G5 A5', p: 'D5 C5 F5 G5', c: 'D5 F5 G5 A5', b: 'F5 G5 D5 C5', so: 'D5 D5 F5 G5', o: 'D5 F5 G5 D5'
  }),
  'beautiful-world-ratm': C(110, STD_OPEN, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em C G D', o: 'Em C G D'
  }),

  // Metallica
  'hero-of-the-day': C(90, EB_OPEN, {
    i: 'G D Em C', v: 'Em C G D', p: 'Am C G D', c: 'G D Em C', b: 'Am C G D', so: 'Em C G D', o: 'G D Em C', r: REP88
  }),
  'mama-said': C(100, EB_OPEN, {
    i: 'G C G D', v: 'G C D Em', p: 'C G D Em', c: 'G C D G', b: 'Em C G D', so: 'G C G D', o: 'G C D G', r: REP80
  }),

  // Pantera
  'strength-beyond-strength': C(145, DROP_D_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 D5 G5 D5', p: 'D5 F5 G5 A5', c: 'D5 F5 G5 A5', b: 'G5 F5 D5 C5', so: 'D5 D5 F5 D5', o: 'D5 D5 G5 D5'
  }),

  // Tool
  pneuma: C(100, DROP_D_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 F5 G5 A5', p: 'D5 C5 F5 G5', c: 'D5 F5 G5 A5', b: 'F5 G5 D5 C5', so: 'D5 F5 G5 A5', o: 'D5 D5 D5 D5'
  }),

  // Deftones
  'cherry-waves': C(110, LOW_OPEN, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am Em C D', c: 'Em C G D', b: 'Am C Em D', so: 'Em C G D', o: 'Em C G D'
  }),

  // Korn
  'here-to-stay-korn': C(135, DROP_C_POWER, {
    i: 'C5 C5 Eb5 C5', v: 'C5 Eb5 F5 C5', p: 'Ab5 Bb5 C5 C5', c: 'C5 Eb5 F5 G5', b: 'F5 Eb5 C5 Bb5', so: 'C5 C5 Eb5 C5', o: 'C5 C5 Bb5 C5'
  }),

  // System Of A Down
  'old-school-soad': C(140, DROP_C_POWER, {
    i: 'C5 C5 Eb5 F5', v: 'C5 Eb5 F5 G5', p: 'C5 Bb5 Ab5 G5', c: 'C5 Eb5 F5 G5', b: 'F5 Eb5 C5 Bb5', so: 'C5 C5 Eb5 F5', o: 'C5 Eb5 C5 C5'
  }),

  // Limp Bizkit
  'eat-you-alive': C(110, DROP_C_POWER, {
    i: 'C5 C5 Eb5 C5', v: 'C5 C5 Bb5 C5', p: 'Ab5 Bb5 C5 Eb5', c: 'C5 Eb5 F5 G5', b: 'F5 Eb5 C5 Bb5', so: 'C5 C5 Eb5 C5', o: 'C5 C5 Bb5 C5'
  }),

  // Alice In Chains
  'over-now-aic': C(90, STD_OPEN, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em C G D', o: 'Em C G D', r: REP88
  }),

  // Soundgarden
  'blow-up-the-outside-world': C(100, STD_OPEN, {
    i: 'Em C G D', v: 'Em G D C', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em G D C', o: 'Em C G D'
  }),

  // Audioslave
  'original-fire': C(105, STD, {
    i: 'Em G D A', v: 'Em G D A', p: 'C G D Em', c: 'Em C G D', b: 'Am C G D', so: 'Em G D A', o: 'Em G D A', r: REP88
  }),

  // Stone Sour
  'through-glass': C(80, STD_OPEN, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em C G D', o: 'Em C G D', r: REP80
  }),
  'bother-stone-sour': C(74, STD_OPEN, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em C G D', o: 'Em C D Em', r: REP80
  }),

  // Slash
  'anastasia-slash': C(80, STD, {
    i: 'Am G F E', v: 'Am G F E', p: 'Am C G Dm', c: 'Am G F E', b: 'Dm Am F E', so: 'Am G F E', o: 'Am G F E', r: REP80
  }),

  // Alter Bridge
  'blackbird-alter-bridge': C(75, STD, {
    i: 'Em C G D', v: 'Em D C G', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em D C G', o: 'Em C G D', r: REP80
  }),

  // Trivium
  'in-waves': C(150, DROP_C_POWER, {
    i: 'C5 C5 Eb5 F5', v: 'C5 Eb5 F5 G5', p: 'Ab5 Bb5 C5 C5', c: 'C5 Eb5 F5 G5', b: 'F5 Eb5 C5 Bb5', so: 'C5 C5 Eb5 F5', o: 'C5 Eb5 C5 C5'
  }),

  // Killswitch Engage
  'my-curse': C(150, DROP_C_POWER, {
    i: 'C5 Eb5 F5 G5', v: 'C5 Eb5 F5 C5', p: 'Ab5 Bb5 C5 Eb5', c: 'C5 F5 Eb5 G5', b: 'F5 Eb5 C5 Bb5', so: 'C5 Eb5 F5 G5', o: 'C5 Eb5 C5 C5'
  }),

  // Lamb of God
  'laid-to-rest': C(110, DROP_D_POWER, {
    i: 'D5 D5 F5 G5', v: 'D5 F5 G5 A5', p: 'D5 C5 F5 G5', c: 'D5 F5 G5 A5', b: 'F5 G5 D5 C5', so: 'D5 D5 F5 G5', o: 'D5 D5 D5 D5'
  }),

  // Avenged Sevenfold
  'hail-to-the-king': C(120, DROP_D_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 F5 G5 D5', p: 'D5 C5 F5 G5', c: 'D5 F5 G5 A5', b: 'F5 E5 D5 C5', so: 'D5 D5 F5 D5', o: 'D5 D5 D5 D5'
  }),
  'nightmare-a7x': C(130, DROP_D_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 F5 G5 A5', p: 'D5 C5 F5 G5', c: 'D5 F5 G5 A5', b: 'F5 G5 D5 C5', so: 'D5 D5 F5 D5', o: 'D5 F5 G5 D5'
  }),

  // Bullet for My Valentine
  'tears-dont-fall': C(160, DROP_C_POWER, {
    i: 'C5 Eb5 F5 G5', v: 'C5 Eb5 F5 G5', p: 'Ab5 Bb5 C5 Eb5', c: 'C5 F5 Eb5 G5', b: 'F5 Eb5 C5 Bb5', so: 'C5 Eb5 F5 G5', o: 'C5 Eb5 C5 C5'
  }),

  // Falling in Reverse
  'popular-monster': C(140, DROP_D_POWER, {
    i: 'D5 D5 F5 D5', v: 'D5 F5 G5 A5', p: 'D5 C5 F5 G5', c: 'D5 F5 G5 A5', b: 'F5 G5 D5 C5', so: 'D5 D5 F5 D5', o: 'D5 F5 D5 D5'
  }),

  // Hollywood Undead
  'hear-me-now': C(90, STD_OPEN, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em C G D', o: 'Em C G D', r: REP88
  }),

  // Buckcherry
  'sorry-buckcherry': C(100, STD_OPEN, {
    i: 'G D Em C', v: 'G D Em C', p: 'Am C G D', c: 'G D Em C', b: 'Am Em C D', so: 'G D Em C', o: 'G D Em C', r: REP80
  }),

  // Seether
  'fake-it-seether': C(130, STD, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em C G D', o: 'Em C G D'
  }),
  'fine-again': C(100, STD_OPEN, {
    i: 'Em C G D', v: 'Em G C D', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em G C D', o: 'Em C G D', r: REP88
  }),

  // Breaking Benjamin
  'i-will-not-bow': C(100, LOW_OPEN, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em C G D', o: 'Em C G D', r: REP88
  }),

  // Three Days Grace
  'pain-tdg': C(120, DROP_D_OPEN, {
    i: 'Em G D A', v: 'Em G D A', p: 'C G D Em', c: 'Em C G D', b: 'Am C G D', so: 'Em G D A', o: 'Em G D A'
  }),

  // Skillet
  'hero-skillet': C(140, STD, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em C G D', o: 'Em C G D'
  }),

  // Drowning Pool
  bodies: C(110, DROP_C_POWER, {
    i: 'C5 C5 Eb5 C5', v: 'C5 Eb5 F5 G5', p: 'Ab5 Bb5 C5 C5', c: 'C5 Eb5 F5 G5', b: 'F5 Eb5 C5 Bb5', so: 'C5 C5 Eb5 C5', o: 'C5 C5 C5 C5'
  }),

  // Static-X
  'push-it-static-x': C(120, LOW_POWER, {
    i: 'C5 C5 Eb5 C5', v: 'C5 Eb5 F5 C5', p: 'Ab5 Bb5 C5 Eb5', c: 'C5 F5 Eb5 G5', b: 'F5 Eb5 C5 Bb5', so: 'C5 C5 Eb5 C5', o: 'C5 C5 Bb5 C5'
  }),

  // Mudvayne
  'not-falling': C(100, DROP_C_POWER, {
    i: 'C5 C5 Eb5 F5', v: 'C5 Eb5 F5 G5', p: 'Ab5 Bb5 C5 C5', c: 'C5 F5 Eb5 G5', b: 'F5 Eb5 C5 Bb5', so: 'C5 C5 Eb5 F5', o: 'C5 Eb5 C5 C5'
  }),

  // Machine Head
  davidian: C(130, DROP_B_POWER, {
    i: 'B5 B5 D5 B5', v: 'B5 D5 E5 F#5', p: 'A5 B5 D5 E5', c: 'B5 D5 E5 F#5', b: 'G5 F#5 E5 D5', so: 'B5 B5 D5 B5', o: 'B5 D5 B5 B5'
  }),

  // Testament
  'into-the-pit': C(170, STD_POWER, {
    i: 'E5 E5 F5 E5', v: 'E5 G5 F#5 E5', p: 'A5 G5 F#5 E5', c: 'E5 G5 A5 B5', b: 'F5 E5 D5 E5', so: 'E5 E5 F5 E5', o: 'E5 E5 F5 E5'
  }),

  // White Zombie
  'more-human-than-human': C(120, DROP_C_POWER, {
    i: 'C5 C5 Eb5 C5', v: 'C5 Eb5 F5 C5', p: 'Ab5 Bb5 C5 Eb5', c: 'C5 F5 Eb5 G5', b: 'F5 Eb5 C5 Bb5', so: 'C5 C5 Eb5 C5', o: 'C5 C5 Bb5 C5'
  }),

  // Monster Magnet
  'space-lord': C(110, STD, {
    i: 'Em G D A', v: 'Em G D A', p: 'C G D Em', c: 'Em C G D', b: 'Am Em C D', so: 'Em G D A', o: 'Em G D A'
  }),

  // Mastodon
  'blood-and-thunder': C(130, DROP_C_POWER, {
    i: 'C5 C5 Eb5 F5', v: 'C5 Eb5 F5 G5', p: 'Ab5 Bb5 C5 C5', c: 'C5 Eb5 F5 G5', b: 'F5 Eb5 C5 Bb5', so: 'C5 C5 Eb5 F5', o: 'C5 Eb5 C5 C5'
  }),

  // Gojira
  'stranded-gojira': C(140, DROP_C_POWER, {
    i: 'C5 C5 Eb5 C5', v: 'C5 Eb5 F5 G5', p: 'Ab5 Bb5 C5 C5', c: 'C5 F5 Eb5 G5', b: 'F5 Eb5 C5 Bb5', so: 'C5 C5 Eb5 C5', o: 'C5 Eb5 C5 C5'
  }),

  // Silverchair
  'israels-son': C(110, STD, {
    i: 'Em G D A', v: 'Em G D A', p: 'C G D Em', c: 'Em C G D', b: 'Am Em C D', so: 'Em G D A', o: 'Em G D A'
  }),

  // Candlebox
  'far-behind': C(100, STD_OPEN, {
    i: 'G D Em C', v: 'G D Em C', p: 'Am C G D', c: 'G D Em C', b: 'Am Em C D', so: 'G D Em C', o: 'G D Em C', r: REP80
  }),

  // Bush
  'comedown-bush': C(100, STD, {
    i: 'Em G D A', v: 'Em G D A', p: 'C G D Em', c: 'Em C G D', b: 'Am Em C D', so: 'Em G D A', o: 'Em G D A'
  }),

  // Live
  'lightning-crashes': C(90, STD_OPEN, {
    i: 'G D Em C', v: 'G D Em C', p: 'Am C G D', c: 'G D Em C', b: 'Am Em C D', so: 'G D Em C', o: 'G D Em C', r: REP88
  }),
  'i-alone-live': C(115, STD, {
    i: 'Em G D A', v: 'Em G D A', p: 'C G D Em', c: 'Em C G D', b: 'Am Em C D', so: 'Em G D A', o: 'Em G D A'
  }),

  // The Smashing Pumpkins
  disarm: C(90, STD_OPEN, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em C G D', o: 'Em C G D', r: REP88
  }),

  // Stone Temple Pilots
  'sour-girl': C(110, STD_OPEN, {
    i: 'G D Em C', v: 'G D Em C', p: 'Am C G D', c: 'G D Em C', b: 'Am Em C D', so: 'G D Em C', o: 'G D Em C', r: REP88
  }),

  // Bon Jovi
  'livin-on-a-prayer': C(123, STD, {
    i: 'Em C G D', v: 'Em C G D', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em C G D', o: 'Em C G D'
  }),
  'wanted-dead-or-alive': C(75, STD_OPEN, {
    i: 'G C G D', v: 'G C G D', p: 'Em C G D', c: 'G C G D', b: 'Em C G D', so: 'G C G D', o: 'G C G D', r: REP80
  }),

  // Aerosmith
  'i-dont-want-to-miss-a-thing': C(65, STD_OPEN, {
    i: 'D A G A', v: 'D A G A', p: 'Em G D A', c: 'D A G A', b: 'Em G D A', so: 'D A G A', o: 'D A G D', r: REP80
  }),

  // KISS
  'rock-and-roll-all-nite': C(145, STD, {
    i: 'A D E A', v: 'A D E A', p: 'D E A A', c: 'A D E A', b: 'D A E A', so: 'A D E A', o: 'A D E A'
  }),

  // Rush
  'tom-sawyer': C(100, STD, {
    i: 'Em G D A', v: 'Em G D A', p: 'C G D Em', c: 'Em C G D', b: 'Am Em C D', so: 'Em G D A', o: 'Em G D A', r: REP88
  }),

  // Boston
  'more-than-a-feeling': C(110, STD, {
    i: 'G C G D', v: 'G C G D', p: 'Em C G D', c: 'G C D G', b: 'Em C G D', so: 'G C G D', o: 'G C D G'
  }),

  // Jimi Hendrix
  'little-wing': C(70, STD, {
    i: 'Em G Am C', v: 'Em G Am C', p: 'Am Em G C', c: 'Em G Am C', b: 'Am Em G C', so: 'Em G Am C', o: 'Em G Am C', r: REP80
  }),

  // The Who
  'baba-oriley': C(110, STD, {
    i: 'G D Em C', v: 'G D Em C', p: 'Am C G D', c: 'G D Em C', b: 'Am Em C D', so: 'G D Em C', o: 'G D Em C', r: REP88
  }),

  // Led Zeppelin
  'going-to-california': C(100, STD_OPEN, {
    i: 'G C G D', v: 'G C G D', p: 'Em C G D', c: 'G C D G', b: 'Em C G D', so: 'G C G D', o: 'G C D G', r: REP88
  }),

  // ZZ Top
  'sharp-dressed-man': C(125, STD, {
    i: 'E A D A', v: 'E A D A', p: 'A D E A', c: 'E A D A', b: 'A E D A', so: 'E A D A', o: 'E A D A'
  }),

  // Alice Cooper
  'schools-out': C(130, STD, {
    i: 'Em G D A', v: 'Em G D A', p: 'C G D Em', c: 'Em C G D', b: 'Am Em C D', so: 'Em G D A', o: 'Em G D A'
  }),

  // Dio
  'holy-diver': C(90, STD, {
    i: 'Em G D A', v: 'Em G D A', p: 'C G D Em', c: 'Em C G D', b: 'Am Em C D', so: 'Em G D A', o: 'Em G D A', r: REP88
  }),

  // Thin Lizzy
  'the-boys-are-back-in-town': C(80, STD, {
    i: 'Em G D A', v: 'Em G D A', p: 'C G D Em', c: 'Em C G D', b: 'Am Em C D', so: 'Em G D A', o: 'Em G D A', r: REP88
  })
};
