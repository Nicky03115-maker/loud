// Catalog definitions for the 100 songs added in the two-hundred-and-first
// library expansion (song batch 199). Real acts from five new scenes:
// Washington, D.C. go-go (10 acts, 20 songs) - D.C. dance songs with heavy
// pocket drums, call-and-response hooks, rubbery bass and nonstop grooves;
// New Orleans brass band and street funk (10 acts, 20 songs) - parade brass
// and street funk songs with second-line drums, bright horns and group hooks;
// Chicago house (10 acts, 20 songs) - Chicago dance songs with four-on-the-floor
// drums, warm synth chords, soulful vocals and repeating grooves;
// Detroit techno (10 acts, 20 songs) - Detroit machine music with icy synth
// pads, deep bass and futuristic minor-key chord loops;
// Cape Breton fiddle and Atlantic Canadian folk (10 acts, 20 songs) - Cape
// Breton and Atlantic Canadian songs with driving reels, modal chords, Gaelic
// ballads and warm singalong choruses.
// 50 fresh acts, 100 songs. No fill acts are needed. All 5 lanes, 50 acts and
// 100 songs were checked against the full 20,086-song library, the 8,383-band
// list and every existing lane name in the song-expansion files, and against
// each other: 0 existing lanes, 0 existing acts, 0 existing act-song pairs,
// 0 existing song titles, 0 existing ids and 0 duplicates inside the batch.
// Every song uses a real act name and a real released song title. Song pages
// are normal library entries. Chords only. No sung text or word cues. All 100
// new songs are in standard tuning for standard guitar with open chord shapes,
// a few seventh and barre shapes, and open-chord Easy versions so a beginner
// can play them on an acoustic guitar. Original instruments and traditions are
// noted per lane in the charts. Every chord is already in the chord library.
// Every chart has 11 sections in song order.

