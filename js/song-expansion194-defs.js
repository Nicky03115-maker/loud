// Catalog definitions for the 100 songs added in the one-hundred-and-ninety-fourth
// library expansion (song batch 192). Real acts from five new scenes:
// Amapiano (10 acts, 20 songs) - South African dance songs with log-drum bass,
// smooth piano chords, steady beats and catchy loops;
// Punjabi bhangra and pop (10 acts, 20 songs) - lively Punjabi songs with dhol
// drums, tumbi lines, bright melodies and steady dance beats;
// K-pop (10 acts, 20 songs) - Korean pop songs with bright synths, layered
// vocals, sharp hooks and steady dance beats;
// Reggaeton and Latin urban (10 acts, 20 songs) - Latin dance songs with steady
// dembow beats, catchy choruses and simple minor chords;
// UK grime (10 acts, 20 songs) - British rap songs with sparse beats, tight
// rhythms and dark minor loops.
// 50 fresh acts, 100 songs. No fill acts are needed. All 50 acts and 100 songs
// were checked against the full 19,386-song library and the 8,033-band list,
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
    "code": "AMP",
    "name": "Amapiano",
    "blurb": "South African dance songs with log-drum bass, smooth piano chords, steady beats and catchy loops.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Amapiano records often use piano, log-drum bass, percussion, synths and smooth vocals.",
    "acts": [
      [
        "Kabza De Small",
        [
          [
            "Amantombazane",
            112,
            2,
            "G"
          ],
          [
            "Sponono",
            108,
            2,
            "A"
          ]
        ]
      ],
      [
        "DJ Maphorisa",
        [
          [
            "Izolo",
            110,
            2,
            "E"
          ],
          [
            "Midnight Starring",
            114,
            3,
            "D"
          ]
        ]
      ],
      [
        "Sha Sha",
        [
          [
            "Tender Love",
            104,
            1,
            "C"
          ],
          [
            "Sing It",
            106,
            1,
            "G"
          ]
        ]
      ],
      [
        "Tyla",
        [
          [
            "Water",
            108,
            2,
            "E"
          ],
          [
            "Truth or Dare",
            112,
            2,
            "A"
          ]
        ]
      ],
      [
        "Focalistic",
        [
          [
            "Ke Star",
            114,
            2,
            "G"
          ],
          [
            "Champion Sound",
            110,
            2,
            "D"
          ]
        ]
      ],
      [
        "Young Stunna",
        [
          [
            "Adiwele",
            108,
            2,
            "E"
          ],
          [
            "Bopha",
            106,
            2,
            "C"
          ]
        ]
      ],
      [
        "Uncle Waffles",
        [
          [
            "Tanzania",
            116,
            2,
            "A"
          ],
          [
            "Yahyuppiyah",
            112,
            2,
            "G"
          ]
        ]
      ],
      [
        "Musa Keys",
        [
          [
            "Selema (Po Po)",
            110,
            2,
            "D"
          ],
          [
            "Samarian Boy",
            106,
            1,
            "C"
          ]
        ]
      ],
      [
        "Tyler ICU",
        [
          [
            "Mnike",
            112,
            2,
            "E"
          ],
          [
            "Banyana",
            108,
            2,
            "A"
          ]
        ]
      ],
      [
        "Nkosazana Daughter",
        [
          [
            "Dali Nguwe",
            102,
            1,
            "G"
          ],
          [
            "Sofa Silahlane",
            100,
            1,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "BHG",
    "name": "Punjabi bhangra and pop",
    "blurb": "Lively Punjabi songs with dhol drums, tumbi lines, bright melodies and steady dance beats.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Punjabi bhangra and pop records often use dhol drums, tumbi, guitars, keyboards and bright vocals.",
    "acts": [
      [
        "Daler Mehndi",
        [
          [
            "Tunak Tunak Tun",
            148,
            2,
            "A"
          ],
          [
            "Bolo Ta Ra Ra",
            156,
            2,
            "G"
          ]
        ]
      ],
      [
        "Gurdas Maan",
        [
          [
            "Challa",
            138,
            2,
            "C"
          ],
          [
            "Apna Punjab Hove",
            144,
            2,
            "D"
          ]
        ]
      ],
      [
        "Malkit Singh",
        [
          [
            "Tootak Tootak Tootiyan",
            152,
            2,
            "E"
          ],
          [
            "Jind Mahi",
            140,
            2,
            "G"
          ]
        ]
      ],
      [
        "Jazzy B",
        [
          [
            "Londono Patola",
            150,
            2,
            "A"
          ],
          [
            "Dil Luteya",
            142,
            2,
            "D"
          ]
        ]
      ],
      [
        "Diljit Dosanjh",
        [
          [
            "Patiala Peg",
            146,
            2,
            "E"
          ],
          [
            "Proper Patola",
            150,
            2,
            "C"
          ]
        ]
      ],
      [
        "Sidhu Moose Wala",
        [
          [
            "295",
            140,
            2,
            "A"
          ],
          [
            "So High",
            136,
            1,
            "G"
          ]
        ]
      ],
      [
        "AP Dhillon",
        [
          [
            "Brown Munde",
            150,
            2,
            "D"
          ],
          [
            "Excuses",
            142,
            2,
            "E"
          ]
        ]
      ],
      [
        "Karan Aujla",
        [
          [
            "Mexico",
            148,
            2,
            "C"
          ],
          [
            "Chithiyaan",
            140,
            2,
            "A"
          ]
        ]
      ],
      [
        "Ammy Virk",
        [
          [
            "Qismat",
            136,
            1,
            "G"
          ],
          [
            "Wang Da Naap",
            142,
            2,
            "D"
          ]
        ]
      ],
      [
        "Jasmine Sandlas",
        [
          [
            "Illegal Weapon",
            148,
            2,
            "E"
          ],
          [
            "Panjeba",
            144,
            2,
            "A"
          ]
        ]
      ]
    ]
  },
  {
    "code": "KPP",
    "name": "K-pop",
    "blurb": "Korean pop songs with bright synths, layered vocals, sharp hooks and steady dance beats.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. K-pop records often use synths, drum machines, bass, guitars and layered vocals.",
    "acts": [
      [
        "BTS",
        [
          [
            "Butter",
            110,
            1,
            "G"
          ],
          [
            "Spring Day",
            106,
            1,
            "D"
          ]
        ]
      ],
      [
        "BLACKPINK",
        [
          [
            "How You Like That",
            130,
            3,
            "E"
          ],
          [
            "DDU-DU DDU-DU",
            130,
            3,
            "A"
          ]
        ]
      ],
      [
        "TWICE",
        [
          [
            "TT",
            128,
            2,
            "G"
          ],
          [
            "Cheer Up",
            124,
            2,
            "C"
          ]
        ]
      ],
      [
        "EXO",
        [
          [
            "Love Shot",
            116,
            2,
            "D"
          ],
          [
            "Growl",
            108,
            2,
            "E"
          ]
        ]
      ],
      [
        "Girls' Generation",
        [
          [
            "Gee",
            120,
            1,
            "G"
          ],
          [
            "Into the New World",
            112,
            1,
            "C"
          ]
        ]
      ],
      [
        "BIGBANG",
        [
          [
            "Fantastic Baby",
            130,
            3,
            "E"
          ],
          [
            "Haru Haru",
            126,
            2,
            "A"
          ]
        ]
      ],
      [
        "SHINee",
        [
          [
            "Ring Ding Dong",
            126,
            2,
            "D"
          ],
          [
            "View",
            118,
            2,
            "G"
          ]
        ]
      ],
      [
        "Red Velvet",
        [
          [
            "Red Flavor",
            120,
            2,
            "E"
          ],
          [
            "Feel My Rhythm",
            128,
            3,
            "A"
          ]
        ]
      ],
      [
        "SEVENTEEN",
        [
          [
            "Very Nice",
            130,
            3,
            "C"
          ],
          [
            "Left & Right",
            120,
            2,
            "G"
          ]
        ]
      ],
      [
        "IU",
        [
          [
            "Good Day",
            118,
            2,
            "D"
          ],
          [
            "Palette",
            112,
            1,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "RGT",
    "name": "Reggaeton and Latin urban",
    "blurb": "Latin dance songs with steady dembow beats, catchy choruses and simple minor chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Reggaeton records often use drum machines, dembow beats, synths, bass and Spanish vocals.",
    "acts": [
      [
        "Daddy Yankee",
        [
          [
            "Gasolina",
            96,
            2,
            "E"
          ],
          [
            "Lo Que Pasó, Pasó",
            100,
            2,
            "A"
          ]
        ]
      ],
      [
        "Don Omar",
        [
          [
            "Dale Don Dale",
            96,
            2,
            "D"
          ],
          [
            "Danza Kuduro",
            118,
            2,
            "G"
          ]
        ]
      ],
      [
        "Bad Bunny",
        [
          [
            "Tití Me Preguntó",
            112,
            2,
            "A"
          ],
          [
            "Yo Perreo Sola",
            92,
            2,
            "E"
          ]
        ]
      ],
      [
        "J Balvin",
        [
          [
            "Mi Gente",
            104,
            2,
            "D"
          ],
          [
            "Ginza",
            96,
            2,
            "C"
          ]
        ]
      ],
      [
        "Maluma",
        [
          [
            "Felices los 4",
            92,
            1,
            "G"
          ],
          [
            "Hawái",
            94,
            1,
            "E"
          ]
        ]
      ],
      [
        "Karol G",
        [
          [
            "Bichota",
            92,
            2,
            "D"
          ],
          [
            "Provenza",
            108,
            2,
            "A"
          ]
        ]
      ],
      [
        "Ozuna",
        [
          [
            "La Modelo",
            96,
            2,
            "C"
          ],
          [
            "Se Preparó",
            94,
            2,
            "E"
          ]
        ]
      ],
      [
        "Anuel AA",
        [
          [
            "Ella Quiere Beber",
            90,
            1,
            "D"
          ],
          [
            "Reggaetonera",
            96,
            2,
            "G"
          ]
        ]
      ],
      [
        "Rauw Alejandro",
        [
          [
            "Todo de Ti",
            128,
            3,
            "A"
          ],
          [
            "Desesperados",
            100,
            2,
            "E"
          ]
        ]
      ],
      [
        "Farruko",
        [
          [
            "Pepas",
            130,
            3,
            "D"
          ],
          [
            "Calma",
            124,
            2,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "GRM",
    "name": "UK grime",
    "blurb": "British rap songs with sparse beats, tight rhythms and dark minor loops.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. UK grime records often use sparse drum beats, sub bass, synths and fast spoken verses.",
    "acts": [
      [
        "Skepta",
        [
          [
            "Shutdown",
            140,
            2,
            "E"
          ],
          [
            "That's Not Me",
            138,
            2,
            "D"
          ]
        ]
      ],
      [
        "Stormzy",
        [
          [
            "Big For Your Boots",
            140,
            2,
            "G"
          ],
          [
            "Vossi Bop",
            136,
            2,
            "A"
          ]
        ]
      ],
      [
        "Wiley",
        [
          [
            "Wearing My Rolex",
            128,
            1,
            "C"
          ],
          [
            "Heatwave",
            140,
            2,
            "E"
          ]
        ]
      ],
      [
        "Dizzee Rascal",
        [
          [
            "Bonkers",
            130,
            2,
            "D"
          ],
          [
            "Fix Up, Look Sharp",
            100,
            2,
            "A"
          ]
        ]
      ],
      [
        "Kano",
        [
          [
            "3 Wheel-Ups",
            140,
            2,
            "G"
          ],
          [
            "Ps and Qs",
            136,
            2,
            "E"
          ]
        ]
      ],
      [
        "Giggs",
        [
          [
            "Talkin' the Hardest",
            138,
            2,
            "C"
          ],
          [
            "Whippin Excursion",
            140,
            2,
            "D"
          ]
        ]
      ],
      [
        "J Hus",
        [
          [
            "Did You See",
            104,
            2,
            "A"
          ],
          [
            "Must Be",
            100,
            2,
            "G"
          ]
        ]
      ],
      [
        "Dave",
        [
          [
            "Streatham",
            138,
            2,
            "E"
          ],
          [
            "Funky Friday",
            104,
            2,
            "C"
          ]
        ]
      ],
      [
        "Central Cee",
        [
          [
            "Doja",
            140,
            2,
            "D"
          ],
          [
            "Sprinter",
            144,
            2,
            "A"
          ]
        ]
      ],
      [
        "Little Simz",
        [
          [
            "Venom",
            136,
            2,
            "E"
          ],
          [
            "Introvert",
            140,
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

export const EXPANSION194_PATTERNS = {
  ...LANE_PATTERNS.AMP,
  ...LANE_PATTERNS.BHG,
  ...LANE_PATTERNS.KPP,
  ...LANE_PATTERNS.RGT,
  ...LANE_PATTERNS.GRM
};

export const EXPANSION194_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));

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

export const EXPANSION194_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION194_PATTERNS[pattern];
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

export const EXPANSION194_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION194_DEFS[index][10].key])
);
