// Catalog definitions for the 100 songs added in the hundred-and-thirty-fourth
// library expansion (song batch 132). Spread across five lanes:
// Algerian rock (20 songs, 10 bands); Tunisian rock (20 songs, 10 bands);
// Bulgarian rock (20 songs, 10 bands); Croatian rock (20 songs, 10 bands);
// and Slovak rock (20 songs, 10 bands). All 50 acts are new to the library.
// Every act and song title was checked against the full library before it was
// added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Algerian rock
  ["DZ", [
    ["Sidi Bémol", ["Rxis", "Yaxxi H'Ala"]],
    ["Afous d'Afous", ["Nak Amahah", "Houlaghine Akalin"]],
    ["Djmawi Africa", ["Amchi Ya Rassoul", "Troh W' tkhalih"]],
    ["Demokhratia", ["Ana Jeune Algérien", "La dine la doula"]],
    ["Numidian Killing Machine", ["Blood and Iron - The Reborn Kreation", "Gateway to Inner K-Os"]],
    ["Gnawa Diffusion", ["Kambe", "L'eau et le feu"]],
    ["Jugulator", ["Strangers Conflict", "Who Will Save Us"]],
    ["DUSK", ["Fall and Rise", "Behind My Shadow"]],
    ["Djezma", ["Zahra", "Bin Yeddik"]],
    ["Cameleon", ["Rechany", "El Bir Essghir"]],
  ]],
  // Tunisian rock
  ["TN", [
    ["Omnya (Peace Band)", ["Clam Ennas", "Yendam"]],
    ["Marhaba Band", ["Gharib Charid", "Baba Bahri"]],
    ["Ymyrgar", ["Hall of the Slain", "For Whom Blood Shall Be Shed"]],
    ["Znous", ["Sket", "Juna"]],
    ["Ayyur", ["Lugubrious Fields", "The Outcast"]],
    ["The Old Wave", ["Nachidi", "Gentleman"]],
    ["Midnight Pin", ["Ched Lahseb", "HMA?"]],
    ["Barzakh", ["Borken", "Noor"]],
    ["Cartagena", ["Chapter 1 - The Summoning", "Chapter 2 - Astarte/Tanit"]],
    ["Mizaj", ["Yama", "Choft"]],
  ]],
  // Bulgarian rock
  ["BG", [
    ["Signal", ["Kaskadyori", "Da te zhaduvam"]],
    ["FSB", ["Repetitsiya", "Ne taka"]],
    ["Epizod", ["Levski", "Paisiy"]],
    ["Kontrol", ["Svoboda", "Obicham te, mila!"]],
    ["Nova Generacia", ["Narcis '88", "Ledove"]],
    ["P.I.F.", ["Prikazka", "Kolelo"]],
    ["Wickeda", ["A niye s Bobi dvamata piem kafe", "Ernesto Che Gevara"]],
    ["Odd Crew", ["Mark These Words", "Lay On Me"]],
    ["Impuls", ["Bryag", "Ostava vechno"]],
    ["Hipodil", ["Bate Goyko", "Bira"]],
  ]],
  // Croatian rock
  ["HR", [
    ["Manntra", ["Heathens", "Ori Ori"]],
    ["Psihomodo Pop", ["Mila", "Bože čuvaj Psihomodo Pop"]],
    ["KUD Idijoti", ["Ja sjećam se", "Glupost je neuništiva"]],
    ["Let 3", ["Izgubljeni", "Sam u vodi"]],
    ["Vlasta Popić", ["Ako nisam dobra", "Tržište"]],
    ["Mrave brojim", ["Alkohol", "Petak"]],
    ["Atomsko sklonište", ["Treba imat dušu", "Pomorac sam, majko"]],
    ["Stonebride", ["111", "Barren Slope"]],
    ["Brkovi", ["Ornela", "Švaler"]],
    ["Kamäradi", ["Stari konji", "Surovo i sirovo"]],
  ]],
  // Slovak rock
  ["SK", [
    ["Metalinda", ["Únik", "Klub Milionárov"]],
    ["Within Silence", ["Silent Desire", "Emptiness of Night"]],
    ["Malokarpatan", ["Nordkarpatenland", "Vertumnus Caesar"]],
    ["Konflikt", ["Takí sme", "No army"]],
    ["Zóna A", ["Súčasť stroja", "Ľudia v pohybe"]],
    ["Billy Barman", ["Ukáž vrecká", "Strmá voda"]],
    ["Bad Karma Boy", ["Ostrov", "Láska"]],
    ["Adalbert", ["Nothing at All", "The Happy Song"]],
    ["Eversame", ["warm flower sided road", "sage poetry"]],
    ["Karpina", ["Prievidza", "Nekromanca"]],
  ]],
];

// Each lane has fresh acts. Every act has two fresh songs.
// Algerian, Tunisian, Bulgarian, Croatian and Slovak rock.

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

export const EXPANSION134_PATTERNS = {
  ...LANE_PATTERNS.DZ,
  ...LANE_PATTERNS.TN,
  ...LANE_PATTERNS.BG,
  ...LANE_PATTERNS.HR,
  ...LANE_PATTERNS.SK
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

export const EXPANSION134_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION134_PATTERNS[pattern];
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

export const EXPANSION134_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
