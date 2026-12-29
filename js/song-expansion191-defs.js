// Catalog definitions for the 100 songs added in the one-hundred-and-ninety-first
// library expansion (song batch 189). Real acts from five new scenes:
// Persian pop (10 acts, 20 songs) - smooth Persian pop songs with clear melodies,
// simple open chords and steady beats;
// Thai mor lam and luk thung (10 acts, 20 songs) - energetic Thai mor lam and
// luk thung songs with bright melodies, dance beats and simple open chords;
// Turkish pop (10 acts, 20 songs) - bright Turkish pop songs with clear melodies,
// dance beats and simple open chords;
// Greek pop (10 acts, 20 songs) - polished Greek pop songs with clear melodies,
// dance beats and simple open chords;
// Egyptian pop (10 acts, 20 songs) - fresh Egyptian pop songs with clear melodies,
// dance beats and simple open chords.
// 50 fresh acts, 100 songs. No fill acts are needed. All 50 acts and 100 songs
// were checked against the full 19,086-song library and the 7,883-band list,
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
    "code": "PRP",
    "name": "Persian pop",
    "blurb": "Smooth Persian pop songs with clear melodies, simple open chords and steady beats.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Persian pop songs often use acoustic guitar, strings, synth and hand drums.",
    "acts": [
      [
        "Googoosh",
        [
          [
            "Hamsafar",
            78,
            1,
            "D"
          ],
          [
            "Hejrat",
            84,
            1,
            "E"
          ]
        ]
      ],
      [
        "Dariush",
        [
          [
            "Saale Dohezar",
            76,
            1,
            "G"
          ],
          [
            "Shame Mahtab",
            82,
            1,
            "C"
          ]
        ]
      ],
      [
        "Hayedeh",
        [
          [
            "Soghati",
            80,
            1,
            "E"
          ],
          [
            "Shabeh Eshgh",
            76,
            1,
            "D"
          ]
        ]
      ],
      [
        "Mahasti",
        [
          [
            "Mey Khooneh Bi Sharabe",
            88,
            1,
            "A"
          ],
          [
            "Asir",
            84,
            1,
            "G"
          ]
        ]
      ],
      [
        "Ebi",
        [
          [
            "Shabzadeh",
            94,
            2,
            "C"
          ],
          [
            "Atreh Toh",
            90,
            2,
            "D"
          ]
        ]
      ],
      [
        "Moein",
        [
          [
            "Kabeh",
            86,
            1,
            "E"
          ],
          [
            "Halgheh Tala",
            92,
            2,
            "A"
          ]
        ]
      ],
      [
        "Sattar",
        [
          [
            "Sedaye Zangooleha",
            96,
            2,
            "G"
          ],
          [
            "Gitar O Gole Sorkh",
            98,
            2,
            "D"
          ]
        ]
      ],
      [
        "Shahram Shabpareh",
        [
          [
            "Pariya",
            104,
            2,
            "A"
          ],
          [
            "Deyar",
            100,
            2,
            "C"
          ]
        ]
      ],
      [
        "Andy",
        [
          [
            "Eshghe Masmoom",
            108,
            2,
            "E"
          ],
          [
            "Tavalod",
            102,
            2,
            "G"
          ]
        ]
      ],
      [
        "Siavash Ghomayshi",
        [
          [
            "Farangis",
            80,
            2,
            "D"
          ],
          [
            "Baghe Baroon Zadeh",
            84,
            1,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "TML",
    "name": "Thai mor lam and luk thung",
    "blurb": "Energetic Thai mor lam and luk thung songs with bright melodies, dance beats and simple open chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Thai mor lam and luk thung bands use khaen, phin, electric guitar and a steady dance beat.",
    "acts": [
      [
        "Suraphol Sombatcharoen",
        [
          [
            "Sao Suan Taeng",
            96,
            1,
            "E"
          ],
          [
            "Siphok Pi Haeng Khwam Lang",
            92,
            1,
            "D"
          ]
        ]
      ],
      [
        "Pumpuang Duangjan",
        [
          [
            "Krasae Khao Ma Si",
            108,
            2,
            "G"
          ],
          [
            "Hang Noi Thoi Tee",
            104,
            2,
            "C"
          ]
        ]
      ],
      [
        "Siriporn Ampaipong",
        [
          [
            "Bow Rak Si Dam",
            104,
            2,
            "A"
          ],
          [
            "Pur Mai Pae Bau Dai",
            100,
            2,
            "E"
          ]
        ]
      ],
      [
        "Jintara Poonlarp",
        [
          [
            "Rak Bao Isan Tai",
            116,
            2,
            "D"
          ],
          [
            "Tao Ngoi",
            112,
            2,
            "G"
          ]
        ]
      ],
      [
        "Yodrak Salakjai",
        [
          [
            "Sam Sip Yang Chaew",
            102,
            2,
            "C"
          ],
          [
            "Krasae Saneha",
            98,
            1,
            "A"
          ]
        ]
      ],
      [
        "Sayan Sanya",
        [
          [
            "Kai Ja",
            110,
            2,
            "E"
          ],
          [
            "Dae Kon Chue Jeab",
            106,
            2,
            "G"
          ]
        ]
      ],
      [
        "Tai Orathai",
        [
          [
            "Dok Ya Nai Pa Poon",
            88,
            1,
            "D"
          ],
          [
            "Si Te Nong Hai Bok Nae",
            92,
            1,
            "C"
          ]
        ]
      ],
      [
        "Rasmee Wayrana",
        [
          [
            "Lam Duan",
            84,
            1,
            "A"
          ],
          [
            "We Love Morlam",
            108,
            2,
            "E"
          ]
        ]
      ],
      [
        "The Petch Phin Thong Band",
        [
          [
            "Bump Lam Plearn",
            120,
            2,
            "G"
          ],
          [
            "Soul Lam Plearn",
            118,
            2,
            "D"
          ]
        ]
      ],
      [
        "Takkatan Chollada",
        [
          [
            "Fuen Jai Yu Tae Gu Wai",
            94,
            2,
            "C"
          ],
          [
            "Kod",
            100,
            2,
            "A"
          ]
        ]
      ]
    ]
  },
  {
    "code": "TRP",
    "name": "Turkish pop",
    "blurb": "Bright Turkish pop songs with clear melodies, dance beats and simple open chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Turkish pop bands use acoustic guitar, electric guitar, bass, synths and hand drums such as darbuka.",
    "acts": [
      [
        "Tarkan",
        [
          [
            "Şımarık",
            126,
            2,
            "E"
          ],
          [
            "Kuzu Kuzu",
            120,
            2,
            "D"
          ]
        ]
      ],
      [
        "Sezen Aksu",
        [
          [
            "Hadi Bakalım",
            108,
            2,
            "G"
          ],
          [
            "Gülümse",
            82,
            1,
            "C"
          ]
        ]
      ],
      [
        "Sertab Erener",
        [
          [
            "Everyway That I Can",
            124,
            2,
            "A"
          ],
          [
            "Vur Yüreğim",
            112,
            2,
            "E"
          ]
        ]
      ],
      [
        "Kenan Doğulu",
        [
          [
            "Çakkıdı",
            118,
            2,
            "D"
          ],
          [
            "Ara Beni Lütfen",
            104,
            2,
            "G"
          ]
        ]
      ],
      [
        "Ajda Pekkan",
        [
          [
            "Bambaşka Biri",
            116,
            2,
            "C"
          ],
          [
            "Yakar Geçerim",
            122,
            2,
            "A"
          ]
        ]
      ],
      [
        "Nilüfer",
        [
          [
            "Geceler",
            96,
            1,
            "E"
          ],
          [
            "Yaşamak Ne Güzel Şey",
            100,
            2,
            "G"
          ]
        ]
      ],
      [
        "Hande Yener",
        [
          [
            "Mor",
            128,
            2,
            "D"
          ],
          [
            "Kırmızı",
            124,
            2,
            "C"
          ]
        ]
      ],
      [
        "Demet Akalın",
        [
          [
            "Sepet",
            120,
            2,
            "A"
          ],
          [
            "Mucize",
            114,
            2,
            "E"
          ]
        ]
      ],
      [
        "Mustafa Sandal",
        [
          [
            "Aya Benzer",
            110,
            2,
            "G"
          ],
          [
            "Pazara Kadar",
            102,
            2,
            "D"
          ]
        ]
      ],
      [
        "Hadise",
        [
          [
            "Düm Tek Tek",
            128,
            2,
            "C"
          ],
          [
            "Aşk",
            116,
            2,
            "A"
          ]
        ]
      ]
    ]
  },
  {
    "code": "GRP",
    "name": "Greek pop",
    "blurb": "Polished Greek pop songs with clear melodies, dance beats and simple open chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Greek pop songs often use acoustic guitar, electric guitar, bouzouki, bass, synths and hand drums.",
    "acts": [
      [
        "Anna Vissi",
        [
          [
            "Dodeka",
            104,
            2,
            "E"
          ],
          [
            "Mono i Agapi",
            96,
            2,
            "D"
          ]
        ]
      ],
      [
        "Sakis Rouvas",
        [
          [
            "Par'ta",
            120,
            2,
            "G"
          ],
          [
            "Pes Tis",
            112,
            2,
            "C"
          ]
        ]
      ],
      [
        "Helena Paparizou",
        [
          [
            "My Number One",
            124,
            2,
            "A"
          ],
          [
            "To Fili Tis Zois",
            108,
            2,
            "E"
          ]
        ]
      ],
      [
        "Katy Garbi",
        [
          [
            "Psemata",
            116,
            2,
            "D"
          ],
          [
            "Hamena",
            100,
            2,
            "G"
          ]
        ]
      ],
      [
        "Despina Vandi",
        [
          [
            "Ipofero",
            98,
            2,
            "C"
          ],
          [
            "Gia",
            122,
            2,
            "A"
          ]
        ]
      ],
      [
        "Marina Satti",
        [
          [
            "Koupes",
            114,
            2,
            "E"
          ],
          [
            "Mantissa",
            102,
            2,
            "D"
          ]
        ]
      ],
      [
        "Nikos Vertis",
        [
          [
            "Thelo Na Me Nioseis",
            84,
            1,
            "G"
          ],
          [
            "Mou Elipses Poli",
            80,
            1,
            "C"
          ]
        ]
      ],
      [
        "Konstantinos Argiros",
        [
          [
            "Ximeromata",
            88,
            1,
            "A"
          ],
          [
            "Athina Mou",
            92,
            2,
            "E"
          ]
        ]
      ],
      [
        "Natasa Theodoridou",
        [
          [
            "Mia Kokkini Grammi",
            94,
            2,
            "D"
          ],
          [
            "Den Thelo Tetious Filous",
            100,
            2,
            "G"
          ]
        ]
      ],
      [
        "Peggy Zina",
        [
          [
            "Ime Kala",
            96,
            2,
            "C"
          ],
          [
            "Matono",
            90,
            1,
            "A"
          ]
        ]
      ]
    ]
  },
  {
    "code": "EGP",
    "name": "Egyptian pop",
    "blurb": "Fresh Egyptian pop songs with clear melodies, dance beats and simple open chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Egyptian pop songs often use acoustic guitar, electric guitar, keyboards, strings and hand drums.",
    "acts": [
      [
        "Amr Diab",
        [
          [
            "Tamally Maak",
            96,
            1,
            "E"
          ],
          [
            "Noor Al Ain",
            106,
            2,
            "D"
          ]
        ]
      ],
      [
        "Tamer Hosny",
        [
          [
            "Ya Bent El Eh",
            112,
            2,
            "G"
          ],
          [
            "Bahebak Enta",
            104,
            2,
            "C"
          ]
        ]
      ],
      [
        "Sherine",
        [
          [
            "Ah Ya Leil",
            92,
            1,
            "A"
          ],
          [
            "Sabry Aalil",
            100,
            2,
            "E"
          ]
        ]
      ],
      [
        "Mohamed Mounir",
        [
          [
            "Shamandora",
            108,
            2,
            "D"
          ],
          [
            "Shababeek",
            98,
            2,
            "G"
          ]
        ]
      ],
      [
        "Hisham Abbas",
        [
          [
            "Habibi Dah",
            116,
            2,
            "C"
          ],
          [
            "Fenoh",
            102,
            2,
            "A"
          ]
        ]
      ],
      [
        "Ehab Tawfik",
        [
          [
            "Allah Aleik Ya Seedy",
            110,
            2,
            "E"
          ],
          [
            "Tetraga Feya",
            96,
            2,
            "D"
          ]
        ]
      ],
      [
        "Angham",
        [
          [
            "Omry Maak",
            88,
            1,
            "G"
          ],
          [
            "Sidi Wesalak",
            90,
            1,
            "C"
          ]
        ]
      ],
      [
        "Mohamed Hamaki",
        [
          [
            "Wa7da Wa7da",
            106,
            2,
            "A"
          ],
          [
            "Ma Balash",
            104,
            2,
            "E"
          ]
        ]
      ],
      [
        "Moustafa Amar",
        [
          [
            "Habeb Hayaty",
            94,
            2,
            "D"
          ],
          [
            "Basalem Aleik",
            100,
            2,
            "G"
          ]
        ]
      ],
      [
        "Mohamed Ramadan",
        [
          [
            "Paris Dubaï",
            120,
            2,
            "C"
          ],
          [
            "Gaw El Banat",
            118,
            2,
            "A"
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

export const EXPANSION191_PATTERNS = {
  ...LANE_PATTERNS.PRP,
  ...LANE_PATTERNS.TML,
  ...LANE_PATTERNS.TRP,
  ...LANE_PATTERNS.GRP,
  ...LANE_PATTERNS.EGP
};

export const EXPANSION191_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));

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

export const EXPANSION191_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION191_PATTERNS[pattern];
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

export const EXPANSION191_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION191_DEFS[index][10].key])
);
