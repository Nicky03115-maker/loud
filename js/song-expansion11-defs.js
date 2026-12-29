// Catalog definitions for the 100 songs added in the eleventh library expansion.
// 50 bands, two songs each: 25 bands new to the app and 25 bands with deep cuts.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note, with standard tuning and no capo.
// Every chord name used here exists in the chord library with more than one shape.

import { EXPANSION10_PATTERNS } from './song-expansion10-defs.js';

// Same 11-section progression shapes as the tenth expansion: every chart uses
// all eleven sections in song order.
export const EXPANSION11_PATTERNS = EXPANSION10_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Wage War (2) — new band
  ['stitch-wage-war', 'Stitch', 'Wage War', 'D minor', 160, 4, 'DmP3', 'REP88', 'DROP_B_POWER', 'Dm F C G'],
  ['low-wage-war', 'Low', 'Wage War', 'E minor', 128, 4, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Polaris (2) — new band
  ['masochist-polaris', 'Masochist', 'Polaris', 'D minor', 170, 4, 'DmP3', 'REP88', 'DROP_B_POWER', 'Dm F C G'],
  ['hypermania-polaris', 'Hypermania', 'Polaris', 'E minor', 160, 4, 'EmP3', 'REP80', 'DROP_B_POWER', 'Em G D A'],

  // Lorna Shore (2) — new band
  ['to-the-hellfire', 'To the Hellfire', 'Lorna Shore', 'D minor', 150, 4, 'DmP2', 'REP88', 'DROP_A_POWER', 'Dm F C G'],
  ['pain-remains-dancing-like-flames', 'Pain Remains I: Dancing Like Flames', 'Lorna Shore', 'D minor', 170, 4, 'DmP3', 'REP_LONG', 'DROP_A_POWER', 'Dm F C G'],

  // Slaughter to Prevail (2) — new band
  ['demolisher-stp', 'Demolisher', 'Slaughter to Prevail', 'D minor', 120, 4, 'DmP', 'REP88', 'DROP_A_POWER', 'Dm F C G'],
  ['baba-yaga-stp', 'Baba Yaga', 'Slaughter to Prevail', 'E minor', 140, 4, 'EmP3', 'REP80', 'DROP_A_POWER', 'Em G D A'],

  // Sleep Theory (2) — new band
  ['fallout-sleep-theory', 'Fallout', 'Sleep Theory', 'D minor', 118, 3, 'DmP2', 'REP80', 'LOW_POWER', 'Dm F C G'],
  ['stuck-in-my-head-sleep-theory', 'Stuck in My Head', 'Sleep Theory', 'E minor', 124, 3, 'EmP2', 'REP80', 'LOW_POWER', 'Em G D A'],

  // Nothing More (2) — new band
  ['this-is-the-time-ballast', 'This Is the Time (Ballast)', 'Nothing More', 'D minor', 90, 3, 'DmP', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['jenny-nothing-more', 'Jenny', 'Nothing More', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // From Ashes to New (2) — new band
  ['through-it-all-fatn', 'Through It All', 'From Ashes to New', 'E minor', 115, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['panic-fatn', 'Panic', 'From Ashes to New', 'E minor', 130, 3, 'EmP', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Solence (2) — new band
  ['death-do-us-part-solence', 'Death Do Us Part', 'Solence', 'E minor', 150, 3, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['feedback-solence', 'Feedback', 'Solence', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Set It Off (2) — new band
  ['wolf-in-sheeps-clothing-sio', "Wolf in Sheep's Clothing", 'Set It Off', 'E minor', 160, 3, 'Em3', 'REP80', 'STD_MIX', 'Em C G D'],
  ['partners-in-crime-sio', 'Partners in Crime', 'Set It Off', 'A minor', 140, 2, 'Am2', 'REP80', 'STD_MIX', 'Am C G D'],

  // Magnolia Park (2) — new band
  ['10-for-10-magnolia-park', '10 for 10', 'Magnolia Park', 'E minor', 150, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['kids-like-us-magnolia-park', 'Kids Like Us', 'Magnolia Park', 'D minor', 140, 3, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Point North (2) — new band
  ['into-the-dark-point-north', 'Into the Dark', 'Point North', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['hammer-point-north', 'Hammer', 'Point North', 'D minor', 150, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Starset (2) — new band
  ['my-demons-starset', 'My Demons', 'Starset', 'D minor', 130, 3, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['monster-starset', 'Monster', 'Starset', 'E minor', 135, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // Saint Asonia (2) — new band
  ['better-place-saint-asonta', 'Better Place', 'Saint Asonia', 'E minor', 140, 3, 'EmP', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['let-me-live-my-life-saint-asonta', 'Let Me Live My Life', 'Saint Asonia', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Nothingface (2) — new band
  ['bleed-out-nothingface', 'Bleed Out', 'Nothingface', 'D minor', 140, 3, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['pacifier-nothingface', 'Pacifier', 'Nothingface', 'E minor', 135, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // Spineshank (2) — new band
  ['new-disease-spineshank', 'New Disease', 'Spineshank', 'E minor', 150, 3, 'EmP3', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['synthetic-spineshank', 'Synthetic', 'Spineshank', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Dry Kill Logic (2) — new band
  ['nightmares-dry-kill-logic', 'Nightmares', 'Dry Kill Logic', 'D minor', 150, 3, 'DmP', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['rot-dry-kill-logic', 'Rot', 'Dry Kill Logic', 'E minor', 160, 4, 'EmP3', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Sevendust (2) — new band
  ['black-sevendust', 'Black', 'Sevendust', 'E minor', 100, 3, 'EmP', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['denial-sevendust', 'Denial', 'Sevendust', 'D minor', 120, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // 10 Years (2) — new band
  ['wasteland-10-years', 'Wasteland', '10 Years', 'D minor', 140, 3, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['through-the-iris-10-years', 'Through the Iris', '10 Years', 'A minor', 120, 2, 'Am1', 'REP80', 'STD_MIX', 'Am C G D'],

  // Evans Blue (2) — new band
  ['cold-but-im-still-here', "Cold (But I'm Still Here)", 'Evans Blue', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['over-evans-blue', 'Over', 'Evans Blue', 'E minor', 140, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],

  // Egypt Central (2) — new band
  ['white-rabbit-egypt-central', 'White Rabbit', 'Egypt Central', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['you-lie-egypt-central', 'You Lie', 'Egypt Central', 'D minor', 150, 3, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Red (2) — new band
  ['breathe-into-me-red', 'Breathe Into Me', 'Red', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['already-over-red', 'Already Over', 'Red', 'D minor', 150, 3, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Thousand Foot Krutch (2) — new band
  ['fire-it-up-tfk', 'Fire It Up', 'Thousand Foot Krutch', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['courtesy-call-tfk', 'Courtesy Call', 'Thousand Foot Krutch', 'E minor', 128, 2, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],

  // Otherwise (2) — new band
  ['soldiers-otherwise', 'Soldiers', 'Otherwise', 'E minor', 140, 3, 'EmP2', 'REP80', 'EB_POWER', 'Em G D A'],
  ['die-for-you-otherwise', 'Die for You', 'Otherwise', 'D minor', 135, 3, 'DmP', 'REP80', 'EB_POWER', 'Dm F C G'],

  // Dead Poet Society (2) — new band
  ['brkn-dead-poet-society', 'brkn.', 'Dead Poet Society', 'E minor', 135, 4, 'EmP3', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['sick-little-games-dps', '.Sick Little Games.', 'Dead Poet Society', 'D minor', 145, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Ayron Jones (2) — new band
  ['take-me-away-ayron-jones', 'Take Me Away', 'Ayron Jones', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['mercy-ayron-jones', 'Mercy', 'Ayron Jones', 'G major', 130, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // Alter Bridge (2) — deep cuts
  ['open-your-eyes-alter-bridge', 'Open Your Eyes', 'Alter Bridge', 'D minor', 138, 3, 'DmP2', 'REP80', 'EB_POWER', 'Dm F C G'],
  ['come-to-life-alter-bridge', 'Come to Life', 'Alter Bridge', 'E minor', 150, 4, 'EmP3', 'REP88', 'EB_POWER', 'Em G D A'],

  // Chevelle (2) — deep cuts
  ['the-clincher', 'The Clincher', 'Chevelle', 'E minor', 150, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['jars-chevelle', 'Jars', 'Chevelle', 'D minor', 130, 3, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Seether (2) — deep cuts
  ['driven-under-seether', 'Driven Under', 'Seether', 'E minor', 140, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['truth-seether', 'Truth', 'Seether', 'D minor', 120, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Trivium (2) — deep cuts
  ['down-from-the-sky-trivium', 'Down from the Sky', 'Trivium', 'D minor', 170, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['strife-trivium', 'Strife', 'Trivium', 'E minor', 170, 4, 'EmP2', 'REP88', 'DROP_CS_POWER', 'Em G D A'],

  // Killswitch Engage (2) — deep cuts
  ['a-bid-farewell-kse', 'A Bid Farewell', 'Killswitch Engage', 'D minor', 160, 4, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['hate-by-design-kse', 'Hate by Design', 'Killswitch Engage', 'E minor', 150, 4, 'EmP3', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Lamb of God (2) — deep cuts
  ['now-youve-got-something-to-die-for', "Now You've Got Something to Die For", 'Lamb of God', 'D minor', 180, 4, 'DmP3', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['ghost-walking-log', 'Ghost Walking', 'Lamb of God', 'D minor', 130, 4, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Machine Head (2) — deep cuts
  ['halo-machine-head', 'Halo', 'Machine Head', 'E minor', 140, 4, 'EmP', 'REP_LONG', 'DROP_C_POWER', 'Em G D A'],
  ['clenching-the-fists-of-dissent', 'Clenching the Fists of Dissent', 'Machine Head', 'E minor', 160, 4, 'EmP3', 'REP_LONG', 'DROP_C_POWER', 'Em G D A'],

  // Bullet for My Valentine (2) — deep cuts
  ['hand-of-blood-bfmv', 'Hand of Blood', 'Bullet for My Valentine', 'D minor', 170, 4, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['the-last-fight-bfmv', 'The Last Fight', 'Bullet for My Valentine', 'E minor', 160, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // All That Remains (2) — deep cuts
  ['six-all-that-remains', 'Six', 'All That Remains', 'D minor', 180, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['hold-on-all-that-remains', 'Hold On', 'All That Remains', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // As I Lay Dying (2) — deep cuts
  ['94-hours-aild', '94 Hours', 'As I Lay Dying', 'E minor', 170, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['nothing-left-aild', 'Nothing Left', 'As I Lay Dying', 'D minor', 180, 4, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Atreyu (2) — deep cuts
  ['right-side-of-the-bed-atreyu', 'Right Side of the Bed', 'Atreyu', 'E minor', 150, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['bleeding-mascara-atreyu', 'Bleeding Mascara', 'Atreyu', 'D minor', 160, 4, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Breaking Benjamin (2) — deep cuts
  ['failure-breaking-benjamin', 'Failure', 'Breaking Benjamin', 'D minor', 150, 3, 'DmP2', 'REP80', 'DROP_B_POWER', 'Dm F C G'],
  ['red-cold-river', 'Red Cold River', 'Breaking Benjamin', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_B_POWER', 'Em G D A'],

  // Three Days Grace (2) — deep cuts
  ['riot-three-days-grace', 'Riot', 'Three Days Grace', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['chalk-outline-tdg', 'Chalk Outline', 'Three Days Grace', 'D minor', 140, 3, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Papa Roach (2) — deep cuts
  ['no-apologies-papa-roach', 'No Apologies', 'Papa Roach', 'E minor', 150, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['elevate-papa-roach', 'Elevate', 'Papa Roach', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Shinedown (2) — deep cuts
  ['devour-shinedown', 'Devour', 'Shinedown', 'E minor', 140, 3, 'EmP2', 'REP80', 'EB_POWER', 'Em G D A'],
  ['bully-shinedown', 'Bully', 'Shinedown', 'D minor', 140, 3, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Halestorm (2) — deep cuts
  ['mz-hyde-halestorm', 'Mz. Hyde', 'Halestorm', 'D minor', 140, 3, 'DmP2', 'REP80', 'EB_POWER', 'Dm F C G'],
  ['i-like-it-heavy-halestorm', 'I Like It Heavy', 'Halestorm', 'E minor', 150, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],

  // Motionless in White (2) — deep cuts
  ['reincarnate-miw', 'Reincarnate', 'Motionless in White', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_B_POWER', 'Dm F C G'],
  ['devils-night-miw', "Devil's Night", 'Motionless in White', 'E minor', 150, 3, 'EmP', 'REP80', 'DROP_B_POWER', 'Em G D A'],

  // Bring Me The Horizon (2) — deep cuts
  ['mantra-bmth', 'MANTRA', 'Bring Me The Horizon', 'E minor', 150, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['happy-song-bmth', 'Happy Song', 'Bring Me The Horizon', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Parkway Drive (2) — deep cuts
  ['bottom-feeder-parkway-drive', 'Bottom Feeder', 'Parkway Drive', 'D minor', 150, 3, 'DmP2', 'REP80', 'DROP_B_POWER', 'Dm F C G'],
  ['prey-parkway-drive', 'Prey', 'Parkway Drive', 'E minor', 140, 3, 'EmP3', 'REP80', 'DROP_B_POWER', 'Em G D A'],

  // I Prevail (2) — deep cuts
  ['bow-down-i-prevail', 'Bow Down', 'I Prevail', 'D minor', 160, 4, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['body-bag-i-prevail', 'Body Bag', 'I Prevail', 'E minor', 170, 4, 'EmP3', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Spiritbox (2) — deep cuts
  ['blessed-be-spiritbox', 'Blessed Be', 'Spiritbox', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_CS_POWER', 'Dm F C G'],
  ['secret-garden-spiritbox', 'Secret Garden', 'Spiritbox', 'E minor', 130, 3, 'EmP', 'REP80', 'DROP_CS_POWER', 'Em G D A'],

  // Gojira (2) — deep cuts
  ['the-heaviest-matter-of-the-universe', 'The Heaviest Matter of the Universe', 'Gojira', 'D minor', 160, 4, 'DmP2', 'REP_LONG', 'DROP_C_POWER', 'Dm F C G'],
  ['amazonia-gojira', 'Amazonia', 'Gojira', 'E minor', 140, 3, 'EmP3', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Turnstile (2) — deep cuts
  ['holiday-turnstile', 'Holiday', 'Turnstile', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['blackout-turnstile', 'Blackout', 'Turnstile', 'D minor', 160, 3, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],

  // The Warning (2) — deep cuts
  ['disciple-the-warning', 'Disciple', 'The Warning', 'E minor', 150, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['error-the-warning', 'Error', 'The Warning', 'D minor', 170, 4, 'DmP3', 'REP88', 'DROP_D_POWER', 'Dm F C G'],

  // Flyleaf (2) — deep cuts
  ['again-flyleaf', 'Again', 'Flyleaf', 'E minor', 150, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['cassie-flyleaf', 'Cassie', 'Flyleaf', 'D minor', 140, 3, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G']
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

export const EXPANSION11_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION11_PATTERNS[pattern];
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

export const EXPANSION11_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
