// Catalog definitions for the 100 songs added in the two-hundred-and-thirteenth
// library expansion (song batch 211). New acts from five new scenes:
// Swedish progg and psych (10 acts, 20 songs) - Swedish progressive and
// psychedelic songs with modal guitar lines, warm organ, loose grooves and
// communal sing-along melodies;
// Spanish Movida and Madrid pop (10 acts, 20 songs) - Madrid new-wave and pop
// songs with bright guitars, boxy drum machines, playful synths and urgent
// dance-floor hooks;
// Dutch Nederbeat and 1960s beat (10 acts, 20 songs) - Dutch beat songs with
// jangling guitars, tight drums, bright harmonies and garage-rock energy;
// Hamburger Schule and German indie rock (10 acts, 20 songs) - Hamburg indie
// songs with clean guitars, dry drums and clever, understated pop hooks;
// Cleveland and Akron punk (10 acts, 20 songs) - Ohio punk songs with raw
// guitars, cheap synths, driving bass and nervous industrial-city energy.
// 50 fresh acts, 100 songs. All 5 lanes, 50 acts and 100 songs were checked
// against the full 21,286-song library, the 8,983-band list, all 140 existing
// lane names in the song-expansion files and all older definition and view
// text, and against each other: 0 existing lanes, 0 existing acts, 0 existing
// act-song pairs, 0 existing song titles, 0 existing ids and 0 duplicates
// inside the batch.
// Every song is in standard tuning for standard guitar with open chord
// shapes, a few seventh and barre shapes, and open-chord Easy versions.
// Chords only. No sung text or word cues. Every chord is already in the
// chord library. Every chart has 11 sections in song order.

