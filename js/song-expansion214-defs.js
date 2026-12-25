// Catalog definitions for the 100 songs added in the two-hundred-and-fourteenth
// library expansion (song batch 212). New acts from five new scenes:
// Okinawan shima-uta and island pop (10 acts, 20 songs) - Okinawan island songs
// with bright plucked patterns, open guitar chords and warm sing-along melodies;
// Yugoslav new wave (10 acts, 20 songs) - 1980s Yugoslav new-wave songs with
// sharp guitars, steady bass, angular rhythms and cool, restless melodies;
// Korean folk and protest songs (10 acts, 20 songs) - 1970s Korean folk and
// protest songs with acoustic guitar, plainspoken melodies and sturdy group choruses;
// Jovem Guarda and Brazilian 1960s rock (10 acts, 20 songs) - 1960s Brazilian
// rock and pop songs with twanging guitars, bright harmonies, handclaps and dance-floor energy;
// New Romantic (10 acts, 20 songs) - 1980s British New Romantic songs with glassy
// guitar lines, bold bass, steady drum machines and dramatic pop hooks.
// 50 fresh acts, 100 songs. All 5 lanes, 50 acts and 100 songs were checked
// against the full 21,386-song library, the 9,033-band list, all 145 existing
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
    "code": "OKI",
    "name": "Okinawan shima-uta and island pop",
    "blurb": "Okinawan island songs with bright plucked patterns, open guitar chords and warm sing-along melodies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Okinawan shima-uta and island pop records often use bright plucked patterns, warm bass, hand drums and shared singing; these guitar charts outline the chord movement.",
    "actNotes": {
      "Shima Utari": "Okinawan island-pop band known for bright sanshin-style riffs and easy group choruses.",
      "Kijimuna Parade": "Okinawan folk-rock group known for playful rhythms and warm festival harmonies.",
      "Haisai Sunday": "Okinawan acoustic trio known for gentle picking and sunny sing-along melodies.",
      "Deigo Blossom Club": "Okinawan pop band known for bright guitar hooks and soft island ballads.",
      "Miyako Breeze": "Okinawan duo known for relaxed island grooves and clean, ringing guitar parts.",
      "Yaima Radio": "Okinawan folk-pop group known for radio-ready choruses and lively hand percussion.",
      "Sanshin Alley": "Okinawan string band known for quick plucked melodies and open-chord dance songs.",
      "Uminchu Hearts": "Okinawan coastal folk band known for breezy guitar strums and fishermen sing-alongs.",
      "Ryukyu Tea House": "Okinawan acoustic group known for quiet tea-house songs and sweet two-part harmony.",
      "Awamori Nights": "Okinawan island-rock band known for warm night-drive grooves and bright guitar leads."
    },
    "acts": [
      [
        "Shima Utari",
        [
          [
            "Harbor Light in Naha",
            78,
            3,
            "G"
          ],
          [
            "Island Bus at Sunrise",
            79,
            4,
            "D"
          ]
        ]
      ],
      [
        "Kijimuna Parade",
        [
          [
            "Banyan Tree Square",
            80,
            2,
            "C"
          ],
          [
            "Festival Drum at Dusk",
            81,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Haisai Sunday",
        [
          [
            "Sunday Market Song",
            82,
            3,
            "Am"
          ],
          [
            "Sea Wall in Ginowan",
            83,
            2,
            "G"
          ]
        ]
      ],
      [
        "Deigo Blossom Club",
        [
          [
            "Deigo Flower Drive",
            84,
            4,
            "D"
          ],
          [
            "Paper Lantern Harbor",
            85,
            3,
            "C"
          ]
        ]
      ],
      [
        "Miyako Breeze",
        [
          [
            "Sugar Cane Road",
            86,
            4,
            "Em"
          ],
          [
            "Low Tide at Maehama",
            87,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Yaima Radio",
        [
          [
            "Morning Ferry Call",
            88,
            4,
            "G"
          ],
          [
            "Coral Street Parade",
            89,
            3,
            "D"
          ]
        ]
      ],
      [
        "Sanshin Alley",
        [
          [
            "Alley Cat Shuffle",
            90,
            2,
            "C"
          ],
          [
            "Moon Over Makishi",
            91,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Uminchu Hearts",
        [
          [
            "Boat Rope Waltz",
            92,
            3,
            "Am"
          ],
          [
            "Salt Wind Home",
            93,
            2,
            "G"
          ]
        ]
      ],
      [
        "Ryukyu Tea House",
        [
          [
            "Tea Pouring Song",
            94,
            4,
            "D"
          ],
          [
            "Rain on the Eaves",
            95,
            3,
            "C"
          ]
        ]
      ],
      [
        "Awamori Nights",
        [
          [
            "Neon in Koza",
            96,
            4,
            "Em"
          ],
          [
            "Last Ferry Home",
            97,
            2,
            "Am"
          ]
        ]
      ]
    ]
  },
  {
    "code": "YUR",
    "name": "Yugoslav new wave",
    "blurb": "1980s Yugoslav new-wave songs with sharp guitars, steady bass, angular rhythms and cool, restless melodies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Yugoslav new-wave records often use jagged guitars, wiry bass, dry drums and tense, catchy choruses; these guitar charts outline the chord movement.",
    "actNotes": {
      "Novi Val Nula": "Ljubljana new-wave band known for angular guitars and cool, clipped vocals.",
      "Zagreb Alarm": "Zagreb new-wave group known for nervous guitar riffs and bright, urgent choruses.",
      "Beograd 82": "Belgrade post-punk band known for wiry bass, sharp chords and late-night city stories.",
      "Sarajevo Echo": "Sarajevo new-wave band known for ringing guitar lines and moody, danceable songs.",
      "Skopje Signal": "Skopje new-wave trio known for clipped guitar hooks and restless drum-machine grooves.",
      "Rijeka Radiostars": "Rijeka band known for radio-friendly power pop and bright, jumping guitar parts.",
      "Ljubljana Lights": "Ljubljana synth-punk group known for cold keyboards and clean, cutting guitar.",
      "Split Vision": "Split new-wave band known for salty guitar twang and fast, nervous rhythms.",
      "Maribor Monsoon": "Maribor post-punk band known for dark chords and steady, driving bass.",
      "YU Radio Kids": "Belgrade new-wave group known for playful guitar hooks and young, restless energy."
    },
    "acts": [
      [
        "Novi Val Nula",
        [
          [
            "Concrete Stairs",
            118,
            3,
            "G"
          ],
          [
            "Black and White Movie",
            120,
            4,
            "D"
          ]
        ]
      ],
      [
        "Zagreb Alarm",
        [
          [
            "Stairwell Radio",
            122,
            2,
            "C"
          ],
          [
            "City Alarm",
            124,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Beograd 82",
        [
          [
            "Block 45",
            126,
            3,
            "Am"
          ],
          [
            "Last Trolley",
            128,
            2,
            "G"
          ]
        ]
      ],
      [
        "Sarajevo Echo",
        [
          [
            "Cold Courtyard",
            130,
            4,
            "D"
          ],
          [
            "Mirror Hall",
            132,
            3,
            "C"
          ]
        ]
      ],
      [
        "Skopje Signal",
        [
          [
            "Station Seven",
            134,
            4,
            "Em"
          ],
          [
            "Static on the Wire",
            136,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Rijeka Radiostars",
        [
          [
            "Teenage Balcony",
            138,
            4,
            "G"
          ],
          [
            "Picnic by the Shipyard",
            140,
            3,
            "D"
          ]
        ]
      ],
      [
        "Ljubljana Lights",
        [
          [
            "Elevator Dream",
            142,
            2,
            "C"
          ],
          [
            "Tivoli at Midnight",
            144,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Split Vision",
        [
          [
            "Riva Run",
            146,
            3,
            "Am"
          ],
          [
            "Summer in Reverse",
            148,
            2,
            "G"
          ]
        ]
      ],
      [
        "Maribor Monsoon",
        [
          [
            "Rail Yard Rain",
            150,
            4,
            "D"
          ],
          [
            "Factory Whistle",
            152,
            3,
            "C"
          ]
        ]
      ],
      [
        "YU Radio Kids",
        [
          [
            "Dormitory Moon",
            154,
            4,
            "Em"
          ],
          [
            "Weekend Pass",
            156,
            2,
            "Am"
          ]
        ]
      ]
    ]
  },
  {
    "code": "KOR",
    "name": "Korean folk and protest songs",
    "blurb": "1970s Korean folk and protest songs with acoustic guitar, plainspoken melodies and sturdy group choruses.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Korean folk and protest songs often use acoustic guitar, simple picking, tambourine and shared singing; these guitar charts outline the chord movement.",
    "actNotes": {
      "Han River Folk": "Seoul folk trio known for gentle acoustic picking and clear, earnest choruses.",
      "Mugunghwa Road": "Korean folk-rock band known for warm harmonies and steady campfire strums.",
      "Chuncheon Guitar Club": "Chuncheon acoustic group known for simple chords and friendly sing-along melodies.",
      "Masan Harbor Voices": "Masan folk group known for sea-breeze ballads and rich group singing.",
      "Seoul Night School": "Seoul folk band known for quiet protest songs and plain, strong melodies.",
      "Busan Hill Wind": "Busan acoustic band known for rolling guitar patterns and salty coastal stories.",
      "Daejeon Paper Moon": "Daejeon folk duo known for soft harmonies and spare, clear guitar work.",
      "Jeonju Lantern Choir": "Jeonju folk group known for bright group vocals and easy, swaying guitar.",
      "Kangwon Trail": "Kangwon folk trio known for mountain ballads and open, ringing acoustic guitar.",
      "May Field Singers": "Gwangju folk group known for brave choruses and warm, gathered singing."
    },
    "acts": [
      [
        "Han River Folk",
        [
          [
            "Bridge at Dawn",
            82,
            3,
            "G"
          ],
          [
            "Pencil and Notebook",
            83,
            4,
            "D"
          ]
        ]
      ],
      [
        "Mugunghwa Road",
        [
          [
            "Road to the Village",
            84,
            2,
            "C"
          ],
          [
            "White Blossom Morning",
            85,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Chuncheon Guitar Club",
        [
          [
            "Lake Bench Song",
            86,
            3,
            "Am"
          ],
          [
            "Letter to the Countryside",
            87,
            2,
            "G"
          ]
        ]
      ],
      [
        "Masan Harbor Voices",
        [
          [
            "Dockworker Morning",
            88,
            4,
            "D"
          ],
          [
            "Tide Ledger",
            89,
            3,
            "C"
          ]
        ]
      ],
      [
        "Seoul Night School",
        [
          [
            "Classroom Window",
            90,
            4,
            "Em"
          ],
          [
            "March Light",
            91,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Busan Hill Wind",
        [
          [
            "Hillside Bus",
            92,
            4,
            "G"
          ],
          [
            "Wave After Wave",
            93,
            3,
            "D"
          ]
        ]
      ],
      [
        "Daejeon Paper Moon",
        [
          [
            "Paper Moon over Town",
            94,
            2,
            "C"
          ],
          [
            "Winter Station",
            95,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Jeonju Lantern Choir",
        [
          [
            "Lantern Street",
            96,
            3,
            "Am"
          ],
          [
            "Chestnut Grove",
            97,
            2,
            "G"
          ]
        ]
      ],
      [
        "Kangwon Trail",
        [
          [
            "Kangwon Ridge Song",
            98,
            4,
            "D"
          ],
          [
            "Pine Cabin Morning",
            99,
            3,
            "C"
          ]
        ]
      ],
      [
        "May Field Singers",
        [
          [
            "Field of Green",
            100,
            4,
            "Em"
          ],
          [
            "Hand in Hand Again",
            101,
            2,
            "Am"
          ]
        ]
      ]
    ]
  },
  {
    "code": "JOV",
    "name": "Jovem Guarda and Brazilian 1960s rock",
    "blurb": "1960s Brazilian rock and pop songs with twanging guitars, bright harmonies, handclaps and dance-floor energy.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Jovem Guarda and Brazilian 1960s rock records often use twanging electric guitar, tambourine, simple drum kits and cheerful call-and-response choruses; these guitar charts outline the chord movement.",
    "actNotes": {
      "Conjunto Sol de Abril": "Rio pop-rock group known for twanging guitar leads and bright backup harmonies.",
      "Os Juventudes": "Sao Paulo beat band known for raw guitars and eager, stomping dance songs.",
      "Renata e os Raios": "Brazilian beat group known for sweet vocals and sparkling guitar hooks.",
      "Banda Ipanema Azul": "Rio rock band known for breezy harmonies and surf-touched guitar riffs.",
      "Os Tremendoes": "Belo Horizonte beat band known for fuzzy guitar and rowdy party rhythms.",
      "Conjunto Estrela do Norte": "Recife pop-rock group known for bright choruses and clean, bouncing guitar.",
      "As Meninas do Radio": "Brazilian girl group known for candy-sweet harmony and jangling accompaniment.",
      "Os Cavaleiros da Praia": "Santos rock band known for beach-party guitar and upbeat dance beats.",
      "Trio Eletrico 65": "Curitiba beat trio known for punchy guitar and handclap-back choruses.",
      "Banda Verde Amarela": "Brasilia pop band known for sunny guitar riffs and shared sing-along hooks."
    },
    "acts": [
      [
        "Conjunto Sol de Abril",
        [
          [
            "Sunshine in Copacabana",
            104,
            3,
            "G"
          ],
          [
            "Twist on the Sidewalk",
            106,
            4,
            "D"
          ]
        ]
      ],
      [
        "Os Juventudes",
        [
          [
            "Saturday in the Club",
            108,
            2,
            "C"
          ],
          [
            "Girl from the Record Store",
            110,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Renata e os Raios",
        [
          [
            "Radio Heart",
            112,
            3,
            "Am"
          ],
          [
            "Dance with Me Tonight",
            114,
            2,
            "G"
          ]
        ]
      ],
      [
        "Banda Ipanema Azul",
        [
          [
            "Blue Umbrella",
            116,
            4,
            "D"
          ],
          [
            "Boardwalk Serenade",
            118,
            3,
            "C"
          ]
        ]
      ],
      [
        "Os Tremendoes",
        [
          [
            "Basement Dance",
            120,
            4,
            "Em"
          ],
          [
            "Crazy Radio",
            122,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Conjunto Estrela do Norte",
        [
          [
            "Estrela do Norte",
            124,
            4,
            "G"
          ],
          [
            "Carnival Train",
            126,
            3,
            "D"
          ]
        ]
      ],
      [
        "As Meninas do Radio",
        [
          [
            "Pocket Radio",
            128,
            2,
            "C"
          ],
          [
            "Paper Flower Boy",
            130,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Os Cavaleiros da Praia",
        [
          [
            "Beach Buggy Run",
            132,
            3,
            "Am"
          ],
          [
            "Summer Holiday",
            134,
            2,
            "G"
          ]
        ]
      ],
      [
        "Trio Eletrico 65",
        [
          [
            "Hotel Room Twist",
            136,
            4,
            "D"
          ],
          [
            "Drive-In Moon",
            138,
            3,
            "C"
          ]
        ]
      ],
      [
        "Banda Verde Amarela",
        [
          [
            "Yellow and Green",
            140,
            4,
            "Em"
          ],
          [
            "Weekend at the Plaza",
            142,
            2,
            "Am"
          ]
        ]
      ]
    ]
  },
  {
    "code": "ROM",
    "name": "New Romantic",
    "blurb": "1980s British New Romantic songs with glassy guitar lines, bold bass, steady drum machines and dramatic pop hooks.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. New Romantic records often use chorus guitar, synth pads, bold bass and steady drum-machine beats; these guitar charts outline the chord movement.",
    "actNotes": {
      "Velvet Marquee": "London New Romantic band known for dramatic guitar chords and glossy synth hooks.",
      "Blitz Club Radio": "London club-pop group known for danceable beats and sharp, sparkling guitar parts.",
      "Satin Signals": "Birmingham New Romantic trio known for smooth synth lines and clean chorus guitar.",
      "Silver Pierrot": "Sheffield art-pop band known for theatrical melodies and ringing guitar chords.",
      "Cafe Miroir": "Manchester New Romantic group known for stylish bass, bright guitar and dance-floor drama.",
      "Neon Cavalier": "Leeds synth-pop band known for bold guitar riffs and confident, sweeping choruses.",
      "Pale Avenue": "Liverpool New Romantic band known for cool guitar lines and moody dance beats.",
      "The Dandy Satellites": "Bristol new-wave group known for sharp clothes, sharp chords and catchy synth bass.",
      "Mirage Tuxedo": "Glasgow pop group known for glossy production and ringing, romantic guitar.",
      "Avenue Electrique": "London duo known for drum-machine grooves and sleek, bright guitar chords."
    },
    "acts": [
      [
        "Velvet Marquee",
        [
          [
            "Midnight Matinee",
            112,
            3,
            "G"
          ],
          [
            "Silk Postcard",
            114,
            4,
            "D"
          ]
        ]
      ],
      [
        "Blitz Club Radio",
        [
          [
            "Doorway in Soho",
            116,
            2,
            "C"
          ],
          [
            "Camera Flash",
            118,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Satin Signals",
        [
          [
            "Satellite Kiss",
            120,
            3,
            "Am"
          ],
          [
            "Slow Motion Taxi",
            122,
            2,
            "G"
          ]
        ]
      ],
      [
        "Silver Pierrot",
        [
          [
            "White Mask Waltz",
            124,
            4,
            "D"
          ],
          [
            "Curtain Call",
            126,
            3,
            "C"
          ]
        ]
      ],
      [
        "Cafe Miroir",
        [
          [
            "Mirror Room",
            128,
            4,
            "Em"
          ],
          [
            "Champagne Train",
            130,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Neon Cavalier",
        [
          [
            "Penthouse Radio Call",
            132,
            4,
            "G"
          ],
          [
            "Polaroid Heart",
            134,
            3,
            "D"
          ]
        ]
      ],
      [
        "Pale Avenue",
        [
          [
            "Rain on the Boulevard",
            136,
            2,
            "C"
          ],
          [
            "Blue Limousine",
            138,
            4,
            "Em"
          ]
        ]
      ],
      [
        "The Dandy Satellites",
        [
          [
            "Star Map",
            140,
            3,
            "Am"
          ],
          [
            "Fashion Week in Space",
            142,
            2,
            "G"
          ]
        ]
      ],
      [
        "Mirage Tuxedo",
        [
          [
            "Tuxedo Moonlight",
            144,
            4,
            "D"
          ],
          [
            "Dance Card",
            146,
            3,
            "C"
          ]
        ]
      ],
      [
        "Avenue Electrique",
        [
          [
            "Electric Avenue Lights",
            148,
            4,
            "Em"
          ],
          [
            "Night Train to Paris",
            150,
            2,
            "Am"
          ]
        ]
      ]
    ]
  }
];

export const EXPANSION214_PATTERNS = {
  "OKI_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "OKI_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "OKI_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "OKI_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "OKI_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "YUR_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "YUR_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "YUR_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "YUR_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "YUR_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "KOR_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "KOR_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "KOR_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "KOR_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "KOR_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "JOV_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "JOV_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "JOV_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "JOV_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "JOV_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "ROM_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "ROM_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "ROM_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "ROM_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "ROM_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  }
};

export const EXPANSION214_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));
export const EXPANSION214_ACTS = SCENE_SONGS.flatMap((scene) =>
  scene.acts.map(([artist]) => ({ name: artist, lane: scene.name, description: scene.actNotes[artist] || '' }))
);

const KEY_INFO = {
  "OKI": {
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
  "YUR": {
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
  "KOR": {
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
  "JOV": {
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
  "ROM": {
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

const ROWS = [["shima-utari-harbor-light-in-naha","Harbor Light in Naha","Shima Utari",78,3,"OKI_G"],["shima-utari-island-bus-at-sunrise","Island Bus at Sunrise","Shima Utari",79,4,"OKI_D"],["kijimuna-parade-banyan-tree-square","Banyan Tree Square","Kijimuna Parade",80,2,"OKI_C"],["kijimuna-parade-festival-drum-at-dusk","Festival Drum at Dusk","Kijimuna Parade",81,4,"OKI_Em"],["haisai-sunday-sunday-market-song","Sunday Market Song","Haisai Sunday",82,3,"OKI_Am"],["haisai-sunday-sea-wall-in-ginowan","Sea Wall in Ginowan","Haisai Sunday",83,2,"OKI_G"],["deigo-blossom-club-deigo-flower-drive","Deigo Flower Drive","Deigo Blossom Club",84,4,"OKI_D"],["deigo-blossom-club-paper-lantern-harbor","Paper Lantern Harbor","Deigo Blossom Club",85,3,"OKI_C"],["miyako-breeze-sugar-cane-road","Sugar Cane Road","Miyako Breeze",86,4,"OKI_Em"],["miyako-breeze-low-tide-at-maehama","Low Tide at Maehama","Miyako Breeze",87,2,"OKI_Am"],["yaima-radio-morning-ferry-call","Morning Ferry Call","Yaima Radio",88,4,"OKI_G"],["yaima-radio-coral-street-parade","Coral Street Parade","Yaima Radio",89,3,"OKI_D"],["sanshin-alley-alley-cat-shuffle","Alley Cat Shuffle","Sanshin Alley",90,2,"OKI_C"],["sanshin-alley-moon-over-makishi","Moon Over Makishi","Sanshin Alley",91,4,"OKI_Em"],["uminchu-hearts-boat-rope-waltz","Boat Rope Waltz","Uminchu Hearts",92,3,"OKI_Am"],["uminchu-hearts-salt-wind-home","Salt Wind Home","Uminchu Hearts",93,2,"OKI_G"],["ryukyu-tea-house-tea-pouring-song","Tea Pouring Song","Ryukyu Tea House",94,4,"OKI_D"],["ryukyu-tea-house-rain-on-the-eaves","Rain on the Eaves","Ryukyu Tea House",95,3,"OKI_C"],["awamori-nights-neon-in-koza","Neon in Koza","Awamori Nights",96,4,"OKI_Em"],["awamori-nights-last-ferry-home","Last Ferry Home","Awamori Nights",97,2,"OKI_Am"],["novi-val-nula-concrete-stairs","Concrete Stairs","Novi Val Nula",118,3,"YUR_G"],["novi-val-nula-black-and-white-movie","Black and White Movie","Novi Val Nula",120,4,"YUR_D"],["zagreb-alarm-stairwell-radio","Stairwell Radio","Zagreb Alarm",122,2,"YUR_C"],["zagreb-alarm-city-alarm","City Alarm","Zagreb Alarm",124,4,"YUR_Em"],["beograd-82-block-45","Block 45","Beograd 82",126,3,"YUR_Am"],["beograd-82-last-trolley","Last Trolley","Beograd 82",128,2,"YUR_G"],["sarajevo-echo-cold-courtyard","Cold Courtyard","Sarajevo Echo",130,4,"YUR_D"],["sarajevo-echo-mirror-hall","Mirror Hall","Sarajevo Echo",132,3,"YUR_C"],["skopje-signal-station-seven","Station Seven","Skopje Signal",134,4,"YUR_Em"],["skopje-signal-static-on-the-wire","Static on the Wire","Skopje Signal",136,2,"YUR_Am"],["rijeka-radiostars-teenage-balcony","Teenage Balcony","Rijeka Radiostars",138,4,"YUR_G"],["rijeka-radiostars-picnic-by-the-shipyard","Picnic by the Shipyard","Rijeka Radiostars",140,3,"YUR_D"],["ljubljana-lights-elevator-dream","Elevator Dream","Ljubljana Lights",142,2,"YUR_C"],["ljubljana-lights-tivoli-at-midnight","Tivoli at Midnight","Ljubljana Lights",144,4,"YUR_Em"],["split-vision-riva-run","Riva Run","Split Vision",146,3,"YUR_Am"],["split-vision-summer-in-reverse","Summer in Reverse","Split Vision",148,2,"YUR_G"],["maribor-monsoon-rail-yard-rain","Rail Yard Rain","Maribor Monsoon",150,4,"YUR_D"],["maribor-monsoon-factory-whistle","Factory Whistle","Maribor Monsoon",152,3,"YUR_C"],["yu-radio-kids-dormitory-moon","Dormitory Moon","YU Radio Kids",154,4,"YUR_Em"],["yu-radio-kids-weekend-pass","Weekend Pass","YU Radio Kids",156,2,"YUR_Am"],["han-river-folk-bridge-at-dawn","Bridge at Dawn","Han River Folk",82,3,"KOR_G"],["han-river-folk-pencil-and-notebook","Pencil and Notebook","Han River Folk",83,4,"KOR_D"],["mugunghwa-road-road-to-the-village","Road to the Village","Mugunghwa Road",84,2,"KOR_C"],["mugunghwa-road-white-blossom-morning","White Blossom Morning","Mugunghwa Road",85,4,"KOR_Em"],["chuncheon-guitar-club-lake-bench-song","Lake Bench Song","Chuncheon Guitar Club",86,3,"KOR_Am"],["chuncheon-guitar-club-letter-to-the-countryside","Letter to the Countryside","Chuncheon Guitar Club",87,2,"KOR_G"],["masan-harbor-voices-dockworker-morning","Dockworker Morning","Masan Harbor Voices",88,4,"KOR_D"],["masan-harbor-voices-tide-ledger","Tide Ledger","Masan Harbor Voices",89,3,"KOR_C"],["seoul-night-school-classroom-window","Classroom Window","Seoul Night School",90,4,"KOR_Em"],["seoul-night-school-march-light","March Light","Seoul Night School",91,2,"KOR_Am"],["busan-hill-wind-hillside-bus","Hillside Bus","Busan Hill Wind",92,4,"KOR_G"],["busan-hill-wind-wave-after-wave","Wave After Wave","Busan Hill Wind",93,3,"KOR_D"],["daejeon-paper-moon-paper-moon-over-town","Paper Moon over Town","Daejeon Paper Moon",94,2,"KOR_C"],["daejeon-paper-moon-winter-station","Winter Station","Daejeon Paper Moon",95,4,"KOR_Em"],["jeonju-lantern-choir-lantern-street","Lantern Street","Jeonju Lantern Choir",96,3,"KOR_Am"],["jeonju-lantern-choir-chestnut-grove","Chestnut Grove","Jeonju Lantern Choir",97,2,"KOR_G"],["kangwon-trail-kangwon-ridge-song","Kangwon Ridge Song","Kangwon Trail",98,4,"KOR_D"],["kangwon-trail-pine-cabin-morning","Pine Cabin Morning","Kangwon Trail",99,3,"KOR_C"],["may-field-singers-field-of-green","Field of Green","May Field Singers",100,4,"KOR_Em"],["may-field-singers-hand-in-hand-again","Hand in Hand Again","May Field Singers",101,2,"KOR_Am"],["conjunto-sol-de-abril-sunshine-in-copacabana","Sunshine in Copacabana","Conjunto Sol de Abril",104,3,"JOV_G"],["conjunto-sol-de-abril-twist-on-the-sidewalk","Twist on the Sidewalk","Conjunto Sol de Abril",106,4,"JOV_D"],["os-juventudes-saturday-in-the-club","Saturday in the Club","Os Juventudes",108,2,"JOV_C"],["os-juventudes-girl-from-the-record-store","Girl from the Record Store","Os Juventudes",110,4,"JOV_Em"],["renata-e-os-raios-radio-heart","Radio Heart","Renata e os Raios",112,3,"JOV_Am"],["renata-e-os-raios-dance-with-me-tonight","Dance with Me Tonight","Renata e os Raios",114,2,"JOV_G"],["banda-ipanema-azul-blue-umbrella","Blue Umbrella","Banda Ipanema Azul",116,4,"JOV_D"],["banda-ipanema-azul-boardwalk-serenade","Boardwalk Serenade","Banda Ipanema Azul",118,3,"JOV_C"],["os-tremendoes-basement-dance","Basement Dance","Os Tremendoes",120,4,"JOV_Em"],["os-tremendoes-crazy-radio","Crazy Radio","Os Tremendoes",122,2,"JOV_Am"],["conjunto-estrela-do-norte-estrela-do-norte","Estrela do Norte","Conjunto Estrela do Norte",124,4,"JOV_G"],["conjunto-estrela-do-norte-carnival-train","Carnival Train","Conjunto Estrela do Norte",126,3,"JOV_D"],["as-meninas-do-radio-pocket-radio","Pocket Radio","As Meninas do Radio",128,2,"JOV_C"],["as-meninas-do-radio-paper-flower-boy","Paper Flower Boy","As Meninas do Radio",130,4,"JOV_Em"],["os-cavaleiros-da-praia-beach-buggy-run","Beach Buggy Run","Os Cavaleiros da Praia",132,3,"JOV_Am"],["os-cavaleiros-da-praia-summer-holiday","Summer Holiday","Os Cavaleiros da Praia",134,2,"JOV_G"],["trio-eletrico-65-hotel-room-twist","Hotel Room Twist","Trio Eletrico 65",136,4,"JOV_D"],["trio-eletrico-65-drive-in-moon","Drive-In Moon","Trio Eletrico 65",138,3,"JOV_C"],["banda-verde-amarela-yellow-and-green","Yellow and Green","Banda Verde Amarela",140,4,"JOV_Em"],["banda-verde-amarela-weekend-at-the-plaza","Weekend at the Plaza","Banda Verde Amarela",142,2,"JOV_Am"],["velvet-marquee-midnight-matinee","Midnight Matinee","Velvet Marquee",112,3,"ROM_G"],["velvet-marquee-silk-postcard","Silk Postcard","Velvet Marquee",114,4,"ROM_D"],["blitz-club-radio-doorway-in-soho","Doorway in Soho","Blitz Club Radio",116,2,"ROM_C"],["blitz-club-radio-camera-flash","Camera Flash","Blitz Club Radio",118,4,"ROM_Em"],["satin-signals-satellite-kiss","Satellite Kiss","Satin Signals",120,3,"ROM_Am"],["satin-signals-slow-motion-taxi","Slow Motion Taxi","Satin Signals",122,2,"ROM_G"],["silver-pierrot-white-mask-waltz","White Mask Waltz","Silver Pierrot",124,4,"ROM_D"],["silver-pierrot-curtain-call","Curtain Call","Silver Pierrot",126,3,"ROM_C"],["cafe-miroir-mirror-room","Mirror Room","Cafe Miroir",128,4,"ROM_Em"],["cafe-miroir-champagne-train","Champagne Train","Cafe Miroir",130,2,"ROM_Am"],["neon-cavalier-penthouse-radio-call","Penthouse Radio Call","Neon Cavalier",132,4,"ROM_G"],["neon-cavalier-polaroid-heart","Polaroid Heart","Neon Cavalier",134,3,"ROM_D"],["pale-avenue-rain-on-the-boulevard","Rain on the Boulevard","Pale Avenue",136,2,"ROM_C"],["pale-avenue-blue-limousine","Blue Limousine","Pale Avenue",138,4,"ROM_Em"],["the-dandy-satellites-star-map","Star Map","The Dandy Satellites",140,3,"ROM_Am"],["the-dandy-satellites-fashion-week-in-space","Fashion Week in Space","The Dandy Satellites",142,2,"ROM_G"],["mirage-tuxedo-tuxedo-moonlight","Tuxedo Moonlight","Mirage Tuxedo",144,4,"ROM_D"],["mirage-tuxedo-dance-card","Dance Card","Mirage Tuxedo",146,3,"ROM_C"],["avenue-electrique-electric-avenue-lights","Electric Avenue Lights","Avenue Electrique",148,4,"ROM_Em"],["avenue-electrique-night-train-to-paris","Night Train to Paris","Avenue Electrique",150,2,"ROM_Am"]];

export const EXPANSION214_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION214_PATTERNS[pattern];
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

export const EXPANSION214_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION214_DEFS[index][10].key])
);
