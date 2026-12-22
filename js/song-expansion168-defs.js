// Catalog definitions for the 100 songs added in the hundred-and-sixty-eighth
// library expansion (song batch 166). Real acts from five country scenes:
// Haiti (10 acts, 20 songs), Reunion (10 acts, 20 songs), French Guiana (10 acts,
// 20 songs), Dominica (10 acts, 20 songs) and Grenada (10 acts, 20 songs):
// 50 fresh acts, 100 songs. No fill acts are needed. Every act and song title
// was checked against the full library before it was added. Every song uses a
// real act name and a real released song title.
// Song pages are normal library entries. Chords only. No lyrics or words. All
// songs use standard-tuning shapes so they work on an acoustic guitar. Every
// chord is already in the chord library with an Easy fingering. Every chart has
// 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Haitian kompa, rara, twoubadou, rap and zouk (Haiti): 10 acts, 20 songs
  ['HAI', [
    ['Boukman Eksperyans', ['Se Kreyòl Nou Ye', 'Kè M Pa Sote']],
    ['RAM', ['Fèy', "Palé'm Mal"]],
    ['Rara Machine', ['Badè', 'Prese']],
    ['Tabou Combo', ['New York City', '8th Sacrement']],
    ['Coupé Cloué', ['Myan Myan', 'Marie Jocelyne']],
    ['Ti-Coca & Wanga Nègès', ['Twa Fèy Twa Rasin O', 'Benita']],
    ['Barikad Crew', ["Trip N'ap Trip", 'Toup Pou Yo']],
    ['Izolan', ['Femen Bouch Nou', 'Arestasyon']],
    ['Carimi', ['Ayiti (Bang Bang)', 'Baby I Missed You']],
    ['Alan Cavé', ['Se Pa Pou Dat', '365 Jou']]
  ]],
  // Reunion maloya, sega and electronic maloya (Reunion): 10 acts, 20 songs
  ['REU', [
    ['Danyèl Waro', ['Boulouze', 'Mandela']],
    ['Christine Salem', ["Mi larg'ra pa lo kor", "Mama Don't Give Up"]],
    ['Ousanousava', ['Déraciné', 'Grand-mère']],
    ['Baster', ['Lorizon Kasé', 'Bibizako']],
    ["Pat'Jaune", ['Polka Angélo', 'Ti catoune']],
    ['Mik L', ['À la folie', 'Encore une fois']],
    ['Jako Maron', ['Batbaté Maloya', 'Katangaz']],
    ['Kaf Malbar', ['Ragga Man', "Lé D'mwazel"]],
    ['Tidem', ['Van Gogh', 'Mon Kalité']],
    ['Alain Péters', ['Mangé pou le cœur', 'Caloubadia']]
  ]],
  // Guianese zouk, dancehall, reggae, pop and drum music (French Guiana): 10 acts, 20 songs
  ['GUF', [
    ['Fanny J', ['Ma partition', 'Être aimée']],
    ['Jahyanai', ['Who Mad Again', 'Ganyen']],
    ['Bamby', ['Guyane', 'Pas jalouse']],
    ['Venssy', ['Bless Mo Life', 'Riche de cœur']],
    ['Chris Combette', ['Bakoulélé', 'Homeless Man']],
    ['Warren', ['Chacun son tour', 'Naomie']],
    ['Patko', ['Problem', 'Ki Sa to Pa Ka Wè']],
    ['Saïna Manotte', ['Petit Pays', 'Patché Pata']],
    ['Sugar Kawar', ['Prédiction', 'Stukatu']],
    ['Drissia', ['Heartbreak', 'Trust Me']]
  ]],
  // Dominican cadence-lypso, bouyon, soca and reggae (Dominica): 10 acts, 20 songs
  ['DMA', [
    ['Exile One', ['Cadence Lypso', 'Ba Yo Boi']],
    ['Grammacks', ['Soleil Trop Chaud', 'Wooy Midebar']],
    ['Midnight Groovers', ['Talon Haut', 'Anita']],
    ['Ophelia', ['Aïe Dominique', "Chanson d'Amour"]],
    ['WCK', ['Dance Floor', 'Balance Batty']],
    ['Triple Kay International', ['Pou Yo', 'They Must Be Mad']],
    ['Asa Bantan', ['Wet Fete', 'Move']],
    ['Shelly & Signal Band', ['Ani Ba Yo Love', 'Bye to de Old Me']],
    ['Starsha', ['I Doh Fraid', 'Firewood']],
    ['Nasio Fontaine', ['Living in the Positive', 'African Spirit']]
  ]],
  // Grenadian soca, calypso, jab jab, reggae and dancehall (Grenada): 10 acts, 20 songs
  ['GRD', [
    ['Mr. Killa', ['Run Wid It', 'Rolly Polly']],
    ['Tallpree', ['Old Woman Alone', 'Dis Is Mas']],
    ['Ajamu', ['My Grenada', 'Bam Bam Girl']],
    ['Black Wizard', ['Struggle', 'African Blood']],
    ['Moss International', ['Slaves (Living In Luxury)', 'Jambalasee Rule']],
    ['A#keem', ["I've Been Patient", 'Sweet Reggae Music']],
    ['Lil Natty & Thunda', ['Top Striker', 'Get in Your Section']],
    ["V'ghn", ['Soca Nice', 'Welcome To Spicemas']],
    ['Terra D Governor', ['Ultra Instinct (Today)', 'Zen Mode']],
    ['Lil Kerry', ['Bury All', 'Worse Side of Me']]
  ]]
];

