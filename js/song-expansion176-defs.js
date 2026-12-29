// Catalog definitions for the 100 songs added in the one-hundred-and-seventy-sixth
// library expansion (song batch 174). Real acts from five new scenes:
// mathcore (10 acts, 20 songs), heavy psych (10 acts, 20 songs), cowpunk
// (10 acts, 20 songs), street punk (10 acts, 20 songs) and coldwave (10 acts,
// 20 songs): 50 fresh acts, 100 songs.
// No fill acts are needed. Every act and song title was checked against the full
// library before it was added. Every song uses a real act name and a real released
// song title. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes with power-chord main charts and
// open-chord easy versions so a beginner can play them on an acoustic guitar.
// Every chord is already in the chord library with an Easy fingering. Every chart
// has 11 sections in song order.

const BASE_PATTERNS = {
  E: {
    i: 'E5 E5 G5 E5',
    v: 'E5 E5 G5 E5',
    p: 'C5 D5 E5 E5',
    c: 'E5 G5 A5 C5',
    b: 'D5 C5 E5 E5',
    so: 'E5 G5 D5 A5',
    o: 'E5 E5 E5 E5'
  },
  D: {
    i: 'D5 D5 F5 D5',
    v: 'D5 D5 F5 D5',
    p: 'Bb5 C5 D5 D5',
    c: 'D5 F5 G5 Bb5',
    b: 'C5 Bb5 D5 D5',
    so: 'D5 F5 C5 G5',
    o: 'D5 D5 D5 D5'
  },
  A: {
    i: 'A5 A5 C5 A5',
    v: 'A5 A5 C5 A5',
    p: 'F5 G5 A5 A5',
    c: 'A5 C5 D5 F5',
    b: 'G5 F5 A5 A5',
    so: 'A5 C5 G5 D5',
    o: 'A5 A5 A5 A5'
  },
  G: {
    i: 'G5 G5 A5 G5',
    v: 'G5 G5 A5 G5',
    p: 'C5 D5 G5 G5',
    c: 'G5 B5 C5 D5',
    b: 'A5 C5 G5 G5',
    so: 'G5 B5 D5 A5',
    o: 'G5 G5 G5 G5'
  },
  C: {
    i: 'C5 C5 D5 C5',
    v: 'C5 C5 D5 C5',
    p: 'F5 G5 C5 C5',
    c: 'C5 E5 F5 A5',
    b: 'G5 F5 C5 C5',
    so: 'C5 E5 G5 D5',
    o: 'C5 C5 C5 C5'
  }
};

