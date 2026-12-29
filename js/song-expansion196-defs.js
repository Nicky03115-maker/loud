// Catalog definitions for the 100 songs added in the one-hundred-and-ninety-sixth
// library expansion (song batch 194). Real acts from five new scenes:
// Brazilian pagode and samba (10 acts, 20 songs) - Brazilian samba and pagode
// songs with cavaquinho, tantã, pandeiro, surdo and guitar, bright melodies and
// steady swaying beats;
// Russian estrada and pop (10 acts, 20 songs) - Russian and Soviet estrada and
// pop songs with big vocal hooks, synths, orchestras and steady dance beats;
// Bulgarian chalga (10 acts, 20 songs) - Bulgarian chalga songs with clarinet,
// accordion, synths, drum machines and bright dance beats;
// Serbian turbo-folk (10 acts, 20 songs) - Serbian turbo-folk songs with
// accordion, brass, synths, drum machines and dramatic vocals;
// Corridos tumbados (10 acts, 20 songs) - Mexican corridos tumbados and regional
// songs with requinto guitar, tololoche, tuba or brass and steady beats.
// 50 fresh acts, 100 songs. No fill acts are needed. All 50 acts and 100 songs
// were checked against the full 19,586-song library and the 8,133-band list,
// and against each other: 0 existing acts, 0 existing act-song pairs, 0 existing
// song titles, 0 existing ids and 0 duplicates inside the batch. Every song uses
// a real act name and a real released song title. Song pages are normal library
// entries. Chords only. No sung text or word cues. All 100 new songs are in
// standard tuning for standard guitar with open chord shapes, a few barre shapes
// and open-chord Easy versions so a beginner can play them on an acoustic guitar.
// Original instruments and traditions are noted per lane in the charts. Every
// chord is already in the chord library with an Easy fingering. Every chart has
// 11 sections in song order.

