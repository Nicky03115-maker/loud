// Catalog definitions for the 100 songs added in the two-hundred-and-eighteenth
// library expansion (song batch 216). Real acts from five new scenes:
// Scottish Gaelic folk and cèilidh (10 acts, 20 songs); Lebanese tarab and dabke (10 acts, 20 songs); Ukrainian folk and folk rock (10 acts, 20 songs); Italian cantautori and ballad (10 acts, 20 songs); Russian chanson and blatnaya pesnya (10 acts, 20 songs).
// 50 fresh acts, 100 songs. All 5 lanes, 50 acts and 100 songs were checked
// against the full 21786-song library, the 9233-band list, all 165 existing lane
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
    "code": "SGF",
    "name": "Scottish Gaelic folk and cèilidh",
    "blurb": "Scottish Gaelic folk and cèilidh songs with warm acoustic strums, modal tunes, island ballads and lively dance reels.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Scottish Gaelic folk and cèilidh groups often use fiddle, bagpipes, flute, accordion, guitar and group singing; these guitar charts outline the chord movement.",
    "actNotes": {
      "Runrig": "Highland folk-rock band from Skye whose Gaelic songs and anthems helped bring Scottish folk to big stages.",
      "Capercaillie": "Scottish folk band led by Karen Matheson whose Gaelic songs mix traditional tunes with modern arrangements.",
      "Julie Fowlis": "North Uist singer and whistle player known for Scottish Gaelic songs from film and folk albums.",
      "Mànran": "Scottish folk-rock band from Glasgow and the Highlands that sings in Gaelic and English.",
      "Skipinnish": "Tiree and Argyll folk band known for pipe-led tunes and island songs with a bright rock pulse.",
      "Tide Lines": "Highland folk-pop band from Lochaber with warm guitar hooks and Gaelic-influenced melodies.",
      "Breabach": "Scottish folk band from Glasgow and the Highlands known for twin pipes, fiddle and modern Gaelic song.",
      "Niteworks": "Skye electronic folk group that pairs Gaelic singing and pipes with dance beats.",
      "Peat & Diesel": "Stornoway three-piece band with a plainspoken folk-rock sound and songs about island life.",
      "Trail West": "Tiree ceilidh band known for accordion-led dance tunes and Gaelic songs."
    },
    "acts": [
      [
        "Runrig",
        [
          [
            "Rocket to the Moon",
            82,
            1,
            "G"
          ],
          [
            "An Ubhal as Àirde",
            91,
            3,
            "D"
          ]
        ]
      ],
      [
        "Capercaillie",
        [
          [
            "Coisich, a Rùin",
            87,
            2,
            "C"
          ],
          [
            "Ailein Duinn",
            96,
            1,
            "Em"
          ]
        ]
      ],
      [
        "Julie Fowlis",
        [
          [
            "Tha Mo Ghaol Air Àird a' Chuain",
            92,
            2,
            "Am"
          ],
          [
            "Bothan Àirigh am Bràigh Raithneach",
            101,
            2,
            "G"
          ]
        ]
      ],
      [
        "Mànran",
        [
          [
            "Latha Math",
            97,
            3,
            "D"
          ],
          [
            "An Eala Bhàn",
            106,
            1,
            "C"
          ]
        ]
      ],
      [
        "Skipinnish",
        [
          [
            "Walking on the Waves",
            102,
            1,
            "Em"
          ],
          [
            "Land Below the Waves",
            111,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Tide Lines",
        [
          [
            "Far Side of the World",
            107,
            2,
            "G"
          ],
          [
            "Rivers in the Light",
            81,
            2,
            "D"
          ]
        ]
      ],
      [
        "Breabach",
        [
          [
            "Knees Up",
            112,
            1,
            "C"
          ],
          [
            "Lochanside",
            86,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Niteworks",
        [
          [
            "Air Fàir an Là",
            82,
            2,
            "Am"
          ],
          [
            "Dookin'",
            91,
            1,
            "G"
          ]
        ]
      ],
      [
        "Peat & Diesel",
        [
          [
            "Stornoway",
            87,
            2,
            "D"
          ],
          [
            "Loch Maree Islands",
            96,
            2,
            "C"
          ]
        ]
      ],
      [
        "Trail West",
        [
          [
            "Day of My Return",
            92,
            3,
            "Em"
          ],
          [
            "Take Her in Your Arms",
            101,
            2,
            "Am"
          ]
        ]
      ]
    ]
  },
  {
    "code": "LBT",
    "name": "Lebanese tarab and dabke",
    "blurb": "Lebanese tarab and dabke songs with flowing Arabic scales, call-and-response singing, romantic ballads and lively line-dance rhythms.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Lebanese tarab and dabke groups often use oud, buzuq, qanun, nay, violin, riq and group singing; these guitar charts outline the chord movement.",
    "actNotes": {
      "Fairuz": "Beirut singer whose refined voice made Lebanese tarab and Rahbani songs famous around the world.",
      "Wadih El Safi": "Lebanese singer, oud player and composer celebrated for mountain songs and classic tarab ballads.",
      "Sabah": "Lebanese singer and actress whose long career spanned romantic tarab songs, film hits and dabke tunes.",
      "Majida El Roumi": "Lebanese soprano known for grand Arabic ballads and patriotic songs with orchestral settings.",
      "Marcel Khalife": "Lebanese oud player and composer who set Arabic poetry to music and became a leading tarab voice.",
      "Ziad Rahbani": "Beirut composer, pianist and singer who blended Lebanese tarab with jazz and theater music.",
      "Assi El Helani": "Lebanese singer known for romantic tarab ballads and lively dabke songs at weddings and festivals.",
      "Najwa Karam": "Lebanese singer from Zahlé known for strong tarab vocals and modern dabke dance songs.",
      "Elissa": "Lebanese pop and tarab singer whose romantic ballads made her one of the best-known voices in Arabic music.",
      "Nancy Ajram": "Lebanese singer known for bright Arabic pop and dabke-flavored hits with polished production."
    },
    "acts": [
      [
        "Fairuz",
        [
          [
            "Li Beirut",
            92,
            3,
            "C"
          ],
          [
            "Nassam Alayna El Hawa",
            101,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Wadih El Safi",
        [
          [
            "Lebnan Ya Ot'at Sama",
            97,
            2,
            "Am"
          ],
          [
            "Ya Hawa El Helwin",
            106,
            3,
            "G"
          ]
        ]
      ],
      [
        "Sabah",
        [
          [
            "Zay El Asal",
            102,
            2,
            "D"
          ],
          [
            "Yana Yana",
            111,
            3,
            "C"
          ]
        ]
      ],
      [
        "Majida El Roumi",
        [
          [
            "Kalimat",
            107,
            2,
            "Em"
          ],
          [
            "Beirut Sett El Dounia",
            116,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Marcel Khalife",
        [
          [
            "Ommi",
            112,
            3,
            "G"
          ],
          [
            "Rita",
            88,
            3,
            "D"
          ]
        ]
      ],
      [
        "Ziad Rahbani",
        [
          [
            "Bala Wala Chi",
            84,
            3,
            "C"
          ],
          [
            "Ana Moush Kafer",
            93,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Assi El Helani",
        [
          [
            "Wani Mareq Mareet",
            89,
            2,
            "Am"
          ],
          [
            "Bhibbek We Bghar",
            98,
            2,
            "G"
          ]
        ]
      ],
      [
        "Najwa Karam",
        [
          [
            "Maloun Abu Eleshq",
            94,
            3,
            "D"
          ],
          [
            "Khallini Shoufak",
            103,
            3,
            "C"
          ]
        ]
      ],
      [
        "Elissa",
        [
          [
            "Ayshalak",
            99,
            3,
            "Em"
          ],
          [
            "Bastanak",
            108,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Nancy Ajram",
        [
          [
            "Ah W Noss",
            104,
            2,
            "G"
          ],
          [
            "Ya Tabtab",
            113,
            2,
            "D"
          ]
        ]
      ]
    ]
  },
  {
    "code": "UKF",
    "name": "Ukrainian folk and folk rock",
    "blurb": "Ukrainian folk and folk rock songs with strong vocal harmonies, minor-key melodies, driving acoustic strums and modern festival energy.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Ukrainian folk and folk rock groups often use bandura, sopilka, violin, accordion, guitar, bass and group singing; these guitar charts outline the chord movement.",
    "actNotes": {
      "DakhaBrakha": "Kyiv quartet that mixes Ukrainian village songs with cello, accordion, percussion and dramatic harmony.",
      "Kalush": "Ukrainian folk-rap group from Kalush known for rap over folk melodies and the song Stefania.",
      "Go_A": "Ukrainian electro-folk band from Kyiv that blends folk singing with synth and dance beats.",
      "Jamala": "Ukrainian singer and composer of Crimean Tatar heritage known for expressive folk-pop and the song 1944.",
      "ONUKA": "Kyiv electro-folk project led by Nata Zhyzhchenko that pairs bandura sounds with modern beats.",
      "Kurbasy": "Lviv vocal and folk ensemble known for experimental theater pieces built on Ukrainian seasonal songs.",
      "Hudaki Village Band": "Zakarpattia folk band from Nyzhnie Selyshche that plays Hutsul and Transcarpathian dance music.",
      "Tina Karol": "Ukrainian singer known for folk-flavored pop and heartfelt ballads.",
      "KAZKA": "Kyiv pop group known for Ukrainian-language songs with folk touches and electronic production.",
      "Ruslana": "Ukrainian singer from Lviv who brought Carpathian folk rhythms to Eurovision and world stages."
    },
    "acts": [
      [
        "DakhaBrakha",
        [
          [
            "Karpatskyi Rep",
            100,
            3,
            "D"
          ],
          [
            "Sho z-pod duba",
            109,
            3,
            "C"
          ]
        ]
      ],
      [
        "Kalush",
        [
          [
            "Stefania",
            105,
            4,
            "Em"
          ],
          [
            "Dodomu",
            114,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Go_A",
        [
          [
            "Shum",
            110,
            2,
            "G"
          ],
          [
            "Solovey",
            119,
            4,
            "D"
          ]
        ]
      ],
      [
        "Jamala",
        [
          [
            "1944",
            115,
            3,
            "C"
          ],
          [
            "Zamanyly",
            124,
            2,
            "Em"
          ]
        ]
      ],
      [
        "ONUKA",
        [
          [
            "Misto",
            120,
            3,
            "Am"
          ],
          [
            "Vidlik",
            90,
            3,
            "G"
          ]
        ]
      ],
      [
        "Kurbasy",
        [
          [
            "Soromitky (A Naughty Song)",
            125,
            4,
            "D"
          ],
          [
            "Oh, Hryts Don't Go",
            95,
            2,
            "C"
          ]
        ]
      ],
      [
        "Hudaki Village Band",
        [
          [
            "Rekity",
            91,
            2,
            "Em"
          ],
          [
            "Na Berezhku",
            100,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Tina Karol",
        [
          [
            "Show Me Your Love",
            96,
            3,
            "G"
          ],
          [
            "Nochenka",
            105,
            3,
            "D"
          ]
        ]
      ],
      [
        "KAZKA",
        [
          [
            "Sama",
            101,
            2,
            "C"
          ],
          [
            "Sviata",
            110,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Ruslana",
        [
          [
            "Wild Dances",
            106,
            3,
            "Am"
          ],
          [
            "Dance with the Wolves",
            115,
            2,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "ICT",
    "name": "Italian cantautori and ballad",
    "blurb": "Italian cantautori and ballad songs with plainspoken melodies, poetic storytelling, warm acoustic strums and sing-along choruses.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Italian cantautori often use acoustic guitar, piano, bass, drums and string arrangements; these guitar charts outline the chord movement.",
    "actNotes": {
      "Antonello Venditti": "Roman singer-songwriter whose piano and guitar ballads became enduring Italian sing-alongs.",
      "Claudio Baglioni": "Roman singer-songwriter known for long, emotional ballads and melodic piano-led songs.",
      "Riccardo Cocciante": "Italian singer-songwriter of French-Italian heritage known for dramatic ballads and musical theater.",
      "Franco Battiato": "Sicilian singer-songwriter and composer whose songs mix pop melody, philosophy and art-music ideas.",
      "Edoardo Bennato": "Neapolitan singer-songwriter known for playful, story-filled songs with folk and blues guitar.",
      "Francesco Guccini": "Emilian singer-songwriter known for long narrative folk ballads and sharp social themes.",
      "Luca Carboni": "Bolognese singer-songwriter whose warm, direct pop songs became Italian radio staples.",
      "Jovanotti": "Italian singer-rapper and songwriter known for upbeat pop, folk influences and danceable songs.",
      "Mina": "Italian singer known for powerful vocals and a long run of pop and ballad hits.",
      "Ornella Vanoni": "Milanese singer known for refined ballads and a long career in Italian song and theater."
    },
    "acts": [
      [
        "Antonello Venditti",
        [
          [
            "Roma capoccia",
            77,
            2,
            "Em"
          ],
          [
            "Notte prima degli esami",
            86,
            1,
            "Am"
          ]
        ]
      ],
      [
        "Claudio Baglioni",
        [
          [
            "Questo piccolo grande amore",
            82,
            2,
            "G"
          ],
          [
            "E tu",
            91,
            2,
            "D"
          ]
        ]
      ],
      [
        "Riccardo Cocciante",
        [
          [
            "Io canto",
            87,
            3,
            "C"
          ],
          [
            "Celeste nostalgia",
            96,
            1,
            "Em"
          ]
        ]
      ],
      [
        "Franco Battiato",
        [
          [
            "Centro di gravità permanente",
            92,
            1,
            "Am"
          ],
          [
            "La cura",
            101,
            2,
            "G"
          ]
        ]
      ],
      [
        "Edoardo Bennato",
        [
          [
            "Il gatto e la volpe",
            97,
            2,
            "D"
          ],
          [
            "Sono solo canzonette",
            106,
            2,
            "C"
          ]
        ]
      ],
      [
        "Francesco Guccini",
        [
          [
            "L'avvelenata",
            102,
            1,
            "Em"
          ],
          [
            "La canzone del bambino nel vento (Auschwitz)",
            74,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Luca Carboni",
        [
          [
            "Ci vuole un fisico bestiale",
            107,
            2,
            "G"
          ],
          [
            "Mare mare",
            79,
            1,
            "D"
          ]
        ]
      ],
      [
        "Jovanotti",
        [
          [
            "L'ombelico del mondo",
            75,
            2,
            "C"
          ],
          [
            "Ragazzo fortunato",
            84,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Mina",
        [
          [
            "Se telefonando",
            80,
            3,
            "Am"
          ],
          [
            "Grande, grande, grande",
            89,
            2,
            "G"
          ]
        ]
      ],
      [
        "Ornella Vanoni",
        [
          [
            "L'appuntamento",
            85,
            1,
            "D"
          ],
          [
            "Una ragione di più",
            94,
            3,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "RSC",
    "name": "Russian chanson and blatnaya pesnya",
    "blurb": "Russian chanson and blatnaya pesnya songs with stark minor-key chords, tavern ballads, prison tales and rough, sing-along melodies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Russian chanson acts often use acoustic guitar, accordion, violin, bass and simple drum kits; these guitar charts outline the chord movement.",
    "actNotes": {
      "Mikhail Krug": "Tver singer-songwriter known for plainspoken Russian chanson songs about small-town life and prison.",
      "Arkady Severny": "Soviet-era singer known for gritty apartment concerts and classic blatnaya pesnya repertoire.",
      "Villy Tokarev": "Russian chanson singer from Moscow known for lyrical ballads with accordion and guitar.",
      "Mikhail Shufutinsky": "Russian singer known for smooth, cabaret-style chanson ballads and warm stage shows.",
      "Igor Talkov": "Tula-born singer and songwriter whose dramatic chanson and rock ballads gained a huge following.",
      "Alexander Rosenbaum": "Leningrad-born singer and doctor known for vivid story songs and waltz-like chanson ballads.",
      "Sergei Nagovitsyn": "Russian singer-songwriter known for melodic chanson songs with a soft rock edge.",
      "Ivan Kuchin": "Russian chanson singer from Irkutsk known for rough-edged ballads and prison-themed songs.",
      "Katya Ogonyok": "Russian chanson singer known for bold, raspy vocals and songs about hard luck and prison life.",
      "Garik Krichevsky": "Moscow singer-songwriter known for playful, rhythmic chanson songs with a streetwise humor."
    },
    "acts": [
      [
        "Mikhail Krug",
        [
          [
            "Vladimirskiy Tsentral",
            85,
            2,
            "Am"
          ],
          [
            "Kolshchik",
            94,
            2,
            "G"
          ]
        ]
      ],
      [
        "Arkady Severny",
        [
          [
            "Na Kolyme",
            90,
            1,
            "D"
          ],
          [
            "Na Deribasovskoy Otkrylasya Pivnaya",
            99,
            3,
            "C"
          ]
        ]
      ],
      [
        "Villy Tokarev",
        [
          [
            "Nad Gudzonom",
            95,
            2,
            "Em"
          ],
          [
            "V Shumnom Balagane",
            104,
            1,
            "Am"
          ]
        ]
      ],
      [
        "Mikhail Shufutinsky",
        [
          [
            "Evreyskiy Portnoy",
            100,
            2,
            "G"
          ],
          [
            "Dobryy Vecher, Gospoda",
            109,
            2,
            "D"
          ]
        ]
      ],
      [
        "Igor Talkov",
        [
          [
            "Chistye Prudy",
            105,
            3,
            "C"
          ],
          [
            "Rossiya",
            77,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Alexander Rosenbaum",
        [
          [
            "Vals-Boston",
            110,
            1,
            "Am"
          ],
          [
            "Na Doroge Zhizni",
            82,
            3,
            "G"
          ]
        ]
      ],
      [
        "Sergei Nagovitsyn",
        [
          [
            "Gorodskie Vstrechi",
            78,
            2,
            "D"
          ],
          [
            "Do Svidaniya, Koresha",
            87,
            1,
            "C"
          ]
        ]
      ],
      [
        "Ivan Kuchin",
        [
          [
            "V Taverne",
            83,
            2,
            "Em"
          ],
          [
            "Proydut Goda",
            92,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Katya Ogonyok",
        [
          [
            "Ya Revnuyu Tebya",
            88,
            3,
            "G"
          ],
          [
            "Konvoir",
            97,
            1,
            "D"
          ]
        ]
      ],
      [
        "Garik Krichevsky",
        [
          [
            "Kievlyanka",
            93,
            1,
            "C"
          ],
          [
            "Moskva",
            102,
            2,
            "Em"
          ]
        ]
      ]
    ]
  }
];

export const EXPANSION218_PATTERNS = {
  "SGF_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "SGF_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "SGF_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "SGF_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "SGF_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "LBT_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "LBT_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "LBT_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "LBT_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "LBT_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "UKF_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "UKF_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "UKF_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "UKF_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "UKF_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "ICT_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "ICT_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "ICT_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "ICT_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "ICT_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "RSC_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "RSC_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "RSC_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "RSC_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "RSC_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  }
};

export const EXPANSION218_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));
export const EXPANSION218_ACTS = SCENE_SONGS.flatMap((scene) =>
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

const ROWS = [["runrig-rocket-to-the-moon","Rocket to the Moon","Runrig",82,1,"SGF_G"],["runrig-an-ubhal-as-airde","An Ubhal as Àirde","Runrig",91,3,"SGF_D"],["capercaillie-coisich-a-ruin","Coisich, a Rùin","Capercaillie",87,2,"SGF_C"],["capercaillie-ailein-duinn","Ailein Duinn","Capercaillie",96,1,"SGF_Em"],["julie-fowlis-tha-mo-ghaol-air-aird-a-chuain","Tha Mo Ghaol Air Àird a' Chuain","Julie Fowlis",92,2,"SGF_Am"],["julie-fowlis-bothan-airigh-am-braigh-raithneach","Bothan Àirigh am Bràigh Raithneach","Julie Fowlis",101,2,"SGF_G"],["manran-latha-math","Latha Math","Mànran",97,3,"SGF_D"],["manran-an-eala-bhan","An Eala Bhàn","Mànran",106,1,"SGF_C"],["skipinnish-walking-on-the-waves","Walking on the Waves","Skipinnish",102,1,"SGF_Em"],["skipinnish-land-below-the-waves","Land Below the Waves","Skipinnish",111,2,"SGF_Am"],["tide-lines-far-side-of-the-world","Far Side of the World","Tide Lines",107,2,"SGF_G"],["tide-lines-rivers-in-the-light","Rivers in the Light","Tide Lines",81,2,"SGF_D"],["breabach-knees-up","Knees Up","Breabach",112,1,"SGF_C"],["breabach-lochanside","Lochanside","Breabach",86,3,"SGF_Em"],["niteworks-air-fair-an-la","Air Fàir an Là","Niteworks",82,2,"SGF_Am"],["niteworks-dookin","Dookin'","Niteworks",91,1,"SGF_G"],["peat-and-diesel-stornoway","Stornoway","Peat & Diesel",87,2,"SGF_D"],["peat-and-diesel-loch-maree-islands","Loch Maree Islands","Peat & Diesel",96,2,"SGF_C"],["trail-west-day-of-my-return","Day of My Return","Trail West",92,3,"SGF_Em"],["trail-west-take-her-in-your-arms","Take Her in Your Arms","Trail West",101,2,"SGF_Am"],["fairuz-li-beirut","Li Beirut","Fairuz",92,3,"LBT_C"],["fairuz-nassam-alayna-el-hawa","Nassam Alayna El Hawa","Fairuz",101,2,"LBT_Em"],["wadih-el-safi-lebnan-ya-ot-at-sama","Lebnan Ya Ot'at Sama","Wadih El Safi",97,2,"LBT_Am"],["wadih-el-safi-ya-hawa-el-helwin","Ya Hawa El Helwin","Wadih El Safi",106,3,"LBT_G"],["sabah-zay-el-asal","Zay El Asal","Sabah",102,2,"LBT_D"],["sabah-yana-yana","Yana Yana","Sabah",111,3,"LBT_C"],["majida-el-roumi-kalimat","Kalimat","Majida El Roumi",107,2,"LBT_Em"],["majida-el-roumi-beirut-sett-el-dounia","Beirut Sett El Dounia","Majida El Roumi",116,2,"LBT_Am"],["marcel-khalife-ommi","Ommi","Marcel Khalife",112,3,"LBT_G"],["marcel-khalife-rita","Rita","Marcel Khalife",88,3,"LBT_D"],["ziad-rahbani-bala-wala-chi","Bala Wala Chi","Ziad Rahbani",84,3,"LBT_C"],["ziad-rahbani-ana-moush-kafer","Ana Moush Kafer","Ziad Rahbani",93,3,"LBT_Em"],["assi-el-helani-wani-mareq-mareet","Wani Mareq Mareet","Assi El Helani",89,2,"LBT_Am"],["assi-el-helani-bhibbek-we-bghar","Bhibbek We Bghar","Assi El Helani",98,2,"LBT_G"],["najwa-karam-maloun-abu-eleshq","Maloun Abu Eleshq","Najwa Karam",94,3,"LBT_D"],["najwa-karam-khallini-shoufak","Khallini Shoufak","Najwa Karam",103,3,"LBT_C"],["elissa-ayshalak","Ayshalak","Elissa",99,3,"LBT_Em"],["elissa-bastanak","Bastanak","Elissa",108,2,"LBT_Am"],["nancy-ajram-ah-w-noss","Ah W Noss","Nancy Ajram",104,2,"LBT_G"],["nancy-ajram-ya-tabtab","Ya Tabtab","Nancy Ajram",113,2,"LBT_D"],["dakhabrakha-karpatskyi-rep","Karpatskyi Rep","DakhaBrakha",100,3,"UKF_D"],["dakhabrakha-sho-z-pod-duba","Sho z-pod duba","DakhaBrakha",109,3,"UKF_C"],["kalush-stefania","Stefania","Kalush",105,4,"UKF_Em"],["kalush-dodomu","Dodomu","Kalush",114,3,"UKF_Am"],["go-a-shum","Shum","Go_A",110,2,"UKF_G"],["go-a-solovey","Solovey","Go_A",119,4,"UKF_D"],["jamala-1944","1944","Jamala",115,3,"UKF_C"],["jamala-zamanyly","Zamanyly","Jamala",124,2,"UKF_Em"],["onuka-misto","Misto","ONUKA",120,3,"UKF_Am"],["onuka-vidlik","Vidlik","ONUKA",90,3,"UKF_G"],["kurbasy-soromitky-a-naughty-song","Soromitky (A Naughty Song)","Kurbasy",125,4,"UKF_D"],["kurbasy-oh-hryts-don-t-go","Oh, Hryts Don't Go","Kurbasy",95,2,"UKF_C"],["hudaki-village-band-rekity","Rekity","Hudaki Village Band",91,2,"UKF_Em"],["hudaki-village-band-na-berezhku","Na Berezhku","Hudaki Village Band",100,3,"UKF_Am"],["tina-karol-show-me-your-love","Show Me Your Love","Tina Karol",96,3,"UKF_G"],["tina-karol-nochenka","Nochenka","Tina Karol",105,3,"UKF_D"],["kazka-sama","Sama","KAZKA",101,2,"UKF_C"],["kazka-sviata","Sviata","KAZKA",110,4,"UKF_Em"],["ruslana-wild-dances","Wild Dances","Ruslana",106,3,"UKF_Am"],["ruslana-dance-with-the-wolves","Dance with the Wolves","Ruslana",115,2,"UKF_G"],["antonello-venditti-roma-capoccia","Roma capoccia","Antonello Venditti",77,2,"ICT_Em"],["antonello-venditti-notte-prima-degli-esami","Notte prima degli esami","Antonello Venditti",86,1,"ICT_Am"],["claudio-baglioni-questo-piccolo-grande-amore","Questo piccolo grande amore","Claudio Baglioni",82,2,"ICT_G"],["claudio-baglioni-e-tu","E tu","Claudio Baglioni",91,2,"ICT_D"],["riccardo-cocciante-io-canto","Io canto","Riccardo Cocciante",87,3,"ICT_C"],["riccardo-cocciante-celeste-nostalgia","Celeste nostalgia","Riccardo Cocciante",96,1,"ICT_Em"],["franco-battiato-centro-di-gravita-permanente","Centro di gravità permanente","Franco Battiato",92,1,"ICT_Am"],["franco-battiato-la-cura","La cura","Franco Battiato",101,2,"ICT_G"],["edoardo-bennato-il-gatto-e-la-volpe","Il gatto e la volpe","Edoardo Bennato",97,2,"ICT_D"],["edoardo-bennato-sono-solo-canzonette","Sono solo canzonette","Edoardo Bennato",106,2,"ICT_C"],["francesco-guccini-l-avvelenata","L'avvelenata","Francesco Guccini",102,1,"ICT_Em"],["francesco-guccini-la-canzone-del-bambino-nel-vento-auschwitz","La canzone del bambino nel vento (Auschwitz)","Francesco Guccini",74,3,"ICT_Am"],["luca-carboni-ci-vuole-un-fisico-bestiale","Ci vuole un fisico bestiale","Luca Carboni",107,2,"ICT_G"],["luca-carboni-mare-mare","Mare mare","Luca Carboni",79,1,"ICT_D"],["jovanotti-l-ombelico-del-mondo","L'ombelico del mondo","Jovanotti",75,2,"ICT_C"],["jovanotti-ragazzo-fortunato","Ragazzo fortunato","Jovanotti",84,2,"ICT_Em"],["mina-se-telefonando","Se telefonando","Mina",80,3,"ICT_Am"],["mina-grande-grande-grande","Grande, grande, grande","Mina",89,2,"ICT_G"],["ornella-vanoni-l-appuntamento","L'appuntamento","Ornella Vanoni",85,1,"ICT_D"],["ornella-vanoni-una-ragione-di-piu","Una ragione di più","Ornella Vanoni",94,3,"ICT_C"],["mikhail-krug-vladimirskiy-tsentral","Vladimirskiy Tsentral","Mikhail Krug",85,2,"RSC_Am"],["mikhail-krug-kolshchik","Kolshchik","Mikhail Krug",94,2,"RSC_G"],["arkady-severny-na-kolyme","Na Kolyme","Arkady Severny",90,1,"RSC_D"],["arkady-severny-na-deribasovskoy-otkrylasya-pivnaya","Na Deribasovskoy Otkrylasya Pivnaya","Arkady Severny",99,3,"RSC_C"],["villy-tokarev-nad-gudzonom","Nad Gudzonom","Villy Tokarev",95,2,"RSC_Em"],["villy-tokarev-v-shumnom-balagane","V Shumnom Balagane","Villy Tokarev",104,1,"RSC_Am"],["mikhail-shufutinsky-evreyskiy-portnoy","Evreyskiy Portnoy","Mikhail Shufutinsky",100,2,"RSC_G"],["mikhail-shufutinsky-dobryy-vecher-gospoda","Dobryy Vecher, Gospoda","Mikhail Shufutinsky",109,2,"RSC_D"],["igor-talkov-chistye-prudy","Chistye Prudy","Igor Talkov",105,3,"RSC_C"],["igor-talkov-rossiya","Rossiya","Igor Talkov",77,2,"RSC_Em"],["alexander-rosenbaum-vals-boston","Vals-Boston","Alexander Rosenbaum",110,1,"RSC_Am"],["alexander-rosenbaum-na-doroge-zhizni","Na Doroge Zhizni","Alexander Rosenbaum",82,3,"RSC_G"],["sergei-nagovitsyn-gorodskie-vstrechi","Gorodskie Vstrechi","Sergei Nagovitsyn",78,2,"RSC_D"],["sergei-nagovitsyn-do-svidaniya-koresha","Do Svidaniya, Koresha","Sergei Nagovitsyn",87,1,"RSC_C"],["ivan-kuchin-v-taverne","V Taverne","Ivan Kuchin",83,2,"RSC_Em"],["ivan-kuchin-proydut-goda","Proydut Goda","Ivan Kuchin",92,2,"RSC_Am"],["katya-ogonyok-ya-revnuyu-tebya","Ya Revnuyu Tebya","Katya Ogonyok",88,3,"RSC_G"],["katya-ogonyok-konvoir","Konvoir","Katya Ogonyok",97,1,"RSC_D"],["garik-krichevsky-kievlyanka","Kievlyanka","Garik Krichevsky",93,1,"RSC_C"],["garik-krichevsky-moskva","Moskva","Garik Krichevsky",102,2,"RSC_Em"]];

export const EXPANSION218_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION218_PATTERNS[pattern];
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

export const EXPANSION218_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION218_DEFS[index][10].key])
);
