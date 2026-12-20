// Catalog definitions for the 100 songs added in the hundred-and-twenty-seventh
// library expansion (song batch 125). Spread across five fresh lanes:
// Filipino rock (20 songs, 10 bands); Malaysian rock (20 songs, 10 bands);
// Thai rock (20 songs, 10 bands); Vietnamese rock (20 songs, 10 bands);
// and Singaporean rock (20 songs, 10 bands). All 50 bands are new to the
// library. Every band and song title was checked against the full library
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Filipino rock
  ["PH", [
    ["Manila Bay Static", ["Manila Bay Glow", "Intramuros Postcards"]],
    ["Cebu Guitar Echo", ["Cebu Guitar Dusk", "Mactan Shore Morning"]],
    ["Davao Eagle Signal", ["Davao Eagle Glow", "Mount Apo Dusk"]],
    ["Iloilo River Bell", ["Iloilo River Morning", "Miagao Church Lantern"]],
    ["Bacolod Sugar Radio", ["Bacolod Sugar Dusk", "Ruins Mansion Glow"]],
    ["Baguio Pine Choir", ["Baguio Pine Song", "Session Road Morning"]],
    ["Vigan Calle Lantern", ["Vigan Calle Dusk", "Bantay Bell Glow"]],
    ["Palawan Underground Fuse", ["Palawan River Morning", "El Nido Postcards"]],
    ["Boracay White Sand Echo", ["Boracay White Sand Glow", "Diniwid Cove Dusk"]],
    ["Taal Volcano Static", ["Taal Volcano Morning", "Tagaytay Ridge Song"]]
  ]],
  // Malaysian rock
  ["MY", [
    ["Kuala Lumpur Tower Static", ["Kuala Lumpur Tower Glow", "Petaling Street Postcards"]],
    ["Penang Bridge Echo", ["Penang Bridge Morning", "George Town Dusk"]],
    ["Malacca Strait Signal", ["Malacca Strait Glow", "Jonker Walk Song"]],
    ["Johor Bahru Causeway Bell", ["Johor Bahru Causeway Morning", "Danga Bay Lantern"]],
    ["Kuching Cat Radio", ["Kuching Riverside Dusk", "Borneo Rain Glow"]],
    ["Kota Kinabalu Sunset Choir", ["Kota Kinabalu Sunset Song", "Mount Kinabalu Morning"]],
    ["Ipoh Limestone Lantern", ["Ipoh Limestone Dusk", "Kellie Castle Glow"]],
    ["Langkawi Eagle Fuse", ["Langkawi Eagle Morning", "Sky Bridge Postcards"]],
    ["Cameron Highlands Echo", ["Cameron Highlands Tea Glow", "Brinchang Dusk"]],
    ["Terengganu Turtle Static", ["Terengganu Turtle Morning", "Redang Island Song"]]
  ]],
  // Thai rock
  ["TH", [
    ["Bangkok Tuk Tuk Static", ["Bangkok Tuk Tuk Glow", "Chao Phraya Postcards"]],
    ["Chiang Mai Lantern Echo", ["Chiang Mai Lantern Morning", "Old City Dusk"]],
    ["Phuket Andaman Signal", ["Phuket Andaman Glow", "Patong Shore Song"]],
    ["Ayutthaya Ruin Bell", ["Ayutthaya Ruin Morning", "Wat Chai Dusk"]],
    ["Pattaya Bay Radio", ["Pattaya Bay Lantern", "Jomtien Glow"]],
    ["Khon Kaen Rice Choir", ["Khon Kaen Rice Song", "Mekong Morning"]],
    ["Hat Yai Rail Lantern", ["Hat Yai Rail Dusk", "Songkhla Glow"]],
    ["Krabi Cliff Fuse", ["Krabi Cliff Morning", "Railay Beach Postcards"]],
    ["Sukhothai Dawn Echo", ["Sukhothai Dawn Glow", "Historic Park Dusk"]],
    ["Udon Thani Lotus Static", ["Udon Thani Lotus Morning", "Nong Prajak Song"]]
  ]],
  // Vietnamese rock
  ["VN", [
    ["Hanoi Old Quarter Static", ["Hanoi Old Quarter Glow", "Hoan Kiem Postcards"]],
    ["Saigon Rooftop Echo", ["Saigon Rooftop Morning", "Ben Thanh Dusk"]],
    ["Da Nang Bridge Signal", ["Da Nang Bridge Glow", "My Khe Song"]],
    ["Ha Long Bay Bell", ["Ha Long Bay Morning", "Kayak Lantern"]],
    ["Hue Citadel Radio", ["Hue Citadel Dusk", "Perfume River Glow"]],
    ["Hoi An Lantern Choir", ["Hoi An Lantern Song", "Japanese Bridge Morning"]],
    ["Nha Trang Coast Lantern", ["Nha Trang Coast Dusk", "Tran Phu Glow"]],
    ["Da Lat Pine Fuse", ["Da Lat Pine Morning", "Xuan Huong Postcards"]],
    ["Can Tho River Echo", ["Can Tho River Glow", "Cai Rang Dusk"]],
    ["Phu Quoc Sunset Static", ["Phu Quoc Sunset Morning", "Sao Beach Song"]]
  ]],
  // Singaporean rock
  ["SG", [
    ["Singapore River Static", ["Singapore River Glow", "Clarke Quay Postcards"]],
    ["Orchard Road Echo", ["Orchard Road Morning", "Emerald Hill Dusk"]],
    ["Sentosa Shore Signal", ["Sentosa Shore Glow", "Siloso Song"]],
    ["Marina Bay Bell", ["Marina Bay Morning", "Gardens by the Bay Dusk"]],
    ["Chinatown Heritage Radio", ["Chinatown Heritage Dusk", "Telok Ayer Glow"]],
    ["Kampong Glam Lantern", ["Kampong Glam Song", "Arab Street Morning"]],
    ["East Coast Park Choir", ["East Coast Park Dusk", "Bedok Jetty Lantern"]],
    ["Jurong Bird Fuse", ["Jurong Bird Morning", "Lakeside Postcards"]],
    ["Tampines Heart Echo", ["Tampines Heart Glow", "Bedok Reservoir Dusk"]],
    ["Bukit Timah Ridge Static", ["Bukit Timah Ridge Morning", "MacRitchie Song"]]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// Filipino, Malaysian, Thai, Vietnamese and Singaporean rock.

// Manila bay rock, island grooves and highland riffs.
const PH_PATTERNS = {
  PH_EM: EXPANSION83_PATTERNS.Dm1,
  PH_AM: EXPANSION83_PATTERNS.JP_AM,
  PH_G: EXPANSION83_PATTERNS.C1,
  PH_D: EXPANSION83_PATTERNS.D1,
  PH_DM: EXPANSION83_PATTERNS.JP_ALT2,
  PH_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  PH_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  PH_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  PH_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Kuala Lumpur tower rock, strait grooves and island riffs.
const MY_PATTERNS = {
  MY_EM: EXPANSION83_PATTERNS.Dm1,
  MY_AM: EXPANSION83_PATTERNS.JP_AM,
  MY_G: EXPANSION83_PATTERNS.C1,
  MY_D: EXPANSION83_PATTERNS.D1,
  MY_DM: EXPANSION83_PATTERNS.JP_ALT2,
  MY_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  MY_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  MY_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  MY_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Bangkok street rock, temple grooves and Andaman riffs.
const TH_PATTERNS = {
  TH_EM: EXPANSION83_PATTERNS.Dm1,
  TH_AM: EXPANSION83_PATTERNS.JP_AM,
  TH_G: EXPANSION83_PATTERNS.C1,
  TH_D: EXPANSION83_PATTERNS.D1,
  TH_DM: EXPANSION83_PATTERNS.JP_ALT2,
  TH_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  TH_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  TH_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  TH_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Hanoi old-quarter rock, coastal grooves and highland riffs.
const VN_PATTERNS = {
  VN_EM: EXPANSION83_PATTERNS.Dm1,
  VN_AM: EXPANSION83_PATTERNS.JP_AM,
  VN_G: EXPANSION83_PATTERNS.C1,
  VN_D: EXPANSION83_PATTERNS.D1,
  VN_DM: EXPANSION83_PATTERNS.JP_ALT2,
  VN_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  VN_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  VN_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  VN_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Singapore river rock, heartland grooves and ridge riffs.
const SG_PATTERNS = {
  SG_EM: EXPANSION83_PATTERNS.Dm1,
  SG_AM: EXPANSION83_PATTERNS.JP_AM,
  SG_G: EXPANSION83_PATTERNS.C1,
  SG_D: EXPANSION83_PATTERNS.D1,
  SG_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SG_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SG_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  SG_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SG_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION127_PATTERNS = {
  ...PH_PATTERNS,
  ...MY_PATTERNS,
  ...TH_PATTERNS,
  ...VN_PATTERNS,
  ...SG_PATTERNS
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

export const EXPANSION127_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION127_PATTERNS[pattern];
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

export const EXPANSION127_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
