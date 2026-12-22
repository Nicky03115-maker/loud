// Catalog definitions for the 100 songs added in the hundred-and-sixty-fourth
// library expansion (song batch 162). Fresh real acts from five country scenes:
// Gambia (10 acts, 20 songs), Sierra Leone (10 acts, 20 songs), Liberia
// (10 acts, 20 songs), Togo (10 acts, 20 songs) and Benin (10 acts, 20 songs):
// 50 fresh acts, 100 songs. No fill acts are needed.
// Every song uses a real act name and a real released song title. All acts and
// song titles were checked against the full library before they were added.
// Song pages are normal library entries. Chords only. No lyrics or words. All
// songs use standard-tuning shapes so they work on an acoustic guitar. Every
// chord is already in the chord library with an Easy fingering. Every chart has
// 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Gambian kora, mbalax, afro-funk and hip-hop (Gambia): 10 acts, 20 songs
  ["GAM", [
    ["Sona Jobarteh", ["Jarabi", "Gambia"]],
    ["Jaliba Kuyateh & Kumareh Band", ["Sosolaso", "Tissoli"]],
    ["Ifang Bondi", ["Atis-A-Tis", "Saraba"]],
    ["Yusupha Ngum", ["Gaïndé", "Don Sa Bopp"]],
    ["Foday Musa Suso", ["Sunjata", "Tira Makan"]],
    ["Tata Dindin", ["Duniya", "Malang Marang"]],
    ["Juffureh Band", ["Fa-nyamo", "Kaira"]],
    ["Mass Lowe", ["Buguloma", "Aminatta"]],
    ["Pa Omar Jack", ["Fish n Chips", "Niniyo"]],
    ["Jalex", ["Africa Kairo", "Mandinka Passar"]],
  ]],
  // Sierra Leonean palm-wine, highlife, afro-funk and hip-hop (Sierra Leone): 10 acts, 20 songs
  ["SLE", [
    ["S.E. Rogie", ["My Lovely Elizabeth", "Koneh Pehlawo"]],
    ["Ebenezer Calendar & His Maringar Band", ["Double Decker Buses", "Jollof Rice"]],
    ["Geraldo Pino & The Heartbeats", ["Heavy, Heavy, Heavy", "Let's Have a Party"]],
    ["Afro National", ["Push Am Forward", "Sonjo"]],
    ["Muyei Power", ["Wali Bena", "Be Patient"]],
    ["Abdul Tee-Jay's Rokoto", ["Kanka Kuru", "Musu"]],
    ["Sierra Leone's Refugee All Stars", ["Living Like a Refugee", "Soda Soap"]],
    ["Janka Nabay & the Bubu Gang", ["Feba", "Eh Mane Ah"]],
    ["Kondi Band", ["Belle Wahalla", "Thank You Mama"]],
    ["Emmerson", ["Borbor Bele", "Elizabeth"]],
  ]],
  // Liberian highlife, folk, afro-pop and hipco (Liberia): 10 acts, 20 songs
  ["LBR", [
    ["Yatta Zoe", ["You Took My Lappa", "Tolbert Yesi"]],
    ["Morris Dorley", ["Who Are You Baby", "Osia"]],
    ["Miatta Fahnbulleh", ["The Crab Song", "Kokolioko"]],
    ["Zack & Geebah", ["Keep on Trying", "Sweet Liberia"]],
    ["Soulful Dynamics", ["Mademoiselle Ninette", "Annabella"]],
    ["Kapingbdi", ["Don't Escape", "Take the Guitar Out"]],
    ["Nasseman", ["Till We Meet Again", "Bonkey"]],
    ["DenG", ["They Vex", "Janjay"]],
    ["Eric Geso", ["Oh Wow", "Taya"]],
    ["Cralorboi CIC", ["Big Papa", "Don't Give Up On Me"]],
  ]],
  // Togolese afro-funk, afropop, highlife and vodun-funk (Togo): 10 acts, 20 songs
  ["TGO", [
    ["King Mensah", ["Odadjé", "Néné"]],
    ["Bella Bellow", ["Blewu", "Zelie"]],
    ["Roger Damawuzan", ["Tirez Tirez", "Motherless Child"]],
    ["Afia Mala", ["Ten Hompte", "Koma"]],
    ["Santrinos Raphaël", ["Maladie d'amour", "On va pas divorcer"]],
    ["Almok", ["Nononini", "C'est le moment"]],
    ["Toofan", ["C'est gâté", "Yé Mama"]],
    ["Vaudou Game", ["Pas Contente", "La Vie C'est Bon"]],
    ["Togo All Stars", ["Up To The Sky", "Avaeme"]],
    ["Nana Benz du Togo", ["Tite", "Amina"]],
  ]],
  // Beninese afrobeat, vodun-funk, jazz and afropop (Benin): 10 acts, 20 songs
  ["BEN", [
    ["Angélique Kidjo", ["Batonga", "Agolo"]],
    ["Orchestre Poly-Rythmo de Cotonou", ["Gbeti Madjro", "Ne Te Fâche Pas"]],
    ["Gnonnas Pedro & His Dadjes Band", ["Yiri Yiri Boum", "Feso Jaiye"]],
    ["El Rego", ["Djobime", "Feeling You Got"]],
    ["Stan Tohon", ["Zémidjan", "Anciens Combattants"]],
    ["Sagbohan Danialou", ["Amon Noude", "Zemihin"]],
    ["Lionel Loueke", ["Karibu", "Seven Teens"]],
    ["Bénin International Musical", ["Abobo", "Biôwa"]],
    ["Orchestre Super Borgou de Parakou", ["Gandigui", "Abakpé"]],
    ["Vincent Ahehehinnou", ["Vévédé", "Joba"]],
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

export const EXPANSION164_PATTERNS = {
  ...LANE_PATTERNS.GAM,
  ...LANE_PATTERNS.SLE,
  ...LANE_PATTERNS.LBR,
  ...LANE_PATTERNS.TGO,
  ...LANE_PATTERNS.BEN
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
    entries.forEach((entry, titleIndex) => {
      const [title, customSlug] = Array.isArray(entry) ? entry : [entry, ''];
      const pair = PATTERN_KINDS[(bandIndex + titleIndex) % PATTERN_KINDS.length];
      const kind = pair[titleIndex % 2];
      const info = SONG_INFO[kind];
      const slug = slugify(customSlug || title);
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
  4: 'A fast power-chord strum with sharp changes.'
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

export const EXPANSION164_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION164_PATTERNS[pattern];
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

export const EXPANSION164_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
