// Catalog definitions for the 100 songs added in the hundred-and-sixteenth
// library expansion (song batch 114). Spread across five fresh lanes:
// Buffalo rock (20 songs, 10 bands); Cleveland rock (20 songs, 10 bands);
// Austin rock (20 songs, 10 bands); Denver rock (20 songs, 10 bands);
// and Milwaukee rock (20 songs, 10 bands). All 50 bands are new to the
// library. Every band and song title was checked against the full library
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Buffalo rock (Buffalo, New York)
  ['BUF', [
    ["Niagara Nickel", ['Falls Mist Echo', 'Goat Island Dusk']],
    ["Elmwood Echo", ['Allen Street Neon', 'Bidwell Parkway Rain']],
    ["Allentown Attic", ['Franklin Street Porch', 'Tudor Place Glow']],
    ["Canalside Cinder", ['Erie Basin Fog', 'Riverwalk Lantern']],
    ["Larkin Lantern", ['Hydraulic Alley Hum', 'Seneca Street Dusk']],
    ["Hertel Hum", ['North Buffalo Snow', 'Parkside Avenue Rain']],
    ["Delaware Park Drift", ['Meadow Brook Dusk', 'Hoyt Lake Glow']],
    ["Broadway Market Beat", ['Polish Village Drum', 'Filmore Avenue Dawn']],
    ["Lake Effect Lullaby", ['Hamburg Hill Wind', 'Evangola Shore Fog']],
    ["Scajaquada Quarry", ['Silo City Rust', 'Ohio Street Pier']]
  ]],
  // Cleveland rock (Cleveland, Ohio)
  ['CLE', [
    ["Euclid Avenue Ember", ['Playhouse Square Marquee', 'Hanna Building Hum']],
    ["Tremont Tide", ['Professor Street Porch', 'Lemko House Lantern']],
    ["Ohio City Orbit", ['West 25th Market', 'Detroit Avenue Dusk']],
    ["Flats East Fuse", ['Riverfront Fog', 'Old River Road Glow']],
    ["Lakewood Lullaby", ['Madison Avenue Rain', 'Edgewater Pier Dusk']],
    ["Collinwood Cinder", ['Waterloo Arts Neon', 'Five Points Dawn']],
    ["St. Clair Static", ['Superior Avenue Hum', 'Rockefeller Park Dusk']],
    ["Gordon Square Glow", ['West 65th Porch', 'Battery Park Mist']],
    ["Little Italy Lantern", ['Mayfield Road Table', 'Murray Hill Dawn']],
    ["Cuyahoga Cadence", ['Towpath Fog', 'Scranton Flats Rain']]
  ]],
  // Austin rock (Austin, Texas)
  ['ATX', [
    ["South Congress Static", ['SoCo Neon', 'Continental Club Corner']],
    ["East Sixth Echo", ['Rainey Street Porch', 'Red River Dusk']],
    ["Zilker Zenith", ['Barton Springs Fog', 'Lady Bird Lake Glow']],
    ["Hyde Park Hum", ['Duval Street Rain', 'Shipe Park Dawn']],
    ["Mueller Mist", ['Tank Farm Dusk', 'Aldrich Street Lantern']],
    ["Congress Avenue Cadence", ['Capitol Dome Dawn', 'Bat Bridge Dusk']],
    ["Travis Heights Tide", ['South First Porch', 'Blunn Creek Fog']],
    ["Crestview Cinder", ['Burnet Road Neon', 'Woodrow Avenue Dusk']],
    ["Montopolis Moan", ['Colorado River Bend', 'Montopolis Bridge Rain']],
    ["Hill Country Hymn", ['Barton Creek Bend', 'Wild Basin Dawn']]
  ]],
  // Denver rock (Denver, Colorado)
  ['DEN', [
    ["Colfax Cadence", ['Capitol Hill Neon', 'Bluebird Corner']],
    ["RiNo Rhythm", ['Larimer Street Dusk', 'River North Glow']],
    ["Capitol Hill Chime", ['Cheesman Park Rain', 'Molly Brown Porch']],
    ["Highlands Hymn", ['Tennyson Street Neon', 'Highland Square Dawn']],
    ["Five Points Fuse", ['Welton Street Dusk', 'Sonny Lawson Porch']],
    ["South Broadway Static", ['Antique Row Fog', 'Alameda Avenue Rain']],
    ["Cherry Creek Echo", ['Speer Boulevard Dusk', 'Confluence Park Glow']],
    ["Baker Beat", ['Santa Fe Drive Neon', 'Dailey Park Dawn']],
    ["Berkeley Lantern", ['Lowell Boulevard Porch', 'Rocky Mountain Lake Dusk']],
    ["Mile High Moan", ['Sloan Lake Fog', 'Stadium Walk Rain']]
  ]],
  // Milwaukee rock (Milwaukee, Wisconsin)
  ['MKE', [
    ["Brady Street Beat", ['Lower East Side Neon', 'Caesar Park Dawn']],
    ["Bay View Bellow", ['Kinnickinnic Avenue Dusk', 'Humboldt Park Fog']],
    ["Riverwest Rhythm", ['Center Street Porch', 'Locust Street Dusk']],
    ["Third Ward Static", ['Historic Third Ward Rain', 'Milwaukee River Glow']],
    ["Walkers Point Wind", ['Fifth Ward Dusk', 'South Water Street Porch']],
    ["East Side Echo", ['North Avenue Neon', 'Oriental Theater Corner']],
    ["Brewers Hill Hum", ['Schlitz Park Fog', 'Cherry Street Dawn']],
    ["Lakeshore Lullaby", ['Bradford Beach Rain', 'McKinley Park Dusk']],
    ["Sherman Park Signal", ['North 35th Street Porch', 'Fond du Lac Avenue Dusk']],
    ["Kinnickinnic Cadence", ['South Delaware Avenue', 'Bay Street Fog']]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// Lake-effect garage rock, grain-elevator grooves and Queen City riffs.
const BUF_PATTERNS = {
  BUF_EM: EXPANSION83_PATTERNS.Dm1,
  BUF_AM: EXPANSION83_PATTERNS.JP_AM,
  BUF_G: EXPANSION83_PATTERNS.C1,
  BUF_D: EXPANSION83_PATTERNS.D1,
  BUF_DM: EXPANSION83_PATTERNS.JP_ALT2,
  BUF_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  BUF_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  BUF_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  BUF_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Lakefront garage rock, Flats grooves and Rock Hall riffs.
const CLE_PATTERNS = {
  CLE_EM: EXPANSION83_PATTERNS.Dm1,
  CLE_AM: EXPANSION83_PATTERNS.JP_AM,
  CLE_G: EXPANSION83_PATTERNS.C1,
  CLE_D: EXPANSION83_PATTERNS.D1,
  CLE_DM: EXPANSION83_PATTERNS.JP_ALT2,
  CLE_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  CLE_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  CLE_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  CLE_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Congress Avenue garage rock, East Side grooves and Hill Country riffs.
const ATX_PATTERNS = {
  ATX_EM: EXPANSION83_PATTERNS.Dm1,
  ATX_AM: EXPANSION83_PATTERNS.JP_AM,
  ATX_G: EXPANSION83_PATTERNS.C1,
  ATX_D: EXPANSION83_PATTERNS.D1,
  ATX_DM: EXPANSION83_PATTERNS.JP_ALT2,
  ATX_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  ATX_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  ATX_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  ATX_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Colfax garage rock, Mile High grooves and Front Range riffs.
const DEN_PATTERNS = {
  DEN_EM: EXPANSION83_PATTERNS.Dm1,
  DEN_AM: EXPANSION83_PATTERNS.JP_AM,
  DEN_G: EXPANSION83_PATTERNS.C1,
  DEN_D: EXPANSION83_PATTERNS.D1,
  DEN_DM: EXPANSION83_PATTERNS.JP_ALT2,
  DEN_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  DEN_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  DEN_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  DEN_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Riverwest garage rock, Bay View grooves and Lake Michigan riffs.
const MKE_PATTERNS = {
  MKE_EM: EXPANSION83_PATTERNS.Dm1,
  MKE_AM: EXPANSION83_PATTERNS.JP_AM,
  MKE_G: EXPANSION83_PATTERNS.C1,
  MKE_D: EXPANSION83_PATTERNS.D1,
  MKE_DM: EXPANSION83_PATTERNS.JP_ALT2,
  MKE_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  MKE_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  MKE_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  MKE_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION116_PATTERNS = {
  ...BUF_PATTERNS,
  ...CLE_PATTERNS,
  ...ATX_PATTERNS,
  ...DEN_PATTERNS,
  ...MKE_PATTERNS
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

export const EXPANSION116_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION116_PATTERNS[pattern];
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

export const EXPANSION116_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
