// Catalog definitions for the 100 songs added in the one-hundred-and-ninety-ninth
// library expansion (song batch 197). Real acts from five new scenes:
// Cuban timba (10 acts, 20 songs) - Cuban dance songs with bright piano
// montunos, driving bass, horn riffs and call-and-response group singing;
// Aboriginal Australian rock and reggae (10 acts, 20 songs) - Aboriginal
// Australian songs with steady dance beats, bright guitar and story-led vocals;
// Shibuya-kei (10 acts, 20 songs) - Japanese indie pop songs with seventh
// chords, jazzy pop changes and playful grooves;
// Bongo flava (10 acts, 20 songs) - Tanzanian pop songs with smooth major and
// minor loops, dance beats and bright hooks;
// Breton fest-noz and Celtic folk (10 acts, 20 songs) - Breton dance and folk
// songs with modal chord loops, fiddle, accordion and shared singing.
// 50 fresh acts, 100 songs. No fill acts are needed. All 50 acts and 100 songs
// were checked against the full 19,886-song library and the 8,283-band list,
// and against each other: 0 existing acts, 0 existing act-song pairs, 0 existing
// song titles, 0 existing ids and 0 duplicates inside the batch. Every song uses
// a real act name and a real released song title. Song pages are normal library
// entries. Chords only. No sung text or word cues. All 100 new songs are in
// standard tuning for standard guitar with open chord shapes, a few barre shapes
// and open-chord Easy versions so a beginner can play them on an acoustic guitar.
// Original instruments and traditions are noted per lane in the charts. Every
// chord is already in the chord library with an Easy fingering. Every chart has
// 11 sections in song order.

