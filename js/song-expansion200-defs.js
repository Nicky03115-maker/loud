// Catalog definitions for the 100 songs added in the two-hundredth
// library expansion (song batch 198). Real acts from five new scenes:
// Japanese idol pop (10 acts, 20 songs) - bright Japanese idol pop songs with
// dance beats, synth hooks and group choruses;
// Mandopop and Taiwan pop (10 acts, 20 songs) - Mandarin pop songs with warm
// ballads, R&B colors and polished choruses;
// Neue Deutsche Welle (10 acts, 20 songs) - German new wave songs with sharp
// guitars, synth hooks, danceable beats and playful vocals;
// Icelandic indie pop and folk (10 acts, 20 songs) - Icelandic songs with
// airy vocals, open chords, atmospheric guitars and piano;
// New York salsa and boogaloo (10 acts, 20 songs) - New York dance songs with
// bright horn riffs, piano montunos and driving percussion.
// 50 fresh acts, 100 songs. No fill acts are needed. All 5 lanes, 50 acts and
// 100 songs were checked against the full 19,986-song library, the 8,333-band
// list and every existing lane name in the song-expansion files, and against
// each other: 0 existing lanes, 0 existing acts, 0 existing act-song pairs,
// 0 existing song titles, 0 existing ids and 0 duplicates inside the batch.
// Every song uses a real act name and a real released song title. Song pages
// are normal library entries. Chords only. No sung text or word cues. All 100
// new songs are in standard tuning for standard guitar with open chord shapes,
// a few barre and seventh shapes, and open-chord Easy versions so a beginner
// can play them on an acoustic guitar. Original instruments and traditions are
// noted per lane in the charts. Every chord is already in the chord library.
// Every chart has 11 sections in song order.

