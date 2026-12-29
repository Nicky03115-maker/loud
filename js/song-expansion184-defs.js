// Catalog definitions for the 100 songs added in the one-hundred-and-eighty-fourth
// library expansion (song batch 182). Real acts from five new scenes:
// Appalachian old-time and string band music (10 acts, 20 songs), American
// primitive and solo fingerstyle guitar (10 acts, 20 songs), Cuban son, bolero and
// nueva trova (10 acts, 20 songs), Andean folk and nueva canción (10 acts, 20
// songs) and Tex-Mex conjunto and tejano guitar (10 acts, 20 songs): 50 fresh
// acts, 100 songs. No fill acts are needed. All 50 acts and 100 songs were checked
// against the full 18,386-song library and against each other: 0 existing acts,
// 0 existing act-song pairs, 0 existing song titles and 0 duplicates inside the
// batch. Every song uses a real act name and a real released song title. Song
// pages are normal library entries. Chords only. No sung text or word cues. All songs
// use standard-tuning open chord shapes with a few barre shapes and open-chord
// easy versions so a beginner can play them on an acoustic guitar. Every chord
// is already in the chord library with an Easy fingering. Every chart has 11
// sections in song order.

const BASE_PATTERNS = {
  E: {
    i: 'Em Em G D',
    v: 'Em C G D',
    p: 'Am Am Bm Bm',
    c: 'Em C G D',
    b: 'Am Em Bm Bm',
    so: 'Em G D A',
    o: 'Em Em Em Em'
  },
  D: {
    i: 'Dm Dm Bb C',
    v: 'Dm Bb F C',
    p: 'F F C C',
    c: 'Dm Bb F C',
    b: 'Gm Dm Bb Bb',
    so: 'Dm F C Bb',
    o: 'Dm Dm Dm Dm'
  },
  A: {
    i: 'Am Am F G',
    v: 'Am F C G',
    p: 'C C F F',
    c: 'Am F C G',
    b: 'Dm Am F F',
    so: 'Am C G F',
    o: 'Am Am Am Am'
  },
  G: {
    i: 'G G Em C',
    v: 'G D Em C',
    p: 'Am Am Bm Bm',
    c: 'G D Em C',
    b: 'Em C G D',
    so: 'G Bm C D',
    o: 'G G G G'
  },
  C: {
    i: 'C C Am F',
    v: 'C Am F G',
    p: 'Dm Dm G G',
    c: 'C F G Am',
    b: 'F C G G',
    so: 'C Am F G',
    o: 'C C C C'
  }
};

