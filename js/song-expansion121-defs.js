// Catalog definitions for the 100 songs added in the hundred-and-twenty-first
// library expansion (song batch 121). Spread across five fresh lanes:
// Polish rock (20 songs, 10 bands); Hungarian rock (20 songs, 10 bands);
// Romanian rock (20 songs, 10 bands); Bulgarian rock (20 songs, 10 bands);
// and Ukrainian rock (20 songs, 10 bands). All 50 bands are new to the
// library. Every band and song title was checked against the full library
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Polish rock
  ["POL", [
    ["Vistula Ferrymen", ["Ferry Bell at Dawn", "Vistula Driftwood Radio"]],
    ["Krakow Bell Foundry", ["Wawel Hill Static", "Foundry Floor Lantern"]],
    ["Baltic Pier Static", ["Sopot Boardwalk Fuse", "Gdynia Cargo Glow"]],
    ["Silesia Coal Lantern", ["Katowice Mine Bell", "Silesia Coal Dust Riot"]],
    ["Wroclaw Oder Lights", ["Oder River Tram", "Wroclaw Bridge Lantern"]],
    ["Gdansk Shipyard Choir", ["Crane Dock Anthem", "Baltic Rivet Song"]],
    ["Poznan Tramline", ["Poznan Tram Bell", "Old Market Clockwork"]],
    ["Masuria Reed Signal", ["Lake Country Heron", "Reed Bed Radio"]],
    ["Warsaw Praga Postcards", ["Praga Courtyard Choir", "Warsaw Bridge Neon"]],
    ["Lodz Textile Echo", ["Lodz Mill Floor Echo", "Textile Hall Lullaby"]]
  ]],
  // Hungarian rock
  ["HUN", [
    ["Danube Buda Ferry", ["Buda Castle Stairway", "Danube Chain Bridge Song"]],
    ["Pest Ruin Bar Radio", ["Ruin Bar Courtyard", "Pest Lantern Alley"]],
    ["Balaton Shore Static", ["Balaton Reed Bed", "Lake Balaton Ferry Bell"]],
    ["Debrecen Steppe Signal", ["Great Plain Locomotive", "Debrecen Flower Parade"]],
    ["Szeged Tisza Lantern", ["Tisza River Bridge", "Szeged Paprika Market"]],
    ["Miskolc Ironworks Choir", ["Blast Furnace Anthem", "Miskolc Mountain Train"]],
    ["Pecs Cellar Fuse", ["Pecs Cellar Door", "Mecsek Hillside Lantern"]],
    ["Tokaj Barrel Riot", ["Tokaj Harvest Lantern", "Barrel Room Riot"]],
    ["Eger Castle Echo", ["Eger Castle Walls", "Eger Valley Fuse"]],
    ["Hortobagy Heron Song", ["Hortobagy Nine Arch Glow", "Heron Marsh Lantern"]]
  ]],
  // Romanian rock
  ["ROM", [
    ["Carpathian Ridge Radio", ["Carpathian Pine Signal", "Ridge Line Postcards"]],
    ["Bucharest Metro Fuse", ["Bucharest Old Town Bell", "Metro Line Lantern"]],
    ["Cluj Hillside Echo", ["Cluj Hillside Steps", "Botanical Garden Glow"]],
    ["Timisoara Bega Lantern", ["Timisoara Rose Garden", "Bega River Tram"]],
    ["Brasov Mountain Postcards", ["Brasov Council Square", "Tampa Hill Lantern"]],
    ["Constanta Pier Lights", ["Constanta Seawall Echo", "Black Sea Pier Glow"]],
    ["Sibiu Saxon Bell", ["Sibiu Tower Clock", "Saxon Courtyard Lantern"]],
    ["Danube Delta Lantern", ["Danube Delta Pelican", "Reed Channel Drift"]],
    ["Oradea Thermal Static", ["Oradea Fortress Bell", "Thermal Bath Morning"]],
    ["Craiova Olt Lantern", ["Craiova Fountain Song", "Olt River Postcards"]]
  ]],
  // Bulgarian rock
  ["BUL", [
    ["Sofia Vitosha Radio", ["Vitosha Snow Trail", "Sofia Tram Bell"]],
    ["Plovdiv Maritsa Lantern", ["Plovdiv Old Town Steps", "Maritsa River Bridge"]],
    ["Varna Black Sea Static", ["Varna Seawall Postcards", "Sea Garden Lantern"]],
    ["Burgas Saltworks Fuse", ["Saltworks Morning Bell", "Burgas Lake Stilts"]],
    ["Ruse Danube Postcards", ["Ruse Riverfront Echo", "Danube Bridge Lantern"]],
    ["Stara Zagora Linden Signal", ["Linden Street Choir", "Stara Zagora Sundial"]],
    ["Veliko Tarnovo Yantra Bell", ["Tarnovo Hill Fortress", "Yantra River Bend"]],
    ["Bansko Pine Radio", ["Bansko Gondola Song", "Pine Lodge Fuse"]],
    ["Nessebar Windmill Postcards", ["Old Nessebar Alley", "Windmill Hill Lantern"]],
    ["Rose Valley Dawn Choir", ["Rose Valley Harvest", "Kazanlak Copper Bell"]]
  ]],
  // Ukrainian rock
  ["UKR", [
    ["Kyiv Podil Lantern", ["Podil Courtyard Bell", "Kyiv Chestnut Morning"]],
    ["Lviv Rynok Lantern", ["Lviv Cobblestone Choir", "Rynok Square Clock"]],
    ["Odesa Port Lantern", ["Odesa Seawall Steps", "Black Sea Port Glow"]],
    ["Kharkiv Metro Echo", ["Kharkiv Mirror Fountain", "Metro Hall Lantern"]],
    ["Dnipro Steelworks Choir", ["Dnipro River Bridge", "Steelworks Night Bell"]],
    ["Zaporizhzhia River Lights", ["Khortytsia Oak Trail", "Dnieper Rapid Song"]],
    ["Vinnytsia Mural Postcards", ["Vinnytsia Mural Walk", "Southern Bug Lantern"]],
    ["Poltava Sunflower Static", ["Poltava Sunflower Field", "Steppe Clay Lantern"]],
    ["Chernihiv Desna Lantern", ["Desna River Bluff", "Chernihiv Bell Tower"]],
    ["Ternopil Pond Postcards", ["Ternopil Pond Bridge", "Ternopil Castle Lantern"]]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// Polish, Hungarian, Romanian, Bulgarian and Ukrainian rock.

// Vistula River garage rock, Krakow grooves and Baltic pier riffs.
const POL_PATTERNS = {
  POL_EM: EXPANSION83_PATTERNS.Dm1,
  POL_AM: EXPANSION83_PATTERNS.JP_AM,
  POL_G: EXPANSION83_PATTERNS.C1,
  POL_D: EXPANSION83_PATTERNS.D1,
  POL_DM: EXPANSION83_PATTERNS.JP_ALT2,
  POL_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  POL_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  POL_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  POL_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Danube bend garage rock, Great Plain grooves and Buda hill riffs.
const HUN_PATTERNS = {
  HUN_EM: EXPANSION83_PATTERNS.Dm1,
  HUN_AM: EXPANSION83_PATTERNS.JP_AM,
  HUN_G: EXPANSION83_PATTERNS.C1,
  HUN_D: EXPANSION83_PATTERNS.D1,
  HUN_DM: EXPANSION83_PATTERNS.JP_ALT2,
  HUN_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  HUN_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  HUN_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  HUN_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Carpathian garage rock, Bucharest grooves and Black Sea riffs.
const ROM_PATTERNS = {
  ROM_EM: EXPANSION83_PATTERNS.Dm1,
  ROM_AM: EXPANSION83_PATTERNS.JP_AM,
  ROM_G: EXPANSION83_PATTERNS.C1,
  ROM_D: EXPANSION83_PATTERNS.D1,
  ROM_DM: EXPANSION83_PATTERNS.JP_ALT2,
  ROM_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  ROM_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  ROM_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  ROM_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Balkan garage rock, Black Sea grooves and Thracian plain riffs.
const BUL_PATTERNS = {
  BUL_EM: EXPANSION83_PATTERNS.Dm1,
  BUL_AM: EXPANSION83_PATTERNS.JP_AM,
  BUL_G: EXPANSION83_PATTERNS.C1,
  BUL_D: EXPANSION83_PATTERNS.D1,
  BUL_DM: EXPANSION83_PATTERNS.JP_ALT2,
  BUL_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  BUL_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  BUL_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  BUL_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Dnieper garage rock, Carpathian grooves and Black Sea riffs.
const UKR_PATTERNS = {
  UKR_EM: EXPANSION83_PATTERNS.Dm1,
  UKR_AM: EXPANSION83_PATTERNS.JP_AM,
  UKR_G: EXPANSION83_PATTERNS.C1,
  UKR_D: EXPANSION83_PATTERNS.D1,
  UKR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  UKR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  UKR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  UKR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  UKR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION121_PATTERNS = {
  ...POL_PATTERNS,
  ...HUN_PATTERNS,
  ...ROM_PATTERNS,
  ...BUL_PATTERNS,
  ...UKR_PATTERNS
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

export const EXPANSION121_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION121_PATTERNS[pattern];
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

export const EXPANSION121_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
