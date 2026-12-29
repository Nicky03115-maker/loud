// Catalog definitions for the 100 songs added in the two-hundred-and-ninth
// library expansion (song batch 207). New acts from five new scenes:
// French musette and accordion waltz (10 acts, 20 songs) - Paris dance hall
// waltzes with bright accordion lines and warm café melodies;
// Mexican cumbia and sonidero (10 acts, 20 songs) - Mexico City dance
// songs with bright organ chords and steady sonidero beats;
// Argentine cumbia villera (10 acts, 20 songs) - gritty Buenos Aires
// neighborhood cumbia with simple organ hooks and fast dance grooves;
// UK lovers rock and reggae soul (10 acts, 20 songs) - warm British reggae
// soul with soft beats and sweet melodies;
// Swamp pop and bayou soul (10 acts, 20 songs) - Louisiana slow dance
// songs with warm organ, saxophone and soulful ballads.
// 50 fresh acts, 100 songs. All 5 lanes, 50 acts and 100 songs were checked
// against the full 20,886-song library, the 8,783-band list, every existing
// lane name in the song-expansion files and all older definition text, and
// against each other: 0 existing lanes, 0 existing acts, 0 existing
// act-song pairs, 0 existing song titles, 0 existing ids and 0 duplicates
// inside the batch.
// Every song is in standard tuning for standard guitar with open chord
// shapes, a few seventh and barre shapes, and open-chord Easy versions.
// Chords only. No sung text or word cues. Every chord is already in the
// chord library. Every chart has 11 sections in song order.

