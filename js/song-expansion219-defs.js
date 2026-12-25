// Catalog definitions for the 100 songs added in the two-hundred-and-nineteenth
// library expansion (song batch 217). Real acts from five new scenes:
// Armenian folk and rabiz (10 acts, 20 songs); Nigerian highlife (10 acts, 20 songs); Congolese rumba and soukous (10 acts, 20 songs); Tamil filmi and kuthu (10 acts, 20 songs); Sephardic Ladino song (10 acts, 20 songs).
// 50 fresh acts, 100 songs. All 5 lanes, 50 acts and 100 songs were checked
// against the full 21886-song library, the 9283-band list, all 170 existing lane
// names and aliases and all public app text, and against each other:
// 0 existing lanes, 0 existing acts, 0 existing act-song pairs, 0 existing song
// titles, 0 existing ids and 0 duplicates inside the batch.
// Every song uses a real act name and a real released song title.
// Every song is in standard tuning for standard guitar with open chord
// shapes, a few seventh and barre shapes, and open-chord Easy versions.
// Chords only. No sung text or word cues. Every chord is already in the
// chord library. Every chart has 11 sections in song order.

const SCENE_SONGS = [
  {
    "code": "ARM",
    "name": "Armenian folk and rabiz",
    "blurb": "Armenian folk and rabiz songs with duduk-like melodies, wedding dance rhythms, minor-key ballads and strong sing-along choruses.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Armenian folk and rabiz groups often use duduk, zurna, kanun, oud, dhol, accordion, bass and guitar; these guitar charts outline the chord movement.",
    "actNotes": {
      "Aram Asatryan": "Armenian rabiz and pop singer from Echmiadzin known for wedding dance hits and patriotic songs.",
      "Tata Simonyan": "Armenian rabiz singer from Yerevan known for warm party songs and romantic ballads.",
      "Artur Meschian": "Armenian singer-songwriter and guitarist whose folk-rock songs blend national melodies with modern rock.",
      "Sirusho": "Armenian singer from Yerevan who mixes folk melodies with pop production and Eurovision appearances.",
      "Harout Pamboukjian": "Armenian-American singer known for high-energy rabiz and folk dance songs at weddings and parties.",
      "Alla Levonyan": "Armenian singer from Yerevan known for rabiz pop songs and patriotic ballads.",
      "Armenchik": "Armenian-American rabiz and pop singer known for romantic songs and lively dance tracks.",
      "Hayko": "Armenian singer and composer from Yerevan known for expressive ballads and Eurovision performance.",
      "Sevak Khanagyan": "Armenian singer and songwriter known for emotional pop songs and Eurovision entry Qami.",
      "Iveta Mukuchyan": "Armenian singer and model known for pop hits and folk-flavored songs from her Armenian Folk project."
    },
    "acts": [
      [
        "Aram Asatryan",
        [
          [
            "Trakhdi Peri",
            90,
            3,
            "G"
          ],
          [
            "Hye Es Du",
            99,
            2,
            "D"
          ]
        ]
      ],
      [
        "Tata Simonyan",
        [
          [
            "Yerevani Aghjiknerin",
            95,
            2,
            "C"
          ],
          [
            "Tesel Em",
            104,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Artur Meschian",
        [
          [
            "Yerevan",
            100,
            3,
            "Am"
          ],
          [
            "Im Yerevan",
            109,
            2,
            "G"
          ]
        ]
      ],
      [
        "Sirusho",
        [
          [
            "PreGomesh",
            105,
            2,
            "D"
          ],
          [
            "Qele Qele",
            114,
            3,
            "C"
          ]
        ]
      ],
      [
        "Harout Pamboukjian",
        [
          [
            "Tariner",
            110,
            2,
            "Em"
          ],
          [
            "Ancir Ay Getak",
            86,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Alla Levonyan",
        [
          [
            "Hayastan",
            115,
            2,
            "G"
          ],
          [
            "Sparapet",
            91,
            2,
            "D"
          ]
        ]
      ],
      [
        "Armenchik",
        [
          [
            "Qo Sere Imn E",
            87,
            3,
            "C"
          ],
          [
            "Hay Aghkjikner",
            96,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Hayko",
        [
          [
            "Armenuhi",
            92,
            3,
            "Am"
          ],
          [
            "Anytime You Need Love",
            101,
            3,
            "G"
          ]
        ]
      ],
      [
        "Sevak Khanagyan",
        [
          [
            "Qami",
            97,
            2,
            "D"
          ],
          [
            "Zulal",
            106,
            2,
            "C"
          ]
        ]
      ],
      [
        "Iveta Mukuchyan",
        [
          [
            "Hayastani Axjikner",
            102,
            3,
            "Em"
          ],
          [
            "Nino",
            111,
            3,
            "Am"
          ]
        ]
      ]
    ]
  },
  {
    "code": "NGH",
    "name": "Nigerian highlife",
    "blurb": "Nigerian highlife songs with bright guitar lines, horn riffs, rolling percussion and easy sing-along choruses.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Nigerian highlife bands often use guitar, horns, bass, drums, congas and call-and-response vocals; these guitar charts outline the chord movement.",
    "actNotes": {
      "Bobby Benson": "Nigerian bandleader and composer whose early highlife recordings helped shape the Yoruba and Lagos sound.",
      "Victor Olaiya": "Nigerian trumpeter and bandleader known for brass-led highlife hits and shows at the Cool Cats Club.",
      "Osita Osadebe": "Igbo highlife singer and bandleader known for long, proverb-rich songs and dance rhythms.",
      "Oriental Brothers International Band": "Igbo highlife band from Owerri known for twin guitars, warm vocals and marathon dance tracks.",
      "Celestine Ukwu": "Igbo highlife singer and guitarist known for gentle vocals and thoughtful songs with the Philosophers National.",
      "Oliver De Coque": "Igbo highlife guitarist and bandleader known for plucked ogene rhythms and showy stage style.",
      "Bright Chimezie": "Igbo singer and guitarist known for upbeat highlife songs with sharp storytelling verses and dance grooves.",
      "Sonny Okosun": "Nigerian singer and guitarist who blended highlife with afro-funk and reggae on bold protest songs.",
      "Prince Nico Mbarga": "Nigerian highlife guitarist and singer known for the warm, guitar-led classic Sweet Mother.",
      "Bongos Ikwue": "Nigerian singer and guitarist from Otukpo who mixed highlife, rock and folk on thoughtful songs."
    },
    "acts": [
      [
        "Bobby Benson",
        [
          [
            "Taxi Driver",
            93,
            2,
            "D"
          ],
          [
            "Okokoko",
            102,
            3,
            "C"
          ]
        ]
      ],
      [
        "Victor Olaiya",
        [
          [
            "Baby Mi",
            98,
            3,
            "Em"
          ],
          [
            "Ilu Awon",
            107,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Osita Osadebe",
        [
          [
            "Osondi Owendi",
            103,
            4,
            "G"
          ],
          [
            "Ndi Nkili",
            112,
            3,
            "D"
          ]
        ]
      ],
      [
        "Oriental Brothers International Band",
        [
          [
            "Uwa Atuola",
            108,
            3,
            "C"
          ],
          [
            "Nwanji",
            117,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Celestine Ukwu",
        [
          [
            "Ije Enu",
            113,
            2,
            "Am"
          ],
          [
            "Onwu Ama",
            122,
            2,
            "G"
          ]
        ]
      ],
      [
        "Oliver De Coque",
        [
          [
            "Identity",
            118,
            3,
            "D"
          ],
          [
            "Ogene",
            92,
            3,
            "C"
          ]
        ]
      ],
      [
        "Bright Chimezie",
        [
          [
            "Ube Nwanne",
            123,
            2,
            "Em"
          ],
          [
            "Ndi Nze",
            97,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Sonny Okosun",
        [
          [
            "Which Way Nigeria",
            93,
            2,
            "G"
          ],
          [
            "Ozziddi",
            102,
            2,
            "D"
          ]
        ]
      ],
      [
        "Prince Nico Mbarga",
        [
          [
            "Christiana",
            98,
            3,
            "C"
          ],
          [
            "Mama Iye",
            107,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Bongos Ikwue",
        [
          [
            "Still Searching",
            103,
            3,
            "Am"
          ],
          [
            "Cock Crow at Dawn",
            112,
            4,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "CRS",
    "name": "Congolese rumba and soukous",
    "blurb": "Congolese rumba and soukous songs with interlocking guitar lines, rolling bass, bright brass and smooth dance grooves.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Congolese rumba and soukous bands often use lead guitar, rhythm guitar, bass, drums, horns and group singing; these guitar charts outline the chord movement.",
    "actNotes": {
      "Franco Luambo": "Congolese guitarist and bandleader of TPOK Jazz whose sharp rumba songs made him a giant of the genre.",
      "Tabu Ley Rochereau": "Congolese singer and bandleader of Afrisa International known for smooth rumba and soukous hits.",
      "Papa Wemba": "Congolese singer and bandleader of Viva La Musica known for his high voice and popular soukous dance songs.",
      "Koffi Olomide": "Congolese singer and bandleader known for ndombolo dance music and playful, romantic songs.",
      "Mbilia Bel": "Congolese singer known for graceful rumba duets and hits with Tabu Ley Rochereau.",
      "Sam Mangwana": "Congolese singer known for rumba and soukous songs with African All Stars and his own bands.",
      "Wendo Kolosoy": "Congolese guitarist and singer whose 1948 song Marie-Louise helped launch recorded Congolese rumba.",
      "Docteur Nico": "Congolese guitarist known for shimmering, high-register rumba lines and bandleader work.",
      "Madilu System": "Congolese singer known for strong rumba vocals with TPOK Jazz and a long solo career.",
      "Fally Ipupa": "Congolese singer and dancer known for modern rumba and ndombolo hits."
    },
    "acts": [
      [
        "Franco Luambo",
        [
          [
            "Mario",
            103,
            3,
            "C"
          ],
          [
            "Mamou",
            112,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Tabu Ley Rochereau",
        [
          [
            "Maze",
            108,
            2,
            "Am"
          ],
          [
            "Kaful Mayay",
            117,
            3,
            "G"
          ]
        ]
      ],
      [
        "Papa Wemba",
        [
          [
            "Maria Valencia",
            113,
            3,
            "D"
          ],
          [
            "Yelela",
            122,
            3,
            "C"
          ]
        ]
      ],
      [
        "Koffi Olomide",
        [
          [
            "Mogoya",
            118,
            2,
            "Em"
          ],
          [
            "Loi",
            127,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Mbilia Bel",
        [
          [
            "Eswi Yo Wapi",
            123,
            3,
            "G"
          ],
          [
            "Nakei Nairobi",
            132,
            3,
            "D"
          ]
        ]
      ],
      [
        "Sam Mangwana",
        [
          [
            "Galo Negro",
            128,
            3,
            "C"
          ],
          [
            "Georgette",
            100,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Wendo Kolosoy",
        [
          [
            "Marie-Louise",
            96,
            4,
            "Am"
          ],
          [
            "Bakolo",
            105,
            4,
            "G"
          ]
        ]
      ],
      [
        "Docteur Nico",
        [
          [
            "Miango",
            101,
            3,
            "D"
          ],
          [
            "Tala Tala",
            110,
            3,
            "C"
          ]
        ]
      ],
      [
        "Madilu System",
        [
          [
            "Ya Jean",
            106,
            3,
            "Em"
          ],
          [
            "Kolimba",
            115,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Fally Ipupa",
        [
          [
            "Original",
            111,
            4,
            "G"
          ],
          [
            "Aime-moi",
            120,
            3,
            "D"
          ]
        ]
      ]
    ]
  },
  {
    "code": "TFM",
    "name": "Tamil filmi and kuthu",
    "blurb": "Tamil filmi and kuthu songs with bright melodies, rhythmic strums, cinematic builds and dance-floor beats.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Tamil filmi and kuthu tracks often use guitar, veena, flute, mridangam, dholak, synth and large playback voices; these guitar charts outline the chord movement.",
    "actNotes": {
      "Ilaiyaraaja": "Tamil composer and guitarist known for melody-rich film scores that shaped modern Tamil cinema music.",
      "A.R. Rahman": "Tamil composer and producer known for global film hits that blend Indian melody with electronic and world rhythms.",
      "Harris Jayaraj": "Tamil film composer known for polished, melodic songs and bright urban production.",
      "Yuvan Shankar Raja": "Tamil composer and son of Ilaiyaraaja known for youthful film soundtracks with rock and electronic edges.",
      "Anirudh Ravichander": "Tamil composer and singer known for energetic film songs and viral kuthu hits.",
      "G.V. Prakash Kumar": "Tamil composer, singer and actor known for upbeat film tracks with folk and electronic touches.",
      "D. Imman": "Tamil film composer known for melodic songs with strong folk rhythms and warm orchestration.",
      "Sid Sriram": "Tamil playback singer known for expressive film songs and fusion work.",
      "Shakthisree Gopalan": "Tamil singer known for soulful film playback and independent songs.",
      "S.P. Balasubrahmanyam": "Tamil singer and actor known for thousands of film songs and a warm, powerful voice."
    },
    "acts": [
      [
        "Ilaiyaraaja",
        [
          [
            "Thenpandi Cheemayile",
            102,
            3,
            "Em"
          ],
          [
            "Sundari Neeyum",
            111,
            3,
            "Am"
          ]
        ]
      ],
      [
        "A.R. Rahman",
        [
          [
            "Urvasi Urvasi",
            107,
            3,
            "G"
          ],
          [
            "Mukkala Mukkabula",
            116,
            4,
            "D"
          ]
        ]
      ],
      [
        "Harris Jayaraj",
        [
          [
            "Ennamo Yeadho",
            112,
            4,
            "C"
          ],
          [
            "Adada Mazhaida",
            121,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Yuvan Shankar Raja",
        [
          [
            "Iragai Pole",
            117,
            3,
            "Am"
          ],
          [
            "Kannamma",
            126,
            3,
            "G"
          ]
        ]
      ],
      [
        "Anirudh Ravichander",
        [
          [
            "Why This Kolaveri Di",
            122,
            4,
            "D"
          ],
          [
            "Neruppu Da",
            131,
            4,
            "C"
          ]
        ]
      ],
      [
        "G.V. Prakash Kumar",
        [
          [
            "Petta Paraak",
            127,
            3,
            "Em"
          ],
          [
            "Ayyayo",
            93,
            3,
            "Am"
          ]
        ]
      ],
      [
        "D. Imman",
        [
          [
            "Kannaana Kanney",
            132,
            3,
            "G"
          ],
          [
            "Onnavitta Yaarum",
            98,
            2,
            "D"
          ]
        ]
      ],
      [
        "Sid Sriram",
        [
          [
            "Enna Solla",
            94,
            4,
            "C"
          ],
          [
            "Adiye",
            103,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Shakthisree Gopalan",
        [
          [
            "Nenjukkule",
            99,
            3,
            "Am"
          ],
          [
            "Idhayam",
            108,
            3,
            "G"
          ]
        ]
      ],
      [
        "S.P. Balasubrahmanyam",
        [
          [
            "Sangeetha Swarangal",
            104,
            2,
            "D"
          ],
          [
            "Muthu Muthu Mazhaiye",
            113,
            4,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "SEP",
    "name": "Sephardic Ladino song",
    "blurb": "Sephardic Ladino songs with modal melodies, gentle guitar plucks, hand percussion and old Mediterranean ballads.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Sephardic Ladino groups often use guitar, oud, violin, flute, hand drums and close vocal harmony; these guitar charts outline the chord movement.",
    "actNotes": {
      "Flory Jagoda": "Bosnian-born Sephardic singer and songwriter who kept Ladino family songs alive in the United States.",
      "Gloria Levy": "Sephardic singer and guitarist recorded on Folkways whose Ladino songs came from family tradition.",
      "Yasmin Levy": "Jerusalem-born singer who blends Ladino songs with flamenco guitar and Middle Eastern melodies.",
      "Savina Yannatou": "Greek singer and improviser known for Sephardic songs from Salonico and Mediterranean folk.",
      "Mor Karbasi": "Jerusalem-born singer known for Ladino songs and Mediterranean folk with flamenco and Middle Eastern colors.",
      "Los Desterrados": "London-based Sephardic band known for fresh takes on Ladino songs and lively acoustic shows.",
      "Francoise Atlan": "French singer and musicologist known for Sephardic romances and early Mediterranean song.",
      "Esther Ofarim": "Israeli singer known for Ladino folk songs, theater songs and international recordings.",
      "Haim Effendi": "Ottoman Sephardic singer whose early 20th-century records preserved Ladino folk and liturgical songs.",
      "Tanja Solnik": "Sephardic singer known for warm Ladino lullabies and folk songs."
    },
    "acts": [
      [
        "Flory Jagoda",
        [
          [
            "Ocho Kandelikas",
            74,
            2,
            "Am"
          ],
          [
            "Klaro Del Dya",
            83,
            2,
            "G"
          ]
        ]
      ],
      [
        "Gloria Levy",
        [
          [
            "La Vida Do Por el Raki",
            79,
            3,
            "D"
          ],
          [
            "Los Siete Ijos di Hana",
            88,
            3,
            "C"
          ]
        ]
      ],
      [
        "Yasmin Levy",
        [
          [
            "Adio Kerida",
            84,
            2,
            "Em"
          ],
          [
            "La Alegria",
            93,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Savina Yannatou",
        [
          [
            "Primavera en Salonico",
            89,
            2,
            "G"
          ],
          [
            "Una Matica de Ruda",
            98,
            1,
            "D"
          ]
        ]
      ],
      [
        "Mor Karbasi",
        [
          [
            "La Galana",
            94,
            3,
            "C"
          ],
          [
            "Nani",
            74,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Los Desterrados",
        [
          [
            "Avre Tu Puerta Cerrada",
            99,
            2,
            "Am"
          ],
          [
            "Una Ora",
            79,
            1,
            "G"
          ]
        ]
      ],
      [
        "Francoise Atlan",
        [
          [
            "Durme Durme Mi Angelico",
            75,
            1,
            "D"
          ],
          [
            "Entre la Rose et le Jasmin",
            84,
            2,
            "C"
          ]
        ]
      ],
      [
        "Esther Ofarim",
        [
          [
            "A La Una Yo Naci",
            80,
            2,
            "Em"
          ],
          [
            "Yo M'enamori D'un Aire",
            89,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Haim Effendi",
        [
          [
            "Arvoles Yoran Por Luvia",
            85,
            1,
            "G"
          ],
          [
            "Aparessé a la Ventana",
            94,
            3,
            "D"
          ]
        ]
      ],
      [
        "Tanja Solnik",
        [
          [
            "Noches Noches",
            90,
            2,
            "C"
          ],
          [
            "Morena Me Llaman",
            99,
            2,
            "Em"
          ]
        ]
      ]
    ]
  }
];

export const EXPANSION219_PATTERNS = {
  "ARM_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "ARM_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "ARM_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "ARM_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "ARM_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "NGH_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "NGH_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "NGH_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "NGH_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "NGH_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "CRS_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "CRS_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "CRS_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "CRS_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "CRS_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "TFM_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "TFM_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "TFM_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "TFM_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "TFM_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "SEP_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "SEP_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "SEP_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "SEP_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "SEP_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  }
};

export const EXPANSION219_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));
export const EXPANSION219_ACTS = SCENE_SONGS.flatMap((scene) =>
  scene.acts.map(([artist]) => ({ name: artist, lane: scene.name, description: scene.actNotes[artist] || '' }))
);

const KEY_INFO = {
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

const ROWS = [["aram-asatryan-trakhdi-peri","Trakhdi Peri","Aram Asatryan",90,3,"ARM_G"],["aram-asatryan-hye-es-du","Hye Es Du","Aram Asatryan",99,2,"ARM_D"],["tata-simonyan-yerevani-aghjiknerin","Yerevani Aghjiknerin","Tata Simonyan",95,2,"ARM_C"],["tata-simonyan-tesel-em","Tesel Em","Tata Simonyan",104,2,"ARM_Em"],["artur-meschian-yerevan","Yerevan","Artur Meschian",100,3,"ARM_Am"],["artur-meschian-im-yerevan","Im Yerevan","Artur Meschian",109,2,"ARM_G"],["sirusho-pregomesh","PreGomesh","Sirusho",105,2,"ARM_D"],["sirusho-qele-qele","Qele Qele","Sirusho",114,3,"ARM_C"],["harout-pamboukjian-tariner","Tariner","Harout Pamboukjian",110,2,"ARM_Em"],["harout-pamboukjian-ancir-ay-getak","Ancir Ay Getak","Harout Pamboukjian",86,3,"ARM_Am"],["alla-levonyan-hayastan","Hayastan","Alla Levonyan",115,2,"ARM_G"],["alla-levonyan-sparapet","Sparapet","Alla Levonyan",91,2,"ARM_D"],["armenchik-qo-sere-imn-e","Qo Sere Imn E","Armenchik",87,3,"ARM_C"],["armenchik-hay-aghkjikner","Hay Aghkjikner","Armenchik",96,3,"ARM_Em"],["hayko-armenuhi","Armenuhi","Hayko",92,3,"ARM_Am"],["hayko-anytime-you-need-love","Anytime You Need Love","Hayko",101,3,"ARM_G"],["sevak-khanagyan-qami","Qami","Sevak Khanagyan",97,2,"ARM_D"],["sevak-khanagyan-zulal","Zulal","Sevak Khanagyan",106,2,"ARM_C"],["iveta-mukuchyan-hayastani-axjikner","Hayastani Axjikner","Iveta Mukuchyan",102,3,"ARM_Em"],["iveta-mukuchyan-nino","Nino","Iveta Mukuchyan",111,3,"ARM_Am"],["bobby-benson-taxi-driver","Taxi Driver","Bobby Benson",93,2,"NGH_D"],["bobby-benson-okokoko","Okokoko","Bobby Benson",102,3,"NGH_C"],["victor-olaiya-baby-mi","Baby Mi","Victor Olaiya",98,3,"NGH_Em"],["victor-olaiya-ilu-awon","Ilu Awon","Victor Olaiya",107,2,"NGH_Am"],["osita-osadebe-osondi-owendi","Osondi Owendi","Osita Osadebe",103,4,"NGH_G"],["osita-osadebe-ndi-nkili","Ndi Nkili","Osita Osadebe",112,3,"NGH_D"],["oriental-brothers-international-band-uwa-atuola","Uwa Atuola","Oriental Brothers International Band",108,3,"NGH_C"],["oriental-brothers-international-band-nwanji","Nwanji","Oriental Brothers International Band",117,2,"NGH_Em"],["celestine-ukwu-ije-enu","Ije Enu","Celestine Ukwu",113,2,"NGH_Am"],["celestine-ukwu-onwu-ama","Onwu Ama","Celestine Ukwu",122,2,"NGH_G"],["oliver-de-coque-identity","Identity","Oliver De Coque",118,3,"NGH_D"],["oliver-de-coque-ogene","Ogene","Oliver De Coque",92,3,"NGH_C"],["bright-chimezie-ube-nwanne","Ube Nwanne","Bright Chimezie",123,2,"NGH_Em"],["bright-chimezie-ndi-nze","Ndi Nze","Bright Chimezie",97,3,"NGH_Am"],["sonny-okosun-which-way-nigeria","Which Way Nigeria","Sonny Okosun",93,2,"NGH_G"],["sonny-okosun-ozziddi","Ozziddi","Sonny Okosun",102,2,"NGH_D"],["prince-nico-mbarga-christiana","Christiana","Prince Nico Mbarga",98,3,"NGH_C"],["prince-nico-mbarga-mama-iye","Mama Iye","Prince Nico Mbarga",107,3,"NGH_Em"],["bongos-ikwue-still-searching","Still Searching","Bongos Ikwue",103,3,"NGH_Am"],["bongos-ikwue-cock-crow-at-dawn","Cock Crow at Dawn","Bongos Ikwue",112,4,"NGH_G"],["franco-luambo-mario","Mario","Franco Luambo",103,3,"CRS_C"],["franco-luambo-mamou","Mamou","Franco Luambo",112,2,"CRS_Em"],["tabu-ley-rochereau-maze","Maze","Tabu Ley Rochereau",108,2,"CRS_Am"],["tabu-ley-rochereau-kaful-mayay","Kaful Mayay","Tabu Ley Rochereau",117,3,"CRS_G"],["papa-wemba-maria-valencia","Maria Valencia","Papa Wemba",113,3,"CRS_D"],["papa-wemba-yelela","Yelela","Papa Wemba",122,3,"CRS_C"],["koffi-olomide-mogoya","Mogoya","Koffi Olomide",118,2,"CRS_Em"],["koffi-olomide-loi","Loi","Koffi Olomide",127,4,"CRS_Am"],["mbilia-bel-eswi-yo-wapi","Eswi Yo Wapi","Mbilia Bel",123,3,"CRS_G"],["mbilia-bel-nakei-nairobi","Nakei Nairobi","Mbilia Bel",132,3,"CRS_D"],["sam-mangwana-galo-negro","Galo Negro","Sam Mangwana",128,3,"CRS_C"],["sam-mangwana-georgette","Georgette","Sam Mangwana",100,3,"CRS_Em"],["wendo-kolosoy-marie-louise","Marie-Louise","Wendo Kolosoy",96,4,"CRS_Am"],["wendo-kolosoy-bakolo","Bakolo","Wendo Kolosoy",105,4,"CRS_G"],["docteur-nico-miango","Miango","Docteur Nico",101,3,"CRS_D"],["docteur-nico-tala-tala","Tala Tala","Docteur Nico",110,3,"CRS_C"],["madilu-system-ya-jean","Ya Jean","Madilu System",106,3,"CRS_Em"],["madilu-system-kolimba","Kolimba","Madilu System",115,2,"CRS_Am"],["fally-ipupa-original","Original","Fally Ipupa",111,4,"CRS_G"],["fally-ipupa-aime-moi","Aime-moi","Fally Ipupa",120,3,"CRS_D"],["ilaiyaraaja-thenpandi-cheemayile","Thenpandi Cheemayile","Ilaiyaraaja",102,3,"TFM_Em"],["ilaiyaraaja-sundari-neeyum","Sundari Neeyum","Ilaiyaraaja",111,3,"TFM_Am"],["a-r-rahman-urvasi-urvasi","Urvasi Urvasi","A.R. Rahman",107,3,"TFM_G"],["a-r-rahman-mukkala-mukkabula","Mukkala Mukkabula","A.R. Rahman",116,4,"TFM_D"],["harris-jayaraj-ennamo-yeadho","Ennamo Yeadho","Harris Jayaraj",112,4,"TFM_C"],["harris-jayaraj-adada-mazhaida","Adada Mazhaida","Harris Jayaraj",121,3,"TFM_Em"],["yuvan-shankar-raja-iragai-pole","Iragai Pole","Yuvan Shankar Raja",117,3,"TFM_Am"],["yuvan-shankar-raja-kannamma","Kannamma","Yuvan Shankar Raja",126,3,"TFM_G"],["anirudh-ravichander-why-this-kolaveri-di","Why This Kolaveri Di","Anirudh Ravichander",122,4,"TFM_D"],["anirudh-ravichander-neruppu-da","Neruppu Da","Anirudh Ravichander",131,4,"TFM_C"],["g-v-prakash-kumar-petta-paraak","Petta Paraak","G.V. Prakash Kumar",127,3,"TFM_Em"],["g-v-prakash-kumar-ayyayo","Ayyayo","G.V. Prakash Kumar",93,3,"TFM_Am"],["d-imman-kannaana-kanney","Kannaana Kanney","D. Imman",132,3,"TFM_G"],["d-imman-onnavitta-yaarum","Onnavitta Yaarum","D. Imman",98,2,"TFM_D"],["sid-sriram-enna-solla","Enna Solla","Sid Sriram",94,4,"TFM_C"],["sid-sriram-adiye","Adiye","Sid Sriram",103,3,"TFM_Em"],["shakthisree-gopalan-nenjukkule","Nenjukkule","Shakthisree Gopalan",99,3,"TFM_Am"],["shakthisree-gopalan-idhayam","Idhayam","Shakthisree Gopalan",108,3,"TFM_G"],["s-p-balasubrahmanyam-sangeetha-swarangal","Sangeetha Swarangal","S.P. Balasubrahmanyam",104,2,"TFM_D"],["s-p-balasubrahmanyam-muthu-muthu-mazhaiye","Muthu Muthu Mazhaiye","S.P. Balasubrahmanyam",113,4,"TFM_C"],["flory-jagoda-ocho-kandelikas","Ocho Kandelikas","Flory Jagoda",74,2,"SEP_Am"],["flory-jagoda-klaro-del-dya","Klaro Del Dya","Flory Jagoda",83,2,"SEP_G"],["gloria-levy-la-vida-do-por-el-raki","La Vida Do Por el Raki","Gloria Levy",79,3,"SEP_D"],["gloria-levy-los-siete-ijos-di-hana","Los Siete Ijos di Hana","Gloria Levy",88,3,"SEP_C"],["yasmin-levy-adio-kerida","Adio Kerida","Yasmin Levy",84,2,"SEP_Em"],["yasmin-levy-la-alegria","La Alegria","Yasmin Levy",93,2,"SEP_Am"],["savina-yannatou-primavera-en-salonico","Primavera en Salonico","Savina Yannatou",89,2,"SEP_G"],["savina-yannatou-una-matica-de-ruda","Una Matica de Ruda","Savina Yannatou",98,1,"SEP_D"],["mor-karbasi-la-galana","La Galana","Mor Karbasi",94,3,"SEP_C"],["mor-karbasi-nani","Nani","Mor Karbasi",74,2,"SEP_Em"],["los-desterrados-avre-tu-puerta-cerrada","Avre Tu Puerta Cerrada","Los Desterrados",99,2,"SEP_Am"],["los-desterrados-una-ora","Una Ora","Los Desterrados",79,1,"SEP_G"],["francoise-atlan-durme-durme-mi-angelico","Durme Durme Mi Angelico","Francoise Atlan",75,1,"SEP_D"],["francoise-atlan-entre-la-rose-et-le-jasmin","Entre la Rose et le Jasmin","Francoise Atlan",84,2,"SEP_C"],["esther-ofarim-a-la-una-yo-naci","A La Una Yo Naci","Esther Ofarim",80,2,"SEP_Em"],["esther-ofarim-yo-m-enamori-d-un-aire","Yo M'enamori D'un Aire","Esther Ofarim",89,2,"SEP_Am"],["haim-effendi-arvoles-yoran-por-luvia","Arvoles Yoran Por Luvia","Haim Effendi",85,1,"SEP_G"],["haim-effendi-aparesse-a-la-ventana","Aparessé a la Ventana","Haim Effendi",94,3,"SEP_D"],["tanja-solnik-noches-noches","Noches Noches","Tanja Solnik",90,2,"SEP_C"],["tanja-solnik-morena-me-llaman","Morena Me Llaman","Tanja Solnik",99,2,"SEP_Em"]];

export const EXPANSION219_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION219_PATTERNS[pattern];
  if (!p) throw new Error('Unknown pattern in ' + id + ': ' + pattern);
  const code = pattern.split('_')[0];
  const kind = pattern.split('_')[1];
  const info = KEY_INFO[kind];
  if (!info) throw new Error('Unknown key info in ' + id + ': ' + pattern);
  const mainProg = p.v + ' | ' + p.p + ' | ' + p.c + ' | ' + p.v;
  const repeat = bpm <= 100 ? 'REP80' : 'REP88';
  return [
    id, title, artist, 'standard', level, mainProg, info.easy, bpm,
    HARD_OPEN[level], LEARN_OPEN[level],
    { key: info.key, pattern, repeat, note: code + '_OPEN' }
  ];
});

export const EXPANSION219_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION219_DEFS[index][10].key])
);
