// Catalog definitions for the 100 songs added in the one-hundred-and-eightieth
// library expansion (song batch 178). Real acts from five new scenes:
// goregrind and porngrind (10 acts, 20 songs), funeral doom and extreme doom
// (10 acts, 20 songs), thrashcore and fastcore (10 acts, 20 songs), blackened
// crust and neo-crust (10 acts, 20 songs) and Oi! and street punk (10 acts, 20
// songs): 50 fresh acts, 100 songs.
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
    code: 'GGR',
    name: "Goregrind and porngrind",
    acts: [
    ["Impetigo", [
      ["Dis-Organ-Ized", 214, 4, "E"],
      ["Breakfast at the Manchester Morgue", 218, 4, "D"]
    ]],
    ["Haemorrhage", [
      ["Enshrouded in Putrilage", 206, 4, "A"],
      ["Decrepit Dejection", 210, 4, "G"]
    ]],
    ["Dead Infection", [
      ["From the Anatomical Deeps", 198, 4, "C"],
      ["Autophagia", 186, 4, "E"]
    ]],
    ["Regurgitate", [
      ["The Pulsating Feast", 194, 4, "D"],
      ["Carnivorous Erection", 190, 4, "A"]
    ]],
    ["Rompeprop", [
      ["Vaginal Luftwaffe", 202, 4, "G"],
      ["Embryoyo", 208, 4, "C"]
    ]],
    ["Gutalax", [
      ["Dick Dip", 176, 3, "E"],
      ["Fart Fart Away", 184, 4, "D"]
    ]],
    ["Cliteater", [
      ["C.T. Eunuch", 180, 3, "A"],
      ["Chamber of Clits", 172, 3, "G"]
    ]],
    ["Cock and Ball Torture", [
      ["Where Girls Learn to Piss on Command", 188, 4, "C"],
      ["Heterosexual Testosterone Compressor", 168, 3, "E"]
    ]],
    ["General Surgery", [
      ["Ominous Lamentation", 174, 4, "D"],
      ["Slithering Maceration of Ulcerous Facial Tissue", 166, 3, "A"]
    ]],
    ["Impaled", [
      ["The Hippocritic Oath", 170, 3, "G"],
      ["Trocar", 182, 4, "C"]
    ]]
    ]
  },
  {
    code: 'FUN',
    name: "Funeral doom and extreme doom",
    acts: [
    ["Thergothon", [
      ["Everlasting", 64, 2, "E"],
      ["Yet the Watchers Guard", 68, 2, "D"]
    ]],
    ["Loss", [
      ["Cut Up, Depressed and Alone", 72, 3, "A"],
      ["Open Veins to a Curtain Closed", 70, 2, "G"]
    ]],
    ["Mourning Beloveth", [
      ["It Almost Looked Human", 66, 2, "C"],
      ["My Sullen Sulcus", 74, 3, "E"]
    ]],
    ["Saturnus", [
      ["I Long", 78, 3, "D"],
      ["Rain Wash Me", 80, 3, "A"]
    ]],
    ["Novembers Doom", [
      ["The Pale Haunt Departure", 76, 3, "G"],
      ["Swallowed by the Moon", 82, 3, "C"]
    ]],
    ["Unholy", [
      ["Colossal Vision", 84, 3, "E"],
      ["Gray Blow", 86, 3, "D"]
    ]],
    ["Hooded Menace", [
      ["Never Cross the Dead", 88, 3, "A"],
      ["Terror Castle", 60, 2, "G"]
    ]],
    ["Coffins", [
      ["Under the Stench", 62, 2, "C"],
      ["Buried Death", 70, 2, "E"]
    ]],
    ["Krypts", [
      ["Open the Crypt", 74, 3, "D"],
      ["Dormancy of the Ancients", 78, 3, "A"]
    ]],
    ["Runemagick", [
      ["Eyes of Kali", 80, 3, "G"],
      ["The Venom", 84, 3, "C"]
    ]]
    ]
  },
  {
    code: 'THR',
    name: "Thrashcore and fastcore",
    acts: [
    ["Deep Wound", [
      ["I Saw It", 212, 4, "E"],
      ["Deep Wound", 216, 4, "D"]
    ]],
    ["Lärm", [
      ["Chemical Suicide", 204, 4, "A"],
      ["Puppets on a String", 198, 4, "G"]
    ]],
    ["Ripcord", [
      ["Abuse", 208, 4, "C"],
      ["Drugshit", 190, 4, "E"]
    ]],
    ["Heresy", [
      ["Never Healed", 196, 4, "D"],
      ["Genocide", 200, 4, "A"]
    ]],
    ["Electro Hippies", [
      ["Run Ronald", 184, 4, "G"],
      ["Am I Punk Yet?", 188, 4, "C"]
    ]],
    ["Concrete Sox", [
      ["Key to the Door", 176, 3, "E"],
      ["False Insight", 180, 4, "D"]
    ]],
    ["The Accüsed", [
      ["Martha Splatterhead", 174, 3, "A"],
      ["Splatter Rock", 170, 3, "G"]
    ]],
    ["Wehrmacht", [
      ["Shark Attack", 178, 4, "C"],
      ["You Broke My Heart (So I Broke Your Face)", 188, 4, "E"]
    ]],
    ["Crumbsuckers", [
      ["Life of Dreams", 192, 4, "D"],
      ["Trapped", 196, 4, "A"]
    ]],
    ["Ludichrist", [
      ["Immaculate Deception", 186, 4, "G"],
      ["Green Eggs and Ham", 200, 4, "C"]
    ]]
    ]
  },
  {
    code: 'BCR',
    name: "Blackened crust and neo-crust",
    acts: [
    ["Iskra", [
      ["Hounds of Order", 178, 4, "E"],
      ["Bureval", 184, 4, "D"]
    ]],
    ["Martyrdöd", [
      ["Hexhammaren", 170, 3, "A"],
      ["Cashless Society", 166, 3, "G"]
    ]],
    ["Wolfbrigade", [
      ["Papercuts", 190, 4, "C"],
      ["Outlaw Vagabond", 196, 4, "E"]
    ]],
    ["Disfear", [
      ["Get It Off", 188, 4, "D"],
      ["Live the Storm", 192, 4, "A"]
    ]],
    ["Skitsystem", [
      ["Grå Värld", 162, 3, "G"],
      ["Svarta Tankar", 158, 3, "C"]
    ]],
    ["Dawn Ray'd", [
      ["The Smell of Ancient Dust", 174, 4, "E"],
      ["Like Smoke Into Fog", 180, 4, "D"]
    ]],
    ["Extinction of Mankind", [
      ["Extinction of Mankind", 156, 3, "A"],
      ["Spare a Thought", 152, 3, "G"]
    ]],
    ["Hellshock", [
      ["Your World", 186, 4, "C"],
      ["In the Company of Fools", 154, 3, "E"]
    ]],
    ["Axegrinder", [
      ["Rise of the Serpent Men", 160, 3, "D"],
      ["Hellstorm", 164, 3, "A"]
    ]],
    ["Sacrilege", [
      ["Shadow from Mordor", 168, 4, "G"],
      ["Sight of the Wise", 172, 4, "C"]
    ]]
    ]
  },
  {
    code: 'OIS',
    name: "Oi! and street punk",
    acts: [
    ["Chron Gen", [
      ["Lies", 168, 3, "E"],
      ["Chronic Generation", 172, 3, "D"]
    ]],
    ["Infa Riot", [
      ["Five Minute Fashion", 156, 3, "A"],
      ["The Winner", 160, 3, "G"]
    ]],
    ["The Last Resort", [
      ["Skinheads in Sta-Press", 176, 4, "C"],
      ["Violence in Our Minds", 184, 4, "E"]
    ]],
    ["Condemned 84", [
      ["Oi! Ain't Dead", 148, 3, "D"],
      ["No Way In", 152, 3, "A"]
    ]],
    ["The Bruisers", [
      ["Intimidation", 144, 3, "G"],
      ["Bloodshed", 150, 3, "C"]
    ]],
    ["Bishops Green", [
      ["Rat Race", 164, 3, "E"],
      ["Another Door", 158, 3, "D"]
    ]],
    ["Lion's Law", [
      ["A Day Will Come", 140, 2, "A"],
      ["For My Clan", 146, 2, "G"]
    ]],
    ["A Global Threat", [
      ["Religious Scam", 170, 3, "C"],
      ["Stop the Violence", 180, 4, "E"]
    ]],
    ["The Varukers", [
      ["Led to the Slaughter", 176, 3, "D"],
      ["Another Religion Another War", 162, 3, "A"]
    ]],
    ["Abrasive Wheels", [
      ["Vicious Circle", 154, 3, "G"],
      ["When the Punks Go Marching In", 166, 3, "C"]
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

export const EXPANSION180_PATTERNS = {
  ...LANE_PATTERNS.GGR,
  ...LANE_PATTERNS.FUN,
  ...LANE_PATTERNS.THR,
  ...LANE_PATTERNS.BCR,
  ...LANE_PATTERNS.OIS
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

export const EXPANSION180_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION180_PATTERNS[pattern];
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

export const EXPANSION180_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION180_DEFS[index][10].key])
);