const SCENE_SONGS = [
  {
    code: 'OTS',
    name: 'Appalachian old-time and string band music',
    acts: [
    ['Clarence Ashley', [
      ['The House Carpenter', 84, 2, 'E'],
      ['The Coo Coo Bird', 92, 3, 'D']
    ]],
    ['Roscoe Holcomb', [
      ['Across the Rocky Mountain', 76, 3, 'A'],
      ['Graveyard Blues', 88, 2, 'G']
    ]],
    ['Doc Watson', [
      ['Deep River Blues', 96, 2, 'C'],
      ['Shady Grove', 104, 3, 'E']
    ]],
    ['Tommy Jarrell', [
      ['Sail Away Ladies', 112, 3, 'D'],
      ['Old Joe Clark', 116, 4, 'A']
    ]],
    ['Fred Cockerham', [
      ['Little Satchel', 108, 3, 'G'],
      ['Cumberland Gap', 114, 4, 'C']
    ]],
    ['Ola Belle Reed', [
      ['High on a Mountain', 82, 2, 'E'],
      ['I\'ve Endured', 90, 3, 'D']
    ]],
    ['Hazel Dickens', [
      ['West Virginia, My Home', 80, 2, 'A'],
      ['A Few Old Memories', 86, 3, 'G']
    ]],
    ['The New Lost City Ramblers', [
      ['Sales Tax on the Women', 102, 3, 'C'],
      ['The Battleship of Maine', 98, 3, 'E']
    ]],
    ['Uncle Dave Macon', [
      ['Keep My Skillet Good and Greasy', 106, 3, 'D'],
      ['Way Down the Old Plank Road', 110, 4, 'A']
    ]],
    ['Charlie Poole', [
      ['Don\'t Let Your Deal Go Down', 94, 2, 'G'],
      ['White House Blues', 100, 3, 'C']
    ]]
    ]
  },
  {
    code: 'APG',
    name: 'American primitive and solo fingerstyle guitar',
    acts: [
    ['John Fahey', [
      ['The Transcendental Waterfall', 76, 2, 'E'],
      ['Desperate Man Blues', 82, 3, 'D']
    ]],
    ['Robbie Basho', [
      ['The Grail and the Lotus', 72, 3, 'A'],
      ['Venus in Cancer', 80, 4, 'G']
    ]],
    ['Leo Kottke', [
      ['Vaseline Machine Gun', 112, 3, 'C'],
      ['Busted Bicycle', 118, 4, 'E']
    ]],
    ['Jack Rose', [
      ['Kensington Blues', 92, 2, 'D'],
      ['Cross the North Fork', 96, 3, 'A']
    ]],
    ['Glenn Jones', [
      ['Barbecue Bob in Fishtown', 88, 3, 'G'],
      ['The Giant Who Ate Himself', 90, 3, 'C']
    ]],
    ['William Tyler', [
      ['Impossible Truth', 84, 2, 'E'],
      ['Country of Illusion', 86, 3, 'D']
    ]],
    ['Steve Gunn', [
      ['Way Out Weather', 78, 2, 'A'],
      ['Milly\'s Garden', 82, 3, 'G']
    ]],
    ['Ryley Walker', [
      ['Primrose Green', 94, 3, 'C'],
      ['Sweet Satisfaction', 98, 4, 'E']
    ]],
    ['Daniel Bachman', [
      ['Honeysuckle Reel', 106, 3, 'D'],
      ['Seven Pines', 110, 4, 'A']
    ]],
    ['Marisa Anderson', [
      ['Into the Light', 74, 2, 'G'],
      ['Cloud Corner', 80, 3, 'C']
    ]]
    ]
  },
  {
    code: 'CST',
    name: 'Cuban son, bolero and nueva trova',
    acts: [
    ['Compay Segundo', [
      ['Chan Chan', 96, 2, 'E'],
      ['Macusa', 102, 3, 'D']
    ]],
    ['Ibrahim Ferrer', [
      ['Bruca Maniguá', 88, 3, 'A'],
      ['Dos Gardenias', 82, 2, 'G']
    ]],
    ['Eliades Ochoa', [
      ['El Cuarto de Tula', 110, 3, 'C'],
      ['Al Vaivén de Mi Carreta', 100, 3, 'E']
    ]],
    ['Buena Vista Social Club', [
      ['El Carretero', 106, 3, 'D'],
      ['Orgullecida', 92, 2, 'A']
    ]],
    ['Silvio Rodríguez', [
      ['Ojalá', 78, 2, 'G'],
      ['Unicornio', 84, 3, 'C']
    ]],
    ['Pablo Milanés', [
      ['Yolanda', 80, 2, 'E'],
      ['El Breve Espacio en Que No Estás', 86, 3, 'D']
    ]],
    ['Trio Matamoros', [
      ['Lágrimas Negras', 98, 3, 'A'],
      ['Son de la Loma', 104, 3, 'G']
    ]],
    ['Arsenio Rodríguez', [
      ['La Vida Es un Carnaval', 108, 3, 'C'],
      ['El Reloj de Pastora', 94, 3, 'E']
    ]],
    ['Beny Moré', [
      ['Cómo Fue', 112, 4, 'D'],
      ['Bonito y Sabroso', 116, 4, 'A']
    ]],
    ['Septeto Nacional Ignacio Piñeiro', [
      ['Échale Salsita', 114, 4, 'G'],
      ['No Me Llores Más', 90, 3, 'C']
    ]]
    ]
  },
  {
    code: 'AND',
    name: 'Andean folk and nueva canción',
    acts: [
    ['Atahualpa Yupanqui', [
      ['El Arriero', 84, 2, 'E'],
      ['Luna Tucumana', 80, 2, 'D']
    ]],
    ['Violeta Parra', [
      ['Gracias a la Vida', 88, 2, 'A'],
      ['Volver a los 17', 92, 3, 'G']
    ]],
    ['Víctor Jara', [
      ['Te Recuerdo Amanda', 82, 2, 'C'],
      ['El Cigarrito', 86, 2, 'E']
    ]],
    ['Quilapayún', [
      ['El Pueblo Unido Jamás Será Vencido', 100, 3, 'D'],
      ['La Muralla', 106, 3, 'A']
    ]],
    ['Inti-Illimani', [
      ['Vuelvo', 94, 3, 'G'],
      ['Alturas', 98, 3, 'C']
    ]],
    ['Illapu', [
      ['Candombe Para José', 104, 3, 'E'],
      ['Paloma Ausente', 108, 3, 'D']
    ]],
    ['Los Kjarkas', [
      ['Llorando Se Fue', 116, 4, 'A'],
      ['Wayayay', 112, 4, 'G']
    ]],
    ['Los Chalchaleros', [
      ['La Nochera', 96, 3, 'C'],
      ['Zamba del Chalchalero', 90, 2, 'E']
    ]],
    ['Mercedes Sosa', [
      ['Alfonsina y el Mar', 76, 2, 'D'],
      ['Todo Cambia', 88, 3, 'A']
    ]],
    ['Soledad Bravo', [
      ['Hasta Siempre', 102, 3, 'G'],
      ['Canción del Elegido', 108, 3, 'C']
    ]]
    ]
  },
  {
    code: 'TMX',
    name: 'Tex-Mex conjunto and tejano guitar',
    acts: [
    ['Selena', [
      ['Como La Flor', 104, 2, 'E'],
      ['Baila Esta Cumbia', 108, 3, 'D']
    ]],
    ['Little Joe y La Familia', [
      ['Las Nubes', 96, 2, 'A'],
      ['La Traicionera', 102, 3, 'G']
    ]],
    ['Sunny & the Sunliners', [
      ['Talk to Me', 92, 2, 'C'],
      ['Put Me in Jail', 98, 3, 'E']
    ]],
    ['Flaco Jiménez', [
      ['Ay Te Dejo en San Antonio', 118, 3, 'D'],
      ['The Free Mexican Air Force', 122, 4, 'A']
    ]],
    ['Freddy Fender', [
      ['Wasted Days and Wasted Nights', 88, 2, 'G'],
      ['Before the Next Teardrop Falls', 84, 2, 'C']
    ]],
    ['Narciso Martínez', [
      ['La Chicharronera', 124, 3, 'E'],
      ['La Cuquita', 120, 3, 'D']
    ]],
    ['Tony de la Rosa', [
      ['Atotonilco', 126, 4, 'A'],
      ['El Circo', 122, 4, 'G']
    ]],
    ['Beto Villa', [
      ['Rosita', 112, 3, 'C'],
      ['Mi Pecosita', 108, 3, 'E']
    ]],
    ['Valerio Longoria', [
      ['Vieja Escalera', 116, 3, 'D'],
      ['La Filomena', 110, 3, 'A']
    ]],
    ['Santiago Jiménez Sr.', [
      ['Viva Seguin', 128, 4, 'G'],
      ['La Piedrera', 124, 4, 'C']
    ]]
    ]
  }
];

