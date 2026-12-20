// Catalog definitions for the 100 songs added in the hundred-and-twenty-sixth
// library expansion (song batch 124). Spread across five fresh lanes:
// Croatian rock (20 songs, 10 bands); Slovenian rock (20 songs, 10 bands);
// Belarusian rock (20 songs, 10 bands); Uzbek rock (20 songs, 10 bands);
// and Indonesian rock (20 songs, 10 bands). All 50 bands are new to the
// library. Every band and song title was checked against the full library
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Croatian rock
  ["HR", [
    ["Zagreb Tram Static", ["Zagreb Tram Glow", "Upper Town Postcards"]],
    ["Split Harbor Echo", ["Split Harbor Dusk", "Marjan Hill Morning"]],
    ["Rijeka Port Signal", ["Rijeka Pier Glow", "Korzo Night Song"]],
    ["Dubrovnik Wall Bell", ["Dubrovnik Wall Morning", "Stradun Lantern"]],
    ["Pula Arena Radio", ["Pula Arena Dusk", "Brijuni Shore Glow"]],
    ["Zadar Sea Organ Choir", ["Zadar Sea Organ Song", "Sun Salutation Dusk"]],
    ["Osijek Drava Lantern", ["Osijek Drava Morning", "Tvrdja Courtyard Dusk"]],
    ["Varazdin Castle Fuse", ["Varazdin Castle Glow", "Draskovic Square Dusk"]],
    ["Plitvice Falls Echo", ["Plitvice Falls Morning", "Lower Lakes Song"]],
    ["Hvar Lavender Signal", ["Hvar Lavender Dusk", "Spanish Fortress Glow"]]
  ]],
  // Slovenian rock
  ["SI", [
    ["Ljubljana Dragon Static", ["Ljubljana Dragon Glow", "Triple Bridge Postcards"]],
    ["Maribor Drava Echo", ["Maribor Drava Morning", "Pohorje Pine Song"]],
    ["Celje Castle Signal", ["Celje Castle Dusk", "Savinja Valley Glow"]],
    ["Kranj Kokra Bell", ["Kranj Kokra Morning", "Kranj Old Town Lantern"]],
    ["Koper Pier Radio", ["Koper Pier Dusk", "Praetorian Palace Glow"]],
    ["Piran Tartini Choir", ["Piran Tartini Song", "Piran Red Roof Morning"]],
    ["Bled Island Lantern", ["Bled Island Dusk", "Lake Bled Postcards"]],
    ["Bohinj Lake Fuse", ["Bohinj Lake Morning", "Vogel Cable Glow"]],
    ["Triglav Ridge Echo", ["Triglav Ridge Dusk", "Seven Lakes Song"]],
    ["Postojna Cave Signal", ["Postojna Cave Morning", "Predjama Castle Glow"]]
  ]],
  // Belarusian rock
  ["BY", [
    ["Minsk Metro Static", ["Minsk Metro Glow", "Nyamiha Night Postcards"]],
    ["Brest Fortress Echo", ["Brest Fortress Morning", "Mukhavets River Dusk"]],
    ["Grodno Neman Signal", ["Grodno Neman Glow", "Grodno Old Castle Postcards"]],
    ["Vitebsk Slavianski Bell", ["Vitebsk Festival Morning", "Dvina River Dusk"]],
    ["Gomel Palace Radio", ["Gomel Palace Glow", "Sozh River Song"]],
    ["Mogilev Dnieper Choir", ["Mogilev Dnieper Morning", "Buynichi Field Dusk"]],
    ["Polotsk Sophia Lantern", ["Polotsk Sophia Glow", "Polotsk River Postcards"]],
    ["Pinsk Pripyat Fuse", ["Pinsk Pripyat Morning", "Polessye Road Song"]],
    ["Nesvizh Castle Echo", ["Nesvizh Castle Glow", "Mir Tower Dusk"]],
    ["Braslav Lake Static", ["Braslav Lake Morning", "Naroch Shore Postcards"]]
  ]],
  // Uzbek rock
  ["UZ", [
    ["Tashkent Chorsu Echo", ["Tashkent Chorsu Glow", "Amir Timur Square Dusk"]],
    ["Samarkand Registan Signal", ["Samarkand Registan Morning", "Gur-e-Amir Lantern"]],
    ["Bukhara Ark Bell", ["Bukhara Ark Glow", "Lyabi-Hauz Postcards"]],
    ["Khiva Minaret Choir", ["Khiva Minaret Morning", "Juma Mosque Song"]],
    ["Fergana Valley Fuse", ["Fergana Valley Dusk", "Margilan Silk Road Glow"]],
    ["Andijan Bazaar Radio", ["Andijan Bazaar Morning", "Babur Park Postcards"]],
    ["Namangan Flower Lantern", ["Namangan Flower Dusk", "Aksu River Glow"]],
    ["Termez Fortress Static", ["Termez Fortress Morning", "Amu Darya Song"]],
    ["Shahrisabz Ak Saray Echo", ["Shahrisabz Ak Saray Glow", "Amir Temur Postcards"]],
    ["Chimgan Mountain Fuse", ["Chimgan Mountain Morning", "Charvak Lake Dusk"]]
  ]],
  // Indonesian rock
  ["ID", [
    ["Jakarta Monas Static", ["Jakarta Monas Glow", "Kota Tua Night Postcards"]],
    ["Bandung Braga Echo", ["Bandung Braga Morning", "Tangkuban Perahu Dusk"]],
    ["Surabaya Hero Signal", ["Surabaya Hero Glow", "Madura Strait Song"]],
    ["Yogyakarta Kraton Bell", ["Yogyakarta Kraton Morning", "Malioboro Lantern"]],
    ["Medan Deli Radio", ["Medan Deli Dusk", "Lake Toba Postcards"]],
    ["Makassar Losari Choir", ["Makassar Losari Glow", "Fort Rotterdam Morning"]],
    ["Denpasar Kuta Fuse", ["Denpasar Kuta Dusk", "Sanur Beach Song"]],
    ["Palembang Ampera Lantern", ["Palembang Ampera Morning", "Musi River Glow"]],
    ["Semarang Lawang Signal", ["Semarang Lawang Dusk", "Kota Lama Postcards"]],
    ["Ubud Rice Terrace Echo", ["Ubud Rice Terrace Morning", "Campuhan Ridge Dusk"]]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// Croatian, Slovenian, Belarusian, Uzbek and Indonesian rock.

// Zagreb tram rock, Adriatic coast grooves and Dalmatian riffs.
const HR_PATTERNS = {
  HR_EM: EXPANSION83_PATTERNS.Dm1,
  HR_AM: EXPANSION83_PATTERNS.JP_AM,
  HR_G: EXPANSION83_PATTERNS.C1,
  HR_D: EXPANSION83_PATTERNS.D1,
  HR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  HR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  HR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  HR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  HR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Ljubljana bridge rock, Alpine grooves and Karst cave riffs.
const SI_PATTERNS = {
  SI_EM: EXPANSION83_PATTERNS.Dm1,
  SI_AM: EXPANSION83_PATTERNS.JP_AM,
  SI_G: EXPANSION83_PATTERNS.C1,
  SI_D: EXPANSION83_PATTERNS.D1,
  SI_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SI_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SI_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  SI_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SI_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Minsk metro rock, forest grooves and old castle riffs.
const BY_PATTERNS = {
  BY_EM: EXPANSION83_PATTERNS.Dm1,
  BY_AM: EXPANSION83_PATTERNS.JP_AM,
  BY_G: EXPANSION83_PATTERNS.C1,
  BY_D: EXPANSION83_PATTERNS.D1,
  BY_DM: EXPANSION83_PATTERNS.JP_ALT2,
  BY_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  BY_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  BY_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  BY_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Tashkent bazaar rock, Silk Road grooves and desert riffs.
const UZ_PATTERNS = {
  UZ_EM: EXPANSION83_PATTERNS.Dm1,
  UZ_AM: EXPANSION83_PATTERNS.JP_AM,
  UZ_G: EXPANSION83_PATTERNS.C1,
  UZ_D: EXPANSION83_PATTERNS.D1,
  UZ_DM: EXPANSION83_PATTERNS.JP_ALT2,
  UZ_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  UZ_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  UZ_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  UZ_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Jakarta city rock, island grooves and volcano riffs.
const ID_PATTERNS = {
  ID_EM: EXPANSION83_PATTERNS.Dm1,
  ID_AM: EXPANSION83_PATTERNS.JP_AM,
  ID_G: EXPANSION83_PATTERNS.C1,
  ID_D: EXPANSION83_PATTERNS.D1,
  ID_DM: EXPANSION83_PATTERNS.JP_ALT2,
  ID_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  ID_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  ID_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  ID_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION126_PATTERNS = {
  ...HR_PATTERNS,
  ...SI_PATTERNS,
  ...BY_PATTERNS,
  ...UZ_PATTERNS,
  ...ID_PATTERNS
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

export const EXPANSION126_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION126_PATTERNS[pattern];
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

export const EXPANSION126_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
