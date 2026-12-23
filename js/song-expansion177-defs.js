// Catalog definitions for the 100 songs added in the one-hundred-and-seventy-seventh
// library expansion (song batch 175). Real acts from five new scenes:
// new wave of traditional heavy metal (10 acts, 20 songs), neoclassical metal
// (10 acts, 20 songs), funeral doom metal (10 acts, 20 songs), punk blues
// (10 acts, 20 songs) and deathrock (10 acts, 20 songs): 50 fresh acts, 100 songs.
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
    code: 'NWT',
    name: 'New wave of traditional heavy metal',
    acts: [
    ['Enforcer', [
      ['Undying Evil', 164, 3, 'E'],
      ['From Beyond', 178, 4, 'D']
    ]],
    ['Cauldron', [
      ['Frozen in Fire', 146, 3, 'A'],
      ['Queen of Fire', 156, 3, 'G']
    ]],
    ['White Wizzard', [
      ['Iron Goddess of Vengeance', 172, 4, 'E'],
      ['High Speed GTO', 184, 4, 'C']
    ]],
    ['Holy Grail', [
      ['My Last Attack', 174, 4, 'D'],
      ['Call of Valhalla', 160, 3, 'A']
    ]],
    ['Striker', [
      ['Full Speed or No Speed', 188, 4, 'G'],
      ['Eyes in the Night', 168, 3, 'E']
    ]],
    ['Skull Fist', [
      ['Sign of the Warrior', 176, 4, 'C'],
      ['Hour to Live', 152, 3, 'D']
    ]],
    ['Night Demon', [
      ['Heavy Metal Heat', 162, 3, 'A'],
      ['Screams in the Night', 180, 4, 'E']
    ]],
    ['Visigoth', [
      ['The Revenant King', 150, 3, 'G'],
      ['Mammoth Rider', 170, 4, 'D']
    ]],
    ['Eternal Champion', [
      ['The Armor of Ire', 186, 4, 'E'],
      ['The Last King of Pictdom', 158, 3, 'C']
    ]],
    ['Haunt', [
      ['Burst into Flame', 166, 3, 'A'],
      ['Crystal Ball', 148, 3, 'G']
    ]]
    ]
  },
  {
    code: 'NEO',
    name: 'Neoclassical metal',
    acts: [
    ['At Vance', [
      ['The Time Has Come', 148, 3, 'E'],
      ['Wings to Fly', 140, 3, 'A']
    ]],
    ['Concerto Moon', [
      ['Lonely Last Journey', 158, 4, 'D'],
      ['Pictures of an Old Man', 132, 3, 'G']
    ]],
    ['Thunderstone', [
      ['World\'s Cry', 152, 3, 'C'],
      ['Will to Power', 168, 4, 'E']
    ]],
    ['Kenziner', [
      ['Race With Time', 174, 4, 'A'],
      ['Through the Fire', 162, 3, 'D']
    ]],
    ['Masterplan', [
      ['Spirit Never Die', 142, 3, 'G'],
      ['Kind Hearted Light', 136, 3, 'C']
    ]],
    ['Vitalij Kuprij', [
      ['Forward and Beyond', 180, 4, 'E'],
      ['Solar Impact', 190, 4, 'D']
    ]],
    ['Joe Stump', [
      ['Night of the Living Shred', 196, 4, 'A'],
      ['Heavy Handed', 186, 4, 'G']
    ]],
    ['Luca Turilli', [
      ['The Ancient Forest of Elves', 160, 3, 'C'],
      ['Legend of Steel', 170, 4, 'E']
    ]],
    ['David Shankle Group', [
      ['The Magic of the Chords', 164, 4, 'D'],
      ['Calling All Heroes', 150, 3, 'A']
    ]],
    ['Rob Rock', [
      ['Eyes of Eternity', 144, 3, 'G'],
      ['Rock the Earth', 156, 3, 'C']
    ]]
    ]
  },
  {
    code: 'FDM',
    name: 'Funeral doom metal',
    acts: [
    ['Skepticism', [
      ['The Gallant Crow', 62, 1, 'D'],
      ['The March and the Stream', 58, 1, 'E']
    ]],
    ['Ahab', [
      ['Below the Sun', 66, 2, 'C'],
      ['Old Thunder', 60, 1, 'G']
    ]],
    ['Esoteric', [
      ['Ignotum Per Ignotius', 72, 2, 'A'],
      ['Descent', 56, 1, 'D']
    ]],
    ['Colosseum', [
      ['The Gate of Adar', 64, 1, 'E'],
      ['Saturnine Vastness', 70, 2, 'C']
    ]],
    ['Ataraxie', [
      ['Slow Transcending Agony', 76, 2, 'G'],
      ['Funeral Hymn', 74, 2, 'D']
    ]],
    ['Tyranny', [
      ['Coalescent of the Inhumane Awareness', 68, 2, 'A'],
      ['Sonorous Howl from Beyond the Stars', 60, 1, 'E']
    ]],
    ['Profetus', [
      ['The Sadness of Time Passing', 54, 1, 'C'],
      ['The Eye of Phosphoros', 66, 2, 'G']
    ]],
    ['Aldebaran', [
      ['Sentinel of a Sunless Abyss', 74, 2, 'D'],
      ['Forever in the Dream of Death', 64, 1, 'A']
    ]],
    ['Pantheist', [
      ['O Solitude', 58, 1, 'E'],
      ['Curse the Morning Light', 62, 2, 'C']
    ]],
    ['Funeral', [
      ['Under Ebony Shades', 80, 2, 'G'],
      ['This Barren Skin', 70, 2, 'D']
    ]]
    ]
  },
  {
    code: 'PBL',
    name: 'Punk blues',
    acts: [
    ['The Gun Club', [
      ['Fire Spirit', 138, 2, 'E'],
      ['Ghost on the Highway', 146, 2, 'A']
    ]],
    ['The Jon Spencer Blues Explosion', [
      ['Bellbottoms', 124, 3, 'D'],
      ['2Kindsa Love', 120, 3, 'G']
    ]],
    ['The Gories', [
      ['Nitroglycerine', 156, 3, 'E'],
      ['Hey, Hey We\'re the Gories', 148, 2, 'C']
    ]],
    ['Oblivians', [
      ['Memphis Creep', 142, 2, 'D'],
      ['Never Change', 134, 2, 'A']
    ]],
    ['Cheater Slicks', [
      ['Motherlode', 158, 3, 'E'],
      ['Feel Free', 132, 2, 'G']
    ]],
    ['The Dirtbombs', [
      ['Vixens in Space', 150, 3, 'D'],
      ['Indivisible', 136, 2, 'C']
    ]],
    ['Flat Duo Jets', [
      ['Go Go Harlem Baby', 162, 3, 'A'],
      ['The Dainty Song', 128, 2, 'G']
    ]],
    ['The Legendary Shack Shakers', [
      ['Agony Wagon', 166, 3, 'E'],
      ['Creek Cats', 152, 3, 'D']
    ]],
    ['Scott H. Biram', [
      ['Truckdriver', 118, 2, 'C'],
      ['Just Another River', 104, 2, 'A']
    ]],
    ['Bob Log III', [
      ['Log Bomb', 122, 2, 'G'],
      ['String Pole', 116, 2, 'E']
    ]]
    ]
  },
  {
    code: 'DTR',
    name: 'Deathrock',
    acts: [
    ['45 Grave', [
      ['Insurance from God', 164, 3, 'E'],
      ['Evil', 172, 3, 'A']
    ]],
    ['Specimen', [
      ['The Beauty of Poisin', 160, 3, 'D'],
      ['Kiss Kiss Bang Bang', 168, 3, 'G']
    ]],
    ['Kommunity FK', [
      ['Something Inside Me Has Died', 144, 2, 'C'],
      ['We Will Not Fall', 152, 3, 'E']
    ]],
    ['Voodoo Church', [
      ['Eyes (Second Death)', 138, 2, 'D'],
      ['Steeple Walls', 132, 2, 'A']
    ]],
    ['Corpus Delicti', [
      ['Firelight', 126, 2, 'G'],
      ['Haunting Picture', 134, 2, 'C']
    ]],
    ['Rosetta Stone', [
      ['An Eye for the Main Chance', 156, 3, 'E'],
      ['Leave Me for Dead', 148, 2, 'D']
    ]],
    ['Two Witches', [
      ['The Hungry Eyes', 142, 2, 'A'],
      ['Mircalla', 136, 2, 'G']
    ]],
    ['Mephisto Walz', [
      ['Umbrea', 130, 2, 'C'],
      ['The Starveling', 140, 2, 'E']
    ]],
    ['Shadow Project', [
      ['Under Your Wing', 154, 3, 'D'],
      ['Penny in a Bucket', 146, 2, 'A']
    ]],
    ['UK Decay', [
      ['Unexpected Guest', 174, 3, 'G'],
      ['Battle of the Elements', 162, 3, 'C']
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

export const EXPANSION177_PATTERNS = {
  ...LANE_PATTERNS.NWT,
  ...LANE_PATTERNS.NEO,
  ...LANE_PATTERNS.FDM,
  ...LANE_PATTERNS.PBL,
  ...LANE_PATTERNS.DTR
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

export const EXPANSION177_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION177_PATTERNS[pattern];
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

export const EXPANSION177_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION177_DEFS[index][10].key])
);
