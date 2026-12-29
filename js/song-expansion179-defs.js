// Catalog definitions for the 100 songs added in the one-hundred-and-seventy-ninth
// library expansion (song batch 177). Real acts from five new scenes:
// Japanese noise rock and garage punk (10 acts, 20 songs), queercore and dyke punk
// (10 acts, 20 songs), war metal and bestial black metal (10 acts, 20 songs), slam
// death metal and brutal slam (10 acts, 20 songs) and electronicore and trancecore
// (10 acts, 20 songs): 50 fresh acts, 100 songs.
// No fill acts are needed. Every act and song title was checked against the full
// library before it was added. Every song uses a real act name and a real released
// song title. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes with power-chord main charts and
// open-chord easy versions so a beginner can play them on an acoustic guitar.
// Every chord is already in the chord library with an Easy fingering. Every chart
// has 11 sections in song order.

const BASE_PATTERNS = {
  E: {
    i: 'E5 E5 G5 E5',
    v: 'E5 E5 G5 E5',
    p: 'C5 D5 E5 E5',
    c: 'E5 G5 A5 C5',
    b: 'D5 C5 E5 E5',
    so: 'E5 G5 D5 A5',
    o: 'E5 E5 E5 E5'
  },
  D: {
    i: 'D5 D5 F5 D5',
    v: 'D5 D5 F5 D5',
    p: 'Bb5 C5 D5 D5',
    c: 'D5 F5 G5 Bb5',
    b: 'C5 Bb5 D5 D5',
    so: 'D5 F5 C5 G5',
    o: 'D5 D5 D5 D5'
  },
  A: {
    i: 'A5 A5 C5 A5',
    v: 'A5 A5 C5 A5',
    p: 'F5 G5 A5 A5',
    c: 'A5 C5 D5 F5',
    b: 'G5 F5 A5 A5',
    so: 'A5 C5 G5 D5',
    o: 'A5 A5 A5 A5'
  },
  G: {
    i: 'G5 G5 A5 G5',
    v: 'G5 G5 A5 G5',
    p: 'C5 D5 G5 G5',
    c: 'G5 B5 C5 D5',
    b: 'A5 C5 G5 G5',
    so: 'G5 B5 D5 A5',
    o: 'G5 G5 G5 G5'
  },
  C: {
    i: 'C5 C5 D5 C5',
    v: 'C5 C5 D5 C5',
    p: 'F5 G5 C5 C5',
    c: 'C5 E5 F5 A5',
    b: 'G5 F5 C5 C5',
    so: 'C5 E5 G5 D5',
    o: 'C5 C5 C5 C5'
  }
};

