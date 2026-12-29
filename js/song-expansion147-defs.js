// Catalog definitions for the 100 songs added in the hundred-and-forty-seventh
// library expansion (song batch 145). Ten fresh rock acts each from Taiwanese,
// Ukrainian, Austrian, Swiss and Brazilian rock (50 acts, 100 songs). Every
// act has two real recorded songs. All 50 acts and all 100 song titles were
// checked against the full library before they were added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has 11
// sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Taiwanese rock
  ["TW", [
    ["Chthonic", ["Takao", "Supreme Pain for the Tyrant"]],
    ["Echo", ["Chu Nv Kong Qi", "Gan Guan Jia Yu"]],
    ["Won Fu", ["Mini Qun", "Zhen Zhu Yu Yuan"]],
    ["831", ["Dong Qu Dong Qu", "Xiang Jian Ni Xiang Jian Ni Xiang Jian Ni"]],
    ["88balaz", ["Bi Shou Hai Shuai", "Zhui Tai Yang De Ren"]],
    ["Power Station", ["Dang", "Zhong Xiao Dong Lu Zou Jiu Bian"]],
    ["Shin", ["Si Le Dou Yao Ai", "One Night in Beijing"]],
    ["Sticky Rice", ["Tai Quan Dao", "Ba Li Cao Mei"]],
    ["The Chairs", ["Ri Chang De Jing Tou", "Paris Texas"]],
    ["No-nonsense Collective", ["Shan Tou", "Qing Chun Zhi Ge"]],
  ]],
  // Ukrainian rock
  ["UA", [
    ["Boombox", ["Vakhteram", "Trymay"]],
    ["Skryabin", ["Stari Fotohrafiyi", "Lyudy Yak Korabli"]],
    ["Antytila", ["TDME", "Fortetsya Bakhmut"]],
    ["The Hardkiss", ["Stones", "Make-Up"]],
    ["Druha Rika", ["Try Khvylyny", "Tak Malo Tut Tebe"]],
    ["Motor'rolla", ["Vosmyi Kolir", "Ne Dzvonyla, Ne Zakhodyla"]],
    ["Tartak", ["Ni, Ya Ne Tu Kokhav", "Ponad Khmaramy"]],
    ["Zhadan i Sobaky", ["Sobaky", "Metro"]],
    ["Haydamaky", ["Bohuslav", "Malanka"]],
    ["Brunettes Shoot Blondes", ["Knock Knock", "Hips"]],
  ]],
  // Austrian rock
  ["AT", [
    ["Falco", ["Rock Me Amadeus", "Der Kommissar"]],
    ["Drahdiwaberl", ["Psychoterror", "Lonely"]],
    ["Ostbahn-Kurti & die Chefpartie", ["Schee, Schee, Schee", "Nochtschicht"]],
    ["Der Nino aus Wien", ["Du Oasch", "Weil ich kein Star bin"]],
    ["Christina Stürmer", ["Ich lebe", "Nie genug"]],
    ["Naked Lunch", ["Military of the Heart", "Here Come the Bells"]],
    ["Mother's Cake", ["The Killer", "Black Roses"]],
    ["Summoning", ["Land of the Dead", "Mirdautas Vras"]],
    ["Harakiri for the Sky", ["Fire, Walk with Me", "Tomb Omnia"]],
    ["Rammelhof", ["Hackln", "Wladimir (Put Put Putin)"]],
  ]],
  // Swiss rock
  ["CH", [
    ["Grauzone", ["Eisbär", "Film 2"]],
    ["Crystal Ball", ["Walk Through Time", "Hellvetia"]],
    ["Stephan Eicher", ["Déjeuner en paix", "Combien de temps"]],
    ["Pegasus", ["Rising Sun", "I Take It All"]],
    ["Sophie Hunger", ["Walzer für Niemand", "She Makes President"]],
    ["Breakdown of Sanity", ["Perception", "The Writer"]],
    ["Faber", ["Alles Gute", "Vivaldi"]],
    ["Die Aeronauten", ["Freundin", "Schnee"]],
    ["The Beauty of Gemina", ["Wood Song", "Lonesome Death of a Goth DJ"]],
    ["Peter Kernel", ["Men of the Women", "Terrible Luck"]],
  ]],
  // Brazilian rock
  ["BR", [
    ["Titãs", ["Comida", "Sonífera Ilha"]],
    ["Os Paralamas do Sucesso", ["Alagados", "Meu Erro"]],
    ["Barão Vermelho", ["Exagerado", "Maior Abandonado"]],
    ["Skank", ["Garota Nacional", "Vou Deixar"]],
    ["Pato Fu", ["Made in Japan", "Perdeu"]],
    ["Nação Zumbi", ["Da Lama ao Caos", "Maracatu de Tiro Certeiro"]],
    ["Capital Inicial", ["Primeiros Erros", "A Sua Maneira"]],
    ["Engenheiros do Hawaii", ["Terra de Gigantes", "Infinita Highway"]],
    ["Ultraje a Rigor", ["Inútil", "Eu Gosto de Mulher"]],
    ["Mamonas Assassinas", ["Pelados em Santos", "Robocop Gay"]],
  ]],
];

// Each lane has 10 fresh acts. Every act has two fresh songs.
// Taiwanese, Ukrainian, Austrian, Swiss and Brazilian rock.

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

export const EXPANSION147_PATTERNS = {
  ...LANE_PATTERNS.TW,
  ...LANE_PATTERNS.UA,
  ...LANE_PATTERNS.AT,
  ...LANE_PATTERNS.CH,
  ...LANE_PATTERNS.BR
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
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/&/g, 'and')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

const ROWS = [];
BAND_LANES.forEach(([code, bands]) => {
  bands.forEach(([artist, entries], bandIndex) => {
    const pair = PATTERN_KINDS[bandIndex % PATTERN_KINDS.length];
    entries.forEach((entry, titleIndex) => {
      const [title, customSlug] = Array.isArray(entry) ? entry : [entry, ''];
      const kind = pair[titleIndex];
      const info = SONG_INFO[kind];
      const slug = customSlug || slugify(title);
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

export const EXPANSION147_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION147_PATTERNS[pattern];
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

export const EXPANSION147_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
