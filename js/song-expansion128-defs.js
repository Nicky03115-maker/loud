// Catalog definitions for the 100 songs added in the hundred-and-twenty-eighth
// library expansion (song batch 126). Spread across five fresh lanes:
// Czech rock (20 songs, 10 bands); Austrian rock (20 songs, 10 bands);
// Swiss rock (20 songs, 10 bands); Danish rock (20 songs, 10 bands);
// and Dutch rock (20 songs, 10 bands). All 50 bands are new to the
// library. Every band and song title was checked against the full library
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Czech rock
  ["CZ", [
    ["Olympic", ["Dynamit", "Jasná zpráva"]],
    ["Katapult", ["Až se zmeškáš", "Říp"]],
    ["Škwor", ["Pouta", "Síla"]],
    ["Kryštof", ["Obchodníci se štěstím", "Atentát"]],
    ["Mig 21", ["Skejt", "Snadné je žít"]],
    ["Pražský výběr", ["Pachuť", "Kampa"]],
    ["Lucie", ["Šrouby do hlavy", "Amerika"]],
    ["Už jsme doma", ["Baron", "Krysy"]],
    ["Support Lesbiens", ["Brána", "Zámek"]],
    ["Harlej", ["Píseň", "S tebou"]]
  ]],
  // Austrian rock
  ["AT", [
    ["Bilderbuch", ["Bungalow", "Flex"]],
    ["Wanda", ["Bussi Baby", "Meine beiden Schwestern"]],
    ["Seiler und Speer", ["Ham kummst", "I kenn di von mein Handy"]],
    ["Turbobier", ["I wü ned", "Ode an den Alkohol"]],
    ["Alkbottle", ["Freibier", "Wir sind die"]],
    ["Kontrust", ["Bomba", "On the Run"]],
    ["The Makemakes", ["I Am Yours", "Big Bang"]],
    ["Folkshilfe", ["Ned mit mir", "Gipfel"]],
    ["Voodoo Jürgens", ["Angeheitert", "Das erste Mal"]],
    ["Pizzera & Jaus", ["Eine ins Leben", "40 Millionen"]]
  ]],
  // Swiss rock
  ["CH", [
    ["Patent Ochsner", ["W.Nuss vo Bümpliz", "Fischer"]],
    ["Züri West", ["I schänke dr mis Härz", "Füür & Flamme"]],
    ["Plüsch", ["Hallo", "Heimweh"]],
    ["Lovebugs", ["The Key", "Bangkok"]],
    ["Cellar Darling", ["Fire, Wind & Earth", "Black Moon"]],
    ["The Young Gods", ["Envoyé", "L'Amourir"]],
    ["Span", ["Baby Blue", "When She Cries"]],
    ["Zeal & Ardor", ["Devil Is Fine", "Ship on Fire"]],
    ["Rumpelstilz", ["Kiosk", "Ware Liebe"]],
    ["77 Bombay Street", ["Up in the Sky", "Long Way"]]
  ]],
  // Danish rock
  ["DK", [
    ["D-A-D", ["Sleeping My Day Away", "Laugh 'n' a 1/2"]],
    ["Nephew", ["Igen & Igen &", "Hospital"]],
    ["Sort Sol", ["Let's Get Back to the Jungle", "Siggimund Blue"]],
    ["Carpark North", ["Shall We Be", "Transparent & Glasslike"]],
    ["Magtens Korridorer", ["Picnic på Kastellet", "Hestevisen"]],
    ["TV-2", ["De første kærester på månen", "Alt hvad hun ville var at danse"]],
    ["Savage Rose", ["Black Angel", "Solen er så rød mor"]],
    ["Burnin Red Ivanhoe", ["M 144", "Wartime"]],
    ["Big Fat Snake", ["Bonsoir Madame", "Walk into an Empty Room"]],
    ["Sko/Torp", ["On a Long Lonely Night", "Ridin' My Bike"]]
  ]],
  // Dutch rock
  ["NL", [
    ["Doe Maar", ["Sinds 1 dag of 2", "Smoorverliefd"]],
    ["Kane", ["Rain Down on Me", "Fearless"]],
    ["Di-rect", ["Soldier On", "Times Are Changing"]],
    ["Racoon", ["Love You More", "Feel Like Flying"]],
    ["Bløf", ["Harder dan ik hebben kan", "Aan de kust"]],
    ["Van Dik Hout", ["Stil in mij", "Laat het los"]],
    ["Rowwen Hèze", ["November", "De Peel in brand"]],
    ["The Outsiders", ["Time Won't Wait", "Lying All the Time"]],
    ["Earth and Fire", ["Weekend", "Maybe Tomorrow, Maybe Tonight"]],
    ["Cuby + Blizzards", ["Window of My Eyes", "Appleknockers Flophouse"]]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// Czech, Austrian, Swiss, Danish and Dutch rock.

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

export const EXPANSION128_PATTERNS = {
  ...LANE_PATTERNS.CZ,
  ...LANE_PATTERNS.AT,
  ...LANE_PATTERNS.CH,
  ...LANE_PATTERNS.DK,
  ...LANE_PATTERNS.NL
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

export const EXPANSION128_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION128_PATTERNS[pattern];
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

export const EXPANSION128_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
