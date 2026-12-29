// Catalog definitions for the 100 songs added in the hundred-and-twenty-fifth
// library expansion (song batch 125). Spread across five fresh lanes:
// Lithuanian rock (20 songs, 10 bands); Greek rock (20 songs, 10 bands);
// Turkish rock (20 songs, 10 bands); Armenian rock (20 songs, 10 bands);
// and Georgian rock (20 songs, 10 bands). All 50 bands are new to the
// library. Every band and song title was checked against the full library
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Lithuanian rock
  ["LT", [
    ["Vilnius Old Town Static", ["Vilnius Old Town Fuse", "Gediminas Hill Postcards"]],
    ["Kaunas Ninth Fort Echo", ["Kaunas Ninth Fort Dusk", "Nemunas River Lantern"]],
    ["Klaipeda Baltic Signal", ["Klaipeda Pier Glow", "Curonian Spit Morning"]],
    ["Trakai Island Bell", ["Trakai Castle Song", "Lake Galve Dusk"]],
    ["Siauliai Hill Radio", ["Siauliai Hill Dusk", "Cross Hill Postcards"]],
    ["Panevezys Wind Choir", ["Panevezys Square Glow", "Senvage Park Morning"]],
    ["Alytus Pine Lantern", ["Alytus Pine Trail", "Dzukija Forest Song"]],
    ["Druskininkai Spa Fuse", ["Druskininkai River Glow", "Gruto Park Dusk"]],
    ["Rokiskis Manor Bell", ["Rokiskis Manor Morning", "Siauliai Road Postcards"]],
    ["Birstonas Riverside Echo", ["Birstonas Rim Glow", "Nemunas Loop Morning"]]
  ]],
  // Greek rock
  ["GR", [
    ["Athens Exarchia Static", ["Athens Rooftop Fuse", "Exarchia Night Postcards"]],
    ["Thessaloniki White Tower Echo", ["White Tower Glow", "Thermaic Gulf Morning"]],
    ["Crete Rethymno Signal", ["Rethymno Harbor Song", "Cretan Gorge Dusk"]],
    ["Patras Rio Bell", ["Patras Bridge Glow", "Rio Strait Morning"]],
    ["Larissa Plains Radio", ["Larissa Square Dusk", "Thessaly Road Postcards"]],
    ["Ioannina Lake Choir", ["Ioannina Castle Morning", "Pamvotis Lake Song"]],
    ["Rhodes Old Town Lantern", ["Rhodes Harbor Glow", "Ladiko Cove Dusk"]],
    ["Corfu Cliff Fuse", ["Corfu Old Lane Morning", "Paleokastritsa Glow"]],
    ["Volos Pelion Echo", ["Volos Waterfront Song", "Pelion Trail Postcards"]],
    ["Nafplio Sea Bell", ["Nafplio Harbor Dusk", "Palamidi Steps Morning"]]
  ]],
  // Turkish rock
  ["TR", [
    ["Istanbul Kadikoy Static", ["Kadikoy Ferry Glow", "Bosphorus Night Postcards"]],
    ["Ankara Cankaya Echo", ["Ankara Steppe Morning", "Cankaya Rooftop Dusk"]],
    ["Izmir Konak Signal", ["Izmir Square Glow", "Aegean Coast Song"]],
    ["Antalya Kaleici Bell", ["Antalya Harbor Morning", "Kaleici Stone Dusk"]],
    ["Bursa Uludag Radio", ["Bursa Silk Road Glow", "Uludag Pine Postcards"]],
    ["Trabzon Black Sea Choir", ["Trabzon Pier Morning", "Sumela Path Dusk"]],
    ["Eskisehir Porsuk Lantern", ["Eskisehir Tram Glow", "Porsuk River Song"]],
    ["Diyarbakir Hevsel Fuse", ["Diyarbakir Wall Morning", "Hevsel Garden Dusk"]],
    ["Mersin Coast Echo", ["Mersin Harbor Glow", "Mersin Pier Song"]],
    ["Gaziantep Copper Bell", ["Gaziantep Bazaar Morning", "Zeugma Mosaic Dusk"]]
  ]],
  // Armenian rock
  ["AR", [
    ["Yerevan Cascade Static", ["Yerevan Cascade Glow", "Opera Square Postcards"]],
    ["Gyumri Kumayri Echo", ["Gyumri Stone Morning", "Kumayri Alley Dusk"]],
    ["Vanadzor Lori Signal", ["Vanadzor Gorge Song", "Lori Valley Postcards"]],
    ["Sevan Lake Bell", ["Sevan Shoreline Glow", "Sevanavank Steps Morning"]],
    ["Dilijan Forest Radio", ["Dilijan Pine Trail", "Haghartsin Path Morning"]],
    ["Goris Cliff Choir", ["Goris Stone View", "Tatev Gorge Dusk"]],
    ["Ashtarak Bridge Lantern", ["Ashtarak Gorge Glow", "Kasagh River Morning"]],
    ["Armavir Vineyard Fuse", ["Armavir Harvest Dusk", "Araks Plain Postcards"]],
    ["Tsaghkadzor Snow Echo", ["Tsaghkadzor Lift Morning", "Kecharis Square Glow"]],
    ["Jermuk Waterfall Bell", ["Jermuk Falls Song", "Arpa River Dusk"]]
  ]],
  // Georgian rock
  ["GE", [
    ["Tbilisi Rustaveli Static", ["Rustaveli Night Glow", "Old Tbilisi Postcards"]],
    ["Batumi Black Sea Echo", ["Batumi Pier Morning", "Adjara Coast Song"]],
    ["Kutaisi Rioni Signal", ["Kutaisi Bridge Dusk", "Rioni River Glow"]],
    ["Mtskheta Mtkvari Bell", ["Mtskheta Stone Morning", "Aragvi Confluence Dusk"]],
    ["Gori Fortress Radio", ["Gori Fortress Glow", "Mtkvari Bend Morning"]],
    ["Telavi Vineyard Choir", ["Telavi Harvest Dusk", "Alazani Valley Song"]],
    ["Sighnaghi Wall Lantern", ["Sighnaghi Terrace Glow", "Kakheti Ridge Postcards"]],
    ["Svaneti Tower Fuse", ["Mestia Tower Morning", "Ushguli Snow Dusk"]],
    ["Borjomi Park Echo", ["Borjomi Spring Glow", "Likani Forest Song"]],
    ["Zugdidi Palace Bell", ["Zugdidi Garden Morning", "Samegrelo Road Postcards"]]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// Lithuanian, Greek, Turkish, Armenian and Georgian rock.

// Vilnius old-town rock, Baltic coast grooves and forest riffs.
const LT_PATTERNS = {
  LT_EM: EXPANSION83_PATTERNS.Dm1,
  LT_AM: EXPANSION83_PATTERNS.JP_AM,
  LT_G: EXPANSION83_PATTERNS.C1,
  LT_D: EXPANSION83_PATTERNS.D1,
  LT_DM: EXPANSION83_PATTERNS.JP_ALT2,
  LT_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  LT_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  LT_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  LT_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Athens rooftop rock, island grooves and mountain riffs.
const GR_PATTERNS = {
  GR_EM: EXPANSION83_PATTERNS.Dm1,
  GR_AM: EXPANSION83_PATTERNS.JP_AM,
  GR_G: EXPANSION83_PATTERNS.C1,
  GR_D: EXPANSION83_PATTERNS.D1,
  GR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  GR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  GR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  GR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  GR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Istanbul ferry rock, Anatolian grooves and coastal riffs.
const TR_PATTERNS = {
  TR_EM: EXPANSION83_PATTERNS.Dm1,
  TR_AM: EXPANSION83_PATTERNS.JP_AM,
  TR_G: EXPANSION83_PATTERNS.C1,
  TR_D: EXPANSION83_PATTERNS.D1,
  TR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  TR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  TR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  TR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  TR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Yerevan stone rock, mountain grooves and highland riffs.
const AR_PATTERNS = {
  AR_EM: EXPANSION83_PATTERNS.Dm1,
  AR_AM: EXPANSION83_PATTERNS.JP_AM,
  AR_G: EXPANSION83_PATTERNS.C1,
  AR_D: EXPANSION83_PATTERNS.D1,
  AR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  AR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  AR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  AR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  AR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Tbilisi hillside rock, Black Sea grooves and Caucasus riffs.
const GE_PATTERNS = {
  GE_EM: EXPANSION83_PATTERNS.Dm1,
  GE_AM: EXPANSION83_PATTERNS.JP_AM,
  GE_G: EXPANSION83_PATTERNS.C1,
  GE_D: EXPANSION83_PATTERNS.D1,
  GE_DM: EXPANSION83_PATTERNS.JP_ALT2,
  GE_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  GE_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  GE_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  GE_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION125_PATTERNS = {
  ...LT_PATTERNS,
  ...GR_PATTERNS,
  ...TR_PATTERNS,
  ...AR_PATTERNS,
  ...GE_PATTERNS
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
  AM: { key: 'A minor', bpm: 125, level: 3, repeat: 'REP90', note: 'STD_MIX', easy: 'Am F C G' },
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

export const EXPANSION125_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION125_PATTERNS[pattern];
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

export const EXPANSION125_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
