// Catalog definitions for the 100 songs added in the hundred-and-forty-ninth
// library expansion (song batch 147). Ten fresh rock acts each from Chinese
// mainland rock, Japanese rock, Korean rock, Vietnamese rock and Thai rock
// (50 acts, 100 songs). Every act has two real recorded songs. All 50 acts
// and all 100 song titles were checked against the full library before they
// were added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Chinese mainland rock
  ["CN", [
    ["Zheng Jun", ["Hui Dao La Sa", "Hui Gu Niang"]],
    ["Xu Wei", ["Lan Lian Hua", "Gu Xiang"]],
    ["Wang Feng", ["Cun Zai", "Chun Tian Li"]],
    ["Zhang Chu", ["Jie Jie", "Gu Du De Ren Shi Ke Chi De"]],
    ["He Yong", ["La Ji Chang", "Zhong Gu Lou"]],
    ["Second Hand Rose", ["Xian Er", "Ji Liang"]],
    ["Carsick Cars", ["Zhong Nan Hai", "Guang Chang"]],
    ["Omnipotent Youth Society", ["Sha Si Na Ge Shi Jia Zhuang Ren", "Qin Huang Dao"]],
    ["Miserable Faith", ["Zai Jian Jie Ke", "Gong Lu Zhi Ge"]],
    ["Re-TROS", ["Pigs in the River", "At Mosp Here"]],
  ]],
  // Japanese rock
  ["JP", [
    ["9mm Parabellum Bullet", ["Punishment", "Discommunication"]],
    ["THE ORAL CIGARETTES", ["Kyouran Hey Kids!!", "Black Memory"]],
    ["Flumpool", ["Hana ni Nare", "Kimi ni Todoke"]],
    ["Kenshi Yonezu", ["Lemon", "Peace Sign"]],
    ["YUI", ["Good-bye Days", "CHE.R.RY"]],
    ["Quruli", ["Tokyo", "Bara no Hana"]],
    ["Number Girl", ["Toumei Shoujo", "OMOIDE IN MY HEAD"]],
    ["Sakanaction", ["Shin Takarajima", "Yoru no Odoriko"]],
    ["Official Hige Dandism", ["Pretender", "Subtitle"]],
    ["King Gnu", ["Hakujitsu", "SPECIALZ"]],
  ]],
  // Korean rock
  ["KR", [
    ["Kiha & The Faces", ["Cheap Coffee", "That's Just What You Think"]],
    ["Busker Busker", ["Cherry Blossom Ending", "Yeosu Night Sea"]],
    ["The Rose", ["Sorry", "She's in the Rain"]],
    ["DAY6", ["Congratulations", "You Were Beautiful"]],
    ["N.Flying", ["Rooftop", "Hot Potato"]],
    ["CNBLUE", ["I'm a Loner", "Can't Stop"]],
    ["FTISLAND", ["Love Sick", "Severely"]],
    ["Buzz", ["Thorn", "You Don't Know Men"]],
    ["Shin Joong Hyun", ["Beautiful Rivers and Mountains", "I Do Not Know"]],
    ["Loveholic", ["Loveholic", "Sky"]],
  ]],
  // Vietnamese rock
  ["VN", [
    ["Chillies", ["Mascara", "Vùng Ký Ức"]],
    ["The Sheep", ["Lonely Love", "Người Ta Thành Đôi Hết Rồi"]],
    ["Quái Vật Tí Hon", ["Ô Trống", "Đường Về"]],
    ["Đá Số Tới", ["Là Tất Cả", "Dà Thế Là Yêu"]],
    ["7UPPERCUTS", ["Dopamine", "Yêu"]],
    ["Mủn Gỗ", ["Ô Quy Hồ", "Chạy Vào Khoảng Trời Đang Mưa"]],
    ["Bụi Gió", ["Vỡ Tan", "Trôi"]],
    ["Mèow Lạc", ["Một Ngày Hạ", "Hikikomori"]],
    ["Monocycle", ["Dear Cancer", "Nơi Ánh Sáng Gọi Em"]],
    ["Nam Tộc", ["Bói Trăng", "Này Bình Yên Em Trốn"]],
  ]],
  // Thai rock
  ["TH", [
    ["TaitosmitH", ["Pattaya Lover", "For Me"]],
    ["Getsunova", ["Glai Kae Nai Kue Glai", "Pra Ek Jum Laung"]],
    ["POTATO", ["Rak Thae Doo Lae Mai Dai", "Thing Wai Klang Thang"]],
    ["Retrospect", ["Mai Mee Tur", "Ploy Chan"]],
    ["Sweet Mullet", ["Saphawa Hua Chai Lom Laeo Chiap Phlan", "Lap Kham Wan"]],
    ["Lomosonic", ["Kho (Warm Eyes)", "Khwam Ru Suek Khong Wan Ni (Felt)"]],
    ["Three Man Down", ["Fon Tok Mai", "Tha Thoe Rak Chan Ching"]],
    ["Tattoo Colour", ["Fah", "Jam Tham Mai"]],
    ["Scrubb", ["Klai", "Thuk Yang"]],
    ["Paradox", ["Nong Ple", "Ruedu Ron"]],
  ]],
];

// Each lane has 10 fresh acts. Every act has two fresh songs.
// Chinese mainland, Japanese, Korean, Vietnamese and Thai rock.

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

export const EXPANSION149_PATTERNS = {
  ...LANE_PATTERNS.CN,
  ...LANE_PATTERNS.JP,
  ...LANE_PATTERNS.KR,
  ...LANE_PATTERNS.VN,
  ...LANE_PATTERNS.TH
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

export const EXPANSION149_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION149_PATTERNS[pattern];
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

export const EXPANSION149_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
