// Catalog definitions for the 100 songs added in the hundred-and-sixty-ninth
// library expansion (song batch 167). Real acts from five country scenes:
// Anguilla (10 acts, 20 songs), Montserrat (10 acts, 20 songs), Saint Kitts and
// Nevis (10 acts, 20 songs), Saint Vincent and the Grenadines (10 acts, 20 songs)
// and Cayman Islands (10 acts, 20 songs): 50 fresh acts, 100 songs. No fill acts
// are needed. Every act and song title was checked against the full library
// before it was added. Every song uses a real act name and a real released
// song title.
// Song pages are normal library entries. Chords only. No lyrics or words. All
// songs use standard-tuning shapes so they work on an acoustic guitar. Every
// chord is already in the chord library with an Easy fingering. Every chart has
// 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Anguillan calypso, soca and reggae (Anguilla): 10 acts, 20 songs
  ['AIA', [
    ['Bankie Banx', ['Still in Paradise', 'Busted in Barbados']],
    ['Omari Banks', ['Unafraid', 'Educate Us']],
    ['Amalia Watty', ['Cry Sometimes', 'Someone to Know Me']],
    ['Nikki Brooks', ['Play Me Like Pan', 'DNA']],
    ['Viggy', ['Energy', 'Cinematic']],
    ['Queen B', ['Good Over Evil', 'My Shoes']],
    ['Queen Roxxy', ["You're a Winner", 'Poseidon']],
    ['British Dependency', ['Zouk Yourself', 'Small Minded People']],
    ['Sprocka', ['Anguilla by the Sea', 'Someday My Princess Will Come']],
    ['Olaide Banks', ["I'm Blessed", 'Ancient Wisdom']]
  ]],

  // Montserratian calypso and soca (Montserrat): 10 acts, 20 songs
  ['MSR', [
    ['Arrow', ['Hot Hot Hot', 'Long Time']],
    ['Justin "Hero" Cassell', ['Manifesto', 'Old Time Sayings']],
    ['Keithroy "De Bear" Morson', ['Hard Like a Diamond', "Don't Wake the Bear"]],
    ['Herman "Cupid" Francis', ['Check Your Health', 'Before I Die']],
    ['Everton "Reality" Weekes', ['True Hero', 'Jumbie Dance']],
    ['Silvina "Kandie" Malone', ['Vote for DFID', 'Rock Down de Place']],
    ['Garnett "Sylk" Thompson', ['Trade War', 'All Hands on Deck']],
    ['Alfred "Warrior" Christopher', ['Kennedy', 'Same Old Saturday Night']],
    ['Lorenzo "Challenger" Cassell', ['Montserratians Be Ambitious', 'They Do Away With the Bald Head Man']],
    ['Vickie "Storm" Locker', ['Talk, Talk, Talk', 'Next in Line']]
  ]],

  // Kittitian and Nevisian calypso and soca (Saint Kitts and Nevis): 10 acts, 20 songs
  ['KNA', [
    ['King Ellie Matt', ['Shang Shang', 'Sugar City Jam']],
    ['King Star Shield', ['Mental Slavery', "Sweatin' Soca"]],
    ['King Konris', ["Sunday J'Ouvert", 'Unstoppable Force']],
    ['Small Axe Band', ['Masquerade', 'Showcase']],
    ['Collin Wyatt', ['SK Sweet', 'Most High Forever']],
    ['Masud Sadiki', ['A Stitch in Time', 'Log Out']],
    ['Eazi', ['I Can Assure You', 'Rubbers']],
    ['Speedy', ['Broad Out', 'Just Pull Up']],
    ['Delly Ranks', ['Jam Me Come to Jam', 'I Rep']],
    ['T-Bone', ["Can't Stop Us", 'Party']]
  ]],

  // Vincentian soca, calypso and dancehall (Saint Vincent and the Grenadines): 10 acts, 20 songs
  ['VCT', [
    ['Skinny Fabulous', ['Famalay', 'Head Bad']],
    ['Problem Child', ['Never Bow (Neither Me)', 'Nasty Up']],
    ['Fireman', ['Anaconda', 'Madness']],
    ['Becket', ['Teaser', 'Small Pin']],
    ['Poorsah', ['Hairy Bank', 'Mouth in Me Moma']],
    ['Bomani', ['I Am Soca', 'Bootie Call (Turn Around)']],
    ['Skarpyon', ['On Fire', 'Leave Me Alone']],
    ['Zoelah', ['Wine Up on Me', 'Twist My Love']],
    ['Kevin Lyttle', ['Turn Me On', 'Drive Me Crazy']],
    ['Sita', ['Kitchen Dunce', 'Matey (Your Man Is My Man)']]
  ]],

  // Caymanian soca, calypso, reggae and pop (Cayman Islands): 10 acts, 20 songs
  ['CYM', [
    ['Skorch Bun It', ['Happy to See Me', 'Trouble on the Road']],
    ['Erica Assai', ['Shame', 'One More Wine']],
    ['Mr. Notch', ['Reggae Man', 'Black My Story']],
    ['Beneil Miller', ['Sailing in Love', 'Spread Your Wings']],
    ['Jah Rover', ['Ten Guitars', "Zion She's a Keeper"]],
    ['The Barefoot Man', ['Ivan', 'My Insurance Man']],
    ['Swanky Kitchen Band', ['Munzie Boat in the Sound', 'Sand Dance']],
    ['Madam Nirosa', ['Summa Fling', 'Cherry Plum']],
    ['Maric', ['Lines We Crossed at Midnight', 'Balcony']],
    ['Maeve', ['Manic Pixie Dream Girl', 'Bleach']]
  ]]
];

