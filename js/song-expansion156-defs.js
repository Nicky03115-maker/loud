// Catalog definitions for the 100 songs added in the hundred-and-fifty-sixth
// library expansion (song batch 154). Fresh real acts from Honduran rock and
// metal (10 acts, 20 songs), Panamanian rock and metal (10 acts, 20 songs),
// Zambian rock and metal (10 acts, 20 songs), Botswanan rock and metal with one
// English fill act (10 acts, 20 songs since the Botswanan scene has nine fresh
// acts with two verified recordings here) and Bhutanese rock with English and
// Honduran fill acts (10 acts, 20 songs since the Bhutanese scene has one fresh
// rock act with two verified recordings here): 50 fresh acts, 100 songs.
// Every song uses real act names and real recorded original titles. All acts
// and song titles were checked against the full library before they were
// added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Honduran rock and metal
  ['HN', [
    ["Diablos Negros", ["De Mil Maneras", "No Me Lastimes"]],
    ["Orin's", ["Gitana", "Prisionero"]],
    ["Khaos", ["Somos Rock", "Roleando"]],
    ["Tsidkenu", ["Sin Mañana", "Alpha y Omega"]],
    ["Cadejo", ["Rastros de Misericordia", "Guerrero de Élite"]],
    ["Anarkia", ["Tiempos de Guerra", "Esclavitud"]],
    ["Xendra", ["Fosa Común", "El Mendigo"]],
    ["Apeiron", ["Crónicas de mi Tierra", "Fragmentos"]],
    ["Sobreporrosis", ["Lágrimas de un Chepo", "Goma Eterna"]],
    ["Kuarzo", ["De mis venas", "Gris"]],
  ]],
  // Panamanian rock and metal
  ['PA', [
    ["Océano", ["No Me Falles", "Para Ti"]],
    ["Cabeza de Martillo", ["Invasión", "El Virus del Universo"]],
    ["Enslaver", ["A Place of Terror Inside", "Voodoo Doll"]],
    ["Demacrator", ["Preacher of Doom", "Sinister Mockery"]],
    ["Equinoxio", ["Punishment of Souls", "Heralds of Darkness"]],
    ["Natha", ["Frente a Mi", "Contemplación"]],
    ["Factor VIII", ["Suerte", "Agenda"]],
    ["Komodo", ["Out of Luck", "One More Fight"]],
    ["Still Louder", ["Litio+", "Al Vacío"]],
    ["Rencilla", ["Austeridad", "Resurrección"]],
  ]],
  // Zambian rock and metal
  ['ZM', [
    ["5 Revolutions", ["I'm a Free Man", "I Feel Alright"]],
    ["The Peace", ["Black Power", "I Have Got No Money"]],
    ["The Tinkles", ["Long Legs", "Chalo Kuwama"]],
    ["The Oscillations", ["Request to God", "Kapande"]],
    ["Stasis Prey", ["Heavy Cross", "Clay"]],
    ["Poisoned Blood", ["Weeping Angels", "Our Lives"]],
    ["Keith Mlevhu", ["The Bad Will Die", "My Gun"]],
    ["Chrissy Zebby Tembo", ["My Ancestors", "Coffin Maker"]],
    ["Fireballs", ["She Devil", "On The Mountain"]],
    ["Dr. Footswitch", ["Otenta", "Everyday Has Got A New Dream"]],
  ]],
  // Botswanan rock and metal, plus one English fill act for the balance
  ['BW', [
    ["Skinflint", ["Eyes in a Leopard's Spots", "Birds and Milk, Bloody Milk"]],
    ["Wrust", ["Soulless Machine", "Just a Sinner"]],
    ["Crackdust", ["Ruptured", "Birth of Hatred"]],
    ["Metal Orizon", ["Ungazetted Mortuary", "We're Rolling"]],
    ["Stane", ["Dictator", "Fallen Heroes"]],
    ["Remuda", ["Bronco", "Wild Horse"]],
    ["Nosey Road Band", ["There's A Brother", "Bafana"]],
    ["Overthrust", ["Psychosomatic Torture", "Slay the Spectator"]],
    ["Amok", ["Marocko", "Heavy Machine"]],
    ["Hell", ["Save Us from Those Who Would Save Us", "Deathsquad"]],
  ]],
  // Bhutanese rock, plus English and Honduran fill acts for the balance
  ['BT', [
    ["Baby Floyd", ["Dhue Hema", "Gagi lap mo"]],
    ["Trespass", ["One of These Days", "Bloody Moon"]],
    ["Aragorn", ["Black Ice", "Noonday"]],
    ["Robespierre", ["Die You Heathen, Die!", "I Am a Cannibal"]],
    ["Samurai", ["Fires of Hell", "Attack"]],
    ["Jerusalem", ["Frustration", "Primitive Man"]],
    ["Necromandus", ["Don't Look Down Frank", "Hymn to Her"]],
    ["Wytch Hazel", ["Freedom Battle", "Fight"]],
    ["Arsenal de Odio", ["Cathrasher", "Con Derecho a Muerte"]],
    ["Efod", ["Paraíso Reconquistado", "Apocalíptica"]],
  ]],
];

// Each lane has fresh acts. Each act has two fresh real songs.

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

export const EXPANSION156_PATTERNS = {
  ...LANE_PATTERNS.HN,
  ...LANE_PATTERNS.PA,
  ...LANE_PATTERNS.ZM,
  ...LANE_PATTERNS.BW,
  ...LANE_PATTERNS.BT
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

export const EXPANSION156_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION156_PATTERNS[pattern];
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

export const EXPANSION156_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
