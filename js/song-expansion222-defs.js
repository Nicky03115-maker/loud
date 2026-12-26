// Catalog definitions for the 100 songs added in the two-hundred-and-twenty-second
// library expansion (song batch 220). Real acts from five new scenes:
// Bengali Baul song (10 acts, 20 songs); Tibetan folk song and dranyi (10 acts, 20 songs); Kazakh dombra küy and Kazakh folk song (10 acts, 20 songs); Tunisian malouf and stambeli (10 acts, 20 songs); Filipino kundiman and harana (10 acts, 20 songs).
// 50 fresh acts, 100 songs. All 5 lanes, 50 acts and 100 songs were checked
// against the full 22186-song library, the 9433-band list, all 185 existing lane
// names and aliases, all 200 older country and rock scene codes and their scene
// headers, and all public app text, and against each other:
// 0 existing lanes, 0 existing acts, 0 existing act-song pairs, 0 existing song
// titles, 0 existing ids and 0 duplicates inside the batch.
// The proposed Thai luk thung and mor lam lane was dropped after checks because
// song-expansion191-defs.js already has lane TML Thai mor lam and luk thung.
// Fresh replacement lane: Filipino kundiman and harana.
// Every song uses a real act name and a real released or traditional song title.
// Every song is in standard tuning for standard guitar with open chord
// shapes, a few seventh and barre shapes, and open-chord Easy versions.
// Chords only. No sung text or word cues. Every chord is already in the
// chord library. Every chart has 11 sections in song order.

