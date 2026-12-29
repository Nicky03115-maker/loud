// Catalog definitions for the 100 songs added in the hundred-and-eleventh library
// expansion (song batch 109). Spread across five lanes: Saudi rock (20 songs,
// 10 bands); Alsatian rock (20 songs, 10 bands); Newfoundland rock (20 songs,
// 10 bands); Andalusian rock (20 songs, 10 bands); and Tatar rock from
// Tatarstan (20 songs, 10 bands). All 50 bands are new to the
// library. Every song was checked against the full library by artist and title
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Saudi rock (Saudi Arabia)
  ['SAU', [
    ["Riyadh Ripple", ['Diriyah Mud Brick Glow', 'Najd Plateau Wind']],
    ["Jeddah Jetty", ['Red Sea Jetty Light', 'Al-Balad Coral Lattice']],
    ["Taif Terrace", ['Mountain Rose Harvest', 'Shubra Palace Shade']],
    ["Dammam Dhow", ['Corniche Dhow Sail', 'Gulf Pearl Tide']],
    ["Khobar Kite", ['Half Moon Bay Breeze', 'Water Tower Sunset']],
    ["Abha Arches", ['Asir Green Terraces', 'Habala Cliff Echo']],
    ["Tabuk Track", ['Hegra Rock Tomb', 'Desert Rail Dawn']],
    ["AlUla Amber", ['Mirror Canyon Morning', 'Elephant Rock Shadow']],
    ["Najran Nectar", ['Mudhouse Window Glow', 'Date Palm Shade']],
    ["Hail Hearth", ['Aja Mountain Path', 'Jubbah Carving Wind']]
  ]],
  // Alsatian rock (Alsace, France)
  ['ALS', [
    ["Strasbourg Spire", ['Cathedral Sandstone Warm', 'Ill River Bend']],
    ["Colmar Canal", ['Little Venice Ripple', 'Lauch River Bridge']],
    ["Mulhouse Mural", ['Wallpaper Roll Pattern', 'Steam Tram Whistle']],
    ["Eguisheim Eaves", ['Half-Timbered Lane', 'Stork Nest Rooftop']],
    ["Kaysersberg Keys", ['Castle Ruin Overlook', 'Vosges Vine Slope']],
    ["Ribeauville Ribbon", ['Three Castle Path', 'Rose Fountain Courtyard']],
    ["Riquewihr Rampart", ['Dolder Gate Dawn', 'Cobbled Cellar Wall']],
    ["Obernai Owl", ['Six Bucket Well', 'Town Hall Bell Tower']],
    ["Munster Marvel", ['Fecht Valley Morning', 'High Vosges Pine']],
    ["Selestat Spindle", ['Humanist Library Shelf', 'Illwald Stork Field']]
  ]],
  // Newfoundland rock (Newfoundland, Canada)
  ['NFL', [
    ["St. John's Signal", ['Signal Hill Cannon', 'Jellybean Row Paint']],
    ["Bonavista Beacon", ['Cape Bonavista Gale', 'Puffin Cliff Watch']],
    ["Trinity Tiller", ['Trinity Wharf Plank', 'Skiff Moored at Dusk']],
    ["Twillingate Tides", ['Iceberg Alley Glint', 'Long Point Light']],
    ["Gros Morne Granite", ['Tablelands Barren Road', 'Western Brook Pond']],
    ["Corner Brook Curve", ['Humber River Bend', 'Glynmill Pond Path']],
    ["Fogo Foghorn", ['Brimstone Head Wind', 'Fogo Island Shore']],
    ["Placentia Pier", ['Placentia Bay Ripple', 'French Fort Footprint']],
    ["Carbonear Cove", ['Heritage Street Boardwalk', 'Baccalieu View']],
    ["Ferryland Fathom", ['Avalon Lighthouse Mist', 'Colony of Avalon']]
  ]],
  // Andalusian rock (Andalusia, Spain)
  ['AND', [
    ["Seville Saffron", ['Triana Tile Sun', 'Guadalquivir River Curve']],
    ["Granada Garnet", ['Albaicin White Lane', 'Sierra Nevada Snowline']],
    ["Cordoba Courtyard", ['Patio Flowerpot Row', 'Orange Tree Courtyard']],
    ["Cadiz Cadence", ['Tavira Tower View', 'Atlantic Salt Wind']],
    ["Malaga Mosaic", ['Alcazaba Palm Shade', 'Pedregalejo Shore']],
    ["Jerez Jaleo", ['Bodega Oak Cask', 'Sherry Vineyard Row']],
    ["Ronda Rim", ['Puente Nuevo Gorge', 'Serrania Meadow Wind']],
    ["Almeria Alcove", ['Alcazaba Wall Shadow', 'Cabo de Gata Cove']],
    ["Jaen Jasmine", ['Santa Catalina Castle', 'Olive Grove Slope']],
    ["Ubeda Umber", ['Ubeda Balcony Iron', 'Renaissance Stone Glow']]
  ]],
  // Tatar rock (Tatarstan, Russia)
  ['TAT', [
    ["Kazan Kettle", ['Kazan Kremlin Wall', 'Suyumbike Tower Lean']],
    ["Bolgar Banner", ['Great Bolgar Ruins', 'Volga River Ford']],
    ["Sviyazhsk Spire", ['Sviyazhsk Island Path', 'Sviyaga River Ripple']],
    ["Yelabuga Yarn", ['Yelabuga Tower Shadow', 'Kama River Pine']],
    ["Chistopol Clock", ['Kama Watchmaker Shop', 'Old Town Quay']],
    ["Almetyevsk Amber", ['Oil Derrick Sunset', 'Zay River Meadow']],
    ["Nizhnekamsk Nacre", ['Kama Ship Wake', 'Pine Forest Bend']],
    ["Bugulma Bells", ['Bugulma Spring Path', 'Railway Station Clock']],
    ["Zelenodolsk Zither", ['Volga Island Wind', 'Raifa Forest Pine']],
    ["Tetyushi Timber", ['Volga Reservoir Shore', 'Ancient Rampart Grass']]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// Riyadh garage rock, Jeddah grooves and desert riffs.
const SAU_PATTERNS = {
  SAU_EM: EXPANSION83_PATTERNS.Dm1,
  SAU_AM: EXPANSION83_PATTERNS.JP_AM,
  SAU_G: EXPANSION83_PATTERNS.C1,
  SAU_D: EXPANSION83_PATTERNS.D1,
  SAU_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SAU_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SAU_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  SAU_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SAU_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Strasbourg garage rock, Colmar grooves and Vosges riffs.
const ALS_PATTERNS = {
  ALS_EM: EXPANSION83_PATTERNS.Dm1,
  ALS_AM: EXPANSION83_PATTERNS.JP_AM,
  ALS_G: EXPANSION83_PATTERNS.C1,
  ALS_D: EXPANSION83_PATTERNS.D1,
  ALS_DM: EXPANSION83_PATTERNS.JP_ALT2,
  ALS_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  ALS_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  ALS_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  ALS_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// St. John's garage rock, Bonavista grooves and Atlantic riffs.
const NFL_PATTERNS = {
  NFL_EM: EXPANSION83_PATTERNS.Dm1,
  NFL_AM: EXPANSION83_PATTERNS.JP_AM,
  NFL_G: EXPANSION83_PATTERNS.C1,
  NFL_D: EXPANSION83_PATTERNS.D1,
  NFL_DM: EXPANSION83_PATTERNS.JP_ALT2,
  NFL_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  NFL_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  NFL_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  NFL_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Seville garage rock, Granada grooves and Andalusian riffs.
const AND_PATTERNS = {
  AND_EM: EXPANSION83_PATTERNS.Dm1,
  AND_AM: EXPANSION83_PATTERNS.JP_AM,
  AND_G: EXPANSION83_PATTERNS.C1,
  AND_D: EXPANSION83_PATTERNS.D1,
  AND_DM: EXPANSION83_PATTERNS.JP_ALT2,
  AND_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  AND_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  AND_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  AND_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Kazan garage rock, Kama grooves and Volga riffs.
const TAT_PATTERNS = {
  TAT_EM: EXPANSION83_PATTERNS.Dm1,
  TAT_AM: EXPANSION83_PATTERNS.JP_AM,
  TAT_G: EXPANSION83_PATTERNS.C1,
  TAT_D: EXPANSION83_PATTERNS.D1,
  TAT_DM: EXPANSION83_PATTERNS.JP_ALT2,
  TAT_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  TAT_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  TAT_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  TAT_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION111_PATTERNS = {
  ...SAU_PATTERNS,
  ...ALS_PATTERNS,
  ...NFL_PATTERNS,
  ...AND_PATTERNS,
  ...TAT_PATTERNS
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

export const EXPANSION111_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION111_PATTERNS[pattern];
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

export const EXPANSION111_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
