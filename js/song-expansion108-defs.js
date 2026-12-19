// Catalog definitions for the 100 songs added in the hundred-and-eighth library
// expansion (song batch 106). Spread across five lanes: Serbian rock (20 songs,
// 10 bands); Kazakh rock (20 songs, 10 bands); Bahraini and Yemeni rock (20
// songs, 10 bands); Malawian and Eswatini (Swazi) rock (20 songs, 10 bands);
// and Sardinian and Sicilian rock (20 songs, 10 bands).
// All 50 bands are new to the library. Every song was checked
// against the full library by artist and title before it was added. Song pages
// are normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has
// 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Serbian rock. Belgrade garage rock, Novi Sad grooves and Serbian riffs.
const SRB_PATTERNS = {
  SRB_EM: EXPANSION83_PATTERNS.JP_EM,
  SRB_AM: EXPANSION83_PATTERNS.JP_AM,
  SRB_G: EXPANSION83_PATTERNS.JP_G,
  SRB_D: EXPANSION83_PATTERNS.NWV_D,
  SRB_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SRB_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SRB_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  SRB_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SRB_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Kazakh rock. Almaty garage rock, Astana grooves and steppe riffs.
const KAZ_PATTERNS = {
  KAZ_EM: EXPANSION83_PATTERNS.JP_EM,
  KAZ_AM: EXPANSION83_PATTERNS.JP_AM,
  KAZ_G: EXPANSION83_PATTERNS.JP_G,
  KAZ_D: EXPANSION83_PATTERNS.NWV_D,
  KAZ_DM: EXPANSION83_PATTERNS.JP_ALT2,
  KAZ_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  KAZ_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  KAZ_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  KAZ_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Bahraini rock. Manama garage rock, Muharraq grooves and Gulf riffs.
const BHR_PATTERNS = {
  BHR_EM: EXPANSION83_PATTERNS.JP_EM,
  BHR_AM: EXPANSION83_PATTERNS.JP_AM,
  BHR_G: EXPANSION83_PATTERNS.JP_G,
  BHR_D: EXPANSION83_PATTERNS.NWV_D,
  BHR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  BHR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  BHR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  BHR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  BHR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Yemeni rock. Sanaa garage rock, Aden grooves and Red Sea riffs.
const YEM_PATTERNS = {
  YEM_EM: EXPANSION83_PATTERNS.JP_EM,
  YEM_AM: EXPANSION83_PATTERNS.JP_AM,
  YEM_G: EXPANSION83_PATTERNS.JP_G,
  YEM_D: EXPANSION83_PATTERNS.NWV_D,
  YEM_DM: EXPANSION83_PATTERNS.JP_ALT2,
  YEM_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  YEM_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  YEM_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  YEM_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Malawian rock. Lilongwe garage rock, Blantyre grooves and lake riffs.
const MWI_PATTERNS = {
  MWI_EM: EXPANSION83_PATTERNS.JP_EM,
  MWI_AM: EXPANSION83_PATTERNS.JP_AM,
  MWI_G: EXPANSION83_PATTERNS.JP_G,
  MWI_D: EXPANSION83_PATTERNS.NWV_D,
  MWI_DM: EXPANSION83_PATTERNS.JP_ALT2,
  MWI_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  MWI_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  MWI_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  MWI_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Eswatini (Swazi) rock. Mbabane garage rock, Manzini grooves and Swazi riffs.
const ESW_PATTERNS = {
  ESW_EM: EXPANSION83_PATTERNS.JP_EM,
  ESW_AM: EXPANSION83_PATTERNS.JP_AM,
  ESW_G: EXPANSION83_PATTERNS.JP_G,
  ESW_D: EXPANSION83_PATTERNS.NWV_D,
  ESW_DM: EXPANSION83_PATTERNS.JP_ALT2,
  ESW_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  ESW_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  ESW_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  ESW_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Sardinian rock. Cagliari garage rock, Nuoro grooves and island riffs.
const SAR_PATTERNS = {
  SAR_EM: EXPANSION83_PATTERNS.JP_EM,
  SAR_AM: EXPANSION83_PATTERNS.JP_AM,
  SAR_G: EXPANSION83_PATTERNS.JP_G,
  SAR_D: EXPANSION83_PATTERNS.NWV_D,
  SAR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SAR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SAR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  SAR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SAR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Sicilian rock. Palermo garage rock, Catania grooves and Mediterranean riffs.
const SIC_PATTERNS = {
  SIC_EM: EXPANSION83_PATTERNS.JP_EM,
  SIC_AM: EXPANSION83_PATTERNS.JP_AM,
  SIC_G: EXPANSION83_PATTERNS.JP_G,
  SIC_D: EXPANSION83_PATTERNS.NWV_D,
  SIC_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SIC_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SIC_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  SIC_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SIC_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION108_PATTERNS = {
  ...SRB_PATTERNS,
  ...KAZ_PATTERNS,
  ...BHR_PATTERNS,
  ...YEM_PATTERNS,
  ...MWI_PATTERNS,
  ...ESW_PATTERNS,
  ...SAR_PATTERNS,
  ...SIC_PATTERNS
};

// Each lane has fresh bands. Every band has two fresh songs.
const BAND_LANES = [
  // Serbian rock (Serbia)
  ['SRB', [
    ['Kalemegdan Echo', ['Kalemegdan Lanterns', 'Danube Terrace']],
    ['Novi Sad Static', ['Petrovaradin Fog', 'Freedom Square Static']],
    ['Nis Voltage', ['Nis Fortress Glow', 'Morava Wire']],
    ['Kragujevac Riot', ['Sumarice Flame', 'Old Foundry Beat']],
    ['Subotica Tides', ['Palic Lake Ripple', 'Art Nouveau Window']],
    ['Zlatibor Drift', ['Gold Gondola Sky', 'Stopica Cave Echo']],
    ['Vrsac Fuse', ['Vrsac Tower Lights', 'Banat Plain Pulse']],
    ['Smederevo Ember', ['Danube Fortress Ash', 'Old Cellar Warmth']],
    ['Uzice Signal', ['Tara Ridge Signal', 'Old Town Square']],
    ['Sabac Wave', ['Sava River Wave', 'Sabac Night Bus']]
  ]],
  // Kazakh rock (Kazakhstan)
  ['KAZ', [
    ['Almaty Ember', ['Zailiyskiy Ridge', 'Kok-Tobe Lights']],
    ['Astana Static', ['Bayterek Spark', 'Steppe Wind Tower']],
    ['Shymkent Fuse', ['Shymkent Bazaar Beat', 'Sayram Street']],
    ['Karaganda Volt', ['Miner Lamp Glow', 'Karaganda Wire']],
    ['Aktau Tides', ['Caspian Shoreline', 'Mangystau Cliffs']],
    ['Burabay Echo', ['Burabay Pines', 'Okzhetpes Rock']],
    ['Turkistan Riff', ['Mausoleum Gate', 'Silk Road Strings']],
    ['Semey Drift', ['Irtysh Drift', 'Bridge of Peace']],
    ['Oskemen Signal', ['Altai Foothills', 'Ust-Kamenogorsk Signal']],
    ['Kostanay Wave', ['Turgay Steppe', 'Kostanay Sunrise']]
  ]],
  // Bahraini and Yemeni rock (Bahrain)
  ['BHR', [
    ['Manama Echo', ['Pearl Roundabout Lights', 'Manama Souq Beat']],
    ['Muharraq Tides', ['Muharraq Pearl Path', 'Arad Fort Breeze']],
    ['Riffa Voltage', ['Riffa Fort Wire', 'Dilmun Echoes']],
    ['Sitra Fuse', ['Sitra Causeway Fuse', 'Tubli Bay Glow']],
    ['Budaiya Drift', ['Budaiya Palm Coast', 'Al Fateh Fountain']]
  ]],
  // Bahraini and Yemeni rock (Yemen)
  ['YEM', [
    ['Sanaa Signal', ['Old Sanaa Windows', 'Jabal Nuqum Signal']],
    ['Aden Current', ['Aden Crater Shore', 'Tawahi Harbor Current']],
    ['Taiz Ember', ['Taiz Mountain Ember', 'Cairo Castle Steps']],
    ['Mukalla Wave', ['Mukalla Coast Wave', 'Hadhramaut Cliffs']],
    ['Ibb Riff', ['Ibb Green Terrace', 'Jiblah Hill Riff']]
  ]],
  // Malawian and Eswatini (Swazi) rock (Malawi)
  ['MWI', [
    ['Lilongwe Ember', ['Lilongwe Market Lights', 'Civic Center Ember']],
    ['Blantyre Static', ['Mount Soche Static', 'Blantyre Railway Beat']],
    ['Mzuzu Drift', ['Mzuzu Highland Drift', 'Viphya Forest Mist']],
    ['Zomba Signal', ['Zomba Plateau Signal', 'Zomba Market Beat']],
    ['Mangochi Tides', ['Lake Malawi Ripple', 'Mangochi Baobab Shore']]
  ]],
  // Malawian and Eswatini (Swazi) rock (Eswatini)
  ['ESW', [
    ['Mbabane Volt', ['Mbabane Hill Volt', 'Sibebe Rock Echo']],
    ['Manzini Fuse', ['Manzini Market Fuse', 'Matsapha Road Beat']],
    ['Lobamba Echo', ['Lobamba Royal Echo', 'Somhlolo Ground Pulse']],
    ['Ezulwini Riff', ['Ezulwini Valley Riff', 'Mantenga Falls Mist']],
    ['Piggs Peak Pulse', ['Piggs Peak Pine Pulse', 'Maguga Dam Glow']]
  ]],
  // Sardinian and Sicilian rock (Sardinia)
  ['SAR', [
    ['Cagliari Ember', ['Cagliari Salt Pans', 'Bastione Saint Remy Glow']],
    ['Nuoro Signal', ['Supramonte Signal', 'Nuoro Mountain Wire']],
    ['Sassari Tides', ['Sassari Stone Tides', 'Asinara Coast Breeze']],
    ['Oristano Fuse', ['Oristano Tower Fuse', 'Tharros Ruins Beat']],
    ['Olbia Wave', ['Olbia Harbor Wave', 'Costa Smeralda Glow']]
  ]],
  // Sardinian and Sicilian rock (Sicily)
  ['SIC', [
    ['Palermo Static', ['Palermo Market Static', 'Monreale Mosaic Lights']],
    ['Catania Voltage', ['Etna Lava Voltage', 'Catania Sea Front Beat']],
    ['Siracusa Echo', ['Ortigia Echo', 'Siracusa Harbor Stone']],
    ['Taormina Riff', ['Taormina Cliff Riff', 'Greek Theater Glow']],
    ['Trapani Drift', ['Trapani Salt Wind', 'Erice Hill Drift']]
  ]]
];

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
  EM: { key: 'E minor', bpm: 106, level: 3, repeat: 'REP80', note: 'STD_MIX', easy: 'Em C G D' },
  DM: { key: 'D minor', bpm: 120, level: 3, repeat: 'REP90', note: 'STD_MIX', easy: 'Dm F C G' },
  G: { key: 'G major', bpm: 88, level: 2, repeat: 'REP80', note: 'STD_OPEN', easy: 'G D Em C' },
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

export const EXPANSION108_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION108_PATTERNS[pattern];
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

export const EXPANSION108_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
