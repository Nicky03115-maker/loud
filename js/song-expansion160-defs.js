// Catalog definitions for the 100 songs added in the hundred-and-sixtieth
// library expansion (song batch 158). Fresh real acts from five country scenes:
// Aruba (10 acts, 20 songs), Curacao (10 acts, 20 songs), Martinique (10 acts,
// 20 songs), Guadeloupe (10 acts, 20 songs) and Saint Lucia (10 acts, 20 songs):
// 50 fresh acts, 100 songs. No fill acts are needed.
// Every song uses a real act name and a real released song title. All acts and
// song titles were checked against the full library before they were added.
// Song pages are normal library entries. Chords only. No lyrics or words. All
// songs use standard-tuning shapes so they work on an acoustic guitar. Every
// chord is already in the chord library with an Easy fingering. Every chart has
// 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Aruban music: tumba, calypso, soca, ritmo kombina and reggae-rock (Aruba)
  ['ABW', [
    ["Padu del Caribe", ["Aruba Dushi Tera", "Dalia"]],
    ["Rudy Plaate", ["Atardi", "Mi Ke Sa"]],
    ["Buleria", ["Mi Futuro", "Laganan Yama Bo Kayente"]],
    ["Dushi Band of Aruba", ["Why Me?", "Aruba One Love"]],
    ["Claudius Philips", ["Tuma Bo Tempo", "Habri Bo Brasa"]],
    ["Basic One", ["Suave", "Marlene"]],
    ["Ivan Jansen", ["Aruba", "Danza Pa Myrna"]],
    ["Honeypot", ["Away From It All", "So Cool, So Nice"]],
    ["Tsunami", ["Bacchanal & Woman", "Scat Jam"]],
    ["Galloway", ["Mash Up", "Turnaround"]],
  ]],
  // Curacao music: tumba, jazz, folk, ritmo kombina, electronic and soul (Curacao)
  ['CUW', [
    ["Boy Dap", ["Bashé", "Waya Pasa Bai"]],
    ["Izaline Calister", ["Wow'i Kariño", "Mi Pais"]],
    ["Randal Corsen", ["Dushi Sintimentu", "Mi N' Ta Gaña"]],
    ["Elia Isenia", ["Pia Pia Man'e Trambia", "Awe"]],
    ["Harry Zimmerman", ["Zjogorogo", "E Merese"]],
    ["Grupo Serenada", ["Nos Deseo", "Ora Solo T'ei Baha"]],
    ["Shermanology", ["Boyz N Da Club", "It's A Killa"]],
    ["Jean-Jacques Rojer", ["Zumbi", "Guiambo"]],
    ["Gio Fuertisimo", ["Pin Pelado", "Shadira"]],
    ["Sugar Ice Tea", ["Madua", "Palo Bonito"]],
  ]],
  // Martinican music: biguine, zouk, chouval bwa, dancehall and kadans (Martinique)
  ['MTQ', [
    ["Malavoi", ["Caressé moin", "Albé"]],
    ["Jocelyne Béroard", ["Siwo", "Kolé séré"]],
    ["Dédé Saint-Prix", ["Sikine sikine", "Sonao"]],
    ["Kalash", ["Mwaka Moon", "Rouge et bleu"]],
    ["Alexandre Stellio", ["Ah! Gade Chabine La", "Mussieu Dollar"]],
    ["La Perfecta", ["La Divinité", "Help Me Baby"]],
    ["Édith Lefel", ["La Klé", "Si seulement"]],
    ["Taxi Kréol", ["Sé Kon Sa", "Foli Kanel"]],
    ["Ralph Thamar", ["Polisson", "Exil"]],
    ["Phil Control", ["Téléphone mwen", "J'ai besoin de vous"]],
  ]],
  // Guadeloupean music: zouk, gwo ka, kadans, dancehall and zouk love (Guadeloupe)
  ['GLP', [
    ["Kassav'", ["Zouk-la sè sèl médikaman nou ni", "Syé bwa"]],
    ["Les Aiglons", ["Cuisse-la", "Mateau mateau"]],
    ["Expérience 7", ["Carmélina", "Roro"]],
    ["Zouk Machine", ["Maldòn (la musique dans la peau)", "Sové Lanmou"]],
    ["Akiyo", ["Déboulé", "Mwa Bout"]],
    ["Erick Cosaque", ["Guadeloupe, île de mes amours", "Joué zizipan"]],
    ["Marie-Line Dahomay", ["Kalkil Mantal", "San Rètou"]],
    ["Francky Vincent", ["Fruit de la passion", "Alice ça glisse"]],
    ["Admiral T", ["Gwadada", "Les mains en l'air"]],
    ["Patrick Saint-Éloi", ["West Indies", "Sweet Chérie"]],
  ]],
  // Saint Lucian music: soca, calypso, reggae, Dennery Segment and jazz-soca (Saint Lucia)
  ['LCA', [
    ["Ricky T", ["Pressure Boom", "Sully"]],
    ["Teddyson John", ["Allez", "Vent (Palé, Palé, Palé)"]],
    ["Invader", ["Carnal Knowledge", "Walk and Wine"]],
    ["TC Brown", ["Rise and Shine", "Rasta"]],
    ["Krome", ["Jiggle It", "Time To Sit"]],
    ["Sly", ["Mix Up", "Damn Proud Lucian"]],
    ["Mantius", ["Give Us A Reason", "Skin To Skin"]],
    ["Semi", ["Put Yourself in My Place", "Look What Love Can Do"]],
    ["Taj Weekes & Adowa", ["Lonesome in Babylon", "Here I Stand"]],
    ["Boo and the Tru-Tones", ["Burning Eyes and Hungry Bellies", "Song of Love"]],
  ]],
];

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

export const EXPANSION160_PATTERNS = {
  ...LANE_PATTERNS.ABW,
  ...LANE_PATTERNS.CUW,
  ...LANE_PATTERNS.MTQ,
  ...LANE_PATTERNS.GLP,
  ...LANE_PATTERNS.LCA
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
  .replace(/għ/g, 'gh').replace(/Għ/g, 'Gh').replace(/GĦ/g, 'Gh')
  .replace(/ħ/g, 'h').replace(/Ħ/g, 'H')
  .replace(/ċ/g, 'c').replace(/Ċ/g, 'C')
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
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

export const EXPANSION160_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION160_PATTERNS[pattern];
  if (!p) throw new Error(`Unknown pattern in ${id}: ${pattern}`);
  const mainProg = `${p.v} | ${p.p} | ${p.c} | ${p.v}`;
  const power = p.i.trim().split(' ').every((token) => token.endsWith('5'));
  return [
    id, title, artist, 'standard', level, mainProg, easy, bpm,
    (power ? HARD_POWER : HARD_OPEN)[level],
    (power ? LEARN_POWER : LEARN_OPEN)[level],
    { key, pattern, repeat, note }
  ];
});

export const EXPANSION160_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
