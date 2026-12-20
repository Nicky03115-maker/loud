// Catalog definitions for the 100 songs added in the hundred-and-fourteenth
// library expansion (song batch 112). Spread across five fresh lanes:
// New Jersey rock (20 songs, 10 bands); Ohio rock (20 songs, 10 bands);
// Bay Area rock (20 songs, 10 bands); Pacific Northwest rock (20 songs, 10 bands);
// and Florida rock (20 songs, 10 bands). All 50 bands are new to the
// library. Every band and song title was checked against the full library
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // New Jersey rock (New Jersey)
  ['NJR', [
    ["Raritan Rivermouth", ['Perth Amboy Porchlight', 'Sayreville Steel Bridge']],
    ["Asbury Attic", ['Boardwalk Winter Rain', 'Convention Hall Corner']],
    ["Hoboken Hatch", ['Washington Street Window', 'Castle Point Fog']],
    ["Montclair Magnet", ['Bloomfield Avenue Hum', 'Weequahic Park Dusk']],
    ["Pine Barrens Pulse", ['Batsto Village Glow', 'Wharton Forest Mist']],
    ["Newark Neon", ['Ironbound Afterglow', 'Passaic River Rumble']],
    ["Morristown Mile", ['Green Village Road', 'Jockey Hollow Dawn']],
    ["Jersey Shore Static", ['Seaside Heights Rain', 'Barnegat Light Fog']],
    ["Garden State Ghost", ['Turnpike Lantern', 'Delaware Water Gap']],
    ["Camden Cinder", ['Cooper River Bridge', 'Collingswood Porch']]
  ]],
  // Ohio rock (Ohio)
  ['OHR', [
    ["Cuyahoga Cinder", ['Flats Underpass Glow', 'Watterson Road Rail']],
    ["Euclid Avenue Echo", ['Playhouse Square Neon', 'East Fourth Street Rain']],
    ["Buckeye Blacktop", ['High Street Arcade', 'Short North Window']],
    ["Queen City Quarry", ['Over-the-Rhine Porch', 'Covington Bridge Fog']],
    ["Miami Valley Mist", ['Fifth Street Dayton', 'Carillon Park Dawn']],
    ["Toledo Terminal", ['Maumee River Bend', 'Glass City Glow']],
    ["Akron Afterglow", ['Highland Square Hum', 'Canal Park Lantern']],
    ["Youngstown Yonder", ['Mill Creek Park Fog', 'Steel Valley Shade']],
    ["Mansfield Millstone", ['Richland County Rain', 'Pleasant Hill Lake']],
    ["Canton Cadence", ['Market Avenue North', 'McKinley Monument Dawn']]
  ]],
  // Bay Area rock (San Francisco Bay Area, California)
  ['BAR', [
    ["Embarcadero Echo", ['Ferry Building Fog', 'Market Street Cable']],
    ["Mission District Moan", ['Valencia Street Neon', 'Dolores Park Dusk']],
    ["Oakland Overpass", ['Lake Merritt Lantern', 'Broadway Avenue Rail']],
    ["Berkeley Bellow", ['Telegraph Avenue Hum', 'Fourth Street Porch']],
    ["San Jose Static", ['Santana Row Shade', 'Guadalupe River Park']],
    ["Sausalito Signal", ['Bridgeway Fog', 'Marin Headlands Dawn']],
    ["Haight Street Hymn", ['Buena Vista Window', 'Cole Valley Corner']],
    ["Vallejo Vortex", ['Mare Island Dusk', 'Napa River Rail']],
    ["Palo Alto Pulse", ['El Camino Real', 'Stanford Oval Dawn']],
    ["Half Moon Bay Howl", ['Main Street Tides', 'Pillar Point Harbor']]
  ]],
  // Pacific Northwest rock (Pacific Northwest)
  ['PNR', [
    ["Columbia Gorge Glow", ['Multnomah Mist', 'Hood River Rail']],
    ["Fremont Fog", ['Ship Canal Bridge', 'Ballard Lock Dawn']],
    ["Capitol Hill Cinder", ['Pine Street Porch', 'Volunteer Park Dusk']],
    ["Rainier Rivermouth", ['Puyallup Valley Rain', 'Tacoma Narrows Dusk']],
    ["Willamette Whistle", ['Hawthorne Bridge Hum', 'Alberta Street Arts']],
    ["Bellingham Bellow", ['Fairhaven Boardwalk', 'Chuckanut Drive Fog']],
    ["Spokane Static", ['Riverfront Park Glow', 'Monroe Street Bridge']],
    ["Olympia Overcast", ['Puget Sound Dusk', 'Capitol Lake Rain']],
    ["Eugene Echo", ['Willamette River Path', 'Skinner Butte Dawn']],
    ["Hood Canal Howl", ['Bainbridge Ferry Fog', 'Poulsbo Harbor Glow']]
  ]],
  // Florida rock (Florida)
  ['FLR', [
    ["Biscayne Brawler", ['Coconut Grove Rain', 'Calle Ocho Glow']],
    ["Ybor City Yell", ['Seventh Avenue Hum', 'Gasparilla Dawn']],
    ["Jacksonville Jetty", ['St. Johns River Bend', 'Riverside Porch']],
    ["Orlando Orbit", ['Ivanhoe Village Glow', 'Lake Eola Dusk']],
    ["Tampa Terminal", ['Hillsborough River Mist', 'Bayshore Boulevard']],
    ["Gainesville Gate", ['University Avenue Hum', 'Paynes Prairie Dusk']],
    ["Sarasota Signal", ['Ringling Bridge Dawn', 'Siesta Key Sand']],
    ["St. Augustine Static", ['Spanish Quarter Lantern', 'Matanzas River Mist']],
    ["Tallahassee Tide", ['Apalachee Parkway', 'Cascades Park Dusk']],
    ["Pompano Pulse", ['Atlantic Pier Rain', 'Fort Lauderdale Canal']]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// Raritan River garage rock, Shore grooves and Garden State riffs.
const NJR_PATTERNS = {
  NJR_EM: EXPANSION83_PATTERNS.Dm1,
  NJR_AM: EXPANSION83_PATTERNS.JP_AM,
  NJR_G: EXPANSION83_PATTERNS.C1,
  NJR_D: EXPANSION83_PATTERNS.D1,
  NJR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  NJR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  NJR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  NJR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  NJR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Lake Erie garage rock, Rust Belt grooves and Buckeye riffs.
const OHR_PATTERNS = {
  OHR_EM: EXPANSION83_PATTERNS.Dm1,
  OHR_AM: EXPANSION83_PATTERNS.JP_AM,
  OHR_G: EXPANSION83_PATTERNS.C1,
  OHR_D: EXPANSION83_PATTERNS.D1,
  OHR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  OHR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  OHR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  OHR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  OHR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Mission District garage rock, East Bay grooves and Bay Bridge riffs.
const BAR_PATTERNS = {
  BAR_EM: EXPANSION83_PATTERNS.Dm1,
  BAR_AM: EXPANSION83_PATTERNS.JP_AM,
  BAR_G: EXPANSION83_PATTERNS.C1,
  BAR_D: EXPANSION83_PATTERNS.D1,
  BAR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  BAR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  BAR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  BAR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  BAR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Puget Sound garage rock, rain-city grooves and Cascade riffs.
const PNR_PATTERNS = {
  PNR_EM: EXPANSION83_PATTERNS.Dm1,
  PNR_AM: EXPANSION83_PATTERNS.JP_AM,
  PNR_G: EXPANSION83_PATTERNS.C1,
  PNR_D: EXPANSION83_PATTERNS.D1,
  PNR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  PNR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  PNR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  PNR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  PNR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Sunshine State garage rock, Gulf grooves and Atlantic riffs.
const FLR_PATTERNS = {
  FLR_EM: EXPANSION83_PATTERNS.Dm1,
  FLR_AM: EXPANSION83_PATTERNS.JP_AM,
  FLR_G: EXPANSION83_PATTERNS.C1,
  FLR_D: EXPANSION83_PATTERNS.D1,
  FLR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  FLR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  FLR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  FLR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  FLR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION114_PATTERNS = {
  ...NJR_PATTERNS,
  ...OHR_PATTERNS,
  ...BAR_PATTERNS,
  ...PNR_PATTERNS,
  ...FLR_PATTERNS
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

export const EXPANSION114_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION114_PATTERNS[pattern];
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

export const EXPANSION114_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
