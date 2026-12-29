// Catalog definitions for the 100 songs added in the twelfth library expansion.
// 50 bands, two songs each: 25 bands new to the app and 25 bands with deep cuts.
// The first half leans punk, emo, post-hardcore, metalcore and classic heavy metal.
// Sum 41, Simple Plan, Good Charlotte, The Used, Thrice, Pierce the Veil,
// Sleeping With Sirens, Black Veil Brides, Bad Religion, NOFX, Alkaline Trio
// and the classic metal bands from the suggested list are already in the app,
// so they were kept for the deep-cut half or swapped for new bands.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note, with standard tuning and no capo.
// Every chord name used here exists in the chord library with more than one shape.

import { EXPANSION9_PATTERNS } from './song-expansion9-defs.js';

// Same 11-section progression shapes as the ninth expansion: every chart uses
// all eleven sections in song order.
export const EXPANSION12_PATTERNS = EXPANSION9_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Silverstein (2) — new band
  ['smile-in-your-sleep-silverstein', 'Smile in Your Sleep', 'Silverstein', 'E minor', 172, 4, 'EmP3', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['my-heroine-silverstein', 'My Heroine', 'Silverstein', 'D minor', 156, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Saosin (2) — new band
  ['seven-years-saosin', 'Seven Years', 'Saosin', 'E minor', 168, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['voices-saosin', 'Voices', 'Saosin', 'D minor', 165, 3, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Asking Alexandria (2) — new band
  ['the-final-episode-asking-alexandria', "The Final Episode (Let's Change the Channel)", 'Asking Alexandria', 'D minor', 150, 4, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['not-the-american-average-asking-alexandria', 'Not the American Average', 'Asking Alexandria', 'E minor', 145, 4, 'EmP3', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Of Mice & Men (2) — new band
  ['second-and-sebring-of-mice-and-men', 'Second & Sebring', 'Of Mice & Men', 'D minor', 160, 4, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['would-you-still-be-there-of-mice-and-men', 'Would You Still Be There', 'Of Mice & Men', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // We Came as Romans (2) — new band
  ['to-plant-a-seed-wcar', 'To Plant a Seed', 'We Came as Romans', 'E minor', 150, 4, 'EmP3', 'REP80', 'DROP_B_POWER', 'Em G D A'],
  ['tracing-back-roots-wcar', 'Tracing Back Roots', 'We Came as Romans', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Memphis May Fire (2) — new band
  ['the-sinner-memphis-may-fire', 'The Sinner', 'Memphis May Fire', 'D minor', 160, 4, 'DmP3', 'REP80', 'DROP_B_POWER', 'Dm F C G'],
  ['vices-memphis-may-fire', 'Vices', 'Memphis May Fire', 'E minor', 150, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // The Ghost Inside (2) — new band
  ['engine-45-ghost-inside', 'Engine 45', 'The Ghost Inside', 'D minor', 175, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dear-youth-ghost-inside', 'Dear Youth', 'The Ghost Inside', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Beartooth (2) — new band
  ['in-between-beartooth', 'In Between', 'Beartooth', 'E minor', 160, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['sick-of-me-beartooth', 'Sick of Me', 'Beartooth', 'D minor', 168, 4, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Knocked Loose (2) — new band
  ['counting-worms-knocked-loose', 'Counting Worms', 'Knocked Loose', 'E minor', 180, 4, 'EmP3', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['mistakes-like-fractures-knocked-loose', 'Mistakes Like Fractures', 'Knocked Loose', 'D minor', 175, 4, 'DmP3', 'REP80', 'DROP_B_POWER', 'Dm F C G'],

  // A Day to Remember (2) — new band
  ['the-downfall-of-us-all-adtr', 'The Downfall of Us All', 'A Day to Remember', 'E minor', 160, 4, 'EmP3', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['all-signs-point-to-lauderdale-adtr', 'All Signs Point to Lauderdale', 'A Day to Remember', 'D minor', 152, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Underoath (2) — new band
  ['writing-on-the-walls-underoath', 'Writing on the Walls', 'Underoath', 'E minor', 155, 4, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['reinventing-your-exit-underoath', 'Reinventing Your Exit', 'Underoath', 'D minor', 170, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Thursday (2) — new band
  ['understanding-in-a-car-crash-thursday', 'Understanding in a Car Crash', 'Thursday', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['cross-out-the-eyes-thursday', 'Cross Out the Eyes', 'Thursday', 'D minor', 160, 3, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Hawthorne Heights (2) — new band
  ['ohio-is-for-lovers-hawthorne-heights', 'Ohio Is for Lovers', 'Hawthorne Heights', 'E minor', 170, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['saying-sorry-hawthorne-heights', 'Saying Sorry', 'Hawthorne Heights', 'D minor', 160, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // The Story So Far (2) — new band
  ['quicksand-story-so-far', 'Quicksand', 'The Story So Far', 'D major', 180, 3, 'D2', 'REP80', 'STD_MIX', 'D A G D'],
  ['roam-story-so-far', 'Roam', 'The Story So Far', 'G major', 175, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // Refused (2) — new band
  ['new-noise-refused', 'New Noise', 'Refused', 'E minor', 160, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['rather-be-dead-refused', 'Rather Be Dead', 'Refused', 'D minor', 170, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Pennywise (2) — new band
  ['bro-hymn-pennywise', 'Bro Hymn', 'Pennywise', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['alien-pennywise', 'Alien', 'Pennywise', 'D minor', 170, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // The Distillers (2) — new band
  ['drain-the-blood-distillers', 'Drain the Blood', 'The Distillers', 'D minor', 170, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['city-of-angels-distillers', 'City of Angels', 'The Distillers', 'E minor', 160, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],

  // Descendents (2) — new band
  ['suburban-home-descendents', 'Suburban Home', 'Descendents', 'D major', 190, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['silly-girl-descendents', 'Silly Girl', 'Descendents', 'G major', 200, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],

  // Millencolin (2) — new band
  ['no-cigar-millencolin', 'No Cigar', 'Millencolin', 'E minor', 170, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['penguins-and-polarbears-millencolin', 'Penguins & Polarbears', 'Millencolin', 'D major', 160, 2, 'D2', 'REP80', 'STD_MIX', 'D A G D'],

  // Stryper (2) — new band
  ['soldiers-under-command-stryper', 'Soldiers Under Command', 'Stryper', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['to-hell-with-the-devil-stryper', 'To Hell with the Devil', 'Stryper', 'D minor', 130, 3, 'DmP', 'REP80', 'EB_POWER', 'Dm F C G'],

  // Winger (2) — new band
  ['seventeen-winger', 'Seventeen', 'Winger', 'D major', 130, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['miles-away-winger', 'Miles Away', 'Winger', 'G major', 140, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // Kix (2) — new band
  ['dont-close-your-eyes-kix', "Don't Close Your Eyes", 'Kix', 'E minor', 130, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['cold-blood-kix', 'Cold Blood', 'Kix', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Y&T (2) — new band
  ['mean-streak-y-t', 'Mean Streak', 'Y&T', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['summertime-girls-y-t', 'Summertime Girls', 'Y&T', 'D major', 145, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Anvil (2) — new band
  ['metal-on-metal-anvil', 'Metal on Metal', 'Anvil', 'E minor', 150, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['march-of-the-crabs-anvil', 'March of the Crabs', 'Anvil', 'D minor', 160, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Savatage (2) — new band
  ['hall-of-the-mountain-king-savatage', 'Hall of the Mountain King', 'Savatage', 'D minor', 140, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['gutter-ballet-savatage', 'Gutter Ballet', 'Savatage', 'E minor', 130, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],

  // Slipknot (2) — deep cuts
  ['sarcastrophe', 'Sarcastrophe', 'Slipknot', 'D minor', 140, 4, 'DmP2', 'REP80', 'DROP_B_POWER', 'Dm F C G'],
  ['skeptic', 'Skeptic', 'Slipknot', 'E minor', 155, 4, 'EmP3', 'REP80', 'DROP_B_POWER', 'Em G D A'],

  // Pantera (2) — deep cuts
  ['goddamn-electric', 'Goddamn Electric', 'Pantera', 'D minor', 140, 4, 'DmP3', 'REP80', 'D_STD_POWER', 'Dm F C G'],
  ['yesterday-dont-mean-shit', "Yesterday Don't Mean Shit", 'Pantera', 'E minor', 150, 4, 'EmP2', 'REP80', 'D_STD_POWER', 'Em G D A'],

  // Rage Against the Machine (2) — deep cuts
  ['revolver-ratm', 'Revolver', 'Rage Against The Machine', 'E minor', 150, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['without-a-face-ratm', 'Without a Face', 'Rage Against The Machine', 'D minor', 160, 4, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Metallica (2) — deep cuts
  ['disposable-heroes', 'Disposable Heroes', 'Metallica', 'E minor', 196, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['leper-messiah', 'Leper Messiah', 'Metallica', 'D minor', 180, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Nirvana (2) — deep cuts
  ['stay-away-nirvana', 'Stay Away', 'Nirvana', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['milk-it-nirvana', 'Milk It', 'Nirvana', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // AC/DC (2) — deep cuts
  ['girls-got-rhythm', 'Girls Got Rhythm', 'AC/DC', 'E minor', 140, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['rock-and-roll-damnation', 'Rock and Roll Damnation', 'AC/DC', 'D major', 135, 2, 'D2', 'REP80', 'STD_MIX', 'D A G D'],

  // Thin Lizzy (2) — deep cuts
  ['jailbreak-thin-lizzy', 'Jailbreak', 'Thin Lizzy', 'E minor', 145, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['cowboy-song-thin-lizzy', 'Cowboy Song', 'Thin Lizzy', 'D major', 140, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Rush (2) — deep cuts
  ['limelight-rush', 'Limelight', 'Rush', 'D major', 136, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['the-spirit-of-radio-rush', 'The Spirit of Radio', 'Rush', 'E minor', 140, 4, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],

  // Boston (2) — deep cuts
  ['peace-of-mind-boston', 'Peace of Mind', 'Boston', 'D major', 132, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['dont-look-back-boston', "Don't Look Back", 'Boston', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // ZZ Top (2) — deep cuts
  ['la-grange', 'La Grange', 'ZZ Top', 'A minor', 162, 3, 'Am2', 'REP80', 'STD_MIX', 'Am C G D'],
  ['gimme-all-your-lovin', "Gimme All Your Lovin'", 'ZZ Top', 'D major', 120, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Styx (2) — deep cuts
  ['blue-collar-man-long-nights', 'Blue Collar Man (Long Nights)', 'Styx', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['too-much-time-on-my-hands', 'Too Much Time on My Hands', 'Styx', 'D major', 135, 3, 'D2', 'REP80', 'STD_MIX', 'D A G D'],

  // Queensrÿche (2) — deep cuts
  ['silent-lucidity', 'Silent Lucidity', 'Queensrÿche', 'D major', 120, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['jet-city-woman', 'Jet City Woman', 'Queensrÿche', 'E minor', 135, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Dream Theater (2) — deep cuts
  ['another-day-dream-theater', 'Another Day', 'Dream Theater', 'E minor', 140, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-spirit-carries-on', 'The Spirit Carries On', 'Dream Theater', 'D major', 130, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Dokken (2) — deep cuts
  ['in-my-dreams-dokken', 'In My Dreams', 'Dokken', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['breaking-the-chains-dokken', 'Breaking the Chains', 'Dokken', 'D minor', 135, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Ratt (2) — deep cuts
  ['wanted-man-ratt', 'Wanted Man', 'Ratt', 'E minor', 140, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['youre-in-love-ratt', "You're in Love", 'Ratt', 'D minor', 135, 3, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Quiet Riot (2) — deep cuts
  ['slick-black-cadillac', 'Slick Black Cadillac', 'Quiet Riot', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-wild-and-the-young', 'The Wild and the Young', 'Quiet Riot', 'D minor', 135, 3, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Nightwish (2) — deep cuts
  ['ghost-love-score', 'Ghost Love Score', 'Nightwish', 'D minor', 130, 4, 'DmP2', 'REP_LONG', 'STD_POWER', 'Dm F C G'],
  ['ever-dream-nightwish', 'Ever Dream', 'Nightwish', 'E minor', 140, 4, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],

  // Black Label Society (2) — deep cuts
  ['fire-it-up-bls', 'Fire It Up', 'Black Label Society', 'D minor', 150, 4, 'DmP3', 'REP80', 'DROP_B_POWER', 'Dm F C G'],
  ['in-this-river', 'In This River', 'Black Label Society', 'E minor', 130, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Children of Bodom (2) — deep cuts
  ['hate-me-cob', 'Hate Me!', 'Children of Bodom', 'D minor', 170, 4, 'DmP3', 'REP88', 'D_STD_POWER', 'Dm F C G'],
  ['downfall-cob', 'Downfall', 'Children of Bodom', 'E minor', 175, 4, 'EmP3', 'REP88', 'D_STD_POWER', 'Em G D A'],

  // In Flames (2) — deep cuts
  ['cloud-connected', 'Cloud Connected', 'In Flames', 'D minor', 150, 4, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['my-sweet-shadow', 'My Sweet Shadow', 'In Flames', 'E minor', 160, 4, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Europe (2) — deep cuts
  ['superstitious-europe', 'Superstitious', 'Europe', 'E minor', 135, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['carrie-europe', 'Carrie', 'Europe', 'D major', 140, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Simple Plan (2) — deep cuts
  ['addicted-simple-plan', 'Addicted', 'Simple Plan', 'D major', 160, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['shut-up-simple-plan', 'Shut Up!', 'Simple Plan', 'E minor', 170, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Good Charlotte (2) — deep cuts
  ['the-river-good-charlotte', 'The River', 'Good Charlotte', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['dance-floor-anthem', 'Dance Floor Anthem', 'Good Charlotte', 'D major', 130, 2, 'D2', 'REP80', 'STD_MIX', 'D A G D'],

  // The Used (2) — deep cuts
  ['a-box-full-of-sharp-objects', 'A Box Full of Sharp Objects', 'The Used', 'E minor', 170, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-bird-and-the-worm', 'The Bird and the Worm', 'The Used', 'D minor', 150, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Thrice (2) — deep cuts
  ['stare-at-the-sun', 'Stare at the Sun', 'Thrice', 'D minor', 160, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['black-honey-thrice', 'Black Honey', 'Thrice', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A']
];

const HARD_OPEN = {
  1: 'A slow, gentle song with open chords and space.',
  2: 'A steady acoustic strum with clean chord changes.',
  3: 'A quicker strum with barre chords and tight changes.',
  4: 'A fast, demanding strum with big chord leaps.'
};
const HARD_POWER = {
  1: 'A slow, heavy riff with simple power chords.',
  2: 'A steady rock riff with tight power chords.',
  3: 'A fast, driving riff with strict timing.',
  4: 'Very fast power chords with sharp changes and stamina.'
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

export const EXPANSION12_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION12_PATTERNS[pattern];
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

export const EXPANSION12_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
