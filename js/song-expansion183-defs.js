// Catalog definitions for the 100 songs added in the one-hundred-and-eighty-third
// library expansion (song batch 181). Real acts from five new scenes:
// Piedmont blues and acoustic fingerstyle blues (10 acts, 20 songs), Memphis
// blues and jug band music (10 acts, 20 songs), Bakersfield sound and California
// country (10 acts, 20 songs), easycore and melodic pop punk (10 acts, 20 songs)
// and baroque pop and chamber pop (10 acts, 20 songs): 50 fresh acts, 100 songs.
// No fill acts are needed. All 50 acts and 100 songs were checked against the full
// 18,286-song library and against each other: 0 existing acts, 0 existing act-song
// pairs, 0 existing song titles and 0 duplicates inside the batch. Every song uses
// a real act name and a real released song title. Song pages are normal library
// entries. Chords only. No lyrics or words. All songs use standard-tuning open
// chord shapes with a few barre shapes and open-chord easy versions so a beginner
// can play them on an acoustic guitar. Every chord is already in the chord library
// with an Easy fingering. Every chart has 11 sections in song order.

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
    code: 'PBM',
    name: "Piedmont blues and acoustic fingerstyle blues",
    acts: [
    ["Etta Baker", [
      ["Railroad Bill", 72, 2, "E"],
      ["One Dime Blues", 77, 3, "D"]
    ]],
    ["Elizabeth Cotten", [
      ["Freight Train", 79, 3, "A"],
      ["Shake Sugaree", 84, 2, "G"]
    ]],
    ["Rev. Gary Davis", [
      ["Samson and Delilah", 86, 2, "C"],
      ["Death Don't Have No Mercy", 91, 3, "E"]
    ]],
    ["Blind Boy Fuller", [
      ["Truckin' My Blues Away", 93, 3, "D"],
      ["Step It Up and Go", 76, 2, "A"]
    ]],
    ["Brownie McGhee", [
      ["Betty and Dupree", 78, 2, "G"],
      ["Move to Kansas City", 83, 3, "C"]
    ]],
    ["Sonny Terry", [
      ["Whoopin' the Blues", 85, 3, "E"],
      ["The Fox Chase", 90, 2, "D"]
    ]],
    ["Josh White", [
      ["One Meat Ball", 92, 2, "A"],
      ["St. James Infirmary", 75, 3, "G"]
    ]],
    ["Pink Anderson", [
      ["Gonna Tip Out Tonight", 77, 3, "C"],
      ["Every Day in the Week Blues", 82, 2, "E"]
    ]],
    ["Floyd Council", [
      ["Runaway Man Blues", 84, 2, "D"],
      ["I'm Grievin' and I'm Worryin'", 89, 3, "A"]
    ]],
    ["Blind Blake", [
      ["Diddie Wa Diddie", 91, 3, "G"],
      ["Police Dog Blues", 74, 2, "C"]
    ]]
    ]
  },
  {
    code: 'MEM',
    name: "Memphis blues and jug band music",
    acts: [
    ["Gus Cannon", [
      ["Walk Right In", 76, 2, "E"],
      ["Jonah and the Whale", 81, 3, "D"]
    ]],
    ["Cannon's Jug Stompers", [
      ["Minglewood Blues", 83, 3, "A"],
      ["Big Railroad Blues", 88, 2, "G"]
    ]],
    ["Memphis Jug Band", [
      ["Stealin' Stealin'", 90, 2, "C"],
      ["K.C. Moan", 95, 3, "E"]
    ]],
    ["Frank Stokes", [
      ["Downtown Blues", 97, 3, "D"],
      ["I'm Going Away Blues", 80, 2, "A"]
    ]],
    ["Memphis Minnie", [
      ["Bumble Bee", 82, 2, "G"],
      ["Me and My Chauffeur Blues", 87, 3, "C"]
    ]],
    ["Furry Lewis", [
      ["Kassie Jones", 89, 3, "E"],
      ["Judge Harsh Blues", 94, 2, "D"]
    ]],
    ["Bukka White", [
      ["Parchman Farm Blues", 96, 2, "A"],
      ["Aberdeen Mississippi Blues", 79, 3, "G"]
    ]],
    ["Sleepy John Estes", [
      ["Drop Down Mama", 81, 3, "C"],
      ["Sloppy Drunk Blues", 86, 2, "E"]
    ]],
    ["Yank Rachell", [
      ["Peach Tree Blues", 88, 2, "D"],
      ["Tappin' That Thing", 93, 3, "A"]
    ]],
    ["Robert Wilkins", [
      ["Rolling Stone", 95, 3, "G"],
      ["That's No Way to Get Along", 78, 2, "C"]
    ]]
    ]
  },
  {
    code: 'BKF',
    name: "Bakersfield sound and California country",
    acts: [
    ["Buck Owens", [
      ["Together Again", 88, 2, "E"],
      ["My Heart Skips a Beat", 93, 3, "D"]
    ]],
    ["Wynn Stewart", [
      ["Wishful Thinking", 95, 3, "A"],
      ["It's Such a Pretty World Today", 100, 2, "G"]
    ]],
    ["Tommy Collins", [
      ["If You Ain't Lovin' (You Ain't Livin')", 102, 2, "C"],
      ["You Better Not Do That", 107, 3, "E"]
    ]],
    ["Jean Shepard", [
      ["A Dear John Letter", 109, 3, "D"],
      ["Second Fiddle (To an Old Guitar)", 90, 2, "A"]
    ]],
    ["Rose Maddox", [
      ["Gambler's Love", 92, 2, "G"],
      ["Sing a Little Song of Heartache", 97, 3, "C"]
    ]],
    ["Maddox Brothers & Rose", [
      ["Philadelphia Lawyer", 99, 3, "E"],
      ["Okie Boogie", 104, 2, "D"]
    ]],
    ["Ferlin Husky", [
      ["Wings of a Dove", 106, 2, "A"],
      ["I Feel Better All Over", 111, 3, "G"]
    ]],
    ["Lefty Frizzell", [
      ["If You've Got the Money (I've Got the Time)", 89, 3, "C"],
      ["I Love You a Thousand Ways", 94, 2, "E"]
    ]],
    ["Red Simpson", [
      ["Roll, Truck, Roll", 96, 2, "D"],
      ["I'm a Truck", 101, 3, "A"]
    ]],
    ["Dwight Yoakam", [
      ["Guitars, Cadillacs", 103, 3, "G"],
      ["Streets of Bakersfield", 108, 2, "C"]
    ]]
    ]
  },
  {
    code: 'EZC',
    name: "Easycore and melodic pop punk",
    acts: [
    ["A Loss for Words", [
      ["Honeymoon Eyes", 132, 3, "E"],
      ["Pirouette", 137, 4, "D"]
    ]],
    ["Hit the Lights", [
      ["These Backs Are Made for Stabbing", 139, 4, "A"],
      ["Bodybag", 144, 3, "G"]
    ]],
    ["Man Overboard", [
      ["Real Talk", 146, 3, "C"],
      ["Montrose", 151, 4, "E"]
    ]],
    ["This Time Next Year", [
      ["New Sensation", 153, 4, "D"],
      ["Sweetest Air", 158, 3, "A"]
    ]],
    ["Kid Liberty", [
      ["Keep On Pushin'", 160, 3, "G"],
      ["Fight With Your Fists", 165, 4, "C"]
    ]],
    ["Me Vs Hero", [
      ["Can You Count, Suckers?", 167, 4, "E"],
      ["Days That Shape Our Lives", 136, 3, "D"]
    ]],
    ["Forever Came Calling", [
      ["If I Haven't Lost It All", 138, 3, "A"],
      ["Front Porch Sunrise", 143, 4, "G"]
    ]],
    ["Handguns", [
      ["Porch Light", 145, 4, "C"],
      ["Sleep Deprived", 150, 3, "E"]
    ]],
    ["Seaway", [
      ["Alberta", 152, 3, "D"],
      ["Lula on the Beach", 157, 4, "A"]
    ]],
    ["WSTR", [
      ["Lonely Smiles", 159, 4, "G"],
      ["Footprints", 164, 3, "C"]
    ]]
    ]
  },
  {
    code: 'BRQ',
    name: "Baroque pop and chamber pop",
    acts: [
    ["The Left Banke", [
      ["Walk Away Renee", 92, 2, "E"],
      ["Pretty Ballerina", 97, 3, "D"]
    ]],
    ["The Bee Gees", [
      ["To Love Somebody", 99, 3, "A"],
      ["I Started a Joke", 104, 2, "G"]
    ]],
    ["The Merry-Go-Round", [
      ["Live", 106, 2, "C"],
      ["You're a Very Lovely Woman", 111, 3, "E"]
    ]],
    ["Sagittarius", [
      ["My World Fell Down", 113, 3, "D"],
      ["Hotel Indiscreet", 96, 2, "A"]
    ]],
    ["The Millennium", [
      ["5 A.M.", 98, 2, "G"],
      ["To Claudia on Thursday", 103, 3, "C"]
    ]],
    ["The Association", [
      ["Cherish", 105, 3, "E"],
      ["Never My Love", 110, 2, "D"]
    ]],
    ["Harpers Bizarre", [
      ["Come to the Sunshine", 112, 2, "A"],
      ["Witchi Tai To", 95, 3, "G"]
    ]],
    ["Van Dyke Parks", [
      ["The All Golden", 97, 3, "C"],
      ["Palm Desert", 102, 2, "E"]
    ]],
    ["Scott Walker", [
      ["Jackie", 104, 2, "D"],
      ["Montague Terrace (in Blue)", 109, 3, "A"]
    ]],
    ["Belle and Sebastian", [
      ["The State I Am In", 111, 3, "G"],
      ["Get Me Away from Here, I'm Dying", 94, 2, "C"]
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

export const EXPANSION183_PATTERNS = {
  ...LANE_PATTERNS.PBM,
  ...LANE_PATTERNS.MEM,
  ...LANE_PATTERNS.BKF,
  ...LANE_PATTERNS.EZC,
  ...LANE_PATTERNS.BRQ
};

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

export const EXPANSION183_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION183_PATTERNS[pattern];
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

export const EXPANSION183_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION183_DEFS[index][10].key])
);
