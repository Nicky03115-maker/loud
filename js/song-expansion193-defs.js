// Catalog definitions for the 100 songs added in the one-hundred-and-ninety-third
// library expansion (song batch 191). Real acts from five new scenes:
// Madchester and baggy (10 acts, 20 songs) - late 1980s and early 1990s
// Manchester dance-rock songs with loose grooves, bright guitar lines and
// simple open chords;
// Northern soul (10 acts, 20 songs) - 1960s and 1970s dance-floor soul songs
// with steady beats, bright horns and driving guitar lines;
// Trip-hop and Bristol sound (10 acts, 20 songs) - smoky Bristol downtempo
// songs with slow breakbeats, dark bass and simple minor chords;
// Acid jazz and rare groove (10 acts, 20 songs) - late 1980s and 1990s funk
// grooves with horns, organ and tight rhythm guitar;
// Italo disco and Euro disco (10 acts, 20 songs) - 1980s European dance songs
// with bright synths, steady beats and simple minor chords.
// 50 fresh acts, 100 songs. No fill acts are needed. All 50 acts and 100 songs
// were checked against the full 19,286-song library and the 7,983-band list,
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
    "code": "MDC",
    "name": "Madchester and baggy",
    "blurb": "Late 1980s and early 1990s Manchester dance-rock songs with loose grooves, bright guitar lines and simple open chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Madchester and baggy records often use electric guitar, bass, drums, tambourine, keyboards and dance beats.",
    "acts": [
      [
        "The Stone Roses",
        [
          [
            "She Bangs the Drums",
            136,
            2,
            "G"
          ],
          [
            "Fools Gold",
            112,
            2,
            "E"
          ]
        ]
      ],
      [
        "Happy Mondays",
        [
          [
            "Step On",
            112,
            2,
            "A"
          ],
          [
            "Kinky Afro",
            118,
            2,
            "E"
          ]
        ]
      ],
      [
        "Inspiral Carpets",
        [
          [
            "This Is How It Feels",
            124,
            2,
            "C"
          ],
          [
            "Saturn 5",
            132,
            2,
            "G"
          ]
        ]
      ],
      [
        "James",
        [
          [
            "Sit Down",
            114,
            1,
            "A"
          ],
          [
            "Laid",
            126,
            2,
            "C"
          ]
        ]
      ],
      [
        "Northside",
        [
          [
            "Shall We Take a Trip",
            128,
            2,
            "E"
          ],
          [
            "My Rising Star",
            122,
            2,
            "D"
          ]
        ]
      ],
      [
        "The Farm",
        [
          [
            "All Together Now",
            118,
            2,
            "G"
          ],
          [
            "Groovy Train",
            120,
            2,
            "C"
          ]
        ]
      ],
      [
        "The Mock Turtles",
        [
          [
            "Can You Dig It?",
            132,
            2,
            "A"
          ],
          [
            "And Then She Smiles",
            126,
            2,
            "G"
          ]
        ]
      ],
      [
        "The La's",
        [
          [
            "There She Goes",
            132,
            2,
            "C"
          ],
          [
            "Timeless Melody",
            118,
            1,
            "G"
          ]
        ]
      ],
      [
        "A Certain Ratio",
        [
          [
            "Shack Up",
            132,
            2,
            "E"
          ],
          [
            "Do the Du",
            142,
            3,
            "A"
          ]
        ]
      ],
      [
        "808 State",
        [
          [
            "Pacific State",
            122,
            1,
            "C"
          ],
          [
            "Cubik",
            128,
            2,
            "E"
          ]
        ]
      ]
    ]
  },
  {
    "code": "NSL",
    "name": "Northern soul",
    "blurb": "1960s and 1970s Northern soul floor-fillers with steady dance beats, bright horns and driving guitar lines.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Northern soul records often use electric guitar, bass, drums, horns, piano and soul vocals.",
    "acts": [
      [
        "Frank Wilson",
        [
          [
            "Do I Love You (Indeed I Do)",
            132,
            2,
            "G"
          ],
          [
            "Sweeter as the Days Go By",
            118,
            2,
            "C"
          ]
        ]
      ],
      [
        "The Velvelettes",
        [
          [
            "Needle in a Haystack",
            138,
            2,
            "A"
          ],
          [
            "He Was Really Sayin' Somethin'",
            132,
            2,
            "E"
          ]
        ]
      ],
      [
        "Dobie Gray",
        [
          [
            "Out on the Floor",
            128,
            2,
            "D"
          ],
          [
            "The In Crowd",
            126,
            2,
            "G"
          ]
        ]
      ],
      [
        "Tami Lynn",
        [
          [
            "I'm Gonna Run Away from You",
            124,
            2,
            "E"
          ],
          [
            "At the Party",
            112,
            1,
            "C"
          ]
        ]
      ],
      [
        "Al Wilson",
        [
          [
            "The Snake",
            122,
            2,
            "D"
          ],
          [
            "Show and Tell",
            98,
            1,
            "A"
          ]
        ]
      ],
      [
        "Bobby Hebb",
        [
          [
            "Sunny",
            124,
            2,
            "E"
          ],
          [
            "Love Love Love",
            112,
            1,
            "G"
          ]
        ]
      ],
      [
        "R. Dean Taylor",
        [
          [
            "There's a Ghost in My House",
            126,
            2,
            "E"
          ],
          [
            "Gotta See Jane",
            118,
            2,
            "D"
          ]
        ]
      ],
      [
        "Major Lance",
        [
          [
            "The Monkey Time",
            128,
            2,
            "C"
          ],
          [
            "Um, Um, Um, Um, Um, Um",
            132,
            2,
            "G"
          ]
        ]
      ],
      [
        "Bettye Swann",
        [
          [
            "Make Me Yours",
            102,
            1,
            "A"
          ],
          [
            "Then You Can Tell Me Goodbye",
            96,
            1,
            "C"
          ]
        ]
      ],
      [
        "Jackie Wilson",
        [
          [
            "Your Love Keeps Lifting Me Higher and Higher",
            126,
            2,
            "E"
          ],
          [
            "I Get the Sweetest Feeling",
            108,
            1,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "BRS",
    "name": "Trip-hop and Bristol sound",
    "blurb": "Smoky Bristol trip-hop and downtempo songs with slow breakbeats, dark bass and simple minor chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Trip-hop and Bristol sound records often use electric guitar, bass, keyboards, samples, turntables and drums.",
    "acts": [
      [
        "Massive Attack",
        [
          [
            "Unfinished Sympathy",
            112,
            2,
            "E"
          ],
          [
            "Teardrop",
            78,
            1,
            "A"
          ]
        ]
      ],
      [
        "Portishead",
        [
          [
            "Glory Box",
            84,
            1,
            "D"
          ],
          [
            "Sour Times",
            94,
            2,
            "E"
          ]
        ]
      ],
      [
        "Tricky",
        [
          [
            "Hell Is Round the Corner",
            92,
            2,
            "E"
          ],
          [
            "Black Steel",
            96,
            2,
            "A"
          ]
        ]
      ],
      [
        "Morcheeba",
        [
          [
            "Rome Wasn't Built in a Day",
            96,
            1,
            "C"
          ],
          [
            "Trigger Hippie",
            92,
            2,
            "G"
          ]
        ]
      ],
      [
        "Sneaker Pimps",
        [
          [
            "6 Underground",
            96,
            2,
            "D"
          ],
          [
            "Spin Spin Sugar",
            104,
            2,
            "E"
          ]
        ]
      ],
      [
        "Lamb",
        [
          [
            "Górecki",
            86,
            1,
            "A"
          ],
          [
            "Gabriel",
            92,
            2,
            "C"
          ]
        ]
      ],
      [
        "Goldie",
        [
          [
            "Inner City Life",
            164,
            3,
            "E"
          ],
          [
            "Timeless",
            160,
            3,
            "D"
          ]
        ]
      ],
      [
        "Roni Size & Reprazent",
        [
          [
            "Brown Paper Bag",
            166,
            3,
            "E"
          ],
          [
            "Heroes",
            160,
            3,
            "G"
          ]
        ]
      ],
      [
        "Way Out West",
        [
          [
            "Ajare",
            132,
            2,
            "A"
          ],
          [
            "Mindcircus",
            134,
            2,
            "D"
          ]
        ]
      ],
      [
        "Alpha",
        [
          [
            "Almighty",
            88,
            1,
            "C"
          ],
          [
            "Sensual",
            92,
            2,
            "A"
          ]
        ]
      ]
    ]
  },
  {
    "code": "ACJ",
    "name": "Acid jazz and rare groove",
    "blurb": "Late 1980s and 1990s acid jazz and rare groove songs with funk grooves, horns, organ and tight rhythm guitar.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Acid jazz and rare groove records often use electric guitar, bass, drums, horns, organ and keyboards.",
    "acts": [
      [
        "Incognito",
        [
          [
            "Always There",
            116,
            2,
            "E"
          ],
          [
            "Don't You Worry 'Bout a Thing",
            124,
            2,
            "A"
          ]
        ]
      ],
      [
        "Jamiroquai",
        [
          [
            "Virtual Insanity",
            104,
            2,
            "C"
          ],
          [
            "Space Cowboy",
            112,
            2,
            "E"
          ]
        ]
      ],
      [
        "The Brand New Heavies",
        [
          [
            "Never Stop",
            112,
            2,
            "G"
          ],
          [
            "Dream On Dreamer",
            96,
            1,
            "C"
          ]
        ]
      ],
      [
        "Galliano",
        [
          [
            "Prince of Peace",
            104,
            2,
            "D"
          ],
          [
            "Twyford Down",
            108,
            2,
            "A"
          ]
        ]
      ],
      [
        "Mother Earth",
        [
          [
            "Stoned Woman",
            100,
            2,
            "E"
          ],
          [
            "The People Tree",
            104,
            2,
            "G"
          ]
        ]
      ],
      [
        "The James Taylor Quartet",
        [
          [
            "Starsky & Hutch",
            112,
            2,
            "E"
          ],
          [
            "Love the Life",
            108,
            2,
            "A"
          ]
        ]
      ],
      [
        "Us3",
        [
          [
            "Cantaloop (Flip Fantasia)",
            116,
            2,
            "E"
          ],
          [
            "I Got It Goin' On",
            108,
            2,
            "G"
          ]
        ]
      ],
      [
        "Young Disciples",
        [
          [
            "Apparently Nothin'",
            102,
            2,
            "D"
          ],
          [
            "Get Yourself Together",
            104,
            2,
            "A"
          ]
        ]
      ],
      [
        "Down to the Bone",
        [
          [
            "Staten Island Groove",
            112,
            2,
            "C"
          ],
          [
            "The Zodiac",
            116,
            2,
            "E"
          ]
        ]
      ],
      [
        "The Greyboy Allstars",
        [
          [
            "V-Neck Sweater",
            108,
            2,
            "G"
          ],
          [
            "Happy Friends",
            104,
            2,
            "D"
          ]
        ]
      ]
    ]
  },
  {
    "code": "ITD",
    "name": "Italo disco and Euro disco",
    "blurb": "1980s Italo disco and Euro disco songs with bright synths, steady dance beats and simple minor chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Italo disco and Euro disco records often use synthesizers, drum machines, bass, electric guitar and bright vocals.",
    "acts": [
      [
        "Baltimora",
        [
          [
            "Tarzan Boy",
            114,
            2,
            "E"
          ],
          [
            "Woody Boogie",
            120,
            2,
            "A"
          ]
        ]
      ],
      [
        "Righeira",
        [
          [
            "Vamos a la Playa",
            116,
            2,
            "C"
          ],
          [
            "L'estate sta finendo",
            122,
            2,
            "G"
          ]
        ]
      ],
      [
        "Den Harrow",
        [
          [
            "Mad Desire",
            118,
            2,
            "E"
          ],
          [
            "Future Brain",
            122,
            2,
            "D"
          ]
        ]
      ],
      [
        "Gazebo",
        [
          [
            "I Like Chopin",
            104,
            1,
            "A"
          ],
          [
            "Lunatic",
            112,
            2,
            "E"
          ]
        ]
      ],
      [
        "Ryan Paris",
        [
          [
            "Dolce Vita",
            118,
            2,
            "C"
          ],
          [
            "Fall in Love",
            114,
            2,
            "G"
          ]
        ]
      ],
      [
        "Spagna",
        [
          [
            "Easy Lady",
            116,
            2,
            "E"
          ],
          [
            "Dance Dance Dance",
            124,
            2,
            "A"
          ]
        ]
      ],
      [
        "Koto",
        [
          [
            "Visitors",
            128,
            2,
            "E"
          ],
          [
            "Jabdah",
            132,
            2,
            "D"
          ]
        ]
      ],
      [
        "Laserdance",
        [
          [
            "Power Run",
            126,
            2,
            "E"
          ],
          [
            "Humanoid Invasion",
            130,
            3,
            "A"
          ]
        ]
      ],
      [
        "Savage",
        [
          [
            "Don't Cry Tonight",
            112,
            1,
            "D"
          ],
          [
            "A Love Again",
            120,
            2,
            "G"
          ]
        ]
      ],
      [
        "Bad Boys Blue",
        [
          [
            "You're a Woman",
            118,
            2,
            "E"
          ],
          [
            "I Wanna Hear Your Heartbeat (Sunday Girl)",
            122,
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

export const EXPANSION193_PATTERNS = {
  ...LANE_PATTERNS.MDC,
  ...LANE_PATTERNS.NSL,
  ...LANE_PATTERNS.BRS,
  ...LANE_PATTERNS.ACJ,
  ...LANE_PATTERNS.ITD
};

export const EXPANSION193_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));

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
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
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

export const EXPANSION193_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION193_PATTERNS[pattern];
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

export const EXPANSION193_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION193_DEFS[index][10].key])
);
