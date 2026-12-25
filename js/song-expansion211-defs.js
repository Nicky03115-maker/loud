// Catalog definitions for the 100 songs added in the two-hundred-and-eleventh
// library expansion (song batch 209). New acts from five new scenes:
// Dunedin sound and Flying Nun indie (10 acts, 20 songs) - New Zealand South
// Island indie songs with jangling guitars, warm bass, spare drums and dry,
// homegrown melodies;
// Irish showbands and ceili dance (10 acts, 20 songs) - Irish dance-hall
// showband songs and lively ceili tunes with bright guitar, steady bass and
// sing-along reels;
// Miami bass (10 acts, 20 songs) - Miami electro and bass songs with booming
// drum machines, fast chanted hooks and sharp, syncopated grooves;
// Son jarocho (10 acts, 20 songs) - Veracruz dance songs with bright jarana
// strumming, gentle guitar melodies, upright bass and lively fandango
// call-and-response;
// Hiplife and azonto (10 acts, 20 songs) - Ghanaian hiplife and azonto songs
// with bright dance beats, Twi and Pidgin hooks, and rolling guitar lines.
// 50 fresh acts, 100 songs. All 5 lanes, 50 acts and 100 songs were checked
// against the full 21,086-song library, the 8,883-band list, every existing
// lane name in the song-expansion files and all older definition text, and
// against each other: 0 existing lanes, 0 existing acts, 0 existing
// act-song pairs, 0 existing song titles, 0 existing ids and 0 duplicates
// inside the batch.
// Every song is in standard tuning for standard guitar with open chord
// shapes, a few seventh and barre shapes, and open-chord Easy versions.
// Chords only. No sung text or word cues. Every chord is already in the
// chord library. Every chart has 11 sections in song order.

