// Catalog definitions for the 100 songs added in the sixty-first library
// expansion (song batch 59). Spread across five lanes, ten bands and two songs
// each: Italian rock and metal; post-metal and post-rock; funk rock and alt-funk;
// 2010s garage punk and indie punk; and Swedish and Nordic metal. 19 bands are new to the library and 31 bands add deeper cuts. Every song was checked against
// the full library by title and artist before it was added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chart has
// 11 sections.

import { EXPANSION60_PATTERNS } from './song-expansion60-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION61_PATTERNS = EXPANSION60_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Italian rock and metal
  ['holy-thunderforce-rhapsody', 'Holy Thunderforce', 'Rhapsody', 'D minor', 180, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['rain-of-a-thousand-flames-rhapsody', 'Rain of a Thousand Flames', 'Rhapsody', 'E minor', 172, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['holocaust-labyrinth', 'Holocaust', 'Labyrinth', 'E minor', 168, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['lady-lost-in-time-labyrinth', 'Lady Lost in Time', 'Labyrinth', 'A minor', 152, 3, 'AmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  ['the-calling-vision-divine', 'The Calling', 'Vision Divine', 'D minor', 148, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-perfect-machine-vision-divine', 'The Perfect Machine', 'Vision Divine', 'E minor', 156, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-divided-heart-elvenking', 'The Divided Heart', 'Elvenking', 'E minor', 164, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['pagan-purity-elvenking', 'Pagan Purity', 'Elvenking', 'D minor', 172, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['a-night-in-the-city-trick-or-treat', 'A Night in the City', 'Trick or Treat', 'A major', 160, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['paper-dragon-trick-or-treat', 'Paper Dragon', 'Trick or Treat', 'D major', 156, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['beggin-maneskin', "Beggin'", 'Måneskin', 'E minor', 134, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['supermodel-maneskin', 'Supermodel', 'Måneskin', 'D minor', 128, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['nuvole-e-lenzuola-negramaro', 'Nuvole e Lenzuola', 'Negramaro', 'G major', 106, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['mentre-tutto-scorre-negramaro', 'Mentre Tutto Scorre', 'Negramaro', 'C major', 102, 2, 'C2', 'REP80', 'STD_OPEN', 'C Am F G'],
  ['el-diablo-litfiba', 'El Diablo', 'Litfiba', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['spirito-litfiba', 'Spirito', 'Litfiba', 'A minor', 128, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['veins-of-glass-lacuna-coil', 'Veins of Glass', 'Lacuna Coil', 'D minor', 104, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['entwined-lacuna-coil', 'Entwined', 'Lacuna Coil', 'E minor', 112, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['non-e-per-sempre-afterhours', 'Non È Per Sempre', 'Afterhours', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['voglio-una-pelle-splendida-afterhours', 'Voglio Una Pelle Splendida', 'Afterhours', 'D major', 138, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],

  // Post-metal and post-rock
  ['carry-isis', 'Carry', 'Isis', 'E minor', 84, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['so-did-we-isis', 'So Did We', 'Isis', 'D minor', 78, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['through-silver-in-blood-neurosis', 'Through Silver in Blood', 'Neurosis', 'E minor', 72, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['the-tide-neurosis', 'The Tide', 'Neurosis', 'D minor', 96, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['echoes-cult-of-luna', 'Echoes', 'Cult of Luna', 'E minor', 76, 3, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['dark-city-dead-man-cult-of-luna', 'Dark City, Dead Man', 'Cult of Luna', 'D minor', 68, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['autumn-into-summer-pelican', 'Autumn into Summer', 'Pelican', 'G major', 92, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['drought-pelican', 'Drought', 'Pelican', 'E minor', 108, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['mota-russian-circles', 'Mota', 'Russian Circles', 'D minor', 116, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['geneva-russian-circles', 'Geneva', 'Russian Circles', 'A minor', 90, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['a-horse-called-golgotha-baroness', 'A Horse Called Golgotha', 'Baroness', 'D major', 136, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['the-sweetest-curse-baroness', 'The Sweetest Curse', 'Baroness', 'E minor', 118, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['a-solitary-reign-amenra', 'A Solitary Reign', 'Amenra', 'D minor', 66, 4, 'Dm1', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['children-of-the-eye-amenra', 'Children of the Eye', 'Amenra', 'E minor', 70, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['suicide-by-star-god-is-an-astronaut', 'Suicide by Star', 'God Is an Astronaut', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['all-is-violent-all-is-bright-god-is-an-astronaut', 'All Is Violent, All Is Bright', 'God Is an Astronaut', 'D major', 116, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['greet-death-explosions-in-the-sky', 'Greet Death', 'Explosions in the Sky', 'G major', 90, 3, 'G2', 'REP88', 'STD_MIX', 'G D Em C'],
  ['the-birth-and-death-of-the-day-explosions-in-the-sky', 'The Birth and Death of the Day', 'Explosions in the Sky', 'C major', 100, 3, 'C2', 'REP88', 'STD_MIX', 'C Am F G'],
  ['divinations-mastodon', 'Divinations', 'Mastodon', 'D minor', 138, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['sleeping-giant-mastodon', 'Sleeping Giant', 'Mastodon', 'E minor', 108, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Funk rock and alt-funk
  ['wet-sand-red-hot-chili-peppers', 'Wet Sand', 'Red Hot Chili Peppers', 'C major', 96, 3, 'C2', 'REP80', 'STD_MIX', 'C Am F G'],
  ['dont-forget-me-red-hot-chili-peppers', "Don't Forget Me", 'Red Hot Chili Peppers', 'A minor', 116, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['open-letter-to-a-landlord-living-colour', 'Open Letter (To a Landlord)', 'Living Colour', 'E minor', 104, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['middle-man-living-colour', 'Middle Man', 'Living Colour', 'D minor', 118, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['from-out-of-nowhere-faith-no-more', 'From Out of Nowhere', 'Faith No More', 'E minor', 124, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['everythings-ruined-faith-no-more', "Everything's Ruined", 'Faith No More', 'A minor', 112, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['john-the-fisherman-primus', 'John the Fisherman', 'Primus', 'E minor', 128, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['southbound-pachyderm-primus', 'Southbound Pachyderm', 'Primus', 'D minor', 96, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['sunless-saturday-fishbone', 'Sunless Saturday', 'Fishbone', 'G major', 120, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['ma-and-pa-fishbone', 'Ma and Pa', 'Fishbone', 'C major', 104, 3, 'C2', 'REP80', 'STD_MIX', 'C Am F G'],
  ['therapy-infectious-grooves', 'Therapy', 'Infectious Grooves', 'E minor', 108, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['violent-and-funky-infectious-grooves', 'Violent & Funky', 'Infectious Grooves', 'D minor', 114, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['stubb-a-dub-mr-bungle', 'Stubb a Dub', 'Mr. Bungle', 'E minor', 132, 4, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['squeeze-me-macaroni-mr-bungle', 'Squeeze Me Macaroni', 'Mr. Bungle', 'D minor', 146, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['anna-molly-incubus', 'Anna Molly', 'Incubus', 'D major', 152, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['megalomaniac-incubus', 'Megalomaniac', 'Incubus', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['transistor-311', 'Transistor', '311', 'A minor', 112, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['hydroponic-311', 'Hydroponic', '311', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['tragic-comic-extreme', 'Tragic Comic', 'Extreme', 'G major', 104, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['stop-the-world-extreme', 'Stop the World', 'Extreme', 'C major', 112, 3, 'C2', 'REP80', 'STD_MIX', 'C Am F G'],

  // 2010s garage punk and indie punk
  ['feel-ty-segall', 'Feel', 'Ty Segall', 'E minor', 156, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['thank-god-for-sinners-ty-segall', 'Thank God for Sinners', 'Ty Segall', 'D minor', 164, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-dream-thee-oh-sees', 'The Dream', 'Thee Oh Sees', 'A minor', 148, 3, 'AmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  ['toe-cutter-thumb-buster-thee-oh-sees', 'Toe Cutter - Thumb Buster', 'Thee Oh Sees', 'E minor', 168, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['cheap-beer-fidlar', 'Cheap Beer', 'FIDLAR', 'D major', 172, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['no-waves-fidlar', 'No Waves', 'FIDLAR', 'E minor', 144, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['king-of-the-beach-wavves', 'King of the Beach', 'Wavves', 'C major', 156, 3, 'C2', 'REP80', 'STD_MIX', 'C Am F G'],
  ['green-eyes-wavves', 'Green Eyes', 'Wavves', 'G major', 148, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['get-found-bass-drum-of-death', 'Get Found', 'Bass Drum of Death', 'E minor', 168, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['shattered-me-bass-drum-of-death', 'Shattered Me', 'Bass Drum of Death', 'D minor', 160, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['blood-visions-jay-reatard', 'Blood Visions', 'Jay Reatard', 'A minor', 172, 3, 'AmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  ['my-shadow-jay-reatard', 'My Shadow', 'Jay Reatard', 'E minor', 164, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['reservoir-pup', 'Reservoir', 'PUP', 'D major', 176, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['dvp-pup', 'DVP', 'PUP', 'E minor', 188, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['twin-size-mattress-the-front-bottoms', 'Twin Size Mattress', 'The Front Bottoms', 'G major', 132, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['flashlight-the-front-bottoms', 'Flashlight', 'The Front Bottoms', 'C major', 128, 2, 'C2', 'REP80', 'STD_MIX', 'C Am F G'],
  ['apartment-modern-baseball', 'Apartment', 'Modern Baseball', 'D major', 136, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['pothole-modern-baseball', 'Pothole', 'Modern Baseball', 'A major', 140, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['nausea-jeff-rosenstock', 'Nausea', 'Jeff Rosenstock', 'E major', 152, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['im-serious-im-sorry-jeff-rosenstock', "I'm Serious, I'm Sorry", 'Jeff Rosenstock', 'G major', 144, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // Swedish and Nordic metal
  ['blackwater-park-opeth', 'Blackwater Park', 'Opeth', 'E minor', 116, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['the-grand-conjuration-opeth', 'The Grand Conjuration', 'Opeth', 'D minor', 108, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['clayman-in-flames', 'Clayman', 'In Flames', 'E minor', 168, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['trigger-in-flames', 'Trigger', 'In Flames', 'D minor', 176, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-burning-darkness-at-the-gates', 'The Burning Darkness', 'At the Gates', 'E minor', 188, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['kingdom-gone-at-the-gates', 'Kingdom Gone', 'At the Gates', 'D minor', 182, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['lethe-dark-tranquillity', 'Lethe', 'Dark Tranquillity', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['monochromatic-stains-dark-tranquillity', 'Monochromatic Stains', 'Dark Tranquillity', 'D minor', 144, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['needled-24-7-children-of-bodom', 'Needled 24/7', 'Children of Bodom', 'D minor', 196, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['hate-crew-deathroll-children-of-bodom', 'Hate Crew Deathroll', 'Children of Bodom', 'E minor', 188, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['lai-lai-hei-ensiferum', 'Lai Lai Hei', 'Ensiferum', 'E minor', 176, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['one-more-magic-potion-ensiferum', 'One More Magic Potion', 'Ensiferum', 'D minor', 168, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['death-in-fire-amon-amarth', 'Death in Fire', 'Amon Amarth', 'D minor', 168, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['fate-of-norns-amon-amarth', 'Fate of Norns', 'Amon Amarth', 'E minor', 156, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['hail-the-apocalypse-avatar', 'Hail the Apocalypse', 'Avatar', 'D minor', 152, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['smells-like-a-freakshow-avatar', 'Smells Like a Freakshow', 'Avatar', 'E minor', 138, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['seven-doors-hotel-europe', 'Seven Doors Hotel', 'Europe', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['scream-of-anger-europe', 'Scream of Anger', 'Europe', 'D minor', 136, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-last-stand-sabaton', 'The Last Stand', 'Sabaton', 'D minor', 144, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['bismarck-sabaton', 'Bismarck', 'Sabaton', 'E minor', 134, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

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

export const EXPANSION61_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION61_PATTERNS[pattern];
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

export const EXPANSION61_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
