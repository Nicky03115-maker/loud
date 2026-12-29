// Catalog definitions for the 100 songs added in the hundred-and-ninth library
// expansion (song batch 107). Spread across five lanes: Breton rock (20 songs,
// 10 bands); Estonian rock (20 songs, 10 bands); Latvian rock (20 songs,
// 10 bands); Asturian rock (20 songs, 10 bands); and Flemish rock (20 songs,
// 10 bands). All 50 bands are new to the library. Every song was checked
// against the full library by artist and title before it was added. Song pages
// are normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has
// 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Breton rock. Rennes garage rock, Brest grooves and Brittany riffs.
const BRE_PATTERNS = {
  BRE_EM: EXPANSION83_PATTERNS.Dm1,
  BRE_AM: EXPANSION83_PATTERNS.JP_AM,
  BRE_G: EXPANSION83_PATTERNS.C1,
  BRE_D: EXPANSION83_PATTERNS.D1,
  BRE_DM: EXPANSION83_PATTERNS.JP_ALT2,
  BRE_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  BRE_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  BRE_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  BRE_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Estonian rock. Tallinn garage rock, Tartu grooves and Baltic riffs.
const EST_PATTERNS = {
  EST_EM: EXPANSION83_PATTERNS.Dm1,
  EST_AM: EXPANSION83_PATTERNS.JP_AM,
  EST_G: EXPANSION83_PATTERNS.C1,
  EST_D: EXPANSION83_PATTERNS.D1,
  EST_DM: EXPANSION83_PATTERNS.JP_ALT2,
  EST_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  EST_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  EST_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  EST_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Latvian rock. Riga garage rock, Liepaja grooves and Daugava riffs.
const LVA_PATTERNS = {
  LVA_EM: EXPANSION83_PATTERNS.Dm1,
  LVA_AM: EXPANSION83_PATTERNS.JP_AM,
  LVA_G: EXPANSION83_PATTERNS.C1,
  LVA_D: EXPANSION83_PATTERNS.D1,
  LVA_DM: EXPANSION83_PATTERNS.JP_ALT2,
  LVA_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  LVA_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  LVA_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  LVA_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Asturian rock. Oviedo garage rock, Gijon grooves and Cantabrian riffs.
const AST_PATTERNS = {
  AST_EM: EXPANSION83_PATTERNS.Dm1,
  AST_AM: EXPANSION83_PATTERNS.JP_AM,
  AST_G: EXPANSION83_PATTERNS.C1,
  AST_D: EXPANSION83_PATTERNS.D1,
  AST_DM: EXPANSION83_PATTERNS.JP_ALT2,
  AST_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  AST_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  AST_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  AST_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Flemish rock. Antwerp garage rock, Ghent grooves and Flanders riffs.
const FLE_PATTERNS = {
  FLE_EM: EXPANSION83_PATTERNS.Dm1,
  FLE_AM: EXPANSION83_PATTERNS.JP_AM,
  FLE_G: EXPANSION83_PATTERNS.C1,
  FLE_D: EXPANSION83_PATTERNS.D1,
  FLE_DM: EXPANSION83_PATTERNS.JP_ALT2,
  FLE_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  FLE_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  FLE_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  FLE_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION109_PATTERNS = {
  ...BRE_PATTERNS,
  ...EST_PATTERNS,
  ...LVA_PATTERNS,
  ...AST_PATTERNS,
  ...FLE_PATTERNS
};

// Each lane has fresh bands. Every band has two fresh songs.
const BAND_LANES = [
  // Breton rock (Brittany, France)
  ['BRE', [
    ['Rennes Ravel', ['Rennes Rain on Slate', 'Vilaine River Echo']],
    ['Brest Beacon', ['Brest Harbor Signal', 'Recouvrance Stairs']],
    ['Quimper Quarry', ['Quimper Glaze Morning', 'Odet River Stone']],
    ['Vannes Vellum', ['Vannes Harbor Ledger', 'Golfe Butterfly Wind']],
    ['Lorient Lantern', ['Lorient Low Tide', 'Keroman Lantern']],
    ['Carnac Cairn', ['Carnac Granite Row', 'Megalith Dawn']],
    ['Douarnenez Gale', ['Douarnenez Gale', 'Sardine Fleet Home']],
    ['Concarneau Keel', ['Concarneau Walled Harbor', 'Blue Net Morning']],
    ['Fougeres Forge', ['Fougeres Castle Iron', 'Nancon River Spark']],
    ['Redon Reeds', ['Redon Canal Reeds', 'Vilaine Lock Keeper']]
  ]],
  // Estonian rock (Estonia)
  ['EST', [
    ['Tallinn Tin Roof', ['Tallinn Old Town Tin', 'Kalamaja Morning']],
    ['Tartu Tinder', ['Tartu River Ember', 'Emajogi Bridge']],
    ['Narva North Wind', ['Narva Castle Wind', 'Ivangorod Border Light']],
    ['Parnu Pine', ['Parnu Beach Dunes', 'Parnu River Mouth']],
    ['Rakvere Rune', ['Rakvere Castle Hill', 'Tarvas Statue Shadow']],
    ['Viljandi Vault', ['Viljandi Lake Ripple', 'Ohne Garden Path']],
    ['Haapsalu Haze', ['Haapsalu Sea Mist', 'Kuursaal Promenade']],
    ['Kuressaare Kite', ['Kuressaare Castle Kite', 'Saaremaa Windmill']],
    ['Otepaa Orchard', ['Otepaa Hill Orchard', 'Puhajarv Lake Glow']],
    ['Lahemaa Lichen', ['Lahemaa Pine Coast', 'Kasispea Boulder']]
  ]],
  // Latvian rock (Latvia)
  ['LVA', [
    ['Riga Rye', ['Riga Rooftop Rye', 'Daugava Bridge Glow']],
    ['Liepaja Lace', ['Liepaja Sea Breeze Lace', 'Karosta Wall Echo']],
    ['Jelgava Linen', ['Jelgava Palace Linen', 'Lielupe River Fold']],
    ['Daugavpils Dune', ['Daugavpils Fortress Dune', 'Daugava Bend']],
    ['Cesis Candle', ['Cesis Castle Candle', 'Gauja Valley Smoke']],
    ['Sigulda Spruce', ['Sigulda Spruce Trail', 'Gutmanis Cave Echo']],
    ['Kuldiga Quill', ['Kuldiga Brick Bridge', 'Venta Waterfall Line']],
    ['Ventspils Vane', ['Ventspils Harbor Vane', 'Baltic Pier Light']],
    ['Jurmala Jetty', ['Jurmala Jetty Rain', 'Dzintari Pine Air']],
    ['Gauja Gorse', ['Gauja River Gorse', 'Ligatne Paper Mill']]
  ]],
  // Asturian rock (Asturias, Spain)
  ['AST', [
    ['Oviedo Oak', ['Oviedo Old Quarter Oak', 'Naranco Hill Wind']],
    ['Gijon Gulls', ['Gijon Marina Gulls', 'Cimadevilla Stairs']],
    ['Aviles Anchor', ['Aviles Harbor Anchor', 'Niemeyer Curve Light']],
    ['Llanes Limestone', ['Llanes Limestone Cove', 'Bufones Sea Spray']],
    ['Covadonga Cave', ['Covadonga Cave Echo', 'Enol Lake Mirror']],
    ['Picos Pasture', ['Picos Pasture Dawn', 'Urriellu Peak Shadow']],
    ['Cudillero Cliff', ['Cudillero Cliff Houses', 'Playa de Aguilar Tide']],
    ['Ribadesella Rope', ['Ribadesella Rope Walk', 'Sella River Canoe']],
    ['Langreo Loom', ['Langreo Foundry Loom', 'Nalon Valley Steel']],
    ['Luarca Lookout', ['Luarca White Harbor', 'Cantabrian Sea Watch']]
  ]],
  // Flemish rock (Flanders, Belgium)
  ['FLE', [
    ['Antwerp Amber', ['Antwerp Dock Amber', 'Scheldt River Lantern']],
    ['Ghent Gable', ['Ghent Gable Steps', 'Graslei Water Line']],
    ['Bruges Canal', ['Bruges Canal Bells', 'Begijnhof Courtyard']],
    ['Leuven Lark', ['Leuven Library Lark', 'Dijle River Path']],
    ['Mechelen Mill', ['Mechelen Carillon Mill', 'Sint-Rombout Tower']],
    ['Hasselt Hazel', ['Hasselt Hazel Square', 'Demer River Green']],
    ['Kortrijk Lace', ['Kortrijk Lace Bridge', 'Leie River Weave']],
    ['Ostend Oar', ['Ostend Pier Oar', 'North Sea Ferry']],
    ['Ypres Yew', ['Ypres Cloth Hall Yew', 'Menin Gate Morning']],
    ['Genk Glass', ['Genk Coal Glass', 'C-mine Winter']]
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

export const EXPANSION109_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION109_PATTERNS[pattern];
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

export const EXPANSION109_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
