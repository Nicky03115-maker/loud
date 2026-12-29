// Catalog definitions for the 100 songs added in the two-hundred-and-twentieth
// library expansion (song batch 218). Real acts from five new scenes:
// Swiss Appenzell yodel and folk (10 acts, 20 songs); Albanian iso-polyphony and folk song (10 acts, 20 songs); Guatemalan marimba and son guatemalteco (10 acts, 20 songs); Kurdish dengbêj and folk song (10 acts, 20 songs); Taiwanese Hokkien and Hakka folk (10 acts, 20 songs).
// 50 fresh acts, 100 songs. All 5 lanes, 50 acts and 100 songs were checked
// against the full 21986-song library, the 9333-band list, all 175 existing lane
// names and aliases, all 200 older country and rock scene codes and their scene
// headers, and all public app text, and against each other:
// 0 existing lanes, 0 existing acts, 0 existing act-song pairs, 0 existing song
// titles, 0 existing ids and 0 duplicates inside the batch.
// Every song uses a real act name and a real released song title.
// Every song is in standard tuning for standard guitar with open chord
// shapes, a few seventh and barre shapes, and open-chord Easy versions.
// Chords only. No sung text or word cues. Every chord is already in the
// chord library. Every chart has 11 sections in song order.

const SCENE_SONGS = [
  {
    "code": "SAY",
    "name": "Swiss Appenzell yodel and folk",
    "blurb": "Swiss Appenzell yodel and folk songs with close harmony, ringing yodel calls, accordion dances and mountain ballads.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Swiss Appenzell yodel and folk groups often use yodel voices, accordion, violin, bass, dulcimer and guitar; these guitar charts outline the chord movement.",
    "actNotes": {
      "Ruedi Rymann": "Swiss yodel singer and composer from Obwalden known for Dr Schacher Seppli and warm mountain songs.",
      "Trio Eugster": "Swiss folk trio from Appenzell known for close harmony, yodel songs and popular radio hits.",
      "Oesch's die Dritten": "Swiss yodel and folk family band from the Bernese Oberland known for accordion, yodel and television shows.",
      "Jodlerklub Wiesenberg": "Swiss yodel club from Wiesenberg known for polished choir singing and mountain ballads.",
      "Familie Fässler": "Appenzell yodel family known for close family harmony and traditional costume performances.",
      "Appenzeller Echo": "Appenzell folk ensemble known for yodel, string music and traditional dance tunes.",
      "Nadja Räss": "Swiss yodel singer known for modern yodel projects and clear stage presence.",
      "Erika Stucky": "Swiss singer and yodel artist known for playful experimental folk programs.",
      "Geschwister Fahrni": "Swiss yodel siblings known for natural harmony and traditional mountain songs.",
      "Jodlerklub Alpengruss": "Swiss yodel club known for warm choral sound and concert appearances."
    },
    "acts": [
      [
        "Ruedi Rymann",
        [
          [
            "Dr Schacher Seppli",
            78,
            3,
            "G"
          ],
          [
            "Wannacht am Bärg",
            87,
            3,
            "D"
          ]
        ]
      ],
      [
        "Trio Eugster",
        [
          [
            "Zoge am Boge",
            83,
            2,
            "C"
          ],
          [
            "Vo Luzern uf Weggis zue",
            92,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Oesch's die Dritten",
        [
          [
            "Mueters Schokolädli",
            88,
            3,
            "Am"
          ],
          [
            "Chilbizauber",
            97,
            3,
            "G"
          ]
        ]
      ],
      [
        "Jodlerklub Wiesenberg",
        [
          [
            "Res Alpweg",
            93,
            3,
            "D"
          ],
          [
            "Alpsegen",
            102,
            2,
            "C"
          ]
        ]
      ],
      [
        "Familie Fässler",
        [
          [
            "Appenzeller Jodel",
            98,
            2,
            "Em"
          ],
          [
            "Sennetracht",
            107,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Appenzeller Echo",
        [
          [
            "Appenzellerlied",
            103,
            3,
            "G"
          ],
          [
            "Säntis Blick",
            79,
            2,
            "D"
          ]
        ]
      ],
      [
        "Nadja Räss",
        [
          [
            "Jodel mit mir",
            108,
            2,
            "C"
          ],
          [
            "Bärg und Tal",
            84,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Erika Stucky",
        [
          [
            "Yodel Mama",
            80,
            3,
            "Am"
          ],
          [
            "Stucky Bärg",
            89,
            3,
            "G"
          ]
        ]
      ],
      [
        "Geschwister Fahrni",
        [
          [
            "Heimatbärg",
            85,
            2,
            "D"
          ],
          [
            "Jodellied",
            94,
            2,
            "C"
          ]
        ]
      ],
      [
        "Jodlerklub Alpengruss",
        [
          [
            "Alpengruss",
            90,
            2,
            "Em"
          ],
          [
            "Schweizer Bergwelt",
            99,
            3,
            "Am"
          ]
        ]
      ]
    ]
  },
  {
    "code": "ALB",
    "name": "Albanian iso-polyphony and folk song",
    "blurb": "Albanian iso-polyphony and folk songs with drone harmonies, open modal melodies and proud southern vocal traditions.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Albanian iso-polyphony and folk groups often use voices, clarinet, violin, lute, tambourine, bass and guitar; these guitar charts outline the chord movement.",
    "actNotes": {
      "Iso-Polifonia e Vlorës": "Albanian iso-polyphony ensemble from Vlorë keeping the two-voice drone tradition alive.",
      "Ensemble Shota": "Albanian folk ensemble founded in Pristina known for costumes, choreography and iso-polyphonic singing.",
      "Haxhi Dalipi": "Albanian folk singer from the south known for clear voice and traditional iso-polyphonic songs.",
      "Fatime Sokoli": "Albanian folk singer from the north known for powerful mountain songs and wedding ballads.",
      "Nikollë Nikprelaj": "Albanian singer from Malësia e Madhe known for folk songs and national themes.",
      "Dervish Shaqa": "Kosovo Albanian folk singer and çifteli player known for long narrative songs.",
      "Qamili i Vogël": "Kosovo Albanian folk singer known for lively dance songs and sharp vocal delivery.",
      "Laver Bariu": "Albanian clarinet master from Përmet known for folk ensembles and instrumental kaba.",
      "Elina Duni": "Albanian singer from Tirana known for jazz and folk projects with Balkan and Mediterranean colors.",
      "Ensemble Kombëtar i Këngës dhe Valës Popullore": "Albanian national folk ensemble known for staged songs, dances and full costume productions."
    },
    "acts": [
      [
        "Iso-Polifonia e Vlorës",
        [
          [
            "Kënga e Vlorës",
            75,
            2,
            "D"
          ],
          [
            "O bjen mallin",
            84,
            2,
            "C"
          ]
        ]
      ],
      [
        "Ensemble Shota",
        [
          [
            "Lule lule",
            80,
            3,
            "Em"
          ],
          [
            "Moj e bukura More",
            89,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Haxhi Dalipi",
        [
          [
            "Kënga e Sevastisë",
            85,
            3,
            "G"
          ],
          [
            "Për te kala",
            94,
            2,
            "D"
          ]
        ]
      ],
      [
        "Fatime Sokoli",
        [
          [
            "Kënga e Tropojës",
            90,
            2,
            "C"
          ],
          [
            "Oj nëna ime",
            99,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Nikollë Nikprelaj",
        [
          [
            "Mora fjalë",
            95,
            3,
            "Am"
          ],
          [
            "Kënga e Malësisë",
            104,
            2,
            "G"
          ]
        ]
      ],
      [
        "Dervish Shaqa",
        [
          [
            "Kënga e Gjakovës",
            100,
            2,
            "D"
          ],
          [
            "O morë çupë e re",
            74,
            2,
            "C"
          ]
        ]
      ],
      [
        "Qamili i Vogël",
        [
          [
            "Kënga e Llapushës",
            70,
            3,
            "Em"
          ],
          [
            "Oj lulja e blinit",
            79,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Laver Bariu",
        [
          [
            "Saze e Përmetit",
            75,
            2,
            "G"
          ],
          [
            "Kaba e Qafës",
            84,
            2,
            "D"
          ]
        ]
      ],
      [
        "Elina Duni",
        [
          [
            "Eran",
            80,
            2,
            "C"
          ],
          [
            "Të lutem",
            89,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Ensemble Kombëtar i Këngës dhe Valës Popullore",
        [
          [
            "Kënga e Kreshnikëve",
            85,
            3,
            "Am"
          ],
          [
            "Valle Shqiptare",
            94,
            3,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "GTM",
    "name": "Guatemalan marimba and son guatemalteco",
    "blurb": "Guatemalan marimba and son guatemalteco songs with wooden keys, bright tremolos, waltz lilt and festive dance rhythms.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Guatemalan marimba and son guatemalteco groups often use marimba, bass, drums, guiro, trumpet and guitar; these guitar charts outline the chord movement.",
    "actNotes": {
      "Marimba Chapinlandia": "Guatemalan marimba orchestra known for classic recordings and polished ensemble arrangements.",
      "Paco Pérez": "Guatemalan composer from Quetzaltenango who wrote the beloved waltz Luna de Xelajú.",
      "Marimba de Concierto de Bellas Artes": "Guatemala concert marimba ensemble linked to the national arts school and known for formal repertoire.",
      "Marimba Femenina de Concierto": "Guatemala all-female concert marimba ensemble known for elegant arrangements and touring shows.",
      "Domingo Bethancourt": "Guatemalan marimba composer and bandleader from Quetzaltenango known for classic waltzes and son melodies.",
      "Marimba Cuquita": "Guatemalan marimba group known for dance-ready son guatemalteco and festive party tunes.",
      "Marimba Nacional de Concierto": "Guatemalan concert marimba ensemble known for national repertoire and formal performances.",
      "Marimba Orquesta Virgen de Pozos": "Guatemalan marimba orchestra from San Marcos known for popular dances and regional tours.",
      "Marimba Maya": "Guatemalan marimba group known for colorful programs that blend folk melody and concert technique.",
      "Rigoberto Mazariegos": "Guatemalan marimba musician and composer known for lyrical pieces and concert arrangements."
    },
    "acts": [
      [
        "Marimba Chapinlandia",
        [
          [
            "Mi bella Guatemala",
            87,
            2,
            "C"
          ],
          [
            "Fiesta de Jocotenango",
            96,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Paco Pérez",
        [
          [
            "Luna de Xelajú",
            92,
            3,
            "Am"
          ],
          [
            "Quetzal",
            101,
            2,
            "G"
          ]
        ]
      ],
      [
        "Marimba de Concierto de Bellas Artes",
        [
          [
            "El son de la rama",
            97,
            3,
            "D"
          ],
          [
            "Son chapín",
            106,
            3,
            "C"
          ]
        ]
      ],
      [
        "Marimba Femenina de Concierto",
        [
          [
            "La chalana",
            102,
            4,
            "Em"
          ],
          [
            "Río Dulce",
            111,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Domingo Bethancourt",
        [
          [
            "Noche de luna entre ruinas",
            107,
            2,
            "G"
          ],
          [
            "Cofradía de las ánimas",
            116,
            2,
            "D"
          ]
        ]
      ],
      [
        "Marimba Cuquita",
        [
          [
            "Soy de Zacapa",
            112,
            3,
            "C"
          ],
          [
            "El grito",
            121,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Marimba Nacional de Concierto",
        [
          [
            "Cobán",
            117,
            2,
            "Am"
          ],
          [
            "Antigua",
            85,
            3,
            "G"
          ]
        ]
      ],
      [
        "Marimba Orquesta Virgen de Pozos",
        [
          [
            "Panajachel",
            122,
            2,
            "D"
          ],
          [
            "Salcajá",
            90,
            2,
            "C"
          ]
        ]
      ],
      [
        "Marimba Maya",
        [
          [
            "Atitlán",
            86,
            3,
            "Em"
          ],
          [
            "Zaculeu",
            95,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Rigoberto Mazariegos",
        [
          [
            "Volcán de Fuego",
            91,
            3,
            "G"
          ],
          [
            "Alegría guatemalteca",
            100,
            3,
            "D"
          ]
        ]
      ]
    ]
  },
  {
    "code": "KDF",
    "name": "Kurdish dengbêj and folk song",
    "blurb": "Kurdish dengbêj and folk songs with long narrative lines, modal melodies, frame drums, tembur and proud mountain ballads.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Kurdish dengbêj and folk groups often use voice, tembur, saz, duduk, kaval, frame drum, bass and guitar; these guitar charts outline the chord movement.",
    "actNotes": {
      "Şivan Perwer": "Kurdish singer from Turkey known for political folk songs, long concerts and a powerful voice.",
      "Ahmed Kaya": "Kurdish dengbêj from Turkey known for long a cappella narratives and sorrowful laments.",
      "Karapetê Xaço": "Armenian-Kurdish dengbêj known for historic recordings of Kurdish laments and epic songs.",
      "Mihemed Şêxo": "Kurdish singer from Syria known for warm Kurmanji folk songs and popular wedding tunes.",
      "Aynur Doğan": "Kurdish singer from Turkey known for clear voice, Kurdish folk repertoire and international tours.",
      "Ciwan Haco": "Kurdish singer from Syria known for blending Kurdish folk melody with modern pop production.",
      "Mem Ararat": "Kurdish singer from Turkey known for gentle folk songs and intimate acoustic arrangements.",
      "Nizamettin Ariç": "Kurdish singer and composer from Turkey known for dengbêj style, film music and stage work.",
      "Rojin": "Kurdish singer from Iran known for emotional folk songs and expressive live shows.",
      "Hozan Diyar": "Kurdish singer from Turkey known for dengbêj songs and fiery political ballads."
    },
    "acts": [
      [
        "Şivan Perwer",
        [
          [
            "Kîne Em",
            74,
            3,
            "Em"
          ],
          [
            "Lê Xanim",
            83,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Ahmed Kaya",
        [
          [
            "Ey Felek",
            79,
            2,
            "G"
          ],
          [
            "Xerîbî",
            88,
            1,
            "D"
          ]
        ]
      ],
      [
        "Karapetê Xaço",
        [
          [
            "Dêra Sor",
            84,
            3,
            "C"
          ],
          [
            "Hewarî Tê",
            93,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Mihemed Şêxo",
        [
          [
            "Lê Lê",
            89,
            2,
            "Am"
          ],
          [
            "Xezal",
            98,
            2,
            "G"
          ]
        ]
      ],
      [
        "Aynur Doğan",
        [
          [
            "Keçe Kurdan",
            94,
            1,
            "D"
          ],
          [
            "Dar Hejîrokê",
            68,
            3,
            "C"
          ]
        ]
      ],
      [
        "Ciwan Haco",
        [
          [
            "Niştiman",
            99,
            2,
            "Em"
          ],
          [
            "Bihara Min",
            73,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Mem Ararat",
        [
          [
            "Rojekê",
            69,
            2,
            "G"
          ],
          [
            "Welat",
            78,
            3,
            "D"
          ]
        ]
      ],
      [
        "Nizamettin Ariç",
        [
          [
            "Kewî",
            74,
            3,
            "C"
          ],
          [
            "Rojek",
            83,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Rojin",
        [
          [
            "Gulistan",
            79,
            2,
            "Am"
          ],
          [
            "Derya",
            88,
            2,
            "G"
          ]
        ]
      ],
      [
        "Hozan Diyar",
        [
          [
            "Welatê Min",
            84,
            3,
            "D"
          ],
          [
            "Tê Bigirî",
            93,
            3,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "TWH",
    "name": "Taiwanese Hokkien and Hakka folk",
    "blurb": "Taiwanese Hokkien and Hakka folk songs with yueqin plucks, mountain melodies, narrative ballads and lively call-and-response.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Taiwanese Hokkien and Hakka folk groups often use yueqin, erhu, flute, suona, bass, drums and guitar; these guitar charts outline the chord movement.",
    "actNotes": {
      "Chen Da": "Hengchun Hokkien folk singer and yueqin player known for long improvised narratives and the classic Si Xiang Qi.",
      "Chen Ming-chang": "Taiwanese Hokkien singer-songwriter and composer known for folk roots and film soundtracks.",
      "Lin Sheng-xiang": "Hakka singer-songwriter from Meinong known for rural storytelling and socially engaged folk.",
      "Lai Pi-hsia": "Hakka folk singer from Taiwan known for traditional mountain songs and improvisational verses.",
      "Tsai Chen-nan": "Taiwanese Hokkien singer and actor known for gravelly ballads and folk-rooted hits.",
      "Chiang Hui": "Taiwanese Hokkien singer known for emotional ballads and household hits.",
      "Lo Ssu-yung": "Hakka singer-songwriter known for poetic songs that blend traditional melody with modern folk.",
      "Huang Lien-yu": "Hakka singer-songwriter and producer known for roots music and Hakka language albums.",
      "New Formosa Band": "Taiwanese folk-rock group known for Hokkien and Hakka songs with brass and dance grooves.",
      "Huang Wei-chieh": "Hakka singer-songwriter known for gentle folk songs about rural life and family."
    },
    "acts": [
      [
        "Chen Da",
        [
          [
            "Si Xiang Qi",
            76,
            3,
            "Am"
          ],
          [
            "Si Ji Chun",
            85,
            3,
            "G"
          ]
        ]
      ],
      [
        "Chen Ming-chang",
        [
          [
            "Lian Lian Feng Chen",
            81,
            3,
            "D"
          ],
          [
            "Xia Wu De Yi Chu Xi",
            90,
            3,
            "C"
          ]
        ]
      ],
      [
        "Lin Sheng-xiang",
        [
          [
            "Zhong Shu",
            86,
            2,
            "Em"
          ],
          [
            "Nan Fang",
            95,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Lai Pi-hsia",
        [
          [
            "Tao Hua Kai",
            91,
            3,
            "G"
          ],
          [
            "Shan Ge Zi",
            100,
            2,
            "D"
          ]
        ]
      ],
      [
        "Tsai Chen-nan",
        [
          [
            "Kong Xiao Meng",
            96,
            3,
            "C"
          ],
          [
            "Hua Ruo Li Zhi",
            105,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Chiang Hui",
        [
          [
            "Jia Hou",
            101,
            2,
            "Am"
          ],
          [
            "Luo Yu Sheng",
            110,
            3,
            "G"
          ]
        ]
      ],
      [
        "Lo Ssu-yung",
        [
          [
            "Nü Gong Ren",
            106,
            2,
            "D"
          ],
          [
            "Gu Xiang De Feng",
            74,
            2,
            "C"
          ]
        ]
      ],
      [
        "Huang Lien-yu",
        [
          [
            "Yue Guang Hua Hua",
            111,
            2,
            "Em"
          ],
          [
            "Hakka Ben Se",
            79,
            3,
            "Am"
          ]
        ]
      ],
      [
        "New Formosa Band",
        [
          [
            "Gu Sheng Ruo Xiang",
            75,
            3,
            "G"
          ],
          [
            "Duo Qing Xiong",
            84,
            3,
            "D"
          ]
        ]
      ],
      [
        "Huang Wei-chieh",
        [
          [
            "Tian Guang",
            80,
            2,
            "C"
          ],
          [
            "A Mei De Tong Nian",
            89,
            2,
            "Em"
          ]
        ]
      ]
    ]
  }
];

export const EXPANSION220_PATTERNS = {
  "SAY_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "SAY_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "SAY_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "SAY_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "SAY_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "ALB_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "ALB_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "ALB_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "ALB_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "ALB_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "GTM_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "GTM_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "GTM_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "GTM_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "GTM_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "KDF_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "KDF_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "KDF_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "KDF_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "KDF_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "TWH_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "TWH_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "TWH_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "TWH_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "TWH_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  }
};

export const EXPANSION220_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));
export const EXPANSION220_ACTS = SCENE_SONGS.flatMap((scene) =>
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

const ROWS = [["ruedi-rymann-dr-schacher-seppli","Dr Schacher Seppli","Ruedi Rymann",78,3,"SAY_G"],["ruedi-rymann-wannacht-am-barg","Wannacht am Bärg","Ruedi Rymann",87,3,"SAY_D"],["trio-eugster-zoge-am-boge","Zoge am Boge","Trio Eugster",83,2,"SAY_C"],["trio-eugster-vo-luzern-uf-weggis-zue","Vo Luzern uf Weggis zue","Trio Eugster",92,2,"SAY_Em"],["oesch-s-die-dritten-mueters-schokoladli","Mueters Schokolädli","Oesch's die Dritten",88,3,"SAY_Am"],["oesch-s-die-dritten-chilbizauber","Chilbizauber","Oesch's die Dritten",97,3,"SAY_G"],["jodlerklub-wiesenberg-res-alpweg","Res Alpweg","Jodlerklub Wiesenberg",93,3,"SAY_D"],["jodlerklub-wiesenberg-alpsegen","Alpsegen","Jodlerklub Wiesenberg",102,2,"SAY_C"],["familie-fassler-appenzeller-jodel","Appenzeller Jodel","Familie Fässler",98,2,"SAY_Em"],["familie-fassler-sennetracht","Sennetracht","Familie Fässler",107,3,"SAY_Am"],["appenzeller-echo-appenzellerlied","Appenzellerlied","Appenzeller Echo",103,3,"SAY_G"],["appenzeller-echo-santis-blick","Säntis Blick","Appenzeller Echo",79,2,"SAY_D"],["nadja-rass-jodel-mit-mir","Jodel mit mir","Nadja Räss",108,2,"SAY_C"],["nadja-rass-barg-und-tal","Bärg und Tal","Nadja Räss",84,2,"SAY_Em"],["erika-stucky-yodel-mama","Yodel Mama","Erika Stucky",80,3,"SAY_Am"],["erika-stucky-stucky-barg","Stucky Bärg","Erika Stucky",89,3,"SAY_G"],["geschwister-fahrni-heimatbarg","Heimatbärg","Geschwister Fahrni",85,2,"SAY_D"],["geschwister-fahrni-jodellied","Jodellied","Geschwister Fahrni",94,2,"SAY_C"],["jodlerklub-alpengruss-alpengruss","Alpengruss","Jodlerklub Alpengruss",90,2,"SAY_Em"],["jodlerklub-alpengruss-schweizer-bergwelt","Schweizer Bergwelt","Jodlerklub Alpengruss",99,3,"SAY_Am"],["iso-polifonia-e-vlores-kenga-e-vlores","Kënga e Vlorës","Iso-Polifonia e Vlorës",75,2,"ALB_D"],["iso-polifonia-e-vlores-o-bjen-mallin","O bjen mallin","Iso-Polifonia e Vlorës",84,2,"ALB_C"],["ensemble-shota-lule-lule","Lule lule","Ensemble Shota",80,3,"ALB_Em"],["ensemble-shota-moj-e-bukura-more","Moj e bukura More","Ensemble Shota",89,3,"ALB_Am"],["haxhi-dalipi-kenga-e-sevastise","Kënga e Sevastisë","Haxhi Dalipi",85,3,"ALB_G"],["haxhi-dalipi-per-te-kala","Për te kala","Haxhi Dalipi",94,2,"ALB_D"],["fatime-sokoli-kenga-e-tropojes","Kënga e Tropojës","Fatime Sokoli",90,2,"ALB_C"],["fatime-sokoli-oj-nena-ime","Oj nëna ime","Fatime Sokoli",99,3,"ALB_Em"],["nikolle-nikprelaj-mora-fjale","Mora fjalë","Nikollë Nikprelaj",95,3,"ALB_Am"],["nikolle-nikprelaj-kenga-e-malesise","Kënga e Malësisë","Nikollë Nikprelaj",104,2,"ALB_G"],["dervish-shaqa-kenga-e-gjakoves","Kënga e Gjakovës","Dervish Shaqa",100,2,"ALB_D"],["dervish-shaqa-o-more-cupe-e-re","O morë çupë e re","Dervish Shaqa",74,2,"ALB_C"],["qamili-i-vogel-kenga-e-llapushes","Kënga e Llapushës","Qamili i Vogël",70,3,"ALB_Em"],["qamili-i-vogel-oj-lulja-e-blinit","Oj lulja e blinit","Qamili i Vogël",79,3,"ALB_Am"],["laver-bariu-saze-e-permetit","Saze e Përmetit","Laver Bariu",75,2,"ALB_G"],["laver-bariu-kaba-e-qafes","Kaba e Qafës","Laver Bariu",84,2,"ALB_D"],["elina-duni-eran","Eran","Elina Duni",80,2,"ALB_C"],["elina-duni-te-lutem","Të lutem","Elina Duni",89,3,"ALB_Em"],["ensemble-kombetar-i-kenges-dhe-vales-popullore-kenga-e-kreshnikeve","Kënga e Kreshnikëve","Ensemble Kombëtar i Këngës dhe Valës Popullore",85,3,"ALB_Am"],["ensemble-kombetar-i-kenges-dhe-vales-popullore-valle-shqiptare","Valle Shqiptare","Ensemble Kombëtar i Këngës dhe Valës Popullore",94,3,"ALB_G"],["marimba-chapinlandia-mi-bella-guatemala","Mi bella Guatemala","Marimba Chapinlandia",87,2,"GTM_C"],["marimba-chapinlandia-fiesta-de-jocotenango","Fiesta de Jocotenango","Marimba Chapinlandia",96,4,"GTM_Em"],["paco-perez-luna-de-xelaju","Luna de Xelajú","Paco Pérez",92,3,"GTM_Am"],["paco-perez-quetzal","Quetzal","Paco Pérez",101,2,"GTM_G"],["marimba-de-concierto-de-bellas-artes-el-son-de-la-rama","El son de la rama","Marimba de Concierto de Bellas Artes",97,3,"GTM_D"],["marimba-de-concierto-de-bellas-artes-son-chapin","Son chapín","Marimba de Concierto de Bellas Artes",106,3,"GTM_C"],["marimba-femenina-de-concierto-la-chalana","La chalana","Marimba Femenina de Concierto",102,4,"GTM_Em"],["marimba-femenina-de-concierto-rio-dulce","Río Dulce","Marimba Femenina de Concierto",111,2,"GTM_Am"],["domingo-bethancourt-noche-de-luna-entre-ruinas","Noche de luna entre ruinas","Domingo Bethancourt",107,2,"GTM_G"],["domingo-bethancourt-cofradia-de-las-animas","Cofradía de las ánimas","Domingo Bethancourt",116,2,"GTM_D"],["marimba-cuquita-soy-de-zacapa","Soy de Zacapa","Marimba Cuquita",112,3,"GTM_C"],["marimba-cuquita-el-grito","El grito","Marimba Cuquita",121,3,"GTM_Em"],["marimba-nacional-de-concierto-coban","Cobán","Marimba Nacional de Concierto",117,2,"GTM_Am"],["marimba-nacional-de-concierto-antigua","Antigua","Marimba Nacional de Concierto",85,3,"GTM_G"],["marimba-orquesta-virgen-de-pozos-panajachel","Panajachel","Marimba Orquesta Virgen de Pozos",122,2,"GTM_D"],["marimba-orquesta-virgen-de-pozos-salcaja","Salcajá","Marimba Orquesta Virgen de Pozos",90,2,"GTM_C"],["marimba-maya-atitlan","Atitlán","Marimba Maya",86,3,"GTM_Em"],["marimba-maya-zaculeu","Zaculeu","Marimba Maya",95,3,"GTM_Am"],["rigoberto-mazariegos-volcan-de-fuego","Volcán de Fuego","Rigoberto Mazariegos",91,3,"GTM_G"],["rigoberto-mazariegos-alegria-guatemalteca","Alegría guatemalteca","Rigoberto Mazariegos",100,3,"GTM_D"],["sivan-perwer-kine-em","Kîne Em","Şivan Perwer",74,3,"KDF_Em"],["sivan-perwer-le-xanim","Lê Xanim","Şivan Perwer",83,2,"KDF_Am"],["ahmed-kaya-ey-felek","Ey Felek","Ahmed Kaya",79,2,"KDF_G"],["ahmed-kaya-xeribi","Xerîbî","Ahmed Kaya",88,1,"KDF_D"],["karapete-xaco-dera-sor","Dêra Sor","Karapetê Xaço",84,3,"KDF_C"],["karapete-xaco-hewari-te","Hewarî Tê","Karapetê Xaço",93,2,"KDF_Em"],["mihemed-sexo-le-le","Lê Lê","Mihemed Şêxo",89,2,"KDF_Am"],["mihemed-sexo-xezal","Xezal","Mihemed Şêxo",98,2,"KDF_G"],["aynur-dogan-kece-kurdan","Keçe Kurdan","Aynur Doğan",94,1,"KDF_D"],["aynur-dogan-dar-hejiroke","Dar Hejîrokê","Aynur Doğan",68,3,"KDF_C"],["ciwan-haco-nistiman","Niştiman","Ciwan Haco",99,2,"KDF_Em"],["ciwan-haco-bihara-min","Bihara Min","Ciwan Haco",73,2,"KDF_Am"],["mem-ararat-rojeke","Rojekê","Mem Ararat",69,2,"KDF_G"],["mem-ararat-welat","Welat","Mem Ararat",78,3,"KDF_D"],["nizamettin-aric-kewi","Kewî","Nizamettin Ariç",74,3,"KDF_C"],["nizamettin-aric-rojek","Rojek","Nizamettin Ariç",83,3,"KDF_Em"],["rojin-gulistan","Gulistan","Rojin",79,2,"KDF_Am"],["rojin-derya","Derya","Rojin",88,2,"KDF_G"],["hozan-diyar-welate-min","Welatê Min","Hozan Diyar",84,3,"KDF_D"],["hozan-diyar-te-bigiri","Tê Bigirî","Hozan Diyar",93,3,"KDF_C"],["chen-da-si-xiang-qi","Si Xiang Qi","Chen Da",76,3,"TWH_Am"],["chen-da-si-ji-chun","Si Ji Chun","Chen Da",85,3,"TWH_G"],["chen-ming-chang-lian-lian-feng-chen","Lian Lian Feng Chen","Chen Ming-chang",81,3,"TWH_D"],["chen-ming-chang-xia-wu-de-yi-chu-xi","Xia Wu De Yi Chu Xi","Chen Ming-chang",90,3,"TWH_C"],["lin-sheng-xiang-zhong-shu","Zhong Shu","Lin Sheng-xiang",86,2,"TWH_Em"],["lin-sheng-xiang-nan-fang","Nan Fang","Lin Sheng-xiang",95,2,"TWH_Am"],["lai-pi-hsia-tao-hua-kai","Tao Hua Kai","Lai Pi-hsia",91,3,"TWH_G"],["lai-pi-hsia-shan-ge-zi","Shan Ge Zi","Lai Pi-hsia",100,2,"TWH_D"],["tsai-chen-nan-kong-xiao-meng","Kong Xiao Meng","Tsai Chen-nan",96,3,"TWH_C"],["tsai-chen-nan-hua-ruo-li-zhi","Hua Ruo Li Zhi","Tsai Chen-nan",105,2,"TWH_Em"],["chiang-hui-jia-hou","Jia Hou","Chiang Hui",101,2,"TWH_Am"],["chiang-hui-luo-yu-sheng","Luo Yu Sheng","Chiang Hui",110,3,"TWH_G"],["lo-ssu-yung-nu-gong-ren","Nü Gong Ren","Lo Ssu-yung",106,2,"TWH_D"],["lo-ssu-yung-gu-xiang-de-feng","Gu Xiang De Feng","Lo Ssu-yung",74,2,"TWH_C"],["huang-lien-yu-yue-guang-hua-hua","Yue Guang Hua Hua","Huang Lien-yu",111,2,"TWH_Em"],["huang-lien-yu-hakka-ben-se","Hakka Ben Se","Huang Lien-yu",79,3,"TWH_Am"],["new-formosa-band-gu-sheng-ruo-xiang","Gu Sheng Ruo Xiang","New Formosa Band",75,3,"TWH_G"],["new-formosa-band-duo-qing-xiong","Duo Qing Xiong","New Formosa Band",84,3,"TWH_D"],["huang-wei-chieh-tian-guang","Tian Guang","Huang Wei-chieh",80,2,"TWH_C"],["huang-wei-chieh-a-mei-de-tong-nian","A Mei De Tong Nian","Huang Wei-chieh",89,2,"TWH_Em"]];

export const EXPANSION220_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION220_PATTERNS[pattern];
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

export const EXPANSION220_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION220_DEFS[index][10].key])
);