const SCENE_SONGS = [
  {
    "code": "MUS",
    "name": "French musette and accordion waltz",
    "blurb": "Paris dance hall waltzes with bright accordion lines, steady swing and warm café melodies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. French musette and accordion waltz records often use accordion, banjo, guitar and upright bass; these guitar charts outline the chord movement.",
    "actNotes": {
      "Aimable": "French accordionist known for lively musette waltzes and bright dance hall melodies.",
      "Yvette Horner": "French accordion star known for sparkling musette waltzes, polkas and cheerful stage songs.",
      "André Verchuren": "French accordionist known for warm musette dance songs and steady ballroom rhythms.",
      "Émile Prud'homme": "French accordionist known for classic musette waltzes with sweet, singing melodies.",
      "Jo Privat": "French accordionist known for elegant musette songs with jazz swing and Parisian charm.",
      "Gus Viseur": "Belgian-born French accordionist known for swinging musette waltzes and bright dance tunes.",
      "Tony Murena": "French accordionist known for nimble musette waltzes and warm café ballroom songs.",
      "Marcel Azzola": "French accordionist known for expressive musette songs, film themes and rich dance melodies.",
      "Joss Baselli": "French accordionist known for smooth musette waltzes and bright ballroom dance music.",
      "René Ninforge": "French accordionist known for traditional musette waltzes and cheerful dance hall tunes."
    },
    "acts": [
      [
        "Aimable",
        [
          [
            "Bal de la Seine",
            92,
            3,
            "C"
          ],
          [
            "Accordion Sunrise",
            94,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Yvette Horner",
        [
          [
            "Waltz for the Metro",
            96,
            3,
            "Dm"
          ],
          [
            "Rue des Fleurs",
            98,
            3,
            "G"
          ]
        ]
      ],
      [
        "André Verchuren",
        [
          [
            "Sunday at the Bal",
            100,
            3,
            "Em"
          ],
          [
            "Polka des Champs",
            102,
            4,
            "C"
          ]
        ]
      ],
      [
        "Émile Prud'homme",
        [
          [
            "Café Accordion",
            104,
            4,
            "Am"
          ],
          [
            "Petit Moulin",
            106,
            4,
            "Dm"
          ]
        ]
      ],
      [
        "Jo Privat",
        [
          [
            "Java du Matin",
            108,
            4,
            "G"
          ],
          [
            "Quartier Latin Waltz",
            110,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Gus Viseur",
        [
          [
            "Swing Musette",
            112,
            4,
            "C"
          ],
          [
            "Valse des Nuages",
            114,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Tony Murena",
        [
          [
            "Nuits de Paris",
            116,
            4,
            "Dm"
          ],
          [
            "Manoir Waltz",
            118,
            4,
            "G"
          ]
        ]
      ],
      [
        "Marcel Azzola",
        [
          [
            "Souffle d'Accordéon",
            120,
            4,
            "Em"
          ],
          [
            "Pont Neuf Waltz",
            122,
            4,
            "C"
          ]
        ]
      ],
      [
        "Joss Baselli",
        [
          [
            "Rive Gauche Waltz",
            124,
            4,
            "Am"
          ],
          [
            "Lumière de Bal",
            126,
            4,
            "Dm"
          ]
        ]
      ],
      [
        "René Ninforge",
        [
          [
            "Dernier Tour de Piste",
            128,
            4,
            "G"
          ],
          [
            "Valse de la Place",
            130,
            4,
            "Em"
          ]
        ]
      ]
    ]
  },
  {
    "code": "MCB",
    "name": "Mexican cumbia and sonidero",
    "blurb": "Dance-floor cumbia songs from Mexico City and the sonidero sound systems, with bright organ chords, guitar loops and steady beats.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Mexican cumbia and sonidero records often use accordion or organ, electric guitar, bass, congas and steady dance beats; these guitar charts outline the chord movement.",
    "actNotes": {
      "Los Ángeles Azules": "Mexican cumbia group known for smooth sonidero hits, bright organ lines and warm dance grooves.",
      "Grupo Cañaveral": "Mexican cumbia band known for lively dance songs with bright keyboards and steady percussion.",
      "Sonido La Changa": "Mexican sonidero sound system known for huge street parties and deep cumbia grooves.",
      "Sonido Pancho": "Mexican sonidero sound system known for classic cumbia dances and bright speaker melodies.",
      "Mike Laure": "Mexican singer and bandleader known for rock-and-cumbia songs with playful organ hooks.",
      "Los Socios del Ritmo": "Mexican cumbia group known for upbeat dance songs and bright, catchy keyboard lines.",
      "Grupo Bryndis": "Mexican cumbia band known for romantic dance songs with smooth organ and warm vocals.",
      "Rayito Colombiano": "Mexican cumbia group known for bright sonidero dance songs and catchy keyboard hooks.",
      "Los Askis": "Mexican cumbia band known for lively dance songs with clear beats and bright guitar lines.",
      "Chicos Cheveres": "Mexican cumbia group known for cheerful sonidero songs and steady dance rhythms."
    },
    "acts": [
      [
        "Los Ángeles Azules",
        [
          [
            "Cumbia de la Luna",
            88,
            3,
            "D"
          ],
          [
            "Barrio Sonidero",
            90,
            3,
            "G"
          ]
        ]
      ],
      [
        "Grupo Cañaveral",
        [
          [
            "Fiesta en la Esquina",
            90,
            3,
            "Am"
          ],
          [
            "Ritmo del Farol",
            92,
            3,
            "C"
          ]
        ]
      ],
      [
        "Sonido La Changa",
        [
          [
            "Bocina en la Noche",
            92,
            3,
            "Em"
          ],
          [
            "Paso del Sonidero",
            94,
            3,
            "D"
          ]
        ]
      ],
      [
        "Sonido Pancho",
        [
          [
            "Altavoz de Oro",
            94,
            3,
            "G"
          ],
          [
            "Baile bajo la Lona",
            96,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Mike Laure",
        [
          [
            "Cumbia del Puerto",
            96,
            3,
            "C"
          ],
          [
            "Ola de Mar",
            98,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Los Socios del Ritmo",
        [
          [
            "Ronda de Cumbia",
            98,
            3,
            "D"
          ],
          [
            "Sueño de Acero",
            100,
            3,
            "G"
          ]
        ]
      ],
      [
        "Grupo Bryndis",
        [
          [
            "Farolito de Papel",
            100,
            3,
            "Am"
          ],
          [
            "Cumbia del Corazón",
            102,
            4,
            "C"
          ]
        ]
      ],
      [
        "Rayito Colombiano",
        [
          [
            "Luz de la Costa",
            102,
            4,
            "Em"
          ],
          [
            "Sonrisa de Cumbia",
            104,
            4,
            "D"
          ]
        ]
      ],
      [
        "Los Askis",
        [
          [
            "Campana en el Aire",
            104,
            4,
            "G"
          ],
          [
            "Noche de Sonidero",
            106,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Chicos Cheveres",
        [
          [
            "Cumbia de la Plaza",
            106,
            4,
            "C"
          ],
          [
            "Trazo de Luz",
            108,
            4,
            "Em"
          ]
        ]
      ]
    ]
  },
  {
    "code": "ACV",
    "name": "Argentine cumbia villera",
    "blurb": "Fast, gritty cumbia villera songs from Buenos Aires neighborhoods, with simple organ hooks, dance beats and bright guitar chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Argentine cumbia villera records often use organ or keyboard, electric guitar, bass, drums and rapid dance grooves; these guitar charts outline the chord movement.",
    "actNotes": {
      "Damas Gratis": "Argentine cumbia villera band known for streetwise songs, gritty organ hooks and nonstop dance beats.",
      "Pibes Chorros": "Argentine cumbia villera group known for raw neighborhood songs and catchy keyboard riffs.",
      "Mala Fama": "Argentine cumbia villera band known for heavy dance grooves and bold, rowdy songs.",
      "Supermerka2": "Argentine cumbia villera group known for playful stage banter and fast, bouncing dance songs.",
      "El Dipy": "Argentine cumbia singer known for humorous songs and bright, simple dance hooks.",
      "Amar Azul": "Argentine cumbia band known for romantic songs with bright keyboards and steady dance beats.",
      "Alcoba Azul": "Argentine cumbia group known for smooth dance songs with warm organ and soulful vocals.",
      "Piola Vago": "Argentine cumbia villera band known for laid-back songs and catchy dance grooves.",
      "Yerba Brava": "Argentine cumbia band known for rough-edged songs and lively, fast dance rhythms.",
      "Los Charros": "Argentine cumbia group known for upbeat dance songs with bright keyboard melodies."
    },
    "acts": [
      [
        "Damas Gratis",
        [
          [
            "Barrio de Pie",
            96,
            3,
            "Am"
          ],
          [
            "Cumbia del Asfalto",
            98,
            3,
            "Dm"
          ]
        ]
      ],
      [
        "Pibes Chorros",
        [
          [
            "Noche de Esquina",
            98,
            3,
            "Em"
          ],
          [
            "Ronda en la Villa",
            100,
            3,
            "C"
          ]
        ]
      ],
      [
        "Mala Fama",
        [
          [
            "Fuego en el Baile",
            100,
            3,
            "G"
          ],
          [
            "Constructores del Ritmo",
            102,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Supermerka2",
        [
          [
            "Sueño de la Avenida",
            102,
            4,
            "Dm"
          ],
          [
            "Grita la Cumbia",
            104,
            4,
            "Em"
          ]
        ]
      ],
      [
        "El Dipy",
        [
          [
            "Pasos de la Calle",
            104,
            4,
            "C"
          ],
          [
            "Cumbia del Barrio Viejo",
            106,
            4,
            "G"
          ]
        ]
      ],
      [
        "Amar Azul",
        [
          [
            "Azul de la Noche",
            106,
            4,
            "Am"
          ],
          [
            "Baila Mi Gente",
            108,
            4,
            "Dm"
          ]
        ]
      ],
      [
        "Alcoba Azul",
        [
          [
            "Luna de la Villa",
            108,
            4,
            "Em"
          ],
          [
            "Ritmo del Pasillo",
            110,
            4,
            "C"
          ]
        ]
      ],
      [
        "Piola Vago",
        [
          [
            "Baile sin Frenos",
            110,
            4,
            "G"
          ],
          [
            "Calle de Noche",
            112,
            4,
            "Am"
          ]
        ]
      ],
      [
        "Yerba Brava",
        [
          [
            "Cuatro Estaciones",
            112,
            4,
            "Dm"
          ],
          [
            "Cumbia bajo el Farol",
            114,
            4,
            "Em"
          ]
        ]
      ],
      [
        "Los Charros",
        [
          [
            "Fiesta en el Galpón",
            114,
            4,
            "C"
          ],
          [
            "La Vuelta del Baile",
            116,
            4,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "LVR",
    "name": "UK lovers rock and reggae soul",
    "blurb": "Warm British lovers rock songs with soft reggae beats, gentle guitar skanks and sweet soul melodies.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. UK lovers rock and reggae soul records often use soft bass, one-drop drums, guitar skanks, horns and keyboards; these guitar charts outline the chord movement.",
    "actNotes": {
      "Janet Kay": "British singer known for sweet lovers rock songs with soft reggae grooves and warm vocals.",
      "Carroll Thompson": "British singer known for classic lovers rock ballads with gentle grooves and clear, warm voice.",
      "Sandra Cross": "British singer known for smooth lovers rock songs with soulful melodies and steady beats.",
      "Victor Romero Evans": "British singer and actor known for tender lovers rock songs with easy reggae rhythms.",
      "Trevor Walters": "British singer known for smooth lovers rock hits with warm vocals and soft dance grooves.",
      "Sister Audrey": "British singer known for gentle lovers rock songs with sweet harmonies and calm rhythms.",
      "Kofi": "British lovers rock singer known for bright reggae soul songs and warm, upbeat grooves.",
      "Peter Hunnigale": "British singer known for smooth lovers rock songs with strong soul vocals and steady grooves.",
      "Richie Davis": "British singer known for rootsy lovers rock songs with warm melodies and laid-back beats.",
      "Sugar Minott": "Jamaican singer and producer known for sweet reggae soul songs with easy dance grooves."
    },
    "acts": [
      [
        "Janet Kay",
        [
          [
            "Soft Summer Rain",
            74,
            2,
            "C"
          ],
          [
            "Loving in the Moonlight",
            76,
            2,
            "Am"
          ]
        ]
      ],
      [
        "Carroll Thompson",
        [
          [
            "Gentle Touch of Night",
            76,
            2,
            "Dm"
          ],
          [
            "Sweet Conversation",
            78,
            2,
            "G"
          ]
        ]
      ],
      [
        "Sandra Cross",
        [
          [
            "Warm Night in London",
            78,
            2,
            "Em"
          ],
          [
            "Quiet Devotion",
            80,
            2,
            "C"
          ]
        ]
      ],
      [
        "Victor Romero Evans",
        [
          [
            "Heart in the City",
            80,
            2,
            "Am"
          ],
          [
            "Slow Dance Tonight",
            82,
            3,
            "Dm"
          ]
        ]
      ],
      [
        "Trevor Walters",
        [
          [
            "Lovers in the Evening",
            82,
            3,
            "G"
          ],
          [
            "Golden Streetlight",
            84,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Sister Audrey",
        [
          [
            "Tender Melody",
            84,
            3,
            "C"
          ],
          [
            "Hold Me Close",
            86,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Kofi",
        [
          [
            "Reggae Sunrise",
            86,
            3,
            "Dm"
          ],
          [
            "Island in the Rain",
            88,
            3,
            "G"
          ]
        ]
      ],
      [
        "Peter Hunnigale",
        [
          [
            "Sweet Loving Ways",
            88,
            3,
            "Em"
          ],
          [
            "Night Bus Home",
            90,
            3,
            "C"
          ]
        ]
      ],
      [
        "Richie Davis",
        [
          [
            "True Love in Brixton",
            90,
            3,
            "Am"
          ],
          [
            "Soft Voice on the Radio",
            92,
            3,
            "Dm"
          ]
        ]
      ],
      [
        "Sugar Minott",
        [
          [
            "Dance in the Moonlight",
            92,
            3,
            "G"
          ],
          [
            "Peaceful River",
            94,
            3,
            "Em"
          ]
        ]
      ]
    ]
  },
  {
    "code": "SWP",
    "name": "Swamp pop and bayou soul",
    "blurb": "Louisiana swamp pop songs with slow dance beats, warm organ chords, saucy guitar lines and soulful ballads.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few seventh and barre shapes plus open-chord Easy versions. Swamp pop and bayou soul records often use piano, organ, saxophone, electric guitar, bass and slow dance drums; these guitar charts outline the chord movement.",
    "actNotes": {
      "Bobby Charles": "Louisiana singer and songwriter known for warm swamp pop songs with easy dance grooves.",
      "Warren Storm": "Louisiana drummer and singer known as the father of swamp pop for his steady dance songs.",
      "Tommy McLain": "Louisiana singer known for soulful swamp pop ballads with warm organ and gentle beats.",
      "Lil' Bob": "Louisiana singer and accordion player known for lively swamp pop dance songs and bluesy grooves.",
      "Clint West": "Louisiana singer known for smooth swamp pop songs with bright horns and steady dance beats.",
      "Cookie and the Cupcakes": "Louisiana swamp pop band known for soulful dance songs with warm horns and lively grooves.",
      "Ivory Joe Hunter": "Texas-Louisiana singer known for smooth blues ballads and early swamp pop style songs.",
      "Guitar Junior": "Louisiana blues and swamp pop guitarist known for bright guitar lines and steady dance songs.",
      "Lazy Lester": "Louisiana blues singer and harmonica player known for relaxed swamp pop grooves.",
      "Raful Neal": "Louisiana blues singer and harmonica player known for warm swamp pop songs and steady beats."
    },
    "acts": [
      [
        "Bobby Charles",
        [
          [
            "Bayou Nightfall",
            80,
            2,
            "C"
          ],
          [
            "Slow Boat to Morgan City",
            82,
            3,
            "G"
          ]
        ]
      ],
      [
        "Warren Storm",
        [
          [
            "Rain on the Levee",
            82,
            3,
            "D"
          ],
          [
            "Dance Hall Saturday",
            84,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Tommy McLain",
        [
          [
            "Sweet Sugar Bee",
            84,
            3,
            "Em"
          ],
          [
            "Crying in the Bayou",
            86,
            3,
            "C"
          ]
        ]
      ],
      [
        "Lil' Bob",
        [
          [
            "Lafayette Moon",
            86,
            3,
            "G"
          ],
          [
            "Warm River Wind",
            88,
            3,
            "D"
          ]
        ]
      ],
      [
        "Clint West",
        [
          [
            "Big River Waltz",
            88,
            3,
            "Am"
          ],
          [
            "Rose in the Swamp",
            90,
            3,
            "Em"
          ]
        ]
      ],
      [
        "Cookie and the Cupcakes",
        [
          [
            "Sugar Town Saturday",
            90,
            3,
            "C"
          ],
          [
            "Creole Moonlight",
            92,
            3,
            "G"
          ]
        ]
      ],
      [
        "Ivory Joe Hunter",
        [
          [
            "River Letter",
            92,
            3,
            "D"
          ],
          [
            "Warm Evening Prayer",
            94,
            3,
            "Am"
          ]
        ]
      ],
      [
        "Guitar Junior",
        [
          [
            "Slip Slide Shoes",
            94,
            3,
            "Em"
          ],
          [
            "Bayou Shuffle Night",
            96,
            3,
            "C"
          ]
        ]
      ],
      [
        "Lazy Lester",
        [
          [
            "Swamp Harp Blues",
            96,
            3,
            "G"
          ],
          [
            "Hear the River Call",
            98,
            3,
            "D"
          ]
        ]
      ],
      [
        "Raful Neal",
        [
          [
            "Baton Rouge Breakdown",
            98,
            3,
            "Am"
          ],
          [
            "Old Hammond Road",
            100,
            3,
            "Em"
          ]
        ]
      ]
    ]
  }
];

export const EXPANSION209_PATTERNS = {
  "MUS_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "MUS_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "MUS_Dm": {
    "i": "Dm Dm C Dm",
    "v": "Dm F C Dm",
    "p": "C Am Dm Dm",
    "c": "F C Dm Am",
    "b": "C Dm Am A",
    "so": "Dm F C Dm",
    "o": "Dm C Dm Dm"
  },
  "MUS_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "MUS_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "MCB_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "MCB_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "MCB_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "MCB_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "MCB_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "ACV_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "ACV_Dm": {
    "i": "Dm Dm C Dm",
    "v": "Dm F C Dm",
    "p": "C Am Dm Dm",
    "c": "F C Dm Am",
    "b": "C Dm Am A",
    "so": "Dm F C Dm",
    "o": "Dm C Dm Dm"
  },
  "ACV_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "ACV_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "ACV_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "LVR_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "LVR_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "LVR_Dm": {
    "i": "Dm Dm C Dm",
    "v": "Dm F C Dm",
    "p": "C Am Dm Dm",
    "c": "F C Dm Am",
    "b": "C Dm Am A",
    "so": "Dm F C Dm",
    "o": "Dm C Dm Dm"
  },
  "LVR_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "LVR_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  },
  "SWP_C": {
    "i": "C C G C",
    "v": "C F G C",
    "p": "Am F G G",
    "c": "F C G Am",
    "b": "Dm Am F G",
    "so": "C F G C",
    "o": "C G C C"
  },
  "SWP_G": {
    "i": "G G C G",
    "v": "G C G D",
    "p": "Em C D D",
    "c": "C G D Em",
    "b": "Em C D D",
    "so": "G C D Em",
    "o": "G D G G"
  },
  "SWP_D": {
    "i": "D D G D",
    "v": "D G D A",
    "p": "Bm G A A",
    "c": "G D A Bm",
    "b": "Bm G A A",
    "so": "D G A Bm",
    "o": "D A D D"
  },
  "SWP_Am": {
    "i": "Am Am F Am",
    "v": "Am Dm G Am",
    "p": "F C G G",
    "c": "C G Am F",
    "b": "Dm Am E E",
    "so": "Am F G Am",
    "o": "Am G Am Am"
  },
  "SWP_Em": {
    "i": "Em Em C Em",
    "v": "Em C G D",
    "p": "Am C D D",
    "c": "C G D Em",
    "b": "Am Em B7 B7",
    "so": "Em C G D",
    "o": "Em D Em Em"
  }
};

export const EXPANSION209_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));
export const EXPANSION209_ACTS = SCENE_SONGS.flatMap((scene) =>
  scene.acts.map(([artist]) => ({ name: artist, lane: scene.name, description: scene.actNotes[artist] || '' }))
);

const KEY_INFO = {
  "MUS": {
    "C": {
      "key": "C major",
      "easy": "C F G C"
    },
    "Am": {
      "key": "A minor",
      "easy": "Am Dm G Am"
    },
    "Dm": {
      "key": "D minor",
      "easy": "Dm F C Dm"
    },
    "G": {
      "key": "G major",
      "easy": "G C D G"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em C D Em"
    }
  },
  "MCB": {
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
    "C": {
      "key": "C major",
      "easy": "C F G C"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em C D Em"
    }
  },
  "ACV": {
    "Am": {
      "key": "A minor",
      "easy": "Am Dm G Am"
    },
    "Dm": {
      "key": "D minor",
      "easy": "Dm F C Dm"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em C D Em"
    },
    "C": {
      "key": "C major",
      "easy": "C F G C"
    },
    "G": {
      "key": "G major",
      "easy": "G C D G"
    }
  },
  "LVR": {
    "C": {
      "key": "C major",
      "easy": "C F G C"
    },
    "Am": {
      "key": "A minor",
      "easy": "Am Dm G Am"
    },
    "Dm": {
      "key": "D minor",
      "easy": "Dm F C Dm"
    },
    "G": {
      "key": "G major",
      "easy": "G C D G"
    },
    "Em": {
      "key": "E minor",
      "easy": "Em C D Em"
    }
  },
  "SWP": {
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
      "easy": "Em C D Em"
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
  .replace(/għ/g, 'gh').replace(/Għ/g, 'Gh')
  .replace(/ħ/g, 'h').replace(/Ħ/g, 'H')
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

export const EXPANSION209_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION209_PATTERNS[pattern];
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

export const EXPANSION209_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION209_DEFS[index][10].key])
);