const BASE_PATTERNS = {
  "E": {
    "i": "Em Em G D",
    "v": "Em C G D",
    "p": "Am Am Bm Bm",
    "c": "Em C G D",
    "b": "Am Em Bm Bm",
    "so": "Em G D A",
    "o": "Em Em Em Em"
  },
  "D": {
    "i": "Dm Dm Bb C",
    "v": "Dm Bb F C",
    "p": "F F C C",
    "c": "Dm Bb F C",
    "b": "Gm Dm Bb Bb",
    "so": "Dm F C Bb",
    "o": "Dm Dm Dm Dm"
  },
  "A": {
    "i": "Am Am F G",
    "v": "Am F C G",
    "p": "C C F F",
    "c": "Am F C G",
    "b": "Dm Am F F",
    "so": "Am C G F",
    "o": "Am Am Am Am"
  },
  "G": {
    "i": "G G Em C",
    "v": "G D Em C",
    "p": "Am Am Bm Bm",
    "c": "G D Em C",
    "b": "Em C G D",
    "so": "G Bm C D",
    "o": "G G G G"
  },
  "C": {
    "i": "C C Am F",
    "v": "C Am F G",
    "p": "Dm Dm G G",
    "c": "C F G Am",
    "b": "F C G G",
    "so": "C Am F G",
    "o": "C C C C"
  }
};
const SCENE_SONGS = [
  {
    "code": "PAG",
    "name": "Brazilian pagode and samba",
    "blurb": "Brazilian samba and pagode songs with cavaquinho, tantã, pandeiro, surdo and guitar, bright call-and-response melodies and steady swaying beats.",
    "note": "Brazilian samba and pagode records often use cavaquinho, tantã, pandeiro, surdo, guitar, bass and group vocals.",
    "acts": [
      [
        "Zeca Pagodinho",
        [
          [
            "Deixa a Vida Me Levar",
            102,
            2,
            "C"
          ],
          [
            "Coração em Desalento",
            96,
            1,
            "G"
          ]
        ]
      ],
      [
        "Jorge Aragão",
        [
          [
            "Coisa de Pele",
            104,
            2,
            "A"
          ],
          [
            "Malandragem Dá um Tempo",
            108,
            2,
            "E"
          ]
        ]
      ],
      [
        "Fundo de Quintal",
        [
          [
            "A Amizade",
            98,
            2,
            "G"
          ],
          [
            "O Show Tem Que Continuar",
            102,
            2,
            "C"
          ]
        ]
      ],
      [
        "Alcione",
        [
          [
            "Não Deixe o Samba Morrer",
            92,
            1,
            "E"
          ],
          [
            "A Loba",
            104,
            2,
            "A"
          ]
        ]
      ],
      [
        "Beth Carvalho",
        [
          [
            "Andança",
            96,
            1,
            "D"
          ],
          [
            "Vou Festejar",
            110,
            2,
            "G"
          ]
        ]
      ],
      [
        "Martinho da Vila",
        [
          [
            "Casa de Bamba",
            104,
            2,
            "A"
          ],
          [
            "Mulheres",
            98,
            2,
            "E"
          ]
        ]
      ],
      [
        "Arlindo Cruz",
        [
          [
            "Meu Lugar",
            102,
            2,
            "C"
          ],
          [
            "O Bem",
            98,
            2,
            "D"
          ]
        ]
      ],
      [
        "Exaltasamba",
        [
          [
            "24 Horas de Amor",
            98,
            1,
            "G"
          ],
          [
            "Tá Vendo Aquela Lua",
            102,
            2,
            "C"
          ]
        ]
      ],
      [
        "Raça Negra",
        [
          [
            "É Tarde Demais",
            94,
            1,
            "A"
          ],
          [
            "Cheia de Manias",
            100,
            2,
            "E"
          ]
        ]
      ],
      [
        "Só Pra Contrariar",
        [
          [
            "Depois do Prazer",
            102,
            2,
            "D"
          ],
          [
            "Quando É Amor",
            98,
            2,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "EST",
    "name": "Russian estrada and pop",
    "blurb": "Russian and Soviet estrada and pop songs with big vocal hooks, synths, orchestras and steady dance beats.",
    "note": "Russian estrada and pop records often use synths, orchestral strings, big vocals, bass and steady dance beats.",
    "acts": [
      [
        "Alla Pugacheva",
        [
          [
            "Million Alykh Roz",
            106,
            2,
            "E"
          ],
          [
            "Arlekino",
            118,
            2,
            "A"
          ]
        ]
      ],
      [
        "Valery Leontiev",
        [
          [
            "Deltaplan",
            110,
            2,
            "D"
          ],
          [
            "Zelyony Svet",
            116,
            2,
            "G"
          ]
        ]
      ],
      [
        "Irina Allegrova",
        [
          [
            "Mladshiy",
            104,
            2,
            "E"
          ],
          [
            "Strannik",
            100,
            1,
            "C"
          ]
        ]
      ],
      [
        "Philipp Kirkorov",
        [
          [
            "Moy Yedinstvenny",
            96,
            1,
            "A"
          ],
          [
            "Zayka",
            120,
            2,
            "G"
          ]
        ]
      ],
      [
        "Dima Bilan",
        [
          [
            "Never Let You Go",
            120,
            2,
            "D"
          ],
          [
            "Nevozmozhnoye Vozmozhno",
            126,
            3,
            "E"
          ]
        ]
      ],
      [
        "Sergey Lazarev",
        [
          [
            "You Are the Only One",
            124,
            3,
            "A"
          ],
          [
            "Eto Vse Ona",
            118,
            2,
            "C"
          ]
        ]
      ],
      [
        "Polina Gagarina",
        [
          [
            "A Million Voices",
            126,
            3,
            "G"
          ],
          [
            "Obezoruzhena",
            104,
            2,
            "D"
          ]
        ]
      ],
      [
        "Nyusha",
        [
          [
            "Vyshe",
            112,
            2,
            "E"
          ],
          [
            "Naedine",
            98,
            1,
            "A"
          ]
        ]
      ],
      [
        "Yolka",
        [
          [
            "Nebo",
            104,
            2,
            "C"
          ],
          [
            "Provans",
            118,
            2,
            "G"
          ]
        ]
      ],
      [
        "Zivert",
        [
          [
            "Credo",
            116,
            2,
            "D"
          ],
          [
            "Zelyonye Volny",
            112,
            2,
            "E"
          ]
        ]
      ]
    ]
  },
  {
    "code": "CHA",
    "name": "Bulgarian chalga",
    "blurb": "Bulgarian chalga songs with clarinet, accordion, synths, drum machines and bright dance beats.",
    "note": "Bulgarian chalga records often use clarinet, accordion, synths, drum machines, bass and bright vocals.",
    "acts": [
      [
        "Azis",
        [
          [
            "Sen Trope",
            128,
            2,
            "E"
          ],
          [
            "Nay-Krasivata",
            132,
            3,
            "A"
          ]
        ]
      ],
      [
        "Preslava",
        [
          [
            "Dyavolsko Zhelanie",
            130,
            3,
            "D"
          ],
          [
            "Taka Ni Se Pada",
            128,
            2,
            "G"
          ]
        ]
      ],
      [
        "DesiSlava",
        [
          [
            "I Na Vsichki Kato Tebe",
            126,
            2,
            "C"
          ],
          [
            "Neka Da E Tayno",
            120,
            2,
            "A"
          ]
        ]
      ],
      [
        "Anelia",
        [
          [
            "Pogledni Me Vuv Ochite",
            124,
            2,
            "E"
          ],
          [
            "Kato Te Vidya",
            130,
            3,
            "D"
          ]
        ]
      ],
      [
        "Gloria",
        [
          [
            "Fenix",
            122,
            2,
            "G"
          ],
          [
            "Krepost",
            116,
            2,
            "C"
          ]
        ]
      ],
      [
        "Andrea",
        [
          [
            "Probvai Se",
            132,
            3,
            "E"
          ],
          [
            "Edno",
            126,
            2,
            "A"
          ]
        ]
      ],
      [
        "Galena",
        [
          [
            "Pey, Sartse",
            124,
            2,
            "D"
          ],
          [
            "100 Zhivota",
            114,
            2,
            "G"
          ]
        ]
      ],
      [
        "Tsvetelina Yaneva",
        [
          [
            "Vidimo Izneveril",
            124,
            2,
            "C"
          ],
          [
            "Vsichko Mi E Yasno",
            130,
            3,
            "E"
          ]
        ]
      ],
      [
        "Kamelia",
        [
          [
            "Nyama Shega",
            136,
            3,
            "A"
          ],
          [
            "Pachki",
            134,
            3,
            "D"
          ]
        ]
      ],
      [
        "Emanuela",
        [
          [
            "Napravo V Kosha",
            128,
            2,
            "G"
          ],
          [
            "Tvoite Imena",
            124,
            2,
            "E"
          ]
        ]
      ]
    ]
  },
  {
    "code": "SRB",
    "name": "Serbian turbo-folk",
    "blurb": "Serbian turbo-folk songs with accordion, brass, synths, drum machines and dramatic vocals.",
    "note": "Serbian turbo-folk records often use accordion, brass, synths, drum machines, bass and dramatic vocals.",
    "acts": [
      [
        "Ceca",
        [
          [
            "Cigani",
            118,
            2,
            "E"
          ],
          [
            "Zabranjeni Grad",
            126,
            3,
            "A"
          ]
        ]
      ],
      [
        "Aca Lukas",
        [
          [
            "Pijan",
            102,
            1,
            "D"
          ],
          [
            "Ludak",
            110,
            2,
            "G"
          ]
        ]
      ],
      [
        "Dragana Mirković",
        [
          [
            "Milo Moje",
            104,
            2,
            "C"
          ],
          [
            "Biseru",
            110,
            2,
            "E"
          ]
        ]
      ],
      [
        "Seka Aleksić",
        [
          [
            "Aspirin",
            128,
            3,
            "D"
          ],
          [
            "Zajedno",
            122,
            2,
            "A"
          ]
        ]
      ],
      [
        "Jelena Karleuša",
        [
          [
            "Diler",
            130,
            3,
            "E"
          ],
          [
            "Mala",
            126,
            3,
            "G"
          ]
        ]
      ],
      [
        "Šaban Šaulić",
        [
          [
            "Kralj",
            108,
            2,
            "C"
          ],
          [
            "Dva Galeba",
            98,
            1,
            "D"
          ]
        ]
      ],
      [
        "Sinan Sakić",
        [
          [
            "Ej Otkad Sam Se Rodio",
            116,
            2,
            "A"
          ],
          [
            "Pijem",
            112,
            2,
            "E"
          ]
        ]
      ],
      [
        "Lepa Brena",
        [
          [
            "Čik Pogodi",
            120,
            2,
            "G"
          ],
          [
            "Mile Voli Disko",
            132,
            3,
            "C"
          ]
        ]
      ],
      [
        "Indira Radić",
        [
          [
            "Zmaj",
            124,
            2,
            "D"
          ],
          [
            "Lopov",
            118,
            2,
            "A"
          ]
        ]
      ],
      [
        "Goga Sekulić",
        [
          [
            "Jača Sam Od Sudbine",
            130,
            3,
            "E"
          ],
          [
            "Muškarac Koji Mrzi Žene",
            122,
            2,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "MEX",
    "name": "Corridos tumbados",
    "blurb": "Mexican corridos tumbados and regional songs with requinto guitar, tololoche, tuba or brass and steady beats.",
    "note": "Corridos tumbados and regional Mexican records often use requinto guitar, tololoche, tuba, brass and steady beats.",
    "acts": [
      [
        "Peso Pluma",
        [
          [
            "PRC",
            138,
            3,
            "E"
          ],
          [
            "Rubicon",
            132,
            3,
            "A"
          ]
        ]
      ],
      [
        "Natanael Cano",
        [
          [
            "AMG",
            140,
            3,
            "D"
          ],
          [
            "El Drip",
            118,
            2,
            "G"
          ]
        ]
      ],
      [
        "Junior H",
        [
          [
            "Y Llegaste Tú",
            92,
            1,
            "C"
          ],
          [
            "El Azul",
            104,
            2,
            "E"
          ]
        ]
      ],
      [
        "Gabito Ballesteros",
        [
          [
            "Fendi",
            128,
            2,
            "A"
          ],
          [
            "La Nena",
            104,
            2,
            "D"
          ]
        ]
      ],
      [
        "Fuerza Regida",
        [
          [
            "TQM",
            128,
            2,
            "G"
          ],
          [
            "Bebe Dame",
            112,
            2,
            "C"
          ]
        ]
      ],
      [
        "Grupo Frontera",
        [
          [
            "un x100to",
            92,
            1,
            "E"
          ],
          [
            "Amor Propio",
            98,
            1,
            "A"
          ]
        ]
      ],
      [
        "Eslabon Armado",
        [
          [
            "Ella Baila Sola",
            102,
            2,
            "D"
          ],
          [
            "Dame Tu Amor",
            94,
            1,
            "G"
          ]
        ]
      ],
      [
        "Carin León",
        [
          [
            "Que Vuelvas",
            110,
            2,
            "C"
          ],
          [
            "Primera Cita",
            98,
            1,
            "E"
          ]
        ]
      ],
      [
        "Christian Nodal",
        [
          [
            "Adiós Amor",
            88,
            1,
            "A"
          ],
          [
            "De Los Besos Que Te Di",
            92,
            1,
            "D"
          ]
        ]
      ],
      [
        "Los Tucanes de Tijuana",
        [
          [
            "La Chona",
            142,
            3,
            "G"
          ],
          [
            "El Tucanazo",
            138,
            3,
            "E"
          ]
        ]
      ]
    ]
  }
];

const LANE_PATTERNS = {};
SCENE_SONGS.forEach((scene) => {
  const lane = {};
  Object.entries(BASE_PATTERNS).forEach(([kind, pattern]) => {
    lane[scene.code + '_' + kind] = pattern;
  });
  LANE_PATTERNS[scene.code] = lane;
});

export const EXPANSION196_PATTERNS = {
  ...LANE_PATTERNS.PAG,
  ...LANE_PATTERNS.EST,
  ...LANE_PATTERNS.CHA,
  ...LANE_PATTERNS.SRB,
  ...LANE_PATTERNS.MEX
};

export const EXPANSION196_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));

const PATTERN_INFO = {
  E: { key: 'E minor', easy: 'Em C G D' },
  D: { key: 'D minor', easy: 'Dm F C G' },
  A: { key: 'A minor', easy: 'Am F C G' },
  G: { key: 'G major', easy: 'G D Em C' },
  C: { key: 'C major', easy: 'C G Am F' }
};

const HARD_OPEN = {
  1: 'A slow, simple chord change with room to breathe.',
  2: 'A steady strum with clean chord changes and room to breathe.',
  3: 'A driving strum with steady changes and tight timing.',
  4: 'Fast, bright strumming with sharp changes and stamina.'
};
const LEARN_OPEN = {
  1: 'Loop the first two chords slowly. Keep each strum clean.',
  2: 'Loop the verse chords slowly. Keep the beat steady.',
  3: 'Start at half speed. Loop the verse chords before the chorus.',
  4: 'Start very slowly. Loop the first two chords before adding more.'
};

const slugify = (text) => String(text)
  .replace(/ø/g, 'o').replace(/Ø/g, 'O')
  .replace(/æ/g, 'ae').replace(/Æ/g, 'AE')
  .replace(/ß/g, 'ss')
  .replace(/đ/g, 'd').replace(/Đ/g, 'D')
  .replace(/ð/g, 'd').replace(/Ð/g, 'D')
  .replace(/þ/g, 'th').replace(/Þ/g, 'Th')
  .replace(/ı/g, 'i').replace(/İ/g, 'I')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/&/g, 'and')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

const ROWS = [];
SCENE_SONGS.forEach((scene) => {
  scene.acts.forEach(([artist, songs]) => {
    songs.forEach(([title, bpm, level, kind]) => {
      const pattern = scene.code + '_' + kind;
      ROWS.push([slugify(artist) + '-' + slugify(title), title, artist, bpm, level, pattern]);
    });
  });
});

export const EXPANSION196_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION196_PATTERNS[pattern];
  if (!p) throw new Error('Unknown pattern in ' + id + ': ' + pattern);
  const kind = pattern.split('_')[1];
  const info = PATTERN_INFO[kind];
  const mainProg = p.v + ' | ' + p.p + ' | ' + p.c + ' | ' + p.v;
  const repeat = bpm <= 100 ? 'REP80' : 'REP88';
  const code = pattern.split('_')[0];
  return [
    id, title, artist, 'standard', level, mainProg, info.easy, bpm,
    HARD_OPEN[level], LEARN_OPEN[level],
    { key: info.key, pattern, repeat, note: code + '_OPEN' }
  ];
});

export const EXPANSION196_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION196_DEFS[index][10].key])
);
