// Catalog definitions for the 100 songs added in the hundred-and-forty-sixth
// library expansion (song batch 144). Ten fresh rock acts each from Israeli,
// Lebanese, Iranian, Pakistani and Singaporean rock (50 acts, 100 songs). Every
// act has two real recorded songs. All 50 acts and all 100 song titles were
// checked against the full library before they were added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has 11
// sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Israeli rock
  ["IL", [
    ["Teapacks", ["Silonim", "Haavel"]],
    ["Knesiyat Hasekhel", ["Dvarim Belakhash", "Rutz Yeled"]],
    ["Hadag Nahash", ["Lazuz", "Bereishit"]],
    ["Asaf Avidan & the Mojos", ["Reckoning Song", "Weak"]],
    ["Full Trunk", ["As a Stone", "Show Us What You Got"]],
    ["Girafot", ["Wow", "Yesh Lo Bakhurot Kmo Mayim"]],
    ["Boom Pam", ["Uniton", "Wedding Song"]],
    ["Lola Marsh", ["You're Mine", "Wishing Girl"]],
    ["Tamouz", ["Sof Onat HaTapuzim", "Ma Sheyoter Amok Yoter Kachol"]],
    ["The Friends of Natasha", ["Operat Sabon", "Shveri Et HaTelevizia"]],
  ]],
  // Lebanese rock
  ["LB", [
    ["The 4 Cats", ["Layl Nhar", "Tal Intizari"]],
    ["Scrambled Eggs", ["Russian Roulette", "My Shoes Are Wet"]],
    ["Lydia Canaan", ["Libnan", "Fallin'"]],
    ["Postcards", ["Coins", "Snow"]],
    ["The New Government", ["Flaka", "All of My Life"]],
    ["Lumi", ["Not Our War", "Lilly"]],
    ["The Incompetents", ["Disposable Valentine", "Holy Toothbrush"]],
    ["Interbellum", ["Ready to Dissolve", "Ink"]],
    ["Phenomy", ["Death May Die", "The Mute, The Deaf, The Blind"]],
    ["Amadeus Awad", ["Lonesome Clown", "Tomorrow Lies"]],
  ]],
  // Iranian rock
  ["IR", [
    ["Kourosh Yaghmaei", ["Gol-e Yakh", "Havar Havar"]],
    ["O-Hum", ["Darvish", "Ghadah"]],
    ["Hypernova", ["Viva La Resistance", "Universal"]],
    ["Farhad Mehrad", ["Jomeh", "Khasteh"]],
    ["Fereydoon Foroughi", ["Zendoone Del", "Niyaz"]],
    ["Habib", ["Mardeh Tanhaye Shab", "Donya"]],
    ["Mohsen Namjoo", ["Toranj", "Ey Sareban"]],
    ["Pallett", ["Vagabond", "Tamame Natamam"]],
    ["Ali Azimi", ["Heyhot", "Panahandeh"]],
    ["Kaveh Afagh", ["The Shawl", "Atre To"]],
  ]],
  // Pakistani rock
  ["PK", [
    ["Black Warrant", ["Desi", "Wasteful Indulgence in Bliss"]],
    ["Poor Rich Boy", ["Preacher", "Cereal Killer"]],
    ["Sikandar Ka Mandar", ["Badshah", "Doosray Log"]],
    ["Dulhay Mian", ["Mojza", "Aag"]],
    ["Mizmaar", ["Laut Ke Aa", "Dur"]],
    ["Overload", ["Cursed", "Neray Aah"]],
    ["Aamir Zaki", ["Mera Pyar", "The Day She Left"]],
    ["Laal", ["Umeed-e-Sahar", "Main Nay Kaha"]],
    ["Darvesh", ["Khuda Jaanay", "Khudara"]],
    ["Tamaasha", ["Paisa Phenk", "Roshni"]],
  ]],
  // Singaporean rock
  ["SG", [
    ["The Observatory", ["This Sad Song", "Oddball"]],
    ["Force Vomit", ["Siti", "The Kids Who WTF"]],
    ["The Great Spy Experiment", ["Class 'A' Love Affair", "Flower Show Riots"]],
    ["Lunarin", ["Silverpiece", "Dry"]],
    ["Electrico", ["I Want You", "Love in New Wave"]],
    ["Plainsunset", ["Julia", "Photos of Us"]],
    ["Humpback Oak", ["Lower Girl", "Finer Life"]],
    ["Astreal", ["Rachel's Letter", "June 12"]],
    ["Opposition Party", ["Hack n Slash", "Point of No Return"]],
    ["Serenaide", ["The Girl from Katong", "The Sweetest"]],
  ]],
];

// Each lane has 10 fresh acts. Every act has two fresh songs.
// Israeli, Lebanese, Iranian, Pakistani and Singaporean rock.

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

export const EXPANSION146_PATTERNS = {
  ...LANE_PATTERNS.IL,
  ...LANE_PATTERNS.LB,
  ...LANE_PATTERNS.IR,
  ...LANE_PATTERNS.PK,
  ...LANE_PATTERNS.SG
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

export const EXPANSION146_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION146_PATTERNS[pattern];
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

export const EXPANSION146_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
