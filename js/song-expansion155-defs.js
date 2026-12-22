// Catalog definitions for the 100 songs added in the hundred-and-fifty-fifth
// library expansion (song batch 153). Fresh real acts from English rock and
// metal (10 acts, 20 songs), Macedonian rock and metal (10 acts, 20 songs),
// Kosovar and Albanian rock and metal (10 acts, 20 songs), Paraguayan rock
// and metal (10 acts, 20 songs) and Nicaraguan rock and metal (10 acts,
// 20 songs):
// 50 fresh acts, 100 songs.
// Every song uses real act names and real recorded original titles. All acts
// and song titles were checked against the full library before they were
// added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // English rock and metal
  ["EN", [
    ["Dealer", ["Better Things To Do", "Lone Wolf"]],
    ["Demon Pact", ["Eaten Alive", "Raiders"]],
    ["Mendes Prey", ["On To The Borderline", "Runnin' For You"]],
    ["Seventh Son", ["Man In The Street", "Immortal Hours"]],
    ["Hydra Vein", ["Rabid", "Crucifier"]],
    ["Lawnmower Deth", ["M.L.F.", "Seventh Church Of The Apocalyptic Lawnmower"]],
    ["Re-Animator", ["Deny Reality", "Low Life"]],
    ["The Business", ["Suburban Rebels", "Harry May"]],
    ["G.B.H.", ["Give Me Fire", "City Baby Attacked by Rats"]],
    ["Torpor", ["Interior Gestures", "As Shadow Follows Body"]],
  ]],
  // Macedonian rock and metal
  ["MK", [
    ["Area", ["Site Moi Sliki", "Oci Angelski"]],
    ["Badmingtons", ["Site Obichni Lugje", "Ako Mi Dadesh"]],
    ["Nokaut", ["Fatalna Opsesija", "Bum"]],
    ["Karma Scale", ["Deadmeat", "Sundown"]],
    ["Argus", ["Sinners", "The Voice of the Dark"]],
    ["Embryotomy", ["Reign of Supreme Tyranny", "Vicious Hell Triumph"]],
    ["SMUT", ["Posledniot Kurshum", "Tie Se Nasekade"]],
    ["Molokai", ["Gliding Through the Sewers", "Mummies Can't Surf"]],
    ["My Darkest Time", ["God's power", "In Control"]],
    ["Fonija", ["Ulici bez ime", "Nema generacija"]],
  ]],
  // Kosovar and Albanian rock and metal
  ["KO", [
    ["Jericho", ["Kanga jonë", "Nëntor i ftohtë"]],
    ["Cute Babulja", ["Tandurere", "Këngë nga kopshti"]],
    ["Sotap", ["Diskotekë", "Prishtinë"]],
    ["Pinkmetal", ["Pahiri", "Asniher"]],
    ["Shlem", ["Kanga e Lekës", "If ya feelin' low"]],
    ["Diadema", ["Vragë", "Euro"]],
    ["Crossbones", ["Under My Scars", "Enlightened Fury"]],
    ["Morgu", ["How It Ends", "Offerings"]],
    ["Oborri", ["Gjuj me dritë", "Kangë janari"]],
    ["Aten", ["I Call Upon Thy Name", "Star Born"]],
  ]],
  // Paraguayan rock and metal
  ["PY", [
    ["Slow Agony", ["Twisted Reality", "Falling Crown"]],
    ["Sabaoth", ["Martyrium", "Offering Ritual"]],
    ["Área 69", ["Un mundo así", "Historia sin final"]],
    ["Deliverans", ["La Cumbre", "Mariscal Morsa"]],
    ["Salamandra", ["Solito", "El Dedo Acusador"]],
    ["Revolber", ["Astronauta casero", "Huye hermano"]],
    ["Bohemia Urbana", ["El ritual del tereré", "Néike mitã'i"]],
    ["Querubes", ["Raw Winter", "Children of Cosmos"]],
    ["Kuazar", ["Machete Che Pope", "Silence"]],
    ["Mythika", ["La Amarga Plegaria", "Iron Hearts"]],
  ]],
  // Nicaraguan rock and metal
  ["NI", [
    ["Necrosis", ["Sombra Inmortal", "Hordas"]],
    ["Grupo Armado", ["Ecosistema Del Sistema", "Chinchilillo"]],
    ["Malos Hábitos", ["Vacio El Espacio", "Aquí Conmigo"]],
    ["Monroy y Surmenage", ["Entre tu Bala y mi Espalda", "Frío"]],
    ["Q69K", ["La Rutina Cansa", "Mi peor enemigo"]],
    ["Milly Majuc", ["El Culpable", "Yo Soy"]],
    ["Ancestral", ["Esencia de Iniquidad", "Dimensiones seculares"]],
    ["Maleficia", ["Sadistic Christian Ritual", "Your False God"]],
    ["Aversia", ["Ruinas Humanas", "Manantial Pútrido"]],
    ["Solipsis", ["Supplicium", "Disociativo"]],
  ]],
];

// Each lane has fresh acts. Each act has two fresh real songs.
// English, Macedonian, Kosovar/Albanian, Paraguayan and Nicaraguan acts.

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

export const EXPANSION155_PATTERNS = {
  ...LANE_PATTERNS.EN,
  ...LANE_PATTERNS.MK,
  ...LANE_PATTERNS.KO,
  ...LANE_PATTERNS.PY,
  ...LANE_PATTERNS.NI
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

export const EXPANSION155_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION155_PATTERNS[pattern];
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

export const EXPANSION155_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
