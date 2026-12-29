// Catalog definitions for the 100 songs added in the hundred-and-thirty-first
// library expansion (song batch 129). Spread across five lanes:
// Israeli rock (20 songs, 10 bands); Lebanese rock (20 songs, 10 bands);
// Iranian rock (20 songs, 10 bands); Taiwanese rock (20 songs, 10 bands);
// and Ethiopian rock (20 songs, 10 bands). All 50 acts are new to the library.
// Every act and song title was checked against the full library before it was
// added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Israeli rock
  ["IL", [
    ["Shredhead", ["Devil's Race", "LPBZ"]],
    ["Hammercult", ["Above the Ruins", "Let the Angels Burn"]],
    ["Arallu", ["Jewish Devil!", "Religions Are Dead!"]],
    ["Sinnery", ["The Burning", "Black Bile"]],
    ["Walkways", ["Till the End", "Half the Man I Am"]],
    ["Scardust", ["Arrowhead", "Queen of Insanity"]],
    ["Subterranean Masquerade", ["Snake Charmer", "Diaspora, My Love"]],
    ["The Great Machine", ["Zarathustra", "Hell and Back"]],
    ["Ouzo Bazooka", ["Desert Love", "Lady Alien"]],
    ["Not On Tour", ["Did You Get Enough", "Don't Touch My Stuff"]]
  ]],
  // Lebanese rock
  ["LB", [
    ["The Kordz", ["Last Call", "The Garden"]],
    ["Who Killed Bruce Lee", ["Born Addicted", "Elvis"]],
    ["Blend", ["Belong", "Communicate"]],
    ["DETOX", ["Surrounded by Filth", "The System Fails but the Law Prevails"]],
    ["Kaoteon", ["The Will", "Barren Lands"]],
    ["Ostura", ["The Room", "Deathless"]],
    ["Turbulence", ["Inside the Gage", "Madness Unforeseen"]],
    ["Slave to Sirens", ["Terminal Leeches", "Congenital Evil"]],
    ["ZiX", ["Crucible", "Metal Strike"]],
    ["Damaar", ["Preaching for Mass Suicide", "The Goatphoenix"]]
  ]],
  // Iranian rock
  ["IR", [
    ["Ahoora", ["Heart of Darkness", "Out of Mind Walls"]],
    ["Angband", ["Blind Anger", "The Seeker"]],
    ["Kahtmayan", ["Dignity", "Dark Old Skies"]],
    ["Kiosk", ["I'm Leaving", "Agha! Negah Dar"]],
    ["127", ["Khosro-e Khooban", "Ostekhoon"]],
    ["The Yellow Dogs", ["Bruce", "Molly"]],
    ["Radio Tehran", ["Gelaye", "Bahar"]],
    ["Varte", ["Kavir", "Antalcidas"]],
    ["Anoushbard", ["Inevitable Death", "Gates of Ctesiphon"]],
    ["Mordab", ["Ocean of Loneliness", "Darker Than Grave"]]
  ]],
  // Taiwanese rock
  ["TW", [
    ["Flesh Juicer", [["天崩大事件", "tian-beng-da-shi-jian"], ["血肉宮", "xue-rou-gong"]]],
    ["The Chairman", [["眾神護臺灣", "zhong-shen-hu-tai-wan"], ["你袂了解", "ni-mei-liao-jie"]]],
    ["Quarterback", [["起來", "qi-lai"], ["雨和眼淚", "yu-he-yan-lei"]]],
    ["Eggplant Egg", [["浪子回頭", "lang-zi-hui-tou"], ["浪流連", "lang-liu-lian"]]],
    ["Amazing Show", [["電火王", "dian-huo-wang"], ["擋一根", "dang-yi-gen"]]],
    ["Your Woman Sleep With Others", [["我還年輕 我還年輕", "wo-hai-nian-qing"], ["補習班的門口高掛我的黑白照片", "bu-xi-ban-men-kou"]]],
    ["Sorry Youth", [["兄弟沒夢不應該", "xiong-di-mei-meng"], ["骨力走傱", "gu-li-zou-song"]]],
    ["Wayne's So Sad", [["台北流浪指南", "tai-bei-liu-lang-zhi-nan"], ["一整個世代的宿醉", "yi-zheng-ge-shi-dai-de-su-zui"]]],
    ["punkhoo", [["無敵四和弦", "wu-di-si-he-xian"], ["好想回到幼稚園", "hao-xiang-hui-dao-you-zhi-yuan"]]],
    ["Bloody Tyrant", [["明潭終戰", "ming-tan-zhong-zhan"], ["落雨賦", "luo-yu-fu"]]]
  ]],
  // Ethiopian rock
  ["ET", [
    ["uKanDanZ", ["Tchuhetén Betsèmu", "Gela Gela"]],
    ["Debo Band", ["Akale Wube", "Habesha"]],
    ["Qwanqwa", ["Ago", "Sewoch"]],
    ["Anbessa Orchestra", ["Negestat", "Gurage"]],
    ["Akalé Wubé", ["Jawa Jawa", "Nebyat"]],
    ["Ibex Band", ["Kemd'layey", "Meleyayet Mot Naw"]],
    ["Ayalew Mesfin", ["Tewedije Limut", "Mot Aykerim"]],
    ["Addis Acoustic Project", ["Fikir Ayarejim", "Yene Hassab"]],
    ["Getatchew Mekuria & The Ex", ["Ethiopia Hagere", "Aha Begena"]],
    ["Ethiocolor", ["Ante Gondaire", "Mindjarie"]]
  ]]
];

// Each lane has fresh acts. Every act has two fresh songs.
// Israeli, Lebanese, Iranian, Taiwanese and Ethiopian rock.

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

export const EXPANSION131_PATTERNS = {
  ...LANE_PATTERNS.IL,
  ...LANE_PATTERNS.LB,
  ...LANE_PATTERNS.IR,
  ...LANE_PATTERNS.TW,
  ...LANE_PATTERNS.ET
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

export const EXPANSION131_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION131_PATTERNS[pattern];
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

export const EXPANSION131_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
