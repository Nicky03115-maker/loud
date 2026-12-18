// Catalog definitions for the 100 songs added in the thirty-second library
// expansion (song batch 30). Spread across five lanes, ten bands and two songs
// each: metalcore and modern heavy, 70s and 80s classic rock deeper cuts,
// 2000s emo and pop punk, blues and blues rock, and stoner and desert rock.
// Fifteen bands are new to the library: August Burns Red, B.B. King, Bob Seger,
// Buddy Guy, Eric Clapton, High on Fire, Howlin' Wolf, John Lee Hooker,
// Motion City Soundtrack, Muddy Waters, Orange Goblin, Sleep, Truckfighters,
// Uncle Acid & the Deadbeats and Windhand. Every song was checked against
// the full library by title and artist before it was added. Songs are normal
// library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Original tunings
// are stated in the matching chart note. Every chart has 11 sections.

import { EXPANSION31_PATTERNS } from './song-expansion31-defs.js';

// Same 11-section progression shapes as the previous expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION32_PATTERNS = EXPANSION31_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Metalcore and modern heavy
  ['starting-over-killswitch-engage', 'Starting Over', 'Killswitch Engage', 'E minor', 140, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['strength-of-the-mind-killswitch-engage', 'Strength of the Mind', 'Killswitch Engage', 'D minor', 150, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['parallels-as-i-lay-dying', 'Parallels', 'As I Lay Dying', 'E minor', 175, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['a-greater-foundation-as-i-lay-dying', 'A Greater Foundation', 'As I Lay Dying', 'D minor', 160, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['glitch-parkway-drive', 'Glitch', 'Parkway Drive', 'D minor', 160, 4, 'DmP3', 'REP88', 'DROP_B_POWER', 'Dm F C G'],
  ['home-is-for-the-heartless-parkway-drive', 'Home Is for the Heartless', 'Parkway Drive', 'E minor', 150, 4, 'EmP2', 'REP88', 'DROP_B_POWER', 'Em G D A'],
  ['white-washed-august-burns-red', 'White Washed', 'August Burns Red', 'D minor', 165, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['composure-august-burns-red', 'Composure', 'August Burns Red', 'E minor', 170, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['ruin-lamb-of-god', 'Ruin', 'Lamb of God', 'D minor', 145, 4, 'DmP2', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['as-the-palaces-burn-lamb-of-god', 'As the Palaces Burn', 'Lamb of God', 'E minor', 155, 4, 'EmP2', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['the-art-of-dying-gojira', 'The Art of Dying', 'Gojira', 'D minor', 150, 4, 'DmP3', 'REP88', 'DSTANDARD_POWER', 'Dm F C G'],
  ['vacuity-gojira', 'Vacuity', 'Gojira', 'E minor', 160, 4, 'EmP3', 'REP88', 'DSTANDARD_POWER', 'Em G D A'],
  ['march-of-the-fire-ants-mastodon', 'March of the Fire Ants', 'Mastodon', 'D minor', 130, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['iron-tusk-mastodon', 'Iron Tusk', 'Mastodon', 'E minor', 140, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['shock-me-baroness', 'Shock Me', 'Baroness', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_B_POWER', 'Em G D A'],
  ['chlorine-and-wine-baroness', 'Chlorine & Wine', 'Baroness', 'D minor', 120, 3, 'DmP2', 'REP80', 'DROP_B_POWER', 'Dm F C G'],
  ['the-sin-and-the-sentence-trivium', 'The Sin and the Sentence', 'Trivium', 'D minor', 165, 4, 'DmP3', 'REP88', 'DROP_C_SHARP_POWER', 'Dm F C G'],
  ['betrayer-trivium', 'Betrayer', 'Trivium', 'E minor', 175, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['raising-hell-bullet-for-my-valentine', 'Raising Hell', 'Bullet for My Valentine', 'D minor', 155, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['you-want-a-battle-here-s-a-war-bullet-for-my-valentine', "You Want a Battle? (Here's a War)", 'Bullet for My Valentine', 'E minor', 160, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],

  // 70s and 80s classic rock deeper cuts
  ['ten-years-gone-led-zeppelin', 'Ten Years Gone', 'Led Zeppelin', 'D major', 95, 3, 'D2', 'REP80', 'STD_MIX', 'D A G D'],
  ['over-the-hills-and-far-away-led-zeppelin', 'Over the Hills and Far Away', 'Led Zeppelin', 'G major', 100, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['killer-queen-queen', 'Killer Queen', 'Queen', 'G major', 110, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['tie-your-mother-down-queen', 'Tie Your Mother Down', 'Queen', 'E minor', 135, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['foreplay-long-time-boston', 'Foreplay/Long Time', 'Boston', 'D major', 105, 4, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['hitch-a-ride-boston', 'Hitch a Ride', 'Boston', 'G major', 120, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['life-in-the-fast-lane-eagles', 'Life in the Fast Lane', 'Eagles', 'E minor', 110, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['one-of-these-nights-eagles', 'One of These Nights', 'Eagles', 'G major', 100, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-chain-fleetwood-mac', 'The Chain', 'Fleetwood Mac', 'E minor', 90, 3, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['rhiannon-fleetwood-mac', 'Rhiannon', 'Fleetwood Mac', 'A minor', 115, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['even-it-up-heart', 'Even It Up', 'Heart', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['little-queen-heart', 'Little Queen', 'Heart', 'A major', 125, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['refugee-tom-petty', 'Refugee', 'Tom Petty', 'G major', 120, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['runnin-down-a-dream-tom-petty', "Runnin' Down a Dream", 'Tom Petty', 'E minor', 115, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['night-moves-bob-seger', 'Night Moves', 'Bob Seger', 'G major', 115, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['turn-the-page-bob-seger', 'Turn the Page', 'Bob Seger', 'E minor', 80, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['feel-like-makin-love-bad-company', "Feel Like Makin' Love", 'Bad Company', 'G major', 110, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['ready-for-love-bad-company', 'Ready for Love', 'Bad Company', 'E minor', 95, 3, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['then-came-the-last-days-of-may-blue-oyster-cult', 'Then Came the Last Days of May', 'Blue Oyster Cult', 'D minor', 95, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['flaming-telepaths-blue-oyster-cult', 'Flaming Telepaths', 'Blue Oyster Cult', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // 2000s emo and pop punk
  ['mama-my-chemical-romance', 'Mama', 'My Chemical Romance', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['cemetery-drive-my-chemical-romance', 'Cemetery Drive', 'My Chemical Romance', 'D minor', 130, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['grand-theft-autumn-where-is-your-boy-fall-out-boy', 'Grand Theft Autumn/Where Is Your Boy', 'Fall Out Boy', 'D major', 170, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['a-little-less-sixteen-candles-a-little-more-touch-me-fall-out-boy', "A Little Less Sixteen Candles, a Little More 'Touch Me'", 'Fall Out Boy', 'E major', 150, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['all-i-wanted-paramore', 'All I Wanted', 'Paramore', 'D minor', 140, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['let-the-flames-begin-paramore', 'Let the Flames Begin', 'Paramore', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['rough-landing-holly-yellowcard', 'Rough Landing, Holly', 'Yellowcard', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['light-up-the-sky-yellowcard', 'Light Up the Sky', 'Yellowcard', 'G major', 150, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['your-love-is-a-lie-simple-plan', 'Your Love Is a Lie', 'Simple Plan', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['save-you-simple-plan', 'Save You', 'Simple Plan', 'D major', 140, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['the-bitter-end-sum-41', 'The Bitter End', 'Sum 41', 'D minor', 170, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['count-your-last-blessings-sum-41', 'Count Your Last Blessings', 'Sum 41', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['head-on-collision-new-found-glory', 'Head on Collision', 'New Found Glory', 'D major', 175, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['failure-s-not-flattering-new-found-glory', "Failure's Not Flattering", 'New Found Glory', 'E major', 165, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['big-casino-jimmy-eat-world', 'Big Casino', 'Jimmy Eat World', 'G major', 140, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['work-jimmy-eat-world', 'Work', 'Jimmy Eat World', 'D major', 130, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['hands-down-dashboard-confessional', 'Hands Down', 'Dashboard Confessional', 'G major', 110, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['stolen-dashboard-confessional', 'Stolen', 'Dashboard Confessional', 'D major', 115, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G A'],
  ['the-future-freaks-me-out-motion-city-soundtrack', 'The Future Freaks Me Out', 'Motion City Soundtrack', 'A major', 150, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['everything-is-alright-motion-city-soundtrack', 'Everything Is Alright', 'Motion City Soundtrack', 'E major', 145, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],

  // Blues and blues rock
  ['couldn-t-stand-the-weather-stevie-ray-vaughan', "Couldn't Stand the Weather", 'Stevie Ray Vaughan', 'E major', 140, 3, 'E1', 'REP80', 'EB_MIX', 'E A B7 E'],
  ['cold-shot-stevie-ray-vaughan', 'Cold Shot', 'Stevie Ray Vaughan', 'E major', 110, 3, 'E1', 'REP80', 'EB_MIX', 'E A B7 E'],
  ['the-thrill-is-gone-b-b-king', 'The Thrill Is Gone', 'B.B. King', 'E minor', 85, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['lucille-b-b-king', 'Lucille', 'B.B. King', 'E major', 110, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['mannish-boy-muddy-waters', 'Mannish Boy', 'Muddy Waters', 'E major', 95, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['hoochie-coochie-man-muddy-waters', 'Hoochie Coochie Man', 'Muddy Waters', 'E major', 90, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['smokestack-lightning-howlin-wolf', 'Smokestack Lightning', "Howlin' Wolf", 'E major', 95, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['killing-floor-howlin-wolf', 'Killing Floor', "Howlin' Wolf", 'E major', 125, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['boom-boom-john-lee-hooker', 'Boom Boom', 'John Lee Hooker', 'E major', 105, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['boogie-chillen-john-lee-hooker', "Boogie Chillen'", 'John Lee Hooker', 'E major', 100, 2, 'E1', 'REP80', 'STD_OPEN', 'E A B7 E'],
  ['damn-right-i-ve-got-the-blues-buddy-guy', "Damn Right, I've Got the Blues", 'Buddy Guy', 'E major', 115, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['stone-crazy-buddy-guy', 'Stone Crazy', 'Buddy Guy', 'E major', 100, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['layla-eric-clapton', 'Layla', 'Eric Clapton', 'D minor', 95, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['tears-in-heaven-eric-clapton', 'Tears in Heaven', 'Eric Clapton', 'A major', 75, 2, 'A1', 'REP80', 'STD_OPEN', 'A E D A'],
  ['somehow-somewhere-someway-kenny-wayne-shepherd', 'Somehow, Somewhere, Someway', 'Kenny Wayne Shepherd', 'E minor', 90, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['true-lies-kenny-wayne-shepherd', 'True Lies', 'Kenny Wayne Shepherd', 'E major', 120, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['dust-bowl-joe-bonamassa', 'Dust Bowl', 'Joe Bonamassa', 'E minor', 110, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['driving-towards-the-daylight-joe-bonamassa', 'Driving Towards the Daylight', 'Joe Bonamassa', 'G major', 100, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['your-touch-the-black-keys', 'Your Touch', 'The Black Keys', 'E minor', 130, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['little-black-submarines-the-black-keys', 'Little Black Submarines', 'The Black Keys', 'A minor', 110, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],

  // Stoner and desert rock
  ['i-appear-missing-queens-of-the-stone-age', 'I Appear Missing', 'Queens of the Stone Age', 'D minor', 130, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['smooth-sailing-queens-of-the-stone-age', 'Smooth Sailing', 'Queens of the Stone Age', 'E minor', 140, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['demon-cleaner-kyuss', 'Demon Cleaner', 'Kyuss', 'D minor', 125, 4, 'DmP2', 'REP88', 'ORIG_LOW_POWER', 'Dm F C G'],
  ['space-cadet-kyuss', 'Space Cadet', 'Kyuss', 'E minor', 115, 3, 'EmP2', 'REP80', 'ORIG_LOW_POWER', 'Em G D A'],
  ['evil-eye-fu-manchu', 'Evil Eye', 'Fu Manchu', 'D minor', 140, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['satan-s-pilots-fu-manchu', "Satan's Pilots", 'Fu Manchu', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['the-regulator-clutch', 'The Regulator', 'Clutch', 'E minor', 125, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['burning-beard-clutch', 'Burning Beard', 'Clutch', 'D minor', 140, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dragonaut-sleep', 'Dragonaut', 'Sleep', 'D minor', 105, 4, 'DmP2', 'REP88', 'ORIG_LOW_POWER', 'Dm F C G'],
  ['holy-mountain-sleep', 'Holy Mountain', 'Sleep', 'E minor', 115, 4, 'EmP2', 'REP88', 'ORIG_LOW_POWER', 'Em G D A'],
  ['the-big-black-orange-goblin', 'The Big Black', 'Orange Goblin', 'E minor', 140, 4, 'EmP2', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['red-tide-rising-orange-goblin', 'Red Tide Rising', 'Orange Goblin', 'D minor', 145, 4, 'DmP3', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['snakes-for-the-divine-high-on-fire', 'Snakes for the Divine', 'High on Fire', 'E minor', 155, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['fury-whip-high-on-fire', 'Fury Whip', 'High on Fire', 'D minor', 160, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['desert-cruiser-truckfighters', 'Desert Cruiser', 'Truckfighters', 'E minor', 140, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['momentum-truckfighters', 'Momentum', 'Truckfighters', 'D minor', 135, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['orchard-windhand', 'Orchard', 'Windhand', 'D minor', 95, 4, 'DmP2', 'REP88', 'ORIG_LOW_POWER', 'Dm F C G'],
  ['woodbine-windhand', 'Woodbine', 'Windhand', 'E minor', 100, 4, 'EmP2', 'REP88', 'ORIG_LOW_POWER', 'Em G D A'],
  ['i-ll-cut-you-down-uncle-acid-and-the-deadbeats', "I'll Cut You Down", 'Uncle Acid & the Deadbeats', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['mind-crawler-uncle-acid-and-the-deadbeats', 'Mind Crawler', 'Uncle Acid & the Deadbeats', 'D minor', 135, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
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

export const EXPANSION32_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION32_PATTERNS[pattern];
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

export const EXPANSION32_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