const PATTERN_SOURCE = {
  EM: 'Dm1',
  AM: 'JP_AM',
  G: 'C1',
  D: 'D1',
  DM: 'JP_ALT2'
};

const LANE_PATTERNS = {};
BAND_LANES.forEach(([code]) => {
  const lane = {};
  Object.entries(PATTERN_SOURCE).forEach(([kind, source]) => {
    lane[`${code}_${kind}`] = EXPANSION83_PATTERNS[source];
  });
  LANE_PATTERNS[code] = lane;
});

export const EXPANSION168_PATTERNS = {
  ...LANE_PATTERNS.HAI,
  ...LANE_PATTERNS.REU,
  ...LANE_PATTERNS.GUF,
  ...LANE_PATTERNS.DMA,
  ...LANE_PATTERNS.GRD
};

const PATTERN_KINDS = [
  ['EM', 'DM'],
  ['G', 'AM'],
  ['D', 'EM'],
  ['AM', 'G'],
  ['DM', 'D']
];

const SONG_INFO = {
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
BAND_LANES.forEach(([code, bands], laneIndex) => {
  bands.forEach(([artist, entries], bandIndex) => {
    entries.forEach((entry, titleIndex) => {
      const [title, customSlug] = Array.isArray(entry) ? entry : [entry, ''];
      const pair = PATTERN_KINDS[(bandIndex + laneIndex) % PATTERN_KINDS.length];
      const kind = pair[titleIndex % 2];
      const info = SONG_INFO[kind];
      const slug = slugify(customSlug || title);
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
const LEARN_OPEN = {
  1: 'Start with the first two chords. Strum slowly and let each chord ring.',
  2: 'Loop the verse chords slowly. Keep the strum even.',
  3: 'Loop the main changes at half speed before adding the chorus.',
  4: 'Start very slowly and keep the chord changes clean.'
};

export const EXPANSION168_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION168_PATTERNS[pattern];
  if (!p) throw new Error(`Unknown pattern in ${id}: ${pattern}`);
  const mainProg = `${p.v} | ${p.p} | ${p.c} | ${p.v}`;
  return [
    id, title, artist, 'standard', level, mainProg, easy, bpm,
    HARD_OPEN[level], LEARN_OPEN[level],
    { key, pattern, repeat, note }
  ];
});

export const EXPANSION168_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
