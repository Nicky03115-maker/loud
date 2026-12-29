// Catalog definitions for the 100 songs added in the hundred-and-twentieth
// library expansion (song batch 118). Spread across five fresh lanes:
// Memphis rock (20 songs, 10 bands); St. Louis rock (20 songs, 10 bands); Indianapolis rock (20 songs, 10 bands); Cincinnati rock (20 songs, 10 bands);
// and Columbus rock (20 songs, 10 bands). All 50 bands are new to the
// library. Every band and song title was checked against the full library
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Memphis rock (Memphis, Tennessee)
  ["MEM", [
    ["Cooper Young Cadence", ["Young Avenue Afterglow", "Cooper Street Night Bus"]],
    ["Overton Square Static", ["Madison Avenue Marquee", "Overton Park After Rain"]],
    ["Mud Island Echo", ["Island Drive Fogline", "Wolf River Nightfall"]],
    ["Crosstown Current", ["Marshall Avenue Crossing", "Chelsea Avenue Nightfall"]],
    ["Idlewild Signal", ["Idlewild Street Lantern", "Lamar Avenue Late Train"]],
    ["Chickasaw Chime", ["Chickasaw Gardens Glow", "Poplar Avenue Night Bus"]],
    ["Evergreen Arcade", ["Evergreen Street Tape", "Perkins Road Static"]],
    ["Soulsville Switch", ["Soulsville Sidewalk", "McLemore Avenue Lights"]],
    ["Harbor Town Halo", ["Harbor Town Landing", "Riverside Drive Lantern"]],
    ["Victorian Village Vibe", ["Adams Avenue Porchlight", "Lauderdale Street Lullaby"]]
  ]],
  // St. Louis rock (St. Louis, Missouri)
  ["STL", [
    ["Cherokee Street Choir", ["Cherokee Street Tin Roof", "Texas Avenue Twilight"]],
    ["Tower Grove Tremor", ["Tower Grove Afterglow", "Utah Street Umbrella"]],
    ["Delmar Loop Drift", ["Delmar Boulevard Night Bus", "Skinker Boulevard Streetlight"]],
    ["Soulard Static", ["Soulard Alley Lantern", "Russell Boulevard Rain"]],
    ["Benton Park Beacon", ["Benton Park Morning Bell", "Wyoming Street Window"]],
    ["Lafayette Lilt", ["Lafayette Square Moon", "Missouri Avenue Marquee"]],
    ["Dogtown Dynamo", ["Tamm Avenue Tram", "Manchester Road Morning"]],
    ["Maplewood Mirage", ["Sutton Boulevard Shade", "Maplewood Porchlight"]],
    ["Bevo Mill Breeze", ["Gravois Avenue Graffiti", "Bevo Mill Carousel"]],
    ["Carondelet Echo", ["Carondelet River Road", "Virginia Avenue Vesper"]]
  ]],
  // Indianapolis rock (Indianapolis, Indiana)
  ["IND", [
    ["Broad Ripple Beacon", ["Broad Ripple Canal Glow", "Guilford Avenue Nightfall"]],
    ["Fountain Square Fuse", ["Virginia Avenue Vespers", "Shelby Street Sidewalk"]],
    ["Mass Avenue Mercury", ["Mass Avenue Marquee", "Vermont Street Neon"]],
    ["Irvington Ember", ["Washington Street Windchime", "Audubon Road Afterglow"]],
    ["Speedway Sparrow", ["Georgetown Road Gaslight", "Speedway Checkered Moon"]],
    ["Butler Tarkington Bell", ["Meridian Street Morning", "46th Street Lantern"]],
    ["Meridian Kessler Mist", ["Kessler Boulevard Fog", "Central Avenue Rain"]],
    ["Fall Creek Lantern", ["Fall Creek Parkway Glow", "Binford Boulevard Night Bus"]],
    ["Bates Hendricks Breeze", ["Raymond Street Rooftop", "Madison Avenue Morning"]],
    ["Woodruff Place Wire", ["Woodruff Place Fountain", "Talbott Street Twilight"]]
  ]],
  // Cincinnati rock (Cincinnati, Ohio)
  ["CIN", [
    ["Findlay Market Fuse", ["Race Street Rain", "Findlay Market Morning"]],
    ["Vine Street Vespers", ["Vine Street Vinyl", "Peebles Corner Postcard"]],
    ["Mount Adams Echo", ["Observatory Avenue Dusk", "Mount Adams Stairway"]],
    ["Northside Nocturne", ["Spring Grove Avenue Glow", "Hamilton Avenue Hideaway"]],
    ["Hyde Park Hymn", ["Erie Avenue Evening", "Hyde Park Avenue Lantern"]],
    ["Oakley Orbit", ["Madison Road Marquee", "Oakley Square Afternoon"]],
    ["Walnut Hills Whistle", ["Gilbert Avenue Glow", "Walnut Hills Window"]],
    ["Price Hill Lantern", ["Glenway Avenue Glow", "Warsaw Avenue Window"]],
    ["Clifton Heights Cadence", ["Clifton Avenue Carousel", "Ludlow Avenue Lamplight"]],
    ["Mariemont Meridian", ["Wooster Pike Morning", "Mariemont Village Green"]]
  ]],
  // Columbus rock (Columbus, Ohio)
  ["COL", [
    ["Short North Signal", ["High Street Halftone", "Short North Sidewalk"]],
    ["German Village Grit", ["Brick Street Lantern", "Schiller Park Sundial"]],
    ["Italian Village Interlude", ["Lincoln Street Lullaby", "Italian Village Alleyway"]],
    ["Schumacher Place Spark", ["Parsons Avenue Porchlight", "Schumacher Place Starlight"]],
    ["Franklinton Fieldlight", ["Broad Street Billboards", "Franklinton Fogline"]],
    ["Clintonville Clover", ["Indianola Avenue Evening", "Clintonville Corner Store"]],
    ["Grandview Grove", ["Grandview Avenue Glow", "Olentangy River Road Rain"]],
    ["Bexley Bell", ["Main Street Morning Bell", "Bexley Drexel Dusk"]],
    ["Olde Towne Overture", ["Oak Street Morning", "Olde Towne East Afterglow"]],
    ["Merion Village Mist", ["Fulton Street Fog", "Merion Village Mayfly"]]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// Memphis garage rock, St. Louis grooves, Indianapolis riffs, Cincinnati strums
// and Columbus rock.

// Cooper-Young garage rock, Midtown grooves and Mississippi River riffs.
const MEM_PATTERNS = {
  MEM_EM: EXPANSION83_PATTERNS.Dm1,
  MEM_AM: EXPANSION83_PATTERNS.JP_AM,
  MEM_G: EXPANSION83_PATTERNS.C1,
  MEM_D: EXPANSION83_PATTERNS.D1,
  MEM_DM: EXPANSION83_PATTERNS.JP_ALT2,
  MEM_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  MEM_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  MEM_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  MEM_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Cherokee Street garage rock, Tower Grove grooves and Mississippi River riffs.
const STL_PATTERNS = {
  STL_EM: EXPANSION83_PATTERNS.Dm1,
  STL_AM: EXPANSION83_PATTERNS.JP_AM,
  STL_G: EXPANSION83_PATTERNS.C1,
  STL_D: EXPANSION83_PATTERNS.D1,
  STL_DM: EXPANSION83_PATTERNS.JP_ALT2,
  STL_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  STL_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  STL_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  STL_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Broad Ripple garage rock, Fountain Square grooves and White River riffs.
const IND_PATTERNS = {
  IND_EM: EXPANSION83_PATTERNS.Dm1,
  IND_AM: EXPANSION83_PATTERNS.JP_AM,
  IND_G: EXPANSION83_PATTERNS.C1,
  IND_D: EXPANSION83_PATTERNS.D1,
  IND_DM: EXPANSION83_PATTERNS.JP_ALT2,
  IND_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  IND_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  IND_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  IND_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Over-the-Rhine garage rock, Mount Adams grooves and Ohio River riffs.
const CIN_PATTERNS = {
  CIN_EM: EXPANSION83_PATTERNS.Dm1,
  CIN_AM: EXPANSION83_PATTERNS.JP_AM,
  CIN_G: EXPANSION83_PATTERNS.C1,
  CIN_D: EXPANSION83_PATTERNS.D1,
  CIN_DM: EXPANSION83_PATTERNS.JP_ALT2,
  CIN_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  CIN_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  CIN_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  CIN_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Short North garage rock, German Village grooves and Scioto River riffs.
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

export const EXPANSION120_PATTERNS = {
  ...MEM_PATTERNS,
  ...STL_PATTERNS,
  ...IND_PATTERNS,
  ...CIN_PATTERNS,
  ...COL_PATTERNS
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

export const EXPANSION120_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION120_PATTERNS[pattern];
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

export const EXPANSION120_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
