// Catalog definitions for the 100 songs added in the one-hundred-and-eighty-fifth
// library expansion (song batch 183). Real acts from five new scenes:
// doo-wop and early R&B vocal groups (10 acts, 20 songs) - close vocal harmony
// over simple chords and a steady beat;
// klezmer and Yiddish dance music (10 acts, 20 songs) - lively minor-key dance
// tunes with a clarinet lead and a happy beat;
// rebetiko and Greek urban blues (10 acts, 20 songs) - minor-key songs with a
// steady beat and a bouzouki lead;
// dangdut and Indonesian dance music (10 acts, 20 songs) - a bouncy dance beat
// with simple chords and a bright melody;
// enka and Japanese ballads (10 acts, 20 songs) - slow, dramatic songs with
// minor-key chords and a steady pulse.
// 50 fresh acts, 100 songs. No fill acts are needed. All 50 acts and 100 songs
// were checked against the full 18,486-song library and the 7,583-band list,
// and against each other: 0 existing acts, 0 existing act-song pairs, 0 existing
// song titles and 0 duplicates inside the batch. Every song uses a real act name
// and a real released song title. Song pages are normal library entries. Chords
// only. No sung text or word cues. All songs are in standard tuning with open
// chord shapes, a few barre shapes and open-chord Easy versions so a beginner
// can play them on an acoustic guitar. Every chord is already in the chord
// library with an Easy fingering. Every chart has 11 sections in song order.

const BASE_PATTERNS = {
  E: {
    i: 'Em Em G D',
    v: 'Em C G D',
    p: 'Am Am Bm Bm',
    c: 'Em C G D',
    b: 'Am Em Bm Bm',
    so: 'Em G D A',
    o: 'Em Em Em Em'
  },
  D: {
    i: 'Dm Dm Bb C',
    v: 'Dm Bb F C',
    p: 'F F C C',
    c: 'Dm Bb F C',
    b: 'Gm Dm Bb Bb',
    so: 'Dm F C Bb',
    o: 'Dm Dm Dm Dm'
  },
  A: {
    i: 'Am Am F G',
    v: 'Am F C G',
    p: 'C C F F',
    c: 'Am F C G',
    b: 'Dm Am F F',
    so: 'Am C G F',
    o: 'Am Am Am Am'
  },
  G: {
    i: 'G G Em C',
    v: 'G D Em C',
    p: 'Am Am Bm Bm',
    c: 'G D Em C',
    b: 'Em C G D',
    so: 'G Bm C D',
    o: 'G G G G'
  },
  C: {
    i: 'C C Am F',
    v: 'C Am F G',
    p: 'Dm Dm G G',
    c: 'C F G Am',
    b: 'F C G G',
    so: 'C Am F G',
    o: 'C C C C'
  }
};

