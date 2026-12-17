// Catalog definitions for the 41 Christmas songs added in the twenty-third library expansion.
// 21 rock and metal Christmas songs plus 20 classic carols and easy acoustic Christmas songs.
// None of these songs matched an existing library entry by title and artist.
// Songs are normal library entries. There is no separate Christmas tab or list.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Capo notes are stated where a capo is used. Chart notes also state the original tuning.
// Every chord name used here exists in the chord library or the standard barre/power shapes.
// Chords only. No lyrics or words.

export const EXPANSION23_PATTERNS = {
  // Rock and metal Christmas songs
  TS_HEAVY: { i: 'E5 E5 D5 E5', v: 'E5 E5 G5 E5', p: 'D5 D5 A5 A5', c: 'E5 G5 A5 B5', b: 'C5 G5 D5 E5', so: 'E5 G5 A5 E5', o: 'E5 E5 E5 E5' },
  TS_FAITH: { i: 'G5 D5 G5 D5', v: 'G5 D5 C5 G5', p: 'C5 D5 G5 G5', c: 'G5 D5 C5 G5', b: 'E5 C5 D5 D5', so: 'G5 D5 C5 G5', o: 'G5 G5 G5 G5' },
  TSO: { i: 'E5 E5 D5 E5', v: 'E5 G5 D5 A5', p: 'C5 D5 E5 E5', c: 'E5 G5 D5 A5', b: 'C5 G5 D5 E5', so: 'E5 G5 A5 B5', o: 'E5 E5 E5 E5' },
  MISTRESS: { i: 'E5 E5 D5 A5', v: 'E5 D5 A5 E5', p: 'A5 A5 E5 E5', c: 'E5 G5 A5 D5', b: 'A5 G5 E5 E5', so: 'E5 D5 A5 G5', o: 'E5 E5 E5 E5' },
  RUN_LEMMY: { i: 'A D A E', v: 'A D A E', p: 'D D A A', c: 'A D E A', b: 'D A E A', so: 'D A E A', o: 'A A A A' },
  DECK_HALFORD: { i: 'D5 D5 G5 D5', v: 'D5 G5 D5 A5', p: 'G5 A5 D5 D5', c: 'D5 G5 A5 D5', b: 'G5 D5 A5 A5', so: 'D5 G5 A5 D5', o: 'D5 D5 D5 D5' },
  KIDNAP: { i: 'D5 D5 F5 C5', v: 'D5 F5 C5 D5', p: 'Bb5 C5 D5 D5', c: 'D5 F5 G5 A5', b: 'F5 C5 D5 D5', so: 'D5 F5 C5 G5', o: 'D5 D5 D5 D5' },
  RAMONES: { i: 'A5 A5 D5 A5', v: 'A5 D5 A5 E5', p: 'D5 E5 A5 A5', c: 'A5 D5 E5 A5', b: 'D5 A5 E5 E5', so: 'A5 D5 A5 E5', o: 'A5 A5 A5 A5' },
  BLINK: { i: 'D5 A5 G5 D5', v: 'D5 A5 G5 D5', p: 'G5 A5 D5 D5', c: 'D5 G5 A5 D5', b: 'G5 A5 D5 D5', so: 'D5 A5 G5 A5', o: 'D5 D5 D5 D5' },
  BAD_RELIGION: { i: 'G5 D5 G5 D5', v: 'G5 D5 G5 D5', p: 'C5 D5 G5 G5', c: 'G5 D5 C5 G5', b: 'E5 C5 D5 D5', so: 'G5 D5 C5 G5', o: 'G5 G5 G5 G5' },
  POGUES: { i: 'D G A D', v: 'D G A D', p: 'Bm G D A', c: 'D G A D', b: 'G D A A', so: 'D G A D', o: 'D G A D' },
  KINKS: { i: 'C F G C', v: 'C F G C', p: 'F G C C', c: 'C F G C', b: 'F C G G', so: 'C F G C', o: 'C F G C' },
  SLADE: { i: 'A D A E', v: 'A D A E', p: 'D A E E', c: 'A D E A', b: 'D A E E', so: 'A D A E', o: 'A D A A' },
  WIZZARD: { i: 'D G A D', v: 'D G A D', p: 'G A D D', c: 'D G A D', b: 'G D A A', so: 'D G A D', o: 'D G A D' },
  DARKNESS: { i: 'E A E B', v: 'E A B E', p: 'C#m A B B', c: 'E A B C#m', b: 'A E B B', so: 'E A E B', o: 'E A B E' },
  QUEEN: { i: 'C G Am F', v: 'C G Am F', p: 'Dm G C C', c: 'C G Am F', b: 'F C G G', so: 'C G Am F', o: 'C G F C' },
  LENNON: { i: 'A Bm E A', v: 'A Bm E A', p: 'D E A A', c: 'A Bm E A', b: 'D A E E', so: 'A Bm E A', o: 'A E A A' },
  BAND_AID: { i: 'C G F C', v: 'C G Am F', p: 'F G C C', c: 'C G F C', b: 'F C G G', so: 'C G F C', o: 'C G F C' },
  RUN_CHUCK: { i: 'A D A E', v: 'A D E A', p: 'D A E E', c: 'A D A E', b: 'D A E A', so: 'A D A E', o: 'A E A A' },
  ELVIS: { i: 'D G D A', v: 'D G D A', p: 'G D A A', c: 'D G A D', b: 'G D A A', so: 'D G D A', o: 'D A D D' },
  FELIZ: { i: 'A D E A', v: 'A D E A', p: 'D E A A', c: 'A D E A', b: 'D A E E', so: 'A D E A', o: 'A E A A' },

  // Classic carols and easy open-chord acoustic Christmas songs
  JINGLE: { i: 'G C G D', v: 'G C G D', p: 'C G D D', c: 'G C D G', b: 'C G D D', o: 'G C G G' },
  SILENT: { i: 'G C G D', v: 'G G C G', p: 'C G D G', c: 'G D G C', b: 'C G D D', o: 'G C G G' },
  DECK: { i: 'D D G D', v: 'D G D A', p: 'G D A D', c: 'D G D A', b: 'G A D D', o: 'D A D D' },
  AWAY: { i: 'G C G D', v: 'G C G D', p: 'C G D G', c: 'G C D G', b: 'C G D D', o: 'G C G G' },
  OTREE: { i: 'C C F C', v: 'C F C G', p: 'F C G C', c: 'C F G C', b: 'F G C C', o: 'C F C C' },
  WISH: { i: 'G C G D', v: 'G C G D', p: 'C G D G', c: 'G C D G', b: 'C G D D', o: 'G C G G' },
  JOY: { i: 'D D A D', v: 'D G D A', p: 'G D A D', c: 'D G A D', b: 'G D A A', o: 'D G D D' },
  HARK: { i: 'G C G D', v: 'G C G D', p: 'C G D G', c: 'G C D G', b: 'C G D D', o: 'G C G G' },
  FAITH: { i: 'G D G C', v: 'G D Em C', p: 'D G C G', c: 'G D C G', b: 'Em C D D', o: 'G C G G' },
  NOEL: { i: 'C G Am F', v: 'C G Am F', p: 'F C G G', c: 'C F G C', b: 'Am F C G', o: 'C G C C' },
  JBR: { i: 'A D A E', v: 'A D E A', p: 'D A E E', c: 'A D E A', b: 'D A E E', o: 'A E A A' },
  ROCKIN: { i: 'C F C G', v: 'C F C G', p: 'F C G G', c: 'C F G C', b: 'F C G G', o: 'C F C C' },
  FROSTY: { i: 'C C F C', v: 'C F C G', p: 'F C G G', c: 'C F G C', b: 'F C G G', o: 'C F C C' },
  RUDOLPH: { i: 'G C G D', v: 'G C G D', p: 'C G D G', c: 'G C D G', b: 'C G D D', o: 'G C G G' },
  SANTA: { i: 'A D A E', v: 'A D A E', p: 'D A E E', c: 'A D E A', b: 'D A E E', o: 'A E A A' },
  DRUM: { i: 'G G C G', v: 'G G C G', p: 'C G D D', c: 'G C D G', b: 'C G D D', o: 'G C G G' },
  BEGIN: { i: 'C G F C', v: 'C G F C', p: 'F G C C', c: 'C F G C', b: 'F C G G', o: 'C G C C' },
  WINTER: { i: 'G G C G', v: 'G C G D', p: 'C G D G', c: 'G C D G', b: 'C G D D', o: 'G C G G' },
  WHITE: { i: 'C G F C', v: 'C G Am F', p: 'F C G G', c: 'C F G C', b: 'F C G G', o: 'C G F C' },
  LASTX: { i: 'C G Am F', v: 'C G Am F', p: 'F G C C', c: 'C G Am F', b: 'F G Am G', o: 'C G Am F' }
};