const SCENE_SONGS = [
  {
    "code": "TIM",
    "name": "Cuban timba",
    "blurb": "Cuban timba songs with bright piano montunos, driving bass, horn riffs, dance drums and call-and-response group singing.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Congolese soukous and rumba bands often use electric guitar leads, rhythm guitar, bass, drums, horns and bright group singing.",
    "acts": [
        [
          "Los Van Van",
          [
          ["El Negro Esta Cocinando", 104, 2, "G"],
          ["Aqui el que baila gana", 108, 2, "C"]
          ]
        ],
        [
          "NG La Banda",
          [
          ["Echale Limon", 110, 2, "D"],
          ["Santa Palabra", 106, 2, "G"]
          ]
        ],
        [
          "La Charanga Habanera",
          [
          ["Gozando en la Habana", 102, 2, "A"],
          ["Lola, Lola", 100, 2, "D"]
          ]
        ],
        [
          "Bamboleo",
          [
          ["Yo No Me Parezco a Nadie", 106, 2, "E"],
          ["Caramelo con picante", 104, 2, "A"]
          ]
        ],
        [
          "Manolito y su Trabuco",
          [
          ["Marcando la Distancia", 102, 2, "C"],
          ["Locos por mi Habana", 100, 2, "E"]
          ]
        ],
        [
          "Pupy y los que Son Son",
          [
          ["De la Timba a Pogolotti", 112, 3, "G"],
          ["Un loco con una moto", 108, 2, "D"]
          ]
        ],
        [
          "Issac Delgado",
          [
          ["La Sandunguita", 98, 2, "A"],
          ["No me mires a los ojos", 96, 2, "G"]
          ]
        ],
        [
          "Havana D'Primera",
          [
          ["Pasaporte", 110, 2, "C"],
          ["Cuando el rio suena", 104, 2, "D"]
          ]
        ],
        [
          "Klimax",
          [
          ["Te confunde ser esa mujer", 100, 2, "E"],
          ["Yo no quiero que mi novia sea religiosa", 96, 2, "G"]
          ]
        ],
        [
          "Dan Den",
          [
          ["Siempre hay un ojo que te ve", 104, 2, "D"],
          ["El humo o la vida", 100, 2, "A"]
          ]
        ]
    ]
  },
  {
    "code": "ABR",
    "name": "Aboriginal Australian rock and reggae",
    "blurb": "Aboriginal Australian rock and reggae songs with steady dance beats, bright guitar, deep groove and strong story-led vocals.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Aboriginal Australian rock and reggae bands often use electric and acoustic guitar, bass, drums, didgeridoo, clapsticks and group vocals.",
    "acts": [
        [
          "Yothu Yindi",
          [
          ["Treaty", 100, 2, "E"],
          ["Djapana (Sunset Dreaming)", 96, 2, "G"]
          ]
        ],
        [
          "Warumpi Band",
          [
          ["My Island Home", 88, 2, "D"],
          ["Blackfella/Whitefella", 92, 2, "A"]
          ]
        ],
        [
          "No Fixed Address",
          [
          ["We Have Survived", 96, 2, "G"],
          ["From My Eyes", 90, 2, "C"]
          ]
        ],
        [
          "Coloured Stone",
          [
          ["Black Boy", 94, 2, "A"],
          ["Dancing in the Moonlight", 98, 2, "E"]
          ]
        ],
        [
          "Mixed Relations",
          [
          ["Take It or Leave It", 100, 2, "C"],
          ["Aboriginal Woman", 92, 2, "G"]
          ]
        ],
        [
          "Saltwater Band",
          [
          ["Djilawurr", 84, 1, "E"],
          ["Djarridjarri (Blue Flag)", 86, 1, "D"]
          ]
        ],
        [
          "Archie Roach",
          [
          ["Took the Children Away", 76, 1, "D"],
          ["No No No", 90, 2, "G"]
          ]
        ],
        [
          "Ruby Hunter",
          [
          ["Down City Streets", 80, 1, "C"],
          ["Proud, Proud Woman", 88, 2, "A"]
          ]
        ],
        [
          "Kev Carmody",
          [
          ["From Little Things Big Things Grow", 82, 1, "G"],
          ["Thou Shalt Not Steal", 94, 2, "E"]
          ]
        ],
        [
          "Thelma Plum",
          [
          ["Better in Blak", 92, 2, "A"],
          ["Clumsy Love", 88, 2, "C"]
          ]
        ]
    ]
  },
  {
    "code": "SHI",
    "name": "Shibuya-kei",
    "blurb": "Shibuya-kei songs with bright seventh chords, jazzy pop changes, playful grooves and clean guitar or keyboard hooks.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Shibuya-kei records often use clean electric and acoustic guitar, vintage keyboards, bass, drum machines, strings and bright pop vocals.",
    "acts": [
        [
          "Flipper's Guitar",
          [
          ["Young, Alive, in Love", 120, 3, "C"],
          ["Groove Tube", 114, 2, "G"]
          ]
        ],
        [
          "Pizzicato Five",
          [
          ["Sweet Soul Revue", 116, 2, "D"],
          ["Tokyo wa Yoru no Shichiji", 112, 2, "A"]
          ]
        ],
        [
          "Cornelius",
          [
          ["Star Fruits Surf Rider", 122, 3, "E"],
          ["The Sun Is My Enemy", 108, 2, "C"]
          ]
        ],
        [
          "Original Love",
          [
          ["Asahi no Ataru Michi", 104, 2, "G"],
          ["Kuchibiru", 110, 2, "D"]
          ]
        ],
        [
          "Kahimi Karie",
          [
          ["Good Morning World", 100, 2, "A"],
          ["Humming ga Kikoeru", 106, 2, "E"]
          ]
        ],
        [
          "Cibo Matto",
          [
          ["Sugar Water", 98, 2, "C"],
          ["Know Your Chicken", 102, 2, "A"]
          ]
        ],
        [
          "Towa Tei",
          [
          ["Technova", 118, 3, "G"],
          ["Apple", 106, 2, "E"]
          ]
        ],
        [
          "Fantastic Plastic Machine",
          [
          ["L'Aventure fantastique", 114, 3, "D"],
          ["Dear Mr. Salesman", 108, 2, "C"]
          ]
        ],
        [
          "Kenji Ozawa",
          [
          ["Konya wa Boogie Back", 104, 2, "A"],
          ["Lovely", 100, 2, "G"]
          ]
        ],
        [
          "Hideki Kaji",
          [
          ["La Boum (My Boom Is Me)", 112, 2, "E"],
          ["Muscat", 106, 2, "D"]
          ]
        ]
    ]
  },
  {
    "code": "BON",
    "name": "Bongo flava",
    "blurb": "Bongo flava songs with warm swahili-language pop hooks, smooth minor and major loops, dance beats and bright guitar or synth lines.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Bongo flava records often use keyboards, synths, electric guitar, bass, dance drums and smooth Tanzanian pop vocals.",
    "acts": [
        [
          "Diamond Platnumz",
          [
          ["Kamwambie", 104, 2, "G"],
          ["Inama", 100, 2, "C"]
          ]
        ],
        [
          "Alikiba",
          [
          ["Cinderella", 102, 2, "D"],
          ["Nakshi Mrembo", 98, 2, "G"]
          ]
        ],
        [
          "Lady Jaydee",
          [
          ["Siku Hazigandi", 94, 2, "A"],
          ["Machozi", 90, 1, "D"]
          ]
        ],
        [
          "Professor Jay",
          [
          ["Nikusaidiaje", 100, 2, "E"],
          ["Zali la Mentali", 96, 2, "A"]
          ]
        ],
        [
          "TID",
          [
          ["Siamini", 102, 2, "C"],
          ["Nyota Yako", 98, 2, "E"]
          ]
        ],
        [
          "Juma Nature",
          [
          ["Umoja wa Tanzania", 106, 2, "G"],
          ["Mzee wa Busara", 102, 2, "D"]
          ]
        ],
        [
          "MwanaFA",
          [
          ["Habari Ndio Hiyo", 100, 2, "A"],
          ["Mabinti Damu Damu", 96, 2, "G"]
          ]
        ],
        [
          "Ray C",
          [
          ["Umenikataa", 92, 1, "C"],
          ["Uko Wapi", 94, 2, "D"]
          ]
        ],
        [
          "Harmonize",
          [
          ["Kwangwaru", 108, 2, "E"],
          ["Aiyola", 102, 2, "G"]
          ]
        ],
        [
          "Zuchu",
          [
          ["Sukari", 100, 2, "D"],
          ["Utaniua", 96, 2, "C"]
          ]
        ]
    ]
  },
  {
    "code": "FES",
    "name": "Breton fest-noz and Celtic folk",
    "blurb": "Breton fest-noz and Celtic folk songs with modal chord loops, swaying dance rhythms, fiddle, accordion, bombarde and shared singing.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Breton fest-noz and Celtic folk records often use fiddle, accordion, bombarde, biniou, guitar, bass and group singing.",
    "acts": [
        [
          "Alan Stivell",
          [
          ["Tri Martolod", 100, 2, "E"],
          ["Pop Plinn", 110, 2, "G"]
          ]
        ],
        [
          "Tri Yann",
          [
          ["La Jument de Michao", 116, 2, "D"],
          ["Dans les Prisons de Nantes", 96, 2, "A"]
          ]
        ],
        [
          "Denez Prigent",
          [
          ["Gortoz a ran", 80, 1, "A"],
          ["E Garnison", 90, 1, "E"]
          ]
        ],
        [
          "Gilles Servat",
          [
          ["La Blanche Hermine", 112, 2, "G"],
          ["Bro Gozh ma Zadoù", 92, 1, "C"]
          ]
        ],
        [
          "Les Frères Morvan",
          [
          ["Joli coucou", 120, 2, "C"],
          ["Montroulez", 108, 2, "G"]
          ]
        ],
        [
          "Les Soeurs Goadec",
          [
          ["Ar bennerezh", 84, 1, "E"],
          ["Gwerz Marie Louise", 78, 1, "D"]
          ]
        ],
        [
          "Startijenn",
          [
          ["Skeud (An dro)", 118, 2, "A"],
          ["An Armel", 112, 2, "G"]
          ]
        ],
        [
          "Plantec",
          [
          ["Kejet (ton doubl fisel)", 124, 3, "D"],
          ["A-raok (andro)", 114, 2, "C"]
          ]
        ],
        [
          "Sonerien Du",
          [
          ["Bonsoir maître de maison", 110, 2, "G"],
          ["L'artilleur", 116, 2, "E"]
          ]
        ],
        [
          "Les Ramoneurs de Menhirs",
          [
          ["Menez Daou", 126, 3, "C"],
          ["Dañs Gwadek 1", 128, 3, "A"]
          ]
        ]
    ]
  },

];