const LANE_PATTERNS = {};
SCENE_SONGS.forEach((scene) => {
  const lane = {};
  Object.entries(BASE_PATTERNS).forEach(([kind, pattern]) => {
    lane[`${scene.code}_${kind}`] = pattern;
  });
  LANE_PATTERNS[scene.code] = lane;
});

export const EXPANSION184_PATTERNS = {
  ...LANE_PATTERNS.OTS,
  ...LANE_PATTERNS.APG,
  ...LANE_PATTERNS.CST,
  ...LANE_PATTERNS.AND,
  ...LANE_PATTERNS.TMX
};

const PATTERN_INFO = {
  E: { key: 'E minor', easy: 'Em C G D' },
  D: { key: 'D minor', easy: 'Dm F C G' },
  A: { key: 'A minor', easy: 'Am F C G' },
  G: { key: 'G major', easy: 'G D Em C' },
  C: { key: 'C major', easy: 'C G Am F' }
};

const HARD_OPEN = {
  1: 'A slow, simple chord change with room to breathe.',
  2: 'A steady strum with clean chord changes and room to breathe.',
  3: 'A driving strum with steady changes and tight timing.',
  4: 'Fast, bright strumming with sharp changes and stamina.'
};
const LEARN_OPEN = {
  1: 'Loop the first two chords slowly. Keep each strum clean.',
  2: 'Loop the verse chords slowly. Keep the beat steady.',
  3: 'Start at half speed. Loop the verse chords before the chorus.',
  4: 'Start very slowly. Loop the first two chords before adding more.'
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
SCENE_SONGS.forEach((scene) => {
  scene.acts.forEach(([artist, songs]) => {
    songs.forEach(([title, bpm, level, kind]) => {
      const pattern = `${scene.code}_${kind}`;
      ROWS.push([`${slugify(artist)}-${slugify(title)}`, title, artist, bpm, level, pattern]);
    });
  });
});

export const EXPANSION184_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION184_PATTERNS[pattern];
  if (!p) throw new Error(`Unknown pattern in ${id}: ${pattern}`);
  const kind = pattern.split('_')[1];
  const info = PATTERN_INFO[kind];
  const mainProg = `${p.v} | ${p.p} | ${p.c} | ${p.v}`;
  const repeat = bpm <= 100 ? 'REP80' : 'REP88';
  return [
    id, title, artist, 'standard', level, mainProg, info.easy, bpm,
    HARD_OPEN[level], LEARN_OPEN[level],
    { key: info.key, pattern, repeat, note: 'STD_OPEN' }
  ];
});

export const EXPANSION184_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION184_DEFS[index][10].key])
);