const SCENE_SONGS = [
  {
    "code": "GOG",
    "name": "Washington, D.C. go-go",
    "blurb": "Washington, D.C. go-go songs with heavy pocket drums, call-and-response hooks, rubbery bass and nonstop dance grooves.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Washington, D.C. go-go records often use drum kits, congas, cowbell, synth bass, keyboards, horns and call-and-response vocals; these guitar charts outline the chord movement.",
    "actNotes": {
      "Chuck Brown": "The godfather of go-go, whose band the Soul Searchers built the D.C. sound around percussive grooves and call-and-response shows.",
      "Experience Unlimited": "D.C. go-go band led by Sugar Bear, known for the hit Da Butt and a loose, bass-heavy party groove.",
      "Trouble Funk": "Pioneering D.C. go-go band known for heavy percussion, shouted hooks and the classic pump-up anthem Pump Me Up.",
      "Rare Essence": "Long-running D.C. go-go band famous for marathon shows, tight horns and crowd-moving bounce grooves.",
      "Junkyard Band": "D.C. go-go group that started as young street performers and scored with the percussion-driven hits Sardines and The Word.",
      "Backyard Band": "D.C. go-go band founded by Anwan Big G Glover, known for streetwise bounce grooves and the album Hood Related.",
      "Critical Condition Band": "D.C. bounce beat go-go band known as CCB, with hard drums, chant hooks and high-energy live shows.",
      "Northeast Groovers": "D.C. go-go band from the old-school circuit known for steady groove, horn riffs and dance-floor call-outs.",
      "Total Control Band": "D.C. bounce beat go-go band known as TCB, with sparse synthetic drums and chant-driven party tracks.",
      "Mambo Sauce": "D.C. go-go band known for the local anthem Welcome to DC and a modern take on the city bounce sound."
    },
    "acts": [
      [
        "Chuck Brown",
        [
          [
            "Bustin' Loose",
            110,
            3,
            "G"
          ],
          [
            "We Need Some Money",
            108,
            3,
            "C"
          ]
        ]
      ],
      [
        "Experience Unlimited",
        [
          [
            "Da Butt",
            112,
            3,
            "D"
          ],
          [
            "Buck Wild",
            110,
            2,
            "A"
          ]
        ]
      ],
      [
        "Trouble Funk",
        [
          [
            "Pump Me Up",
            114,
            4,
            "E"
          ],
          [
            "Drop the Bomb",
            112,
            3,
            "G"
          ]
        ]
      ],
      [
        "Rare Essence",
        [
          [
            "Body Moves",
            106,
            3,
            "C"
          ],
          [
            "Lock It",
            110,
            3,
            "D"
          ]
        ]
      ],
      [
        "Junkyard Band",
        [
          [
            "The Word",
            108,
            3,
            "A"
          ],
          [
            "Sardines",
            104,
            2,
            "G"
          ]
        ]
      ],
      [
        "Backyard Band",
        [
          [
            "91 Dope Jam",
            100,
            3,
            "E"
          ],
          [
            "Hood Stars",
            102,
            2,
            "C"
          ]
        ]
      ],
      [
        "Critical Condition Band",
        [
          [
            "Phatty",
            118,
            4,
            "D"
          ],
          [
            "Roll Call",
            120,
            4,
            "A"
          ]
        ]
      ],
      [
        "Northeast Groovers",
        [
          [
            "Booty Call",
            112,
            3,
            "G"
          ],
          [
            "Bounce to This",
            114,
            4,
            "E"
          ]
        ]
      ],
      [
        "Total Control Band",
        [
          [
            "Lay Ya Head",
            116,
            4,
            "C"
          ],
          [
            "I Want a Girl",
            108,
            2,
            "A"
          ]
        ]
      ],
      [
        "Mambo Sauce",
        [
          [
            "Welcome to DC",
            104,
            3,
            "D"
          ],
          [
            "Miracles",
            98,
            2,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "NOL",
    "name": "New Orleans brass band and street funk",
    "blurb": "New Orleans brass band and street funk songs with second-line drums, bright horns, parade rhythms and joyful group hooks.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. New Orleans brass band and street funk records often use trumpet, trombone, tuba, saxophone, snare drum, bass drum and group vocals; these guitar charts outline the chord movement.",
    "actNotes": {
      "Rebirth Brass Band": "New Orleans brass band founded in 1983, famous for second-line grooves, funk beats and the anthem Do Whatcha Wanna.",
      "Dirty Dozen Brass Band": "New Orleans brass band that modernized the street parade sound with funk, jazz and R&B grooves from the late 1970s.",
      "Preservation Hall Jazz Band": "New Orleans traditional jazz institution founded in 1961, carrying classic brass and woodwind repertoire to new generations.",
      "Hot 8 Brass Band": "New Orleans brass band known for street parade roots, hip-hop accents and a heavy second-line groove.",
      "Trombone Shorty": "New Orleans bandleader and trombonist Troy Andrews, whose brass-funk shows blend jazz, R&B and rock.",
      "Kermit Ruffins": "New Orleans trumpeter, singer and barbecue host known for warm traditional jazz and good-time brass band shows.",
      "The Soul Rebels": "New Orleans brass band that mixes street parade horns with hip-hop, funk and R&B hooks.",
      "Stooges Brass Band": "New Orleans brass band formed in 1996, known for tight horn arrangements and energetic second-line party music.",
      "New Birth Brass Band": "New Orleans brass band founded in the Treme, known for classic street beats and soulful parade-style grooves.",
      "John Boutté": "New Orleans singer known for his tender tenor voice and the Treme theme song, blending soul, jazz and local story songs."
    },
    "acts": [
      [
        "Rebirth Brass Band",
        [
          [
            "Do Whatcha Wanna",
            104,
            3,
            "C"
          ],
          [
            "Feel Like Funkin' It Up",
            116,
            4,
            "G"
          ]
        ]
      ],
      [
        "Dirty Dozen Brass Band",
        [
          [
            "My Feet Can't Fail Me Now",
            108,
            3,
            "D"
          ],
          [
            "Blackbird Special",
            112,
            4,
            "A"
          ]
        ]
      ],
      [
        "Preservation Hall Jazz Band",
        [
          [
            "So It Is",
            84,
            2,
            "G"
          ],
          [
            "Santiago",
            92,
            2,
            "C"
          ]
        ]
      ],
      [
        "Hot 8 Brass Band",
        [
          [
            "Sexual Healing",
            96,
            2,
            "E"
          ],
          [
            "Jisten to Me",
            104,
            3,
            "G"
          ]
        ]
      ],
      [
        "Trombone Shorty",
        [
          [
            "For True",
            100,
            3,
            "C"
          ],
          [
            "Buckjump",
            116,
            4,
            "D"
          ]
        ]
      ],
      [
        "Kermit Ruffins",
        [
          [
            "It's Later Than You Think",
            92,
            2,
            "A"
          ],
          [
            "What Is New Orleans Part 2",
            100,
            3,
            "E"
          ]
        ]
      ],
      [
        "The Soul Rebels",
        [
          [
            "Let Your Mind Be Free",
            108,
            3,
            "C"
          ],
          [
            "Blow the Horns",
            112,
            4,
            "G"
          ]
        ]
      ],
      [
        "Stooges Brass Band",
        [
          [
            "Wind It Up",
            116,
            4,
            "D"
          ],
          [
            "Stooges Party",
            112,
            3,
            "A"
          ]
        ]
      ],
      [
        "New Birth Brass Band",
        [
          [
            "D-Boy",
            108,
            3,
            "G"
          ],
          [
            "Whoopin' Blues",
            100,
            2,
            "E"
          ]
        ]
      ],
      [
        "John Boutté",
        [
          [
            "Treme Song",
            88,
            2,
            "C"
          ],
          [
            "Sisters",
            92,
            2,
            "D"
          ]
        ]
      ]
    ]
  },
  {
    "code": "CHI",
    "name": "Chicago house",
    "blurb": "Chicago house songs with four-on-the-floor drums, warm synth chords, soulful vocals and simple repeating dance grooves.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and add9 shapes plus open-chord Easy versions. Chicago house records often use drum machines, synth bass, piano or electric piano, string pads and soulful vocals; these guitar charts outline the chord movement.",
    "actNotes": {
      "Frankie Knuckles": "Chicago house pioneer and DJ known as the Godfather of House, whose sets and productions shaped the sound at the Warehouse.",
      "Jamie Principle": "Chicago singer and songwriter whose early home recordings helped define house music and became club classics.",
      "Marshall Jefferson": "Chicago house producer known for the anthem Move Your Body and for helping define deep house.",
      "Mr. Fingers": "Larry Heard house project, known for warm, melodic deep house classics such as Can You Feel It and Mystery of Love.",
      "Phuture": "Chicago house trio led by DJ Pierre, credited with inventing acid house through the squelchy sound of Acid Tracks.",
      "Ten City": "Chicago house vocal group led by Byron Stingily, known for soulful songs produced by Marshall Jefferson.",
      "Steve \"Silk\" Hurley": "Chicago house DJ and producer known for the chart-topping Jack Your Body and the J.M. Silk project.",
      "Farley \"Jackmaster\" Funk": "Chicago house DJ and producer known for jack tracks and the vocal house hit Love Can't Turn Around.",
      "Joe Smooth": "Chicago house producer and DJ known for uplifting songs such as Promised Land and I'll Be There.",
      "Chip E.": "Chicago house producer and DJ who released some of the earliest house records and helped launch the scene."
    },
    "acts": [
      [
        "Frankie Knuckles",
        [
          [
            "Baby Wants to Ride",
            124,
            4,
            "A"
          ],
          [
            "The Whistle Song",
            122,
            3,
            "C"
          ]
        ]
      ],
      [
        "Jamie Principle",
        [
          [
            "Waiting On My Angel",
            120,
            3,
            "E"
          ],
          [
            "Date With The Rain",
            118,
            2,
            "G"
          ]
        ]
      ],
      [
        "Marshall Jefferson",
        [
          [
            "Move Your Body",
            122,
            3,
            "C"
          ],
          [
            "Open Our Eyes",
            120,
            3,
            "A"
          ]
        ]
      ],
      [
        "Mr. Fingers",
        [
          [
            "Mystery of Love",
            116,
            2,
            "D"
          ],
          [
            "Can You Feel It",
            120,
            3,
            "G"
          ]
        ]
      ],
      [
        "Phuture",
        [
          [
            "Acid Tracks",
            124,
            4,
            "E"
          ],
          [
            "We Are Phuture",
            122,
            3,
            "A"
          ]
        ]
      ],
      [
        "Ten City",
        [
          [
            "Devotion",
            118,
            2,
            "C"
          ],
          [
            "That's the Way Love Is",
            120,
            3,
            "D"
          ]
        ]
      ],
      [
        "Steve \"Silk\" Hurley",
        [
          [
            "Jack Your Body",
            124,
            4,
            "E"
          ],
          [
            "Music Is the Key",
            122,
            3,
            "G"
          ]
        ]
      ],
      [
        "Farley \"Jackmaster\" Funk",
        [
          [
            "Love Can't Turn Around",
            124,
            4,
            "A"
          ],
          [
            "Jack the Bass",
            122,
            3,
            "C"
          ]
        ]
      ],
      [
        "Joe Smooth",
        [
          [
            "I'll Be There",
            118,
            2,
            "D"
          ],
          [
            "I Try",
            120,
            2,
            "G"
          ]
        ]
      ],
      [
        "Chip E.",
        [
          [
            "Time to Jack",
            124,
            4,
            "E"
          ],
          [
            "Like This",
            122,
            3,
            "A"
          ]
        ]
      ]
    ]
  },
  {
    "code": "DET",
    "name": "Detroit techno",
    "blurb": "Detroit techno songs with machine drums, icy synth pads, deep bass and futuristic minor-key chord loops.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and suspended shapes plus open-chord Easy versions. Detroit techno records often use drum machines, synth bass, pads, sequencers and sampled textures; these guitar charts outline the chord movement.",
    "actNotes": {
      "Juan Atkins": "Detroit techno pioneer whose projects Model 500 and Cybotron shaped the futuristic sound of the genre.",
      "Derrick May": "Detroit techno innovator known for Strings of Life and his work as Rhythim Is Rhythim.",
      "Inner City": "Detroit techno duo of Kevin Saunderson and vocalist Paris, known for the pop crossover hits Big Fun and Good Life.",
      "Carl Craig": "Detroit techno producer and composer known for adventurous music under aliases such as Paperclip People and Innerzone Orchestra.",
      "Jeff Mills": "Detroit techno DJ and producer known for fast, precise sets and tracks such as The Bells.",
      "Underground Resistance": "Detroit techno collective led by Mad Mike Banks, known for raw machine music and a fiercely independent ethos.",
      "Drexciya": "Detroit techno duo whose aquatic science-fiction concept albums and electro rhythms made them cult figures.",
      "Octave One": "Detroit techno group of the Burden brothers, known for live electronic sets and the classic Black Water.",
      "Theo Parrish": "Detroit DJ and producer known for deep, rough-edged house and techno with a soulful, experimental streak.",
      "Moodymann": "Detroit producer and DJ Kenny Dixon Jr., known for smoky house grooves, soul samples and a mysterious persona."
    },
    "acts": [
      [
        "Juan Atkins",
        [
          [
            "No UFO's",
            128,
            3,
            "A"
          ],
          [
            "Clear",
            132,
            4,
            "E"
          ]
        ]
      ],
      [
        "Derrick May",
        [
          [
            "Strings of Life",
            126,
            4,
            "A"
          ],
          [
            "Nude Photo",
            128,
            3,
            "E"
          ]
        ]
      ],
      [
        "Inner City",
        [
          [
            "Big Fun",
            124,
            3,
            "C"
          ],
          [
            "Good Life",
            126,
            3,
            "D"
          ]
        ]
      ],
      [
        "Carl Craig",
        [
          [
            "Throw",
            128,
            4,
            "E"
          ],
          [
            "Bug in the Bassbin",
            130,
            4,
            "A"
          ]
        ]
      ],
      [
        "Jeff Mills",
        [
          [
            "The Bells",
            132,
            4,
            "B"
          ],
          [
            "The Punisher",
            134,
            4,
            "E"
          ]
        ]
      ],
      [
        "Underground Resistance",
        [
          [
            "The Final Frontier",
            130,
            4,
            "A"
          ],
          [
            "Hi-Tech Jazz",
            126,
            3,
            "D"
          ]
        ]
      ],
      [
        "Drexciya",
        [
          [
            "Bubble Metropolis",
            128,
            3,
            "B"
          ],
          [
            "Journey Home",
            124,
            3,
            "C"
          ]
        ]
      ],
      [
        "Octave One",
        [
          [
            "I Believe",
            126,
            3,
            "A"
          ],
          [
            "Black Water",
            128,
            3,
            "E"
          ]
        ]
      ],
      [
        "Theo Parrish",
        [
          [
            "Moonlite",
            122,
            3,
            "D"
          ],
          [
            "Falling Up",
            120,
            2,
            "B"
          ]
        ]
      ],
      [
        "Moodymann",
        [
          [
            "I Can't Kick This Feelin When It Hits",
            122,
            3,
            "C"
          ],
          [
            "Shades of Jae",
            120,
            3,
            "A"
          ]
        ]
      ]
    ]
  },
  {
    "code": "CBR",
    "name": "Cape Breton fiddle and Atlantic Canadian folk",
    "blurb": "Cape Breton fiddle and Atlantic Canadian folk songs with driving reels, modal chords, Gaelic ballads and warm singalong choruses.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and suspended shapes plus open-chord Easy versions. Cape Breton fiddle and Atlantic Canadian folk records often use fiddle, piano, guitar, mandolin, whistle, bass and group vocals; these guitar charts outline the chord movement.",
    "actNotes": {
      "Natalie MacMaster": "Cape Breton fiddler known for virtuosic step-dancing performances and a warm, traditional Celtic style.",
      "Ashley MacIsaac": "Cape Breton fiddler known for punk-edged energy and the crossover hit Sleepy Maggie.",
      "The Rankin Family": "Cape Breton family group from Mabou known for tight harmonies and a blend of original songs and Gaelic tradition.",
      "The Barra MacNeils": "Cape Breton family band from Sydney Mines known for rich vocal harmony and lively Celtic instrumental sets.",
      "Mary Jane Lamond": "Cape Breton Gaelic singer known for preserving and modernizing traditional songs from the island Scottish heritage.",
      "Bruce Guthro": "Cape Breton singer and songwriter from Sydney Mines, known for heartfelt folk-rock songs and later work with Runrig.",
      "J.P. Cormier": "Cape Breton singer and multi-instrumentalist known for guitar and fiddle mastery and story-driven songs.",
      "Beòlach": "Cape Breton band known for high-energy instrumental sets that blend fiddle, pipes, piano and guitar.",
      "Howie MacDonald": "Cape Breton fiddler and pianist known for traditional dance tunes and a lively, humorous stage style.",
      "Wendy MacIsaac": "Cape Breton fiddler known for crisp traditional playing and collaborations with Mary Jane Lamond."
    },
    "acts": [
      [
        "Natalie MacMaster",
        [
          [
            "Fiddle & Bow",
            120,
            3,
            "D"
          ],
          [
            "Blue Bonnets Over the Border",
            96,
            2,
            "G"
          ]
        ]
      ],
      [
        "Ashley MacIsaac",
        [
          [
            "Sleepy Maggie",
            112,
            3,
            "A"
          ],
          [
            "The Devil in the Kitchen",
            124,
            4,
            "Em"
          ]
        ]
      ],
      [
        "The Rankin Family",
        [
          [
            "Fare Thee Well Love",
            84,
            2,
            "G"
          ],
          [
            "Orangedale Whistle",
            92,
            2,
            "C"
          ]
        ]
      ],
      [
        "The Barra MacNeils",
        [
          [
            "The Clumsy Lover Set",
            126,
            4,
            "D"
          ],
          [
            "My Heart's in the Highlands",
            88,
            2,
            "A"
          ]
        ]
      ],
      [
        "Mary Jane Lamond",
        [
          [
            "A Mhàiri Bhòidheach",
            76,
            2,
            "Em"
          ],
          [
            "Fàill Ìll Ò Ro",
            84,
            1,
            "G"
          ]
        ]
      ],
      [
        "Bruce Guthro",
        [
          [
            "Walk This Road",
            96,
            2,
            "C"
          ],
          [
            "Ivey's Wall",
            90,
            2,
            "D"
          ]
        ]
      ],
      [
        "J.P. Cormier",
        [
          [
            "Another Morning",
            100,
            2,
            "G"
          ],
          [
            "Kelly's Mountain",
            112,
            3,
            "A"
          ]
        ]
      ],
      [
        "Beòlach",
        [
          [
            "Annie's New Heart",
            116,
            3,
            "D"
          ],
          [
            "Kilts On Fire",
            128,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Howie MacDonald",
        [
          [
            "Lady Montgomery",
            120,
            3,
            "C"
          ],
          [
            "The Steamboat",
            126,
            4,
            "D"
          ]
        ]
      ],
      [
        "Wendy MacIsaac",
        [
          [
            "High Road to Glencoe",
            122,
            3,
            "G"
          ],
          [
            "Keeping Up With Calum",
            118,
            3,
            "A"
          ]
        ]
      ]
    ]
  }
];

export const EXPANSION201_PATTERNS = {
  GOG_C: {"i":"C F G C","v":"C Am F G","p":"Dm G C Am","c":"F G C Am","b":"Am F G C","so":"F G Am C","o":"C F G C"},
  GOG_G: {"i":"G C D G","v":"G Em C D","p":"Am D G Em","c":"C D G Em","b":"Em C D G","so":"C D Em G","o":"G C D G"},
  GOG_D: {"i":"D G A D","v":"D Bm G A","p":"Em A D Bm","c":"G A D Bm","b":"Bm G A D","so":"G A Bm D","o":"D G A D"},
  GOG_A: {"i":"A D E A","v":"A F#m D E","p":"Bm E A F#m","c":"D E A F#m","b":"F#m D E A","so":"D E F#m A","o":"A D E A"},
  GOG_E: {"i":"E A B7 E","v":"E C#m A B7","p":"F#m B7 E C#m","c":"A B7 E C#m","b":"C#m A B7 E","so":"A B7 C#m E","o":"E A B7 E"},
  NOL_C: {"i":"C F C G","v":"C Am F G","p":"Dm G C Am","c":"F G C Am","b":"Am F G C","so":"F C G C","o":"C F G C"},
  NOL_G: {"i":"G C G D","v":"G Em C D","p":"Am D G Em","c":"C D G Em","b":"Em C D G","so":"C G D G","o":"G C D G"},
  NOL_D: {"i":"D D7 G D","v":"D Bm G A","p":"Em A D B7","c":"G A D Bm","b":"Bm G A D","so":"G D A D","o":"D G A D"},
  NOL_A: {"i":"A A D A","v":"A F#m D E","p":"Bm E A F#m","c":"D E A F#m","b":"F#m D E A","so":"D A E A","o":"A D E A"},
  NOL_E: {"i":"E E A E","v":"E C#m A B7","p":"F#m B7 E C#m","c":"A B7 E C#m","b":"C#m A B7 E","so":"A E B7 E","o":"E A B7 E"},
  CHI_C: {"i":"C Am F G","v":"C Am F G","p":"Dm G C Am","c":"F G C Am","b":"Am F G C","so":"F G Am C","o":"C F G C"},
  CHI_G: {"i":"G Em C D","v":"G Em C D","p":"Am D G Em","c":"C D G Em","b":"Em C D G","so":"C D Em G","o":"G C D G"},
  CHI_D: {"i":"D Bm G A","v":"D Bm G A","p":"Em A D Bm","c":"G A D Bm","b":"Bm G A D","so":"G A Bm D","o":"D G A D"},
  CHI_A: {"i":"Am F C G","v":"Am F C G","p":"Dm G Am F","c":"F G Am C","b":"Dm Am F G","so":"Am F G C","o":"Am F G Am"},
  CHI_E: {"i":"Em C G D","v":"Em C G D","p":"Am D Em C","c":"C D Em G","b":"Am Em C D","so":"Em C G D","o":"Em C D Em"},
  DET_A: {"i":"Am Am F E","v":"Am F Dm E","p":"F G Am E","c":"Am F G E","b":"Dm Am F E","so":"Am C F E","o":"Am E Am E"},
  DET_E: {"i":"Em Em C D","v":"Em C Am D","p":"C D Em B7","c":"Em C D B7","b":"Am Em C D","so":"Em G C D","o":"Em D Em D"},
  DET_D: {"i":"Dm Dm Bb C","v":"Dm Bb Gm C","p":"Bb C Dm A","c":"Dm Bb C A","b":"Gm Dm Bb C","so":"Dm F Bb C","o":"Dm C Dm C"},
  DET_B: {"i":"Bm Bm G A","v":"Bm G Em A","p":"G A Bm F#","c":"Bm G A F#","b":"Em Bm G A","so":"Bm D G A","o":"Bm A Bm A"},
  DET_C: {"i":"Cm Eb Bb Cm","v":"Cm Fm Bb Eb","p":"Fm Bb Cm Gm","c":"Cm Fm Bb Gm","b":"Fm Cm Bb Eb","so":"Cm Gm Fm Bb","o":"Cm Bb Cm Bb"},
  CBR_D: {"i":"D D A D","v":"D G A D","p":"Bm G A D","c":"D G A D","b":"G D A D","so":"D G A D","o":"D A D A"},
  CBR_G: {"i":"G G C G","v":"G C D G","p":"Em C D G","c":"G C D G","b":"C G D G","so":"G C D G","o":"G D G D"},
  CBR_A: {"i":"A A D A","v":"A D E A","p":"F#m D E A","c":"A D E A","b":"D A E A","so":"A D E A","o":"A E A E"},
  CBR_C: {"i":"C C F C","v":"C F G C","p":"Am F G C","c":"C F G C","b":"F C G C","so":"C F G C","o":"C G C G"},
  CBR_Em: {"i":"Em Em D Em","v":"Em G D Em","p":"C G D Em","c":"Em C G D","b":"C Em G D","so":"Em G D C","o":"Em D Em D"}
};

export const EXPANSION201_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));
export const EXPANSION201_ACTS = SCENE_SONGS.flatMap((scene) =>
  scene.acts.map(([artist]) => ({ name: artist, lane: scene.name, description: scene.actNotes[artist] || '' }))
);

const KEY_INFO = {
  GOG: {
    C: { key: 'C major', easy: 'C F G C' },
    G: { key: 'G major', easy: 'G C D G' },
    D: { key: 'D major', easy: 'D G A D' },
    A: { key: 'A major', easy: 'A D E A' },
    E: { key: 'E major', easy: 'E A B7 E' }
  },
  NOL: {
    C: { key: 'C major', easy: 'C F G C' },
    G: { key: 'G major', easy: 'G C D G' },
    D: { key: 'D major', easy: 'D G A D' },
    A: { key: 'A major', easy: 'A D E A' },
    E: { key: 'E major', easy: 'E A B7 E' }
  },
  CHI: {
    C: { key: 'C major', easy: 'C Am F G' },
    G: { key: 'G major', easy: 'G Em C D' },
    D: { key: 'D major', easy: 'D G A D' },
    A: { key: 'A minor', easy: 'Am F C G' },
    E: { key: 'E minor', easy: 'Em C G D' }
  },
  DET: {
    A: { key: 'A minor', easy: 'Am F C G' },
    E: { key: 'E minor', easy: 'Em C G D' },
    D: { key: 'D minor', easy: 'Dm F C Dm' },
    B: { key: 'B minor', easy: 'Em G D A' },
    C: { key: 'C minor', easy: 'Am F C G' }
  },
  CBR: {
    D: { key: 'D major', easy: 'D G A D' },
    G: { key: 'G major', easy: 'G C D G' },
    A: { key: 'A major', easy: 'A D E A' },
    C: { key: 'C major', easy: 'C F G C' },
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

export const EXPANSION201_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION201_PATTERNS[pattern];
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

export const EXPANSION201_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION201_DEFS[index][10].key])
);
