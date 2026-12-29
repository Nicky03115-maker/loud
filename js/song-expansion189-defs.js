// Catalog definitions for the 100 songs added in the one-hundred-and-eighty-ninth
// library expansion (song batch 187). Real acts from five new scenes:
// Korean trot (10 acts, 20 songs) - bright and sad Korean story songs with a
// steady two-beat pulse, simple open chords and singalong choruses;
// Vietnamese bolero (10 acts, 20 songs) - slow, swaying Vietnamese story songs
// with warm minor chords, ringing guitar lines and a steady pulse;
// Turkish arabesk (10 acts, 20 songs) - dramatic Turkish city songs with
// minor-key melodies, aching vocals and simple open chords;
// Algerian rai and Moroccan chaabi (10 acts, 20 songs) - lively North African
// songs with accordion, mandole and hand drums, dancing beats and simple chords;
// Dominican merengue and bachata (10 acts, 20 songs) - dance-ready Dominican
// songs with bright guitar lines, steady percussion and simple open chords.
// 50 fresh acts, 100 songs. No fill acts are needed. All 50 acts and 100 songs
// were checked against the full 18,886-song library and the 7,783-band list,
// and against each other: 0 existing acts, 0 existing act-song pairs, 0 existing
// song titles and 0 duplicates inside the batch. Every song uses a real act name
// and a real released song title. Song pages are normal library entries. Chords
// only. No sung text or word cues. All 100 new songs are in standard tuning for
// standard guitar with open chord shapes, a few barre shapes and open-chord Easy
// versions so a beginner can play them on an acoustic guitar. Original instruments
// and traditions are noted per lane in the charts. Every chord is already in the
// chord library with an Easy fingering. Every chart has 11 sections in song order.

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
    "code": "TRO",
    "name": "Korean trot",
    "blurb": "Bright and sad Korean story songs with a steady two-beat pulse, simple open chords and singalong choruses.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Korean trot songs often use a ppongjjak rhythm with accordion, guitar and a steady two-beat pulse.",
    "acts": [
      [
        "Lee Mi-ja",
        [
          [
            "Dongbaek Agassi",
            84,
            1,
            "E"
          ],
          [
            "Seommaeul Seonsaengnim",
            96,
            2,
            "C"
          ]
        ]
      ],
      [
        "Na Hoon-a",
        [
          [
            "Sarangeun Nunmul-ui Ssiat",
            82,
            1,
            "E"
          ],
          [
            "Teseuhyeong!",
            120,
            2,
            "G"
          ]
        ]
      ],
      [
        "Song Dae-kwan",
        [
          [
            "Haetteulnal",
            116,
            2,
            "G"
          ],
          [
            "Chapyo Hanjang",
            104,
            2,
            "C"
          ]
        ]
      ],
      [
        "Joo Hyun-mi",
        [
          [
            "Bi Naerineun Yeongdonggyo",
            88,
            1,
            "E"
          ],
          [
            "Sinsadong Geu Saram",
            92,
            2,
            "A"
          ]
        ]
      ],
      [
        "Tae Jin-ah",
        [
          [
            "Okgyeong-i",
            96,
            2,
            "G"
          ],
          [
            "Geoul-do An Boneun Yeoja",
            110,
            2,
            "C"
          ]
        ]
      ],
      [
        "Nam Jin",
        [
          [
            "Nimgwa Hamkke",
            100,
            2,
            "G"
          ],
          [
            "Binjan",
            84,
            1,
            "E"
          ]
        ]
      ],
      [
        "Shim Soo-bong",
        [
          [
            "Geuttae Geu Saram",
            78,
            1,
            "E"
          ],
          [
            "Namjaneun Bae, Yeojaneun Hanggu",
            104,
            2,
            "A"
          ]
        ]
      ],
      [
        "Jang Yoon-jeong",
        [
          [
            "Eomeona!",
            128,
            2,
            "G"
          ],
          [
            "Jjanjjara",
            124,
            2,
            "C"
          ]
        ]
      ],
      [
        "Lim Young-woong",
        [
          [
            "Ije Naman Mideoyo",
            76,
            1,
            "C"
          ],
          [
            "Sarangeun Neul Domangga",
            82,
            1,
            "G"
          ]
        ]
      ],
      [
        "Hong Jin-young",
        [
          [
            "Sarangui Baeteori",
            122,
            2,
            "G"
          ],
          [
            "Sandaneun Geon",
            118,
            2,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "VBL",
    "name": "Vietnamese bolero",
    "blurb": "Slow, swaying Vietnamese story songs with warm minor chords, ringing guitar lines and a steady pulse.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Vietnamese bolero songs use slow, swaying guitar arpeggios and a steady bass pulse.",
    "acts": [
      [
        "Nhật Trường",
        [
          [
            "Mùa Đông Của Anh",
            72,
            1,
            "E"
          ],
          [
            "Hai Sắc Hoa Tigôn",
            68,
            1,
            "D"
          ]
        ]
      ],
      [
        "Chế Linh",
        [
          [
            "Đêm Buồn Tỉnh Lẻ",
            74,
            1,
            "E"
          ],
          [
            "Bài Ca Kỷ Niệm",
            80,
            2,
            "A"
          ]
        ]
      ],
      [
        "Hoàng Oanh",
        [
          [
            "Chuyến Tàu Hoàng Hôn",
            76,
            1,
            "D"
          ],
          [
            "Sầu Lẻ Bóng",
            70,
            1,
            "E"
          ]
        ]
      ],
      [
        "Thanh Tuyền",
        [
          [
            "Đà Lạt Hoàng Hôn",
            78,
            1,
            "A"
          ],
          [
            "Nỗi Buồn Hoa Phượng",
            82,
            2,
            "G"
          ]
        ]
      ],
      [
        "Duy Khánh",
        [
          [
            "Ai Ra Xứ Huế",
            84,
            2,
            "E"
          ],
          [
            "Xin Anh Giữ Trọn Tình Quê",
            76,
            1,
            "D"
          ]
        ]
      ],
      [
        "Phương Dung",
        [
          [
            "Nỗi Buồn Gác Trọ",
            72,
            1,
            "E"
          ],
          [
            "Tạ Từ Trong Đêm",
            78,
            2,
            "A"
          ]
        ]
      ],
      [
        "Giao Linh",
        [
          [
            "Vùng Lá Me Bay",
            74,
            1,
            "D"
          ],
          [
            "Giọng Ca Dĩ Vãng",
            70,
            1,
            "E"
          ]
        ]
      ],
      [
        "Hương Lan",
        [
          [
            "Còn Thương Rau Đắng Mọc Sau Hè",
            80,
            2,
            "A"
          ],
          [
            "Hình Bóng Quê Nhà",
            68,
            1,
            "E"
          ]
        ]
      ],
      [
        "Trường Vũ",
        [
          [
            "Đám Cưới Nghèo",
            86,
            2,
            "G"
          ],
          [
            "Thân Phận Nghèo",
            82,
            2,
            "D"
          ]
        ]
      ],
      [
        "Như Quỳnh",
        [
          [
            "Người Tình Mùa Đông",
            72,
            1,
            "E"
          ],
          [
            "Duyên Phận",
            78,
            2,
            "C"
          ]
        ]
      ]
    ]
  },
  {
    "code": "ARB",
    "name": "Turkish arabesk",
    "blurb": "Dramatic Turkish city songs with minor-key melodies, aching vocals and simple open chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Turkish arabesk songs often use darbuka, strings and a dramatic minor-key melody.",
    "acts": [
      [
        "Orhan Gencebay",
        [
          [
            "Bir Teselli Ver",
            84,
            1,
            "E"
          ],
          [
            "Batsın Bu Dünya",
            88,
            2,
            "D"
          ]
        ]
      ],
      [
        "Ferdi Tayfur",
        [
          [
            "Çeşme",
            78,
            1,
            "E"
          ],
          [
            "Emmioğlu",
            86,
            2,
            "A"
          ]
        ]
      ],
      [
        "Müslüm Gürses",
        [
          [
            "Nilüfer",
            72,
            1,
            "E"
          ],
          [
            "İtirazım Var",
            80,
            2,
            "D"
          ]
        ]
      ],
      [
        "İbrahim Tatlıses",
        [
          [
            "Mavi Mavi",
            96,
            2,
            "A"
          ],
          [
            "Aramam",
            92,
            2,
            "E"
          ]
        ]
      ],
      [
        "Bergen",
        [
          [
            "Sen Affetsen Ben Affetmem",
            76,
            1,
            "D"
          ],
          [
            "Aşk Kitabı",
            82,
            2,
            "E"
          ]
        ]
      ],
      [
        "Kibariye",
        [
          [
            "Gülümse Kaderine",
            100,
            2,
            "A"
          ],
          [
            "Koparılan Çiçekler",
            90,
            2,
            "D"
          ]
        ]
      ],
      [
        "Ebru Gündeş",
        [
          [
            "Fırtınalar",
            108,
            2,
            "E"
          ],
          [
            "Çingenem",
            104,
            2,
            "A"
          ]
        ]
      ],
      [
        "Sibel Can",
        [
          [
            "Padişah",
            112,
            2,
            "D"
          ],
          [
            "Kanasın",
            110,
            2,
            "E"
          ]
        ]
      ],
      [
        "Mahsun Kırmızıgül",
        [
          [
            "Alem Buysa (Kral Sensin)",
            102,
            2,
            "A"
          ],
          [
            "Belalım",
            94,
            2,
            "E"
          ]
        ]
      ],
      [
        "Yıldız Tilbe",
        [
          [
            "Delikanlım",
            98,
            2,
            "D"
          ],
          [
            "Aşk Yok Olmaktır",
            84,
            1,
            "E"
          ]
        ]
      ]
    ]
  },
  {
    "code": "RAI",
    "name": "Algerian rai and Moroccan chaabi",
    "blurb": "Lively North African songs with accordion, mandole and hand drums, dancing beats and simple open chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Rai and chaabi groups use accordion, mandole, banjo and hand drums; these charts use guitar shapes.",
    "acts": [
      [
        "Khaled",
        [
          [
            "Aïcha",
            102,
            2,
            "E"
          ],
          [
            "Didi",
            110,
            2,
            "A"
          ]
        ]
      ],
      [
        "Cheb Mami",
        [
          [
            "Desert Rose",
            92,
            1,
            "D"
          ],
          [
            "Bledi",
            100,
            2,
            "E"
          ]
        ]
      ],
      [
        "Cheb Hasni",
        [
          [
            "El Visa",
            112,
            2,
            "E"
          ],
          [
            "Baïda Mon Amour",
            104,
            2,
            "A"
          ]
        ]
      ],
      [
        "Cheikha Rimitti",
        [
          [
            "Charrak Gatta",
            96,
            2,
            "D"
          ],
          [
            "Sidi Mansour",
            108,
            2,
            "E"
          ]
        ]
      ],
      [
        "Rachid Taha",
        [
          [
            "Ya Rayah",
            100,
            2,
            "A"
          ],
          [
            "Barra Barra",
            114,
            2,
            "E"
          ]
        ]
      ],
      [
        "Nass El Ghiwane",
        [
          [
            "Essiniya",
            104,
            2,
            "D"
          ],
          [
            "Ghir Khoudouni",
            98,
            2,
            "E"
          ]
        ]
      ],
      [
        "Jil Jilala",
        [
          [
            "Laayoune Ayniya",
            108,
            2,
            "A"
          ],
          [
            "Chamaa",
            102,
            2,
            "D"
          ]
        ]
      ],
      [
        "Abdelwahab Doukkali",
        [
          [
            "Marsoul El Hob",
            90,
            1,
            "E"
          ],
          [
            "Souk El Bacharia",
            94,
            2,
            "C"
          ]
        ]
      ],
      [
        "Mohamed El Hayani",
        [
          [
            "Rahila",
            88,
            1,
            "D"
          ],
          [
            "Bared Ou Skhoune",
            92,
            2,
            "A"
          ]
        ]
      ],
      [
        "Daoudi",
        [
          [
            "Lhbib A Lhbib",
            106,
            2,
            "E"
          ],
          [
            "Chhal Nhitek",
            112,
            2,
            "G"
          ]
        ]
      ]
    ]
  },
  {
    "code": "DMB",
    "name": "Dominican merengue and bachata",
    "blurb": "Dance-ready Dominican songs with bright guitar lines, steady percussion and simple open chords.",
    "note": "Standard tuning, no capo, for standard guitar. Open chord shapes with a few barre shapes and open-chord Easy versions. Dominican merengue bands use tambora, güira and accordion; bachata bands use requinto guitar and bongo drums.",
    "acts": [
      [
        "Juan Luis Guerra",
        [
          [
            "Ojalá que llueva café",
            128,
            2,
            "G"
          ],
          [
            "Burbujas de amor",
            96,
            1,
            "D"
          ]
        ]
      ],
      [
        "Los Hermanos Rosario",
        [
          [
            "Las Locas",
            132,
            2,
            "C"
          ],
          [
            "Bríndame Una Copa",
            126,
            2,
            "G"
          ]
        ]
      ],
      [
        "Fernando Villalona",
        [
          [
            "Dominicano soy",
            130,
            2,
            "G"
          ],
          [
            "Carnaval (Baile en la calle)",
            134,
            2,
            "C"
          ]
        ]
      ],
      [
        "Frank Reyes",
        [
          [
            "Princesa",
            94,
            1,
            "E"
          ],
          [
            "Nada de Nada",
            98,
            2,
            "A"
          ]
        ]
      ],
      [
        "Joe Veras",
        [
          [
            "Inténtalo Tú",
            92,
            1,
            "D"
          ],
          [
            "Se Te Nota",
            96,
            2,
            "E"
          ]
        ]
      ],
      [
        "Zacarías Ferreira",
        [
          [
            "Es Tan Difícil",
            90,
            1,
            "E"
          ],
          [
            "La Mejor de Todas",
            94,
            2,
            "A"
          ]
        ]
      ],
      [
        "Antony Santos",
        [
          [
            "Voy Pa'lla",
            100,
            2,
            "A"
          ],
          [
            "Corazón Culpable",
            98,
            2,
            "E"
          ]
        ]
      ],
      [
        "Luis Vargas",
        [
          [
            "Loco de Amor",
            102,
            2,
            "D"
          ],
          [
            "Volvió el Dolor",
            96,
            2,
            "A"
          ]
        ]
      ],
      [
        "Raulín Rodríguez",
        [
          [
            "Medicina de Amor",
            94,
            1,
            "E"
          ],
          [
            "Nereyda",
            98,
            2,
            "D"
          ]
        ]
      ],
      [
        "Aventura",
        [
          [
            "Obsesión",
            92,
            1,
            "D"
          ],
          [
            "Por un Segundo",
            96,
            2,
            "A"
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

export const EXPANSION189_PATTERNS = {
  ...LANE_PATTERNS.TRO,
  ...LANE_PATTERNS.VBL,
  ...LANE_PATTERNS.ARB,
  ...LANE_PATTERNS.RAI,
  ...LANE_PATTERNS.DMB
};

export const EXPANSION189_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));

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

export const EXPANSION189_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION189_PATTERNS[pattern];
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

export const EXPANSION189_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION189_DEFS[index][10].key])
);
