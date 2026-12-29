// Catalog definitions for the 100 songs added in the hundred-and-fifteenth
// library expansion (song batch 113). Spread across five fresh lanes:
// New York City rock (20 songs, 10 bands); Boston rock (20 songs, 10 bands);
// Guatemalan rock (20 songs, 10 bands); Costa Rican rock (20 songs, 10 bands);
// and Bolivian rock (20 songs, 10 bands). All 50 bands are new to the
// library. Every band and song title was checked against the full library
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // New York City rock (New York City, New York)
  ['NYC', [
    ["Bowery Bailout", ['Delancey Street Dusk', 'Ludlow Avenue Lantern']],
    ["Brooklyn Bridge Burn", ['Dumbo Cobblestone Rain', 'Red Hook Pier Glow']],
    ["Queensboro Quarry", ['Astoria Park Dawn', 'Sunnyside Yard Hum']],
    ["Harlem Hellfire", ['Lenox Avenue Rhythm', 'Marcus Garvey Park Dusk']],
    ["Grand Central Ghost", ['Vanderbilt Avenue Hum', 'Lexington Passage Glow']],
    ["Coney Island Cinder", ['Boardwalk Winter Wind', 'Wonder Wheel Neon']],
    ["Staten Island Static", ['St. George Ferry Fog', 'Snug Harbor Lantern']],
    ["Greenwich Village Vibe", ['Bleecker Street Bench', 'Washington Square Rain']],
    ["Bronx Borough Beat", ['Arthur Avenue Table', 'Grand Concourse Dusk']],
    ["Canal Street Cadence", ['Doyers Street Bend', 'Chatham Square Dawn']]
  ]],
  // Boston rock (Boston, Massachusetts)
  ['BOS', [
    ["Back Bay Bellow", ['Newbury Street Rain', 'Commonwealth Avenue Glow']],
    ["Beacon Hill Bell", ['Charles Street Cobblestone', 'Louisburg Square Dawn']],
    ["Fenway Fuse", ['Jersey Street Gate', 'Brookline Avenue Dusk']],
    ["Somerville Static", ['Davis Square Neon', 'Union Square Porch']],
    ["Cambridge Cinder", ['Harvard Square Fog', 'Central Square Lantern']],
    ["Charlestown Chime", ['Bunker Hill Dawn', 'Navy Yard Whistle']],
    ["Jamaica Plain Jam", ['Jamaica Plain Porch', 'Arnold Arboretum Dusk']],
    ["Southie Signal", ['Broadway Corner', 'Castle Island Fog']],
    ["North End Noise", ['Hanover Street Neon', 'Salem Street Lantern']],
    ["Dorchester Drift", ['Ashmont Hill Rain', 'Neponset River Glow']]
  ]],
  // Guatemalan rock (Guatemala)
  ['GUA', [
    ["Antigua Afterglow", ['Agua Volcano Dawn', 'Cobblestone Arch Lane']],
    ["Quetzal Static", ['Quetzaltenango Dusk', 'Cerro El Baul Wind']],
    ["Atitlan Echo", ['Lake Atitlan Fog', 'Panajachel Pier Glow']],
    ["Coban Cinder", ['Verapaz Cloud Forest', 'Semuc Champey Mist']],
    ["Zacapa Zenith", ['Dry Corridor Rain', 'Rio Hondo Bridge']],
    ["Flores Freight", ['Peten Itza Dusk', 'Isla Flores Dock']],
    ["Chichicastenango Choir", ['Market Day Bells', 'Santo Tomas Church Dawn']],
    ["Puerto Barrios Pulse", ['Caribbean Dock Fog', 'Amatique Bay Glow']],
    ["Monterrico Moan", ['Pacific Turtle Beach', 'Mangrove Canal Dusk']],
    ["Guatemala City Glow", ['Zona Uno Neon', 'Reforma Avenue Hum']]
  ]],
  // Costa Rican rock (Costa Rica)
  ['CRC', [
    ["San Jose Sonora", ['Paseo Colon Rain', 'Barrio Amon Glow']],
    ["Alajuela Afterglow", ['Juan Santamaria Dawn', 'Poas Volcano Mist']],
    ["Heredia Hymn", ['Barva Central Porch', 'Oxcart Parade Dusk']],
    ["Cartago Cinder", ['Basilica Ruins Dawn', 'Irazu Volcano Fog']],
    ["Puntarenas Pulse", ['Tidal Pier Lantern', 'Gulf of Nicoya Dusk']],
    ["Limon Lantern", ['Puerto Viejo Drum', 'Cahuita Reef Rain']],
    ["Monteverde Mist", ['Cloud Forest Canopy', 'Hanging Bridges Dawn']],
    ["Jaco Jetty", ['Pacific Surf Glow', 'Playa Hermosa Dusk']],
    ["Tamarindo Tide", ['Guanacaste Dry Wind', 'Estuary Mangrove Dawn']],
    ["La Fortuna Fuse", ['Arenal Volcano Glow', 'Tabacon River Mist']]
  ]],
  // Bolivian rock (Bolivia)
  ['BOL', [
    ["La Paz Lasso", ['El Alto Overlook', 'Witches Market Lantern']],
    ["Santa Cruz Static", ['Equipetrol Neon', 'Rio Pirai Dusk']],
    ["Cochabamba Cinder", ['Cristo de la Concordia', 'Prado Avenue Hum']],
    ["Sucre Signal", ['White City Dawn', 'Recoleta Viewpoint Dusk']],
    ["Potosi Pulse", ['Cerro Rico Mist', 'Royal Mint Lantern']],
    ["Oruro Orbit", ['Altiplano Wind', 'Carnival Drum Glow']],
    ["Tarija Tide", ['Valle Central Rain', 'Rio Guadalquivir Dusk']],
    ["Uyuni Echo", ['Salt Flat Mirror', 'Train Cemetery Rust']],
    ["El Alto Afterglow", ['Ceja Market Hum', 'Mirador Avenue Dawn']],
    ["Copacabana Cadence", ['Lake Titicaca Dawn', 'Sun Island Ferry']]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// Bowery garage rock, outer-borough grooves and five-borough riffs.
const NYC_PATTERNS = {
  NYC_EM: EXPANSION83_PATTERNS.Dm1,
  NYC_AM: EXPANSION83_PATTERNS.JP_AM,
  NYC_G: EXPANSION83_PATTERNS.C1,
  NYC_D: EXPANSION83_PATTERNS.D1,
  NYC_DM: EXPANSION83_PATTERNS.JP_ALT2,
  NYC_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  NYC_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  NYC_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  NYC_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Back Bay garage rock, harbor grooves and Bay State riffs.
const BOS_PATTERNS = {
  BOS_EM: EXPANSION83_PATTERNS.Dm1,
  BOS_AM: EXPANSION83_PATTERNS.JP_AM,
  BOS_G: EXPANSION83_PATTERNS.C1,
  BOS_D: EXPANSION83_PATTERNS.D1,
  BOS_DM: EXPANSION83_PATTERNS.JP_ALT2,
  BOS_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  BOS_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  BOS_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  BOS_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Highland garage rock, colonial grooves and volcanic riffs.
const GUA_PATTERNS = {
  GUA_EM: EXPANSION83_PATTERNS.Dm1,
  GUA_AM: EXPANSION83_PATTERNS.JP_AM,
  GUA_G: EXPANSION83_PATTERNS.C1,
  GUA_D: EXPANSION83_PATTERNS.D1,
  GUA_DM: EXPANSION83_PATTERNS.JP_ALT2,
  GUA_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  GUA_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  GUA_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  GUA_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Central Valley garage rock, rainforest grooves and Pacific riffs.
const CRC_PATTERNS = {
  CRC_EM: EXPANSION83_PATTERNS.Dm1,
  CRC_AM: EXPANSION83_PATTERNS.JP_AM,
  CRC_G: EXPANSION83_PATTERNS.C1,
  CRC_D: EXPANSION83_PATTERNS.D1,
  CRC_DM: EXPANSION83_PATTERNS.JP_ALT2,
  CRC_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  CRC_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  CRC_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  CRC_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Andean garage rock, valleys grooves and high-plain riffs.
const BOL_PATTERNS = {
  BOL_EM: EXPANSION83_PATTERNS.Dm1,
  BOL_AM: EXPANSION83_PATTERNS.JP_AM,
  BOL_G: EXPANSION83_PATTERNS.C1,
  BOL_D: EXPANSION83_PATTERNS.D1,
  BOL_DM: EXPANSION83_PATTERNS.JP_ALT2,
  BOL_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  BOL_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  BOL_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  BOL_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION115_PATTERNS = {
  ...NYC_PATTERNS,
  ...BOS_PATTERNS,
  ...GUA_PATTERNS,
  ...CRC_PATTERNS,
  ...BOL_PATTERNS
};

const PATTERN_KINDS = [
  ['POWER_AM', 'POWER_DM'],
  ['POWER_EM', 'POWER_D'],
  ['EM', 'DM'],
  ['G', 'AM'],
  ['D', 'POWER_AM']
];

const SONG_INFO = {
  POWER_AM: { key: 'A minor', bpm: 146, level: 4, repeat: 'REP90', note: 'STD_POWER', easy: 'Am F C G' },
  POWER_DM: { key: 'D minor', bpm: 152, level: 4, repeat: 'REP90', note: 'STD_POWER', easy: 'Dm F C G' },
  POWER_EM: { key: 'E minor', bpm: 158, level: 4, repeat: 'REP90', note: 'STD_POWER', easy: 'Em C G D' },
  POWER_D: { key: 'D major', bpm: 142, level: 4, repeat: 'REP90', note: 'STD_POWER', easy: 'D A G' },
  EM: { key: 'D minor', bpm: 106, level: 3, repeat: 'REP80', note: 'STD_MIX', easy: 'Dm F C G' },
  DM: { key: 'D minor', bpm: 120, level: 3, repeat: 'REP90', note: 'STD_MIX', easy: 'Dm F C G' },
  G: { key: 'C major', bpm: 88, level: 2, repeat: 'REP80', note: 'STD_OPEN', easy: 'C G Am F' },
  AM: { key: 'A minor', bpm: 124, level: 3, repeat: 'REP90', note: 'STD_MIX', easy: 'Am F C G' },
  D: { key: 'D major', bpm: 130, level: 3, repeat: 'REP90', note: 'STD_MIX', easy: 'D A G' }
};

const slugify = (text) => String(text)
  .toLowerCase()
  .replace(/&/g, 'and')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

const ROWS = [];
BAND_LANES.forEach(([code, bands]) => {
  bands.forEach(([artist, titles], bandIndex) => {
    const pair = PATTERN_KINDS[bandIndex % PATTERN_KINDS.length];
    titles.forEach((title, titleIndex) => {
      const kind = pair[titleIndex];
      const info = SONG_INFO[kind];
      ROWS.push([
        `${slugify(artist)}-${slugify(title)}`,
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
const HARD_POWER = {
  1: 'A slow power-chord song with space between the chords.',
  2: 'A steady power-chord strum with clean changes.',
  3: 'A quicker power-chord strum with tight changes.',
  4: 'A fast power-chord song with sharp changes.'
};
const LEARN_OPEN = {
  1: 'Start with the first two chords. Strum slowly and let each chord ring.',
  2: 'Loop the verse chords slowly. Keep the strum even.',
  3: 'Loop the main changes at half speed before adding the chorus.',
  4: 'Start very slowly and keep the chord changes clean.'
};
const LEARN_POWER = {
  1: 'Loop the first two power chords slowly. Keep each strum short.',
  2: 'Loop the verse power chords slowly. Keep the chugs short.',
  3: 'Start at half speed. Loop the verse riff before the chorus.',
  4: 'Start very slowly. Loop the first two power chords before adding more.'
};

export const EXPANSION115_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION115_PATTERNS[pattern];
  if (!p) throw new Error(`Unknown pattern in ${id}: ${pattern}`);
  const mainProg = `${p.v} | ${p.p} | ${p.c} | ${p.v}`;
  const power = p.i.trim().split(/\s+/).every((token) => token.endsWith('5'));
  return [
    id, title, artist, 'standard', level, mainProg, easy, bpm,
    (power ? HARD_POWER : HARD_OPEN)[level],
    (power ? LEARN_POWER : LEARN_OPEN)[level],
    { key, pattern, repeat, note }
  ];
});

export const EXPANSION115_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
