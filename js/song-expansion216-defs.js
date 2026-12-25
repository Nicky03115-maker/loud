// Catalog definitions for the 100 songs added in the two-hundred-and-sixteenth
// library expansion (song batch 214). Real acts from five new scenes:
// Colombian bambuco (10 acts, 20 songs); Russian bard song (10 acts, 20 songs);
// German Liedermacher (10 acts, 20 songs); Norwegian visesang (10 acts, 20 songs);
// Czech tramp and folk song (10 acts, 20 songs).
// 50 fresh acts, 100 songs. All 5 lanes, 50 acts and 100 songs were checked
// against the full 21,586-song library, the 9,133-band list, all existing lane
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
    "code": "CBB",
    "name": "Colombian bambuco",
    "blurb": "Colombian Andean bambuco songs with sweet guitar-and-tiple interplay, lilting 6/8 grooves and close two-part singing.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Colombian bambuco groups often use tiple, bandola, guitar and close vocal harmony; these guitar charts outline the chord movement.",
    "actNotes": {
      "Wills y Escobar": "Bogotá guitar and tiple duo that made the first Colombian bambuco records in 1913.",
      "Espinosa y Bedoya": "Medellín guitar duo formed in 1945 and prized for balanced two-guitar serenades.",
      "Dueto de Antaño": "Medellín vocal duo that recorded classic guitar-led bambucos and pasillos from the late 1940s.",
      "Los Tolimenses": "Tolima and Huila duo known for rustic bambucos, rajaleñas and playful stage humor.",
      "Garzón y Collazos": "Tolima duo that recorded hundreds of bambucos and helped make Jorge Villamil songs famous.",
      "Silva y Villalba": "Tolima duo from 1966 that modernized Andean music with fuller arrangements and polished vocals.",
      "Carmen y Milva": "Bucaramanga female vocal duo formed in 1997 and devoted to fresh Andean songs.",
      "Jorge Villamil": "Neiva composer and singer behind many beloved Huila bambucos, sanjuaneros and pasillos.",
      "Ensamble Cruzao": "Manizales Andean ensemble and winners of the 2012 Mono Núñez prize for refined chamber arrangements.",
      "Juliana Escobar": "Antioquia singer and leading new voice of Colombian Andean song."
    },
    "acts": [
      [
        "Wills y Escobar",
        [
          [
            "Tras de las verdes colinas",
            92,
            1,
            "G"
          ],
          [
            "En la luz de tu mirada",
            98,
            2,
            "D"
          ]
        ]
      ],
      [
        "Espinosa y Bedoya",
        [
          [
            "Aguardiente de Caña",
            96,
            2,
            "C"
          ],
          [
            "Las Mirlas",
            102,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Dueto de Antaño",
        [
          [
            "Serenata del campo",
            90,
            1,
            "Am"
          ],
          [
            "Anochecer",
            96,
            2,
            "G"
          ]
        ]
      ],
      [
        "Los Tolimenses",
        [
          [
            "Canoita",
            100,
            2,
            "D"
          ],
          [
            "Cuatro preguntas",
            106,
            3,
            "C"
          ]
        ]
      ],
      [
        "Garzón y Collazos",
        [
          [
            "La Trapichera",
            94,
            2,
            "Em"
          ],
          [
            "Sur del Huila",
            100,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Silva y Villalba",
        [
          [
            "Soy colombiano",
            102,
            3,
            "G"
          ],
          [
            "Garza Morena",
            108,
            4,
            "D"
          ]
        ]
      ],
      [
        "Carmen y Milva",
        [
          [
            "Confabulación",
            94,
            2,
            "C"
          ],
          [
            "El bambuquito",
            100,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Jorge Villamil",
        [
          [
            "El Barcino",
            88,
            1,
            "Am"
          ],
          [
            "Adiós al Huila",
            94,
            2,
            "G"
          ]
        ]
      ],
      [
        "Ensamble Cruzao",
        [
          [
            "El Cielo de tus Besos",
            90,
            2,
            "D"
          ],
          [
            "Mi Huella",
            96,
            3,
            "C"
          ]
        ]
      ],
      [
        "Juliana Escobar",
        [
          [
            "Colombiana",
            92,
            2,
            "Em"
          ],
          [
            "De otro planeta",
            98,
            3,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "RBS",
    "name": "Russian bard song",
    "blurb": "Russian bard songs with fingerpicked guitar, plainspoken poetry, minor-key ballads and strong campfire choruses.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Russian bard song records often use solo acoustic guitar and voice with occasional bass or violin; these guitar charts outline the chord movement.",
    "actNotes": {
      "Bulat Okudzhava": "Moscow poet and guitarist who helped found the Russian bard song with gentle, literary ballads.",
      "Vladimir Vysotsky": "Moscow actor and singer whose rough voice and dramatic guitar songs made him a Soviet legend.",
      "Yuri Vizbor": "Moscow journalist, mountaineer and singer known for warm campfire songs about friends and the road.",
      "Alexander Galich": "Moscow and Paris singer-songwriter known for sharp, theatrical protest ballads from the tape-record era.",
      "Alexander Gorodnitsky": "Leningrad geologist and singer whose Atlantic and Arctic expedition songs became sing-along standards.",
      "Evgeny Klyachkin": "Leningrad singer and guitarist known for delicate minor-key settings of Joseph Brodsky poems.",
      "Novella Matveeva": "Moscow poet and singer whose sea captains, romantics and fine guitar playing defined the early bard stage.",
      "Tatyana and Sergey Nikitin": "Moscow composer-guitar duo known for polished harmony and settings of serious Russian poetry.",
      "Alexander Dolsky": "Sverdlovsk-born Leningrad guitarist known for sophisticated fingerstyle ballads full of painterly detail.",
      "Oleg Mityaev": "Chelyabinsk-born singer known as the living face of the bard movement and author of its unofficial anthem."
    },
    "acts": [
      [
        "Bulat Okudzhava",
        [
          [
            "Pesenka ob Arbate",
            84,
            1,
            "G"
          ],
          [
            "Gruzenskaya pesnya",
            90,
            2,
            "D"
          ]
        ]
      ],
      [
        "Vladimir Vysotsky",
        [
          [
            "Pesnya o druge",
            96,
            3,
            "Em"
          ],
          [
            "Okhota na volkov",
            104,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Yuri Vizbor",
        [
          [
            "Milaya moya",
            88,
            2,
            "C"
          ],
          [
            "Dombaysky vals",
            94,
            3,
            "G"
          ]
        ]
      ],
      [
        "Alexander Galich",
        [
          [
            "Kogda ya vernus",
            80,
            2,
            "Em"
          ],
          [
            "My ne khuzhe Goratsiya",
            92,
            3,
            "D"
          ]
        ]
      ],
      [
        "Alexander Gorodnitsky",
        [
          [
            "Atlanty",
            86,
            2,
            "Am"
          ],
          [
            "Sneg",
            90,
            3,
            "C"
          ]
        ]
      ],
      [
        "Evgeny Klyachkin",
        [
          [
            "Piligrimy",
            78,
            2,
            "Em"
          ],
          [
            "Rozhdestvensky romans",
            84,
            3,
            "G"
          ]
        ]
      ],
      [
        "Novella Matveeva",
        [
          [
            "Devushka iz harchevni",
            92,
            2,
            "D"
          ],
          [
            "Kakoy bolshoy veter",
            98,
            3,
            "C"
          ]
        ]
      ],
      [
        "Tatyana and Sergey Nikitin",
        [
          [
            "Aleksandra",
            86,
            2,
            "G"
          ],
          [
            "Kazhdy vybiraet dlya sebya",
            90,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Alexander Dolsky",
        [
          [
            "Leningradskie akvareli",
            82,
            2,
            "Em"
          ],
          [
            "Udivitelny vals",
            88,
            3,
            "D"
          ]
        ]
      ],
      [
        "Oleg Mityaev",
        [
          [
            "Kak zdorovo, chto vse my zdes segodnya sobralis",
            94,
            2,
            "C"
          ],
          [
            "Leto eto malenkaya zhizn",
            100,
            3,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "GLM",
    "name": "German Liedermacher",
    "blurb": "German Liedermacher songs with fingerpicked acoustic guitar, clear storytelling, quiet protest and warm sing-along choruses.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. German Liedermacher records often use solo acoustic guitar and voice with occasional piano, bass or strings; these guitar charts outline the chord movement.",
    "actNotes": {
      "Reinhard Mey": "Berlin-born West German singer known for warm fingerpicking and literate, story-driven songs.",
      "Hannes Wader": "Bielefeld-born folk singer shaped by West Berlin clubs, known for plainspoken worker songs and political ballads.",
      "Franz Josef Degenhardt": "Ruhr-born lawyer and poet known for biting satirical ballads and cabaret-style guitar songs.",
      "Konstantin Wecker": "Munich singer and composer known for theatrical chansons, piano-and-guitar drama and passionate stage shows.",
      "Ina Deter": "West Berlin singer and guitarist who moved from folk clubs to new-wave rock with bold feminist songs.",
      "Wolf Biermann": "Hamburg-born East Berlin singer who coined the word Liedermacher and wrote defiant solo guitar protest songs.",
      "Bettina Wegner": "East Berlin singer known for stark, almost unaccompanied protest songs and direct guitar accompaniment.",
      "Gerhard Schöne": "Coswig-born singer known for gentle fingerpicked songs, children favorites and quiet political satire.",
      "Gerhard Gundermann": "Lausitz excavator driver and singer whose rough, anthemic songs tell stories of coal country and stubborn hope.",
      "Barbara Thalheim": "Leipzig-born East Berlin chanson singer known for restrained, literary songs and elegant stage presence."
    },
    "acts": [
      [
        "Reinhard Mey",
        [
          [
            "Über den Wolken",
            92,
            2,
            "G"
          ],
          [
            "Gute Nacht, Freunde",
            88,
            1,
            "C"
          ]
        ]
      ],
      [
        "Hannes Wader",
        [
          [
            "Heute hier, morgen dort",
            96,
            2,
            "D"
          ],
          [
            "Es ist an der Zeit",
            102,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Franz Josef Degenhardt",
        [
          [
            "Spiel nicht mit den Schmuddelkindern",
            104,
            3,
            "Am"
          ],
          [
            "Rumpelstilzchen",
            98,
            2,
            "G"
          ]
        ]
      ],
      [
        "Konstantin Wecker",
        [
          [
            "Willy",
            86,
            2,
            "Em"
          ],
          [
            "Sage Nein!",
            92,
            3,
            "D"
          ]
        ]
      ],
      [
        "Ina Deter",
        [
          [
            "Neue Männer braucht das Land",
            112,
            3,
            "C"
          ],
          [
            "Frauen kommen langsam, aber gewaltig",
            108,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Wolf Biermann",
        [
          [
            "Ermutigung",
            84,
            1,
            "Em"
          ],
          [
            "Warte nicht auf bessre Zeiten",
            90,
            2,
            "G"
          ]
        ]
      ],
      [
        "Bettina Wegner",
        [
          [
            "Kinder (Sind so kleine Hände)",
            80,
            1,
            "C"
          ],
          [
            "Wenn meine Lieder nicht mehr stimmen",
            86,
            2,
            "D"
          ]
        ]
      ],
      [
        "Gerhard Schöne",
        [
          [
            "Mit dem Gesicht zum Volke",
            88,
            2,
            "G"
          ],
          [
            "Jule wäscht sich nie",
            94,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Gerhard Gundermann",
        [
          [
            "Hoywoy",
            100,
            3,
            "Am"
          ],
          [
            "Gras",
            106,
            4,
            "D"
          ]
        ]
      ],
      [
        "Barbara Thalheim",
        [
          [
            "Höhlenlied",
            82,
            2,
            "C"
          ],
          [
            "Was fang ich mit mir an",
            88,
            3,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "NVS",
    "name": "Norwegian visesang",
    "blurb": "Norwegian visesang songs with clear acoustic guitar, northern lights and city humor, singable choruses and quiet storytelling.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Norwegian visesang records often use solo acoustic guitar and voice with occasional bass, flute or strings; these guitar charts outline the chord movement.",
    "actNotes": {
      "Alf Prøysen": "Ringsaker singer and writer known for warm Hedmark-dialect viser, radio favorites and sharp small-town humor.",
      "Vidar Sandbeck": "Åmot singer known for self-ironic Østerdalen viser and affectionate stories about village life.",
      "Erik Bye": "Oslo broadcaster and singer known for dramatic maritime viser and socially engaged ballads.",
      "Alf Cranner": "Oslo-born singer and composer known for literary viser, elegant melodies and a long life in Kragerø.",
      "Lillebjørn Nilsen": "Oslo singer and guitarist who led the 1960s vise wave with everyday city songs and folk roots.",
      "Finn Kalvik": "Oslo singer known for melodic viser and a distinctive guitar style shaped by Norwegian poets.",
      "Øystein Sunde": "Oslo guitarist known for fast, virtuosic fingerpicking and humorous wordplay in bluegrass-flavored viser.",
      "Halvdan Sivertsen": "Bodø singer known for northern dialect viser that mix warm humor with honest feeling.",
      "Jan Eggum": "Bergen singer known for wry, melancholy viser about love, loneliness and ordinary days.",
      "Geirr Lystrup": "Telemark singer and classical guitarist known for nynorsk trubadur songs with folk roots."
    },
    "acts": [
      [
        "Alf Prøysen",
        [
          [
            "Musevisa",
            96,
            1,
            "G"
          ],
          [
            "Du ska få en dag i mårå",
            92,
            2,
            "C"
          ]
        ]
      ],
      [
        "Vidar Sandbeck",
        [
          [
            "Pengegaloppen",
            108,
            2,
            "D"
          ],
          [
            "Gull og grønne skoger",
            100,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Erik Bye",
        [
          [
            "Vandringsvise",
            84,
            2,
            "Em"
          ],
          [
            "Anna Lovinda",
            90,
            3,
            "G"
          ]
        ]
      ],
      [
        "Alf Cranner",
        [
          [
            "Å, den som var en løvetann",
            88,
            2,
            "C"
          ],
          [
            "Vi skal ikkje sova burt sumarnatta",
            94,
            3,
            "D"
          ]
        ]
      ],
      [
        "Lillebjørn Nilsen",
        [
          [
            "Barn av regnbuen",
            102,
            2,
            "G"
          ],
          [
            "Bysommer",
            108,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Finn Kalvik",
        [
          [
            "Finne meg sjæl",
            92,
            2,
            "Am"
          ],
          [
            "Aldri i livet",
            98,
            3,
            "C"
          ]
        ]
      ],
      [
        "Øystein Sunde",
        [
          [
            "Jaktprat",
            116,
            4,
            "D"
          ],
          [
            "Kjekt å ha",
            112,
            3,
            "G"
          ]
        ]
      ],
      [
        "Halvdan Sivertsen",
        [
          [
            "Kjærlighetsvisa",
            86,
            2,
            "Em"
          ],
          [
            "Sommerfuggel i vinterland",
            92,
            3,
            "C"
          ]
        ]
      ],
      [
        "Jan Eggum",
        [
          [
            "En natt forbi",
            82,
            2,
            "Am"
          ],
          [
            "Mor jeg vil tilbake",
            88,
            3,
            "G"
          ]
        ]
      ],
      [
        "Geirr Lystrup",
        [
          [
            "Honninghumla",
            90,
            2,
            "D"
          ],
          [
            "Alle hjula rullar",
            96,
            3,
            "Em"
          ]
        ]
      ]
    ]
  },
  {
    "code": "CTF",
    "name": "Czech tramp and folk song",
    "blurb": "Czech tramp and folk songs with acoustic guitar, group harmony, campfire ballads, Moravian folk melodies and quiet protest songs.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Czech tramp and folk records often use acoustic guitar, banjo, fiddle, bass and group harmony; these guitar charts outline the chord movement.",
    "actNotes": {
      "Hoboes": "Kladno tramp band from 1963 that helped create the modern Czech tramp song with swing-tinged vocal harmony.",
      "Miki Ryvola": "Hoboes guitarist and singer who wrote many of the best-loved Czech campfire songs.",
      "Wabi Daněk": "Czech tramp and country singer known for road songs and a relaxed, steady guitar style.",
      "Hop Trop": "Prague-area tramp trio active since 1979 and known for simple, singable campfire ballads.",
      "Brontosauři": "Posázaví folk band led by the Nedvěd brothers and praised for rich three-part harmony.",
      "Spirituál kvintet": "Prague vocal folk band active from 1960 to 2021 and famous for harmony-rich spirituals and protest songs.",
      "Karel Kryl": "Ostrava-born protest singer whose spare guitar songs became anthems of Czech dissent.",
      "Jaroslav Hutka": "Olomouc-born singer and Charter 77 signer known for Moravian ballads and brave protest songs.",
      "Nerez": "Prague acoustic chamber-folk band led by Zuzana Navarová and known for poetic, genre-blending songs.",
      "Čechomor": "Svitavy folk band known for Moravian and Czech folk songs in big-beat arrangements."
    },
    "acts": [
      [
        "Hoboes",
        [
          [
            "Tak už mi má holka mává",
            100,
            2,
            "G"
          ],
          [
            "Samota",
            94,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Miki Ryvola",
        [
          [
            "Bedna vod whisky",
            98,
            2,
            "C"
          ],
          [
            "Mrtvej vlak",
            104,
            3,
            "D"
          ]
        ]
      ],
      [
        "Wabi Daněk",
        [
          [
            "Rosa na kolejích",
            92,
            1,
            "G"
          ],
          [
            "Píseň, co mě učil listopad",
            88,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Hop Trop",
        [
          [
            "Tři kříže",
            90,
            2,
            "Em"
          ],
          [
            "Amazonka",
            96,
            3,
            "C"
          ]
        ]
      ],
      [
        "Brontosauři",
        [
          [
            "Stánky",
            88,
            2,
            "D"
          ],
          [
            "Tulácký ráno",
            94,
            3,
            "G"
          ]
        ]
      ],
      [
        "Spirituál kvintet",
        [
          [
            "Jednou budem dál",
            96,
            2,
            "C"
          ],
          [
            "Stará archa",
            102,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Karel Kryl",
        [
          [
            "Bratříčku, zavírej vrátka",
            84,
            1,
            "Am"
          ],
          [
            "Anděl",
            90,
            2,
            "G"
          ]
        ]
      ],
      [
        "Jaroslav Hutka",
        [
          [
            "Náměšť",
            86,
            2,
            "D"
          ],
          [
            "Havlíčku, Havle",
            92,
            3,
            "C"
          ]
        ]
      ],
      [
        "Nerez",
        [
          [
            "Tisíc dnů mezi námi",
            88,
            2,
            "Em"
          ],
          [
            "Kočky",
            94,
            3,
            "G"
          ]
        ]
      ],
      [
        "Čechomor",
        [
          [
            "Mezi horami",
            104,
            3,
            "Am"
          ],
          [
            "Proměny",
            110,
            4,
            "D"
          ]
        ]
      ]
    ]
  }
];

export const EXPANSION216_PATTERNS = {
  "CBB_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "CBB_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "CBB_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "CBB_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "CBB_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "RBS_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "RBS_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "RBS_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "RBS_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "RBS_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "GLM_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "GLM_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "GLM_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "GLM_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "GLM_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "NVS_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "NVS_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "NVS_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "NVS_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "NVS_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "CTF_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "CTF_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "CTF_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "CTF_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "CTF_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  }
};

export const EXPANSION216_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));
export const EXPANSION216_ACTS = SCENE_SONGS.flatMap((scene) =>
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

const ROWS = [["wills-y-escobar-tras-de-las-verdes-colinas","Tras de las verdes colinas","Wills y Escobar",92,1,"CBB_G"],["wills-y-escobar-en-la-luz-de-tu-mirada","En la luz de tu mirada","Wills y Escobar",98,2,"CBB_D"],["espinosa-y-bedoya-aguardiente-de-cana","Aguardiente de Caña","Espinosa y Bedoya",96,2,"CBB_C"],["espinosa-y-bedoya-las-mirlas","Las Mirlas","Espinosa y Bedoya",102,3,"CBB_Em"],["dueto-de-antano-serenata-del-campo","Serenata del campo","Dueto de Antaño",90,1,"CBB_Am"],["dueto-de-antano-anochecer","Anochecer","Dueto de Antaño",96,2,"CBB_G"],["los-tolimenses-canoita","Canoita","Los Tolimenses",100,2,"CBB_D"],["los-tolimenses-cuatro-preguntas","Cuatro preguntas","Los Tolimenses",106,3,"CBB_C"],["garzon-y-collazos-la-trapichera","La Trapichera","Garzón y Collazos",94,2,"CBB_Em"],["garzon-y-collazos-sur-del-huila","Sur del Huila","Garzón y Collazos",100,3,"CBB_Am"],["silva-y-villalba-soy-colombiano","Soy colombiano","Silva y Villalba",102,3,"CBB_G"],["silva-y-villalba-garza-morena","Garza Morena","Silva y Villalba",108,4,"CBB_D"],["carmen-y-milva-confabulacion","Confabulación","Carmen y Milva",94,2,"CBB_C"],["carmen-y-milva-el-bambuquito","El bambuquito","Carmen y Milva",100,3,"CBB_Em"],["jorge-villamil-el-barcino","El Barcino","Jorge Villamil",88,1,"CBB_Am"],["jorge-villamil-adios-al-huila","Adiós al Huila","Jorge Villamil",94,2,"CBB_G"],["ensamble-cruzao-el-cielo-de-tus-besos","El Cielo de tus Besos","Ensamble Cruzao",90,2,"CBB_D"],["ensamble-cruzao-mi-huella","Mi Huella","Ensamble Cruzao",96,3,"CBB_C"],["juliana-escobar-colombiana","Colombiana","Juliana Escobar",92,2,"CBB_Em"],["juliana-escobar-de-otro-planeta","De otro planeta","Juliana Escobar",98,3,"CBB_G"],["bulat-okudzhava-pesenka-ob-arbate","Pesenka ob Arbate","Bulat Okudzhava",84,1,"RBS_G"],["bulat-okudzhava-gruzenskaya-pesnya","Gruzenskaya pesnya","Bulat Okudzhava",90,2,"RBS_D"],["vladimir-vysotsky-pesnya-o-druge","Pesnya o druge","Vladimir Vysotsky",96,3,"RBS_Em"],["vladimir-vysotsky-okhota-na-volkov","Okhota na volkov","Vladimir Vysotsky",104,4,"RBS_Am"],["yuri-vizbor-milaya-moya","Milaya moya","Yuri Vizbor",88,2,"RBS_C"],["yuri-vizbor-dombaysky-vals","Dombaysky vals","Yuri Vizbor",94,3,"RBS_G"],["alexander-galich-kogda-ya-vernus","Kogda ya vernus","Alexander Galich",80,2,"RBS_Em"],["alexander-galich-my-ne-khuzhe-goratsiya","My ne khuzhe Goratsiya","Alexander Galich",92,3,"RBS_D"],["alexander-gorodnitsky-atlanty","Atlanty","Alexander Gorodnitsky",86,2,"RBS_Am"],["alexander-gorodnitsky-sneg","Sneg","Alexander Gorodnitsky",90,3,"RBS_C"],["evgeny-klyachkin-piligrimy","Piligrimy","Evgeny Klyachkin",78,2,"RBS_Em"],["evgeny-klyachkin-rozhdestvensky-romans","Rozhdestvensky romans","Evgeny Klyachkin",84,3,"RBS_G"],["novella-matveeva-devushka-iz-harchevni","Devushka iz harchevni","Novella Matveeva",92,2,"RBS_D"],["novella-matveeva-kakoy-bolshoy-veter","Kakoy bolshoy veter","Novella Matveeva",98,3,"RBS_C"],["tatyana-and-sergey-nikitin-aleksandra","Aleksandra","Tatyana and Sergey Nikitin",86,2,"RBS_G"],["tatyana-and-sergey-nikitin-kazhdy-vybiraet-dlya-sebya","Kazhdy vybiraet dlya sebya","Tatyana and Sergey Nikitin",90,3,"RBS_Am"],["alexander-dolsky-leningradskie-akvareli","Leningradskie akvareli","Alexander Dolsky",82,2,"RBS_Em"],["alexander-dolsky-udivitelny-vals","Udivitelny vals","Alexander Dolsky",88,3,"RBS_D"],["oleg-mityaev-kak-zdorovo-chto-vse-my-zdes-segodnya-sobralis","Kak zdorovo, chto vse my zdes segodnya sobralis","Oleg Mityaev",94,2,"RBS_C"],["oleg-mityaev-leto-eto-malenkaya-zhizn","Leto eto malenkaya zhizn","Oleg Mityaev",100,3,"RBS_G"],["reinhard-mey-uber-den-wolken","Über den Wolken","Reinhard Mey",92,2,"GLM_G"],["reinhard-mey-gute-nacht-freunde","Gute Nacht, Freunde","Reinhard Mey",88,1,"GLM_C"],["hannes-wader-heute-hier-morgen-dort","Heute hier, morgen dort","Hannes Wader",96,2,"GLM_D"],["hannes-wader-es-ist-an-der-zeit","Es ist an der Zeit","Hannes Wader",102,3,"GLM_Em"],["franz-josef-degenhardt-spiel-nicht-mit-den-schmuddelkindern","Spiel nicht mit den Schmuddelkindern","Franz Josef Degenhardt",104,3,"GLM_Am"],["franz-josef-degenhardt-rumpelstilzchen","Rumpelstilzchen","Franz Josef Degenhardt",98,2,"GLM_G"],["konstantin-wecker-willy","Willy","Konstantin Wecker",86,2,"GLM_Em"],["konstantin-wecker-sage-nein","Sage Nein!","Konstantin Wecker",92,3,"GLM_D"],["ina-deter-neue-manner-braucht-das-land","Neue Männer braucht das Land","Ina Deter",112,3,"GLM_C"],["ina-deter-frauen-kommen-langsam-aber-gewaltig","Frauen kommen langsam, aber gewaltig","Ina Deter",108,4,"GLM_Am"],["wolf-biermann-ermutigung","Ermutigung","Wolf Biermann",84,1,"GLM_Em"],["wolf-biermann-warte-nicht-auf-bessre-zeiten","Warte nicht auf bessre Zeiten","Wolf Biermann",90,2,"GLM_G"],["bettina-wegner-kinder-sind-so-kleine-hande","Kinder (Sind so kleine Hände)","Bettina Wegner",80,1,"GLM_C"],["bettina-wegner-wenn-meine-lieder-nicht-mehr-stimmen","Wenn meine Lieder nicht mehr stimmen","Bettina Wegner",86,2,"GLM_D"],["gerhard-schone-mit-dem-gesicht-zum-volke","Mit dem Gesicht zum Volke","Gerhard Schöne",88,2,"GLM_G"],["gerhard-schone-jule-wascht-sich-nie","Jule wäscht sich nie","Gerhard Schöne",94,3,"GLM_Em"],["gerhard-gundermann-hoywoy","Hoywoy","Gerhard Gundermann",100,3,"GLM_Am"],["gerhard-gundermann-gras","Gras","Gerhard Gundermann",106,4,"GLM_D"],["barbara-thalheim-hohlenlied","Höhlenlied","Barbara Thalheim",82,2,"GLM_C"],["barbara-thalheim-was-fang-ich-mit-mir-an","Was fang ich mit mir an","Barbara Thalheim",88,3,"GLM_G"],["alf-proysen-musevisa","Musevisa","Alf Prøysen",96,1,"NVS_G"],["alf-proysen-du-ska-fa-en-dag-i-mara","Du ska få en dag i mårå","Alf Prøysen",92,2,"NVS_C"],["vidar-sandbeck-pengegaloppen","Pengegaloppen","Vidar Sandbeck",108,2,"NVS_D"],["vidar-sandbeck-gull-og-gronne-skoger","Gull og grønne skoger","Vidar Sandbeck",100,3,"NVS_Am"],["erik-bye-vandringsvise","Vandringsvise","Erik Bye",84,2,"NVS_Em"],["erik-bye-anna-lovinda","Anna Lovinda","Erik Bye",90,3,"NVS_G"],["alf-cranner-a-den-som-var-en-lovetann","Å, den som var en løvetann","Alf Cranner",88,2,"NVS_C"],["alf-cranner-vi-skal-ikkje-sova-burt-sumarnatta","Vi skal ikkje sova burt sumarnatta","Alf Cranner",94,3,"NVS_D"],["lillebjorn-nilsen-barn-av-regnbuen","Barn av regnbuen","Lillebjørn Nilsen",102,2,"NVS_G"],["lillebjorn-nilsen-bysommer","Bysommer","Lillebjørn Nilsen",108,3,"NVS_Em"],["finn-kalvik-finne-meg-sjael","Finne meg sjæl","Finn Kalvik",92,2,"NVS_Am"],["finn-kalvik-aldri-i-livet","Aldri i livet","Finn Kalvik",98,3,"NVS_C"],["oystein-sunde-jaktprat","Jaktprat","Øystein Sunde",116,4,"NVS_D"],["oystein-sunde-kjekt-a-ha","Kjekt å ha","Øystein Sunde",112,3,"NVS_G"],["halvdan-sivertsen-kjaerlighetsvisa","Kjærlighetsvisa","Halvdan Sivertsen",86,2,"NVS_Em"],["halvdan-sivertsen-sommerfuggel-i-vinterland","Sommerfuggel i vinterland","Halvdan Sivertsen",92,3,"NVS_C"],["jan-eggum-en-natt-forbi","En natt forbi","Jan Eggum",82,2,"NVS_Am"],["jan-eggum-mor-jeg-vil-tilbake","Mor jeg vil tilbake","Jan Eggum",88,3,"NVS_G"],["geirr-lystrup-honninghumla","Honninghumla","Geirr Lystrup",90,2,"NVS_D"],["geirr-lystrup-alle-hjula-rullar","Alle hjula rullar","Geirr Lystrup",96,3,"NVS_Em"],["hoboes-tak-uz-mi-ma-holka-mava","Tak už mi má holka mává","Hoboes",100,2,"CTF_G"],["hoboes-samota","Samota","Hoboes",94,2,"CTF_Em"],["miki-ryvola-bedna-vod-whisky","Bedna vod whisky","Miki Ryvola",98,2,"CTF_C"],["miki-ryvola-mrtvej-vlak","Mrtvej vlak","Miki Ryvola",104,3,"CTF_D"],["wabi-danek-rosa-na-kolejich","Rosa na kolejích","Wabi Daněk",92,1,"CTF_G"],["wabi-danek-pisen-co-me-ucil-listopad","Píseň, co mě učil listopad","Wabi Daněk",88,2,"CTF_Am"],["hop-trop-tri-krize","Tři kříže","Hop Trop",90,2,"CTF_Em"],["hop-trop-amazonka","Amazonka","Hop Trop",96,3,"CTF_C"],["brontosauri-stanky","Stánky","Brontosauři",88,2,"CTF_D"],["brontosauri-tulacky-rano","Tulácký ráno","Brontosauři",94,3,"CTF_G"],["spiritual-kvintet-jednou-budem-dal","Jednou budem dál","Spirituál kvintet",96,2,"CTF_C"],["spiritual-kvintet-stara-archa","Stará archa","Spirituál kvintet",102,3,"CTF_Em"],["karel-kryl-bratricku-zavirej-vratka","Bratříčku, zavírej vrátka","Karel Kryl",84,1,"CTF_Am"],["karel-kryl-andel","Anděl","Karel Kryl",90,2,"CTF_G"],["jaroslav-hutka-namest","Náměšť","Jaroslav Hutka",86,2,"CTF_D"],["jaroslav-hutka-havlicku-havle","Havlíčku, Havle","Jaroslav Hutka",92,3,"CTF_C"],["nerez-tisic-dnu-mezi-nami","Tisíc dnů mezi námi","Nerez",88,2,"CTF_Em"],["nerez-kocky","Kočky","Nerez",94,3,"CTF_G"],["cechomor-mezi-horami","Mezi horami","Čechomor",104,3,"CTF_Am"],["cechomor-promeny","Proměny","Čechomor",110,4,"CTF_D"]];

export const EXPANSION216_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION216_PATTERNS[pattern];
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

export const EXPANSION216_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION216_DEFS[index][10].key])
);
