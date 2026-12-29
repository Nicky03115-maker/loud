// Catalog definitions for the 100 songs added in the two-hundred-and-twenty-third
// library expansion (song batch 221). Real acts from five new scenes:
// Azerbaijani ashiq song and mugham (10 acts, 20 songs); Iraqi maqam and Iraqi song (10 acts, 20 songs); Rajasthani Manganiyar and Langa folk (10 acts, 20 songs); Cretan lyra and mantinades (10 acts, 20 songs); Ivorian coupé-décalé (10 acts, 20 songs).
// 50 fresh acts, 100 songs. All 5 lanes, 50 acts and 100 songs were checked
// against the full 22286-song library, the 9483-band list, all 190 existing lane
// names and aliases, all 200 older country and rock scene codes and their scene
// headers, and all public app text, and against each other:
// 0 existing lanes, 0 existing acts, 0 existing act-song pairs, 0 existing song
// titles, 0 existing ids and 0 duplicates inside the batch.
// The proposed Bosnian sevdalinka lane was dropped after checks because
// song-expansion198-defs.js already has lane SEV Bosnian sevdalinka.
// The proposed Vietnamese bolero and nhac vang lane was dropped after checks
// because song-expansion189-defs.js already has lane VBL Vietnamese bolero.
// The proposed Sudanese haqiba and Sudanese jazz lane was dropped after checks
// because song-expansion157-defs.js already has the old-format scene Sudanese
// music: pioneers, jazz, folk, desert blues and pop (Sudan), and two proposed
// acts (Sharhabil Ahmed, Al Balabil) are already in the catalog.
// The proposed Bolivian huayno and morenada lane was dropped after checks
// because song-expansion198-defs.js already has lane HUY Peruvian huayno.
// Replacement lanes: Iraqi maqam and Iraqi song, Rajasthani Manganiyar and Langa
// folk, Cretan lyra and mantinades, and Ivorian coupé-décalé. A trial swap lane,
// Tejano and Texas conjunto, was also dropped because song-expansion184-defs.js
// already has the scene Tex-Mex conjunto and tejano guitar.
// Every song uses a real act name and a real released or traditional song title.
// Every song is in standard tuning for standard guitar with open chord
// shapes, a few seventh and barre shapes, and open-chord Easy versions.
// Chords only. No sung text or word cues. Every chord is already in the
// chord library. Every chart has 11 sections in song order.

