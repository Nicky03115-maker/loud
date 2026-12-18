// Catalog definitions for the 100 songs added in the fifty-seventh library
// expansion (song batch 55). Spread across five lanes, ten bands and two songs
// each: rap rock and nu-punk; blues rock 60s to 70s deeper cuts; gothic and
// dark metal deeper cuts; hardcore punk and NYHC; and 90s Britpop deeper cuts. 23 bands are new to the library and 27 bands add deeper cuts. Every song was checked against
// the full library by title and artist before it was added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chart has
// 11 sections.

import { EXPANSION56_PATTERNS } from './song-expansion56-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION57_PATTERNS = EXPANSION56_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Rap rock and nu-punk
  ['antagonist-nova-twins', 'Antagonist', 'Nova Twins', 'E minor', 156, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['choose-your-fighter-nova-twins', 'Choose Your Fighter', 'Nova Twins', 'D minor', 164, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['we-live-here-bob-vylan', 'We Live Here', 'Bob Vylan', 'E minor', 136, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['gdp-bob-vylan', 'GDP', 'Bob Vylan', 'D minor', 150, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['false-idols-hacktivist', 'False Idols', 'Hacktivist', 'D minor', 140, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['decompress-hacktivist', 'Decompress', 'Hacktivist', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['golden-rule-sylar', 'Golden Rule', 'Sylar', 'E minor', 152, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['assume-sylar', 'Assume', 'Sylar', 'D minor', 160, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['cross-me-unitytx', 'Cross Me', 'UnityTX', 'D minor', 172, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['world-war-unitytx', 'World War', 'UnityTX', 'E minor', 180, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['lights-on-kind-of-lover-ocean-grove', 'Lights On Kind of Lover', 'Ocean Grove', 'E minor', 148, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['ask-for-the-anthem-ocean-grove', 'Ask for the Anthem', 'Ocean Grove', 'D minor', 140, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['anger-downset', 'Anger', 'Downset', 'E minor', 124, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['eyes-shut-tight-downset', 'Eyes Shut Tight', 'Downset', 'D minor', 128, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['two-sides-clawfinger', 'Two Sides', 'Clawfinger', 'D minor', 118, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['do-what-i-say-clawfinger', 'Do What I Say', 'Clawfinger', 'E minor', 126, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['out-of-style-limp-bizkit', 'Out of Style', 'Limp Bizkit', 'E minor', 104, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['dirty-rotten-bizkit-limp-bizkit', 'Dirty Rotten Bizkit', 'Limp Bizkit', 'D minor', 112, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['zapatas-blood-rage-against-the-machine', "Zapata's Blood", 'Rage Against the Machine', 'E minor', 96, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['hadda-be-playing-on-the-jukebox-rage-against-the-machine', 'Hadda Be Playing on the Jukebox', 'Rage Against the Machine', 'D minor', 104, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Blues rock 60s to 70s deeper cuts
  ['lets-work-together-canned-heat', "Let's Work Together", 'Canned Heat', 'A major', 124, 2, 'BluesA', 'REP80', 'STD_OPEN', 'A D E A'],
  ['amphetamine-annie-canned-heat', 'Amphetamine Annie', 'Canned Heat', 'G major', 152, 3, 'BluesG', 'REP80', 'STD_MIX', 'G C D G'],
  ['a-hard-road-john-mayall', 'A Hard Road', 'John Mayall', 'E minor', 112, 3, 'BluesEm', 'REP80', 'STD_MIX', 'Em Am B7 Em'],
  ['steppin-out-john-mayall', "Steppin' Out", 'John Mayall', 'G major', 128, 3, 'BluesG', 'REP80', 'STD_MIX', 'G C D G'],
  ['oh-well-peter-greens-fleetwood-mac', 'Oh Well', "Peter Green's Fleetwood Mac", 'E minor', 112, 3, 'BluesEm', 'REP80', 'STD_MIX', 'Em Am B7 Em'],
  ['man-of-the-world-peter-greens-fleetwood-mac', 'Man of the World', "Peter Green's Fleetwood Mac", 'D major', 82, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['id-rather-go-blind-chicken-shack', "I'd Rather Go Blind", 'Chicken Shack', 'A major', 72, 2, 'BluesA', 'REP80', 'STD_OPEN', 'A D E A'],
  ['reconsider-baby-chicken-shack', 'Reconsider Baby', 'Chicken Shack', 'E major', 84, 2, 'BluesE', 'REP80', 'STD_OPEN', 'E A B7 E'],
  ['train-to-nowhere-savoy-brown', 'Train to Nowhere', 'Savoy Brown', 'E minor', 96, 3, 'BluesEm', 'REP80', 'STD_MIX', 'Em Am B7 Em'],
  ['hellbound-train-savoy-brown', 'Hellbound Train', 'Savoy Brown', 'A major', 120, 3, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['a-million-miles-away-rory-gallagher', 'A Million Miles Away', 'Rory Gallagher', 'G major', 112, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['bad-penny-rory-gallagher', 'Bad Penny', 'Rory Gallagher', 'A major', 132, 3, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['the-messiah-will-come-again-roy-buchanan', 'The Messiah Will Come Again', 'Roy Buchanan', 'E minor', 72, 3, 'BluesEm', 'REP80', 'STD_MIX', 'Em Am B7 Em'],
  ['sweet-dreams-roy-buchanan', 'Sweet Dreams', 'Roy Buchanan', 'A major', 90, 3, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['caroline-status-quo', 'Caroline', 'Status Quo', 'A major', 148, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['down-down-status-quo', 'Down Down', 'Status Quo', 'G major', 136, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['id-love-to-change-the-world-ten-years-after', "I'd Love to Change the World", 'Ten Years After', 'D major', 104, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['hear-me-calling-ten-years-after', 'Hear Me Calling', 'Ten Years After', 'E major', 148, 3, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['melissa-the-allman-brothers-band', 'Melissa', 'The Allman Brothers Band', 'G major', 92, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['one-way-out-the-allman-brothers-band', 'One Way Out', 'The Allman Brothers Band', 'A major', 128, 3, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],

  // Gothic and dark metal deeper cuts
  ['everything-dies-type-o-negative', 'Everything Dies', 'Type O Negative', 'D minor', 86, 4, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['creepy-green-light-type-o-negative', 'Creepy Green Light', 'Type O Negative', 'E minor', 92, 4, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['alma-mater-moonspell', 'Alma Mater', 'Moonspell', 'D minor', 112, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['opium-moonspell', 'Opium', 'Moonspell', 'E minor', 124, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['say-just-words-paradise-lost', 'Say Just Words', 'Paradise Lost', 'D minor', 108, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['one-second-paradise-lost', 'One Second', 'Paradise Lost', 'E minor', 116, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['turn-loose-the-swans-my-dying-bride', 'Turn Loose the Swans', 'My Dying Bride', 'D minor', 72, 4, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['she-is-the-dark-my-dying-bride', 'She Is the Dark', 'My Dying Bride', 'E minor', 88, 4, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['ghost-of-the-sun-katatonia', 'Ghost of the Sun', 'Katatonia', 'D minor', 128, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['evidence-katatonia', 'Evidence', 'Katatonia', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['whatever-that-hurts-tiamat', 'Whatever That Hurts', 'Tiamat', 'D minor', 96, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['brighter-than-the-sun-tiamat', 'Brighter Than the Sun', 'Tiamat', 'E minor', 110, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-vampire-from-nazareth-septicflesh', 'The Vampire from Nazareth', 'Septicflesh', 'D minor', 132, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['pyramid-god-septicflesh', 'Pyramid God', 'Septicflesh', 'E minor', 144, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['the-chaos-path-arcturus', 'The Chaos Path', 'Arcturus', 'D minor', 148, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['master-of-disguise-arcturus', 'Master of Disguise', 'Arcturus', 'E minor', 136, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['swamped-lacuna-coil', 'Swamped', 'Lacuna Coil', 'D minor', 112, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['trip-the-darkness-lacuna-coil', 'Trip the Darkness', 'Lacuna Coil', 'E minor', 124, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-serpentine-offering-dimmu-borgir', 'The Serpentine Offering', 'Dimmu Borgir', 'D minor', 152, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['puritania-dimmu-borgir', 'Puritania', 'Dimmu Borgir', 'E minor', 164, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],

  // Hardcore punk and NYHC
  ['i-against-i-bad-brains', 'I Against I', 'Bad Brains', 'E minor', 164, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['sacred-love-bad-brains', 'Sacred Love', 'Bad Brains', 'D minor', 156, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['live-fast-die-young-circle-jerks', 'Live Fast Die Young', 'Circle Jerks', 'E minor', 188, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['coup-detat-circle-jerks', "Coup d'Etat", 'Circle Jerks', 'D minor', 180, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['hope-descendents', 'Hope', 'Descendents', 'D major', 176, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['clean-sheets-descendents', 'Clean Sheets', 'Descendents', 'G major', 156, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['terminal-preppie-dead-kennedys', 'Terminal Preppie', 'Dead Kennedys', 'E minor', 196, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['forest-fire-dead-kennedys', 'Forest Fire', 'Dead Kennedys', 'D minor', 184, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['bloodstains-agent-orange', 'Bloodstains', 'Agent Orange', 'E minor', 180, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['everything-turns-grey-agent-orange', 'Everything Turns Grey', 'Agent Orange', 'D minor', 168, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['richard-hung-himself-d-i', 'Richard Hung Himself', 'D.I.', 'E minor', 172, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['johnnys-got-a-problem-d-i', "Johnny's Got a Problem", 'D.I.', 'D minor', 180, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['crossover-d-r-i', 'Crossover', 'D.R.I.', 'D minor', 192, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['thrashard-d-r-i', 'Thrashard', 'D.R.I.', 'E minor', 200, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['enforcer-leeway', 'Enforcer', 'Leeway', 'E minor', 164, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['kingpin-leeway', 'Kingpin', 'Leeway', 'D minor', 156, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['lower-east-side-crew-warzone', 'Lower East Side Crew', 'Warzone', 'E minor', 176, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['crazy-but-normal-warzone', 'Crazy but Normal', 'Warzone', 'D minor', 168, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-eliminator-agnostic-front', 'The Eliminator', 'Agnostic Front', 'D minor', 184, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['united-blood-agnostic-front', 'United Blood', 'Agnostic Front', 'E minor', 172, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // 90s Britpop deeper cuts
  ['beetlebum-blur', 'Beetlebum', 'Blur', 'D major', 104, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['country-house-blur', 'Country House', 'Blur', 'G major', 132, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['babies-pulp', 'Babies', 'Pulp', 'E major', 152, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['do-you-remember-the-first-time-pulp', 'Do You Remember the First Time?', 'Pulp', 'D major', 136, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['the-drowners-suede', 'The Drowners', 'Suede', 'G major', 132, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['filmstar-suede', 'Filmstar', 'Suede', 'E minor', 148, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['alright-supergrass', 'Alright', 'Supergrass', 'A major', 142, 2, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['caught-by-the-fuzz-supergrass', 'Caught by the Fuzz', 'Supergrass', 'G major', 156, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-only-one-i-know-the-charlatans', 'The Only One I Know', 'The Charlatans', 'A major', 116, 2, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['north-country-boy-the-charlatans', 'North Country Boy', 'The Charlatans', 'G major', 124, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['hush-kula-shaker', 'Hush', 'Kula Shaker', 'E minor', 132, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['tattva-kula-shaker', 'Tattva', 'Kula Shaker', 'G major', 120, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-riverboat-song-ocean-colour-scene', 'The Riverboat Song', 'Ocean Colour Scene', 'A minor', 112, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['hundred-mile-high-city-ocean-colour-scene', 'Hundred Mile High City', 'Ocean Colour Scene', 'G major', 136, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['good-enough-dodgy', 'Good Enough', 'Dodgy', 'G major', 132, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['staying-out-for-the-summer-dodgy', 'Staying Out for the Summer', 'Dodgy', 'D major', 142, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['some-might-say-oasis', 'Some Might Say', 'Oasis', 'A major', 112, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['cigarettes-and-alcohol-oasis', 'Cigarettes & Alcohol', 'Oasis', 'D major', 132, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['line-up-elastica', 'Line Up', 'Elastica', 'D major', 142, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['waking-up-elastica', 'Waking Up', 'Elastica', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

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

export const EXPANSION57_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION57_PATTERNS[pattern];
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

export const EXPANSION57_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
