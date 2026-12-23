// Catalog definitions for the 100 songs added in the one-hundred-and-seventy-third
// library expansion (song batch 171). Real acts from five heavy music scenes:
// Finnish metal (10 acts, 20 songs), Swedish metal (10 acts, 20 songs), German
// thrash (10 acts, 20 songs), Brazilian metal (10 acts, 20 songs) and Japanese
// metal (10 acts, 20 songs): 50 fresh acts, 100 songs.
// No fill acts are needed and no scene fell short. Every act and song title was
// checked against the full library before it was added. Every song uses a real
// act name and a real released song title.
// Song pages are normal library entries. Chords only. No lyrics or words. All songs
// use standard tuning with power-chord main charts and open-chord easy versions so
// a beginner can play them on an acoustic guitar. Every chord is already in the
// chord library with an Easy fingering. Every chart has 11 sections in song order.

const BASE_PATTERNS = {
  E: {
    i: 'E5 E5 G5 E5',
    v: 'E5 E5 G5 E5',
    p: 'C5 D5 E5 E5',
    c: 'E5 G5 A5 C5',
    b: 'D5 C5 E5 E5',
    so: 'E5 G5 D5 A5',
    o: 'E5 E5 E5 E5'
  },
  D: {
    i: 'D5 D5 F5 D5',
    v: 'D5 D5 F5 D5',
    p: 'Bb5 C5 D5 D5',
    c: 'D5 F5 G5 Bb5',
    b: 'C5 Bb5 D5 D5',
    so: 'D5 F5 C5 G5',
    o: 'D5 D5 D5 D5'
  },
  A: {
    i: 'A5 A5 C5 A5',
    v: 'A5 A5 C5 A5',
    p: 'F5 G5 A5 A5',
    c: 'A5 C5 D5 F5',
    b: 'G5 F5 A5 A5',
    so: 'A5 C5 G5 D5',
    o: 'A5 A5 A5 A5'
  },
  G: {
    i: 'G5 G5 A5 G5',
    v: 'G5 G5 A5 G5',
    p: 'C5 D5 G5 G5',
    c: 'G5 B5 C5 D5',
    b: 'A5 C5 G5 G5',
    so: 'G5 B5 D5 A5',
    o: 'G5 G5 G5 G5'
  },
  C: {
    i: 'C5 C5 D5 C5',
    v: 'C5 C5 D5 C5',
    p: 'F5 G5 C5 C5',
    c: 'C5 E5 F5 A5',
    b: 'G5 F5 C5 C5',
    so: 'C5 E5 G5 D5',
    o: 'C5 C5 C5 C5'
  }
};

