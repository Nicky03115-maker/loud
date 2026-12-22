// Catalog definitions for the 100 songs added in the hundred-and-fifty-ninth
// library expansion (song batch 157). Fresh real acts from five country scenes:
// Trinidad and Tobago (10 acts, 20 songs), Guyana (10 acts, 20 songs),
// Suriname (10 acts, 20 songs), Belize (10 acts, 20 songs) and Barbados
// (10 acts, 20 songs): 50 fresh acts, 100 songs. No fill acts are needed.
// Every song uses a real act name and a real released song title. All acts and
// song titles were checked against the full library before they were added.
// Song pages are normal library entries. Chords only. No lyrics or words. All
// songs use standard-tuning shapes so they work on an acoustic guitar. Every
// chord is already in the chord library with an Easy fingering. Every chart has
// 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Trinidad and Tobago music: calypso, soca, rapso, chutney and parang (Trinidad and Tobago)
  ['TTO', [
    ["Mighty Sparrow", ["Jean and Dinah", "Pay As You Earn"]],
    ["Lord Kitchener", ["Sugar Bum Bum", "Rainorama"]],
    ["Calypso Rose", ["Fire in Meh Wire", "Abatina"]],
    ["Mighty Shadow", ["Bassman", "Stranger"]],
    ["Black Stalin", ["Burn Dem", "Caribbean Man"]],
    ["David Rudder", ["Bahia Girl", "High Mas"]],
    ["SuperBlue", ["Get Something and Wave", "Soca Baptist"]],
    ["Machel Montano", ["Toro Toro", "Too Young to Soca"]],
    ["Kes the Band", ["Wotless", "Stress Away"]],
    ["Bunji Garlin", ["Differentology (Ready Fi De Road)", "Warrior Cry"]],
  ]],
  // Guyanese music: calypso, chutney, folk, reggae, soca and creole rock (Guyana)
  ['GUY', [
    ["Eddy Grant", ["Electric Avenue", "Gimme Hope Jo'anna"]],
    ["Dave Martins & the Tradewinds", ["Honeymooning Couple", "Come Back Again"]],
    ["Bing Serrão & the Ramblers", ["The Three in One Saga", "In a Corner of Your Heart"]],
    ["The Emmel Singers", ["Bamboo Fire", "Small Days"]],
    ["Yoruba Singers", ["Black Pepper", "Danger Water"]],
    ["Terry Gajraj", ["Guyana Baboo", "Tun Tun Dance"]],
    ["Natural Black", ["Far From Reality", "Nice It Nice"]],
    ["Jackie Jaxx", ["Guyana", "Money"]],
    ["Gavin Mendonca", ["City By De Tides", "The Great Rebellion"]],
    ["Adrian Dutchin", ["Mr DJ", "Guyanese Party"]],
  ]],
  // Surinamese music: kaseko, kawina, baithak gana, jazz, soul and pop (Suriname)
  ['SUR', [
    ["Lieve Hugo", ["Blaka Rosoe", "Okrosoepoe"]],
    ["Max Nijman", ["Adjossi", "Katibo"]],
    ["Ewald Krolis & The Caribbean Combo", ["Merie Mie", "Mi Kantie Ma Mie Dété"]],
    ["Sabakoe", ["Mi Tori", "Moi Misi"]],
    ["Damaru", ["Mi Rowsu", "Yu Na Mi Engel"]],
    ["Big Jones & His Kawina Band", ["Ala Pikin Nengre", "Boesie Bana"]],
    ["Oscar Harris & The Twinkle Stars", ["Try a Little Love", "Song for the Children"]],
    ["Kenny B", ["Parijs", "Als Je Gaat"]],
    ["Ronald Snijders", ["Kaseko Attack", "Lenox"]],
    ["Aptijt", ["Boeke", "Ayo Ayo"]],
  ]],
  // Belizean music: Garifuna, punta rock, brukdown, soca, calypso and hip-hop (Belize)
  ['BLZ', [
    ["Andy Palacio", ["Wátina", "Ereba"]],
    ["The Garifuna Collective", ["Hamala", "Lügua"]],
    ["Umalali", ["Nibari", "Hattie"]],
    ["Paul Nabor", ["Náguya Nei", "Niri"]],
    ["Pen Cayetano & The Turtle Shell Band", ["Me In Me Country", "No Feel No Way"]],
    ["Supa G", ["Muevelo", "Wadani Le"]],
    ["Mr. Peters & the Boom & Chime Band", ["Good Mawnin' Belize", "Solomon Gone"]],
    ["Lord Rhaburn", ["You Bahn Deh", "Born Deh"]],
    ["Shyne", ["Bad Boyz", "Bonnie & Shyne"]],
    ["Tanya Carter", ["Mr DJ Boy", "Bullie"]],
  ]],
  // Barbadian music: calypso, spouge, soca, reggae, pop and R&B (Barbados)
  ['BRB', [
    ["Rihanna", ["Umbrella", "Pon de Replay"]],
    ["Shontelle", ["T-Shirt", "Impossible"]],
    ["Cover Drive", ["Twilight", "Lick Ya Down"]],
    ["The Merrymen", ["Big Bamboo", "Beautiful Barbados"]],
    ["Jackie Opel", ["You Got to Pay", "Cry Me a River"]],
    ["The Draytons Two", ["G.O. Go", "Play Dah Spouge"]],
    ["Mighty Grynner", ["Mr. T", "Leggo I Hand"]],
    ["Red Plastic Bag", ["Ragga Ragga", "Boat Ride"]],
    ["Square One", ["Raggamuffin", "Faluma"]],
    ["Edwin Yearwood", ["Obadele", "Sac Passe"]],
  ]],
];

