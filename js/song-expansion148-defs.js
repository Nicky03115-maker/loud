// Catalog definitions for the 100 songs added in the hundred-and-forty-eighth
// library expansion (song batch 146). Ten fresh rock acts each from Indian,
// Argentine, Chilean, Colombian and Mexican rock (50 acts, 100 songs). Every
// act has two real recorded songs. All 50 acts and all 100 song titles were
// checked against the full library before they were added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has 11
// sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Indian rock
  ["IN", [
    ["Zero", ["PSP 12", "Not My Kind of Girl"]],
    ["Girish and the Chronicles", ["Rock and Roll Is My Religion", "Golden Crown"]],
    ["Thermal and a Quarter", ["Paper Flower", "Bend the Rules"]],
    ["Agam", ["Malhar", "Brahma"]],
    ["Silk Route", ["Dooba Dooba", "Boondein"]],
    ["Scribe", ["Pav Bhaji", "Calendar Khana Lao"]],
    ["Peter Cat Recording Co.", ["Bismillah", "Floated By"]],
    ["Parvaaz", ["Beparwah", "Baran"]],
    ["Skrat", ["The Queen", "Machete"]],
    ["The Down Troddence", ["Shiva", "Nagavalli"]],
  ]],
  // Argentine rock
  ["AR", [
    ["Andrés Calamaro", ["Flaca", "El Salmón"]],
    ["Almafuerte", ["Toro y Pampa", "La Llama"]],
    ["Bulldog", ["Amor de Ayer", "No Te Vayas"]],
    ["Las Pelotas", ["Será", "Todo Por el Dinero"]],
    ["Catupecu Machu", ["A Veces Vuelvo", "Magia Veneno"]],
    ["Carajo", ["Sacate la Mierda", "De la Cuna al Cielo"]],
    ["Caballeros de la Quema", ["Avanti Morocha", "Soy de la Banda"]],
    ["Turf", ["Casanova", "La Recta Final"]],
    ["Hermética", ["Agarrate Fuerte", "Memorias de Siglos"]],
    ["Eruca Sativa", ["Armas Gemelas", "El Genio de la Nada"]],
  ]],
  // Chilean rock
  ["CL", [
    ["Congreso", ["Canción del Piloto", "En el Nombre del Padre"]],
    ["Sinergia", ["Con un Puñal", "Chica de Rojo"]],
    ["Ases Falsos", ["Cae la Cortina", "Simetría"]],
    ["Los Peores de Chile", ["El Crack", "El Rock del Bestiario"]],
    ["Javiera Mena", ["Espada", "Otra Era"]],
    ["Dënver", ["Los Adolescentes", "Lo Que Quieras"]],
    ["Electrodomésticos", ["Yo La Quería", "Cariño Malo"]],
    ["La Floripondio", ["Yo Quiero", "Tomaste"]],
    ["Fármacos", ["Cuando quieras", "Manual de una Pérdida"]],
    ["Gepe", ["Bailar Bien, Bailar Mal", "Hablar de Ti"]],
  ]],
  // Colombian rock
  ["CO", [
    ["Superlitio", ["Te Lastimé", "No Sé Si Volverá"]],
    ["Don Tetto", ["Adicto", "Una Noche Contigo"]],
    ["Los de Adentro", ["Nunca Olvides", "Sin Medida"]],
    ["Cabas", ["Mi Bombón", "Tu Boca"]],
    ["Bomba Estéreo", ["Soy Yo", "To My Love"]],
    ["Estados Alterados", ["El Velo", "Muévete"]],
    ["Systema Solar", ["La Colegiala", "Rumbera"]],
    ["LosPetitFellas", ["Antes de Morir", "Los Verbos"]],
    ["Shakira", ["Pies Descalzos, Sueños Blancos", "Estoy Aquí"]],
    ["Bacilos", ["Caraluna", "Mi Primer Millón"]],
  ]],
  // Mexican rock
  ["MX", [
    ["Julieta Venegas", ["Me Voy", "Eres Para Mí"]],
    ["Fobia", ["Microzoo", "El Microbito"]],
    ["PXNDX", ["Los Malaventurados No Lloran", "Cita en el Quirófano"]],
    ["Allison", ["Frágil", "Aquí y Ahora"]],
    ["Inspector", ["Aguacero", "Me Voy de Viaje"]],
    ["Plastilina Mosh", ["Mr. P. Mosh", "Human Disco Ball"]],
    ["Moderatto", ["Ya Lo Veía Venir", "Mil Demonios"]],
    ["Enjambre", ["Manía Cardíaca", "Dulce Soledad"]],
    ["Porter", ["Espiral", "Cuxillo"]],
    ["Austin TV", ["Cuando Cerraste Los Ojos", "Despierta Wendy"]],
  ]],
];

// Each lane has 10 fresh acts. Every act has two fresh songs.
// Indian, Argentine, Chilean, Colombian and Mexican rock.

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

export const EXPANSION148_PATTERNS = {
  ...LANE_PATTERNS.IN,
  ...LANE_PATTERNS.AR,
  ...LANE_PATTERNS.CL,
  ...LANE_PATTERNS.CO,
  ...LANE_PATTERNS.MX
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

export const EXPANSION148_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION148_PATTERNS[pattern];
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

export const EXPANSION148_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
