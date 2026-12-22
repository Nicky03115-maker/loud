// Catalog definitions for the 100 songs added in the hundred-and-sixty-first
// library expansion (song batch 159). Fresh real acts from five country scenes:
// Macau (10 acts, 20 songs), Congo-Brazzaville (10 core acts plus 1 fill act,
// 22 songs), Guinea-Bissau (10 acts, 20 songs), Mauritania (5 acts, 10 songs)
// and Mayotte (3 acts, 6 songs), plus 11 real Guam fill acts from the pool
// (11 acts, 22 songs): 50 fresh acts, 100 songs. No act is already in the library.
// The 12 fill acts fill the gaps left by Mauritania (5 verified acts) and
// Mayotte (3 verified acts): Pamelo Mounk'a (extra Congo-Brazzaville act)
// and the 11 Guam acts from the pool above. Guam is a pool country.
// Every song uses a real act name and a real released song title. All acts and
// song titles were checked against the full library before they were added.
// Song pages are normal library entries. Chords only. No lyrics or words. All
// songs use standard-tuning shapes so they work on an acoustic guitar. Every
// chord is already in the chord library with an Easy fingering. Every chart has
// 11 sections in song order. CJK titles use fixed romanized slugs for their ids.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Macau rock, post-rock, punk and Cantopop: 10 acts, 20 songs
  ["MAC", [
    ["Forget the G", ["Further Seems Forever", "No Surprise"]],
    ["Blademark", [["夜船", "ye-chuan"], ["夢‧雨‧夜", "meng-yu-ye"]]],
    ["Catalyser", [["態度", "tai-du"], ["青春．往往被懷念", "qing-chun-wang-wang-bei-huai-nian"]]],
    ["Scamper", [["少年Jump", "shao-nian-jump"], ["心跳", "xin-tiao"]]],
    ["WhyOceans", ["Farewell to My Urban Life", "Transparent People"]],
    ["Amulets", [["墮進海裡面", "duo-jin-hai-li-mian"], ["It's fine", "its-fine"]]],
    ["Free Yoga Mats", ["War and Order", "Go Robot"]],
    ["M7", ["Lonely King", "GP Racing"]],
    ["Daze in White", [["選取快樂", "xuan-qu-kuai-le"], ["再會 總有", "zai-hui-zong-you"]]],
    ["MFM", [["最寂寞的歌", "zui-ji-mo-de-ge"], ["無極限", "wu-ji-xian"]]],
  ]],
  // Congo-Brazzaville rumba, soukous and afro-rock: 10 core acts plus 1 fill act, 22 songs
  ["CBR", [
    ["Zina Hope", ["Chez moi j'ai des bananes", "Ya pas la monnaie"]],
    ["Nzela", ["Sambela", "Coming"]],
    ["Les Tambours de Brazza", ["Zangoula", "Mameyo"]],
    ["Les Bantous de la Capitale", ["Masuwa", "Ngantsie Soul"]],
    ["Orchestre Sinza Kotoko", ["Teti Bolingo", "Lelita"]],
    ["Balka Sound", ["Ah Lusialala", "Kidilu"]],
    ["Extra Musica", ["Freddy Nelson", "Succes Extra"]],
    ["Patrouille des Stars", ["Corrections", "Pourquoi"]],
    ["Aurlus Mabélé", ["Embargo", "Asta Di"]],
    ["Kosmos Moutouari", ["Ebandeli ya mosala", "Makambo mibale"]],
    ["Pamelo Mounk'a", ["Amour folie Clara", "Nakolanda bango"]],
  ]],
  // Guinea-Bissau gumbé, afro-rock and blues: 10 acts, 20 songs
  ["GNB", [
    ["Super Mama Djombo", ["Pamparida", "Guiné-Cabral"]],
    ["José Carlos Schwarz & Cobiana Djazz", ["Estin", "Po Ka Ta Bida Lagartu"]],
    ["N'Kassa Cobra", ["Badjuda Bonito", "Dirito De Mindjher"]],
    ["Tabanka Djaz", ["Sperança", "Nó Fiança"]],
    ["Zé Manel", ["S'Cudjo", "Vida Di Sussego"]],
    ["Manecas Costa", ["Ermons di Terra", "Fundi di Matu"]],
    ["Binhan", ["Mariana", "Tudo na passa"]],
    ["Dulce Neves", ["Queredi", "N'Cana Cala"]],
    ["Ramiro Naka", ["Tchon Tchoma", "Rabo de Padja"]],
    ["Kaba Mané", ["Chefo Mae Mae", "Kunga Kungake"]],
  ]],
  // Mauritania desert blues and griot rock: 5 acts, 10 songs
  ["MRT", [
    ["Ahl Nana", ["Adji Kar Teri Miri", "Yer Sabou Yerkoy"]],
    ["Malouma", ["Char'aa", "Mreimida"]],
    ["Dimi Mint Abba", ["El Belloutou", "Chaviou Elwara"]],
    ["Noura Mint Seymali", ["El Mougelmen", "Tikifite"]],
    ["L'Orchestre National de Mauritanie", ["Senam-Mosso", "Oumletna (La Mone)"]],
  ]],
  // Mayotte rock, pop and rap: 3 acts, 6 songs
  ["MYT", [
    ["M'Toro Chamou", ["Bombo", "Umani"]],
    ["Zily", ["Tsika", "Coco"]],
    ["Reed Blowz", ["Bastui", "Mudu"]],
  ]],
  // Guam fill acts from the pool: 11 acts, 22 songs
  ["GUM", [
    ["Microchild", ["Navigator", "So Nice"]],
    ["Freedom Fries", ["Night With You", "Move On"]],
    ["Okas Point", ["Get Crekt", "That's What She Said"]],
    ["Fat Tofu", ["Heart Eater", "You feat. Charlotte Mercado"]],
    ["S.P.E.A.R.", ["Silver Teeth", "Omission"]],
    ["Juiced", ["Yeah Yeah", "Take My Time"]],
    ["In Bedrooms", ["Swept Up", "Sleepless"]],
    ["COR1", ["Blame", "Country Browns"]],
    ["Dogs in Dededo", ["For Getting the View", "Remember Whose Island You're On"]],
    ["83books", ["jail time", "insomaniac"]],
    ["For Peace Band", ["Always Love", "Chance to Grow"]],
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

export const EXPANSION161_PATTERNS = {
  ...LANE_PATTERNS.MAC,
  ...LANE_PATTERNS.CBR,
  ...LANE_PATTERNS.GNB,
  ...LANE_PATTERNS.MRT,
  ...LANE_PATTERNS.MYT,
  ...LANE_PATTERNS.GUM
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

export const EXPANSION161_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION161_PATTERNS[pattern];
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

export const EXPANSION161_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
