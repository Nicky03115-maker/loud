// Catalog definitions for the 100 songs added in the hundred-and-fifty-fourth
// library expansion (song batch 152). Fresh real acts from Russian rock and
// metal (10 acts, 20 songs), Saudi Arabian metal (10 acts, 20 songs),
// Salvadoran rock and metal (10 acts, 20 songs), Cypriot rock and metal
// (10 acts, 20 songs) and Maltese rock and metal (10 acts, 20 songs):
// 50 fresh acts, 100 songs.
// Every song uses real act names and real recorded original titles. All acts
// and song titles were checked against the full library before they were
// added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Russian rock and metal
  ["RU", [
    ["Auktyon", ["Ptitsa", "Doroga"]],
    ["Tequilajazzz", ["Zimnee solntse", "Tishina i volshebstvo"]],
    ["Kipelov", ["Ya zdes", "Reki vremen"]],
    ["Black Obelisk", ["Stena", "Dom zhyoltogo sna"]],
    ["Master", ["Talk of the Devil", "Tsar"]],
    ["Kruiz", ["Krutitsya volchok", "Dalniy svet"]],
    ["Pornofilmy", ["Ya tak soskuchilsya", "V diapazone"]],
    ["Louna", ["Sdelay gromche!", "Boytsovskiy klub"]],
    ["Epidemia", ["Proydi svoy put", "Vsadnik iz lda"]],
    ["Amatory", ["Kilometry", "Sotni raz"]],
  ]],
  // Saudi Arabian metal
  ["SA", [
    ["Creative Waste", ["Blowback", "Condemned"]],
    ["Immortal Pain", ["Unhealed", "Corrupted Mind"]],
    ["Wasted Land", ["The Dark Passenger", "Into Chaos I Lost"]],
    ["Ostoraton", ["Rehla", "Destiny I"]],
    ["Sound of Ruby", ["Lying to My Psychiatrist", "Fannan"]],
    ["Entropia", ["Son of Dracula", "Chaos in Silence"]],
    ["Breeze of the Dying", ["If I Am the Storm", "This City Burns"]],
    ["9Six6", ["Noob", "Deeper"]],
    ["Sijjeel", ["Mental Paralysis", "Climbing Into the Abyss"]],
    ["Immortal Seth", ["Belief That Grows Darker", "Seth of the Desert"]],
  ]],
  // Salvadoran rock and metal
  ["SV", [
    ["Araña", ["La Semilla de la Vida", "La verdad efímera"]],
    ["Gaia Metal", ["Entiérrame", "Por tu amor"]],
    ["Souls of Steel", ["Burning Love", "Eternal One"]],
    ["Criminis", ["1932", "Corderos"]],
    ["Torniquete", ["Psicópata", "El loco mosh"]],
    ["Renegado", ["Tiempos De Cambiar", "La Profecia"]],
    ["Voltar", ["Voyager", "Sunbeam"]],
    ["Toma el Riesgo", ["Cierra la Bocota", "Nunca te Importó"]],
    ["Metamorffosis", ["Me Amas", "Sale el sol"]],
    ["Kabak", ["Catástrofe Letrinal", "Descomposición Cerebral"]],
  ]],
  // Cypriot rock and metal
  ["CY", [
    ["Winter's Verge", ["We're Dust", "I Am One"]],
    ["Blynd", ["Bread and Circuses", "Invictus"]],
    ["Armageddon Rev 16:16", ["Fallen Angels and Lost Souls", "Human Sundown"]],
    ["Arrayan Path", ["The Bible Bleeds", "Clepsydra"]],
    ["Solitary Sabred", ["The Skeleton King", "Spectral Domain"]],
    ["Infected Syren", ["Infected Circus", "Sick"]],
    ["Zivanished", ["Krush Skull Violence", "Massai"]],
    ["Stormcast", ["The Ghost Eater", "Lushai Hills"]],
    ["Lethal Saint", ["Chains of the Devil", "Heavy Metal Knights"]],
    ["Astronomikon", ["Witch Hunter", "Anatolia"]],
  ]],
  // Maltese rock and metal
  ["MT", [
    ["BILA", ["Thousand Wolves", "Drowner"]],
    ["Double Standard", ["Mt. Focus", "Earth 1"]],
    ["Brodu", ["Tfejt", "Inċedi le"]],
    ["Hemplifier", ["Brujo", "Weedcraft"]],
    ["Nomad Son", ["Forever Twilight", "Shallow Grave"]],
    ["Beheaded", ["Għadam", "Xtrajt l-infern"]],
    ["Abysmal Torment", ["The Misanthrope", "Second Death"]],
    ["Albert Bell's Sacro Sanctus", ["Sword of Fierbois", "War, Metal and Leather"]],
    ["Mur.Doc 104", ["The Undying", "Ignorant Masses"]],
    ["Animamortua", ["Blackhole", "Dying Universe"]],
  ]],
];

// Each lane has fresh acts. Each act has two fresh real songs.
// Russian, Saudi Arabian, Salvadoran, Cypriot and Maltese acts.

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

export const EXPANSION154_PATTERNS = {
  ...LANE_PATTERNS.RU,
  ...LANE_PATTERNS.SA,
  ...LANE_PATTERNS.SV,
  ...LANE_PATTERNS.CY,
  ...LANE_PATTERNS.MT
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

export const EXPANSION154_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION154_PATTERNS[pattern];
  if (!p) throw new Error(`Unknown pattern in ${id}: ${pattern}`);
  const mainProg = `${p.v} | ${p.p} | ${p.c} | ${p.v}`;
  const power = p.i.trim().split(/s+/).every((token) => token.endsWith('5'));
  return [
    id, title, artist, 'standard', level, mainProg, easy, bpm,
    (power ? HARD_POWER : HARD_OPEN)[level],
    (power ? LEARN_POWER : LEARN_OPEN)[level],
    { key, pattern, repeat, note }
  ];
});

export const EXPANSION154_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
