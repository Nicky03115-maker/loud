// Catalog definitions for the 100 songs added in the hundred-and-twenty-third
// library expansion (song batch 123). Spread across five fresh lanes:
// Puerto Rican rock (20 songs, 10 bands); Cuban rock (20 songs, 10 bands);
// Dominican rock (20 songs, 10 bands); Hawaiian rock (20 songs, 10 bands);
// and Alaskan rock (20 songs, 10 bands). All 50 bands are new to the
// library. Every band and song title was checked against the full library
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Puerto Rican rock
  ["PR", [
    ["Old San Juan Tide Bell", ["Harbor Gate at Dusk", "Blue Cobblestone Echo"]],
    ["Condado Window Radio", ["Condado Surf Morning", "Balcony Light in Rain"]],
    ["El Yunque Cloud Choir", ["Rainforest Ridge Lantern", "Mist on the Ridge"]],
    ["Ponce Firehouse Static", ["Ponce Red Tile Glow", "Plaza Firehouse Bell"]],
    ["Rincon Point Fuse", ["Rincon Point Lantern", "West Coast Swell Song"]],
    ["Culebra Reef Echo", ["Culebra Reef Postcards", "Flamenco Sand Morning"]],
    ["Vieques Night Bay Radio", ["Bio Bay Night Glow", "Vieques Pier Lantern"]],
    ["Mayaguez Coffee Bell", ["Mayaguez Plaza Postcards", "Mountain Coffee Fuse"]],
    ["Arecibo Karst Lantern", ["Arecibo Arch Morning", "Karst Hill Echo"]],
    ["Loiza Drum Signal", ["Loiza Festival Static", "Coastal Drum Choir"]]
  ]],
  // Cuban rock
  ["CU", [
    ["Old Havana Rooftop Signal", ["Havana Seawall Glow", "Old Rooftop Lantern"]],
    ["Vedado Avenue Radio", ["Vedado Avenue Postcards", "Night Window Signal"]],
    ["Trinidad Bell Tower Choir", ["Trinidad Bell Tower", "Cobblestone Morning"]],
    ["Santiago Bay Static", ["Santiago Harbor Lantern", "Bay Window Fuse"]],
    ["Varadero Reef Bell", ["Varadero Sand Postcards", "Varadero Pier Glow"]],
    ["Camaguey Courtyard Echo", ["Clay Jar Courtyard", "Camaguey Plaza Lantern"]],
    ["Holguin Hill Radio", ["Holguin Cross Morning", "Hilltop Window Glow"]],
    ["Cienfuegos Bay Lantern", ["Cienfuegos Pier Song", "Bay Gate Postcards"]],
    ["Vinales Valley Choir", ["Vinales Karst Morning", "Tobacco Field Glow"]],
    ["Baracoa Cocoa Signal", ["Baracoa Flat Hill", "Cocoa Grove Lantern"]]
  ]],
  // Dominican rock
  ["DO", [
    ["Santo Domingo Colonial Signal", ["Colonial Wall Glow", "Colonial Gate Postcards"]],
    ["Santiago Cigar Bell", ["Cigar Roller Morning", "Santiago Tobacco Lantern"]],
    ["Puerto Plata Boardwalk Static", ["Puerto Plata Pier Glow", "North Coast Boardwalk"]],
    ["La Romana Marina Choir", ["La Romana Marina Fuse", "Stone Village Postcards"]],
    ["Punta Cana Reef Radio", ["Palm Coast Morning", "Coral Reef Lantern"]],
    ["Jarabacoa Pine Echo", ["Mountain Pine Glow", "Jarabacoa Trail Song"]],
    ["Barahona Salt Lane Lantern", ["Barahona Salt Morning", "Larimar Blue Signal"]],
    ["Samana Whale Bay Fuse", ["Samana Bay Postcards", "Whale Bay Lantern"]],
    ["San Pedro Sugar Mill Bell", ["Sugar Mill Static", "San Pedro Cane Glow"]],
    ["Bani Dune Choir", ["Bani Sand Dune Morning", "Dune Ridge Postcards"]]
  ]],
  // Hawaiian rock
  ["HI", [
    ["Honolulu Tidal Signal", ["Honolulu Harbor Lantern", "Tidal Wall Postcards"]],
    ["Maui Cane Road Radio", ["Maui Cane Field Glow", "Road to Hana Postcards"]],
    ["Kauai Rain Bell", ["Kauai Red Dirt Morning", "Rain Ridge Choir"]],
    ["Hilo Bay Static", ["Hilo Bay Postcards", "Lava Rock Lantern"]],
    ["Kona Coffee Echo", ["Kona Slope Morning", "Coffee Grove Fuse"]],
    ["North Shore Swell Lantern", ["North Shore Dawn Glow", "Shorebreak Postcards"]],
    ["Molokai Cliff Fuse", ["Molokai Palms Morning", "Sea Cliff Lantern"]],
    ["Lanai Field Choir", ["Lanai Field Postcards", "Pineapple Dusk Glow"]],
    ["Waimea Canyon Signal", ["Waimea Red Rock Song", "Canyon Lookout Static"]],
    ["Puna Lava Radio", ["Puna Night Glow", "Lava Field Lantern"]]
  ]],
  // Alaskan rock
  ["AK", [
    ["Anchorage Bore Tide Signal", ["Anchorage Inlet Glow", "Bore Tide Lantern"]],
    ["Fairbanks Aurora Radio", ["Aurora Night Postcards", "Fairbanks Frost Fuse"]],
    ["Juneau Glacier Bell", ["Juneau Ice Wall Morning", "Glacier Bay Lantern"]],
    ["Sitka Spruce Choir", ["Sitka Rain Coast Postcards", "Spruce Island Glow"]],
    ["Nome Tundra Static", ["Nome Tundra Morning", "Bering Wind Lantern"]],
    ["Kodiak Bear Bay Echo", ["Kodiak Harbor Fuse", "Bear Bay Postcards"]],
    ["Homer Spit Lantern", ["Homer Spit Morning", "Cook Inlet Song"]],
    ["Seward Icefield Fuse", ["Seward Mountain Glow", "Icefield Postcards"]],
    ["Talkeetna River Signal", ["Talkeetna Rail Lantern", "River Bend Morning"]],
    ["Utqiagvik Ice Ridge Radio", ["Utqiagvik Ice Ridge Postcards", "Arctic Coast Glow"]]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// Puerto Rican, Cuban, Dominican, Hawaiian and Alaskan rock.

// San Juan garage rock, mountain rain grooves and Caribbean coast riffs.
const PR_PATTERNS = {
  PR_EM: EXPANSION83_PATTERNS.Dm1,
  PR_AM: EXPANSION83_PATTERNS.JP_AM,
  PR_G: EXPANSION83_PATTERNS.C1,
  PR_D: EXPANSION83_PATTERNS.D1,
  PR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  PR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  PR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  PR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  PR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Havana rooftop rock, bay grooves and courtyard riffs.
const CU_PATTERNS = {
  CU_EM: EXPANSION83_PATTERNS.Dm1,
  CU_AM: EXPANSION83_PATTERNS.JP_AM,
  CU_G: EXPANSION83_PATTERNS.C1,
  CU_D: EXPANSION83_PATTERNS.D1,
  CU_DM: EXPANSION83_PATTERNS.JP_ALT2,
  CU_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  CU_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  CU_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  CU_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Colonial wall rock, mountain pine grooves and reef riffs.
const DO_PATTERNS = {
  DO_EM: EXPANSION83_PATTERNS.Dm1,
  DO_AM: EXPANSION83_PATTERNS.JP_AM,
  DO_G: EXPANSION83_PATTERNS.C1,
  DO_D: EXPANSION83_PATTERNS.D1,
  DO_DM: EXPANSION83_PATTERNS.JP_ALT2,
  DO_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  DO_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  DO_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  DO_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Honolulu harbor rock, island rain grooves and volcano riffs.
const HI_PATTERNS = {
  HI_EM: EXPANSION83_PATTERNS.Dm1,
  HI_AM: EXPANSION83_PATTERNS.JP_AM,
  HI_G: EXPANSION83_PATTERNS.C1,
  HI_D: EXPANSION83_PATTERNS.D1,
  HI_DM: EXPANSION83_PATTERNS.JP_ALT2,
  HI_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  HI_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  HI_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  HI_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Anchorage inlet rock, glacier grooves and tundra riffs.
const AK_PATTERNS = {
  AK_EM: EXPANSION83_PATTERNS.Dm1,
  AK_AM: EXPANSION83_PATTERNS.JP_AM,
  AK_G: EXPANSION83_PATTERNS.C1,
  AK_D: EXPANSION83_PATTERNS.D1,
  AK_DM: EXPANSION83_PATTERNS.JP_ALT2,
  AK_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  AK_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  AK_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  AK_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION123_PATTERNS = {
  ...PR_PATTERNS,
  ...CU_PATTERNS,
  ...DO_PATTERNS,
  ...HI_PATTERNS,
  ...AK_PATTERNS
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

export const EXPANSION123_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION123_PATTERNS[pattern];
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

export const EXPANSION123_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
