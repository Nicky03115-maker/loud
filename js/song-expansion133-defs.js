// Catalog definitions for the 100 songs added in the hundred-and-thirty-third
// library expansion (song batch 131). Spread across five lanes:
// Afghan rock (20 songs, 10 bands); Bangladeshi rock (20 songs, 10 bands);
// Sri Lankan rock (20 songs, 10 bands); Ghanaian rock (20 songs, 10 bands);
// and Senegalese rock (20 songs, 10 bands). All 50 acts are new to the library.
// Every act and song title was checked against the full library before it was
// added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Afghan rock
  ["AF", [
    ["Kabul Dreams", ["Sadae Man", "Fasl"]],
    ["District Unknown", ["Two Seconds After the Blast", "64"]],
    ["Afreet", ["My Land Is Breaking", "Purposed for the Balance"]],
    ["Arikayn", ["Afghanistan", "Barkhiz"]],
    ["Morcha", ["City Without Tree", "Free Market"]],
    ["Burka Band", ["Burka Blue", "No Burka!"]],
    ["Naujawanan Baidar", ["Zanjeer", "Mohajerin"]],
    ["Ariana Delawari", ["Be Gone Taliban", "San Francisco"]],
    ["Kefaya + Elaha Soroor", ["Jama Narenji", "Gole Be Khar"]],
    ["White City", ["Piva", "Petrol Sucker"]]
  ]],
  // Bangladeshi rock
  ["BD", [
    ["Cryptic Fate", ["Bhoboghurey", "Protibad"]],
    ["Nemesis", ["Kobe", "Obocheton"]],
    ["Black", ["Amar Prithibi", "Chena Dukho"]],
    ["Powersurge", ["Shark", "Mitther Agrashon"]],
    ["Mechanix", ["Oporajeyo", "Niyoti"]],
    ["Arbovirus", ["Jaalo Aagun Jaalo", "Hariye Jao"]],
    ["Feedback", ["Melai Jaire", "Moushumi"]],
    ["Dalchhut", ["Gari Chole Na", "Ami Tomakei Bole Debo"]],
    ["Maqsood O' Dhaka", ["Unmadonaey Katey Prem", "Chole Gele"]],
    ["Miles", ["Phiriye Dao", "Chaad Tara"]]
  ]],
  // Sri Lankan rock
  ["LK", [
    ["Whirlwind", ["Forbidden by Thy Forlorn", "Mindbender"]],
    ["Tantrum", ["The Destroyer", "Milieu"]],
    ["Plecto Aliquem Capite", ["Rewards of Seeking Wisdom", "Stoned Guru Ramblings"]],
    ["Funeral in Heaven", ["The Winds of Uva", "Malediction of Veracity"]],
    ["Fallen Grace", ["Preach Me Dark", "Grace for the Fallen"]],
    ["Dhishti", ["Maranashruti", "Kannalaua"]],
    ["A Village in Despair", ["Hope and Longing", "In Our Water, In Our Air"]],
    ["AGATHI", ["Vishala", "Asamgna"]],
    ["Genocide Shrines", ["Nectars of Tantric Murder", "Devanation Monumentemples"]],
    ["Spleen Saint", ["Hiding Behind the Shadows of Zion", "Rise Again"]]
  ]],
  // Ghanaian rock
  ["GH", [
    ["Hedzoleh Soundz", ["Rekpete", "Edinya Benya"]],
    ["Marijata", ["No Condition Is Permanent", "Break Through"]],
    ["Honny and the Bees Band", ["Psychedelic Woman", "Sisi Mbon"]],
    ["Sweet Talks", ["Kyekye Pe Aware", "Akampanye"]],
    ["Edikanfo", ["Nka Bom", "Gbenta"]],
    ["Bokoor Band", ["Maya Gari", "There is Time"]],
    ["King Ayisoba", ["Wicked Leaders", "Property"]],
    ["Wanlov the Kubolor", ["Trumu", "Heaven Dey Burn"]],
    ["Patchbay Band", ["One Day One Day", "Receipt"]],
    ["Accra Quartet", ["Batobe", ["Ablɔɖe (Freedom)", "ablode-freedom"]]]
  ]],
  // Senegalese rock
  ["SN", [
    ["Xalam", ["Gorée", "Walyane"]],
    ["Ouza Diallo", ["Mbaana", "Simboo"]],
    ["Super Diamono", ["Adama Ndiaye", "Soweto"]],
    ["Takeifa", ["Supporter", "Talibé"]],
    ["Sahad and the Nataal Patchwork", ["Darou", "Débarquement"]],
    ["Ndox Électrique", ["He Yay Naliné", "Lëk Ndau Mbay"]],
    ["Nuru Kane", ["Toub", "Niane"]],
    ["Tété", ["À la faveur de l'automne", "Mon trésor"]],
    ["Aliwu", ["Nimu Dëkke", "Dal Naa Ci"]],
    ["Étoile 2000", ["Diamono Tey", "Boubou N'Gary"]]
  ]]
];

// Each lane has fresh acts. Every act has two fresh songs.
// Afghan, Bangladeshi, Sri Lankan, Ghanaian and Senegalese rock.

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

export const EXPANSION133_PATTERNS = {
  ...LANE_PATTERNS.AF,
  ...LANE_PATTERNS.BD,
  ...LANE_PATTERNS.LK,
  ...LANE_PATTERNS.GH,
  ...LANE_PATTERNS.SN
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

export const EXPANSION133_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION133_PATTERNS[pattern];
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

export const EXPANSION133_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
