// Catalog definitions for the 100 songs added in the hundred-and-twenty-ninth
// library expansion (song batch 127). Spread across five fresh lanes:
// Macedonian rock (20 songs, 10 bands); Albanian rock (20 songs, 10 bands);
// Bosnian rock (20 songs, 10 bands); Moldovan rock (20 songs, 10 bands);
// and Portuguese rock (20 songs, 10 bands). All 50 bands are new to the
// library. Every band and song title was checked against the full library
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Macedonian rock
  ["MK", [
    ["Funk Shui", ["Meteori", "Veter"]],
    ["Foltin", ["Milica", "Financial Times"]],
    ["21 Vek", ["Kako vo 96ta", "Ulica po ulica"]],
    ["Xaxaxa", ["Radio Motorika", "Ema"]],
    ["Bernays Propaganda", ["Pogrešno zname", "Makedonski son"]],
    ["PMG Kolektiv", ["Skopjanka", "Bernard Panasonik"]],
    ["Sanatorium", ["Senka na smrtta", "Bez razum i svest"]],
    ["Vodolija", ["Izmislen od bajki", "Solza"]],
    ["Vizija", ["Glasno!", "Psihopat"]],
    ["Last Expedition", ["Maršira propasta", "Hey Ho"]]
  ]],
  // Albanian rock
  ["AL", [
    ["Gjurmët", ["Heroi i qytetit pa lum", "Në tren për Prizren"]],
    ["403", ["Boemi", "Qyteti im"]],
    ["Troja", ["People", "Ekzistenca"]],
    ["Elita 5", ["Nuk jam Al Kapone", "Të pres"]],
    ["Blla Blla Blla", ["Hej vasho", "Bleta"]],
    ["Akullthyesit", ["Vetmi e harruar", "Simfonia e Lamtumirës"]],
    ["Thunder Way", ["The Order Executors", "Nothing Else to Try"]],
    ["Asgjë Sikur Dielli", ["Mendoja çdo gjë merr fund pa ty", "Ndodhemi"]],
    ["7me7", ["Eksperimental", "Ajo"]],
    ["Lindja", ["Kënga ime", "Nata"]]
  ]],
  // Bosnian rock
  ["BA", [
    ["Plavi Orkestar", ["Bolje biti pijan nego star", "Suada"]],
    ["Teška Industrija", ["Život je maskenbal", "Nikola Tesla"]],
    ["Letu Štuke", ["Minimalizam", "Mjesto za dvoje"]],
    ["Bombaj Štampa", ["Željo, to je moj tim", "Jogging across Alipašino polje"]],
    ["Erogene Zone", ["Menso", "Hani Hi"]],
    ["Zoster", ["Kuda idu svi ti ljudi", "Treba mi keš"]],
    ["Kongres", ["Djevojka na snijegu", "Zabava"]],
    ["Elvis J. Kurtović & His Meteors", ["Magi's Farm", "Supermen"]],
    ["Sikter", ["Queen of the Disco", "Love Is an Alien"]],
    ["Zona Isključenja", ["Ljubav", "Lijepa moja"]]
  ]],
  // Moldovan rock
  ["MD", [
    ["Gândul Mâței", ["La Ciocana", "Liber Tu"]],
    ["Snails", ["Undeva", "Trenul"]],
    ["Hypnotical", ["Shampoo", "Talking to Myself"]],
    ["Noroc", ["De ce plâng chitarele", "Cântă un artist"]],
    ["Plai", ["Chemarea casei părintești", "Blestem"]],
    ["Condorii Negri", ["Dacii", "Pădurea de pini"]],
    ["Trigon", ["C-dans", "Lume Lume"]],
    ["Esperoza", ["Egohypnotized", "Blame It on Me"]],
    ["Abnormyndeffect", ["Mortul", "River of Blood"]],
    ["Akord", ["Unde-i dragostea", "În ochii mei"]]
  ]],
  // Portuguese rock
  ["PT", [
    ["Trovante", ["Perdidamente", "125 Azul"]],
    ["Rádio Macau", ["O Anzol", "Amanhã é Sempre Longe Demais"]],
    ["Quarteto 1111", ["A Lenda de El-Rei D. Sebastião", "Todo o Mundo e Ninguém"]],
    ["Mão Morta", ["Oub lá", "E se depois"]],
    ["Pop Dell'Arte", ["Sonhos Pop", "Querelle"]],
    ["Peste & Sida", ["Veneno", "Sol da Caparica"]],
    ["Aqui d'el Rock", ["Há Que Violentar o Sistema", "Quero Tudo"]],
    ["Jafumega", ["Latin' América", "Ribeira"]],
    ["Censurados", ["Tu Ó Bófia", "Não Vales Nada"]],
    ["Capitão Fausto", ["Morro na Praia", "Boa Memória"]]
  ]]
];

// Each lane has fresh bands. Every band has two fresh songs.
// Macedonian, Albanian, Bosnian, Moldovan and Portuguese rock.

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

export const EXPANSION129_PATTERNS = {
  ...LANE_PATTERNS.MK,
  ...LANE_PATTERNS.AL,
  ...LANE_PATTERNS.BA,
  ...LANE_PATTERNS.MD,
  ...LANE_PATTERNS.PT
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

export const EXPANSION129_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION129_PATTERNS[pattern];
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

export const EXPANSION129_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