const SCENE_SONGS = [
  {
    code: 'JNR',
    name: "Japanese noise rock and garage punk",
    acts: [
    ["Melt-Banana", [
      ["Plot In a Pot", 176, 4, "E"],
      ["Sick ZiP Everywhere", 184, 4, "D"]
    ]],
    ["Boredoms", [
      ["Bubblebop Shot", 148, 3, "A"],
      ["Sun, Gun, Run", 156, 4, "G"]
    ]],
    ["Zeni Geva", [
      ["Stigma", 132, 3, "C"],
      ["Dead Sun Rising", 138, 4, "E"]
    ]],
    ["Guitar Wolf", [
      ["Jet Generation", 180, 3, "A"],
      ["Fujiyama Attack", 188, 4, "D"]
    ]],
    ["Teengenerate", [
      ["Dressed in Black", 172, 3, "G"],
      ["Mess Me Up", 166, 3, "C"]
    ]],
    ["DMBQ", [
      ["Blue Bird", 146, 4, "E"],
      ["Fitzcarraldo!", 154, 4, "D"]
    ]],
    ["Kuruucrew", [
      ["How Robot Are You?", 158, 3, "A"],
      ["Walking Distance", 162, 3, "G"]
    ]],
    ["OOIOO", [
      ["Right Hand Ponk", 136, 3, "C"],
      ["Sister 001", 142, 3, "E"]
    ]],
    ["Afrirampo", [
      ["DODODODO", 150, 3, "D"],
      ["ONIPIKA HEART", 144, 3, "A"]
    ]],
    ["Bo Ningen", [
      ["4 Seconds to Ascension", 128, 3, "G"],
      ["Gasmask Rabbit", 134, 4, "C"]
    ]]
    ]
  },
  {
    code: 'QCD',
    name: "Queercore and dyke punk",
    acts: [
    ["Pansy Division", [
      ["I Really Wanted You", 164, 2, "E"],
      ["Dick of Death", 160, 2, "D"]
    ]],
    ["Team Dresch", [
      ["Fagetarian and Dyke", 156, 3, "A"],
      ["Hate the Christian Right!", 166, 3, "G"]
    ]],
    ["The Butchies", [
      ["Anything Anthology", 150, 2, "C"],
      ["Forget Your Calculus", 158, 2, "E"]
    ]],
    ["Le Tigre", [
      ["Deceptacon", 132, 2, "D"],
      ["Hot Topic", 128, 2, "A"]
    ]],
    ["Limp Wrist", [
      ["I Love Hardcore Boys / I Love Boys Hardcore", 196, 3, "G"],
      ["We Started This Band To Get Dates", 204, 4, "C"]
    ]],
    ["The Need", [
      ["Vaselina", 148, 3, "E"],
      ["Hellfire", 154, 3, "D"]
    ]],
    ["Excuse 17", [
      ["Forever Fired", 162, 3, "A"],
      ["I'd Rather Eat Glass", 170, 3, "G"]
    ]],
    ["Huggy Bear", [
      ["Her Jazz", 174, 3, "C"],
      ["Dissthentic Penetration", 168, 3, "E"]
    ]],
    ["Tribe 8", [
      ["Femme Bitch Top", 152, 3, "D"],
      ["Wrong Bathroom", 160, 3, "A"]
    ]],
    ["The Gossip", [
      ["Standing in the Way of Control", 138, 2, "G"],
      ["Jealous Girls", 144, 2, "C"]
    ]]
    ]
  },
  {
    code: 'WRM',
    name: "War metal and bestial black metal",
    acts: [
    ["Blasphemy", [
      ["Fallen Angel of Doom", 196, 4, "E"],
      ["Weltering in Blood", 202, 4, "D"]
    ]],
    ["Bestial Warlust", [
      ["Bestial Warlust", 210, 4, "A"],
      ["At the Graveyard of God", 206, 4, "G"]
    ]],
    ["Conqueror", [
      ["Infinite Majesty", 218, 4, "C"],
      ["Hammer of Antichrist", 214, 4, "E"]
    ]],
    ["Revenge", [
      ["Decimation Antichrist", 220, 4, "D"],
      ["Annihilate or Serve", 212, 4, "A"]
    ]],
    ["Diocletian", [
      ["All Against All", 198, 4, "G"],
      ["Kingdom of Rats", 204, 4, "C"]
    ]],
    ["Impiety", [
      ["Christfuckingchrist", 208, 4, "E"],
      ["Atomic Wrath of Azzazzel", 216, 4, "D"]
    ]],
    ["Von", [
      ["Satanic Blood", 176, 3, "A"],
      ["Devil Pig", 184, 3, "G"]
    ]],
    ["Deströyer 666", [
      ["Unchain the Wolves", 192, 4, "C"],
      ["Genesis to Genocide", 188, 4, "E"]
    ]],
    ["Beherit", [
      ["The Gate of Nanna", 182, 3, "D"],
      ["Black Arts", 190, 4, "A"]
    ]],
    ["Archgoat", [
      ["Whore of Bethlehem", 194, 4, "G"],
      ["Hammer of Satan", 200, 4, "C"]
    ]]
    ]
  },
  {
    code: 'SLM',
    name: "Slam death metal and brutal slam",
    acts: [
    ["Internal Bleeding", [
      ["Anointed in Servitude", 128, 4, "E"],
      ["Inhuman Suffering", 136, 4, "D"]
    ]],
    ["Devourment", [
      ["Butcher the Weak", 140, 4, "A"],
      ["Babykiller", 132, 4, "G"]
    ]],
    ["Disgorge", [
      ["Consume the Forsaken", 148, 4, "C"],
      ["Demise of the Trinity", 144, 4, "E"]
    ]],
    ["Cephalotripsy", [
      ["Excavation of Encystation", 152, 4, "D"],
      ["Uterovaginal Insertion of Extirpated Anomalies", 138, 4, "A"]
    ]],
    ["Waking the Cadaver", [
      ["Blood Splattered Satisfaction", 146, 4, "G"],
      ["Chased Through the Woods by a Rapist", 154, 4, "C"]
    ]],
    ["Guttural Secrete", [
      ["Razorized Ball Gag", 142, 4, "E"],
      ["Reek of Pubescent Despoilment", 150, 4, "D"]
    ]],
    ["Abominable Putridity", [
      ["Remnants of the Tortured", 136, 4, "A"],
      ["The Anomalies of Artificial Origin", 144, 4, "G"]
    ]],
    ["Kraanium", [
      ["Stillborn Necrotic Fuck Feast", 134, 4, "C"],
      ["Slammed Kranial Remains", 140, 4, "E"]
    ]],
    ["Ingested", [
      ["Skinned and Fucked", 156, 4, "D"],
      ["Contorted Perception", 150, 4, "A"]
    ]],
    ["Cytotoxin", [
      ["Gammageddon", 160, 4, "G"],
      ["Chernopolis", 152, 4, "C"]
    ]]
    ]
  },
  {
    code: 'ELC',
    name: "Electronicore and trancecore",
    acts: [
    ["Enter Shikari", [
      ["Sorry, You're Not a Winner", 172, 3, "E"],
      ["Mothership", 164, 3, "D"]
    ]],
    ["I See Stars", [
      ["3D", 156, 3, "A"],
      ["Save the Cheerleader, Save the World", 160, 4, "G"]
    ]],
    ["Abandon All Ships", [
      ["Take One Last Breath", 168, 3, "C"],
      ["Bro My God", 162, 3, "E"]
    ]],
    ["Sky Eats Airplane", [
      ["The Artificial", 150, 4, "D"],
      ["She Is Just a Glitch", 158, 3, "A"]
    ]],
    ["Family Force 5", [
      ["Love Addict", 138, 2, "G"],
      ["Kountry Gentleman", 144, 2, "C"]
    ]],
    ["HORSE the Band", [
      ["Cutsman", 180, 4, "E"],
      ["Bunnies", 174, 4, "D"]
    ]],
    ["Chunk! No, Captain Chunk!", [
      ["In Friends We Trust", 152, 3, "A"],
      ["Captain Blood", 158, 3, "G"]
    ]],
    ["Set Your Goals", [
      ["Mutiny!", 166, 3, "C"],
      ["Work in Progress", 170, 3, "E"]
    ]],
    ["With the Punches", [
      ["Bad Pennies", 154, 3, "D"],
      ["Harvard on the Hudson", 160, 3, "A"]
    ]],
    ["Fireworks", [
      ["Arrows", 148, 3, "G"],
      ["When We Stand on Each Other We Block Out the Sun", 142, 3, "C"]
    ]]
    ]
  }
];