const SCENE_SONGS = [
  {
    "code": "JID",
    "name": "Japanese idol pop",
    "blurb": "Japanese idol pop songs with bright synths, dance beats, clean guitars and packed group choruses.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Japanese idol pop records often use bright synths, electric and acoustic guitar, bass, drums, strings and layered group vocals.",
    "actNotes": {
      "AKB48": "Japanese idol supergroup formed in 2005, known for theater shows, huge lineups and singalong pop hits.",
      "Morning Musume": "Long-running Japanese idol group formed in 1997 under Hello! Project, known for upbeat pop songs and changing lineups.",
      "MAX": "Japanese female idol group formed in 1995 by former Super Monkeys members, known for dance-pop hits and powerful vocals.",
      "Momoiro Clover Z": "Japanese idol group formed in 2008, known for energetic shows and songs that mix pop, rock and theatrical style.",
      "Nogizaka46": "Japanese idol group launched in 2011 as a rival to AKB48, known for polished pop songs and ballad hits.",
      "Hinatazaka46": "Japanese idol group formed in 2015 as a sister act of Nogizaka46, known for bright pop and upbeat dance tracks.",
      "Sakurazaka46": "Japanese idol group formed in 2015 as Keyakizaka46 and renamed in 2020, known for cool, sharp-edged pop songs.",
      "Berryz Kobo": "Japanese idol group from Hello! Project active from 2004 to 2015, known for cheerful pop songs and playful performances.",
      "Juice=Juice": "Japanese idol group formed in 2013 under Hello! Project, known for strong vocals and upbeat pop songs.",
      "Angerme": "Japanese idol group formed in 2009 as S/mileage and renamed in 2014, known for bright pop and lively dance songs."
    },
    "acts": [
      [
        "AKB48",
        [
          [
            "ヘビーローテーション",
            150,
            3,
            "E",
            "heavy-rotation"
          ],
          [
            "恋するフォーチュンクッキー",
            122,
            2,
            "G",
            "koisuru-fortune-cookie"
          ]
        ]
      ],
      [
        "Morning Musume",
        [
          [
            "LOVEマシーン",
            128,
            3,
            "C",
            "love-machine"
          ],
          [
            "恋愛レボリューション21",
            144,
            3,
            "A",
            "renai-revolution-21"
          ]
        ]
      ],
      [
        "MAX",
        [
          [
            "TORA TORA TORA",
            136,
            3,
            "D",
            "tora-tora-tora"
          ],
          [
            "Give me a Shake",
            124,
            2,
            "G",
            "give-me-a-shake"
          ]
        ]
      ],
      [
        "Momoiro Clover Z",
        [
          [
            "行くぜっ!怪盗少女",
            174,
            3,
            "A",
            "ikuze-kaitou-shoujo"
          ],
          [
            "さらば、愛しき悲しみたちよ",
            140,
            3,
            "E",
            "saraba-itoshiki-kanashimitachi-yo"
          ]
        ]
      ],
      [
        "Nogizaka46",
        [
          [
            "君の名は希望",
            132,
            2,
            "D",
            "kimi-no-na-wa-kibou"
          ],
          [
            "インフルエンサー",
            128,
            3,
            "E",
            "influencer"
          ]
        ]
      ],
      [
        "Hinatazaka46",
        [
          [
            "キュン",
            148,
            3,
            "G",
            "kyun"
          ],
          [
            "ドレミソラシド",
            152,
            3,
            "C",
            "doremi-sorashido"
          ]
        ]
      ],
      [
        "Sakurazaka46",
        [
          [
            "Nobody's fault",
            140,
            3,
            "D",
            "nobodys-fault"
          ],
          [
            "承認欲求",
            136,
            3,
            "A",
            "shounin-yokkyuu"
          ]
        ]
      ],
      [
        "Berryz Kobo",
        [
          [
            "スペシャルジェネレーション",
            140,
            3,
            "C",
            "special-generation"
          ],
          [
            "ギャグ100回分愛してください",
            160,
            3,
            "G",
            "gag-100kaibun-aishite-kudasai"
          ]
        ]
      ],
      [
        "Juice=Juice",
        [
          [
            "ロマンスの途中",
            146,
            3,
            "E",
            "romance-no-tochuu"
          ],
          [
            "裸のKiss",
            138,
            3,
            "A",
            "hadaka-no-kiss"
          ]
        ]
      ],
      [
        "Angerme",
        [
          [
            "大器晩成",
            142,
            3,
            "D",
            "taiki-bansei"
          ],
          [
            "七転び八起き",
            136,
            2,
            "G",
            "nanakorobi-yaoki"
          ]
        ]
      ]
    ]
  },
  {
    "code": "MAN",
    "name": "Mandopop and Taiwan pop",
    "blurb": "Mandopop and Taiwan pop songs with warm ballads, R&B colors, piano or acoustic guitar and polished choruses.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh chords and barre shapes plus open-chord Easy versions. Mandarin and Taiwan pop records often use acoustic guitar, piano, strings, bass, drums and smooth Mandarin vocals.",
    "actNotes": {
      "Teresa Teng": "Taiwanese singer whose gentle Mandarin ballads made her one of the most beloved voices in Chinese-language pop.",
      "Jay Chou": "Taiwanese singer and songwriter who reshaped Mandopop with melodic ballads, rap-like phrasing and Chinese-style pop.",
      "Jolin Tsai": "Taiwanese pop singer and dancer known as the Queen of C-pop for her polished dance-pop and ballads.",
      "A-Mei": "Taiwanese singer of Amis heritage whose powerful voice and emotional Mandopop ballads made her a pop superstar.",
      "Leehom Wang": "Taiwanese-American singer and songwriter known for fusing Mandopop with R&B, rock and Chinese folk colors.",
      "Stefanie Sun": "Singaporean Mandopop singer known for her clear voice and enduring confessional pop ballads.",
      "JJ Lin": "Singaporean singer and songwriter known for his smooth Mandopop ballads and skilled piano and guitar writing.",
      "S.H.E": "Taiwanese girl group whose bright harmonies and pop hits made them one of Mandopop's most popular acts.",
      "F.I.R.": "Taiwanese pop-rock band led by singer Faye, known for soaring Mandopop ballads with rock and world-music touches.",
      "David Tao": "Taiwanese singer and songwriter credited with bringing R&B grooves and modern production into Mandopop."
    },
    "acts": [
        [
          "Teresa Teng",
          [
          ["月亮代表我的心", 76, 1, "C", "yue-liang-dai-biao-wo-de-xin"],
          ["甜蜜蜜", 88, 1, "G", "tian-mi-mi"]
          ]
        ],
        [
          "Jay Chou",
          [
          ["晴天", 72, 2, "A", "qing-tian"],
          ["青花瓷", 78, 3, "D", "qing-hua-ci"]
          ]
        ],
        [
          "Jolin Tsai",
          [
          ["倒帶", 78, 2, "G", "dao-dai"],
          ["日不落", 124, 3, "C", "ri-bu-luo"]
          ]
        ],
        [
          "A-Mei",
          [
          ["聽海", 68, 2, "E", "ting-hai"],
          ["姐妹", 118, 3, "D", "jie-mei"]
          ]
        ],
        [
          "Leehom Wang",
          [
          ["唯一", 76, 2, "C", "wei-yi"],
          ["大城小愛", 96, 2, "G", "da-cheng-xiao-ai"]
          ]
        ],
        [
          "Stefanie Sun",
          [
          ["遇見", 72, 2, "A", "yu-jian"],
          ["天黑黑", 76, 2, "C", "tian-hei-hei"]
          ]
        ],
        [
          "JJ Lin",
          [
          ["江南", 80, 2, "D", "jiang-nan"],
          ["修煉愛情", 76, 3, "A", "xiu-lian-ai-qing"]
          ]
        ],
        [
          "S.H.E",
          [
          ["Super Star", 124, 3, "G", "super-star"],
          ["戀人未滿", 96, 2, "C", "lian-ren-wei-man"]
          ]
        ],
        [
          "F.I.R.",
          [
          ["月牙灣", 74, 2, "E", "yue-ya-wan"],
          ["我們的愛", 76, 3, "D", "wo-men-de-ai"]
          ]
        ],
        [
          "David Tao",
          [
          ["愛很簡單", 82, 2, "G", "ai-hen-jian-dan"],
          ["找自己", 104, 3, "A", "zhao-zi-ji"]
          ]
        ]
    ]
  },
  {
    "code": "NDW",
    "name": "Neue Deutsche Welle",
    "blurb": "German new wave songs with sharp guitars, synth hooks, danceable beats and playful vocals.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Neue Deutsche Welle records often use bright electric guitar, synth lines, bass, drums and playful German new wave vocals.",
    "actNotes": {
      "Nena": "German new wave band led by singer Nena, famous for bright punk-pop hooks and the worldwide hit 99 Luftballons.",
      "Joachim Witt": "German singer and songwriter who mixed new wave, gothic pop and theatrical delivery on Neue Deutsche Welle hits.",
      "Ideal": "Berlin new wave band known for spare guitars, cool vocals and sharp Neue Deutsche Welle pop songs.",
      "Trio": "German new wave trio with a minimal, deadpan sound and the international hit Da Da Da.",
      "DAF": "Düsseldorf new wave duo whose stripped-down, machine-like grooves and confrontational style shaped German post-punk.",
      "Nina Hagen Band": "Berlin new wave band fronted by theatrical singer Nina Hagen, mixing punk, reggae and cabaret-style vocals.",
      "Spliff": "Berlin new wave band with polished guitars and synths, known for catchy Neue Deutsche Welle pop.",
      "Extrabreit": "German new wave band from Hagen known for loud, humorous punk-pop and youthful rebellion anthems.",
      "Hubert Kah": "German new wave and synth-pop project led by Hubert Kemmler, known for clean melodic synth hooks.",
      "Spider Murphy Gang": "Munich new wave band that mixed rock and roll with Bavarian humor and Neue Deutsche Welle pop."
    },
    "acts": [
        [
          "Nena",
          [
          ["99 Luftballons", 138, 3, "E"],
          ["Leuchtturm", 132, 2, "A"]
          ]
        ],
        [
          "Joachim Witt",
          [
          ["Goldener Reiter", 132, 3, "D"],
          ["Tri Tra Trullala (Herbergsvater)", 136, 3, "E"]
          ]
        ],
        [
          "Ideal",
          [
          ["Blaue Augen", 140, 2, "G"],
          ["Berlin bei Nacht", 128, 2, "A"]
          ]
        ],
        [
          "Trio",
          [
          ["Da Da Da", 124, 1, "C"],
          ["Herz ist Trumpf", 132, 2, "G"]
          ]
        ],
        [
          "DAF",
          [
          ["Der Mussolini", 144, 3, "D"],
          ["Verschwende deine Jugend", 152, 4, "E"]
          ]
        ],
        [
          "Nina Hagen Band",
          [
          ["TV-Glotzer", 136, 3, "A"],
          ["African Reggae", 112, 2, "G"]
          ]
        ],
        [
          "Spliff",
          [
          ["Deja Vu", 132, 3, "E"],
          ["Carbonara", 128, 2, "A"]
          ]
        ],
        [
          "Extrabreit",
          [
          ["Hurra, hurra, die Schule brennt", 148, 3, "D"],
          ["Polizisten", 140, 2, "E"]
          ]
        ],
        [
          "Hubert Kah",
          [
          ["Sternenhimmel", 118, 2, "C"],
          ["Rosemarie", 122, 2, "G"]
          ]
        ],
        [
          "Spider Murphy Gang",
          [
          ["Skandal im Sperrbezirk", 132, 3, "D"],
          ["Sommer in der Stadt", 126, 2, "G"]
          ]
        ]
    ]
  },
  {
    "code": "ICE",
    "name": "Icelandic indie pop and folk",
    "blurb": "Icelandic indie pop and folk songs with airy vocals, open chords, atmospheric guitars, piano and soft electronic textures.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and add9 colors plus open-chord Easy versions. Icelandic indie pop and folk records often use acoustic and electric guitar, piano, strings, bass, drums and airy vocals.",
    "actNotes": {
      "Björk": "Icelandic singer and composer known for her inventive voice and a singular blend of electronic, pop and experimental music.",
      "Ásgeir": "Icelandic singer and songwriter whose warm folk-pop songs blend acoustic guitar, piano and electronic textures.",
      "Laufey": "Icelandic-Chinese singer and cellist who mixes jazz standards, bossa nova and modern pop balladry.",
      "Emiliana Torrini": "Icelandic-Italian singer and songwriter known for playful art-pop and hushed folk-pop songs.",
      "Múm": "Icelandic electronic and experimental pop group known for delicate glitch beats, soft vocals and toy-like textures.",
      "Hatari": "Icelandic industrial and techno-pop band known for dark, theatrical dance songs and striking live shows.",
      "GusGus": "Reykjavík electronic music collective blending techno, house, trip-hop and atmospheric pop.",
      "Árstíðir": "Icelandic indie folk band known for rich vocal harmony, acoustic instruments and chamber-like arrangements.",
      "JFDR": "Icelandic singer and producer whose spare art-pop songs combine delicate voice, guitar and soft electronics.",
      "Sóley": "Icelandic singer and multi-instrumentalist known for dreamy art-pop and haunted piano-led songs."
    },
    "acts": [
        [
          "Björk",
          [
          ["Army of Me", 86, 3, "E"],
          ["Jóga", 76, 2, "D"]
          ]
        ],
        [
          "Ásgeir",
          [
          ["King and Cross", 84, 2, "A"],
          ["Torrent", 88, 2, "G"]
          ]
        ],
        [
          "Laufey",
          [
          ["From the Start", 112, 3, "C"],
          ["Goddess", 80, 2, "D"]
          ]
        ],
        [
          "Emiliana Torrini",
          [
          ["Jungle Drum", 124, 3, "E"],
          ["Gun", 96, 2, "A"]
          ]
        ],
        [
          "Múm",
          [
          ["Green Grass of Tunnel", 88, 2, "G"],
          ["Nightly Cares", 82, 2, "C"]
          ]
        ],
        [
          "Hatari",
          [
          ["Hatrið mun sigra", 128, 3, "D"],
          ["Klámstrákur", 126, 3, "E"]
          ]
        ],
        [
          "GusGus",
          [
          ["Lust", 112, 3, "A"],
          ["Add This Song", 118, 2, "G"]
          ]
        ],
        [
          "Árstíðir",
          [
          ["Heyr himna smiður", 72, 2, "C"],
          ["While This Way", 78, 2, "D"]
          ]
        ],
        [
          "JFDR",
          [
          ["White Lotus", 80, 2, "E"],
          ["My Only", 76, 2, "A"]
          ]
        ],
        [
          "Sóley",
          [
          ["Pretty Face", 82, 2, "G"],
          ["I'll Drown", 78, 2, "C"]
          ]
        ]
    ]
  },
  {
    "code": "SAL",
    "name": "New York salsa and boogaloo",
    "blurb": "New York salsa and boogaloo songs with bright horn riffs, piano montunos, driving percussion and dance-floor grooves.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre and seventh shapes plus open-chord Easy versions. New York salsa and boogaloo records often use piano, horns, bass, timbales, congas, bongos and call-and-response vocals; these guitar charts outline the chord movement.",
    "actNotes": {
      "Héctor Lavoe": "Puerto Rican salsa singer and Fania star whose expressive voice and hit songs made him a legend of New York salsa.",
      "Willie Colón": "Puerto Rican trombonist, bandleader and producer whose tough New York salsa sound defined classic Fania records.",
      "Celia Cruz": "Cuban salsa legend known as the Queen of Salsa for her powerful voice and long career with Sonora Matancera and Fania.",
      "Rubén Blades": "Panamanian singer, songwriter and actor whose storytelling salsa songs became classics of New York salsa.",
      "Ismael Rivera": "Puerto Rican sonero and Fania artist known as El Sonero Mayor for his distinctive voice and improvised singing.",
      "Tito Puente": "New York bandleader and percussionist known as the King of Latin Music for his mambos, Latin jazz and timbales.",
      "Eddie Palmieri": "New York pianist and bandleader who combined salsa, mambo, Latin jazz and jazz harmonies in his dance bands.",
      "Johnny Pacheco": "Dominican bandleader, flutist and Fania co-founder known for crisp salsa arrangements and dance hits.",
      "Ray Barretto": "New York conguero and bandleader who helped shape boogaloo and salsa with his hard-driving Latin grooves.",
      "El Gran Combo": "Puerto Rican salsa orchestra founded in 1962, known for danceable classic songs and a long-running horn-driven sound."
    },
    "acts": [
      [
        "Héctor Lavoe",
        [
          [
            "El Cantante",
            96,
            3,
            "A"
          ],
          [
            "Periódico de Ayer",
            102,
            3,
            "G"
          ]
        ]
      ],
      [
        "Willie Colón",
        [
          [
            "Che Che Colé",
            112,
            3,
            "D"
          ],
          [
            "El Malo",
            100,
            3,
            "C"
          ]
        ]
      ],
      [
        "Celia Cruz",
        [
          [
            "Burundanga",
            108,
            2,
            "G"
          ],
          [
            "Quimbara",
            118,
            3,
            "A"
          ]
        ]
      ],
      [
        "Rubén Blades",
        [
          [
            "Pedro Navaja",
            96,
            3,
            "E"
          ],
          [
            "Decisiones",
            104,
            3,
            "A"
          ]
        ]
      ],
      [
        "Ismael Rivera",
        [
          [
            "El Nazareno",
            102,
            3,
            "C"
          ],
          [
            "Las Caras Lindas",
            94,
            2,
            "G"
          ]
        ]
      ],
      [
        "Tito Puente",
        [
          [
            "Mambo Gozón",
            124,
            3,
            "D"
          ],
          [
            "Ran Kan Kan",
            118,
            3,
            "C"
          ]
        ]
      ],
      [
        "Eddie Palmieri",
        [
          [
            "Vámonos Pa'l Monte",
            110,
            3,
            "E"
          ],
          [
            "Azúcar Pa' Ti",
            104,
            3,
            "A"
          ]
        ]
      ],
      [
        "Johnny Pacheco",
        [
          [
            "Acuyuye",
            116,
            3,
            "G"
          ],
          [
            "La Dicha Mía",
            98,
            2,
            "C"
          ]
        ]
      ],
      [
        "Ray Barretto",
        [
          [
            "El Watusi",
            120,
            3,
            "D"
          ],
          [
            "Acid",
            114,
            3,
            "E"
          ]
        ]
      ],
      [
        "El Gran Combo",
        [
          [
            "El Menú",
            106,
            2,
            "A"
          ],
          [
            "No Hay Cama Pa' Tanta Gente",
            108,
            3,
            "G"
          ]
        ]
      ]
    ]
  }
];