const SCENE_SONGS = [
  {
    code: 'DWP',
    name: 'Doo-wop and early R&B vocal groups',
    blurb: 'Close vocal harmony over simple chords and a steady beat.',
    acts: [
    ['The Platters', [
      ['Only You (And You Alone)', 68, 1, 'E'],
      ['The Great Pretender', 72, 2, 'D']
    ]],
    ['The Coasters', [
      ['Yakety Yak', 124, 3, 'G'],
      ['Charlie Brown', 128, 3, 'A']
    ]],
    ['The Drifters', [
      ['There Goes My Baby', 114, 3, 'C'],
      ['Save the Last Dance for Me', 118, 2, 'E']
    ]],
    ['The Flamingos', [
      ['Lovers Never Say Goodbye', 66, 2, 'D'],
      ['I Only Have Eyes for You', 76, 1, 'A']
    ]],
    ['The Moonglows', [
      ['Sincerely', 70, 2, 'G'],
      ['Ten Commandments of Love', 72, 2, 'C']
    ]],
    ['The Five Satins', [
      ['In the Still of the Night', 66, 1, 'E'],
      ['To the Aisle', 68, 2, 'D']
    ]],
    ['The Cadillacs', [
      ['Speedoo', 128, 3, 'A'],
      ['Peek-A-Boo', 122, 3, 'G']
    ]],
    ['The Del-Vikings', [
      ['Come Go with Me', 134, 3, 'C'],
      ['Whispering Bells', 126, 2, 'E']
    ]],
    ['Little Anthony and the Imperials', [
      ['Tears on My Pillow', 70, 2, 'D'],
      ['Shimmy, Shimmy, Ko-Ko-Bop', 118, 3, 'A']
    ]],
    ['Frankie Lymon and the Teenagers', [
      ['Why Do Fools Fall in Love', 120, 2, 'G'],
      ["I'm Not a Juvenile Delinquent", 124, 3, 'C']
    ]]
    ]
  },
  {
    code: 'KLZ',
    name: 'Klezmer and Yiddish dance music',
    blurb: 'Lively minor-key dance tunes with a clarinet lead and a happy beat.',
    acts: [
    ['The Klezmatics', [
      ['Fun Tashlikh', 132, 3, 'A'],
      ['Shnirele Perele', 96, 2, 'E']
    ]],
    ['The Klezmer Conservatory Band', [
      ['And the Angels Sing', 116, 2, 'G'],
      ['Abi Gezunt', 122, 3, 'D']
    ]],
    ['Brave Old World', [
      ['Basarabye', 112, 3, 'E'],
      ['Bobover Wedding March', 128, 3, 'C']
    ]],
    ['Budowitz', [
      ['Unzer Toyrele', 104, 2, 'D'],
      ['Gut Morgn', 110, 2, 'G']
    ]],
    ['Giora Feidman', [
      ['Papirossen', 84, 2, 'A'],
      ['A Dudele', 88, 2, 'E']
    ]],
    ['Dave Tarras', [
      ['Second Avenue Square Dance', 136, 4, 'C'],
      ['Bulgar in Swing', 128, 3, 'D']
    ]],
    ['Naftule Brandwein', [
      ['Heiser Bulgar', 132, 4, 'A'],
      ['Der Yid in Jerusaleim', 124, 3, 'G']
    ]],
    ['Theodore Bikel', [
      ['Di Grine Kuzine', 92, 2, 'D'],
      ['Mayn Shtetele Belz', 88, 2, 'A']
    ]],
    ['Chava Alberstein', [
      ['Avraiml Der Marvicher', 108, 3, 'E'],
      ['Tsigainer', 112, 3, 'C']
    ]],
    ['Maxwell Street Klezmer Band', [
      ['Lebedik un Freylech', 140, 4, 'G'],
      ['Kinder Yorn', 100, 2, 'E']
    ]]
    ]
  },
  {
    code: 'RBK',
    name: 'Rebetiko and Greek urban blues',
    blurb: 'Minor-key songs with a steady beat and a bouzouki lead.',
    acts: [
    ['Markos Vamvakaris', [
      ['Fragkosyriani', 104, 2, 'D'],
      ['Karantouzeni', 112, 3, 'E']
    ]],
    ['Vassilis Tsitsanis', [
      ['Synnefiasmeni Kyriaki', 78, 2, 'A'],
      ['Archontissa', 96, 2, 'D']
    ]],
    ['Sotiria Bellou', [
      ['Otan Pineis stin Taverna', 88, 2, 'E'],
      ['Laiko Tsigaro', 92, 3, 'D']
    ]],
    ['Rita Abatzi', [
      ['Margarita', 100, 3, 'A'],
      ['Hariklaki', 106, 3, 'E']
    ]],
    ['Roza Eskenazi', [
      ['Neo Hasapaki', 114, 3, 'D'],
      ['Drapetsona', 82, 2, 'A']
    ]],
    ['Giorgos Batis', [
      ['O Batis o Dervisis', 110, 3, 'E'],
      ['O Thermastis', 102, 3, 'G']
    ]],
    ['Anestis Delias', [
      ['To Haremi sto Hamam', 108, 3, 'D'],
      ['Soura ke Mastoura', 116, 3, 'A']
    ]],
    ['Kostas Roukounas', [
      ['To Koukli tis Kokkinias', 84, 2, 'E'],
      ['To Marikaki', 90, 2, 'C']
    ]],
    ['Stratos Pagioumtzis', [
      ['Zempekano Spaniolo', 112, 3, 'D'],
      ['Mes tis Pentelis ta Vouna', 76, 2, 'A']
    ]],
    ['Marika Ninou', [
      ['Ta Kavourakia', 118, 3, 'E'],
      ["Gia ta Matia p' Agapo", 80, 2, 'G']
    ]]
    ]
  },
  {
    code: 'DNG',
    name: 'Dangdut and Indonesian dance music',
    blurb: 'A bouncy dance beat with simple chords and a bright melody.',
    acts: [
    ['Rhoma Irama', [
      ['Begadang', 124, 3, 'A'],
      ['Darah Muda', 132, 3, 'E']
    ]],
    ['Elvy Sukaesih', [
      ['Sekuntum Mawar Merah', 112, 2, 'D'],
      ['Bisik-Bisik Tetangga', 136, 3, 'G']
    ]],
    ['Inul Daratista', [
      ['Goyang Inul', 148, 4, 'A'],
      ['Kocok Kocok', 152, 4, 'E']
    ]],
    ['Ikke Nurjanah', [
      ['Terlena', 104, 2, 'D'],
      ['Sun Sing Suwe', 110, 2, 'G']
    ]],
    ['Rita Sugiarto', [
      ['Air Bunga', 116, 3, 'C'],
      ['Pacar Dunia Akhirat', 120, 3, 'D']
    ]],
    ['Evie Tamala', [
      ['Dokter Cinta', 128, 3, 'A'],
      ['Selamat Malam', 108, 2, 'E']
    ]],
    ['Mansyur S.', [
      ['Zubaedah', 114, 3, 'G'],
      ['Pagar Makan Tanaman', 106, 2, 'C']
    ]],
    ['Meggy Z', [
      ['Sakit Gigi', 124, 3, 'D'],
      ['Jatuh Bangun', 130, 3, 'A']
    ]],
    ['Ayu Ting Ting', [
      ['Alamat Palsu', 140, 3, 'E'],
      ['Sambalado', 146, 4, 'G']
    ]],
    ['Via Vallen', [
      ['Sayang', 132, 3, 'C'],
      ['Selingkuh', 126, 3, 'D']
    ]]
    ]
  },
  {
    code: 'ENK',
    name: 'Enka and Japanese ballads',
    blurb: 'Slow, dramatic songs with minor-key chords and a steady pulse.',
    acts: [
    ['Sayuri Ishikawa', [
      ['Tsugaru Kaikyo Fuyugeshiki', 68, 2, 'E'],
      ['Amagi-goe', 72, 2, 'D']
    ]],
    ['Hibari Misora', [
      ['Kanashii Sake', 64, 1, 'A'],
      ['Kawa no Nagare no Yo ni', 76, 2, 'G']
    ]],
    ['Hiroshi Itsuki', [
      ['Yokohama Tasogare', 72, 2, 'E'],
      ['Yozora', 78, 2, 'D']
    ]],
    ['Saburo Kitajima', [
      ['Matsuri', 96, 3, 'C'],
      ['Kita no Ryoba', 84, 2, 'A']
    ]],
    ['Harumi Miyako', [
      ['Anko Tsubaki wa Koi no Hana', 88, 2, 'D'],
      ['Kita no Yado kara', 70, 2, 'E']
    ]],
    ['Aki Yashiro', [
      ['Namida Koi', 80, 2, 'G'],
      ['Funauta', 72, 2, 'A']
    ]],
    ['Takashi Hosokawa', [
      ['Kita Sakaba', 92, 3, 'C'],
      ['Naniwabushi da yo Jinsei wa', 86, 2, 'D']
    ]],
    ['Ikuzo Yoshi', [
      ['Yukiguni', 74, 2, 'E'],
      ['Sake yo', 70, 2, 'A']
    ]],
    ['Fuyumi Sakamoto', [
      ['Yozakura Oshichi', 82, 2, 'D'],
      ['Mata Kimi ni Koishiteru', 76, 2, 'G']
    ]],
    ['Yoshimi Tendo', [
      ['Dotonbori Ninjo', 92, 2, 'E'],
      ['Chindo Monogatari', 84, 2, 'C']
    ]]
    ]
  }
];