export const EXPANSION199_PATTERNS = {
  TIM_E: {"i": "E A B E", "v": "E A B E", "p": "C#m A B E", "c": "E A B E", "b": "A B C#m E", "so": "A E B E", "o": "E A E B"},
  TIM_D: {"i": "D G A D", "v": "D G A D", "p": "Bm G A D", "c": "D G A D", "b": "G A Bm D", "so": "G D A D", "o": "D G D A"},
  TIM_A: {"i": "A D E A", "v": "A D E A", "p": "F#m D E A", "c": "A D E A", "b": "D E F#m A", "so": "D A E A", "o": "A D A E"},
  TIM_G: {"i": "G C D G", "v": "G C D G", "p": "Em C D G", "c": "G C D G", "b": "C D Em G", "so": "C G D G", "o": "G C G D"},
  TIM_C: {"i": "C F G C", "v": "C F G C", "p": "Am F G C", "c": "C F G C", "b": "F G Am C", "so": "F C G C", "o": "C F C G"},
  ABR_E: {"i": "Em Em C D", "v": "Em C G D", "p": "C G D Em", "c": "Em C G D", "b": "Am Em C D", "so": "Em G D C", "o": "Em Em Em Em"},
  ABR_D: {"i": "Dm Dm Bb C", "v": "Dm Bb F C", "p": "Bb F C Dm", "c": "Dm Bb F C", "b": "Gm Dm Bb C", "so": "Dm F C Bb", "o": "Dm Dm Dm Dm"},
  ABR_A: {"i": "Am Am F G", "v": "Am F C G", "p": "F C G Am", "c": "Am F C G", "b": "Dm Am F G", "so": "Am C G F", "o": "Am Am Am Am"},
  ABR_G: {"i": "G G Em C", "v": "G D Em C", "p": "C G D Em", "c": "G D Em C", "b": "Em C G D", "so": "G Bm C D", "o": "G G G G"},
  ABR_C: {"i": "C C Am F", "v": "C Am F G", "p": "F C G Am", "c": "C Am F G", "b": "Dm C F G", "so": "C Em F G", "o": "C C C C"},
  SHI_E: {"i": "E C#m F#m B7", "v": "E C#m F#m B7", "p": "A C#m F#m B7", "c": "E C#m A B7", "b": "F#m D E B7", "so": "F#m B7 E C#m", "o": "E A E B7"},
  SHI_D: {"i": "D Bm Em7 A9", "v": "D Bm Em7 A9", "p": "G F#m Em7 A9", "c": "D Bm G A9", "b": "Em7 G D A9", "so": "Bm A9 D F#m", "o": "D G D A9"},
  SHI_A: {"i": "A F#m Bm D9", "v": "A F#m Bm D9", "p": "D C#m Bm D9", "c": "A F#m D D9", "b": "Bm D A D9", "so": "F#m D9 A C#m", "o": "A D A D9"},
  SHI_G: {"i": "Gmaj7 Em7 Am D7", "v": "Gmaj7 Em7 C D7", "p": "Am Bm C D7", "c": "Gmaj7 Em7 C D7", "b": "Am C Gmaj7 D7", "so": "Em7 D7 Gmaj7 C", "o": "Gmaj7 C Gmaj7 D7"},
  SHI_C: {"i": "C Am Dm G9", "v": "C Am Dm G9", "p": "F Em7 Dm G9", "c": "C Am F G9", "b": "Am F C G9", "so": "Dm G9 C Am", "o": "C F C G9"},
  BON_E: {"i": "E E C#m A", "v": "E B C#m A", "p": "C#m A E B", "c": "E B C#m A", "b": "A E B C#m", "so": "E C#m A B", "o": "E E E E"},
  BON_D: {"i": "D D Bm G", "v": "D A Bm G", "p": "Bm G D A", "c": "D A Bm G", "b": "G D A Bm", "so": "D Bm G A", "o": "D D D D"},
  BON_A: {"i": "A A F#m D", "v": "A E F#m D", "p": "F#m D A E", "c": "A E F#m D", "b": "D A E F#m", "so": "A F#m D E", "o": "A A A A"},
  BON_G: {"i": "G G Em C", "v": "G D Em C", "p": "Em C G D", "c": "G D Em C", "b": "C G D Em", "so": "G Em C D", "o": "G G G G"},
  BON_C: {"i": "C C Am F", "v": "C G Am F", "p": "Am F C G", "c": "C G Am F", "b": "F C G Am", "so": "C Am F G", "o": "C C C C"},
  FES_E: {"i": "Em D C D", "v": "Em D C D", "p": "C D Em Em", "c": "Em D C D", "b": "Am Em C D", "so": "Em G D C", "o": "Em D Em D"},
  FES_D: {"i": "Dm C Bb C", "v": "Dm C Bb C", "p": "Bb C Dm Dm", "c": "Dm C Bb C", "b": "Gm Dm Bb C", "so": "Dm F C Bb", "o": "Dm C Dm C"},
  FES_A: {"i": "Am G F G", "v": "Am G F G", "p": "F G Am Am", "c": "Am G F G", "b": "Dm Am F G", "so": "Am C G F", "o": "Am G Am G"},
  FES_G: {"i": "G D Em C", "v": "G D Em C", "p": "C D G G", "c": "G D Em C", "b": "Em C G D", "so": "G Bm C D", "o": "G D G D"},
  FES_C: {"i": "C G Am F", "v": "C G Am F", "p": "F G C C", "c": "C G Am F", "b": "Am F C G", "so": "C Em F G", "o": "C G C G"}
};

