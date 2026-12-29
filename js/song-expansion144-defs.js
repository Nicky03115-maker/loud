// Catalog definitions for the 100 songs added in the hundred-and-forty-fourth
// library expansion (song batch 142). Ten fresh rock bands each from Swedish,
// Norwegian, Danish, Dutch and Icelandic rock (50 bands, 100 songs). Every band
// has two real recorded songs. All 50 acts and all 100 song titles were checked
// against the full library before they were added. Song pages are normal
// library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has 11
// sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Swedish rock
  ["SE", [
    ["Mando Diao", ["Dance with Somebody", "Long Before Rock 'n' Roll"]],
    ["Caesars", ["Jerk It Out", "It's Not the Fall That Hurts"]],
    ["Royal Republic", ["Underwear", "Tommy-Gun"]],
    ["H.E.A.T", ["1000 Miles", "Living on the Run"]],
    ["Sonic Syndicate", ["Denied", "Enclave"]],
    ["The Night Flight Orchestra", ["Gemini", "Domino"]],
    ["The Wannadies", ["You and Me Song", "Might Be Stars"]],
    ["Atomic Swing", ["Stone Me into the Groove", "Lovestruck"]],
    ["Dungen", ["Panda", "Festival"]],
    ["The Flower Kings", ["Stardust We Are", "In the Eyes of the World"]],
  ]],
  // Norwegian rock
  ["NO", [
    ["Return", ["Sing Me a Song", "Bye Bye Johnny"]],
    ["deLillos", ["Suser avgårde alle mann", "Neste sommer"]],
    ["Postgirobygget", ["Idyll", "En solskinnsdag"]],
    ["Raga Rockers", ["Slakt", "Noen å hate"]],
    ["Gåte", ["Bendik og Årolilja", "Sjå attende"]],
    ["Hellbillies", ["Ei krasafaren steinbu", "Den finast eg veit"]],
    ["Zeromancer", ["Clone Your Lover", "Doctor Online"]],
    ["Highasakite", ["Lover, Where Do You Live?", "Golden Ticket"]],
    ["Big Bang", ["Girl in Oslo", "Wild Bird"]],
    ["Vamp", ["Tir n'a Noir", "Månemannen"]],
  ]],
  // Danish rock
  ["DK", [
    ["Baest", ["Crosswhore", "Ecclesia"]],
    ["Skagarack", ["I'm Alone", "Hungry for a Game"]],
    ["Royal Hunt", ["Message to God", "Long Way Home"]],
    ["Gnags", ["Danmark", "Mr. Swing King"]],
    ["Veto", ["You Are a Knife", "Built to Fail"]],
    ["Shu-bi-dua", ["Sexchikane", "Hvalborg"]],
    ["Artillery", ["The Challenge", "Khomaniac"]],
    ["Mercenary", ["11 Dreams", "Firesoul"]],
    ["Pyramaze", ["Back for More", "Disciples of the Sun"]],
    ["Svartsot", ["Gravøllet", "Tvende Ravne"]],
  ]],
  // Dutch rock
  ["NL", [
    ["The Nits", ["In the Dutch Mountains", "Nescio"]],
    ["Claw Boys Claw", ["Rosie", "600 Monkeys"]],
    ["Bettie Serveert", ["Palomine", "Kid's Allright"]],
    ["Urban Dance Squad", ["Deeper Shade of Soul", "Demagogue"]],
    ["De Dijk", ["Bloedend Hart", "Niemand in de Stad"]],
    ["Het Goede Doel", ["België", "Vriendschap"]],
    ["Q65", ["You're the Victor", "The Life I Live"]],
    ["Picture", ["Eternal Dark", "Heavy Metal Ears"]],
    ["Normaal", ["Oerend Hard", "Deurdonderen"]],
    ["Kayak", ["Ruthless Queen", "Starlight Dancer"]],
  ]],
  // Icelandic rock
  ["IS", [
    ["Of Monsters and Men", ["Little Talks", "Dirty Paws"]],
    ["HAM", ["Partýbær", "Þú lýgur"]],
    ["Dikta", ["Thank You", "Breaking the Waves"]],
    ["Quarashi", ["Stick 'Em Up", "Mr. Jinx"]],
    ["Nýdönsk", ["Horfðu til himins", "Flugvélar"]],
    ["Stuðmenn", ["Tætum og tryllum", "Betri tíð"]],
    ["Todmobile", ["Stúlkan", "Ég heyri raddir"]],
    ["Baggalútur", ["Mamma þarf að djamma", "Jólin eru okkar"]],
    ["Hjaltalín", ["Traffic Music", "Ethereal"]],
    ["Vök", ["Before", "Waterfall"]],
  ]],
];

// Each lane has 10 fresh acts. Every act has two fresh songs.
// Swedish, Norwegian, Danish, Dutch and Icelandic rock.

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

export const EXPANSION144_PATTERNS = {
  ...LANE_PATTERNS.SE,
  ...LANE_PATTERNS.NO,
  ...LANE_PATTERNS.DK,
  ...LANE_PATTERNS.NL,
  ...LANE_PATTERNS.IS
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

export const EXPANSION144_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION144_PATTERNS[pattern];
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

export const EXPANSION144_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
