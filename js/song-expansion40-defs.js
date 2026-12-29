// Catalog definitions for the 100 songs added in the fortieth library
// expansion (song batch 38). Spread across five lanes, ten bands and two songs
// each: modern rock and blues rock new blood; hardcore, NYHC and crossover
// thrash; 80s synth-rock and new wave; classic punk rock; and folk metal and
// melodic death metal. 23 bands are new to the library, including
// Crown Lands, Black Pistol Fire, Joyous Wolf, Dead Posey, Youth of Today, Judge, Biohazard, Municipal Waste, The Smiths, A Flock of Seagulls, a-ha, Echo & the Bunnymen, The Psychedelic Furs, Cock Sparrer, The Exploited, Korpiklaani, Ensiferum, Wintersun, Turisas, Finntroll, Eluveitie, Tyr, Insomnium.
// Every song was checked against the full library by title and artist before it
// was added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chart has 11 sections.

import { EXPANSION39_PATTERNS } from './song-expansion39-defs.js';

// Same 11-section progression shapes as the previous expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION40_PATTERNS = EXPANSION39_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Modern rock and blues rock new blood
  ['end-of-the-road-crown-lands', 'End of the Road', 'Crown Lands', 'E minor', 128, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['white-buffalo-crown-lands', 'White Buffalo', 'Crown Lands', 'D major', 132, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['lost-cause-black-pistol-fire', 'Lost Cause', 'Black Pistol Fire', 'E minor', 148, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['suffocation-black-pistol-fire', 'Suffocation', 'Black Pistol Fire', 'D minor', 156, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['place-in-time-joyous-wolf', 'Place in Time', 'Joyous Wolf', 'E minor', 142, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['mother-rebel-joyous-wolf', 'Mother Rebel', 'Joyous Wolf', 'A minor', 150, 3, 'AmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  ['freak-show-dead-posey', 'Freak Show', 'Dead Posey', 'D minor', 128, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['parasite-dead-posey', 'Parasite', 'Dead Posey', 'E minor', 138, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['open-my-eyes-rival-sons', 'Open My Eyes', 'Rival Sons', 'G major', 132, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['hollow-bones-rival-sons', 'Hollow Bones', 'Rival Sons', 'D minor', 92, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-weight-of-dreams-greta-van-fleet', 'The Weight of Dreams', 'Greta Van Fleet', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['sacred-the-thread-greta-van-fleet', 'Sacred the Thread', 'Greta Van Fleet', 'G major', 124, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['bury-my-bones-whiskey-myers', 'Bury My Bones', 'Whiskey Myers', 'G major', 138, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['mud-whiskey-myers', 'Mud', 'Whiskey Myers', 'D minor', 112, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['one-night-only-the-struts', 'One Night Only', 'The Struts', 'A major', 140, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['fallin-with-me-the-struts', "Fallin' with Me", 'The Struts', 'G major', 124, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['supercharged-ayron-jones', 'Supercharged', 'Ayron Jones', 'E minor', 152, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['blood-in-the-water-ayron-jones', 'Blood in the Water', 'Ayron Jones', 'D minor', 142, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['no-good-kaleo', 'No Good', 'Kaleo', 'D minor', 132, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['all-the-pretty-girls-kaleo', 'All the Pretty Girls', 'Kaleo', 'G major', 118, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Hardcore, NYHC and crossover thrash
  ['gotta-go-agnostic-front', 'Gotta Go', 'Agnostic Front', 'E minor', 190, 4, 'EmP', 'REP88', 'STD_POWER', 'Em G D A'],
  ['for-my-family-agnostic-front', 'For My Family', 'Agnostic Front', 'D minor', 170, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['its-the-limit-cro-mags', "It's the Limit", 'Cro-Mags', 'E minor', 188, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['life-of-my-own-cro-mags', 'Life of My Own', 'Cro-Mags', 'D minor', 158, 3, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['look-my-way-madball', 'Look My Way', 'Madball', 'A minor', 164, 3, 'AmP', 'REP80', 'STD_POWER', 'Am F C G'],
  ['pride-times-are-changing-madball', 'Pride (Times Are Changing)', 'Madball', 'E minor', 176, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['just-look-around-sick-of-it-all', 'Just Look Around', 'Sick of It All', 'D minor', 172, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['bulls-anthem-sick-of-it-all', "Bull's Anthem", 'Sick of It All', 'E minor', 168, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['degradation-gorilla-biscuits', 'Degradation', 'Gorilla Biscuits', 'E major', 184, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['big-mouth-gorilla-biscuits', 'Big Mouth', 'Gorilla Biscuits', 'D major', 176, 3, 'D2', 'REP88', 'STD_MIX', 'D A G A'],
  ['break-down-the-walls-youth-of-today', 'Break Down the Walls', 'Youth of Today', 'E minor', 196, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['wake-up-and-live-youth-of-today', 'Wake Up and Live', 'Youth of Today', 'A minor', 184, 4, 'AmP2', 'REP88', 'STD_POWER', 'Am F C G'],
  ['bringin-it-down-judge', "Bringin' It Down", 'Judge', 'D minor', 186, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['hear-me-judge', 'Hear Me', 'Judge', 'E minor', 156, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['wrong-side-of-the-tracks-biohazard', 'Wrong Side of the Tracks', 'Biohazard', 'E minor', 166, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['urban-discipline-biohazard', 'Urban Discipline', 'Biohazard', 'D minor', 172, 4, 'DmP2', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['unleash-the-bastards-municipal-waste', 'Unleash the Bastards', 'Municipal Waste', 'E minor', 202, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['headbanger-face-rip-municipal-waste', 'Headbanger Face Rip', 'Municipal Waste', 'D minor', 208, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['possessed-to-skate-suicidal-tendencies', 'Possessed to Skate', 'Suicidal Tendencies', 'A minor', 190, 4, 'AmP2', 'REP88', 'STD_POWER', 'Am F C G'],
  ['how-will-i-laugh-tomorrow-suicidal-tendencies', 'How Will I Laugh Tomorrow', 'Suicidal Tendencies', 'E minor', 154, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],

  // 80s synth-rock and new wave
  ['black-celebration-depeche-mode', 'Black Celebration', 'Depeche Mode', 'D minor', 120, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['behind-the-wheel-depeche-mode', 'Behind the Wheel', 'Depeche Mode', 'E minor', 128, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['lovesong-the-cure', 'Lovesong', 'The Cure', 'A minor', 140, 2, 'Am3', 'REP80', 'STD_MIX', 'Am G F E'],
  ['close-to-me-the-cure', 'Close to Me', 'The Cure', 'G major', 134, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['digital-joy-division', 'Digital', 'Joy Division', 'E minor', 148, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['dead-souls-joy-division', 'Dead Souls', 'Joy Division', 'D minor', 132, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['temptation-new-order', 'Temptation', 'New Order', 'A minor', 132, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['age-of-consent-new-order', 'Age of Consent', 'New Order', 'D major', 160, 2, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['this-charming-man-the-smiths', 'This Charming Man', 'The Smiths', 'G major', 104, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['there-is-a-light-that-never-goes-out-the-smiths', 'There Is a Light That Never Goes Out', 'The Smiths', 'D major', 132, 2, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['i-ran-a-flock-of-seagulls', 'I Ran', 'A Flock of Seagulls', 'A minor', 144, 2, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['space-age-love-song-a-flock-of-seagulls', 'Space Age Love Song', 'A Flock of Seagulls', 'D major', 140, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['take-on-me-a-ha', 'Take On Me', 'a-ha', 'A major', 168, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['stay-on-these-roads-a-ha', 'Stay on These Roads', 'a-ha', 'D major', 100, 1, 'D1', 'REP80', 'STD_OPEN', 'D A G A'],
  ['the-killing-moon-echo-and-the-bunnymen', 'The Killing Moon', 'Echo & the Bunnymen', 'E minor', 124, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['lips-like-sugar-echo-and-the-bunnymen', 'Lips Like Sugar', 'Echo & the Bunnymen', 'G major', 130, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['love-my-way-the-psychedelic-furs', 'Love My Way', 'The Psychedelic Furs', 'A minor', 126, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['pretty-in-pink-the-psychedelic-furs', 'Pretty in Pink', 'The Psychedelic Furs', 'D major', 136, 2, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['dancing-with-myself-billy-idol', 'Dancing with Myself', 'Billy Idol', 'E major', 164, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['eyes-without-a-face-billy-idol', 'Eyes Without a Face', 'Billy Idol', 'A minor', 88, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],

  // Classic punk rock
  ['submission-sex-pistols', 'Submission', 'Sex Pistols', 'E minor', 148, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['new-york-sex-pistols', 'New York', 'Sex Pistols', 'D major', 160, 3, 'DmP2', 'REP80', 'STD_POWER', 'D A G A'],
  ['career-opportunities-the-clash', 'Career Opportunities', 'The Clash', 'G major', 168, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-guns-of-brixton-the-clash', 'The Guns of Brixton', 'The Clash', 'E minor', 100, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['i-wanna-be-your-boyfriend-ramones', 'I Wanna Be Your Boyfriend', 'Ramones', 'D major', 148, 2, 'D2', 'REP88', 'STD_MIX', 'D A G A'],
  ['pinhead-ramones', 'Pinhead', 'Ramones', 'A major', 164, 3, 'A2', 'REP88', 'STD_MIX', 'A E D A'],
  ['harmony-in-my-head-buzzcocks', 'Harmony in My Head', 'Buzzcocks', 'D major', 156, 3, 'D2', 'REP88', 'STD_POWER', 'D A G A'],
  ['orgasm-addict-buzzcocks', 'Orgasm Addict', 'Buzzcocks', 'E minor', 172, 3, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['smash-it-up-the-damned', 'Smash It Up', 'The Damned', 'G major', 148, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['wait-for-the-blackout-the-damned', 'Wait for the Blackout', 'The Damned', 'E minor', 156, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['wasted-life-stiff-little-fingers', 'Wasted Life', 'Stiff Little Fingers', 'D major', 168, 3, 'D2', 'REP88', 'STD_POWER', 'D A G A'],
  ['tin-soldiers-stiff-little-fingers', 'Tin Soldiers', 'Stiff Little Fingers', 'E minor', 140, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['england-belongs-to-me-cock-sparrer', 'England Belongs to Me', 'Cock Sparrer', 'G major', 164, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['were-coming-back-cock-sparrer', "We're Coming Back", 'Cock Sparrer', 'D major', 156, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['sex-and-violence-the-exploited', 'Sex and Violence', 'The Exploited', 'E minor', 190, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['dead-cities-the-exploited', 'Dead Cities', 'The Exploited', 'D minor', 180, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['insight-dead-kennedys', 'Insight', 'Dead Kennedys', 'D major', 160, 3, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['trust-your-mechanic-dead-kennedys', 'Trust Your Mechanic', 'Dead Kennedys', 'E minor', 180, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['gimmie-gimmie-gimmie-black-flag', 'Gimmie Gimmie Gimmie', 'Black Flag', 'A minor', 168, 3, 'AmP', 'REP88', 'STD_POWER', 'Am F C G'],
  ['wasted-black-flag', 'Wasted', 'Black Flag', 'E minor', 176, 3, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],

  // Folk metal and melodic death metal
  ['vodka-korpiklaani', 'Vodka', 'Korpiklaani', 'D minor', 148, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['happy-little-boozer-korpiklaani', 'Happy Little Boozer', 'Korpiklaani', 'G major', 160, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['iron-ensiferum', 'Iron', 'Ensiferum', 'E minor', 168, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['from-afar-ensiferum', 'From Afar', 'Ensiferum', 'D minor', 152, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['beyond-the-dark-sun-wintersun', 'Beyond the Dark Sun', 'Wintersun', 'E minor', 176, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['sons-of-winter-and-stars-wintersun', 'Sons of Winter and Stars', 'Wintersun', 'D minor', 160, 4, 'DmP2', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['battle-metal-turisas', 'Battle Metal', 'Turisas', 'E minor', 168, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['stand-up-and-fight-turisas', 'Stand Up and Fight', 'Turisas', 'D minor', 156, 3, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['trollhammaren-finntroll', 'Trollhammaren', 'Finntroll', 'A minor', 176, 4, 'AmP2', 'REP88', 'STD_POWER', 'Am F C G'],
  ['under-bergets-rot-finntroll', 'Under Bergets Rot', 'Finntroll', 'E minor', 168, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['drink-alestorm', 'Drink', 'Alestorm', 'D major', 148, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['magnetic-north-alestorm', 'Magnetic North', 'Alestorm', 'E minor', 164, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['inis-mona-eluveitie', 'Inis Mona', 'Eluveitie', 'D minor', 160, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['a-rose-for-epona-eluveitie', 'A Rose for Epona', 'Eluveitie', 'E minor', 144, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['in-your-face-children-of-bodom', 'In Your Face', 'Children of Bodom', 'D minor', 186, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['living-dead-beat-children-of-bodom', 'Living Dead Beat', 'Children of Bodom', 'E minor', 180, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['hold-the-heathen-hammer-high-tyr', 'Hold the Heathen Hammer High', 'Tyr', 'E minor', 172, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['by-the-sword-in-my-hand-tyr', 'By the Sword in My Hand', 'Tyr', 'D minor', 156, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['while-we-sleep-insomnium', 'While We Sleep', 'Insomnium', 'D minor', 132, 3, 'DmP2', 'REP80', 'ORIG_LOW_POWER', 'Dm F C G'],
  ['down-with-the-sun-insomnium', 'Down with the Sun', 'Insomnium', 'E minor', 140, 3, 'EmP', 'REP80', 'ORIG_LOW_POWER', 'Em G D A'],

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

export const EXPANSION40_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION40_PATTERNS[pattern];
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

export const EXPANSION40_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
