// Catalog definitions for the 100 songs added in the ninth library expansion.
// 50 bands, two songs each: 38 bands new to the app and 12 bands with deep cuts.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note, with standard tuning and no capo.
// Every chord name used here exists in the chord library with more than one shape.

import { EXPANSION8_PATTERNS } from './song-expansion8-defs.js';

// Same 11-section progression shapes as the eighth expansion: every chart uses
// all eleven sections in song order.
export const EXPANSION9_PATTERNS = EXPANSION8_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Foo Fighters (2) — deep cuts
  ['stacked-actors', 'Stacked Actors', 'Foo Fighters', 'E minor', 148, 3, 'EmP', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['bridge-burning', 'Bridge Burning', 'Foo Fighters', 'E minor', 136, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],

  // The Offspring (2) — deep cuts
  ['session-offspring', 'Session', 'The Offspring', 'E minor', 168, 3, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['dammit-i-changed-again', 'Dammit, I Changed Again', 'The Offspring', 'D minor', 172, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Muse (2) — deep cuts
  ['hysteria-muse', 'Hysteria', 'Muse', 'E minor', 120, 4, 'EmP', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['knights-of-cydonia', 'Knights of Cydonia', 'Muse', 'E minor', 138, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],

  // The Strokes (2) — deep cuts
  ['reptilia', 'Reptilia', 'The Strokes', 'E major', 158, 3, 'E1', 'REP80', 'STD_OPEN', 'E A B7 E'],
  ['juicebox', 'Juicebox', 'The Strokes', 'E minor', 146, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],

  // White Zombie (2) — deep cuts
  ['thunder-kiss-65', "Thunder Kiss '65", 'White Zombie', 'E minor', 128, 3, 'EmP3', 'REP80', 'DROP_CS_POWER', 'Em G D A'],
  ['black-sunshine', 'Black Sunshine', 'White Zombie', 'D minor', 150, 3, 'DmP2', 'REP80', 'DROP_CS_POWER', 'Dm F C G'],

  // Evanescence (2) — deep cuts
  ['haunted-evanescence', 'Haunted', 'Evanescence', 'E minor', 148, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['lithium-evanescence', 'Lithium', 'Evanescence', 'E minor', 80, 2, 'Em1', 'REP88', 'STD_OPEN', 'Em C G D'],

  // Mastodon (2) — deep cuts
  ['curl-of-the-burl', 'Curl of the Burl', 'Mastodon', 'D minor', 138, 3, 'DmP', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['steambreather', 'Steambreather', 'Mastodon', 'D minor', 128, 3, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],

  // Sleep Token (2) — deep cuts
  ['hypnosis-sleep-token', 'Hypnosis', 'Sleep Token', 'D minor', 112, 3, 'DmP3', 'REP88', 'LOW_POWER', 'Dm F C G'],
  ['granite-sleep-token', 'Granite', 'Sleep Token', 'E minor', 148, 3, 'EmP2', 'REP88', 'LOW_POWER', 'Em G D A'],

  // Bad Omens (2) — deep cuts
  ['artificial-suicide', 'Artificial Suicide', 'Bad Omens', 'D minor', 170, 4, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['like-a-villain', 'Like a Villain', 'Bad Omens', 'D minor', 112, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Spiritbox (2) — deep cuts
  ['jaded-spiritbox', 'Jaded', 'Spiritbox', 'D minor', 130, 4, 'DmP', 'REP80', 'DROP_CS_POWER', 'Dm F C G'],
  ['rule-of-nines', 'Rule of Nines', 'Spiritbox', 'E minor', 160, 3, 'EmP2', 'REP80', 'DROP_CS_POWER', 'Em G D A'],

  // Architects (2) — deep cuts
  ['gravedigger-architects', 'Gravedigger', 'Architects', 'D minor', 170, 4, 'DmP', 'REP80', 'DROP_B_POWER', 'Dm F C G'],
  ['black-lungs', 'Black Lungs', 'Architects', 'E minor', 142, 4, 'EmP2', 'REP80', 'DROP_B_POWER', 'Em G D A'],

  // Anthrax (2) — deep cuts
  ['only-anthrax', 'Only', 'Anthrax', 'D minor', 100, 3, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['indians-anthrax', 'Indians', 'Anthrax', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],

  // Greta Van Fleet (2) — new band
  ['highway-tune', 'Highway Tune', 'Greta Van Fleet', 'E minor', 124, 3, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['safari-song', 'Safari Song', 'Greta Van Fleet', 'E minor', 96, 3, 'Em2', 'REP88', 'STD_OPEN', 'Em G D A'],

  // The Struts (2) — new band
  ['could-have-been-me', 'Could Have Been Me', 'The Struts', 'E major', 122, 2, 'E1', 'REP80', 'STD_OPEN', 'E A B7 E'],
  ['body-talks', 'Body Talks', 'The Struts', 'G major', 110, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Dirty Honey (2) — new band
  ['when-im-gone', "When I'm Gone", 'Dirty Honey', 'A major', 104, 3, 'A1', 'REP80', 'STD_MIX', 'D A E A'],
  ['california-dreamin', "California Dreamin'", 'Dirty Honey', 'G major', 120, 2, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Rival Sons (2) — new band
  ['do-your-worst', 'Do Your Worst', 'Rival Sons', 'E minor', 130, 3, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['pressure-and-time', 'Pressure and Time', 'Rival Sons', 'G major', 130, 2, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Mammoth WVH (2) — new band
  ['distance-mammoth', 'Distance', 'Mammoth WVH', 'G major', 110, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['dont-back-down', "Don't Back Down", 'Mammoth WVH', 'E minor', 140, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],

  // The Warning (2) — new band
  ['choke-the-warning', 'Choke', 'The Warning', 'E minor', 132, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['more-the-warning', 'More', 'The Warning', 'D minor', 140, 3, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Black Label Society (2) — new band
  ['stillborn-bls', 'Stillborn', 'Black Label Society', 'E minor', 80, 3, 'EmP', 'REP88', 'DROP_B_POWER', 'Em G D A'],
  ['suicide-messiah', 'Suicide Messiah', 'Black Label Society', 'D minor', 146, 3, 'DmP2', 'REP80', 'DROP_B_POWER', 'Dm F C G'],

  // Flyleaf (2) — new band
  ['im-so-sick', "I'm So Sick", 'Flyleaf', 'D minor', 146, 3, 'DmP3', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['all-around-me', 'All Around Me', 'Flyleaf', 'E minor', 90, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],

  // Nightwish (2) — new band
  ['wish-i-had-an-angel', 'Wish I Had an Angel', 'Nightwish', 'D minor', 140, 3, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['nemo-nightwish', 'Nemo', 'Nightwish', 'D minor', 110, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],

  // In Flames (2) — new band
  ['take-this-life', 'Take This Life', 'In Flames', 'D minor', 180, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['only-for-the-weak', 'Only for the Weak', 'In Flames', 'E minor', 125, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Children of Bodom (2) — new band
  ['are-you-dead-yet', 'Are You Dead Yet?', 'Children of Bodom', 'D minor', 180, 4, 'DmP2', 'REP_LONG', 'DROP_C_POWER', 'Dm F C G'],
  ['everytime-i-die', 'Everytime I Die', 'Children of Bodom', 'E minor', 170, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],

  // Volbeat (2) — new band
  ['still-counting', 'Still Counting', 'Volbeat', 'E minor', 130, 2, 'Em2', 'REP80', 'STD_OPEN', 'Em G D A'],
  ['the-devils-bleeding-crown', "The Devil's Bleeding Crown", 'Volbeat', 'E minor', 135, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],

  // Coheed and Cambria (2) — new band
  ['welcome-home', 'Welcome Home', 'Coheed and Cambria', 'E minor', 158, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['a-favor-house-atlantic', 'A Favor House Atlantic', 'Coheed and Cambria', 'E major', 152, 3, 'E1', 'REP80', 'STD_OPEN', 'E A B7 E'],

  // Opeth (2) — new band
  ['ghost-of-perdition', 'Ghost of Perdition', 'Opeth', 'D minor', 140, 4, 'DmP3', 'REP_LONG', 'EB_POWER', 'Dm F C G'],
  ['the-drapery-falls', 'The Drapery Falls', 'Opeth', 'D minor', 110, 3, 'Dm1', 'REP88', 'EB_OPEN', 'Dm F C G'],

  // Dream Theater (2) — new band
  ['pull-me-under', 'Pull Me Under', 'Dream Theater', 'E minor', 130, 4, 'Em3', 'REP88', 'STD_MIX', 'Em G D A'],
  ['panic-attack', 'Panic Attack', 'Dream Theater', 'E minor', 140, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],

  // Queensrÿche (2) — new band
  ['eyes-of-a-stranger', 'Eyes of a Stranger', 'Queensrÿche', 'E minor', 120, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ["i-dont-believe-in-love", "I Don't Believe in Love", 'Queensrÿche', 'D minor', 130, 3, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Helloween (2) — new band
  ['i-want-out', 'I Want Out', 'Helloween', 'E minor', 140, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['eagle-fly-free', 'Eagle Fly Free', 'Helloween', 'D minor', 170, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Blind Guardian (2) — new band
  ['mirror-mirror', 'Mirror Mirror', 'Blind Guardian', 'D minor', 150, 4, 'DmP', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-bards-song', "The Bard's Song (In the Forest)", 'Blind Guardian', 'A minor', 110, 2, 'Am1', 'REP88', 'STD_OPEN', 'Am C G D'],

  // Sepultura (2) — new band
  ['roots-bloody-roots', 'Roots Bloody Roots', 'Sepultura', 'E minor', 110, 3, 'EmP', 'REP80', 'DROP_B_POWER', 'Em G D A'],
  ['refuse-resist', 'Refuse/Resist', 'Sepultura', 'D minor', 150, 4, 'DmP2', 'REP80', 'DROP_B_POWER', 'Dm F C G'],

  // Death (2) — new band
  ['pull-the-plug', 'Pull the Plug', 'Death', 'D minor', 170, 4, 'DmP2', 'REP80', 'EB_POWER', 'Dm F C G'],
  ['symbolic-death', 'Symbolic', 'Death', 'D minor', 150, 4, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Arch Enemy (2) — new band
  ['nemesis-arch-enemy', 'Nemesis', 'Arch Enemy', 'D minor', 130, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['the-eagle-flies-alone', 'The Eagle Flies Alone', 'Arch Enemy', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Amon Amarth (2) — new band
  ['twilight-of-the-thunder-god', 'Twilight of the Thunder God', 'Amon Amarth', 'D minor', 145, 4, 'DmP', 'REP88', 'LOW_POWER', 'Dm F C G'],
  ['raise-your-horns', 'Raise Your Horns', 'Amon Amarth', 'E minor', 130, 3, 'EmP2', 'REP80', 'LOW_POWER', 'Em G D A'],

  // Meshuggah (2) — new band
  ['bleed-meshuggah', 'Bleed', 'Meshuggah', 'D minor', 130, 4, 'DmP2', 'REP88', 'LOW8_POWER', 'Dm F C G'],
  ['demiurge', 'Demiurge', 'Meshuggah', 'D minor', 120, 4, 'DmP3', 'REP88', 'LOW8_POWER', 'Dm F C G'],

  // Polyphia (2) — new band
  ['playing-god', 'Playing God', 'Polyphia', 'E minor', 120, 4, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['goat-polyphia', 'G.O.A.T.', 'Polyphia', 'E minor', 120, 4, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],

  // Dropkick Murphys (2) — new band
  ['im-shipping-up-to-boston', "I'm Shipping Up to Boston", 'Dropkick Murphys', 'E minor', 130, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-state-of-massachusetts', 'The State of Massachusetts', 'Dropkick Murphys', 'G major', 130, 3, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Flogging Molly (2) — new band
  ['drunken-lullabies', 'Drunken Lullabies', 'Flogging Molly', 'E minor', 150, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['devils-dance-floor', "Devil's Dance Floor", 'Flogging Molly', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_OPEN', 'Em G D A'],

  // Misfits (2) — new band
  ['astro-zombies', 'Astro Zombies', 'Misfits', 'E minor', 140, 2, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['last-caress', 'Last Caress', 'Misfits', 'D minor', 130, 2, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Danzig (2) — new band
  ['mother-danzig', 'Mother', 'Danzig', 'E minor', 120, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['twist-of-cain', 'Twist of Cain', 'Danzig', 'E minor', 140, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],

  // Nine Inch Nails (2) — new band
  ['head-like-a-hole', 'Head Like a Hole', 'Nine Inch Nails', 'E minor', 115, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-hand-that-feeds', 'The Hand That Feeds', 'Nine Inch Nails', 'E minor', 125, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Rancid (2) — new band
  ['time-bomb-rancid', 'Time Bomb', 'Rancid', 'A major', 140, 2, 'A1', 'REP80', 'STD_OPEN', 'D A E A'],
  ['fall-back-down', 'Fall Back Down', 'Rancid', 'E minor', 150, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // NOFX (2) — new band
  ['linoleum', 'Linoleum', 'NOFX', 'E minor', 180, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-brews', 'The Brews', 'NOFX', 'E minor', 180, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Bad Religion (2) — new band
  ['american-jesus', 'American Jesus', 'Bad Religion', 'E minor', 150, 3, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['21st-century-digital-boy', '21st Century (Digital Boy)', 'Bad Religion', 'E minor', 140, 3, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],

  // Social Distortion (2) — new band
  ['story-of-my-life', 'Story of My Life', 'Social Distortion', 'E minor', 150, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['ball-and-chain', 'Ball and Chain', 'Social Distortion', 'E minor', 140, 2, 'Em2', 'REP80', 'STD_OPEN', 'Em G D A'],

  // Box Car Racer (2) — new band
  ['i-feel-so', 'I Feel So', 'Box Car Racer', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['there-is-box-car-racer', 'There Is', 'Box Car Racer', 'E minor', 120, 2, 'Em2', 'REP80', 'STD_OPEN', 'Em G D A'],

  // Alkaline Trio (2) — new band
  ['stupid-kid', 'Stupid Kid', 'Alkaline Trio', 'E minor', 160, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['radio-alkaline-trio', 'Radio', 'Alkaline Trio', 'A major', 150, 3, 'A1', 'REP80', 'STD_MIX', 'D A E A'],

  // Thrice (2) — new band
  ['deadbolt', 'Deadbolt', 'Thrice', 'D minor', 160, 4, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['the-artist-in-the-ambulance', 'The Artist in the Ambulance', 'Thrice', 'E minor', 150, 4, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // Clutch (2) — new band
  ['electric-worry', 'Electric Worry', 'Clutch', 'G major', 100, 3, 'G2', 'REP88', 'STD_MIX', 'G D Em C'],
  ['the-mob-goes-wild', 'The Mob Goes Wild', 'Clutch', 'G major', 130, 3, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Kyuss (2) — new band
  ['green-machine', 'Green Machine', 'Kyuss', 'D minor', 140, 3, 'DmP', 'REP80', 'C_STD_POWER', 'Dm F C G'],
  ['gardenia-kyuss', 'Gardenia', 'Kyuss', 'E minor', 130, 3, 'EmP', 'REP80', 'C_STD_POWER', 'Em G D A']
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

export const EXPANSION9_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION9_PATTERNS[pattern];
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

export const EXPANSION9_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
