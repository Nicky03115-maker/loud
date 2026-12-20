// Catalog definitions for the 100 songs added in the hundred-and-thirtieth
// library expansion (song batch 128). Spread across five lanes:
// South African rock (20 songs, 10 bands); Egyptian rock (20 songs, 10 bands);
// Moroccan rock (20 songs, 10 bands); Nigerian rock (20 songs, 10 bands);
// and Kenyan rock (20 songs, 10 bands). All 50 bands are new to the library.
// Every band and song title was checked against the full library before it was
// added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // South African rock
  ["ZA", [
    ["Zebra & Giraffe", ["The Knife", "Arm Yourself"]],
    ["Watershed", ["Indigo Girl", "Letters"]],
    ["Asylum Kids", ["Schoolboy", "Fight It With Your Mind"]],
    ["Facing the Gallows", ["Tides of Terror", "Dead Mindset"]],
    ["Ruff Majik", ["All You Need Is Speed", "Swine Tooth Grin"]],
    ["The Plastics", ["Stereo Kids", "Best Pretenders"]],
    ["National Wake", ["International News", "Supaman"]],
    ["Agro", ["Destroyed", "Eyes"]],
    ["The Drift", ["Day One", "Seer"]],
    ["Fire Through the Window", ["Just Like You Are", "Last Week"]]
  ]],
  // Egyptian rock
  ["EG", [
    ["Scarab", ["Valley of the Sandwalkers", "Blinding the Masses"]],
    ["Al-Azif", ["The Great Old Ones", "Al Hazred"]],
    ["Bovem", ["Annihilation of the Idols", "Tribulation of Plagues"]],
    ["Catharsis", ["Beyond Imagination", "Eiggam"]],
    ["Malaaz", ["So2al", "Masafat"]],
    ["PanSTARRS", ["So Little Time", "Ayez Anam"]],
    ["Bikya", ["Betrayal", "500 Policemen"]],
    ["The Invisible Hands", ["Invisible Hands", "Slaughterhouse"]],
    ["Gnar Jar", ["Sunglasses After Dark", "El Ghoula"]],
    ["Stormalong", ["Die in Sunshine", "Background Noise"]]
  ]],
  // Moroccan rock
  ["MA", [
    ["Lazywall", ["Bayni Ou Baynek", "L3ado Lbared"]],
    ["Barathon Lane", ["Maggie Never Let You Down", "Attention Seeker"]],
    ["Jubantouja", ["Izda Mimoun", "Tidit"]],
    ["Taqbir", ["Sma3", "Aisha Qandisha"]],
    ["Dark Delirium", ["The Caliphate", "Odium"]],
    ["Ashur", ["The Rupture of Singularity", "Kaognosis"]],
    ["Darih", ["Remember the North", "Year of Famine"]],
    ["Thrillogy", ["Utopia", "Maximum Hunger"]],
    ["KAWN", ["New Breath", "Jef Mdadi"]],
    ["Izenzaren", ["Immi Henna", "Tifawt"]]
  ]],
  // Nigerian rock
  ["NG", [
    ["The Mebusas", ["Son of Mr. Bulldog", "Blood Brothers"]],
    ["Ofo the Black Company", ["Allah Wakbarr", "Beautiful Daddy"]],
    ["Wrinkar Experience", ["Ballad of a Sad Young Woman", "Money to Burn"]],
    ["Question Mark", ["Have You?", "Be Nice to the People"]],
    ["The Semi-Colon", ["Ndia Egbuo Ndia", "Ebenebe"]],
    ["The Hykkers", ["Deiyo Deiyo", "I Want a Break Thru"]],
    ["The Doves", ["Flying Bird", "Beauty"]],
    ["The Action 13", ["Active Action", "Set Me Free"]],
    ["P.R.O.", ["Blacky Joe", "Looking Around"]],
    ["The Strangers", ["Love Rock", "Onye Ije"]]
  ]],
  // Kenyan rock
  ["KE", [
    ["Murfy's fLaw", ["The Right Now", "Steal a Beat"]],
    ["Petrika", ["Tropical Surreal", "Motel Moon"]],
    ["Dead Skin Remedy", ["Nostalgia in Black", "Prophecy of the Blind"]],
    ["Powerslide", ["Sick of Singing Songs", "Violet Pilot"]],
    ["Black Savage", ["Savaged", "Exotica"]],
    ["Kanyeki", ["Murata", "Karamu Na Ibuku"]],
    ["Duma", ["Lionsblood", "Pembe 666"]],
    ["RASH the Band", ["Sons of Robots", "Msafiri"]],
    ["Sons of the Sun", ["Over Me", "Gone"]],
    ["Chovu", ["Into Dust", "Mwikali"]]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// South African, Egyptian, Moroccan, Nigerian and Kenyan rock.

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

export const EXPANSION130_PATTERNS = {
  ...LANE_PATTERNS.ZA,
  ...LANE_PATTERNS.EG,
  ...LANE_PATTERNS.MA,
  ...LANE_PATTERNS.NG,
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
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/&/g, 'and')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

const ROWS = [];
BAND_LANES.forEach(([code, bands]) => {
  bands.forEach(([artist, titles], bandIndex) => {
    const pair = PATTERN_KINDS[bandIndex % PATTERN_KINDS.length];
    titles.forEach((title, titleIndex) => {
      const kind = pair[titleIndex];
      const info = SONG_INFO[kind];
      ROWS.push([
        `${slugify(artist)}-${slugify(title)}`,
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

export const EXPANSION130_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION130_PATTERNS[pattern];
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

export const EXPANSION130_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
