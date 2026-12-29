// Catalog definitions for the 100 songs added in the hundred-and-nineteenth
// library expansion (song batch 117). Spread across five fresh lanes:
// Baltimore rock (20 songs, 10 bands); Richmond rock (20 songs, 10 bands); Charlotte rock (20 songs, 10 bands); Orlando rock (20 songs, 10 bands);
// and Tampa rock (20 songs, 10 bands). All 50 bands are new to the
// library. Every band and song title was checked against the full library
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Baltimore rock (Baltimore, Maryland)
  ["BAL", [
    ["Fells Point Fuse", ["Thames Street Fog", "Aliceanna Dusk"]],
    ["Canton Cinder", ["Eastern Avenue Rain", "Fleet Street Glow"]],
    ["Hampden Hymn", ["36th Street Neon", "Falls Road Dawn"]],
    ["Mount Vernon Vibe", ["Charles Street Dusk", "Calvert Street Fog"]],
    ["Federal Hill Fuse", ["Cross Street Rain", "Light Street Dusk"]],
    ["Charles Village Chime", ["Greenmount Avenue Glow", "St. Paul Street Dawn"]],
    ["Station North Signal", ["Station North Neon", "Howard Street Fog"]],
    ["Locust Point Lantern", ["Fort Avenue Dusk", "Key Highway Rain"]],
    ["Patterson Park Pulse", ["Lombard Street Glow", "Fayette Street Dawn"]],
    ["Highlandtown Hum", ["Highland Avenue Fog", "Ostend Street Rain"]]
  ]],
  // Richmond rock (Richmond, Virginia)
  ["RIC", [
    ["Carytown Cadence", ["Cary Street Neon", "Ellwood Avenue Dusk"]],
    ["Fan District Fuse", ["Grace Street Rain", "Grove Avenue Glow"]],
    ["Church Hill Chime", ["Jefferson Avenue Fog", "Libby Hill Dawn"]],
    ["Shockoe Bottom Beat", ["17th Street Dusk", "Byrd Street Rain"]],
    ["Scott's Addition Static", ["Leigh Street Neon", "Belvidere Street Glow"]],
    ["Jackson Ward Jolt", ["Clay Street Dusk", "Marshall Street Fog"]],
    ["Manchester Mist", ["Hull Street Rain", "Semmes Avenue Dawn"]],
    ["Oregon Hill Orbit", ["Idlewood Avenue Dusk", "Pine Street Glow"]],
    ["Museum District Moan", ["Monument Avenue Dusk", "Kensington Avenue Rain"]],
    ["Belle Isle Bell", ["Riverside Drive Fog", "Tredegar Street Dawn"]]
  ]],
  // Charlotte rock (Charlotte, North Carolina)
  ["CHA", [
    ["NoDa Neon", ["Davidson Street Dusk", "36th Street Glow"]],
    ["South End Signal", ["South Boulevard Rain", "Mint Street Neon"]],
    ["Uptown Echo", ["Tryon Street Fog", "Trade Street Dusk"]],
    ["Dilworth Drift", ["East Boulevard Dusk", "Kenilworth Avenue Rain"]],
    ["Plaza Midwood Pulse", ["Central Avenue Glow", "Pecan Avenue Dawn"]],
    ["Myers Park Mist", ["Queens Road Fog", "Providence Road Dusk"]],
    ["Elizabeth Ember", ["7th Street Rain", "Hawthorne Lane Glow"]],
    ["Belmont Beat", ["Park Road Dusk", "Camden Road Rain"]],
    ["Villa Heights Vibe", ["Matheson Avenue Neon", "Thomas Avenue Dawn"]],
    ["Camp Greene Cadence", ["Freedom Drive Fog", "Wilkinson Boulevard Dusk"]]
  ]],
  // Orlando rock (Orlando, Florida)
  ["ORL", [
    ["Thornton Park Tide", ["Orange Avenue Glow", "Summerlin Avenue Rain"]],
    ["College Park Chime", ["Edgewater Drive Glow", "Princeton Street Dawn"]],
    ["Milk District Moan", ["Bumby Avenue Neon", "Robinson Street Fog"]],
    ["Mills 50 Mist", ["Mills Avenue Dusk", "Colonial Drive Rain"]],
    ["Baldwin Park Beat", ["Glenridge Way Glow", "Corrine Drive Dawn"]],
    ["Audubon Park Anthem", ["Winter Park Road Dusk", "Bennett Road Fog"]],
    ["Delaney Park Drift", ["Delaney Avenue Rain", "Cherokee Drive Glow"]],
    ["Lake Eola Lantern", ["Rosalind Avenue Dusk", "Central Boulevard Neon"]],
    ["SoDo Static", ["Michigan Street Fog", "Kaley Street Dawn"]],
    ["Pine Hills Pulse", ["Silver Star Road Dusk", "Hiawassee Road Rain"]]
  ]],
  // Tampa rock (Tampa, Florida)
  ["TAM", [
    ["Ybor City Yonder", ["7th Avenue Glow", "8th Avenue Dusk"]],
    ["Seminole Heights Signal", ["Nebraska Avenue Rain", "Florida Avenue Glow"]],
    ["Hyde Park Halo", ["Swann Avenue Dusk", "Platt Street Fog"]],
    ["SoHo Spark", ["Howard Avenue Glow", "Rome Avenue Rain"]],
    ["Westchase Wire", ["Linebaugh Avenue Dawn", "Sheldon Road Dusk"]],
    ["Carrollwood Cadence", ["Dale Mabry Highway Fog", "Bearss Avenue Neon"]],
    ["Channelside Chime", ["Channelside Drive Dusk", "Meridian Avenue Rain"]],
    ["Davis Islands Drift", ["Davis Boulevard Glow", "Magnolia Avenue Dawn"]],
    ["Palma Ceia Pulse", ["Bay to Bay Boulevard Rain", "Henderson Boulevard Fog"]],
    ["Ballast Point Beat", ["Bayshore Boulevard Dusk", "Gandy Boulevard Glow"]]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// Baltimore garage rock, Richmond grooves, Charlotte riffs, Orlando strums
// and Tampa rock.

// Fells Point garage rock, Hampden grooves and Patapsco riffs.
const BAL_PATTERNS = {
  BAL_EM: EXPANSION83_PATTERNS.Dm1,
  BAL_AM: EXPANSION83_PATTERNS.JP_AM,
  BAL_G: EXPANSION83_PATTERNS.C1,
  BAL_D: EXPANSION83_PATTERNS.D1,
  BAL_DM: EXPANSION83_PATTERNS.JP_ALT2,
  BAL_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  BAL_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  BAL_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  BAL_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Carytown garage rock, Fan District grooves and James River riffs.
const RIC_PATTERNS = {
  RIC_EM: EXPANSION83_PATTERNS.Dm1,
  RIC_AM: EXPANSION83_PATTERNS.JP_AM,
  RIC_G: EXPANSION83_PATTERNS.C1,
  RIC_D: EXPANSION83_PATTERNS.D1,
  RIC_DM: EXPANSION83_PATTERNS.JP_ALT2,
  RIC_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  RIC_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  RIC_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  RIC_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// NoDa garage rock, South End grooves and Queen City riffs.
const CHA_PATTERNS = {
  CHA_EM: EXPANSION83_PATTERNS.Dm1,
  CHA_AM: EXPANSION83_PATTERNS.JP_AM,
  CHA_G: EXPANSION83_PATTERNS.C1,
  CHA_D: EXPANSION83_PATTERNS.D1,
  CHA_DM: EXPANSION83_PATTERNS.JP_ALT2,
  CHA_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  CHA_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  CHA_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  CHA_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Thornton Park garage rock, Mills 50 grooves and Lake Eola riffs.
const ORL_PATTERNS = {
  ORL_EM: EXPANSION83_PATTERNS.Dm1,
  ORL_AM: EXPANSION83_PATTERNS.JP_AM,
  ORL_G: EXPANSION83_PATTERNS.C1,
  ORL_D: EXPANSION83_PATTERNS.D1,
  ORL_DM: EXPANSION83_PATTERNS.JP_ALT2,
  ORL_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  ORL_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  ORL_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  ORL_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Ybor City garage rock, Seminole Heights grooves and Bayshore riffs.
const TAM_PATTERNS = {
  TAM_EM: EXPANSION83_PATTERNS.Dm1,
  TAM_AM: EXPANSION83_PATTERNS.JP_AM,
  TAM_G: EXPANSION83_PATTERNS.C1,
  TAM_D: EXPANSION83_PATTERNS.D1,
  TAM_DM: EXPANSION83_PATTERNS.JP_ALT2,
  TAM_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  TAM_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  TAM_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  TAM_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION119_PATTERNS = {
  ...BAL_PATTERNS,
  ...RIC_PATTERNS,
  ...CHA_PATTERNS,
  ...ORL_PATTERNS,
  ...TAM_PATTERNS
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

export const EXPANSION119_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION119_PATTERNS[pattern];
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

export const EXPANSION119_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
