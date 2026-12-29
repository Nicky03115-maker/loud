// Catalog definitions for the 100 rock, metal, punk and modern songs added in
// the twenty-fifth library expansion (song batch 23).
// Spread over 50 bands, two songs each: 15 big favorites, 16 alt rock, grunge
// and punk bands, and 19 nu metal, metalcore and modern hard rock bands.
// Hoobastank is new to the library. The other 49 bands already have songs.
// Every song was checked against the full library by title and artist before
// it was added. No band list from the twenty-fourth expansion is repeated as
// the main theme here; most bands here are new to this batch.
// Songs are normal library entries. Chords only. No lyrics or words.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note. Every chart has 11 sections.

import { EXPANSION17_PATTERNS } from './song-expansion17-defs.js';

// Same 11-section progression shapes as the seventeenth expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION25_PATTERNS = EXPANSION17_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // --- Big favorites (15 bands) ---
  // Metallica
  ['the-unnamed-feeling-metallica', 'The Unnamed Feeling', 'Metallica', 'D minor', 76, 3, 'DmP2', 'REP80', 'ORIG_LOW_POWER', 'Dm F C G'],
  ['too-far-gone-metallica', 'Too Far Gone?', 'Metallica', 'E minor', 180, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  // Slipknot
  ['i-am-hated-slipknot', 'I Am Hated', 'Slipknot', 'D minor', 150, 4, 'DmP2', 'REP88', 'DROP_B_POWER', 'Dm F C G'],
  ['this-cold-black-slipknot', 'This Cold Black', 'Slipknot', 'B minor', 155, 4, 'BmP2', 'REP88', 'DROP_B_POWER', 'Em G D A'],
  // Rage Against the Machine
  ['pistol-grip-pump-rage-against-the-machine', 'Pistol Grip Pump', 'Rage Against the Machine', 'E minor', 90, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['down-on-the-street-rage-against-the-machine', 'Down on the Street', 'Rage Against the Machine', 'E minor', 132, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  // Pantera
  ['heresy-pantera', 'Heresy', 'Pantera', 'D minor', 132, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ["well-grind-that-axe-for-a-long-time-pantera", "We'll Grind That Axe for a Long Time", 'Pantera', 'D minor', 120, 4, 'DmP2', 'REP88', 'ORIG_LOW_POWER', 'Dm F C G'],
  // AC/DC
  ['who-made-who-ac-dc', 'Who Made Who', 'AC/DC', 'E major', 122, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['hard-as-a-rock-ac-dc', 'Hard as a Rock', 'AC/DC', 'E minor', 132, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  // Nirvana
  ['downer-nirvana', 'Downer', 'Nirvana', 'D major', 148, 2, 'D2', 'REP80', 'STD_MIX', 'D A G D'],
  ['stain-nirvana', 'Stain', 'Nirvana', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  // System of a Down
  ['dreaming-system-of-a-down', 'Dreaming', 'System of a Down', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['boom-system-of-a-down', 'Boom!', 'System of a Down', 'D minor', 130, 2, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  // Korn
  ['see-you-again-korn', 'See You Again', 'Korn', 'E minor', 116, 3, 'EmP2', 'REP80', 'DROP_A_POWER', 'Em G D A'],
  ['rotting-in-vain-korn', 'Rotting in Vain', 'Korn', 'D minor', 126, 3, 'DmP2', 'REP80', 'DROP_A_POWER', 'Dm F C G'],
  // Tool
  ['ticks-and-leeches-tool', 'Ticks & Leeches', 'Tool', 'E minor', 152, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['invincible-tool', 'Invincible', 'Tool', 'D minor', 104, 4, 'DmP2', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  // Black Sabbath
  ['sweet-leaf-black-sabbath', 'Sweet Leaf', 'Black Sabbath', 'E minor', 98, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['children-of-the-sea-black-sabbath', 'Children of the Sea', 'Black Sabbath', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  // Ozzy Osbourne
  ['flying-high-again-ozzy-osbourne', 'Flying High Again', 'Ozzy Osbourne', 'A major', 132, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['over-the-mountain-ozzy-osbourne', 'Over the Mountain', 'Ozzy Osbourne', 'E minor', 144, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  // Iron Maiden
  ['the-evil-that-men-do-iron-maiden', 'The Evil That Men Do', 'Iron Maiden', 'E minor', 148, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['can-i-play-with-madness-iron-maiden', 'Can I Play with Madness', 'Iron Maiden', 'E major', 140, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  // Rush
  ['closer-to-the-heart-rush', 'Closer to the Heart', 'Rush', 'D major', 136, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['the-trees-rush', 'The Trees', 'Rush', 'E minor', 136, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  // Scorpions
  ['send-me-an-angel-scorpions', 'Send Me an Angel', 'Scorpions', 'G major', 76, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['holiday-scorpions', 'Holiday', 'Scorpions', 'G major', 132, 3, 'G2', 'REP88', 'STD_MIX', 'G D Em C'],
  // Bon Jovi
  ['you-give-love-a-bad-name-bon-jovi', 'You Give Love a Bad Name', 'Bon Jovi', 'C minor', 124, 3, 'Cm1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['bad-medicine-bon-jovi', 'Bad Medicine', 'Bon Jovi', 'D major', 130, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // --- Alt rock, grunge and punk (16 bands) ---
  // Stone Temple Pilots
  ['dead-and-bloated-stone-temple-pilots', 'Dead & Bloated', 'Stone Temple Pilots', 'E minor', 126, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['down-stone-temple-pilots', 'Down', 'Stone Temple Pilots', 'G major', 104, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  // The Smashing Pumpkins
  ['today-the-smashing-pumpkins', 'Today', 'The Smashing Pumpkins', 'E major', 136, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['zero-the-smashing-pumpkins', 'Zero', 'The Smashing Pumpkins', 'E minor', 128, 3, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  // Weezer
  ['beverly-hills-weezer', 'Beverly Hills', 'Weezer', 'E major', 96, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['the-good-life-weezer', 'The Good Life', 'Weezer', 'E major', 132, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  // Red Hot Chili Peppers
  ['dani-california-red-hot-chili-peppers', 'Dani California', 'Red Hot Chili Peppers', 'A minor', 100, 3, 'Am2', 'REP88', 'STD_MIX', 'Am C G D'],
  ['snow-hey-oh-red-hot-chili-peppers', 'Snow (Hey Oh)', 'Red Hot Chili Peppers', 'G major', 106, 3, 'G2', 'REP88', 'STD_MIX', 'G D Em C'],
  // Sum 41
  ['underclass-hero-sum-41', 'Underclass Hero', 'Sum 41', 'D major', 130, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['over-my-head-better-off-dead-sum-41', 'Over My Head (Better Off Dead)', 'Sum 41', 'D major', 150, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  // Rise Against
  ['satellite-rise-against', 'Satellite', 'Rise Against', 'D major', 154, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['hero-of-war-rise-against', 'Hero of War', 'Rise Against', 'D major', 82, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],
  // Paramore
  ['still-into-you-paramore', 'Still into You', 'Paramore', 'A major', 136, 2, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ["ain-t-it-fun-paramore", "Ain't It Fun", 'Paramore', 'E major', 104, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  // My Chemical Romance
  ['teenagers-my-chemical-romance', 'Teenagers', 'My Chemical Romance', 'E minor', 112, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['dead-my-chemical-romance', 'Dead!', 'My Chemical Romance', 'E minor', 164, 3, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  // Fall Out Boy
  ["this-aint-a-scene-its-an-arms-race-fall-out-boy", "This Ain't a Scene, It's an Arms Race", 'Fall Out Boy', 'E minor', 130, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['centuries-fall-out-boy', 'Centuries', 'Fall Out Boy', 'E minor', 98, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  // Ramones
  ['beat-on-the-brat-ramones', 'Beat on the Brat', 'Ramones', 'D major', 180, 2, 'D2', 'REP80', 'STD_MIX', 'D A G D'],
  ['pet-sematary-ramones', 'Pet Sematary', 'Ramones', 'D major', 150, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  // Sex Pistols
  ['bodies-sex-pistols', 'Bodies', 'Sex Pistols', 'D major', 164, 2, 'D2', 'REP80', 'STD_MIX', 'D A G D'],
  ['no-feelings-sex-pistols', 'No Feelings', 'Sex Pistols', 'A major', 168, 2, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  // The Clash
  ['rock-the-casbah-the-clash', 'Rock the Casbah', 'The Clash', 'C major', 128, 2, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['train-in-vain-the-clash', 'Train in Vain', 'The Clash', 'D major', 120, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  // Misfits
  ['die-die-my-darling-misfits', 'Die, Die My Darling', 'Misfits', 'D minor', 170, 2, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['hybrid-moments-misfits', 'Hybrid Moments', 'Misfits', 'D major', 124, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  // Dead Kennedys
  ['police-truck-dead-kennedys', 'Police Truck', 'Dead Kennedys', 'E minor', 164, 2, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['moon-over-marin-dead-kennedys', 'Moon Over Marin', 'Dead Kennedys', 'E minor', 176, 2, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  // Bad Religion
  ['generator-bad-religion', 'Generator', 'Bad Religion', 'D major', 158, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['punk-rock-song-bad-religion', 'Punk Rock Song', 'Bad Religion', 'D major', 148, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  // NOFX
  ['franco-un-american-nofx', 'Franco Un-American', 'NOFX', 'D major', 148, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['leave-it-alone-nofx', 'Leave It Alone', 'NOFX', 'D major', 164, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // --- Nu metal, metalcore and modern hard rock (19 bands) ---
  // Limp Bizkit
  ['full-nelson-limp-bizkit', 'Full Nelson', 'Limp Bizkit', 'D minor', 106, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['shotgun-limp-bizkit', 'Shotgun', 'Limp Bizkit', 'D minor', 132, 3, 'DmP3', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  // Linkin Park
  ['new-divide-linkin-park', 'New Divide', 'Linkin Park', 'E minor', 118, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ["what-ive-done-linkin-park", "What I've Done", 'Linkin Park', 'E minor', 120, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  // Deftones
  ['back-to-school-mini-maggit-deftones', 'Back to School (Mini Maggit)', 'Deftones', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_C_SHARP_POWER', 'Em G D A'],
  ['tempest-deftones', 'Tempest', 'Deftones', 'D minor', 146, 3, 'DmP2', 'REP88', 'DROP_C_SHARP_POWER', 'Dm F C G'],
  // Staind
  ['everything-changes-staind', 'Everything Changes', 'Staind', 'D minor', 142, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['something-to-remind-you-staind', 'Something to Remind You', 'Staind', 'D major', 105, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  // Godsmack
  ['serenity-godsmack', 'Serenity', 'Godsmack', 'D major', 96, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G A'],
  ['i-am-godsmack', 'I Am', 'Godsmack', 'E minor', 128, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  // Disturbed
  ['are-you-ready-disturbed', 'Are You Ready', 'Disturbed', 'D minor', 100, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['a-reason-to-fight-disturbed', 'A Reason to Fight', 'Disturbed', 'D minor', 76, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  // Papa Roach
  ['face-everything-and-rise-papa-roach', 'Face Everything and Rise', 'Papa Roach', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['help-papa-roach', 'Help', 'Papa Roach', 'E minor', 140, 2, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  // P.O.D.
  ['alive-p-o-d', 'Alive', 'P.O.D.', 'D minor', 122, 2, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['boom-p-o-d', 'Boom', 'P.O.D.', 'E minor', 138, 2, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  // Mudvayne
  ['world-so-cold-mudvayne', 'World So Cold', 'Mudvayne', 'E minor', 116, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['forget-to-remember-mudvayne', 'Forget to Remember', 'Mudvayne', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  // Breaking Benjamin
  ['give-me-a-sign-breaking-benjamin', 'Give Me a Sign', 'Breaking Benjamin', 'D minor', 136, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['evil-angel-breaking-benjamin', 'Evil Angel', 'Breaking Benjamin', 'D minor', 130, 3, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],
  // Three Days Grace
  ['break-three-days-grace', 'Break', 'Three Days Grace', 'D minor', 132, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-high-road-three-days-grace', 'The High Road', 'Three Days Grace', 'E minor', 136, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  // Seether
  ['like-suicide-seether', 'Like Suicide', 'Seether', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['same-damn-life-seether', 'Same Damn Life', 'Seether', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  // Shinedown
  ['diamond-eyes-boom-lay-boom-lay-boom-shinedown', 'Diamond Eyes (Boom-Lay Boom-Lay Boom)', 'Shinedown', 'D minor', 150, 3, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-crow-and-the-butterfly-shinedown', 'The Crow & the Butterfly', 'Shinedown', 'D major', 132, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  // Hoobastank (new band)
  ['the-reason-hoobastank', 'The Reason', 'Hoobastank', 'E major', 100, 1, 'E1', 'REP80', 'STD_OPEN', 'E A B7 E'],
  ['crawling-in-the-dark-hoobastank', 'Crawling in the Dark', 'Hoobastank', 'E minor', 130, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  // Killswitch Engage
  ['the-arms-of-sorrow-killswitch-engage', 'The Arms of Sorrow', 'Killswitch Engage', 'D minor', 142, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['my-last-serenade-killswitch-engage', 'My Last Serenade', 'Killswitch Engage', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  // Bullet for My Valentine
  ['hearts-burst-into-fire-bullet-for-my-valentine', 'Hearts Burst into Fire', 'Bullet for My Valentine', 'D minor', 132, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['temper-temper-bullet-for-my-valentine', 'Temper Temper', 'Bullet for My Valentine', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  // Bring Me The Horizon
  ['follow-you-bring-me-the-horizon', 'Follow You', 'Bring Me The Horizon', 'E minor', 93, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['avalanche-bring-me-the-horizon', 'Avalanche', 'Bring Me The Horizon', 'E minor', 100, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  // Parkway Drive
  ['idols-and-anchors-parkway-drive', 'Idols and Anchors', 'Parkway Drive', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['wishing-wells-parkway-drive', 'Wishing Wells', 'Parkway Drive', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_B_POWER', 'Dm F C G'],
  // Pierce the Veil
  ['hold-on-till-may-pierce-the-veil', 'Hold On Till May', 'Pierce the Veil', 'E major', 132, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['circles-pierce-the-veil', 'Circles', 'Pierce the Veil', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A']
];

const HARD_POWER = {
  1: 'A slow, simple riff with open chords and space.',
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
  1: 'Loop the first two chords slowly. Keep each strum short.',
  2: 'Loop the verse power chords slowly. Keep the chugs short.',
  3: 'Start at half speed. Loop the verse riff before the chorus.',
  4: 'Start very slowly. Loop the first two power chords before adding more.'
};

export const EXPANSION25_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION25_PATTERNS[pattern];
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

export const EXPANSION25_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
