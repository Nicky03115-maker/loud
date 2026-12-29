// Catalog definitions for the 100 songs added in the hundred-and-fifty-eighth
// library expansion (song batch 156). Fresh real acts from five country scenes:
// Mali (10 acts, 20 songs), Cape Verde (10 acts, 20 songs), Mauritius (10 acts,
// 20 songs), Seychelles (10 acts, 20 songs) and Burundi (10 acts, 20 songs):
// 50 fresh acts, 100 songs. No fill acts are needed.
// Every song uses a real act name and a real released song title. All acts and
// song titles were checked against the full library before they were added.
// Song pages are normal library entries. Chords only. No lyrics or words. All
// songs use standard-tuning shapes so they work on an acoustic guitar. Every
// chord is already in the chord library with an Easy fingering. Every chart has
// 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Malian music: desert blues, Wassoulou, Manding orchestra, griot guitar and hip-hop (Mali)
  ['ML', [
    ["Boubacar Traoré", ["Adieu Pierrette", "Secheresse"]],
    ["Lobi Traoré", ["Moko ti y lamban don", "Djougouya magni"]],
    ["Rail Band", ["Marabayasa", "Moko Jolo"]],
    ["Super Djata Band", ["Kanou", "Soundiata"]],
    ["Djelimady Tounkara", ["Mande Djeliou", "Gnima Diala"]],
    ["Sidiki Diabaté", ["Fais moi confiance", "Dieu merci"]],
    ["Sali Sidibé", ["Gnouman Ke La", "Diaby"]],
    ["Terakaft", ["Akh Issudar", "Tenere Wer Tat Zinchegh"]],
    ["Ramata Diakité", ["Saba", "Sonte Saramala"]],
    ["Tata Pound", ["Badala", "Monsieur le maire"]],
  ]],
  // Cape Verdean music: morna, coladeira, funaná, batuque, jazz and afropop (Cape Verde)
  ['CV', [
    ["Simentera", ["Codjeta", "Nha Nobo"]],
    ["Lucibela", ["Chica di Nha Maninha", "Mi E Dode Na Bô Cabo Verde"]],
    ["Celina Pereira", ["Força de Crétcheu", "Nha Confissão"]],
    ["Dino D'Santiago", ["Mundu Nôbu", "Nova Lisboa"]],
    ["Djodje", ["Proibido", "Mon Pa Altura"]],
    ["NENNY", ["Bússola", "Sushi"]],
    ["Hélio Batalha", ["Kulpa d'Kes MC's", "Minina d'Sombentu"]],
    ["Tradison di Terra", ["Nós Bandera", "Mora na fora"]],
    ["João Cirilo", ["Pó d'Terra", "Sacramento"]],
    ["Carmen Souza", ["Verdade", "Confiança"]],
  ]],
  // Mauritian music: sega, seggae, Bhojpuri folk, rock, rap and pop (Mauritius)
  ['MU', [
    ["Claudio Veeraragoo", ["Ambalaba", "Bhai aboo"]],
    ["Otentik Groove", ["Zizman", "Lévé"]],
    ["The Prophecy", ["Mecanik Mo Leker", "Kriye For"]],
    ["Les Vautours", ["Esclave", "Parol mo ancètre"]],
    ["Bhojpuri Boys", ["Baigun Bagee", "Naiya Sirey"]],
    ["La Tribu Sagapataal", ["Ventyer", "Intro Loving Father (Alap)"]],
    ["Crossbreed Supersoul", ["Be Mine", "This Song of Ours"]],
    ["Dagger Kkila", ["Vitaminn M", "Jahgann"]],
    ["666 ARMADA", ["Polico Crapo", "Tonkeny"]],
    ["AnneGa", ["Remember Me", "Sweet While"]],
  ]],
  // Seychellois music: sega, moutya, Creole folk, reggae and ballad (Seychelles)
  ['SC', [
    ["Dezil'", ["San ou (La Rivière)", "Laisse tomber les filles (qui se maquillent)"]],
    ["Patrick Victor", ["Zwe Sa Lanmizik", "Mon Pe Esper Ou"]],
    ["Jean-Marc Volcy", ["Bake Yaya", "Bourzwa Ayoyo"]],
    ["David Philoé", ["Séga L'amitié", "Love From Seychelles"]],
    ["Sonny Morgan", ["Séga Nights", "Tropical Girls"]],
    ["Jany De Letourdie", ["Ding Ding Kololo", "Leokry"]],
    ["Joseph Louise", ["Tant Emma", "Ti Kreol Leo"]],
    ["Antoinette Dodin", ["Sipor", "Ma Vie"]],
    ["Philip Toussaint", ["Sa Sega Pou Ou", "Mon Sel Sipor"]],
    ["Joe Samy", ["La Sezon Kreol", "Seychelles Blue"]],
  ]],
  // Burundian music: afropop, rumba, soul, reggae, gospel and traditional drumming (Burundi)
  ['BI', [
    ["Sat-B", ["Feel Love", "Humu Tuu"]],
    ["Natacha", ["Ufise Gute?", "Duga"]],
    ["Big Fizzo", ["Urambabaza", "Goût Yanje"]],
    ["Miss Erica", ["In My Heart", "Sinovako"]],
    ["Kebby Boy", ["Sina Lawama", "Dunkelele"]],
    ["J.P. Bimeni & The Black Belts", ["Honesty Is A Luxury", "Moonset"]],
    ["Lion Story", ["Wayo Wayo", "Rastaman Azoza"]],
    ["Amabano", ["Amsterdam Ticket", "Nter'amajane"]],
    ["The Drummers of Burundi", ["Akazehe", "Pastorale"]],
    ["Jeanjos Parfait", ["Urakoze Mana", "Uwera"]],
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

export const EXPANSION158_PATTERNS = {
  ...LANE_PATTERNS.ML,
  ...LANE_PATTERNS.CV,
  ...LANE_PATTERNS.MU,
  ...LANE_PATTERNS.SC,
  ...LANE_PATTERNS.BI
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

export const EXPANSION158_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION158_PATTERNS[pattern];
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

export const EXPANSION158_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
