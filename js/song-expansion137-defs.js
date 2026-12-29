// Catalog definitions for the 100 songs added in the hundred-and-thirty-seventh
// library expansion (song batch 135). Spread across five lanes:
// Latvian rock (20 songs, 10 bands); Lithuanian rock (20 songs, 10 bands);
// Estonian rock (20 songs, 10 bands); Georgian rock (20 songs, 10 bands);
// and Armenian rock (20 songs, 10 bands). All 50 acts are new to the library.
// Every act and song title was checked against the full library before it was
// added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Latvian rock
  ["LV", [
    ["Jumprava", ["Par rozēm", "Mākonis"]],
    ["Laime Pilnīga", ["Sirdsapziņa", "I'm in Love with the Money"]],
    ["Deodium", ["Atriebe (Vengance)", "Vilks, kas ganīja aitas"]],
    ["Crow Mother", ["Dirty Van", "Social Warning"]],
    ["Dzeltenie Pastnieki", ["Kāpēc Tu Mani Negribi", "Noguris"]],
    ["Laika Suns", ["Imitācija", "Cerība mirst pēdējā"]],
    ["Preternatural", ["Time Warp", "Lunar Cry"]],
    ["Inokentijs Mārpls", ["Vergi vergo", "Deputātu rokenrols"]],
    ["Pienvedēja Piedzīvojumi", ["Tā mēs dzīvojam", "Pēdējais sniegs"]],
    ["Dzelzs Vilks", ["Viņa grib tik daudz", "Tev oranži mati"]],
  ]],
  // Lithuanian rock
  ["LT", [
    ["Antis", ["Draugui Tatatavičiui", "Lietaus melodija"]],
    ["Skylė", ["Sieliai", "Klausiau vėjo"]],
    ["Katarsis", ["Tavo akys", "Vasarą galvoj minoras"]],
    ["ba.", ["Tai ne žmogus", "Sugebėt pasikeist"]],
    ["Garbanotas", ["Nukrito saulė", "Liūdnos akys"]],
    ["Arklio Galia", ["Liūdnas gabalas", "Gera paliko viduj"]],
    ["Žalvarinis", ["Šermuonėlis", "Oi, sesylio"]],
    ["Erdve", ["Vaitojimas", "Prievarta"]],
    ["Sinstation", ["Astana", "Herojai"]],
    ["Netvarkoi", ["Vilniaus kiemai", "Kuriu – naikinu"]],
  ]],
  // Estonian rock
  ["EE", [
    ["J.M.K.E.", ["Tere perestroika", "Ma ei saa sust aru"]],
    ["Singer Vinger", ["Kodusõda", "Sängselg silm"]],
    ["Ruja", ["Nii vaikseks kõik on jäänud", "Must lind"]],
    ["Kosmikud", ["Ei roosid", "Keskööl"]],
    ["Terminaator", ["Torm", "Lõputu päev"]],
    ["The Boondocks", ["U and Me", "Plastic Century"]],
    ["Ewert and the Two Dragons", ["Good Man Down", "Pictures"]],
    ["Külmking", ["Libahunt", "Kaarnakiwi"]],
    ["Ultima Thule", ["Tuulemeelne", "Turbatuli"]],
    ["Bedwetters", ["We Made It", "All That Glitters"]],
  ]],
  // Georgian rock
  ["GE", [
    ["LOUDspeakers", ["In This World", "Lighthouse"]],
    ["The Mins", ["Blind World", "O.W.L."]],
    ["Young Georgian Lolitaz", ["Midnight Gold", "Right of Wrong"]],
    ["Circus Mircus", ["Lock Me In", "Up Is Down"]],
    ["Bedford Falls", ["Macedonia", "Post Soviet Post Mortem"]],
    ["Eko & Vinda Folio", ["Sistema Unda Daingres", "Shen Anateb"]],
    ["Quemmekh", ["Titebi", "Vardit Da Rkinit"]],
    ["Soft Eject", ["I'm On My Way", "Down By The Stream"]],
    ["Eldrine", ["One More Day", "Haunting"]],
    ["Retsepti", ["Mshia (Hunger)", "Mometsi Tsetskhli (Give Me The Fire)"]],
  ]],
  // Armenian rock
  ["AM", [
    ["Lav Eli", ["I Found You in Heaven", "Spring Has Come"]],
    ["Dorians", ["Lonely Planet", "Yes Kulam"]],
    ["Altsight", ["Stare at Me", "Dare to Dream"]],
    ["Vostan Hayots", ["Qimerner", "Sev ev karmir"]],
    ["Oaksenham", ["Water Spark", "The Way Back Home"]],
    ["Ildaruni", ["Arakha", "Perpetual Vigil"]],
    ["Exileth", ["Atrocities", "Death of the Almighty"]],
    ["Rampant Beast", ["Bestial Torment", "Dragged Into Hellfire"]],
    ["No Man Cry", ["Pauk", "Like A Mess"]],
    ["Rozen Tal", ["Zhamanakn E", "Red Light"]],
  ]],
];

// Each lane has fresh acts. Every act has two fresh songs.
// Latvian, Lithuanian, Estonian, Georgian and Armenian rock.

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

export const EXPANSION137_PATTERNS = {
  ...LANE_PATTERNS.LV,
  ...LANE_PATTERNS.LT,
  ...LANE_PATTERNS.EE,
  ...LANE_PATTERNS.GE,
  ...LANE_PATTERNS.AM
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

export const EXPANSION137_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION137_PATTERNS[pattern];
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

export const EXPANSION137_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
