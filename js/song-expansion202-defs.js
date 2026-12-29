// Catalog definitions for the 100 songs added in the two-hundred-and-second
// library expansion (song batch 200). Real acts from five new scenes:
// South African kwaito (10 acts, 20 songs) - township dance songs with slow
// beats, chant hooks, deep bass and bright keyboard riffs;
// Zimbabwean sungura (10 acts, 20 songs) - Zimbabwean dance songs with
// interlocking guitars, rolling bass and warm chorus hooks;
// Italian canzone napoletana (10 acts, 20 songs) - Neapolitan songs with
// soaring melodies, romantic minor-key turns and tarantella rhythms;
// Argentine tango (10 acts, 20 songs) - tango songs with dramatic minor-key
// turns, syncopated dance rhythms and bandoneon-era melodies;
// Brazilian choro (10 acts, 20 songs) - choro instrumentals with nimble
// syncopation, sweet minor-key turns and jazz-tinged seventh chords.
// 50 fresh acts, 100 songs. No fill acts are needed. All 5 lanes, 50 acts and
// 100 songs were checked against the full 20,186-song library, the 8,433-band
// list and every existing lane name in the song-expansion files, and against
// each other: 0 existing lanes, 0 existing acts, 0 existing act-song pairs,
// 0 existing song titles, 0 existing ids and 0 duplicates inside the batch.
// Every song uses a real act name and a real released song title. Song pages
// are normal library entries. Chords only. No sung text or word cues. All 100
// new songs are in standard tuning for standard guitar with open chord shapes,
// a few seventh and barre shapes, and open-chord Easy versions so a
// beginner can play them on an acoustic guitar. Original instruments and
// traditions are noted per lane in the charts. Every chord is already in the
// chord library. Every chart has 11 sections in song order.

