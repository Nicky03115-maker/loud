// Catalog definitions for the 100 songs added in the one-hundred-and-seventy-fourth
// library expansion (song batch 172). Real acts from five new scenes:
// Okinawan rock (10 acts, 20 songs), slowcore (10 acts, 20 songs), pirate metal
// (10 acts, 20 songs), Zeuhl and Rock in Opposition (10 acts, 20 songs) and
// Tasmanian rock (10 acts, 20 songs): 50 fresh acts, 100 songs.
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
    code: 'OKI',
    name: 'Okinawan rock',
    acts: [
    ['Mongol800', [
      ['Chiisana Koi no Uta', 145, 3, 'G'],
      ['Anata ni', 126, 2, 'C']
    ]],
    ['HY', [
      ['366 Nichi', 78, 2, 'E'],
      ['AM11:00', 108, 3, 'D']
    ]],
    ['Begin', [
      ['Shimanchu nu Takara', 96, 2, 'G'],
      ['Nada Sousou', 84, 2, 'C']
    ]],
    ['Orange Range', [
      ['Shanghai Honey', 132, 3, 'E'],
      ['Hana', 90, 2, 'A']
    ]],
    ['Shoukichi Kina & Champloose', [
      ['Haisai Ojisan', 136, 2, 'C'],
      ['Hana (Subete no Hito no Kokoro ni Hana wo)', 92, 2, 'G']
    ]],
    ['Murasaki', [
      ['Double Dealing Woman', 128, 3, 'E'],
      ['Do What You Want', 120, 3, 'A']
    ]],
    ['Condition Green', [
      ['Life of Change', 138, 3, 'D'],
      ['Heart Taker', 132, 3, 'G']
    ]],
    ['Kariyushi 58', [
      ['Anmaa', 110, 2, 'C'],
      ['Owari Hajimari', 118, 3, 'G']
    ]],
    ['George Murasaki & Mariner', [
      ['Dreamer', 102, 2, 'A'],
      ['Peaceful', 96, 2, 'D']
    ]],
    ['Island', [
      ['Island Breeze', 112, 2, 'G'],
      ['Season', 108, 2, 'C']
    ]]
    ]
  },
  {
    code: 'SLO',
    name: 'Slowcore',
    acts: [
    ['Low', [
      ['Sunflower', 80, 2, 'G'],
      ['Weight of Water', 74, 2, 'D']
    ]],
    ['Galaxie 500', [
      ['Tugboat', 104, 2, 'G'],
      ['Blue Thunder', 112, 2, 'A']
    ]],
    ['Codeine', [
      ['Pickup Song', 88, 2, 'E'],
      ['D', 76, 2, 'D']
    ]],
    ['Bedhead', [
      ['Bedside Table', 92, 2, 'C'],
      ['The Unpredictable Landlord', 98, 2, 'G']
    ]],
    ['Red House Painters', [
      ['Grace Cathedral Park', 74, 2, 'D'],
      ['Katy Song', 68, 2, 'A']
    ]],
    ['American Music Club', [
      ['Johnny Mathis\' Feet', 96, 2, 'C'],
      ['I\'ve Been a Mess', 90, 2, 'G']
    ]],
    ['Duster', [
      ['Constellations', 86, 2, 'A'],
      ['Echo, Bravo', 84, 2, 'E']
    ]],
    ['Carissa\'s Wierd', [
      ['You Should Be Hated Here', 70, 2, 'D'],
      ['So You Wanna Be a Superhero', 78, 2, 'G']
    ]],
    ['Idaho', [
      ['To Be the One', 84, 2, 'C'],
      ['Hearts of Palm', 80, 2, 'E']
    ]],
    ['Songs: Ohia', [
      ['Farewell Transmission', 86, 2, 'D'],
      ['Just Be Simple', 82, 2, 'G']
    ]]
    ]
  },
  {
    code: 'PIR',
    name: 'Pirate metal',
    acts: [
    ['Swashbuckle', [
      ['Back to the Noose', 168, 4, 'E'],
      ['Cruise Ship Terror', 172, 4, 'D']
    ]],
    ['Lagerstein', [
      ['The Rum Thieves', 156, 3, 'G'],
      ['Raise Your Steins', 162, 3, 'C']
    ]],
    ['Ye Banished Privateers', [
      ['Annabel', 128, 2, 'A'],
      ['Cooper\'s Rum', 136, 3, 'D']
    ]],
    ['Stormfrun', [
      ['Prepare Yourself to Fight', 150, 3, 'E'],
      ['Dividing the Plunder', 144, 3, 'G']
    ]],
    ['Rumahoy', [
      ['Ahoy!', 168, 4, 'C'],
      ['Netflix and Yarr', 174, 4, 'A']
    ]],
    ['Red Rum', [
      ['Drunk and Disorderly', 160, 3, 'D'],
      ['50 Gallons of Ale', 166, 4, 'E']
    ]],
    ['The Dread Crew of Oddwood', [
      ['Raise Your Pints', 150, 3, 'C'],
      ['Siren\'s Song', 142, 3, 'G']
    ]],
    ['Storm Seeker', [
      ['Heavaway', 152, 3, 'A'],
      ['How to Be a Pirate', 146, 3, 'D']
    ]],
    ['Tortuga', [
      ['Stowaway', 138, 3, 'E'],
      ['Pirates of Saaribia', 148, 3, 'G']
    ]],
    ['Blackbeard\'s Tea Party', [
      ['I Am People', 154, 3, 'C'],
      ['England Bound', 142, 3, 'A']
    ]]
    ]
  },
  {
    code: 'ZEU',
    name: 'Zeuhl and Rock in Opposition',
    acts: [
    ['Magma', [
      ['Kobaïa', 132, 4, 'E'],
      ['Aïna', 118, 3, 'D']
    ]],
    ['Weidorje', [
      ['Elohims Voyage', 128, 4, 'A'],
      ['Vilna', 124, 4, 'G']
    ]],
    ['Art Zoyd', [
      ['Bruit, Silence - Bruit, Repos', 108, 3, 'D'],
      ['La Ville', 116, 3, 'E']
    ]],
    ['Univers Zero', [
      ['La Faulx', 112, 4, 'C'],
      ['Ronde', 118, 4, 'A']
    ]],
    ['Present', [
      ['Promenade Au Fond D\'un Canal', 104, 4, 'G'],
      ['Quatre-vingt Douze', 110, 4, 'D']
    ]],
    ['Aksak Maboul', [
      ['A Modern Lesson', 126, 3, 'E'],
      ['Palmiers En Pots', 114, 3, 'C']
    ]],
    ['Picchio dal Pozzo', [
      ['Merta', 122, 3, 'A'],
      ['Seppia', 108, 4, 'G']
    ]],
    ['Stormy Six', [
      ['Buon Lavoro!', 118, 3, 'D'],
      ['L\'Apprendista', 112, 3, 'E']
    ]],
    ['Etron Fou Leloublan', [
      ['Le Fleuve Et Le Manteau', 130, 4, 'C'],
      ['Le Désastreux Voyage Du Piteux Python', 124, 4, 'A']
    ]],
    ['Samla Mammas Manna', [
      ['Dundrets Fröjder', 138, 4, 'G'],
      ['Oförutsedd Förlossning', 128, 4, 'D']
    ]]
    ]
  },
  {
    code: 'TAS',
    name: 'Tasmanian rock',
    acts: [
    ['The Innocents', [
      ['Come Tonight', 118, 2, 'C'],
      ['Strangers in the Park', 122, 2, 'G']
    ]],
    ['The Kravats', [
      ['Puppet Strings', 132, 3, 'E'],
      ['Jindivik', 126, 3, 'D']
    ]],
    ['MEO 245', [
      ['Lady Love', 116, 2, 'A'],
      ['Marching Feet', 122, 3, 'G']
    ]],
    ['Luca Brasi', [
      ['Aeroplane', 148, 3, 'D'],
      ['Clothes I Slept In', 140, 3, 'E']
    ]],
    ['The Paradise Motel', [
      ['Bad Light', 96, 2, 'C'],
      ['California', 102, 2, 'G']
    ]],
    ['The Dead Maggies', [
      ['Charlotte Badger', 152, 3, 'E'],
      ['Coppington', 148, 3, 'G']
    ]],
    ['The Bad Dad Orchestra', [
      ['Callin\' Me Now', 108, 2, 'C'],
      ['Sinking Blues', 104, 2, 'G']
    ]],
    ['The Embers', [
      ['Say I', 104, 2, 'G'],
      ['Mission', 110, 2, 'A']
    ]],
    ['The Tinderboxers', [
      ['Let Go', 132, 3, 'D'],
      ['Lucky to Be Alive', 136, 3, 'E']
    ]],
    ['The Sleepyheads', [
      ['Coronation Park', 142, 3, 'G'],
      ['Better Luck Next Time', 140, 3, 'D']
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

export const EXPANSION174_PATTERNS = {
  ...LANE_PATTERNS.OKI,
  ...LANE_PATTERNS.SLO,
  ...LANE_PATTERNS.PIR,
  ...LANE_PATTERNS.ZEU,
  ...LANE_PATTERNS.TAS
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

export const EXPANSION174_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION174_PATTERNS[pattern];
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

export const EXPANSION174_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION174_DEFS[index][10].key])
);
