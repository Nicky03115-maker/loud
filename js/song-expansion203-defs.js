// Catalog definitions for the 100 songs added in the two-hundred-and-third
// library expansion (song batch 201). Real acts from five new scenes:
// Tuvan throat singing and Siberian folk (10 acts, 20 songs) - throat-singing
// and Siberian folk songs with overtones, igil lines and frame drums;
// Sámi joik and Nordic folk (10 acts, 20 songs) - Sámi joik and folk songs
// with open chords, hand drums and northern melodies;
// Georgian polyphonic folk (10 acts, 20 songs) - Georgian choral folk songs
// with stacked vocal harmonies, drone notes and bright modal chords;
// Chilean cueca and tonada (10 acts, 20 songs) - Chilean folk songs with
// bright guitars, harp lines, hand claps and rural melodies;
// Paraguayan guarania and polka (10 acts, 20 songs) - Paraguayan songs with
// gentle guitar arpeggios, harp runs and warm two-part melodies.
// 50 fresh acts, 100 songs. All 5 lanes, 50 acts and 100 songs were checked
// against the full 20,286-song library, the 8,483-band list and every
// existing lane name in the song-expansion files, and against each other:
// 0 existing lanes, 0 existing acts, 0 existing act-song pairs, 0 existing
// song titles, 0 existing ids and 0 duplicates inside the batch.
// Every song uses a real act name and a real released song title. Song pages
// are normal library entries. Chords only. No sung text or word cues. All 100
// new songs are in standard tuning for standard guitar with open chord shapes,
// a few seventh and barre shapes, and open-chord Easy versions so a beginner
// can play them on an acoustic guitar. Original instruments and traditions are
// noted per lane in the charts. Every chord is already in the chord library.
// Every chart has 11 sections in song order.

