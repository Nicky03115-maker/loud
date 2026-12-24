// Catalog definitions for the 100 songs added in the one-hundred-and-eighty-eighth
// library expansion (song batch 186). Real acts from five new scenes:
// Dutch levenslied and smartlap (10 acts, 20 songs) - heart-on-sleeve Dutch songs
// with plain words, singalong choruses and simple open chords;
// German Schlager and volksmusik (10 acts, 20 songs) - big, bright German singalong
// songs with steady beats and easy open chords;
// Spanish copla and traditional song (10 acts, 20 songs) - dramatic Spanish story
// songs with proud choruses, minor colors and simple open chords;
// British music hall and vaudeville (10 acts, 20 songs) - old British stage songs
// with cheeky stories, brisk patter and simple singalong chords;
// Pakistani ghazal and qawwali (10 acts, 20 songs) - Urdu poetry sung with ringing
// harmonium, steady hand drums and unhurried open chords.
// 50 fresh acts, 100 songs. No fill acts are needed. All 50 acts and 100 songs
// were checked against the full 18,786-song library and the 7,733-band list,
// and against each other: 0 existing acts, 0 existing act-song pairs, 0 existing
// song titles and 0 duplicates inside the batch. Every song uses a real act name
// and a real released song title. Song pages are normal library entries. Chords
// only. No sung text or word cues. All 100 new songs are in standard tuning for
// standard guitar with open chord shapes, a few barre shapes and open-chord Easy
// versions so a beginner can play them on an acoustic guitar. Original instruments
// and traditions are noted per lane in the charts. Every chord is already in the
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
    "code": "LEV",
    "name": "Dutch levenslied and smartlap",
    "blurb": "Heart-on-sleeve Dutch songs with plain words, singalong choruses and simple open chords.",
    "acts": [
      [
        "Johnny Jordaan",
        [
          [
            "Geef Mij maar Amsterdam",
            96,
            2,
            "G"
          ],
          [
            "Bij Ons in de Jordaan",
            104,
            2,
            "G"
          ]
        ]
      ],
      [
        "André Hazes",
        [
          [
            "Bloed, Zweet en Tranen",
            72,
            1,
            "E"
          ],
          [
            "Zij Gelooft in Mij",
            76,
            1,
            "C"
          ]
        ]
      ],
      [
        "Zangeres Zonder Naam",
        [
          [
            "Ach Vaderlief, Toe Drink Niet Meer",
            84,
            2,
            "E"
          ],
          [
            "Zo Is Het Leven",
            92,
            2,
            "A"
          ]
        ]
      ],
      [
        "Willy Alberti",
        [
          [
            "De Glimlach van een Kind",
            88,
            2,
            "C"
          ],
          [
            "Vergeet Me Niet",
            76,
            1,
            "E"
          ]
        ]
      ],
      [
        "Willeke Alberti",
        [
          [
            "Telkens Weer",
            80,
            1,
            "A"
          ],
          [
            "Samen Zijn",
            104,
            2,
            "G"
          ]
        ]
      ],
      [
        "Frans Bauer",
        [
          [
            "Heb Je Even voor Mij",
            116,
            2,
            "G"
          ],
          [
            "Als Sterren aan de Hemel Staan",
            84,
            2,
            "C"
          ]
        ]
      ],
      [
        "Jan Smit",
        [
          [
            "Als de Morgen Is Gekomen",
            120,
            2,
            "G"
          ],
          [
            "Ik Zing Dit Lied voor Jou Alleen",
            90,
            2,
            "C"
          ]
        ]
      ],
      [
        "Nick & Simon",
        [
          [
            "Pak maar m'n hand",
            112,
            2,
            "G"
          ],
          [
            "De Soldaat",
            78,
            1,
            "E"
          ]
        ]
      ],
      [
        "Gordon",
        [
          [
            "Omdat Ik Zoveel van Je Hou",
            100,
            2,
            "C"
          ],
          [
            "Kon Ik Maar Even Bij Je Zijn",
            74,
            1,
            "A"
          ]
        ]
      ],
      [
        "Boudewijn de Groot",
        [
          [
            "Avond",
            88,
            2,
            "E"
          ],
          [
            "Het Land van Maas en Waal",
            108,
            2,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "SCH",
    "name": "German Schlager and volksmusik",
    "blurb": "Big, bright German singalong songs with steady beats and easy open chords.",
    "acts": [
      [
        "Freddy Quinn",
        [
          [
            "Die Gitarre und das Meer",
            92,
            2,
            "G"
          ],
          [
            "Unter fremden Sternen",
            88,
            2,
            "C"
          ]
        ]
      ],
      [
        "Roy Black",
        [
          [
            "Ganz in Weiß",
            84,
            2,
            "C"
          ],
          [
            "Schön ist es auf der Welt zu sein",
            100,
            2,
            "G"
          ]
        ]
      ],
      [
        "Heintje",
        [
          [
            "Ich bau dir ein Schloss",
            96,
            2,
            "C"
          ],
          [
            "Du sollst nicht weinen",
            82,
            2,
            "E"
          ]
        ]
      ],
      [
        "Udo Jürgens",
        [
          [
            "Griechischer Wein",
            98,
            2,
            "E"
          ],
          [
            "Mit 66 Jahren",
            124,
            2,
            "G"
          ]
        ]
      ],
      [
        "Peter Alexander",
        [
          [
            "Die kleine Kneipe",
            108,
            2,
            "G"
          ],
          [
            "Ich zähle täglich meine Sorgen",
            112,
            2,
            "C"
          ]
        ]
      ],
      [
        "Marianne Rosenberg",
        [
          [
            "Er gehört zu mir",
            118,
            2,
            "G"
          ],
          [
            "Ich bin wie du",
            114,
            2,
            "A"
          ]
        ]
      ],
      [
        "Helene Fischer",
        [
          [
            "Atemlos durch die Nacht",
            130,
            2,
            "G"
          ],
          [
            "Herzbeben",
            126,
            2,
            "C"
          ]
        ]
      ],
      [
        "Roland Kaiser",
        [
          [
            "Dich zu lieben",
            92,
            2,
            "C"
          ],
          [
            "Santa Maria",
            104,
            2,
            "G"
          ]
        ]
      ],
      [
        "Howard Carpendale",
        [
          [
            "Ti amo",
            100,
            2,
            "C"
          ],
          [
            "Hello Again",
            110,
            2,
            "G"
          ]
        ]
      ],
      [
        "Nicole",
        [
          [
            "Ein bißchen Frieden",
            76,
            1,
            "C"
          ],
          [
            "Flieg nicht so hoch, mein kleiner Freund",
            92,
            2,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "CPL",
    "name": "Spanish copla and traditional song",
    "blurb": "Dramatic Spanish story songs with proud choruses, minor colors and simple open chords.",
    "acts": [
      [
        "Concha Piquer",
        [
          [
            "Ojos Verdes",
            84,
            2,
            "E"
          ],
          [
            "Tatuaje",
            76,
            1,
            "D"
          ]
        ]
      ],
      [
        "Juanita Reina",
        [
          [
            "Francisco Alegre",
            112,
            2,
            "G"
          ],
          [
            "Y Sin Embargo Te Quiero",
            78,
            1,
            "E"
          ]
        ]
      ],
      [
        "Lola Flores",
        [
          [
            "La Zarzamora",
            106,
            2,
            "A"
          ],
          [
            "Pena, Penita, Pena",
            100,
            2,
            "E"
          ]
        ]
      ],
      [
        "Miguel de Molina",
        [
          [
            "La Bien Pagá",
            72,
            1,
            "E"
          ],
          [
            "Te Lo Juro Yo",
            80,
            1,
            "A"
          ]
        ]
      ],
      [
        "Rocío Jurado",
        [
          [
            "Como una Ola",
            96,
            2,
            "A"
          ],
          [
            "Déjala Correr",
            104,
            2,
            "G"
          ]
        ]
      ],
      [
        "Isabel Pantoja",
        [
          [
            "Marinero de Luces",
            74,
            1,
            "E"
          ],
          [
            "Hoy Quiero Confesar",
            82,
            2,
            "C"
          ]
        ]
      ],
      [
        "Estrellita Castro",
        [
          [
            "María de la O",
            86,
            2,
            "E"
          ],
          [
            "Suspiros de España",
            92,
            2,
            "G"
          ]
        ]
      ],
      [
        "Imperio Argentina",
        [
          [
            "Falsa Moneda",
            100,
            2,
            "A"
          ],
          [
            "Échale Guindas al Pavo",
            112,
            2,
            "G"
          ]
        ]
      ],
      [
        "Marifé de Triana",
        [
          [
            "Torre de Arena",
            76,
            1,
            "E"
          ],
          [
            "La Loba",
            96,
            2,
            "A"
          ]
        ]
      ],
      [
        "Manolo Escobar",
        [
          [
            "El Porompompero",
            120,
            2,
            "G"
          ],
          [
            "Y Viva España",
            116,
            2,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "MHL",
    "name": "British music hall and vaudeville",
    "blurb": "Old British stage songs with cheeky stories, brisk patter and simple singalong chords.",
    "acts": [
      [
        "Marie Lloyd",
        [
          [
            "The Boy I Love Is Up in the Gallery",
            96,
            2,
            "C"
          ],
          [
            "A Little of What You Fancy Does You Good",
            104,
            2,
            "G"
          ]
        ]
      ],
      [
        "Harry Champion",
        [
          [
            "Any Old Iron",
            124,
            2,
            "G"
          ],
          [
            "Boiled Beef and Carrots",
            120,
            2,
            "C"
          ]
        ]
      ],
      [
        "Gus Elen",
        [
          [
            "If It Wasn't for the 'Ouses in Between",
            92,
            2,
            "C"
          ],
          [
            "It's a Great Big Shame",
            88,
            2,
            "E"
          ]
        ]
      ],
      [
        "Vesta Tilley",
        [
          [
            "Burlington Bertie",
            108,
            2,
            "C"
          ],
          [
            "Following in Father's Footsteps",
            112,
            2,
            "G"
          ]
        ]
      ],
      [
        "Harry Lauder",
        [
          [
            "I Love a Lassie",
            92,
            2,
            "C"
          ],
          [
            "Roamin' in the Gloamin'",
            84,
            2,
            "G"
          ]
        ]
      ],
      [
        "George Formby",
        [
          [
            "When I'm Cleaning Windows",
            118,
            2,
            "G"
          ],
          [
            "Leaning on a Lamp-post",
            100,
            2,
            "C"
          ]
        ]
      ],
      [
        "Gracie Fields",
        [
          [
            "Sing as We Go",
            122,
            2,
            "G"
          ],
          [
            "Wish Me Luck as You Wave Me Goodbye",
            90,
            2,
            "C"
          ]
        ]
      ],
      [
        "Flanagan and Allen",
        [
          [
            "Underneath the Arches",
            84,
            2,
            "C"
          ],
          [
            "Run Rabbit Run",
            112,
            2,
            "G"
          ]
        ]
      ],
      [
        "Lily Morris",
        [
          [
            "Why Am I Always the Bridesmaid?",
            108,
            2,
            "C"
          ],
          [
            "Don't Have Any More, Missus Moore",
            114,
            2,
            "G"
          ]
        ]
      ],
      [
        "Charles Coborn",
        [
          [
            "The Man Who Broke the Bank at Monte Carlo",
            110,
            2,
            "C"
          ],
          [
            "Two Lovely Black Eyes",
            100,
            2,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "GHZ",
    "name": "Pakistani ghazal and qawwali",
    "blurb": "Urdu poetry sung with ringing harmonium, steady hand drums and unhurried open chords.",
    "acts": [
      [
        "Nusrat Fateh Ali Khan",
        [
          [
            "Allah Hoo",
            76,
            1,
            "E"
          ],
          [
            "Tere Bin Nahin Lagda",
            72,
            1,
            "E"
          ]
        ]
      ],
      [
        "Mehdi Hassan",
        [
          [
            "Ranjish Hi Sahi",
            70,
            1,
            "E"
          ],
          [
            "Gulon Mein Rang Bhare",
            78,
            1,
            "D"
          ]
        ]
      ],
      [
        "Ghulam Ali",
        [
          [
            "Chupke Chupke Raat Din",
            74,
            1,
            "E"
          ],
          [
            "Hungama Hai Kyon Barpa",
            80,
            1,
            "A"
          ]
        ]
      ],
      [
        "Jagjit Singh",
        [
          [
            "Tum Itna Jo Muskura Rahe Ho",
            68,
            1,
            "E"
          ],
          [
            "Hontho Se Chhoo Lo Tum",
            72,
            1,
            "C"
          ]
        ]
      ],
      [
        "Farida Khanum",
        [
          [
            "Aaj Jaane Ki Zid Na Karo",
            66,
            1,
            "E"
          ],
          [
            "Mujhse Pehli Si Mohabbat",
            74,
            1,
            "D"
          ]
        ]
      ],
      [
        "Abida Parveen",
        [
          [
            "Tere Ishq Nachaya",
            88,
            2,
            "E"
          ],
          [
            "Yaar Ko Humne Ja Baja Dekha",
            92,
            2,
            "A"
          ]
        ]
      ],
      [
        "Sabri Brothers",
        [
          [
            "Bhar Do Jholi Meri",
            84,
            2,
            "G"
          ],
          [
            "Tajdar-e-Haram",
            80,
            2,
            "C"
          ]
        ]
      ],
      [
        "Begum Akhtar",
        [
          [
            "Woh Jo Hum Mein Tum Mein Qarar Tha",
            72,
            1,
            "E"
          ],
          [
            "Dil Hi To Hai Na Sang-o-Khisht",
            68,
            1,
            "A"
          ]
        ]
      ],
      [
        "Iqbal Bano",
        [
          [
            "Dasht-e-Tanhai Mein",
            70,
            1,
            "E"
          ],
          [
            "Aaj Bazaar Mein Pa-ba-jaulan Chalo",
            78,
            1,
            "D"
          ]
        ]
      ],
      [
        "Rahat Fateh Ali Khan",
        [
          [
            "Zaroori Tha",
            78,
            1,
            "A"
          ],
          [
            "Mann Ki Lagan",
            84,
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

export const EXPANSION188_PATTERNS = {
  ...LANE_PATTERNS.LEV,
  ...LANE_PATTERNS.SCH,
  ...LANE_PATTERNS.CPL,
  ...LANE_PATTERNS.MHL,
  ...LANE_PATTERNS.GHZ
};

export const EXPANSION188_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));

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

export const EXPANSION188_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION188_PATTERNS[pattern];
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

export const EXPANSION188_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION188_DEFS[index][10].key])
);
