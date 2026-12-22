// Catalog definitions for the 100 songs added in the hundred-and-sixty-second
// library expansion (song batch 160). Fresh real acts from five country scenes:
// Brunei (10 acts, 20 songs), Fiji (10 acts, 20 songs), Papua New Guinea
// (10 acts, 20 songs), Samoa (10 acts, 20 songs) and Tonga (10 acts, 20 songs):
// 50 fresh acts, 100 songs. No fill acts are needed.
// Every song uses a real act name and a real released song title. All acts and
// song titles were checked against the full library before they were added.
// Song pages are normal library entries. Chords only. No lyrics or words. All
// songs use standard-tuning shapes so they work on an acoustic guitar. Every
// chord is already in the chord library with an Easy fingering. Every chart has
// 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Brunei music: alternative rock, pop punk, metalcore, indie pop, pop and hip-hop (Brunei): 10 acts, 20 songs
  ["BRU", [
    ["D'Hask", ["Usang 12", "Kamu, Adalah Mimpi Burukku"]],
    ["A Band Once", ["Kembalilah", "Waktu Berakhir"]],
    ["Empty Wallet", ["Bidadari", "Jangan Murung"]],
    ["Secret Signal", ["M+3A", "Error Heart"]],
    ["Race Before Sunset", ["Dwelling Nightmares", "Ocean Divide Us"]],
    ["BDRM muse", ["Wishin' for You", "coffee"]],
    ["Aziz Harun", ["Senyum", "Kan"]],
    ["Jaz", ["Dari Mata", "Kasmaran"]],
    ["Fakhrul Razi", ["Senyuman Gelapmu", "Bahagia Tanpa Aku"]],
    ["ASMAI", ["She Wonders Why", "Sebentar"]],
  ]],
  // Fijian music: vude, island reggae, roots reggae, pop and hip-hop (Fiji): 10 acts, 20 songs
  ["FJI", [
    ["Rosiloa", ["Raude", "Waidebala"]],
    ["Kula Kei Uluivuya", ["Tagimoucia", "Toso Mai Noqu Lewa"]],
    ["Savuto Vakadewavosa", ["Curu Mai", "Bulou Noqu I Tau"]],
    ["Laisa Vulakoro", ["E Dua Na Siga", "Adi Neomai"]],
    ["Daniel Rae Costello", ["Samba", "Take Me to the Island"]],
    ["Fiji", ["Sweet Darlin'", "Lonely Days"]],
    ["Rootstrata", ["Brother Kanaky", "Warrior of Love"]],
    ["Paradise Rootz", ["Fuel the Love", "Au Taroga Lo"]],
    ["Ju Ben", ["Sema Mai", "Koli"]],
    ["Nasio Domoni", ["Na Veikilai Lekaleka Mosimosi", "Senikakala"]],
  ]],
  // Papua New Guinea music: string band, jazz-rock, reggae and hip-hop (Papua New Guinea): 10 acts, 20 songs
  ["PNG", [
    ["Sanguma", ["Namilai", "Sosi Sosi"]],
    ["George Telek and the Moab Stringband", ["Paska", "Dickens"]],
    ["Richard Mogu", ["Inagwe", "Kisim Taim"]],
    ["Anslom Nakikus", ["Love Me Again", "Praise You Jah"]],
    ["Tarvin Toune", ["Aiyo", "Rowena"]],
    ["Kid Nesian", ["Stap Wantaim Yu", "Tamine"]],
    ["Tambaran Culture", ["Pinngo", "Olemango"]],
    ["Blasius To Una Turtavu", ["O Papua New Guinea", "Iau Lus Man Takado"]],
    ["Dejays", ["Segafore", "Bema Dia Oi"]],
    ["Alir Pukai Stringband", ["Alir Pukai", "Uma Lari"]],
  ]],
  // Samoan music: Samoan pop, roots reggae, hip-hop and acoustic folk (Samoa): 10 acts, 20 songs
  ["WSM", [
    ["RSA Band", ["Taute", "Mafaufau Tasi"]],
    ["Punialava'a", ["Suga! La'u Penina", "Pe a Luluina Papa o Faavae"]],
    ["Zipso", ["Fika Mai Le Pese", "Tanunamalala E Le Galo"]],
    ["Mr Tee", ["Pitonuu Solosolo", "Beautiful Samoa"]],
    ["Vaniah Toloa", ["Samoae Maopoopo Mai", "E Le Galo Oe"]],
    ["Jerome Grey", ["We Are Samoa", "Olaga O Samoa"]],
    ["The Five Stars", ["Sau La'u Teine Samoa", "Lau Fuarosa"]],
    ["LEAO", ["LALELEI", "Siva Masina"]],
    ["Tha Feelstyle", ["Su'amalie", "Tha Anthem"]],
    ["Poetik", ["Let's Kick It", "For My City"]],
  ]],
  // Tongan music: pop, R&B, soul, reggae and traditional nose flute (Tonga): 10 acts, 20 songs
  ["TON", [
    ["The Jets", ["You Got It All", "Make It Real"]],
    ["Vika & Linda", ["When Will You Fall for Me", "House of Love"]],
    ["Dinah Jane", ["Bottled Up", "Retrograde"]],
    ["Fatai", ["Purple", "Road Less Traveled"]],
    ["Swiss", ["Slow Wind", "Say It"]],
    ["Folau", ["Mate Ma'a Tonga", "Mamahi Moe Kona"]],
    ["'Ulise Pōle'o", ["'Eva Mai", "We Wanna Go Back"]],
    ["Vaka Pōle'o", ["Tuilavoni", "Tangi Muimui"]],
    ["Saia Tu'itahi", ["'Ofa'anga", "Fakataha'anga"]],
    ["Mia Kami", ["Rooted", "Mana"]],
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

export const EXPANSION162_PATTERNS = {
  ...LANE_PATTERNS.BRU,
  ...LANE_PATTERNS.FJI,
  ...LANE_PATTERNS.PNG,
  ...LANE_PATTERNS.WSM,
  ...LANE_PATTERNS.TON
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

export const EXPANSION162_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION162_PATTERNS[pattern];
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

export const EXPANSION162_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
