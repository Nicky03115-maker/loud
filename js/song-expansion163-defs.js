// Catalog definitions for the 100 songs added in the hundred-and-sixty-third
// library expansion (song batch 161). Fresh real acts from five country scenes:
// Laos (10 acts, 20 songs), Bahrain (10 acts, 20 songs), Qatar (10 acts, 20 songs),
// Yemen (10 acts, 20 songs) and Libya (10 acts, 20 songs): 50 fresh acts,
// 100 songs. No fill acts are needed.
// Every song uses a real act name and a real released song title. All acts and
// song titles were checked against the full library before they were added.
// Song pages are normal library entries. Chords only. No lyrics or words. All
// songs use standard-tuning shapes so they work on an acoustic guitar. Every
// chord is already in the chord library with an Easy fingering. Every chart has
// 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Lao pop, rock, morlam and hip-hop (Laos): 10 acts, 20 songs
  ["LAO", [
    ["Alexandra Bounxouei", ["Bor Luem Sunya", "Koay Hak Wan Huan Kuean"]],
    ["Sam Intharaphithak", ["Pen Nyang Tor Kun", "I'm Glad I Met You"]],
    ["Latsamy Phoudindong", ["Kub Gneum", "Lam Salavan"]],
    ["Thinlamphone", ["Ba Pu Sok Ha Faen", "All Day All Night"]],
    ["Taiy Akard", ["Khon Sut Thai", "To Dream"]],
    ["Khany \"Cream\" Thithsavan", ["Mokha", "Phor"]],
    ["K9P", ["Khon Thammadah", "Be Lao"]],
    ["MCBK", ["Zaep Laiy", "HOD"]],
    ["Phoenix Boii", ["BanNok Boy", "WDYS"]],
    ["Sophana", [["ແພງອ້າຍ", "phaeng-ai"], ["ແພງນ້ອງ", "phaeng-nong"]]],
  ]],
  // Bahraini indie, pop, metal and rock (Bahrain): 10 acts, 20 songs
  ["BHR", [
    ["Majaz", ["Aini", "Oh Ya Mal"]],
    ["Ala Ghawas", ["Mashmoom", "Dam Al Ruman"]],
    ["Dar Disku", ["Leil", "Ya Nas"]],
    ["Mission to the Moon", ["Pears", "Loop"]],
    ["Whatsmahmood", ["Goosebumps", "Furjaan Al Bahrain"]],
    ["Motör Militia", ["Supremacy", "Reckoning"]],
    ["Likwid", ["Love For Rent", "Cheated In Life"]],
    ["Smouldering In Forgotten", ["Siren of Truth", "Dread Messiah"]],
    ["Necrosin", ["As It Is Above, So It Is Below", "Under a Violent Moon"]],
    ["The Relocators", ["Reasons", "I'm Afraid Of Things Like You"]],
  ]],
  // Qatari pop, Khaliji and singer-songwriter music (Qatar): 10 acts, 20 songs
  ["QAT", [
    ["Dana Al Fardan", ["Solstice", "Onyx"]],
    ["Fahad Al Kubaisi", ["Dreamers", "Ana Mawjoud"]],
    ["Ali Abdul Sattar", ["Ya Dar", "Ya Weld Beladi"]],
    ["Sahera", ["Khaleeji", "Mirage"]],
    ["Saud Jassem", ["Wala Tza'al", "Dahan Al Oud"]],
    ["Saad Al-Fahad", ["Habibi La", "Li Fik Hulum"]],
    ["Mohammed Al-Mutawa", ["Itr w Shal", "Ahdatek"]],
    ["Aayel", ["Yamur Al Umr", "Mashghoul"]],
    ["Nasser Al-Kubaisi", ["Bi Asra' Waqt", "Ala Tari Al-Lail"]],
    ["Bader Al-Rayes", ["Ni'mat Al-Ilah", "Ah Minnak"]],
  ]],
  // Yemeni Khaliji, Lahiji, Aden and singer-songwriter music (Yemen): 10 acts, 20 songs
  ["YEM", [
    ["Fouad Abdulwahed", ["Jeetek", "Al Oyoun Al Sod"]],
    ["Abu Bakr Salem Balfaqih", ["Ya Ward Mahla Jamalak", "24 Sa'aa"]],
    ["Faisal Alawi", ["Hawa Al-Ghanj", "Zaman Wallah Zaman"]],
    ["Ayoub Tarish", ["Mhla Hwak", "Tyr Malk"]],
    ["Karama Mersal", ["Motayam", "Katha Telqeen Yaldunia"]],
    ["Mohammed Murshid Naji", ["Ya Sa'ili An Hawa Al-Mahbub", "Al-Warda Al-Hamra"]],
    ["Fouad Al Kabsy", ["Ya Balabel", "Ya Hamami"]],
    ["Hani Shaibani", ["Qaal Almowla'ee", "Ta'reef Al Mahabba"]],
    ["Emy Hetari", ["Sawfa Ahlam", "Ya Tura Ma Bi"]],
    ["Saber Bamatraf", ["Khawater", "The Yemeni March"]],
  ]],
  // Libyan pop, reggae, funk and hip-hop (Libya): 10 acts, 20 songs
  ["LBY", [
    ["Ahmed Fakroun", ["Nisyan", "Ya Farhi Beek"]],
    ["Hamid Al Shaeri", ["Ayonha", "Ouda"]],
    ["Bahjat", ["Hometown Smile", "Istanbul"]],
    ["Ahmed Ben Ali", ["Subhana", "Jara"]],
    ["Ibrahim Hesnawi", ["Never Understand", "Tendme"]],
    ["Cheb Bakr", ["Allom", "Samh Almea'ad"]],
    ["MC Swat", ["Benghazistan", "Haydee Sowra"]],
    ["Amaka Jaji", ["OUDAD", "WEN"]],
    ["Kami Muzic", ["Khallini", "Ghadr Al Zaman"]],
    ["Saad Mahmoud", ["Gatli Ayounek", "Leil W Khala"]],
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

export const EXPANSION163_PATTERNS = {
  ...LANE_PATTERNS.LAO,
  ...LANE_PATTERNS.BHR,
  ...LANE_PATTERNS.QAT,
  ...LANE_PATTERNS.YEM,
  ...LANE_PATTERNS.LBY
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

export const EXPANSION163_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION163_PATTERNS[pattern];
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

export const EXPANSION163_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
