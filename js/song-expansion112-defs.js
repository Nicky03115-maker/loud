// Catalog definitions for the 100 songs added in the hundred-and-twelfth library
// expansion (song batch 110). Spread across five lanes: Texas blues rock (20 songs,
// 10 bands); Detroit garage rock (20 songs, 10 bands); Chicago blues rock (20 songs,
// 10 bands); Appalachian rock (20 songs, 10 bands); and Nashville rock
// (20 songs, 10 bands). All 50 bands are new to the
// library. Every song was checked against the full library by artist and title
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Texas blues rock (Texas)
  ['TEX', [
    ["Austin Asphalt", ['Congress Avenue Heat', 'Colorado River Shuffle']],
    ["Dallas Driftwood", ['Trinity River Moan', 'Oak Cliff Porch Light']],
    ["San Antonio Soot", ['Alamo Plaza Dusk', 'Mission Stone Shade']],
    ["Houston Hush", ['Bayou Bend Headlights', 'Buffalo Bayou Steam']],
    ["Fort Worth Forge", ['Stockyards Rail Clang', 'Trinity Trail Dust']],
    ["Lubbock Lantern", ['Caprock Wind Howl', 'Cotton Field Moon']],
    ["El Paso Ember", ['Rio Grande Borderline', 'Franklin Mountain Glow']],
    ["Galveston Gale", ['Seawall Pier Rain', 'Strand Balcony Iron']],
    ["Amarillo Ash", ['Route 66 Neon', 'Palo Duro Canyon Echo']],
    ["Waco Willow", ['Brazos River Bend', 'Suspension Bridge Hum']]
  ]],
  // Detroit garage rock (Detroit, Michigan)
  ['DET', [
    ["Motor City Moth", ['Michigan Avenue Fade', 'Woodward Avenue Hum']],
    ["Hamtramck Hollow", ['Conant Street Static', 'Polish Hall Basement']],
    ["Corktown Cinder", ['Michigan Central Window', 'Train Station Dusk']],
    ["River Rouge Riot", ['Foundry Gate Clang', 'Zug Island Smoke']],
    ["Highland Park Howl", ['Model T Assembly Line', 'Woodward Avenue Light']],
    ["Belle Isle Breeze", ['Detroit River Ferry', 'Conservatory Glass House']],
    ["Eastern Market Echo", ['Shed Five Morning', 'Flower Stall Color']],
    ["Poletown Prowl", ['Dodge Main Gate', 'Van Dyke Avenue Rain']],
    ["Southwest Side Static", ['Vernor Highway Sign', 'Mexicantown Mural Wall']],
    ["Jefferson Jettison", ['Renaissance Center Glint', 'Detroit River Fog']]
  ]],
  // Chicago blues rock (Chicago, Illinois)
  ['CHI', [
    ["Chicago Cinder", ['South Side Shuffle', 'Lake Shore Wind']],
    ["Maxwell Street Mule", ['Maxwell Street Stomp', 'Halsted Street Lamp']],
    ["South Side Siren", ['Bronzeville Front Porch', '47th Street Transfer']],
    ["West Side Wire", ['Madison Street Crawl', 'Garfield Park Bench']],
    ["Blue Line Brawler", ['Dearborn Street Dive', 'Clark Street L Train']],
    ["Calumet Calico", ['Pullman Brick Row', 'Lake Calumet Rail']],
    ["Pilsen Porch", ['18th Street Mural', 'Cook County Sunset']],
    ["Wicker Park Wailer", ['Damen Avenue Rain', 'Milwaukee Avenue Neon']],
    ["Lakefront Lament", ['Ohio Street Beach', 'Navy Pier Fog']],
    ["Stockyard Sinner", ['Union Stock Yard Gate', 'Back of the Yards Bell']]
  ]],
  // Appalachian rock (Appalachia)
  ['APP', [
    ["Blue Ridge Blacktop", ['Clingmans Dome Mist', 'Newfound Gap Road']],
    ["Cumberland Crag", ['Cumberland Gap Wind', 'Laurel County Line']],
    ["Coal Camp Kettle", ['Miner\'s Lamp Glow', 'Tipple Track Dust']],
    ["Clinch Mountain Choir", ['Clinch River Bend', 'Pine Gap Crossing']],
    ["Shenandoah Shale", ['Shenandoah Fog', 'Skyline Drive Dawn']],
    ["Monongahela Mud", ['Three Rivers Bend', 'Steel Mill Shadow']],
    ["Great Smoky Static", ['Smoky Mountain Rain', 'Cherokee Orchard Trail']],
    ["Kanawha Kestrel", ['Kanawha River Bluff', 'Hawk\'s Nest Overlook']],
    ["Allegheny Echo", ['Allegheny Plateau Wind', 'Pittsburgh Incline']],
    ["Rhododendron Ridge", ['Dolly Sods Wind', 'Spruce Knob Peak']]
  ]],
  // Nashville rock (Nashville, Tennessee)
  ['NSH', [
    ["Nashville Neon", ['Broadway Neon Rain', 'Ryman Alley Hum']],
    ["East Nashville Echo", ['Five Points Porch Light', 'Eastland Avenue Rain']],
    ["Music Row Mirage", ['Music Row Morning', '16th Avenue Neon']],
    ["Cumberland Curfew", ['Cumberland River Bridge', 'Shelby Park Bench']],
    ["Printer's Alley Prowl", ['Printer\'s Alley Glow', 'Church Street Wire']],
    ["Bluebird Bluff", ['Bluebird Hill Road', 'Grassland Chapel Bell']],
    ["Honky Tonk Halo", ['Second Avenue Glitter', 'Demonbreun Street Door']],
    ["Gulch Glass Garage", ['Eleventh Avenue Steam', 'Rail Yard Turntable']],
    ["Donelson Drift", ['Percy Priest Lake', 'Stones River Bend']],
    ["Franklin Fade", ['Main Street Franklin Lamp', 'Natchez Trace Mist']]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// Lone Star garage rock, Austin grooves and Texas blues riffs.
const TEX_PATTERNS = {
  TEX_EM: EXPANSION83_PATTERNS.Dm1,
  TEX_AM: EXPANSION83_PATTERNS.JP_AM,
  TEX_G: EXPANSION83_PATTERNS.C1,
  TEX_D: EXPANSION83_PATTERNS.D1,
  TEX_DM: EXPANSION83_PATTERNS.JP_ALT2,
  TEX_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  TEX_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  TEX_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  TEX_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Motor City garage rock, Hamtramck grooves and Rust Belt riffs.
const DET_PATTERNS = {
  DET_EM: EXPANSION83_PATTERNS.Dm1,
  DET_AM: EXPANSION83_PATTERNS.JP_AM,
  DET_G: EXPANSION83_PATTERNS.C1,
  DET_D: EXPANSION83_PATTERNS.D1,
  DET_DM: EXPANSION83_PATTERNS.JP_ALT2,
  DET_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  DET_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  DET_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  DET_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Windy City blues rock, South Side grooves and Lake Shore riffs.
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

// Mountain garage rock, coal country grooves and Blue Ridge riffs.
const APP_PATTERNS = {
  APP_EM: EXPANSION83_PATTERNS.Dm1,
  APP_AM: EXPANSION83_PATTERNS.JP_AM,
  APP_G: EXPANSION83_PATTERNS.C1,
  APP_D: EXPANSION83_PATTERNS.D1,
  APP_DM: EXPANSION83_PATTERNS.JP_ALT2,
  APP_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  APP_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  APP_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  APP_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Music City garage rock, East Nashville grooves and honky-tonk riffs.
const NSH_PATTERNS = {
  NSH_EM: EXPANSION83_PATTERNS.Dm1,
  NSH_AM: EXPANSION83_PATTERNS.JP_AM,
  NSH_G: EXPANSION83_PATTERNS.C1,
  NSH_D: EXPANSION83_PATTERNS.D1,
  NSH_DM: EXPANSION83_PATTERNS.JP_ALT2,
  NSH_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  NSH_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  NSH_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  NSH_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION112_PATTERNS = {
  ...TEX_PATTERNS,
  ...DET_PATTERNS,
  ...CHI_PATTERNS,
  ...APP_PATTERNS,
  ...NSH_PATTERNS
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

export const EXPANSION112_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION112_PATTERNS[pattern];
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

export const EXPANSION112_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