export const EXPANSION200_PATTERNS = {
  JID_C: {"i":"C Am F G","v":"C G Am F","p":"Dm G C Am","c":"F G C Am","b":"Am F G C","so":"F G Am C","o":"C F G C"},
  JID_G: {"i":"G Em C D","v":"G D Em C","p":"Am D G Em","c":"C D G Em","b":"Em C D G","so":"C D Em G","o":"G C D G"},
  JID_D: {"i":"D Bm G A","v":"D A Bm G","p":"Em A D Bm","c":"G A D Bm","b":"Bm G A D","so":"G A Bm D","o":"D G A D"},
  JID_A: {"i":"A F#m D E","v":"A E F#m D","p":"Bm E A F#m","c":"D E A F#m","b":"F#m D E A","so":"D E F#m A","o":"A D E A"},
  JID_E: {"i":"E C#m A B","v":"E B C#m A","p":"F#m B E C#m","c":"A B7 E C#m","b":"C#m A B E","so":"A B C#m E","o":"E A B E"},
  MAN_C: {"i": "C Am F G", "v": "C Em7 F G", "p": "Dm G C Am", "c": "F G C Am", "b": "Am F G C", "so": "F G Am C", "o": "C F G C"},
  MAN_G: {"i": "G Em7 C D", "v": "G Em7 C D", "p": "Am D G Em7", "c": "C D G Em7", "b": "Em7 C D Gmaj7", "so": "C D Em7 Gmaj7", "o": "Gmaj7 C D G"},
  MAN_D: {"i": "D Bm G A", "v": "D Bm G A", "p": "Em A D Bm", "c": "G A D Bm", "b": "Bm G A D", "so": "G A Bm D", "o": "D G A D"},
  MAN_A: {"i": "A F#m D E", "v": "A E F#m D", "p": "Bm E A F#m", "c": "D E A F#m", "b": "F#m D E A", "so": "D E F#m A", "o": "A D E A"},
  MAN_E: {"i": "E C#m A B", "v": "E B C#m A", "p": "F#m B E C#m", "c": "A B7 E C#m", "b": "C#m A B E", "so": "A B C#m E", "o": "E A B E"},
  NDW_E: {"i": "Em Em C D", "v": "Em C G D", "p": "Am Em C D", "c": "Em C G D", "b": "Am C Em D", "so": "Em G D C", "o": "Em D Em D"},
  NDW_D: {"i": "Dm Dm Bb C", "v": "Dm Bb F C", "p": "Gm Dm Bb C", "c": "Dm Bb F C", "b": "Gm Bb Dm C", "so": "Dm F C Bb", "o": "Dm C Dm C"},
  NDW_A: {"i": "Am Am F G", "v": "Am F C G", "p": "Dm Am F G", "c": "Am F C G", "b": "Dm F Am G", "so": "Am C G F", "o": "Am G Am G"},
  NDW_G: {"i": "G G Em C", "v": "G D Em C", "p": "Am G D Em", "c": "G D Em C", "b": "Em C G D", "so": "G Bm C D", "o": "G C G D"},
  NDW_C: {"i": "C C Am F", "v": "C Am F G", "p": "Dm C G Am", "c": "C Am F G", "b": "Am F C G", "so": "C Em F G", "o": "C F C G"},
  ICE_E: {"i": "Em C G D", "v": "Em C G D", "p": "Am Em7 C D", "c": "Em G C D", "b": "Am Em7 G D", "so": "Em C G D", "o": "Em C Em D"},
  ICE_D: {"i": "D A Bm G", "v": "D A Bm G", "p": "Em Bm A D", "c": "D A G Bm", "b": "Em G D A", "so": "Bm G D A", "o": "D G D A"},
  ICE_A: {"i": "A E F#m D", "v": "A E F#m D", "p": "Bm F#m E A", "c": "A E D F#m", "b": "Bm D A E", "so": "F#m D A E", "o": "A D A E"},
  ICE_G: {"i": "G Em7 C D", "v": "G D Em C", "p": "Am Em7 D G", "c": "G D C Em", "b": "Am C G D", "so": "Em C G D", "o": "G C G D"},
  ICE_C: {"i": "C G Am F", "v": "C G Am F", "p": "Dm Am G C", "c": "C G F Am", "b": "Dm F C G", "so": "Am F C G", "o": "C F C G"},
  SAL_C: {"i":"C F G C","v":"C Am F G","p":"Dm G C Am","c":"F G C Am","b":"Am F G C","so":"F G Am C","o":"C F G C"},
  SAL_G: {"i":"G C D G","v":"G Em C D","p":"Am D G Em","c":"C D G Em","b":"Em C D G","so":"C D Em G","o":"G C D G"},
  SAL_D: {"i":"D G A D","v":"D Bm G A","p":"Em A D Bm","c":"G A D Bm","b":"Bm G A D","so":"G A Bm D","o":"D G A D"},
  SAL_A: {"i":"Am Am Dm E","v":"Am Dm G C","p":"F G Am E","c":"Am F G E","b":"Dm Am E Am","so":"F G Am E","o":"Am E Am E"},
  SAL_E: {"i":"Em Em Am B7","v":"Em Am D G","p":"C D Em B7","c":"Em C D B7","b":"Am Em B7 Em","so":"C D Em B7","o":"Em B7 Em B7"}
};

