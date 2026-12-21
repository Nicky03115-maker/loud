// Catalog definitions for the 100 songs added in the hundred-and-fifty-second
// library expansion (song batch 150). Fresh real acts from Portuguese-language
// music (10 acts, 20 songs), Spanish-language music (10 acts, 20 songs),
// Italian-language music (10 acts, 20 songs), French-language music
// (10 acts, 20 songs) and German-language music (10 acts, 20 songs):
// 50 fresh acts, 100 songs.
// Every song uses real act names and real recorded original titles. All acts
// and song titles were checked against the full library before they were
// added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Portuguese-language music
  ["PT", [
    ["Novos Baianos", ["Acabou Chorare", "Mistério do Planeta"]],
    ["Secos & Molhados", ["Sangue Latino", "O Vira"]],
    ["Raul Seixas", ["Metamorfose Ambulante", "Sociedade Alternativa"]],
    ["Chico Buarque", ["Construção", "A Banda"]],
    ["Caetano Veloso", ["Alegria, Alegria", "Sozinho"]],
    ["Gilberto Gil", ["Aquele Abraço", "Palco"]],
    ["Gal Costa", ["Vaca Profana", "Divino Maravilhoso"]],
    ["Maria Bethânia", ["Vapor Barato", "Olhos nos Olhos"]],
    ["Rita Lee", ["Baila Comigo", "Mania de Você"]],
    ["Rui Veloso", ["Chico Fininho", "A Paixão"]],
  ]],
  // Spanish-language music
  ["ES", [
    ["Mecano", ["Hijo de la Luna", "Me cuesta tanto olvidarte"]],
    ["Radio Futura", ["La estatua del jardín botánico", "Enamorado de la moda juvenil"]],
    ["Alaska y Dinarama", ["A quién le importa", "Ni tú ni nadie"]],
    ["Nacha Pop", ["La chica de ayer", "Lucha de gigantes"]],
    ["Los Secretos", ["Buena chica", "Por el bulevar de los sueños rotos"]],
    ["Jarabe de Palo", ["La flaca", "Depende"]],
    ["Estopa", ["Como Camarón", "Vino Tinto"]],
    ["El Canto del Loco", ["Zapatillas", "Volver a disfrutar"]],
    ["La Oreja de Van Gogh", ["Rosas", "La playa"]],
    ["Amaral", ["Sin ti no soy nada", "El universo sobre mí"]],
  ]],
  // Italian-language music
  ["IT", [
    ["Luciano Ligabue", ["Ho messo via", "Una vita da mediano"]],
    ["Lucio Battisti", ["Acqua azzurra, acqua chiara", "Emozioni"]],
    ["Francesco De Gregori", ["La donna cannone", "Rimmel"]],
    ["Fabrizio De André", ["Bocca di rosa", "Volta la carta"]],
    ["Adriano Celentano", ["Il ragazzo della via Gluck", "24.000 baci"]],
    ["Gianna Nannini", ["Bello e impossibile", "I maschi"]],
    ["Eros Ramazzotti", ["Terra promessa", "Adesso tu"]],
    ["Laura Pausini", ["La solitudine", "Strani amori"]],
    ["883", ["Gli anni", "Hanno ucciso l'Uomo Ragno"]],
    ["Pooh", ["Piccola Katy", "Uomini soli"]],
  ]],
  // French-language music
  ["FR", [
    ["Serge Gainsbourg", ["Bonnie and Clyde", "Initials B.B."]],
    ["Jacques Brel", ["Le plat pays", "Ne me quitte pas"]],
    ["Charles Aznavour", ["La Bohème", "Emmenez-moi"]],
    ["Édith Piaf", ["La vie en rose", "Non, je ne regrette rien"]],
    ["Barbara", ["L'Aigle noir", "Dis, quand reviendras-tu ?"]],
    ["Georges Brassens", ["Le gorille", "Les copains d'abord"]],
    ["Jean-Jacques Goldman", ["Envole-moi", "Je te donne"]],
    ["Alain Souchon", ["La ballade de Jim", "Foule sentimentale"]],
    ["Stromae", ["Alors on danse", "Formidable"]],
    ["Angèle", ["Bruxelles je t'aime", "Balance ton quoi"]],
  ]],
  // German-language music
  ["DE", [
    ["Kraftwerk", ["Autobahn", "Das Model"]],
    ["Ton Steine Scherben", ["Macht kaputt was euch kaputt macht", "Rauch-Haus-Song"]],
    ["Juli", ["Perfekte Welle", "Geile Zeit"]],
    ["Herbert Grönemeyer", ["Bochum", "Männer"]],
    ["Udo Lindenberg", ["Sonderzug nach Pankow", "Cello"]],
    ["Sportfreunde Stiller", ["54, '74, '90, 2006", "Ein Kompliment"]],
    ["Wir Sind Helden", ["Denkmal", "Nur ein Wort"]],
    ["Silbermond", ["Symphonie", "Das Beste"]],
    ["Die Fantastischen Vier", ["Die Da!?!", "MfG"]],
    ["Peter Schilling", ["Major Tom (völlig losgelöst)", "Terra Titanic"]],
  ]],
];

// Each lane has fresh acts. Each act has two or more fresh real songs.
// Portuguese, Spanish, Italian, French and German acts.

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

export const EXPANSION152_PATTERNS = {
  ...LANE_PATTERNS.PT,
  ...LANE_PATTERNS.ES,
  ...LANE_PATTERNS.IT,
  ...LANE_PATTERNS.FR,
  ...LANE_PATTERNS.DE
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

export const EXPANSION152_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION152_PATTERNS[pattern];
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

export const EXPANSION152_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
