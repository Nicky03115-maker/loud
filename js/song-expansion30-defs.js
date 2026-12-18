// Catalog definitions for the 100 songs added in the thirtieth library
// expansion (song batch 28). Spread across five lanes, ten bands and two songs
// each: core favorites deep cuts, 80s hair metal and glam deeper cuts, power
// and symphonic metal, industrial and goth rock, and women-fronted rock and
// metal.
// Fifteen bands are new to the library: White Lion, Trixter, Vixen,
// Stratovarius, Kamelot, Sonata Arctica, Iced Earth, Beast in Black, KMFDM,
// Skinny Puppy, HIM, No Doubt, L7, Alanis Morissette and Avril Lavigne. Every
// song was checked against the full library by title and artist before it was
// added. Songs are normal library entries. Chords only. No lyrics or words.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note. Every chart has 11
// sections.

import { EXPANSION29_PATTERNS } from './song-expansion29-defs.js';

// Same 11-section progression shapes as the previous expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION30_PATTERNS = EXPANSION29_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Core favorites — deep cuts
  ['mascara-deftones', 'Mascara', 'Deftones', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_C_SHARP_POWER', 'Em G D A'],
  ['poltergeist-deftones', 'Poltergeist', 'Deftones', 'E minor', 145, 4, 'EmP3', 'REP88', 'DROP_C_SHARP_POWER', 'Em G D A'],
  ['waiting-for-the-end-linkin-park', 'Waiting for the End', 'Linkin Park', 'A minor', 120, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['from-the-inside-linkin-park', 'From the Inside', 'Linkin Park', 'E minor', 105, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['the-wicked-end-avenged-sevenfold', 'The Wicked End', 'Avenged Sevenfold', 'D minor', 150, 4, 'DmP3', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['save-me-avenged-sevenfold', 'Save Me', 'Avenged Sevenfold', 'D minor', 125, 4, 'DmP2', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['disposition-tool', 'Disposition', 'Tool', 'D minor', 120, 3, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['reflection-tool', 'Reflection', 'Tool', 'D minor', 110, 4, 'DmP2', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['frogs-alice-in-chains', 'Frogs', 'Alice In Chains', 'E minor', 130, 3, 'EmP2', 'REP80', 'EB_POWER', 'Em G D A'],
  ['private-hell-alice-in-chains', 'Private Hell', 'Alice In Chains', 'E minor', 120, 3, 'Em2', 'REP80', 'EB_MIX', 'Em G D A'],
  ['boot-camp-soundgarden', 'Boot Camp', 'Soundgarden', 'E minor', 135, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['fresh-tendrils-soundgarden', 'Fresh Tendrils', 'Soundgarden', 'E minor', 120, 3, 'Em2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['anthem-part-two-blink-182', 'Anthem Part Two', 'blink-182', 'D major', 180, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['even-if-she-falls-blink-182', 'Even If She Falls', 'blink-182', 'D major', 140, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['nitro-youth-energy-the-offspring', 'Nitro (Youth Energy)', 'The Offspring', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ["shes-got-issues-the-offspring", "She's Got Issues", 'The Offspring', 'D major', 130, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['clunk-limp-bizkit', 'Clunk', 'Limp Bizkit', 'E minor', 110, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['nobody-loves-me-limp-bizkit', 'Nobody Loves Me', 'Limp Bizkit', 'E minor', 120, 3, 'EmP', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['looks-that-kill-motley-crue', 'Looks That Kill', 'Mötley Crüe', 'E minor', 135, 3, 'EmP2', 'REP80', 'EB_POWER', 'Em G D A'],
  ['wild-side-motley-crue', 'Wild Side', 'Mötley Crüe', 'E minor', 130, 3, 'EmP2', 'REP80', 'EB_POWER', 'Em G D A'],

  // 80s hair metal and glam — deeper cuts
  ['the-bitter-pill-warrant', 'The Bitter Pill', 'Warrant', 'D major', 130, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['mr-rainmaker-warrant', 'Mr. Rainmaker', 'Warrant', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['madalaine-winger', 'Madalaine', 'Winger', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['easy-come-easy-go-winger', 'Easy Come Easy Go', 'Winger', 'D major', 130, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['wait-white-lion', 'Wait', 'White Lion', 'E minor', 130, 3, 'Em2', 'REP80', 'EB_MIX', 'Em G D A'],
  ['little-fighter-white-lion', 'Little Fighter', 'White Lion', 'D major', 125, 3, 'D1', 'REP80', 'EB_MIX', 'D A G D'],
  ['decadence-dance-extreme', 'Decadence Dance', 'Extreme', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['hole-hearted-extreme', 'Hole Hearted', 'Extreme', 'G major', 120, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['little-suzi-tesla', 'Little Suzi', 'Tesla', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ["gettin-better-tesla", "Gettin' Better", 'Tesla', 'D major', 135, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['save-your-love-great-white', 'Save Your Love', 'Great White', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['house-of-broken-love-great-white', 'House of Broken Love', 'Great White', 'D minor', 110, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['give-it-to-me-good-trixter', 'Give It to Me Good', 'Trixter', 'D major', 130, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['one-in-a-million-trixter', 'One in a Million', 'Trixter', 'E minor', 125, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ["burnin-bridges-slaughter", "Burnin' Bridges", 'Slaughter', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['spend-my-life-slaughter', 'Spend My Life', 'Slaughter', 'G major', 120, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ["dont-change-that-song-faster-pussycat", "Don't Change That Song", 'Faster Pussycat', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['nonstop-to-nowhere-faster-pussycat', 'Nonstop to Nowhere', 'Faster Pussycat', 'D major', 145, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['edge-of-a-broken-heart-vixen', 'Edge of a Broken Heart', 'Vixen', 'E minor', 130, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ["cryin-vixen", "Cryin'", 'Vixen', 'D major', 125, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Power metal and symphonic metal
  ['keeper-of-the-seven-keys-helloween', 'Keeper of the Seven Keys', 'Helloween', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ["a-tale-that-wasnt-right-helloween", "A Tale That Wasn't Right", 'Helloween', 'D minor', 120, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['time-what-is-time-blind-guardian', 'Time What Is Time', 'Blind Guardian', 'E minor', 140, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['somewhere-far-beyond-blind-guardian', 'Somewhere Far Beyond', 'Blind Guardian', 'D minor', 150, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['heading-for-tomorrow-gamma-ray', 'Heading for Tomorrow', 'Gamma Ray', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['land-of-the-free-gamma-ray', 'Land of the Free', 'Gamma Ray', 'D major', 160, 4, 'D2', 'REP88', 'STD_MIX', 'D A G A'],
  ['she-is-my-sin-nightwish', 'She Is My Sin', 'Nightwish', 'D minor', 150, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['bless-the-child-nightwish', 'Bless the Child', 'Nightwish', 'E minor', 130, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['mother-earth-within-temptation', 'Mother Earth', 'Within Temptation', 'E minor', 130, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['what-have-you-done-within-temptation', 'What Have You Done', 'Within Temptation', 'D minor', 130, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['black-diamond-stratovarius', 'Black Diamond', 'Stratovarius', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['hunting-high-and-low-stratovarius', 'Hunting High and Low', 'Stratovarius', 'D major', 160, 4, 'D2', 'REP88', 'STD_MIX', 'D A G A'],
  ['karma-kamelot', 'Karma', 'Kamelot', 'D minor', 140, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['march-of-mephisto-kamelot', 'March of Mephisto', 'Kamelot', 'D minor', 150, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['fullmoon-sonata-arctica', 'FullMoon', 'Sonata Arctica', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['wolf-and-raven-sonata-arctica', 'Wolf & Raven', 'Sonata Arctica', 'D minor', 160, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dark-saga-iced-earth', 'Dark Saga', 'Iced Earth', 'E minor', 140, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['angels-holocaust-iced-earth', 'Angels Holocaust', 'Iced Earth', 'D minor', 150, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['blind-and-frozen-beast-in-black', 'Blind and Frozen', 'Beast in Black', 'E minor', 140, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['sweet-true-lies-beast-in-black', 'Sweet True Lies', 'Beast in Black', 'D minor', 150, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Industrial and goth rock
  ['wish-nine-inch-nails', 'Wish', 'Nine Inch Nails', 'E minor', 135, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['march-of-the-pigs-nine-inch-nails', 'March of the Pigs', 'Nine Inch Nails', 'E minor', 135, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['a-drug-against-war-kmfdm', 'A Drug Against War', 'KMFDM', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['juke-joint-jezebel-kmfdm', 'Juke-Joint Jezebel', 'KMFDM', 'E minor', 120, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['assimilate-skinny-puppy', 'Assimilate', 'Skinny Puppy', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['worlock-skinny-puppy', 'Worlock', 'Skinny Puppy', 'D minor', 120, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['lucretia-my-reflection-the-sisters-of-mercy', 'Lucretia My Reflection', 'The Sisters of Mercy', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['vision-thing-the-sisters-of-mercy', 'Vision Thing', 'The Sisters of Mercy', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['all-we-ever-wanted-was-everything-bauhaus', 'All We Ever Wanted Was Everything', 'Bauhaus', 'D major', 110, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],
  ['stigmata-martyr-bauhaus', 'Stigmata Martyr', 'Bauhaus', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ["shes-lost-control-joy-division", "She's Lost Control", 'Joy Division', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['atmosphere-joy-division', 'Atmosphere', 'Joy Division', 'D major', 120, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],
  ['plainsong-the-cure', 'Plainsong', 'The Cure', 'D major', 130, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['disintegration-the-cure', 'Disintegration', 'The Cure', 'D minor', 110, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['never-let-me-down-again-depeche-mode', 'Never Let Me Down Again', 'Depeche Mode', 'E minor', 110, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['stripped-depeche-mode', 'Stripped', 'Depeche Mode', 'D minor', 120, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['love-you-to-death-type-o-negative', 'Love You to Death', 'Type O Negative', 'D minor', 90, 3, 'DmP2', 'REP80', 'C_SHARP_POWER', 'Dm F C G'],
  ["my-girlfriends-girlfriend-type-o-negative", "My Girlfriend's Girlfriend", 'Type O Negative', 'E minor', 120, 3, 'EmP2', 'REP80', 'C_SHARP_POWER', 'Em G D A'],
  ['join-me-in-death-him', 'Join Me in Death', 'HIM', 'D minor', 120, 2, 'Dm2', 'REP80', 'EB_MIX', 'Dm F C G'],
  ['buried-alive-by-love-him', 'Buried Alive by Love', 'HIM', 'E minor', 130, 3, 'EmP2', 'REP80', 'EB_POWER', 'Em G D A'],

  // Women-fronted rock and metal
  ['bad-reputation-joan-jett', 'Bad Reputation', 'Joan Jett', 'E major', 150, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['i-hate-myself-for-loving-you-joan-jett', 'I Hate Myself for Loving You', 'Joan Jett', 'E major', 130, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['crazy-on-you-heart', 'Crazy on You', 'Heart', 'A minor', 130, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['these-dreams-heart', 'These Dreams', 'Heart', 'D major', 100, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],
  ['shadows-of-the-night-pat-benatar', 'Shadows of the Night', 'Pat Benatar', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['we-belong-pat-benatar', 'We Belong', 'Pat Benatar', 'D major', 120, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],
  ['just-a-girl-no-doubt', 'Just a Girl', 'No Doubt', 'D major', 130, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['spiderwebs-no-doubt', 'Spiderwebs', 'No Doubt', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['vow-garbage', 'Vow', 'Garbage', 'E minor', 120, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['special-garbage', 'Special', 'Garbage', 'D major', 110, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],
  ['miss-world-hole', 'Miss World', 'Hole', 'D major', 130, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['doll-parts-hole', 'Doll Parts', 'Hole', 'D major', 110, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],
  ["pretend-were-dead-l7", "Pretend We're Dead", 'L7', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['everglade-l7', 'Everglade', 'L7', 'D minor', 120, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['you-oughta-know-alanis-morissette', 'You Oughta Know', 'Alanis Morissette', 'E minor', 120, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['uninvited-alanis-morissette', 'Uninvited', 'Alanis Morissette', 'D minor', 120, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['complicated-avril-lavigne', 'Complicated', 'Avril Lavigne', 'D major', 80, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],
  ['my-happy-ending-avril-lavigne', 'My Happy Ending', 'Avril Lavigne', 'E minor', 130, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['rock-show-halestorm', 'Rock Show', 'Halestorm', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['vicious-halestorm', 'Vicious', 'Halestorm', 'D minor', 150, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G']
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

export const EXPANSION30_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION30_PATTERNS[pattern];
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

export const EXPANSION30_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
