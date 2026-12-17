// Full chord charts for the 80 songs in song-expansion3-defs.js.
// Every chart uses standard-tuning shapes so it can be played on an acoustic guitar.
// Sections are in song order with bar counts and repeat marks, like the other full charts.

const sec = (name, bars, repeat = 1) => ({
  name,
  bars: bars.map((bar) => (Array.isArray(bar) ? bar.slice() : [bar])),
  ...(repeat > 1 ? { repeat } : {})
});

const makeChart = ({
  bpm,
  note,
  intro,
  verse,
  pre,
  chorus,
  bridge,
  solo,
  outro,
  introRepeat = 2,
  verseRepeat = 4,
  preRepeat = 2,
  chorusRepeat = 4,
  bridgeRepeat = 4,
  soloRepeat = 4,
  outroRepeat = 2
}) => {
  const sections = [];
  sections.push(sec('Intro', intro, introRepeat));
  sections.push(sec('Verse 1', verse, verseRepeat));
  if (pre) sections.push(sec('Pre-Chorus', pre, preRepeat));
  sections.push(sec('Chorus 1', chorus, chorusRepeat));
  sections.push(sec('Verse 2', verse, verseRepeat));
  if (pre) sections.push(sec('Pre-Chorus 2', pre, preRepeat));
  sections.push(sec('Chorus 2', chorus, chorusRepeat));
  if (bridge) sections.push(sec('Bridge', bridge, bridgeRepeat));
  if (solo) sections.push(sec('Solo', solo, soloRepeat));
  sections.push(sec('Outro', outro, outroRepeat));
  return { bpm, ...(note ? { note } : {}), sections };
};

const LOW = 'Original uses a low tuning. This chart is in standard tuning with power chords and no capo.';
const DROP_D = 'Original uses Drop D tuning. This chart is in standard tuning with power chords and no capo.';
const STANDARD = 'Standard tuning, no capo.';
const OPEN_LOW = 'Original uses a low tuning. This chart is in standard tuning with open chords and no capo.';