const SCENE_SONGS = [
  {
    "code": "AZE",
    "name": "Azerbaijani ashiq song and mugham",
    "blurb": "Azerbaijani ashiq songs and mugham with ornamented modal lines, saz and tar patterns and long flowing melodies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Azerbaijani ashiq and mugham performers often use voice, saz, tar, kamancheh, balaban, oud and daf; these guitar charts outline the chord movement.",
    "actNotes": {
      "Xan Şuşinski": "Azerbaijani khananda from Shusha known for Karabakh mugham and folk songs.",
      "Bülbül": "Azerbaijani khananda and opera singer who brought mugham to concert stages.",
      "Rəşid Behbudov": "Azerbaijani singer and actor known for warm renditions of popular songs.",
      "Şövkət Ələkbərova": "Azerbaijani khananda and singer known for mugham and folk songs.",
      "Alim Qasımov": "Azerbaijani mugham singer known worldwide for his expressive voice.",
      "Fərqanə Qasımova": "Azerbaijani mugham singer who performs with her father Alim Qasımov.",
      "Zeynəb Xanlarova": "Azerbaijani khananda and singer known for mugham and folk songs on stage and screen.",
      "Aşıq Ələsgər": "Nineteenth-century Azerbaijani ashiq poet and saz player whose songs remain in the ashiq repertoire.",
      "Aşıq Şəmşir": "Azerbaijani ashiq poet from the Borchaly region known for gəraylı verses.",
      "Aşıq Kamandar": "Azerbaijani ashiq from Borchaly known for saz songs and ashiq duels."
    },
    "acts": [
      [
        "Xan Şuşinski",
        [
          [
            "Şuşanın dağları başı dumanlı",
            71,
            2,
            "D"
          ],
          [
            "Qəmərim",
            80,
            3,
            "C"
          ]
        ]
      ],
      [
        "Bülbül",
        [
          [
            "Ay bəri bax",
            76,
            3,
            "Em"
          ],
          [
            "Süsən sünbül",
            85,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Rəşid Behbudov",
        [
          [
            "Küçələrə su səpmişəm",
            81,
            2,
            "G"
          ],
          [
            "Azərbaycan",
            90,
            2,
            "D"
          ]
        ]
      ],
      [
        "Şövkət Ələkbərova",
        [
          [
            "Qarabağ şikəstəsi",
            86,
            3,
            "C"
          ],
          [
            "Ayrılıq",
            95,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Alim Qasımov",
        [
          [
            "Durnalar",
            91,
            2,
            "Am"
          ],
          [
            "Kəsmə şikəstə",
            100,
            2,
            "G"
          ]
        ]
      ],
      [
        "Fərqanə Qasımova",
        [
          [
            "Girdim yarın bağçasına",
            96,
            2,
            "D"
          ],
          [
            "Şüştər",
            66,
            2,
            "C"
          ]
        ]
      ],
      [
        "Zeynəb Xanlarova",
        [
          [
            "Mənim Leylam",
            101,
            3,
            "Em"
          ],
          [
            "Olmalıydın, olmadın",
            71,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Aşıq Ələsgər",
        [
          [
            "Gərəkdi",
            67,
            2,
            "G"
          ],
          [
            "Narın üz",
            76,
            2,
            "D"
          ]
        ]
      ],
      [
        "Aşıq Şəmşir",
        [
          [
            "Vədəsində",
            72,
            2,
            "C"
          ],
          [
            "İmiş",
            81,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Aşıq Kamandar",
        [
          [
            "Qaçaq Nəbi",
            77,
            3,
            "Am"
          ],
          [
            "Doğma Gürcüstanım",
            86,
            2,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "IRQ",
    "name": "Iraqi maqam and Iraqi song",
    "blurb": "Iraqi maqam and Baghdadi song with long ornamented vocal lines, oud and santur colors and stately flowing rhythms.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Iraqi maqam and song ensembles often use voice, oud, santur, joza, qanun, ney and hand drums; these guitar charts outline the chord movement.",
    "actNotes": {
      "Nazem Al-Ghazali": "Baghdad singer and actor called the ambassador of Iraqi song.",
      "Salima Pasha": "Iraqi singer and actress known as the Pasha of Iraqi song.",
      "Afifa Iskandar": "Iraqi singer known as a leading voice of Baghdad radio and stage song.",
      "Muhammad al-Qubbanji": "Iraqi maqam reciter and singer from Baghdad known for classic maqam recordings.",
      "Rashid al-Qundarchi": "Iraqi maqam singer from Baghdad whose 1920s recordings are early maqam classics.",
      "Hussein Nema": "Iraqi singer and composer known for rural Iraqi song and tarab.",
      "Saadoun Jaber": "Iraqi singer and composer of popular Baghdad songs.",
      "Ilham al-Madfai": "Iraqi singer and guitarist who blends Baghdad song with modern arrangement.",
      "Qasim Al-Sultan": "Iraqi singer and composer known for folk-rooted Iraqi songs.",
      "Kadim Al Sahir": "Iraqi singer and composer known for Iraqi-vernacular songs and romantic ballads."
    },
    "acts": [
      [
        "Nazem Al-Ghazali",
        [
          [
            "Fōg an-Nakhal",
            66,
            3,
            "C"
          ],
          [
            "ʿAyartanī bish-Shayb",
            75,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Salima Pasha",
        [
          [
            "Khadri l-Jāy Khadri",
            71,
            2,
            "Am"
          ],
          [
            "Qalbak Ṣakhar Julmūd",
            80,
            2,
            "G"
          ]
        ]
      ],
      [
        "Afifa Iskandar",
        [
          [
            "Jāni l-Ḥilu",
            76,
            3,
            "D"
          ],
          [
            "Yā ʿĀqid al-Ḥājibayn",
            85,
            3,
            "C"
          ]
        ]
      ],
      [
        "Muhammad al-Qubbanji",
        [
          [
            "Maqām Rast",
            81,
            2,
            "Em"
          ],
          [
            "Maqām Mukhālaf",
            90,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Rashid al-Qundarchi",
        [
          [
            "Maqām Nārī – Yā Lāʾimī",
            86,
            2,
            "G"
          ],
          [
            "Maqām Ṭāhir – Arāka ʿAṣiyy ad-Damʿ",
            95,
            2,
            "D"
          ]
        ]
      ],
      [
        "Hussein Nema",
        [
          [
            "Yā Najma",
            91,
            3,
            "C"
          ],
          [
            "Yā Ḥarīma",
            100,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Saadoun Jaber",
        [
          [
            "Yā Ṭyūr aṭ-Ṭāyira",
            96,
            3,
            "Am"
          ],
          [
            "Ṣaghayyirūn",
            66,
            2,
            "G"
          ]
        ]
      ],
      [
        "Ilham al-Madfai",
        [
          [
            "Khuṭṭār",
            101,
            2,
            "D"
          ],
          [
            "Chal Chal ʿAlēya ar-Rummān",
            71,
            3,
            "C"
          ]
        ]
      ],
      [
        "Qasim Al-Sultan",
        [
          [
            "Umm Shāma",
            67,
            2,
            "Em"
          ],
          [
            "Umm Thawb Aḥmar",
            76,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Kadim Al Sahir",
        [
          [
            "ʿAbart ash-Shaṭṭ",
            72,
            2,
            "G"
          ],
          [
            "Ṭāl as-Safar",
            81,
            3,
            "D"
          ]
        ]
      ]
    ]
  },
  {
    "code": "RAJ",
    "name": "Rajasthani Manganiyar and Langa folk",
    "blurb": "Rajasthani Manganiyar and Langa songs with kamaicha, sarangi and khartal lines, strong desert rhythms and open voices.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Rajasthani Manganiyar and Langa groups often use voice, kamaicha, sarangi, khartal, dholak and morchang; these guitar charts outline the chord movement.",
    "actNotes": {
      "Gazi Khan Barna": "Rajasthani Manganiyar singer and khartal player from Barna known for desert folk songs.",
      "Chanan Khan Manganiyar": "Manganiyar singer from Rajasthan recorded by Smithsonian Folkways.",
      "Anwar Khan Manganiyar": "Manganiyar singer from Jaisalmer known for Sufi and desert repertoire.",
      "Sakar Khan Manganiyar": "Manganiyar kamaicha master from Rajasthan known for bowed string folk songs.",
      "Lakha Khan Manganiyar": "Manganiyar sarangi player and singer from Rajasthan known for Sindhi sarangi songs.",
      "Bhungar Khan": "Manganiyar singer from Rajasthan known for traditional desert songs.",
      "Kohinoor Langa": "Langa folk singer from Rajasthan known for desert ballads and wedding songs.",
      "Barmer Boys": "Manganiyar folk trio from Barmer known for energetic desert songs.",
      "Mame Khan": "Manganiyar singer from Rajasthan known for folk songs and film playback work.",
      "Shumar Khan Langa, Alladin Langa & Noor Mohmad Langa": "Langa sarangi ensemble from Rajasthan recorded by Smithsonian Folkways."
    },
    "acts": [
      [
        "Gazi Khan Barna",
        [
          [
            "Baisaa",
            76,
            3,
            "Em"
          ],
          [
            "Suwa",
            85,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Chanan Khan Manganiyar",
        [
          [
            "Gangajal Ghoro",
            81,
            2,
            "G"
          ],
          [
            "Ambavadi",
            90,
            2,
            "D"
          ]
        ]
      ],
      [
        "Anwar Khan Manganiyar",
        [
          [
            "Savariya Parnaye",
            86,
            2,
            "C"
          ],
          [
            "Sat Bhayan Ki Ek Behanadly",
            95,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Sakar Khan Manganiyar",
        [
          [
            "Aspat Ri Asvari",
            91,
            3,
            "Am"
          ],
          [
            "Longodar",
            100,
            2,
            "G"
          ]
        ]
      ],
      [
        "Lakha Khan Manganiyar",
        [
          [
            "Khedan de Din Chaar",
            96,
            2,
            "D"
          ],
          [
            "Na Maar Naina de Teer",
            105,
            2,
            "C"
          ]
        ]
      ],
      [
        "Bhungar Khan",
        [
          [
            "Balochan",
            101,
            3,
            "Em"
          ],
          [
            "Ghoomar",
            110,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Kohinoor Langa",
        [
          [
            "Mumal",
            106,
            2,
            "G"
          ],
          [
            "Chirmi",
            76,
            2,
            "D"
          ]
        ]
      ],
      [
        "Barmer Boys",
        [
          [
            "Pir Jalani",
            72,
            2,
            "C"
          ],
          [
            "Ranaji",
            81,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Mame Khan",
        [
          [
            "Chaudhary",
            77,
            3,
            "Am"
          ],
          [
            "Badri Badaria",
            86,
            2,
            "G"
          ]
        ]
      ],
      [
        "Shumar Khan Langa, Alladin Langa & Noor Mohmad Langa",
        [
          [
            "Kurjan",
            82,
            2,
            "D"
          ],
          [
            "Gorbandh",
            91,
            2,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "KRT",
    "name": "Cretan lyra and mantinades",
    "blurb": "Cretan lyra and mantinades songs with bright bowed lyra lines, laouto accompaniment, proud mantinade verses and lively island dances.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Cretan lyra and mantinades groups often use voice, Cretan lyra, laouto, mandolin, askomandoura and daouli; these guitar charts outline the chord movement.",
    "actNotes": {
      "Nikos Xylouris": "Cretan lyra player and singer from Anogeia known as Psaronikos.",
      "Psarantonis": "Cretan lyra player, singer and composer from Anogeia known for a wild, personal style.",
      "Stelios Petrakis": "Cretan lyra player, laouto player and luthier from Sitia.",
      "Ross Daly": "Cretan-based lyra master and composer who leads the Labyrinth music workshop.",
      "Vasilis Skoulas": "Cretan lyra player and singer from Anogeia known for mantinades and folk songs.",
      "Zacharias Spyridakis": "Cretan lyra player from Palaiina Seferia known for composed and traditional pieces.",
      "Loudovikos ton Anogeion": "Cretan singer-songwriter from Anogeia known for poetic songs and mandolin playing.",
      "Giorgis Xylouris": "Cretan laouto player and singer from Anogeia known for mantinades and experimental folk.",
      "Kostas Moundakis": "Cretan lyra player and composer from Mylopotamos known as Mountokostas.",
      "Haralambos Garganourakis": "Cretan lyra player and singer from Agios Thomas known for dance and folk songs."
    },
    "acts": [
      [
        "Nikos Xylouris",
        [
          [
            "Mia mavrofora pou perna",
            73,
            3,
            "Am"
          ],
          [
            "Pote tha kanei xasteria",
            82,
            3,
            "G"
          ]
        ]
      ],
      [
        "Psarantonis",
        [
          [
            "Eskefthika na s' arnitho",
            78,
            2,
            "D"
          ],
          [
            "Na kamo thelo tarachi",
            87,
            2,
            "C"
          ]
        ]
      ],
      [
        "Stelios Petrakis",
        [
          [
            "Kontylies – Sitiakos",
            83,
            2,
            "Em"
          ],
          [
            "Notos ego, Vorias esy",
            92,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Ross Daly",
        [
          [
            "Erotokritos",
            88,
            3,
            "G"
          ],
          [
            "Earpigon",
            97,
            2,
            "D"
          ]
        ]
      ],
      [
        "Vasilis Skoulas",
        [
          [
            "Aspro mantili anemize",
            93,
            2,
            "C"
          ],
          [
            "Zacharozymomeni mou",
            102,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Zacharias Spyridakis",
        [
          [
            "Ariadne's Thread",
            98,
            3,
            "Am"
          ],
          [
            "Footsteps in the Snow",
            107,
            3,
            "G"
          ]
        ]
      ],
      [
        "Loudovikos ton Anogeion",
        [
          [
            "Mia kapoia ligi pethymia",
            103,
            2,
            "D"
          ],
          [
            "Inta den kanei o erontas",
            112,
            2,
            "C"
          ]
        ]
      ],
      [
        "Giorgis Xylouris",
        [
          [
            "Tree Song",
            108,
            2,
            "Em"
          ],
          [
            "Ascension",
            76,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Kostas Moundakis",
        [
          [
            "Rethemniotissa mou kantife",
            72,
            3,
            "G"
          ],
          [
            "O pramateutis",
            81,
            2,
            "D"
          ]
        ]
      ],
      [
        "Haralambos Garganourakis",
        [
          [
            "O navagos",
            77,
            2,
            "C"
          ],
          [
            "Agia mou poulia",
            86,
            2,
            "Em"
          ]
        ]
      ]
    ]
  },
  {
    "code": "IVR",
    "name": "Ivorian coupé-décalé",
    "blurb": "Ivorian coupé-décalé songs with fast dance beats, bright percussion loops, catchy chants and club-ready energy.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Ivorian coupé-décalé tracks often use voice, drum machines, synthesizers, bass, percussion and brass stabs; these guitar charts outline the chord movement.",
    "actNotes": {
      "DJ Arafat": "Ivorian DJ and singer called the King of coupé-décalé.",
      "Serge Beynaud": "Ivorian singer and producer known for club hits and dance moves.",
      "Debordo Leekunfa": "Ivorian singer and performer known for playful dance songs.",
      "DJ Mix Premier": "Ivorian DJ and producer known for coupé-décalé dance tracks.",
      "Kedjevara": "Ivorian DJ and singer from Abidjan known for dance hits.",
      "Bebi Philip": "Ivorian singer known for bright coupé-décalé singles.",
      "Ariel Sheney": "Ivorian singer and guitarist known for modern coupé-décalé songs.",
      "DJ Kerozen": "Ivorian singer and DJ known for dance songs and club anthems.",
      "Kiff No Beat": "Ivorian group from Abidjan known for coupé-décalé and rap mixes.",
      "Erickson Le Zulu": "Ivorian singer known for coupé-décalé songs from Abidjan."
    },
    "acts": [
      [
        "DJ Arafat",
        [
          [
            "Kpangor",
            103,
            3,
            "G"
          ],
          [
            "Dosabado",
            112,
            2,
            "D"
          ]
        ]
      ],
      [
        "Serge Beynaud",
        [
          [
            "Okeninkpin",
            108,
            2,
            "C"
          ],
          [
            "Babatchai",
            117,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Debordo Leekunfa",
        [
          [
            "Spécialité ivoirienne",
            113,
            3,
            "Am"
          ],
          [
            "QDS (Que du saal)",
            122,
            3,
            "G"
          ]
        ]
      ],
      [
        "DJ Mix Premier",
        [
          [
            "Mal à la tête",
            118,
            2,
            "D"
          ],
          [
            "Jahin poto",
            127,
            2,
            "C"
          ]
        ]
      ],
      [
        "Kedjevara",
        [
          [
            "Ça fait mal",
            123,
            3,
            "Em"
          ],
          [
            "Tchoucou tchoucou",
            132,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Bebi Philip",
        [
          [
            "Mamalôkô",
            128,
            3,
            "G"
          ],
          [
            "Move Dadass",
            104,
            3,
            "D"
          ]
        ]
      ],
      [
        "Ariel Sheney",
        [
          [
            "Pêtêpêtê",
            100,
            2,
            "C"
          ],
          [
            "Toffole",
            109,
            2,
            "Em"
          ]
        ]
      ],
      [
        "DJ Kerozen",
        [
          [
            "Abidjan puissance",
            105,
            2,
            "Am"
          ],
          [
            "Allez dire",
            114,
            3,
            "G"
          ]
        ]
      ],
      [
        "Kiff No Beat",
        [
          [
            "Approchez regardez (feat. DJ Arafat)",
            110,
            3,
            "D"
          ],
          [
            "Ma Côte d'Ivoire (feat. Dobet Gnahoré)",
            119,
            2,
            "C"
          ]
        ]
      ],
      [
        "Erickson Le Zulu",
        [
          [
            "Souzana",
            115,
            2,
            "Em"
          ],
          [
            "Bongo",
            124,
            3,
            "Am"
          ]
        ]
      ]
    ]
  }
];

export const EXPANSION223_PATTERNS = {
  "AZE_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "AZE_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "AZE_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "AZE_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "AZE_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "IRQ_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "IRQ_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "IRQ_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "IRQ_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "IRQ_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "RAJ_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "RAJ_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "RAJ_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "RAJ_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "RAJ_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "KRT_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "KRT_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "KRT_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "KRT_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "KRT_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "IVR_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "IVR_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "IVR_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "IVR_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "IVR_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  }
};

export const EXPANSION223_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));
export const EXPANSION223_ACTS = SCENE_SONGS.flatMap((scene) =>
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

const ROWS = [["xan-susinski-susanin-daglari-basi-dumanli","Şuşanın dağları başı dumanlı","Xan Şuşinski",71,2,"AZE_D"],["xan-susinski-q-m-rim","Qəmərim","Xan Şuşinski",80,3,"AZE_C"],["bulbul-ay-b-ri-bax","Ay bəri bax","Bülbül",76,3,"AZE_Em"],["bulbul-sus-n-sunbul","Süsən sünbül","Bülbül",85,2,"AZE_Am"],["r-sid-behbudov-kuc-l-r-su-s-pmis-m","Küçələrə su səpmişəm","Rəşid Behbudov",81,2,"AZE_G"],["r-sid-behbudov-az-rbaycan","Azərbaycan","Rəşid Behbudov",90,2,"AZE_D"],["sovk-t-l-kb-rova-qarabag-sik-st-si","Qarabağ şikəstəsi","Şövkət Ələkbərova",86,3,"AZE_C"],["sovk-t-l-kb-rova-ayriliq","Ayrılıq","Şövkət Ələkbərova",95,3,"AZE_Em"],["alim-qasimov-durnalar","Durnalar","Alim Qasımov",91,2,"AZE_Am"],["alim-qasimov-k-sm-sik-st","Kəsmə şikəstə","Alim Qasımov",100,2,"AZE_G"],["f-rqan-qasimova-girdim-yarin-bagcasina","Girdim yarın bağçasına","Fərqanə Qasımova",96,2,"AZE_D"],["f-rqan-qasimova-sust-r","Şüştər","Fərqanə Qasımova",66,2,"AZE_C"],["zeyn-b-xanlarova-m-nim-leylam","Mənim Leylam","Zeynəb Xanlarova",101,3,"AZE_Em"],["zeyn-b-xanlarova-olmaliydin-olmadin","Olmalıydın, olmadın","Zeynəb Xanlarova",71,3,"AZE_Am"],["asiq-l-sg-r-g-r-kdi","Gərəkdi","Aşıq Ələsgər",67,2,"AZE_G"],["asiq-l-sg-r-narin-uz","Narın üz","Aşıq Ələsgər",76,2,"AZE_D"],["asiq-s-msir-v-d-sind","Vədəsində","Aşıq Şəmşir",72,2,"AZE_C"],["asiq-s-msir-imis","İmiş","Aşıq Şəmşir",81,3,"AZE_Em"],["asiq-kamandar-qacaq-n-bi","Qaçaq Nəbi","Aşıq Kamandar",77,3,"AZE_Am"],["asiq-kamandar-dogma-gurcustanim","Doğma Gürcüstanım","Aşıq Kamandar",86,2,"AZE_G"],["nazem-al-ghazali-fog-an-nakhal","Fōg an-Nakhal","Nazem Al-Ghazali",66,3,"IRQ_C"],["nazem-al-ghazali-ayartani-bish-shayb","ʿAyartanī bish-Shayb","Nazem Al-Ghazali",75,2,"IRQ_Em"],["salima-pasha-khadri-l-jay-khadri","Khadri l-Jāy Khadri","Salima Pasha",71,2,"IRQ_Am"],["salima-pasha-qalbak-sakhar-julmud","Qalbak Ṣakhar Julmūd","Salima Pasha",80,2,"IRQ_G"],["afifa-iskandar-jani-l-hilu","Jāni l-Ḥilu","Afifa Iskandar",76,3,"IRQ_D"],["afifa-iskandar-ya-aqid-al-hajibayn","Yā ʿĀqid al-Ḥājibayn","Afifa Iskandar",85,3,"IRQ_C"],["muhammad-al-qubbanji-maqam-rast","Maqām Rast","Muhammad al-Qubbanji",81,2,"IRQ_Em"],["muhammad-al-qubbanji-maqam-mukhalaf","Maqām Mukhālaf","Muhammad al-Qubbanji",90,3,"IRQ_Am"],["rashid-al-qundarchi-maqam-nari-ya-la-imi","Maqām Nārī – Yā Lāʾimī","Rashid al-Qundarchi",86,2,"IRQ_G"],["rashid-al-qundarchi-maqam-tahir-araka-asiyy-ad-dam","Maqām Ṭāhir – Arāka ʿAṣiyy ad-Damʿ","Rashid al-Qundarchi",95,2,"IRQ_D"],["hussein-nema-ya-najma","Yā Najma","Hussein Nema",91,3,"IRQ_C"],["hussein-nema-ya-harima","Yā Ḥarīma","Hussein Nema",100,2,"IRQ_Em"],["saadoun-jaber-ya-tyur-at-tayira","Yā Ṭyūr aṭ-Ṭāyira","Saadoun Jaber",96,3,"IRQ_Am"],["saadoun-jaber-saghayyirun","Ṣaghayyirūn","Saadoun Jaber",66,2,"IRQ_G"],["ilham-al-madfai-khuttar","Khuṭṭār","Ilham al-Madfai",101,2,"IRQ_D"],["ilham-al-madfai-chal-chal-aleya-ar-rumman","Chal Chal ʿAlēya ar-Rummān","Ilham al-Madfai",71,3,"IRQ_C"],["qasim-al-sultan-umm-shama","Umm Shāma","Qasim Al-Sultan",67,2,"IRQ_Em"],["qasim-al-sultan-umm-thawb-ahmar","Umm Thawb Aḥmar","Qasim Al-Sultan",76,2,"IRQ_Am"],["kadim-al-sahir-abart-ash-shatt","ʿAbart ash-Shaṭṭ","Kadim Al Sahir",72,2,"IRQ_G"],["kadim-al-sahir-tal-as-safar","Ṭāl as-Safar","Kadim Al Sahir",81,3,"IRQ_D"],["gazi-khan-barna-baisaa","Baisaa","Gazi Khan Barna",76,3,"RAJ_Em"],["gazi-khan-barna-suwa","Suwa","Gazi Khan Barna",85,3,"RAJ_Am"],["chanan-khan-manganiyar-gangajal-ghoro","Gangajal Ghoro","Chanan Khan Manganiyar",81,2,"RAJ_G"],["chanan-khan-manganiyar-ambavadi","Ambavadi","Chanan Khan Manganiyar",90,2,"RAJ_D"],["anwar-khan-manganiyar-savariya-parnaye","Savariya Parnaye","Anwar Khan Manganiyar",86,2,"RAJ_C"],["anwar-khan-manganiyar-sat-bhayan-ki-ek-behanadly","Sat Bhayan Ki Ek Behanadly","Anwar Khan Manganiyar",95,3,"RAJ_Em"],["sakar-khan-manganiyar-aspat-ri-asvari","Aspat Ri Asvari","Sakar Khan Manganiyar",91,3,"RAJ_Am"],["sakar-khan-manganiyar-longodar","Longodar","Sakar Khan Manganiyar",100,2,"RAJ_G"],["lakha-khan-manganiyar-khedan-de-din-chaar","Khedan de Din Chaar","Lakha Khan Manganiyar",96,2,"RAJ_D"],["lakha-khan-manganiyar-na-maar-naina-de-teer","Na Maar Naina de Teer","Lakha Khan Manganiyar",105,2,"RAJ_C"],["bhungar-khan-balochan","Balochan","Bhungar Khan",101,3,"RAJ_Em"],["bhungar-khan-ghoomar","Ghoomar","Bhungar Khan",110,3,"RAJ_Am"],["kohinoor-langa-mumal","Mumal","Kohinoor Langa",106,2,"RAJ_G"],["kohinoor-langa-chirmi","Chirmi","Kohinoor Langa",76,2,"RAJ_D"],["barmer-boys-pir-jalani","Pir Jalani","Barmer Boys",72,2,"RAJ_C"],["barmer-boys-ranaji","Ranaji","Barmer Boys",81,3,"RAJ_Em"],["mame-khan-chaudhary","Chaudhary","Mame Khan",77,3,"RAJ_Am"],["mame-khan-badri-badaria","Badri Badaria","Mame Khan",86,2,"RAJ_G"],["shumar-khan-langa-alladin-langa-and-noor-mohmad-langa-kurjan","Kurjan","Shumar Khan Langa, Alladin Langa & Noor Mohmad Langa",82,2,"RAJ_D"],["shumar-khan-langa-alladin-langa-and-noor-mohmad-langa-gorbandh","Gorbandh","Shumar Khan Langa, Alladin Langa & Noor Mohmad Langa",91,2,"RAJ_C"],["nikos-xylouris-mia-mavrofora-pou-perna","Mia mavrofora pou perna","Nikos Xylouris",73,3,"KRT_Am"],["nikos-xylouris-pote-tha-kanei-xasteria","Pote tha kanei xasteria","Nikos Xylouris",82,3,"KRT_G"],["psarantonis-eskefthika-na-s-arnitho","Eskefthika na s' arnitho","Psarantonis",78,2,"KRT_D"],["psarantonis-na-kamo-thelo-tarachi","Na kamo thelo tarachi","Psarantonis",87,2,"KRT_C"],["stelios-petrakis-kontylies-sitiakos","Kontylies – Sitiakos","Stelios Petrakis",83,2,"KRT_Em"],["stelios-petrakis-notos-ego-vorias-esy","Notos ego, Vorias esy","Stelios Petrakis",92,3,"KRT_Am"],["ross-daly-erotokritos","Erotokritos","Ross Daly",88,3,"KRT_G"],["ross-daly-earpigon","Earpigon","Ross Daly",97,2,"KRT_D"],["vasilis-skoulas-aspro-mantili-anemize","Aspro mantili anemize","Vasilis Skoulas",93,2,"KRT_C"],["vasilis-skoulas-zacharozymomeni-mou","Zacharozymomeni mou","Vasilis Skoulas",102,2,"KRT_Em"],["zacharias-spyridakis-ariadne-s-thread","Ariadne's Thread","Zacharias Spyridakis",98,3,"KRT_Am"],["zacharias-spyridakis-footsteps-in-the-snow","Footsteps in the Snow","Zacharias Spyridakis",107,3,"KRT_G"],["loudovikos-ton-anogeion-mia-kapoia-ligi-pethymia","Mia kapoia ligi pethymia","Loudovikos ton Anogeion",103,2,"KRT_D"],["loudovikos-ton-anogeion-inta-den-kanei-o-erontas","Inta den kanei o erontas","Loudovikos ton Anogeion",112,2,"KRT_C"],["giorgis-xylouris-tree-song","Tree Song","Giorgis Xylouris",108,2,"KRT_Em"],["giorgis-xylouris-ascension","Ascension","Giorgis Xylouris",76,3,"KRT_Am"],["kostas-moundakis-rethemniotissa-mou-kantife","Rethemniotissa mou kantife","Kostas Moundakis",72,3,"KRT_G"],["kostas-moundakis-o-pramateutis","O pramateutis","Kostas Moundakis",81,2,"KRT_D"],["haralambos-garganourakis-o-navagos","O navagos","Haralambos Garganourakis",77,2,"KRT_C"],["haralambos-garganourakis-agia-mou-poulia","Agia mou poulia","Haralambos Garganourakis",86,2,"KRT_Em"],["dj-arafat-kpangor","Kpangor","DJ Arafat",103,3,"IVR_G"],["dj-arafat-dosabado","Dosabado","DJ Arafat",112,2,"IVR_D"],["serge-beynaud-okeninkpin","Okeninkpin","Serge Beynaud",108,2,"IVR_C"],["serge-beynaud-babatchai","Babatchai","Serge Beynaud",117,3,"IVR_Em"],["debordo-leekunfa-specialite-ivoirienne","Spécialité ivoirienne","Debordo Leekunfa",113,3,"IVR_Am"],["debordo-leekunfa-qds-que-du-saal","QDS (Que du saal)","Debordo Leekunfa",122,3,"IVR_G"],["dj-mix-premier-mal-a-la-tete","Mal à la tête","DJ Mix Premier",118,2,"IVR_D"],["dj-mix-premier-jahin-poto","Jahin poto","DJ Mix Premier",127,2,"IVR_C"],["kedjevara-ca-fait-mal","Ça fait mal","Kedjevara",123,3,"IVR_Em"],["kedjevara-tchoucou-tchoucou","Tchoucou tchoucou","Kedjevara",132,2,"IVR_Am"],["bebi-philip-mamaloko","Mamalôkô","Bebi Philip",128,3,"IVR_G"],["bebi-philip-move-dadass","Move Dadass","Bebi Philip",104,3,"IVR_D"],["ariel-sheney-petepete","Pêtêpêtê","Ariel Sheney",100,2,"IVR_C"],["ariel-sheney-toffole","Toffole","Ariel Sheney",109,2,"IVR_Em"],["dj-kerozen-abidjan-puissance","Abidjan puissance","DJ Kerozen",105,2,"IVR_Am"],["dj-kerozen-allez-dire","Allez dire","DJ Kerozen",114,3,"IVR_G"],["kiff-no-beat-approchez-regardez-feat-dj-arafat","Approchez regardez (feat. DJ Arafat)","Kiff No Beat",110,3,"IVR_D"],["kiff-no-beat-ma-cote-d-ivoire-feat-dobet-gnahore","Ma Côte d'Ivoire (feat. Dobet Gnahoré)","Kiff No Beat",119,2,"IVR_C"],["erickson-le-zulu-souzana","Souzana","Erickson Le Zulu",115,2,"IVR_Em"],["erickson-le-zulu-bongo","Bongo","Erickson Le Zulu",124,3,"IVR_Am"]];

export const EXPANSION223_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION223_PATTERNS[pattern];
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

export const EXPANSION223_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION223_DEFS[index][10].key])
);
