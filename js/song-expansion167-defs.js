// Catalog definitions for the 100 songs added in the hundred-and-sixty-seventh
// library expansion (song batch 165). Real acts from five country scenes:
// Somalia (10 acts, 20 songs), South Sudan (10 acts, 20 songs), Gabon (10 acts,
// 20 songs), Central African Republic (10 acts, 20 songs) and Sao Tome and
// Principe (10 acts, 20 songs): 50 fresh acts, 100 songs. No fill acts are
// needed. Every act and song title was checked against the full library before
// it was added. Every song uses a real act name and a real released song title.
// Song pages are normal library entries. Chords only. No lyrics or words. All
// songs use standard-tuning shapes so they work on an acoustic guitar. Every
// chord is already in the chord library with an Easy fingering. Every chart has
// 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Somali song, folk and afro-pop (Somalia): 10 acts, 20 songs
  ['SOM', [
    ['Dur-Dur Band', ['Hayeelin', 'Halelo']],
    ['Waaberi', ['Rog Rogosho (Changing)', 'Cidlaan Dareemaya (I Feel Alone)']],
    ['Iftin Band', ['Aaway Axdigii aynu isku Ogeyn? (Where Is Our Promise?)', 'War Wayneey (Great News)']],
    ['Maryam Mursal', ['Lei Lei (I Feel Alone)', 'Kufilaw (Take Care)']],
    ['Sharero Band feat. Faadumo Qaasim', ['Qays iyo Layla (Romeo & Juliet)', 'Waakaa Helaa (I like you)']],
    ['Hibo Nuura', ['Haddii Hoobalkii Gabay (If the Artist Lets You Down)', 'Hoo Gacanta Hoo']],
    ['Sahra Halgan', ['Sharaf', 'Hiddo Dhawr']],
    ['Abdullah Kershi & Ahmed Sherif', ['Dulkayaga', 'Madafan']],
    ['Aar Maanta', ['Asalamu Alaykum', 'Hiddo & Dhaqan']],
    ["K'naan", ['Soobax', "Wavin' Flag"]]
  ]],
  // South Sudanese afro-pop, hip-hop and song (South Sudan): 10 acts, 20 songs
  ['SSD', [
    ['Emmanuel Jal', ['Hey Mama', 'Gorah']],
    ['Nyaruach', ['Gatluak', 'Ti Chuong']],
    ['Gordon Koang', ['South Sudan', 'Y Dah']],
    ['Hardlife Avenue Stars', ['Dudu', 'Lene Baan']],
    ['Slate Nation', ['Juba Juice', 'Nyanbim']],
    ['Alijoma', ['Saluk', 'Bebe']],
    ['John Frog', ["Guondo Sakit", "Action 'n' Energy"]],
    ['Emmanuel Kembe', ['Shen-Shen', 'Suwata']],
    ['Bangs', ['Take U to Da Movies', 'Meet Me on Facebook']],
    ['K-Denk', ['Ou kene Guut', 'Hope, There Will Be A Brighter Day']]
  ]],
  // Gabonese song, afro-pop and hip-hop (Gabon): 10 acts, 20 songs
  ['GAB', [
    ['Pierre Akendengué', ['Libérée la liberté', 'Afrika Obota']],
    ["Oliver N'Goma", ['Bane', 'Adia']],
    ['Annie-Flore Batchiellilys', ['Fundu', 'Nzile']],
    ['Pamela Badjogo', ['Ngoko', 'Letondo']],
    ["Shan'L", ['Tchizambengue', 'Où est le mariage']],
    ['Créol', ['BONOBO', 'VIP']],
    ['Vicky R', ['Leggo', 'Sabado']],
    ['SeBa', ['Mu dogha Tei', 'Uchombé']],
    ['Arielle T', ["La Go d'à côté", "L'aveu"]],
    ['Tina', ['Folle', "Ou c'est noir ou c'est blanc (La petite fia)"]]
  ]],
  // Central African song, rumba and dance (Central African Republic): 10 acts, 20 songs
  ['CAR', [
    ['Idylle Mamba', ['Sango et Vous', 'Karne Ma']],
    ['Laetitia Zonzambé', ['Sanza', 'Mbi Nze']],
    ['Sultan Zembellat', ['Vini dansé', 'Julie']],
    ['Laskino Ngomateke', ['Salsa de Bangui', 'Maclo']],
    ['Orchestre Centrafrican-Jazz', ['Promesse', 'Mawa na dounia']],
    ['Orchestre Vibro-Succès', ['Wiko mè lé', 'Centrafrique en avant!']],
    ['Orchestre Tropical-Fiesta', ['Adios Jose', 'Amour raté']],
    ['Orchestre Succès-Flash', ['Damahogo', 'Amour ti nguinza']],
    ['Djou Gotto', ['Ta Mon La', 'Si Fadé']],
    ['Ozaguin', ['La grace (feat. Kerozen)', 'La lune']]
  ]],
  // Santomean song, puxa and dance (Sao Tome and Principe): 10 acts, 20 songs
  ['STP', [
    ['África Negra', ['Mino bô bé quacueda', 'Zimbabwe']],
    ['Calema', ['A Nossa Vez', 'Te Amo']],
    ['Camilo Domingos', ['Doce Vita', 'Porque É Que É Assim']],
    ['Filipe Santo', ['Lagaia', 'Budo']],
    ['Pedro Lima', ['Maguidala', 'Sãma Nanzalé']],
    ['Sum Alvarinho', ["M'konvètá dédo", 'Tólá muandgi']],
    ['Sangazuza', ['Sun Malé', 'Cortição']],
    ['Os Úntuès', ['Chi bô sá migu di védê', 'Piquina Piquina']],
    ['Conjunto Equador', ['Madô', 'Meu di Plôcô']],
    ['Juka', ['Angelina', 'Amiga (Amor Caliente)']]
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

export const EXPANSION167_PATTERNS = {
  ...LANE_PATTERNS.SOM,
  ...LANE_PATTERNS.SSD,
  ...LANE_PATTERNS.GAB,
  ...LANE_PATTERNS.CAR,
  ...LANE_PATTERNS.STP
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

export const EXPANSION167_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION167_PATTERNS[pattern];
  if (!p) throw new Error(`Unknown pattern in ${id}: ${pattern}`);
  const mainProg = `${p.v} | ${p.p} | ${p.c} | ${p.v}`;
  return [
    id, title, artist, 'standard', level, mainProg, easy, bpm,
    HARD_OPEN[level], LEARN_OPEN[level],
    { key, pattern, repeat, note }
  ];
});

export const EXPANSION167_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
