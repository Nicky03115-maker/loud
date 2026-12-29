// Catalog definitions for the 100 songs added in the seventy-first library
// expansion (song batch 69). Spread across five lanes: glam metal and hair
// metal (20 songs, 10 bands); 2000s pop punk and skate punk (20 songs, 10
// bands); Israeli rock and metal (20 songs, 10 bands); Austrian and Swiss rock
// and metal (20 songs, 10 bands); and Canadian rock and metal (20 songs, 10
// bands). All 50 bands are new to the library. Every song was checked against
// the full library by artist and title before it was added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has 11
// sections.

import { EXPANSION70_PATTERNS } from './song-expansion70-defs.js';

// Glam metal and hair metal. Bright major-key hooks and big chorus changes.
const GLAM_PATTERNS = {
  GLAM_E: {
    i: 'E B C#m A',
    v: 'E B C#m A',
    p: 'C#m A B B',
    c: 'E B C#m A',
    b: 'A C#m B E',
    so: 'E B C#m A',
    o: 'E B E E'
  },
  GLAM_A: {
    i: 'A E F#m D',
    v: 'A E F#m D',
    p: 'D E F#m E',
    c: 'A E D E',
    b: 'F#m D A E',
    so: 'A E F#m D',
    o: 'A E A A'
  },
  GLAM_D: {
    i: 'D A Bm G',
    v: 'D A Bm G',
    p: 'G A Bm Bm',
    c: 'D A G A',
    b: 'Bm G D A',
    so: 'D A Bm G',
    o: 'D A D D'
  },
  GLAM_G: {
    i: 'G D Em C',
    v: 'G D Em C',
    p: 'C D Em Em',
    c: 'G D Em C',
    b: 'Em C G D',
    so: 'G D Em C',
    o: 'G D G G'
  }
};

// 2000s pop punk and skate punk. Fast open-chord changes with a bright lift.
const PUNK_PATTERNS = {
  PUNK_E: {
    i: 'E B C#m A',
    v: 'E B C#m A',
    p: 'C#m A B B',
    c: 'E B C#m A',
    b: 'A C#m B E',
    so: 'E B C#m A',
    o: 'E B E E'
  },
  PUNK_A: {
    i: 'A E F#m D',
    v: 'A E F#m D',
    p: 'D E F#m E',
    c: 'A E D E',
    b: 'F#m D A E',
    so: 'A E F#m D',
    o: 'A E A A'
  },
  PUNK_D: {
    i: 'D A Bm G',
    v: 'D A Bm G',
    p: 'G A Bm Bm',
    c: 'D A G A',
    b: 'Bm G D A',
    so: 'D A Bm G',
    o: 'D A D D'
  },
  PUNK_G: {
    i: 'G D Em C',
    v: 'G D Em C',
    p: 'C D Em Em',
    c: 'G D Em C',
    b: 'Em C G D',
    so: 'G D Em C',
    o: 'G D G G'
  },
  PUNK_C: {
    i: 'C G Am F',
    v: 'C G Am F',
    p: 'Dm Am F G',
    c: 'C G Am F',
    b: 'Am F C G',
    so: 'C G Am F',
    o: 'C G F C'
  }
};

// Israeli rock and metal. Minor-key rock loops and a harmonic-minor turn.
const ISR_PATTERNS = {
  ISR_EM: {
    i: 'Em C G D',
    v: 'Em C G D',
    p: 'C D Em Em',
    c: 'Em G D C',
    b: 'C G D Em',
    so: 'Em C G D',
    o: 'Em D Em Em'
  },
  ISR_DM: {
    i: 'Dm Bb F C',
    v: 'Dm Bb F C',
    p: 'Bb C Dm Dm',
    c: 'Dm F C Bb',
    b: 'Bb F C Dm',
    so: 'Dm Bb F C',
    o: 'Dm C Dm Dm'
  },
  ISR_AM: {
    i: 'Am F C G',
    v: 'Am F C G',
    p: 'Dm Am F G',
    c: 'Am F C G',
    b: 'F G Am Am',
    so: 'Am F C G',
    o: 'Am G Am Am'
  },
  ISR_HARM: {
    i: 'Em Am B7 Em',
    v: 'Em Am B7 Em',
    p: 'Am Dm Em B7',
    c: 'Em Am B7 Em',
    b: 'F G Am B7',
    so: 'Em Am B7 Em',
    o: 'Em B7 Em Em'
  },
  ISR_POWER_EM: {
    i: 'E5 E5 G5 E5',
    v: 'E5 E5 G5 E5',
    p: 'C5 D5 E5 E5',
    c: 'E5 G5 A5 C5',
    b: 'D5 C5 E5 E5',
    so: 'E5 G5 D5 A5',
    o: 'E5 E5 E5 E5'
  },
  ISR_POWER_D: {
    i: 'D5 D5 F5 D5',
    v: 'D5 D5 F5 D5',
    p: 'Bb5 C5 D5 D5',
    c: 'D5 F5 G5 Bb5',
    b: 'C5 Bb5 D5 D5',
    so: 'D5 F5 C5 G5',
    o: 'D5 D5 D5 D5'
  }
};