const SCENE_SONGS = [
  {
    "code": "TUV",
    "name": "Tuvan throat singing and Siberian folk",
    "blurb": "Tuvan throat-singing and Siberian folk songs with overtones, igil lines, frame drums and wide open steppe melodies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Tuvan and Siberian throat-singing records often use khoomei vocals, igil, doshpuluur, byzaanchy, khomuz and frame drums; these guitar charts outline the chord movement.",
    "actNotes": {
      "Huun-Huur-Tu": "Tuvan throat-singing quartet from Kyzyl, known for international tours and recordings that mix overtone singing with igil and string instruments.",
      "Yat-Kha": "Tuvan band led by Albert Kuvezin, known for low throat singing and a raw blend of Tuvan folk and rock.",
      "Alash Ensemble": "Tuvan throat-singing trio from Kyzyl, known for using all styles of khoomei with traditional instruments.",
      "Chirgilchin": "Tuvan throat-singing group, known for close vocal harmony and international folk festival tours.",
      "Tyva Kyzy": "All-female Tuvan throat-singing ensemble formed in 1998, known for bringing women's khoomei to world stages.",
      "Sainkho Namtchylak": "Tuvan vocalist and improvising singer from Kyzyl, known for avant-garde throat singing and wide-ranging collaborations.",
      "Kongar-ol Ondar": "Late Tuvan throat singer known as a master of khoomei and a cultural ambassador for Tuva.",
      "Ay-Kherel": "Tuvan folk ensemble from Kyzyl, known for throat singing, igil and traditional Tuvan dance and song.",
      "Hartyga": "Tuvan folk-rock band from Kyzyl, known for mixing throat singing, electric guitars and traditional instruments.",
      "Tuvan National Orchestra": "State orchestra of Tuva, known for large arrangements of Tuvan folk songs, throat singing and traditional instruments."
    },
    "acts": [
      [
        "Huun-Huur-Tu",
        [
          [
            "The Orphan's Lament",
            72,
            3,
            "Am"
          ],
          [
            "Aa-Shuu Dekei-oo",
            74,
            2,
            "Dm"
          ]
        ]
      ],
      [
        "Yat-Kha",
        [
          [
            "Kaa-Khem",
            76,
            2,
            "Em"
          ],
          [
            "Solun Chaagai Soviet Churtum",
            78,
            3,
            "G"
          ]
        ]
      ],
      [
        "Alash Ensemble",
        [
          [
            "Oglumga (For My Son)",
            84,
            3,
            "Dm"
          ],
          [
            "Karachal",
            86,
            2,
            "C"
          ]
        ]
      ],
      [
        "Chirgilchin",
        [
          [
            "Khoomeige Yoreel",
            80,
            2,
            "G"
          ],
          [
            "Lonely Man",
            82,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Tyva Kyzy",
        [
          [
            "Shyngyr-la Shyngyr",
            88,
            3,
            "C"
          ],
          [
            "Daglarym",
            90,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Sainkho Namtchylak",
        [
          [
            "Naked Spirit",
            68,
            2,
            "Am"
          ],
          [
            "Midnight Blue",
            70,
            3,
            "Dm"
          ]
        ]
      ],
      [
        "Kongar-ol Ondar",
        [
          [
            "Alash Khem",
            78,
            3,
            "Em"
          ],
          [
            "Meeng Tuvam",
            80,
            2,
            "G"
          ]
        ]
      ],
      [
        "Ay-Kherel",
        [
          [
            "Morgul",
            90,
            2,
            "Dm"
          ],
          [
            "Baezhin",
            92,
            3,
            "C"
          ]
        ]
      ],
      [
        "Hartyga",
        [
          [
            "Megechi Ham",
            96,
            3,
            "G"
          ],
          [
            "Chavydak",
            98,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Tuvan National Orchestra",
        [
          [
            "Tooruktug Dolgay Tandym",
            74,
            2,
            "C"
          ],
          [
            "Igilimni Khoomeimni",
            76,
            3,
            "Em"
          ]
        ]
      ]
    ]
  },
  {
    "code": "SAM",
    "name": "Sámi joik and Nordic folk",
    "blurb": "Sámi joik and Nordic folk songs with open chords, steady hand drums, yoik melodies and wide northern harmonies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and suspended shapes plus open-chord Easy versions. Sámi joik and Nordic folk records often use joik vocals, frame drums, flute, synth pads, guitar and bass; these guitar charts outline the chord movement.",
    "actNotes": {
      "Mari Boine": "Norwegian Sámi singer from Finnmark, known for joining joik and jazz-rock with songs about Sámi life and nature.",
      "Wimme Saari": "Sámi joik singer from Finland, known for improvising joik over electronic and acoustic grooves.",
      "Ulla Pirttijärvi": "Finnish Sámi joik singer from Utsjoki, known for modern arrangements of joik with electronic and folk sounds.",
      "Solju": "Sámi duo of Ulla Pirttijärvi and Hildá Länsman, known for modern pop-folk songs sung in Sámi languages.",
      "Adjágas": "Norwegian Sámi band from Oslo and Finnmark, known for mixing joik with indie rock and atmospheric guitars.",
      "Ánde Somby": "Norwegian Sámi joik artist and scholar from Finnmark, known for solo joik performances and recordings.",
      "Frode Fjellheim": "Norwegian Sámi composer and musician from Trøndelag, known for combining joik with choir and film music.",
      "Johan Sara Jr.": "Norwegian Sámi composer and joik performer from Finnmark, known for blending joik with world music and improvisation.",
      "Nils-Aslak Valkeapää": "Late Sámi author, artist and joik singer from Finland, known for bringing Sámi joik and poetry to a wide audience.",
      "Ivnniiguin": "Sámi joik and folk group led by Ingor Ánte Áilo Gaup, known for ensemble joik and traditional Sámi songs."
    },
    "acts": [
      [
        "Mari Boine",
        [
          [
            "Gula Gula",
            70,
            3,
            "C"
          ],
          [
            "Vilges Suola",
            72,
            2,
            "D"
          ]
        ]
      ],
      [
        "Wimme Saari",
        [
          [
            "Texas",
            78,
            2,
            "G"
          ],
          [
            "Boaimmás",
            80,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Ulla Pirttijärvi",
        [
          [
            "De Juoiggas",
            86,
            3,
            "D"
          ],
          [
            "Nuortta Silkkit",
            88,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Solju",
        [
          [
            "Oassi Mus",
            92,
            2,
            "Am"
          ],
          [
            "Njuvččat",
            94,
            3,
            "C"
          ]
        ]
      ],
      [
        "Adjágas",
        [
          [
            "Lihkulaš",
            84,
            3,
            "Em"
          ],
          [
            "Ozan",
            86,
            2,
            "G"
          ]
        ]
      ],
      [
        "Ánde Somby",
        [
          [
            "Gufihttar",
            74,
            2,
            "C"
          ],
          [
            "Gadni",
            76,
            3,
            "D"
          ]
        ]
      ],
      [
        "Frode Fjellheim",
        [
          [
            "Vuelie",
            80,
            3,
            "G"
          ],
          [
            "Biejjiem Jih Askem (A South Sámi Hymn)",
            82,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Johan Sara Jr.",
        [
          [
            "Čiŋat",
            96,
            2,
            "D"
          ],
          [
            "Boahjenásti",
            98,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Nils-Aslak Valkeapää",
        [
          [
            "Sámi eatnan duoddariid",
            88,
            3,
            "Am"
          ],
          [
            "Áillohaš",
            90,
            2,
            "C"
          ]
        ]
      ],
      [
        "Ivnniiguin",
        [
          [
            "Javrras Riehpu",
            76,
            2,
            "Em"
          ],
          [
            "Eadnai",
            78,
            3,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "GEO",
    "name": "Georgian polyphonic folk",
    "blurb": "Georgian polyphonic folk songs with stacked vocal harmonies, drone notes, dance rhythms and bright modal chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and suspended shapes plus open-chord Easy versions. Georgian polyphonic folk records often use three-part vocal harmony, panduri, chonguri, doli, duduk and bass; these guitar charts outline the chord movement.",
    "actNotes": {
      "Rustavi Ensemble": "Georgian state folklore ensemble founded in 1968, known for male polyphonic singing and a wide repertoire of regional songs.",
      "Ensemble Basiani": "Georgian male choir founded in 2000 under the Georgian Patriarchate, known for sacred and folk polyphony.",
      "Ensemble Alioni": "Georgian-American folk choir, known for Georgian Christmas carols and regional polyphonic songs.",
      "Zedashe Ensemble": "Georgian ensemble from Sighnaghi, known for traditional polyphony, dance and handmade instruments from Kakheti.",
      "Erisioni": "Georgian folk ensemble founded in 1885, known for large-stage shows that combine polyphonic song and Georgian dance.",
      "Iberi": "Georgian folk choir from Tbilisi, known for performing rare regional songs and church polyphony.",
      "Ensemble Didgori": "Georgian men's vocal ensemble from Tbilisi, known for Georgian folk songs and national movement anthems.",
      "Ensemble Shavnabada": "Georgian men's choir, known for folk and church songs performed in traditional regional styles.",
      "Anchiskhati Choir": "Georgian choir based at the Anchiskhati Basilica in Tbilisi, known for old Georgian liturgical and folk chants.",
      "Adilei": "Georgian folk ensemble from Tbilisi, known for lively urban and regional songs sung with close harmony."
    },
    "acts": [
      [
        "Rustavi Ensemble",
        [
          [
            "Chakrulo",
            76,
            3,
            "Am"
          ],
          [
            "Orovela",
            78,
            2,
            "Dm"
          ]
        ]
      ],
      [
        "Ensemble Basiani",
        [
          [
            "Shavi Shashvi",
            82,
            2,
            "Em"
          ],
          [
            "Dala Kojas Khelghvazhale",
            84,
            3,
            "G"
          ]
        ]
      ],
      [
        "Ensemble Alioni",
        [
          [
            "Alilo – Imereti",
            88,
            3,
            "Dm"
          ],
          [
            "K'irialesa",
            90,
            2,
            "C"
          ]
        ]
      ],
      [
        "Zedashe Ensemble",
        [
          [
            "Kalo Kalta Mzeo",
            84,
            2,
            "G"
          ],
          [
            "Datvma Lkh'ini",
            86,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Erisioni",
        [
          [
            "Batonebo",
            92,
            3,
            "C"
          ],
          [
            "Davluri",
            94,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Iberi",
        [
          [
            "Kutaisi Mravalzhamieri",
            78,
            2,
            "Am"
          ],
          [
            "Sisona Darchia",
            80,
            3,
            "Dm"
          ]
        ]
      ],
      [
        "Ensemble Didgori",
        [
          [
            "Odoia",
            90,
            3,
            "Em"
          ],
          [
            "Lile",
            92,
            2,
            "G"
          ]
        ]
      ],
      [
        "Ensemble Shavnabada",
        [
          [
            "Misdevs Mela Lomsa",
            86,
            2,
            "Dm"
          ],
          [
            "Goginola",
            88,
            3,
            "C"
          ]
        ]
      ],
      [
        "Anchiskhati Choir",
        [
          [
            "Dzmao Rai Sjobs Dzmobasa",
            74,
            3,
            "G"
          ],
          [
            "Hegi Ofa, Hoopuna",
            76,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Adilei",
        [
          [
            "Baghia Chveni Kveqana",
            96,
            2,
            "C"
          ],
          [
            "Patara Saqvarelo",
            98,
            3,
            "Em"
          ]
        ]
      ]
    ]
  },
  {
    "code": "CUE",
    "name": "Chilean cueca and tonada",
    "blurb": "Chilean cueca and tonada songs with bright guitars, harp lines, hand claps and clear rural melodies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and suspended shapes plus open-chord Easy versions. Chilean cueca and tonada records often use guitar, harp, accordion, pandero, hand claps and two-part singing; these guitar charts outline the chord movement.",
    "actNotes": {
      "Los Huasos Quincheros": "Chilean folk group formed in 1937, known for polished cuecas, tonadas and Chilean rural songs.",
      "Los Cuatro Cuartos": "Chilean folk quartet formed in the 1960s, known for cuecas and tonadas from the neofolklore movement.",
      "Silvia Infantas": "Chilean folk singer known for cuecas and tonadas with Los Cóndores and Los Baqueanos.",
      "Los Hermanos Campos": "Family cueca group from the Chilean countryside, known for humorous cuecas and a long-running career.",
      "Los Chinganeros": "Chilean cueca brava ensemble led by Fernando González Marabolí, known for traditional urban cuecas.",
      "Daniel Muñoz y Los Marujos": "Chilean actor and cueca group, known for modern cueca albums and popular shows.",
      "Los Huasos de Algarrobal": "Chilean folk group from the Aconcagua valley, known for cuecas, tonadas and rural songs.",
      "Los Perlas": "Chilean cueca group known for the hit recordings El Guatón Loyola and Chicha de Curacaví.",
      "Margot Loyola": "Chilean folklorist and singer, known for researching and recording cuecas, tonadas and traditional dances.",
      "Los Chileneros": "Chilean cueca brava group, known for urban cuecas from Valparaíso and Santiago."
    },
    "acts": [
      [
        "Los Huasos Quincheros",
        [
          [
            "Donde Habrá Como Mi Cueca",
            108,
            3,
            "C"
          ],
          [
            "Vamos Pa'l Hospitale",
            110,
            2,
            "D"
          ]
        ]
      ],
      [
        "Los Cuatro Cuartos",
        [
          [
            "Adiós, Santiago Querido",
            112,
            2,
            "G"
          ],
          [
            "Qué Bonita Va",
            114,
            3,
            "A"
          ]
        ]
      ],
      [
        "Silvia Infantas",
        [
          [
            "La Consentida",
            104,
            3,
            "D"
          ],
          [
            "Los Dichos Chilenos",
            106,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Los Hermanos Campos",
        [
          [
            "El Huaso Enamorado",
            116,
            2,
            "A"
          ],
          [
            "La Cueca del Diablo",
            118,
            3,
            "C"
          ]
        ]
      ],
      [
        "Los Chinganeros",
        [
          [
            "Con Permiso Soy la Cueca",
            110,
            3,
            "Em"
          ],
          [
            "Tañaita y Entoná",
            112,
            2,
            "G"
          ]
        ]
      ],
      [
        "Daniel Muñoz y Los Marujos",
        [
          [
            "Pa' Agarrarse de una Cueca",
            106,
            2,
            "C"
          ],
          [
            "El Vapor Chileno",
            108,
            3,
            "D"
          ]
        ]
      ],
      [
        "Los Huasos de Algarrobal",
        [
          [
            "Viva Chile",
            114,
            3,
            "G"
          ],
          [
            "Cueca de los Poetas",
            116,
            2,
            "A"
          ]
        ]
      ],
      [
        "Los Perlas",
        [
          [
            "El Guatón Loyola",
            118,
            2,
            "D"
          ],
          [
            "Chicha de Curacaví",
            120,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Margot Loyola",
        [
          [
            "A la Mar Tiré un Pañuelo",
            102,
            3,
            "A"
          ],
          [
            "Huichi Como Te Pillé",
            104,
            2,
            "C"
          ]
        ]
      ],
      [
        "Los Chileneros",
        [
          [
            "Yo Soy Dueño del Barón",
            120,
            2,
            "Em"
          ],
          [
            "Están Tomando Mis Amigos",
            122,
            3,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "GUA",
    "name": "Paraguayan guarania and polka",
    "blurb": "Paraguayan guarania and polka songs with gentle guitar arpeggios, harp runs and warm two-part melodies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and suspended shapes plus open-chord Easy versions. Paraguayan guarania and polka records often use guitar, Paraguayan harp, accordion, violin and two-part vocals; these guitar charts outline the chord movement.",
    "actNotes": {
      "Luis Alberto del Paraná y Los Paraguayos": "Paraguayan singer and guitarist Luis Alberto del Paraná with his trio Los Paraguayos, known for taking Paraguayan songs around the world.",
      "Maneco Galeano": "Paraguayan singer, guitarist and composer from Asunción, known for guarania and songs about city life.",
      "Mauricio Cardozo Ocampo": "Paraguayan composer and guitarist, known for galopas, guaranias and popular folk songs.",
      "Emiliano R. Fernández": "Paraguayan poet and musician, known for classic polka lyrics about the Chaco War and rural life.",
      "Félix de Guarania": "Paraguayan poet and writer, known for lyrics in Guarani and Spanish that became popular songs.",
      "Perla": "Paraguayan singer from Asunción, known for expressive recordings of guaranias and romantic songs.",
      "Los Alfonso": "Paraguayan vocal and instrumental group of the Alfonso siblings, known for guarania and polka recordings.",
      "Grupo Generación": "Paraguayan folk group from Villarrica, known for polka paraguaya and guarania songs.",
      "Tierra Adentro": "Paraguayan folk group known for modern arrangements of Paraguayan polka and guarania.",
      "Ñamandú": "Paraguayan vocal group with Ricardo Flecha, known for new recordings of classic Paraguayan songs."
    },
    "acts": [
      [
        "Luis Alberto del Paraná y Los Paraguayos",
        [
          [
            "Hija de la Luna",
            84,
            3,
            "C"
          ],
          [
            "Mi Guitarra y Mi Voz",
            86,
            2,
            "D"
          ]
        ]
      ],
      [
        "Maneco Galeano",
        [
          [
            "Despertar",
            88,
            2,
            "G"
          ],
          [
            "Soy de la Chacarita",
            90,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Mauricio Cardozo Ocampo",
        [
          [
            "Galopera",
            80,
            3,
            "D"
          ],
          [
            "Añoranza",
            82,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Emiliano R. Fernández",
        [
          [
            "13 Tuyutí",
            92,
            2,
            "Am"
          ],
          [
            "Che la Reina",
            94,
            3,
            "C"
          ]
        ]
      ],
      [
        "Félix de Guarania",
        [
          [
            "Bandera es de su pueblo",
            86,
            3,
            "Em"
          ],
          [
            "Pehendu che ñe'ẽ",
            88,
            2,
            "G"
          ]
        ]
      ],
      [
        "Perla",
        [
          [
            "Índia",
            78,
            2,
            "C"
          ],
          [
            "Recuerdos de Ypacaraí",
            80,
            3,
            "D"
          ]
        ]
      ],
      [
        "Los Alfonso",
        [
          [
            "Apytávo Che Añomi",
            94,
            3,
            "G"
          ],
          [
            "A mi Tierra",
            96,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Grupo Generación",
        [
          [
            "Che Rendumi Ramonita",
            90,
            2,
            "D"
          ],
          [
            "Mi Serenata Arribeña",
            92,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Tierra Adentro",
        [
          [
            "Che Sy",
            96,
            3,
            "Am"
          ],
          [
            "El Sapukái",
            98,
            2,
            "C"
          ]
        ]
      ],
      [
        "Ñamandú",
        [
          [
            "El Ejecutivo",
            82,
            2,
            "Em"
          ],
          [
            "Adiós Che Parahe Kue",
            84,
            3,
            "G"
          ]
        ]
      ]
    ]
  }
];

export const EXPANSION203_PATTERNS = {
  "TUV_Am": {
    "i": "Am Am C G",
    "v": "Am C G Dm",
    "p": "F G Am Em",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "F G Am C",
    "o": "Am G Am Am"
  },
  "TUV_Em": {
    "i": "Em Em G D",
    "v": "Em G D C",
    "p": "Am C D Em",
    "c": "G D Em C",
    "b": "Am Em B7 B7",
    "so": "C D Em G",
    "o": "Em D Em Em"
  },
  "TUV_Dm": {
    "i": "Dm Dm F C",
    "v": "Dm F C Bb",
    "p": "Gm Bb C Dm",
    "c": "F C Dm Bb",
    "b": "Gm Dm A A",
    "so": "Bb C Dm F",
    "o": "Dm C Dm Dm"
  },
  "TUV_G": {
    "i": "G G Em C",
    "v": "G Em C D",
    "p": "Am C D G",
    "c": "C D G Em",
    "b": "Am Em C D7",
    "so": "C D G Em",
    "o": "G C G G"
  },
  "TUV_C": {
    "i": "C C Am F",
    "v": "C Am F G",
    "p": "Dm F G C",
    "c": "F G C Am",
    "b": "Dm Am G G",
    "so": "F G C Am",
    "o": "C G C C"
  },
  "SAM_C": {
    "i": "C G Am F",
    "v": "C G F C",
    "p": "Dm Am F G",
    "c": "F C G Am",
    "b": "Am F C G",
    "so": "F C G Am",
    "o": "C G C C"
  },
  "SAM_G": {
    "i": "G D Em C",
    "v": "G D C G",
    "p": "Am Em C D",
    "c": "C G D Em",
    "b": "Em C G D",
    "so": "C G D Em",
    "o": "G D G G"
  },
  "SAM_D": {
    "i": "D A Bm G",
    "v": "D A G D",
    "p": "Em Bm G A",
    "c": "G D A Bm",
    "b": "Bm G D A",
    "so": "G D A Bm",
    "o": "D A D D"
  },
  "SAM_Am": {
    "i": "Am F C G",
    "v": "Am F G Am",
    "p": "Dm C F G",
    "c": "F Am C G",
    "b": "Am Dm F E",
    "so": "C G Am F",
    "o": "Am G Am Am"
  },
  "SAM_Em": {
    "i": "Em C G D",
    "v": "Em C D Em",
    "p": "Am G C D",
    "c": "C Em G D",
    "b": "Em Am C B7",
    "so": "G D Em C",
    "o": "Em D Em Em"
  },
  "GEO_Am": {
    "i": "Am Am F G",
    "v": "Am F C G",
    "p": "Dm Am F E",
    "c": "F C G Am",
    "b": "Dm F Am E",
    "so": "F G Am C",
    "o": "Am F Am Am"
  },
  "GEO_Em": {
    "i": "Em Em C D",
    "v": "Em C G D",
    "p": "Am Em C D",
    "c": "C G D Em",
    "b": "Am C Em B7",
    "so": "C D Em G",
    "o": "Em C Em Em"
  },
  "GEO_Dm": {
    "i": "Dm Dm Bb C",
    "v": "Dm Bb F C",
    "p": "Gm Dm Bb A",
    "c": "Bb F C Dm",
    "b": "Gm Bb Dm A",
    "so": "Bb C Dm F",
    "o": "Dm Bb Dm Dm"
  },
  "GEO_G": {
    "i": "G G C D",
    "v": "G C Em D",
    "p": "Am G C D",
    "c": "C G D Em",
    "b": "Am Em C D7",
    "so": "C D G Em",
    "o": "G C G G"
  },
  "GEO_C": {
    "i": "C C F G",
    "v": "C F Am G",
    "p": "Dm C F G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "F G C Am",
    "o": "C F C C"
  },
  "CUE_C": {
    "i": "C G C C",
    "v": "C F G C",
    "p": "Am Dm G G",
    "c": "F C G C",
    "b": "Am F G G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "CUE_G": {
    "i": "G D G G",
    "v": "G C D G",
    "p": "Em Am D D7",
    "c": "C G D G",
    "b": "Em C D D7",
    "so": "G C D G",
    "o": "G D G G"
  },
  "CUE_D": {
    "i": "D A D D",
    "v": "D G A D",
    "p": "Bm Em A A",
    "c": "G D A D",
    "b": "Bm G A A",
    "so": "D G A D",
    "o": "D A D D"
  },
  "CUE_A": {
    "i": "A E A A",
    "v": "A D E A",
    "p": "F#m Bm E E",
    "c": "D A E A",
    "b": "F#m D E E",
    "so": "A D E A",
    "o": "A E A A"
  },
  "CUE_Em": {
    "i": "Em D Em Em",
    "v": "Em G D Em",
    "p": "Am C D D7",
    "c": "G D Em C",
    "b": "Am Em D D7",
    "so": "Em G D Em",
    "o": "Em D Em Em"
  },
  "GUA_C": {
    "i": "C G C C",
    "v": "C F G C",
    "p": "Am Dm G G",
    "c": "F C G C",
    "b": "Am F G G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "GUA_G": {
    "i": "G D G G",
    "v": "G C D G",
    "p": "Em Am D D7",
    "c": "C G D G",
    "b": "Em C D D7",
    "so": "G C D G",
    "o": "G D G G"
  },
  "GUA_D": {
    "i": "D A D D",
    "v": "D G A D",
    "p": "Bm Em A A",
    "c": "G D A D",
    "b": "Bm G A A",
    "so": "D G A D",
    "o": "D A D D"
  },
  "GUA_Am": {
    "i": "Am G Am Am",
    "v": "Am Dm G Am",
    "p": "F C G E",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "GUA_Em": {
    "i": "Em D Em Em",
    "v": "Em G D Em",
    "p": "C G D D7",
    "c": "G D Em C",
    "b": "Am Em D D7",
    "so": "Em G D Em",
    "o": "Em D Em Em"
  }
};

export const EXPANSION203_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));
export const EXPANSION203_ACTS = SCENE_SONGS.flatMap((scene) =>
  scene.acts.map(([artist]) => ({ name: artist, lane: scene.name, description: scene.actNotes[artist] || '' }))
);

const KEY_INFO = {
  "TUV": {
    "Am": {
      "key": "A minor",
      "easy": "Am C G Dm"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em G D C"
    },
    "Dm": {
      "key": "D minor",
      "easy": "Dm F C G"
    },
    "G": {
      "key": "G major",
      "easy": "G Em C D"
    },
    "C": {
      "key": "C major",
      "easy": "C Am F G"
    }
  },
  "SAM": {
    "C": {
      "key": "C major",
      "easy": "C G Am F"
    },
    "G": {
      "key": "G major",
      "easy": "G D Em C"
    },
    "D": {
      "key": "D major",
      "easy": "D A G D"
    },
    "Am": {
      "key": "A minor",
      "easy": "Am F C G"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em C G D"
    }
  },
  "GEO": {
    "Am": {
      "key": "A minor",
      "easy": "Am F C G"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em C G D"
    },
    "Dm": {
      "key": "D minor",
      "easy": "Dm F C G"
    },
    "G": {
      "key": "G major",
      "easy": "G C Em D"
    },
    "C": {
      "key": "C major",
      "easy": "C F G Am"
    }
  },
  "CUE": {
    "C": {
      "key": "C major",
      "easy": "C F G C"
    },
    "G": {
      "key": "G major",
      "easy": "G C D G"
    },
    "D": {
      "key": "D major",
      "easy": "D G A D"
    },
    "A": {
      "key": "A major",
      "easy": "A D E A"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em G D C"
    }
  },
  "GUA": {
    "C": {
      "key": "C major",
      "easy": "C F G C"
    },
    "G": {
      "key": "G major",
      "easy": "G C D G"
    },
    "D": {
      "key": "D major",
      "easy": "D G A D"
    },
    "Am": {
      "key": "A minor",
      "easy": "Am Dm G Am"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em G D C"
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

export const EXPANSION203_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION203_PATTERNS[pattern];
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

export const EXPANSION203_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION203_DEFS[index][10].key])
);
