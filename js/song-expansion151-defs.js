// Catalog definitions for the 100 songs added in the hundred-and-fifty-first
// library expansion (song batch 149). Fresh real acts from Australian rock
// (10 acts, 20 songs), New Zealand rock (10 acts, 20 songs), Irish rock
// (10 acts, 20 songs), Scottish rock (10 acts, 20 songs) and South African
// rock (10 acts, 20 songs): 50 fresh acts, 100 songs.
// Every song uses real act names and real recorded original titles. All acts
// and song titles were checked against the full library before they were
// added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Australian rock
  ["AU", [
    ["The Missing Links", ["We 2 Should Live", "You're Drivin' Me Insane"]],
    ["Coloured Balls", ["Flash", "Something New"]],
    ["The Celibate Rifles", ["Johnny", "O Salvation!"]],
    ["Lime Spiders", ["25th Hour", "Slave Girl"]],
    ["Died Pretty", ["D.C.", "Sweetheart"]],
    ["The Screaming Tribesmen", ["Igloo", "A Stand Alone"]],
    ["The Stems", ["Make You Mine", "She's a Monster"]],
    ["The New Christs", ["Face a New God", "Born Out of Time"]],
    ["Hard-Ons", ["Girl in the Sweater", "I Do I Do I Do"]],
    ["TISM", ["(He'll Never Be An) Ol' Man River", "Greg! The Stop Sign!!"]],
  ]],
  // New Zealand rock
  ["NZ", [
    ["Toy Love", ["Rebel", "Don't Ask Me"]],
    ["The Pin Group", ["Ambivalence", "Coat"]],
    ["The Gordons", ["Coalminers Song", "I Just Can't Stop"]],
    ["Sneaky Feelings", ["Waiting for Touchdown", "Throwing Stones"]],
    ["Tall Dwarfs", ["Dare to Tread", "We Bleed Love"]],
    ["Look Blue Go Purple", ["Safety in Crossword", "Circumspect Penelope"]],
    ["The 3Ds", ["Outer Space", "Ugly Day"]],
    ["Straitjacket Fits", ["Telling Tales", "Dead Heat"]],
    ["Headless Chickens", ["Donka", "White Out"]],
    ["Bailter Space", ["Begin", "Robot World"]],
  ]],
  // Irish rock
  ["IE", [
    ["Rudi", ["Big Time", "I Spy"]],
    ["The Radiators from Space", ["Television Screen", "Enemies"]],
    ["Protex", ["Don't Ring Me Up", "I Can't Cope"]],
    ["The Outcasts", ["Justa Nother Teenage Rebel", "Self Conscious Over You"]],
    ["The Blades", ["Hot for You", "The Bride Wore White"]],
    ["The Golden Horde", ["Endless Weekend", "100 Boys"]],
    ["The Fat Lady Sings", ["Arclight", "Deborah"]],
    ["An Emotional Fish", ["Celebrate", "Grey Matter"]],
    ["The Sultans of Ping F.C.", ["Where's Me Jumper?", "You Talk Too Much"]],
    ["Whipping Boy", ["Twinkle", "When We Were Young"]],
  ]],
  // Scottish rock
  ["SC", [
    ["The Rezillos", ["Flying Saucer Attack", "Top of the Pops"]],
    ["The Vaselines", ["Rory Rides Me Raw", "Dying for It"]],
    ["The Pastels", ["Truck Train Tractor", "Nothing to Be Done"]],
    ["The Fire Engines", ["Get Up & Use Me", "Lubricate Your Living Room Pt.1"]],
    ["Josef K", ["Fun 'n' Frenzy", "Sorry for Laughing"]],
    ["The Scars", ["Your Attention Please", "All About You"]],
    ["The Associates", ["Skipping", "Nude Spoons"]],
    ["The Silencers", ["Bullets and Blue Eyes", "God's Gift"]],
    ["The Trash Can Sinatras", ["Maybe I Should Drive", "Thrupenny Tears"]],
    ["The Orchids", ["A Place Called Home", "Caveman"]],
  ]],
  // South African rock
  ["ZA", [
    ["Dog Detachment", ["The Last Laugh", "Envoy From Planet III"]],
    ["The Aeroplanes", ["Sally", "Big Game Hunting in Afrika"]],
    ["Power Age", ["Deceit", "Adapt or Die"]],
    ["Tribe After Tribe", ["Cautious Ground", "Monkey's Wedding"]],
    ["Via Afrika", ["Hey Boy", "De Tango"]],
    ["Squeal", ["Killing the Light", "Runners"]],
    ["The Medicine Dolls", ["Funeral Surf", "Danger Danger Disco"]],
    ["Shameless Band", ["Nakhu Ses'Fika", "Victim of Data"]],
    ["Enmity", ["Sons of Poverty", "Rest Your Wings"]],
    ["Black Pistol", ["Nowhere to Run", "Call to Arms"]],
  ]],
];

// Each lane has fresh acts. Each act has two or more fresh real songs.
// Australian, New Zealand, Irish, Scottish and South African acts.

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

export const EXPANSION151_PATTERNS = {
  ...LANE_PATTERNS.AU,
  ...LANE_PATTERNS.NZ,
  ...LANE_PATTERNS.IE,
  ...LANE_PATTERNS.SC,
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

export const EXPANSION151_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION151_PATTERNS[pattern];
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

export const EXPANSION151_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
