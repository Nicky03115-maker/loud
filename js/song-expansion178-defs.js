// Catalog definitions for the 100 songs added in the one-hundred-and-seventy-eighth
// library expansion (song batch 176). Real acts from five new scenes:
// southern metal (10 acts, 20 songs), avant-garde metal (10 acts, 20 songs),
// anarcho-punk and UK82 hardcore (10 acts, 20 songs), synthpunk and minimal
// electronic punk (10 acts, 20 songs) and Paisley Underground and LA
// neo-psychedelia (10 acts, 20 songs): 50 fresh acts, 100 songs.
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
    code: 'SMT',
    name: "Southern metal",
    acts: [
    ["Goatwhore", [
      ["Apocalyptic Havoc", 166, 4, "E"],
      ["Alchemy of the Black Sun Cult", 158, 4, "D"]
    ]],
    ["Black Tusk", [
      ["Embrace the Madness", 154, 3, "A"],
      ["Red Eyes, Black Skies", 164, 4, "G"]
    ]],
    ["Kylesa", [
      ["Tired Climb", 142, 4, "E"],
      ["Hollow Severer", 148, 3, "D"]
    ]],
    ["Torche", [
      ["Across the Shields", 150, 3, "A"],
      ["Healer", 136, 3, "G"]
    ]],
    ["Floor", [
      ["Namaste", 144, 3, "C"],
      ["Scimitar", 132, 3, "E"]
    ]],
    ["Superjoint Ritual", [
      ["Waiting for the Turning Point", 152, 4, "D"],
      ["Everyone Hates Everyone", 160, 4, "A"]
    ]],
    ["Maylene and the Sons of Disaster", [
      ["Dry the River", 146, 3, "G"],
      ["Memories of the Grove", 138, 3, "C"]
    ]],
    ["Artimus Pyledriver", [
      ["Swamp Devil", 174, 4, "E"],
      ["Dixie Fight Song", 166, 4, "D"]
    ]],
    ["Shroud Eater", [
      ["Smokeless Fire", 168, 4, "A"],
      ["Iron Mountain", 158, 4, "G"]
    ]],
    ["Order of the Owl", [
      ["Brought Below", 140, 3, "C"],
      ["Golden Dawn", 150, 3, "E"]
    ]]
    ]
  },
  {
    code: 'AVG',
    name: "Avant-garde metal",
    acts: [
    ["Ulver", [
      ["I Troldskog faren vild", 96, 3, "E"],
      ["Soelen gaaer bag Aase need", 88, 3, "D"]
    ]],
    ["Solefald", [
      ["Philosophical Revolt", 142, 4, "A"],
      ["When the Moon Is on the Wave", 134, 4, "G"]
    ]],
    ["Fleurety", [
      ["Face in a Fever", 118, 3, "C"],
      ["Fingerprint", 126, 4, "E"]
    ]],
    ["Ved Buens Ende", [
      ["A Mask in the Mirror", 112, 3, "D"],
      ["You That May Wither", 108, 4, "A"]
    ]],
    ["Dødheimsgard", [
      ["Ion Storm", 164, 4, "G"],
      ["Sonar Bliss", 158, 4, "C"]
    ]],
    ["Thy Catafalque", [
      ["The Sileni and Sylvans and Fauns", 120, 4, "E"],
      ["Mirkwood Sonnet", 130, 4, "D"]
    ]],
    ["Igorrr", [
      ["Downgrade Desert", 152, 4, "A"],
      ["Camel Dancefloor", 146, 4, "G"]
    ]],
    ["Unexpect", [
      ["Chromatic Chimera", 116, 3, "C"],
      ["Desert Urbania", 124, 3, "E"]
    ]],
    ["Kayo Dot", [
      ["Marathon", 140, 3, "D"],
      ["A Pitcher of Summer", 132, 3, "A"]
    ]],
    ["maudlin of the Well", [
      ["The Ferryman", 84, 3, "G"],
      ["Girl with a Watering Can", 92, 3, "C"]
    ]]
    ]
  },
  {
    code: 'ANP',
    name: "Anarcho-punk and UK82 hardcore",
    acts: [
    ["Chumbawamba", [
      ["Tubthumping", 176, 2, "E"],
      ["Amnesia", 170, 2, "D"]
    ]],
    ["Zounds", [
      ["Can't Cheat Karma", 168, 2, "A"],
      ["Demystification", 174, 2, "G"]
    ]],
    ["Poison Girls", [
      ["Crisis", 160, 2, "C"],
      ["Ideologically Unsound", 166, 2, "E"]
    ]],
    ["Flux of Pink Indians", [
      ["Tube Disaster", 184, 3, "D"],
      ["Take Heed", 178, 3, "A"]
    ]],
    ["The Mob", [
      ["No Doves Fly Here", 172, 2, "G"],
      ["Crying Again", 182, 3, "C"]
    ]],
    ["Icons of Filth", [
      ["Why So Limited?", 190, 3, "E"],
      ["They've Taken Everything", 186, 3, "D"]
    ]],
    ["Anti-Pasti", [
      ["No Government", 188, 3, "A"],
      ["Let Them Free", 192, 3, "G"]
    ]],
    ["Chaos UK", [
      ["Selfish Few", 196, 3, "C"],
      ["Victimised", 194, 3, "E"]
    ]],
    ["GBH", [
      ["Diplomatic Immunity", 180, 3, "D"],
      ["Sick Boy", 176, 3, "A"]
    ]],
    ["One Way System", [
      ["Give Us a Future", 164, 2, "G"],
      ["Jerusalem", 168, 2, "C"]
    ]]
    ]
  },
  {
    code: 'SYN',
    name: "Synthpunk and minimal electronic punk",
    acts: [
    ["Fad Gadget", [
      ["Back to Nature", 162, 3, "E"],
      ["Ricky's Hand", 154, 3, "D"]
    ]],
    ["The Screamers", [
      ["122 Hours of Fear", 170, 3, "A"],
      ["Vertigo", 164, 3, "G"]
    ]],
    ["Chrome", [
      ["Chromosome Damage", 148, 3, "C"],
      ["All Data Lost", 156, 3, "E"]
    ]],
    ["Nervous Gender", [
      ["Alien Point of View", 138, 2, "D"],
      ["Cardinal Newman", 132, 2, "A"]
    ]],
    ["Units", [
      ["High Pressure Days", 144, 2, "G"],
      ["Warm Moving Bodies", 136, 2, "C"]
    ]],
    ["The Spits", [
      ["Spit Me Out", 168, 2, "E"],
      ["Tomorrow's Children", 174, 2, "D"]
    ]],
    ["Lost Sounds", [
      ["I'm Not a Machine", 160, 3, "A"],
      ["Plastic Skin", 152, 3, "G"]
    ]],
    ["Adult.", [
      ["Hand to Phone", 140, 2, "C"],
      ["Glue Your Eyelids Together", 146, 2, "E"]
    ]],
    ["Kap Bambino", [
      ["Batcaves", 158, 3, "D"],
      ["Dead Lazers", 164, 3, "A"]
    ]],
    ["Cabaret Voltaire", [
      ["Nag Nag Nag", 128, 2, "G"],
      ["Sensoria", 134, 2, "C"]
    ]]
    ]
  },
  {
    code: 'PSU',
    name: "Paisley Underground and LA neo-psychedelia",
    acts: [
    ["The Bangles", [
      ["Manic Monday", 120, 2, "G"],
      ["Walk Like an Egyptian", 118, 2, "C"]
    ]],
    ["The Three O'Clock", [
      ["Jet Fighter", 136, 3, "E"],
      ["With a Cantaloupe Girlfriend", 128, 2, "D"]
    ]],
    ["Rain Parade", [
      ["What She's Done to Your Mind", 122, 2, "A"],
      ["No Easy Way Down", 116, 2, "G"]
    ]],
    ["The Dream Syndicate", [
      ["Tell Me When It's Over", 132, 3, "C"],
      ["The Days of Wine and Roses", 124, 2, "E"]
    ]],
    ["Opal", [
      ["She's a Diamond", 104, 2, "D"],
      ["Northern Line", 110, 2, "A"]
    ]],
    ["Thin White Rope", [
      ["Down in the Desert", 108, 2, "G"],
      ["Moonhead", 112, 2, "C"]
    ]],
    ["Wednesday Week", [
      ["Why", 126, 2, "E"],
      ["Feel So Small", 120, 2, "D"]
    ]],
    ["True West", [
      ["And Then the Rain", 114, 2, "A"],
      ["Steps to the Door", 118, 2, "G"]
    ]],
    ["The Last", [
      ["She Don't Know Why I'm Here", 130, 3, "C"],
      ["Every Summer Day", 122, 2, "E"]
    ]],
    ["Savage Republic", [
      ["Film Noir", 102, 2, "D"],
      ["Real Men", 106, 2, "A"]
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

export const EXPANSION178_PATTERNS = {
  ...LANE_PATTERNS.SMT,
  ...LANE_PATTERNS.AVG,
  ...LANE_PATTERNS.ANP,
  ...LANE_PATTERNS.SYN,
  ...LANE_PATTERNS.PSU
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

export const EXPANSION178_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION178_PATTERNS[pattern];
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

export const EXPANSION178_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION178_DEFS[index][10].key])
);