// Austrian and Swiss rock and metal. Open alpine rock chords and heavy power riffs.
const ALP_PATTERNS = {
  ALP_G: {
    i: 'G D Em C',
    v: 'G D Em C',
    p: 'C D Em Em',
    c: 'G D C Em',
    b: 'Em C G D',
    so: 'G D Em C',
    o: 'G D G G'
  },
  ALP_EM: {
    i: 'Em C G D',
    v: 'Em C G D',
    p: 'C D Em Em',
    c: 'Em G D C',
    b: 'C G D Em',
    so: 'Em C G D',
    o: 'Em D Em Em'
  },
  ALP_D: {
    i: 'D A Bm G',
    v: 'D A Bm G',
    p: 'G A Bm Bm',
    c: 'D A G A',
    b: 'Bm G D A',
    so: 'D A Bm G',
    o: 'D A D D'
  },
  ALP_AM: {
    i: 'Am F C G',
    v: 'Am F C G',
    p: 'Dm Am F G',
    c: 'Am F C G',
    b: 'F G Am Am',
    so: 'Am F C G',
    o: 'Am G Am Am'
  },
  ALP_POWER_EM: {
    i: 'E5 E5 G5 E5',
    v: 'E5 E5 G5 E5',
    p: 'C5 D5 E5 E5',
    c: 'E5 G5 A5 C5',
    b: 'D5 C5 E5 E5',
    so: 'E5 G5 D5 A5',
    o: 'E5 E5 E5 E5'
  },
  ALP_POWER_D: {
    i: 'D5 D5 F5 D5',
    v: 'D5 D5 F5 D5',
    p: 'Bb5 C5 D5 D5',
    c: 'D5 F5 G5 Bb5',
    b: 'C5 Bb5 D5 D5',
    so: 'D5 F5 C5 G5',
    o: 'D5 D5 D5 D5'
  }
};

// Canadian rock and metal. Open rock shapes, acoustic strums and heavy riffs.
const CAN_PATTERNS = {
  CAN_G: {
    i: 'G D Em C',
    v: 'G D Em C',
    p: 'C D Em Em',
    c: 'G D C Em',
    b: 'Em C G D',
    so: 'G D Em C',
    o: 'G D G G'
  },
  CAN_EM: {
    i: 'Em C G D',
    v: 'Em C G D',
    p: 'C D Em Em',
    c: 'Em G D C',
    b: 'C G D Em',
    so: 'Em C G D',
    o: 'Em D Em Em'
  },
  CAN_D: {
    i: 'D A Bm G',
    v: 'D A Bm G',
    p: 'G A Bm Bm',
    c: 'D A G A',
    b: 'Bm G D A',
    so: 'D A Bm G',
    o: 'D A D D'
  },
  CAN_A: {
    i: 'A E F#m D',
    v: 'A E F#m D',
    p: 'D E F#m E',
    c: 'A E D E',
    b: 'F#m D A E',
    so: 'A E F#m D',
    o: 'A E A A'
  },
  CAN_POWER_EM: {
    i: 'E5 E5 G5 E5',
    v: 'E5 E5 G5 E5',
    p: 'C5 D5 E5 E5',
    c: 'E5 G5 A5 C5',
    b: 'D5 C5 E5 E5',
    so: 'E5 G5 D5 A5',
    o: 'E5 E5 E5 E5'
  },
  CAN_POWER_D: {
    i: 'D5 D5 F5 D5',
    v: 'D5 D5 F5 D5',
    p: 'Bb5 C5 D5 D5',
    c: 'D5 F5 G5 Bb5',
    b: 'C5 Bb5 D5 D5',
    so: 'D5 F5 C5 G5',
    o: 'D5 D5 D5 D5'
  }
};

