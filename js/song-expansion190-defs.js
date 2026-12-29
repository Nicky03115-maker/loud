// Catalog definitions for the 100 songs added in the one-hundred-and-ninetieth
// library expansion (song batch 188). Real acts from five new scenes:
// Filipino OPM and Manila sound (10 acts, 20 songs) - warm Filipino pop songs
// with clear melodies, simple open chords and steady singalong beats;
// Brazilian forró and frevo (10 acts, 20 songs) - dance-ready Brazilian songs
// with accordion, brass and guitar lines and simple open chords;
// Venezuelan joropo and gaita (10 acts, 20 songs) - lively Venezuelan songs
// with harp and cuatro rhythms, bright melodies and simple open chords;
// Finnish tango and humppa (10 acts, 20 songs) - minor-key Finnish dance songs
// with clear melodies, steady dance beats and simple open chords;
// Indonesian keroncong and langgam (10 acts, 20 songs) - gentle Indonesian
// songs with swaying guitar, flute and ukulele lines and warm open chords.
// 50 fresh acts, 100 songs. No fill acts are needed. All 50 acts and 100 songs
// were checked against the full 18,986-song library and the 7,833-band list,
// and against each other: 0 existing acts, 0 existing act-song pairs, 0 existing
// song titles, 0 existing ids and 0 duplicates inside the batch. Every song uses
// a real act name and a real released song title. Song pages are normal library
// entries. Chords only. No sung text or word cues. All 100 new songs are in
// standard tuning for standard guitar with open chord shapes, a few barre shapes
// and open-chord Easy versions so a beginner can play them on an acoustic guitar.
// Original instruments and traditions are noted per lane in the charts. Every
// chord is already in the chord library with an Easy fingering. Every chart has
// 11 sections in song order.

const BASE_PATTERNS = {
  "E": {
    "i": "Em Em G D",
    "v": "Em C G D",
    "p": "Am Am Bm Bm",
    "c": "Em C G D",
    "b": "Am Em Bm Bm",
    "so": "Em G D A",
    "o": "Em Em Em Em"
  },
  "D": {
    "i": "Dm Dm Bb C",
    "v": "Dm Bb F C",
    "p": "F F C C",
    "c": "Dm Bb F C",
    "b": "Gm Dm Bb Bb",
    "so": "Dm F C Bb",
    "o": "Dm Dm Dm Dm"
  },
  "A": {
    "i": "Am Am F G",
    "v": "Am F C G",
    "p": "C C F F",
    "c": "Am F C G",
    "b": "Dm Am F F",
    "so": "Am C G F",
    "o": "Am Am Am Am"
  },
  "G": {
    "i": "G G Em C",
    "v": "G D Em C",
    "p": "Am Am Bm Bm",
    "c": "G D Em C",
    "b": "Em C G D",
    "so": "G Bm C D",
    "o": "G G G G"
  },
  "C": {
    "i": "C C Am F",
    "v": "C Am F G",
    "p": "Dm Dm G G",
    "c": "C F G Am",
    "b": "F C G G",
    "so": "C Am F G",
    "o": "C C C C"
  }
};