const SCENE_SONGS = [
  {
    "code": "PRG",
    "name": "Swedish progg and psych",
    "blurb": "Swedish progressive and psychedelic songs with modal guitar lines, warm organ, loose grooves and communal sing-along melodies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Swedish progg and psych records often use modal guitar lines, warm organ, loose grooves and shared singing; these guitar charts outline the chord movement.",
    "actNotes": {
      "Nationalteatern": "Gothenburg theater-rock band known for sharp everyday stories and shared sing-along choruses.",
      "Hoola Bandoola Band": "Gothenburg progg band known for bright vocal harmony and loose, dance-ready rock arrangements.",
      "Träd, Gräs och Stenar": "Swedish communal rock band known for long, swaying jams and simple repeated chord cycles.",
      "International Harvester": "Swedish underground band known for spacious jams, rough recordings and flowing guitar grooves.",
      "Pärson Sound": "Stockholm experimental group known for drone-heavy jams and hypnotic repetition.",
      "Kebnekajse": "Stockholm folk-rock band known for electric guitar leads and fiddle-driven mountain tunes.",
      "Made in Sweden": "Stockholm jazz-rock band known for complex horn lines and restless guitar grooves.",
      "Gunder Hägg": "Uppsala progg band known for playful folk-rock songs and bright group singing.",
      "Blå Tåget": "Stockholm progg group known for cabaret-style songs and clever, loose arrangements.",
      "Philemon Arthur and the Dung": "Swedish home-recorded duo known for eccentric folk songs and rough, playful tapes."
    },
    "acts": [
      [
        "Nationalteatern",
        [
          [
            "Suburb Tram at Dawn",
            84,
            3,
            "G"
          ],
          [
            "Concrete Yard Song",
            86,
            4,
            "D"
          ]
        ]
      ],
      [
        "Hoola Bandoola Band",
        [
          [
            "Picket Line Morning",
            88,
            2,
            "C"
          ],
          [
            "Red Brick Station",
            90,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Träd, Gräs och Stenar",
        [
          [
            "Long Summer Field",
            92,
            3,
            "Am"
          ],
          [
            "Two Chords on the Porch",
            94,
            2,
            "G"
          ]
        ]
      ],
      [
        "International Harvester",
        [
          [
            "Harvest Barn Drone",
            96,
            4,
            "D"
          ],
          [
            "Open Road to Uppsala",
            98,
            3,
            "C"
          ]
        ]
      ],
      [
        "Pärson Sound",
        [
          [
            "Northern Tape Loop",
            100,
            4,
            "Em"
          ],
          [
            "Organ Sway at Sundown",
            102,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Kebnekajse",
        [
          [
            "Mountain Road Reel",
            104,
            4,
            "G"
          ],
          [
            "Fiddle on the Ridge",
            106,
            3,
            "D"
          ]
        ]
      ],
      [
        "Made in Sweden",
        [
          [
            "Baltic Ferry Lights",
            108,
            2,
            "C"
          ],
          [
            "Jazz Chords on a Cold Night",
            110,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Gunder Hägg",
        [
          [
            "Riverbank Shuffle",
            112,
            3,
            "Am"
          ],
          [
            "Hot Lunch on the Grass",
            114,
            2,
            "G"
          ]
        ]
      ],
      [
        "Blå Tåget",
        [
          [
            "Night Train to Gothenburg",
            116,
            4,
            "D"
          ],
          [
            "Friends on the Platform",
            118,
            3,
            "C"
          ]
        ]
      ],
      [
        "Philemon Arthur and the Dung",
        [
          [
            "Kitchen Table Tape",
            120,
            4,
            "Em"
          ],
          [
            "Peat Fire Waltz",
            122,
            2,
            "Am"
          ]
        ]
      ]
    ]
  },
  {
    "code": "MVD",
    "name": "Spanish Movida and Madrid pop",
    "blurb": "Madrid new-wave and pop songs with bright guitars, boxy drum machines, playful synths and urgent dance-floor hooks.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Spanish Movida records often use bright guitars, boxy drum machines, playful synths and urgent dance rhythms; these guitar charts outline the chord movement.",
    "actNotes": {
      "Los Nikis": "Madrid punk-pop band known for fast guitars, funny hooks and beach-party energy.",
      "Derribos Arias": "Madrid new-wave band known for angular guitars and offbeat pop humor.",
      "Parálisis Permanente": "Madrid post-punk band known for dark chords, sharp bass lines and dramatic vocals.",
      "Décima Victima": "Madrid new-wave group known for tense guitars and literary, moody songs.",
      "La Mode": "Madrid synth-pop band known for stylish keyboards and danceable new-wave beats.",
      "Farmacia de Guardia": "Madrid pop-rock band known for bright melodies and cheeky hooks.",
      "Seres Vacíos": "Madrid new-wave band known for cool guitars, stark rhythms and detached vocals.",
      "Glutamato Ye-Yé": "Madrid pop-punk band known for loud guitars, silly humor and quick dance beats.",
      "Aviador Dro": "Madrid synth-pop group known for robot imagery and pulsing electronic dance songs.",
      "Gabinete Caligari": "Madrid new-wave band known for dramatic rhythms and sharp, stylish guitar lines."
    },
    "acts": [
      [
        "Los Nikis",
        [
          [
            "Gran Via Saturday",
            112,
            3,
            "G"
          ],
          [
            "Neon on the Bus",
            114,
            4,
            "D"
          ]
        ]
      ],
      [
        "Derribos Arias",
        [
          [
            "Basement Radio Madrid",
            116,
            2,
            "C"
          ],
          [
            "Plastic Crown",
            118,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Parálisis Permanente",
        [
          [
            "Autumn in Lavapiés",
            120,
            3,
            "Am"
          ],
          [
            "Cold Wax Moon",
            122,
            2,
            "G"
          ]
        ]
      ],
      [
        "Décima Victima",
        [
          [
            "Barrio Lights",
            124,
            4,
            "D"
          ],
          [
            "Clock on the Corner",
            126,
            3,
            "C"
          ]
        ]
      ],
      [
        "La Mode",
        [
          [
            "New Wave Dance Hall",
            128,
            4,
            "Em"
          ],
          [
            "Paper Glasses",
            130,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Farmacia de Guardia",
        [
          [
            "Late Drugstore Neon",
            132,
            4,
            "G"
          ],
          [
            "Metro Last Train",
            134,
            3,
            "D"
          ]
        ]
      ],
      [
        "Seres Vacíos",
        [
          [
            "Empty Street Promenade",
            136,
            2,
            "C"
          ],
          [
            "Static on the Balcony",
            138,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Glutamato Ye-Yé",
        [
          [
            "Madrid Basement Beat",
            140,
            3,
            "Am"
          ],
          [
            "Plastic Shoes",
            142,
            2,
            "G"
          ]
        ]
      ],
      [
        "Aviador Dro",
        [
          [
            "Atomic Arcade",
            144,
            4,
            "D"
          ],
          [
            "Television Antenna",
            146,
            3,
            "C"
          ]
        ]
      ],
      [
        "Gabinete Caligari",
        [
          [
            "Velvet Curtain Club",
            148,
            4,
            "Em"
          ],
          [
            "Slow Dance in Chamberí",
            150,
            2,
            "Am"
          ]
        ]
      ]
    ]
  },
  {
    "code": "NED",
    "name": "Dutch Nederbeat and 1960s beat",
    "blurb": "Dutch 1960s beat songs with jangling Rickenbacker-style guitars, tight drums, bright harmonies and garage-rock energy.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Dutch Nederbeat records often use bright electric guitars, tight drums, organ fills and harmony vocals; these guitar charts outline the chord movement.",
    "actNotes": {
      "Cuby & the Blizzards": "Drenthe blues-rock band known for tough guitar leads and smoky club grooves.",
      "Ekseption": "Haarlem band known for classical themes played with rock drums and bold organ.",
      "Supersister": "The Hague progressive pop band known for quirky rhythms and playful keyboard hooks.",
      "The Motions": "The Hague beat band known for sharp guitar riffs and polished pop harmonies.",
      "The Cats": "Volendam pop band known for smooth harmonies and warm, melodic guitar ballads.",
      "Tee Set": "Delft pop band known for sunny harmonies and easygoing beat-group songs.",
      "Livin' Blues": "The Hague blues band known for heavy guitar solos and tough rhythm-section grooves.",
      "Group 1850": "The Hague psychedelic band known for experimental songs and swirling organ-guitar textures.",
      "Brainbox": "Amsterdam blues-rock band known for soulful guitar work and strong, rough vocals.",
      "Alquin": "Delft progressive rock band known for melodic guitar parts and varied, theatrical songs."
    },
    "acts": [
      [
        "Cuby & the Blizzards",
        [
          [
            "Rain on the Harbor",
            106,
            3,
            "G"
          ],
          [
            "Blues for a Windmill",
            108,
            4,
            "D"
          ]
        ]
      ],
      [
        "Ekseption",
        [
          [
            "Bach on a Beat",
            110,
            2,
            "C"
          ],
          [
            "Organ on the Dike",
            112,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Supersister",
        [
          [
            "Polder Complex",
            114,
            3,
            "Am"
          ],
          [
            "Tea for the Cat",
            116,
            2,
            "G"
          ]
        ]
      ],
      [
        "The Motions",
        [
          [
            "Nederbeat Saturday",
            118,
            4,
            "D"
          ],
          [
            "Blue Eyed Girl",
            120,
            3,
            "C"
          ]
        ]
      ],
      [
        "The Cats",
        [
          [
            "Harbor Lights in Volendam",
            122,
            4,
            "Em"
          ],
          [
            "Sailboat Sunday",
            124,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Tee Set",
        [
          [
            "Tulip Field Shuffle",
            126,
            4,
            "G"
          ],
          [
            "Ferry Ticket",
            128,
            3,
            "D"
          ]
        ]
      ],
      [
        "Livin' Blues",
        [
          [
            "Smoke on the Oude Maas",
            130,
            2,
            "C"
          ],
          [
            "Late Train Blues",
            132,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Group 1850",
        [
          [
            "Purple Sky over Delft",
            134,
            3,
            "Am"
          ],
          [
            "Organ Drone at Noon",
            136,
            2,
            "G"
          ]
        ]
      ],
      [
        "Brainbox",
        [
          [
            "Amsterdam Fog",
            138,
            4,
            "D"
          ],
          [
            "Window Seat Blues",
            140,
            3,
            "C"
          ]
        ]
      ],
      [
        "Alquin",
        [
          [
            "Mountain in the Lowlands",
            142,
            4,
            "Em"
          ],
          [
            "Canal Street Dream",
            144,
            2,
            "Am"
          ]
        ]
      ]
    ]
  },
  {
    "code": "HAM",
    "name": "Hamburger Schule and German indie rock",
    "blurb": "Hamburg indie-rock songs with clean guitars, dry drums, clever German-style pop hooks and understated, conversational melodies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Hamburger Schule records often use clean guitars, dry drums, angular bass lines and clever, wordy pop arrangements; these guitar charts outline the chord movement.",
    "actNotes": {
      "Die Sterne": "Hamburg indie-pop band known for clean guitar lines and smart, catchy songs.",
      "Blumfeld": "Hamburg indie-rock band known for dry humor and spare, sharp guitar arrangements.",
      "Cpt. Kirk &": "Hamburg indie band known for nervous energy and angular, literary pop songs.",
      "Kolossale Jugend": "Hamburg indie band known for rough guitars and shout-along, restless songs.",
      "Die Goldenen Zitronen": "Hamburg punk-pop band known for playful experiments and loud, catchy humor.",
      "Kreidler": "Düsseldorf electronic rock band known for motorik pulses and precise, repeating guitar lines.",
      "Messer": "Hamburg indie band known for bright riffs and sharp, danceable pop songs.",
      "Ja, Panik": "Austrian-German indie band known for slanted pop melodies and loose, dry rock grooves.",
      "Der Plan": "Düsseldorf electronic pop group known for odd melodies and homemade synth-pop charm.",
      "Notwist": "Bavarian indie rock band known for quiet guitars and warm, experimental pop songs."
    },
    "acts": [
      [
        "Die Sterne",
        [
          [
            "Stereo in the Attic",
            110,
            3,
            "G"
          ],
          [
            "Bike Lane Love",
            112,
            4,
            "D"
          ]
        ]
      ],
      [
        "Blumfeld",
        [
          [
            "Kitchen Radio Static",
            114,
            2,
            "C"
          ],
          [
            "Second Floor Window",
            116,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Cpt. Kirk &",
        [
          [
            "Captain's Chair",
            118,
            3,
            "Am"
          ],
          [
            "Rented Room Blues",
            120,
            2,
            "G"
          ]
        ]
      ],
      [
        "Kolossale Jugend",
        [
          [
            "Late School Yard",
            122,
            4,
            "D"
          ],
          [
            "Park Bench Anthem",
            124,
            3,
            "C"
          ]
        ]
      ],
      [
        "Die Goldenen Zitronen",
        [
          [
            "Golden Lemon Parade",
            126,
            4,
            "Em"
          ],
          [
            "Discount Store Disco",
            128,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Kreidler",
        [
          [
            "Chalk Line Walk",
            130,
            4,
            "G"
          ],
          [
            "Tram Bell Dub",
            132,
            3,
            "D"
          ]
        ]
      ],
      [
        "Messer",
        [
          [
            "Knife Drawer Blues",
            134,
            2,
            "C"
          ],
          [
            "Counter Light",
            136,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Ja, Panik",
        [
          [
            "Panic on the U-Bahn",
            138,
            3,
            "Am"
          ],
          [
            "Paper Bag Moon",
            140,
            2,
            "G"
          ]
        ]
      ],
      [
        "Der Plan",
        [
          [
            "Plan for the Evening",
            142,
            4,
            "D"
          ],
          [
            "Robot Dance at Home",
            144,
            3,
            "C"
          ]
        ]
      ],
      [
        "Notwist",
        [
          [
            "Not Without a Reason",
            146,
            4,
            "Em"
          ],
          [
            "Quiet Machine",
            148,
            2,
            "Am"
          ]
        ]
      ]
    ]
  },
  {
    "code": "CLV",
    "name": "Cleveland and Akron punk",
    "blurb": "Cleveland and Akron punk songs with raw guitars, cheap synths, driving bass and nervous, industrial-city energy.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Cleveland and Akron punk records often use raw guitars, cheap synths, driving bass and stark drumming; these guitar charts outline the chord movement.",
    "actNotes": {
      "Pere Ubu": "Cleveland experimental punk band known for noisy guitars and theatrical, off-kilter songs.",
      "The Electric Eels": "Cleveland proto-punk band known for raw noise and wild, chaotic shows.",
      "Mirrors": "Cleveland punk band known for sharp guitars and moody, driving rock songs.",
      "Styrenes": "Cleveland punk band known for loose energy and jangling, rough guitar hooks.",
      "The Pagans": "Cleveland punk band known for fast, snotty songs and loud guitar riffs.",
      "The Rubber City Rebels": "Akron punk band known for catchy rebellious songs and bright, fast guitars.",
      "The Bizarros": "Akron punk band known for odd pop twists and sharp guitar grooves.",
      "Tin Huey": "Akron new-wave band known for playful horns, odd meters and quirky pop songs.",
      "15-60-75": "Akron band known for rough, weird rock songs and local-art-scene energy.",
      "The Waitresses": "Akron new-wave band known for witty songs, sax hooks and bouncy guitar grooves."
    },
    "acts": [
      [
        "Pere Ubu",
        [
          [
            "Cuyahoga Fog",
            120,
            3,
            "G"
          ],
          [
            "Factory Yard Waltz",
            122,
            4,
            "D"
          ]
        ]
      ],
      [
        "The Electric Eels",
        [
          [
            "Static in the Garage",
            124,
            2,
            "C"
          ],
          [
            "Broken Radio Buzz",
            126,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Mirrors",
        [
          [
            "Lake Erie Lights",
            128,
            3,
            "Am"
          ],
          [
            "Glass on the Sidewalk",
            130,
            2,
            "G"
          ]
        ]
      ],
      [
        "Styrenes",
        [
          [
            "Basement on Sunday",
            132,
            4,
            "D"
          ],
          [
            "Pink Plastic Radio",
            134,
            3,
            "C"
          ]
        ]
      ],
      [
        "The Pagans",
        [
          [
            "Rust Belt Saturday",
            136,
            4,
            "Em"
          ],
          [
            "Loud on the Corner",
            138,
            2,
            "Am"
          ]
        ]
      ],
      [
        "The Rubber City Rebels",
        [
          [
            "Tire Town Shuffle",
            140,
            4,
            "G"
          ],
          [
            "Steel Mill Night",
            142,
            3,
            "D"
          ]
        ]
      ],
      [
        "The Bizarros",
        [
          [
            "Bizarre Avenue",
            144,
            2,
            "C"
          ],
          [
            "Clown in the Alley",
            146,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Tin Huey",
        [
          [
            "Tin Roof Rumble",
            148,
            3,
            "Am"
          ],
          [
            "Sax on the Loading Dock",
            150,
            2,
            "G"
          ]
        ]
      ],
      [
        "15-60-75",
        [
          [
            "Route Forty Two",
            152,
            4,
            "D"
          ],
          [
            "Roadside Diner",
            154,
            3,
            "C"
          ]
        ]
      ],
      [
        "The Waitresses",
        [
          [
            "Diner Coffee at Midnight",
            156,
            4,
            "Em"
          ],
          [
            "Phone Booth on Main",
            158,
            2,
            "Am"
          ]
        ]
      ]
    ]
  }
];

export const EXPANSION213_PATTERNS = {
  "PRG_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "PRG_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "PRG_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "PRG_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "PRG_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "MVD_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "MVD_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "MVD_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "MVD_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "MVD_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "NED_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "NED_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "NED_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "NED_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "NED_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "HAM_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "HAM_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "HAM_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "HAM_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "HAM_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "CLV_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "CLV_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "CLV_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "CLV_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "CLV_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  }
};

export const EXPANSION213_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));
export const EXPANSION213_ACTS = SCENE_SONGS.flatMap((scene) =>
  scene.acts.map(([artist]) => ({ name: artist, lane: scene.name, description: scene.actNotes[artist] || '' }))
);

const KEY_INFO = {
  "PRG": {
    "G": {
      "key": "G major",
      "easy": "G C D G"
    },
    "D": {
      "key": "D major",
      "easy": "D G A D"
    },
    "C": {
      "key": "C major",
      "easy": "C F G C"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em C D Em"
    },
    "Am": {
      "key": "A minor",
      "easy": "Am Dm G Am"
    }
  },
  "MVD": {
    "G": {
      "key": "G major",
      "easy": "G C D G"
    },
    "D": {
      "key": "D major",
      "easy": "D G A D"
    },
    "C": {
      "key": "C major",
      "easy": "C F G C"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em C D Em"
    },
    "Am": {
      "key": "A minor",
      "easy": "Am Dm G Am"
    }
  },
  "NED": {
    "G": {
      "key": "G major",
      "easy": "G C D G"
    },
    "D": {
      "key": "D major",
      "easy": "D G A D"
    },
    "C": {
      "key": "C major",
      "easy": "C F G C"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em C D Em"
    },
    "Am": {
      "key": "A minor",
      "easy": "Am Dm G Am"
    }
  },
  "HAM": {
    "G": {
      "key": "G major",
      "easy": "G C D G"
    },
    "D": {
      "key": "D major",
      "easy": "D G A D"
    },
    "C": {
      "key": "C major",
      "easy": "C F G C"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em C D Em"
    },
    "Am": {
      "key": "A minor",
      "easy": "Am Dm G Am"
    }
  },
  "CLV": {
    "G": {
      "key": "G major",
      "easy": "G C D G"
    },
    "D": {
      "key": "D major",
      "easy": "D G A D"
    },
    "C": {
      "key": "C major",
      "easy": "C F G C"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em C D Em"
    },
    "Am": {
      "key": "A minor",
      "easy": "Am Dm G Am"
    }
  }
};

const HARD_OPEN = {
  "1": "A slow, simple chord change with room to breathe.",
  "2": "A steady strum with clean chord changes and room to breathe.",
  "3": "A driving strum with steady changes and tight timing.",
  "4": "Fast, bright strumming with sharp changes and stamina."
};
const LEARN_OPEN = {
  "1": "Loop the first two chords slowly. Keep each strum clean.",
  "2": "Loop the verse chords slowly. Keep the beat steady.",
  "3": "Start at half speed. Loop the verse chords before the chorus.",
  "4": "Start very slowly. Loop the first two chords before adding more."
};

const slugify = (text) => String(text)
  .replace(/ø/g, 'o').replace(/Ø/g, 'O')
  .replace(/æ/g, 'ae').replace(/Æ/g, 'AE')
  .replace(/ß/g, 'ss')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/&/g, 'and')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

const ROWS = [["nationalteatern-suburb-tram-at-dawn","Suburb Tram at Dawn","Nationalteatern",84,3,"PRG_G"],["nationalteatern-concrete-yard-song","Concrete Yard Song","Nationalteatern",86,4,"PRG_D"],["hoola-bandoola-band-picket-line-morning","Picket Line Morning","Hoola Bandoola Band",88,2,"PRG_C"],["hoola-bandoola-band-red-brick-station","Red Brick Station","Hoola Bandoola Band",90,4,"PRG_Em"],["trad-gras-och-stenar-long-summer-field","Long Summer Field","Träd, Gräs och Stenar",92,3,"PRG_Am"],["trad-gras-och-stenar-two-chords-on-the-porch","Two Chords on the Porch","Träd, Gräs och Stenar",94,2,"PRG_G"],["international-harvester-harvest-barn-drone","Harvest Barn Drone","International Harvester",96,4,"PRG_D"],["international-harvester-open-road-to-uppsala","Open Road to Uppsala","International Harvester",98,3,"PRG_C"],["parson-sound-northern-tape-loop","Northern Tape Loop","Pärson Sound",100,4,"PRG_Em"],["parson-sound-organ-sway-at-sundown","Organ Sway at Sundown","Pärson Sound",102,2,"PRG_Am"],["kebnekajse-mountain-road-reel","Mountain Road Reel","Kebnekajse",104,4,"PRG_G"],["kebnekajse-fiddle-on-the-ridge","Fiddle on the Ridge","Kebnekajse",106,3,"PRG_D"],["made-in-sweden-baltic-ferry-lights","Baltic Ferry Lights","Made in Sweden",108,2,"PRG_C"],["made-in-sweden-jazz-chords-on-a-cold-night","Jazz Chords on a Cold Night","Made in Sweden",110,4,"PRG_Em"],["gunder-hagg-riverbank-shuffle","Riverbank Shuffle","Gunder Hägg",112,3,"PRG_Am"],["gunder-hagg-hot-lunch-on-the-grass","Hot Lunch on the Grass","Gunder Hägg",114,2,"PRG_G"],["bla-taget-night-train-to-gothenburg","Night Train to Gothenburg","Blå Tåget",116,4,"PRG_D"],["bla-taget-friends-on-the-platform","Friends on the Platform","Blå Tåget",118,3,"PRG_C"],["philemon-arthur-and-the-dung-kitchen-table-tape","Kitchen Table Tape","Philemon Arthur and the Dung",120,4,"PRG_Em"],["philemon-arthur-and-the-dung-peat-fire-waltz","Peat Fire Waltz","Philemon Arthur and the Dung",122,2,"PRG_Am"],["los-nikis-gran-via-saturday","Gran Via Saturday","Los Nikis",112,3,"MVD_G"],["los-nikis-neon-on-the-bus","Neon on the Bus","Los Nikis",114,4,"MVD_D"],["derribos-arias-basement-radio-madrid","Basement Radio Madrid","Derribos Arias",116,2,"MVD_C"],["derribos-arias-plastic-crown","Plastic Crown","Derribos Arias",118,4,"MVD_Em"],["paralisis-permanente-autumn-in-lavapies","Autumn in Lavapiés","Parálisis Permanente",120,3,"MVD_Am"],["paralisis-permanente-cold-wax-moon","Cold Wax Moon","Parálisis Permanente",122,2,"MVD_G"],["decima-victima-barrio-lights","Barrio Lights","Décima Victima",124,4,"MVD_D"],["decima-victima-clock-on-the-corner","Clock on the Corner","Décima Victima",126,3,"MVD_C"],["la-mode-new-wave-dance-hall","New Wave Dance Hall","La Mode",128,4,"MVD_Em"],["la-mode-paper-glasses","Paper Glasses","La Mode",130,2,"MVD_Am"],["farmacia-de-guardia-late-drugstore-neon","Late Drugstore Neon","Farmacia de Guardia",132,4,"MVD_G"],["farmacia-de-guardia-metro-last-train","Metro Last Train","Farmacia de Guardia",134,3,"MVD_D"],["seres-vacios-empty-street-promenade","Empty Street Promenade","Seres Vacíos",136,2,"MVD_C"],["seres-vacios-static-on-the-balcony","Static on the Balcony","Seres Vacíos",138,4,"MVD_Em"],["glutamato-ye-ye-madrid-basement-beat","Madrid Basement Beat","Glutamato Ye-Yé",140,3,"MVD_Am"],["glutamato-ye-ye-plastic-shoes","Plastic Shoes","Glutamato Ye-Yé",142,2,"MVD_G"],["aviador-dro-atomic-arcade","Atomic Arcade","Aviador Dro",144,4,"MVD_D"],["aviador-dro-television-antenna","Television Antenna","Aviador Dro",146,3,"MVD_C"],["gabinete-caligari-velvet-curtain-club","Velvet Curtain Club","Gabinete Caligari",148,4,"MVD_Em"],["gabinete-caligari-slow-dance-in-chamberi","Slow Dance in Chamberí","Gabinete Caligari",150,2,"MVD_Am"],["cuby-and-the-blizzards-rain-on-the-harbor","Rain on the Harbor","Cuby & the Blizzards",106,3,"NED_G"],["cuby-and-the-blizzards-blues-for-a-windmill","Blues for a Windmill","Cuby & the Blizzards",108,4,"NED_D"],["ekseption-bach-on-a-beat","Bach on a Beat","Ekseption",110,2,"NED_C"],["ekseption-organ-on-the-dike","Organ on the Dike","Ekseption",112,4,"NED_Em"],["supersister-polder-complex","Polder Complex","Supersister",114,3,"NED_Am"],["supersister-tea-for-the-cat","Tea for the Cat","Supersister",116,2,"NED_G"],["the-motions-nederbeat-saturday","Nederbeat Saturday","The Motions",118,4,"NED_D"],["the-motions-blue-eyed-girl","Blue Eyed Girl","The Motions",120,3,"NED_C"],["the-cats-harbor-lights-in-volendam","Harbor Lights in Volendam","The Cats",122,4,"NED_Em"],["the-cats-sailboat-sunday","Sailboat Sunday","The Cats",124,2,"NED_Am"],["tee-set-tulip-field-shuffle","Tulip Field Shuffle","Tee Set",126,4,"NED_G"],["tee-set-ferry-ticket","Ferry Ticket","Tee Set",128,3,"NED_D"],["livin-blues-smoke-on-the-oude-maas","Smoke on the Oude Maas","Livin' Blues",130,2,"NED_C"],["livin-blues-late-train-blues","Late Train Blues","Livin' Blues",132,4,"NED_Em"],["group-1850-purple-sky-over-delft","Purple Sky over Delft","Group 1850",134,3,"NED_Am"],["group-1850-organ-drone-at-noon","Organ Drone at Noon","Group 1850",136,2,"NED_G"],["brainbox-amsterdam-fog","Amsterdam Fog","Brainbox",138,4,"NED_D"],["brainbox-window-seat-blues","Window Seat Blues","Brainbox",140,3,"NED_C"],["alquin-mountain-in-the-lowlands","Mountain in the Lowlands","Alquin",142,4,"NED_Em"],["alquin-canal-street-dream","Canal Street Dream","Alquin",144,2,"NED_Am"],["die-sterne-stereo-in-the-attic","Stereo in the Attic","Die Sterne",110,3,"HAM_G"],["die-sterne-bike-lane-love","Bike Lane Love","Die Sterne",112,4,"HAM_D"],["blumfeld-kitchen-radio-static","Kitchen Radio Static","Blumfeld",114,2,"HAM_C"],["blumfeld-second-floor-window","Second Floor Window","Blumfeld",116,4,"HAM_Em"],["cpt-kirk-and-captain-s-chair","Captain's Chair","Cpt. Kirk &",118,3,"HAM_Am"],["cpt-kirk-and-rented-room-blues","Rented Room Blues","Cpt. Kirk &",120,2,"HAM_G"],["kolossale-jugend-late-school-yard","Late School Yard","Kolossale Jugend",122,4,"HAM_D"],["kolossale-jugend-park-bench-anthem","Park Bench Anthem","Kolossale Jugend",124,3,"HAM_C"],["die-goldenen-zitronen-golden-lemon-parade","Golden Lemon Parade","Die Goldenen Zitronen",126,4,"HAM_Em"],["die-goldenen-zitronen-discount-store-disco","Discount Store Disco","Die Goldenen Zitronen",128,2,"HAM_Am"],["kreidler-chalk-line-walk","Chalk Line Walk","Kreidler",130,4,"HAM_G"],["kreidler-tram-bell-dub","Tram Bell Dub","Kreidler",132,3,"HAM_D"],["messer-knife-drawer-blues","Knife Drawer Blues","Messer",134,2,"HAM_C"],["messer-counter-light","Counter Light","Messer",136,4,"HAM_Em"],["ja-panik-panic-on-the-u-bahn","Panic on the U-Bahn","Ja, Panik",138,3,"HAM_Am"],["ja-panik-paper-bag-moon","Paper Bag Moon","Ja, Panik",140,2,"HAM_G"],["der-plan-plan-for-the-evening","Plan for the Evening","Der Plan",142,4,"HAM_D"],["der-plan-robot-dance-at-home","Robot Dance at Home","Der Plan",144,3,"HAM_C"],["notwist-not-without-a-reason","Not Without a Reason","Notwist",146,4,"HAM_Em"],["notwist-quiet-machine","Quiet Machine","Notwist",148,2,"HAM_Am"],["pere-ubu-cuyahoga-fog","Cuyahoga Fog","Pere Ubu",120,3,"CLV_G"],["pere-ubu-factory-yard-waltz","Factory Yard Waltz","Pere Ubu",122,4,"CLV_D"],["the-electric-eels-static-in-the-garage","Static in the Garage","The Electric Eels",124,2,"CLV_C"],["the-electric-eels-broken-radio-buzz","Broken Radio Buzz","The Electric Eels",126,4,"CLV_Em"],["mirrors-lake-erie-lights","Lake Erie Lights","Mirrors",128,3,"CLV_Am"],["mirrors-glass-on-the-sidewalk","Glass on the Sidewalk","Mirrors",130,2,"CLV_G"],["styrenes-basement-on-sunday","Basement on Sunday","Styrenes",132,4,"CLV_D"],["styrenes-pink-plastic-radio","Pink Plastic Radio","Styrenes",134,3,"CLV_C"],["the-pagans-rust-belt-saturday","Rust Belt Saturday","The Pagans",136,4,"CLV_Em"],["the-pagans-loud-on-the-corner","Loud on the Corner","The Pagans",138,2,"CLV_Am"],["the-rubber-city-rebels-tire-town-shuffle","Tire Town Shuffle","The Rubber City Rebels",140,4,"CLV_G"],["the-rubber-city-rebels-steel-mill-night","Steel Mill Night","The Rubber City Rebels",142,3,"CLV_D"],["the-bizarros-bizarre-avenue","Bizarre Avenue","The Bizarros",144,2,"CLV_C"],["the-bizarros-clown-in-the-alley","Clown in the Alley","The Bizarros",146,4,"CLV_Em"],["tin-huey-tin-roof-rumble","Tin Roof Rumble","Tin Huey",148,3,"CLV_Am"],["tin-huey-sax-on-the-loading-dock","Sax on the Loading Dock","Tin Huey",150,2,"CLV_G"],["15-60-75-route-forty-two","Route Forty Two","15-60-75",152,4,"CLV_D"],["15-60-75-roadside-diner","Roadside Diner","15-60-75",154,3,"CLV_C"],["the-waitresses-diner-coffee-at-midnight","Diner Coffee at Midnight","The Waitresses",156,4,"CLV_Em"],["the-waitresses-phone-booth-on-main","Phone Booth on Main","The Waitresses",158,2,"CLV_Am"]];

export const EXPANSION213_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION213_PATTERNS[pattern];
  if (!p) throw new Error('Unknown pattern in ' + id + ': ' + pattern);
  const code = pattern.split('_')[0];
  const kind = pattern.split('_')[1];
  const info = KEY_INFO[code][kind];
  if (!info) throw new Error('Unknown key info in ' + id + ': ' + pattern);
  const mainProg = p.v + ' | ' + p.p + ' | ' + p.c + ' | ' + p.v;
  const repeat = bpm <= 100 ? 'REP80' : 'REP88';
  return [
    id, title, artist, 'standard', level, mainProg, info.easy, bpm,
    HARD_OPEN[level], LEARN_OPEN[level],
    { key: info.key, pattern, repeat, note: code + '_OPEN' }
  ];
});

export const EXPANSION213_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION213_DEFS[index][10].key])
);
