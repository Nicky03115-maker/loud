// Catalog definitions for the 100 songs added in the hundred-and-seventeenth
// library expansion (song batch 115). Spread across five fresh lanes:
// Atlanta rock (20 songs, 10 bands); Miami rock (20 songs, 10 bands);
// Houston rock (20 songs, 10 bands); Dallas rock (20 songs, 10 bands);
// and Phoenix rock (20 songs, 10 bands). All 50 bands are new to the
// library. Every band and song title was checked against the full library
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Atlanta rock (Atlanta, Georgia)
  ['ATL', [
    ["Peachtree Static", ["Ponce Ember", "Krog Street Rain"]],
    ["Little Five Fuse", ["Euclid Avenue Neon", "Moreland Porch Light"]],
    ["Cabbagetown Cinder", ["Estoria Street Dusk", "Reinhardt Row Fog"]],
    ["Old Fourth Echo", ["Auburn Avenue Hum", "Edgewood Corner"]],
    ["Sweet Auburn Signal", ["Fort Street Dawn", "Bell Street Lantern"]],
    ["Piedmont Pulse", ["Piedmont Park Mist", "10th Street Glow"]],
    ["Kirkwood Cadence", ["Hosea Williams Dusk", "Boulevard Heights Rain"]],
    ["Grant Park Glow", ["Zoo Atlanta Corner", "Cherokee Avenue Dawn"]],
    ["West End Wire", ["Ralph David Abernathy Glow", "Lee Street Dusk"]],
    ["Chattahoochee Chime", ["Riverside Bend", "Bolton Road Fog"]]
  ]],
  // Miami rock (Miami, Florida)
  ['MIA', [
    ["Ocean Drive Echo", ["Collins Avenue Dusk", "Lummus Park Rain"]],
    ["Wynwood Wire", ["Northwest 2nd Avenue Neon", "Mural Wall Glow"]],
    ["Little Havana Static", ["Calle Ocho Fog", "Domino Park Dawn"]],
    ["Brickell Beat", ["Brickell Avenue Rain", "Mary Brickell Corner"]],
    ["Coconut Grove Cinder", ["CocoWalk Dusk", "Bayshore Drive Glow"]],
    ["Coral Gables Chime", ["Miracle Mile Neon", "Biltmore Corner"]],
    ["Key Biscayne Tide", ["Crandon Park Dusk", "Cape Florida Dawn"]],
    ["Hialeah Hum", ["Palm Avenue Porch", "Okeechobee Dusk"]],
    ["Little Haiti Lantern", ["NE 2nd Avenue Rain", "Caribbean Marketplace Glow"]],
    ["Surfside Signal", ["Harding Avenue Dawn", "North Shore Fog"]]
  ]],
  // Houston rock (Houston, Texas)
  ['HOU', [
    ["Montrose Moan", ["Westheimer Dusk", "Dunlavy Garden Rain"]],
    ["Heights Hymn", ["19th Street Neon", "Studewood Porch"]],
    ["Buffalo Bayou Beat", ["Allen Parkway Fog", "Sabine Street Dawn"]],
    ["EaDo Echo", ["St. Emanuel Dusk", "Navigation Boulevard Glow"]],
    ["Third Ward Tide", ["Emancipation Avenue Rain", "Cleburne Street Dusk"]],
    ["Museum District Mist", ["Hermann Park Dawn", "Fannin Street Glow"]],
    ["East End Ember", ["Harrisburg Dusk", "Canal Street Fog"]],
    ["Space City Static", ["NASA Parkway Neon", "Clear Lake Rain"]],
    ["Bayou City Bell", ["Market Square Dawn", "Commerce Street Porch"]],
    ["Sabine Street Signal", ["Buffalo Bayou Bend", "Washington Avenue Dusk"]]
  ]],
  // Dallas rock (Dallas, Texas)
  ['DAL', [
    ["Deep Ellum Echo", ["Elm Street Neon", "Canton Street Dusk"]],
    ["Oak Cliff Orbit", ["Bishop Avenue Rain", "Jefferson Boulevard Glow"]],
    ["Bishop Arts Bell", ["Davis Street Dawn", "Eighth Street Porch"]],
    ["Lower Greenville Lullaby", ["Lowest Greenville Dusk", "Vickery Boulevard Fog"]],
    ["Lakewood Locomotive", ["Gaston Avenue Glow", "White Rock Rain"]],
    ["Katy Trail Cadence", ["Sylvan Avenue Dusk", "Turtle Creek Dawn"]],
    ["Trinity Groves Tide", ["Sylvan Thirty Neon", "Margaret Hunt Hill Mist"]],
    ["Fair Park Fuse", ["Grand Avenue Porch", "Cotton Bowl Dusk"]],
    ["Preston Hollow Pulse", ["Walnut Hill Lane Rain", "Hillcrest Road Glow"]],
    ["South Dallas Signal", ["Malcolm X Boulevard Dusk", "Cedar Crest Dawn"]]
  ]],
  // Phoenix rock (Phoenix, Arizona)
  ['PHX', [
    ["Camelback Cadence", ["Echo Canyon Dusk", "Camelback Road Glow"]],
    ["Roosevelt Row Rhythm", ["Roosevelt Street Neon", "First Friday Rain"]],
    ["Tempe Town Tide", ["Mill Avenue Porch", "Town Lake Dusk"]],
    ["Arcadia Ember", ["44th Street Dawn", "Camelback Greenbelt Glow"]],
    ["Melrose Mist", ["7th Avenue Neon", "Indian School Dusk"]],
    ["Coronado Chime", ["12th Street Porch", "Virginia Avenue Rain"]],
    ["Encanto Echo", ["Encanto Park Dawn", "15th Avenue Glow"]],
    ["Ahwatukee Attic", ["Chandler Boulevard Dusk", "Desert Foothills Fog"]],
    ["Old Town Orbit", ["Scottsdale Road Neon", "Second Street Glow"]],
    ["South Mountain Signal", ["Central Avenue Dusk", "Baseline Road Dawn"]]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// Georgia garage rock, Biscayne grooves, Bayou City riffs, Trinity River
// strums and Sonoran rock.

// Peachtree Street garage rock, BeltLine grooves and Georgia riffs.
const ATL_PATTERNS = {
  ATL_EM: EXPANSION83_PATTERNS.Dm1,
  ATL_AM: EXPANSION83_PATTERNS.JP_AM,
  ATL_G: EXPANSION83_PATTERNS.C1,
  ATL_D: EXPANSION83_PATTERNS.D1,
  ATL_DM: EXPANSION83_PATTERNS.JP_ALT2,
  ATL_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  ATL_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  ATL_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  ATL_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Ocean Drive garage rock, Little Havana grooves and Biscayne riffs.
const MIA_PATTERNS = {
  MIA_EM: EXPANSION83_PATTERNS.Dm1,
  MIA_AM: EXPANSION83_PATTERNS.JP_AM,
  MIA_G: EXPANSION83_PATTERNS.C1,
  MIA_D: EXPANSION83_PATTERNS.D1,
  MIA_DM: EXPANSION83_PATTERNS.JP_ALT2,
  MIA_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  MIA_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  MIA_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  MIA_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Montrose garage rock, Bayou City grooves and Space City riffs.
const HOU_PATTERNS = {
  HOU_EM: EXPANSION83_PATTERNS.Dm1,
  HOU_AM: EXPANSION83_PATTERNS.JP_AM,
  HOU_G: EXPANSION83_PATTERNS.C1,
  HOU_D: EXPANSION83_PATTERNS.D1,
  HOU_DM: EXPANSION83_PATTERNS.JP_ALT2,
  HOU_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  HOU_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  HOU_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  HOU_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Deep Ellum garage rock, Oak Cliff grooves and Trinity River riffs.
const DAL_PATTERNS = {
  DAL_EM: EXPANSION83_PATTERNS.Dm1,
  DAL_AM: EXPANSION83_PATTERNS.JP_AM,
  DAL_G: EXPANSION83_PATTERNS.C1,
  DAL_D: EXPANSION83_PATTERNS.D1,
  DAL_DM: EXPANSION83_PATTERNS.JP_ALT2,
  DAL_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  DAL_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  DAL_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  DAL_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Camelback garage rock, Roosevelt Row grooves and Sonoran riffs.
const PHX_PATTERNS = {
  PHX_EM: EXPANSION83_PATTERNS.Dm1,
  PHX_AM: EXPANSION83_PATTERNS.JP_AM,
  PHX_G: EXPANSION83_PATTERNS.C1,
  PHX_D: EXPANSION83_PATTERNS.D1,
  PHX_DM: EXPANSION83_PATTERNS.JP_ALT2,
  PHX_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  PHX_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  PHX_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  PHX_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION117_PATTERNS = {
  ...ATL_PATTERNS,
  ...MIA_PATTERNS,
  ...HOU_PATTERNS,
  ...DAL_PATTERNS,
  ...PHX_PATTERNS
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

export const EXPANSION117_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION117_PATTERNS[pattern];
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

export const EXPANSION117_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
