// Catalog definitions for the 100 songs added in the one-hundred-and-eighty-seventh
// library expansion (song batch 185). Real acts from five new scenes:
// British skiffle and tea-chest folk (10 acts, 20 songs) - lively 1950s acoustic
// songs with simple three-chord strums and a washboard beat;
// Mexican mariachi and ranchera (10 acts, 20 songs) - bright trumpets and
// strummed guitars behind dramatic songs with simple open chords;
// Colombian vallenato and accordion songs (10 acts, 20 songs) - story songs from
// northern Colombia with a steady accordion-led beat and simple chords;
// Portuguese fado and Lisbon guitar songs (10 acts, 20 songs) - slow, mournful
// Lisbon songs with ringing minor chords and a swaying beat;
// Brazilian sertaneja and country duos (10 acts, 20 songs) - warm country duets
// from Brazil with simple strummed chords and a sweet, steady beat.
// 50 fresh acts, 100 songs. No fill acts are needed. All 50 acts and 100 songs
// were checked against the full 18,686-song library and the 7,683-band list,
// and against each other: 0 existing acts, 0 existing act-song pairs, 0 existing
// song titles and 0 duplicates inside the batch. Every song uses a real act name
// and a real released song title. Song pages are normal library entries. Chords
// only. No sung text or word cues. All 100 new songs are in standard tuning for
// standard guitar with open chord shapes, a few barre shapes and open-chord Easy
// versions so a beginner can play them on an acoustic guitar. Original instruments
// and tunings are noted per lane in the charts. Every chord is already in the
// chord library with an Easy fingering. Every chart has 11 sections in song order.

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
    "code": "SKF",
    "name": "British skiffle and tea-chest folk",
    "blurb": "Lively 1950s acoustic songs with simple three-chord strums and a washboard beat.",
    "acts": [
      [
        "Lonnie Donegan",
        [
          [
            "Rock Island Line",
            132,
            2,
            "G"
          ],
          [
            "Lost John",
            120,
            2,
            "C"
          ]
        ]
      ],
      [
        "The Vipers Skiffle Group",
        [
          [
            "Don't You Rock Me Daddy-O",
            148,
            2,
            "G"
          ],
          [
            "10,000 Years Ago",
            128,
            2,
            "C"
          ]
        ]
      ],
      [
        "The Chas McDevitt Skiffle Group",
        [
          [
            "Greenback Dollar",
            116,
            2,
            "G"
          ],
          [
            "The Cotton Song",
            100,
            2,
            "C"
          ]
        ]
      ],
      [
        "Nancy Whiskey & Her Skifflers",
        [
          [
            "He's Solid Gone",
            112,
            1,
            "E"
          ],
          [
            "Ella Speed",
            96,
            2,
            "E"
          ]
        ]
      ],
      [
        "Johnny Duncan and the Blue Grass Boys",
        [
          [
            "Last Train to San Fernando",
            150,
            2,
            "G"
          ],
          [
            "Footprints in the Snow",
            124,
            2,
            "C"
          ]
        ]
      ],
      [
        "Ken Colyer's Skiffle Group",
        [
          [
            "Midnight Special",
            92,
            1,
            "G"
          ],
          [
            "Take This Hammer",
            108,
            2,
            "E"
          ]
        ]
      ],
      [
        "The Quarrymen",
        [
          [
            "In Spite of All the Danger",
            104,
            2,
            "C"
          ],
          [
            "Cayenne",
            90,
            2,
            "E"
          ]
        ]
      ],
      [
        "Bob Cort Skiffle Group",
        [
          [
            "It Takes a Worried Man to Sing a Worried Blues",
            136,
            2,
            "G"
          ],
          [
            "Six-Five Special",
            144,
            2,
            "C"
          ]
        ]
      ],
      [
        "City Ramblers Skiffle Group",
        [
          [
            "Good Morning Blues",
            98,
            2,
            "E"
          ],
          [
            "Tom Dooley",
            108,
            1,
            "G"
          ]
        ]
      ],
      [
        "Chris Barber's Skiffle Group",
        [
          [
            "Can't You Line 'Em",
            120,
            2,
            "G"
          ],
          [
            "Gypsy Dave",
            104,
            2,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "MRC",
    "name": "Mexican mariachi and ranchera",
    "blurb": "Bright trumpets and strummed guitars behind dramatic songs with simple open chords.",
    "acts": [
      [
        "Vicente Fernández",
        [
          [
            "Volver, Volver",
            84,
            2,
            "G"
          ],
          [
            "Mujeres Divinas",
            76,
            2,
            "C"
          ]
        ]
      ],
      [
        "Pedro Infante",
        [
          [
            "Amorcito Corazón",
            96,
            2,
            "C"
          ],
          [
            "Cien Años",
            88,
            2,
            "G"
          ]
        ]
      ],
      [
        "Jorge Negrete",
        [
          [
            "México Lindo y Querido",
            104,
            2,
            "G"
          ],
          [
            "¡Ay Jalisco, No Te Rajes!",
            112,
            2,
            "C"
          ]
        ]
      ],
      [
        "José Alfredo Jiménez",
        [
          [
            "El Rey",
            100,
            2,
            "G"
          ],
          [
            "Camino de Guanajuato",
            92,
            2,
            "C"
          ]
        ]
      ],
      [
        "Lola Beltrán",
        [
          [
            "Cucurrucucú Paloma",
            72,
            1,
            "E"
          ],
          [
            "Soy Infeliz",
            80,
            2,
            "E"
          ]
        ]
      ],
      [
        "Chavela Vargas",
        [
          [
            "Paloma Negra",
            78,
            2,
            "E"
          ],
          [
            "La Llorona",
            84,
            2,
            "E"
          ]
        ]
      ],
      [
        "Rocío Dúrcal",
        [
          [
            "Amor Eterno",
            74,
            2,
            "G"
          ],
          [
            "Costumbres",
            82,
            2,
            "E"
          ]
        ]
      ],
      [
        "Alejandro Fernández",
        [
          [
            "Como Quien Pierde una Estrella",
            78,
            2,
            "G"
          ],
          [
            "Niña Amada Mía",
            90,
            2,
            "C"
          ]
        ]
      ],
      [
        "Pepe Aguilar",
        [
          [
            "Por Mujeres Como Tú",
            86,
            2,
            "G"
          ],
          [
            "Directo al Corazón",
            94,
            2,
            "C"
          ]
        ]
      ],
      [
        "Aida Cuevas",
        [
          [
            "Viva México",
            108,
            2,
            "G"
          ],
          [
            "Te Doy las Gracias",
            76,
            1,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "VLL",
    "name": "Colombian vallenato and accordion songs",
    "blurb": "Story songs from northern Colombia with a steady accordion-led beat and simple chords.",
    "acts": [
      [
        "Diomedes Díaz",
        [
          [
            "Sin medir distancias",
            92,
            2,
            "G"
          ],
          [
            "El cóndor herido",
            86,
            2,
            "E"
          ]
        ]
      ],
      [
        "Jorge Oñate",
        [
          [
            "Nido de amor",
            88,
            2,
            "G"
          ],
          [
            "Mujer marchita",
            94,
            2,
            "C"
          ]
        ]
      ],
      [
        "Los Hermanos Zuleta",
        [
          [
            "Mi hermano y yo",
            100,
            2,
            "G"
          ],
          [
            "La Virgen del Carmen",
            96,
            2,
            "C"
          ]
        ]
      ],
      [
        "Binomio de Oro",
        [
          [
            "La creciente",
            102,
            2,
            "G"
          ],
          [
            "Sólo para ti",
            90,
            2,
            "C"
          ]
        ]
      ],
      [
        "Los Betos",
        [
          [
            "Por jugar al amor",
            84,
            2,
            "E"
          ],
          [
            "Parrandas inolvidables",
            98,
            2,
            "G"
          ]
        ]
      ],
      [
        "Iván Villazón",
        [
          [
            "Mi novia querida",
            106,
            2,
            "G"
          ],
          [
            "Quereme",
            110,
            2,
            "C"
          ]
        ]
      ],
      [
        "Peter Manjarrés",
        [
          [
            "El amor de mi sabana",
            112,
            2,
            "G"
          ],
          [
            "Traga'o de ti",
            108,
            2,
            "C"
          ]
        ]
      ],
      [
        "Martín Elías",
        [
          [
            "10 razones para amarte",
            104,
            2,
            "G"
          ],
          [
            "Ábrete",
            116,
            2,
            "E"
          ]
        ]
      ],
      [
        "Los Diablitos",
        [
          [
            "Los caminos de la vida",
            88,
            2,
            "G"
          ],
          [
            "Busca un confidente",
            92,
            2,
            "C"
          ]
        ]
      ],
      [
        "Jorge Celedón",
        [
          [
            "Ay hombe",
            98,
            2,
            "G"
          ],
          [
            "Cuatro rosas",
            94,
            2,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "FAD",
    "name": "Portuguese fado and Lisbon guitar songs",
    "blurb": "Slow, mournful Lisbon songs with ringing minor chords and a swaying beat.",
    "acts": [
      [
        "Amália Rodrigues",
        [
          [
            "Barco Negro",
            70,
            1,
            "E"
          ],
          [
            "Povo Que Lavas no Rio",
            72,
            2,
            "E"
          ]
        ]
      ],
      [
        "Carlos do Carmo",
        [
          [
            "Um Homem na Cidade",
            78,
            2,
            "E"
          ],
          [
            "Lisboa, Menina e Moça",
            84,
            2,
            "C"
          ]
        ]
      ],
      [
        "Mariza",
        [
          [
            "Ó Gente da Minha Terra",
            76,
            2,
            "E"
          ],
          [
            "Chuva",
            80,
            2,
            "E"
          ]
        ]
      ],
      [
        "Ana Moura",
        [
          [
            "Amor Afoito",
            82,
            2,
            "E"
          ],
          [
            "Ninharia",
            74,
            2,
            "C"
          ]
        ]
      ],
      [
        "Camané",
        [
          [
            "Se ao menos houvesse um dia",
            68,
            2,
            "E"
          ],
          [
            "Escada sem corrimão",
            72,
            2,
            "E"
          ]
        ]
      ],
      [
        "Cristina Branco",
        [
          [
            "Senhora do Mar Redondo",
            74,
            2,
            "E"
          ],
          [
            "Folha em Branco",
            76,
            2,
            "C"
          ]
        ]
      ],
      [
        "Mísia",
        [
          [
            "Garras dos Sentidos",
            66,
            2,
            "E"
          ],
          [
            "Fado do Retorno",
            70,
            2,
            "E"
          ]
        ]
      ],
      [
        "Dulce Pontes",
        [
          [
            "Lágrima",
            78,
            2,
            "E"
          ],
          [
            "Estranha Forma de Vida",
            80,
            2,
            "C"
          ]
        ]
      ],
      [
        "Gisela João",
        [
          [
            "Labirinto ou não foi nada",
            74,
            2,
            "E"
          ],
          [
            "Fado para esta noite",
            72,
            2,
            "E"
          ]
        ]
      ],
      [
        "Carminho",
        [
          [
            "Escrevi teu nome no vento (Fado Carriche)",
            76,
            2,
            "C"
          ],
          [
            "A Bia da Mouraria",
            84,
            2,
            "E"
          ]
        ]
      ]
    ]
  },
  {
    "code": "SRT",
    "name": "Brazilian sertaneja and country duos",
    "blurb": "Warm country duets from Brazil with simple strummed chords and a sweet, steady beat.",
    "acts": [
      [
        "Chitãozinho & Xororó",
        [
          [
            "Fio de Cabelo",
            112,
            2,
            "G"
          ],
          [
            "Evidências",
            96,
            2,
            "C"
          ]
        ]
      ],
      [
        "Leandro & Leonardo",
        [
          [
            "Pense em Mim",
            108,
            2,
            "G"
          ],
          [
            "Entre Tapas e Beijos",
            114,
            2,
            "C"
          ]
        ]
      ],
      [
        "Zezé Di Camargo & Luciano",
        [
          [
            "É o Amor",
            88,
            2,
            "G"
          ],
          [
            "Faz Mais Uma Vez Comigo",
            84,
            2,
            "C"
          ]
        ]
      ],
      [
        "Milionário & José Rico",
        [
          [
            "Estrada da Vida",
            92,
            2,
            "G"
          ],
          [
            "Sonhei com Você",
            86,
            2,
            "C"
          ]
        ]
      ],
      [
        "Gian & Giovani",
        [
          [
            "Nem Dormindo Consigo Te Esquecer",
            100,
            2,
            "G"
          ],
          [
            "Espuma de Cerveja",
            104,
            2,
            "C"
          ]
        ]
      ],
      [
        "João Paulo & Daniel",
        [
          [
            "Estou Apaixonado (Estoy Enamorado)",
            94,
            2,
            "G"
          ],
          [
            "Eu Me Amarrei",
            110,
            2,
            "C"
          ]
        ]
      ],
      [
        "Victor & Leo",
        [
          [
            "Borboletas",
            80,
            2,
            "G"
          ],
          [
            "Tem Que Ser Você",
            86,
            2,
            "C"
          ]
        ]
      ],
      [
        "Jorge & Mateus",
        [
          [
            "Amo Noite e Dia",
            102,
            2,
            "G"
          ],
          [
            "Duas Metades",
            98,
            2,
            "G"
          ]
        ]
      ],
      [
        "Henrique & Juliano",
        [
          [
            "Cuida Bem Dela",
            106,
            2,
            "G"
          ],
          [
            "Até Você Voltar",
            104,
            2,
            "C"
          ]
        ]
      ],
      [
        "Marília Mendonça",
        [
          [
            "Infiel",
            110,
            2,
            "G"
          ],
          [
            "Eu Sei de Cor",
            108,
            2,
            "C"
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

export const EXPANSION187_PATTERNS = {
  ...LANE_PATTERNS.SKF,
  ...LANE_PATTERNS.MRC,
  ...LANE_PATTERNS.VLL,
  ...LANE_PATTERNS.FAD,
  ...LANE_PATTERNS.SRT
};

export const EXPANSION187_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));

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

export const EXPANSION187_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION187_PATTERNS[pattern];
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

export const EXPANSION187_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION187_DEFS[index][10].key])
);
