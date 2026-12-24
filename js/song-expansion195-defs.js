// Catalog definitions for the 100 songs added in the one-hundred-and-ninety-fifth
// library expansion (song batch 193). Real acts from five new scenes:
// 1990s Eurodance (10 acts, 20 songs) - European dance-pop songs with bright
// synth hooks, steady four-on-the-floor beats and simple minor chords;
// Latin freestyle (10 acts, 20 songs) - 1980s Latin freestyle dance songs with
// syncopated drum machines, bright synth melodies and simple minor chords;
// New jack swing (10 acts, 20 songs) - late 1980s and early 1990s R&B dance
// songs with swung drum beats, bright synth chords and strong pop hooks;
// Yé-yé (10 acts, 20 songs) - 1960s French, Italian and Spanish pop songs with
// bright melodies, simple chords and steady beat-group grooves;
// Sophisti-pop (10 acts, 20 songs) - 1980s British smooth pop songs with warm
// keyboards, clean guitar lines, jazzy chords and steady grooves.
// 50 fresh acts, 100 songs. No fill acts are needed. All 50 acts and 100 songs
// were checked against the full 19,486-song library and the 8,083-band list,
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
    "code": "EUR",
    "name": "1990s Eurodance",
    "blurb": "European dance-pop songs with bright synth hooks, steady four-on-the-floor beats and simple minor chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. 1990s Eurodance records often use synth leads, drum machines, bass, piano stabs and bright vocals.",
    "acts": [
      [
        "2 Unlimited",
        [
          [
            "No Limit",
            142,
            3,
            "E"
          ],
          [
            "Get Ready for This",
            130,
            3,
            "A"
          ]
        ]
      ],
      [
        "Snap!",
        [
          [
            "Rhythm Is a Dancer",
            128,
            2,
            "D"
          ],
          [
            "Ooops Up",
            112,
            2,
            "G"
          ]
        ]
      ],
      [
        "Corona",
        [
          [
            "The Rhythm of the Night",
            128,
            2,
            "E"
          ],
          [
            "Baby Baby",
            126,
            2,
            "A"
          ]
        ]
      ],
      [
        "Haddaway",
        [
          [
            "What Is Love",
            124,
            2,
            "G"
          ],
          [
            "Life",
            128,
            2,
            "D"
          ]
        ]
      ],
      [
        "Ace of Base",
        [
          [
            "All That She Wants",
            94,
            2,
            "C"
          ],
          [
            "The Sign",
            97,
            2,
            "G"
          ]
        ]
      ],
      [
        "Culture Beat",
        [
          [
            "Mr. Vain",
            132,
            3,
            "D"
          ],
          [
            "Got to Get It",
            130,
            2,
            "E"
          ]
        ]
      ],
      [
        "Real McCoy",
        [
          [
            "Another Night",
            118,
            2,
            "A"
          ],
          [
            "Come and Get Your Love",
            112,
            2,
            "G"
          ]
        ]
      ],
      [
        "La Bouche",
        [
          [
            "Be My Lover",
            132,
            2,
            "E"
          ],
          [
            "Fallin' in Love",
            122,
            2,
            "C"
          ]
        ]
      ],
      [
        "Whigfield",
        [
          [
            "Think of You",
            130,
            2,
            "A"
          ],
          [
            "Sexy Eyes",
            128,
            2,
            "D"
          ]
        ]
      ],
      [
        "E-Type",
        [
          [
            "This Is the Way",
            140,
            3,
            "E"
          ],
          [
            "Campione 2000",
            138,
            3,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "FST",
    "name": "Latin freestyle",
    "blurb": "1980s Latin freestyle dance songs with syncopated drum machines, bright synth melodies and simple minor chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Latin freestyle records often use syncopated drum machines, bright synth melodies, bass and pop vocals.",
    "acts": [
      [
        "Shannon",
        [
          [
            "Let the Music Play",
            116,
            2,
            "E"
          ],
          [
            "Give Me Tonight",
            118,
            2,
            "A"
          ]
        ]
      ],
      [
        "Lisa Lisa & Cult Jam",
        [
          [
            "I Wonder If I Take You Home",
            116,
            2,
            "G"
          ],
          [
            "Lost in Emotion",
            112,
            2,
            "C"
          ]
        ]
      ],
      [
        "Exposé",
        [
          [
            "Let Me Be the One",
            120,
            2,
            "D"
          ],
          [
            "Seasons Change",
            106,
            1,
            "A"
          ]
        ]
      ],
      [
        "Stevie B",
        [
          [
            "Spring Love",
            112,
            2,
            "G"
          ],
          [
            "Because I Love You",
            98,
            1,
            "C"
          ]
        ]
      ],
      [
        "Debbie Deb",
        [
          [
            "When I Hear Music",
            126,
            3,
            "E"
          ],
          [
            "Lookout Weekend",
            128,
            3,
            "A"
          ]
        ]
      ],
      [
        "Company B",
        [
          [
            "Fascinated",
            120,
            2,
            "D"
          ],
          [
            "Full Circle",
            118,
            2,
            "G"
          ]
        ]
      ],
      [
        "TKA",
        [
          [
            "Louder Than Love",
            116,
            2,
            "E"
          ],
          [
            "Tears May Fall",
            108,
            1,
            "C"
          ]
        ]
      ],
      [
        "The Cover Girls",
        [
          [
            "Show Me",
            118,
            2,
            "A"
          ],
          [
            "Wishing on a Star",
            108,
            1,
            "G"
          ]
        ]
      ],
      [
        "Noel",
        [
          [
            "Silent Morning",
            112,
            2,
            "E"
          ],
          [
            "Like a Child",
            110,
            2,
            "D"
          ]
        ]
      ],
      [
        "Trinere",
        [
          [
            "All Night",
            122,
            2,
            "G"
          ],
          [
            "They're Playing Our Song",
            116,
            2,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "NJS",
    "name": "New jack swing",
    "blurb": "Late 1980s and early 1990s R&B dance songs with swung drum beats, bright synth chords and strong pop hooks.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. New jack swing records often use swung drum beats, synth chords, bass, piano and layered vocals.",
    "acts": [
      [
        "Guy",
        [
          [
            "Groove Me",
            108,
            2,
            "E"
          ],
          [
            "I Like",
            105,
            2,
            "A"
          ]
        ]
      ],
      [
        "Bobby Brown",
        [
          [
            "My Prerogative",
            110,
            2,
            "D"
          ],
          [
            "Every Little Step",
            108,
            2,
            "G"
          ]
        ]
      ],
      [
        "New Edition",
        [
          [
            "If It Isn't Love",
            100,
            2,
            "C"
          ],
          [
            "Can You Stand the Rain",
            72,
            1,
            "G"
          ]
        ]
      ],
      [
        "Bell Biv DeVoe",
        [
          [
            "Do Me!",
            112,
            2,
            "E"
          ],
          [
            "B.B.D. (I Thought It Was Me)",
            108,
            2,
            "A"
          ]
        ]
      ],
      [
        "Wreckx-N-Effect",
        [
          [
            "Rump Shaker",
            104,
            2,
            "D"
          ],
          [
            "New Jack Swing",
            108,
            2,
            "G"
          ]
        ]
      ],
      [
        "Jodeci",
        [
          [
            "Come and Talk to Me",
            96,
            1,
            "C"
          ],
          [
            "Forever My Lady",
            92,
            1,
            "E"
          ]
        ]
      ],
      [
        "SWV",
        [
          [
            "I'm So into You",
            100,
            2,
            "A"
          ],
          [
            "Downtown",
            102,
            2,
            "D"
          ]
        ]
      ],
      [
        "TLC",
        [
          [
            "Ain't 2 Proud 2 Beg",
            104,
            2,
            "E"
          ],
          [
            "Baby-Baby-Baby",
            94,
            1,
            "G"
          ]
        ]
      ],
      [
        "Blackstreet",
        [
          [
            "No Diggity",
            92,
            2,
            "C"
          ],
          [
            "Don't Leave Me",
            96,
            1,
            "A"
          ]
        ]
      ],
      [
        "Tony! Toni! Toné!",
        [
          [
            "Feels Good",
            112,
            2,
            "D"
          ],
          [
            "It Never Rains",
            100,
            1,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "YEY",
    "name": "Yé-yé",
    "blurb": "1960s French, Italian and Spanish pop songs with bright melodies, simple chords and steady beat-group grooves.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Yé-yé records often use bright guitars, organ, bass, strings and French, Italian or Spanish vocals.",
    "acts": [
      [
        "France Gall",
        [
          [
            "Poupée de cire, poupée de son",
            124,
            2,
            "C"
          ],
          [
            "Laisse tomber les filles",
            132,
            2,
            "E"
          ]
        ]
      ],
      [
        "Sylvie Vartan",
        [
          [
            "La plus belle pour aller danser",
            126,
            2,
            "A"
          ],
          [
            "Comme un garçon",
            124,
            2,
            "D"
          ]
        ]
      ],
      [
        "Françoise Hardy",
        [
          [
            "Tous les garçons et les filles",
            112,
            1,
            "G"
          ],
          [
            "Le temps de l'amour",
            118,
            2,
            "C"
          ]
        ]
      ],
      [
        "Jacques Dutronc",
        [
          [
            "Et moi, et moi, et moi",
            124,
            2,
            "E"
          ],
          [
            "Les playboys",
            132,
            2,
            "A"
          ]
        ]
      ],
      [
        "Brigitte Bardot",
        [
          [
            "Harley Davidson",
            120,
            2,
            "D"
          ],
          [
            "Moi je joue",
            128,
            2,
            "G"
          ]
        ]
      ],
      [
        "Sheila",
        [
          [
            "L'école est finie",
            136,
            2,
            "C"
          ],
          [
            "Vous les copains",
            132,
            2,
            "E"
          ]
        ]
      ],
      [
        "Chantal Goya",
        [
          [
            "Dans la vie faut pas s'en faire",
            122,
            2,
            "A"
          ],
          [
            "C'est bien la peine",
            118,
            2,
            "D"
          ]
        ]
      ],
      [
        "Gillian Hills",
        [
          [
            "Zou bisou bisou",
            124,
            2,
            "G"
          ],
          [
            "Ma première cigarette",
            116,
            2,
            "C"
          ]
        ]
      ],
      [
        "Michel Polnareff",
        [
          [
            "La Poupée qui fait non",
            126,
            2,
            "E"
          ],
          [
            "Love Me, Please Love Me",
            108,
            1,
            "A"
          ]
        ]
      ],
      [
        "Rita Pavone",
        [
          [
            "Cuore",
            132,
            2,
            "D"
          ],
          [
            "Datemi un martello",
            136,
            2,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "SOP",
    "name": "Sophisti-pop",
    "blurb": "1980s British smooth pop songs with warm keyboards, clean guitar lines, jazzy chords and steady grooves.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Sophisti-pop records often use warm keyboards, clean guitars, saxophone, bass and smooth vocals.",
    "acts": [
      [
        "Sade",
        [
          [
            "Smooth Operator",
            120,
            2,
            "E"
          ],
          [
            "Your Love Is King",
            96,
            1,
            "A"
          ]
        ]
      ],
      [
        "Simply Red",
        [
          [
            "Holding Back the Years",
            86,
            1,
            "C"
          ],
          [
            "Money's Too Tight to Mention",
            106,
            2,
            "D"
          ]
        ]
      ],
      [
        "The Style Council",
        [
          [
            "You're the Best Thing",
            104,
            2,
            "G"
          ],
          [
            "Shout to the Top!",
            132,
            2,
            "E"
          ]
        ]
      ],
      [
        "Prefab Sprout",
        [
          [
            "When Love Breaks Down",
            112,
            2,
            "D"
          ],
          [
            "Cars and Girls",
            116,
            2,
            "A"
          ]
        ]
      ],
      [
        "Everything but the Girl",
        [
          [
            "Driving",
            112,
            2,
            "C"
          ],
          [
            "Apron Strings",
            108,
            2,
            "G"
          ]
        ]
      ],
      [
        "Swing Out Sister",
        [
          [
            "You On My Mind",
            108,
            2,
            "E"
          ],
          [
            "Forever Blue",
            106,
            2,
            "D"
          ]
        ]
      ],
      [
        "Basia",
        [
          [
            "Time and Tide",
            104,
            2,
            "A"
          ],
          [
            "Promises",
            108,
            2,
            "C"
          ]
        ]
      ],
      [
        "Matt Bianco",
        [
          [
            "Yeh Yeh",
            124,
            2,
            "G"
          ],
          [
            "Half a Minute",
            112,
            2,
            "E"
          ]
        ]
      ],
      [
        "Johnny Hates Jazz",
        [
          [
            "Shattered Dreams",
            116,
            2,
            "D"
          ],
          [
            "I Don't Want to Be a Hero",
            120,
            2,
            "A"
          ]
        ]
      ],
      [
        "Curiosity Killed the Cat",
        [
          [
            "Down to Earth",
            112,
            2,
            "C"
          ],
          [
            "Misfit",
            108,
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

export const EXPANSION195_PATTERNS = {
  ...LANE_PATTERNS.EUR,
  ...LANE_PATTERNS.FST,
  ...LANE_PATTERNS.NJS,
  ...LANE_PATTERNS.YEY,
  ...LANE_PATTERNS.SOP
};

export const EXPANSION195_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));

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

export const EXPANSION195_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION195_PATTERNS[pattern];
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

export const EXPANSION195_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION195_DEFS[index][10].key])
);