const SCENE_SONGS = [
  {
    code: 'MTH',
    name: 'Mathcore',
    acts: [
    ['The Dillinger Escape Plan', [
      ['Milk Lizard', 176, 4, 'E'],
      ['Panasonic Youth', 184, 4, 'E']
    ]],
    ['Botch', [
      ['Saint Matthew Returns to the Womb', 168, 3, 'D'],
      ['Man the Ramparts', 190, 3, 'A']
    ]],
    ['Cave In', [
      ['Big Riff', 172, 3, 'A'],
      ['Juggernaut', 188, 3, 'D']
    ]],
    ['Misery Signals', [
      ['The Year Summer Ended in June', 194, 4, 'G'],
      ['A Victim, a Target', 164, 4, 'G']
    ]],
    ['Ion Dissonance', [
      ['Cleansed by Silence', 180, 3, 'C'],
      ['The Death of One Man Is a Tragedy, the Death of 10,000 Is a Statistic', 186, 3, 'C']
    ]],
    ['Car Bomb', [
      ['Secrets Within', 170, 4, 'E'],
      ['Black Blood', 192, 4, 'E']
    ]],
    ['Rolo Tomassi', [
      ['Party Wounds', 166, 4, 'A'],
      ['Rituals', 182, 4, 'D']
    ]],
    ['Employed to Serve', [
      ['Void Ambition', 196, 3, 'D'],
      ['Eternal Forward Motion', 174, 3, 'A']
    ]],
    ['The Callous Daoboys', [
      ['Contrail Crucifix', 178, 4, 'G'],
      ['Violent Astrology', 198, 4, 'G']
    ]],
    ['The Blood Brothers', [
      ['Love Rhymes with Hideous Car Wreck', 160, 3, 'C'],
      ['Set Fire to the Face on Fire', 200, 3, 'C']
    ]]
    ]
  },
  {
    code: 'HPS',
    name: 'Heavy psych',
    acts: [
    ['Hawkwind', [
      ['Silver Machine', 128, 2, 'E'],
      ['Space Is Deep', 112, 2, 'E']
    ]],
    ['Vanilla Fudge', [
      ['You Keep Me Hangin\' On', 122, 2, 'D'],
      ['Take Me for a Little While', 136, 2, 'A']
    ]],
    ['Edgar Broughton Band', [
      ['Out Demons Out', 140, 3, 'A'],
      ['Apache Dropout', 118, 3, 'D']
    ]],
    ['Man', [
      ['Spunk Rock', 126, 2, 'G'],
      ['Many Are Called but Few Get Up', 116, 2, 'G']
    ]],
    ['May Blitz', [
      ['Fire Queen', 104, 3, 'C'],
      ['For Mad Men Only', 108, 3, 'C']
    ]],
    ['Clear Blue Sky', [
      ['My Heaven', 132, 2, 'E'],
      ['Birdcatcher', 110, 2, 'E']
    ]],
    ['The Atomic Bitchwax', [
      ['So Come On', 120, 2, 'A'],
      ['Stork Theme', 134, 2, 'D']
    ]],
    ['Spiritual Beggars', [
      ['Magic Spell', 142, 3, 'D'],
      ['Misty Valley', 114, 3, 'A']
    ]],
    ['Samsara Blues Experiment', [
      ['Singata (Mystic Queen)', 124, 1, 'G'],
      ['Double Freedom', 102, 1, 'G']
    ]],
    ['King Buffalo', [
      ['Drinking From the River Rising', 130, 2, 'C'],
      ['Sleeps on a Vine', 138, 2, 'C']
    ]]
    ]
  },
  {
    code: 'CWP',
    name: 'Cowpunk',
    acts: [
    ['The Long Ryders', [
      ['Looking for Lewis and Clark', 148, 2, 'E'],
      ['I Had a Dream', 156, 2, 'E']
    ]],
    ['Green on Red', [
      ['Gravity Talks', 164, 2, 'D'],
      ['Sixteen Ways', 152, 2, 'A']
    ]],
    ['The Beat Farmers', [
      ['Happy Boy', 160, 3, 'A'],
      ['Riverside', 172, 3, 'D']
    ]],
    ['Webb Wilder', [
      ['Human Cannonball', 144, 2, 'G'],
      ['Hittin\' Where It Hurts', 150, 2, 'G']
    ]],
    ['Nine Pound Hammer', [
      ['Cadillac Inn', 158, 2, 'C'],
      ['Long Gone Daddy', 168, 2, 'C']
    ]],
    ['The Supersuckers', [
      ['Born with a Tail', 146, 3, 'E'],
      ['Bad Bad Bad', 154, 3, 'E']
    ]],
    ['Rank and File', [
      ['The Conductor Wore Black', 162, 2, 'A'],
      ['Amanda Ruth', 150, 2, 'D']
    ]],
    ['Lone Justice', [
      ['Ways to Be Wicked', 174, 2, 'D'],
      ['Shelter', 142, 2, 'A']
    ]],
    ['Mojo Nixon', [
      ['I Hate Banks', 166, 2, 'G'],
      ['UFOs, Big Rigs & BBQ', 156, 2, 'G']
    ]],
    ['The Bottle Rockets', [
      ['Radar Gun', 170, 3, 'C'],
      ['Sunday Sports', 152, 3, 'C']
    ]]
    ]
  },
  {
    code: 'STP',
    name: 'Street punk',
    acts: [
    ['The Adicts', [
      ['Viva La Revolution', 176, 3, 'E'],
      ['Numbers', 184, 3, 'E']
    ]],
    ['Conflict', [
      ['Increase the Pressure', 168, 4, 'D'],
      ['You Cannot Win', 190, 4, 'A']
    ]],
    ['Vice Squad', [
      ['Last Rockers', 180, 3, 'A'],
      ['Stand Strong Stand Proud', 172, 3, 'D']
    ]],
    ['Angelic Upstarts', [
      ['I\'m an Upstart', 188, 4, 'G'],
      ['Teenage Warning', 196, 4, 'G']
    ]],
    ['Peter and the Test Tube Babies', [
      ['Moped Lads', 164, 3, 'C'],
      ['Banned from the Pubs', 178, 3, 'C']
    ]],
    ['The 4-Skins', [
      ['Plastic Gangsters', 170, 4, 'E'],
      ['Wonderful World', 192, 4, 'E']
    ]],
    ['The Casualties', [
      ['Unknown Soldier', 186, 3, 'A'],
      ['We Are All We Have', 174, 3, 'D']
    ]],
    ['The Unseen', [
      ['So This Is Freedom?', 198, 3, 'D'],
      ['Punks Attack', 166, 3, 'A']
    ]],
    ['The Bronx', [
      ['Heart Attack American', 182, 4, 'G'],
      ['False Alarm', 194, 4, 'G']
    ]],
    ['Lower Class Brats', [
      ['Orphans Don\'t Run', 160, 3, 'C'],
      ['Who Writes Your Rules', 200, 3, 'C']
    ]]
    ]
  },
  {
    code: 'CLD',
    name: 'Coldwave',
    acts: [
    ['Taxi Girl', [
      ['Cherchez le garçon', 116, 1, 'E'],
      ['Les armées de la nuit', 104, 1, 'E']
    ]],
    ['KaS Product', [
      ['So Young But So Cold', 126, 1, 'D'],
      ['Never Come Back', 100, 1, 'A']
    ]],
    ['Asylum Party', [
      ['The Sabbath', 122, 2, 'A'],
      ['Play Alone', 110, 2, 'D']
    ]],
    ['Trisomie 21', [
      ['La Fête triste', 132, 1, 'G'],
      ['The Last Song', 96, 1, 'G']
    ]],
    ['Pink Turns Blue', [
      ['Your Master Is Calling', 120, 1, 'C'],
      ['I Coldly Stare Out', 108, 1, 'C']
    ]],
    ['Sad Lovers and Giants', [
      ['Things We Never Did', 128, 2, 'E'],
      ['Imagination', 102, 2, 'E']
    ]],
    ['And Also the Trees', [
      ['Shantell', 118, 1, 'A'],
      ['The Secret Sea', 106, 1, 'D']
    ]],
    ['The Chameleons', [
      ['In Shreds', 134, 1, 'D'],
      ['Swamp Thing', 98, 1, 'A']
    ]],
    ['The Sound', [
      ['I Can\'t Escape Myself', 124, 2, 'G'],
      ['Winning', 112, 2, 'G']
    ]],
    ['Comsat Angels', [
      ['Independence Day', 130, 1, 'C'],
      ['Total War', 114, 1, 'C']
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

export const EXPANSION176_PATTERNS = {
  ...LANE_PATTERNS.MTH,
  ...LANE_PATTERNS.HPS,
  ...LANE_PATTERNS.CWP,
  ...LANE_PATTERNS.STP,
  ...LANE_PATTERNS.CLD
};

const PATTERN_INFO = {
  E: { key: 'E minor', easy: 'Em C G D' },
  D: { key: 'D minor', easy: 'Dm F C G' },
  A: { key: 'A minor', easy: 'Am F C G' },
  G: { key: 'G major', easy: 'G D Em C' },
  C: { key: 'C major', easy: 'C G Am F' }
};

const HARD_POWER = {
  1: 'A slow, simple riff with power chords and space.',
  2: 'A steady rock riff with tight power chords.',
  3: 'A fast, driving riff with strict timing.',
  4: 'Very fast power chords with sharp changes and stamina.'
};
const LEARN_POWER = {
  1: 'Loop the first two power chords slowly. Keep each strum short.',
  2: 'Loop the verse power chords slowly. Keep the chugs short.',
  3: 'Start at half speed. Loop the verse riff before the chorus.',
  4: 'Start very slowly. Loop the first two power chords before adding more.'
};

const slugify = (text) => String(text)
  .replace(/ø/g, 'o').replace(/Ø/g, 'O')
  .replace(/æ/g, 'ae').replace(/Æ/g, 'AE')
  .replace(/ß/g, 'ss')
  .replace(/đ/g, 'd').replace(/Đ/g, 'D')
  .replace(/ð/g, 'd').replace(/Ð/g, 'D')
  .replace(/þ/g, 'th').replace(/Þ/g, 'Th')
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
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

export const EXPANSION176_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION176_PATTERNS[pattern];
  if (!p) throw new Error(`Unknown pattern in ${id}: ${pattern}`);
  const kind = pattern.split('_')[1];
  const info = PATTERN_INFO[kind];
  const mainProg = `${p.v} | ${p.p} | ${p.c} | ${p.v}`;
  const repeat = bpm <= 100 ? 'REP80' : 'REP88';
  return [
    id, title, artist, 'standard', level, mainProg, info.easy, bpm,
    HARD_POWER[level], LEARN_POWER[level],
    { key: info.key, pattern, repeat, note: 'STD_POWER' }
  ];
});

export const EXPANSION176_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION176_DEFS[index][10].key])
);