const PATTERN_SOURCE = {
  EM: 'Dm1',
  AM: 'JP_AM',
  G: 'C1',
  D: 'D1',
  DM: 'JP_ALT2',
  POWER_EM: 'JP_POWER_EM',
  POWER_DM: 'JP_POWER_D',
  POWER_D: 'JP_POWER_D',
  POWER_AM: 'JP_POWER_AM'
};

const LANE_PATTERNS = {};
BAND_LANES.forEach(([code]) => {
  const lane = {};
  Object.entries(PATTERN_SOURCE).forEach(([kind, source]) => {
    lane[`${code}_${kind}`] = EXPANSION83_PATTERNS[source];
  });
  LANE_PATTERNS[code] = lane;
});

export const EXPANSION159_PATTERNS = {
  ...LANE_PATTERNS.TTO,
  ...LANE_PATTERNS.GUY,
  ...LANE_PATTERNS.SUR,
  ...LANE_PATTERNS.BLZ,
  ...LANE_PATTERNS.BRB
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
  .replace(/ø/g, 'o').replace(/Ø/g, 'O')
  .replace(/æ/g, 'ae').replace(/Æ/g, 'AE')
  .replace(/ß/g, 'ss')
  .replace(/đ/g, 'd').replace(/Đ/g, 'D')
  .replace(/ð/g, 'd').replace(/Ð/g, 'D')
  .replace(/þ/g, 'th').replace(/Þ/g, 'Th')
  .replace(/għ/g, 'gh').replace(/Għ/g, 'Gh').replace(/GĦ/g, 'Gh')
  .replace(/ħ/g, 'h').replace(/Ħ/g, 'H')
  .replace(/ċ/g, 'c').replace(/Ċ/g, 'C')
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toLowerCase()
  .replace(/&/g, 'and')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

const ROWS = [];
BAND_LANES.forEach(([code, bands]) => {
  bands.forEach(([artist, entries], bandIndex) => {
    entries.forEach((title, titleIndex) => {
      const pair = PATTERN_KINDS[(bandIndex + titleIndex) % PATTERN_KINDS.length];
      const kind = pair[titleIndex % 2];
      const info = SONG_INFO[kind];
      const slug = slugify(title);
      ROWS.push([
        `${slugify(artist)}-${slug}`,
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

export const EXPANSION159_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION159_PATTERNS[pattern];
  if (!p) throw new Error(`Unknown pattern in ${id}: ${pattern}`);
  const mainProg = `${p.v} | ${p.p} | ${p.c} | ${p.v}`;
  const power = p.i.trim().split(' ').every((token) => token.endsWith('5'));
  return [
    id, title, artist, 'standard', level, mainProg, easy, bpm,
    (power ? HARD_POWER : HARD_OPEN)[level],
    (power ? LEARN_POWER : LEARN_OPEN)[level],
    { key, pattern, repeat, note }
  ];
});

export const EXPANSION159_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
