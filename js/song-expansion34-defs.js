// Catalog definitions for the 100 songs added in the thirty-fourth library
// expansion (song batch 32). Spread across five lanes, ten bands and two songs
// each: punk, post-punk and 80s alternative; women-fronted hard rock and metal;
// 2000s garage rock revival and indie rock; classic metal and power metal; and
// 2010s and 2020s emo and pop punk revival. Seventeen bands are new to the
// library: New Order, The Cars, Duran Duran, Tears for Fears, The Donnas, New
// Years Day, The Vines, Kaiser Chiefs, Angel Witch, Manowar, Symphony X,
// Knuckle Puck, Real Friends, State Champs, Four Year Strong, The Menzingers
// and Modern Baseball. Every song was checked against the full library by
// title and artist before it was added. Song pages are normal library entries.
// Chords only. No lyrics or words. All songs use standard-tuning shapes so they
// work on an acoustic guitar. Original tunings are stated in the matching
// chart note. Every chart has 11 sections.

import { EXPANSION33_PATTERNS } from './song-expansion33-defs.js';

// Same 11-section progression shapes as the previous expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION34_PATTERNS = EXPANSION33_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Punk, post-punk and 80s alternative
  ['in-between-days-the-cure', 'In Between Days', 'The Cure', 'A major', 140, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['boys-don-t-cry-the-cure', "Boys Don't Cry", 'The Cure', 'A major', 170, 2, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['policy-of-truth-depeche-mode', 'Policy of Truth', 'Depeche Mode', 'D minor', 112, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['just-can-t-get-enough-depeche-mode', "Just Can't Get Enough", 'Depeche Mode', 'G major', 128, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['twenty-four-hours-joy-division', 'Twenty Four Hours', 'Joy Division', 'D minor', 120, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['new-dawn-fades-joy-division', 'New Dawn Fades', 'Joy Division', 'E minor', 100, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['true-faith-new-order', 'True Faith', 'New Order', 'D major', 115, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['bizarre-love-triangle-new-order', 'Bizarre Love Triangle', 'New Order', 'D major', 126, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['burning-down-the-house-talking-heads', 'Burning Down the House', 'Talking Heads', 'C major', 105, 3, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['this-must-be-the-place-naive-melody-talking-heads', 'This Must Be the Place (Naive Melody)', 'Talking Heads', 'C major', 115, 2, 'C2', 'REP80', 'STD_MIX', 'C G Am F'],
  ['message-in-a-bottle-the-police', 'Message in a Bottle', 'The Police', 'D major', 150, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['walking-on-the-moon-the-police', 'Walking on the Moon', 'The Police', 'G major', 110, 2, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['heart-of-glass-blondie', 'Heart of Glass', 'Blondie', 'A major', 120, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['atomic-blondie', 'Atomic', 'Blondie', 'A major', 135, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['just-what-i-needed-the-cars', 'Just What I Needed', 'The Cars', 'D major', 125, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['you-might-think-the-cars', 'You Might Think', 'The Cars', 'D major', 130, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['hungry-like-the-wolf-duran-duran', 'Hungry Like the Wolf', 'Duran Duran', 'E minor', 130, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['rio-duran-duran', 'Rio', 'Duran Duran', 'A major', 140, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['everybody-wants-to-rule-the-world-tears-for-fears', 'Everybody Wants to Rule the World', 'Tears for Fears', 'D major', 114, 2, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['head-over-heels-tears-for-fears', 'Head Over Heels', 'Tears for Fears', 'G major', 90, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Women-fronted hard rock and metal
  ['daughters-of-darkness-halestorm', 'Daughters of Darkness', 'Halestorm', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['beautiful-with-you-halestorm', 'Beautiful With You', 'Halestorm', 'G major', 100, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['the-gun-show-in-this-moment', 'The Gun Show', 'In This Moment', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['big-bad-wolf-in-this-moment', 'Big Bad Wolf', 'In This Moment', 'E minor', 145, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['pit-of-consciousness-jinjer', 'Pit of Consciousness', 'Jinjer', 'D minor', 150, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['rogue-jinjer', 'Rogue', 'Jinjer', 'E minor', 160, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['no-gods-no-masters-arch-enemy', 'No Gods, No Masters', 'Arch Enemy', 'E minor', 160, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['ravenous-arch-enemy', 'Ravenous', 'Arch Enemy', 'D minor', 150, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['faster-within-temptation', 'Faster', 'Within Temptation', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['paradise-what-about-us-within-temptation', 'Paradise (What About Us?)', 'Within Temptation', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['wishmaster-nightwish', 'Wishmaster', 'Nightwish', 'D minor', 155, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['elan-nightwish', 'Elan', 'Nightwish', 'G major', 130, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-change-evanescence', 'The Change', 'Evanescence', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['lacrymosa-evanescence', 'Lacrymosa', 'Evanescence', 'D minor', 90, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['light-me-up-the-pretty-reckless', 'Light Me Up', 'The Pretty Reckless', 'E minor', 135, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['follow-me-down-the-pretty-reckless', 'Follow Me Down', 'The Pretty Reckless', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['take-it-off-the-donnas', 'Take It Off', 'The Donnas', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['fall-behind-me-the-donnas', 'Fall Behind Me', 'The Donnas', 'D major', 150, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['skeletons-new-years-day', 'Skeletons', 'New Years Day', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['kill-or-be-killed-new-years-day', 'Kill or Be Killed', 'New Years Day', 'E minor', 150, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // 2000s garage rock revival and indie rock
  ['12-51-the-strokes', '12:51', 'The Strokes', 'A major', 150, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['under-cover-of-darkness-the-strokes', 'Under Cover of Darkness', 'The Strokes', 'A major', 160, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['main-offender-the-hives', 'Main Offender', 'The Hives', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['walk-idiot-walk-the-hives', 'Walk Idiot Walk', 'The Hives', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['get-free-the-vines', 'Get Free', 'The Vines', 'D major', 130, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['highly-evolved-the-vines', 'Highly Evolved', 'The Vines', 'E minor', 145, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['rollover-dj-jet', 'Rollover DJ', 'Jet', 'E minor', 135, 3, 'EmP2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['she-s-a-genius-jet', "She's a Genius", 'Jet', 'D major', 145, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['get-your-hands-off-my-woman-the-darkness', 'Get Your Hands off My Woman', 'The Darkness', 'E major', 150, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['one-way-ticket-the-darkness', 'One Way Ticket', 'The Darkness', 'G major', 145, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['no-you-girls-franz-ferdinand', 'No You Girls', 'Franz Ferdinand', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['michael-franz-ferdinand', 'Michael', 'Franz Ferdinand', 'D major', 130, 3, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['i-predict-a-riot-kaiser-chiefs', 'I Predict a Riot', 'Kaiser Chiefs', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['ruby-kaiser-chiefs', 'Ruby', 'Kaiser Chiefs', 'G major', 130, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['i-bet-you-look-good-on-the-dancefloor-arctic-monkeys', 'I Bet You Look Good on the Dancefloor', 'Arctic Monkeys', 'E minor', 103, 3, 'EmP2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['fluorescent-adolescent-arctic-monkeys', 'Fluorescent Adolescent', 'Arctic Monkeys', 'E minor', 130, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['on-call-kings-of-leon', 'On Call', 'Kings of Leon', 'E minor', 135, 3, 'EmP2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['supersoaker-kings-of-leon', 'Supersoaker', 'Kings of Leon', 'G major', 140, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['read-my-mind-the-killers', 'Read My Mind', 'The Killers', 'D major', 130, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['human-the-killers', 'Human', 'The Killers', 'D major', 130, 3, 'D1', 'REP80', 'STD_MIX', 'D A G A'],

  // Classic metal and power metal
  ['the-clairvoyant-iron-maiden', 'The Clairvoyant', 'Iron Maiden', 'E minor', 140, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['powerslave-iron-maiden', 'Powerslave', 'Iron Maiden', 'E minor', 145, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['desert-plains-judas-priest', 'Desert Plains', 'Judas Priest', 'D minor', 130, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['blood-red-skies-judas-priest', 'Blood Red Skies', 'Judas Priest', 'E minor', 120, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['iron-fist-motorhead', 'Iron Fist', 'Motörhead', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['killed-by-death-motorhead', 'Killed by Death', 'Motörhead', 'E minor', 145, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['borrowed-time-diamond-head', 'Borrowed Time', 'Diamond Head', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['it-s-electric-diamond-head', "It's Electric", 'Diamond Head', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['angel-witch-angel-witch', 'Angel Witch', 'Angel Witch', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['sweet-danger-angel-witch', 'Sweet Danger', 'Angel Witch', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['c-mon-let-s-go-girlschool', "C'mon Let's Go", 'Girlschool', 'E major', 150, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['demolition-boys-girlschool', 'Demolition Boys', 'Girlschool', 'D major', 150, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['battle-hymn-manowar', 'Battle Hymn', 'Manowar', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['kings-of-metal-manowar', 'Kings of Metal', 'Manowar', 'E minor', 150, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['i-m-alive-helloween', "I'm Alive", 'Helloween', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['where-the-rain-grows-helloween', 'Where the Rain Grows', 'Helloween', 'D minor', 140, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['bright-eyes-blind-guardian', 'Bright Eyes', 'Blind Guardian', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['a-past-and-future-secret-blind-guardian', 'A Past and Future Secret', 'Blind Guardian', 'D minor', 100, 2, 'Dm2', 'REP80', 'STD_OPEN', 'Dm F C G'],
  ['the-odyssey-symphony-x', 'The Odyssey', 'Symphony X', 'D minor', 150, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['of-sins-and-shadows-symphony-x', 'Of Sins and Shadows', 'Symphony X', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],

  // 2010s and 2020s emo and pop punk revival
  ['local-man-ruins-everything-the-wonder-years', 'Local Man Ruins Everything', 'The Wonder Years', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['washington-square-park-the-wonder-years', 'Washington Square Park', 'The Wonder Years', 'E major', 140, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['empty-space-the-story-so-far', 'Empty Space', 'The Story So Far', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['nerve-the-story-so-far', 'Nerve', 'The Story So Far', 'E minor', 170, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['pretense-knuckle-puck', 'Pretense', 'Knuckle Puck', 'E major', 170, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['untitled-knuckle-puck', 'Untitled', 'Knuckle Puck', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['a-part-of-me-neck-deep', 'A Part of Me', 'Neck Deep', 'E major', 150, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['gold-steps-neck-deep', 'Gold Steps', 'Neck Deep', 'E major', 160, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['mess-real-friends', 'Mess', 'Real Friends', 'E major', 160, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['late-nights-in-my-car-real-friends', 'Late Nights in My Car', 'Real Friends', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['secrets-state-champs', 'Secrets', 'State Champs', 'E major', 160, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['elevated-state-champs', 'Elevated', 'State Champs', 'D major', 150, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['heroes-get-remembered-legends-never-die-four-year-strong', 'Heroes Get Remembered, Legends Never Die', 'Four Year Strong', 'E major', 175, 4, 'E1', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['we-all-float-down-here-four-year-strong', 'We All Float Down Here', 'Four Year Strong', 'E minor', 170, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['i-m-made-of-wax-larry-what-are-you-made-of-a-day-to-remember', "I'm Made of Wax, Larry, What Are You Made Of?", 'A Day to Remember', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['paranoia-a-day-to-remember', 'Paranoia', 'A Day to Remember', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['after-the-party-the-menzingers', 'After the Party', 'The Menzingers', 'E major', 150, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['the-obituaries-the-menzingers', 'The Obituaries', 'The Menzingers', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['your-graduation-modern-baseball', 'Your Graduation', 'Modern Baseball', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['fine-great-modern-baseball', 'Fine, Great', 'Modern Baseball', 'E major', 150, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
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

export const EXPANSION34_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION34_PATTERNS[pattern];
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

export const EXPANSION34_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
