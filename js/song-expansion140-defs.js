// Catalog definitions for the 100 songs added in the hundred-and-fortieth
// library expansion (song batch 138). Spread across six lanes:
// Kenyan rock (20 songs, 10 bands); Ugandan rock (6 songs, 3 bands);
// Tanzanian rock (4 songs, 2 bands); Zimbabwean rock (20 songs, 10 bands);
// Mozambican rock (20 songs, 10 bands); and South African rock (30 songs,
// 15 bands). South Africa fills the 15 gaps left by Uganda and Tanzania.
// All 50 acts are new to the library. Every act and song title was checked
// against the full library before it was added. Song pages are normal library
// entries. Chords only. No lyrics or words. All songs use standard-tuning
// shapes so they work on an acoustic guitar. Every chord is already in the
// chord library with an Easy fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Kenyan rock
  ["KE", [
    ["Irony Destroyed", ["Scholar of First Sin", "Rebirth"]],
    ["Autometal", ["Fight Fight Fight", "Welcome War"]],
    ["The Seeds of Datura", ["3am Black", "No Child"]],
    ["Mortal Soul", ["Solace", "Bankai"]],
    ["Absence of Light", ["Daksha", "Samadhi"]],
    ["In Oath", ["Dissociated Identity", "Rusted Embrace"]],
    ["Straight Line Connection", ["You Are", "Text Walking"]],
    ["Class Suicide", ["Storm the Gates", "Earth Is Mine"]],
    ["Impish", ["The Uprising", "Emo Kid"]],
    ["Navarone", ["Plastic Love", "Redeemed"]],
  ]],
  // Ugandan rock
  ["UG", [
    ["Vale of Amonition", ["Ammunition of the Gods", "Black Cathedral"]],
    ["Threatening", ["Inspiration", "The Traveler"]],
    ["Krummholz", ["A Morning in the Autumn Forest", "To Father Worlds in the Bones of Ancient Solitude"]],
  ]],
  // Tanzanian rock
  ["TZ", [
    ["Stone Town Rockerz", ["Kuna Kichwa", "Tufurahi"]],
    ["Jagwa Music", ["Heshima", "Dunia Watu"]],
  ]],
  // Zimbabwean rock
  ["ZW", [
    ["Wells Fargo", ["Watch Out", "Love of My Life"]],
    ["Eye Q", ["Please the Nation", "I Am Selfish"]],
    ["Hallelujah Chicken Run Band", ["Ngoma Yarira", "Murembo"]],
    ["New Tutenkhamen", ["Amai A Kwatu", "Joburg Bound"]],
    ["Gypsy Caravan", ["Soweto Mujibha", "Chistiuiti"]],
    ["Echoes Ltd", ["Soul Scene", "Engelina"]],
    ["Chikwata 263", ["Bhutsu", "Mhondoro"]],
    ["Evicted", ["Mapurisa", "Ndoita Sei"]],
    ["Dividing the Element", ["Kumba Kumusha", "Pakaipa"]],
    ["Kamikaze Test Pilots", ["Better Way", "Betty Ford"]],
  ]],
  // Mozambican rock
  ["MZ", [
    ["Rockfellers", ["Minha Vida", "Voar"]],
    ["Scratch", ["Loko Unga Lavi Tsika", "Loko Womangala Ufile"]],
    ["Onda Way", ["Black Matapa", "Medication"]],
    ["Banda Kakana", ["Xiluva", "Nikarate"]],
    ["Sarcotrofia", ["Ghost Monk", "Brutal Stab"]],
    ["Laka Laka", ["Super Total", "O Inferno"]],
    ["Ghorwane", ["Muthimba", "Majurugenta"]],
    ["Kapa Dech", ["Sumbi", "Guimbia Guade"]],
    ["Hora Vitrum", ["Mirror I Hate You", "Satisfy"]],
    ["Ectogenesis", ["Funeral", "Pecados"]],
  ]],
  // South African rock
  ["ZA", [
    ["Taxi Violence", ["Devil 'n Pistol", "The Turn"]],
    ["Mind Assault", ["Descension", "New World Disorder"]],
    ["Groinchurn", ["The Answer Is 42", "Hail the Conquerors"]],
    ["SacriFist", ["Beyond Time I Stand", "Cadence"]],
    ["Stimela", ["Whispers in the Deep", "I Hate Telling a Lie"]],
    ["The Awakening", ["Roadside Heretics", "Mirror Tricks"]],
    ["All Night Radio", ["Breaking Hearts", "Reign of Fire"]],
    ["Kobus!", ["Honger", "Witman"]],
    ["Falling Mirror", ["Johnny Calls the Chemist", "As Sly as the Fox"]],
    ["Radio Rats", ["ZX Dan", "Plague Cafe"]],
    ["Wild Youth", ["Wot 'Bout Me", "All Messed Up"]],
    ["Shadowclub", ["Good Morning Killer", "Guns and Money"]],
    ["Savuka", ["Cruel, Crazy, Beautiful World", "Third World Child"]],
    ["The Brother Moves On", ["Bayakhala", "Sphila"]],
    ["Terminatryx", ["Metropolis", "Shadow"]],
  ]],
];

// Each lane has fresh acts. Every act has two fresh songs.
// Kenyan, Ugandan, Tanzanian, Zimbabwean, Mozambican and South African rock.
// South Africa fills the gaps where Uganda and Tanzania could not supply 10 fresh acts.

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

export const EXPANSION140_PATTERNS = {
  ...LANE_PATTERNS.KE,
  ...LANE_PATTERNS.UG,
  ...LANE_PATTERNS.TZ,
  ...LANE_PATTERNS.ZW,
  ...LANE_PATTERNS.MZ,
  ...LANE_PATTERNS.ZA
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

export const EXPANSION140_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION140_PATTERNS[pattern];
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

export const EXPANSION140_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