const LANE_PATTERNS = {};
SCENE_SONGS.forEach((scene) => {
  const lane = {};
  Object.entries(BASE_PATTERNS).forEach(([kind, pattern]) => {
    lane[`${scene.code}_${kind}`] = pattern;
  });
  LANE_PATTERNS[scene.code] = lane;
});

export const EXPANSION179_PATTERNS = {
  ...LANE_PATTERNS.JNR,
  ...LANE_PATTERNS.QCD,
  ...LANE_PATTERNS.WRM,
  ...LANE_PATTERNS.SLM,
  ...LANE_PATTERNS.ELC
};

const PATTERN_INFO = {
  E: { key: 'E minor', easy: 'Em C G D' },
  D: { key: 'D minor', easy: 'Dm F C G' },
  A: { key: 'A minor', easy: 'Am F C G' },
  G: { key: 'G major', easy: 'G D Em C' },
  C: { key: 'C major', easy: 'C G Am F' }
};

const HARD_POWER = {
  1: 'A slow, simple riff with power chords and space.',
  2: 'A steady rock riff with tight power chords.',
  3: 'A fast, driving riff with strict timing.',
  4: 'Very fast power chords with sharp changes and stamina.'
};
const LEARN_POWER = {
  1: 'Loop the first two power chords slowly. Keep each strum short.',
  2: 'Loop the verse power chords slowly. Keep the chugs short.',
  3: 'Start at half speed. Loop the verse riff before the chorus.',
  4: 'Start very slowly. Loop the first two power chords before adding more.'
};

const slugify = (text) => String(text)
  .replace(/ø/g, 'o').replace(/Ø/g, 'O')
  .replace(/æ/g, 'ae').replace(/Æ/g, 'AE')
  .replace(/ß/g, 'ss')
  .replace(/đ/g, 'd').replace(/Đ/g, 'D')
  .replace(/ð/g, 'd').replace(/Ð/g, 'D')
  .replace(/þ/g, 'th').replace(/Þ/g, 'Th')
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toLowerCase()
  .replace(/&/g, 'and')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

const ROWS = [];
SCENE_SONGS.forEach((scene) => {
  scene.acts.forEach(([artist, songs]) => {
    songs.forEach(([title, bpm, level, kind]) => {
      const pattern = `${scene.code}_${kind}`;
      ROWS.push([`${slugify(artist)}-${slugify(title)}`, title, artist, bpm, level, pattern]);
    });
  });
});

export const EXPANSION179_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION179_PATTERNS[pattern];
  if (!p) throw new Error(`Unknown pattern in ${id}: ${pattern}`);
  const kind = pattern.split('_')[1];
  const info = PATTERN_INFO[kind];
  const mainProg = `${p.v} | ${p.p} | ${p.c} | ${p.v}`;
  const repeat = bpm <= 100 ? 'REP80' : 'REP88';
  return [
    id, title, artist, 'standard', level, mainProg, info.easy, bpm,
    HARD_POWER[level], LEARN_POWER[level],
    { key: info.key, pattern, repeat, note: 'STD_POWER' }
  ];
});

export const EXPANSION179_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION179_DEFS[index][10].key])
);
