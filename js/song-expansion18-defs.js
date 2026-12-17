// Catalog definitions for the 100 songs added in the eighteenth library expansion.
// 50 bands, two songs each: 25 bands new to the app and 25 bands already in the
// app with only one to three songs so far, each adding two fresh deep cuts.
// The new half covers 60s and 70s rock, southern and blues rock, punk and new
// wave, thrash and modern metal, 90s indie rock and modern hardcore.
// Suggested new bands that were already in the app were skipped: The Who, The
// Rolling Stones, The Beatles, Led Zeppelin, Cream, Jimi Hendrix, Steppenwolf,
// Bachman-Turner Overdrive, Ted Nugent, Grand Funk Railroad, ZZ Top, Lynyrd
// Skynyrd, Anvil, Overkill, Kreator, Face to Face and Turnstile. The Who and
// Jimi Hendrix are used in the deep-cut half instead.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note, with standard tuning and no capo.
// Every chord name used here exists in the chord library.

import { EXPANSION17_PATTERNS } from './song-expansion17-defs.js';

// Same 11-section progression shapes as the seventeenth expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION18_PATTERNS = EXPANSION17_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // The Kinks (2) — new band
  ['you-really-got-me-the-kinks', 'You Really Got Me', 'The Kinks', 'G major', 162, 2, 'G5P', 'REP80', 'STD_POWER', 'Em G D A'],
  ['all-day-and-all-of-the-night-the-kinks', 'All Day and All of the Night', 'The Kinks', 'G major', 150, 2, 'G5P2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Foghat (2) — new band
  ['slow-ride-foghat', 'Slow Ride', 'Foghat', 'A minor', 112, 3, 'AmP2', 'REP_LONG', 'STD_POWER', 'Am C G D'],
  ['fool-for-the-city-foghat', 'Fool for the City', 'Foghat', 'A major', 120, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],

  // Blackfoot (2) — new band
  ['train-train-blackfoot', 'Train, Train', 'Blackfoot', 'G major', 140, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['highway-song-blackfoot', 'Highway Song', 'Blackfoot', 'E minor', 100, 3, 'Em2', 'REP_LONG', 'STD_MIX', 'Em G D A'],

  // .38 Special (2) — new band
  ['hold-on-loosely-38-special', 'Hold On Loosely', '.38 Special', 'D major', 130, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['caught-up-in-you-38-special', 'Caught Up in You', '.38 Special', 'G major', 128, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],

  // Georgia Satellites (2) — new band
  ['keep-your-hands-to-yourself-georgia-satellites', 'Keep Your Hands to Yourself', 'Georgia Satellites', 'D major', 116, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['battleship-chains-georgia-satellites', 'Battleship Chains', 'Georgia Satellites', 'E major', 140, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],

  // The Georgia Thunderbolts (2) — new band
  ['take-it-slow-georgia-thunderbolts', 'Take It Slow', 'The Georgia Thunderbolts', 'G major', 132, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['lend-a-hand-georgia-thunderbolts', 'Lend a Hand', 'The Georgia Thunderbolts', 'D major', 138, 2, 'D2', 'REP88', 'STD_MIX', 'D A G A'],

  // The Damned (2) — new band
  ['new-rose-the-damned', 'New Rose', 'The Damned', 'D major', 170, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['neat-neat-neat-the-damned', 'Neat Neat Neat', 'The Damned', 'E minor', 180, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Blondie (2) — new band
  ['one-way-or-another-blondie', 'One Way or Another', 'Blondie', 'D major', 132, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['call-me-blondie', 'Call Me', 'Blondie', 'D major', 140, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // Exciter (2) — new band
  ['heavy-metal-maniac-exciter', 'Heavy Metal Maniac', 'Exciter', 'E minor', 160, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['violence-and-force-exciter', 'Violence and Force', 'Exciter', 'D minor', 170, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Vio-lence (2) — new band
  ['eternal-nightmare-vio-lence', 'Eternal Nightmare', 'Vio-lence', 'E minor', 170, 4, 'EmP3', 'REP88', 'EB_POWER', 'Em G D A'],
  ['world-in-a-world-vio-lence', 'World in a World', 'Vio-lence', 'D minor', 160, 4, 'DmP2', 'REP88', 'EB_POWER', 'Dm F C G'],

  // Demolition Hammer (2) — new band
  ['pyroclastic-annihilation-demolition-hammer', 'Pyroclastic Annihilation', 'Demolition Hammer', 'E minor', 160, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['human-dissection-demolition-hammer', 'Human Dissection', 'Demolition Hammer', 'D minor', 170, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Morbid Saint (2) — new band
  ['assassin-morbid-saint', 'Assassin', 'Morbid Saint', 'E minor', 170, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['spectrum-of-death-morbid-saint', 'Spectrum of Death', 'Morbid Saint', 'D minor', 175, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Sodom (2) — new band
  ['agent-orange-sodom', 'Agent Orange', 'Sodom', 'E minor', 160, 4, 'EmP2', 'REP88', 'EB_POWER', 'Em G D A'],
  ['remember-the-fallen-sodom', 'Remember the Fallen', 'Sodom', 'D minor', 150, 4, 'DmP3', 'REP80', 'EB_POWER', 'Dm F C G'],

  // Destruction (2) — new band
  ['total-desaster-destruction', 'Total Desaster', 'Destruction', 'E minor', 170, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['bestial-invasion-destruction', 'Bestial Invasion', 'Destruction', 'D minor', 165, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Coroner (2) — new band
  ['masked-jackal-coroner', 'Masked Jackal', 'Coroner', 'E minor', 160, 4, 'EmP3', 'REP88', 'EB_POWER', 'Em G D A'],
  ['semtex-revolution-coroner', 'Semtex Revolution', 'Coroner', 'D minor', 150, 4, 'DmP2', 'REP88', 'EB_POWER', 'Dm F C G'],

  // The Sword (2) — new band
  ['freya-the-sword', 'Freya', 'The Sword', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['tres-brujas-the-sword', 'Tres Brujas', 'The Sword', 'D minor', 132, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Dinosaur Jr. (2) — new band
  ['feel-the-pain-dinosaur-jr', 'Feel the Pain', 'Dinosaur Jr.', 'D major', 120, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['freak-scene-dinosaur-jr', 'Freak Scene', 'Dinosaur Jr.', 'G major', 150, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // Pavement (2) — new band
  ['cut-your-hair-pavement', 'Cut Your Hair', 'Pavement', 'D major', 130, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['range-life-pavement', 'Range Life', 'Pavement', 'G major', 110, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],

  // Built to Spill (2) — new band
  ['carry-the-zero-built-to-spill', 'Carry the Zero', 'Built to Spill', 'G major', 130, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['center-of-the-universe-built-to-spill', 'Center of the Universe', 'Built to Spill', 'D major', 126, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Sunny Day Real Estate (2) — new band
  ['seven-sunny-day-real-estate', 'Seven', 'Sunny Day Real Estate', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['in-circles-sunny-day-real-estate', 'In Circles', 'Sunny Day Real Estate', 'D minor', 140, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Code Orange (2) — new band
  ['forever-code-orange', 'Forever', 'Code Orange', 'E minor', 140, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['bleeding-in-the-blur-code-orange', 'Bleeding in the Blur', 'Code Orange', 'D minor', 130, 4, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Jesus Piece (2) — new band
  ['punishment-jesus-piece', 'Punishment', 'Jesus Piece', 'D minor', 150, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['curse-of-cain-jesus-piece', 'Curse of Cain', 'Jesus Piece', 'E minor', 160, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],

  // Scowl (2) — new band
  ['opening-night-scowl', 'Opening Night', 'Scowl', 'E minor', 170, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['psychic-dance-routine-scowl', 'Psychic Dance Routine', 'Scowl', 'D major', 160, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Gel (2) — new band
  ['dicey-gel', 'Dicey', 'Gel', 'E minor', 180, 3, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['attainable-gel', 'Attainable', 'Gel', 'D minor', 170, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Militarie Gun (2) — new band
  ['do-it-faster-militarie-gun', 'Do It Faster', 'Militarie Gun', 'D major', 150, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['never-fade-militarie-gun', 'Never Fade', 'Militarie Gun', 'G major', 150, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // Jimi Hendrix (2) — deep cuts
  ['voodoo-child-slight-return-jimi-hendrix', 'Voodoo Child (Slight Return)', 'Jimi Hendrix', 'E minor', 176, 4, 'EmP3', 'REP_LONG', 'EB_POWER', 'Em G D A'],
  ['purple-haze-jimi-hendrix', 'Purple Haze', 'Jimi Hendrix', 'E minor', 112, 4, 'EmP2', 'REP88', 'EB_POWER', 'Em G D A'],

  // The Who (2) — deep cuts
  ['wont-get-fooled-again-the-who', "Won't Get Fooled Again", 'The Who', 'A major', 118, 3, 'A1', 'REP_LONG', 'STD_MIX', 'A E D A'],
  ['behind-blue-eyes-the-who', 'Behind Blue Eyes', 'The Who', 'D major', 128, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // Creedence Clearwater Revival (2) — deep cuts
  ['proud-mary-ccr', 'Proud Mary', 'Creedence Clearwater Revival', 'D major', 120, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['up-around-the-bend-ccr', 'Up Around the Bend', 'Creedence Clearwater Revival', 'D major', 140, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // Free (2) — deep cuts
  ['wishing-well-free', 'Wishing Well', 'Free', 'E major', 128, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['my-brother-jake-free', 'My Brother Jake', 'Free', 'A major', 110, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],

  // Bad Company (2) — deep cuts
  ['bad-company-bad-company', 'Bad Company', 'Bad Company', 'D major', 78, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['rock-n-roll-fantasy-bad-company', "Rock 'n' Roll Fantasy", 'Bad Company', 'A major', 140, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],

  // Nazareth (2) — deep cuts
  ['broken-down-angel-nazareth', 'Broken Down Angel', 'Nazareth', 'A major', 130, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['this-flight-tonight-nazareth', 'This Flight Tonight', 'Nazareth', 'D major', 130, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Molly Hatchet (2) — deep cuts
  ['whiskey-man-molly-hatchet', 'Whiskey Man', 'Molly Hatchet', 'E minor', 130, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['gator-country-molly-hatchet', 'Gator Country', 'Molly Hatchet', 'G major', 140, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // The Allman Brothers Band (2) — deep cuts
  ['whipping-post-allman-brothers', 'Whipping Post', 'The Allman Brothers Band', 'A minor', 126, 4, 'Am2', 'REP_LONG', 'STD_MIX', 'Am C G D'],
  ['blue-sky-allman-brothers', 'Blue Sky', 'The Allman Brothers Band', 'E major', 104, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],

  // Dire Straits (2) — deep cuts
  ['money-for-nothing-dire-straits', 'Money for Nothing', 'Dire Straits', 'D major', 134, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['brothers-in-arms-dire-straits', 'Brothers in Arms', 'Dire Straits', 'Bb major', 86, 3, 'Bb1', 'REP_LONG', 'STD_MIX', 'G D Em C'],

  // KISS (2) — deep cuts
  ['strutter-kiss', 'Strutter', 'KISS', 'A major', 132, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['heavens-on-fire-kiss', "Heaven's on Fire", 'KISS', 'A major', 136, 3, 'A2', 'REP80', 'STD_MIX', 'A E D E'],

  // Alice Cooper (2) — deep cuts
  ['im-eighteen-alice-cooper', "I'm Eighteen", 'Alice Cooper', 'E minor', 96, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['under-my-wheels-alice-cooper', 'Under My Wheels', 'Alice Cooper', 'A major', 132, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],

  // Dio (2) — deep cuts
  ['stand-up-and-shout-dio', 'Stand Up and Shout', 'Dio', 'E minor', 160, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['we-rock-dio', 'We Rock', 'Dio', 'E minor', 140, 3, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],

  // Whitesnake (2) — deep cuts
  ['slow-an-easy-whitesnake', "Slow an' Easy", 'Whitesnake', 'E minor', 90, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['slide-it-in-whitesnake', 'Slide It In', 'Whitesnake', 'A minor', 130, 3, 'AmP2', 'REP80', 'STD_POWER', 'Am C G D'],

  // Exodus (2) — deep cuts
  ['strike-of-the-beast-exodus', 'Strike of the Beast', 'Exodus', 'E minor', 190, 4, 'EmP2', 'REP88', 'EB_POWER', 'Em G D A'],
  ['a-lesson-in-violence-exodus', 'A Lesson in Violence', 'Exodus', 'D minor', 180, 4, 'DmP3', 'REP88', 'EB_POWER', 'Dm F C G'],

  // Death Angel (2) — deep cuts
  ['the-ultra-violence-death-angel', 'The Ultra-Violence', 'Death Angel', 'E minor', 180, 4, 'EmP3', 'REP88', 'EB_POWER', 'Em G D A'],
  ['voracious-souls-death-angel', 'Voracious Souls', 'Death Angel', 'D minor', 160, 4, 'DmP2', 'REP88', 'EB_POWER', 'Dm F C G'],

  // Metal Church (2) — deep cuts
  ['beyond-the-black-metal-church', 'Beyond the Black', 'Metal Church', 'E minor', 160, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['start-the-fire-metal-church', 'Start the Fire', 'Metal Church', 'D minor', 150, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Savatage (2) — deep cuts
  ['sirens-savatage', 'Sirens', 'Savatage', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['power-of-the-night-savatage', 'Power of the Night', 'Savatage', 'D minor', 150, 3, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],

  // At the Gates (2) — deep cuts
  ['cold-at-the-gates', 'Cold', 'At the Gates', 'D minor', 150, 4, 'DmP2', 'REP88', 'DROP_B_POWER', 'Dm F C G'],
  ['under-a-serpent-sun-at-the-gates', 'Under a Serpent Sun', 'At the Gates', 'E minor', 160, 4, 'EmP3', 'REP88', 'LOW_POWER', 'Em G D A'],

  // Pixies (2) — deep cuts
  ['here-comes-your-man-pixies', 'Here Comes Your Man', 'Pixies', 'D major', 122, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['monkey-gone-to-heaven-pixies', 'Monkey Gone to Heaven', 'Pixies', 'D major', 116, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // Joy Division (2) — deep cuts
  ['shadowplay-joy-division', 'Shadowplay', 'Joy Division', 'E minor', 150, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['transmission-joy-division', 'Transmission', 'Joy Division', 'E minor', 148, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],

  // The Cure (2) — deep cuts
  ['friday-im-in-love-the-cure', "Friday I'm in Love", 'The Cure', 'A major', 136, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['a-forest-the-cure', 'A Forest', 'The Cure', 'A minor', 160, 3, 'Am1', 'REP_LONG', 'STD_MIX', 'Am C G D'],

  // Radiohead (2) — deep cuts
  ['fake-plastic-trees-radiohead', 'Fake Plastic Trees', 'Radiohead', 'D major', 74, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['street-spirit-fade-out-radiohead', 'Street Spirit (Fade Out)', 'Radiohead', 'A minor', 72, 3, 'Am1', 'REP80', 'STD_MIX', 'Am C G D'],

  // Muse (2) — deep cuts
  ['supermassive-black-hole-muse', 'Supermassive Black Hole', 'Muse', 'E minor', 120, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['starlight-muse', 'Starlight', 'Muse', 'D major', 122, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Jimmy Eat World (2) — deep cuts
  ['bleed-american-jimmy-eat-world', 'Bleed American', 'Jimmy Eat World', 'E major', 150, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['a-praise-chorus-jimmy-eat-world', 'A Praise Chorus', 'Jimmy Eat World', 'D major', 150, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // Static-X (2) — deep cuts
  ['bled-for-days-static-x', 'Bled for Days', 'Static-X', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['love-dump-static-x', 'Love Dump', 'Static-X', 'D minor', 140, 3, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G']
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

export const EXPANSION18_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION18_PATTERNS[pattern];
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

export const EXPANSION18_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
