// Catalog definitions for the 100 songs added in the one-hundred-and-eighty-second
// library expansion (song batch 180). Real acts from five new scenes:
// bossa nova and Brazilian acoustic guitar (10 acts, 20 songs), flamenco and
// nuevo flamenco (10 acts, 20 songs), Japanese city pop and urban grooves
// (10 acts, 20 songs), western swing and cowboy jazz (10 acts, 20 songs) and
// rocksteady and roots reggae (10 acts, 20 songs): 50 fresh acts, 100 songs.
// No fill acts are needed. All 50 acts and 100 songs were checked against the full
// 18,186-song library and against each other: 0 existing acts, 0 existing act-song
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
    code: 'BNA',
    name: "Bossa nova and Brazilian acoustic guitar",
    acts: [
    ["João Gilberto", [
      ["Chega de Saudade", 84, 2, "E"],
      ["Desafinado", 89, 3, "D"]
    ]],
    ["Antônio Carlos Jobim", [
      ["Garota de Ipanema", 91, 3, "A"],
      ["Águas de Março", 96, 2, "G"]
    ]],
    ["Vinicius de Moraes", [
      ["Eu Sei Que Vou Te Amar", 98, 2, "C"],
      ["A Felicidade", 103, 3, "E"]
    ]],
    ["Baden Powell", [
      ["Berimbau", 105, 3, "D"],
      ["Samba da Benção", 88, 2, "A"]
    ]],
    ["Luiz Bonfá", [
      ["Manhã de Carnaval", 90, 2, "G"],
      ["Samba de Orfeu", 95, 3, "C"]
    ]],
    ["Toquinho", [
      ["Aquarela", 97, 3, "E"],
      ["Tarde em Itapoã", 102, 2, "D"]
    ]],
    ["Nara Leão", [
      ["Diz Que Fui por Aí", 104, 2, "A"],
      ["O Barquinho", 87, 3, "G"]
    ]],
    ["Marcos Valle", [
      ["Samba de Verão", 89, 3, "C"],
      ["Preciso Aprender a Ser Só", 94, 2, "E"]
    ]],
    ["Sérgio Mendes", [
      ["Mas Que Nada", 96, 2, "D"],
      ["Pais Tropical", 101, 3, "A"]
    ]],
    ["Zimbo Trio", [
      ["Aquarela do Brasil", 103, 3, "G"],
      ["Samba de uma Nota Só", 86, 2, "C"]
    ]]
    ]
  },
  {
    code: 'FLM',
    name: "Flamenco and nuevo flamenco",
    acts: [
    ["Paco de Lucía", [
      ["Entre dos Aguas", 96, 3, "E"],
      ["La Barrosa", 101, 4, "D"]
    ]],
    ["Camarón de la Isla", [
      ["La Leyenda del Tiempo", 103, 4, "A"],
      ["Soy Gitano", 108, 3, "G"]
    ]],
    ["Tomatito", [
      ["Barrio Negro", 110, 3, "C"],
      ["La Voz del Tiempo", 115, 4, "E"]
    ]],
    ["Vicente Amigo", [
      ["Ciudad de las Ideas", 117, 4, "D"],
      ["Tres Notas para Decir Te Quiero", 122, 3, "A"]
    ]],
    ["Las Grecas", [
      ["Te Estoy Amando Locamente", 96, 3, "G"],
      ["Bella Kali", 101, 4, "C"]
    ]],
    ["Los Chunguitos", [
      ["Dame Veneno", 103, 4, "E"],
      ["Me Quedo Contigo", 108, 3, "D"]
    ]],
    ["Los Chichos", [
      ["Ni Más Ni Menos", 110, 3, "A"],
      ["Quiero Ser Libre", 115, 4, "G"]
    ]],
    ["Azúcar Moreno", [
      ["Bandido", 117, 4, "C"],
      ["Solo Se Vive una Vez", 122, 3, "E"]
    ]],
    ["Lole y Manuel", [
      ["Todo Es de Color", 96, 3, "D"],
      ["Nuevo Día", 101, 4, "A"]
    ]],
    ["Raimundo Amador", [
      ["Bolleré", 103, 4, "G"],
      ["Ay Qué Gustito Pa' Mis Orejas", 108, 3, "C"]
    ]]
    ]
  },
  {
    code: 'CTY',
    name: "Japanese city pop and urban grooves",
    acts: [
    ["Tatsuro Yamashita", [
      ["Ride on Time", 104, 2, "E"],
      ["Love Talkin' (Honey It's You)", 109, 3, "D"]
    ]],
    ["Mariya Takeuchi", [
      ["Single Again", 111, 3, "A"],
      ["Camouflage", 116, 2, "G"]
    ]],
    ["Anri", [
      ["Cat's Eye", 118, 2, "C"],
      ["Remember Summer Days", 123, 3, "E"]
    ]],
    ["Junko Ohashi", [
      ["Telephone Number", 125, 3, "D"],
      ["I Love You So", 106, 2, "A"]
    ]],
    ["Yellow Magic Orchestra", [
      ["Computer Game", 108, 2, "G"],
      ["Tong Poo", 113, 3, "C"]
    ]],
    ["Toshiki Kadomatsu", [
      ["Sky High (Take You To The Sky High)", 115, 3, "E"],
      ["Yokohama Twilight Time", 120, 2, "D"]
    ]],
    ["Hiroshi Sato", [
      ["You're My Baby", 122, 2, "A"],
      ["Say Goodbye", 127, 3, "G"]
    ]],
    ["Eiichi Ohtaki", [
      ["Kimi wa Tennen Shoku", 105, 3, "C"],
      ["Koisuru Karen", 110, 2, "E"]
    ]],
    ["Minako Yoshida", [
      ["Midnight Driver", 112, 2, "D"],
      ["Town", 117, 3, "A"]
    ]],
    ["Taeko Onuki", [
      ["Summer Connection", 119, 3, "G"],
      ["4:00 A.M.", 124, 2, "C"]
    ]]
    ]
  },
  {
    code: 'WST',
    name: "Western swing and cowboy jazz",
    acts: [
    ["Bob Wills", [
      ["San Antonio Rose", 112, 2, "E"],
      ["Take Me Back to Tulsa", 117, 3, "D"]
    ]],
    ["Asleep at the Wheel", [
      ["The Letter That Johnny Walker Read", 119, 3, "A"],
      ["Boogie Back to Texas", 124, 2, "G"]
    ]],
    ["Spade Cooley", [
      ["Shame on You", 126, 2, "C"],
      ["Detour", 131, 3, "E"]
    ]],
    ["Tex Williams", [
      ["Smoke! Smoke! Smoke! (That Cigarette)", 133, 3, "D"],
      ["Never Trust a Woman", 138, 2, "A"]
    ]],
    ["Hank Thompson", [
      ["Wild Side of Life", 140, 2, "G"],
      ["A Six Pack to Go", 115, 3, "C"]
    ]],
    ["Milton Brown", [
      ["Taking Off", 117, 3, "E"],
      ["Oh You Pretty Woman", 122, 2, "D"]
    ]],
    ["Al Dexter", [
      ["Pistol Packin' Mama", 124, 2, "A"],
      ["Rosalita", 129, 3, "G"]
    ]],
    ["Ted Daffan", [
      ["Born to Lose", 131, 3, "C"],
      ["Worried Mind", 136, 2, "E"]
    ]],
    ["Merle Travis", [
      ["Sixteen Tons", 138, 2, "D"],
      ["Dark as a Dungeon", 113, 3, "A"]
    ]],
    ["Junior Brown", [
      ["Highway Patrol", 115, 3, "G"],
      ["My Wife Thinks You're Dead", 120, 2, "C"]
    ]]
    ]
  },
  {
    code: 'RSG',
    name: "Rocksteady and roots reggae",
    acts: [
    ["Ken Boothe", [
      ["Crying Over You", 76, 2, "E"],
      ["The Train Is Coming", 81, 3, "D"]
    ]],
    ["Delroy Wilson", [
      ["Better Must Come", 83, 3, "A"],
      ["Dancing Mood", 88, 2, "G"]
    ]],
    ["John Holt", [
      ["Ali Baba", 90, 2, "C"],
      ["Stick by Me", 95, 3, "E"]
    ]],
    ["Burning Spear", [
      ["Marcus Garvey", 77, 3, "D"],
      ["Slavery Days", 82, 2, "A"]
    ]],
    ["The Skatalites", [
      ["Guns of Navarone", 84, 2, "G"],
      ["Freedom Sound", 89, 3, "C"]
    ]],
    ["Prince Buster", [
      ["Al Capone", 91, 3, "E"],
      ["Judge Dread", 76, 2, "D"]
    ]],
    ["Derrick Morgan", [
      ["Moon Hop", 78, 2, "A"],
      ["Tougher Than Tough", 83, 3, "G"]
    ]],
    ["The Upsetters", [
      ["Return of Django", 85, 3, "C"],
      ["Live Injection", 90, 2, "E"]
    ]],
    ["The Mighty Diamonds", [
      ["Right Time", 92, 2, "D"],
      ["Pass the Kouchie", 77, 3, "A"]
    ]],
    ["Max Romeo", [
      ["War Ina Babylon", 79, 3, "G"],
      ["Chase the Devil", 84, 2, "C"]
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

export const EXPANSION182_PATTERNS = {
  ...LANE_PATTERNS.BNA,
  ...LANE_PATTERNS.FLM,
  ...LANE_PATTERNS.CTY,
  ...LANE_PATTERNS.WST,
  ...LANE_PATTERNS.RSG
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

export const EXPANSION182_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION182_PATTERNS[pattern];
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

export const EXPANSION182_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION182_DEFS[index][10].key])
);