// [id, title, artist, key, bpm, level, pattern, repeat, chart note key, easy chords, capo note, kind]
const ROWS = [
  // Rock and metal Christmas songs (21)
  ['heavy-metal-christmas-twisted-sister', 'Heavy Metal Christmas', 'Twisted Sister', 'E minor', 140, 3, 'TS_HEAVY', 'REP80', 'ORIG_EB', 'Em G D A', '', 'rock'],
  ['o-come-all-ye-faithful-twisted-sister', 'O Come All Ye Faithful', 'Twisted Sister', 'G major', 132, 3, 'TS_FAITH', 'REP80', 'ORIG_EB', 'G D C Em', '', 'rock'],
  ['christmas-eve-sarajevo-12-24-trans-siberian-orchestra', 'Christmas Eve/Sarajevo 12/24', 'Trans-Siberian Orchestra', 'E minor', 152, 4, 'TSO', 'REP88', 'STD_ROCK', 'Em G D A', '', 'rock'],
  ['mistress-for-christmas-acdc', 'Mistress for Christmas', 'AC/DC', 'E major', 118, 3, 'MISTRESS', 'REP80', 'STD_ROCK', 'Em G D A', '', 'rock'],
  ['run-rudolph-run-lemmy-dave-grohl-billy-gibbons', 'Run Rudolph Run', 'Lemmy, Dave Grohl & Billy Gibbons', 'A major', 150, 3, 'RUN_LEMMY', 'REP80', 'STD_MIX', 'A D E A', '', 'rock'],
  ['deck-the-halls-rob-halford', 'Deck the Halls', 'Rob Halford', 'D major', 148, 3, 'DECK_HALFORD', 'REP80', 'STD_ROCK', 'D G A D', '', 'rock'],
  ['kidnap-the-sandy-claws-korn', 'Kidnap the Sandy Claws', 'Korn', 'D minor', 110, 3, 'KIDNAP', 'REP80', 'ORIG_LOW', 'Dm F C G', '', 'rock'],
  ['merry-christmas-i-dont-want-to-fight-tonight-ramones', "Merry Christmas (I Don't Want to Fight Tonight)", 'Ramones', 'A major', 138, 2, 'RAMONES', 'REP80', 'STD_ROCK', 'A D E A', '', 'rock'],
  ['happy-holidays-you-bastard-blink-182', 'Happy Holidays, You Bastard', 'blink-182', 'D major', 200, 3, 'BLINK', 'REP_SHORT', 'STD_ROCK', 'D A G D', '', 'rock'],
  ['o-come-all-ye-faithful-bad-religion', 'O Come All Ye Faithful', 'Bad Religion', 'G major', 170, 3, 'BAD_RELIGION', 'REP88', 'STD_ROCK', 'G D C Em', '', 'rock'],
  ['fairytale-of-new-york-the-pogues', 'Fairytale of New York', 'The Pogues feat. Kirsty MacColl', 'D major', 112, 3, 'POGUES', 'REP80', 'STD_MIX', 'D G A Em', '', 'rock'],
  ['father-christmas-the-kinks', 'Father Christmas', 'The Kinks', 'C major', 138, 2, 'KINKS', 'REP80', 'STD_MIX', 'C F G C', '', 'rock'],
  ['merry-xmas-everybody-slade', 'Merry Xmas Everybody', 'Slade', 'A major', 130, 2, 'SLADE', 'REP80', 'STD_OPEN', 'A D E A', '', 'rock'],
  ['i-wish-it-could-be-christmas-everyday-wizzard', 'I Wish It Could Be Christmas Everyday', 'Wizzard', 'D major', 140, 2, 'WIZZARD', 'REP80', 'STD_OPEN', 'D G A D', '', 'rock'],
  ['christmas-time-dont-let-the-bells-end-the-darkness', "Christmas Time (Don't Let the Bells End)", 'The Darkness', 'E major', 128, 3, 'DARKNESS', 'REP80', 'STD_MIX', 'E A B7 E', '', 'rock'],
  ['thank-god-its-christmas-queen', "Thank God It's Christmas", 'Queen', 'C major', 104, 2, 'QUEEN', 'REP80', 'STD_OPEN', 'C G Am F', '', 'rock'],
  ['happy-xmas-war-is-over-john-lennon', 'Happy Xmas (War Is Over)', 'John Lennon', 'A major', 76, 2, 'LENNON', 'REP80', 'STD_MIX', 'A D E A', '', 'rock'],
  ['do-they-know-its-christmas-band-aid', "Do They Know It's Christmas?", 'Band Aid', 'C major', 115, 2, 'BAND_AID', 'REP80', 'STD_OPEN', 'C G F C', '', 'rock'],
  ['run-rudolph-run-chuck-berry', 'Run Rudolph Run', 'Chuck Berry', 'A major', 158, 3, 'RUN_CHUCK', 'REP80', 'STD_MIX', 'A D E A', '', 'rock'],
  ['blue-christmas-elvis-presley', 'Blue Christmas', 'Elvis Presley', 'D major', 96, 2, 'ELVIS', 'REP80', 'STD_OPEN', 'D G A D', '', 'rock'],
  ['feliz-navidad-jose-feliciano', 'Feliz Navidad', 'José Feliciano', 'A major', 140, 2, 'FELIZ', 'REP80', 'STD_OPEN', 'A D E A', '', 'rock'],

  // Classic carols and easy open-chord acoustic Christmas songs (20)
  ['jingle-bells-traditional', 'Jingle Bells', 'Traditional', 'G major', 120, 1, 'JINGLE', 'CAROL', 'CAROL', 'G C D G', '', 'carol'],
  ['silent-night-traditional', 'Silent Night', 'Traditional', 'G major', 72, 1, 'SILENT', 'CAROL', 'CAROL', 'G C D G', '', 'carol'],
  ['deck-the-halls-traditional', 'Deck the Halls', 'Traditional', 'D major', 132, 1, 'DECK', 'CAROL', 'CAROL', 'D G A D', '', 'carol'],
  ['away-in-a-manger-traditional', 'Away in a Manger', 'Traditional', 'G major', 84, 1, 'AWAY', 'CAROL', 'CAROL', 'G C D G', '', 'carol'],
  ['o-christmas-tree-traditional', 'O Christmas Tree', 'Traditional', 'C major', 112, 1, 'OTREE', 'CAROL', 'CAROL', 'C F G C', '', 'carol'],
  ['we-wish-you-a-merry-christmas-traditional', 'We Wish You a Merry Christmas', 'Traditional', 'G major', 120, 1, 'WISH', 'CAROL', 'CAROL', 'G C D G', '', 'carol'],
  ['joy-to-the-world-traditional', 'Joy to the World', 'Traditional', 'D major', 100, 1, 'JOY', 'CAROL', 'CAROL', 'D G A D', '', 'carol'],
  ['hark-the-herald-angels-sing-traditional', 'Hark! The Herald Angels Sing', 'Traditional', 'G major', 108, 1, 'HARK', 'CAROL', 'CAROL', 'G C D G', '', 'carol'],
  ['o-come-all-ye-faithful-traditional', 'O Come All Ye Faithful', 'Traditional', 'G major', 96, 1, 'FAITH', 'CAROL', 'CAROL', 'G D Em C', '', 'carol'],
  ['the-first-noel-traditional', 'The First Noel', 'Traditional', 'C major', 88, 1, 'NOEL', 'CAROL', 'CAROL', 'C G Am F', '', 'carol'],
  ['jingle-bell-rock-bobby-helms', 'Jingle Bell Rock', 'Bobby Helms', 'A major', 126, 2, 'JBR', 'CAROL', 'OPEN_SONG', 'A D E A', '', 'carol'],
  ['rockin-around-the-christmas-tree-brenda-lee', "Rockin' Around the Christmas Tree", 'Brenda Lee', 'C major', 140, 2, 'ROCKIN', 'CAROL', 'OPEN_SONG', 'C F G C', '', 'carol'],
  ['frosty-the-snowman-gene-autry', 'Frosty the Snowman', 'Gene Autry', 'C major', 112, 1, 'FROSTY', 'CAROL', 'OPEN_SONG', 'C F G C', '', 'carol'],
  ['rudolph-the-red-nosed-reindeer-gene-autry', 'Rudolph the Red-Nosed Reindeer', 'Gene Autry', 'G major', 120, 1, 'RUDOLPH', 'CAROL', 'OPEN_SONG', 'G C D G', '', 'carol'],
  ['santa-claus-is-comin-to-town-jackson-5', "Santa Claus Is Comin' to Town", 'Jackson 5', 'A major', 132, 2, 'SANTA', 'CAROL', 'OPEN_SONG', 'A D E A', '', 'carol'],
  ['little-drummer-boy-traditional', 'Little Drummer Boy', 'Traditional', 'G major', 96, 1, 'DRUM', 'CAROL', 'CAROL', 'G C D G', '', 'carol'],
  ['its-beginning-to-look-a-lot-like-christmas-bing-crosby', "It's Beginning to Look a Lot Like Christmas", 'Bing Crosby', 'C major', 116, 2, 'BEGIN', 'CAROL', 'OPEN_SONG', 'C F G C', '', 'carol'],
  ['winter-wonderland-dean-martin', 'Winter Wonderland', 'Dean Martin', 'G major', 120, 1, 'WINTER', 'CAROL', 'OPEN_SONG', 'G C D G', '', 'carol'],
  ['white-christmas-bing-crosby', 'White Christmas', 'Bing Crosby', 'C major', 86, 1, 'WHITE', 'CAROL', 'OPEN_SONG', 'C G Am F', '', 'carol'],
  ['last-christmas-wham', 'Last Christmas', 'Wham!', 'D major', 108, 2, 'LASTX', 'CAROL', 'CAPO2_D', 'C G Am F', 'Put a capo on fret 2. Play the C, G, Am and F shapes below the capo. They sound in D major.', 'carol']
];

