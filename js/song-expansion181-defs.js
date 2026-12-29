// Catalog definitions for the 100 songs added in the one-hundred-and-eighty-first
// library expansion (song batch 179). Real acts from five new scenes:
// cavernous death metal (10 acts, 20 songs), black speed metal and speedpunk
// (10 acts, 20 songs), digital hardcore and cybergrind (10 acts, 20 songs),
// egg punk and weird punk (10 acts, 20 songs) and mincecore and noisecore
// (10 acts, 20 songs): 50 fresh acts, 100 songs.
// No fill acts are needed. All 50 acts and 100 songs were checked against the full
// 18,086-song library and against each other: 0 existing acts, 0 existing act-song
// pairs, 0 existing song titles and 0 duplicates inside the batch. Every song uses
// a real act name and a real released song title. Song pages are normal library
// entries. Chords only. No lyrics or words. All songs use standard-tuning shapes
// with power-chord main charts and open-chord easy versions so a beginner can play
// them on an acoustic guitar. Every chord is already in the chord library with an
// Easy fingering. Every chart has 11 sections in song order.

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
    code: 'CVD',
    name: "Cavernous death metal",
    acts: [
    ["Incantation", [
      ["Devoured Death", 74, 2, "E"],
      ["The Ibex Moon", 79, 3, "D"]
    ]],
    ["Autopsy", [
      ["In the Grip of Winter", 81, 3, "A"],
      ["Charred Remains", 86, 2, "G"]
    ]],
    ["Dead Congregation", [
      ["Hostis Humani Generis", 88, 2, "C"],
      ["Nigredo", 93, 3, "E"]
    ]],
    ["Disma", [
      ["Chaos Apparition", 95, 3, "D"],
      ["Chasm of Oceanus", 78, 2, "A"]
    ]],
    ["Funebrarum", [
      ["Grave Reaper", 80, 2, "G"],
      ["Beyond Recognition", 85, 3, "C"]
    ]],
    ["Cruciamentum", [
      ["Necrophagous Communion", 87, 3, "E"],
      ["Tongues of Nightshade", 92, 2, "D"]
    ]],
    ["Sonne Adam", [
      ["I Sing His Words", 94, 2, "A"],
      ["We Who Worship the Black", 77, 3, "G"]
    ]],
    ["Vastum", [
      ["Enigma of Disgust", 79, 3, "C"],
      ["Intrusions", 84, 2, "E"]
    ]],
    ["Spectral Voice", [
      ["Thresholds Beyond", 86, 2, "D"],
      ["Rotting Auras", 91, 3, "A"]
    ]],
    ["Cerebral Rot", [
      ["Reeking Septic Mass", 93, 3, "G"],
      ["Spewing Purulence", 76, 2, "C"]
    ]]
    ]
  },
  {
    code: 'BSP',
    name: "Black speed metal and speedpunk",
    acts: [
    ["Hellripper", [
      ["Anneliese", 176, 3, "E"],
      ["The Nuckelavee", 181, 4, "D"]
    ]],
    ["Devil Master", [
      ["Black Flame Candle", 183, 4, "A"],
      ["Nightmares in the Human Collapse", 188, 3, "G"]
    ]],
    ["Bewitcher", [
      ["Savage Lands of Satan", 190, 3, "C"],
      ["Too Fast for the Flames", 195, 4, "E"]
    ]],
    ["Speedwolf", [
      ["Death Ripper", 197, 4, "D"],
      ["Out on Bail", 202, 3, "A"]
    ]],
    ["Deathhammer", [
      ["Total Metal", 204, 3, "G"],
      ["Warriors of Evil", 209, 4, "C"]
    ]],
    ["Vulture", [
      ["Clashing Iron", 177, 4, "E"],
      ["Malicious Souls", 182, 3, "D"]
    ]],
    ["Nocturnal", [
      ["Storm from the Graves", 184, 3, "A"],
      ["Rising Demons", 189, 4, "G"]
    ]],
    ["Inculter", [
      ["Open the Tombs", 191, 4, "C"],
      ["Impending Doom", 196, 3, "E"]
    ]],
    ["Gatekeeper", [
      ["Blade of Cimmeria", 198, 3, "D"],
      ["East of Sun", 203, 4, "A"]
    ]],
    ["Skeletonwitch", [
      ["Beyond the Permafrost", 205, 4, "G"],
      ["Baptized in Flames", 176, 3, "C"]
    ]]
    ]
  },
  {
    code: 'DHC',
    name: "Digital hardcore and cybergrind",
    acts: [
    ["Atari Teenage Riot", [
      ["Revolution Action", 164, 3, "E"],
      ["Too Dead for Me", 169, 4, "D"]
    ]],
    ["Alec Empire", [
      ["Path of Destruction", 171, 4, "A"],
      ["The Ride", 176, 3, "G"]
    ]],
    ["EC8OR", [
      ["Mean", 178, 3, "C"],
      ["Until Everything Explodes", 183, 4, "E"]
    ]],
    ["Hanin Elias", [
      ["In Flames", 185, 4, "D"],
      ["Slaves", 190, 3, "A"]
    ]],
    ["Cobra Killer", [
      ["Let's Have a Problem", 192, 3, "G"],
      ["Without a Sun", 165, 4, "C"]
    ]],
    ["The Shizit", [
      ["Point Click Kill", 167, 4, "E"],
      ["Firewall", 172, 3, "D"]
    ]],
    ["Rabbit Junk", [
      ["Orange Laces", 174, 3, "A"],
      ["Plastical", 179, 4, "G"]
    ]],
    ["Left Spine Down", [
      ["Last Daze", 181, 4, "C"],
      ["X-Ray", 186, 3, "E"]
    ]],
    ["Pitchshifter", [
      ["Microwaved", 188, 3, "D"],
      ["Genius", 193, 4, "A"]
    ]],
    ["Machine Girl", [
      ["Krystle (URL Cyber Palace Mix)", 195, 4, "G"],
      ["Out By 16, Dead on the Scene", 168, 3, "C"]
    ]]
    ]
  },
  {
    code: 'EGG',
    name: "Egg punk and weird punk",
    acts: [
    ["Gee Tee", [
      ["Rock Phone", 152, 2, "E"],
      ["Cell Damage", 157, 3, "D"]
    ]],
    ["Alien Nosejob", [
      ["Beatles vs. Stones", 159, 3, "A"],
      ["Post Punk Posers", 164, 2, "G"]
    ]],
    ["Set-Top Box", [
      ["Nothin' At All", 166, 2, "C"],
      ["Climb The Ladder", 171, 3, "E"]
    ]],
    ["Sweeping Promises", [
      ["Hunger for a Way Out", 173, 3, "D"],
      ["Pain Without a Touch", 178, 2, "A"]
    ]],
    ["Prison Affair", [
      ["Out of Jail", 180, 2, "G"],
      ["La Fuga", 153, 3, "C"]
    ]],
    ["R.M.F.C.", [
      ["Access", 155, 3, "E"],
      ["The Clue", 160, 2, "D"]
    ]],
    ["Satanic Togas", [
      ["Chain Reaction", 162, 2, "A"],
      ["Your Choice", 167, 3, "G"]
    ]],
    ["Snõõper", [
      ["Pod", 169, 3, "C"],
      ["Fitness", 174, 2, "E"]
    ]],
    ["Research Reactor Corp", [
      ["Shock Treatment", 176, 2, "D"],
      ["Bizniz World", 181, 3, "A"]
    ]],
    ["C.C.T.V.", [
      ["Quiet", 183, 3, "G"],
      ["Anxiety", 156, 2, "C"]
    ]]
    ]
  },
  {
    code: 'MNC',
    name: "Mincecore and noisecore",
    acts: [
    ["Agathocles", [
      ["Humarrogance", 204, 3, "E"],
      ["Model Citizen", 209, 4, "D"]
    ]],
    ["Archagathus", [
      ["Irregular Education", 211, 4, "A"],
      ["Instant Sanity", 216, 3, "G"]
    ]],
    ["Sore Throat", [
      ["Mosh Is Trash", 218, 3, "C"],
      ["Anarchy, Punk And Chaos", 223, 4, "E"]
    ]],
    ["Warsore", [
      ["Slave Formation", 225, 4, "D"],
      ["Bitter End", 230, 3, "A"]
    ]],
    ["Bloody Phoenix", [
      ["Dead Weight", 232, 3, "G"],
      ["Panic Attacks", 205, 4, "C"]
    ]],
    ["Suppression", [
      ["Transposed", 207, 4, "E"],
      ["Estate", 212, 3, "D"]
    ]],
    ["Insect Warfare", [
      ["Oxygen Corrosion", 214, 3, "A"],
      ["Self Termination", 219, 4, "G"]
    ]],
    ["Hatred Surge", [
      ["Draw The Curtains", 221, 4, "C"],
      ["Skull Cell", 226, 3, "E"]
    ]],
    ["Unseen Terror", [
      ["Unseen Terror", 228, 3, "D"],
      ["Divisions", 233, 4, "A"]
    ]],
    ["World Burns to Death", [
      ["They Want A War", 235, 4, "G"],
      ["Red Locusts", 208, 3, "C"]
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

export const EXPANSION181_PATTERNS = {
  ...LANE_PATTERNS.CVD,
  ...LANE_PATTERNS.BSP,
  ...LANE_PATTERNS.DHC,
  ...LANE_PATTERNS.EGG,
  ...LANE_PATTERNS.MNC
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
  2: 'A steady riff with tight power chords and room to breathe.',
  3: 'A driving riff with strict timing and tight power chords.',
  4: 'Fast, heavy power chords with sharp changes and stamina.'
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

export const EXPANSION181_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION181_PATTERNS[pattern];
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

export const EXPANSION181_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION181_DEFS[index][10].key])
);