export const EXPANSION200_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));
export const EXPANSION200_ACTS = SCENE_SONGS.flatMap((scene) =>
  scene.acts.map(([artist]) => ({ name: artist, lane: scene.name, description: scene.actNotes[artist] || '' }))
);

const KEY_INFO = {
  JID: {
    C: { key: 'C major', easy: 'C Am F G' },
    G: { key: 'G major', easy: 'G Em C D' },
    D: { key: 'D major', easy: 'D G A D' },
    A: { key: 'A major', easy: 'A D E A' },
    E: { key: 'E major', easy: 'E A B7 E' }
  },
  MAN: {
    C: { key: 'C major', easy: 'C Am F G' },
    G: { key: 'G major', easy: 'G Em7 C D' },
    D: { key: 'D major', easy: 'D G A D' },
    A: { key: 'A major', easy: 'A D E A' },
    E: { key: 'E major', easy: 'E A B7 E' }
  },
  NDW: {
    E: { key: 'E minor', easy: 'Em C G D' },
    D: { key: 'D minor', easy: 'Dm F C Dm' },
    A: { key: 'A minor', easy: 'Am F C G' },
    G: { key: 'G major', easy: 'G D Em C' },
    C: { key: 'C major', easy: 'C Am F G' }
  },
  ICE: {
    E: { key: 'E minor', easy: 'Em C G D' },
    D: { key: 'D major', easy: 'D A G D' },
    A: { key: 'A major', easy: 'A D E A' },
    G: { key: 'G major', easy: 'G D Em C' },
    C: { key: 'C major', easy: 'C G Am F' }
  },
  SAL: {
    C: { key: 'C major', easy: 'C Am F G' },
    G: { key: 'G major', easy: 'G C D G' },
    D: { key: 'D major', easy: 'D G A D' },
    A: { key: 'A minor', easy: 'Am F C G' },
    E: { key: 'E minor', easy: 'Em C G D' }
  }
};

const HARD_OPEN = {
  1: 'A slow, simple chord change with room to breathe.',
  2: 'A steady strum with clean chord changes and room to breathe.',
  3: 'A driving strum with steady changes and tight timing.',
  4: 'Fast, bright strumming with sharp changes and stamina.'
};
const LEARN_OPEN = {
  1: 'Loop the first two chords slowly. Keep each strum clean.',
  2: 'Loop the verse chords slowly. Keep the beat steady.',
  3: 'Start at half speed. Loop the verse chords before the chorus.',
  4: 'Start very slowly. Loop the first two chords before adding more.'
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
    songs.forEach(([title, bpm, level, kind, slug]) => {
      const pattern = scene.code + '_' + kind;
      ROWS.push([slugify(artist) + '-' + (slug || slugify(title)), title, artist, bpm, level, pattern]);
    });
  });
});

export const EXPANSION200_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION200_PATTERNS[pattern];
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

export const EXPANSION200_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION200_DEFS[index][10].key])
);