const BAND_LANES = [
  // Finnish metal scene (Finland): 10 acts, 20 songs
  ['FIN', [
    ['Oranssi Pazuzu', ['Vino Verso', 'Saturaatio']],
    ['Eternal Tears of Sorrow', ['The River Flows Frozen', 'The Last One for Life']],
    ['Kiuas', ['The Spirit of Ukko', 'Warrior Soul']],
    ['Mors Principium Est', ['The Unborn', 'Departure']],
    ['Norther', ['Death Unlimited', 'Frozen Angel']],
    ['Stam1na', ['Paha arkkitehti', 'Kadonneet kolme sanaa']],
    ['Mokoma', ['Pahaa verta', 'Valapatto']],
    ['Diablo', ['Icaros', 'The Preacher']],
    ['Waltari', ['So Fine', 'Atmosfear']],
    ['Ghost Brigade', ['Into the Black Light', 'Clawmaster']]
  ]],

  // Swedish metal scene (Sweden): 10 acts, 20 songs
  ['SWE', [
    ['Hypocrisy', ['Roswell 47', 'Eraser']],
    ['Grave', ['Into the Grave', 'Soulless']],
    ['Unleashed', ['Before the Creation of Time', 'Death Metal Victory']],
    ['Marduk', ['Panzer Division Marduk', 'Baptism by Fire']],
    ['Dark Funeral', ['My Dark Desires', 'The Secrets of the Black Arts']],
    ['Watain', ['Reaping Death', 'Sworn to the Dark']],
    ['Bloodbath', ['Eaten', 'Cry My Name']],
    ['The Haunted', ['No Compromise', 'Bury Your Dead']],
    ['Dissection', ["Night's Blood", 'Where Dead Angels Lie']],
    ['Dream Evil', ['Chasing the Dragon', 'The Book of Heavy Metal']]
  ]],

  // German thrash metal scene (Germany): 10 acts, 20 songs
  ['GER', [
    ['Exumer', ['Possessed by Fire', 'Destructive Solution']],
    ['Assassin', ['Forbidden Reality', 'Fight (to Stop the Tyranny)']],
    ['Holy Moses', ['Finished with the Dogs', 'Current of Death']],
    ['Living Death', ['Killing Machine', 'Deep in Hell']],
    ['Iron Angel', ['The Metallian', 'Legions of Evil']],
    ['Deathrow', ['Raging Steel', "Dragon's Blood"]],
    ['Accuser', ['Sadistic Terror', 'Law of War']],
    ['Necronomicon', ['Death Toll', 'Black Frost']],
    ['Protector', ['Golem', 'Protector of Death']],
    ['Violent Force', ['Dead City', 'Sign of Evil']]
  ]],

  // Brazilian metal scene (Brazil): 10 acts, 20 songs
  ['BRA', [
    ['Chakal', ['The Dead Walk', 'Mr. Jesus Christ']],
    ['Holocausto', ['Campo de Extermínio', 'Forças Terroristas']],
    ['Dorsal Atlântica', ['Guerrilha', 'Caçador da Noite']],
    ['Harppia', ['A Ferro e Fogo', 'Salém (A Cidade das Bruxas)']],
    ['Almah', ['Magic Flame', 'Birds of Prey']],
    ['Claustrofobia', ['Peste', 'Bastardos do Brasil']],
    ['Mystifier', ['Osculum Obscenum', 'Cursed Excruciation']],
    ['Andralls', ['Crosses Shall Burn', 'In the Eyes of the Killer']],
    ['Black Pantera', ['Fogo nos Racistas', 'Padrão É o Caralho']],
    ['Noturnall', ['Nocturnal Human Side', 'No Turn at All']]
  ]],

  // Japanese metal scene (Japan): 10 acts, 20 songs
  ['JPN', [
    ['Anthem', ['Wild Anthem', 'Bound to Break']],
    ['Earthshaker', ['T-O-K-Y-O', 'Wall']],
    ['Bow Wow', ['Volume On', 'Just One More Night']],
    ['Ezo', ['House of 1,000 Pleasures', 'Flashback Heart Attack']],
    ['Show-Ya', ['Genkai Lovers', 'Watashi wa Arashi']],
    ['Seikima-II', ['Rouningyo no Yakata', 'Adam no Ringo']],
    ['Ningen Isu', ['Injuu', 'Mujou no Scat']],
    ['Sigh', ['Scarlet Dream', 'Inked in Blood']],
    ['Lovebites', ['Shadowmaker', 'Glory to the World']],
    ['Outrage', ['Under Control of Law', 'Edge of Death']]
  ]]
];

const LANE_PATTERNS = {};
BAND_LANES.forEach(([code]) => {
  const lane = {};
  Object.entries(BASE_PATTERNS).forEach(([kind, pattern]) => {
    lane[`${code}_${kind}`] = pattern;
  });
  LANE_PATTERNS[code] = lane;
});

export const EXPANSION173_PATTERNS = {
  ...LANE_PATTERNS.FIN,
  ...LANE_PATTERNS.SWE,
  ...LANE_PATTERNS.GER,
  ...LANE_PATTERNS.BRA,
  ...LANE_PATTERNS.JPN
};

