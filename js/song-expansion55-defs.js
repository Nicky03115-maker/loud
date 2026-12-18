// Catalog definitions for the 100 songs added in the fifty-fifth library
// expansion (song batch 53). Spread across five lanes, ten bands and two songs
// each: blues legends deeper cuts; 2000s post-grunge and hard rock radio;
// groove metal and industrial rock; reggae rock and sun-baked ska punk; and
// Viking and folk metal deeper cuts. 16 bands are new to the library and 34 bands add deeper cuts. Every song was checked against
// the full library by title and artist before it was added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chart has
// 11 sections.

import { EXPANSION54_PATTERNS } from './song-expansion54-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION55_PATTERNS = EXPANSION54_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Blues legends deeper cuts
  ['me-and-the-devil-blues-robert-johnson', 'Me and the Devil Blues', 'Robert Johnson', 'A major', 72, 2, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['love-in-vain-robert-johnson', 'Love in Vain', 'Robert Johnson', 'D major', 78, 2, 'BluesD', 'REP80', 'STD_MIX', 'D G A D'],
  ['rollin-stone-muddy-waters', "Rollin' Stone", 'Muddy Waters', 'E major', 76, 2, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['got-my-mojo-working-muddy-waters', 'Got My Mojo Working', 'Muddy Waters', 'E major', 124, 3, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['spoonful-howlin-wolf', 'Spoonful', "Howlin' Wolf", 'E major', 68, 2, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['back-door-man-howlin-wolf', 'Back Door Man', "Howlin' Wolf", 'A major', 92, 3, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['every-day-i-have-the-blues-b-b-king', 'Every Day I Have the Blues', 'B.B. King', 'A major', 96, 2, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['sweet-little-angel-b-b-king', 'Sweet Little Angel', 'B.B. King', 'A major', 66, 2, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['first-time-i-met-the-blues-buddy-guy', 'First Time I Met the Blues', 'Buddy Guy', 'E major', 74, 3, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['my-time-after-awhile-buddy-guy', 'My Time After Awhile', 'Buddy Guy', 'A major', 88, 3, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['ill-play-the-blues-for-you-albert-king', "I'll Play the Blues for You", 'Albert King', 'A major', 76, 2, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['oh-pretty-woman-albert-king', 'Oh, Pretty Woman', 'Albert King', 'G major', 96, 2, 'BluesG', 'REP80', 'STD_MIX', 'G C D G'],
  ['the-stumble-freddie-king', 'The Stumble', 'Freddie King', 'E major', 118, 3, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['have-you-ever-loved-a-woman-freddie-king', 'Have You Ever Loved a Woman', 'Freddie King', 'D major', 68, 3, 'BluesD', 'REP80', 'STD_MIX', 'D G A D'],
  ['one-bourbon-one-scotch-one-beer-john-lee-hooker', 'One Bourbon, One Scotch, One Beer', 'John Lee Hooker', 'E major', 96, 2, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['im-in-the-mood-john-lee-hooker', "I'm in the Mood", 'John Lee Hooker', 'E major', 72, 2, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['death-letter-son-house', 'Death Letter', 'Son House', 'G major', 84, 2, 'BluesG', 'REP80', 'STD_MIX', 'G C D G'],
  ['grinnin-in-your-face-son-house', "Grinnin' in Your Face", 'Son House', 'G major', 64, 2, 'BluesG', 'REP80', 'STD_MIX', 'G C D G'],
  ['meet-me-in-the-city-junior-kimbrough', 'Meet Me in the City', 'Junior Kimbrough', 'E major', 88, 2, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['done-got-old-junior-kimbrough', 'Done Got Old', 'Junior Kimbrough', 'D major', 68, 2, 'BluesD', 'REP80', 'STD_MIX', 'D G A D'],

  // 2000s post-grunge and hard rock radio
  ['cyanide-sweet-tooth-suicide-shinedown', 'Cyanide Sweet Tooth Suicide', 'Shinedown', 'E minor', 152, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['ill-follow-you-shinedown', "I'll Follow You", 'Shinedown', 'D major', 108, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['walk-away-from-the-sun-seether', 'Walk Away from the Sun', 'Seether', 'E minor', 148, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['buried-in-the-sand-seether', 'Buried in the Sand', 'Seether', 'D minor', 136, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['shallow-bay-breaking-benjamin', 'Shallow Bay', 'Breaking Benjamin', 'D minor', 148, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['hopeless-breaking-benjamin', 'Hopeless', 'Breaking Benjamin', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['time-and-time-again-papa-roach', 'Time and Time Again', 'Papa Roach', 'E minor', 164, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['still-swingin-papa-roach', "Still Swingin'", 'Papa Roach', 'D minor', 152, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['family-system-chevelle', 'Family System', 'Chevelle', 'D minor', 144, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['joyride-omen-chevelle', 'Joyride (Omen)', 'Chevelle', 'E minor', 152, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['10-000-horses-candlebox', '10,000 Horses', 'Candlebox', 'G major', 132, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['happy-pills-candlebox', 'Happy Pills', 'Candlebox', 'D major', 124, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['fritzs-corner-local-h', "Fritz's Corner", 'Local H', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['mayonnaise-and-malaise-local-h', 'Mayonnaise and Malaise', 'Local H', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['innocence-fuel', 'Innocence', 'Fuel', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['sunburn-fuel', 'Sunburn', 'Fuel', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['spleen-staind', 'Spleen', 'Staind', 'D minor', 148, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['a-flat-staind', 'A Flat', 'Staind', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['let-you-down-three-days-grace', 'Let You Down', 'Three Days Grace', 'E minor', 144, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['take-me-under-three-days-grace', 'Take Me Under', 'Three Days Grace', 'D minor', 156, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Groove metal and industrial rock
  ['slaughter-in-the-vatican-exhorder', 'Slaughter in the Vatican', 'Exhorder', 'D minor', 144, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['desecrator-exhorder', 'Desecrator', 'Exhorder', 'E minor', 152, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['the-burning-red-machine-head', 'The Burning Red', 'Machine Head', 'E minor', 140, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['beautiful-mourning-machine-head', 'Beautiful Mourning', 'Machine Head', 'D minor', 132, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['zero-signal-fear-factory', 'Zero Signal', 'Fear Factory', 'D minor', 148, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['linchpin-fear-factory', 'Linchpin', 'Fear Factory', 'E minor', 156, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['pure-hatred-chimaira', 'Pure Hatred', 'Chimaira', 'E minor', 164, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['down-again-chimaira', 'Down Again', 'Chimaira', 'D minor', 152, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['black-label-lamb-of-god', 'Black Label', 'Lamb of God', 'D minor', 168, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['omerta-lamb-of-god', 'Omerta', 'Lamb of God', 'E minor', 172, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['message-in-blood-pantera', 'Message in Blood', 'Pantera', 'E minor', 156, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['clash-with-reality-pantera', 'Clash with Reality', 'Pantera', 'D minor', 148, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['whose-fist-is-this-anyway-prong', 'Whose Fist Is This Anyway?', 'Prong', 'D minor', 144, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['rude-awakening-prong', 'Rude Awakening', 'Prong', 'E minor', 136, 3, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['senor-limpio-corrosion-of-conformity', 'Senor Limpio', 'Corrosion of Conformity', 'D minor', 116, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['king-of-the-rotten-corrosion-of-conformity', 'King of the Rotten', 'Corrosion of Conformity', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['asthmatic-spineshank', 'Asthmatic', 'Spineshank', 'D minor', 160, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['cyanide-2600-spineshank', 'Cyanide 2600', 'Spineshank', 'E minor', 168, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['wisconsin-death-trip-static-x', 'Wisconsin Death Trip', 'Static-X', 'D minor', 152, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['structural-defect-static-x', 'Structural Defect', 'Static-X', 'E minor', 164, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],

  // Reggae rock and sun-baked ska punk
  ['giddy-up-katchafire', 'Giddy Up', 'Katchafire', 'G major', 84, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['say-what-youre-thinking-katchafire', "Say What You're Thinking", 'Katchafire', 'D major', 88, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['cool-down-kolohe-kai', 'Cool Down', 'Kolohe Kai', 'G major', 78, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['ehu-girl-kolohe-kai', 'Ehu Girl', 'Kolohe Kai', 'D major', 82, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['love-vibration-the-green', 'Love Vibration', 'The Green', 'E minor', 88, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['its-not-easy-the-green', "It's Not Easy", 'The Green', 'D major', 84, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['wade-in-your-water-common-kings', 'Wade in Your Water', 'Common Kings', 'G major', 88, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['24-7-common-kings', '24/7', 'Common Kings', 'D major', 92, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['got-my-heart-iration', 'Got My Heart', 'Iration', 'E minor', 96, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['falling-iration', 'Falling', 'Iration', 'D major', 92, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['dawn-of-time-tribal-seeds', 'Dawn of Time', 'Tribal Seeds', 'E minor', 90, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-harvest-tribal-seeds', 'The Harvest', 'Tribal Seeds', 'G major', 84, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['smokin-love-stick-figure', "Smokin' Love", 'Stick Figure', 'D major', 90, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['weight-of-sound-stick-figure', 'Weight of Sound', 'Stick Figure', 'E minor', 96, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['closer-to-the-sun-slightly-stoopid', 'Closer to the Sun', 'Slightly Stoopid', 'G major', 88, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['collie-man-slightly-stoopid', 'Collie Man', 'Slightly Stoopid', 'D major', 84, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['lay-me-down-dirty-heads', 'Lay Me Down', 'Dirty Heads', 'E minor', 92, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['cabin-by-the-sea-dirty-heads', 'Cabin by the Sea', 'Dirty Heads', 'G major', 86, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['safe-and-sound-rebelution', 'Safe and Sound', 'Rebelution', 'G major', 90, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['courage-to-grow-rebelution', 'Courage to Grow', 'Rebelution', 'D major', 88, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],

  // Viking and folk metal deeper cuts
  ['guardians-of-asgaard-amon-amarth', 'Guardians of Asgaard', 'Amon Amarth', 'D minor', 156, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-pursuit-of-vikings-amon-amarth', 'The Pursuit of Vikings', 'Amon Amarth', 'E minor', 168, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['token-of-time-ensiferum', 'Token of Time', 'Ensiferum', 'E minor', 152, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['twilight-tavern-ensiferum', 'Twilight Tavern', 'Ensiferum', 'D minor', 164, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['winter-madness-wintersun', 'Winter Madness', 'Wintersun', 'D minor', 188, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['starchild-wintersun', 'Starchild', 'Wintersun', 'E minor', 180, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['wooden-pints-korpiklaani', 'Wooden Pints', 'Korpiklaani', 'G major', 152, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['beer-beer-korpiklaani', 'Beer Beer', 'Korpiklaani', 'D major', 168, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['jaktens-tid-finntroll', 'Jaktens Tid', 'Finntroll', 'E minor', 164, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['nattfodd-finntroll', 'Nattfodd', 'Finntroll', 'D minor', 148, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['a-fine-day-to-die-bathory', 'A Fine Day to Die', 'Bathory', 'E minor', 120, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['one-rode-to-asa-bay-bathory', 'One Rode to Asa Bay', 'Bathory', 'D minor', 96, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['omnos-eluveitie', 'Omnos', 'Eluveitie', 'E minor', 104, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['thousandfold-eluveitie', 'Thousandfold', 'Eluveitie', 'D minor', 172, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['blut-im-auge-equilibrium', 'Blut im Auge', 'Equilibrium', 'D minor', 176, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['der-ewige-sieg-equilibrium', 'Der Ewige Sieg', 'Equilibrium', 'E minor', 184, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['jotunheim-moonsorrow', 'Jotunheim', 'Moonsorrow', 'E minor', 132, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['kivenkantaja-moonsorrow', 'Kivenkantaja', 'Moonsorrow', 'D minor', 144, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['nehalennia-heidevolk', 'Nehalennia', 'Heidevolk', 'E minor', 148, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['saksenland-heidevolk', 'Saksenland', 'Heidevolk', 'D minor', 156, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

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

export const EXPANSION55_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION55_PATTERNS[pattern];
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

export const EXPANSION55_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