export const EXPANSION3_CHARTS = {
  // Slipknot
  'the-nameless': makeChart({
    bpm: 130,
    note: LOW,
    intro: ['B5', 'B5', 'D5', 'D5'],
    verse: ['B5', 'B5', 'C5', 'C5'],
    pre: ['B5', 'D5', 'C5', 'D5'],
    chorus: ['B5', 'D5', 'C5', 'B5'],
    bridge: ['D5', 'C5', 'B5', 'C5'],
    solo: ['B5', 'D5', 'C5', 'D5'],
    outro: ['B5', 'B5', 'D5', 'D5']
  }),
  'solway-firth': makeChart({
    bpm: 135,
    note: LOW,
    intro: ['B5', 'B5', 'D5', 'D5'],
    verse: ['B5', 'B5', 'C5', 'C5'],
    pre: ['B5', 'D5', 'C5', 'B5'],
    chorus: ['B5', 'D5', 'C5', 'B5'],
    bridge: ['D5', 'C5', 'B5', 'C5'],
    solo: ['B5', 'D5', 'C5', 'D5'],
    outro: ['B5', 'B5', 'D5', 'D5']
  }),

  // Rage Against The Machine
  'year-of-tha-boomerang': makeChart({
    bpm: 90,
    note: LOW,
    intro: ['D5', 'F5', 'G5', 'A5'],
    verse: ['D5', 'F5', 'G5', 'A5'],
    pre: ['D5', 'C5', 'F5', 'G5'],
    chorus: ['D5', 'C5', 'F5', 'G5'],
    bridge: ['F5', 'G5', 'D5', 'C5'],
    solo: ['D5', 'F5', 'G5', 'A5'],
    outro: ['D5', 'C5', 'F5', 'D5']
  }),
  'war-within-a-breath': makeChart({
    bpm: 100,
    note: DROP_D,
    intro: ['E5', 'E5', 'G5', 'A5'],
    verse: ['E5', 'E5', 'G5', 'A5'],
    pre: ['E5', 'G5', 'A5', 'B5'],
    chorus: ['E5', 'G5', 'A5', 'B5'],
    bridge: ['G5', 'A5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'A5', 'E5'],
    outro: ['E5', 'G5', 'A5', 'E5']
  }),

  // Metallica
  'whiplash': makeChart({
    bpm: 200,
    note: STANDARD,
    intro: ['E5', 'E5', 'F5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'G5', 'A5', 'B5'],
    chorus: ['E5', 'G5', 'A5', 'B5'],
    bridge: ['E5', 'G5', 'A5', 'E5'],
    solo: ['E5', 'F5', 'G5', 'A5'],
    outro: ['E5', 'E5', 'F5', 'E5']
  }),
  'the-thing-that-should-not-be': makeChart({
    bpm: 120,
    note: LOW,
    intro: ['E5', 'E5', 'F5', 'E5'],
    verse: ['E5', 'E5', 'G5', 'F5'],
    pre: ['E5', 'E5', 'F5', 'E5'],
    chorus: ['E5', 'G5', 'A5', 'E5'],
    bridge: ['F5', 'E5', 'G5', 'E5'],
    solo: ['E5', 'F5', 'G5', 'A5'],
    outro: ['E5', 'E5', 'F5', 'E5']
  }),
  'all-nightmare-long': makeChart({
    bpm: 180,
    note: STANDARD,
    intro: ['E5', 'E5', 'F5', 'E5'],
    verse: ['E5', 'E5', 'G5', 'E5'],
    pre: ['E5', 'F5', 'G5', 'A5'],
    chorus: ['E5', 'F5', 'G5', 'A5'],
    bridge: ['G5', 'A5', 'E5', 'E5'],
    solo: ['E5', 'F5', 'G5', 'A5'],
    outro: ['E5', 'F5', 'G5', 'E5']
  }),

  // Pantera
  'domination': makeChart({
    bpm: 105,
    note: LOW,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),
  'revolution-is-my-name': makeChart({
    bpm: 100,
    note: LOW,
    intro: ['D5', 'D5', 'F5', 'D5'],
    verse: ['D5', 'D5', 'G5', 'D5'],
    pre: ['D5', 'F5', 'G5', 'A5'],
    chorus: ['D5', 'F5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'D5', 'D5'],
    solo: ['D5', 'F5', 'G5', 'A5'],
    outro: ['D5', 'F5', 'G5', 'D5']
  }),

  // AC/DC
  'high-voltage': makeChart({
    bpm: 135,
    note: STANDARD,
    intro: ['E', 'E', 'D', 'A'],
    verse: ['E', 'E', 'D', 'A'],
    pre: ['E', 'D', 'A', 'E'],
    chorus: ['E', 'D', 'A', 'E'],
    bridge: ['A', 'E', 'D', 'E'],
    solo: ['E', 'E', 'D', 'A'],
    outro: ['E', 'E', 'D', 'A']
  }),
  'rock-and-roll-aint-noise-pollution': makeChart({
    bpm: 90,
    note: STANDARD,
    intro: ['A', 'A', 'G', 'D'],
    verse: ['A', 'A', 'G', 'D'],
    pre: ['A', 'G', 'D', 'A'],
    chorus: ['A', 'G', 'D', 'A'],
    bridge: ['D', 'A', 'G', 'A'],
    solo: ['A', 'A', 'G', 'D'],
    outro: ['A', 'A', 'G', 'D']
  }),

  // Nirvana
  'drain-you': makeChart({
    bpm: 135,
    note: STANDARD,
    intro: ['E5', 'G5', 'A5', 'E5'],
    verse: ['E5', 'G5', 'A5', 'E5'],
    pre: ['E5', 'G5', 'A5', 'B5'],
    chorus: ['E5', 'G5', 'A5', 'B5'],
    bridge: ['G5', 'A5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'A5', 'E5'],
    outro: ['E5', 'G5', 'A5', 'E5']
  }),
  'serve-the-servants': makeChart({
    bpm: 120,
    note: STANDARD,
    intro: ['E5', 'G5', 'A5', 'E5'],
    verse: ['E5', 'G5', 'A5', 'E5'],
    pre: ['E5', 'G5', 'A5', 'B5'],
    chorus: ['E5', 'G5', 'A5', 'B5'],
    bridge: ['G5', 'A5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'A5', 'E5'],
    outro: ['E5', 'G5', 'A5', 'E5']
  }),

  // System Of A Down
  'spiders-soad': makeChart({
    bpm: 140,
    note: OPEN_LOW,
    intro: ['Em', 'G', 'D', 'A'],
    verse: ['Em', 'G', 'D', 'A'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'G', 'D', 'A'],
    outro: ['Em', 'G', 'D', 'A']
  }),
  'radio-video': makeChart({
    bpm: 130,
    note: OPEN_LOW,
    intro: ['Em', 'G', 'D', 'A'],
    verse: ['Em', 'G', 'D', 'A'],
    pre: ['C', 'G', 'D', 'Em'],
    chorus: ['C', 'G', 'D', 'Em'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'G', 'D', 'A'],
    outro: ['Em', 'G', 'D', 'A']
  }),

  // Deftones
  'around-the-fur': makeChart({
    bpm: 150,
    note: LOW,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),
  'knife-prty': makeChart({
    bpm: 120,
    note: OPEN_LOW,
    intro: ['Em', 'G', 'D', 'A'],
    verse: ['Em', 'G', 'D', 'A'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'G', 'D', 'A'],
    outro: ['Em', 'G', 'D', 'A']
  }),

  // Korn
  'twisted-transistor': makeChart({
    bpm: 130,
    note: LOW,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),
  'right-now-korn': makeChart({
    bpm: 130,
    note: LOW,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Tool
  'stinkfist': makeChart({
    bpm: 105,
    note: DROP_D,
    intro: ['D5', 'D5', 'F5', 'D5'],
    verse: ['D5', 'D5', 'G5', 'D5'],
    pre: ['D5', 'F5', 'G5', 'A5'],
    chorus: ['D5', 'F5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'D5', 'D5'],
    solo: ['D5', 'F5', 'G5', 'A5'],
    outro: ['D5', 'F5', 'G5', 'D5']
  }),
  'vicarious': makeChart({
    bpm: 105,
    note: DROP_D,
    intro: ['D5', 'D5', 'F5', 'D5'],
    verse: ['D5', 'D5', 'G5', 'D5'],
    pre: ['D5', 'F5', 'G5', 'A5'],
    chorus: ['D5', 'F5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'D5', 'D5'],
    solo: ['D5', 'F5', 'G5', 'A5'],
    outro: ['D5', 'F5', 'G5', 'D5']
  }),

  // Alice In Chains
  'bleed-the-freak': makeChart({
    bpm: 130,
    note: OPEN_LOW,
    intro: ['Em', 'G', 'D', 'A'],
    verse: ['Em', 'G', 'D', 'A'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'G', 'D', 'A'],
    outro: ['Em', 'G', 'D', 'A']
  }),
  'junkhead': makeChart({
    bpm: 100,
    note: OPEN_LOW,
    intro: ['Em', 'G', 'D', 'A'],
    verse: ['Em', 'G', 'D', 'A'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'G', 'D', 'A'],
    outro: ['Em', 'G', 'D', 'A']
  }),

  // Soundgarden
  'let-me-drown': makeChart({
    bpm: 130,
    note: LOW,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),
  'my-wave': makeChart({
    bpm: 130,
    note: LOW,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Stone Temple Pilots
  'big-empty': makeChart({
    bpm: 100,
    note: STANDARD,
    intro: ['Em', 'G', 'D', 'A'],
    verse: ['Em', 'G', 'D', 'A'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'G', 'D', 'A'],
    outro: ['Em', 'G', 'D', 'A']
  }),
  'wicked-garden': makeChart({
    bpm: 130,
    note: STANDARD,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Audioslave
  'your-time-has-come': makeChart({
    bpm: 130,
    note: OPEN_LOW,
    intro: ['Em', 'G', 'D', 'A'],
    verse: ['Em', 'G', 'D', 'A'],
    pre: ['C', 'G', 'D', 'Em'],
    chorus: ['C', 'G', 'D', 'Em'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'G', 'D', 'A'],
    outro: ['Em', 'G', 'D', 'A']
  }),
  'doesnt-remind-me': makeChart({
    bpm: 100,
    note: OPEN_LOW,
    intro: ['Em', 'G', 'D', 'A'],
    verse: ['Em', 'G', 'D', 'A'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'G', 'D', 'A'],
    outro: ['Em', 'G', 'D', 'A']
  }),

  // Disturbed
  'voices-disturbed': makeChart({
    bpm: 130,
    note: LOW,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),
  'ten-thousand-fists': makeChart({
    bpm: 120,
    note: LOW,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Limp Bizkit
  'my-generation': makeChart({
    bpm: 100,
    note: LOW,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),
  'boiler': makeChart({
    bpm: 100,
    note: OPEN_LOW,
    intro: ['Em', 'G', 'D', 'A'],
    verse: ['Em', 'G', 'D', 'A'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'G', 'D', 'A'],
    outro: ['Em', 'G', 'D', 'A']
  }),

  // Marilyn Manson
  'rock-is-dead': makeChart({
    bpm: 130,
    note: STANDARD,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),
  'the-nobodies': makeChart({
    bpm: 130,
    note: STANDARD,
    intro: ['Em', 'G', 'D', 'A'],
    verse: ['Em', 'G', 'D', 'A'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'G', 'D', 'A'],
    outro: ['Em', 'G', 'D', 'A']
  }),

  // Green Day
  'redundant': makeChart({
    bpm: 130,
    note: STANDARD,
    intro: ['D', 'A', 'G', 'D'],
    verse: ['D', 'A', 'G', 'D'],
    pre: ['D', 'A', 'Bm', 'G'],
    chorus: ['D', 'A', 'Bm', 'G'],
    bridge: ['G', 'D', 'A', 'D'],
    solo: ['D', 'A', 'G', 'D'],
    outro: ['D', 'A', 'G', 'D']
  }),
  'king-for-a-day': makeChart({
    bpm: 150,
    note: STANDARD,
    intro: ['Em', 'G', 'D', 'A'],
    verse: ['Em', 'G', 'D', 'A'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'G', 'D', 'A'],
    outro: ['Em', 'G', 'D', 'A']
  }),

  // blink-182
  'adams-song': makeChart({
    bpm: 135,
    note: STANDARD,
    intro: ['C', 'G', 'Am', 'F'],
    verse: ['C', 'G', 'Am', 'F'],
    pre: ['C', 'G', 'Am', 'F'],
    chorus: ['C', 'G', 'Am', 'F'],
    bridge: ['Am', 'F', 'C', 'G'],
    solo: ['C', 'G', 'Am', 'F'],
    outro: ['C', 'G', 'F', 'C']
  }),
  'the-rock-show': makeChart({
    bpm: 160,
    note: STANDARD,
    intro: ['D', 'A', 'G', 'D'],
    verse: ['D', 'A', 'G', 'D'],
    pre: ['D', 'A', 'Bm', 'G'],
    chorus: ['D', 'A', 'Bm', 'G'],
    bridge: ['G', 'D', 'A', 'D'],
    solo: ['D', 'A', 'G', 'D'],
    outro: ['D', 'A', 'G', 'D']
  }),

  // The Offspring
  'bad-habit': makeChart({
    bpm: 160,
    note: STANDARD,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),
  'youre-gonna-go-far-kid': makeChart({
    bpm: 130,
    note: STANDARD,
    intro: ['Em', 'G', 'D', 'A'],
    verse: ['Em', 'G', 'D', 'A'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'G', 'D', 'A'],
    outro: ['Em', 'G', 'D', 'A']
  }),

  // Foo Fighters
  'this-is-a-call': makeChart({
    bpm: 130,
    note: STANDARD,
    intro: ['E', 'A', 'D', 'A'],
    verse: ['E', 'A', 'D', 'A'],
    pre: ['E', 'A', 'D', 'A'],
    chorus: ['E', 'A', 'D', 'A'],
    bridge: ['D', 'A', 'E', 'A'],
    solo: ['E', 'A', 'D', 'A'],
    outro: ['E', 'A', 'D', 'A']
  }),
  'walk-foo-fighters': makeChart({
    bpm: 130,
    note: STANDARD,
    intro: ['E', 'A', 'D', 'A'],
    verse: ['E', 'A', 'D', 'A'],
    pre: ['E', 'A', 'D', 'A'],
    chorus: ['E', 'A', 'D', 'A'],
    bridge: ['D', 'A', 'E', 'A'],
    solo: ['E', 'A', 'D', 'A'],
    outro: ['E', 'A', 'D', 'A']
  }),

  // Staind
  'so-far-away': makeChart({
    bpm: 140,
    note: STANDARD,
    intro: ['Em', 'G', 'D', 'A'],
    verse: ['Em', 'G', 'D', 'A'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'G', 'D', 'A'],
    outro: ['Em', 'G', 'D', 'A']
  }),

  // Godsmack
  'awake-godsmack': makeChart({
    bpm: 130,
    note: LOW,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Five Finger Death Punch
  'the-bleeding': makeChart({
    bpm: 140,
    note: OPEN_LOW,
    intro: ['Em', 'G', 'D', 'A'],
    verse: ['Em', 'G', 'D', 'A'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'G', 'D', 'A'],
    outro: ['Em', 'G', 'D', 'A']
  }),
  'wrong-side-of-heaven': makeChart({
    bpm: 130,
    note: OPEN_LOW,
    intro: ['Em', 'G', 'D', 'A'],
    verse: ['Em', 'G', 'D', 'A'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'G', 'D', 'A'],
    outro: ['Em', 'G', 'D', 'A']
  }),

  // Ice Nine Kills
  'savages-ink': makeChart({
    bpm: 140,
    note: STANDARD,
    intro: ['Em', 'G', 'D', 'A'],
    verse: ['Em', 'G', 'D', 'A'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'G', 'D', 'A'],
    outro: ['Em', 'G', 'D', 'A']
  }),
  'funeral-derangements': makeChart({
    bpm: 160,
    note: LOW,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Pearl Jam
  'rearviewmirror': makeChart({
    bpm: 140,
    note: STANDARD,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),
  'elderly-woman': makeChart({
    bpm: 100,
    note: STANDARD,
    intro: ['G', 'C', 'G', 'D'],
    verse: ['G', 'C', 'G', 'D'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['C', 'G', 'D', 'Em'],
    solo: ['G', 'C', 'G', 'D'],
    outro: ['G', 'C', 'G', 'D']
  }),

  // Iron Maiden
  'the-number-of-the-beast': makeChart({
    bpm: 140,
    note: STANDARD,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Judas Priest
  'living-after-midnight': makeChart({
    bpm: 140,
    note: STANDARD,
    intro: ['E', 'E', 'D', 'A'],
    verse: ['E', 'E', 'D', 'A'],
    pre: ['E', 'D', 'A', 'E'],
    chorus: ['E', 'D', 'A', 'E'],
    bridge: ['A', 'E', 'D', 'E'],
    solo: ['E', 'E', 'D', 'A'],
    outro: ['E', 'E', 'D', 'A']
  }),

  // Motörhead
  'overkill': makeChart({
    bpm: 150,
    note: STANDARD,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Black Sabbath
  'war-pigs': makeChart({
    bpm: 80,
    note: LOW,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Ozzy Osbourne
  'bark-at-the-moon': makeChart({
    bpm: 140,
    note: STANDARD,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Guns N' Roses
  'paradise-city': makeChart({
    bpm: 100,
    note: OPEN_LOW,
    intro: ['G', 'C', 'G', 'D'],
    verse: ['G', 'C', 'G', 'D'],
    pre: ['G', 'C', 'G', 'D'],
    chorus: ['G', 'C', 'G', 'D'],
    bridge: ['Em', 'C', 'G', 'D'],
    solo: ['G', 'C', 'G', 'D'],
    outro: ['G', 'C', 'G', 'D']
  }),

  // Led Zeppelin
  'black-dog': makeChart({
    bpm: 90,
    note: STANDARD,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Van Halen
  'jump': makeChart({
    bpm: 130,
    note: STANDARD,
    intro: ['C', 'G', 'Am', 'F'],
    verse: ['C', 'G', 'Am', 'F'],
    pre: ['C', 'G', 'Am', 'F'],
    chorus: ['C', 'G', 'Am', 'F'],
    bridge: ['Am', 'F', 'C', 'G'],
    solo: ['C', 'G', 'Am', 'F'],
    outro: ['C', 'G', 'F', 'C']
  }),

  // Red Hot Chili Peppers
  'give-it-away': makeChart({
    bpm: 100,
    note: STANDARD,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Linkin Park
  'one-step-closer': makeChart({
    bpm: 105,
    note: LOW,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Papa Roach
  'between-angels-and-insects': makeChart({
    bpm: 130,
    note: LOW,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Rob Zombie
  'dragula': makeChart({
    bpm: 130,
    note: LOW,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Slayer
  'raining-blood': makeChart({
    bpm: 200,
    note: LOW,
    intro: ['E5', 'E5', 'F5', 'E5'],
    verse: ['E5', 'E5', 'G5', 'E5'],
    pre: ['E5', 'E5', 'F5', 'E5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'F5', 'G5', 'A5'],
    outro: ['E5', 'E5', 'F5', 'E5']
  }),

  // Megadeth
  'symphony-of-destruction': makeChart({
    bpm: 140,
    note: STANDARD,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Anthrax
  'caught-in-a-mosh': makeChart({
    bpm: 180,
    note: STANDARD,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Mötley Crüe
  'kickstart-my-heart': makeChart({
    bpm: 140,
    note: STANDARD,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Def Leppard
  'pour-some-sugar-on-me': makeChart({
    bpm: 130,
    note: STANDARD,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Scorpions
  'rock-you-like-a-hurricane': makeChart({
    bpm: 130,
    note: STANDARD,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Whitesnake
  'here-i-go-again': makeChart({
    bpm: 120,
    note: STANDARD,
    intro: ['G', 'C', 'G', 'D'],
    verse: ['G', 'C', 'G', 'D'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['C', 'G', 'D', 'Em'],
    solo: ['G', 'C', 'G', 'D'],
    outro: ['G', 'C', 'G', 'D']
  }),

  // Queens of the Stone Age
  'go-with-the-flow': makeChart({
    bpm: 150,
    note: LOW,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Rise Against
  'give-it-all': makeChart({
    bpm: 180,
    note: STANDARD,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Sum 41
  'still-waiting': makeChart({
    bpm: 180,
    note: STANDARD,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // My Chemical Romance
  'welcome-to-the-black-parade': makeChart({
    bpm: 90,
    note: STANDARD,
    intro: ['Em', 'G', 'D', 'A'],
    verse: ['Em', 'G', 'D', 'A'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'G', 'D', 'A'],
    outro: ['Em', 'G', 'D', 'A']
  }),

  // Evanescence
  'my-immortal': makeChart({
    bpm: 80,
    note: STANDARD,
    intro: ['Em', 'C', 'G', 'D'],
    verse: ['Em', 'C', 'G', 'D'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'C', 'G', 'D'],
    outro: ['Em', 'C', 'G', 'D']
  }),

  // Halestorm
  'love-bites-so-do-i': makeChart({
    bpm: 140,
    note: STANDARD,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  }),

  // Ghost
  'square-hammer': makeChart({
    bpm: 130,
    note: OPEN_LOW,
    intro: ['Em', 'G', 'D', 'A'],
    verse: ['Em', 'G', 'D', 'A'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'G', 'D', 'A'],
    outro: ['Em', 'G', 'D', 'A']
  }),

  // Bring Me The Horizon
  'can-you-feel-my-heart': makeChart({
    bpm: 130,
    note: OPEN_LOW,
    intro: ['Em', 'G', 'D', 'A'],
    verse: ['Em', 'G', 'D', 'A'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'G', 'D', 'A'],
    outro: ['Em', 'G', 'D', 'A']
  }),

  // Sleep Token
  'the-summoning': makeChart({
    bpm: 100,
    note: OPEN_LOW,
    intro: ['Em', 'G', 'D', 'A'],
    verse: ['Em', 'G', 'D', 'A'],
    pre: ['Em', 'C', 'G', 'D'],
    chorus: ['Em', 'C', 'G', 'D'],
    bridge: ['Am', 'Em', 'C', 'D'],
    solo: ['Em', 'G', 'D', 'A'],
    outro: ['Em', 'G', 'D', 'A']
  }),

  // Turnstile
  'mystery-turnstile': makeChart({
    bpm: 130,
    note: STANDARD,
    intro: ['E5', 'E5', 'G5', 'E5'],
    verse: ['E5', 'E5', 'F5', 'E5'],
    pre: ['E5', 'E5', 'G5', 'A5'],
    chorus: ['E5', 'E5', 'G5', 'A5'],
    bridge: ['G5', 'F5', 'E5', 'E5'],
    solo: ['E5', 'G5', 'F5', 'E5'],
    outro: ['E5', 'E5', 'G5', 'E5']
  })
};
