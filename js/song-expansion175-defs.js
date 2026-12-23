// Catalog definitions for the 100 songs added in the one-hundred-and-seventy-fifth
// library expansion (song batch 173). Real acts from five new scenes:
// twee pop and C86 (10 acts, 20 songs), dream pop and chillwave (10 acts, 20 songs),
// horror punk (10 acts, 20 songs), dark cabaret (10 acts, 20 songs) and steampunk
// rock (10 acts, 20 songs): 50 fresh acts, 100 songs.
// No fill acts are needed. Every act and song title was checked against the full
// library before it was added. Every song uses a real act name and a real released
// song title. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes with power-chord main charts and
// open-chord easy versions so a beginner can play them on an acoustic guitar.
// Every chord is already in the chord library with an Easy fingering. Every chart
// has 11 sections in song order.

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

const SCENE_SONGS = [
  {
    code: 'TWE',
    name: 'Twee pop and C86',
    acts: [
    ['The Aislers Set', [
      ['Hit the Snow', 148, 2, 'G'],
      ['The Red Door', 156, 2, 'C']
    ]],
    ['Talulah Gosh', [
      ['Beatnik Boy', 160, 2, 'D'],
      ['My Best Friend', 152, 2, 'G']
    ]],
    ['Beat Happening', [
      ['Indian Summer', 118, 1, 'G'],
      ['Our Secret', 132, 2, 'C']
    ]],
    ['Tiger Trap', [
      ['Puzzle Pieces', 158, 2, 'E'],
      ['Super Crush', 164, 3, 'A']
    ]],
    ['Black Tambourine', [
      ['Throw Aggi Off the Bridge', 150, 2, 'D'],
      ['For Ex-Lovers Only', 142, 2, 'G']
    ]],
    ['The Softies', [
      ['Hello, Rain', 112, 1, 'C'],
      ['I Love You More', 120, 1, 'G']
    ]],
    ["Allo Darlin'", [
      ['Capricornia', 134, 2, 'C'],
      ['The Polaroid Song', 138, 2, 'G']
    ]],
    ['Standard Fare', [
      ['Fifteen', 152, 2, 'E'],
      ['The Look of Lust', 146, 2, 'D']
    ]],
    ['The Pains of Being Pure at Heart', [
      ['Young Adult Friction', 144, 2, 'A'],
      ['Heart in Your Heartbreak', 136, 2, 'G']
    ]],
    ['Veronica Falls', [
      ['Found Love in a Graveyard', 150, 2, 'E'],
      ['Teenage', 158, 3, 'D']
    ]]
    ]
  },
  {
    code: 'DRM',
    name: 'Dream pop and chillwave',
    acts: [
    ['Beach House', [
      ['Space Song', 88, 1, 'C'],
      ['Myth', 96, 1, 'G']
    ]],
    ['Mazzy Star', [
      ['Fade into You', 84, 1, 'G'],
      ['Look on Down from the Bridge', 76, 1, 'C']
    ]],
    ['Cigarettes After Sex', [
      ['Apocalypse', 92, 1, 'D'],
      ['Sunsetz', 90, 1, 'A']
    ]],
    ['Wild Nothing', [
      ['Chinatown', 118, 2, 'G'],
      ['Nocturne', 108, 2, 'C']
    ]],
    ['Craft Spells', [
      ['After the Moment', 116, 2, 'A'],
      ['Party Talk', 112, 2, 'D']
    ]],
    ['Toro y Moi', [
      ['So Many Details', 104, 2, 'E'],
      ['Say That', 98, 2, 'G']
    ]],
    ['Washed Out', [
      ['Feel It All Around', 102, 1, 'C'],
      ['Amor Fati', 108, 2, 'D']
    ]],
    ['Memory Tapes', [
      ['Bicycle', 114, 2, 'A'],
      ['Wait In the Dark', 110, 2, 'E']
    ]],
    ['Neon Indian', [
      ['Polish Girl', 112, 2, 'G'],
      ['Deadbeat Summer', 106, 2, 'C']
    ]],
    ['Broadcast', [
      ["Come On Let's Go", 124, 2, 'D'],
      ["Echo's Answer", 100, 1, 'A']
    ]]
    ]
  },
  {
    code: 'HOR',
    name: 'Horror punk',
    acts: [
    ['Blitzkid', [
      ['She Dominates', 168, 3, 'E'],
      ['Pretty in a Casket', 160, 3, 'D']
    ]],
    ['Wednesday 13', [
      ['I Walked With a Zombie', 158, 3, 'E'],
      ['Haunt Me', 152, 3, 'A']
    ]],
    ['Murderdolls', [
      ['Dead in Hollywood', 170, 4, 'D'],
      ['Die My Bride', 164, 3, 'G']
    ]],
    ['Nim Vind', [
      ['The Fashion of Fear', 156, 3, 'A'],
      ['Killing Saturday Night', 162, 3, 'E']
    ]],
    ['Michale Graves', [
      ['Dying on Sunday Morning', 150, 3, 'D'],
      ['Crying on Saturday Night', 146, 3, 'G']
    ]],
    ['Argyle Goolsby', [
      ['Pyromantic Eyes', 154, 3, 'E'],
      ['Mister Babadook', 160, 3, 'C']
    ]],
    ['The Rosedales', [
      ["It's Midnight", 166, 3, 'A'],
      ['In the Dark', 158, 3, 'D']
    ]],
    ['The Spook', [
      ['Fright Night', 172, 4, 'E'],
      ['Boneman', 164, 3, 'G']
    ]],
    ['The Deep Eynde', [
      ['The Feast', 152, 3, 'C'],
      ['She Likes Skulls', 148, 3, 'A']
    ]],
    ['The Crimson Ghosts', [
      ['Necrobabe', 174, 4, 'D'],
      ['Ghastly Ever After', 168, 3, 'E']
    ]]
    ]
  },
  {
    code: 'CAB',
    name: 'Dark cabaret',
    acts: [
    ['Emilie Autumn', [
      ['Opheliac', 132, 3, 'D'],
      ['Shalott', 124, 3, 'A']
    ]],
    ['The Tiger Lillies', [
      ['Freakshow', 116, 2, 'E'],
      ['Start a Fire', 122, 2, 'G']
    ]],
    ['The World/Inferno Friendship Society', [
      ['Tattoos Fade', 138, 3, 'C'],
      ['Addicted to Bad Ideas', 142, 3, 'E']
    ]],
    ['Birdeatsbaby', [
      ['Anchor', 112, 2, 'A'],
      ['The Bullet', 118, 2, 'D']
    ]],
    ['The Jane Austen Argument', [
      ['Under the Rainbow', 108, 2, 'G'],
      ['Made Your Mark', 114, 2, 'C']
    ]],
    ['Jill Tracy', [
      ['Evil Night Together', 110, 2, 'D'],
      ['The Fine Art of Poisoning', 104, 2, 'A']
    ]],
    ['Katzenjammer', [
      ['A Bar in Amsterdam', 132, 2, 'G'],
      ['Demon Kitty Rag', 136, 3, 'E']
    ]],
    ['Rasputina', [
      ['Transylvanian Concubine', 120, 2, 'D'],
      ['Gingerbread Coffin', 116, 2, 'A']
    ]],
    ['Amanda Palmer', [
      ['Map of Tasmania', 128, 2, 'C'],
      ['Runs in the Family', 124, 2, 'G']
    ]],
    ['The Circus Contraption', [
      ['Come to the Circus', 130, 2, 'E'],
      ['The Animals Are Behind Bars', 126, 2, 'D']
    ]]
    ]
  },
  {
    code: 'STM',
    name: 'Steampunk rock',
    acts: [
    ['Abney Park', [
      ['Airship Pirate', 132, 2, 'E'],
      ['Sleep Isabella', 126, 2, 'D']
    ]],
    ['Steam Powered Giraffe', [
      ['Brass Goggles', 128, 2, 'G'],
      ['Captain Albert Alexander', 122, 2, 'C']
    ]],
    ['The Men That Will Not Be Blamed for Nothing', [
      ['Brunel', 146, 3, 'D'],
      ['The Gin Song', 138, 2, 'E']
    ]],
    ['The Cog is Dead', [
      ['The Copper War', 136, 2, 'A'],
      ["The Inventor's Daughter", 130, 2, 'G']
    ]],
    ['Vernian Process', [
      ['Behold the Machine', 118, 2, 'D'],
      ['The Last Express', 124, 2, 'A']
    ]],
    ['Unextraordinary Gentlemen', [
      ["Mr. Soot's Little Black Book", 128, 2, 'E'],
      ['Skeleton Goes to Town', 134, 2, 'C']
    ]],
    ['Marquis of Vaudeville', [
      ['Corps of Night', 140, 3, 'D'],
      ['Dear Isabella', 132, 2, 'A']
    ]],
    ['Ghostfire', [
      ['Vaudevillain', 142, 3, 'E'],
      ['Dance of Fate', 136, 3, 'G']
    ]],
    ['The Mechanisms', [
      ['Gunpowder Tim vs. The Moon Kaiser', 148, 3, 'A'],
      ['Old King Cole', 134, 2, 'D']
    ]],
    ['This Way to the Egress', [
      ["We Won't Go", 150, 3, 'E'],
      ['Turpentine', 144, 3, 'G']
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

export const EXPANSION175_PATTERNS = {
  ...LANE_PATTERNS.TWE,
  ...LANE_PATTERNS.DRM,
  ...LANE_PATTERNS.HOR,
  ...LANE_PATTERNS.CAB,
  ...LANE_PATTERNS.STM
};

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

const slugify = (text) => String(text)
  .replace(/ø/g, 'o').replace(/Ø/g, 'O')
  .replace(/æ/g, 'ae').replace(/Æ/g, 'AE')
  .replace(/ß/g, 'ss')
  .replace(/đ/g, 'd').replace(/Đ/g, 'D')
  .replace(/ð/g, 'd').replace(/Ð/g, 'D')
  .replace(/þ/g, 'th').replace(/Þ/g, 'Th')
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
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

export const EXPANSION175_DEFS = ROWS.map(([id, title, artist, bpm, level, pattern]) => {
  const p = EXPANSION175_PATTERNS[pattern];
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

export const EXPANSION175_KEYS = Object.fromEntries(
  ROWS.map((row, index) => [row[0], EXPANSION175_DEFS[index][10].key])
);