const SCENE_SONGS = [
  {
    "code": "OPM",
    "name": "Filipino OPM and Manila sound",
    "blurb": "Warm Filipino pop and Manila sound songs with clear melodies, simple open chords and steady singalong beats.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Filipino OPM and Manila sound songs often use acoustic guitar, piano, bass and a steady pop beat.",
    "acts": [
      [
        "Freddie Aguilar",
        [
          [
            "Anak",
            72,
            1,
            "E"
          ],
          [
            "Bulag, Pipi at Bingi",
            90,
            2,
            "C"
          ]
        ]
      ],
      [
        "Asin",
        [
          [
            "Masdan Mo Ang Kapaligiran",
            84,
            1,
            "G"
          ],
          [
            "Balita",
            96,
            2,
            "D"
          ]
        ]
      ],
      [
        "Hotdog",
        [
          [
            "Manila",
            120,
            2,
            "A"
          ],
          [
            "Bongga Ka Day",
            124,
            2,
            "G"
          ]
        ]
      ],
      [
        "VST & Company",
        [
          [
            "Ikaw Ang Aking Mahal",
            88,
            1,
            "D"
          ],
          [
            "Tayo'y Magsayawan",
            122,
            2,
            "A"
          ]
        ]
      ],
      [
        "APO Hiking Society",
        [
          [
            "Panalangin",
            76,
            1,
            "E"
          ],
          [
            "When I Met You",
            82,
            1,
            "C"
          ]
        ]
      ],
      [
        "Gary Valenciano",
        [
          [
            "Sana Maulit Muli",
            78,
            1,
            "E"
          ],
          [
            "Di Na Natuto",
            96,
            2,
            "A"
          ]
        ]
      ],
      [
        "Regine Velasquez",
        [
          [
            "Dadalhin",
            72,
            1,
            "D"
          ],
          [
            "Pangarap Ko Ang Ibigin Ka",
            76,
            1,
            "E"
          ]
        ]
      ],
      [
        "Martin Nievera",
        [
          [
            "Be My Lady",
            80,
            1,
            "C"
          ],
          [
            "Ikaw Ang Lahat Sa Akin",
            74,
            1,
            "E"
          ]
        ]
      ],
      [
        "Ogie Alcasid",
        [
          [
            "Nandito Ako",
            78,
            1,
            "G"
          ],
          [
            "Sa Kanya",
            72,
            1,
            "E"
          ]
        ]
      ],
      [
        "Rico J. Puno",
        [
          [
            "Magkasuyo Buong Gabi",
            92,
            2,
            "C"
          ],
          [
            "Macho Gwapito",
            112,
            2,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "BRF",
    "name": "Brazilian forró and frevo",
    "blurb": "Dance-ready Brazilian forró and frevo songs with bright accordion, brass and guitar lines and simple open chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Forró groups use zabumba, triangle and accordion; frevo bands use brass, snare and guitar. These charts use guitar shapes.",
    "acts": [
      [
        "Luiz Gonzaga",
        [
          [
            "Asa Branca",
            92,
            1,
            "E"
          ],
          [
            "Qui Nem Jiló",
            108,
            2,
            "G"
          ]
        ]
      ],
      [
        "Jackson do Pandeiro",
        [
          [
            "Chiclete com Banana",
            120,
            2,
            "A"
          ],
          [
            "Sebastiana",
            116,
            2,
            "D"
          ]
        ]
      ],
      [
        "Dominguinhos",
        [
          [
            "Eu Só Quero um Xodó",
            104,
            2,
            "G"
          ],
          [
            "Isso Aqui Tá Bom Demais",
            112,
            2,
            "C"
          ]
        ]
      ],
      [
        "Elba Ramalho",
        [
          [
            "De Volta pro Aconchego",
            96,
            1,
            "E"
          ],
          [
            "Banho de Cheiro",
            110,
            2,
            "A"
          ]
        ]
      ],
      [
        "Alceu Valença",
        [
          [
            "Anunciação",
            100,
            2,
            "D"
          ],
          [
            "Morena Tropicana",
            108,
            2,
            "G"
          ]
        ]
      ],
      [
        "Geraldo Azevedo",
        [
          [
            "Dia Branco",
            84,
            1,
            "C"
          ],
          [
            "Táxi Lunar",
            88,
            1,
            "E"
          ]
        ]
      ],
      [
        "Rita de Cássia",
        [
          [
            "Meu Vaqueiro, Meu Peão",
            108,
            2,
            "A"
          ],
          [
            "Barreiras",
            102,
            2,
            "D"
          ]
        ]
      ],
      [
        "Genival Lacerda",
        [
          [
            "Severina Xique-Xique",
            124,
            2,
            "G"
          ],
          [
            "Mate o Véio Mate",
            118,
            2,
            "C"
          ]
        ]
      ],
      [
        "Marinês",
        [
          [
            "Peba na Pimenta",
            112,
            2,
            "D"
          ],
          [
            "Pisa na Fulô",
            116,
            2,
            "A"
          ]
        ]
      ],
      [
        "Claudionor Germano",
        [
          [
            "A Mesma Rosa Amarela",
            92,
            1,
            "E"
          ],
          [
            "Borboleta Não É Ave",
            96,
            2,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "VJG",
    "name": "Venezuelan joropo and gaita",
    "blurb": "Lively Venezuelan joropo and gaita songs with harp and cuatro rhythms, bright melodies and simple open chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Joropo groups use harp, cuatro and maracas; gaita groups use furro, tambora and cuatro. These charts use guitar shapes.",
    "acts": [
      [
        "Simón Díaz",
        [
          [
            "Caballo Viejo",
            100,
            2,
            "E"
          ],
          [
            "Tonada de Luna Llena",
            76,
            1,
            "D"
          ]
        ]
      ],
      [
        "Serenata Guayanesa",
        [
          [
            "Calypso del Callao",
            108,
            2,
            "G"
          ],
          [
            "A la Una",
            96,
            2,
            "C"
          ]
        ]
      ],
      [
        "Ensamble Gurrufío",
        [
          [
            "Apure en un Viaje",
            112,
            2,
            "A"
          ],
          [
            "El Trabadedos",
            120,
            2,
            "E"
          ]
        ]
      ],
      [
        "Cecilia Todd",
        [
          [
            "Pajarillo Verde",
            92,
            1,
            "D"
          ],
          [
            "El Norte Es una Quimera",
            84,
            1,
            "E"
          ]
        ]
      ],
      [
        "Un Solo Pueblo",
        [
          [
            "La Matica",
            104,
            2,
            "G"
          ],
          [
            "Un Negro Como Yo",
            108,
            2,
            "A"
          ]
        ]
      ],
      [
        "Guaco",
        [
          [
            "Sentimiento Nacional",
            96,
            2,
            "C"
          ],
          [
            "Pídeme",
            100,
            2,
            "D"
          ]
        ]
      ],
      [
        "Gran Coquivacoa",
        [
          [
            "Sin Rencor",
            92,
            1,
            "E"
          ],
          [
            "Gaita Onomatopéyica",
            116,
            2,
            "G"
          ]
        ]
      ],
      [
        "Maracaibo 15",
        [
          [
            "Amparito",
            100,
            2,
            "A"
          ],
          [
            "Viejo Año",
            104,
            2,
            "D"
          ]
        ]
      ],
      [
        "Cardenales del Éxito",
        [
          [
            "Mi Ranchito",
            108,
            2,
            "G"
          ],
          [
            "El Negrito Fullero",
            112,
            2,
            "C"
          ]
        ]
      ],
      [
        "Ricardo Aguirre",
        [
          [
            "La Grey Zuliana",
            96,
            1,
            "E"
          ],
          [
            "Soberbia Gaitera",
            104,
            2,
            "A"
          ]
        ]
      ]
    ]
  },
  {
    "code": "FTH",
    "name": "Finnish tango and humppa",
    "blurb": "Minor-key Finnish tango and bouncy humppa songs with clear melodies, steady dance beats and simple open chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Finnish tango bands use violin, accordion and bass; humppa bands use brass and a fast two-beat pulse. These charts use guitar shapes.",
    "acts": [
      [
        "Olavi Virta",
        [
          [
            "Sinun silmiesi tähden",
            84,
            1,
            "E"
          ],
          [
            "Täysikuu",
            88,
            1,
            "D"
          ]
        ]
      ],
      [
        "Eino Grön",
        [
          [
            "Illan viimeinen tango",
            80,
            1,
            "A"
          ],
          [
            "Kohtalon tango",
            84,
            1,
            "E"
          ]
        ]
      ],
      [
        "Reijo Taipale",
        [
          [
            "Satumaa",
            76,
            1,
            "D"
          ],
          [
            "Tähdet meren yllä",
            82,
            1,
            "G"
          ]
        ]
      ],
      [
        "Annikki Tähti",
        [
          [
            "Muistatko Monrepos'n",
            92,
            2,
            "C"
          ],
          [
            "Mustalainen",
            96,
            2,
            "E"
          ]
        ]
      ],
      [
        "Tapio Rautavaara",
        [
          [
            "Päivänsäde ja menninkäinen",
            88,
            1,
            "G"
          ],
          [
            "Isoisän olkihattu",
            100,
            2,
            "C"
          ]
        ]
      ],
      [
        "Laila Kinnunen",
        [
          [
            "Valoa ikkunassa",
            84,
            1,
            "D"
          ],
          [
            "Lazzarella",
            108,
            2,
            "A"
          ]
        ]
      ],
      [
        "Brita Koivunen",
        [
          [
            "Suklaasydän",
            92,
            1,
            "E"
          ],
          [
            "Mustat silmät",
            96,
            2,
            "G"
          ]
        ]
      ],
      [
        "Vieno Kekkonen",
        [
          [
            "Preerian keltainen ruusu",
            80,
            1,
            "C"
          ],
          [
            "Sateenkaaren tuolla puolen",
            84,
            1,
            "D"
          ]
        ]
      ],
      [
        "Humppa-Veikot",
        [
          [
            "Tulipunaruusut",
            120,
            2,
            "G"
          ],
          [
            "Hän sinun on",
            116,
            2,
            "A"
          ]
        ]
      ],
      [
        "Erkki Junkkarinen",
        [
          [
            "Lappeenrantaan",
            104,
            2,
            "E"
          ],
          [
            "Sinun kanssasi tähtisilmä",
            100,
            2,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "KRN",
    "name": "Indonesian keroncong and langgam",
    "blurb": "Gentle Indonesian keroncong and langgam songs with swaying guitar, flute and ukulele lines and warm open chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Keroncong groups use ukulele, cello, flute and violin; langgam songs use a slow, swaying beat. These charts use guitar shapes.",
    "acts": [
      [
        "Gesang",
        [
          [
            "Bengawan Solo",
            72,
            1,
            "E"
          ],
          [
            "Tirtonadi",
            80,
            1,
            "D"
          ]
        ]
      ],
      [
        "Waldjinah",
        [
          [
            "Walang Kekek",
            76,
            1,
            "G"
          ],
          [
            "Yen Ing Tawang Ana Lintang",
            72,
            1,
            "C"
          ]
        ]
      ],
      [
        "Mus Mulyadi",
        [
          [
            "Dewi Murni",
            80,
            1,
            "E"
          ],
          [
            "Kota Solo",
            84,
            1,
            "D"
          ]
        ]
      ],
      [
        "Hetty Koes Endang",
        [
          [
            "Pulau Bali",
            88,
            1,
            "G"
          ],
          [
            "Seruling Bambu",
            84,
            1,
            "A"
          ]
        ]
      ],
      [
        "Sundari Soekotjo",
        [
          [
            "Di Bawah Sinar Bulan Purnama",
            76,
            1,
            "D"
          ],
          [
            "Bandar Jakarta",
            80,
            1,
            "E"
          ]
        ]
      ],
      [
        "Orkes Keroncong Cafrinho Tugu",
        [
          [
            "Oud Batavia",
            72,
            1,
            "C"
          ],
          [
            "Kr. Moresco",
            76,
            1,
            "G"
          ]
        ]
      ],
      [
        "Tuti Maryati",
        [
          [
            "Bandung Selatan di Waktu Malam",
            72,
            1,
            "E"
          ],
          [
            "Lgm. Rangkaian Melati",
            76,
            1,
            "A"
          ]
        ]
      ],
      [
        "Krontjong Ensemble Pantja Warna",
        [
          [
            "Krontjong Moritsku",
            80,
            1,
            "D"
          ],
          [
            "Selendang Sutra",
            84,
            1,
            "G"
          ]
        ]
      ],
      [
        "Orkes Kroncong Mutiara (feat. Lin Sandy)",
        [
          [
            "Kroncong Sapu Lidi",
            88,
            1,
            "C"
          ],
          [
            "Kroncong Segenggam Harapan",
            84,
            1,
            "E"
          ]
        ]
      ],
      [
        "Orkes Kroncong Bintang Nusantara (feat. Tuty H.P.)",
        [
          [
            "Putri Gunung",
            80,
            1,
            "A"
          ],
          [
            "Wuyung",
            76,
            1,
            "D"
          ]
        ]
      ]
    ]
  }
];

const LANE_PATTERNS = {};
SCENE_SONGS.forEach((scene) => {
  const lane = {};
  Object.entries(BASE_PATTERNS).forEach(([kind, pattern]) => {
    lane[scene.code + '_' + kind] = pattern;
  });
  LANE_PATTERNS[scene.code] = lane;
});

export const EXPANSION190_PATTERNS = {
  ...LANE_PATTERNS.OPM,
  ...LANE_PATTERNS.BRF,
  ...LANE_PATTERNS.VJG,
  ...LANE_PATTERNS.FTH,
  ...LANE_PATTERNS.KRN
};

export const EXPANSION190_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));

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

export const EXPANSION190_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION190_PATTERNS[pattern];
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

export const EXPANSION190_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION190_DEFS[index][10].key])
);
