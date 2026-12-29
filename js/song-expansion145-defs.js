// Catalog definitions for the 100 songs added in the hundred-and-forty-fifth
// library expansion (song batch 143). Ten fresh rock acts each from Nigerian,
// Ethiopian, Angolan, Moroccan and Egyptian rock (50 acts, 100 songs). Every
// act has two real recorded songs. All 50 acts and all 100 song titles were
// checked against the full library before they were added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has 11
// sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Nigerian rock
  ["NG", [
    ["War-Head Constriction", ["Graceful Bird", "Shower of Stone"]],
    ["Ify Jerry Krusade", ["Everybody Likes Something Good", "Nwantinti (Die Die)"]],
    ["The Lijadu Sisters", ["Danger", "Life's Gone Down Low"]],
    ["The Elcados", ["Ku Mai Da Hankan (Let's Be Polite and Together)", "I Was Stunned Into Speechlessness"]],
    ["Sonny Okosun & Ozziddi", ["Fire in Soweto", "Papa's Land"]],
    ["Prince Nico Mbarga & Rocafil Jazz", ["Sweet Mother", "Aki Special"]],
    ["Clayrocksu", ["Ogadisinma", "Amin"]],
    ["Zainab Sule", ["Oluwatobi", "I'll Make You Dance"]],
    ["Skata Vibration", ["Jindadi", "Wuta"]],
    ["The Cavemen", ["Osondu", "Akaraka"]],
  ]],
  // Ethiopian rock
  ["ET", [
    ["Admas", ["Anchi Bale Game", "Wed Enate"]],
    ["Entoto Band", ["Tezalgn Yetentu", "Shgey Habuni"]],
    ["Express Band", ["Ye-Har Shererit", "Set Alamnim"]],
    ["Henok & Mehari Brothers", ["Meftih Libey", "Weyzerit Gitara"]],
    ["Alemeda", ["I Already Dug Your Grave", "Below the Belt"]],
    ["Meklit", ["Dale Shura", "Tizita"]],
    ["Alemayehu Eshete", ["Temar Lije", "Addis Ababa Bete"]],
    ["Tilahun Gessesse", ["Yehagere Sheta", "Lantchi Biye"]],
    ["Mahmoud Ahmed", ["Nafqot New Yegodagn", "Ere Mela Mela"]],
    ["Ali Birra", ["Eshurruru", "Hin Yaadin"]],
  ]],
  // Angolan rock
  ["AO", [
    ["Neblina", ["Filhos da Pátria", "Holy Angels"]],
    ["Dor Fantasma", ["Tchingandji", "A Inocência do Assassino"]],
    ["Before Crush", ["A Bruxa", "A Grande Conquista"]],
    ["M'vula", ["Filhos Dessa Luta", "Mãos Ao Ar"]],
    ["Instinto Primário", ["Wi Si Paiou", "Cinderela de Aluguer"]],
    ["Ovelha Negra", ["Preso", "Fortaleza"]],
    ["Kishi", ["69 Feiticeiros e 14 Bruxas", "Mona Caxito"]],
    ["Eternal Katastrophy", ["Lixeiro Obscuro", "Cinzas"]],
    ["Vum Vum", ["Muzangola", "Monami"]],
    ["Os Rocks", ["O Vento Mudou", "A Lenda do Rochedo"]],
  ]],
  // Moroccan rock
  ["MA", [
    ["Tarwa N-Tiniri", ["Taryet", "Aghbalu"]],
    ["Tannit", ["Tislit n Tafukt", "Abrid n Itran"]],
    ["Lemchaheb", ["Khelili", "Daouini"]],
    ["Aghroomers", ["The Tales of Arcadio", "FaFa Style"]],
    ["Raskas", ["The Land Is Sick", "I See You (ICU)"]],
    ["The Sexophones", ["Mr Midnight's Banquet", "Shadows of a Backstreet"]],
    ["Darga", ["Casa Casa", "Bangara"]],
    ["New Hate", ["Kdoub", "Bghit Ntir"]],
    ["Manic Attack", ["Thrash'w'Zho", "Dominance Over Minds"]],
    ["Suicide Machine", ["The Samaritan", "The Dark Castle"]],
  ]],
  // Egyptian rock
  ["EG", [
    ["Crashendo", ["Streets of Cairo", "Maze Blues"]],
    ["404 Band", ["Wast El Dawama", "Lamsa Eedak"]],
    ["Woodpeckers", ["Sunny Disposition", "Bathtub"]],
    ["Estrobia", ["Case (One)", "Case (Two)"]],
    ["Alan-K", ["McLeod Ganj", "Loud"]],
    ["4 el Fagr", ["Mog El Bahr", "Taht El Nugoom"]],
    ["Pink Seasalt", ["Mesh Bet2ooly Leh", "Yemken"]],
    ["Hawas", ["Sindbad", "Bashawer"]],
    ["Zein El Arfeen", ["Love Has Struck Me", "Eh El Amal Ya Ahmed"]],
    ["Erasing Mankind", ["Hector's Diary", "End of the Line"]],
  ]],
];

// Each lane has 10 fresh acts. Every act has two fresh songs.
// Nigerian, Ethiopian, Angolan, Moroccan and Egyptian rock.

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

export const EXPANSION145_PATTERNS = {
  ...LANE_PATTERNS.NG,
  ...LANE_PATTERNS.ET,
  ...LANE_PATTERNS.AO,
  ...LANE_PATTERNS.MA,
  ...LANE_PATTERNS.EG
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

export const EXPANSION145_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION145_PATTERNS[pattern];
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

export const EXPANSION145_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
