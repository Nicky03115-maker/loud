// Catalog definitions for the 100 songs added in the thirty-fifth library
// expansion (song batch 33). Spread across five lanes, ten bands and two songs
// each: punk and hardcore; southern rock and blues rock deeper cuts; modern
// metalcore and post-hardcore; 70s and 80s hard rock and AOR; and 90s grunge
// and alternative rock deeper cuts. Twenty-eight bands are new to the library,
// including Iggy Pop, Patti Smith, Television, Outlaws, The Black Crowes,
// Phinehas, Loathe, Krokus, Aldo Nova and Spacehog.
// Every song was checked against the full library by title and artist before it
// was added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Original tunings are stated in the matching chart note. Every chart
// has 11 sections.

import { EXPANSION34_PATTERNS } from './song-expansion34-defs.js';

// Same 11-section progression shapes as the previous expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION35_PATTERNS = EXPANSION34_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Punk and hardcore
  ['lust-for-life-iggy-pop', 'Lust for Life', 'Iggy Pop', 'A major', 125, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['the-passenger-iggy-pop', 'The Passenger', 'Iggy Pop', 'A minor', 135, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['gimme-danger-the-stooges', 'Gimme Danger', 'The Stooges', 'G major', 110, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['raw-power-the-stooges', 'Raw Power', 'The Stooges', 'A major', 150, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['kick-out-the-jams-mc5', 'Kick Out the Jams', 'MC5', 'E major', 150, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['shakin-street-mc5', "Shakin' Street", 'MC5', 'A major', 140, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['personality-crisis-new-york-dolls', 'Personality Crisis', 'New York Dolls', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['jet-boy-new-york-dolls', 'Jet Boy', 'New York Dolls', 'A major', 150, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['because-the-night-patti-smith', 'Because the Night', 'Patti Smith', 'A minor', 125, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['dancing-barefoot-patti-smith', 'Dancing Barefoot', 'Patti Smith', 'D major', 130, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['marquee-moon-television', 'Marquee Moon', 'Television', 'D major', 140, 3, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['see-no-evil-television', 'See No Evil', 'Television', 'G major', 145, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['teenage-kicks-the-undertones', 'Teenage Kicks', 'The Undertones', 'D major', 160, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['here-comes-the-summer-the-undertones', 'Here Comes the Summer', 'The Undertones', 'G major', 150, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['hear-nothing-see-nothing-say-nothing-discharge', 'Hear Nothing See Nothing Say Nothing', 'Discharge', 'D minor', 170, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['protest-and-survive-discharge', 'Protest and Survive', 'Discharge', 'E minor', 180, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['greatest-cockney-rip-off-cockney-rejects', 'Greatest Cockney Rip Off', 'Cockney Rejects', 'E major', 165, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['the-power-and-the-glory-cockney-rejects', 'The Power and the Glory', 'Cockney Rejects', 'G major', 160, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['sonic-reducer-dead-boys', 'Sonic Reducer', 'Dead Boys', 'A major', 170, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['all-this-and-more-dead-boys', 'All This and More', 'Dead Boys', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // Southern rock and blues rock deeper cuts
  ['green-grass-and-high-tides-outlaws', 'Green Grass and High Tides', 'Outlaws', 'D major', 140, 3, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['there-goes-another-love-song-outlaws', 'There Goes Another Love Song', 'Outlaws', 'G major', 120, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['cant-you-see-the-marshall-tucker-band', "Can't You See", 'The Marshall Tucker Band', 'D major', 90, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G A'],
  ['fire-on-the-mountain-the-marshall-tucker-band', 'Fire on the Mountain', 'The Marshall Tucker Band', 'G major', 110, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['jim-dandy-black-oak-arkansas', 'Jim Dandy', 'Black Oak Arkansas', 'E major', 140, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['lord-have-mercy-on-my-soul-black-oak-arkansas', 'Lord Have Mercy on My Soul', 'Black Oak Arkansas', 'G major', 110, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['dixie-chicken-little-feat', 'Dixie Chicken', 'Little Feat', 'G major', 100, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['willin-little-feat', "Willin'", 'Little Feat', 'D major', 85, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G A'],
  ['the-devil-went-down-to-georgia-the-charlie-daniels-band', 'The Devil Went Down to Georgia', 'The Charlie Daniels Band', 'D minor', 145, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['long-haired-country-boy-the-charlie-daniels-band', 'Long Haired Country Boy', 'The Charlie Daniels Band', 'G major', 100, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['jealous-again-the-black-crowes', 'Jealous Again', 'The Black Crowes', 'G major', 120, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['remedy-the-black-crowes', 'Remedy', 'The Black Crowes', 'A major', 130, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['dumas-walker-kentucky-headhunters', 'Dumas Walker', 'Kentucky Headhunters', 'G major', 140, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['walk-softly-on-this-heart-of-mine-kentucky-headhunters', 'Walk Softly on This Heart of Mine', 'Kentucky Headhunters', 'D major', 120, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['look-the-other-way-tyler-bryant-and-the-shakedown', 'Look the Other Way', 'Tyler Bryant & the Shakedown', 'E minor', 130, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['on-to-the-next-tyler-bryant-and-the-shakedown', 'On to the Next', 'Tyler Bryant & the Shakedown', 'G major', 135, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['oh-no-goodbye-june', 'Oh No', 'Goodbye June', 'E minor', 125, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['daisy-goodbye-june', 'Daisy', 'Goodbye June', 'D major', 120, 3, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['shake-em-on-down-north-mississippi-allstars', "Shake 'Em on Down", 'North Mississippi Allstars', 'G major', 110, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['goin-down-south-north-mississippi-allstars', "Goin' Down South", 'North Mississippi Allstars', 'D minor', 105, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Modern metalcore and post-hardcore
  ['nihilist-architects', 'Nihilist', 'Architects', 'E minor', 160, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['royal-beggars-architects', 'Royal Beggars', 'Architects', 'D minor', 150, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['four-walls-while-she-sleeps', 'Four Walls', 'While She Sleeps', 'E minor', 160, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['silence-speaks-while-she-sleeps', 'Silence Speaks', 'While She Sleeps', 'D minor', 150, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['the-price-of-agony-fit-for-a-king', 'The Price of Agony', 'Fit for a King', 'D minor', 160, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['breaking-point-fit-for-a-king', 'Breaking Point', 'Fit for a King', 'E minor', 165, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['dead-choir-phinehas', 'Dead Choir', 'Phinehas', 'D minor', 170, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['my-horses-are-many-phinehas', 'My Horses Are Many', 'Phinehas', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['lucid-polaris', 'Lucid', 'Polaris', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-remedy-polaris', 'The Remedy', 'Polaris', 'D minor', 160, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['the-place-i-feel-safest-currents', 'The Place I Feel Safest', 'Currents', 'D minor', 155, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['better-days-currents', 'Better Days', 'Currents', 'E minor', 150, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['darkbloom-invent-animate', 'Darkbloom', 'Invent Animate', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['shade-astray-invent-animate', 'Shade Astray', 'Invent Animate', 'D minor', 145, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['two-way-mirror-loathe', 'Two-Way Mirror', 'Loathe', 'D minor', 120, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['aggressive-evolution-loathe', 'Aggressive Evolution', 'Loathe', 'E minor', 150, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['coven-thornhill', 'Coven', 'Thornhill', 'E minor', 155, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['arkangel-thornhill', 'Arkangel', 'Thornhill', 'D minor', 150, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['you-wont-be-missed-like-moths-to-flames', "You Won't Be Missed", 'Like Moths to Flames', 'D minor', 150, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['the-dying-hymn-like-moths-to-flames', 'The Dying Hymn', 'Like Moths to Flames', 'E minor', 145, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // 70s and 80s hard rock and AOR
  ['child-in-time-deep-purple', 'Child in Time', 'Deep Purple', 'A minor', 115, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['black-night-deep-purple', 'Black Night', 'Deep Purple', 'E minor', 135, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['street-of-dreams-rainbow', 'Street of Dreams', 'Rainbow', 'E minor', 120, 3, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['kill-the-king-rainbow', 'Kill the King', 'Rainbow', 'D minor', 150, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-wizard-uriah-heep', 'The Wizard', 'Uriah Heep', 'G major', 120, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['july-morning-uriah-heep', 'July Morning', 'Uriah Heep', 'E minor', 115, 3, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['razamanaz-nazareth', 'Razamanaz', 'Nazareth', 'A major', 140, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['expect-no-mercy-nazareth', 'Expect No Mercy', 'Nazareth', 'E minor', 145, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['let-it-ride-bachman-turner-overdrive', 'Let It Ride', 'Bachman-Turner Overdrive', 'G major', 130, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['roll-on-down-the-highway-bachman-turner-overdrive', 'Roll On Down the Highway', 'Bachman-Turner Overdrive', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['i-like-to-rock-april-wine', 'I Like to Rock', 'April Wine', 'A major', 145, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['sign-of-the-gypsy-queen-april-wine', 'Sign of the Gypsy Queen', 'April Wine', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['fight-the-good-fight-triumph', 'Fight the Good Fight', 'Triumph', 'E minor', 135, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['hold-on-triumph', 'Hold On', 'Triumph', 'D major', 125, 3, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['long-stick-goes-boom-krokus', 'Long Stick Goes Boom', 'Krokus', 'E major', 140, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['screaming-in-the-night-krokus', 'Screaming in the Night', 'Krokus', 'D minor', 125, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['fantasy-aldo-nova', 'Fantasy', 'Aldo Nova', 'E minor', 145, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['foolin-yourself-aldo-nova', "Foolin' Yourself", 'Aldo Nova', 'A major', 135, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['rock-you-helix', 'Rock You', 'Helix', 'E major', 150, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['heavy-metal-love-helix', 'Heavy Metal Love', 'Helix', 'D major', 135, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // 90s grunge and alternative rock deeper cuts
  ['crackerman-stone-temple-pilots', 'Crackerman', 'Stone Temple Pilots', 'G major', 140, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['piece-of-pie-stone-temple-pilots', 'Piece of Pie', 'Stone Temple Pilots', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['mayonaise-the-smashing-pumpkins', 'Mayonaise', 'The Smashing Pumpkins', 'D major', 100, 3, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['soma-the-smashing-pumpkins', 'Soma', 'The Smashing Pumpkins', 'E minor', 110, 3, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['greedy-fly-bush', 'Greedy Fly', 'Bush', 'D minor', 125, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['letting-the-cables-sleep-bush', 'Letting the Cables Sleep', 'Bush', 'G major', 90, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['arrow-candlebox', 'Arrow', 'Candlebox', 'G major', 130, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['understanding-candlebox', 'Understanding', 'Candlebox', 'A major', 110, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['all-the-kids-are-right-local-h', 'All the Kids Are Right', 'Local H', 'E minor', 125, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['california-songs-local-h', 'California Songs', 'Local H', 'G major', 135, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['change-blind-melon', 'Change', 'Blind Melon', 'G major', 110, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['galaxie-blind-melon', 'Galaxie', 'Blind Melon', 'A major', 130, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['wake-up-mad-season', 'Wake Up', 'Mad Season', 'E minor', 85, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['long-gone-day-mad-season', 'Long Gone Day', 'Mad Season', 'D minor', 100, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['in-the-meantime-spacehog', 'In the Meantime', 'Spacehog', 'G major', 115, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['mungo-city-spacehog', 'Mungo City', 'Spacehog', 'A major', 125, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['sworn-and-broken-screaming-trees', 'Sworn and Broken', 'Screaming Trees', 'G major', 110, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['all-i-know-screaming-trees', 'All I Know', 'Screaming Trees', 'D major', 120, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['touch-peel-and-stand-days-of-the-new', 'Touch, Peel and Stand', 'Days of the New', 'D minor', 110, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-down-town-days-of-the-new', 'The Down Town', 'Days of the New', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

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

export const EXPANSION35_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION35_PATTERNS[pattern];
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

export const EXPANSION35_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
