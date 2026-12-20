// Catalog definitions for the 100 songs added in the hundred-and-eighteenth
// library expansion (song batch 116). Spread across five fresh lanes:
// San Diego rock (20 songs, 10 bands); Sacramento rock (20 songs, 10 bands); Las Vegas rock (20 songs, 10 bands); Salt Lake City rock (20 songs, 10 bands);
// and Tucson rock (20 songs, 10 bands). All 50 bands are new to the
// library. Every band and song title was checked against the full library
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // San Diego rock (San Diego, California)
  ["SAN", [
    ["Chula Vista Chime", ["Third Avenue Dusk", "Harbor Park Glow"]],
    ["North Park Neon", ["30th Street Rain", "University Avenue Porch"]],
    ["Ocean Beach Orbit", ["Newport Avenue Fog", "Voltaire Street Dawn"]],
    ["Barrio Logan Beat", ["Logan Avenue Mural", "Cesar Chavez Glow"]],
    ["La Jolla Lantern", ["Girard Avenue Dusk", "Windansea Corner"]],
    ["Hillcrest Hymn", ["Fifth Avenue Pulse", "Robinson Street Rain"]],
    ["Pacific Beach Pulse", ["Garnet Avenue Neon", "Crystal Pier Dusk"]],
    ["Mission Hills Mist", ["Goldfinch Street Dawn", "Presidio Park Glow"]],
    ["Encinitas Echo", ["Coast Highway 101 Rain", "Swamis Corner Dusk"]],
    ["Coronado Cinder", ["Orange Avenue Dusk", "Silver Strand Fog"]]
  ]],
  // Sacramento rock (Sacramento, California)
  ["SAC", [
    ["Midtown Mirage", ["J Street Neon", "Capitol Avenue Dusk"]],
    ["East Sacramento Echo", ["Folsom Boulevard Porch", "McKinley Park Rain"]],
    ["Oak Park Orbit", ["Broadway Avenue Glow", "Second Avenue Dawn"]],
    ["Land Park Lantern", ["Freeport Boulevard Dusk", "William Land Fog"]],
    ["Natomas Noise", ["Truxel Road Rain", "Del Paso Boulevard Glow"]],
    ["Tahoe Park Tide", ["59th Street Dawn", "Broadway Corner Dusk"]],
    ["Curtis Park Cadence", ["24th Street Neon", "Franklin Boulevard Fog"]],
    ["Southside Static", ["Broadway Corridor Dusk", "18th Avenue Rain"]],
    ["Arden Arcade Anthem", ["Watt Avenue Porch", "Ethan Way Dawn"]],
    ["West Sacramento Wire", ["Capitol Mall Glow", "Jefferson Boulevard Dusk"]]
  ]],
  // Las Vegas rock (Las Vegas, Nevada)
  ["LAS", [
    ["Fremont East Fuse", ["Sixth Street Neon", "Carson Avenue Dusk"]],
    ["Arts District Echo", ["First Street Glow", "Commerce Street Rain"]],
    ["Downtown Vegas Vibe", ["Main Street Dusk", "Ogden Avenue Neon"]],
    ["Paradise Palms Pulse", ["Flamingo Road Dusk", "Maryland Parkway Rain"]],
    ["Henderson Hum", ["Water Street Dawn", "Lake Mead Parkway Glow"]],
    ["Summerlin Signal", ["Charleston Boulevard Dusk", "Rampart Boulevard Fog"]],
    ["North Las Vegas Noise", ["Craig Road Neon", "Civic Center Drive Dawn"]],
    ["Spring Valley Static", ["Rainbow Boulevard Dusk", "Tropicana Avenue Glow"]],
    ["Red Rock Rhythm", ["Charleston Boulevard West", "Calico Basin Rain"]],
    ["Boulder Strip Beat", ["Boulder Highway Dusk", "Sunset Road Rain"]]
  ]],
  // Salt Lake City rock (Salt Lake City, Utah)
  ["SLC", [
    ["Sugar House Signal", ["2100 South Dusk", "Highland Drive Glow"]],
    ["Avenues Echo", ["South Temple Rain", "Capitol Hill Fog"]],
    ["Liberty Park Lantern", ["900 South Neon", "State Street Dusk"]],
    ["Rose Park Rhythm", ["Redwood Road Dawn", "North Temple Glow"]],
    ["West Valley Wire", ["Parkway Avenue Dusk", "Market Street Rain"]],
    ["Millcreek Mist", ["3300 South Glow", "Foothill Drive Fog"]],
    ["Holladay Hymn", ["Murray Holladay Road Dusk", "Big Cottonwood Dawn"]],
    ["Murray Moan", ["State Street Corner", "Vine Street Rain"]],
    ["South Jordan Static", ["Jordan Landing Glow", "Redwood Road Dusk"]],
    ["Bountiful Bell", ["Main Street Fog", "500 West Glow"]]
  ]],
  // Tucson rock (Tucson, Arizona)
  ["TUS", [
    ["Fourth Avenue Fuse", ["University Boulevard Neon", "Congress Street Dusk"]],
    ["Congress Street Cinder", ["Toole Avenue Rain", "Stone Avenue Glow"]],
    ["Barrio Viejo Beat", ["Convent Avenue Dusk", "Simpson Street Porch"]],
    ["Sam Hughes Signal", ["Speedway Boulevard Fog", "Campbell Avenue Dawn"]],
    ["Armory Park Anthem", ["Sixth Avenue Rain", "12th Street Glow"]],
    ["Dunbar Spring Static", ["Main Avenue Dusk", "University Boulevard Fog"]],
    ["Catalina Foothills Cadence", ["Sunrise Drive Dawn", "Craycroft Road Dusk"]],
    ["South Tucson Tide", ["South 12th Avenue Glow", "29th Street Rain"]],
    ["Oracle Road Orbit", ["Oracle Road Dusk", "Ina Road Neon"]],
    ["Sentinel Peak Signal", ["Grande Avenue Dawn", "Silverbell Road Fog"]]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// San Diego garage rock, Sacramento grooves, Las Vegas riffs, Salt Lake City
// strums and Tucson rock.

// Chula Vista garage rock, North Park grooves and Pacific Beach riffs.
const SAN_PATTERNS = {
  SAN_EM: EXPANSION83_PATTERNS.Dm1,
  SAN_AM: EXPANSION83_PATTERNS.JP_AM,
  SAN_G: EXPANSION83_PATTERNS.C1,
  SAN_D: EXPANSION83_PATTERNS.D1,
  SAN_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SAN_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SAN_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  SAN_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SAN_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Midtown garage rock, Land Park grooves and Sacramento River riffs.
const SAC_PATTERNS = {
  SAC_EM: EXPANSION83_PATTERNS.Dm1,
  SAC_AM: EXPANSION83_PATTERNS.JP_AM,
  SAC_G: EXPANSION83_PATTERNS.C1,
  SAC_D: EXPANSION83_PATTERNS.D1,
  SAC_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SAC_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SAC_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  SAC_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SAC_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Fremont East garage rock, Downtown grooves and Mojave riffs.
const LAS_PATTERNS = {
  LAS_EM: EXPANSION83_PATTERNS.Dm1,
  LAS_AM: EXPANSION83_PATTERNS.JP_AM,
  LAS_G: EXPANSION83_PATTERNS.C1,
  LAS_D: EXPANSION83_PATTERNS.D1,
  LAS_DM: EXPANSION83_PATTERNS.JP_ALT2,
  LAS_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  LAS_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  LAS_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  LAS_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Sugar House garage rock, Avenues grooves and Wasatch riffs.
const SLC_PATTERNS = {
  SLC_EM: EXPANSION83_PATTERNS.Dm1,
  SLC_AM: EXPANSION83_PATTERNS.JP_AM,
  SLC_G: EXPANSION83_PATTERNS.C1,
  SLC_D: EXPANSION83_PATTERNS.D1,
  SLC_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SLC_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SLC_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  SLC_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SLC_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Fourth Avenue garage rock, Barrio Viejo grooves and Sonoran riffs.
const TUS_PATTERNS = {
  TUS_EM: EXPANSION83_PATTERNS.Dm1,
  TUS_AM: EXPANSION83_PATTERNS.JP_AM,
  TUS_G: EXPANSION83_PATTERNS.C1,
  TUS_D: EXPANSION83_PATTERNS.D1,
  TUS_DM: EXPANSION83_PATTERNS.JP_ALT2,
  TUS_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  TUS_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  TUS_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  TUS_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION118_PATTERNS = {
  ...SAN_PATTERNS,
  ...SAC_PATTERNS,
  ...LAS_PATTERNS,
  ...SLC_PATTERNS,
  ...TUS_PATTERNS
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

export const EXPANSION118_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION118_PATTERNS[pattern];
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

export const EXPANSION118_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