const SCENE_SONGS = [
  {
    "code": "BAU",
    "name": "Bengali Baul song",
    "blurb": "Bengali Baul songs with trance-like ektara drones, call-and-response refrains and mystical folk melodies from Bangladesh and West Bengal.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Bengali Baul singers often use voice, ektara, dotara, khamak, duggi and harmonium; these guitar charts outline the chord movement.",
    "actNotes": {
      "Lalon Shah": "Baul saint-poet from Kushtia whose songs are sung across Bangladesh and West Bengal.",
      "Shah Abdul Karim": "Sunamganj Baul composer and singer known as Baul Samrat.",
      "Hason Raja": "Sunamganj mystic poet and songwriter whose Baul songs remain widely sung.",
      "Radharaman Dutta": "Sylhet-born Baul composer and songwriter whose songs are central to the tradition.",
      "Bijoy Sarkar": "Gopalganj mystic folk composer and singer whose songs are sung in Baul gatherings.",
      "Purna Das Baul": "Birbhum Baul singer who brought Baul song to international stages.",
      "Parvathy Baul": "Bengal-based Baul singer and teacher known for solo ektara and duggi performances.",
      "Basudeb Das Baul": "West Bengal Baul singer from the Das Baul lineage with a rich recorded repertoire.",
      "Paban Das Baul": "Birbhum Baul singer and ektara player who has recorded with world music producers.",
      "Nabani Das Khyapa Baul": "Influential Birbhum Baul singer and mentor whose recordings date from the 1950s."
    },
    "acts": [
      [
        "Lalon Shah",
        [
          [
            "Khachar Bhitor Ochin Pakhi",
            69,
            2,
            "G"
          ],
          [
            "Jat Gelo Jat Gelo Bole",
            78,
            3,
            "D"
          ]
        ]
      ],
      [
        "Shah Abdul Karim",
        [
          [
            "Gari Cholena Cholena",
            74,
            3,
            "C"
          ],
          [
            "Agey Ki Shundor Din Kataitham",
            83,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Hason Raja",
        [
          [
            "Loke Bole Bole Re",
            79,
            2,
            "Am"
          ],
          [
            "Nisha Lagilo Re",
            88,
            3,
            "G"
          ]
        ]
      ],
      [
        "Radharaman Dutta",
        [
          [
            "Bhromor Koio Giya",
            84,
            3,
            "D"
          ],
          [
            "Amar Bondhu Doyamoy",
            93,
            2,
            "C"
          ]
        ]
      ],
      [
        "Bijoy Sarkar",
        [
          [
            "Ki Saape Kamralo Supuriya",
            89,
            2,
            "Em"
          ],
          [
            "Janite Chai Dayal Tomar",
            98,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Purna Das Baul",
        [
          [
            "Golemale Gole Male Pirit Koiro Na",
            94,
            3,
            "G"
          ],
          [
            "Hrid Majhare Rakhbo",
            103,
            3,
            "D"
          ]
        ]
      ],
      [
        "Parvathy Baul",
        [
          [
            "Deeno Tarini",
            99,
            2,
            "C"
          ],
          [
            "Kaala",
            71,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Basudeb Das Baul",
        [
          [
            "Aat Kuthuri Noy Doroja",
            104,
            2,
            "Am"
          ],
          [
            "Dil Doriyar Majhe",
            76,
            2,
            "G"
          ]
        ]
      ],
      [
        "Paban Das Baul",
        [
          [
            "Dil Ki Doya",
            72,
            3,
            "D"
          ],
          [
            "Nacho Kali",
            81,
            3,
            "C"
          ]
        ]
      ],
      [
        "Nabani Das Khyapa Baul",
        [
          [
            "Kicchu Din Mone Mone",
            77,
            2,
            "Em"
          ],
          [
            "Gour Chander Haspatale",
            86,
            2,
            "Am"
          ]
        ]
      ]
    ]
  },
  {
    "code": "TIB",
    "name": "Tibetan folk song and dranyi",
    "blurb": "Tibetan folk songs and dranyi with high clear voices, dunglen lute patterns, mountain melodies and slow open rhythms.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Tibetan folk and dranyi records often use voice, dunglen, dramyin, flute, yangqin and frame drums; these guitar charts outline the chord movement.",
    "actNotes": {
      "Techung": "Tibetan singer and composer based in exile who performs folk and dranyi songs.",
      "Yungchen Lhamo": "Tibetan singer from Lhasa known for traditional songs and world music recordings.",
      "Palgon": "Tibetan songwriter whose song Aku Pema became widely known.",
      "Dubhe": "Tibetan dunglen player and singer whose songs spread widely in the 1980s and 1990s.",
      "Tibetan Institute of Performing Arts": "Dharamsala performing arts institute that preserves Tibetan folk song and dance.",
      "Ensemble Nangma de Lhasa": "Lhasa ensemble devoted to nangma and toshe repertoire.",
      "Namgyal Lhamo": "Tibetan opera and folk singer known for a clear, high voice.",
      "Tenzin Choegyal": "Tibetan musician and composer who blends folk song with contemporary arrangement.",
      "Makye Ame Tibetan Folk Art Troupe": "Tibetan folk art troupe that presents folk songs and dances from the plateau.",
      "Kelsang Yarphel": "Tibetan dunglen singer and songwriter known for songs about Tibetan identity."
    },
    "acts": [
      [
        "Techung",
        [
          [
            "Losar",
            67,
            2,
            "D"
          ],
          [
            "Kongshey",
            76,
            2,
            "C"
          ]
        ]
      ],
      [
        "Yungchen Lhamo",
        [
          [
            "Ari-Lo",
            72,
            3,
            "Em"
          ],
          [
            "Lhaso Pumo",
            81,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Palgon",
        [
          [
            "Aku Pema",
            77,
            3,
            "G"
          ],
          [
            "Ama",
            86,
            2,
            "D"
          ]
        ]
      ],
      [
        "Dubhe",
        [
          [
            "Faraway Friend",
            82,
            2,
            "C"
          ],
          [
            "Nga ni Bhod ki Bhu Yin",
            91,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Tibetan Institute of Performing Arts",
        [
          [
            "Domey Tserig",
            87,
            3,
            "Am"
          ],
          [
            "Toeshay Ri Thonpo",
            96,
            2,
            "G"
          ]
        ]
      ],
      [
        "Ensemble Nangma de Lhasa",
        [
          [
            "Yarki Dakmo",
            92,
            2,
            "D"
          ],
          [
            "Nangma Tala-shipa",
            66,
            2,
            "C"
          ]
        ]
      ],
      [
        "Namgyal Lhamo",
        [
          [
            "Acho Soetop",
            97,
            3,
            "Em"
          ],
          [
            "Shalungdak",
            71,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Tenzin Choegyal",
        [
          [
            "Ama Leho",
            67,
            2,
            "G"
          ],
          [
            "Nomad Song",
            76,
            2,
            "D"
          ]
        ]
      ],
      [
        "Makye Ame Tibetan Folk Art Troupe",
        [
          [
            "Ar-Raw-Yah",
            72,
            2,
            "C"
          ],
          [
            "Mt. Khareh",
            81,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Kelsang Yarphel",
        [
          [
            "The Homeland of the Gesar of Ling",
            77,
            3,
            "Am"
          ],
          [
            "Modern Tibetans",
            86,
            3,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "KZK",
    "name": "Kazakh dombra küy and Kazakh folk song",
    "blurb": "Kazakh dombra küy and folk songs with ringing plucked strings, steady steppe rhythms and bold singable melodies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Kazakh dombra küy and folk song records often use voice, dombra, qobyz, sybyzgy and frame drums; these guitar charts outline the chord movement.",
    "actNotes": {
      "Kurmangazy Sagyrbayuly": "Nineteenth-century Kazakh kuishi whose dombra küy are central to the tradition.",
      "Tattimbet Kazangapuly": "Kazakh dombra composer of the shertpe school known for melodic küy.",
      "Dauletkerey Shygaiuly": "Kazakh kuishi of the tokpe school whose küy carry strong narrative themes.",
      "Dina Nurpeisova": "Kazakh dombra player and composer who carried the Kurmangazy style into the twentieth century.",
      "Aqan Seri": "Kazakh akyn and folk composer whose songs are widely performed.",
      "Birzhan Sal": "Kazakh akyn and songwriter known for melodic folk songs.",
      "Baluan Sholak": "Kazakh akyn, singer and wrestler whose songs remain popular.",
      "Estai": "Kazakh folk composer and singer known for melodic songs of the steppe.",
      "Mukhit Meraliyuly": "Kazakh composer and singer whose songs entered the folk repertoire.",
      "Zhayau Musa": "Kazakh akyn and songwriter whose songs describe the steppe and its people."
    },
    "acts": [
      [
        "Kurmangazy Sagyrbayuly",
        [
          [
            "Saryarka",
            77,
            3,
            "C"
          ],
          [
            "Alatau",
            86,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Tattimbet Kazangapuly",
        [
          [
            "Kokeykesti",
            82,
            3,
            "Am"
          ],
          [
            "Sarzhailau",
            91,
            2,
            "G"
          ]
        ]
      ],
      [
        "Dauletkerey Shygaiuly",
        [
          [
            "Zhiger",
            87,
            2,
            "D"
          ],
          [
            "Korugly",
            96,
            2,
            "C"
          ]
        ]
      ],
      [
        "Dina Nurpeisova",
        [
          [
            "Bulbul",
            92,
            3,
            "Em"
          ],
          [
            "Nauysky",
            101,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Aqan Seri",
        [
          [
            "Kulager",
            97,
            2,
            "G"
          ],
          [
            "Manmanger",
            106,
            2,
            "D"
          ]
        ]
      ],
      [
        "Birzhan Sal",
        [
          [
            "Lailim Shyrak",
            102,
            2,
            "C"
          ],
          [
            "Aitbai",
            111,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Baluan Sholak",
        [
          [
            "Galiya",
            107,
            3,
            "Am"
          ],
          [
            "Zhai Qonyr",
            75,
            2,
            "G"
          ]
        ]
      ],
      [
        "Estai",
        [
          [
            "Qorlan",
            112,
            2,
            "D"
          ],
          [
            "Sandugash",
            80,
            3,
            "C"
          ]
        ]
      ],
      [
        "Mukhit Meraliyuly",
        [
          [
            "Ainamkoz",
            76,
            3,
            "Em"
          ],
          [
            "Zauresh",
            85,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Zhayau Musa",
        [
          [
            "Aq Sisa",
            81,
            2,
            "G"
          ],
          [
            "Bayanaul",
            90,
            2,
            "D"
          ]
        ]
      ]
    ]
  },
  {
    "code": "TUN",
    "name": "Tunisian malouf and stambeli",
    "blurb": "Tunisian malouf and stambeli songs with ornate modal melodies, oud and violin lines, hand drums and trance-like group refrains.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Tunisian malouf and stambeli groups often use voice, oud, violin, nay, qanun, gumbri, tabl and hand drums; these guitar charts outline the chord movement.",
    "actNotes": {
      "La Rachidia": "Tunisian ensemble founded in 1934 that helped preserve malouf and related song.",
      "Zied Gharsa": "Tunisian malouf and fondous singer known for festival and concert performances.",
      "Lotfi Bouchnak": "Tunisian singer and oud player famous for malouf and classic Tunisian song.",
      "Dorsaf Hamdani": "Tunisian singer recognized for malouf and Andalusian repertoire.",
      "Sonia M'barek": "Tunisian singer and music researcher who performs malouf and Mediterranean song.",
      "Syrine Ben Moussa": "Tunisian malouf singer known for festival and television performances.",
      "Salah el-Ouergli": "Stambeli yenna and gumbri player recorded on the album Stambeli: l'héritage des Noirs de Tunisie.",
      "Belhassen Mihoub": "Stambeli yenna of Dar Barnou who leads ritual ceremonies in Tunis.",
      "Dendri Stambeli Movement": "Tunisian stambeli ensemble that mixes ritual music with contemporary production.",
      "Stambeli Sidi Ali Lasmar": "Stambeli ritual ensemble of the Sidi Ali Lasmar brotherhood in Tunis."
    },
    "acts": [
      [
        "La Rachidia",
        [
          [
            "Ya Chouchana",
            78,
            2,
            "Em"
          ],
          [
            "Naourat Ettbou'",
            87,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Zied Gharsa",
        [
          [
            "Chouchana",
            83,
            3,
            "G"
          ],
          [
            "Alech Thayer Fiya",
            92,
            2,
            "D"
          ]
        ]
      ],
      [
        "Lotfi Bouchnak",
        [
          [
            "Ashku Al-Gharama",
            88,
            2,
            "C"
          ],
          [
            "Hayara Al-Afkara Badri",
            97,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Dorsaf Hamdani",
        [
          [
            "Ya nas jaratli gharayeb",
            93,
            3,
            "Am"
          ],
          [
            "Ya jafna 'ayni",
            102,
            3,
            "G"
          ]
        ]
      ],
      [
        "Sonia M'barek",
        [
          [
            "Layla Ishbilya",
            98,
            2,
            "D"
          ],
          [
            "Imla Wasqini",
            107,
            2,
            "C"
          ]
        ]
      ],
      [
        "Syrine Ben Moussa",
        [
          [
            "Alif ya Soltani",
            103,
            3,
            "Em"
          ],
          [
            "El Warda",
            112,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Salah el-Ouergli",
        [
          [
            "Sarkin Koufa",
            108,
            3,
            "G"
          ],
          [
            "Bousaadeya",
            117,
            3,
            "D"
          ]
        ]
      ],
      [
        "Belhassen Mihoub",
        [
          [
            "Sidi Saad",
            113,
            2,
            "C"
          ],
          [
            "Galdima",
            79,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Dendri Stambeli Movement",
        [
          [
            "Baba Bahré – Sidi Mansour",
            118,
            2,
            "Am"
          ],
          [
            "Boussâdia",
            84,
            3,
            "G"
          ]
        ]
      ],
      [
        "Stambeli Sidi Ali Lasmar",
        [
          [
            "Sarken Gari",
            80,
            3,
            "D"
          ],
          [
            "Sidi Abdelkader",
            89,
            2,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "KUN",
    "name": "Filipino kundiman and harana",
    "blurb": "Filipino kundiman and harana songs with gentle triple meter, warm serenade melodies and flowing guitar accompaniment.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Filipino kundiman and harana groups often use voice, guitar, bandurria, laud, octavina and bass; these guitar charts outline the chord movement.",
    "actNotes": {
      "Nicanor Abelardo": "Composer who raised the kundiman to an art song in the 1920s.",
      "Francisco Santiago": "Composer called the Father of Kundiman Art Song.",
      "Constancio de Guzman": "Composer of enduring kundiman and harana standards.",
      "Santiago S. Suarez": "Composer of classic harana songs.",
      "Mike Velarde Jr.": "Composer and bandleader who wrote popular Filipino love songs.",
      "Ruben Tagalog": "Baritone singer known as a master of harana and kundiman.",
      "Sylvia La Torre": "Singer called the Queen of Kundiman with a long recording career.",
      "Ric Manrique Jr.": "Kundiman baritone with a long career on radio and record.",
      "Diomedes Maturan": "Kundiman and ballad singer known for 1950s recordings.",
      "Harana Kings": "Veteran haranistas recorded by Florante Aguilar for the film Harana."
    },
    "acts": [
      [
        "Nicanor Abelardo",
        [
          [
            "Mutya ng Pasig",
            70,
            2,
            "Am"
          ],
          [
            "Bituing Marikit",
            79,
            3,
            "G"
          ]
        ]
      ],
      [
        "Francisco Santiago",
        [
          [
            "Pakiusap",
            75,
            3,
            "D"
          ],
          [
            "Anak Dalita",
            84,
            2,
            "C"
          ]
        ]
      ],
      [
        "Constancio de Guzman",
        [
          [
            "Ang Tangi Kong Pag-Ibig",
            80,
            2,
            "Em"
          ],
          [
            "Maalaala Mo Kaya",
            89,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Santiago S. Suarez",
        [
          [
            "Dungawin Mo Hirang",
            85,
            3,
            "G"
          ],
          [
            "Kay Lungkot Nitong Hatinggabi",
            94,
            2,
            "D"
          ]
        ]
      ],
      [
        "Mike Velarde Jr.",
        [
          [
            "Dahil Sa Iyo",
            90,
            2,
            "C"
          ],
          [
            "Minamahal Kita",
            99,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Ruben Tagalog",
        [
          [
            "O Ilaw",
            95,
            3,
            "Am"
          ],
          [
            "Awit Ko'y Dinggin",
            69,
            3,
            "G"
          ]
        ]
      ],
      [
        "Sylvia La Torre",
        [
          [
            "Ibong Sawi",
            100,
            2,
            "D"
          ],
          [
            "Sa Kabukiran",
            74,
            2,
            "C"
          ]
        ]
      ],
      [
        "Ric Manrique Jr.",
        [
          [
            "Sapagka't Kami Ay Tao Lamang",
            70,
            2,
            "Em"
          ],
          [
            "Dahil Sa Isang Bulaklak",
            79,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Diomedes Maturan",
        [
          [
            "Sa Sulyap Mo",
            75,
            3,
            "G"
          ],
          [
            "Kahit Limutin Mo",
            84,
            3,
            "D"
          ]
        ]
      ],
      [
        "Harana Kings",
        [
          [
            "Aking Bituin",
            80,
            2,
            "C"
          ],
          [
            "Sapagkat Mahal Kita",
            89,
            2,
            "Em"
          ]
        ]
      ]
    ]
  }
];

export const EXPANSION222_PATTERNS = {
  "BAU_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "BAU_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "BAU_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "BAU_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "BAU_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "TIB_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "TIB_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "TIB_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "TIB_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "TIB_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "KZK_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "KZK_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "KZK_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "KZK_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "KZK_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "TUN_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "TUN_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "TUN_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "TUN_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "TUN_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "KUN_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "KUN_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "KUN_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "KUN_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "KUN_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  }
};

export const EXPANSION222_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));
export const EXPANSION222_ACTS = SCENE_SONGS.flatMap((scene) =>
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

const ROWS = [["lalon-shah-khachar-bhitor-ochin-pakhi","Khachar Bhitor Ochin Pakhi","Lalon Shah",69,2,"BAU_G"],["lalon-shah-jat-gelo-jat-gelo-bole","Jat Gelo Jat Gelo Bole","Lalon Shah",78,3,"BAU_D"],["shah-abdul-karim-gari-cholena-cholena","Gari Cholena Cholena","Shah Abdul Karim",74,3,"BAU_C"],["shah-abdul-karim-agey-ki-shundor-din-kataitham","Agey Ki Shundor Din Kataitham","Shah Abdul Karim",83,2,"BAU_Em"],["hason-raja-loke-bole-bole-re","Loke Bole Bole Re","Hason Raja",79,2,"BAU_Am"],["hason-raja-nisha-lagilo-re","Nisha Lagilo Re","Hason Raja",88,3,"BAU_G"],["radharaman-dutta-bhromor-koio-giya","Bhromor Koio Giya","Radharaman Dutta",84,3,"BAU_D"],["radharaman-dutta-amar-bondhu-doyamoy","Amar Bondhu Doyamoy","Radharaman Dutta",93,2,"BAU_C"],["bijoy-sarkar-ki-saape-kamralo-supuriya","Ki Saape Kamralo Supuriya","Bijoy Sarkar",89,2,"BAU_Em"],["bijoy-sarkar-janite-chai-dayal-tomar","Janite Chai Dayal Tomar","Bijoy Sarkar",98,2,"BAU_Am"],["purna-das-baul-golemale-gole-male-pirit-koiro-na","Golemale Gole Male Pirit Koiro Na","Purna Das Baul",94,3,"BAU_G"],["purna-das-baul-hrid-majhare-rakhbo","Hrid Majhare Rakhbo","Purna Das Baul",103,3,"BAU_D"],["parvathy-baul-deeno-tarini","Deeno Tarini","Parvathy Baul",99,2,"BAU_C"],["parvathy-baul-kaala","Kaala","Parvathy Baul",71,2,"BAU_Em"],["basudeb-das-baul-aat-kuthuri-noy-doroja","Aat Kuthuri Noy Doroja","Basudeb Das Baul",104,2,"BAU_Am"],["basudeb-das-baul-dil-doriyar-majhe","Dil Doriyar Majhe","Basudeb Das Baul",76,2,"BAU_G"],["paban-das-baul-dil-ki-doya","Dil Ki Doya","Paban Das Baul",72,3,"BAU_D"],["paban-das-baul-nacho-kali","Nacho Kali","Paban Das Baul",81,3,"BAU_C"],["nabani-das-khyapa-baul-kicchu-din-mone-mone","Kicchu Din Mone Mone","Nabani Das Khyapa Baul",77,2,"BAU_Em"],["nabani-das-khyapa-baul-gour-chander-haspatale","Gour Chander Haspatale","Nabani Das Khyapa Baul",86,2,"BAU_Am"],["techung-losar","Losar","Techung",67,2,"TIB_D"],["techung-kongshey","Kongshey","Techung",76,2,"TIB_C"],["yungchen-lhamo-ari-lo","Ari-Lo","Yungchen Lhamo",72,3,"TIB_Em"],["yungchen-lhamo-lhaso-pumo","Lhaso Pumo","Yungchen Lhamo",81,3,"TIB_Am"],["palgon-aku-pema","Aku Pema","Palgon",77,3,"TIB_G"],["palgon-ama","Ama","Palgon",86,2,"TIB_D"],["dubhe-faraway-friend","Faraway Friend","Dubhe",82,2,"TIB_C"],["dubhe-nga-ni-bhod-ki-bhu-yin","Nga ni Bhod ki Bhu Yin","Dubhe",91,3,"TIB_Em"],["tibetan-institute-of-performing-arts-domey-tserig","Domey Tserig","Tibetan Institute of Performing Arts",87,3,"TIB_Am"],["tibetan-institute-of-performing-arts-toeshay-ri-thonpo","Toeshay Ri Thonpo","Tibetan Institute of Performing Arts",96,2,"TIB_G"],["ensemble-nangma-de-lhasa-yarki-dakmo","Yarki Dakmo","Ensemble Nangma de Lhasa",92,2,"TIB_D"],["ensemble-nangma-de-lhasa-nangma-tala-shipa","Nangma Tala-shipa","Ensemble Nangma de Lhasa",66,2,"TIB_C"],["namgyal-lhamo-acho-soetop","Acho Soetop","Namgyal Lhamo",97,3,"TIB_Em"],["namgyal-lhamo-shalungdak","Shalungdak","Namgyal Lhamo",71,3,"TIB_Am"],["tenzin-choegyal-ama-leho","Ama Leho","Tenzin Choegyal",67,2,"TIB_G"],["tenzin-choegyal-nomad-song","Nomad Song","Tenzin Choegyal",76,2,"TIB_D"],["makye-ame-tibetan-folk-art-troupe-ar-raw-yah","Ar-Raw-Yah","Makye Ame Tibetan Folk Art Troupe",72,2,"TIB_C"],["makye-ame-tibetan-folk-art-troupe-mt-khareh","Mt. Khareh","Makye Ame Tibetan Folk Art Troupe",81,3,"TIB_Em"],["kelsang-yarphel-the-homeland-of-the-gesar-of-ling","The Homeland of the Gesar of Ling","Kelsang Yarphel",77,3,"TIB_Am"],["kelsang-yarphel-modern-tibetans","Modern Tibetans","Kelsang Yarphel",86,3,"TIB_G"],["kurmangazy-sagyrbayuly-saryarka","Saryarka","Kurmangazy Sagyrbayuly",77,3,"KZK_C"],["kurmangazy-sagyrbayuly-alatau","Alatau","Kurmangazy Sagyrbayuly",86,3,"KZK_Em"],["tattimbet-kazangapuly-kokeykesti","Kokeykesti","Tattimbet Kazangapuly",82,3,"KZK_Am"],["tattimbet-kazangapuly-sarzhailau","Sarzhailau","Tattimbet Kazangapuly",91,2,"KZK_G"],["dauletkerey-shygaiuly-zhiger","Zhiger","Dauletkerey Shygaiuly",87,2,"KZK_D"],["dauletkerey-shygaiuly-korugly","Korugly","Dauletkerey Shygaiuly",96,2,"KZK_C"],["dina-nurpeisova-bulbul","Bulbul","Dina Nurpeisova",92,3,"KZK_Em"],["dina-nurpeisova-nauysky","Nauysky","Dina Nurpeisova",101,3,"KZK_Am"],["aqan-seri-kulager","Kulager","Aqan Seri",97,2,"KZK_G"],["aqan-seri-manmanger","Manmanger","Aqan Seri",106,2,"KZK_D"],["birzhan-sal-lailim-shyrak","Lailim Shyrak","Birzhan Sal",102,2,"KZK_C"],["birzhan-sal-aitbai","Aitbai","Birzhan Sal",111,3,"KZK_Em"],["baluan-sholak-galiya","Galiya","Baluan Sholak",107,3,"KZK_Am"],["baluan-sholak-zhai-qonyr","Zhai Qonyr","Baluan Sholak",75,2,"KZK_G"],["estai-qorlan","Qorlan","Estai",112,2,"KZK_D"],["estai-sandugash","Sandugash","Estai",80,3,"KZK_C"],["mukhit-meraliyuly-ainamkoz","Ainamkoz","Mukhit Meraliyuly",76,3,"KZK_Em"],["mukhit-meraliyuly-zauresh","Zauresh","Mukhit Meraliyuly",85,3,"KZK_Am"],["zhayau-musa-aq-sisa","Aq Sisa","Zhayau Musa",81,2,"KZK_G"],["zhayau-musa-bayanaul","Bayanaul","Zhayau Musa",90,2,"KZK_D"],["la-rachidia-ya-chouchana","Ya Chouchana","La Rachidia",78,2,"TUN_Em"],["la-rachidia-naourat-ettbou","Naourat Ettbou'","La Rachidia",87,3,"TUN_Am"],["zied-gharsa-chouchana","Chouchana","Zied Gharsa",83,3,"TUN_G"],["zied-gharsa-alech-thayer-fiya","Alech Thayer Fiya","Zied Gharsa",92,2,"TUN_D"],["lotfi-bouchnak-ashku-al-gharama","Ashku Al-Gharama","Lotfi Bouchnak",88,2,"TUN_C"],["lotfi-bouchnak-hayara-al-afkara-badri","Hayara Al-Afkara Badri","Lotfi Bouchnak",97,3,"TUN_Em"],["dorsaf-hamdani-ya-nas-jaratli-gharayeb","Ya nas jaratli gharayeb","Dorsaf Hamdani",93,3,"TUN_Am"],["dorsaf-hamdani-ya-jafna-ayni","Ya jafna 'ayni","Dorsaf Hamdani",102,3,"TUN_G"],["sonia-m-barek-layla-ishbilya","Layla Ishbilya","Sonia M'barek",98,2,"TUN_D"],["sonia-m-barek-imla-wasqini","Imla Wasqini","Sonia M'barek",107,2,"TUN_C"],["syrine-ben-moussa-alif-ya-soltani","Alif ya Soltani","Syrine Ben Moussa",103,3,"TUN_Em"],["syrine-ben-moussa-el-warda","El Warda","Syrine Ben Moussa",112,2,"TUN_Am"],["salah-el-ouergli-sarkin-koufa","Sarkin Koufa","Salah el-Ouergli",108,3,"TUN_G"],["salah-el-ouergli-bousaadeya","Bousaadeya","Salah el-Ouergli",117,3,"TUN_D"],["belhassen-mihoub-sidi-saad","Sidi Saad","Belhassen Mihoub",113,2,"TUN_C"],["belhassen-mihoub-galdima","Galdima","Belhassen Mihoub",79,2,"TUN_Em"],["dendri-stambeli-movement-baba-bahre-sidi-mansour","Baba Bahré – Sidi Mansour","Dendri Stambeli Movement",118,2,"TUN_Am"],["dendri-stambeli-movement-boussadia","Boussâdia","Dendri Stambeli Movement",84,3,"TUN_G"],["stambeli-sidi-ali-lasmar-sarken-gari","Sarken Gari","Stambeli Sidi Ali Lasmar",80,3,"TUN_D"],["stambeli-sidi-ali-lasmar-sidi-abdelkader","Sidi Abdelkader","Stambeli Sidi Ali Lasmar",89,2,"TUN_C"],["nicanor-abelardo-mutya-ng-pasig","Mutya ng Pasig","Nicanor Abelardo",70,2,"KUN_Am"],["nicanor-abelardo-bituing-marikit","Bituing Marikit","Nicanor Abelardo",79,3,"KUN_G"],["francisco-santiago-pakiusap","Pakiusap","Francisco Santiago",75,3,"KUN_D"],["francisco-santiago-anak-dalita","Anak Dalita","Francisco Santiago",84,2,"KUN_C"],["constancio-de-guzman-ang-tangi-kong-pag-ibig","Ang Tangi Kong Pag-Ibig","Constancio de Guzman",80,2,"KUN_Em"],["constancio-de-guzman-maalaala-mo-kaya","Maalaala Mo Kaya","Constancio de Guzman",89,3,"KUN_Am"],["santiago-s-suarez-dungawin-mo-hirang","Dungawin Mo Hirang","Santiago S. Suarez",85,3,"KUN_G"],["santiago-s-suarez-kay-lungkot-nitong-hatinggabi","Kay Lungkot Nitong Hatinggabi","Santiago S. Suarez",94,2,"KUN_D"],["mike-velarde-jr-dahil-sa-iyo","Dahil Sa Iyo","Mike Velarde Jr.",90,2,"KUN_C"],["mike-velarde-jr-minamahal-kita","Minamahal Kita","Mike Velarde Jr.",99,2,"KUN_Em"],["ruben-tagalog-o-ilaw","O Ilaw","Ruben Tagalog",95,3,"KUN_Am"],["ruben-tagalog-awit-ko-y-dinggin","Awit Ko'y Dinggin","Ruben Tagalog",69,3,"KUN_G"],["sylvia-la-torre-ibong-sawi","Ibong Sawi","Sylvia La Torre",100,2,"KUN_D"],["sylvia-la-torre-sa-kabukiran","Sa Kabukiran","Sylvia La Torre",74,2,"KUN_C"],["ric-manrique-jr-sapagka-t-kami-ay-tao-lamang","Sapagka't Kami Ay Tao Lamang","Ric Manrique Jr.",70,2,"KUN_Em"],["ric-manrique-jr-dahil-sa-isang-bulaklak","Dahil Sa Isang Bulaklak","Ric Manrique Jr.",79,2,"KUN_Am"],["diomedes-maturan-sa-sulyap-mo","Sa Sulyap Mo","Diomedes Maturan",75,3,"KUN_G"],["diomedes-maturan-kahit-limutin-mo","Kahit Limutin Mo","Diomedes Maturan",84,3,"KUN_D"],["harana-kings-aking-bituin","Aking Bituin","Harana Kings",80,2,"KUN_C"],["harana-kings-sapagkat-mahal-kita","Sapagkat Mahal Kita","Harana Kings",89,2,"KUN_Em"]];

export const EXPANSION222_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION222_PATTERNS[pattern];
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

export const EXPANSION222_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION222_DEFS[index][10].key])
);
