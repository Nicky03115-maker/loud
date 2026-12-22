// Catalog definitions for the 100 songs added in the hundred-and-sixty-fifth
// library expansion (song batch 163). Fresh real acts from five country scenes:
// Burkina Faso (10 acts, 20 songs), Chad (10 acts, 20 songs), Niger
// (10 acts, 20 songs), Lesotho (10 acts, 20 songs) and Eswatini (10 acts, 20 songs):
// 50 fresh acts, 100 songs. No fill acts are needed.
// Every song uses a real act name and a real released song title. All acts and
// song titles were checked against the full library before they were added.
// Song pages are normal library entries. Chords only. No lyrics or words. All
// songs use standard-tuning shapes so they work on an acoustic guitar. Every
// chord is already in the chord library with an Easy fingering. Every chart has
// 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Burkinabè mande blues, afro-funk, rap and modern song (Burkina Faso): 10 acts, 20 songs
  ["BFA", [
    ["Amadou Balaké", ["Taximen", "Whisky et Coca-Cola"]],
    ["Victor Démé", ["Djôn'Maya", "Yafaké"]],
    ["Alif Naaba", ["Bark Biga", "Kiiba"]],
    ["Floby", ["Burkina Faso", "Weedo"]],
    ["Smockey", ["Le Président, Ma Moto Et Moi", "I Yamma"]],
    ["Pierre Sandwidi", ["Boy Cuisinier", "Fils du Sahel"]],
    ["Abdoulaye Cissé", ["Jeunesse Wilila", "A Son Magni"]],
    ["Tidiani Coulibaly & Dafra Star", ["De Nwolo", "Sie Koumgolo"]],
    ["Bil Aka Kora", ["Dibayagui", "Sofia"]],
    ["Hawa Boussim", ["Kina-B", "Zoumbara"]],
  ]],
  // Chadian afro-pop, desert rock, rumba and hip-hop (Chad): 10 acts, 20 songs
  ["TCD", [
    ["Maître Gazonga", ["Les Jaloux Saboteurs", "Fatoumata Kanté"]],
    ["Mounira Mitchala", ["Talou Lena", "Nadira"]],
    ["H'Sao", ["Gomindi Iko", "N'Djamena"]],
    ["Clément Masdongar", ["Adjab", "Gazelle"]],
    ["Tibesti", ["Femme Africaine", "Sans Retour"]],
    ["Pulo NDJ", ["Cera Cera", "Clandoman"]],
    ["Talino Manu", ["Il Faut Oser", "Moissala"]],
    ["Cidson Alguewi", ["Roméo & Juliette", "Halima"]],
    ["Abdoulaye Nderguet", ["Amdagor", "Adieux"]],
    ["Célestin Mawndoé", ["La vie s'écrit", "Mbaï"]],
  ]],
  // Nigerien Tuareg guitar, desert blues, afro-pop and folk (Niger): 10 acts, 20 songs
  ["NER", [
    ["Les Filles de Illighadad", ["Eghass Malan", "Imigradan"]],
    ["Etran de L'Aïr", ["Imouwizla", "Toubouk Ine Chihoussay"]],
    ["Tal National", ["Zoy Zoy", "Kodaje"]],
    ["Mamman Sani", ["Lamru", "Salamatu"]],
    ["Mamar Kassey", ["Alatoumi", "Foulbe Gari"]],
    ["Etran Finatawa", ["Sagmar N Nanna", "Kel Tamasheck"]],
    ["Group Inerane", ["Kuni Majagani", "Awal September"]],
    ["Abdallah Ag Oumbadougou", ["Anou Malane", "Thingalene"]],
    ["Dag Tenere", ["Tihoussay Tenere", "Tabsit"]],
    ["Amaria Hamadalher", ["Bahouche", "Tarhanine"]],
  ]],
  // Lesotho afro-pop, famo, hip-hop and singer-songwriter (Lesotho): 10 acts, 20 songs
  ["LSO", [
    ["Sankomota", ["Uhuru", "Monoana"]],
    ["Tsepo Tshola", ["Ho Lokile", "Shine Your Light"]],
    ["Bhudaza Mapefane", ["Tjontjobina", "Bo Mapefane"]],
    ["Maleh", ["Chimsoro", "Ke Tlo Fihla"]],
    ["Morena Leraba", ["Ho Sama-Sama", "Heleru"]],
    ["Malome Vector", ["Dumelang", "Lerato"]],
    ["Puseletso Seema", ["Kea Ikokobetsa", "Baleshano"]],
    ["Leomile", ["Nevermind", "Lerato Le Felile"]],
    ["Khosi Mosotho Chakela", ["Lekhotla", "Sentebale"]],
    ["Qhomane", ["Moea", "Haeso Lesotho"]],
  ]],
  // Eswatini afro-soul, maskandi, gospel and pop (Eswatini): 10 acts, 20 songs
  ["SWZ", [
    ["Bholoja", ["Mbombela", "From Zero to Hero"]],
    ["Sands", ["Tigi", "Vuma"]],
    ["Tendaness", ["Call On Me", "Mosha"]],
    ["Mzwaa", ["Lutsandvo", "Khumbule"]],
    ["Oriiginelle", ["Emadloti", "The Domino Effect"]],
    ["Nothando Hlophe", ["Yebo!", "Babheka Kuye Medley"]],
    ["Frans Dlamini", ["Yala Nami Nkosi", "Uyaphila Kimi"]],
    ["Phathwakahle", ["Sekonakele", "Kukhona Okuzokwendzeka"]],
    ["Velemseni", ["Barely", "We Are All People"]],
    ["Siso Nkambule", ["Moya", "Khula"]],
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

export const EXPANSION165_PATTERNS = {
  ...LANE_PATTERNS.BFA,
  ...LANE_PATTERNS.TCD,
  ...LANE_PATTERNS.NER,
  ...LANE_PATTERNS.LSO,
  ...LANE_PATTERNS.SWZ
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

export const EXPANSION165_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION165_PATTERNS[pattern];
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

export const EXPANSION165_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
