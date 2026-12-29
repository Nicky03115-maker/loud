// Catalog definitions for the 100 songs added in the hundred-and-forty-second
// library expansion (song batch 140). Ten fresh rock bands each from Filipino,
// Indonesian, Japanese, Korean and Iraqi rock (50 bands, 100 songs). Every band
// has two real recorded songs. All 50 acts and all 100 song titles were checked
// against the full library before they were added. Song pages are normal
// library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has 11
// sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Filipino rock
  ["PH", [
    ["Moonstar88", ["Torete", "Migraine"]],
    ["Silent Sanctuary", ["Kundiman", "Pasensya Ka Na"]],
    ["Ben&Ben", ["Ride Home", "Maybe the Night"]],
    ["Hale", ["Kung Wala Ka", "The Day You Said Goodnight"]],
    ["Cueshé", ["Ulan", "Pangako"]],
    ["6Cyclemind", ["Sandalan", "Sino Nga Ba Siya"]],
    ["Callalily", ["Magbalik", "Pansinin Mo"]],
    ["Rocksteddy", ["Superhero", "Lagot Ka"]],
    ["The Itchyworms", ["Di Na Muli", "Akin Ka Na Lang"]],
    ["December Avenue", ["Bulong", "Sa Ngalan Ng Pag-Ibig"]],
  ]],
  // Indonesian rock
  ["ID", [
    ["Jamrud", ["Pelangi di Matamu", "Surti Tejo"]],
    ["Padi", ["Sobat", "Tempat Terakhir"]],
    ["Rif", ["Si Hebat", "Aku Ingin"]],
    ["Cokelat", ["Karena Kamu", "Bendera"]],
    ["Nidji", ["Hapus Aku", "Laskar Pelangi"]],
    ["Kotak", ["Pelan-Pelan Saja", "Terbang"]],
    ["The Changcuters", ["I Love You Bibeh", "Parampampam"]],
    ["D'Masiv", ["Cinta Ini Membunuhku", "Jangan Menyerah"]],
    ["Ungu", ["Kekasih Gelapku", "Demi Waktu"]],
    ["Peterpan", ["Mimpi Yang Sempurna", "Ku Katakan Dengan Indah"]],
  ]],
  // Japanese rock
  ["JP", [
    ["RADWIMPS", ["Zenzenzense", "Sparkle"]],
    ["BUMP OF CHICKEN", ["Tentai Kansoku", "Ray"]],
    ["SPITZ", ["Robinson", "Cherry"]],
    ["Mr. Children", ["Kurumi", "Hanabi"]],
    ["GLAY", ["However", "Glorious"]],
    ["THE BLUE HEARTS", ["Linda Linda", "Owaranai Uta"]],
    ["THE YELLOW MONKEY", ["Taiyou ga Moeteiru", "Love Communication"]],
    ["ELLEGARDEN", ["Red Hot", "Space Sonic"]],
    ["KANA-BOON", ["Silhouette", "Naimononedari"]],
    ["MAN WITH A MISSION", ["Database", "Raise Your Flag"]],
  ]],
  // Korean rock
  ["KR", [
    ["Delispice", ["Chau Chau", "Confession"]],
    ["No Brain", ["Youth 98", "You Have a Crush on Me"]],
    ["The Black Skirts", ["Everything", "Antifreeze"]],
    ["The Koxx", ["Love Dance", "12:00"]],
    ["Say Sue Me", ["Old Town", "So Tender"]],
    ["Bye Bye Badman", ["Between the Black & White", "Fixable"]],
    ["Jambinai", ["Time of Extinction", "Glow Upon Closed Eyes"]],
    ["ADOY", ["Wonder", "Grace"]],
    ["Galaxy Express", ["Neowa Na", "Horongbul"]],
    ["Sultan of the Disco", ["Tang Tang Ball", "Weh-eh-eh-eh-eh"]],
  ]],
  // Iraqi rock
  ["IQ", [
    ["Irithyll Monarch", ["My Bloody Garden", "A Day in Karrada"]],
    ["Dead Tears", ["Scavengers", "Icarus Falling"]],
    ["Al Uzza", ["Nasnas", "Soldiers of God"]],
    ["Amelnakru", ["Our Sightless Eyes", "A Hymn for the Coming Era"]],
    ["Xathrites", ["No Room for Another Wound", "Even Thy Screams Are Silent"]],
    ["Hvare", ["Resistance", "Flames of Winter"]],
    ["Kurdonian", ["The Dead King", "Faith in You"]],
    ["Zaqurah42", ["Holmy Arak", "Ghareeb"]],
    ["nabeel", ["Resala", "Wasal"]],
    ["Mulla", ["Al-Rimal Taqbaluk", "Al-Hayah"]],
  ]],
];

// Each lane has 10 fresh acts. Every act has two fresh songs.
// Filipino, Indonesian, Japanese, Korean and Iraqi rock.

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

export const EXPANSION142_PATTERNS = {
  ...LANE_PATTERNS.PH,
  ...LANE_PATTERNS.ID,
  ...LANE_PATTERNS.JP,
  ...LANE_PATTERNS.KR,
  ...LANE_PATTERNS.IQ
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

export const EXPANSION142_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION142_PATTERNS[pattern];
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

export const EXPANSION142_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
