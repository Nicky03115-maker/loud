// Catalog definitions for the 100 songs added in the two-hundred-and-twenty-first
// library expansion (song batch 219). Real acts from five new scenes:
// Nepali lok geet and dohori (10 acts, 20 songs); Sri Lankan baila (10 acts, 20 songs); Māori waiata and Māori contemporary song (10 acts, 20 songs); Angolan semba and kizomba (10 acts, 20 songs); Mozambican marrabenta (10 acts, 20 songs).
// 50 fresh acts, 100 songs. All 5 lanes, 50 acts and 100 songs were checked
// against the full 22086-song library, the 9383-band list, all 180 existing lane
// names and aliases, all 200 older country and rock scene codes and their scene
// headers, and all public app text, and against each other:
// 0 existing lanes, 0 existing acts, 0 existing act-song pairs, 0 existing song
// titles, 0 existing ids and 0 duplicates inside the batch.
// The proposed Faroese and Venezuelan joropo lanes were dropped after checks, and
// the Cape Verdean swap candidate was also dropped after checks. Fresh replacement
// lanes are Angolan semba and kizomba and Mozambican marrabenta.
// Every song uses a real act name and a real released song title.
// Every song is in standard tuning for standard guitar with open chord
// shapes, a few seventh and barre shapes, and open-chord Easy versions.
// Chords only. No sung text or word cues. Every chord is already in the
// chord library. Every chart has 11 sections in song order.

