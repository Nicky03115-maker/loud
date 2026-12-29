// Catalog definitions for the 100 songs added in the thirty-third library
// expansion (song batch 31). Spread across five lanes, ten bands and two songs
// each: country rock and modern southern, glam and hair metal deeper cuts,
// 90s and 2000s skate punk and Warped Tour, 2000s post-grunge and radio rock,
// and industrial metal and alt-metal. Thirteen bands are new to the library:
// Chris Stapleton, Zach Bryan, Brothers Osborne, Eric Church, Luke Combs,
// Brantley Gilbert, Jason Aldean, Old Dominion, Midland, Lita Ford, MxPx,
// Goldfinger and Stabbing Westward. Every song was checked against the full
// library by title and artist before it was added. Song pages are normal
// library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Original tunings
// are stated in the matching chart note. Every chart has 11 sections.

import { EXPANSION32_PATTERNS } from './song-expansion32-defs.js';

// Same 11-section progression shapes as the previous expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION33_PATTERNS = EXPANSION32_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Country rock and modern southern
  ['tennessee-whiskey-chris-stapleton', 'Tennessee Whiskey', 'Chris Stapleton', 'A major', 84, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['fire-away-chris-stapleton', 'Fire Away', 'Chris Stapleton', 'G major', 80, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['something-in-the-orange-zach-bryan', 'Something in the Orange', 'Zach Bryan', 'G major', 90, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['oklahoma-smokeshow-zach-bryan', 'Oklahoma Smokeshow', 'Zach Bryan', 'D major', 96, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G A'],
  ['stone-whiskey-myers', 'Stone', 'Whiskey Myers', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['broken-window-serenade-whiskey-myers', 'Broken Window Serenade', 'Whiskey Myers', 'G major', 75, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['stay-a-little-longer-brothers-osborne', 'Stay a Little Longer', 'Brothers Osborne', 'E major', 132, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['it-ain-t-my-fault-brothers-osborne', "It Ain't My Fault", 'Brothers Osborne', 'G major', 120, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['springsteen-eric-church', 'Springsteen', 'Eric Church', 'D major', 104, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['talladega-eric-church', 'Talladega', 'Eric Church', 'G major', 92, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['beer-never-broke-my-heart-luke-combs', 'Beer Never Broke My Heart', 'Luke Combs', 'G major', 116, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['when-it-rains-it-pours-luke-combs', 'When It Rains It Pours', 'Luke Combs', 'D major', 116, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['bottoms-up-brantley-gilbert', 'Bottoms Up', 'Brantley Gilbert', 'E minor', 125, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['country-must-be-country-wide-brantley-gilbert', 'Country Must Be Country Wide', 'Brantley Gilbert', 'G major', 110, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['dirt-road-anthem-jason-aldean', 'Dirt Road Anthem', 'Jason Aldean', 'G major', 100, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['she-s-country-jason-aldean', "She's Country", 'Jason Aldean', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['break-up-with-him-old-dominion', 'Break Up with Him', 'Old Dominion', 'G major', 112, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['snapback-old-dominion', 'Snapback', 'Old Dominion', 'D major', 110, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['drinkin-problem-midland', "Drinkin' Problem", 'Midland', 'G major', 112, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['burn-me-down-midland', 'Burn Me Down', 'Midland', 'A major', 104, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],

  // Glam and hair metal deeper cuts
  ['rock-of-ages-def-leppard', 'Rock of Ages', 'Def Leppard', 'E major', 140, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['armageddon-it-def-leppard', 'Armageddon It', 'Def Leppard', 'G major', 120, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['runaway-bon-jovi', 'Runaway', 'Bon Jovi', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['it-s-my-life-bon-jovi', "It's My Life", 'Bon Jovi', 'D minor', 120, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['open-your-heart-europe', 'Open Your Heart', 'Europe', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['let-the-good-times-rock-europe', 'Let the Good Times Rock', 'Europe', 'E major', 140, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['give-me-all-your-love-whitesnake', 'Give Me All Your Love', 'Whitesnake', 'A minor', 130, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['the-deeper-the-love-whitesnake', 'The Deeper the Love', 'Whitesnake', 'E minor', 95, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['night-songs-cinderella', 'Night Songs', 'Cinderella', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['shelter-me-cinderella', 'Shelter Me', 'Cinderella', 'G major', 100, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['loosen-up-winger', 'Loosen Up', 'Winger', 'E major', 140, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['down-incognito-winger', 'Down Incognito', 'Winger', 'D major', 125, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['when-i-look-into-your-eyes-firehouse', 'When I Look into Your Eyes', 'Firehouse', 'D major', 80, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G A'],
  ['all-she-wrote-firehouse', 'All She Wrote', 'Firehouse', 'G major', 120, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['addicted-to-that-rush-mr-big', 'Addicted to That Rush', 'Mr. Big', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['just-take-my-heart-mr-big', 'Just Take My Heart', 'Mr. Big', 'G major', 90, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['rest-in-peace-extreme', 'Rest in Peace', 'Extreme', 'E minor', 140, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['warheads-extreme', 'Warheads', 'Extreme', 'D minor', 150, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['kiss-me-deadly-lita-ford', 'Kiss Me Deadly', 'Lita Ford', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['close-my-eyes-forever-lita-ford', 'Close My Eyes Forever', 'Lita Ford', 'D minor', 80, 2, 'Dm2', 'REP80', 'STD_OPEN', 'Dm F C G'],

  // 90s and 2000s skate punk and Warped Tour
  ['soul-doubt-nofx', 'Soul Doubt', 'NOFX', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['stickin-in-my-eye-nofx', "Stickin' in My Eye", 'NOFX', 'E major', 170, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['homesick-pennywise', 'Homesick', 'Pennywise', 'D major', 165, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['perfect-people-pennywise', 'Perfect People', 'Pennywise', 'E minor', 155, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['stranger-than-fiction-bad-religion', 'Stranger Than Fiction', 'Bad Religion', 'G major', 170, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['a-walk-bad-religion', 'A Walk', 'Bad Religion', 'D major', 180, 4, 'D2', 'REP88', 'STD_MIX', 'D A G A'],
  ['maxwell-murder-rancid', 'Maxwell Murder', 'Rancid', 'D minor', 170, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['avenues-and-alleyways-rancid', 'Avenues and Alleyways', 'Rancid', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['razor-burn-lagwagon', 'Razor Burn', 'Lagwagon', 'D major', 170, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['mr-coffee-lagwagon', 'Mr. Coffee', 'Lagwagon', 'G major', 160, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['mr-clean-millencolin', 'Mr. Clean', 'Millencolin', 'E minor', 165, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['lozin-must-millencolin', "Lozin' Must", 'Millencolin', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['punk-rock-show-mxpx', 'Punk Rock Show', 'MxPx', 'E major', 175, 4, 'E1', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['chick-magnet-mxpx', 'Chick Magnet', 'MxPx', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['anarchy-burger-hold-the-government-the-vandals', 'Anarchy Burger (Hold the Government)', 'The Vandals', 'E major', 180, 4, 'E1', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['urban-struggle-the-vandals', 'Urban Struggle', 'The Vandals', 'G major', 160, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['trendy-reel-big-fish', 'Trendy', 'Reel Big Fish', 'E major', 150, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['she-has-a-girlfriend-now-reel-big-fish', 'She Has a Girlfriend Now', 'Reel Big Fish', 'D major', 145, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['superman-goldfinger', 'Superman', 'Goldfinger', 'D major', 170, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['here-in-your-bedroom-goldfinger', 'Here in Your Bedroom', 'Goldfinger', 'E major', 160, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],

  // 2000s post-grunge and radio rock
  ['closure-chevelle', 'Closure', 'Chevelle', 'D minor', 150, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['letter-from-a-thief-chevelle', 'Letter from a Thief', 'Chevelle', 'E minor', 140, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['the-gift-seether', 'The Gift', 'Seether', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['breakdown-seether', 'Breakdown', 'Seether', 'D minor', 140, 4, 'DmP2', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['follow-breaking-benjamin', 'Follow', 'Breaking Benjamin', 'D minor', 140, 4, 'DmP2', 'REP88', 'DROP_C_SHARP_POWER', 'Dm F C G'],
  ['firefly-breaking-benjamin', 'Firefly', 'Breaking Benjamin', 'E minor', 150, 4, 'EmP2', 'REP88', 'DROP_C_SHARP_POWER', 'Em G D A'],
  ['over-and-over-three-days-grace', 'Over and Over', 'Three Days Grace', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_C_SHARP_POWER', 'Em G D A'],
  ['lost-in-you-three-days-grace', 'Lost in You', 'Three Days Grace', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_C_SHARP_POWER', 'Dm F C G'],
  ['whispers-in-the-dark-skillet', 'Whispers in the Dark', 'Skillet', 'D minor', 140, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['rebirthing-skillet', 'Rebirthing', 'Skillet', 'E minor', 150, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['leader-of-the-broken-hearts-papa-roach', 'Leader of the Broken Hearts', 'Papa Roach', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['lifeline-papa-roach', 'Lifeline', 'Papa Roach', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['these-walls-trapt', 'These Walls', 'Trapt', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['contagious-trapt', 'Contagious', 'Trapt', 'E minor', 140, 4, 'EmP2', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['your-disease-saliva', 'Your Disease', 'Saliva', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['lackluster-saliva', 'Lackluster', 'Saliva', 'E minor', 135, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['away-from-me-puddle-of-mudd', 'Away from Me', 'Puddle of Mudd', 'D minor', 120, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['psycho-puddle-of-mudd', 'Psycho', 'Puddle of Mudd', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['so-happy-theory-of-a-deadman', 'So Happy', 'Theory of a Deadman', 'D minor', 120, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['lowlife-theory-of-a-deadman', 'Lowlife', 'Theory of a Deadman', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // Industrial metal and alt-metal
  ['she-rides-danzig', 'She Rides', 'Danzig', 'E minor', 95, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['am-i-demon-danzig', 'Am I Demon', 'Danzig', 'D minor', 110, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['demon-speeding-rob-zombie', 'Demon Speeding', 'Rob Zombie', 'D minor', 145, 4, 'DmP2', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['dead-girl-superstar-rob-zombie', 'Dead Girl Superstar', 'Rob Zombie', 'E minor', 150, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['creature-of-the-wheel-white-zombie', 'Creature of the Wheel', 'White Zombie', 'E minor', 135, 4, 'EmP2', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['grease-paint-and-monkey-brains-white-zombie', 'Grease Paint and Monkey Brains', 'White Zombie', 'D minor', 140, 4, 'DmP2', 'REP88', 'DROP_C_SHARP_POWER', 'Dm F C G'],
  ['bloody-kisses-a-death-in-the-family-type-o-negative', 'Bloody Kisses (A Death in the Family)', 'Type O Negative', 'D minor', 80, 4, 'DmP2', 'REP88', 'ORIG_LOW_POWER', 'Dm F C G'],
  ['i-don-t-wanna-be-me-type-o-negative', "I Don't Wanna Be Me", 'Type O Negative', 'E minor', 130, 4, 'EmP2', 'REP88', 'ORIG_LOW_POWER', 'Em G D A'],
  ['just-one-fix-ministry', 'Just One Fix', 'Ministry', 'E minor', 130, 4, 'EmP3', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['stigmata-ministry', 'Stigmata', 'Ministry', 'D minor', 140, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['closer-nine-inch-nails', 'Closer', 'Nine Inch Nails', 'E minor', 120, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-perfect-drug-nine-inch-nails', 'The Perfect Drug', 'Nine Inch Nails', 'D minor', 135, 4, 'DmP2', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['the-man-that-you-fear-marilyn-manson', 'The Man That You Fear', 'Marilyn Manson', 'D minor', 110, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-speed-of-pain-marilyn-manson', 'The Speed of Pain', 'Marilyn Manson', 'E minor', 100, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['dose-filter', 'Dose', 'Filter', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['under-filter', 'Under', 'Filter', 'E minor', 120, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['black-and-white-static-x', 'Black and White', 'Static-X', 'D minor', 150, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['this-is-not-static-x', 'This Is Not', 'Static-X', 'E minor', 145, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['what-do-i-have-to-do-stabbing-westward', 'What Do I Have to Do?', 'Stabbing Westward', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['save-yourself-stabbing-westward', 'Save Yourself', 'Stabbing Westward', 'D minor', 125, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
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

export const EXPANSION33_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION33_PATTERNS[pattern];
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

export const EXPANSION33_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