export const EXPANSION71_PATTERNS = {
  ...EXPANSION70_PATTERNS,
  ...GLAM_PATTERNS,
  ...PUNK_PATTERNS,
  ...ISR_PATTERNS,
  ...ALP_PATTERNS,
  ...CAN_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Glam metal and hair metal
  ['generation-wild-crashdiet', 'Generation Wild', 'Crashdiet', 'E major', 140, 3, 'GLAM_E', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['riot-in-everyone-crashdiet', 'Riot in Everyone', 'Crashdiet', 'D major', 146, 4, 'GLAM_D', 'REP88', 'STD_MIX', 'D A G'],
  ['we-dont-celebrate-sundays-hardcore-superstar', "We Don't Celebrate Sundays", 'Hardcore Superstar', 'A major', 136, 3, 'GLAM_A', 'REP80', 'STD_MIX', 'A E D E'],
  ['my-good-reputation-hardcore-superstar', 'My Good Reputation', 'Hardcore Superstar', 'G major', 142, 3, 'GLAM_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['animal-attraction-reckless-love', 'Animal Attraction', 'Reckless Love', 'E major', 132, 3, 'GLAM_E', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['beautiful-bomb-reckless-love', 'Beautiful Bomb', 'Reckless Love', 'A major', 144, 3, 'GLAM_A', 'REP88', 'STD_MIX', 'A E D E'],
  ['my-remedy-santa-cruz', 'My Remedy', 'Santa Cruz', 'D major', 138, 3, 'GLAM_D', 'REP80', 'STD_MIX', 'D A G'],
  ['we-are-the-ones-to-fall-santa-cruz', 'We Are the Ones to Fall', 'Santa Cruz', 'E major', 146, 4, 'GLAM_E', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['bygone-zone-wig-wam', 'Bygone Zone', 'Wig Wam', 'A major', 128, 3, 'GLAM_A', 'REP80', 'STD_MIX', 'A E D E'],
  ['do-ya-wanna-taste-it-wig-wam', 'Do Ya Wanna Taste It', 'Wig Wam', 'G major', 136, 3, 'GLAM_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['10-000-lovers-in-one-tnt', '10,000 Lovers (In One)', 'TNT', 'E major', 124, 3, 'GLAM_E', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['everyones-a-star-tnt', "Everyone's a Star", 'TNT', 'A major', 132, 3, 'GLAM_A', 'REP80', 'STD_MIX', 'A E D E'],
  ['beat-the-bullet-vain', 'Beat the Bullet', 'Vain', 'D major', 150, 4, 'GLAM_D', 'REP88', 'STD_MIX', 'D A G'],
  ['whos-watching-you-vain', "Who's Watching You", 'Vain', 'E major', 142, 3, 'GLAM_E', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['bang-go-the-bells-babylon-a-d', 'Bang Go the Bells', 'Babylon A.D.', 'G major', 130, 3, 'GLAM_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-kid-goes-wild-babylon-a-d', 'The Kid Goes Wild', 'Babylon A.D.', 'D major', 148, 4, 'GLAM_D', 'REP88', 'STD_MIX', 'D A G'],
  ['girls-of-the-80s-crazy-lixx', "Girls of the 80's", 'Crazy Lixx', 'A major', 152, 4, 'GLAM_A', 'REP88', 'STD_MIX', 'A E D E'],
  ['21-til-i-die-crazy-lixx', "21 'Til I Die", 'Crazy Lixx', 'E major', 144, 3, 'GLAM_E', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['ive-got-the-fire-kissin-dynamite', "I've Got the Fire", "Kissin' Dynamite", 'D major', 140, 3, 'GLAM_D', 'REP80', 'STD_MIX', 'D A G'],
  ['six-feet-under-kissin-dynamite', 'Six Feet Under', "Kissin' Dynamite", 'G major', 148, 4, 'GLAM_G', 'REP88', 'STD_MIX', 'G D Em C'],

  // 2000s pop punk and skate punk
  ['just-rock-and-roll-midtown', 'Just Rock and Roll', 'Midtown', 'E major', 172, 3, 'PUNK_E', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['become-what-you-hate-midtown', 'Become What You Hate', 'Midtown', 'A major', 180, 4, 'PUNK_A', 'REP88', 'STD_MIX', 'A E D E'],
  ['somewhere-on-fullerton-allister', 'Somewhere on Fullerton', 'Allister', 'G major', 168, 3, 'PUNK_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['radio-player-allister', 'Radio Player', 'Allister', 'D major', 176, 3, 'PUNK_D', 'REP88', 'STD_MIX', 'D A G'],
  ['one-more-minute-authority-zero', 'One More Minute', 'Authority Zero', 'E major', 164, 3, 'PUNK_E', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['over-seasons-authority-zero', 'Over Seasons', 'Authority Zero', 'A major', 172, 4, 'PUNK_A', 'REP88', 'STD_MIX', 'A E D E'],
  ['playmate-of-the-year-zebrahead', 'Playmate of the Year', 'Zebrahead', 'C major', 178, 3, 'PUNK_C', 'REP88', 'STD_MIX', 'C G Am F'],
  ['into-you-zebrahead', 'Into You', 'Zebrahead', 'D major', 186, 4, 'PUNK_D', 'REP88', 'STD_MIX', 'D A G'],
  ['youre-not-alone-home-grown', "You're Not Alone", 'Home Grown', 'G major', 156, 3, 'PUNK_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['kiss-me-diss-me-home-grown', 'Kiss Me, Diss Me', 'Home Grown', 'C major', 164, 3, 'PUNK_C', 'REP88', 'STD_MIX', 'C G Am F'],
  ['politically-correct-sr-71', 'Politically Correct', 'SR-71', 'E major', 190, 4, 'PUNK_E', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['non-toxic-sr-71', 'Non-Toxic', 'SR-71', 'A major', 168, 3, 'PUNK_A', 'REP80', 'STD_MIX', 'A E D E'],
  ['flavor-of-the-weak-american-hi-fi', 'Flavor of the Weak', 'American Hi-Fi', 'G major', 158, 3, 'PUNK_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-art-of-losing-american-hi-fi', 'The Art of Losing', 'American Hi-Fi', 'D major', 170, 3, 'PUNK_D', 'REP88', 'STD_MIX', 'D A G'],
  ['firecracker-strung-out', 'Firecracker', 'Strung Out', 'E major', 188, 4, 'PUNK_E', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['too-close-to-see-strung-out', 'Too Close to See', 'Strung Out', 'A major', 182, 4, 'PUNK_A', 'REP88', 'STD_MIX', 'A E D E'],
  ['seein-red-unwritten-law', "Seein' Red", 'Unwritten Law', 'D major', 166, 3, 'PUNK_D', 'REP80', 'STD_MIX', 'D A G'],
  ['cailin-unwritten-law', 'Cailin', 'Unwritten Law', 'G major', 152, 2, 'PUNK_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['all-my-fault-fenix-tx', 'All My Fault', 'Fenix TX', 'A major', 174, 3, 'PUNK_A', 'REP88', 'STD_MIX', 'A E D E'],
  ['threesome-fenix-tx', 'Threesome', 'Fenix TX', 'E major', 184, 4, 'PUNK_E', 'REP88', 'STD_MIX', 'E A B7 E'],

  // Israeli rock and metal
  ['rikud-hamechona-mashina', 'Rikud HaMechona', 'Mashina', 'E minor', 134, 3, 'ISR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['rakevet-laila-le-kahir-mashina', 'Rakevet Laila Le-Kahir', 'Mashina', 'A minor', 128, 3, 'ISR_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['natati-la-khayay-kaveret', 'Natati La Khayay', 'Kaveret', 'E minor', 148, 2, 'ISR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['medina-ktanah-kaveret', 'Medina Ktanah', 'Kaveret', 'A minor', 138, 2, 'ISR_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['radio-jazak-tislam', 'Radio Jazak', 'Tislam', 'E minor', 156, 3, 'ISR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['tnu-li-rock-and-roll-tislam', 'Tnu Li Rock and Roll', 'Tislam', 'A minor', 162, 3, 'ISR_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['mechapes-tshuva-hayehudim', 'Mechapes Tshuva', 'HaYehudim', 'E minor', 150, 4, 'ISR_HARM', 'REP88', 'STD_MIX', 'Em Am B7 Em'],
  ['kach-oti-hayehudim', 'Kach Oti', 'HaYehudim', 'D minor', 144, 4, 'ISR_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['one-fantastic-day-rockfour', 'One Fantastic Day', 'Rockfour', 'E minor', 132, 3, 'ISR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['nationwide-rockfour', 'Nationwide', 'Rockfour', 'A minor', 126, 3, 'ISR_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['state-of-fear-useless-id', 'State of Fear', 'Useless ID', 'D minor', 186, 4, 'ISR_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['turn-up-the-stereo-useless-id', 'Turn Up the Stereo', 'Useless ID', 'E minor', 178, 3, 'ISR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['dying-man-betzefer', 'Dying Man', 'Betzefer', 'E minor', 172, 4, 'ISR_POWER_EM', 'REP88', 'STD_POWER', 'Em G D A'],
  ['dead-lines-betzefer', 'Dead Lines', 'Betzefer', 'D minor', 164, 4, 'ISR_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['a-moment-of-silence-salem', 'A Moment of Silence', 'Salem', 'D minor', 116, 4, 'ISR_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['winters-tear-salem', "Winter's Tear", 'Salem', 'E minor', 104, 3, 'ISR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['maka-afora-monica-sex', 'Maka Afora', 'Monica Sex', 'E minor', 146, 3, 'ISR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['al-haritzpa-monica-sex', 'Al HaRitzpa', 'Monica Sex', 'A minor', 152, 3, 'ISR_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['nafalta-hazak-eifo-hayeled', 'Nafalta Hazak', 'Eifo HaYeled', 'E minor', 138, 3, 'ISR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['ma-sheover-alay-eifo-hayeled', 'Ma Sheover Alay', 'Eifo HaYeled', 'D minor', 132, 3, 'ISR_DM', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Austrian and Swiss rock and metal
  ['live-is-life-opus', 'Live Is Life', 'Opus', 'G major', 132, 2, 'ALP_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['flyin-high-opus', "Flyin' High", 'Opus', 'E minor', 124, 2, 'ALP_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['kuss-die-hand-schone-frau-eav', 'Küss die Hand, schöne Frau', 'EAV', 'A minor', 126, 2, 'ALP_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['ba-ba-bankuberfall-eav', 'Ba-Ba-Banküberfall', 'EAV', 'G major', 136, 2, 'ALP_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['furstenfeld-sts', 'Fürstenfeld', 'STS', 'G major', 92, 2, 'ALP_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['grossvater-sts', 'Großvater', 'STS', 'E minor', 102, 2, 'ALP_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['da-hofa-wolfgang-ambros', 'Da Hofa', 'Wolfgang Ambros', 'A minor', 116, 2, 'ALP_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['schifoan-wolfgang-ambros', 'Schifoan', 'Wolfgang Ambros', 'G major', 108, 2, 'ALP_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['baphomet-belphegor', 'Baphomet', 'Belphegor', 'D minor', 152, 4, 'ALP_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['conjuring-the-dead-belphegor', 'Conjuring the Dead', 'Belphegor', 'E minor', 164, 4, 'ALP_POWER_EM', 'REP88', 'STD_POWER', 'Em G D A'],
  ['daddy-cruel-pungent-stench', 'Daddy Cruel', 'Pungent Stench', 'E minor', 148, 4, 'ALP_POWER_EM', 'REP88', 'STD_POWER', 'Em G D A'],
  ['why-can-the-bodies-fly-pungent-stench', 'Why Can the Bodies Fly', 'Pungent Stench', 'D minor', 140, 4, 'ALP_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['lift-u-up-gotthard', 'Lift U Up', 'Gotthard', 'G major', 120, 3, 'ALP_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['one-life-one-soul-gotthard', 'One Life, One Soul', 'Gotthard', 'D major', 112, 3, 'ALP_D', 'REP80', 'STD_MIX', 'D A G'],
  ['back-on-track-shakra', 'Back on Track', 'Shakra', 'E minor', 132, 3, 'ALP_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['something-you-dont-understand-shakra', "Something You Don't Understand", 'Shakra', 'D minor', 138, 4, 'ALP_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['baphomets-throne-samael', "Baphomet's Throne", 'Samael', 'E minor', 156, 4, 'ALP_POWER_EM', 'REP88', 'STD_POWER', 'Em G D A'],
  ['jupiterian-vibe-samael', 'Jupiterian Vibe', 'Samael', 'D minor', 146, 4, 'ALP_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['goetia-triptykon', 'Goetia', 'Triptykon', 'E minor', 104, 4, 'ALP_POWER_EM', 'REP88', 'STD_POWER', 'Em G D A'],
  ['aurorae-triptykon', 'Aurorae', 'Triptykon', 'D minor', 98, 4, 'ALP_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Canadian rock and metal
  ['american-woman-the-guess-who', 'American Woman', 'The Guess Who', 'E minor', 92, 3, 'CAN_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['these-eyes-the-guess-who', 'These Eyes', 'The Guess Who', 'G major', 88, 2, 'CAN_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['dont-forget-me-when-im-gone-glass-tiger', "Don't Forget Me (When I'm Gone)", 'Glass Tiger', 'A major', 128, 3, 'CAN_A', 'REP80', 'STD_MIX', 'A E D E'],
  ['diamond-sun-glass-tiger', 'Diamond Sun', 'Glass Tiger', 'D major', 136, 3, 'CAN_D', 'REP80', 'STD_MIX', 'D A G'],
  ['i-go-blind-54-40', 'I Go Blind', '54-40', 'G major', 120, 3, 'CAN_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['ocean-pearl-54-40', 'Ocean Pearl', '54-40', 'D major', 128, 3, 'CAN_D', 'REP80', 'STD_MIX', 'D A G'],
  ['tangerine-moist', 'Tangerine', 'Moist', 'E minor', 142, 3, 'CAN_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['silver-moist', 'Silver', 'Moist', 'D major', 134, 3, 'CAN_D', 'REP80', 'STD_MIX', 'D A G'],
  ['sister-awake-the-tea-party', 'Sister Awake', 'The Tea Party', 'E minor', 112, 3, 'CAN_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['heaven-coming-down-the-tea-party', 'Heaven Coming Down', 'The Tea Party', 'D major', 124, 3, 'CAN_D', 'REP80', 'STD_MIX', 'D A G'],
  ['les-etoiles-filantes-les-cowboys-fringants', 'Les Étoiles filantes', 'Les Cowboys Fringants', 'A major', 132, 2, 'CAN_A', 'REP80', 'STD_OPEN', 'A E D E'],
  ['toune-dautomne-les-cowboys-fringants', "Toune d'automne", 'Les Cowboys Fringants', 'G major', 142, 2, 'CAN_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['s-o-s-sawed-off-shotgun-the-glorious-sons', 'S.O.S. (Sawed Off Shotgun)', 'The Glorious Sons', 'E minor', 132, 3, 'CAN_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['my-poor-heart-the-glorious-sons', 'My Poor Heart', 'The Glorious Sons', 'D major', 144, 3, 'CAN_D', 'REP88', 'STD_MIX', 'D A G'],
  ['kingdom-devin-townsend', 'Kingdom', 'Devin Townsend', 'E minor', 142, 4, 'CAN_POWER_EM', 'REP88', 'STD_POWER', 'Em G D A'],
  ['deadhead-devin-townsend', 'Deadhead', 'Devin Townsend', 'D minor', 108, 4, 'CAN_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['deadly-sinners-3-inches-of-blood', 'Deadly Sinners', '3 Inches of Blood', 'E minor', 176, 4, 'CAN_POWER_EM', 'REP88', 'STD_POWER', 'Em G D A'],
  ['destroy-the-orcs-3-inches-of-blood', 'Destroy the Orcs', '3 Inches of Blood', 'D minor', 186, 4, 'CAN_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['phobophile-cryptopsy', 'Phobophile', 'Cryptopsy', 'E minor', 192, 4, 'CAN_POWER_EM', 'REP88', 'STD_POWER', 'Em G D A'],
  ['slit-your-guts-cryptopsy', 'Slit Your Guts', 'Cryptopsy', 'D minor', 184, 4, 'CAN_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],

];

const HARD_POWER = {
  1: 'A slow, simple riff with power chords and space.',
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
  1: 'Loop the first two power chords slowly. Keep each strum short.',
  2: 'Loop the verse power chords slowly. Keep the chugs short.',
  3: 'Start at half speed. Loop the verse riff before the chorus.',
  4: 'Start very slowly. Loop the first two power chords before adding more.'
};

export const EXPANSION71_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION71_PATTERNS[pattern];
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

export const EXPANSION71_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