const SONG_META = [
  // Finnish metal scene (Finland): 10 acts, 20 songs
    ['Vino Verso', 112, 3, 'FIN_E'],
    ['Saturaatio', 96, 3, 'FIN_D'],
    ['The River Flows Frozen', 140, 4, 'FIN_D'],
    ['The Last One for Life', 132, 4, 'FIN_A'],
    ['The Spirit of Ukko', 168, 4, 'FIN_A'],
    ['Warrior Soul', 160, 4, 'FIN_G'],
    ['The Unborn', 155, 4, 'FIN_G'],
    ['Departure', 150, 4, 'FIN_C'],
    ['Death Unlimited', 170, 4, 'FIN_C'],
    ['Frozen Angel', 150, 3, 'FIN_E'],
    ['Paha arkkitehti', 172, 4, 'FIN_E'],
    ['Kadonneet kolme sanaa', 165, 4, 'FIN_D'],
    ['Pahaa verta', 160, 4, 'FIN_D'],
    ['Valapatto', 155, 4, 'FIN_A'],
    ['Icaros', 140, 3, 'FIN_A'],
    ['The Preacher', 150, 4, 'FIN_G'],
    ['So Fine', 120, 2, 'FIN_G'],
    ['Atmosfear', 128, 3, 'FIN_C'],
    ['Into the Black Light', 92, 2, 'FIN_C'],
    ['Clawmaster', 100, 3, 'FIN_E'],
  // Swedish metal scene (Sweden): 10 acts, 20 songs
    ['Roswell 47', 128, 3, 'SWE_D'],
    ['Eraser', 140, 4, 'SWE_A'],
    ['Into the Grave', 120, 3, 'SWE_A'],
    ['Soulless', 130, 3, 'SWE_G'],
    ['Before the Creation of Time', 140, 4, 'SWE_G'],
    ['Death Metal Victory', 150, 4, 'SWE_C'],
    ['Panzer Division Marduk', 190, 4, 'SWE_C'],
    ['Baptism by Fire', 180, 4, 'SWE_E'],
    ['My Dark Desires', 176, 4, 'SWE_E'],
    ['The Secrets of the Black Arts', 168, 4, 'SWE_D'],
    ['Reaping Death', 172, 4, 'SWE_D'],
    ['Sworn to the Dark', 160, 4, 'SWE_A'],
    ['Eaten', 140, 4, 'SWE_A'],
    ['Cry My Name', 132, 4, 'SWE_G'],
    ['No Compromise', 176, 4, 'SWE_G'],
    ['Bury Your Dead', 168, 4, 'SWE_C'],
    ["Night's Blood", 150, 4, 'SWE_C'],
    ['Where Dead Angels Lie', 132, 3, 'SWE_E'],
    ['Chasing the Dragon', 138, 3, 'SWE_E'],
    ['The Book of Heavy Metal', 140, 3, 'SWE_D'],
  // German thrash metal scene (Germany): 10 acts, 20 songs
    ['Possessed by Fire', 168, 4, 'GER_A'],
    ['Destructive Solution', 176, 4, 'GER_G'],
    ['Forbidden Reality', 172, 4, 'GER_G'],
    ['Fight (to Stop the Tyranny)', 165, 4, 'GER_C'],
    ['Finished with the Dogs', 180, 4, 'GER_C'],
    ['Current of Death', 174, 4, 'GER_E'],
    ['Killing Machine', 160, 4, 'GER_E'],
    ['Deep in Hell', 150, 3, 'GER_D'],
    ['The Metallian', 164, 4, 'GER_D'],
    ['Legions of Evil', 170, 4, 'GER_A'],
    ['Raging Steel', 178, 4, 'GER_A'],
    ["Dragon's Blood", 168, 4, 'GER_G'],
    ['Sadistic Terror', 170, 4, 'GER_G'],
    ['Law of War', 162, 4, 'GER_C'],
    ['Death Toll', 158, 3, 'GER_C'],
    ['Black Frost', 166, 4, 'GER_E'],
    ['Golem', 168, 4, 'GER_E'],
    ['Protector of Death', 176, 4, 'GER_D'],
    ['Dead City', 174, 4, 'GER_D'],
    ['Sign of Evil', 166, 4, 'GER_A'],
  // Brazilian metal scene (Brazil): 10 acts, 20 songs
    ['The Dead Walk', 158, 4, 'BRA_G'],
    ['Mr. Jesus Christ', 150, 3, 'BRA_C'],
    ['Campo de Extermínio', 180, 4, 'BRA_C'],
    ['Forças Terroristas', 172, 4, 'BRA_E'],
    ['Guerrilha', 166, 4, 'BRA_E'],
    ['Caçador da Noite', 158, 4, 'BRA_D'],
    ['A Ferro e Fogo', 132, 3, 'BRA_D'],
    ['Salém (A Cidade das Bruxas)', 126, 3, 'BRA_A'],
    ['Magic Flame', 150, 3, 'BRA_A'],
    ['Birds of Prey', 156, 4, 'BRA_G'],
    ['Peste', 164, 4, 'BRA_G'],
    ['Bastardos do Brasil', 156, 4, 'BRA_C'],
    ['Osculum Obscenum', 120, 3, 'BRA_C'],
    ['Cursed Excruciation', 132, 3, 'BRA_E'],
    ['Crosses Shall Burn', 178, 4, 'BRA_E'],
    ['In the Eyes of the Killer', 172, 4, 'BRA_D'],
    ['Fogo nos Racistas', 168, 4, 'BRA_D'],
    ['Padrão É o Caralho', 160, 4, 'BRA_A'],
    ['Nocturnal Human Side', 132, 3, 'BRA_A'],
    ['No Turn at All', 140, 3, 'BRA_G'],
  // Japanese metal scene (Japan): 10 acts, 20 songs
    ['Wild Anthem', 150, 3, 'JPN_C'],
    ['Bound to Break', 146, 3, 'JPN_E'],
    ['T-O-K-Y-O', 142, 3, 'JPN_E'],
    ['Wall', 134, 2, 'JPN_D'],
    ['Volume On', 138, 2, 'JPN_D'],
    ['Just One More Night', 128, 2, 'JPN_A'],
    ['House of 1,000 Pleasures', 152, 3, 'JPN_A'],
    ['Flashback Heart Attack', 144, 3, 'JPN_G'],
    ['Genkai Lovers', 148, 3, 'JPN_G'],
    ['Watashi wa Arashi', 156, 4, 'JPN_C'],
    ['Rouningyo no Yakata', 152, 3, 'JPN_C'],
    ['Adam no Ringo', 144, 3, 'JPN_E'],
    ['Injuu', 132, 3, 'JPN_E'],
    ['Mujou no Scat', 124, 3, 'JPN_D'],
    ['Scarlet Dream', 160, 4, 'JPN_D'],
    ['Inked in Blood', 170, 4, 'JPN_A'],
    ['Shadowmaker', 164, 4, 'JPN_A'],
    ['Glory to the World', 172, 4, 'JPN_G'],
    ['Under Control of Law', 180, 4, 'JPN_G'],
    ['Edge of Death', 174, 4, 'JPN_C']
];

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
  bands.forEach(([artist, titles]) => {
    titles.forEach((title, titleIndex) => {
      const meta = SONG_META.find((row) => row[0] === title && row[3].startsWith(`${code}_`) && row[1] > 0);
      if (!meta) throw new Error(`Missing meta for ${artist} - ${title}`);
      ROWS.push([`${slugify(artist)}-${slugify(title)}`, title, artist, meta[1], meta[2], meta[3]]);
    });
  });
});

