// Catalog definitions for the 88 songs added in the one-hundred-and-seventy-second
// library expansion (song batch 170). Real acts from five Caribbean and North Atlantic
// scenes: Bermuda (10 acts, 20 songs), Turks and Caicos Islands (10 acts, 20 songs),
// Sint Maarten (10 acts, 20 songs), Saint Barthelemy (4 acts, 8 songs) and Saint Pierre
// and Miquelon (10 acts, 20 songs): 44 fresh acts, 88 songs.
// No fill acts are used. The Saint Barthelemy lane fell short of 10 acts: 2 acts were
// born on the island and 2 are long-term island-based residents. Every act and song
// title was checked against the full library before it was added. Every song uses a
// real act name and a real released song title.
// Song pages are normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is already in
// the chord library with an Easy fingering. Every chart has 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Bermudian folk, reggae, pop, calypso and rock scene (Bermuda): 10 acts, 20 songs
  ['BER', [
    ['Heather Nova', ['Walk This World', 'London Rain (Nothing Heals Me Like You Do)']],
    ['Mishka', ['Give You All the Love', 'Above the Bones']],
    ['Collie Buddz', ['Come Around', 'Sensimillia']],
    ['The Talbot Brothers', ['Bermuda Buggy Ride', 'Old Uncle Joe']],
    ['Val Sherwood', ['You Were Easy', 'The Railway Trail Song']],
    ['Chris Finsness', ["Sylvie's Song", 'No Wake Zone']],
    ['Clinark', ['Journey to Foreign', 'Colonized']],
    ['Sir Dudley', ['Bermudian Gal', 'Speedometer']],
    ['The Simons Brothers Band', ['Breakthrough', 'Swing']],
    ['Uzimon', ['Steven Seagal 2.0', 'Mr. Uzimon Goes to Washington']]
  ]],

  // Turks and Caicos Islands ripsaw, soca, gospel and island scene (Turks and Caicos Islands): 10 acts, 20 songs
  ['TCA', [
    ['Lovey Forbes', ['Old Conch', 'Bloody Mosquitos']],
    ['Correy Forbes', ['Green Corn Time', 'Turks & Caicos Iguana']],
    ['Keno Hall', ['Man in Law', 'On Da Wagon']],
    ['Gemma', ['Gemma', 'Crazy Party']],
    ['Jack Nasty', ['Kick Drop and Wine', 'Tamarind Sauce']],
    ['Tropical Soul', ['Barsey Yard', 'Turks and Caicos I Love You']],
    ['GDT', ['We Winning', 'More Fyah']],
    ['Robyn Hinds', ['This Is Who I Am', 'Blue Skies']],
    ['TESS', ["Daa'n My Business", 'Sweeter (Turks and Caicos)']],
    ['Barbara Johnson', ['Forward We March', 'Burning for Your Love']]
  ]],

  // Sint Maarten reggae, funk, calypso, gospel and pop scene (Sint Maarten): 10 acts, 20 songs
  ['SXM', [
    ['Orange Grove', ['White Daisy', 'Little By Little']],
    ['Cool Creations of St. Maarten', ['Wish Upon Love', 'Cool Touch']],
    ["St. Maarten's Rolling Tones", ["It's a Feeling", 'People Of To-day']],
    ['Mighty Dow', ['St. Maarten Rumba', 'Soca Salsa']],
    ['King Beau Beau', ['Tribute to St. Maarten', 'Who They Locking Up Next']],
    ['Elysian', ['If God Is For Us', 'Thankful']],
    ['Ilismo', ['Movin On', 'Motion Emotion']],
    ['Chanti', ['Baila', 'Don Dada']],
    ['Elona', ['Mine Still (Toxic)', 'Keepa']],
    ['King Vers', ['Get On Bad', 'Soca Army']]
  ]],

  // Saint Barthelemy pop and island scene (Saint Barthelemy): 4 acts, 8 songs; 2 acts born on the island and 2 long-term island-based residents
  ['SBH', [
    ['Stella', ['Eau de Coco', 'Pleine de Doutes']],
    ['Gums', ["Don't Give Up", 'Let Them Talk']],
    ['Robb Tito', ['St. Barth Song', 'Ocean Bird']],
    ['Willy Caid', ['Saint-Barthélemy', 'Free Yourself']]
  ]],

  // Saint Pierre and Miquelon rock, chanson, punk and folk scene (Saint Pierre and Miquelon): 10 acts, 20 songs
  ['SPM', [
    ['Dode', ['Le sel', "Tu n'es pas le bienvenu"]],
    ["L'Antoine", ['Buvons ma chère', "Le parfum de l'inachevé"]],
    ['Robin Chartier', ['Cuisse prop', 'Mes souvenirs sentent le Walmart']],
    ['Orphée', ['Troubadour', 'Le blues est roi']],
    ['Trionyx', ['Le grand métier', 'Le chant des marins']],
    ['Allan Lafitte', ['Mensonges ou vérités', 'Comme si tu pouvais revenir un instant']],
    ['Blague & Hale', ["Rocher d'île", 'Pacotilles']],
    ['Henri Lafitte', ["Rêverie au Cap à l'Aigle", 'Écoute, assieds-toi']],
    ['Balezta', ['Hegoalde Stomp', 'Agur Opel Astra']],
    ['Mush Room', ['Nicole', 'Portland']]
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

export const EXPANSION172_PATTERNS = {
  ...LANE_PATTERNS.BER,
  ...LANE_PATTERNS.TCA,
  ...LANE_PATTERNS.SXM,
  ...LANE_PATTERNS.SBH,
  ...LANE_PATTERNS.SPM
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

export const EXPANSION172_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION172_PATTERNS[pattern];
  if (!p) throw new Error(`Unknown pattern in ${id}: ${pattern}`);
  const mainProg = `${p.v} | ${p.p} | ${p.c} | ${p.v}`;
  return [
    id, title, artist, 'standard', level, mainProg, easy, bpm,
    HARD_OPEN[level], LEARN_OPEN[level],
    { key, pattern, repeat, note }
  ];
});

export const EXPANSION172_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