const HARD_POWER = {
  1: 'A slow, heavy riff with simple power chords.',
  2: 'A steady rock riff with tight power chords.',
  3: 'A fast, driving riff with strict timing.',
  4: 'Very fast power chords with sharp changes and stamina.'
};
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
const LEARN_POWER = {
  1: 'Chug the first power chord slowly. Add the next chord when ready.',
  2: 'Loop the verse power chords slowly. Keep the chugs short.',
  3: 'Start at half speed. Loop the verse riff before the chorus.',
  4: 'Start very slowly. Loop the first two power chords before adding more.'
};

export const EXPANSION23_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy, capo = '', kind = 'rock']) => {
  const p = EXPANSION23_PATTERNS[pattern];
  if (!p) throw new Error(`Unknown pattern in ${id}: ${pattern}`);
  const mainProg = `${p.v} | ${p.p} | ${p.c} | ${p.v}`;
  const power = p.i.trim().split(/\s+/).every((token) => token.endsWith('5'));
  return [
    id, title, artist, 'standard', level, mainProg, easy, bpm,
    (power ? HARD_POWER : HARD_OPEN)[level],
    (power ? LEARN_POWER : LEARN_OPEN)[level],
    { key, pattern, repeat, note, kind, ...(capo ? { capo } : {}) }
  ];
});

export const EXPANSION23_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