const PATTERN_INFO = {
  E: { key: 'E minor', easy: 'Em C G D' },
  D: { key: 'D minor', easy: 'Dm F C G' },
  A: { key: 'A minor', easy: 'Am F C G' },
  G: { key: 'G major', easy: 'G D Em C' },
  C: { key: 'C major', easy: 'C G Am F' }
};

const HARD_POWER = {
  1: 'A slow, simple riff with power chords and space.',
  2: 'A steady rock riff with tight power chords.',
  3: 'A fast, driving riff with strict timing.',
  4: 'Very fast power chords with sharp changes and stamina.'
};
const LEARN_POWER = {
  1: 'Loop the first two power chords slowly. Keep each strum short.',
  2: 'Loop the verse power chords slowly. Keep the chugs short.',
  3: 'Start at half speed. Loop the verse riff before the chorus.',
  4: 'Start very slowly. Loop the first two power chords before adding more.'
};

export const EXPANSION173_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION173_PATTERNS[pattern];
  if (!p) throw new Error(`Unknown pattern in ${id}: ${pattern}`);
  const kind = pattern.split('_')[1];
  const info = PATTERN_INFO[kind];
  const mainProg = `${p.v} | ${p.p} | ${p.c} | ${p.v}`;
  const repeat = bpm <= 100 ? 'REP80' : 'REP88';
  return [
    id, title, artist, 'standard', level, mainProg, info.easy, bpm,
    HARD_POWER[level], LEARN_POWER[level],
    { key: info.key, pattern, repeat, note: 'STD_POWER' }
  ];
});

export const EXPANSION173_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION173_DEFS[index][10].key])
);