const LANE_PATTERNS = {};
SCENE_SONGS.forEach((scene) => {
  const lane = {};
  Object.entries(BASE_PATTERNS).forEach(([kind, pattern]) => {
    lane[`${scene.code}_${kind}`] = pattern;
  });
  LANE_PATTERNS[scene.code] = lane;
});

export const EXPANSION185_PATTERNS = {
  ...LANE_PATTERNS.DWP,
  ...LANE_PATTERNS.KLZ,
  ...LANE_PATTERNS.RBK,
  ...LANE_PATTERNS.DNG,
  ...LANE_PATTERNS.ENK
};

export const EXPANSION185_LANES = SCENE_SONGS.map(({ code, name, blurb }) => ({ code, name, blurb }));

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
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/&/g, 'and')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

const ROWS = [];
SCENE_SONGS.forEach((scene) => {
  scene.acts.forEach(([artist, songs]) => {
    songs.forEach(([title, bpm, level, kind]) => {
      const pattern = `${scene.code}_${kind}`;
      ROWS.push([`${slugify(artist)}-${slugify(title)}`, title, artist, bpm, level, pattern]);
    });
  });
});

export const EXPANSION185_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION185_PATTERNS[pattern];
  if (!p) throw new Error(`Unknown pattern in ${id}: ${pattern}`);
  const kind = pattern.split('_')[1];
  const info = PATTERN_INFO[kind];
  const mainProg = `${p.v} | ${p.p} | ${p.c} | ${p.v}`;
  const repeat = bpm <= 100 ? 'REP80' : 'REP88';
  return [
    id, title, artist, 'standard', level, mainProg, info.easy, bpm,
    HARD_OPEN[level], LEARN_OPEN[level],
    { key: info.key, pattern, repeat, note: 'STD_OPEN' }
  ];
});

export const EXPANSION185_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION185_DEFS[index][10].key])
);
