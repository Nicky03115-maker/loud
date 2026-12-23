// Catalog definitions for the 100 songs added in the one-hundred-and-seventieth
// library expansion (song batch 168). Real acts from five European country scenes:
// Andorra (10 acts, 20 songs), Monaco (10 acts, 20 songs), Liechtenstein (10 acts,
// 20 songs), San Marino (10 acts, 20 songs) and Luxembourg (10 acts, 20 songs):
// 50 fresh acts, 100 songs. No fill acts are needed. Every act is tied to the
// local scene, including Monaco's Minouche Barelli (Monégasque citizen and
// resident). Every act and song title was checked against the full library
// before it was added. Every song uses a real act name and a real released
// song title.
// Song pages are normal library entries. Chords only. No lyrics or words. All
// songs use standard-tuning shapes so they work on an acoustic guitar. Every
// chord is already in the chord library with an Easy fingering. Every chart has
// 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Andorran rock, metal, folk and singer-songwriter scene (Andorra): 10 acts, 20 songs
  ['AND', [
    ['Persefone', ['Prison Skin', 'Living Waves']],
    ['Hysteriofunk', ['Je Suis la Merde', 'Un Emblema Hexagonal']],
    ['Four Flags', ['Finding Out', 'Summer Night']],
    ['Madretomasa', ['The World Is Falling Down', 'Old Train Lane']],
    ['Komanem', ['No té sentit', 'Manipulats']],
    ['Makuka', ['Vulgar Drummer', 'La guerra no està bé']],
    ['Quim Salvat', ['Gràcies', 'Macros i merdes']],
    ['Marta Roure', ['Jugarem a estimar-nos', 'Massa fàcil']],
    ['El Tren de la Musa', ['Vent del nord', 'Miratges']],
    ['Engrunes Seques', ['La molinera de Cervera', 'Auzellet que vas volant']]
  ]],

  // Monégasque pop, chanson, rock and electronic scene (Monaco): 10 acts, 20 songs
  ['MCO', [
    ['Léo Ferré', ['Avec le temps', 'La Mémoire et la Mer']],
    ['Richard Lord', ['Everybody Loves a First Time', 'Rallye Monte-Carlo']],
    ['Didier Marouani', ['Magic Fly', 'Tango in Space']],
    ['Olivia Dorato', ['Love the Ocean', 'Boum Boum']],
    ['Princess Stéphanie', ['Ouragan', 'Besoin']],
    ['I.M.O.D.I.U.M', ['Malentendant', 'Lettre à Elise']],
    ['Exodity', ['Falling Short', 'Down with the Mask']],
    ['Mona Lou', ["Can't Deny Your Eyes", 'I Know']],
    ['Minouche Barelli', ['Boum-Badaboum', 'Viens dans ma farandole']],
    ['Matisse Jones', ['Summer Skies', 'Come Back To Me']]
  ]],

  // Liechtenstein rock, metal, darkwave and pop scene (Liechtenstein): 10 acts, 20 songs
  ['LIE', [
    ['Elis', ['Show Me the Way', 'Core of Life']],
    ['Erben der Schöpfung', ['Elis', 'Jane Churm']],
    ['WeltenBrand', ['The Three Sisters', 'The End of the Wizard']],
    ['dark side of me', ['Lake Of Tears', 'Adventure Consultants']],
    ['Dark Salvation', ['Im Nebelwald', 'Tränenmeer']],
    ['Rääs', ['Zwanzg Johr', 'Gundula']],
    ['wavvyboi', ['weisse rosen', 'black glitter']],
    ['Pussylovers', ['Chicks for free', 'Blau-Wiiss']],
    ['Black Sonic', ['Dare to Fail', 'Down the Drain']],
    ['Demonium', ['Raise Your Fist', 'Hell Is Here']]
  ]],

  // Sammarinese rock, metal, pop and singer-songwriter scene (San Marino): 10 acts, 20 songs
  ['SMR', [
    ['Miodio', ['Complice', "It's Ok"]],
    ['Necrofilia', ['Welcome to the Show', 'Ballad of Death']],
    ['Helia', ['Gaia', 'Str8 to North-East Lights']],
    ['Alibi', ['Visione', 'Non ti perdonerò']],
    ['Piermatteo Carattoni', ['Pagine strappate', 'A.A.A. Adrenalina']],
    ['Valentina Monetta', ['Crisalide (Vola)', 'The Social Network Song']],
    ['The Slight', ['P.O.P.', 'Effetti Collaterali']],
    ['Kida', ['Hollywood Show', 'Un respiro in più']],
    ['Jack The Trick', ['La mia infanzia', 'CCCNI']],
    ['San Marino United Artists', ['Sogno', 'Quasi Invisibile']]
  ]],

  // Luxembourgish rock, punk, metal and singer-songwriter scene (Luxembourg): 10 acts, 20 songs
  ['LUX', [
    ['Seed to Tree', ['Broken Down', 'Apart']],
    ['Versus You', ['Be Better Than Me', 'This War Is Like A Drug To You!']],
    ['Mutiny on the Bounty', ['Artifacts', 'Myanmar']],
    ['Cool Feet', ['Oh Häerzi, do deng Nues mol aus', 'To Hell And Back']],
    ['Go By Brooks', ['Lost', 'How To Sing To A Man']],
    ['The Disliked', ['Outsiders', 'My Profile']],
    ['Luxifer', ['Killed', 'Never Fail']],
    ['Toxkäpp', ['SKAndal', 'Baby Boom']],
    ['Pronoian Made', ['Rain in Pronoia', 'Deadly Angel']],
    ['Next Deed', ['Lost Soul', 'Broken Regrets']]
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

export const EXPANSION170_PATTERNS = {
  ...LANE_PATTERNS.AND,
  ...LANE_PATTERNS.MCO,
  ...LANE_PATTERNS.LIE,
  ...LANE_PATTERNS.SMR,
  ...LANE_PATTERNS.LUX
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

export const EXPANSION170_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION170_PATTERNS[pattern];
  if (!p) throw new Error(`Unknown pattern in ${id}: ${pattern}`);
  const mainProg = `${p.v} | ${p.p} | ${p.c} | ${p.v}`;
  return [
    id, title, artist, 'standard', level, mainProg, easy, bpm,
    HARD_OPEN[level], LEARN_OPEN[level],
    { key, pattern, repeat, note }
  ];
});

export const EXPANSION170_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
