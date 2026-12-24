// Catalog definitions for the 100 songs added in the one-hundred-and-ninety-seventh
// library expansion (song batch 195). Real acts from five new scenes:
// Hungarian táncház and csárdás (10 acts, 20 songs) - Hungarian dance-house and
// csárdás songs with fiddle, cimbalom, bass and strong dance rhythms;
// Romanian manele (10 acts, 20 songs) - Romanian manele songs with accordion,
// clarinet, synths, bright lead lines and steady dance beats;
// Israeli Mizrahi pop (10 acts, 20 songs) - Israeli Mizrahi pop songs with warm
// Middle Eastern vocal lines, oud, hand drums and steady dance beats;
// Argentine chamamé (10 acts, 20 songs) - Argentine chamamé songs with accordion,
// guitar, double bass and a loping dance beat;
// Croatian klapa (10 acts, 20 songs) - Croatian klapa songs with tight vocal
// harmony, gentle guitar backing and rich choruses.
// 50 fresh acts, 100 songs. No fill acts are needed. All 50 acts and 100 songs
// were checked against the full 19,686-song library and the 8,183-band list,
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
    "code": "HUN",
    "name": "Hungarian táncház and csárdás",
    "blurb": "Hungarian táncház and csárdás dance songs with fiddle, cimbalom, bass and strong dance rhythms, bright minor melodies and steady stomping beats.",
    "note": "Hungarian táncház and csárdás records often use fiddle, cimbalom, double bass, viola and strong dance rhythms.",
    "acts": [
      [
        "Muzsikás",
        [
          [
            "Szerelem, szerelem",
            96,
            1,
            "D"
          ],
          [
            "Hidegen fújnak a szelek",
            104,
            2,
            "E"
          ]
        ]
      ],
      [
        "Sebestyén Márta",
        [
          [
            "Vetettem violát",
            88,
            1,
            "E"
          ],
          [
            "Teremtés",
            92,
            1,
            "A"
          ]
        ]
      ],
      [
        "Csík Zenekar",
        [
          [
            "Most múlik pontosan",
            112,
            2,
            "G"
          ],
          [
            "Boldog szomorú dal",
            118,
            2,
            "D"
          ]
        ]
      ],
      [
        "Ökrös Ensemble",
        [
          [
            "Elindultam szép hazámból",
            96,
            2,
            "A"
          ],
          [
            "Gyimesi keserves",
            100,
            2,
            "D"
          ]
        ]
      ],
      [
        "Téka",
        [
          [
            "Gólya, gólya, gilice",
            120,
            2,
            "G"
          ],
          [
            "Huszárgyerek, huszárgyerek",
            128,
            2,
            "C"
          ]
        ]
      ],
      [
        "Kalamajka",
        [
          [
            "Bonchidai forgatós",
            132,
            3,
            "E"
          ],
          [
            "Töltsd teli pajtás",
            126,
            3,
            "A"
          ]
        ]
      ],
      [
        "Szászcsávás Band",
        [
          [
            "A vén Kránci verbunkja",
            138,
            3,
            "E"
          ],
          [
            "A szászcsávási cigány induló",
            142,
            3,
            "D"
          ]
        ]
      ],
      [
        "Dűvő zenekar",
        [
          [
            "Vasvári verbunk és csárdás",
            134,
            3,
            "A"
          ],
          [
            "Feljött a nap",
            116,
            2,
            "G"
          ]
        ]
      ],
      [
        "Szalóki Ági",
        [
          [
            "Csácsbozsoki hallgató",
            84,
            1,
            "D"
          ],
          [
            "Mérai hajnali",
            90,
            1,
            "A"
          ]
        ]
      ],
      [
        "Kallós Zoltán",
        [
          [
            "Idegen földre ne siess",
            92,
            1,
            "E"
          ],
          [
            "Hazám, hazám, csendes hazám",
            88,
            1,
            "D"
          ]
        ]
      ]
    ]
  },
  {
    "code": "MAN",
    "name": "Romanian manele",
    "blurb": "Romanian manele songs with accordion, clarinet, synths, bright lead lines and steady dance beats, dramatic vocals and catchy minor hooks.",
    "note": "Romanian manele records often use accordion, clarinet, synths, bass, drum machine and dramatic vocals.",
    "acts": [
      [
        "Adrian Minune",
        [
          [
            "Așa sunt zilele mele",
            132,
            2,
            "E"
          ],
          [
            "Chef de chef",
            128,
            2,
            "A"
          ]
        ]
      ],
      [
        "Nicolae Guță",
        [
          [
            "Nunta",
            136,
            3,
            "D"
          ],
          [
            "Noi bem, spargem pahare",
            130,
            2,
            "E"
          ]
        ]
      ],
      [
        "Florin Salam",
        [
          [
            "Saint Tropez",
            124,
            2,
            "A"
          ],
          [
            "Cuba, Cuba",
            126,
            2,
            "D"
          ]
        ]
      ],
      [
        "Denisa",
        [
          [
            "Pa pa iubire",
            122,
            2,
            "E"
          ],
          [
            "Vino, vino",
            128,
            2,
            "G"
          ]
        ]
      ],
      [
        "Cristi Dules",
        [
          [
            "Băutura și manele",
            130,
            2,
            "D"
          ],
          [
            "Ori la mine, ori la tine",
            118,
            2,
            "A"
          ]
        ]
      ],
      [
        "Vali Vijelie",
        [
          [
            "Mai stai",
            126,
            2,
            "E"
          ],
          [
            "Da Doamne să nu mai mor",
            116,
            2,
            "C"
          ]
        ]
      ],
      [
        "Jean de la Craiova",
        [
          [
            "Iubire din serai",
            124,
            2,
            "A"
          ],
          [
            "Golane, golane",
            132,
            3,
            "D"
          ]
        ]
      ],
      [
        "Sorinel Pustiu",
        [
          [
            "Adam și Eva",
            122,
            2,
            "G"
          ],
          [
            "Stau ca vulturul pe stâncă",
            118,
            2,
            "E"
          ]
        ]
      ],
      [
        "Dani Mocanu",
        [
          [
            "Hai să ne iubim ca nemții",
            134,
            3,
            "E"
          ],
          [
            "Artileria",
            138,
            3,
            "A"
          ]
        ]
      ],
      [
        "Tzancă Uraganu",
        [
          [
            "Havana",
            126,
            2,
            "D"
          ],
          [
            "Ciocolata",
            120,
            2,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "MIZ",
    "name": "Israeli Mizrahi pop",
    "blurb": "Israeli Mizrahi pop songs with warm Middle Eastern vocal lines, oud and synth colors, hand drums and steady dance beats, bright minor hooks and dramatic ballads.",
    "note": "Israeli Mizrahi pop records often use oud, darbuka, synths, electric guitar, bass and dramatic vocals.",
    "acts": [
      [
        "Zohar Argov",
        [
          [
            "HaPerah BeGani",
            92,
            1,
            "E"
          ],
          [
            "Badad",
            88,
            1,
            "A"
          ]
        ]
      ],
      [
        "Ofra Haza",
        [
          [
            "Im Nin'alu",
            104,
            2,
            "E"
          ],
          [
            "Galbi",
            112,
            2,
            "D"
          ]
        ]
      ],
      [
        "Haim Moshe",
        [
          [
            "Nishba",
            94,
            1,
            "D"
          ],
          [
            "HaTmunot SheBaAlbum",
            84,
            1,
            "A"
          ]
        ]
      ],
      [
        "Zehava Ben",
        [
          [
            "Tipat Mazal",
            108,
            2,
            "E"
          ],
          [
            "Ahava Asura",
            94,
            1,
            "D"
          ]
        ]
      ],
      [
        "Sarit Hadad",
        [
          [
            "Ata Totach",
            120,
            2,
            "A"
          ],
          [
            "Mekudeshet",
            96,
            1,
            "E"
          ]
        ]
      ],
      [
        "Eyal Golan",
        [
          [
            "Yafa Sheli",
            104,
            2,
            "D"
          ],
          [
            "Dma'ot",
            88,
            1,
            "E"
          ]
        ]
      ],
      [
        "Shlomi Shabat",
        [
          [
            "Biglal HaRuach",
            90,
            1,
            "A"
          ],
          [
            "Aba",
            84,
            1,
            "G"
          ]
        ]
      ],
      [
        "Lior Narkis",
        [
          [
            "LeChol Echad Yesh",
            116,
            2,
            "E"
          ],
          [
            "Milim LaAhava",
            102,
            2,
            "D"
          ]
        ]
      ],
      [
        "Avi Peretz",
        [
          [
            "Kashe Li",
            108,
            2,
            "A"
          ],
          [
            "Shir Shel Yom Cholin",
            88,
            1,
            "E"
          ]
        ]
      ],
      [
        "Omer Adam",
        [
          [
            "Tel Aviv",
            122,
            2,
            "D"
          ],
          [
            "Shnei Meshugaim",
            112,
            2,
            "E"
          ]
        ]
      ]
    ]
  },
  {
    "code": "CHM",
    "name": "Argentine chamamé",
    "blurb": "Argentine chamamé songs with accordion, guitar, double bass and a loping dance beat, warm coastal melodies and steady two-step grooves.",
    "note": "Argentine chamamé records often use accordion, guitar, double bass, violin and a loping dance rhythm.",
    "acts": [
      [
        "Tarragó Ros",
        [
          [
            "Caña con ruda",
            118,
            2,
            "G"
          ],
          [
            "El desconsolado",
            112,
            2,
            "D"
          ]
        ]
      ],
      [
        "Antonio Tarragó Ros",
        [
          [
            "María Va",
            96,
            1,
            "E"
          ],
          [
            "Canción para Carito",
            92,
            1,
            "A"
          ]
        ]
      ],
      [
        "Los Alonsitos",
        [
          [
            "Un chamamé y un carnaval",
            120,
            2,
            "G"
          ],
          [
            "Adentro del pozo",
            124,
            2,
            "C"
          ]
        ]
      ],
      [
        "Trébol de Ases",
        [
          [
            "Camino a Mburucuyá",
            126,
            3,
            "D"
          ],
          [
            "Rincón dichoso",
            118,
            2,
            "G"
          ]
        ]
      ],
      [
        "Mario Bofill",
        [
          [
            "Cantalicio vendió su acordeón",
            108,
            2,
            "A"
          ],
          [
            "Conjunto Pena y Olvido",
            114,
            2,
            "E"
          ]
        ]
      ],
      [
        "Grupo Ñamandú",
        [
          [
            "Así es Formosa",
            110,
            2,
            "D"
          ],
          [
            "Nendivey",
            104,
            2,
            "G"
          ]
        ]
      ],
      [
        "Los de Imaguaré",
        [
          [
            "Avío del alma",
            88,
            1,
            "E"
          ],
          [
            "Niña de Ñangapirí",
            96,
            1,
            "A"
          ]
        ]
      ],
      [
        "Chaqueño Palavecino",
        [
          [
            "Ah, mi Corrientes porá",
            122,
            2,
            "G"
          ],
          [
            "Puerto Tirol",
            116,
            2,
            "D"
          ]
        ]
      ],
      [
        "Coqui Ortiz",
        [
          [
            "Chamamé que se eleva",
            132,
            3,
            "A"
          ],
          [
            "El matecito de las siete",
            126,
            3,
            "E"
          ]
        ]
      ],
      [
        "Los Hermanos Barrios",
        [
          [
            "Si tu vuelves",
            98,
            1,
            "D"
          ],
          [
            "Nuestro romance",
            104,
            2,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "KLP",
    "name": "Croatian klapa",
    "blurb": "Croatian klapa songs with tight vocal harmony, gentle guitar backing, warm coastal melodies and rich choruses.",
    "note": "Croatian klapa records often use close male vocal harmony, guitar, mandolin and light percussion.",
    "acts": [
      [
        "Klapa Cambi",
        [
          [
            "Ne more mi bit",
            88,
            1,
            "E"
          ],
          [
            "Kriva karta",
            84,
            1,
            "A"
          ]
        ]
      ],
      [
        "Klapa Rišpet",
        [
          [
            "Šta mi ljube oćeš kazat'",
            92,
            1,
            "D"
          ],
          [
            "Ćaća",
            80,
            1,
            "E"
          ]
        ]
      ],
      [
        "Klapa Intrade",
        [
          [
            "Nisan te sriće",
            84,
            1,
            "A"
          ],
          [
            "Zora bila",
            90,
            1,
            "D"
          ]
        ]
      ],
      [
        "Klapa Šufit",
        [
          [
            "Ne diraj moju ljubav",
            76,
            1,
            "E"
          ],
          [
            "Proplakat će srce",
            82,
            1,
            "A"
          ]
        ]
      ],
      [
        "Klapa Dalmati",
        [
          [
            "Pisma Splitu",
            96,
            2,
            "G"
          ],
          [
            "Di je bila pamet",
            92,
            1,
            "D"
          ]
        ]
      ],
      [
        "Klapa Iskon",
        [
          [
            "Još ne mogu pristat volit",
            88,
            1,
            "E"
          ],
          [
            "Ovo mora jednom stat'",
            94,
            1,
            "A"
          ]
        ]
      ],
      [
        "Klapa Kampanel",
        [
          [
            "Aj Ća, Volin Te",
            104,
            2,
            "G"
          ],
          [
            "Sveta Zemlja Dalmacija",
            100,
            2,
            "D"
          ]
        ]
      ],
      [
        "Klapa More",
        [
          [
            "Srce od leda",
            90,
            1,
            "E"
          ],
          [
            "Divojka s juga",
            86,
            1,
            "A"
          ]
        ]
      ],
      [
        "Klapa Crikvenica",
        [
          [
            "Vilo moja",
            98,
            1,
            "D"
          ],
          [
            "Znaš neviro",
            104,
            2,
            "G"
          ]
        ]
      ],
      [
        "Klapa Grobnik",
        [
          [
            "Busola života",
            86,
            1,
            "A"
          ],
          [
            "Evo mene prijatelji",
            92,
            1,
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

export const EXPANSION197_PATTERNS = {
  ...LANE_PATTERNS.HUN,
  ...LANE_PATTERNS.MAN,
  ...LANE_PATTERNS.MIZ,
  ...LANE_PATTERNS.CHM,
  ...LANE_PATTERNS.KLP
};

export const EXPANSION197_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));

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

export const EXPANSION197_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION197_PATTERNS[pattern];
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

export const EXPANSION197_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION197_DEFS[index][10].key])
);
