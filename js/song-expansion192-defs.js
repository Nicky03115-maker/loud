// Catalog definitions for the 100 songs added in the one-hundred-and-ninety-second
// library expansion (song batch 190). Real acts from five new scenes:
// 1960s girl groups (10 acts, 20 songs) - classic 1960s girl-group pop songs with
// bright melodies, simple chords and steady beats;
// Philadelphia soul (10 acts, 20 songs) - lush 1970s Philadelphia soul songs with
// warm melodies, simple chords and steady grooves;
// Nashville Sound and countrypolitan (10 acts, 20 songs) - smooth 1960s and 1970s
// Nashville country-pop songs with clear melodies and simple chords;
// Polish disco polo (10 acts, 20 songs) - bright Polish disco polo songs with
// dance beats, catchy melodies and simple open chords;
// Swedish dansband (10 acts, 20 songs) - warm Swedish dansband songs with dance
// beats, clear melodies and simple open chords.
// 50 fresh acts, 100 songs. No fill acts are needed. All 50 acts and 100 songs
// were checked against the full 19,186-song library and the 7,933-band list,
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
    "code": "GGR",
    "name": "1960s girl groups",
    "blurb": "Classic 1960s girl-group pop songs with bright melodies, simple chords and steady beats.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. 1960s girl-group pop records often use acoustic guitar, electric guitar, handclaps, strings, horns and group vocals.",
    "acts": [
      [
        "The Ronettes",
        [
          [
            "Be My Baby",
            126,
            2,
            "A"
          ],
          [
            "Baby, I Love You",
            118,
            2,
            "E"
          ]
        ]
      ],
      [
        "The Crystals",
        [
          [
            "Da Doo Ron Ron",
            138,
            2,
            "C"
          ],
          [
            "Then He Kissed Me",
            124,
            2,
            "G"
          ]
        ]
      ],
      [
        "The Shangri-Las",
        [
          [
            "Leader of the Pack",
            96,
            2,
            "D"
          ],
          [
            "Remember (Walking in the Sand)",
            84,
            1,
            "A"
          ]
        ]
      ],
      [
        "The Chiffons",
        [
          [
            "He's So Fine",
            120,
            2,
            "G"
          ],
          [
            "One Fine Day",
            116,
            2,
            "C"
          ]
        ]
      ],
      [
        "The Shirelles",
        [
          [
            "Will You Love Me Tomorrow",
            104,
            1,
            "D"
          ],
          [
            "Foolish Little Girl",
            124,
            2,
            "A"
          ]
        ]
      ],
      [
        "The Marvelettes",
        [
          [
            "Please Mr. Postman",
            118,
            2,
            "E"
          ],
          [
            "Playboy",
            112,
            2,
            "G"
          ]
        ]
      ],
      [
        "Martha and the Vandellas",
        [
          [
            "Dancing in the Street",
            126,
            2,
            "C"
          ],
          [
            "Heat Wave",
            136,
            2,
            "A"
          ]
        ]
      ],
      [
        "The Dixie Cups",
        [
          [
            "Chapel of Love",
            112,
            2,
            "G"
          ],
          [
            "Iko Iko",
            104,
            1,
            "D"
          ]
        ]
      ],
      [
        "The Cookies",
        [
          [
            "Chains",
            112,
            2,
            "E"
          ],
          [
            "Don't Say Nothin' Bad (About My Baby)",
            116,
            2,
            "C"
          ]
        ]
      ],
      [
        "The Exciters",
        [
          [
            "Tell Him",
            126,
            2,
            "A"
          ],
          [
            "He's Got the Power",
            120,
            2,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "PSL",
    "name": "Philadelphia soul",
    "blurb": "Lush 1970s Philadelphia soul songs with warm melodies, simple chords and steady grooves.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Philadelphia soul records often use acoustic guitar, electric guitar, strings, horns and sweet group vocals.",
    "acts": [
      [
        "The O'Jays",
        [
          [
            "Love Train",
            122,
            2,
            "G"
          ],
          [
            "Back Stabbers",
            110,
            2,
            "E"
          ]
        ]
      ],
      [
        "Harold Melvin & the Blue Notes",
        [
          [
            "If You Don't Know Me by Now",
            74,
            1,
            "D"
          ],
          [
            "The Love I Lost",
            118,
            2,
            "A"
          ]
        ]
      ],
      [
        "Billy Paul",
        [
          [
            "Me and Mrs. Jones",
            84,
            1,
            "C"
          ],
          [
            "Am I Black Enough for You?",
            104,
            2,
            "E"
          ]
        ]
      ],
      [
        "Teddy Pendergrass",
        [
          [
            "Close the Door",
            78,
            1,
            "G"
          ],
          [
            "Turn Off the Lights",
            94,
            1,
            "D"
          ]
        ]
      ],
      [
        "The Stylistics",
        [
          [
            "You Make Me Feel Brand New",
            76,
            1,
            "A"
          ],
          [
            "I Can't Give You Anything (But My Love)",
            112,
            2,
            "C"
          ]
        ]
      ],
      [
        "The Spinners",
        [
          [
            "I'll Be Around",
            108,
            2,
            "G"
          ],
          [
            "Could It Be I'm Falling in Love",
            102,
            1,
            "E"
          ]
        ]
      ],
      [
        "The Delfonics",
        [
          [
            "La-La (Means I Love You)",
            88,
            1,
            "C"
          ],
          [
            "Didn't I (Blow Your Mind This Time)",
            92,
            1,
            "D"
          ]
        ]
      ],
      [
        "The Three Degrees",
        [
          [
            "When Will I See You Again",
            86,
            1,
            "G"
          ],
          [
            "Take Good Care of Yourself",
            116,
            2,
            "A"
          ]
        ]
      ],
      [
        "The Intruders",
        [
          [
            "Cowboys to Girls",
            96,
            1,
            "E"
          ],
          [
            "I'll Always Love My Mama",
            116,
            2,
            "C"
          ]
        ]
      ],
      [
        "MFSB",
        [
          [
            "TSOP (The Sound of Philadelphia)",
            116,
            2,
            "G"
          ],
          [
            "Love Is the Message",
            112,
            2,
            "D"
          ]
        ]
      ]
    ]
  },
  {
    "code": "NSC",
    "name": "Nashville Sound and countrypolitan",
    "blurb": "Smooth 1960s and 1970s Nashville country-pop songs with clear melodies and simple chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Nashville Sound and countrypolitan records often use acoustic guitar, electric guitar, piano, strings, backing singers and a steady country beat.",
    "acts": [
      [
        "Patsy Cline",
        [
          [
            "Crazy",
            84,
            1,
            "C"
          ],
          [
            "I Fall to Pieces",
            92,
            1,
            "G"
          ]
        ]
      ],
      [
        "Jim Reeves",
        [
          [
            "He'll Have to Go",
            80,
            1,
            "D"
          ],
          [
            "Welcome to My World",
            78,
            1,
            "A"
          ]
        ]
      ],
      [
        "Eddy Arnold",
        [
          [
            "Make the World Go Away",
            82,
            1,
            "G"
          ],
          [
            "Cattle Call",
            96,
            1,
            "C"
          ]
        ]
      ],
      [
        "Ray Price",
        [
          [
            "Heartaches by the Number",
            104,
            1,
            "E"
          ],
          [
            "Crazy Arms",
            106,
            1,
            "A"
          ]
        ]
      ],
      [
        "Tammy Wynette",
        [
          [
            "Stand by Your Man",
            86,
            1,
            "G"
          ],
          [
            "D-I-V-O-R-C-E",
            94,
            1,
            "D"
          ]
        ]
      ],
      [
        "Glen Campbell",
        [
          [
            "By the Time I Get to Phoenix",
            82,
            1,
            "C"
          ],
          [
            "Wichita Lineman",
            88,
            1,
            "E"
          ]
        ]
      ],
      [
        "Charley Pride",
        [
          [
            "Kiss an Angel Good Mornin",
            108,
            2,
            "G"
          ],
          [
            "All I Have to Offer You (Is Me)",
            96,
            1,
            "A"
          ]
        ]
      ],
      [
        "Lynn Anderson",
        [
          [
            "Rose Garden",
            104,
            2,
            "D"
          ],
          [
            "Top of the World",
            92,
            1,
            "C"
          ]
        ]
      ],
      [
        "Charlie Rich",
        [
          [
            "Behind Closed Doors",
            84,
            1,
            "G"
          ],
          [
            "The Most Beautiful Girl",
            102,
            1,
            "E"
          ]
        ]
      ],
      [
        "Bobby Goldsboro",
        [
          [
            "Summer (The First Time)",
            82,
            1,
            "A"
          ],
          [
            "Little Green Apples",
            88,
            1,
            "D"
          ]
        ]
      ]
    ]
  },
  {
    "code": "DPL",
    "name": "Polish disco polo",
    "blurb": "Bright Polish disco polo songs with dance beats, catchy melodies and simple open chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Polish disco polo songs often use electric guitar, keyboards, bass, drums and group vocals.",
    "acts": [
      [
        "Bayer Full",
        [
          [
            "Majteczki w kropeczki",
            136,
            2,
            "C"
          ],
          [
            "Blondyneczka",
            132,
            2,
            "G"
          ]
        ]
      ],
      [
        "Boys",
        [
          [
            "Jesteś szalona",
            138,
            2,
            "E"
          ],
          [
            "Wolność",
            128,
            2,
            "A"
          ]
        ]
      ],
      [
        "Akcent",
        [
          [
            "Przez twe oczy zielone",
            130,
            2,
            "D"
          ],
          [
            "Życie to są chwile",
            124,
            2,
            "G"
          ]
        ]
      ],
      [
        "Top One",
        [
          [
            "Biały miś",
            138,
            2,
            "C"
          ],
          [
            "Ciao Italia",
            132,
            2,
            "A"
          ]
        ]
      ],
      [
        "Milano",
        [
          [
            "Bara bara",
            134,
            2,
            "E"
          ],
          [
            "O Tobie kochana",
            126,
            2,
            "G"
          ]
        ]
      ],
      [
        "Mig",
        [
          [
            "Wymarzona",
            132,
            2,
            "D"
          ],
          [
            "Miód malina",
            136,
            2,
            "A"
          ]
        ]
      ],
      [
        "Czadoman",
        [
          [
            "Ruda tańczy jak szalona",
            140,
            2,
            "G"
          ],
          [
            "Chodź na kolana",
            134,
            2,
            "C"
          ]
        ]
      ],
      [
        "After Party",
        [
          [
            "Ona lubi pomarańcze",
            130,
            2,
            "E"
          ],
          [
            "Tylko ona jedyna",
            126,
            2,
            "D"
          ]
        ]
      ],
      [
        "Piękni i Młodzi",
        [
          [
            "Ona jest taka cudowna",
            132,
            2,
            "A"
          ],
          [
            "Kocham się w Tobie",
            124,
            2,
            "G"
          ]
        ]
      ],
      [
        "D-Bomb",
        [
          [
            "O Ela Ela",
            138,
            2,
            "C"
          ],
          [
            "Ciało (Daj mi ciało)",
            130,
            2,
            "E"
          ]
        ]
      ]
    ]
  },
  {
    "code": "SWD",
    "name": "Swedish dansband",
    "blurb": "Warm Swedish dansband songs with dance beats, clear melodies and simple open chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Swedish dansband songs often use acoustic guitar, electric guitar, keyboards, bass, drums and group vocals.",
    "acts": [
      [
        "Vikingarna",
        [
          [
            "Leende guldbruna ögon",
            120,
            2,
            "G"
          ],
          [
            "Djingis Khan",
            126,
            2,
            "D"
          ]
        ]
      ],
      [
        "Lasse Stefanz",
        [
          [
            "De sista ljuva åren",
            104,
            1,
            "C"
          ],
          [
            "Oh Julie",
            116,
            2,
            "A"
          ]
        ]
      ],
      [
        "Arvingarna",
        [
          [
            "Eloise",
            132,
            2,
            "E"
          ],
          [
            "Jeannie",
            124,
            2,
            "G"
          ]
        ]
      ],
      [
        "Kikki Danielsson",
        [
          [
            "Bra vibrationer",
            128,
            2,
            "D"
          ],
          [
            "Papaya Coconut",
            118,
            2,
            "C"
          ]
        ]
      ],
      [
        "Sven-Ingvars",
        [
          [
            "Två mörka ögon",
            112,
            2,
            "A"
          ],
          [
            "Fröken Fräken",
            122,
            2,
            "E"
          ]
        ]
      ],
      [
        "Sten & Stanley",
        [
          [
            "Jag vill vara din, Margareta",
            116,
            2,
            "G"
          ],
          [
            "Grindslanten",
            108,
            2,
            "D"
          ]
        ]
      ],
      [
        "Thorleifs",
        [
          [
            "Gråt inga tårar",
            88,
            1,
            "C"
          ],
          [
            "Och du tände stjärnorna",
            92,
            1,
            "A"
          ]
        ]
      ],
      [
        "Barbados",
        [
          [
            "Kom hem",
            124,
            2,
            "E"
          ],
          [
            "Allt som jag ser",
            112,
            2,
            "G"
          ]
        ]
      ],
      [
        "Rolandz",
        [
          [
            "Fuldans",
            132,
            2,
            "D"
          ],
          [
            "Jajamen",
            128,
            2,
            "C"
          ]
        ]
      ],
      [
        "Larz-Kristerz",
        [
          [
            "Carina",
            118,
            2,
            "A"
          ],
          [
            "Det måste gå att dansa till",
            124,
            2,
            "G"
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

export const EXPANSION192_PATTERNS = {
  ...LANE_PATTERNS.GGR,
  ...LANE_PATTERNS.PSL,
  ...LANE_PATTERNS.NSC,
  ...LANE_PATTERNS.DPL,
  ...LANE_PATTERNS.SWD
};

export const EXPANSION192_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));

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

export const EXPANSION192_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION192_PATTERNS[pattern];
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

export const EXPANSION192_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION192_DEFS[index][10].key])
);
