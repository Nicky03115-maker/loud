// Catalog definitions for the 100 songs added in the sixtieth library
// expansion (song batch 58). Spread across five lanes, ten bands and two songs
// each: crust punk and d-beat; instrumental guitar heroes deeper cuts; 70s
// acoustic singer-songwriter and soft rock; Japanese rock and metal; and 80s
// college rock and post-punk. 21 bands are new to the library and 29 bands add deeper cuts. Every song was checked against
// the full library by title and artist before it was added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chart has
// 11 sections.

import { EXPANSION59_PATTERNS } from './song-expansion59-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION60_PATTERNS = EXPANSION59_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Crust punk and d-beat
  ['a-look-at-tomorrow-discharge', 'A Look at Tomorrow', 'Discharge', 'E minor', 196, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-more-i-see-discharge', 'The More I See', 'Discharge', 'D minor', 132, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-axeman-amebix', 'The Axeman', 'Amebix', 'E minor', 148, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['winter-amebix', 'Winter', 'Amebix', 'D minor', 136, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['out-from-the-void-antisect', 'Out from the Void', 'Antisect', 'E minor', 188, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['in-darkness-antisect', 'In Darkness', 'Antisect', 'A minor', 176, 4, 'AmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  ['police-bastard-doom', 'Police Bastard', 'Doom', 'D minor', 190, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['exploitation-doom', 'Exploitation', 'Doom', 'E minor', 148, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['murder-extreme-noise-terror', 'Murder', 'Extreme Noise Terror', 'E minor', 204, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['show-us-your-money-extreme-noise-terror', 'Show Us Your Money', 'Extreme Noise Terror', 'D minor', 208, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['a-lifes-tomorrow-disrupt', "A Life's Tomorrow", 'Disrupt', 'E minor', 196, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['unrest-disrupt', 'Unrest', 'Disrupt', 'D minor', 200, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['cybergod-nausea', 'Cybergod', 'Nausea', 'D minor', 168, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['lie-cycle-nausea', 'Lie Cycle', 'Nausea', 'E minor', 176, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['not-your-soldier-aus-rotten', 'Not Your Soldier', 'Aus-Rotten', 'E minor', 184, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-system-works-for-them-aus-rotten', 'The System Works for Them', 'Aus-Rotten', 'D minor', 180, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['revolutions-from-ashes-rise', 'Revolutions', 'From Ashes Rise', 'E minor', 188, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-weight-of-the-world-from-ashes-rise', 'The Weight of the World', 'From Ashes Rise', 'D minor', 174, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['fight-the-fight-tragedy', 'Fight the Fight', 'Tragedy', 'E minor', 190, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-rapture-tragedy', 'The Rapture', 'Tragedy', 'D minor', 176, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Instrumental guitar heroes deeper cuts
  ['zap-eric-johnson', 'Zap', 'Eric Johnson', 'E minor', 132, 4, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['camels-night-out-eric-johnson', "Camel's Night Out", 'Eric Johnson', 'D major', 112, 4, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['the-echo-song-paul-gilbert', 'The Echo Song', 'Paul Gilbert', 'E minor', 124, 4, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['viking-kong-paul-gilbert', 'Viking Kong', 'Paul Gilbert', 'D minor', 144, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['saturation-point-marty-friedman', 'Saturation Point', 'Marty Friedman', 'D minor', 146, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['cryptic-dream-marty-friedman', 'Cryptic Dream', 'Marty Friedman', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['air-jason-becker', 'Air', 'Jason Becker', 'A major', 96, 4, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['dystrophia-jason-becker', 'Dystrophia', 'Jason Becker', 'D minor', 140, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['nottingham-lace-buckethead', 'Nottingham Lace', 'Buckethead', 'E minor', 92, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['whitewash-buckethead', 'Whitewash', 'Buckethead', 'D major', 88, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['im-alright-neil-zaza', "I'm Alright", 'Neil Zaza', 'G major', 108, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['melodia-neil-zaza', 'Melodia', 'Neil Zaza', 'C major', 96, 3, 'C2', 'REP80', 'STD_MIX', 'C Am F G'],
  ['never-look-back-blues-saraceno', 'Never Look Back', 'Blues Saraceno', 'E minor', 120, 4, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['funk-4-14-blues-saraceno', 'Funk 4-14', 'Blues Saraceno', 'D minor', 116, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['ice-9-joe-satriani', 'Ice 9', 'Joe Satriani', 'E minor', 152, 4, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['lords-of-karma-joe-satriani', 'Lords of Karma', 'Joe Satriani', 'D minor', 132, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['juice-steve-vai', 'Juice', 'Steve Vai', 'E minor', 128, 4, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['whispering-a-prayer-steve-vai', 'Whispering a Prayer', 'Steve Vai', 'A major', 72, 3, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['icarus-dream-suite-op-4-yngwie-malmsteen', "Icarus' Dream Suite Op. 4", 'Yngwie Malmsteen', 'A minor', 104, 4, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['trilogy-suite-op-5-yngwie-malmsteen', 'Trilogy Suite Op: 5', 'Yngwie Malmsteen', 'D minor', 144, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // 70s acoustic singer-songwriter and soft rock
  ['country-road-james-taylor', 'Country Road', 'James Taylor', 'G major', 94, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['sweet-baby-james-james-taylor', 'Sweet Baby James', 'James Taylor', 'D major', 88, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['i-feel-the-earth-move-carole-king', 'I Feel the Earth Move', 'Carole King', 'C major', 128, 3, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['its-too-late-carole-king', "It's Too Late", 'Carole King', 'A minor', 92, 2, 'Am1', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['peace-train-cat-stevens', 'Peace Train', 'Cat Stevens', 'C major', 116, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['moonshadow-cat-stevens', 'Moonshadow', 'Cat Stevens', 'G major', 112, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['operator-thats-not-the-way-it-feels-jim-croce', "Operator (That's Not the Way It Feels)", 'Jim Croce', 'G major', 88, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['i-got-a-name-jim-croce', 'I Got a Name', 'Jim Croce', 'D major', 104, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['doctor-my-eyes-jackson-browne', 'Doctor My Eyes', 'Jackson Browne', 'E major', 136, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['running-on-empty-jackson-browne', 'Running on Empty', 'Jackson Browne', 'A major', 136, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['almost-cut-my-hair-crosby-stills-nash-and-young', 'Almost Cut My Hair', 'Crosby, Stills, Nash & Young', 'G major', 126, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['suite-judy-blue-eyes-crosby-stills-nash-and-young', 'Suite: Judy Blue Eyes', 'Crosby, Stills, Nash & Young', 'G major', 116, 3, 'G3', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-sound-of-silence-simon-and-garfunkel', 'The Sound of Silence', 'Simon & Garfunkel', 'G major', 106, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['homeward-bound-simon-and-garfunkel', 'Homeward Bound', 'Simon & Garfunkel', 'C major', 92, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['big-yellow-taxi-joni-mitchell', 'Big Yellow Taxi', 'Joni Mitchell', 'A major', 116, 2, 'A1', 'REP80', 'STD_OPEN', 'A D E A'],
  ['both-sides-now-joni-mitchell', 'Both Sides, Now', 'Joni Mitchell', 'C major', 88, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['make-it-with-you-bread', 'Make It with You', 'Bread', 'C major', 78, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['everything-i-own-bread', 'Everything I Own', 'Bread', 'D major', 88, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['old-man-neil-young', 'Old Man', 'Neil Young', 'D major', 96, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['the-needle-and-the-damage-done-neil-young', 'The Needle and the Damage Done', 'Neil Young', 'E minor', 88, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em G D A'],

  // Japanese rock and metal
  ['rusty-nail-x-japan', 'Rusty Nail', 'X Japan', 'D minor', 112, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['silent-jealousy-x-japan', 'Silent Jealousy', 'X Japan', 'E minor', 148, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['drivers-high-larc-en-ciel', "Driver's High", "L'Arc-en-Ciel", 'A major', 164, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['blurry-eyes-larc-en-ciel', 'Blurry Eyes', "L'Arc-en-Ciel", 'G major', 128, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['cage-dir-en-grey', 'Cage', 'Dir en grey', 'E minor', 148, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['different-sense-dir-en-grey', 'Different Sense', 'Dir en grey', 'D minor', 172, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['akatsuki-mucc', 'Akatsuki', 'MUCC', 'D minor', 136, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['ame-no-orchestra-mucc', 'Ame no Orchestra', 'MUCC', 'E minor', 148, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['hyena-the-gazette', 'Hyena', 'the GazettE', 'D minor', 160, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['distress-and-coma-the-gazette', 'Distress and Coma', 'the GazettE', 'E minor', 168, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['envy-coldrain', 'Envy', 'Coldrain', 'E minor', 152, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['feed-the-fire-coldrain', 'Feed the Fire', 'Coldrain', 'D minor', 160, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['mighty-long-fall-one-ok-rock', 'Mighty Long Fall', 'ONE OK ROCK', 'D major', 164, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['kanzen-kankaku-dreamer-one-ok-rock', 'Kanzen Kankaku Dreamer', 'ONE OK ROCK', 'E minor', 176, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['megitsune-babymetal', 'Megitsune', 'Babymetal', 'E minor', 164, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['road-of-resistance-babymetal', 'Road of Resistance', 'Babymetal', 'D minor', 196, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['thrill-band-maid', 'Thrill', 'Band-Maid', 'A minor', 168, 4, 'AmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  ['dice-band-maid', 'Dice', 'Band-Maid', 'E minor', 176, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['whats-up-people-maximum-the-hormone', "What's Up, People?!", 'Maximum the Hormone', 'D minor', 184, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['chu-chu-lovely-muni-muni-mura-mura-purin-purin-boron-nurururerorero-maximum-the-hormone', 'Chu Chu Lovely Muni Muni Mura Mura Purin Purin Boron Nurururerorero', 'Maximum the Hormone', 'E minor', 160, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // 80s college rock and post-punk
  ['radio-free-europe-r-e-m', 'Radio Free Europe', 'R.E.M.', 'D major', 148, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['driver-8-r-e-m', 'Driver 8', 'R.E.M.', 'E minor', 148, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['charlotte-sometimes-the-cure', 'Charlotte Sometimes', 'The Cure', 'A minor', 136, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['a-night-like-this-the-cure', 'A Night Like This', 'The Cure', 'C major', 128, 3, 'C2', 'REP80', 'STD_MIX', 'C Am F G'],
  ['cant-hardly-wait-the-replacements', "Can't Hardly Wait", 'The Replacements', 'G major', 136, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['alex-chilton-the-replacements', 'Alex Chilton', 'The Replacements', 'A major', 148, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['dont-want-to-know-if-you-are-lonely-husker-du', "Don't Want to Know If You Are Lonely", 'Hüsker Dü', 'E major', 152, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['turn-on-the-news-husker-du', 'Turn On the News', 'Hüsker Dü', 'G major', 168, 4, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['silver-rocket-sonic-youth', 'Silver Rocket', 'Sonic Youth', 'E minor', 154, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['dirty-boots-sonic-youth', 'Dirty Boots', 'Sonic Youth', 'G major', 128, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['gigantic-pixies', 'Gigantic', 'Pixies', 'E minor', 124, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['wave-of-mutilation-pixies', 'Wave of Mutilation', 'Pixies', 'D major', 148, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['just-like-honey-the-jesus-and-mary-chain', 'Just Like Honey', 'The Jesus and Mary Chain', 'A major', 112, 2, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['head-on-the-jesus-and-mary-chain', 'Head On', 'The Jesus and Mary Chain', 'G major', 156, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['totally-wired-the-fall', 'Totally Wired', 'The Fall', 'E minor', 160, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['hit-the-north-the-fall', 'Hit the North', 'The Fall', 'D major', 148, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['blister-in-the-sun-violent-femmes', 'Blister in the Sun', 'Violent Femmes', 'G major', 134, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['add-it-up-violent-femmes', 'Add It Up', 'Violent Femmes', 'A minor', 164, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['how-soon-is-now-the-smiths', 'How Soon Is Now?', 'The Smiths', 'A major', 104, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['heaven-knows-im-miserable-now-the-smiths', "Heaven Knows I'm Miserable Now", 'The Smiths', 'A major', 132, 3, 'A1', 'REP80', 'STD_MIX', 'A D E A'],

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

export const EXPANSION60_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION60_PATTERNS[pattern];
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

export const EXPANSION60_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