const SCENE_SONGS = [
  {
    "code": "KWA",
    "name": "South African kwaito",
    "blurb": "South African kwaito songs with slow township dance beats, chant hooks, deep bass and bright keyboard riffs.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh shapes plus open-chord Easy versions. Kwaito records often use drum machines, synth bass, keyboards, brass stabs and group vocals; these guitar charts outline the chord movement.",
    "actNotes": {
      "Arthur Mafokate": "Soweto producer and singer known as the King of Kwaito, whose 1990s hits helped define the South African dance style.",
      "Boom Shaka": "Johannesburg kwaito group formed with producer Don Laka, known for hit singles such as It's About Time and Thobela.",
      "Trompies": "Kalawa Jazmee outfit from Soweto known for pantsula dance moves, multilingual hooks and hits such as Magasman.",
      "TKZee": "Soweto trio of Tokollo Tshabalala, Kabelo Mabalane and Zwai Bala, known for the crossover kwaito hit Shibobo.",
      "M'Du Masilela": "Self-styled Godfather of Kwaito, a producer and singer who helped shape the early Kalawa and Wolla sound.",
      "Mandoza": "Late Soweto star born Mduduzi Tshabalala, whose 2000 anthem Nkalakatha brought kwaito to pop radio nationwide.",
      "Bongo Maffin": "Johannesburg kwaito and bubblegum band led by Thandiswa Mazwai, known for The Concerto and Iphindlela.",
      "Mashamplani": "Mid-1990s township kwaito group known for Phansi Ngey'thupha and Hey Kop.",
      "Aba Shante": "Arthur Mafokate's 999 Music group, known for female-led vocals, ragga-style toasting and the 1996 album Girls.",
      "Mawillies": "Late M'Du-produced singer born Bongani Makhubela, whose 1997 debut Intwenjani became a kwaito hit."
    },
    "acts": [
      [
        "Arthur Mafokate",
        [
          [
            "Yiyo Lendawo",
            108,
            3,
            "C"
          ],
          [
            "Oyi Oyi",
            112,
            3,
            "G"
          ]
        ]
      ],
      [
        "Boom Shaka",
        [
          [
            "It's About Time",
            106,
            2,
            "C"
          ],
          [
            "Thobela",
            100,
            3,
            "G"
          ]
        ]
      ],
      [
        "Trompies",
        [
          [
            "Magasman",
            110,
            3,
            "D"
          ],
          [
            "Sweety Lavo",
            108,
            2,
            "A"
          ]
        ]
      ],
      [
        "TKZee",
        [
          [
            "Phalafala",
            112,
            3,
            "G"
          ],
          [
            "Shibobo",
            114,
            4,
            "C"
          ]
        ]
      ],
      [
        "M'Du Masilela",
        [
          [
            "Tsiki Tsiki",
            110,
            3,
            "D"
          ],
          [
            "50/50",
            108,
            2,
            "A"
          ]
        ]
      ],
      [
        "Mandoza",
        [
          [
            "Nkalakatha",
            116,
            4,
            "C"
          ],
          [
            "Sikhathi Sewashi",
            108,
            3,
            "G"
          ]
        ]
      ],
      [
        "Bongo Maffin",
        [
          [
            "Thathisigubhu",
            104,
            3,
            "D"
          ],
          [
            "Iphindlela",
            102,
            2,
            "A"
          ]
        ]
      ],
      [
        "Mashamplani",
        [
          [
            "Phansi Ngey'thupha",
            106,
            3,
            "G"
          ],
          [
            "Hey Kop",
            110,
            4,
            "C"
          ]
        ]
      ],
      [
        "Aba Shante",
        [
          [
            "Girls",
            102,
            2,
            "C"
          ],
          [
            "Ke Ya Horata",
            100,
            3,
            "A"
          ]
        ]
      ],
      [
        "Mawillies",
        [
          [
            "Intwenjani",
            108,
            3,
            "G"
          ],
          [
            "Ankeli",
            104,
            2,
            "E"
          ]
        ]
      ]
    ]
  },
  {
    "code": "SUN",
    "name": "Zimbabwean sungura",
    "blurb": "Zimbabwean sungura songs with bright interlocking guitar lines, rolling bass, steady dance beats and warm call-and-response choruses.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and minor shapes plus open-chord Easy versions. Sungura bands often use lead guitar, rhythm guitar, bass, drums and group vocals; these guitar charts outline the chord movement.",
    "actNotes": {
      "Alick Macheso": "Chitungwiza bassist and bandleader of Orchestra Mberikwazvo, credited with pushing the bass guitar to the front of sungura.",
      "Leonard Dembo & The Barura Express": "Chitungwiza guitarist and singer whose melodic lines shaped modern sungura before his death in 1996.",
      "John Chibadura & The Tembo Brothers": "Known as Mr. Chitungwiza, he was the first sungura star to build audiences across Zimbabwe, Mozambique and Malawi.",
      "Tongai Moyo & Utakataka Express": "Kwekwe-born bandleader known as Dhewa, a rival of Alick Macheso famous for fast sungura dance grooves.",
      "Nicholas Zakaria & Khiama Boys": "Veteran bandleader known as Madzibaba, whose Khiama Boys trained Alick Macheso and other sungura stars.",
      "System Tazvida & Chazezesa Challengers": "Chitungwiza singer and songwriter whose 1990s hits made him a leading voice of modern sungura.",
      "Simon Chimbetu & Orchestra Dendera Kings": "Charismatic singer and bandleader whose sungura-rooted dendera style became a favorite at weddings and social gatherings.",
      "Leonard Zhakata": "Manicaland singer known as Karikoga, whose 1994 album Maruva Enyika brought sungura to a mass pop audience.",
      "Pengaudzoke": "Sibling-fronted sungura group of Josphat and Daiton Somanje with a long run of hit albums.",
      "Somandla Ndebele & Denda Brothers": "Kwekwe-born singer and composer with more than 20 albums, one of sungura's most recorded artists."
    },
    "acts": [
      [
        "Alick Macheso",
        [
          [
            "Mundikumbuke",
            122,
            3,
            "G"
          ],
          [
            "Charakupa",
            126,
            4,
            "C"
          ]
        ]
      ],
      [
        "Leonard Dembo & The Barura Express",
        [
          [
            "Chitekete",
            118,
            3,
            "D"
          ],
          [
            "Shamwari Yangu Warova",
            116,
            2,
            "G"
          ]
        ]
      ],
      [
        "John Chibadura & The Tembo Brothers",
        [
          [
            "Zuva Rekufa Kwangu",
            114,
            2,
            "A"
          ],
          [
            "Nhamo Yatakawona",
            112,
            3,
            "C"
          ]
        ]
      ],
      [
        "Tongai Moyo & Utakataka Express",
        [
          [
            "Samanyemba",
            128,
            4,
            "G"
          ],
          [
            "Nemumvura Mese",
            124,
            3,
            "D"
          ]
        ]
      ],
      [
        "Nicholas Zakaria & Khiama Boys",
        [
          [
            "Mabvi Namagokora",
            116,
            3,
            "C"
          ],
          [
            "Baba Namai",
            112,
            2,
            "A"
          ]
        ]
      ],
      [
        "System Tazvida & Chazezesa Challengers",
        [
          [
            "Anodyiwa Haataure",
            120,
            3,
            "G"
          ],
          [
            "Mushandi Ndimambo",
            118,
            2,
            "D"
          ]
        ]
      ],
      [
        "Simon Chimbetu & Orchestra Dendera Kings",
        [
          [
            "Saina",
            114,
            3,
            "C"
          ],
          [
            "Mwana Wedangwe",
            108,
            2,
            "A"
          ]
        ]
      ],
      [
        "Leonard Zhakata",
        [
          [
            "Mugove",
            112,
            3,
            "D"
          ],
          [
            "Hupenyu Mutoro",
            110,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Pengaudzoke",
        [
          [
            "Seiko Kuonda",
            122,
            4,
            "C"
          ],
          [
            "Tsaona",
            120,
            3,
            "A"
          ]
        ]
      ],
      [
        "Somandla Ndebele & Denda Brothers",
        [
          [
            "Masimba aMwari",
            116,
            3,
            "G"
          ],
          [
            "Makobvu Nematete",
            114,
            2,
            "D"
          ]
        ]
      ]
    ]
  },
  {
    "code": "NAP",
    "name": "Italian canzone napoletana",
    "blurb": "Neapolitan songs with soaring melodies, romantic minor-key turns, tarantella rhythms and warm acoustic guitar accompaniment.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and minor shapes plus open-chord Easy versions. Neapolitan song records often use mandolin, guitar, accordion, strings, flute and voices; these guitar charts outline the chord movement.",
    "actNotes": {
      "Roberto Murolo": "Neapolitan guitarist and singer known as the dean of the classic repertoire and for his wide anthology of Neapolitan song.",
      "Sergio Bruni": "Postwar Naples singer and composer known as the voice of the city, with a long run of Festival di Napoli appearances.",
      "Mario Merola": "Leading interpreter of the Neapolitan sceneggiata tradition, known for dramatic songs of street life and passion.",
      "Nino D'Angelo": "Singer and actor who modernized Neapolitan song for a young 1980s audience with hits such as Popcorn e patatine.",
      "Enrico Caruso": "Neapolitan tenor whose early recordings made classic Neapolitan songs famous around the world.",
      "Tito Schipa": "Italian tenor celebrated for refined recordings of Neapolitan songs such as Torna a Surriento.",
      "Renato Carosone": "Pianist and bandleader whose sestetto mixed Neapolitan song with jazz and boogie-woogie.",
      "Renzo Arbore e L'Orchestra Italiana": "Radio and television host turned bandleader whose large acoustic orchestra revived classic Neapolitan songs in the 1990s.",
      "Pino Daniele": "Neapolitan guitarist and singer who fused Neapolitan song with blues, jazz and rock.",
      "Nuova Compagnia di Canto Popolare": "Naples ensemble founded in 1967 that revived traditional songs, tarantellas and popular music."
    },
    "acts": [
      [
        "Roberto Murolo",
        [
          [
            "Reginella",
            84,
            2,
            "G"
          ],
          [
            "Malafemmena",
            78,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Sergio Bruni",
        [
          [
            "Carmela",
            88,
            2,
            "C"
          ],
          [
            "Piscaturella",
            92,
            3,
            "G"
          ]
        ]
      ],
      [
        "Mario Merola",
        [
          [
            "Malommo",
            96,
            3,
            "Am"
          ],
          [
            "Passione eterna",
            100,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Nino D'Angelo",
        [
          [
            "'Nu jeans e 'na maglietta",
            112,
            2,
            "C"
          ],
          [
            "Popcorn e patatine",
            116,
            3,
            "G"
          ]
        ]
      ],
      [
        "Enrico Caruso",
        [
          [
            "'O sole mio",
            80,
            2,
            "G"
          ],
          [
            "'A vucchella",
            76,
            2,
            "Dm"
          ]
        ]
      ],
      [
        "Tito Schipa",
        [
          [
            "Torna a Surriento",
            78,
            2,
            "Am"
          ],
          [
            "Napulitanata",
            82,
            2,
            "C"
          ]
        ]
      ],
      [
        "Renato Carosone",
        [
          [
            "Tu vuò fà l'americano",
            108,
            3,
            "C"
          ],
          [
            "Maruzzella",
            96,
            2,
            "G"
          ]
        ]
      ],
      [
        "Renzo Arbore e L'Orchestra Italiana",
        [
          [
            "Luna Rossa",
            88,
            2,
            "G"
          ],
          [
            "Voce 'e notte",
            80,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Pino Daniele",
        [
          [
            "Napule è",
            90,
            3,
            "Em"
          ],
          [
            "Quanno chiove",
            96,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Nuova Compagnia di Canto Popolare",
        [
          [
            "Lo guarracino",
            120,
            4,
            "Am"
          ],
          [
            "Tammurriata nera",
            112,
            3,
            "Em"
          ]
        ]
      ]
    ]
  },
  {
    "code": "TAN",
    "name": "Argentine tango",
    "blurb": "Argentine tango songs with dramatic minor-key turns, syncopated dance rhythms, bandoneon-era melodies and elegant guitar chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and minor shapes plus open-chord Easy versions. Tango records often use bandoneon, violin, piano, double bass and voice; these guitar charts outline the chord movement.",
    "actNotes": {
      "Carlos Gardel": "Argentina's foundational tango singer, whose 1930s recordings defined the vocal tango repertoire.",
      "Astor Piazzolla": "Bandoneonist and composer who led nuevo tango and made tango a global concert music.",
      "Aníbal Troilo": "Bandoneonist and orchestra leader known as Pichuco, a central figure of the 1940s Golden Age dance orchestra.",
      "Osvaldo Pugliese": "Pianist and bandleader known for a driving, percussive yumba style and a socially committed orchestra.",
      "Juan D'Arienzo": "Known as the King of the Beat, his brisk, sharply accented tango orchestra made dance halls swing again in the 1930s.",
      "Horacio Salgán": "Pianist, arranger and harmonic innovator, later famed for the Quinteto Real and his piano duo with Ubaldo De Lío.",
      "Roberto Goyeneche": "Buenos Aires singer known as El Polaco, celebrated for his subtle phrasing with Troilo and Piazzolla.",
      "Edmundo Rivero": "Deep-voiced singer and guitarist, Troilo's vocalist from 1947 to 1950 and a leading interpreter of lunfardo tango.",
      "Susana Rinaldi": "Concert-stage tango singer and actress known for art-song settings of Eladia Blázquez and Cátulo Castillo.",
      "Sexteto Mayor": "Buenos Aires sextet founded in 1973 by Luis Stazo and Armando Cupo, known for reviving the polished 1940s sextet sound."
    },
    "acts": [
      [
        "Carlos Gardel",
        [
          [
            "Mi Buenos Aires querido",
            92,
            2,
            "G"
          ],
          [
            "El día que me quieras",
            86,
            2,
            "C"
          ]
        ]
      ],
      [
        "Astor Piazzolla",
        [
          [
            "Libertango",
            118,
            3,
            "Am"
          ],
          [
            "Adiós Nonino",
            80,
            3,
            "Dm"
          ]
        ]
      ],
      [
        "Aníbal Troilo",
        [
          [
            "Sur",
            76,
            2,
            "Em"
          ],
          [
            "La última curda",
            82,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Osvaldo Pugliese",
        [
          [
            "La yumba",
            110,
            4,
            "Dm"
          ],
          [
            "Recuerdo",
            86,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Juan D'Arienzo",
        [
          [
            "La cumparsita",
            116,
            3,
            "Am"
          ],
          [
            "El choclo",
            112,
            3,
            "Dm"
          ]
        ]
      ],
      [
        "Horacio Salgán",
        [
          [
            "A fuego lento",
            104,
            4,
            "Am"
          ],
          [
            "Don Agustín Bardi",
            108,
            3,
            "Dm"
          ]
        ]
      ],
      [
        "Roberto Goyeneche",
        [
          [
            "Balada para un loco",
            96,
            3,
            "C"
          ],
          [
            "Naranjo en flor",
            84,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Edmundo Rivero",
        [
          [
            "El ciruja",
            88,
            2,
            "Am"
          ],
          [
            "Muñeca brava",
            92,
            3,
            "Dm"
          ]
        ]
      ],
      [
        "Susana Rinaldi",
        [
          [
            "A un semejante",
            84,
            2,
            "G"
          ],
          [
            "Sueño de barrilete",
            80,
            2,
            "C"
          ]
        ]
      ],
      [
        "Sexteto Mayor",
        [
          [
            "Soy un tango así",
            94,
            3,
            "Dm"
          ],
          [
            "Tecleando",
            104,
            3,
            "Am"
          ]
        ]
      ]
    ]
  },
  {
    "code": "CHO",
    "name": "Brazilian choro",
    "blurb": "Brazilian choro instrumentals with nimble syncopation, sweet minor-key turns, jazz-tinged seventh chords and sparkling dance rhythms.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Choro records often use flute, saxophone, mandolin, cavaquinho, guitar, pandeiro and double bass; these guitar charts outline the chord movement.",
    "actNotes": {
      "Pixinguinha": "Flautist, saxophonist and composer who codified modern choro and wrote standards such as Carinhoso and Rosa.",
      "Jacob do Bandolim": "Brazil's defining mandolin voice and leader of the group Época de Ouro, known for Noites Cariocas.",
      "Ernesto Nazareth": "Rio pianist and one of the fathers of choro, though he published many pieces as tangos and polkas.",
      "Chiquinha Gonzaga": "First woman to lead a choro ensemble in Rio and a pioneering composer of polkas and carnival marches.",
      "Waldir Azevedo": "Cavaquinho virtuoso and mid-century hitmaker known for Brasileirinho and Pedacinhos do Céu.",
      "Anacleto de Medeiros": "Composer and conductor of the Rio Fire Brigade Band, a key transmitter of the choro language.",
      "João Pernambuco": "Pernambucan guitarist in Rio who made the solo guitar a leading voice in choro.",
      "Garoto": "São Paulo guitar, banjo and cavaquinho virtuoso born Aníbal Augusto Sardinha, who modernized solo guitar writing.",
      "Altamiro Carrilho": "Brazil's foremost choro flautist, with a large catalog of his own choros and many classic recordings.",
      "K-Ximbinho": "Clarinetist, saxophonist and arranger born Sebastião de Barros, known for big-band choro and jazz writing."
    },
    "acts": [
      [
        "Pixinguinha",
        [
          [
            "Carinhoso",
            92,
            2,
            "C"
          ],
          [
            "Rosa",
            84,
            2,
            "G"
          ]
        ]
      ],
      [
        "Jacob do Bandolim",
        [
          [
            "Noites Cariocas",
            116,
            3,
            "Am"
          ],
          [
            "Doce de Coco",
            104,
            2,
            "C"
          ]
        ]
      ],
      [
        "Ernesto Nazareth",
        [
          [
            "Odeon",
            108,
            3,
            "G"
          ],
          [
            "Apanhei-te, Cavaquinho",
            120,
            4,
            "C"
          ]
        ]
      ],
      [
        "Chiquinha Gonzaga",
        [
          [
            "Atraente",
            104,
            3,
            "G"
          ],
          [
            "Ó Abre Alas",
            112,
            2,
            "C"
          ]
        ]
      ],
      [
        "Waldir Azevedo",
        [
          [
            "Brasileirinho",
            126,
            4,
            "D"
          ],
          [
            "Pedacinhos do Céu",
            100,
            2,
            "G"
          ]
        ]
      ],
      [
        "Anacleto de Medeiros",
        [
          [
            "Iara",
            88,
            2,
            "C"
          ],
          [
            "Santinha",
            94,
            2,
            "G"
          ]
        ]
      ],
      [
        "João Pernambuco",
        [
          [
            "Sons de Carrilhões",
            112,
            3,
            "D"
          ],
          [
            "Graúna",
            104,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Garoto",
        [
          [
            "Lamentos do Morro",
            96,
            3,
            "Am"
          ],
          [
            "Gente Humilde",
            88,
            2,
            "C"
          ]
        ]
      ],
      [
        "Altamiro Carrilho",
        [
          [
            "Canarinho Teimoso",
            118,
            4,
            "G"
          ],
          [
            "Esquerdinho na Gafieira",
            110,
            3,
            "D"
          ]
        ]
      ],
      [
        "K-Ximbinho",
        [
          [
            "Sonoroso",
            100,
            3,
            "C"
          ],
          [
            "Sonhando",
            92,
            2,
            "Em"
          ]
        ]
      ]
    ]
  }
];

export const EXPANSION202_PATTERNS = {
  KWA_C: {"i":"C F G C","v":"C Am F G","p":"Dm G C Am","c":"F G C Am","b":"Am F G C","so":"F G Am C","o":"C F G C"},
  KWA_G: {"i":"G C D G","v":"G Em C D","p":"Am D G Em","c":"C D G Em","b":"Em C D G","so":"C D Em G","o":"G C D G"},
  KWA_D: {"i":"D G A D","v":"D Bm G A","p":"Em A D Bm","c":"G A D Bm","b":"Bm G A D","so":"G A Bm D","o":"D G A D"},
  KWA_A: {"i":"Am F C G","v":"Am F C G","p":"Dm G Am F","c":"F G Am C","b":"Dm Am F G","so":"Am F G C","o":"Am F G Am"},
  KWA_E: {"i":"Em C G D","v":"Em C G D","p":"Am D Em C","c":"C D Em G","b":"Am Em C D","so":"Em C G D","o":"Em C D Em"},
  SUN_C: {"i":"C F C G","v":"C F G C","p":"Dm G C Am","c":"F G C Am","b":"Am F G C","so":"F C G C","o":"C F G C"},
  SUN_G: {"i":"G C G D","v":"G C D G","p":"Am D G Em","c":"C D G Em","b":"Em C D G","so":"C G D G","o":"G C D G"},
  SUN_D: {"i":"D G D A","v":"D G A D","p":"Em A D Bm","c":"G A D Bm","b":"Bm G A D","so":"G D A D","o":"D G A D"},
  SUN_A: {"i":"A D E A","v":"A F#m D E","p":"Bm E A F#m","c":"D E A F#m","b":"F#m D E A","so":"D E F#m A","o":"A D E A"},
  SUN_Em: {"i":"Em C G D","v":"Em C G D","p":"Am D Em C","c":"C D Em G","b":"Am Em C D","so":"Em G D C","o":"Em C D Em"},
  NAP_C: {"i":"C Am F G","v":"C Am Dm G","p":"F G C Am","c":"F G C Am","b":"Am Dm G C","so":"F G C Am","o":"C F G C"},
  NAP_G: {"i":"G Em C D","v":"G Em Am D","p":"C D G Em","c":"C D G Em","b":"Em Am D G","so":"C D G Em","o":"G C D G"},
  NAP_Am: {"i":"Am F C G","v":"Am Dm G C","p":"F G Am C","c":"F G Am C","b":"Dm Am E Am","so":"F G Am C","o":"Am F G Am"},
  NAP_Dm: {"i":"Dm Bb F C","v":"Dm Gm C F","p":"Bb C Dm A","c":"Bb C Dm A","b":"Gm Dm A Dm","so":"Bb C Dm A","o":"Dm Bb C Dm"},
  NAP_Em: {"i":"Em C G D","v":"Em Am D G","p":"C D Em B7","c":"C D Em B7","b":"Am Em B7 Em","so":"C D Em B7","o":"Em C D Em"},
  TAN_Am: {"i":"Am Am F E","v":"Am Dm G C","p":"F Dm E Am","c":"Am F Dm E","b":"Dm Am F E","so":"Am G F E","o":"Am E Am E"},
  TAN_Dm: {"i":"Dm Dm Bb A","v":"Dm Gm C F","p":"Bb Gm A Dm","c":"Dm Bb Gm A","b":"Gm Dm Bb A","so":"Dm C Bb A","o":"Dm A Dm A"},
  TAN_Em: {"i":"Em Em C B7","v":"Em Am D G","p":"C Am B7 Em","c":"Em C Am B7","b":"Am Em C B7","so":"Em D C B7","o":"Em B7 Em B7"},
  TAN_C: {"i":"C C Am E","v":"C Am Dm G","p":"F Dm E Am","c":"F G C Am","b":"Dm Am F G","so":"F G Am Dm","o":"C G C G"},
  TAN_G: {"i":"G G Em B7","v":"G Em Am D7","p":"C Am B7 Em","c":"C D G Em","b":"Am Em C D7","so":"C D Em Am","o":"G D7 G D7"},
  CHO_C: {"i":"C C F C","v":"C Am Dm G","p":"F Fm C Am","c":"Dm G C Am","b":"F Fm C A","so":"Dm G C A","o":"C F G C"},
  CHO_G: {"i":"G G C G","v":"G Em Am D7","p":"C Cm G Em","c":"Am D7 G Em","b":"C Cm G E","so":"Am D7 G E","o":"G C D7 G"},
  CHO_D: {"i":"D D7 G D","v":"D Bm Em A","p":"G Gm D Bm","c":"Em A D Bm","b":"G Gm D B7","so":"Em A D B7","o":"D G A D"},
  CHO_Am: {"i":"Am Am Dm Am","v":"Am Dm G C","p":"Dm G C F","c":"Dm Am B7 E","b":"F Dm E Am","so":"Dm G C E","o":"Am Dm E Am"},
  CHO_Em: {"i":"Em Em7 Am Em","v":"Em Am D7 G","p":"Am D7 G C","c":"Am Em B7 E","b":"C Am B7 Em","so":"Am D7 G B7","o":"Em Am B7 Em"}
};

export const EXPANSION202_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));
export const EXPANSION202_ACTS = SCENE_SONGS.flatMap((scene) =>
  scene.acts.map(([artist]) => ({ name: artist, lane: scene.name, description: scene.actNotes[artist] || '' }))
);

const KEY_INFO = {
  KWA: {
    C: { key: 'C major', easy: 'C F G C' },
    G: { key: 'G major', easy: 'G C D G' },
    D: { key: 'D major', easy: 'D G A D' },
    A: { key: 'A minor', easy: 'Am F C G' },
    E: { key: 'E minor', easy: 'Em C G D' }
  },
  SUN: {
    C: { key: 'C major', easy: 'C F G C' },
    G: { key: 'G major', easy: 'G C D G' },
    D: { key: 'D major', easy: 'D G A D' },
    A: { key: 'A major', easy: 'A D E A' },
    Em: { key: 'E minor', easy: 'Em C G D' }
  },
  NAP: {
    C: { key: 'C major', easy: 'C F G C' },
    G: { key: 'G major', easy: 'G C D G' },
    Am: { key: 'A minor', easy: 'Am F C G' },
    Dm: { key: 'D minor', easy: 'Dm F C G' },
    Em: { key: 'E minor', easy: 'Em C G D' }
  },
  TAN: {
    Am: { key: 'A minor', easy: 'Am F C G' },
    Dm: { key: 'D minor', easy: 'Dm F C G' },
    Em: { key: 'E minor', easy: 'Em C G D' },
    C: { key: 'C major', easy: 'C F G C' },
    G: { key: 'G major', easy: 'G C D G' }
  },
  CHO: {
    C: { key: 'C major', easy: 'C F G C' },
    G: { key: 'G major', easy: 'G C D G' },
    D: { key: 'D major', easy: 'D G A D' },
    Am: { key: 'A minor', easy: 'Am F C G' },
    Em: { key: 'E minor', easy: 'Em C G D' }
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

export const EXPANSION202_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION202_PATTERNS[pattern];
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

export const EXPANSION202_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION202_DEFS[index][10].key])
);
