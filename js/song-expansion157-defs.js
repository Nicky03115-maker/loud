// Catalog definitions for the 100 songs added in the hundred-and-fifty-seventh
// library expansion (song batch 155). Fresh real acts from five country scenes:
// Sudan (10 acts, 20 songs), Kuwait (10 acts, 20 songs), Oman (10 acts, 20 songs),
// Madagascar (10 acts, 20 songs) and the Bahamas (10 acts, 20 songs): 50 fresh
// acts, 100 songs. No fill acts are needed.
// Every song uses a real act name and a real released song title. All acts and
// song titles were checked against the full library before they were added.
// Song pages are normal library entries. Chords only. No lyrics or words. All
// songs use standard-tuning shapes so they work on an acoustic guitar. Every
// chord is already in the chord library with an Easy fingering. Every chart has
// 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Sudanese music: pioneers, jazz, folk, desert blues and pop (Sudan)
  ['SD', [
    ["Mohammed Wardi", ["Al Mursal", "Al Sourah"]],
    ["Sharhabil Ahmed", ["Argos Farfish", "El Bambi"]],
    ["Abdel Gadir Salim", ["Umri Ma Bansa", "Maqtool Hawaki Ya Kordofan"]],
    ["Abdel Aziz El Mubarak", ["Afrah El-Helwa", "Ya Izzana"]],
    ["Noori & His Dorpa Band", ["Saagama", "Al Amal"]],
    ["Amira Kheir", ["Amwaj", "Mystic Dance"]],
    ["Wd Alzain", ["Qadar", "Yad Wahda"]],
    ["Hamza El Din", ["Desse Barama", "Nabra"]],
    ["Mostafa Sid Ahmed", ["El Teyour", "Al-Huzn Al-Nabil"]],
    ["Kamal Tarbas", ["Min Ozzalna Seebak Seeb", "Ya Kamar Bain"]],
  ]],
  // Kuwaiti music: sawt pioneers, pop, jazz, rock and metal (Kuwait)
  ['KW', [
    ["Saleh & Daoud Al-Kuwaity", ["Walla Ajabni Jamalec", "Qalbak Sakhr Jalmoud"]],
    ["Abdullah Al-Ruwaished", ["La Tezael", "Bdait Ataab"]],
    ["Nawal El Kuwaitia", ["Bissem El Sahar", "Daqat Aleik"]],
    ["Humood AlKhudher", ["Kun Anta", "Aseer Ahsan"]],
    ["Ghazi Faisal Al-Mulaifi & Boom.Diwan", ["Ana Mashoof", "Muneera"]],
    ["Zanjebar", ["Tequila", "Junkies Blues"]],
    ["Kuwaisiana", ["Bara7a", "Cymbal of This City"]],
    ["Galaxy Juice", ["Allokation", "Let's Hide in the Dust (Of Our Own Town)"]],
    ["Jelly Shot", ["Katy J", "Finest Thing Alive"]],
    ["Benevolent", ["Clairvoyant Transmission", "Haunting Shores"]],
  ]],
  // Omani music: pop, Dhofari folk, hip-hop, metal and electronic (Oman)
  ['OM', [
    ["Salah Al Zadjali", ["Ayyar", "Hekaiet Nay"]],
    ["Sultan Al Omani", ["Maly Gheirak", "Allah Yewafakak"]],
    ["Yousef Al Omani", ["Majnoun", "Qalbi Moatheb"]],
    ["Asaad Al Bathari", ["Yasiya", "Sayed Al Muzayini"]],
    ["Arabia", ["Arabian Steel", "Master of Resistance"]],
    ["Sham Maskari", ["Naughty Boy", "One and Only"]],
    ["Adam Nabeel", ["Cautious", "Spiritual"]],
    ["Faaxy", ["Saaya", "Legion"]],
    ["Bin Abady", ["Amatiyah", "Bin Abady"]],
    ["Gridlok", ["Souls to Squander", "Gospel of Hate"]],
  ]],
  // Malagasy music: folk, salegy, acoustic guitar, roots and pop rock (Madagascar)
  ['MG', [
    ["Rossy", ["Papa Mandela", "Madagasikara"]],
    ["Jaojoby", ["Samy Mandeha Samy Mitady", "Tsaiky Joby"]],
    ["Erick Manana", ["Madagasikarako", "Veloma R'ilay Any Ho Any"]],
    ["Rajery", ["Vonjeo", "Mandry Ve?"]],
    ["D'Gary", ["Sahira", "Biby Aomby"]],
    ["Tarika", ["Tsy Kivy", "Voandalana"]],
    ["Justin Vali Trio", ["Ny Marina", "Sova"]],
    ["Samoëla", ["Havako Mamomamo", "Tiavina"]],
    ["AmbondronA", ["Misy Fetra", "Ajanony any"]],
    ["Olombelo Ricky", ["Adolantsento", "Gasy 100%"]],
  ]],
  // Bahamian music: calypso, junkanoo, soul, funk, rake-and-scrape and soca (Bahamas)
  ['BS', [
    ["Ronnie Butler", ["Burma Road", "Bahama Rock"]],
    ["Exuma", ["Exuma, the Obeah Man", "Dambala"]],
    ["The Beginning of the End", ["Funky Nassau (Part 1)", "Come Down"]],
    ["T-Connection", ["Do What You Wanna Do", "At Midnight"]],
    ["Eddie Minnis", ["Naughty Johnny", "Shot Gun Weddin'"]],
    ["K.B.", ["All De Meat", "Crazy Boyo"]],
    ["Elon Moxey", ["Oh My Andros", "Catch the Crab"]],
    ["Dry Bread", ["Yamar", "Words to My Song"]],
    ["The Nassauvians", ["Slacking Off", "Daybreak"]],
    ["Julien Believe", ["She Got That Junkanoo", "Mango"]],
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

export const EXPANSION157_PATTERNS = {
  ...LANE_PATTERNS.SD,
  ...LANE_PATTERNS.KW,
  ...LANE_PATTERNS.OM,
  ...LANE_PATTERNS.MG,
  ...LANE_PATTERNS.BS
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

export const EXPANSION157_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION157_PATTERNS[pattern];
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

export const EXPANSION157_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
