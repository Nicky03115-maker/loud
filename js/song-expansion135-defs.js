// Catalog definitions for the 100 songs added in the hundred-and-thirty-fifth
// library expansion (song batch 133). Spread across five lanes:
// Ecuadorian rock (20 songs, 10 bands); Peruvian rock (20 songs, 10 bands);
// Uruguayan rock (20 songs, 10 bands); Costa Rican rock (20 songs, 10 bands);
// and Puerto Rican rock (20 songs, 10 bands). All 50 acts are new to the library.
// Every act and song title was checked against the full library before it was
// added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Ecuadorian rock
  ["EC", [
    ["Sal y Mileto", ["Débora", "Teknocrata 6"]],
    ["Mamá Vudú", ["Espuma Negra", "Corte 5"]],
    ["Cruks en Karnak", ["Tu culpa", "Haciéndose aire"]],
    ["TercerMundo", ["Tarjetitas", "Si te fijaras"]],
    ["Contravía", ["Tapando el sol con un dedo", "No sirvió de nada"]],
    ["Umbral", ["¿A dónde vas?", "El plato social"]],
    ["Cacería de Lagartos", ["Himno de la Cacería", "Cero Represión"]],
    ["Notoken", ["Resiste Juan", "Raza Única"]],
    ["Mortal Decision", ["Alcalde buenos días", "Qué vida"]],
    ["Lolabúm", ["Ventanas", "Que asco de sábado"]],
  ]],
  // Peruvian rock
  ["PE", [
    ["Los Yorks", ["Abrázame", "Vete al infierno"]],
    ["Leusemia", ["Extinción", "Crisis en la gran ciudad"]],
    ["Río", ["Televidente", "Son colegialas"]],
    ["Mar de Copas", ["Mujer Noche", "Fugitivo"]],
    ["Dolores Delirio", ["Aprendizaje", "A cualquier lugar"]],
    ["La Liga del Sueño", ["Aldina", "La peor de las guerras"]],
    ["Cementerio Club", ["Underground", "Barco Viejo"]],
    ["6 Voltios", ["Wirito", "Sonreír"]],
    ["Los Mojarras", ["Sarita Colonia", "Absuelto criminal"]],
    ["Uchpa", ["Pitaqmi Kanki?", "Chachaschay"]],
  ]],
  // Uruguayan rock
  ["UY", [
    ["Buitres Después de la Una", ["No te puedo matar", "Afuera, la lluvia"]],
    ["Los Traidores", ["La lluvia cae sobre Montevideo", "Flores en mi tumba"]],
    ["Los Shakers", ["Rompan todo", "Never, Never"]],
    ["Los Mockers", ["What a Life", "Empty Harem"]],
    ["El Kinto", ["Don Pascual", "Muy lejos te vas"]],
    ["La Tabaré", ["Sigue siendo rocanrol", "Patada en el bajo beat"]],
    ["Alvacast", ["Campos de sangre", "Lago de fuego"]],
    ["Chopper", ["Salgan de mi vida", "Sabiendo que vas a morir"]],
    ["El Peyote Asesino", ["Wanker", "Chupando la cuchara"]],
    ["Cuatro Pesos de Propina", ["Pirata", "Glu glu"]],
  ]],
  // Costa Rican rock
  ["CR", [
    ["Evolución", ["Voy por ella", "Dígalo"]],
    ["Sintagma", ["Estelar", "Visiones"]],
    ["Akasha", ["Cartas Marcadas", "Descriptar"]],
    ["50 al Norte", ["Solo Contigo", "Casi Todo Duele"]],
    ["Endemia", ["Alzo mi voz", "Las ruinas de tu imperio"]],
    ["Caras de Hambre", ["El Traficante", "Brutalidad Policiaca"]],
    ["Percance", ["Sin Pensarlo", "No vuelvas"]],
    ["Mantra", ["Planeta Odio", "Franquicia del Terror"]],
    ["Höwler", ["Panzer 666", "The New World Disorder"]],
    ["Acero", ["Pasa La Raya", "El Rey Del Rock N Roll"]],
  ]],
  // Puerto Rican rock
  ["PR", [
    ["Circo", ["Un Accidente", "Manjar Místico"]],
    ["Polbo", ["Dile a Raquel", "La Televisión"]],
    ["Los Vigilantes", ["Ven Vamos", "Echame La Culpa"]],
    ["Juventud Crasa", ["Amor en el zafacón", "Ataque telepático"]],
    ["Lacteos", ["El Rebaño de Dios", "Jetty"]],
    ["Tropiezo", ["Mi Peor Enemigo Soy Yo", "No Te Enlistes"]],
    ["Dantesco", ["We Don't Fear Your God", "El Día Que Murieron Los Dioses"]],
    ["Sacrilegio", ["Venganza", "Lepanto"]],
    ["Sol D'Menta", ["Inconformes", "La Cachetera"]],
    ["Vivanativa", ["No Quiero Olvidar", "Puro Amor"]],
  ]],
];

// Each lane has fresh acts. Every act has two fresh songs.
// Ecuadorian, Peruvian, Uruguayan, Costa Rican and Puerto Rican rock.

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

export const EXPANSION135_PATTERNS = {
  ...LANE_PATTERNS.EC,
  ...LANE_PATTERNS.PE,
  ...LANE_PATTERNS.UY,
  ...LANE_PATTERNS.CR,
  ...LANE_PATTERNS.PR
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

export const EXPANSION135_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION135_PATTERNS[pattern];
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

export const EXPANSION135_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
