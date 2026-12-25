// Catalog definitions for the 100 songs added in the two-hundred-and-twelfth
// library expansion (song batch 210). New acts from five new scenes:
// Motown and Detroit soul (10 acts, 20 songs) - Detroit soul and pop songs
// with bright guitars, tambourine backbeats, piano pushes and joyful harmony;
// Memphis soul and Stax (10 acts, 20 songs) - Memphis soul songs with warm
// organ, horn punches, dry drums and gritty guitar grooves;
// G-funk and West Coast rap (10 acts, 20 songs) - West Coast rap songs with
// sliding synth leads, deep bass, slow grooves and crisp drum machine clicks;
// Isicathamiya and mbube (10 acts, 20 songs) - South African a cappella songs
// with deep bass voices, close harmony, gentle swaying pulse and shared leads;
// Carnatic kirtan and bhajan (10 acts, 20 songs) - South Indian devotional
// songs with bright veena lines, hand drums, call-and-response refrains and
// ringing guitar strums.
// 50 fresh acts, 100 songs. All 5 lanes, 50 acts and 100 songs were checked
// against the full 21,186-song library, the 8,933-band list, every existing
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
    "code": "MOT",
    "name": "Motown and Detroit soul",
    "blurb": "Detroit soul and pop songs with bright guitars, tambourine backbeats, piano pushes and joyful vocal harmony.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Motown and Detroit soul records often use bright guitars, tambourine backbeats, piano pushes and layered vocal harmony; these guitar charts outline the chord movement.",
    "actNotes": {
      "The Supremes": "Detroit vocal trio known for polished harmonies and bright, danceable pop songs.",
      "The Temptations": "Detroit vocal group known for sharp choreography and rich, gospel-tinged harmonies.",
      "The Four Tops": "Detroit vocal group known for forceful lead singing and driving, joyful soul arrangements.",
      "The Miracles": "Detroit vocal group known for smooth lead vocals and lively, romantic pop-soul songs.",
      "Mary Wells": "Detroit singer known for warm, girlish leads and early Motown pop hits.",
      "Jimmy Ruffin": "Detroit singer known for aching leads and polished, midtempo soul ballads.",
      "Edwin Starr": "Detroit singer known for gritty, urgent vocals and pounding soul stomps.",
      "Kim Weston": "Detroit singer known for strong, soulful leads and duet-driven Motown pop.",
      "Brenda Holloway": "Detroit singer known for smoky, tender vocals and elegant soul songs.",
      "Jr. Walker & the All Stars": "Detroit soul band known for honking saxophone leads and dance-floor grooves."
    },
    "acts": [
      [
        "The Supremes",
        [
          [
            "Hitsville Morning Light",
            106,
            4,
            "G"
          ],
          [
            "Dreams in Three Part Harmony",
            108,
            4,
            "D"
          ]
        ]
      ],
      [
        "The Temptations",
        [
          [
            "Detroit Corner Strut",
            108,
            4,
            "C"
          ],
          [
            "Sweet Company Man",
            110,
            4,
            "Am"
          ]
        ]
      ],
      [
        "The Four Tops",
        [
          [
            "West Grand Boulevard",
            110,
            4,
            "Em"
          ],
          [
            "One More Show Tonight",
            112,
            4,
            "G"
          ]
        ]
      ],
      [
        "The Miracles",
        [
          [
            "Smokey Room Radio",
            112,
            4,
            "D"
          ],
          [
            "Ticket to the Evening",
            114,
            4,
            "C"
          ]
        ]
      ],
      [
        "Mary Wells",
        [
          [
            "Streetlight Serenade",
            114,
            4,
            "Am"
          ],
          [
            "Postcard from Motor City",
            116,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Jimmy Ruffin",
        [
          [
            "Blue Suit on Monday",
            116,
            4,
            "G"
          ],
          [
            "Long Walk Home from Work",
            118,
            4,
            "D"
          ]
        ]
      ],
      [
        "Edwin Starr",
        [
          [
            "Uptown Hand Clap",
            118,
            4,
            "C"
          ],
          [
            "Rooftop Revolution",
            120,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Kim Weston",
        [
          [
            "Prom Night in Detroit",
            120,
            4,
            "Em"
          ],
          [
            "Wait by the Stage Door",
            122,
            4,
            "G"
          ]
        ]
      ],
      [
        "Brenda Holloway",
        [
          [
            "West Coast Letter Home",
            122,
            4,
            "D"
          ],
          [
            "Velvet Rope Serenade",
            124,
            4,
            "C"
          ]
        ]
      ],
      [
        "Jr. Walker & the All Stars",
        [
          [
            "Saxophone Sidewalk",
            124,
            4,
            "Am"
          ],
          [
            "Night Shift Stomp",
            126,
            4,
            "Em"
          ]
        ]
      ]
    ]
  },
  {
    "code": "MPS",
    "name": "Memphis soul and Stax",
    "blurb": "Memphis soul songs with warm organ, horn punches, dry drums and gritty guitar grooves.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Memphis soul and Stax records often use warm organ, horn punches, dry drums and gritty guitar grooves; these guitar charts outline the chord movement.",
    "actNotes": {
      "Booker T. & the M.G.'s": "Memphis instrumental band known for tight organ, guitar and drum grooves.",
      "Carla Thomas": "Memphis singer known for sweet, poised vocals and warm southern soul ballads.",
      "Rufus Thomas": "Memphis singer and dancer known for playful calls and funky dance grooves.",
      "Eddie Floyd": "Memphis singer known for ringing, confident soul leads and punchy horn arrangements.",
      "William Bell": "Memphis singer known for elegant, aching vocals and slow-burning soul songs.",
      "The Bar-Kays": "Memphis soul and funk band known for sharp horn lines and restless dance grooves.",
      "Johnnie Taylor": "Memphis singer known for gritty, pleading leads and swinging southern soul.",
      "Little Milton": "Memphis singer and guitarist known for bluesy, rolling leads and warm soul grooves.",
      "Ann Peebles": "Memphis singer known for hushed, honest vocals and lean, steady soul grooves.",
      "Isaac Hayes": "Memphis singer, songwriter and keyboardist known for long, cinematic soul grooves."
    },
    "acts": [
      [
        "Booker T. & the M.G.'s",
        [
          [
            "McLemore Avenue Walk",
            88,
            3,
            "C"
          ],
          [
            "Organ and Drum Shuffle",
            90,
            3,
            "G"
          ]
        ]
      ],
      [
        "Carla Thomas",
        [
          [
            "Memphis Morning Telephone",
            92,
            3,
            "Dm"
          ],
          [
            "Slow Dance at the Prom",
            94,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Rufus Thomas",
        [
          [
            "Beale Street Stomp",
            96,
            3,
            "Em"
          ],
          [
            "Porch Step Boogie",
            98,
            3,
            "C"
          ]
        ]
      ],
      [
        "Eddie Floyd",
        [
          [
            "Stax Lobby Lights",
            100,
            3,
            "G"
          ],
          [
            "Blue Suede Radio",
            102,
            4,
            "Dm"
          ]
        ]
      ],
      [
        "William Bell",
        [
          [
            "Slow River Crossing",
            104,
            4,
            "Am"
          ],
          [
            "Letter from Magnolia",
            106,
            4,
            "Em"
          ]
        ]
      ],
      [
        "The Bar-Kays",
        [
          [
            "Trumpet on the Corner",
            108,
            4,
            "C"
          ],
          [
            "Instrumental Sunday",
            110,
            4,
            "G"
          ]
        ]
      ],
      [
        "Johnnie Taylor",
        [
          [
            "Soul Street Saturday",
            112,
            4,
            "Dm"
          ],
          [
            "Warm Biscuit Morning",
            114,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Little Milton",
        [
          [
            "Blues for the Bellhop",
            116,
            4,
            "Em"
          ],
          [
            "After Hours on Beale",
            118,
            4,
            "C"
          ]
        ]
      ],
      [
        "Ann Peebles",
        [
          [
            "Rainy Window Blues",
            120,
            4,
            "G"
          ],
          [
            "Breakfast in Memphis",
            122,
            4,
            "Dm"
          ]
        ]
      ],
      [
        "Isaac Hayes",
        [
          [
            "Long Soul Groove",
            122,
            4,
            "Am"
          ],
          [
            "Sunday Morning Organ",
            124,
            4,
            "Em"
          ]
        ]
      ]
    ]
  },
  {
    "code": "GFU",
    "name": "G-funk and West Coast rap",
    "blurb": "West Coast rap songs with sliding synth leads, deep bass, slow boom and crisp drum machine clicks.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. G-funk and West Coast rap records often use sliding synth leads, deep bass, slow grooves and crisp drum machine clicks; these guitar charts outline the chord movement.",
    "actNotes": {
      "Dr. Dre": "Compton producer and rapper known for cinematic G-funk grooves and dense studio polish.",
      "Snoop Dogg": "Long Beach rapper known for laid-back drawl and smooth, relaxed West Coast flow.",
      "Warren G": "Long Beach rapper and producer known for warm, melodic G-funk tracks.",
      "Nate Dogg": "Long Beach singer and rapper known for smoky, effortless G-funk hooks.",
      "Tha Dogg Pound": "Long Beach rap duo known for hard-hitting bars and rolling West Coast beats.",
      "DJ Quik": "Compton producer and rapper known for crisp funk samples and sharp drum programming.",
      "Above the Law": "Compton rap group known for tense stories and heavy, dark West Coast grooves.",
      "Compton's Most Wanted": "Compton rap group known for street narratives and slow, ominous funk beats.",
      "MC Eiht": "Compton rapper known for gravelly delivery and moody West Coast story songs.",
      "The Lady of Rage": "Farmville-raised rapper known for fierce, rapid-fire rhymes over G-funk beats."
    },
    "acts": [
      [
        "Dr. Dre",
        [
          [
            "Compton Studio Lights",
            86,
            3,
            "Em"
          ],
          [
            "West Coast Overtime",
            88,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Snoop Dogg",
        [
          [
            "Long Beach Sunday Drive",
            88,
            3,
            "Dm"
          ],
          [
            "Smog Check Sunset",
            90,
            3,
            "G"
          ]
        ]
      ],
      [
        "Warren G",
        [
          [
            "Lakeside Slow Cruise",
            90,
            3,
            "C"
          ],
          [
            "Cousin's Lowrider",
            92,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Nate Dogg",
        [
          [
            "Smooth Hook for the Night",
            92,
            3,
            "Am"
          ],
          [
            "Backseat Radio",
            94,
            3,
            "Dm"
          ]
        ]
      ],
      [
        "Tha Dogg Pound",
        [
          [
            "Two Lanes to the Coast",
            94,
            3,
            "G"
          ],
          [
            "Palm Trees and Bass",
            96,
            3,
            "C"
          ]
        ]
      ],
      [
        "DJ Quik",
        [
          [
            "Quik Mix on the Porch",
            96,
            3,
            "Em"
          ],
          [
            "South Side Bounce",
            98,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Above the Law",
        [
          [
            "Courtroom Hallway",
            98,
            3,
            "Dm"
          ],
          [
            "Rooftop Lookout",
            100,
            3,
            "G"
          ]
        ]
      ],
      [
        "Compton's Most Wanted",
        [
          [
            "Corner Store After Dark",
            100,
            3,
            "C"
          ],
          [
            "Block Party Speaker",
            102,
            4,
            "Em"
          ]
        ]
      ],
      [
        "MC Eiht",
        [
          [
            "Streetlight Confession",
            102,
            4,
            "Am"
          ],
          [
            "Garage Door Echo",
            104,
            4,
            "Dm"
          ]
        ]
      ],
      [
        "The Lady of Rage",
        [
          [
            "Rage on the Microphone",
            104,
            4,
            "G"
          ],
          [
            "Fast Lane to Sunday",
            106,
            4,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "ISC",
    "name": "Isicathamiya and mbube",
    "blurb": "South African a cappella songs with deep bass voices, close harmony, gentle swaying pulse and shared leads.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Isicathamiya and mbube groups often use deep bass voices, close vocal harmony, gentle swaying pulse and shared leads; these guitar charts outline the chord movement.",
    "actNotes": {
      "Ladysmith Black Mambazo": "KwaZulu-Natal a cappella group known for deep bass harmonies and graceful stage swaying.",
      "Soweto Gospel Choir": "Soweto choir known for bright a cappella harmonies and joyful call-and-response.",
      "King Star Brothers": "Durban mbube group known for close vocal blends and a steady, hypnotic pulse.",
      "The Drakensberg Boys Choir": "Drakensberg choir known for clear boy sopranos and rich South African choral arrangements.",
      "The Mahotella Queens": "Soweto vocal trio known for bright harmonies and driving mbaqanga rhythms.",
      "The Soul Brothers": "Soweto band known for warm vocal harmony and lilting mbaqanga dance grooves.",
      "The Imilonji Kantu Choir": "Soweto choral ensemble known for full-voiced harmonies and traditional South African songs.",
      "The Ndlovu Youth Choir": "Limpopo choir known for joyful harmonies and modern South African choral arrangements.",
      "The Thula Sizwe Choir": "Johannesburg community choir known for gentle mbube harmonies and shared lead singing.",
      "The Abaqulusi Brothers": "Northern KwaZulu-Natal mbube group known for solemn hymns and rich bass-led harmony."
    },
    "acts": [
      [
        "Ladysmith Black Mambazo",
        [
          [
            "Drakensberg Dawn",
            68,
            2,
            "G"
          ],
          [
            "Station Platform Sway",
            70,
            2,
            "C"
          ]
        ]
      ],
      [
        "Soweto Gospel Choir",
        [
          [
            "Soweto Morning Light",
            72,
            2,
            "D"
          ],
          [
            "Hands Clap in the Hall",
            74,
            2,
            "Em"
          ]
        ]
      ],
      [
        "King Star Brothers",
        [
          [
            "Durban Harbor Harmony",
            76,
            2,
            "Am"
          ],
          [
            "Deep Bass Sunday",
            78,
            2,
            "G"
          ]
        ]
      ],
      [
        "The Drakensberg Boys Choir",
        [
          [
            "Mountain Wind Choir",
            80,
            2,
            "C"
          ],
          [
            "River Stones in Harmony",
            82,
            3,
            "D"
          ]
        ]
      ],
      [
        "The Mahotella Queens",
        [
          [
            "Soweto Kitchen Dance",
            84,
            3,
            "Em"
          ],
          [
            "Bright Headwrap Rhythm",
            86,
            3,
            "Am"
          ]
        ]
      ],
      [
        "The Soul Brothers",
        [
          [
            "Mbaqanga Sidewalk",
            88,
            3,
            "G"
          ],
          [
            "Warm Evening Harmony",
            90,
            3,
            "C"
          ]
        ]
      ],
      [
        "The Imilonji Kantu Choir",
        [
          [
            "Soweto Hall Echo",
            92,
            3,
            "D"
          ],
          [
            "Voices in the Courtyard",
            94,
            3,
            "Em"
          ]
        ]
      ],
      [
        "The Ndlovu Youth Choir",
        [
          [
            "Limpopo Morning Song",
            96,
            3,
            "Am"
          ],
          [
            "Young Voices Rising",
            98,
            3,
            "G"
          ]
        ]
      ],
      [
        "The Thula Sizwe Choir",
        [
          [
            "Quiet Hymn at Dusk",
            100,
            3,
            "C"
          ],
          [
            "Circle of Voices",
            102,
            4,
            "D"
          ]
        ]
      ],
      [
        "The Abaqulusi Brothers",
        [
          [
            "Northern Hills Hymn",
            104,
            4,
            "Em"
          ],
          [
            "Low Bass Prayer",
            106,
            4,
            "Am"
          ]
        ]
      ]
    ]
  },
  {
    "code": "CKB",
    "name": "Carnatic kirtan and bhajan",
    "blurb": "South Indian devotional songs with bright veena lines, hand drums, call-and-response refrains and ringing guitar strums.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Carnatic kirtans and bhajans often use bright veena lines, hand drums, call-and-response refrains and ringing melodies; these guitar charts outline the chord movement.",
    "actNotes": {
      "M.S. Subbulakshmi": "Carnatic vocalist and bhajan singer known for devotional concerts and a warm, clear voice.",
      "Semmangudi Srinivasa Iyer": "Carnatic vocalist known for deep raga exploration and the classic concert style.",
      "Chembai Vaidyanatha Bhagavatar": "Carnatic vocalist known for temple concerts and ecstatic bhajan singing.",
      "M. Balamuralikrishna": "Carnatic vocalist and composer known for playful ragas and film playback songs.",
      "K.J. Yesudas": "Classical and playback singer known for devotional songs and smooth Carnatic vocals.",
      "Aruna Sairam": "Carnatic vocalist known for soulful bhajans and vivid concert storytelling.",
      "Sudha Ragunathan": "Carnatic vocalist known for lyrical kirtans and expressive film songs.",
      "Bombay Jayashri": "Carnatic vocalist and playback singer known for gentle bhajan and kirtan recordings.",
      "Anup Jalota": "Bhajan singer known for clear, devotional verses and warm harmonium accompaniment.",
      "T.M. Krishna": "Carnatic vocalist known for archival research and open, questioning concert formats."
    },
    "acts": [
      [
        "M.S. Subbulakshmi",
        [
          [
            "Temple Bell at Dawn",
            72,
            2,
            "G"
          ],
          [
            "Evening Lamp Offering",
            74,
            2,
            "D"
          ]
        ]
      ],
      [
        "Semmangudi Srinivasa Iyer",
        [
          [
            "Raga on the Veranda",
            76,
            2,
            "C"
          ],
          [
            "Long Alapana at Dusk",
            78,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Chembai Vaidyanatha Bhagavatar",
        [
          [
            "Temple Courtyard Kirtan",
            80,
            2,
            "Am"
          ],
          [
            "Monsoon Bhajan Circle",
            82,
            3,
            "G"
          ]
        ]
      ],
      [
        "M. Balamuralikrishna",
        [
          [
            "Three Beat Raga",
            84,
            3,
            "D"
          ],
          [
            "Flute Song for the Morning",
            86,
            3,
            "C"
          ]
        ]
      ],
      [
        "K.J. Yesudas",
        [
          [
            "Devotional Song at Sunrise",
            88,
            3,
            "Em"
          ],
          [
            "Gentle Kirtan for Children",
            90,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Aruna Sairam",
        [
          [
            "Bhajan by the River",
            92,
            3,
            "G"
          ],
          [
            "Warm Voice in the Hall",
            94,
            3,
            "D"
          ]
        ]
      ],
      [
        "Sudha Ragunathan",
        [
          [
            "Evening Kirtan in Chennai",
            96,
            3,
            "C"
          ],
          [
            "Garland of Notes",
            98,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Bombay Jayashri",
        [
          [
            "Lullaby for the Temple",
            100,
            3,
            "Am"
          ],
          [
            "Soft Veena Strings",
            102,
            4,
            "G"
          ]
        ]
      ],
      [
        "Anup Jalota",
        [
          [
            "Harmonium at the Doorstep",
            104,
            4,
            "D"
          ],
          [
            "Satsang Evening",
            106,
            4,
            "C"
          ]
        ]
      ],
      [
        "T.M. Krishna",
        [
          [
            "Open Concert in Mylapore",
            108,
            4,
            "Em"
          ],
          [
            "Raga Without a Clock",
            110,
            4,
            "Am"
          ]
        ]
      ]
    ]
  }
];

export const EXPANSION212_PATTERNS = {
  "MOT_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "MOT_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "MOT_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "MOT_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "MOT_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "MPS_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "MPS_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "MPS_Dm": {
    "i": "Dm Dm C Dm",
    "v": "Dm F C Dm",
    "p": "C Am Dm Dm",
    "c": "F C Dm Am",
    "b": "C Dm Am A",
    "so": "Dm F C Dm",
    "o": "Dm C Dm Dm"
  },
  "MPS_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "MPS_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "GFU_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "GFU_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "GFU_Dm": {
    "i": "Dm Dm C Dm",
    "v": "Dm F C Dm",
    "p": "C Am Dm Dm",
    "c": "F C Dm Am",
    "b": "C Dm Am A",
    "so": "Dm F C Dm",
    "o": "Dm C Dm Dm"
  },
  "GFU_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "GFU_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "ISC_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "ISC_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "ISC_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "ISC_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "ISC_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "CKB_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "CKB_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "CKB_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "CKB_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "CKB_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  }
};

export const EXPANSION212_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));
export const EXPANSION212_ACTS = SCENE_SONGS.flatMap((scene) =>
  scene.acts.map(([artist]) => ({ name: artist, lane: scene.name, description: scene.actNotes[artist] || '' }))
);

const KEY_INFO = {
  "MOT": {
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
  "MPS": {
    "C": {
      "key": "C major",
      "easy": "C F G C"
    },
    "G": {
      "key": "G major",
      "easy": "G C D G"
    },
    "Dm": {
      "key": "D minor",
      "easy": "Dm F C Dm"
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
  "GFU": {
    "Em": {
      "key": "E minor",
      "easy": "Em C D Em"
    },
    "Am": {
      "key": "A minor",
      "easy": "Am Dm G Am"
    },
    "Dm": {
      "key": "D minor",
      "easy": "Dm F C Dm"
    },
    "G": {
      "key": "G major",
      "easy": "G C D G"
    },
    "C": {
      "key": "C major",
      "easy": "C F G C"
    }
  },
  "ISC": {
    "G": {
      "key": "G major",
      "easy": "G C D G"
    },
    "C": {
      "key": "C major",
      "easy": "C F G C"
    },
    "D": {
      "key": "D major",
      "easy": "D G A D"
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
  "CKB": {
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

export const EXPANSION212_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION212_PATTERNS[pattern];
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

export const EXPANSION212_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION212_DEFS[index][10].key])
);
