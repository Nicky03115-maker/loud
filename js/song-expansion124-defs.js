// Catalog definitions for the 100 songs added in the hundred-and-twenty-fourth
// library expansion (song batch 124). Spread across five fresh lanes:
// Irish rock (20 songs, 10 bands); Welsh rock (20 songs, 10 bands);
// Norwegian rock (20 songs, 10 bands); Finnish rock (20 songs, 10 bands);
// and Icelandic rock (20 songs, 10 bands). All 50 bands are new to the
// library. Every band and song title was checked against the full library
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Irish rock
  ["IE", [
    ["Dublin Liffey Static", ["Liffey Quay Night Bus", "Temple Bar Window Fuse"]],
    ["Galway Bay Fiddle Echo", ["Galway Hooker Morning", "Claddagh Pier Lantern"]],
    ["Cork Harbor Bell", ["Cork Harbor Fog Line", "Shandon Steeple Glow"]],
    ["Belfast Shipyard Radio", ["Belfast Gantry Postcards", "Titanic Yard Morning"]],
    ["Sligo Sea Stack Choir", ["Sligo Sea Stack Dusk", "Benbulben Rain Song"]],
    ["Killarney Lakeside Signal", ["Killarney Mist Trail", "Muckross Gate Lantern"]],
    ["Derry Peace Wall Fuse", ["Derry Mural Morning", "Foyle Bridge Postcards"]],
    ["Wexford Harbor Lantern", ["Wexford Quay Glow", "Rosslare Wind Choir"]],
    ["Dingle Peninsula Echo", ["Dingle Harbor Song", "Slea Head Road Dusk"]],
    ["Waterford Crystal Bell", ["Waterford Glass Morning", "Suir River Postcards"]]
  ]],
  // Welsh rock
  ["WE", [
    ["Cardiff Bay Coal Signal", ["Cardiff Bay Postcards", "Tiger Bay Lantern"]],
    ["Swansea Copper Bell", ["Swansea Copper Glow", "Gower Beach Morning"]],
    ["Snowdon Slate Radio", ["Snowdon Pass Postcards", "Llanberis Quarry Dusk"]],
    ["Newport Docks Choir", ["Newport Dockside Song", "Tredegar House Glow"]],
    ["Aberystwyth Cliff Echo", ["Aberystwyth Pier Morning", "Cardigan Bay Lantern"]],
    ["Bangor Menai Fuse", ["Menai Strait Postcards", "Garth Pier Glow"]],
    ["Caernarfon Castle Slate", ["Caernarfon Wall Morning", "Castle Gate Lantern"]],
    ["Brecon Beacons Static", ["Brecon Ridge Postcards", "Pen y Fan Dusk"]],
    ["Wrexham Chapel Bell", ["Wrexham Chapel Glow", "Pontcysyllte Morning"]],
    ["Milford Haven Tide Lantern", ["Milford Haven Song", "Pembroke Coast Dusk"]]
  ]],
  // Norwegian rock
  ["NO", [
    ["Oslo Fjord Signal", ["Oslo Fjord Postcards", "Aker Brygge Glow"]],
    ["Bergen Seven Hills Radio", ["Bergen Rain Morning", "Bryggen Wharf Lantern"]],
    ["Trondheim Fjord Choir", ["Trondheim Pier Song", "Nidaros Bell Dusk"]],
    ["Stavanger Oil Rig Bell", ["Stavanger Harbor Glow", "Pulpit Rock Morning"]],
    ["Tromso Arctic Static", ["Tromso Polar Night", "Aurora Gate Postcards"]],
    ["Lofoten Cod Fuse", ["Lofoten Red Cabin", "Reine Fisherman Glow"]],
    ["Geiranger Cliff Lantern", ["Geiranger Fjord Morning", "Seven Sisters Falls"]],
    ["Kristiansand Skerry Echo", ["Kristiansand Harbor Song", "Skerry Coast Dusk"]],
    ["Narvik Iron Ore Signal", ["Narvik Winter Port", "Ofoten Rail Lantern"]],
    ["Alesund Art Nouveau Choir", ["Alesund Harbor Glow", "Sunnmore Peaks Morning"]]
  ]],
  // Finnish rock
  ["FI", [
    ["Helsinki Harbor Static", ["Helsinki Tram Glow", "Kauppatori Morning"]],
    ["Tampere Lakeside Bell", ["Tampere Lakeside Song", "Nokia Rapids Dusk"]],
    ["Turku Archipelago Choir", ["Turku Castle Lantern", "Aura River Postcards"]],
    ["Oulu Frozen Port Radio", ["Oulu Ice Road Morning", "Bothnian Bay Glow"]],
    ["Lapland Midnight Sun Fuse", ["Rovaniemi Crossing", "Arctic Circle Postcards"]],
    ["Savo Sauna Lantern", ["Savo Sauna Night", "Lake Saimaa Morning"]],
    ["Kuopio Puijo Echo", ["Kuopio Tower Glow", "Puijo Ridge Dusk"]],
    ["Vaasa Kvarken Signal", ["Vaasa Shore Postcards", "Kvarken Ice Song"]],
    ["Pori Yyteri Bell", ["Pori Sand Dune Morning", "Yyteri Beach Glow"]],
    ["Joensuu Karelia Lantern", ["Joensuu River Dusk", "Karelia Pine Postcards"]]
  ]],
  // Icelandic rock
  ["IS", [
    ["Reykjavik Lava Signal", ["Reykjavik Harbor Glow", "Laugavegur Night Postcards"]],
    ["Akureyri Glacier Bell", ["Akureyri Fjord Morning", "Eyjafjord Lantern"]],
    ["Vik Black Sand Radio", ["Vik Black Beach Song", "Reynisfjara Dusk"]],
    ["Geysir Steam Choir", ["Geysir Steam Morning", "Strokkur Eruption Glow"]],
    ["Jokulsarlon Ice Echo", ["Jokulsarlon Ice Wall", "Diamond Beach Postcards"]],
    ["Snaefellsnes Cliff Fuse", ["Snaefellsnes Morning", "Kirkjufell Lantern"]],
    ["Thingvellir Rift Lantern", ["Thingvellir Rift Dusk", "Silfra Water Glow"]],
    ["Westfjords Raven Static", ["Westfjords Cliff Song", "Isafjordur Harbor Morning"]],
    ["Heimaey Volcano Bell", ["Heimaey Lava Morning", "Vestmannaeyjar Glow"]],
    ["Myvatn Lake Choir", ["Myvatn Steam Dusk", "Dimmuborgir Postcards"]]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// Irish, Welsh, Norwegian, Finnish and Icelandic rock.

// Dublin pub rock, western coast grooves and sea-stack riffs.
const IE_PATTERNS = {
  IE_EM: EXPANSION83_PATTERNS.Dm1,
  IE_AM: EXPANSION83_PATTERNS.JP_AM,
  IE_G: EXPANSION83_PATTERNS.C1,
  IE_D: EXPANSION83_PATTERNS.D1,
  IE_DM: EXPANSION83_PATTERNS.JP_ALT2,
  IE_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  IE_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  IE_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  IE_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Cardiff valley rock, coastal grooves and slate quarry riffs.
const WE_PATTERNS = {
  WE_EM: EXPANSION83_PATTERNS.Dm1,
  WE_AM: EXPANSION83_PATTERNS.JP_AM,
  WE_G: EXPANSION83_PATTERNS.C1,
  WE_D: EXPANSION83_PATTERNS.D1,
  WE_DM: EXPANSION83_PATTERNS.JP_ALT2,
  WE_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  WE_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  WE_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  WE_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Oslo waterfront rock, fjord grooves and northern mountain riffs.
const NO_PATTERNS = {
  NO_EM: EXPANSION83_PATTERNS.Dm1,
  NO_AM: EXPANSION83_PATTERNS.JP_AM,
  NO_G: EXPANSION83_PATTERNS.C1,
  NO_D: EXPANSION83_PATTERNS.D1,
  NO_DM: EXPANSION83_PATTERNS.JP_ALT2,
  NO_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  NO_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  NO_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  NO_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Helsinki harbor rock, sauna-night grooves and lakeside riffs.
const FI_PATTERNS = {
  FI_EM: EXPANSION83_PATTERNS.Dm1,
  FI_AM: EXPANSION83_PATTERNS.JP_AM,
  FI_G: EXPANSION83_PATTERNS.C1,
  FI_D: EXPANSION83_PATTERNS.D1,
  FI_DM: EXPANSION83_PATTERNS.JP_ALT2,
  FI_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  FI_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  FI_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  FI_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Reykjavik lava rock, glacier grooves and North Atlantic riffs.
const IS_PATTERNS = {
  IS_EM: EXPANSION83_PATTERNS.Dm1,
  IS_AM: EXPANSION83_PATTERNS.JP_AM,
  IS_G: EXPANSION83_PATTERNS.C1,
  IS_D: EXPANSION83_PATTERNS.D1,
  IS_DM: EXPANSION83_PATTERNS.JP_ALT2,
  IS_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  IS_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  IS_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  IS_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION124_PATTERNS = {
  ...IE_PATTERNS,
  ...WE_PATTERNS,
  ...NO_PATTERNS,
  ...FI_PATTERNS,
  ...IS_PATTERNS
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

export const EXPANSION124_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION124_PATTERNS[pattern];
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

export const EXPANSION124_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
