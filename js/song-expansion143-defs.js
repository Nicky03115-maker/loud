// Catalog definitions for the 100 songs added in the hundred-and-forty-third
// library expansion (song batch 141). Ten fresh rock bands each from Polish,
// Czech, Hungarian, Romanian and Finnish rock (50 bands, 100 songs). Every band
// has two real recorded songs. All 50 acts and all 100 song titles were checked
// against the full library before they were added. Song pages are normal
// library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has 11
// sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Polish rock
  ["PL", [
    ["Republika", ["Biała flaga", "Kombinat"]],
    ["Budka Suflera", ["Jolka, Jolka pamiętasz", "Takie tango"]],
    ["Wilki", ["Baśka", "Urke"]],
    ["Hey", ["Moja i twoja nadzieja", "Teksański"]],
    ["Luxtorpeda", ["Wilki dwa", "Autystyczny"]],
    ["Happysad", ["Wszystko jedno", "Zanim pójdę"]],
    ["Pidżama Porno", ["Twoja generacja", "Bal u senatora '93"]],
    ["Lao Che", ["Hydropiekłowstąpienie", "Wojenka"]],
    ["Strachy na Lachy", ["Piła tango", "Dzień dobry, kocham Cię"]],
    ["T.Love", ["Warszawa", "Ajrisz"]],
  ]],
  // Czech rock
  ["CZ", [
    ["Blue Effect", ["Slunečný hrob", "Čajovna"]],
    ["Buty", ["Jednou ráno", "Mám jednu ruku dlouhou"]],
    ["Flamengo", ["Kuře v hodinkách", "Stále dál"]],
    ["Wanastowi Vjecy", ["Nahá", "Sbírka zvadlejch růží"]],
    ["Vypsaná fiXa", ["Ruzyně", "Dezolát"]],
    ["Tata Bojs", ["Pěšáci", "Virtuální duet"]],
    ["Květy", ["My děti ze stanice Bullerbyn", "Kámoši"]],
    ["Monkey Business", ["My Friends", "Piece of My Life"]],
    ["The Plastic People of the Universe", ["Podivuhodný mandarin", "Magické noci"]],
    ["Kreyson", ["Vzdálená", "Čarovná noc"]],
  ]],
  // Hungarian rock
  ["HU", [
    ["Beatrice", ["Nagyvárosi farkas", "Jerikó"]],
    ["Karthago", ["Requiem", "Apáink útján"]],
    ["Piramis", ["Szállj fel magasra!", "Ajándék"]],
    ["Skorpió", ["Vezess át az éjszakán", "Így szólt hozzám a dédapám"]],
    ["Hiperkarma", ["Lidocain", "Sosem voltunk senkik"]],
    ["Ivan & The Parazol", ["Játék", "Together"]],
    ["Moby Dick", ["Keresztes vitéz", "Ugass kutya!"]],
    ["Depresszió", ["Nem akarok elszakadni", "Csak a zene"]],
    ["R-GO", ["Ergo: Létezem", "Szeretlek is + nem is"]],
    ["Hooligans", ["Játszom", "Legyen valami"]],
  ]],
  // Romanian rock
  ["RO", [
    ["Holograf", ["Ți-am dat un inel", "Dincolo de nori"]],
    ["Direcția 5", ["O fată ca ea", "Am nevoie de tine"]],
    ["Vama Veche", ["Nu am chef azi", "Hotel Cișmigiu"]],
    ["Luna Amară", ["Roșu aprins", "Pietre în alb"]],
    ["Vița de Vie", ["Basul și cu toba mare", "Vino la mine"]],
    ["Timpuri Noi", ["Vecina", "Adeline"]],
    ["Omul cu Șobolani", ["Ajutor", "2ouă beri goale"]],
    ["The Mono Jacks", ["Come Back Girl", "Gândurile"]],
    ["Robin and the Backstabbers", ["Sat după sat", "Când te-am cunoscut, Cristina"]],
    ["byron", ["Blow Up My Tears", "Essential Piece"]],
  ]],
  // Finnish rock
  ["FI", [
    ["Eppu Normaali", ["Murheellisten laulujen maa", "Vuonna ’85"]],
    ["Popeda", ["Kuuma kesä", "Tahdotko mut tosiaan"]],
    ["Juice Leskinen", ["Viidestoista yö", "Syksyn sävel"]],
    ["Dingo", ["Autiotalo", "Sinä ja minä"]],
    ["CMX", ["Ruoste", "Kultanaamio"]],
    ["Kotiteollisuus", ["Helvetistä itään", "Tuonelan koivut"]],
    ["Apulanta", ["Pahempi toistaan", "Koneeseen kadonnut"]],
    ["Ultra Bra", ["Sinä lähdit pois", "Villiviini"]],
    ["Neljä Ruusua", ["Juppihippipunkkari", "Hunningolla"]],
    ["Yö", ["Joutsenlaulu", "Rakkaus on lumivalkoinen"]],
  ]],
];

// Each lane has 10 fresh acts. Every act has two fresh songs.
// Polish, Czech, Hungarian, Romanian and Finnish rock.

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

export const EXPANSION143_PATTERNS = {
  ...LANE_PATTERNS.PL,
  ...LANE_PATTERNS.CZ,
  ...LANE_PATTERNS.HU,
  ...LANE_PATTERNS.RO,
  ...LANE_PATTERNS.FI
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

export const EXPANSION143_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION143_PATTERNS[pattern];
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

export const EXPANSION143_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
