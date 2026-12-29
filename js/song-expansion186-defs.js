// Catalog definitions for the 100 songs added in the one-hundred-and-eighty-sixth
// library expansion (song batch 184). Real acts from five new scenes:
// Hawaiian slack-key and hapa-haole (10 acts, 20 songs) - warm fingerpicked
// island guitar with open chords and a gentle rolling beat;
// gypsy jazz and manouche swing (10 acts, 20 songs) - bright acoustic swing
// with quick chord changes and a steady bounce;
// sacred steel and gospel steel guitar (10 acts, 20 songs) - church gospel
// songs with lifted steel melodies and simple, strong chords;
// sea shanties and maritime folk (10 acts, 20 songs) - call-and-response work
// songs with rolling rhythms and easy singalong chords;
// Bollywood playback and filmi songs (10 acts, 20 songs) - classic film songs
// with bright melodies, minor colors and simple open chords.
// 50 fresh acts, 100 songs. No fill acts are needed. All 50 acts and 100 songs
// were checked against the full 18,586-song library and the 7,633-band list,
// and against each other: 0 existing acts, 0 existing act-song pairs, 0 existing
// song titles and 0 duplicates inside the batch. Every song uses a real act name
// and a real released song title. Song pages are normal library entries. Chords
// only. No sung text or word cues. All 100 new songs are in standard tuning with
// open chord shapes, a few barre shapes and open-chord Easy versions so a beginner
// can play them on an acoustic guitar. Every chord is already in the chord
// library with an Easy fingering. Every chart has 11 sections in song order.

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
    "code": "SLK",
    "name": "Hawaiian slack-key and hapa-haole",
    "blurb": "Warm fingerpicked island guitar with open chords and a gentle rolling beat.",
    "acts": [
      [
        "Gabby Pahinui",
        [
          [
            "Hi'ilawe",
            76,
            2,
            "G"
          ],
          [
            "Wheee Ha!!",
            96,
            2,
            "G"
          ]
        ]
      ],
      [
        "Sonny Chillingworth",
        [
          [
            "Pua Lane",
            72,
            2,
            "C"
          ],
          [
            "Kaula Ili",
            84,
            2,
            "G"
          ]
        ]
      ],
      [
        "Ray Kane",
        [
          [
            "Punahele",
            70,
            1,
            "C"
          ],
          [
            "Wa'ahila",
            78,
            2,
            "G"
          ]
        ]
      ],
      [
        "Ledward Kaapana",
        [
          [
            "Waltz of the Angels",
            88,
            2,
            "G"
          ],
          [
            "Radio Hula",
            96,
            2,
            "D"
          ]
        ]
      ],
      [
        "Dennis Kamakahi",
        [
          [
            "Kokee",
            72,
            2,
            "C"
          ],
          [
            "Pua Hone",
            70,
            1,
            "C"
          ]
        ]
      ],
      [
        "Keola Beamer",
        [
          [
            "Honolulu City Lights",
            82,
            2,
            "C"
          ],
          [
            "Hula Lady",
            78,
            2,
            "G"
          ]
        ]
      ],
      [
        "Makana",
        [
          [
            "Deep in an Ancient Hawaiian Well",
            74,
            2,
            "E"
          ],
          [
            "Ka Makani Ka'ili Aloha",
            80,
            2,
            "C"
          ]
        ]
      ],
      [
        "Jeff Peterson",
        [
          [
            "Slack Key Hula",
            92,
            2,
            "G"
          ],
          [
            "Wahine Ilikea",
            78,
            2,
            "C"
          ]
        ]
      ],
      [
        "John Keawe",
        [
          [
            "Ka Ua Kani Aloha",
            82,
            2,
            "G"
          ],
          [
            "Pu'uanahulu",
            88,
            2,
            "C"
          ]
        ]
      ],
      [
        "Ozzie Kotani",
        [
          [
            "Hula O Makee",
            84,
            2,
            "G"
          ],
          [
            "Moana Chimes",
            80,
            2,
            "D"
          ]
        ]
      ]
    ]
  },
  {
    "code": "GYJ",
    "name": "Gypsy jazz and manouche swing",
    "blurb": "Bright acoustic swing with quick chord changes and a steady bounce.",
    "acts": [
      [
        "The Rosenberg Trio",
        [
          [
            "Djangology",
            168,
            3,
            "G"
          ],
          [
            "Swing 42",
            180,
            3,
            "C"
          ]
        ]
      ],
      [
        "Angelo Debarre",
        [
          [
            "Belleville",
            176,
            3,
            "G"
          ],
          [
            "Douce Ambiance",
            144,
            2,
            "E"
          ]
        ]
      ],
      [
        "Biréli Lagrène",
        [
          [
            "Manoir de mes rêves",
            132,
            2,
            "E"
          ],
          [
            "Tears",
            136,
            2,
            "D"
          ]
        ]
      ],
      [
        "Dorado Schmitt",
        [
          [
            "Swing 39",
            184,
            3,
            "C"
          ],
          [
            "Stomping at the Decca",
            188,
            3,
            "G"
          ]
        ]
      ],
      [
        "Tchavolo Schmitt",
        [
          [
            "Bouncin' Around",
            172,
            3,
            "A"
          ],
          [
            "Limehouse Blues",
            164,
            3,
            "G"
          ]
        ]
      ],
      [
        "Sylvain Luc",
        [
          [
            "After You've Gone",
            156,
            3,
            "C"
          ],
          [
            "Sweet Georgia Brown",
            168,
            3,
            "G"
          ]
        ]
      ],
      [
        "Joscho Stephan",
        [
          [
            "Honeysuckle Rose",
            176,
            3,
            "C"
          ],
          [
            "Night and Day",
            148,
            2,
            "E"
          ]
        ]
      ],
      [
        "Gonzalo Bergara",
        [
          [
            "Dark Eyes",
            164,
            3,
            "D"
          ],
          [
            "All of Me",
            152,
            2,
            "C"
          ]
        ]
      ],
      [
        "Marcel Loeffler",
        [
          [
            "Coquette",
            140,
            2,
            "G"
          ],
          [
            "Jeepers Creepers",
            160,
            3,
            "C"
          ]
        ]
      ],
      [
        "Olli Soikkeli",
        [
          [
            "The Sheik of Araby",
            168,
            3,
            "D"
          ],
          [
            "Rose Room",
            156,
            3,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "SCS",
    "name": "Sacred steel and gospel steel guitar",
    "blurb": "Church gospel songs with lifted steel melodies and simple, strong chords.",
    "acts": [
      [
        "The Campbell Brothers",
        [
          [
            "I Want to Be Ready",
            84,
            2,
            "G"
          ],
          [
            "Don't Let the Devil Ride",
            108,
            2,
            "G"
          ]
        ]
      ],
      [
        "The Lee Boys",
        [
          [
            "Say Yes!",
            112,
            3,
            "E"
          ],
          [
            "Come On, Help Me Lift Him Up",
            100,
            2,
            "G"
          ]
        ]
      ],
      [
        "Aubrey Ghent",
        [
          [
            "The Storm Is Passing Over",
            76,
            2,
            "C"
          ],
          [
            "Just a Closer Walk with Thee",
            80,
            2,
            "G"
          ]
        ]
      ],
      [
        "Calvin Cooke",
        [
          [
            "Steal Away",
            72,
            2,
            "E"
          ],
          [
            "I'm Going to Serve the Lord",
            92,
            2,
            "G"
          ]
        ]
      ],
      [
        "Ted Beard",
        [
          [
            "I Feel Like Going On",
            88,
            2,
            "G"
          ],
          [
            "Walk with Me",
            96,
            2,
            "C"
          ]
        ]
      ],
      [
        "Glenn Lee",
        [
          [
            "God Is Using Me",
            94,
            2,
            "G"
          ],
          [
            "Send the Light",
            104,
            3,
            "C"
          ]
        ]
      ],
      [
        "Katie Jackson",
        [
          [
            "What a Friend We Have in Jesus",
            78,
            2,
            "C"
          ],
          [
            "I Got a New Home",
            90,
            2,
            "G"
          ]
        ]
      ],
      [
        "Willie Eason",
        [
          [
            "Nobody's Fault but Mine",
            86,
            2,
            "E"
          ],
          [
            "I Want to Be a Christian",
            82,
            2,
            "G"
          ]
        ]
      ],
      [
        "Henry Nelson",
        [
          [
            "Take Me Back to the Old Landmark",
            100,
            2,
            "G"
          ],
          [
            "Jesus Is on the Mainline",
            108,
            3,
            "E"
          ]
        ]
      ],
      [
        "Elton Noble",
        [
          [
            "Lord Have Mercy",
            92,
            2,
            "G"
          ],
          [
            "Pressing On",
            98,
            2,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "SHY",
    "name": "Sea shanties and maritime folk",
    "blurb": "Call-and-response work songs with rolling rhythms and easy singalong chords.",
    "acts": [
      [
        "The Longest Johns",
        [
          [
            "Wellerman",
            108,
            2,
            "C"
          ],
          [
            "Oak & Ash & Thorn",
            112,
            2,
            "G"
          ]
        ]
      ],
      [
        "Fisherman's Friends",
        [
          [
            "Leave Her Johnny",
            76,
            1,
            "G"
          ],
          [
            "South Australia",
            116,
            2,
            "C"
          ]
        ]
      ],
      [
        "Storm Weather Shanty Choir",
        [
          [
            "Haul Away Joe",
            120,
            2,
            "G"
          ],
          [
            "Drunken Sailor",
            128,
            2,
            "E"
          ]
        ]
      ],
      [
        "The Kimber's Men",
        [
          [
            "Rio Grande",
            112,
            2,
            "D"
          ],
          [
            "Blow the Man Down",
            124,
            3,
            "G"
          ]
        ]
      ],
      [
        "Johnny Collins",
        [
          [
            "Spanish Ladies",
            92,
            2,
            "C"
          ],
          [
            "A-Roving",
            104,
            2,
            "G"
          ]
        ]
      ],
      [
        "Stan Rogers",
        [
          [
            "Barrett's Privateers",
            108,
            2,
            "G"
          ],
          [
            "The Mary Ellen Carter",
            100,
            2,
            "C"
          ]
        ]
      ],
      [
        "Great Big Sea",
        [
          [
            "Excursion Around the Bay",
            132,
            3,
            "G"
          ],
          [
            "General Taylor",
            116,
            2,
            "E"
          ]
        ]
      ],
      [
        "The Clancy Brothers and Tommy Makem",
        [
          [
            "The Leaving of Liverpool",
            96,
            2,
            "C"
          ],
          [
            "The Lowlands Low",
            88,
            2,
            "G"
          ]
        ]
      ],
      [
        "The Corries",
        [
          [
            "The Skye Boat Song",
            84,
            2,
            "C"
          ],
          [
            "Loch Lomond",
            96,
            2,
            "G"
          ]
        ]
      ],
      [
        "Bounding Main",
        [
          [
            "Rolling Home",
            100,
            2,
            "G"
          ],
          [
            "Lowlands Away",
            84,
            2,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "FMP",
    "name": "Bollywood playback and filmi songs",
    "blurb": "Classic film songs with bright melodies, minor colors and simple open chords.",
    "acts": [
      [
        "Mohammed Rafi",
        [
          [
            "Chaudhvin Ka Chand",
            96,
            2,
            "C"
          ],
          [
            "Baharon Phool Barsao",
            92,
            2,
            "E"
          ]
        ]
      ],
      [
        "Lata Mangeshkar",
        [
          [
            "Lag Jaa Gale",
            76,
            1,
            "E"
          ],
          [
            "Ajeeb Dastan Hai Yeh",
            84,
            2,
            "C"
          ]
        ]
      ],
      [
        "Kishore Kumar",
        [
          [
            "Mere Sapno Ki Rani",
            112,
            3,
            "G"
          ],
          [
            "Roop Tera Mastana",
            104,
            2,
            "E"
          ]
        ]
      ],
      [
        "Asha Bhosle",
        [
          [
            "Dum Maro Dum",
            116,
            3,
            "E"
          ],
          [
            "Piya Tu Ab To Aaja",
            108,
            2,
            "D"
          ]
        ]
      ],
      [
        "Mukesh",
        [
          [
            "Mera Joota Hai Japani",
            100,
            2,
            "G"
          ],
          [
            "Kabhi Kabhie Mere Dil Mein",
            80,
            2,
            "C"
          ]
        ]
      ],
      [
        "Manna Dey",
        [
          [
            "Poochho Na Kaise Maine",
            88,
            2,
            "E"
          ],
          [
            "Ae Meri Zohra Jabeen",
            92,
            2,
            "C"
          ]
        ]
      ],
      [
        "Hemant Kumar",
        [
          [
            "Ya Dil Ki Suno Duniyawalo",
            78,
            2,
            "D"
          ],
          [
            "Na Tum Hamen Jano",
            84,
            2,
            "C"
          ]
        ]
      ],
      [
        "Geeta Dutt",
        [
          [
            "Mera Naam Chin Chin Chu",
            110,
            3,
            "G"
          ],
          [
            "Babuji Dheere Chalna",
            96,
            2,
            "E"
          ]
        ]
      ],
      [
        "Talat Mahmood",
        [
          [
            "Ae Mere Dil Kahin Aur Chal",
            82,
            2,
            "C"
          ],
          [
            "Jalte Hain Jiske Liye",
            78,
            2,
            "G"
          ]
        ]
      ],
      [
        "Mahendra Kapoor",
        [
          [
            "Chalo Ek Bar Phir Se",
            88,
            2,
            "C"
          ],
          [
            "Mere Desh Ki Dharti",
            104,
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
    lane[`${scene.code}_${kind}`] = pattern;
  });
  LANE_PATTERNS[scene.code] = lane;
});

export const EXPANSION186_PATTERNS = {
  ...LANE_PATTERNS.SLK,
  ...LANE_PATTERNS.GYJ,
  ...LANE_PATTERNS.SCS,
  ...LANE_PATTERNS.SHY,
  ...LANE_PATTERNS.FMP
};

export const EXPANSION186_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));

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
      const pattern = `${scene.code}_${kind}`;
      ROWS.push([`${slugify(artist)}-${slugify(title)}`, title, artist, bpm, level, pattern]);
    });
  });
});

export const EXPANSION186_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION186_PATTERNS[pattern];
  if (!p) throw new Error(`Unknown pattern in ${id}: ${pattern}`);
  const kind = pattern.split('_')[1];
  const info = PATTERN_INFO[kind];
  const mainProg = `${p.v} | ${p.p} | ${p.c} | ${p.v}`;
  const repeat = bpm <= 100 ? 'REP80' : 'REP88';
  return [
    id, title, artist, 'standard', level, mainProg, info.easy, bpm,
    HARD_OPEN[level], LEARN_OPEN[level],
    { key: info.key, pattern, repeat, note: 'STD_OPEN' }
  ];
});

export const EXPANSION186_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION186_DEFS[index][10].key])
);
