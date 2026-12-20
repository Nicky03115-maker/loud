// Catalog definitions for the 100 songs added in the hundred-and-twenty-second
// library expansion (song batch 122). Spread across five fresh lanes:
// Peruvian rock (20 songs, 10 bands); Chilean rock (20 songs, 10 bands);
// Colombian rock (20 songs, 10 bands); Venezuelan rock (20 songs, 10 bands);
// and Uruguayan rock (20 songs, 10 bands). All 50 bands are new to the
// library. Every band and song title was checked against the full library
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Peruvian rock
  ["PER", [
    ["Lima Market Lantern", ["Miraflores Cliff Glow", "Callao Pier Postcards"]],
    ["Cusco Inca Fuse", ["Sacred Valley Stone Bell", "Cusco Terrace Lantern"]],
    ["Arequipa Volcanic Static", ["Misti Volcano Morning", "White City Sillar Echo"]],
    ["Trujillo Adobe Radio", ["Chan Chan Wall Fuse", "Trujillo Courtyard Signal"]],
    ["Chiclayo Pepper Lantern", ["Chiclayo Market Riot", "Market Stall Postcards"]],
    ["Iquitos Riverboat Choir", ["Amazon Riverboat Lantern", "Iquitos Stilt House Song"]],
    ["Huancayo Highland Bell", ["Mantaro Valley Choir", "Highland Fair Static"]],
    ["Puno Reed Island Echo", ["Titicaca Reed Boat", "Puno Festival Lantern"]],
    ["Nazca Desert Line Radio", ["Nazca Line Morning", "Desert Plateau Fuse"]],
    ["Barranco Cliff Signal", ["Barranco Bridge Postcards", "Pacific Cliff Lantern"]]
  ]],
  // Chilean rock
  ["CHI", [
    ["Valparaiso Hill Lift", ["Cerro Alegre Stairs", "Valparaiso Harbor Bell"]],
    ["Santiago Metro Lantern", ["Mapocho River Fuse", "Santiago Plaza Signal"]],
    ["Concepcion River Bell", ["Biobio River Postcards", "Concepcion Market Glow"]],
    ["Antofagasta Copper Static", ["Atacama Mine Lantern", "Salt Flat Morning"]],
    ["Temuco Rain Choir", ["Araucania Pine Song", "Temuco Market Lantern"]],
    ["Valdivia River Postcards", ["Valdivia Cloud Fuse", "River Market Drift"]],
    ["La Serena Bay Signal", ["Elqui Valley Glow", "La Serena Lighthouse Bell"]],
    ["Iquique Boardwalk Lantern", ["Iquique Salt Pier", "Tarapaca Coast Fuse"]],
    ["Chiloe Stilt House Radio", ["Chiloe Church Bell", "Island Fog Postcards"]],
    ["Punta Arenas Wind Echo", ["Strait of Magellan Song", "Patagonia Wind Lantern"]]
  ]],
  // Colombian rock
  ["COL", [
    ["Bogota Gold Roof Signal", ["Monserrate Hill Lantern", "Bogota Rainy Avenue"]],
    ["Medellin Metro Lantern", ["Medellin Flower Walk", "Antioquia Mountain Fuse"]],
    ["Cali River Choir", ["Cali River Boulevard", "Salsa Courtyard Postcards"]],
    ["Cartagena Wall Lantern", ["Cartagena Stone Rampart", "Caribbean Gate Glow"]],
    ["Barranquilla Carnival Static", ["Barranquilla River Wind", "Carnival Drum Lantern"]],
    ["Bucaramanga Coffee Bell", ["Chicamocha Canyon Song", "Coffee Slope Postcards"]],
    ["Pereira Eje Radio", ["Pereira Night Market", "Eje Cafetero Fuse"]],
    ["Santa Marta Bay Echo", ["Sierra Nevada Morning", "Santa Marta Pier Lantern"]],
    ["Cucuta Border Postcards", ["Cucuta River Bridge", "Andes Border Fuse"]],
    ["Pasto Volcano Lantern", ["Pasto Black Soil", "Narino Highland Choir"]]
  ]],
  // Venezuelan rock
  ["VEN", [
    ["Caracas Avila Lantern", ["Avila Cable Car Song", "Caracas Rooftop Fuse"]],
    ["Maracaibo Lake Static", ["Catatumbo Lightning Bell", "Maracaibo Pier Postcards"]],
    ["Valencia Cabriales Choir", ["Valencia Sunset Fuse", "Cabriales River Lantern"]],
    ["Barquisimeto Dusk Radio", ["Barquisimeto Music Box", "Lara Sunset Signal"]],
    ["Merida Cable Bell", ["Andean Cable Car Glow", "Merida Mountain Postcards"]],
    ["Margarita Island Lantern", ["Margarita Beach Fuse", "Porlamar Pier Choir"]],
    ["Ciudad Guayana River Static", ["Orinoco Rapids Song", "Caroni River Lantern"]],
    ["Coro Sand Dune Echo", ["Sand Dune Morning", "Coro Colonial Postcards"]],
    ["Petare Hill Choir", ["Petare Stairway Glow", "Caracas Valley Lantern"]],
    ["Gran Sabana Tepui Radio", ["Angel Falls Postcards", "Tepui Cloud Bell"]]
  ]],
  // Uruguayan rock
  ["URU", [
    ["Montevideo Rambla Lantern", ["Pocitos Pier Postcards", "Montevideo Windows Glow"]],
    ["Salto Uruguay River Bell", ["Salto Thermal Morning", "Uruguay River Fuse"]],
    ["Paysandu Tableland Radio", ["Paysandu Mill Lantern", "Tableland Hill Choir"]],
    ["Maldonado Coast Static", ["Punta del Este Glow", "Maldonado Beach Fuse"]],
    ["Colonia Lighthouse Choir", ["Colonia Port Postcards", "Lighthouse Wall Lantern"]],
    ["Tacuarembo Valley Echo", ["Tacuarembo Pine Ridge", "Valley Eden Song"]],
    ["Rocha Ocean Lantern", ["Cabo Polonio Radio", "La Paloma Pier Glow"]],
    ["Treinta y Tres Bridge Bell", ["Treinta y Tres Street", "Olimar River Postcards"]],
    ["Durazno River Fuse", ["Durazno Old Bridge", "Durazno Riverbank Choir"]],
    ["Mercedes Rambla Signal", ["Mercedes Main Street", "Soriano Sunset Glow"]]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// Peruvian, Chilean, Colombian, Venezuelan and Uruguayan rock.

// Lima garage rock, Andean grooves and Pacific coast riffs.
const PER_PATTERNS = {
  PER_EM: EXPANSION83_PATTERNS.Dm1,
  PER_AM: EXPANSION83_PATTERNS.JP_AM,
  PER_G: EXPANSION83_PATTERNS.C1,
  PER_D: EXPANSION83_PATTERNS.D1,
  PER_DM: EXPANSION83_PATTERNS.JP_ALT2,
  PER_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  PER_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  PER_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  PER_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Valparaiso hill rock, Atacama grooves and Patagonia riffs.
const CHI_PATTERNS = {
  CHI_EM: EXPANSION83_PATTERNS.Dm1,
  CHI_AM: EXPANSION83_PATTERNS.JP_AM,
  CHI_G: EXPANSION83_PATTERNS.C1,
  CHI_D: EXPANSION83_PATTERNS.D1,
  CHI_DM: EXPANSION83_PATTERNS.JP_ALT2,
  CHI_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  CHI_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  CHI_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  CHI_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Bogota highland rock, Caribbean grooves and coffee belt riffs.
const COL_PATTERNS = {
  COL_EM: EXPANSION83_PATTERNS.Dm1,
  COL_AM: EXPANSION83_PATTERNS.JP_AM,
  COL_G: EXPANSION83_PATTERNS.C1,
  COL_D: EXPANSION83_PATTERNS.D1,
  COL_DM: EXPANSION83_PATTERNS.JP_ALT2,
  COL_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  COL_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  COL_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  COL_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Caracas valley rock, Orinoco grooves and Gran Sabana riffs.
const VEN_PATTERNS = {
  VEN_EM: EXPANSION83_PATTERNS.Dm1,
  VEN_AM: EXPANSION83_PATTERNS.JP_AM,
  VEN_G: EXPANSION83_PATTERNS.C1,
  VEN_D: EXPANSION83_PATTERNS.D1,
  VEN_DM: EXPANSION83_PATTERNS.JP_ALT2,
  VEN_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  VEN_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  VEN_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  VEN_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Montevideo rambla rock, Rio de la Plata grooves and Atlantic riffs.
const URU_PATTERNS = {
  URU_EM: EXPANSION83_PATTERNS.Dm1,
  URU_AM: EXPANSION83_PATTERNS.JP_AM,
  URU_G: EXPANSION83_PATTERNS.C1,
  URU_D: EXPANSION83_PATTERNS.D1,
  URU_DM: EXPANSION83_PATTERNS.JP_ALT2,
  URU_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  URU_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  URU_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  URU_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION122_PATTERNS = {
  ...PER_PATTERNS,
  ...CHI_PATTERNS,
  ...COL_PATTERNS,
  ...VEN_PATTERNS,
  ...URU_PATTERNS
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

export const EXPANSION122_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION122_PATTERNS[pattern];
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

export const EXPANSION122_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
