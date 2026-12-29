// Catalog definitions for the 100 songs added in the hundred-and-thirteenth
// library expansion (song batch 111). Spread across five fresh lanes:
// Philadelphia rock (20 songs, 10 bands); Pittsburgh rock (20 songs, 10 bands);
// New Orleans rock (20 songs, 10 bands); Kansas City rock (20 songs, 10 bands);
// and Twin Cities rock (20 songs, 10 bands). All 50 bands are new to the
// library. Every band and song title was checked against the full library
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Philadelphia rock (Philadelphia, Pennsylvania)
  ['PHL', [
    ["Liberty Bell Blacktop", ['Chestnut Street Static', 'Schuylkill River Shade']],
    ["South Street Sparrow", ['Queen Village Porch', 'Italian Market Rain']],
    ["Fishtown Freight", ['Frankford Avenue Fade', 'Girard Avenue Glow']],
    ["Kensington Kestrel", ['Front Street Foundry', 'Lehigh Avenue Lamp']],
    ["Rittenhouse Riot", ['Walnut Street Window', 'Locust Street Lantern']],
    ["Manayunk Millstone", ['Main Street Hill Climb', 'Schuylkill Canal Dust']],
    ["Germantown Gate", ['Germantown Avenue Hum', 'Wissahickon Creek Mist']],
    ["Passyunk Prowler", ['East Passyunk Echo', 'Pat\'s Corner Neon']],
    ["Delaware Drifter", ['Penn\'s Landing Fog', 'Ben Franklin Bridge Beat']],
    ["Broad Street Bloom", ['City Hall Tower Glow', 'South Philly Sidewalk']]
  ]],
  // Pittsburgh rock (Pittsburgh, Pennsylvania)
  ['PIT', [
    ["Steel City Siren", ['Liberty Avenue Steel', 'Smithfield Street Steam']],
    ["Strip District Static", ['Penn Avenue Produce Row', 'Smallman Street Morning']],
    ["Mount Washington Mist", ['Grandview Overlook', 'Duquesne Incline Hum']],
    ["Lawrenceville Lantern", ['Butler Street Brick', 'Allegheny River Rain']],
    ["South Side Slag", ['Carson Street Crawl', 'East Carson Echo']],
    ["Braddock Brickwork", ['Braddock Avenue Fade', 'Edgar Thomson Works']],
    ["Squirrel Hill Shade", ['Forbes Avenue Footlights', 'Murray Avenue Mist']],
    ["Oakland Overcast", ['Fifth Avenue Corner', 'Panther Hollow Road']],
    ["North Shore Noise", ['Point State Park Dawn', 'Roberto Clemente Bridge']],
    ["Hazelwood Hymn", ['Second Avenue Slope', 'Youghiogheny Bend']]
  ]],
  // New Orleans rock (New Orleans, Louisiana)
  ['NOL', [
    ["Crescent City Cinder", ['Canal Street Lantern', 'Decatur Street Drift']],
    ["Frenchmen Fuse", ['Frenchmen Street Fade', 'Marigny Porch Light']],
    ["Treme Tremolo", ['Esplanade Avenue Echo', 'Bayou Road Shade']],
    ["Magazine Street Moan", ['Magazine Street Rain', 'Audubon Park Dusk']],
    ["Basin Street Brawler", ['Basin Street Bell', 'Rampart Street Rumble']],
    ["Bayou St. John Blues", ['Bayou St. John Mist', 'Carrollton Avenue Glow']],
    ["Algiers Afterglow", ['Opelousas Avenue Hum', 'Mississippi River Bend']],
    ["Mid-City Magnet", ['Jefferson Davis Parkway', 'City Park Oak Shade']],
    ["Bywater Bell", ['Piety Street Whistle', 'St. Claude Avenue Steam']],
    ["Garden District Ghost", ['St. Charles Streetcar', 'Washington Avenue Rain']]
  ]],
  // Kansas City rock (Kansas City, Missouri)
  ['KC', [
    ["Country Club Cadence", ['Main Street Midtown', 'Westport Road Neon']],
    ["Westport Wire", ['Broadway Boulevard Hum', 'Penn Valley Park Dusk']],
    ["Crossroads Cinder", ['18th Street Rail', 'Wyandotte Street Window']],
    ["River Market Rumble", ['City Market Awning', 'Missouri River Fog']],
    ["Troost Avenue Thunder", ['Troost Avenue Rain', 'Linwood Boulevard Lamp']],
    ["Brookside Bellow", ['63rd Street Porch', 'Brookside Boulevard Glow']],
    ["Strawberry Hill Static", ['Minnesota Avenue Bend', 'Kansas Avenue Hill']],
    ["Plaza Lantern", ['Country Club Plaza Glow', 'Brush Creek Bridge']],
    ["Northeast Neon", ['Independence Avenue Hum', 'Gladstone Boulevard Dusk']],
    ["Union Station Echo", ['Union Station Hall', 'Liberty Memorial Dawn']]
  ]],
  // Twin Cities rock (Minneapolis and St. Paul, Minnesota)
  ['TWN', [
    ["Minneapolis Midnight", ['Hennepin Avenue Hum', 'Nicollet Mall Neon']],
    ["St. Paul Static", ['Summit Avenue Shade', 'Grand Avenue Glow']],
    ["Northeast Porch", ['Central Avenue Corner', 'Boom Island Bench']],
    ["Uptown Underpass", ['Lake Street Light', 'Hennepin-Lake Window']],
    ["Dinkytown Drifter", ['Fourth Street Southeast', 'Washington Avenue Bridge']],
    ["North Loop Noise", ['Washington Avenue North', 'Stone Arch Bridge Mist']],
    ["Lakewood Lantern", ['East Lake Street Rain', 'Minnehaha Creek Bend']],
    ["Cathedral Hill Choir", ['Selby Avenue Slope', 'Cathedral Dome Glow']],
    ["Midway Mile", ['University Avenue Rail', 'Snelling Avenue Rain']],
    ["Northside Nightjar", ['West Broadway Avenue', 'Plymouth Avenue Porch']]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// Liberty Bell garage rock, South Street grooves and Schuylkill riffs.
const PHL_PATTERNS = {
  PHL_EM: EXPANSION83_PATTERNS.Dm1,
  PHL_AM: EXPANSION83_PATTERNS.JP_AM,
  PHL_G: EXPANSION83_PATTERNS.C1,
  PHL_D: EXPANSION83_PATTERNS.D1,
  PHL_DM: EXPANSION83_PATTERNS.JP_ALT2,
  PHL_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  PHL_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  PHL_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  PHL_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Steel City garage rock, riverside grooves and Rust Belt riffs.
const PIT_PATTERNS = {
  PIT_EM: EXPANSION83_PATTERNS.Dm1,
  PIT_AM: EXPANSION83_PATTERNS.JP_AM,
  PIT_G: EXPANSION83_PATTERNS.C1,
  PIT_D: EXPANSION83_PATTERNS.D1,
  PIT_DM: EXPANSION83_PATTERNS.JP_ALT2,
  PIT_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  PIT_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  PIT_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  PIT_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Crescent City garage rock, riverfront grooves and bayou riffs.
const NOL_PATTERNS = {
  NOL_EM: EXPANSION83_PATTERNS.Dm1,
  NOL_AM: EXPANSION83_PATTERNS.JP_AM,
  NOL_G: EXPANSION83_PATTERNS.C1,
  NOL_D: EXPANSION83_PATTERNS.D1,
  NOL_DM: EXPANSION83_PATTERNS.JP_ALT2,
  NOL_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  NOL_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  NOL_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  NOL_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Heartland garage rock, Crossroads grooves and Missouri riffs.
const KC_PATTERNS = {
  KC_EM: EXPANSION83_PATTERNS.Dm1,
  KC_AM: EXPANSION83_PATTERNS.JP_AM,
  KC_G: EXPANSION83_PATTERNS.C1,
  KC_D: EXPANSION83_PATTERNS.D1,
  KC_DM: EXPANSION83_PATTERNS.JP_ALT2,
  KC_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  KC_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  KC_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  KC_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// North Loop garage rock, Midway grooves and Mississippi riffs.
const TWN_PATTERNS = {
  TWN_EM: EXPANSION83_PATTERNS.Dm1,
  TWN_AM: EXPANSION83_PATTERNS.JP_AM,
  TWN_G: EXPANSION83_PATTERNS.C1,
  TWN_D: EXPANSION83_PATTERNS.D1,
  TWN_DM: EXPANSION83_PATTERNS.JP_ALT2,
  TWN_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  TWN_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  TWN_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  TWN_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION113_PATTERNS = {
  ...PHL_PATTERNS,
  ...PIT_PATTERNS,
  ...NOL_PATTERNS,
  ...KC_PATTERNS,
  ...TWN_PATTERNS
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

export const EXPANSION113_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION113_PATTERNS[pattern];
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

export const EXPANSION113_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
