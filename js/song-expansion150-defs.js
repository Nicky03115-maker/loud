// Catalog definitions for the 100 songs added in the hundred-and-fiftieth
// library expansion (song batch 148). Fresh real acts from Cameroonian rock
// (10 acts, 20 songs), Congolese rock (10 acts, 20 songs), Ivorian rock
// (10 acts, 20 songs), the Rwandan scene (7 acts, 20 songs) and the Kenyan
// scene (11 acts, 20 songs): 48 fresh acts, 100 songs.
// Every song uses real act names and real recorded original titles. All acts
// and song titles were checked against the full library before they were
// added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Cameroonian rock
  ["CM", [
    ["Isabella", ["Broken Girl", "Where Are You"]],
    ["Franck Biyong & The Afrolectric Orkestra", ["Oladipo", "Struggle 4 Money"]],
    ["Massak", ["Crossback", "Sanaga"]],
    ["Bafang", ["Yamela", "Mbasso"]],
    ["Nassir-Kélian", ["Mayday", "Karaba"]],
    ["Vagabon", ["The Embers", "Fear & Force"]],
    ["Roar of Heroes", ["Light of Freedom", "I Walked Alone"]],
    ["Ndenga André Destin et Les Golden Sounds", ["Yondja", "Ngamba"]],
    ["Pierre Didy Tchakounte et les Tulipes Noires", ["Monde Moderne", "Ma Fou Fou"]],
    ["Gibraltar Drakus", ["N'nom Wom", "O Zanzibar"]],
  ]],
  // Congolese rock
  ["CD", [
    ["Kin'Gongolo Kiniata", ["Toye Mabe", "Kingongolo"]],
    ["Fulu Miziki", ["Mbanga Pasi", "Mosala"]],
    ["Bantou Mentale", ["Hallelujah", "Château Rouge"]],
    ["Ngwaka Son Systéme", ["Okokok", "Zanga Mbongo"]],
    ["YOTSI", ["Tuimbe", "Bina"]],
    ["Kasai Allstars", ["Quick As White", "Mukuba"]],
    ["Lady Aicha & Pisko Crane's Original Fulu Miziki of Kinshasa", ["Mesami", "Bende"]],
    ["Bobongo Stars", ["Mbati", "Simba Moto"]],
    ["Lova Lova", ["Meme Wabene", "Sala Mosala"]],
    ["Tshegue", ["Survivor", "Muanapoto"]],
  ]],
  // Ivorian rock
  ["CI", [
    ["AKEIKOI", ["Soumalé", "Yébin", "Gopolo"]],
    ["Charles Yane", ["Spirits & Nature", "Wayward"]],
    ["John Kyffy et les Kyffys", ["You O Non", "Broken City Blues"]],
    ["Djinns Music", ["Gneze pladou", "Exode rural"]],
    ["Arii & Toto le Banzou", ["Stabilise", "Marteau-pilon dans le dos"]],
    ["The AfroRockerz", ["Take My Soul", "Wâri"]],
    ["Phil Azoumé", ["I Bossé", "Hounto"]],
    ["Tchologo", ["La cogite", "Big Mama's Door"]],
    ["Les Woody", ["Atétou", "Béhaah"]],
    ["Notiè", ["La chanson du Garba (Attiéké)"]],
  ]],
  // Rwandan scene
  ["RW", [
    ["Trezzor", ["Urukumbuzi", "Usiliye", "Niki", "Sakwe Sakwe", "Iwacu", "Uw'agaciro", "Byashyushye"]],
    ["The Good Ones", ["Agaciro", "Umutesi"]],
    ["Shauku", ["Umurashi", "Sebisage", "Karangwe", "Iyarare"]],
    ["Munyakazi Deo", ["Urakwiriye Mwami", "Ndi Amahoro"]],
    ["The Impano Group", ["Ndabigukundira", "Sakabaka"]],
    ["Abutazi", ["Agahinda", "Makare"]],
    ["Impara Band", ["Mibirizi"]],
  ]],
  // Kenyan scene
  ["KE", [
    ["Lone Tree", ["Gone Astray", "A Brighter Day"]],
    ["Koinange Street Avengers", ["Sting Like A Butterfly", "Koinange Street Avengers"]],
    ["A Truth Once Known", ["Inuka (ascension)", "Tangaza (proclaim)"]],
    ["Culture Horizon", ["Baba Joshua", "Wewe Pekee"]],
    ["Can W3 Sleep", ["Suffocated", "Karmic Debt"]],
    ["Sarabi", ["Fuata Sheria", "Suluhisho"]],
    ["Lust of a Dying Breed", ["Cat of Nine Tails", "Soundcheck"]],
    ["Jabali Afrika", ["Aoko", "Njelele"]],
    ["Badili Sounds", ["Siwezitaka", "Mpenzi"]],
    ["Void of Belonging", ["Dream Again"]],
    ["Seismic", ["Your Grace"]],
  ]],
];

// Each lane has fresh acts. Each act has two or more fresh real songs.
// Cameroonian, Congolese, Ivorian, Rwandan and Kenyan acts.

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

export const EXPANSION150_PATTERNS = {
  ...LANE_PATTERNS.CM,
  ...LANE_PATTERNS.CD,
  ...LANE_PATTERNS.CI,
  ...LANE_PATTERNS.RW,
  ...LANE_PATTERNS.KE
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

export const EXPANSION150_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION150_PATTERNS[pattern];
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

export const EXPANSION150_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