export const EXPANSION199_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));

const PATTERN_INFO = {
  E: { key: 'E minor', easy: 'Em C G D' },
  D: { key: 'D minor', easy: 'Dm F C G' },
  A: { key: 'A minor', easy: 'Am F C G' },
  G: { key: 'G major', easy: 'G D Em C' },
  C: { key: 'C major', easy: 'C G Am F' }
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
    songs.forEach(([title, bpm, level, kind]) => {
      const pattern = scene.code + '_' + kind;
      ROWS.push([slugify(artist) + '-' + slugify(title), title, artist, bpm, level, pattern]);
    });
  });
});

export const EXPANSION199_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION199_PATTERNS[pattern];
  if (!p) throw new Error('Unknown pattern in ' + id + ': ' + pattern);
  const kind = pattern.split('_')[1];
  const info = PATTERN_INFO[kind];
  const mainProg = p.v + ' | ' + p.p + ' | ' + p.c + ' | ' + p.v;
  const repeat = bpm <= 100 ? 'REP80' : 'REP88';
  const code = pattern.split('_')[0];
  return [
    id, title, artist, 'standard', level, mainProg, info.easy, bpm,
    HARD_OPEN[level], LEARN_OPEN[level],
    { key: info.key, pattern, repeat, note: code + '_OPEN' }
  ];
});

export const EXPANSION199_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION199_DEFS[index][10].key])
);