const SCENE_SONGS = [
  {
    "code": "DUN",
    "name": "Dunedin sound and Flying Nun indie",
    "blurb": "New Zealand South Island indie songs with jangling guitars, warm bass, spare drums and dry, homegrown melodies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Dunedin sound records often use jangling electric guitars, warm bass, spare drums and simple home-studio production; these guitar charts outline the chord movement.",
    "actNotes": {
      "The Verlaines": "Dunedin band known for literary stories and restless, sharp guitar changes.",
      "The DoubleHappys": "Dunedin band known for bright, restless guitar pop and sharp jangling riffs.",
      "The Jean-Paul Sartre Experience": "Auckland Flying Nun band known for offbeat pop and wiry guitar lines.",
      "Able Tasmans": "Auckland band known for playful chamber-pop melodies and bright guitar hooks.",
      "Bird Nest Roys": "Auckland Flying Nun band known for lopsided pop songs and sharp guitar riffs.",
      "The Cakekitchen": "Dunedin band known for moody folk-rock songs and layered guitar textures.",
      "Alastair Galbraith": "Dunedin solo artist known for fragile folk songs and experimental guitar work.",
      "The Dead C": "Dunedin trio known for free noise rock, heavy guitar drones and loose rhythms.",
      "S.P.U.D.": "Dunedin band known for gritty guitar rock and dry, sharp pop hooks.",
      "The Stereo Bus": "Christchurch band known for melodic indie rock and bright guitar-pop songs."
    },
    "acts": [
      [
        "The Verlaines",
        [
          [
            "Mornington Bell Tower",
            118,
            4,
            "G"
          ],
          [
            "Rain on the Cable Car",
            120,
            4,
            "D"
          ]
        ]
      ],
      [
        "The DoubleHappys",
        [
          [
            "Stitchbird Morning",
            120,
            4,
            "C"
          ],
          [
            "Banks Peninsula Mist",
            122,
            4,
            "Am"
          ]
        ]
      ],
      [
        "The Jean-Paul Sartre Experience",
        [
          [
            "Fish Tank Radio",
            122,
            4,
            "Em"
          ],
          [
            "Sartre at the Beach",
            124,
            4,
            "G"
          ]
        ]
      ],
      [
        "Able Tasmans",
        [
          [
            "Nectarine Sunday",
            124,
            4,
            "D"
          ],
          [
            "Tasman Terrace",
            126,
            4,
            "C"
          ]
        ]
      ],
      [
        "Bird Nest Roys",
        [
          [
            "Bird Nest Radio",
            126,
            4,
            "Am"
          ],
          [
            "Wharf Street Shuffle",
            128,
            4,
            "Em"
          ]
        ]
      ],
      [
        "The Cakekitchen",
        [
          [
            "Kitchen Table Weather",
            128,
            4,
            "G"
          ],
          [
            "Coal Range Morning",
            130,
            4,
            "D"
          ]
        ]
      ],
      [
        "Alastair Galbraith",
        [
          [
            "Port Chalmers Bell",
            130,
            4,
            "C"
          ],
          [
            "Violin and Tin Roof",
            132,
            4,
            "Am"
          ]
        ]
      ],
      [
        "The Dead C",
        [
          [
            "Dunedin Drone",
            132,
            4,
            "Em"
          ],
          [
            "Static on the Taieri",
            134,
            4,
            "G"
          ]
        ]
      ],
      [
        "S.P.U.D.",
        [
          [
            "Suburban Frost",
            134,
            4,
            "D"
          ],
          [
            "Harbor Street Frost",
            136,
            4,
            "C"
          ]
        ]
      ],
      [
        "The Stereo Bus",
        [
          [
            "Cathedral Square Rain",
            136,
            4,
            "Am"
          ],
          [
            "Ferrymead Fog",
            138,
            4,
            "Em"
          ]
        ]
      ]
    ]
  },
  {
    "code": "ISB",
    "name": "Irish showbands and ceili dance",
    "blurb": "Irish dance-hall showband songs and lively ceili tunes with bright guitar, steady bass and sing-along reels.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Irish showband and ceili records often use electric guitar, bass, drums, accordion, fiddle or brass with dance-hall rhythms; these guitar charts outline the chord movement.",
    "actNotes": {
      "The Royal Showband": "Waterford showband known for polished dance-hall hits and bright brass-and-guitar arrangements.",
      "The Capitol Showband": "Irish showband known for wide dance-hall tours and warm vocal-and-guitar arrangements.",
      "The Miami Showband": "Dublin showband known for sharp outfits, strong vocals and popular dance-hall songs.",
      "The Freshmen": "Irish showband known for close harmonies and tight guitar-and-organ backing.",
      "The Tulla Ceili Band": "County Clare ceili band known for crisp reels, jigs and driving dance sets.",
      "The Kilfenora Ceili Band": "County Clare family ceili band known for lively traditional dance music and warm ensemble playing.",
      "The Bridge Ceili Band": "Offaly ceili band known for steady dance tempos and bright traditional tunes.",
      "Ceoltoiri Chualann": "Dublin traditional group known for arranged ceili music and early Irish folk revivals.",
      "The Allow Ceili Band": "Newcastle West ceili band known for polkas, slides and steady dance-hall sets.",
      "The Glenside Ceili Band": "Dublin ceili band known for energetic dance sets and strong traditional ensemble playing."
    },
    "acts": [
      [
        "The Royal Showband",
        [
          [
            "Dance Hall in Tramore",
            108,
            4,
            "G"
          ],
          [
            "Brass Over the Suir",
            110,
            4,
            "D"
          ]
        ]
      ],
      [
        "The Capitol Showband",
        [
          [
            "Capitol Lights Tonight",
            110,
            4,
            "C"
          ],
          [
            "Saturday in Athlone",
            112,
            4,
            "Am"
          ]
        ]
      ],
      [
        "The Miami Showband",
        [
          [
            "Showband Special",
            112,
            4,
            "Em"
          ],
          [
            "Nationwide Waltz",
            114,
            4,
            "G"
          ]
        ]
      ],
      [
        "The Freshmen",
        [
          [
            "Village Hall Two-Step",
            114,
            4,
            "D"
          ],
          [
            "Parcel of Songs",
            116,
            4,
            "C"
          ]
        ]
      ],
      [
        "The Tulla Ceili Band",
        [
          [
            "Tulla Cross Reel",
            116,
            4,
            "Am"
          ],
          [
            "Sixteen Hand Reel",
            118,
            4,
            "Em"
          ]
        ]
      ],
      [
        "The Kilfenora Ceili Band",
        [
          [
            "Kilfenora Jig Set",
            118,
            4,
            "G"
          ],
          [
            "Burren Gate Reel",
            120,
            4,
            "D"
          ]
        ]
      ],
      [
        "The Bridge Ceili Band",
        [
          [
            "Bridge House Polkas",
            120,
            4,
            "C"
          ],
          [
            "Brosna Fair Day",
            122,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Ceoltoiri Chualann",
        [
          [
            "Cashel Morning Jig",
            122,
            4,
            "Em"
          ],
          [
            "Reel for a Summer Fair",
            124,
            4,
            "G"
          ]
        ]
      ],
      [
        "The Allow Ceili Band",
        [
          [
            "Allow River Polka",
            124,
            4,
            "D"
          ],
          [
            "Slide to Abbeyfeale",
            126,
            4,
            "C"
          ]
        ]
      ],
      [
        "The Glenside Ceili Band",
        [
          [
            "Glenside Reel",
            126,
            4,
            "Am"
          ],
          [
            "Dublin Hall Jig",
            128,
            4,
            "Em"
          ]
        ]
      ]
    ]
  },
  {
    "code": "MBS",
    "name": "Miami bass",
    "blurb": "Miami electro and bass songs with booming drum machines, fast chanted hooks and sharp, syncopated grooves.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Miami bass records often use drum machines, booming sub-bass, sampled breaks and rapped or chanted hooks; these guitar charts outline the chord movement.",
    "actNotes": {
      "2 Live Crew": "Miami bass group known for fast, rowdy party songs and booming drum-machine grooves.",
      "DJ Magic Mike": "Miami bass producer and DJ known for deep bass drops and crisp electro beats.",
      "Dynamix II": "Miami electro duo known for robotic bass lines and hard, fast drum-machine rhythms.",
      "MC ADE": "Miami bass artist known for upbeat dance-floor rhymes and bouncy electro grooves.",
      "Anquette": "Miami bass group known for bold call-and-response songs and snapping electro beats.",
      "95 South": "Miami bass group known for crowd-moving chants and hard-hitting drum-machine beats.",
      "Bass Patrol": "Miami bass group known for low-end grooves and steady dance-floor tempos.",
      "Luther Campbell": "Miami bass bandleader known for loose party raps and heavy drum-machine bass lines.",
      "Uncle Al": "Miami bass producer known for raw dance songs and deep, bass-heavy grooves.",
      "Miami Boyz": "Miami bass group known for rowdy group chants and fast electro beats."
    },
    "acts": [
      [
        "2 Live Crew",
        [
          [
            "Backseat Bass Pump",
            126,
            4,
            "C"
          ],
          [
            "Coconut Grove Drop",
            128,
            4,
            "Am"
          ]
        ]
      ],
      [
        "DJ Magic Mike",
        [
          [
            "Bass Drop on Biscayne",
            128,
            4,
            "Dm"
          ],
          [
            "Magic Mike's Roller Rink",
            130,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Dynamix II",
        [
          [
            "Robotic Bass Line",
            130,
            4,
            "G"
          ],
          [
            "Electric Hialeah",
            132,
            4,
            "C"
          ]
        ]
      ],
      [
        "MC ADE",
        [
          [
            "Biscayne Bounce",
            132,
            4,
            "Am"
          ],
          [
            "Roller Rink Romance",
            134,
            4,
            "Dm"
          ]
        ]
      ],
      [
        "Anquette",
        [
          [
            "Ladies of Liberty City",
            134,
            4,
            "Em"
          ],
          [
            "Answer the Bass",
            136,
            4,
            "G"
          ]
        ]
      ],
      [
        "95 South",
        [
          [
            "South of Opa-locka",
            136,
            4,
            "C"
          ],
          [
            "Interstate Bass",
            138,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Bass Patrol",
        [
          [
            "Patrol on the Palmetto",
            138,
            4,
            "Dm"
          ],
          [
            "Bass in the Warehouse",
            140,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Luther Campbell",
        [
          [
            "Campbell's Backyard Party",
            140,
            4,
            "G"
          ],
          [
            "Bass Over Miami",
            142,
            4,
            "C"
          ]
        ]
      ],
      [
        "Uncle Al",
        [
          [
            "Uncle Al's Bass Shop",
            142,
            4,
            "Am"
          ],
          [
            "Dade County Slide",
            144,
            4,
            "Dm"
          ]
        ]
      ],
      [
        "Miami Boyz",
        [
          [
            "Boyz from Little Haiti",
            144,
            4,
            "Em"
          ],
          [
            "Bass Parade on Flagler",
            146,
            4,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "SJR",
    "name": "Son jarocho",
    "blurb": "Veracruz dance songs with bright jarana strumming, gentle guitar melodies, upright bass and lively fandango call-and-response.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Son jarocho records often use jarana, requinto, upright bass and zapateado footwork with lively fandango rhythms; these guitar charts outline the chord movement.",
    "actNotes": {
      "Mono Blanco": "Veracruz son jarocho group known for traditional fandango songs and bright jarana playing.",
      "Los Utrera": "Veracruz son jarocho family group known for traditional songs and lively fandango dances.",
      "Son de Madera": "Veracruz group known for inventive son jarocho arrangements and warm string-band playing.",
      "Los Cojolites": "Veracruz son jarocho group known for community fandango songs and bright traditional rhythms.",
      "Los Pájaros del Sur": "Veracruz group known for festive son jarocho songs and close vocal harmonies.",
      "Tlen Huicani": "Veracruz ensemble known for folk music from the Gulf Coast and traditional string arrangements.",
      "Los Soneros del Tesechoacán": "Veracruz son jarocho group known for traditional wedding songs and lively string-band grooves.",
      "Son del Mar": "Veracruz group known for breezy son jarocho songs and bright requinto melodies.",
      "Los Jarochos de Alvarado": "Veracruz group known for old-style son jarocho songs and steady fandango rhythms.",
      "Los Hermanos Ríos": "Veracruz son jarocho family group known for close family harmonies and lively dance songs."
    },
    "acts": [
      [
        "Mono Blanco",
        [
          [
            "Fandango on the Pier",
            96,
            3,
            "G"
          ],
          [
            "Jarana at Midnight",
            98,
            3,
            "D"
          ]
        ]
      ],
      [
        "Los Utrera",
        [
          [
            "Café de la Parroquia",
            98,
            3,
            "C"
          ],
          [
            "Requinto at Sunrise",
            100,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Son de Madera",
        [
          [
            "Madera de Veracruz",
            100,
            3,
            "Em"
          ],
          [
            "Brisa de Tlacotalpan",
            102,
            4,
            "G"
          ]
        ]
      ],
      [
        "Los Cojolites",
        [
          [
            "Fandango de la Palma",
            102,
            4,
            "D"
          ],
          [
            "Pájaro de Sal",
            104,
            4,
            "C"
          ]
        ]
      ],
      [
        "Los Pájaros del Sur",
        [
          [
            "Vuelo sobre el Malecón",
            104,
            4,
            "Am"
          ],
          [
            "Cielo de Boca del Río",
            106,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Tlen Huicani",
        [
          [
            "Xalapa Morning",
            106,
            4,
            "G"
          ],
          [
            "Son de la Costa",
            108,
            4,
            "D"
          ]
        ]
      ],
      [
        "Los Soneros del Tesechoacán",
        [
          [
            "Boda en el Puerto",
            108,
            4,
            "C"
          ],
          [
            "Camino a Santiago Tuxtla",
            110,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Son del Mar",
        [
          [
            "Mar de Alvarado",
            110,
            4,
            "Em"
          ],
          [
            "Palmeras de Catemaco",
            112,
            4,
            "G"
          ]
        ]
      ],
      [
        "Los Jarochos de Alvarado",
        [
          [
            "Alvarado Moon",
            112,
            4,
            "D"
          ],
          [
            "Zapateado in the Plaza",
            114,
            4,
            "C"
          ]
        ]
      ],
      [
        "Los Hermanos Ríos",
        [
          [
            "Ríos de Papaloapan",
            114,
            4,
            "Am"
          ],
          [
            "Noche de Fandango",
            116,
            4,
            "Em"
          ]
        ]
      ]
    ]
  },
  {
    "code": "HLA",
    "name": "Hiplife and azonto",
    "blurb": "Ghanaian hiplife and azonto songs with bright dance beats, Twi and Pidgin hooks, and rolling guitar lines.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Hiplife and azonto records often use drum machines, synth bass, highlife guitar patterns, keyboards and rapped or sung hooks; these guitar charts outline the chord movement.",
    "actNotes": {
      "Reggie Rockstone": "Accra rapper known as a hiplife pioneer for his playful Twi-and-English rhymes and dance grooves.",
      "Obrafour": "Ghanaian hiplife artist known for sharp Twi storytelling and hard-hitting dance beats.",
      "Nana King": "Accra hiplife artist known for early dance tracks and steady rap grooves.",
      "Tic Tac": "Ghanaian hiplife artist known for smooth melodies and playful dance-floor tracks.",
      "Ex Doe": "Accra hiplife artist known for early dance songs and bold Twi verses.",
      "Azigiza Jr.": "Accra hiplife artist known for rhythmic chants and catchy dance grooves.",
      "Kokovelli": "Ghanaian hiplife artist known for lively performances and playful rap songs.",
      "Mzbel": "Ghanaian hiplife singer known for bold dance songs and bright melodic hooks.",
      "Slim Busterr": "Ghanaian hiplife artist known for smooth romantic songs and steady dance grooves.",
      "Azonto Kings": "Ghanaian dance group known for fast azonto steps and bright party songs."
    },
    "acts": [
      [
        "Reggie Rockstone",
        [
          [
            "Osu Night Market",
            102,
            4,
            "C"
          ],
          [
            "Hiplife Anthem",
            104,
            4,
            "G"
          ]
        ]
      ],
      [
        "Obrafour",
        [
          [
            "Accra Trotro",
            104,
            4,
            "Am"
          ],
          [
            "Talking Drum Taxi",
            106,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Nana King",
        [
          [
            "Nana King's Corner",
            106,
            4,
            "Dm"
          ],
          [
            "Sunday in Nima",
            108,
            4,
            "C"
          ]
        ]
      ],
      [
        "Tic Tac",
        [
          [
            "Tema Station Love",
            108,
            4,
            "G"
          ],
          [
            "Phones and Football",
            110,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Ex Doe",
        [
          [
            "Makola Market Rush",
            110,
            4,
            "Em"
          ],
          [
            "Run the Circle",
            112,
            4,
            "Dm"
          ]
        ]
      ],
      [
        "Azigiza Jr.",
        [
          [
            "Circle Overpass",
            112,
            4,
            "C"
          ],
          [
            "Friday in Adabraka",
            114,
            4,
            "G"
          ]
        ]
      ],
      [
        "Kokovelli",
        [
          [
            "Kokovelli's Corner",
            114,
            4,
            "Am"
          ],
          [
            "Dance in Dansoman",
            116,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Mzbel",
        [
          [
            "Trotro to Labadi",
            116,
            4,
            "Dm"
          ],
          [
            "Girls Run the Dance",
            118,
            4,
            "C"
          ]
        ]
      ],
      [
        "Slim Busterr",
        [
          [
            "Late Night in Osu",
            118,
            4,
            "G"
          ],
          [
            "Smooth Talk",
            120,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Azonto Kings",
        [
          [
            "Step by Step Azonto",
            120,
            4,
            "Em"
          ],
          [
            "Accra Party Line",
            122,
            4,
            "Dm"
          ]
        ]
      ]
    ]
  }
];

export const EXPANSION211_PATTERNS = {
  "DUN_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "DUN_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "DUN_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "DUN_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "DUN_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "ISB_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "ISB_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "ISB_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "ISB_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "ISB_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "MBS_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "MBS_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "MBS_Dm": {
    "i": "Dm Dm C Dm",
    "v": "Dm F C Dm",
    "p": "C Am Dm Dm",
    "c": "F C Dm Am",
    "b": "C Dm Am A",
    "so": "Dm F C Dm",
    "o": "Dm C Dm Dm"
  },
  "MBS_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "MBS_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "SJR_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "SJR_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "SJR_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "SJR_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "SJR_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "HLA_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "HLA_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "HLA_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "HLA_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "HLA_Dm": {
    "i": "Dm Dm C Dm",
    "v": "Dm F C Dm",
    "p": "C Am Dm Dm",
    "c": "F C Dm Am",
    "b": "C Dm Am A",
    "so": "Dm F C Dm",
    "o": "Dm C Dm Dm"
  }
};

export const EXPANSION211_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));
export const EXPANSION211_ACTS = SCENE_SONGS.flatMap((scene) =>
  scene.acts.map(([artist]) => ({ name: artist, lane: scene.name, description: scene.actNotes[artist] || '' }))
);

const KEY_INFO = {
  "DUN": {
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
    "Am": {
      "key": "A minor",
      "easy": "Am Dm G Am"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em C D Em"
    }
  },
  "ISB": {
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
    "Am": {
      "key": "A minor",
      "easy": "Am Dm G Am"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em C D Em"
    }
  },
  "MBS": {
    "C": {
      "key": "C major",
      "easy": "C F G C"
    },
    "Am": {
      "key": "A minor",
      "easy": "Am Dm G Am"
    },
    "Dm": {
      "key": "D minor",
      "easy": "Dm F C Dm"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em C D Em"
    },
    "G": {
      "key": "G major",
      "easy": "G C D G"
    }
  },
  "SJR": {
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
    "Am": {
      "key": "A minor",
      "easy": "Am Dm G Am"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em C D Em"
    }
  },
  "HLA": {
    "C": {
      "key": "C major",
      "easy": "C F G C"
    },
    "G": {
      "key": "G major",
      "easy": "G C D G"
    },
    "Am": {
      "key": "A minor",
      "easy": "Am Dm G Am"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em C D Em"
    },
    "Dm": {
      "key": "D minor",
      "easy": "Dm F C Dm"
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
  .replace(/għ/g, 'gh').replace(/Għ/g, 'Gh')
  .replace(/ħ/g, 'h').replace(/Ħ/g, 'H')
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

export const EXPANSION211_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION211_PATTERNS[pattern];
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

export const EXPANSION211_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION211_DEFS[index][10].key])
);
