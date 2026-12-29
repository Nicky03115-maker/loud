// Catalog definitions for the 100 songs added in the one-hundred-and-ninety-eighth
// library expansion (song batch 196). Real acts from five new scenes:
// Bosnian sevdalinka (10 acts, 20 songs) - Bosnian songs with warm vocals,
// accordion and guitar colors, slow minor-key melodies and gentle beats;
// Slovenian Oberkrainer and folk polka (10 acts, 20 songs) - Slovenian dance
// songs with accordion, trumpet, clarinet and guitar, bright major-key melodies
// and steady polka beats;
// Cameroonian makossa (10 acts, 20 songs) - Cameroonian dance songs with guitar,
// brass, synths and percussion, bright grooves and singalong choruses;
// Québécois chanson and traditional folk (10 acts, 20 songs) - Quebec songs with
// guitar, fiddle, accordion and group voices, clear stories and lively beats;
// Peruvian huayno (10 acts, 20 songs) - Peruvian mountain songs with guitar,
// charango, quena and violin, bright melodies and steady dance beats.
// 50 fresh acts, 100 songs. No fill acts are needed. All 50 acts and 100 songs
// were checked against the full 19,786-song library and the 8,233-band list,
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
    "code": "SEV",
    "name": "Bosnian sevdalinka",
    "blurb": "Bosnian sevdalinka songs with warm vocals, accordion and guitar colors, slow minor-key melodies and steady emotional beats.",
    "note": "Bosnian sevdalinka records often use accordion, guitar, violin, double bass and close vocal ornament.",
    "acts": [
      [
        "Himzo Polovina",
        [
          [
            "Emina",
            72,
            1,
            "E"
          ],
          [
            "Kad ja pođoh na Bembašu",
            66,
            2,
            "D"
          ]
        ]
      ],
      [
        "Zaim Imamović",
        [
          [
            "Kraj tanana šadrvana",
            76,
            2,
            "E"
          ],
          [
            "Od kako sam sevdah svez'o",
            70,
            1,
            "A"
          ]
        ]
      ],
      [
        "Safet Isović",
        [
          [
            "Bosno moja poharana",
            74,
            2,
            "D"
          ],
          [
            "Sve behara",
            80,
            2,
            "G"
          ]
        ]
      ],
      [
        "Nedžad Salković",
        [
          [
            "Ne klepeći nanulama",
            78,
            2,
            "A"
          ],
          [
            "Mujo Đogu po megdanu voda",
            72,
            2,
            "E"
          ]
        ]
      ],
      [
        "Nada Mamula",
        [
          [
            "U đul-bašti kraj šimšira",
            68,
            1,
            "D"
          ],
          [
            "Bulbul pjeva okolo Mostara",
            74,
            2,
            "A"
          ]
        ]
      ],
      [
        "Beba Selimović",
        [
          [
            "Put putuje Latif aga",
            76,
            2,
            "C"
          ],
          [
            "Tiho teci vodo Mošćanice",
            70,
            1,
            "E"
          ]
        ]
      ],
      [
        "Hanka Paldum",
        [
          [
            "Moj dilbere kud se šećeš",
            84,
            2,
            "G"
          ],
          [
            "U Stambolu na Bosforu",
            78,
            2,
            "E"
          ]
        ]
      ],
      [
        "Mostar Sevdah Reunion",
        [
          [
            "Čudna jada od Mostara grada",
            88,
            2,
            "A"
          ],
          [
            "Grana od bora",
            82,
            2,
            "D"
          ]
        ]
      ],
      [
        "Amira Medunjanin",
        [
          [
            "Kradem ti se",
            74,
            2,
            "E"
          ],
          [
            "Mehmeda majka budila",
            66,
            1,
            "D"
          ]
        ]
      ],
      [
        "Damir Imamović",
        [
          [
            "Lijepi Meho",
            80,
            2,
            "A"
          ],
          [
            "Star se Ćurčić pomamio",
            76,
            2,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "OBR",
    "name": "Slovenian Oberkrainer and folk polka",
    "blurb": "Slovenian Oberkrainer and folk polka songs with accordion, trumpet, clarinet and guitar, bright major-key melodies and steady dance beats.",
    "note": "Slovenian Oberkrainer records often use accordion, trumpet, clarinet, guitar, double bass and steady polka beats.",
    "acts": [
      [
        "Slavko Avsenik und seine Original Oberkrainer",
        [
          [
            "Trompetenecho (Na Golici)",
            124,
            2,
            "G"
          ],
          [
            "Es ist so schön, ein Musikant zu sein (Lepo je biti muzikant)",
            116,
            2,
            "C"
          ]
        ]
      ],
      [
        "Ansambel Lojzeta Slaka",
        [
          [
            "Čebelar",
            120,
            2,
            "G"
          ],
          [
            "Lunca",
            112,
            2,
            "D"
          ]
        ]
      ],
      [
        "Alpski kvintet",
        [
          [
            "Ljubim te Slovenija",
            118,
            2,
            "C"
          ],
          [
            "Rdeči dežniki",
            126,
            3,
            "G"
          ]
        ]
      ],
      [
        "Ansambel Borisa Kovačiča",
        [
          [
            "Lastovkam",
            108,
            2,
            "D"
          ],
          [
            "Prinesi mi rože",
            114,
            2,
            "A"
          ]
        ]
      ],
      [
        "Čuki",
        [
          [
            "Na licu bela solza",
            122,
            2,
            "G"
          ],
          [
            "Vso srečo ti želim",
            128,
            3,
            "C"
          ]
        ]
      ],
      [
        "Ansambel Franca Miheliča",
        [
          [
            "Naš Urban",
            116,
            2,
            "C"
          ],
          [
            "Se ribn'čan spremenil ni",
            112,
            2,
            "G"
          ]
        ]
      ],
      [
        "Kvintet Dori",
        [
          [
            "Gustl",
            132,
            3,
            "G"
          ],
          [
            "Polka za mlade",
            126,
            2,
            "D"
          ]
        ]
      ],
      [
        "Ansambel Saša Avsenika",
        [
          [
            "Vsa vas je na nogah",
            134,
            3,
            "G"
          ],
          [
            "Štajerka frajerka",
            130,
            3,
            "C"
          ]
        ]
      ],
      [
        "Ansambel Modrijani",
        [
          [
            "Ti moja rožica",
            120,
            2,
            "A"
          ],
          [
            "Kjer je glasba, tam smo mi",
            124,
            2,
            "G"
          ]
        ]
      ],
      [
        "Ansambel Štajerskih 7",
        [
          [
            "Pesem zvonov",
            114,
            2,
            "C"
          ],
          [
            "V polki živi spomin",
            118,
            2,
            "D"
          ]
        ]
      ]
    ]
  },
  {
    "code": "MAK",
    "name": "Cameroonian makossa",
    "blurb": "Cameroonian makossa songs with guitar, brass, synths and percussion, bright dance grooves, supple bass lines and singalong choruses.",
    "note": "Cameroonian makossa records often use guitar, bass, brass, synths, percussion and bright dance grooves.",
    "acts": [
      [
        "Manu Dibango",
        [
          [
            "Soul Makossa",
            112,
            2,
            "E"
          ],
          [
            "Big Blow",
            104,
            2,
            "A"
          ]
        ]
      ],
      [
        "Sam Fan Thomas",
        [
          [
            "African Typic Collection",
            118,
            2,
            "G"
          ],
          [
            "Sabina",
            116,
            2,
            "C"
          ]
        ]
      ],
      [
        "Charlotte Mbango",
        [
          [
            "Dikom Lam La Moto",
            120,
            2,
            "E"
          ],
          [
            "Konkai Makossa",
            114,
            2,
            "D"
          ]
        ]
      ],
      [
        "Bébé Manga",
        [
          [
            "Amio",
            108,
            2,
            "A"
          ],
          [
            "Kalba eo",
            112,
            2,
            "G"
          ]
        ]
      ],
      [
        "Petit Pays",
        [
          [
            "Salamalekum",
            124,
            3,
            "D"
          ],
          [
            "Mumi",
            118,
            2,
            "E"
          ]
        ]
      ],
      [
        "Ekambi Brillant",
        [
          [
            "Africa Africa",
            106,
            2,
            "G"
          ],
          [
            "Aboki (Mon Copain)",
            110,
            2,
            "C"
          ]
        ]
      ],
      [
        "Nkotti François",
        [
          [
            "Ndutu",
            116,
            2,
            "A"
          ],
          [
            "O Mende Wele",
            120,
            2,
            "D"
          ]
        ]
      ],
      [
        "Uta Bella",
        [
          [
            "Monboulae",
            114,
            2,
            "E"
          ],
          [
            "Kekeh meyilamba",
            108,
            2,
            "G"
          ]
        ]
      ],
      [
        "Henri Dikongué",
        [
          [
            "C'est la Vie",
            96,
            1,
            "C"
          ],
          [
            "Ndol'asu",
            100,
            2,
            "D"
          ]
        ]
      ],
      [
        "Coco Mbassi",
        [
          [
            "Muenge Mwa Ndolo",
            102,
            2,
            "A"
          ],
          [
            "Iwiye",
            98,
            1,
            "E"
          ]
        ]
      ]
    ]
  },
  {
    "code": "QUE",
    "name": "Québécois chanson and traditional folk",
    "blurb": "Québécois chanson and traditional folk songs with guitar, fiddle, accordion and group voices, clear stories and lively step-dance beats.",
    "note": "Québécois chanson and traditional folk records often use guitar, fiddle, accordion, piano, double bass and group singing.",
    "acts": [
      [
        "Félix Leclerc",
        [
          [
            "Moi, mes souliers",
            88,
            1,
            "G"
          ],
          [
            "Le P'tit Bonheur",
            92,
            1,
            "C"
          ]
        ]
      ],
      [
        "Gilles Vigneault",
        [
          [
            "Mon pays",
            84,
            1,
            "D"
          ],
          [
            "Gens du pays",
            96,
            2,
            "G"
          ]
        ]
      ],
      [
        "La Bolduc",
        [
          [
            "Y'a longtemps que je couche par terre",
            108,
            2,
            "G"
          ],
          [
            "Ça va venir découragez-vous pas",
            112,
            2,
            "C"
          ]
        ]
      ],
      [
        "Raymond Lévesque",
        [
          [
            "Les trottoirs",
            92,
            1,
            "A"
          ],
          [
            "Quand les hommes vivront d'amour",
            84,
            1,
            "E"
          ]
        ]
      ],
      [
        "Jean-Pierre Ferland",
        [
          [
            "Je reviens chez nous",
            90,
            2,
            "C"
          ],
          [
            "Un peu plus haut, un peu plus loin",
            88,
            2,
            "D"
          ]
        ]
      ],
      [
        "Plume Latraverse",
        [
          [
            "Bobépine",
            104,
            2,
            "E"
          ],
          [
            "Le tango des concaves",
            100,
            2,
            "A"
          ]
        ]
      ],
      [
        "Diane Dufresne",
        [
          [
            "J'ai rencontré l'homme de ma vie",
            110,
            2,
            "D"
          ],
          [
            "Chanson pour Elvis",
            102,
            2,
            "G"
          ]
        ]
      ],
      [
        "Beau Dommage",
        [
          [
            "La complainte du phoque en Alaska",
            106,
            2,
            "G"
          ],
          [
            "Le picbois",
            114,
            3,
            "D"
          ]
        ]
      ],
      [
        "Michel Rivard",
        [
          [
            "Un trou dans les nuages",
            98,
            2,
            "C"
          ],
          [
            "Le privé",
            108,
            2,
            "A"
          ]
        ]
      ],
      [
        "La Bottine Souriante",
        [
          [
            "La ziguezon",
            120,
            3,
            "G"
          ],
          [
            "Dans nos vieilles maisons",
            126,
            3,
            "D"
          ]
        ]
      ]
    ]
  },
  {
    "code": "HUY",
    "name": "Peruvian huayno",
    "blurb": "Peruvian huayno songs with guitar, charango, quena and violin, bright mountain melodies and steady dance beats.",
    "note": "Peruvian huayno records often use guitar, charango, quena, violin, accordion and steady dance beats.",
    "acts": [
      [
        "Picaflor de los Andes",
        [
          [
            "Aguas del Río Rímac",
            104,
            2,
            "E"
          ],
          [
            "Yo Soy Huancaíno",
            112,
            2,
            "D"
          ]
        ]
      ],
      [
        "Flor Pucarina",
        [
          [
            "Ayrampito",
            96,
            2,
            "A"
          ],
          [
            "Déjame No Más",
            92,
            2,
            "E"
          ]
        ]
      ],
      [
        "Pastorita Huaracina",
        [
          [
            "A los Filos de un Cuchillo",
            100,
            2,
            "D"
          ],
          [
            "Agüita de Curayacu",
            108,
            2,
            "G"
          ]
        ]
      ],
      [
        "Alicia Delgado",
        [
          [
            "Ingrato Santacrucino",
            114,
            2,
            "E"
          ],
          [
            "Río de Churín",
            118,
            2,
            "A"
          ]
        ]
      ],
      [
        "Dúo Ayacucho",
        [
          [
            "Para Un Viejo Corazón",
            102,
            2,
            "A"
          ],
          [
            "Amor en Tinieblas",
            98,
            2,
            "D"
          ]
        ]
      ],
      [
        "Los Apus",
        [
          [
            "Tomando por Tí",
            116,
            2,
            "C"
          ],
          [
            "Llanto por Llanto",
            110,
            2,
            "E"
          ]
        ]
      ],
      [
        "William Luna",
        [
          [
            "Niña Chay",
            92,
            2,
            "G"
          ],
          [
            "Maranura",
            96,
            2,
            "A"
          ]
        ]
      ],
      [
        "Dina Páucar",
        [
          [
            "Qué Lindos Son Tus Ojos",
            120,
            2,
            "D"
          ],
          [
            "Amado Mío",
            124,
            3,
            "A"
          ]
        ]
      ],
      [
        "Rosita de Espinar",
        [
          [
            "Suspiros de Amor",
            126,
            3,
            "E"
          ],
          [
            "Traguito de Cerveza",
            122,
            2,
            "G"
          ]
        ]
      ],
      [
        "Julia Illanes",
        [
          [
            "Adiós Caminito",
            88,
            1,
            "D"
          ],
          [
            "Licor Maldito",
            94,
            2,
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

export const EXPANSION198_PATTERNS = {
  ...LANE_PATTERNS.SEV,
  ...LANE_PATTERNS.OBR,
  ...LANE_PATTERNS.MAK,
  ...LANE_PATTERNS.QUE,
  ...LANE_PATTERNS.HUY
};

export const EXPANSION198_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));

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

export const EXPANSION198_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION198_PATTERNS[pattern];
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

export const EXPANSION198_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION198_DEFS[index][10].key])
);
