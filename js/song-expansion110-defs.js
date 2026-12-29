// Catalog definitions for the 100 songs added in the hundred-and-tenth library
// expansion (song batch 108). Spread across five lanes: Slovak rock (20 songs,
// 10 bands); Frisian rock (20 songs, 10 bands); Corsican rock (20 songs,
// 10 bands); Basotho rock from Lesotho (20 songs, 10 bands); and Siberian rock
// from Buryatia and Yakutia (20 songs, 10 bands). All 50 bands are new to the
// library. Every song was checked against the full library by artist and title
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Slovak rock (Slovakia)
  ['SVK', [
    ["Bratislava Bend", ['Danubian Bridge Hum', 'Old Town Tram Bell']],
    ["Kosice Kiln", ['Steel Yard Sunrise', 'Hlavna Street Echo']],
    ["Presov Pulley", ['Torysa River Drift', 'Salt Mine Lantern']],
    ["Zilina Zephyr", ['Vah River Curve', 'Mala Fatra Mist']],
    ["Nitra Nectar", ['Nitra Castle Corn', 'Zobor Hill Trail']],
    ["Banska Bystrica Bell", ['Tatra Terrace Bells', 'Hron River Bench']],
    ["Trencin Turret", ['Castle Well Shadow', 'Vah Embankment']],
    ["Trnava Tile", ['Synagogue Courtyard', 'Little Rome Spire']],
    ["Poprad Pulses", ['High Tatras Glow', 'Electric Tramline']],
    ["Bardejov Banner", ['Gothic Square Morning', 'Spa Park Fountain']]
  ]],
  // Frisian rock (Friesland, Netherlands)
  ['FRY', [
    ["Leeuwarden Loom", ['Oldehove Lean', 'Canal House Rain']],
    ["Harlingen Hull", ['Harbor Rope Chime', 'Wadden Ferry Wake']],
    ["Sneek Sails", ['Watergate Bells', 'Elfstedentocht Ice']],
    ["Dokkum Dunes", ['Boniface Well', 'Northern Dike Road']],
    ["Franeker Flask", ['Eise Eisinga Orrery', 'Planet Room Tick']],
    ["Bolsward Brew", ['Terp Green Mound', 'Eleven Cities Sign']],
    ["Workum Waves", ['Brick Sail Loft', 'IJsselmeer Wind']],
    ["Hindeloopen Hues", ['Painted Cupboard Blue', 'Lock Gate Dawn']],
    ["Drachten Drift", ['Peat Canal Bend', 'Frisian Flag Stripe']],
    ["Heerenveen Hearth", ['Thialf Ice Glare', 'Veen Canal Dusk']]
  ]],
  // Corsican rock (Corsica, France)
  ['CRS', [
    ["Ajaccio Anchor", ['Sanguinaires Watch', 'Citadel Rampart Tide']],
    ["Bastia Beacon", ['Old Port Net Mender', 'Terra Vecchia Stairs']],
    ["Corte Compass", ['Corte Citadel Hill', 'Restonica Gorge Pool']],
    ["Bonifacio Breeze", ['White Cliff Stair', 'Bonifacio Strait Gale']],
    ["Porto-Vecchio Pine", ['Palombaggia Pine Shade', 'Santa Giulia Shore']],
    ["Calvi Coral", ['Revellata Light', 'Sandy Cove Drift']],
    ["Sartene Stone", ['Granite Alley Echo', 'Roccapina Lion Rock']],
    ["L'Ile-Rousse Lamplight", ['Ile-Rousse Market Shade', 'Place Paoli Morning']],
    ["Saint-Florent Salt", ['Nebbio Vine Slope', 'Agriates Trail Dust']],
    ["Propriano Pier", ['Valinco Bay Ripple', 'Campomoro Watchtower']]
  ]],
  // Basotho rock (Lesotho)
  ['BAS', [
    ["Maseru Mantle", ['Maseru Morning Bus', 'Caledon River Bend']],
    ["Teyateyaneng Thatch", ['Thaba Bosiu Gate', 'Mohokare Mist']],
    ["Mafeteng Mill", ['Mafeteng Stone Wall', 'Sandstone Ridge Wind']],
    ["Hlotse Hearth", ['Hlotse River Ford', 'Maloti Foothill Fire']],
    ["Mohale Valley Harp", ['Mohale Valley Dawn', 'Senqu River Stone']],
    ["Quthing Quill", ['Quthing Canyon Echo', 'Senqu Headwater Song']],
    ["Mokhotlong Marker", ['Sani Pass Ascent', 'Thabana Ntlenyana Snow']],
    ["Thaba Tseka Thread", ['Katse Dam Mirror', 'Malibamatso Gorge']],
    ["Butha-Buthe Beacon", ['Moteng Pass Cloud', 'Oxbow Morning']],
    ["Semonkong Spindle", ['Semonkong Falls Roar', 'Maletsunyane Gorge Mist']]
  ]],
  // Siberian rock (Buryatia and Yakutia, Russia)
  ['SIB', [
    ["Ulan-Ude Lantern", ['Selenga River Wind', 'Horsehead Fiddle Bow']],
    ["Kyakhta Keys", ['Tea Road Gate', 'Border Market Dawn']],
    ["Gusinoozersk Glass", ['Goose Lake Shimmer', 'Datsan Prayer Flag']],
    ["Olkhon Oar", ['Shaman Rock Dawn', 'Baikal Ice Crack']],
    ["Severobaykalsk Shade", ['North Baikal Pier', 'BAM Railway Hum']],
    ["Yakutsk Yard", ['Lena River Ice Road', 'Permafrost Cellar']],
    ["Neryungri Northlight", ['Aurora Over Aldan', 'Coal Town Dawn']],
    ["Mirny Mirror", ['Diamond Pipe Shine', 'Kimberlite Road']],
    ["Olekminsk Orbit", ['Olekma River Bend', 'Lena Tributary Mist']],
    ["Verkhoyansk Vigil", ['Cold Pole Morning', 'Indigirka Frost Glow']]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// Bratislava garage rock, Kosice grooves and Tatra riffs.
const SVK_PATTERNS = {
  SVK_EM: EXPANSION83_PATTERNS.Dm1,
  SVK_AM: EXPANSION83_PATTERNS.JP_AM,
  SVK_G: EXPANSION83_PATTERNS.C1,
  SVK_D: EXPANSION83_PATTERNS.D1,
  SVK_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SVK_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SVK_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  SVK_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SVK_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Leeuwarden garage rock, Sneek grooves and Wadden riffs.
const FRY_PATTERNS = {
  FRY_EM: EXPANSION83_PATTERNS.Dm1,
  FRY_AM: EXPANSION83_PATTERNS.JP_AM,
  FRY_G: EXPANSION83_PATTERNS.C1,
  FRY_D: EXPANSION83_PATTERNS.D1,
  FRY_DM: EXPANSION83_PATTERNS.JP_ALT2,
  FRY_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  FRY_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  FRY_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  FRY_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Ajaccio garage rock, Bastia grooves and mountain riffs.
const CRS_PATTERNS = {
  CRS_EM: EXPANSION83_PATTERNS.Dm1,
  CRS_AM: EXPANSION83_PATTERNS.JP_AM,
  CRS_G: EXPANSION83_PATTERNS.C1,
  CRS_D: EXPANSION83_PATTERNS.D1,
  CRS_DM: EXPANSION83_PATTERNS.JP_ALT2,
  CRS_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  CRS_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  CRS_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  CRS_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Maseru garage rock, mountain grooves and Maloti riffs.
const BAS_PATTERNS = {
  BAS_EM: EXPANSION83_PATTERNS.Dm1,
  BAS_AM: EXPANSION83_PATTERNS.JP_AM,
  BAS_G: EXPANSION83_PATTERNS.C1,
  BAS_D: EXPANSION83_PATTERNS.D1,
  BAS_DM: EXPANSION83_PATTERNS.JP_ALT2,
  BAS_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  BAS_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  BAS_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  BAS_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Ulan-Ude garage rock, Yakutsk grooves and taiga riffs.
const SIB_PATTERNS = {
  SIB_EM: EXPANSION83_PATTERNS.Dm1,
  SIB_AM: EXPANSION83_PATTERNS.JP_AM,
  SIB_G: EXPANSION83_PATTERNS.C1,
  SIB_D: EXPANSION83_PATTERNS.D1,
  SIB_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SIB_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SIB_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  SIB_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SIB_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION110_PATTERNS = {
  ...SVK_PATTERNS,
  ...FRY_PATTERNS,
  ...CRS_PATTERNS,
  ...BAS_PATTERNS,
  ...SIB_PATTERNS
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

export const EXPANSION110_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION110_PATTERNS[pattern];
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

export const EXPANSION110_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
