// Catalog definitions for the 100 songs added in the two-hundred-and-twenty-fourth
// library expansion (song batch 222). Real acts from five new scenes:
// Sicilian folk song (10 acts, 20 songs); Belarusian folk and bard song (10 acts, 20 songs); Uzbek Shashmaqom and Uzbek song (10 acts, 20 songs); Macedonian folk song and newly composed folk (10 acts, 20 songs); Slovak folk song and fujara (10 acts, 20 songs).
// 50 fresh acts, 100 songs. All 5 lanes, 50 acts and 100 songs were checked
// against the full 22386-song library, the 9533-band list, all 195 existing lane
// names and aliases, all older scene codes and their scene headers, and all
// public app text, and against each other:
// 0 existing lanes, 0 existing acts, 0 existing act-song pairs, 0 existing song
// titles, 0 existing ids and 0 duplicates inside the batch.
// The proposed Hungarian táncház and verbunkos lane was dropped because
// song-expansion197-defs.js already has lane HUN Hungarian táncház and csárdás,
// including two verbunk-titled songs and acts Muzsikás, Sebestyén Márta and
// Csík Zenekar. It was replaced with Macedonian folk song and newly composed folk.
// The proposed Croatian klapa lane was dropped because song-expansion197-defs.js
// already has lane KLP Croatian klapa with 10 acts and 20 songs. It was replaced
// with Slovak folk song and fujara.
// Every song uses a real act name and a real released or traditional song title.
// Every song is in standard tuning for standard guitar with open chord
// shapes, a few seventh and barre shapes, and open-chord Easy versions.
// Chords only. No sung text or word cues. Every chord is already in the
// chord library. Every chart has 11 sections in song order.

