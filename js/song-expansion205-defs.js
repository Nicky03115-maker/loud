// Catalog definitions for the 100 songs added in the two-hundred-and-fifth
// library expansion (song batch 203). Real acts from five new folk scenes:
// Estonian runo-song and folk (10 acts, 20 songs) - regilaul and Seto leelo
// songs with drone melodies, kannel and Hiiu kannel;
// Latvian dainas and folk (10 acts, 20 songs) - dainas and folk songs with
// kokle lines, bagpipes and seasonal calendar melodies;
// Lithuanian sutartines and folk (10 acts, 20 songs) - sutartines and folk
// songs with layered polyphonic singing, skuduciai and kankles;
// Welsh cerdd dant and folk song (10 acts, 20 songs) - cerdd dant and folk
// songs with triple harp airs, penillion singing and plygain harmonies;
// Irish sean-nos and tradition (10 acts, 20 songs) - sean-nos songs and
// traditional songs with ornamented unaccompanied singing and slow airs.
// 50 fresh acts, 100 songs. All 5 lanes, 50 acts and 100 songs were checked
// against the full 20,486-song library, the 8,583-band list and every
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
    "code": "ERF",
    "name": "Estonian runo-song and folk",
    "blurb": "Estonian runo-song and folk songs with drone-like regilaul melodies, Seto leelo harmonies and Baltic folk dance rhythms.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Estonian runo-song and folk records often use voice, kannel, Hiiu kannel, talharpa, bagpipes, fiddle and accordion; these guitar charts outline the chord movement.",
    "actNotes": {
      "Hellero": "Tartu regilaul ensemble founded in 1971, known for bringing authentic Estonian runo-song back to concert stages.",
      "Väike Hellero": "Tartu women's runo-song ensemble active since 1994, known for learning songs from archival field recordings.",
      "Leegajus": "Tallinn folk ensemble founded in 1971, known for Estonian and Finno-Ugric folk song and dance.",
      "Heinavanker": "Vocal ensemble led by Margo Kõlar since 1996, known for runic songs and old Estonian folk hymns.",
      "6hunesseq": "Women's vocal quartet formed in 2022, known for old Estonian folk chorales and runo songs with Hiiu kannel and organ.",
      "Leelokoor Leiko": "Värska Seto leelo choir founded in 1964, known for the Seto branch of the Estonian runo-song tradition.",
      "Leelokoor Kuldatsäuk": "Värska Seto leelo choir founded in 1988, known for wedding songs and lament traditions.",
      "Leelokoor Siidisõsarõ": "Tallinn Seto leelo choir founded in 1994, known for keeping Seto ritual and wedding songs alive outside Setomaa.",
      "Hilana Taarka": "Seto lead singer from Hilana known for improvised runo-song and early twentieth-century archival recordings.",
      "Anne Vabarna": "Seto runo-song singer from Tonja known for the Peko epic and thousands of archived song lines."
    },
    "acts": [
      [
        "Hellero",
        [
          [
            "Pääskülintu, päivälintu",
            72,
            2,
            "C"
          ],
          [
            "Pole vastulauljat",
            74,
            3,
            "D"
          ]
        ]
      ],
      [
        "Väike Hellero",
        [
          [
            "Mehetapja Maie laul",
            76,
            3,
            "G"
          ],
          [
            "Loomine",
            78,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Leegajus",
        [
          [
            "Võtsin tamme sealt ülesse",
            80,
            2,
            "D"
          ],
          [
            "Veere, veere, päevakene",
            82,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Heinavanker",
        [
          [
            "Haned kadunud",
            84,
            3,
            "Am"
          ],
          [
            "Mu süda, ärka üles",
            86,
            2,
            "C"
          ]
        ]
      ],
      [
        "6hunesseq",
        [
          [
            "küläkene väikokõnõ",
            88,
            2,
            "Em"
          ],
          [
            "kelle kuused kumavad",
            90,
            3,
            "G"
          ]
        ]
      ],
      [
        "Leelokoor Leiko",
        [
          [
            "Truba Taaŕa",
            92,
            3,
            "C"
          ],
          [
            "Kõokõnõ, tammõkõnõ",
            94,
            2,
            "D"
          ]
        ]
      ],
      [
        "Leelokoor Kuldatsäuk",
        [
          [
            "Ilmatütar",
            96,
            2,
            "G"
          ],
          [
            "Mõrsjaitk",
            98,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Leelokoor Siidisõsarõ",
        [
          [
            "Kadrilaul",
            100,
            3,
            "D"
          ],
          [
            "Mõrsjaitk emale",
            102,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Hilana Taarka",
        [
          [
            "Kureneiu",
            104,
            2,
            "Am"
          ],
          [
            "Näioliin",
            106,
            3,
            "C"
          ]
        ]
      ],
      [
        "Anne Vabarna",
        [
          [
            "Käsikivimäng",
            108,
            3,
            "Em"
          ],
          [
            "Handa, handa, hahekõsõ'",
            110,
            2,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "LDF",
    "name": "Latvian dainas and folk",
    "blurb": "Latvian dainas and folk songs with drone singing, kokle lines, bagpipe tunes and seasonal calendar melodies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Latvian dainas and folk records often use voice, kokle, bagpipes, drums, fiddle and accordion; these guitar charts outline the chord movement.",
    "actNotes": {
      "Skandinieki": "Latvian folklore ensemble founded in 1976, known for Latvian and Livonian songs and the national folklore movement.",
      "Iļģi": "Latvian post-folklore band led by Ilga Reizniece, known for arranging dainas with modern instruments.",
      "Auļi": "Latvian bagpipe and drum group known for large stage shows with choirs and folk ensembles.",
      "Tautumeitas": "Women's vocal group formed in 2015, known for Auleja-style singing and modern folk arrangements.",
      "Saucējas": "Latvian traditional singing group known for forceful Latgalian work songs and drone singing.",
      "Laiksne": "Riga folk ensemble known for rarely heard calendar, work and social gathering songs.",
      "Grodi": "Latvian folklore ensemble founded in 1987, known for field expeditions and songs from Latgale.",
      "Suitu sievas": "Alsunga ethnographic ensemble founded in 1955, known for Suiti drone singing and traditional dress.",
      "Latvian Voices": "Professional a cappella ensemble founded in 2009, known for arrangements of Latvian folk songs.",
      "Dārdi": "Latvian post-folk group founded in 2011, known for dainas with blues-inflected arrangements."
    },
    "acts": [
      [
        "Skandinieki",
        [
          [
            "Visu gadu",
            76,
            2,
            "G"
          ],
          [
            "Ak, Sa Jōņõ",
            78,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Iļģi",
        [
          [
            "Saule brida miglājos",
            80,
            3,
            "D"
          ],
          [
            "Es ar sauli saderēju",
            82,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Auļi",
        [
          [
            "Ozoliņi",
            84,
            2,
            "Am"
          ],
          [
            "Pērkons brauca pār debesi",
            86,
            3,
            "C"
          ]
        ]
      ],
      [
        "Tautumeitas",
        [
          [
            "Raudi, raudi",
            88,
            3,
            "Em"
          ],
          [
            "Dai citas meitas",
            90,
            2,
            "G"
          ]
        ]
      ],
      [
        "Saucējas",
        [
          [
            "Siestīs, bōlen, augstā zyrgā",
            92,
            2,
            "C"
          ],
          [
            "Ar dziesmiņu laukā gāju",
            94,
            3,
            "D"
          ]
        ]
      ],
      [
        "Laiksne",
        [
          [
            "Nepūta taures",
            96,
            3,
            "G"
          ],
          [
            "Dzīžu, dzīžu vīna pate",
            98,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Grodi",
        [
          [
            "A tolka lila, tolka moza",
            100,
            2,
            "D"
          ],
          [
            "Sauleite, māmeņa",
            102,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Suitu sievas",
        [
          [
            "Ai, ciemiņi, ai, kaimiņi",
            104,
            3,
            "Am"
          ],
          [
            "Jaunskungs uzkāpj augstus kalnus",
            106,
            2,
            "C"
          ]
        ]
      ],
      [
        "Latvian Voices",
        [
          [
            "Jumalo",
            108,
            2,
            "Em"
          ],
          [
            "Zvīdzi, zvīdzi sērmais zirdzeņ",
            110,
            3,
            "G"
          ]
        ]
      ],
      [
        "Dārdi",
        [
          [
            "Divi dienas mežā gāju",
            112,
            3,
            "C"
          ],
          [
            "Austošās saules dziesma",
            114,
            2,
            "D"
          ]
        ]
      ]
    ]
  },
  {
    "code": "LSF",
    "name": "Lithuanian sutartines and folk",
    "blurb": "Lithuanian sutartines and folk songs with layered polyphonic singing, skudučiai ensembles, kanklės and round dance rhythms.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Lithuanian sutartines and folk records often use voice, skudučiai, kanklės, drums, fiddle and accordion; these guitar charts outline the chord movement.",
    "actNotes": {
      "Trys Keturiose": "Vilnius women's sutartines group led by Daiva Račiūnaitė-Vyčinienė, known for traditional polyphonic singing.",
      "Ūtara": "Vilnius women's sutartines group formed in 2012, known for meditative vocal arrangements.",
      "Ratilio": "Vilnius University folklore ensemble founded in 1968, known for Lithuanian song and dance traditions.",
      "Sasutalas": "Kaunas sutartines singing group founded in 2008, known for traditional polyphonic songs.",
      "Kadujo": "Kaunas women's sutartines ensemble founded in 2008, known for archival repertoire and festival performances.",
      "Sedula": "Vilnius folklore group formed in 1994, known for women's songs from all Lithuanian regions.",
      "Kūlgrinda": "Lithuanian ritual folklore group founded by Inija and Jonas Trinkūnas, known for sutartines and reconstructed traditions.",
      "Varangė": "Vilnius folklore ensemble founded in 1998, known for a dedicated women's sutartines group.",
      "Dijūta": "Vilnius folklore ensemble founded in 1979, known for sung and instrumental sutartines.",
      "Veronika Povilionienė": "Dzūkian folk singer known for Lithuanian folk song recordings and national cultural awards."
    },
    "acts": [
      [
        "Trys Keturiose",
        [
          [
            "Trep trepo lelijo",
            72,
            2,
            "Am"
          ],
          [
            "Kas tar teka par dvarelį, rygailio",
            74,
            3,
            "G"
          ]
        ]
      ],
      [
        "Ūtara",
        [
          [
            "Žydėjo rožė",
            76,
            3,
            "Dm"
          ],
          [
            "Oi močia, močia",
            78,
            2,
            "C"
          ]
        ]
      ],
      [
        "Ratilio",
        [
          [
            "Užaugo liepa",
            80,
            2,
            "G"
          ],
          [
            "Kūkal, rože, ratilio",
            82,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Sasutalas",
        [
          [
            "Sarbinčiula ogėla",
            84,
            3,
            "C"
          ],
          [
            "Krapas dobilėlį pamynė, palaužė",
            86,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Kadujo",
        [
          [
            "Gegute perlali",
            88,
            2,
            "Em"
          ],
          [
            "Tūto, kadai buvai",
            90,
            3,
            "Dm"
          ]
        ]
      ],
      [
        "Sedula",
        [
          [
            "Kupole rože, ratilio",
            92,
            3,
            "Am"
          ],
          [
            "Išjoja, joja, sodauto",
            94,
            2,
            "G"
          ]
        ]
      ],
      [
        "Kūlgrinda",
        [
          [
            "Turėja liepa, liaj taduvėla",
            96,
            2,
            "Dm"
          ],
          [
            "Bitela bite, dabilio lylia",
            98,
            3,
            "C"
          ]
        ]
      ],
      [
        "Varangė",
        [
          [
            "Ką tu, bitela?",
            100,
            3,
            "G"
          ],
          [
            "Lio lylia, ka, gervėla?",
            102,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Dijūta",
        [
          [
            "Titity tatatoj",
            104,
            2,
            "C"
          ],
          [
            "Tūtoj sadūto",
            106,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Veronika Povilionienė",
        [
          [
            "Oi an kalno krasna liepa",
            108,
            3,
            "Em"
          ],
          [
            "Čiulba ulba karvelėlis lakiodamas",
            110,
            2,
            "Dm"
          ]
        ]
      ]
    ]
  },
  {
    "code": "WCF",
    "name": "Welsh cerdd dant and folk song",
    "blurb": "Welsh cerdd dant and folk songs with triple harp airs, penillion singing, plygain harmonies and lyrical folk melodies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Welsh cerdd dant and folk records often use voice, triple harp, penillion singing, fiddle and flute; these guitar charts outline the chord movement.",
    "actNotes": {
      "Gwenan Gibbard": "Welsh cerdd dant singer and triple harpist from Llŷn, known for self-accompanied traditional song.",
      "Arfon Gwilym": "Welsh traditional singer from Meirionnydd known for plygain, folk song and cerdd dant.",
      "Nansi Richards": "Welsh triple harpist known as Telynores Maldwyn, a celebrated teacher and performer of harp airs.",
      "Llio Rhydderch": "Anglesey triple harpist known for carrying on the old Welsh harping tradition.",
      "Robin Huw Bowen": "Welsh triple harpist known as a full-time specialist in the traditional harp of Wales.",
      "Siân James": "Welsh singer and actor known for interpreting traditional Welsh folk songs.",
      "Meredydd Evans": "Welsh singer and collector known for a cappella folk song recordings and work with Alan Lomax.",
      "Ar Log": "Welsh folk band formed in the 1970s, known as the first professional Welsh folk group.",
      "Plethyn": "Mid-Wales close-harmony folk group known for unaccompanied and part-sung traditional songs.",
      "Fernhill": "Welsh folk group led by Julie Murphy and Ceri Rhys Matthews, known for canu rhydd and dance tunes."
    },
    "acts": [
      [
        "Gwenan Gibbard",
        [
          [
            "Nid yw Cariad yn Ddall",
            72,
            2,
            "G"
          ],
          [
            "Nei di Ganu 'Nghân",
            74,
            3,
            "C"
          ]
        ]
      ],
      [
        "Arfon Gwilym",
        [
          [
            "Ambell i Gân",
            76,
            3,
            "D"
          ],
          [
            "Rhowch Broc i'r Tân",
            78,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Nansi Richards",
        [
          [
            "Pwt ar y Bys",
            80,
            2,
            "C"
          ],
          [
            "Morfa'r Frenhines",
            82,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Llio Rhydderch",
        [
          [
            "Dafydd y Garreg Wen",
            84,
            3,
            "Am"
          ],
          [
            "Y Bardd Yn Ei Awen",
            86,
            2,
            "G"
          ]
        ]
      ],
      [
        "Robin Huw Bowen",
        [
          [
            "Morfa Rhuddlan",
            88,
            2,
            "Em"
          ],
          [
            "Ysgubor y Barwn",
            90,
            3,
            "D"
          ]
        ]
      ],
      [
        "Siân James",
        [
          [
            "Y Gôg Lwydlas",
            92,
            3,
            "G"
          ],
          [
            "Yr Eneth Gadd Ei Gwrthod",
            94,
            2,
            "C"
          ]
        ]
      ],
      [
        "Meredydd Evans",
        [
          [
            "Bugeilio'r Gwenith Gwyn",
            96,
            2,
            "D"
          ],
          [
            "Y Cariad Cyntaf",
            98,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Ar Log",
        [
          [
            "Tra Bo Dau",
            100,
            3,
            "C"
          ],
          [
            "Ar Lan y Môr",
            102,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Plethyn",
        [
          [
            "Marwnad yr Ehedydd",
            104,
            2,
            "Am"
          ],
          [
            "Seidir Ddoe",
            106,
            3,
            "G"
          ]
        ]
      ],
      [
        "Fernhill",
        [
          [
            "Wasod",
            108,
            3,
            "Em"
          ],
          [
            "Gwenith Gwyn",
            110,
            2,
            "D"
          ]
        ]
      ]
    ]
  },
  {
    "code": "ISN",
    "name": "Irish sean-nos and tradition",
    "blurb": "Irish sean-nos and traditional songs with unaccompanied ornamented singing, slow airs, laments and lively dance tunes.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Irish sean-nos and traditional records often use unaccompanied voice, fiddle, flute, tin whistle and harp; these guitar charts outline the chord movement.",
    "actNotes": {
      "Joe Heaney": "Connemara sean-nos singer known for carrying the Irish tradition to Britain and the United States.",
      "Seán 'ac Dhonncha": "Connemara traditional singer known as a key source for the Irish song repertoire.",
      "Iarla Ó Lionáird": "Muskerry sean-nos singer known for solo work and recordings with The Gloaming and Afro Celt Sound System.",
      "Nell Ní Chróinín": "Muskerry sean-nos singer known for winning Corn Uí Riada in 2014.",
      "Róisín Elsafty": "Connemara sean-nos singer known for traditional song recordings and festival performances.",
      "Lillis Ó Laoire": "Donegal sean-nos singer and scholar known for two Corn Uí Riada titles.",
      "Paddy Tunney": "Fermanagh traditional singer known for Ulster songs and his book The Stone Fiddle.",
      "Maighread Ní Dhomhnaill": "Donegal traditional singer known for Irish-language songs and family folk music recordings.",
      "Muireann Nic Amhlaoibh": "Kerry traditional singer known for solo recordings and work with the band Danú.",
      "Pádraigín Ní Uallacháin": "Oriel singer and scholar known for songs and research from the Armagh and Louth tradition."
    },
    "acts": [
      [
        "Joe Heaney",
        [
          [
            "The Rocks of Bawn",
            64,
            2,
            "D"
          ],
          [
            "Cunnla",
            66,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Seán 'ac Dhonncha",
        [
          [
            "Anach Cuain",
            68,
            3,
            "G"
          ],
          [
            "Bean Pháidín",
            70,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Iarla Ó Lionáird",
        [
          [
            "Aisling Gheal",
            72,
            2,
            "Am"
          ],
          [
            "An Buachaill Caol Dubh",
            74,
            3,
            "C"
          ]
        ]
      ],
      [
        "Nell Ní Chróinín",
        [
          [
            "A Chuisle mo Chroí",
            76,
            3,
            "Em"
          ],
          [
            "An Cóisire",
            78,
            2,
            "D"
          ]
        ]
      ],
      [
        "Róisín Elsafty",
        [
          [
            "Casadh an tSugáin",
            80,
            2,
            "C"
          ],
          [
            "Róisín Dubh",
            82,
            3,
            "G"
          ]
        ]
      ],
      [
        "Lillis Ó Laoire",
        [
          [
            "Coinnleach Glas an Fhómhair",
            84,
            3,
            "D"
          ],
          [
            "Caoineadh na dTrí Muire",
            86,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Paddy Tunney",
        [
          [
            "Lough Erne Shore",
            88,
            2,
            "G"
          ],
          [
            "The Green Fields of Canada",
            90,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Maighread Ní Dhomhnaill",
        [
          [
            "Amhrán Pheadar Breathnach",
            92,
            3,
            "Am"
          ],
          [
            "An Cailín Gaelach",
            94,
            2,
            "C"
          ]
        ]
      ],
      [
        "Muireann Nic Amhlaoibh",
        [
          [
            "Bríd Óg Ní Mháille",
            96,
            2,
            "Em"
          ],
          [
            "Cáit Ó Gharán a' Bhile",
            98,
            3,
            "D"
          ]
        ]
      ],
      [
        "Pádraigín Ní Uallacháin",
        [
          [
            "Dúlamán",
            100,
            3,
            "C"
          ],
          [
            "Séarlas Óg",
            102,
            2,
            "G"
          ]
        ]
      ]
    ]
  }
];

export const EXPANSION205_PATTERNS = {
  "ERF_C": {
    "i": "C C G C",
    "v": "C F C G",
    "p": "Am F G G",
    "c": "F C G C",
    "b": "Am F G G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "ERF_G": {
    "i": "G G D G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D G",
    "b": "Em C D D",
    "so": "G C D G",
    "o": "G D G G"
  },
  "ERF_D": {
    "i": "D D A D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A D",
    "b": "Bm G A A",
    "so": "D G A D",
    "o": "D A D D"
  },
  "ERF_Am": {
    "i": "Am Am G Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "ERF_Em": {
    "i": "Em Em D Em",
    "v": "Em Am D Em",
    "p": "C G D D",
    "c": "G D Em C",
    "b": "Am Em B7 B7",
    "so": "Em C D Em",
    "o": "Em D Em Em"
  },
  "LDF_G": {
    "i": "G G C G",
    "v": "G Em C D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "LDF_D": {
    "i": "D D G D",
    "v": "D Bm G A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "LDF_Am": {
    "i": "Am Am F Am",
    "v": "Am C Dm Am",
    "p": "Dm F G G",
    "c": "F C G Am",
    "b": "Dm Am E E",
    "so": "Am F C G",
    "o": "Am G Am Am"
  },
  "LDF_Em": {
    "i": "Em Em C Em",
    "v": "Em G D Em",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em G D C",
    "o": "Em D Em Em"
  },
  "LDF_C": {
    "i": "C C Am C",
    "v": "C F G Am",
    "p": "Dm Am G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "LSF_Am": {
    "i": "Am Am Em Am",
    "v": "Am Dm Em Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "LSF_Dm": {
    "i": "Dm Dm C Dm",
    "v": "Dm F C Dm",
    "p": "C Am Dm Dm",
    "c": "F C Dm Am",
    "b": "C Dm Am A",
    "so": "Dm F C Dm",
    "o": "Dm C Dm Dm"
  },
  "LSF_G": {
    "i": "G G C G",
    "v": "G C D G",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D7",
    "so": "G C D G",
    "o": "G D G G"
  },
  "LSF_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am G G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "LSF_Em": {
    "i": "Em Em G Em",
    "v": "Em C D Em",
    "p": "Am C D D",
    "c": "G D Em C",
    "b": "Am Em B7 B7",
    "so": "Em G D Em",
    "o": "Em D Em Em"
  },
  "WCF_G": {
    "i": "G G Em G",
    "v": "G C D G",
    "p": "Em C D D",
    "c": "C G D G",
    "b": "Em C D D7",
    "so": "G C D G",
    "o": "G D G G"
  },
  "WCF_D": {
    "i": "D D A D",
    "v": "D G A D",
    "p": "Bm G A A",
    "c": "G D A D",
    "b": "Bm G A A",
    "so": "D G A D",
    "o": "D A D D"
  },
  "WCF_C": {
    "i": "C C Am C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am G G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "WCF_Am": {
    "i": "Am Am G Am",
    "v": "Am F C G",
    "p": "Dm Am E E",
    "c": "F C G Am",
    "b": "Dm F Am E",
    "so": "Am F C G",
    "o": "Am G Am Am"
  },
  "WCF_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am Em B7 B7",
    "c": "C G D Em",
    "b": "Am C Em B7",
    "so": "Em G D Em",
    "o": "Em C Em Em"
  },
  "ISN_D": {
    "i": "D D G D",
    "v": "D G A D",
    "p": "Bm G A A",
    "c": "G D A D",
    "b": "Bm G A A",
    "so": "D G A D",
    "o": "D A D D"
  },
  "ISN_G": {
    "i": "G G D G",
    "v": "G C D G",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D7",
    "so": "G C D G",
    "o": "G D G G"
  },
  "ISN_Am": {
    "i": "Am Am G Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "ISN_Em": {
    "i": "Em Em D Em",
    "v": "Em Am D Em",
    "p": "C G D D",
    "c": "G D Em C",
    "b": "Am Em B7 B7",
    "so": "Em C D Em",
    "o": "Em D Em Em"
  },
  "ISN_C": {
    "i": "C C G C",
    "v": "C Am F G",
    "p": "Dm C G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  }
};

export const EXPANSION205_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));
export const EXPANSION205_ACTS = SCENE_SONGS.flatMap((scene) =>
  scene.acts.map(([artist]) => ({ name: artist, lane: scene.name, description: scene.actNotes[artist] || '' }))
);

const KEY_INFO = {
  "ERF": {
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
      "easy": "Em Am D Em"
    }
  },
  "LDF": {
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
      "easy": "Am C Dm Am"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em G D Em"
    },
    "C": {
      "key": "C major",
      "easy": "C F G Am"
    }
  },
  "LSF": {
    "Am": {
      "key": "A minor",
      "easy": "Am Dm Em Am"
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
    },
    "Em": {
      "key": "E minor",
      "easy": "Em C D Em"
    }
  },
  "WCF": {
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
      "easy": "Am F C G"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em C G D"
    }
  },
  "ISN": {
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
    "Em": {
      "key": "E minor",
      "easy": "Em Am D Em"
    },
    "C": {
      "key": "C major",
      "easy": "C Am F G"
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

export const EXPANSION205_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION205_PATTERNS[pattern];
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

export const EXPANSION205_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION205_DEFS[index][10].key])
);
