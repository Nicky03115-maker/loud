// Catalog definitions for the 100 rock, metal and punk songs added in
// the twenty-seventh library expansion (song batch 25).
// Spread over 50 bands, two songs each: core favorites, hard rock and metal,
// guitar instrumentals, punk and skate rock, and 2000s and 2010s rock.
// Seventeen bands are new to the library: Velvet Revolver, Jerry Cantrell,
// Yngwie Malmsteen, Steve Vai, Joe Satriani, Eric Johnson, Santana, Saga,
// Honeymoon Suite, Guttermouth, Bodyjar, 3 Doors Down, Lifehouse,
// A Perfect Circle, Puscifer, Karnivool and Haken.
// Every song was checked against the full library by title and artist before
// it was added. Songs are normal library entries. Chords only. No lyrics or words.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note. Every chart has 11 sections.

import { EXPANSION17_PATTERNS } from './song-expansion17-defs.js';

// Same 11-section progression shapes as the seventeenth expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION27_PATTERNS = EXPANSION17_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // --- Core favorites (14 bands) ---
  // Slipknot
  ['danger-keep-away-slipknot', 'Danger - Keep Away', 'Slipknot', 'E minor', 80, 3, 'Em2', 'REP80', 'ORIG_LOW_POWER', 'Em G D A'],
  ['goodbye-slipknot', 'Goodbye', 'Slipknot', 'D minor', 72, 3, 'DmP2', 'REP80', 'ORIG_LOW_POWER', 'Am F C G'],
  // Rage Against the Machine
  ["im-housin-rage-against-the-machine", "I'm Housin'", 'Rage Against the Machine', 'E minor', 100, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['street-fighting-man-rage-against-the-machine', 'Street Fighting Man', 'Rage Against the Machine', 'D major', 120, 3, 'D2', 'REP80', 'STD_MIX', 'D A G Em'],
  // Metallica
  ['the-judas-kiss-metallica', 'The Judas Kiss', 'Metallica', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['my-apocalypse-metallica', 'My Apocalypse', 'Metallica', 'E minor', 180, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  // Pantera
  ['good-friends-and-a-bottle-of-pills-pantera', 'Good Friends and a Bottle of Pills', 'Pantera', 'D minor', 120, 4, 'DmP3', 'REP88', 'EB_POWER', 'Am F C G'],
  ['planet-caravan-pantera', 'Planet Caravan', 'Pantera', 'E minor', 65, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  // AC/DC
  ['let-me-put-my-love-into-you-ac-dc', 'Let Me Put My Love Into You', 'AC/DC', 'E minor', 120, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['givin-the-dog-a-bone-ac-dc', 'Givin the Dog a Bone', 'AC/DC', 'E major', 135, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  // Nirvana
  ['sifting-nirvana', 'Sifting', 'Nirvana', 'E minor', 110, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['big-cheese-nirvana', 'Big Cheese', 'Nirvana', 'E minor', 140, 3, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  // System of a Down
  ['a-d-d-system-of-a-down', 'A.D.D.', 'System of a Down', 'D minor', 130, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Am F C G'],
  ['holy-mountains-system-of-a-down', 'Holy Mountains', 'System of a Down', 'D minor', 110, 3, 'Dm2', 'REP80', 'STD_MIX', 'Am F C G'],
  // Korn
  ['narcissistic-cannibal-korn', 'Narcissistic Cannibal', 'Korn', 'D minor', 140, 3, 'DmP3', 'REP80', 'DROP_C_POWER', 'Am F C G'],
  ['word-up-korn', 'Word Up!', 'Korn', 'E minor', 115, 3, 'EmP2', 'REP80', 'ORIG_LOW_POWER', 'Em G D A'],
  // Deftones
  ['elite-deftones', 'Elite', 'Deftones', 'E minor', 140, 4, 'EmP3', 'REP88', 'DROP_C_SHARP_POWER', 'Em G D A'],
  ['leathers-deftones', 'Leathers', 'Deftones', 'D minor', 140, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Am F C G'],
  // Linkin Park
  ['bleed-it-out-linkin-park', 'Bleed It Out', 'Linkin Park', 'D minor', 150, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Am F C G'],
  ['the-catalyst-linkin-park', 'The Catalyst', 'Linkin Park', 'E minor', 130, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  // Avenged Sevenfold
  ['gunslinger-avenged-sevenfold', 'Gunslinger', 'Avenged Sevenfold', 'D minor', 130, 3, 'Dm2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['welcome-to-the-family-avenged-sevenfold', 'Welcome to the Family', 'Avenged Sevenfold', 'D minor', 110, 4, 'DmP2', 'REP88', 'DROP_D_POWER', 'Am F C G'],
  // Tool
  ['opiate-tool', 'Opiate', 'Tool', 'E minor', 90, 4, 'EmP2', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['the-patient-tool', 'The Patient', 'Tool', 'D minor', 100, 4, 'DmP2', 'REP88', 'DROP_D_POWER', 'Am F C G'],
  // Alice In Chains
  ['a-looking-in-view-alice-in-chains', 'A Looking in View', 'Alice In Chains', 'E minor', 110, 4, 'EmP2', 'REP88', 'EB_POWER', 'Em G D A'],
  ['rainier-fog-alice-in-chains', 'Rainier Fog', 'Alice In Chains', 'D minor', 105, 3, 'Dm2', 'REP80', 'STD_MIX', 'Am F C G'],
  // Soundgarden
  ['kickstand-soundgarden', 'Kickstand', 'Soundgarden', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['big-dumb-sex-soundgarden', 'Big Dumb Sex', 'Soundgarden', 'E minor', 150, 3, 'EmP3', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // --- Hard rock and metal (16 bands) ---
  // W.A.S.P.
  ['l-o-v-e-machine-w-a-s-p', 'L.O.V.E. Machine', 'W.A.S.P.', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['forever-free-w-a-s-p', 'Forever Free', 'W.A.S.P.', 'E minor', 130, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  // Quiet Riot
  ['mama-weer-all-crazee-now-quiet-riot', 'Mama Weer All Crazee Now', 'Quiet Riot', 'E major', 150, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ["lets-get-crazy-quiet-riot", "Let's Get Crazy", 'Quiet Riot', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G Em'],
  // Skid Row
  ['i-remember-you-skid-row', 'I Remember You', 'Skid Row', 'G major', 92, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['wasted-time-skid-row', 'Wasted Time', 'Skid Row', 'G major', 120, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  // Cinderella
  ["dont-know-what-you-got-till-its-gone-cinderella", "Don't Know What You Got (Till It's Gone)", 'Cinderella', 'G major', 68, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['coming-home-cinderella', 'Coming Home', 'Cinderella', 'D major', 100, 3, 'D1', 'REP80', 'STD_MIX', 'D A G Em'],
  // Warrant
  ['sometimes-she-cries-warrant', 'Sometimes She Cries', 'Warrant', 'G major', 80, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['i-saw-red-warrant', 'I Saw Red', 'Warrant', 'D major', 110, 3, 'D2', 'REP80', 'STD_MIX', 'D A G Em'],
  // Dokken
  ['into-the-fire-dokken', 'Into the Fire', 'Dokken', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['burning-like-a-flame-dokken', 'Burning Like a Flame', 'Dokken', 'D minor', 130, 3, 'Dm2', 'REP80', 'STD_MIX', 'Am F C G'],
  // Whitesnake
  ['fool-for-your-loving-whitesnake', 'Fool for Your Loving', 'Whitesnake', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['crying-in-the-rain-whitesnake', 'Crying in the Rain', 'Whitesnake', 'E minor', 90, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  // Dio
  ["rock-n-roll-children-dio", "Rock 'n' Roll Children", 'Dio', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ["dont-talk-to-strangers-dio", "Don't Talk to Strangers", 'Dio', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  // ZZ Top
  ['legs-zz-top', 'Legs', 'ZZ Top', 'A major', 120, 2, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ["im-bad-im-nationwide-zz-top", "I'm Bad, I'm Nationwide", 'ZZ Top', 'G major', 120, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  // Rush
  ['working-man-rush', 'Working Man', 'Rush', 'G major', 130, 4, 'G5P', 'REP88', 'STD_POWER', 'G D Em C'],
  ['subdivisions-rush', 'Subdivisions', 'Rush', 'E minor', 130, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  // Yngwie Malmsteen (new band)
  ['black-star-yngwie-malmsteen', 'Black Star', 'Yngwie Malmsteen', 'E minor', 80, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['far-beyond-the-sun-yngwie-malmsteen', 'Far Beyond the Sun', 'Yngwie Malmsteen', 'E minor', 150, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  // Steve Vai (new band)
  ['for-the-love-of-god-steve-vai', 'For the Love of God', 'Steve Vai', 'E minor', 72, 4, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['tender-surrender-steve-vai', 'Tender Surrender', 'Steve Vai', 'D minor', 76, 3, 'Dm1', 'REP80', 'STD_MIX', 'Am F C G'],
  // Joe Satriani (new band)
  ['surfing-with-the-alien-joe-satriani', 'Surfing with the Alien', 'Joe Satriani', 'E minor', 140, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['always-with-me-always-with-you-joe-satriani', 'Always with Me, Always with You', 'Joe Satriani', 'G major', 76, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  // Eric Johnson (new band)
  ['cliffs-of-dover-eric-johnson', 'Cliffs of Dover', 'Eric Johnson', 'E major', 148, 4, 'E5P', 'REP88', 'STD_POWER', 'E A B7 E'],
  ['trademark-eric-johnson', 'Trademark', 'Eric Johnson', 'G major', 100, 3, 'G2', 'REP80', 'STD_MIX', 'G C D Em'],
  // Santana (new band)
  ['black-magic-woman-santana', 'Black Magic Woman', 'Santana', 'D minor', 124, 2, 'Dm2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['oye-como-va-santana', 'Oye Como Va', 'Santana', 'A minor', 114, 1, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  // Saga (new band)
  ['on-the-loose-saga', 'On the Loose', 'Saga', 'E minor', 134, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['wind-him-up-saga', 'Wind Him Up', 'Saga', 'D minor', 136, 3, 'Dm2', 'REP80', 'STD_MIX', 'Am F C G'],
  // Honeymoon Suite (new band)
  ['new-girl-now-honeymoon-suite', 'New Girl Now', 'Honeymoon Suite', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G Em'],
  ['feel-it-again-honeymoon-suite', 'Feel It Again', 'Honeymoon Suite', 'G major', 120, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // --- Punk, hardcore and skate rock (6 bands) ---
  // Black Flag
  ['tv-party-black-flag', 'TV Party', 'Black Flag', 'E major', 160, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['nervous-breakdown-black-flag', 'Nervous Breakdown', 'Black Flag', 'D major', 190, 3, 'D2', 'REP80', 'STD_MIX', 'D A G Em'],
  // Dead Kennedys
  ['kill-the-poor-dead-kennedys', 'Kill the Poor', 'Dead Kennedys', 'E minor', 180, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['bleed-for-me-dead-kennedys', 'Bleed for Me', 'Dead Kennedys', 'D minor', 150, 3, 'DmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  // Rise Against
  ['paper-wings-rise-against', 'Paper Wings', 'Rise Against', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G Em'],
  ['help-is-on-the-way-rise-against', 'Help Is on the Way', 'Rise Against', 'E minor', 170, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  // Pennywise
  ['society-pennywise', 'Society', 'Pennywise', 'G major', 150, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['every-time-pennywise', 'Every Time', 'Pennywise', 'D major', 180, 3, 'D1', 'REP80', 'STD_MIX', 'D A G Em'],
  // Guttermouth (new band)
  ["shes-got-the-look-guttermouth", "She's Got the Look", 'Guttermouth', 'D major', 160, 3, 'D1', 'REP80', 'STD_MIX', 'D A G Em'],
  ["im-destroying-the-world-guttermouth", "I'm Destroying the World", 'Guttermouth', 'E minor', 170, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  // Bodyjar (new band)
  ['not-the-same-bodyjar', 'Not the Same', 'Bodyjar', 'E major', 160, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['hazelton-bodyjar', 'Hazelton', 'Bodyjar', 'D major', 150, 3, 'D2', 'REP80', 'STD_MIX', 'D A G Em'],

  // --- 2000s and 2010s rock (14 bands) ---
  // The White Stripes
  ['dead-leaves-and-the-dirty-ground-the-white-stripes', 'Dead Leaves and the Dirty Ground', 'The White Stripes', 'E minor', 120, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ["were-going-to-be-friends-the-white-stripes", "We're Going to Be Friends", 'The White Stripes', 'G major', 100, 1, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  // The Strokes
  ['someday-the-strokes', 'Someday', 'The Strokes', 'D major', 110, 2, 'D2', 'REP80', 'STD_MIX', 'D A G Em'],
  ['hard-to-explain-the-strokes', 'Hard to Explain', 'The Strokes', 'E major', 155, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  // Muse
  ['time-is-running-out-muse', 'Time Is Running Out', 'Muse', 'D minor', 120, 3, 'Dm2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['uprising-muse', 'Uprising', 'Muse', 'D minor', 128, 3, 'DmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  // Queens of the Stone Age
  ['song-for-the-dead-queens-of-the-stone-age', 'Song for the Dead', 'Queens of the Stone Age', 'E minor', 150, 4, 'EmP2', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['make-it-wit-chu-queens-of-the-stone-age', 'Make It wit Chu', 'Queens of the Stone Age', 'E minor', 92, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  // Chevelle
  ['well-enough-alone-chevelle', 'Well Enough Alone', 'Chevelle', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Am F C G'],
  ['face-to-the-floor-chevelle', 'Face to the Floor', 'Chevelle', 'D minor', 130, 3, 'DmP3', 'REP80', 'DROP_D_POWER', 'Am F C G'],
  // Velvet Revolver (new band)
  ['slither-velvet-revolver', 'Slither', 'Velvet Revolver', 'G minor', 78, 4, 'G5P', 'REP88', 'EB_POWER', 'Em G D C'],
  ['fall-to-pieces-velvet-revolver', 'Fall to Pieces', 'Velvet Revolver', 'G major', 82, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  // Jerry Cantrell (new band)
  ['cut-you-in-jerry-cantrell', 'Cut You In', 'Jerry Cantrell', 'E minor', 92, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['anger-rising-jerry-cantrell', 'Anger Rising', 'Jerry Cantrell', 'D minor', 128, 4, 'DmP3', 'REP88', 'EB_POWER', 'Am F C G'],
  // 3 Doors Down (new band)
  ['kryptonite-3-doors-down', 'Kryptonite', '3 Doors Down', 'E minor', 100, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['here-without-you-3-doors-down', 'Here Without You', '3 Doors Down', 'G major', 72, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  // Lifehouse (new band)
  ['hanging-by-a-moment-lifehouse', 'Hanging by a Moment', 'Lifehouse', 'D major', 126, 2, 'D2', 'REP80', 'STD_MIX', 'D A G Em'],
  ['you-and-me-lifehouse', 'You and Me', 'Lifehouse', 'G major', 70, 1, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  // A Perfect Circle (new band)
  ['judith-a-perfect-circle', 'Judith', 'A Perfect Circle', 'E minor', 124, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['the-outsider-a-perfect-circle', 'The Outsider', 'A Perfect Circle', 'D minor', 126, 3, 'DmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  // Puscifer (new band)
  ['the-undertaker-puscifer', 'The Undertaker', 'Puscifer', 'D minor', 96, 3, 'Dm1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['momma-sed-puscifer', 'Momma Sed', 'Puscifer', 'E minor', 100, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  // Karnivool (new band)
  ['themata-karnivool', 'Themata', 'Karnivool', 'E minor', 150, 4, 'EmP3', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['new-day-karnivool', 'New Day', 'Karnivool', 'D minor', 130, 4, 'DmP2', 'REP88', 'STD_POWER', 'Am F C G'],
  // Haken (new band)
  ['cockroach-king-haken', 'Cockroach King', 'Haken', 'E minor', 120, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['the-architect-haken', 'The Architect', 'Haken', 'D minor', 110, 4, 'DmP3', 'REP88', 'STD_POWER', 'Am F C G']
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

export const EXPANSION27_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION27_PATTERNS[pattern];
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

export const EXPANSION27_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