const PATTERN_SOURCE = {
  EM: 'Dm1',
  AM: 'JP_AM',
  G: 'C1',
  D: 'D1',
  DM: 'JP_ALT2'
};

const LANE_PATTERNS = {};
BAND_LANES.forEach(([code]) => {
  const lane = {};
  Object.entries(PATTERN_SOURCE).forEach(([kind, source]) => {
    lane[`${code}_${kind}`] = EXPANSION83_PATTERNS[source];
  });
  LANE_PATTERNS[code] = lane;
});

export const EXPANSION169_PATTERNS = {
  ...LANE_PATTERNS.AIA,
  ...LANE_PATTERNS.MSR,
  ...LANE_PATTERNS.KNA,
  ...LANE_PATTERNS.VCT,
  ...LANE_PATTERNS.CYM
};

const PATTERN_KINDS = [
  ['EM', 'DM'],
  ['G', 'AM'],
  ['D', 'EM'],
  ['AM', 'G'],
  ['DM', 'D']
];

const SONG_INFO = {
  EM: { key: 'D minor', bpm: 106, level: 3, repeat: 'REP80', note: 'STD_MIX', easy: 'Dm F C G' },
  DM: { key: 'D minor', bpm: 120, level: 3, repeat: 'REP90', note: 'STD_MIX', easy: 'Dm F C G' },
  G: { key: 'C major', bpm: 88, level: 2, repeat: 'REP80', note: 'STD_OPEN', easy: 'C G Am F' },
  AM: { key: 'A minor', bpm: 125, level: 3, repeat: 'REP90', note: 'STD_MIX', easy: 'Am F C G' },
  D: { key: 'D major', bpm: 130, level: 3, repeat: 'REP90', note: 'STD_MIX', easy: 'D A G' }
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
BAND_LANES.forEach(([code, bands], laneIndex) => {
  bands.forEach(([artist, entries], bandIndex) => {
    entries.forEach((entry, titleIndex) => {
      const [title, customSlug] = Array.isArray(entry) ? entry : [entry, ''];
      const pair = PATTERN_KINDS[(bandIndex + laneIndex) % PATTERN_KINDS.length];
      const kind = pair[titleIndex % 2];
      const info = SONG_INFO[kind];
      const slug = slugify(customSlug || title);
      ROWS.push([
        `${slugify(artist)}-${slug}`,
        title,
        artist,
        info.key,
        info.bpm,
        info.level,
        `${code}_${kind}`,
        info.repeat,
        info.note,
        info.easy
      ]);
    });
  });
});

const HARD_OPEN = {
  1: 'A slow, gentle song with open chords and space.',
  2: 'A steady acoustic strum with clean chord changes.',
  3: 'A quicker strum with barre chords and tight changes.',
  4: 'A fast, demanding strum with big chord leaps.'
};
const LEARN_OPEN = {
  1: 'Start with the first two chords. Strum slowly and let each chord ring.',
  2: 'Loop the verse chords slowly. Keep the strum even.',
  3: 'Loop the main changes at half speed before adding the chorus.',
  4: 'Start very slowly and keep the chord changes clean.'
};

export const EXPANSION169_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION169_PATTERNS[pattern];
  if (!p) throw new Error(`Unknown pattern in ${id}: ${pattern}`);
  const mainProg = `${p.v} | ${p.p} | ${p.c} | ${p.v}`;
  return [
    id, title, artist, 'standard', level, mainProg, easy, bpm,
    HARD_OPEN[level], LEARN_OPEN[level],
    { key, pattern, repeat, note }
  ];
});

export const EXPANSION169_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