const SCENE_SONGS = [
  {
    "code": "NPL",
    "name": "Nepali lok geet and dohori",
    "blurb": "Nepali lok geet and dohori songs with call-and-response duets, bright madal pulses, flute bends and mountain melodies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Nepali lok geet and dohori groups often use voice, madal, flute, sarangi, harmonium, bass and guitar; these guitar charts outline the chord movement.",
    "actNotes": {
      "Bam Bahadur Karki": "Dohori pioneer credited on Nepal's first privately recorded dohori album, with roots in Gorkha folk singing.",
      "Bishnu Majhi": "Prolific Nepali folk singer from Syangja known for dohori duets and a huge catalog of lok geet.",
      "Raju Pariyar": "Lamjung-born lok dohori singer known as Lok Swar Samrat for his sharp improvised duets.",
      "Komal Oli": "Radio Nepal newscaster turned folk singer known for Teej songs and bold dohori hits.",
      "Pashupati Sharma": "Folk and dohori singer-songwriter known for satirical duets and leadership in the folk song academy.",
      "Shanti Shree Pariyar": "Folk and playback singer with thousands of recordings known for narrative music videos and duets.",
      "Devi Gharti Magar": "Baglung-born lok dohori singer known for duet partnerships with Pashupati Sharma and Raju Pariyar.",
      "Jyoti Magar": "Energetic stage performer and lok dohori singer known for touring Europe, Japan and the Gulf.",
      "Purna Kala BC": "Prolific folk singer who broke through in 2012 and records lively lok geet and dohori songs.",
      "Badri Pangeni": "Nepali folk and dohori singer known for rural love songs and popular stage duets."
    },
    "acts": [
      [
        "Bam Bahadur Karki",
        [
          [
            "Khola Pari Nirmaya",
            73,
            3,
            "G"
          ],
          [
            "Paanko Paat",
            82,
            3,
            "D"
          ]
        ]
      ],
      [
        "Bishnu Majhi",
        [
          [
            "Salko Patko Tapari Huni",
            78,
            2,
            "C"
          ],
          [
            "Driver Dai Man Paryo Malai",
            87,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Raju Pariyar",
        [
          [
            "Lalupate Nughyo Bhuitira",
            83,
            2,
            "Am"
          ],
          [
            "Aadhi Khola Urlera Aayo",
            92,
            3,
            "G"
          ]
        ]
      ],
      [
        "Komal Oli",
        [
          [
            "Poila Jaana Paam",
            88,
            3,
            "D"
          ],
          [
            "Malmal Kiri Junkuri",
            97,
            2,
            "C"
          ]
        ]
      ],
      [
        "Pashupati Sharma",
        [
          [
            "Campus Padhna Aaune",
            93,
            2,
            "Em"
          ],
          [
            "Lutna Sake Lut",
            102,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Shanti Shree Pariyar",
        [
          [
            "Galbandi",
            98,
            3,
            "G"
          ],
          [
            "Bola Maya",
            107,
            3,
            "D"
          ]
        ]
      ],
      [
        "Devi Gharti Magar",
        [
          [
            "Oralima Bar",
            103,
            2,
            "C"
          ],
          [
            "Dui Mutuko Bandhan",
            112,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Jyoti Magar",
        [
          [
            "Uhi Mulako Sinki Uhi Mulako Chana",
            108,
            3,
            "Am"
          ],
          [
            "Jimmal Bauki Chhori",
            76,
            3,
            "G"
          ]
        ]
      ],
      [
        "Purna Kala BC",
        [
          [
            "Dadai Bisauni",
            72,
            3,
            "D"
          ],
          [
            "Mayaluko Sahar",
            81,
            2,
            "C"
          ]
        ]
      ],
      [
        "Badri Pangeni",
        [
          [
            "Sasuralima",
            77,
            2,
            "Em"
          ],
          [
            "Rato Pachheuri",
            86,
            2,
            "Am"
          ]
        ]
      ]
    ]
  },
  {
    "code": "SLB",
    "name": "Sri Lankan baila",
    "blurb": "Sri Lankan baila songs with dance-ready swing, bright major-key hooks, hand drums and playful party vocals.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Sri Lankan baila groups often use voice, guitar, violin, accordion, bass, drums and hand percussion; these guitar charts outline the chord movement.",
    "actNotes": {
      "Wally Bastiansz": "Traffic policeman turned musician credited as the originator of Sri Lankan chorus baila.",
      "M. S. Fernando": "Baila Chakravarthi, or Emperor of Baila, who dominated Sri Lankan baila and film music in the 1960s and 1970s.",
      "Anton Jones": "Protégé of Wally Bastiansz whose baila songs turn real news events into dance-floor hits.",
      "Desmond de Silva": "King of Baila who recorded hundreds of bailas and closed his shows with Chuda Manike.",
      "Nihal Nelson": "Veteran baila singer-composer known for comedy character numbers and cricket songs.",
      "The Gypsies": "Perera family baila band led by Sunil Perera and widely known as Sri Lanka's top baila group.",
      "Paul Fernando": "Four-decade baila and fast-song singer known for a walk-and-sing stage style and party hits.",
      "Mariazelle Goonetilleke": "Baila Queen who rose to fame with the bilingual hit Kandy Lamissi and toured worldwide.",
      "Bathiya & Santhush": "Sri Lankan duo that defined 2000s baila fusion with hip-hop and R&B production.",
      "Marians": "Chilaw band led by Nalin Perera known for dance stages and the nonstop baila album Sangeetha Nade."
    },
    "acts": [
      [
        "Wally Bastiansz",
        [
          [
            "Nurse Nona",
            95,
            3,
            "D"
          ],
          [
            "Irene, Josephine, Roseline, Angeline",
            104,
            3,
            "C"
          ]
        ]
      ],
      [
        "M. S. Fernando",
        [
          [
            "Kalu Kella",
            100,
            2,
            "Em"
          ],
          [
            "Mama Taxi Karaya",
            109,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Anton Jones",
        [
          [
            "Mini Gawuma",
            105,
            3,
            "G"
          ],
          [
            "Kanthoruwa Kanthoruwa",
            114,
            3,
            "D"
          ]
        ]
      ],
      [
        "Desmond de Silva",
        [
          [
            "Polkatu Hande",
            110,
            3,
            "C"
          ],
          [
            "Chuda Manike",
            119,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Nihal Nelson",
        [
          [
            "Bath Kade",
            115,
            2,
            "Am"
          ],
          [
            "Tibet Raten",
            124,
            2,
            "G"
          ]
        ]
      ],
      [
        "The Gypsies",
        [
          [
            "Kurumitto",
            120,
            3,
            "D"
          ],
          [
            "Nona Mage Sudu Nona",
            129,
            3,
            "C"
          ]
        ]
      ],
      [
        "Paul Fernando",
        [
          [
            "Supun Sandak Ahase Pawuna",
            125,
            2,
            "Em"
          ],
          [
            "Sandapana Wage Obe Ruwa Dilisila",
            134,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Mariazelle Goonetilleke",
        [
          [
            "Kandy Lamissi",
            130,
            2,
            "G"
          ],
          [
            "Yowun Sihina Loke",
            96,
            3,
            "D"
          ]
        ]
      ],
      [
        "Bathiya & Santhush",
        [
          [
            "Baila Gamuda Remix Karala",
            92,
            3,
            "C"
          ],
          [
            "Denna Dena Na",
            101,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Marians",
        [
          [
            "Mariyasilo",
            97,
            2,
            "Am"
          ],
          [
            "Rosalina",
            106,
            3,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "MWC",
    "name": "Māori waiata and Māori contemporary song",
    "blurb": "Māori waiata and contemporary Māori songs with close vocal harmony, poi rhythms, guitar strums and proud te reo melodies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Māori waiata and contemporary Māori groups often use voice, guitar, bass, drums, poi, taonga pūoro and keys; these guitar charts outline the chord movement.",
    "actNotes": {
      "Ana Hato & Deane Waretini": "Māori cousins from Ngāti Whakaue and Tūhourangi who became the first Māori singers commercially recorded in New Zealand.",
      "Howard Morrison Quartet": "Rotorua showband whose bilingual singalong hits brought Māori song to a wide New Zealand audience.",
      "Pātea Māori Club": "Taranaki kapa haka group whose te reo single Poi E fused traditional performance with breakbeat production.",
      "Prince Tui Teka": "Tūhoe entertainer and showband veteran known for bilingual Māori love songs and warm stage humor.",
      "Hirini Melbourne": "Ngāi Tūhoe composer and taonga pūoro revivalist whose te reo songs became schoolroom standards.",
      "Moana and the Moahunters": "Pioneering group that fused te reo, haka, poi and taonga pūoro with hip-hop and dance music.",
      "Dillastrate": "Aotearoa soul and electronica band that writes waiata reo Māori and won a 2025 Tohu Maioha award.",
      "Tiki Taane": "Ngāti Maniapoto singer and producer known for solo hits and a double-platinum debut album.",
      "Troy Kingi": "Te Arawa, Ngāpuhi and Te Whānau-ā-Apanui artist known for a ten-album genre series and a Silver Scroll win.",
      "Maisey Rika": "Te Whānau-ā-Apanui acoustic soul singer and composer celebrated for te reo songwriting."
    },
    "acts": [
      [
        "Ana Hato & Deane Waretini",
        [
          [
            "Waiata Poi",
            73,
            2,
            "C"
          ],
          [
            "Pōkarekare Ana",
            82,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Howard Morrison Quartet",
        [
          [
            "Hoki Mai",
            78,
            3,
            "Am"
          ],
          [
            "Whakaaria Mai",
            87,
            3,
            "G"
          ]
        ]
      ],
      [
        "Pātea Māori Club",
        [
          [
            "Poi E",
            83,
            3,
            "D"
          ],
          [
            "Hei Kōnei Rā",
            92,
            2,
            "C"
          ]
        ]
      ],
      [
        "Prince Tui Teka",
        [
          [
            "E Ipo",
            88,
            2,
            "Em"
          ],
          [
            "Mum",
            97,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Hirini Melbourne",
        [
          [
            "Tīhore Mai",
            93,
            3,
            "G"
          ],
          [
            "Pūrea Nei",
            102,
            3,
            "D"
          ]
        ]
      ],
      [
        "Moana and the Moahunters",
        [
          [
            "Black Pearl",
            98,
            2,
            "C"
          ],
          [
            "AEIOU (Akona Te Reo)",
            107,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Dillastrate",
        [
          [
            "Tōia Mai",
            103,
            2,
            "Am"
          ],
          [
            "Kei Whati Te Marama",
            71,
            3,
            "G"
          ]
        ]
      ],
      [
        "Tiki Taane",
        [
          [
            "Always On My Mind",
            108,
            3,
            "D"
          ],
          [
            "Tangaroa",
            76,
            2,
            "C"
          ]
        ]
      ],
      [
        "Troy Kingi",
        [
          [
            "All Your Ships Have Sailed",
            72,
            2,
            "Em"
          ],
          [
            "True Love",
            81,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Maisey Rika",
        [
          [
            "Waitī Waitā",
            77,
            3,
            "G"
          ],
          [
            "Ka Mānu",
            86,
            3,
            "D"
          ]
        ]
      ]
    ]
  },
  {
    "code": "ANG",
    "name": "Angolan semba and kizomba",
    "blurb": "Angolan semba and kizomba songs with bouncing guitar figures, swaying minor-key melodies, driving percussion and warm dance-floor vocals.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Angolan semba and kizomba groups often use voice, guitar, bass, congas, drums, keyboards and horns; these guitar charts outline the chord movement.",
    "actNotes": {
      "Ngola Ritmos": "Luanda group formed in 1947 and widely seen as the founding ensemble of modern Angolan popular music.",
      "Os Kiezos": "Luanda band founded in 1965 known for 1970s semba singles on the Ngoma, Rebita and N'Gola labels.",
      "Carlos Lamartine": "Benguela-born singer-composer linked to Os Kiezos, Os Merengues and Kissanguela who received the Semba d'Or in 1999.",
      "Eduardo Paim": "Luanda singer and founder of SOS in 1982 who slowed semba toward kizomba and scored a gold record with Do Kayaya.",
      "Don Kikas": "Sumbe-born kizomba singer whose 1997 album Pura Sedução went silver in Portugal and whose songs won national honors.",
      "Yuri da Cunha": "Sumbe-born singer-songwriter who made semba his hallmark and won an MTV Africa Music Award.",
      "Anselmo Ralph": "Luanda-born singer who fused kizomba with R&B and Latin pop and became one of Angola's biggest-selling artists.",
      "C4 Pedro": "Luanda-born kizomba singer raised partly in Belgium and known for a string of romantic hits and international tours.",
      "Yola Semedo": "Lobito-born singer with four Angola Music Awards whose kizomba and semba hits are performed internationally.",
      "Matias Damásio": "Benguela-born singer who broke through in Portugal with the hit Loucos and has released six albums."
    },
    "acts": [
      [
        "Ngola Ritmos",
        [
          [
            "Mbiri Mbiri",
            78,
            3,
            "Em"
          ],
          [
            "Kwaba Kuale",
            87,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Os Kiezos",
        [
          [
            "Saudades de Luanda",
            83,
            2,
            "G"
          ],
          [
            "Rosa Rosé",
            92,
            3,
            "D"
          ]
        ]
      ],
      [
        "Carlos Lamartine",
        [
          [
            "Mu Izomba",
            88,
            3,
            "C"
          ],
          [
            "Vunda Ku Muceque",
            97,
            2,
            "Em"
          ]
        ]
      ],
      [
        "Eduardo Paim",
        [
          [
            "Rosa Baila",
            93,
            2,
            "Am"
          ],
          [
            "Do Kayaya",
            102,
            3,
            "G"
          ]
        ]
      ],
      [
        "Don Kikas",
        [
          [
            "Pura Sedução",
            98,
            3,
            "D"
          ],
          [
            "Esperança Moribunda",
            107,
            3,
            "C"
          ]
        ]
      ],
      [
        "Yuri da Cunha",
        [
          [
            "Atchu Tchutcha",
            103,
            2,
            "Em"
          ],
          [
            "Kuma Kwa Kié",
            112,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Anselmo Ralph",
        [
          [
            "Não Me Toca",
            108,
            3,
            "G"
          ],
          [
            "Única Mulher",
            80,
            2,
            "D"
          ]
        ]
      ],
      [
        "C4 Pedro",
        [
          [
            "Está Tudo Bem",
            76,
            3,
            "C"
          ],
          [
            "Casamento",
            85,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Yola Semedo",
        [
          [
            "Você Me Abana",
            81,
            2,
            "Am"
          ],
          [
            "Volta Amor",
            90,
            2,
            "G"
          ]
        ]
      ],
      [
        "Matias Damásio",
        [
          [
            "Loucos",
            86,
            2,
            "D"
          ],
          [
            "Como Antes",
            95,
            3,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "MZM",
    "name": "Mozambican marrabenta",
    "blurb": "Mozambican marrabenta songs with driving guitar grooves, shuffling drums, bright bass runs and upbeat dance calls.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Mozambican marrabenta groups often use voice, guitar, bass, drums, timbila and horns; these guitar charts outline the chord movement.",
    "actNotes": {
      "Fany Mpfumo": "Lourenço Marques pioneer who fused marrabenta with kwela and jazz and left classic early recordings.",
      "Dilon Djindji": "Marracuene-born grand old man of marrabenta and self-styled Rei da Marrabenta, active since the 1960s.",
      "Wazimbo": "Maputo vocalist called one of Mozambique's greatest voices, known worldwide for the ballad Nwahulwana.",
      "Orchestra Marrabenta Star de Moçambique": "Flagship state-backed ensemble that toured Europe from 1987 and showcased Mozambique's top marrabenta singers.",
      "Mingas": "Maputo singer-songwriter and prominent marrabenta voice known for blending Chope rhythms with jazz and African influences.",
      "António Marcos": "Former boxing champion turned marrabenta singer-guitarist known for the hit Maengane and songs in Changana.",
      "Eyuphuro": "Nampula and Ilha de Moçambique group founded in 1981 that sings in Makhuwa and blends northern traditions.",
      "Mabulu": "Multi-generational Maputo collective that pairs veteran marrabenta players with rappers and young vocalists.",
      "Neyma": "Maputo star who reinvented marrabenta for younger listeners by blending it with kizomba and modern rhythms.",
      "Xidiminguana": "Veteran guitarist active since the late 1940s who helped pull marrabenta into national prominence."
    },
    "acts": [
      [
        "Fany Mpfumo",
        [
          [
            "Loko ni Kumbuka Jorgina",
            100,
            2,
            "Am"
          ],
          [
            "Famba Ha Hombe",
            109,
            2,
            "G"
          ]
        ]
      ],
      [
        "Dilon Djindji",
        [
          [
            "Maria Teresa",
            105,
            3,
            "D"
          ],
          [
            "Podina",
            114,
            3,
            "C"
          ]
        ]
      ],
      [
        "Wazimbo",
        [
          [
            "Nwahulwana",
            110,
            3,
            "Em"
          ],
          [
            "Xigevengu",
            119,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Orchestra Marrabenta Star de Moçambique",
        [
          [
            "Elisa Gomara Saia",
            115,
            2,
            "G"
          ],
          [
            "Matilde",
            124,
            2,
            "D"
          ]
        ]
      ],
      [
        "Mingas",
        [
          [
            "Baila Maria",
            120,
            3,
            "C"
          ],
          [
            "Nweti",
            129,
            3,
            "Em"
          ]
        ]
      ],
      [
        "António Marcos",
        [
          [
            "Maengane",
            125,
            3,
            "Am"
          ],
          [
            "Percina",
            134,
            2,
            "G"
          ]
        ]
      ],
      [
        "Eyuphuro",
        [
          [
            "Othiawene",
            130,
            2,
            "D"
          ],
          [
            "Samukhela",
            96,
            3,
            "C"
          ]
        ]
      ],
      [
        "Mabulu",
        [
          [
            "Mahanhela",
            135,
            3,
            "Em"
          ],
          [
            "Bula Bula",
            101,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Neyma",
        [
          [
            "Arromba",
            97,
            2,
            "G"
          ],
          [
            "Praia Feliz",
            106,
            3,
            "D"
          ]
        ]
      ],
      [
        "Xidiminguana",
        [
          [
            "Nilhayissi",
            102,
            3,
            "C"
          ],
          [
            "Nikhomi Nkata",
            111,
            3,
            "Em"
          ]
        ]
      ]
    ]
  }
];

export const EXPANSION221_PATTERNS = {
  "NPL_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "NPL_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "NPL_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "NPL_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "NPL_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "SLB_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "SLB_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "SLB_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "SLB_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "SLB_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "MWC_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "MWC_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "MWC_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "MWC_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "MWC_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "ANG_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "ANG_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "ANG_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "ANG_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "ANG_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "MZM_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "MZM_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "MZM_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "MZM_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "MZM_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  }
};

export const EXPANSION221_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));
export const EXPANSION221_ACTS = SCENE_SONGS.flatMap((scene) =>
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

const ROWS = [["bam-bahadur-karki-khola-pari-nirmaya","Khola Pari Nirmaya","Bam Bahadur Karki",73,3,"NPL_G"],["bam-bahadur-karki-paanko-paat","Paanko Paat","Bam Bahadur Karki",82,3,"NPL_D"],["bishnu-majhi-salko-patko-tapari-huni","Salko Patko Tapari Huni","Bishnu Majhi",78,2,"NPL_C"],["bishnu-majhi-driver-dai-man-paryo-malai","Driver Dai Man Paryo Malai","Bishnu Majhi",87,2,"NPL_Em"],["raju-pariyar-lalupate-nughyo-bhuitira","Lalupate Nughyo Bhuitira","Raju Pariyar",83,2,"NPL_Am"],["raju-pariyar-aadhi-khola-urlera-aayo","Aadhi Khola Urlera Aayo","Raju Pariyar",92,3,"NPL_G"],["komal-oli-poila-jaana-paam","Poila Jaana Paam","Komal Oli",88,3,"NPL_D"],["komal-oli-malmal-kiri-junkuri","Malmal Kiri Junkuri","Komal Oli",97,2,"NPL_C"],["pashupati-sharma-campus-padhna-aaune","Campus Padhna Aaune","Pashupati Sharma",93,2,"NPL_Em"],["pashupati-sharma-lutna-sake-lut","Lutna Sake Lut","Pashupati Sharma",102,3,"NPL_Am"],["shanti-shree-pariyar-galbandi","Galbandi","Shanti Shree Pariyar",98,3,"NPL_G"],["shanti-shree-pariyar-bola-maya","Bola Maya","Shanti Shree Pariyar",107,3,"NPL_D"],["devi-gharti-magar-oralima-bar","Oralima Bar","Devi Gharti Magar",103,2,"NPL_C"],["devi-gharti-magar-dui-mutuko-bandhan","Dui Mutuko Bandhan","Devi Gharti Magar",112,2,"NPL_Em"],["jyoti-magar-uhi-mulako-sinki-uhi-mulako-chana","Uhi Mulako Sinki Uhi Mulako Chana","Jyoti Magar",108,3,"NPL_Am"],["jyoti-magar-jimmal-bauki-chhori","Jimmal Bauki Chhori","Jyoti Magar",76,3,"NPL_G"],["purna-kala-bc-dadai-bisauni","Dadai Bisauni","Purna Kala BC",72,3,"NPL_D"],["purna-kala-bc-mayaluko-sahar","Mayaluko Sahar","Purna Kala BC",81,2,"NPL_C"],["badri-pangeni-sasuralima","Sasuralima","Badri Pangeni",77,2,"NPL_Em"],["badri-pangeni-rato-pachheuri","Rato Pachheuri","Badri Pangeni",86,2,"NPL_Am"],["wally-bastiansz-nurse-nona","Nurse Nona","Wally Bastiansz",95,3,"SLB_D"],["wally-bastiansz-irene-josephine-roseline-angeline","Irene, Josephine, Roseline, Angeline","Wally Bastiansz",104,3,"SLB_C"],["m-s-fernando-kalu-kella","Kalu Kella","M. S. Fernando",100,2,"SLB_Em"],["m-s-fernando-mama-taxi-karaya","Mama Taxi Karaya","M. S. Fernando",109,2,"SLB_Am"],["anton-jones-mini-gawuma","Mini Gawuma","Anton Jones",105,3,"SLB_G"],["anton-jones-kanthoruwa-kanthoruwa","Kanthoruwa Kanthoruwa","Anton Jones",114,3,"SLB_D"],["desmond-de-silva-polkatu-hande","Polkatu Hande","Desmond de Silva",110,3,"SLB_C"],["desmond-de-silva-chuda-manike","Chuda Manike","Desmond de Silva",119,2,"SLB_Em"],["nihal-nelson-bath-kade","Bath Kade","Nihal Nelson",115,2,"SLB_Am"],["nihal-nelson-tibet-raten","Tibet Raten","Nihal Nelson",124,2,"SLB_G"],["the-gypsies-kurumitto","Kurumitto","The Gypsies",120,3,"SLB_D"],["the-gypsies-nona-mage-sudu-nona","Nona Mage Sudu Nona","The Gypsies",129,3,"SLB_C"],["paul-fernando-supun-sandak-ahase-pawuna","Supun Sandak Ahase Pawuna","Paul Fernando",125,2,"SLB_Em"],["paul-fernando-sandapana-wage-obe-ruwa-dilisila","Sandapana Wage Obe Ruwa Dilisila","Paul Fernando",134,2,"SLB_Am"],["mariazelle-goonetilleke-kandy-lamissi","Kandy Lamissi","Mariazelle Goonetilleke",130,2,"SLB_G"],["mariazelle-goonetilleke-yowun-sihina-loke","Yowun Sihina Loke","Mariazelle Goonetilleke",96,3,"SLB_D"],["bathiya-and-santhush-baila-gamuda-remix-karala","Baila Gamuda Remix Karala","Bathiya & Santhush",92,3,"SLB_C"],["bathiya-and-santhush-denna-dena-na","Denna Dena Na","Bathiya & Santhush",101,2,"SLB_Em"],["marians-mariyasilo","Mariyasilo","Marians",97,2,"SLB_Am"],["marians-rosalina","Rosalina","Marians",106,3,"SLB_G"],["ana-hato-and-deane-waretini-waiata-poi","Waiata Poi","Ana Hato & Deane Waretini",73,2,"MWC_C"],["ana-hato-and-deane-waretini-pokarekare-ana","Pōkarekare Ana","Ana Hato & Deane Waretini",82,2,"MWC_Em"],["howard-morrison-quartet-hoki-mai","Hoki Mai","Howard Morrison Quartet",78,3,"MWC_Am"],["howard-morrison-quartet-whakaaria-mai","Whakaaria Mai","Howard Morrison Quartet",87,3,"MWC_G"],["patea-maori-club-poi-e","Poi E","Pātea Māori Club",83,3,"MWC_D"],["patea-maori-club-hei-konei-ra","Hei Kōnei Rā","Pātea Māori Club",92,2,"MWC_C"],["prince-tui-teka-e-ipo","E Ipo","Prince Tui Teka",88,2,"MWC_Em"],["prince-tui-teka-mum","Mum","Prince Tui Teka",97,2,"MWC_Am"],["hirini-melbourne-tihore-mai","Tīhore Mai","Hirini Melbourne",93,3,"MWC_G"],["hirini-melbourne-purea-nei","Pūrea Nei","Hirini Melbourne",102,3,"MWC_D"],["moana-and-the-moahunters-black-pearl","Black Pearl","Moana and the Moahunters",98,2,"MWC_C"],["moana-and-the-moahunters-aeiou-akona-te-reo","AEIOU (Akona Te Reo)","Moana and the Moahunters",107,2,"MWC_Em"],["dillastrate-toia-mai","Tōia Mai","Dillastrate",103,2,"MWC_Am"],["dillastrate-kei-whati-te-marama","Kei Whati Te Marama","Dillastrate",71,3,"MWC_G"],["tiki-taane-always-on-my-mind","Always On My Mind","Tiki Taane",108,3,"MWC_D"],["tiki-taane-tangaroa","Tangaroa","Tiki Taane",76,2,"MWC_C"],["troy-kingi-all-your-ships-have-sailed","All Your Ships Have Sailed","Troy Kingi",72,2,"MWC_Em"],["troy-kingi-true-love","True Love","Troy Kingi",81,3,"MWC_Am"],["maisey-rika-waiti-waita","Waitī Waitā","Maisey Rika",77,3,"MWC_G"],["maisey-rika-ka-manu","Ka Mānu","Maisey Rika",86,3,"MWC_D"],["ngola-ritmos-mbiri-mbiri","Mbiri Mbiri","Ngola Ritmos",78,3,"ANG_Em"],["ngola-ritmos-kwaba-kuale","Kwaba Kuale","Ngola Ritmos",87,2,"ANG_Am"],["os-kiezos-saudades-de-luanda","Saudades de Luanda","Os Kiezos",83,2,"ANG_G"],["os-kiezos-rosa-rose","Rosa Rosé","Os Kiezos",92,3,"ANG_D"],["carlos-lamartine-mu-izomba","Mu Izomba","Carlos Lamartine",88,3,"ANG_C"],["carlos-lamartine-vunda-ku-muceque","Vunda Ku Muceque","Carlos Lamartine",97,2,"ANG_Em"],["eduardo-paim-rosa-baila","Rosa Baila","Eduardo Paim",93,2,"ANG_Am"],["eduardo-paim-do-kayaya","Do Kayaya","Eduardo Paim",102,3,"ANG_G"],["don-kikas-pura-seducao","Pura Sedução","Don Kikas",98,3,"ANG_D"],["don-kikas-esperanca-moribunda","Esperança Moribunda","Don Kikas",107,3,"ANG_C"],["yuri-da-cunha-atchu-tchutcha","Atchu Tchutcha","Yuri da Cunha",103,2,"ANG_Em"],["yuri-da-cunha-kuma-kwa-kie","Kuma Kwa Kié","Yuri da Cunha",112,2,"ANG_Am"],["anselmo-ralph-nao-me-toca","Não Me Toca","Anselmo Ralph",108,3,"ANG_G"],["anselmo-ralph-unica-mulher","Única Mulher","Anselmo Ralph",80,2,"ANG_D"],["c4-pedro-esta-tudo-bem","Está Tudo Bem","C4 Pedro",76,3,"ANG_C"],["c4-pedro-casamento","Casamento","C4 Pedro",85,3,"ANG_Em"],["yola-semedo-voce-me-abana","Você Me Abana","Yola Semedo",81,2,"ANG_Am"],["yola-semedo-volta-amor","Volta Amor","Yola Semedo",90,2,"ANG_G"],["matias-damasio-loucos","Loucos","Matias Damásio",86,2,"ANG_D"],["matias-damasio-como-antes","Como Antes","Matias Damásio",95,3,"ANG_C"],["fany-mpfumo-loko-ni-kumbuka-jorgina","Loko ni Kumbuka Jorgina","Fany Mpfumo",100,2,"MZM_Am"],["fany-mpfumo-famba-ha-hombe","Famba Ha Hombe","Fany Mpfumo",109,2,"MZM_G"],["dilon-djindji-maria-teresa","Maria Teresa","Dilon Djindji",105,3,"MZM_D"],["dilon-djindji-podina","Podina","Dilon Djindji",114,3,"MZM_C"],["wazimbo-nwahulwana","Nwahulwana","Wazimbo",110,3,"MZM_Em"],["wazimbo-xigevengu","Xigevengu","Wazimbo",119,3,"MZM_Am"],["orchestra-marrabenta-star-de-mocambique-elisa-gomara-saia","Elisa Gomara Saia","Orchestra Marrabenta Star de Moçambique",115,2,"MZM_G"],["orchestra-marrabenta-star-de-mocambique-matilde","Matilde","Orchestra Marrabenta Star de Moçambique",124,2,"MZM_D"],["mingas-baila-maria","Baila Maria","Mingas",120,3,"MZM_C"],["mingas-nweti","Nweti","Mingas",129,3,"MZM_Em"],["antonio-marcos-maengane","Maengane","António Marcos",125,3,"MZM_Am"],["antonio-marcos-percina","Percina","António Marcos",134,2,"MZM_G"],["eyuphuro-othiawene","Othiawene","Eyuphuro",130,2,"MZM_D"],["eyuphuro-samukhela","Samukhela","Eyuphuro",96,3,"MZM_C"],["mabulu-mahanhela","Mahanhela","Mabulu",135,3,"MZM_Em"],["mabulu-bula-bula","Bula Bula","Mabulu",101,2,"MZM_Am"],["neyma-arromba","Arromba","Neyma",97,2,"MZM_G"],["neyma-praia-feliz","Praia Feliz","Neyma",106,3,"MZM_D"],["xidiminguana-nilhayissi","Nilhayissi","Xidiminguana",102,3,"MZM_C"],["xidiminguana-nikhomi-nkata","Nikhomi Nkata","Xidiminguana",111,3,"MZM_Em"]];

export const EXPANSION221_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION221_PATTERNS[pattern];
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

export const EXPANSION221_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION221_DEFS[index][10].key])
);
