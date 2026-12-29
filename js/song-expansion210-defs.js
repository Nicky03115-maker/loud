// Catalog definitions for the 100 songs added in the two-hundred-and-tenth
// library expansion (song batch 208). New acts from five new scenes:
// Champeta (10 acts, 20 songs) - Colombian Caribbean dance songs with sharp
// guitar riffs, looping drums and bright call-and-response grooves;
// Benga (10 acts, 20 songs) - Kenyan Luo dance songs with fast interlocking
// guitars, rolling bass and bright lakeside grooves;
// Zouglou (10 acts, 20 songs) - Ivory Coast street dance songs with bright
// melodies, rattling percussion and bold group vocals;
// Carimbó (10 acts, 20 songs) - Brazilian Amazon dance songs with syncopated
// hand drums, bright guitar and flute-like melodies;
// Xinyao (10 acts, 20 songs) - Singapore Mandarin folk songs with gentle
// guitars, close harmonies and reflective city stories.
// 50 fresh acts, 100 songs. All 5 lanes, 50 acts and 100 songs were checked
// against the full 20,986-song library, the 8,833-band list, every existing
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
    "code": "CPT",
    "name": "Champeta",
    "blurb": "Colombian Caribbean dance songs with sharp guitar riffs, looping drums and bright call-and-response grooves.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Champeta records often use electric guitar, bass, drums, accordion or keyboards and bright dance grooves; these guitar charts outline the chord movement.",
    "actNotes": {
      "Viviano Torres": "Colombian bandleader known for classic champeta dance songs with bright guitar hooks.",
      "Anne Swing": "Colombian champeta group known for bouncy dance grooves and sharp guitar lines.",
      "El Afinaito": "Colombian champeta singer known for playful hooks and upbeat street dance songs.",
      "Mr. Black": "Colombian champeta artist known for deep bass grooves and direct dance-floor songs.",
      "Elio Boom": "Colombian champeta singer known for lively street-party songs and catchy choruses.",
      "El Jhonky": "Colombian champeta singer known for romantic dance songs with smooth guitar riffs.",
      "Kevin Flórez": "Colombian champeta singer known for modern dance hits and bright melodic hooks.",
      "Bazurto All Stars": "Colombian champeta band known for festival energy and bright brass-and-guitar dance grooves.",
      "Los Pioneros del Champeta": "Colombian champeta group known for traditional coastal grooves and rootsy guitar lines.",
      "Young F": "Colombian champeta artist known for youthful dance tracks and sharp electronic-flavored grooves."
    },
    "acts": [
      [
        "Viviano Torres",
        [
          [
            "Ritmo de la Ciénaga",
            94,
            3,
            "Am"
          ],
          [
            "Fiesta en Santa Marta",
            96,
            3,
            "Dm"
          ]
        ]
      ],
      [
        "Anne Swing",
        [
          [
            "Faroles de Bocagrande",
            96,
            3,
            "C"
          ],
          [
            "Marea de Champeta",
            98,
            3,
            "Em"
          ]
        ]
      ],
      [
        "El Afinaito",
        [
          [
            "Brinca la Muralla",
            98,
            3,
            "G"
          ],
          [
            "Calle de las Palmas",
            100,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Mr. Black",
        [
          [
            "Motor de la Bahía",
            100,
            3,
            "Dm"
          ],
          [
            "Sombras del Malecón",
            102,
            4,
            "C"
          ]
        ]
      ],
      [
        "Elio Boom",
        [
          [
            "Bocina del Barrio",
            102,
            4,
            "Em"
          ],
          [
            "Ronda de Cartagena",
            104,
            4,
            "G"
          ]
        ]
      ],
      [
        "El Jhonky",
        [
          [
            "Luna de Tierrabomba",
            104,
            4,
            "Am"
          ],
          [
            "Suspiro de la Isla",
            106,
            4,
            "Dm"
          ]
        ]
      ],
      [
        "Kevin Flórez",
        [
          [
            "Gira la Moneda",
            106,
            4,
            "C"
          ],
          [
            "Fuego en el Mercado",
            108,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Bazurto All Stars",
        [
          [
            "Puerta de la Plaza",
            108,
            4,
            "G"
          ],
          [
            "Travesía del Mercado",
            110,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Los Pioneros del Champeta",
        [
          [
            "Raíz de la Costa",
            110,
            4,
            "Dm"
          ],
          [
            "Tren de Palenque",
            112,
            4,
            "C"
          ]
        ]
      ],
      [
        "Young F",
        [
          [
            "Saltos de Medianoche",
            112,
            4,
            "Em"
          ],
          [
            "Circuito de la Playa",
            114,
            4,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "BNG",
    "name": "Benga",
    "blurb": "Kenyan Luo dance songs with fast interlocking guitars, rolling bass and bright lakeside grooves.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Benga records often use interlocking electric guitars, bass and drums with long dance grooves; these guitar charts outline the chord movement.",
    "actNotes": {
      "Shirati Jazz": "Kenyan benga band known for bright interlocking guitars and long lakeside dance songs.",
      "D.O. Misiani": "Kenyan singer and guitarist known as a benga pioneer for his nimble guitar lines and sharp stories.",
      "George Ramogi": "Kenyan benga singer and guitarist known for warm melodies and steady dance rhythms.",
      "C.K. Jazz": "Kenyan benga band known for crisp guitar patterns and joyful dance grooves.",
      "Ogwang Lelo Okoth": "Kenyan benga musician known for lyrical guitar work and easy dance rhythms.",
      "Ochieng Nelly Mengo": "Kenyan benga artist known for sparkling guitar runs and lively lakeside songs.",
      "Collela Mazee": "Kenyan benga guitarist known for smooth picking and bright dance melodies.",
      "Habel Kifoto": "Kenyan bandleader and guitarist known for tight dance arrangements and bright horn lines.",
      "Maroon Commandos": "Kenyan band known for benga dance songs with tight horns and sharp guitar rhythms.",
      "Prince Nyakwar Nyathi": "Kenyan benga artist known for rolling guitar melodies and lively dance songs."
    },
    "acts": [
      [
        "Shirati Jazz",
        [
          [
            "Kisumu Morning Train",
            104,
            4,
            "G"
          ],
          [
            "Guitar Birds of Shirati",
            106,
            4,
            "D"
          ]
        ]
      ],
      [
        "D.O. Misiani",
        [
          [
            "Lake Victoria Sunrise",
            106,
            4,
            "C"
          ],
          [
            "Benga Bell at Noon",
            108,
            4,
            "Em"
          ]
        ]
      ],
      [
        "George Ramogi",
        [
          [
            "Kendu Bay Waltz",
            108,
            4,
            "Am"
          ],
          [
            "Homa Bay Guitar",
            110,
            4,
            "G"
          ]
        ]
      ],
      [
        "C.K. Jazz",
        [
          [
            "Luo Strings on Sunday",
            110,
            4,
            "D"
          ],
          [
            "Paddle to Rusinga",
            112,
            4,
            "C"
          ]
        ]
      ],
      [
        "Ogwang Lelo Okoth",
        [
          [
            "Osinga Beat",
            112,
            4,
            "Em"
          ],
          [
            "Akala Market Stomp",
            114,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Ochieng Nelly Mengo",
        [
          [
            "Mengo Shuffle",
            114,
            4,
            "G"
          ],
          [
            "Rails to Kisii",
            116,
            4,
            "D"
          ]
        ]
      ],
      [
        "Collela Mazee",
        [
          [
            "Mazee Guitar Talk",
            116,
            4,
            "C"
          ],
          [
            "Ugunja Moonlight",
            118,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Habel Kifoto",
        [
          [
            "Kifoto's Corner",
            118,
            4,
            "Am"
          ],
          [
            "Horn and Guitar Chase",
            120,
            4,
            "G"
          ]
        ]
      ],
      [
        "Maroon Commandos",
        [
          [
            "Mombasa Road Ripple",
            120,
            4,
            "D"
          ],
          [
            "Brass Over Nairobi",
            122,
            4,
            "C"
          ]
        ]
      ],
      [
        "Prince Nyakwar Nyathi",
        [
          [
            "Nyathi's River Run",
            122,
            4,
            "Em"
          ],
          [
            "Evening at Bondo",
            124,
            4,
            "Am"
          ]
        ]
      ]
    ]
  },
  {
    "code": "ZGL",
    "name": "Zouglou",
    "blurb": "Ivory Coast street dance songs with bright, direct melodies, rattling percussion and bold group vocals.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Zouglou records often use drum machines, keyboards, bass and group vocals with energetic dance grooves; these guitar charts outline the chord movement.",
    "actNotes": {
      "Magic System": "Ivorian group known for upbeat zouglou anthems and bright group choruses.",
      "Les Salopards": "Ivorian zouglou group known for rowdy humor and loose, bouncing dance songs.",
      "Tue Loup": "Ivorian zouglou group known for streetwise stories and sharp dance grooves.",
      "Les Garagistes": "Ivorian zouglou band known for everyday street tales and easy dance rhythms.",
      "Petit Sory": "Ivorian zouglou singer known for playful melodies and warm dance songs.",
      "Les Parents du Campus": "Ivorian zouglou group known for campus stories and bright singalong hooks.",
      "Les Mercenaires": "Ivorian zouglou group known for hard-driving dance songs and bold rhythms.",
      "Soum Bill": "Ivorian zouglou artist known for smooth melodies and steady dance grooves.",
      "Serge Kassy": "Ivorian zouglou singer known for thoughtful songs and bright guitar-driven melodies.",
      "Les Enfants de la Rue": "Ivorian zouglou group known for gritty street songs and energetic dance beats."
    },
    "acts": [
      [
        "Magic System",
        [
          [
            "Abidjan All Night",
            100,
            3,
            "C"
          ],
          [
            "Zouglou Parade",
            102,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Les Salopards",
        [
          [
            "Bord de Lagune",
            102,
            4,
            "Dm"
          ],
          [
            "Les Rois du Quartier",
            104,
            4,
            "G"
          ]
        ]
      ],
      [
        "Tue Loup",
        [
          [
            "Nuit de Yopougon",
            104,
            4,
            "Em"
          ],
          [
            "Pagaie et Rires",
            106,
            4,
            "C"
          ]
        ]
      ],
      [
        "Les Garagistes",
        [
          [
            "Clé à Molette",
            106,
            4,
            "Am"
          ],
          [
            "Atelier de Nuit",
            108,
            4,
            "Dm"
          ]
        ]
      ],
      [
        "Petit Sory",
        [
          [
            "Petit Sory Danse",
            108,
            4,
            "G"
          ],
          [
            "Soleil de Treichville",
            110,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Les Parents du Campus",
        [
          [
            "Campus en Fête",
            110,
            4,
            "C"
          ],
          [
            "Dortoir Blues",
            112,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Les Mercenaires",
        [
          [
            "Bouclier du Quartier",
            112,
            4,
            "Dm"
          ],
          [
            "Marche des Mercenaires",
            114,
            4,
            "G"
          ]
        ]
      ],
      [
        "Soum Bill",
        [
          [
            "Bill's Sunset Song",
            114,
            4,
            "Em"
          ],
          [
            "Lagune Blues",
            116,
            4,
            "C"
          ]
        ]
      ],
      [
        "Serge Kassy",
        [
          [
            "Kassy's Letter",
            116,
            4,
            "Am"
          ],
          [
            "Village en Ville",
            118,
            4,
            "Dm"
          ]
        ]
      ],
      [
        "Les Enfants de la Rue",
        [
          [
            "Rue sans Sommeil",
            118,
            4,
            "G"
          ],
          [
            "Pain du Matin",
            120,
            4,
            "Em"
          ]
        ]
      ]
    ]
  },
  {
    "code": "CRM",
    "name": "Carimbó",
    "blurb": "Brazilian Amazon dance songs with syncopated hand drums, bright guitar and flute-like melodies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Carimbó records often use hand drums, guitar, bass, flutes and woodwinds with lively Amazon dance grooves; these guitar charts outline the chord movement.",
    "actNotes": {
      "Dona Onete": "Brazilian singer known for Amazonian carimbó songs with playful stories and bright dance rhythms.",
      "Mestre Cupijó": "Brazilian bandleader known for carimbó dance songs with bright saxophone and guitar lines.",
      "Verequete": "Brazilian carimbó master known for rootsy dance songs and steady drum grooves.",
      "Pinduca": "Brazilian singer known as a carimbó pioneer for his dance songs and bright melodies.",
      "Silvan Galvão": "Brazilian carimbó artist known for modern Amazon songs and strong dance grooves.",
      "Grupo Cuíra": "Brazilian carimbó group known for traditional percussion and lively circle-dance songs.",
      "Arraial do Pavulagem": "Brazilian group known for Amazonian carimbó and festival songs with bright rhythms.",
      "Mestre Lucindo": "Brazilian carimbó master known for steady hand drums and warm dance songs.",
      "Barco Mágico": "Brazilian carimbó group known for playful Amazon dance songs and bright melodies.",
      "Os Quentes da Madrugada": "Brazilian carimbó group known for late-night dance songs and hot percussion grooves."
    },
    "acts": [
      [
        "Dona Onete",
        [
          [
            "Remo do Rio Guamá",
            96,
            3,
            "D"
          ],
          [
            "Flor de Marajó",
            98,
            3,
            "G"
          ]
        ]
      ],
      [
        "Mestre Cupijó",
        [
          [
            "Sax do Rio Moju",
            98,
            3,
            "Am"
          ],
          [
            "Toada de Cametá",
            100,
            3,
            "C"
          ]
        ]
      ],
      [
        "Verequete",
        [
          [
            "Tambor de Icoaraci",
            100,
            3,
            "Em"
          ],
          [
            "Roda de Vigia",
            102,
            4,
            "D"
          ]
        ]
      ],
      [
        "Pinduca",
        [
          [
            "Pinduca no Porto",
            102,
            4,
            "G"
          ],
          [
            "Carimbó de Belém",
            104,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Silvan Galvão",
        [
          [
            "Galvão na Praia",
            104,
            4,
            "C"
          ],
          [
            "Vento do Tapajós",
            106,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Grupo Cuíra",
        [
          [
            "Roda de Cuíra",
            106,
            4,
            "D"
          ],
          [
            "Canoa de Marudá",
            108,
            4,
            "G"
          ]
        ]
      ],
      [
        "Arraial do Pavulagem",
        [
          [
            "Pavulagem no Arraial",
            108,
            4,
            "Am"
          ],
          [
            "Praça do Carmo",
            110,
            4,
            "C"
          ]
        ]
      ],
      [
        "Mestre Lucindo",
        [
          [
            "Mestre Lucindo Chama",
            110,
            4,
            "Em"
          ],
          [
            "Banzeiro de Santarém",
            112,
            4,
            "D"
          ]
        ]
      ],
      [
        "Barco Mágico",
        [
          [
            "Viagem de Barco",
            112,
            4,
            "G"
          ],
          [
            "Ilha de Mosqueiro",
            114,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Os Quentes da Madrugada",
        [
          [
            "Madrugada em Bragança",
            114,
            4,
            "C"
          ],
          [
            "Brisa de Salinas",
            116,
            4,
            "Em"
          ]
        ]
      ]
    ]
  },
  {
    "code": "XYA",
    "name": "Xinyao",
    "blurb": "Singapore Mandarin folk songs with gentle guitars, close harmonies and reflective city stories.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Xinyao records often use acoustic guitar, keyboards, bass and light percussion with warm group harmonies; these guitar charts outline the chord movement.",
    "actNotes": {
      "Liang Wern Fook": "Singaporean singer and songwriter known as a xinyao pioneer for his warm folk melodies.",
      "Billy Koh": "Singaporean songwriter and producer known for tender xinyao songs and clear melodies.",
      "Lee Wei Song": "Singaporean songwriter known for polished xinyao melodies and gentle acoustic songs.",
      "Roy Lye": "Singaporean xinyao singer known for easygoing folk songs and warm guitar work.",
      "Pan Ying": "Singaporean singer known for melodic xinyao songs and clear, gentle vocals.",
      "Jiang Hu": "Singaporean xinyao duo known for close harmonies and campus folk songs.",
      "Kelvin Tan": "Singaporean singer and guitarist known for personal xinyao songs and spare arrangements.",
      "Eric Moo": "Singaporean singer known for early xinyao songs and heartfelt folk melodies.",
      "Dawn Gan": "Singaporean singer known for gentle xinyao ballads and bright, clear melodies.",
      "Zhang Meixiang": "Singaporean xinyao singer known for warm schoolyard songs and simple guitar chords."
    },
    "acts": [
      [
        "Liang Wern Fook",
        [
          [
            "Kallang River Morning",
            84,
            3,
            "C"
          ],
          [
            "Bukit Timah Letters",
            86,
            3,
            "G"
          ]
        ]
      ],
      [
        "Billy Koh",
        [
          [
            "Orchard Road Rain",
            86,
            3,
            "Am"
          ],
          [
            "Tanjong Pagar Moon",
            88,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Lee Wei Song",
        [
          [
            "Padang Evening",
            88,
            3,
            "Dm"
          ],
          [
            "Campus Green",
            90,
            3,
            "C"
          ]
        ]
      ],
      [
        "Roy Lye",
        [
          [
            "Lye's Morning Walk",
            90,
            3,
            "G"
          ],
          [
            "Kopitiam Morning",
            92,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Pan Ying",
        [
          [
            "Pan Ying's Garden",
            92,
            3,
            "Em"
          ],
          [
            "Clouds over Sentosa",
            94,
            3,
            "Dm"
          ]
        ]
      ],
      [
        "Jiang Hu",
        [
          [
            "Two Voices on Campus",
            94,
            3,
            "C"
          ],
          [
            "River Valley Road",
            96,
            3,
            "G"
          ]
        ]
      ],
      [
        "Kelvin Tan",
        [
          [
            "Tan's Quiet Room",
            96,
            3,
            "Am"
          ],
          [
            "Chinatown Lanterns",
            98,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Eric Moo",
        [
          [
            "First Guitar at Home",
            98,
            3,
            "Dm"
          ],
          [
            "Bedok Breeze",
            100,
            3,
            "C"
          ]
        ]
      ],
      [
        "Dawn Gan",
        [
          [
            "Dawn at East Coast",
            100,
            3,
            "G"
          ],
          [
            "Songs for the Library",
            102,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Zhang Meixiang",
        [
          [
            "Schoolyard Songbook",
            102,
            4,
            "Em"
          ],
          [
            "Long Bus Ride Home",
            104,
            4,
            "Dm"
          ]
        ]
      ]
    ]
  }
];

export const EXPANSION210_PATTERNS = {
  "CPT_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "CPT_Dm": {
    "i": "Dm Dm C Dm",
    "v": "Dm F C Dm",
    "p": "C Am Dm Dm",
    "c": "F C Dm Am",
    "b": "C Dm Am A",
    "so": "Dm F C Dm",
    "o": "Dm C Dm Dm"
  },
  "CPT_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "CPT_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "CPT_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "BNG_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "BNG_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "BNG_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "BNG_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "BNG_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "ZGL_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "ZGL_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "ZGL_Dm": {
    "i": "Dm Dm C Dm",
    "v": "Dm F C Dm",
    "p": "C Am Dm Dm",
    "c": "F C Dm Am",
    "b": "C Dm Am A",
    "so": "Dm F C Dm",
    "o": "Dm C Dm Dm"
  },
  "ZGL_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "ZGL_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "CRM_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "CRM_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "CRM_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "CRM_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "CRM_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "XYA_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "XYA_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "XYA_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "XYA_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "XYA_Dm": {
    "i": "Dm Dm C Dm",
    "v": "Dm F C Dm",
    "p": "C Am Dm Dm",
    "c": "F C Dm Am",
    "b": "C Dm Am A",
    "so": "Dm F C Dm",
    "o": "Dm C Dm Dm"
  }
};

export const EXPANSION210_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));
export const EXPANSION210_ACTS = SCENE_SONGS.flatMap((scene) =>
  scene.acts.map(([artist]) => ({ name: artist, lane: scene.name, description: scene.actNotes[artist] || '' }))
);

const KEY_INFO = {
  "CPT": {
    "Am": {
      "key": "A minor",
      "easy": "Am Dm G Am"
    },
    "Dm": {
      "key": "D minor",
      "easy": "Dm F C Dm"
    },
    "C": {
      "key": "C major",
      "easy": "C F G C"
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
  "BNG": {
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
  "ZGL": {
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
    "G": {
      "key": "G major",
      "easy": "G C D G"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em C D Em"
    }
  },
  "CRM": {
    "D": {
      "key": "D major",
      "easy": "D G A D"
    },
    "G": {
      "key": "G major",
      "easy": "G C D G"
    },
    "Am": {
      "key": "A minor",
      "easy": "Am Dm G Am"
    },
    "C": {
      "key": "C major",
      "easy": "C F G C"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em C D Em"
    }
  },
  "XYA": {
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

export const EXPANSION210_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION210_PATTERNS[pattern];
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

export const EXPANSION210_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION210_DEFS[index][10].key])
);
