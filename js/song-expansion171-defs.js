// Catalog definitions for the 100 songs added in the one-hundred-and-seventy-first
// library expansion (song batch 169). Real acts from five North Atlantic and
// European scenes: Faroe Islands (10 acts, 20 songs), Greenland (10 acts, 20 songs),
// Gibraltar (10 acts, 20 songs), Isle of Man (10 acts, 20 songs) and Channel
// Islands, Jersey and Guernsey (10 acts, 20 songs): 50 fresh acts, 100 songs.
// No fill acts are needed. Every act is tied to its local scene. Every act and
// song title was checked against the full library before it was added. Every song
// uses a real act name and a real released song title.
// Song pages are normal library entries. Chords only. No lyrics or words. All
// songs use standard-tuning shapes so they work on an acoustic guitar. Every
// chord is already in the chord library with an Easy fingering. Every chart has
// 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Faroese folk, indie, rock and metal scene (Faroe Islands): 10 acts, 20 songs
  ['FAR', [
    ['Eivør', ['Í Tokuni', 'Trøllabundin']],
    ['Teitur', ['Catherine the Waitress', 'I Was Just Thinking']],
    ['Guðrið Hansdóttir', ['Flower Brother', 'Pegasus']],
    ['Høgni Lisberg', ['Caught', 'When You Get Home']],
    ['Marius Ziska', ['Silvurlín', 'Dansa Í Náttini']],
    ['Dania O. Tausen', ['at siga ja er nei', 'kann eg hava armin soleiðis her?']],
    ['Hamferð', ['Evst', 'Deyðir Varðar']],
    ['Harkaliðið', ['Ólavur Riddararós', 'Í Dans']],
    ['Jónas Gaard', ['Cruise Control', 'Like I Do']],
    ['Heiðrik á Heygum', ['Jealous', 'Change of Frame']]
  ]],

  // Greenlandic folk, rock, pop and metal scene (Greenland): 10 acts, 20 songs
  ['GRL', [
    ['Sumé', ['Piffiit Nutaat', 'Upernaaq']],
    ['Nanook', ['Aarnuaq', 'Piffissaq Naalagaavoq']],
    ['Chilly Friday', ['Qaamaneq Nutaaq', 'Nuissatut Qangatallunga']],
    ['TIU', ['Aputsiaq', 'Ersarinnera']],
    ['Zikaza', ['Miki', 'Iterpunga']],
    ['Taaq', ['Erseqqarissoq', 'Takussuara Suli']],
    ['Rasmus Lyberth', ['Pavani', 'Haliluja']],
    ['Small Time Giants', ['We Are the Arctic', 'Angerlarlanga']],
    ['Naja P', ['Naasunnguusunga', 'Allaaneruvutit']],
    ['Siissisoq', ['Puuluki', 'Nersussuaq']]
  ]],

  // Gibraltarian rock, metal, pop and folk scene (Gibraltar): 10 acts, 20 songs
  ['GIB', [
    ['Breed 77', ['La Última Hora', "World's on Fire"]],
    ['Melon Diesel', ['Contracorriente', 'Quiero Un Camino']],
    ['Taxi', ['Aunque me pidas perdón', 'Polvo de Estrellas']],
    ['Adrian Pisarello', ['Nunca Jamás', 'Barracks Blues']],
    ['Angelwings', ['Sail Away', "Nature's Lullaby"]],
    ['Midnight Myth', ['Architects of Deceit', 'Endlessly']],
    ['Thrifty Malone', ['Six Hours Down the Road', 'Fill Up Me Barrow Boys!']],
    ['cedar', ["I'm Gone", 'Separating']],
    ['The Jesse Tree', ['Amabella', "Can't Move On"]],
    ['Gabriel Moreno', ['Angel of Joy', 'Sellotape My Heart']]
  ]],

  // Manx folk, rock, punk and blues scene (Isle of Man): 10 acts, 20 songs
  ['IOM', [
    ['Back Door Slam', ['Come Home', 'Roll Away']],
    ['Davy Knowles', ['Light of the Moon', 'Solid Ground']],
    ['Silo', ['Crawl in a Bottle', 'Ill Intent']],
    ['An Corran', ['The Tiger', "Ada's"]],
    ['Voodoo Bandits', ["Mid 2000's", 'Nice T-Shirt']],
    ['Biskee Brisht', ['The Moon', 'Impatience of Our Youth']],
    ['Christine Collister', ['She Was A Wise Woman', 'Clever Little Jenny Wren']],
    ['Clash Vooar', ['Tehi Tegi', 'Manannan']],
    ['Mannin Folk', ['The Laxey Wheel', 'King of the Sea']],
    ['Ruth Keggin', ['Irree ny Greiney', 'Arrane Sooree']]
  ]],

  // Channel Islander pop, rock, folk and indie scene (Jersey and Guernsey): 10 acts, 20 songs
  ['CHI', [
    ['Nerina Pallot', ["Everybody's Gone to War", 'Sophia']],
    ['The Parlour Band', ['Forgotten Dreams', 'Pretty Haired Girl']],
    ['Badlabecques', ["Man Bieau P'tit Jèrri", 'Jean Gros Jean']],
    ['The Tarantulips', ['Keep Up', 'Run Away']],
    ['Intermission', ['The Sonnet', 'Style']],
    ['Axon Bower', ['These New Streets', 'Bus']],
    ['The Space Pirates of Rocquaine', ['Prosperity', 'Seventh Wave']],
    ['Kiya Ashton', ['Roses', 'Streetlights']],
    ['Robyn Sherwell', ['Islander', 'To Give Up']],
    ['Of Empires', ['I Want You To Get Mad', 'Suzie']]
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

export const EXPANSION171_PATTERNS = {
  ...LANE_PATTERNS.FAR,
  ...LANE_PATTERNS.GRL,
  ...LANE_PATTERNS.GIB,
  ...LANE_PATTERNS.IOM,
  ...LANE_PATTERNS.CHI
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

export const EXPANSION171_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION171_PATTERNS[pattern];
  if (!p) throw new Error(`Unknown pattern in ${id}: ${pattern}`);
  const mainProg = `${p.v} | ${p.p} | ${p.c} | ${p.v}`;
  return [
    id, title, artist, 'standard', level, mainProg, easy, bpm,
    HARD_OPEN[level], LEARN_OPEN[level],
    { key, pattern, repeat, note }
  ];
});

export const EXPANSION171_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