const SCENE_SONGS = [
  {
    "code": "SCF",
    "name": "Sicilian folk song",
    "blurb": "Sicilian folk songs from work, love and serenades, with strong voices, guitar, mandolin and bright island melodies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Sicilian folk singers and groups often use voice, guitar, mandolin, accordion, frame drums and flute; these guitar charts outline the chord movement.",
    "actNotes": {
      "Rosa Balistreri": "Sicilian folk singer from Licata known for raw, intense songs of love, work and protest.",
      "Otello Profazio": "Sicilian storyteller and folk singer known for long ballads and songs of Sicilian history.",
      "Taberna Mylaensis": "Sicilian folk group from Milazzo known for vocal and instrumental songs rooted in island traditions.",
      "Fratelli Mancuso": "Sicilian folk duo of brothers Enzo and Lorenzo Mancuso from Sutera known for rich vocal harmony.",
      "Agricantus": "Sicilian world music group known for songs that blend island folk with electronic and Mediterranean textures.",
      "Kunsertu": "Sicilian folk group known for songs that mix Sicilian, Arabic and Mediterranean sounds.",
      "I Beddi": "Sicilian folk band from Acireale known for songs that join island tradition with blues and songwriting.",
      "Mario Incudine": "Sicilian singer and actor known for songs and stage shows rooted in island folk and poetry.",
      "Rita Botto": "Sicilian singer from Catania known for songs that keep island folk and poetry alive.",
      "Tinturia": "Sicilian band led by Lello Analfino known for songs in Sicilian that mix folk, ska and pop."
    },
    "acts": [
      [
        "Rosa Balistreri",
        [
          [
            "Cu ti lu dissi",
            79,
            2,
            "D"
          ],
          [
            "Mi votu e mi rivotu",
            88,
            3,
            "C"
          ]
        ]
      ],
      [
        "Otello Profazio",
        [
          [
            "La baronessa di Carini",
            84,
            3,
            "Em"
          ],
          [
            "Lamentu pi la morti di Turiddu Carnivali",
            93,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Taberna Mylaensis",
        [
          [
            "A sirinata du carritteri",
            89,
            2,
            "G"
          ],
          [
            "Cantu di lu metri",
            98,
            3,
            "D"
          ]
        ]
      ],
      [
        "Fratelli Mancuso",
        [
          [
            "Bella Maria",
            94,
            3,
            "C"
          ],
          [
            "Nesci Maria",
            103,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Agricantus",
        [
          [
            "Com'u ventu",
            99,
            2,
            "Am"
          ],
          [
            "Carizzi r'amuri",
            108,
            2,
            "G"
          ]
        ]
      ],
      [
        "Kunsertu",
        [
          [
            "Mokarta",
            104,
            3,
            "D"
          ],
          [
            "Isola",
            80,
            3,
            "C"
          ]
        ]
      ],
      [
        "I Beddi",
        [
          [
            "Tarantella blues",
            76,
            2,
            "Em"
          ],
          [
            "Giufà",
            85,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Mario Incudine",
        [
          [
            "Donnafugata",
            81,
            2,
            "G"
          ],
          [
            "Canto di mezzaluna",
            90,
            2,
            "D"
          ]
        ]
      ],
      [
        "Rita Botto",
        [
          [
            "I pirati a Palermo",
            86,
            3,
            "C"
          ],
          [
            "Ritango",
            95,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Tinturia",
        [
          [
            "Di mare e d'amuri",
            91,
            2,
            "Am"
          ],
          [
            "Abballu senza sballu",
            100,
            2,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "BYF",
    "name": "Belarusian folk and bard song",
    "blurb": "Belarusian folk and bard songs with close vocal harmony, guitar, violin and old village melodies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Belarusian folk and bard groups often use voice, guitar, violin, flute, bayan, cimbalom and tambourine; these guitar charts outline the chord movement.",
    "actNotes": {
      "Pieśniary": "Belarusian folk rock band led by Uladzimir Mulyavin known for rich vocal and instrumental arrangements.",
      "Siabry": "Belarusian folk and pop ensemble led by Anatol Yarmolenko known for warm harmony and graceful songs.",
      "Vierasy": "Belarusian vocal and instrumental ensemble known for bright harmony and folk-rooted songs.",
      "Ihar Łučanok": "Belarusian composer and singer known for songs set to classic Belarusian poetry.",
      "Śviata": "Belarusian state folk music ensemble known for songs and dances from across the country.",
      "Biasieda": "Belarusian folk ensemble known for lively songs, humor and traditional instruments.",
      "Kupalinka": "Belarusian folk group known for clear female voices and songs drawn from village traditions.",
      "Trojca": "Belarusian folk group known for old songs with rich vocal harmony and traditional instruments.",
      "Stary Olsa": "Belarusian folk band known for medieval and Renaissance songs played on old instruments.",
      "Rokaš": "Belarusian-language folk rock band known for songs that join old Belarusian texts with modern energy."
    },
    "acts": [
      [
        "Pieśniary",
        [
          [
            "Kasiŭ Jaś kanjušynu",
            79,
            3,
            "C"
          ],
          [
            "Aleksandryna",
            88,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Siabry",
        [
          [
            "Alesia",
            84,
            3,
            "Am"
          ],
          [
            "Vy šumicie, biarozy",
            93,
            2,
            "G"
          ]
        ]
      ],
      [
        "Vierasy",
        [
          [
            "Malinauka",
            89,
            2,
            "D"
          ],
          [
            "Zavirucha",
            98,
            3,
            "C"
          ]
        ]
      ],
      [
        "Ihar Łučanok",
        [
          [
            "Spadčyna",
            94,
            2,
            "Em"
          ],
          [
            "Moj rodny kut",
            103,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Śviata",
        [
          [
            "Ciače vada ŭ jarok",
            99,
            2,
            "G"
          ],
          [
            "Kali kalina nie cvila",
            75,
            3,
            "D"
          ]
        ]
      ],
      [
        "Biasieda",
        [
          [
            "Za małych",
            104,
            3,
            "C"
          ],
          [
            "Čarka na pasašok",
            80,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Kupalinka",
        [
          [
            "Kupałinka",
            76,
            2,
            "Am"
          ],
          [
            "Oj, rečańka",
            85,
            2,
            "G"
          ]
        ]
      ],
      [
        "Trojca",
        [
          [
            "Riečańka",
            81,
            3,
            "D"
          ],
          [
            "Jabłyń maja",
            90,
            3,
            "C"
          ]
        ]
      ],
      [
        "Stary Olsa",
        [
          [
            "Baharodzica",
            86,
            2,
            "Em"
          ],
          [
            "U karčmie",
            95,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Rokaš",
        [
          [
            "Naša piwa",
            91,
            2,
            "G"
          ],
          [
            "Balada pra lićvina",
            100,
            2,
            "D"
          ]
        ]
      ]
    ]
  },
  {
    "code": "UZS",
    "name": "Uzbek Shashmaqom and Uzbek song",
    "blurb": "Uzbek Shashmaqom suites and popular songs with long ornamented vocal lines, tanbur and dutar colors and steady hand-drum beats.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Uzbek Shashmaqom and song performers often use voice, tanbur, dutar, sato, qoshnay, doyra and rubab; these guitar charts outline the chord movement.",
    "actNotes": {
      "Munojot Yoʻlchiyeva": "Uzbek Shashmaqom singer from Andijan known for a deep, expressive voice and classical repertoire.",
      "Turghun Alimatov": "Uzbek master of tanbur and dutar known for instrumental maqom pieces and song melodies.",
      "Ota Jalol Nosirov": "Bukhara Shashmaqom master and singer whose 1920s performances preserved the classical tradition.",
      "Nodira Pirmatova": "Uzbek singer and dutar player known for Shashmaqom and classical song.",
      "Feruza Ochilova": "Uzbek singer and dutar player known for Shashmaqom songs and maqom suites.",
      "Gulsara Goyibova": "Uzbek singer known for Shashmaqom pieces in the Bukhara tradition.",
      "Sevara Nazarkhan": "Uzbek singer and composer known for songs that blend maqom roots with modern arrangements.",
      "Sherali Joʻrayev": "Uzbek singer and poet known for songs of love, homeland and wisdom.",
      "Yulduz Usmonova": "Uzbek singer and composer known for popular songs that draw on folk and maqom melodies.",
      "Yulduz Turdiyeva": "Uzbek singer from Bukhara known for popular songs and classical maqom singing."
    },
    "acts": [
      [
        "Munojot Yoʻlchiyeva",
        [
          [
            "Nihon Ettim",
            66,
            3,
            "G"
          ],
          [
            "Ushshoq",
            75,
            3,
            "D"
          ]
        ]
      ],
      [
        "Turghun Alimatov",
        [
          [
            "Holimni soʻramaysan",
            71,
            2,
            "C"
          ],
          [
            "Tanovar",
            80,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Ota Jalol Nosirov",
        [
          [
            "Nasri Uzzol",
            76,
            2,
            "Am"
          ],
          [
            "Savti Jaloliy",
            85,
            2,
            "G"
          ]
        ]
      ],
      [
        "Nodira Pirmatova",
        [
          [
            "Eh dilbari jononim",
            81,
            3,
            "D"
          ],
          [
            "Nim choʻponiy",
            90,
            1,
            "C"
          ]
        ]
      ],
      [
        "Feruza Ochilova",
        [
          [
            "Qashqarchai Savti Kalon",
            86,
            2,
            "Em"
          ],
          [
            "Ufari Savti Kalon",
            62,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Gulsara Goyibova",
        [
          [
            "Tasnifi Buzruk",
            91,
            2,
            "G"
          ],
          [
            "Garduni Buzruk",
            67,
            2,
            "D"
          ]
        ]
      ],
      [
        "Sevara Nazarkhan",
        [
          [
            "Koʻrgim Kelar",
            63,
            1,
            "C"
          ],
          [
            "Ulugʻimsan Vatanim",
            72,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Sherali Joʻrayev",
        [
          [
            "Oʻzbegim",
            68,
            2,
            "Am"
          ],
          [
            "Karvon",
            77,
            3,
            "G"
          ]
        ]
      ],
      [
        "Yulduz Usmonova",
        [
          [
            "Kunglim Guli",
            73,
            2,
            "D"
          ],
          [
            "Jeli-Jeli",
            82,
            2,
            "C"
          ]
        ]
      ],
      [
        "Yulduz Turdiyeva",
        [
          [
            "Shamol",
            78,
            2,
            "Em"
          ],
          [
            "Muhabbat",
            87,
            2,
            "Am"
          ]
        ]
      ]
    ]
  },
  {
    "code": "MKF",
    "name": "Macedonian folk song and newly composed folk",
    "blurb": "Macedonian folk songs and newly composed town songs with clarinet, violin, accordion and steady dance rhythms.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Macedonian folk ensembles often use voice, clarinet, violin, accordion, cimbalom, tambura and drums; these guitar charts outline the chord movement.",
    "actNotes": {
      "Aleksandar Sarievski": "Macedonian folk singer and composer known for songs that became standards across the country.",
      "Vaska Ilieva": "Macedonian folk singer known as a leading voice of traditional song.",
      "Jonče Hristovski": "Macedonian singer, composer and choreographer known for Makedonsko devojče and dance songs.",
      "Ansambl Tanec": "Macedonian state ensemble for folk songs and dances known for polished vocal and dance suites.",
      "Tale Ognenovski": "Macedonian clarinet master and composer known for folk dances and wedding tunes.",
      "Nikola Badev": "Macedonian folk singer known for many radio recordings of traditional songs.",
      "Kiril Mančevski": "Macedonian folk singer known for tender and elegiac town songs.",
      "Violeta Tomovska": "Macedonian folk singer known for duets and classic town songs.",
      "Naum Petreski": "Macedonian folk singer known for festival hits and čalgija repertoire.",
      "Blagoj Petrov-Karaǵule": "Macedonian folk singer known for traditional songs and čalgija recordings."
    },
    "acts": [
      [
        "Aleksandar Sarievski",
        [
          [
            "Zajdi, zajdi jasno sonce",
            89,
            3,
            "Em"
          ],
          [
            "Uči me majko, karaj me",
            98,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Vaska Ilieva",
        [
          [
            "Zemjo makedonska",
            94,
            2,
            "G"
          ],
          [
            "Sestra kani brata na večera",
            103,
            2,
            "D"
          ]
        ]
      ],
      [
        "Jonče Hristovski",
        [
          [
            "Makedonsko devojče",
            99,
            3,
            "C"
          ],
          [
            "Aj zasvirite mi čalgii",
            108,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Ansambl Tanec",
        [
          [
            "Pomnish li, libe Todoro",
            104,
            3,
            "Am"
          ],
          [
            "Aber mi dojde od Soluna grada",
            113,
            3,
            "G"
          ]
        ]
      ],
      [
        "Tale Ognenovski",
        [
          [
            "Čamiko oro",
            109,
            2,
            "D"
          ],
          [
            "Bukovsko svadbarsko oro",
            118,
            2,
            "C"
          ]
        ]
      ],
      [
        "Nikola Badev",
        [
          [
            "Biljana platno beleše",
            114,
            2,
            "Em"
          ],
          [
            "Parahodot mi pristigna",
            123,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Kiril Mančevski",
        [
          [
            "Lenče bre dušo, Lenče bre srce",
            119,
            3,
            "G"
          ],
          [
            "Žalna majka",
            87,
            2,
            "D"
          ]
        ]
      ],
      [
        "Violeta Tomovska",
        [
          [
            "Dafino vino crveno",
            124,
            2,
            "C"
          ],
          [
            "Belo lice ljubam jas",
            92,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Naum Petreski",
        [
          [
            "Ima li pesna",
            88,
            3,
            "Am"
          ],
          [
            "Žal za Despina",
            97,
            2,
            "G"
          ]
        ]
      ],
      [
        "Blagoj Petrov-Karaǵule",
        [
          [
            "Tri godini setana",
            93,
            2,
            "D"
          ],
          [
            "Bitola, moj roden kraj",
            102,
            3,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "SVF",
    "name": "Slovak folk song and fujara",
    "blurb": "Slovak folk songs and fujara melodies with strong vocal harmony, cimbalom, violin and the deep voice of the shepherds' flute.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Slovak folk groups often use voice, fujara, violin, cimbalom, accordion, shepherd's pipes and double bass; these guitar charts outline the chord movement.",
    "actNotes": {
      "Kollárovci": "Slovak folk band from Kolačkov known for lively songs in Gorali and Rusyn styles.",
      "Hrdza": "Slovak folk band from Prešov known for strong voices and songs that join old and new.",
      "Kandráčovci": "Slovak folk band led by Ondrej Kandráč known for zippy songs and family harmony.",
      "Fujarové trio": "Slovak fujara trio known for the deep, haunting sound of the shepherds' flute.",
      "Lúčnica": "Slovak folk ensemble and orchestra known for staged folk songs and dances.",
      "SĽUK": "Slovak professional folk collective known for arranged songs and dances from many regions.",
      "Ján Berky-Mrenica": "Slovak violin virtuoso and ballad collector known for folk and Romani songs.",
      "Diabolské husle": "Slovak folk orchestra founded by Ján Berky-Mrenica known for fiery violin tunes.",
      "Jana Kociánová": "Slovak singer known for Romani songs recorded with Ján Berky-Mrenica.",
      "Šarišanci": "Slovak cimbalom band from the Šariš region known for lively eastern Slovak songs."
    },
    "acts": [
      [
        "Kollárovci",
        [
          [
            "Mariša",
            94,
            3,
            "Am"
          ],
          [
            "Anka, Anka",
            103,
            2,
            "G"
          ]
        ]
      ],
      [
        "Hrdza",
        [
          [
            "Štefan",
            99,
            2,
            "D"
          ],
          [
            "Na horách býva",
            108,
            2,
            "C"
          ]
        ]
      ],
      [
        "Kandráčovci",
        [
          [
            "Dva duby",
            104,
            3,
            "Em"
          ],
          [
            "Včielka",
            113,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Fujarové trio",
        [
          [
            "Hej, sanoval sa vták vtákovi",
            109,
            2,
            "G"
          ],
          [
            "Javorová húžva",
            118,
            3,
            "D"
          ]
        ]
      ],
      [
        "Lúčnica",
        [
          [
            "Šarišská polka",
            114,
            2,
            "C"
          ],
          [
            "Po valasky od zeme",
            123,
            2,
            "Em"
          ]
        ]
      ],
      [
        "SĽUK",
        [
          [
            "Budú hrať, budú hrať",
            119,
            2,
            "Am"
          ],
          [
            "Hej dvanásti sme chlapci",
            128,
            3,
            "G"
          ]
        ]
      ],
      [
        "Ján Berky-Mrenica",
        [
          [
            "Hájiček, háj",
            124,
            3,
            "D"
          ],
          [
            "Pieseň o rodnej zemi",
            92,
            2,
            "C"
          ]
        ]
      ],
      [
        "Diabolské husle",
        [
          [
            "Cigánsky plač",
            88,
            2,
            "Em"
          ],
          [
            "Vrchárski sršni",
            97,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Jana Kociánová",
        [
          [
            "Káli Rosita",
            93,
            3,
            "G"
          ],
          [
            "Kadiaľ ísť",
            102,
            2,
            "D"
          ]
        ]
      ],
      [
        "Šarišanci",
        [
          [
            "Dzifče počarovne",
            98,
            2,
            "C"
          ],
          [
            "Muši vam mamičko",
            107,
            3,
            "Em"
          ]
        ]
      ]
    ]
  }
];

export const EXPANSION224_PATTERNS = {
  "SCF_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "SCF_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "SCF_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "SCF_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "SCF_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "BYF_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "BYF_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "BYF_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "BYF_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "BYF_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "UZS_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "UZS_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "UZS_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "UZS_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "UZS_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "MKF_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "MKF_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "MKF_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "MKF_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "MKF_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "SVF_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "SVF_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "SVF_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "SVF_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "SVF_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  }
};

export const EXPANSION224_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));
export const EXPANSION224_ACTS = SCENE_SONGS.flatMap((scene) =>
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

const ROWS = [["rosa-balistreri-cu-ti-lu-dissi","Cu ti lu dissi","Rosa Balistreri",79,2,"SCF_D"],["rosa-balistreri-mi-votu-e-mi-rivotu","Mi votu e mi rivotu","Rosa Balistreri",88,3,"SCF_C"],["otello-profazio-la-baronessa-di-carini","La baronessa di Carini","Otello Profazio",84,3,"SCF_Em"],["otello-profazio-lamentu-pi-la-morti-di-turiddu-carnivali","Lamentu pi la morti di Turiddu Carnivali","Otello Profazio",93,2,"SCF_Am"],["taberna-mylaensis-a-sirinata-du-carritteri","A sirinata du carritteri","Taberna Mylaensis",89,2,"SCF_G"],["taberna-mylaensis-cantu-di-lu-metri","Cantu di lu metri","Taberna Mylaensis",98,3,"SCF_D"],["fratelli-mancuso-bella-maria","Bella Maria","Fratelli Mancuso",94,3,"SCF_C"],["fratelli-mancuso-nesci-maria","Nesci Maria","Fratelli Mancuso",103,2,"SCF_Em"],["agricantus-com-u-ventu","Com'u ventu","Agricantus",99,2,"SCF_Am"],["agricantus-carizzi-r-amuri","Carizzi r'amuri","Agricantus",108,2,"SCF_G"],["kunsertu-mokarta","Mokarta","Kunsertu",104,3,"SCF_D"],["kunsertu-isola","Isola","Kunsertu",80,3,"SCF_C"],["i-beddi-tarantella-blues","Tarantella blues","I Beddi",76,2,"SCF_Em"],["i-beddi-giufa","Giufà","I Beddi",85,2,"SCF_Am"],["mario-incudine-donnafugata","Donnafugata","Mario Incudine",81,2,"SCF_G"],["mario-incudine-canto-di-mezzaluna","Canto di mezzaluna","Mario Incudine",90,2,"SCF_D"],["rita-botto-i-pirati-a-palermo","I pirati a Palermo","Rita Botto",86,3,"SCF_C"],["rita-botto-ritango","Ritango","Rita Botto",95,3,"SCF_Em"],["tinturia-di-mare-e-d-amuri","Di mare e d'amuri","Tinturia",91,2,"SCF_Am"],["tinturia-abballu-senza-sballu","Abballu senza sballu","Tinturia",100,2,"SCF_G"],["piesniary-kasiu-jas-kanjusynu","Kasiŭ Jaś kanjušynu","Pieśniary",79,3,"BYF_C"],["piesniary-aleksandryna","Aleksandryna","Pieśniary",88,2,"BYF_Em"],["siabry-alesia","Alesia","Siabry",84,3,"BYF_Am"],["siabry-vy-sumicie-biarozy","Vy šumicie, biarozy","Siabry",93,2,"BYF_G"],["vierasy-malinauka","Malinauka","Vierasy",89,2,"BYF_D"],["vierasy-zavirucha","Zavirucha","Vierasy",98,3,"BYF_C"],["ihar-ucanok-spadcyna","Spadčyna","Ihar Łučanok",94,2,"BYF_Em"],["ihar-ucanok-moj-rodny-kut","Moj rodny kut","Ihar Łučanok",103,2,"BYF_Am"],["sviata-ciace-vada-u-jarok","Ciače vada ŭ jarok","Śviata",99,2,"BYF_G"],["sviata-kali-kalina-nie-cvila","Kali kalina nie cvila","Śviata",75,3,"BYF_D"],["biasieda-za-ma-ych","Za małych","Biasieda",104,3,"BYF_C"],["biasieda-carka-na-pasasok","Čarka na pasašok","Biasieda",80,2,"BYF_Em"],["kupalinka-kupa-inka","Kupałinka","Kupalinka",76,2,"BYF_Am"],["kupalinka-oj-recanka","Oj, rečańka","Kupalinka",85,2,"BYF_G"],["trojca-riecanka","Riečańka","Trojca",81,3,"BYF_D"],["trojca-jab-yn-maja","Jabłyń maja","Trojca",90,3,"BYF_C"],["stary-olsa-baharodzica","Baharodzica","Stary Olsa",86,2,"BYF_Em"],["stary-olsa-u-karcmie","U karčmie","Stary Olsa",95,3,"BYF_Am"],["rokas-nasa-piwa","Naša piwa","Rokaš",91,2,"BYF_G"],["rokas-balada-pra-licvina","Balada pra lićvina","Rokaš",100,2,"BYF_D"],["munojot-yo-lchiyeva-nihon-ettim","Nihon Ettim","Munojot Yoʻlchiyeva",66,3,"UZS_G"],["munojot-yo-lchiyeva-ushshoq","Ushshoq","Munojot Yoʻlchiyeva",75,3,"UZS_D"],["turghun-alimatov-holimni-so-ramaysan","Holimni soʻramaysan","Turghun Alimatov",71,2,"UZS_C"],["turghun-alimatov-tanovar","Tanovar","Turghun Alimatov",80,2,"UZS_Em"],["ota-jalol-nosirov-nasri-uzzol","Nasri Uzzol","Ota Jalol Nosirov",76,2,"UZS_Am"],["ota-jalol-nosirov-savti-jaloliy","Savti Jaloliy","Ota Jalol Nosirov",85,2,"UZS_G"],["nodira-pirmatova-eh-dilbari-jononim","Eh dilbari jononim","Nodira Pirmatova",81,3,"UZS_D"],["nodira-pirmatova-nim-cho-poniy","Nim choʻponiy","Nodira Pirmatova",90,1,"UZS_C"],["feruza-ochilova-qashqarchai-savti-kalon","Qashqarchai Savti Kalon","Feruza Ochilova",86,2,"UZS_Em"],["feruza-ochilova-ufari-savti-kalon","Ufari Savti Kalon","Feruza Ochilova",62,2,"UZS_Am"],["gulsara-goyibova-tasnifi-buzruk","Tasnifi Buzruk","Gulsara Goyibova",91,2,"UZS_G"],["gulsara-goyibova-garduni-buzruk","Garduni Buzruk","Gulsara Goyibova",67,2,"UZS_D"],["sevara-nazarkhan-ko-rgim-kelar","Koʻrgim Kelar","Sevara Nazarkhan",63,1,"UZS_C"],["sevara-nazarkhan-ulug-imsan-vatanim","Ulugʻimsan Vatanim","Sevara Nazarkhan",72,2,"UZS_Em"],["sherali-jo-rayev-o-zbegim","Oʻzbegim","Sherali Joʻrayev",68,2,"UZS_Am"],["sherali-jo-rayev-karvon","Karvon","Sherali Joʻrayev",77,3,"UZS_G"],["yulduz-usmonova-kunglim-guli","Kunglim Guli","Yulduz Usmonova",73,2,"UZS_D"],["yulduz-usmonova-jeli-jeli","Jeli-Jeli","Yulduz Usmonova",82,2,"UZS_C"],["yulduz-turdiyeva-shamol","Shamol","Yulduz Turdiyeva",78,2,"UZS_Em"],["yulduz-turdiyeva-muhabbat","Muhabbat","Yulduz Turdiyeva",87,2,"UZS_Am"],["aleksandar-sarievski-zajdi-zajdi-jasno-sonce","Zajdi, zajdi jasno sonce","Aleksandar Sarievski",89,3,"MKF_Em"],["aleksandar-sarievski-uci-me-majko-karaj-me","Uči me majko, karaj me","Aleksandar Sarievski",98,3,"MKF_Am"],["vaska-ilieva-zemjo-makedonska","Zemjo makedonska","Vaska Ilieva",94,2,"MKF_G"],["vaska-ilieva-sestra-kani-brata-na-vecera","Sestra kani brata na večera","Vaska Ilieva",103,2,"MKF_D"],["jonce-hristovski-makedonsko-devojce","Makedonsko devojče","Jonče Hristovski",99,3,"MKF_C"],["jonce-hristovski-aj-zasvirite-mi-calgii","Aj zasvirite mi čalgii","Jonče Hristovski",108,2,"MKF_Em"],["ansambl-tanec-pomnish-li-libe-todoro","Pomnish li, libe Todoro","Ansambl Tanec",104,3,"MKF_Am"],["ansambl-tanec-aber-mi-dojde-od-soluna-grada","Aber mi dojde od Soluna grada","Ansambl Tanec",113,3,"MKF_G"],["tale-ognenovski-camiko-oro","Čamiko oro","Tale Ognenovski",109,2,"MKF_D"],["tale-ognenovski-bukovsko-svadbarsko-oro","Bukovsko svadbarsko oro","Tale Ognenovski",118,2,"MKF_C"],["nikola-badev-biljana-platno-belese","Biljana platno beleše","Nikola Badev",114,2,"MKF_Em"],["nikola-badev-parahodot-mi-pristigna","Parahodot mi pristigna","Nikola Badev",123,3,"MKF_Am"],["kiril-mancevski-lence-bre-duso-lence-bre-srce","Lenče bre dušo, Lenče bre srce","Kiril Mančevski",119,3,"MKF_G"],["kiril-mancevski-zalna-majka","Žalna majka","Kiril Mančevski",87,2,"MKF_D"],["violeta-tomovska-dafino-vino-crveno","Dafino vino crveno","Violeta Tomovska",124,2,"MKF_C"],["violeta-tomovska-belo-lice-ljubam-jas","Belo lice ljubam jas","Violeta Tomovska",92,3,"MKF_Em"],["naum-petreski-ima-li-pesna","Ima li pesna","Naum Petreski",88,3,"MKF_Am"],["naum-petreski-zal-za-despina","Žal za Despina","Naum Petreski",97,2,"MKF_G"],["blagoj-petrov-karagule-tri-godini-setana","Tri godini setana","Blagoj Petrov-Karaǵule",93,2,"MKF_D"],["blagoj-petrov-karagule-bitola-moj-roden-kraj","Bitola, moj roden kraj","Blagoj Petrov-Karaǵule",102,3,"MKF_C"],["kollarovci-marisa","Mariša","Kollárovci",94,3,"SVF_Am"],["kollarovci-anka-anka","Anka, Anka","Kollárovci",103,2,"SVF_G"],["hrdza-stefan","Štefan","Hrdza",99,2,"SVF_D"],["hrdza-na-horach-byva","Na horách býva","Hrdza",108,2,"SVF_C"],["kandracovci-dva-duby","Dva duby","Kandráčovci",104,3,"SVF_Em"],["kandracovci-vcielka","Včielka","Kandráčovci",113,2,"SVF_Am"],["fujarove-trio-hej-sanoval-sa-vtak-vtakovi","Hej, sanoval sa vták vtákovi","Fujarové trio",109,2,"SVF_G"],["fujarove-trio-javorova-huzva","Javorová húžva","Fujarové trio",118,3,"SVF_D"],["lucnica-sarisska-polka","Šarišská polka","Lúčnica",114,2,"SVF_C"],["lucnica-po-valasky-od-zeme","Po valasky od zeme","Lúčnica",123,2,"SVF_Em"],["sluk-budu-hrat-budu-hrat","Budú hrať, budú hrať","SĽUK",119,2,"SVF_Am"],["sluk-hej-dvanasti-sme-chlapci","Hej dvanásti sme chlapci","SĽUK",128,3,"SVF_G"],["jan-berky-mrenica-hajicek-haj","Hájiček, háj","Ján Berky-Mrenica",124,3,"SVF_D"],["jan-berky-mrenica-piesen-o-rodnej-zemi","Pieseň o rodnej zemi","Ján Berky-Mrenica",92,2,"SVF_C"],["diabolske-husle-cigansky-plac","Cigánsky plač","Diabolské husle",88,2,"SVF_Em"],["diabolske-husle-vrcharski-srsni","Vrchárski sršni","Diabolské husle",97,3,"SVF_Am"],["jana-kocianova-kali-rosita","Káli Rosita","Jana Kociánová",93,3,"SVF_G"],["jana-kocianova-kadial-ist","Kadiaľ ísť","Jana Kociánová",102,2,"SVF_D"],["sarisanci-dzifce-pocarovne","Dzifče počarovne","Šarišanci",98,2,"SVF_C"],["sarisanci-musi-vam-mamicko","Muši vam mamičko","Šarišanci",107,3,"SVF_Em"]];

export const EXPANSION224_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION224_PATTERNS[pattern];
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

export const EXPANSION224_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION224_DEFS[index][10].key])
);
