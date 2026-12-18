// Catalog definitions for the 100 songs added in the forty-fourth library
// expansion (song batch 42). Spread across five lanes, ten bands and two songs
// each: deathcore and beatdown; Australian rock; psychobilly and rockabilly;
// folk rock and singer-songwriters; and modern metalcore and alt-metal new
// wave. 49 bands are new to the library and 1 band adds deeper cuts.
// Every song was checked against the full library by title and artist before it
// was added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chart has 11 sections.

import { EXPANSION43_PATTERNS } from './song-expansion43-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION44_PATTERNS = EXPANSION43_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Deathcore and beatdown
  ['the-ills-of-modern-man-despised-icon', 'The Ills of Modern Man', 'Despised Icon', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['mvp-despised-icon', 'MVP', 'Despised Icon', 'D minor', 168, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['wormwood-the-acacia-strain', 'Wormwood', 'The Acacia Strain', 'D minor', 108, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['skynet-the-acacia-strain', 'Skynet', 'The Acacia Strain', 'E minor', 120, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['lie-to-my-face-carnifex', 'Lie to My Face', 'Carnifex', 'D minor', 150, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['die-without-hope-carnifex', 'Die Without Hope', 'Carnifex', 'E minor', 140, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['entombment-of-a-machine-job-for-a-cowboy', 'Entombment of a Machine', 'Job for a Cowboy', 'D minor', 180, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['embedded-job-for-a-cowboy', 'Embedded', 'Job for a Cowboy', 'E minor', 172, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['in-dying-days-as-blood-runs-black', 'In Dying Days', 'As Blood Runs Black', 'E minor', 170, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['my-fears-have-become-phobias-as-blood-runs-black', 'My Fears Have Become Phobias', 'As Blood Runs Black', 'D minor', 176, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['solar-flare-homicide-emmure', 'Solar Flare Homicide', 'Emmure', 'D minor', 148, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['uncomfortably-numb-emmure', 'Uncomfortably Numb', 'Emmure', 'E minor', 138, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['about-that-life-attila', 'About That Life', 'Attila', 'E minor', 150, 3, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['middle-fingers-up-attila', 'Middle Fingers Up', 'Attila', 'D minor', 146, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['til-the-break-of-dawn-upon-a-burning-body', 'Til the Break of Dawn', 'Upon a Burning Body', 'D minor', 132, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['already-dead-upon-a-burning-body', 'Already Dead', 'Upon a Burning Body', 'E minor', 156, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-impaler-winds-of-plague', 'The Impaler', 'Winds of Plague', 'E minor', 164, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['decimate-the-weak-winds-of-plague', 'Decimate the Weak', 'Winds of Plague', 'D minor', 158, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-orphan-paleface-swiss', 'The Orphan', 'Paleface Swiss', 'D minor', 150, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['dead-mans-diary-paleface-swiss', "Dead Man's Diary", 'Paleface Swiss', 'E minor', 160, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],

  // Australian rock
  ['beds-are-burning-midnight-oil', 'Beds Are Burning', 'Midnight Oil', 'D minor', 124, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['blue-sky-mine-midnight-oil', 'Blue Sky Mine', 'Midnight Oil', 'G major', 130, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['khe-sanh-cold-chisel', 'Khe Sanh', 'Cold Chisel', 'D major', 132, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['flame-trees-cold-chisel', 'Flame Trees', 'Cold Chisel', 'G major', 120, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['my-happiness-powderfinger', 'My Happiness', 'Powderfinger', 'D major', 132, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['my-kind-of-scene-powderfinger', 'My Kind of Scene', 'Powderfinger', 'E minor', 142, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['chemical-heart-grinspoon', 'Chemical Heart', 'Grinspoon', 'D minor', 136, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['hard-act-to-follow-grinspoon', 'Hard Act to Follow', 'Grinspoon', 'E minor', 148, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['black-betty-spiderbait', 'Black Betty', 'Spiderbait', 'E minor', 152, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['calypso-spiderbait', 'Calypso', 'Spiderbait', 'D major', 144, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['prisoner-of-society-the-living-end', 'Prisoner of Society', 'The Living End', 'D major', 168, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['roll-on-the-living-end', 'Roll On', 'The Living End', 'A major', 156, 2, 'A1', 'REP80', 'STD_MIX', 'A D E'],
  ['smoko-the-chats', 'Smoko', 'The Chats', 'E major', 164, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['pub-feed-the-chats', 'Pub Feed', 'The Chats', 'D major', 170, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['rattlesnake-king-gizzard-and-the-lizard-wizard', 'Rattlesnake', 'King Gizzard and the Lizard Wizard', 'E minor', 160, 3, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['gamma-knife-king-gizzard-and-the-lizard-wizard', 'Gamma Knife', 'King Gizzard and the Lizard Wizard', 'D minor', 150, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-less-i-know-the-better-tame-impala', 'The Less I Know the Better', 'Tame Impala', 'D minor', 116, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['elephant-tame-impala', 'Elephant', 'Tame Impala', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['whats-my-scene-hoodoo-gurus', "What's My Scene", 'Hoodoo Gurus', 'G major', 148, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['1000-miles-away-hoodoo-gurus', '1000 Miles Away', 'Hoodoo Gurus', 'D major', 132, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],

  // Psychobilly and rockabilly
  ['rock-this-town-stray-cats', 'Rock This Town', 'Stray Cats', 'A major', 172, 2, 'A1', 'REP80', 'STD_MIX', 'A D E'],
  ['stray-cat-strut-stray-cats', 'Stray Cat Strut', 'Stray Cats', 'D minor', 130, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['jump-jive-an-wail-brian-setzer', "Jump, Jive an' Wail", 'Brian Setzer', 'G major', 176, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-dirty-boogie-brian-setzer', 'The Dirty Boogie', 'Brian Setzer', 'E major', 160, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['psychobilly-freakout-reverend-horton-heat', 'Psychobilly Freakout', 'Reverend Horton Heat', 'E minor', 180, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['bales-of-cocaine-reverend-horton-heat', 'Bales of Cocaine', 'Reverend Horton Heat', 'A major', 150, 2, 'A2', 'REP80', 'STD_MIX', 'A D E'],
  ['human-fly-the-cramps', 'Human Fly', 'The Cramps', 'E minor', 148, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['goo-goo-muck-the-cramps', 'Goo Goo Muck', 'The Cramps', 'D minor', 156, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['little-red-riding-hood-the-meteors', 'Little Red Riding Hood', 'The Meteors', 'E minor', 170, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['psycho-for-your-love-the-meteors', 'Psycho for Your Love', 'The Meteors', 'D minor', 168, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['never-die-tiger-army', 'Never Die', 'Tiger Army', 'D minor', 150, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['annabel-lee-tiger-army', 'Annabel Lee', 'Tiger Army', 'E minor', 136, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['nice-day-for-a-resurrection-nekromantix', 'Nice Day for a Resurrection', 'Nekromantix', 'E minor', 164, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['haunted-cathouse-nekromantix', 'Haunted Cathouse', 'Nekromantix', 'D minor', 170, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['graveyard-girl-koffin-kats', 'Graveyard Girl', 'Koffin Kats', 'E minor', 174, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['vampires-day-off-koffin-kats', "Vampire's Day Off", 'Koffin Kats', 'A minor', 158, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['miss-take-horrorpops', 'Miss Take', 'HorrorPops', 'E minor', 152, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['kiss-kiss-kill-kill-horrorpops', 'Kiss Kiss Kill Kill', 'HorrorPops', 'D minor', 162, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['run-for-your-life-the-creepshow', 'Run for Your Life', 'The Creepshow', 'E minor', 176, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['sell-your-soul-the-creepshow', 'Sell Your Soul', 'The Creepshow', 'D minor', 168, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Folk rock and singer-songwriters
  ['the-boxer-simon-and-garfunkel', 'The Boxer', 'Simon & Garfunkel', 'C major', 94, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['mrs-robinson-simon-and-garfunkel', 'Mrs. Robinson', 'Simon & Garfunkel', 'D major', 94, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['fire-and-rain-james-taylor', 'Fire and Rain', 'James Taylor', 'C major', 76, 2, 'C2', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['youve-got-a-friend-james-taylor', "You've Got a Friend", 'James Taylor', 'G major', 86, 2, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['wild-world-cat-stevens', 'Wild World', 'Cat Stevens', 'C major', 96, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['father-and-son-cat-stevens', 'Father and Son', 'Cat Stevens', 'G major', 84, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['bad-bad-leroy-brown-jim-croce', 'Bad, Bad Leroy Brown', 'Jim Croce', 'G major', 148, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['time-in-a-bottle-jim-croce', 'Time in a Bottle', 'Jim Croce', 'D minor', 128, 2, 'Dm2', 'REP80', 'STD_OPEN', 'Dm F C G'],
  ['take-me-home-country-roads-john-denver', 'Take Me Home, Country Roads', 'John Denver', 'A major', 82, 2, 'A1', 'REP80', 'STD_OPEN', 'A D E'],
  ['rocky-mountain-high-john-denver', 'Rocky Mountain High', 'John Denver', 'G major', 88, 2, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['american-pie-don-mclean', 'American Pie', 'Don McLean', 'G major', 88, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['vincent-don-mclean', 'Vincent', 'Don McLean', 'G major', 76, 2, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['the-wreck-of-the-edmund-fitzgerald-gordon-lightfoot', 'The Wreck of the Edmund Fitzgerald', 'Gordon Lightfoot', 'E minor', 68, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em G D A'],
  ['if-you-could-read-my-mind-gordon-lightfoot', 'If You Could Read My Mind', 'Gordon Lightfoot', 'G major', 92, 2, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['teach-your-children-crosby-stills-nash-and-young', 'Teach Your Children', 'Crosby, Stills, Nash & Young', 'D major', 112, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['ohio-crosby-stills-nash-and-young', 'Ohio', 'Crosby, Stills, Nash & Young', 'E minor', 138, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['heart-of-gold-neil-young', 'Heart of Gold', 'Neil Young', 'G major', 126, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['harvest-moon-neil-young', 'Harvest Moon', 'Neil Young', 'D major', 112, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G'],
  ['blowin-in-the-wind-bob-dylan', "Blowin' in the Wind", 'Bob Dylan', 'G major', 88, 1, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['like-a-rolling-stone-bob-dylan', 'Like a Rolling Stone', 'Bob Dylan', 'C major', 92, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],

  // Modern metalcore and alt-metal new wave
  ['overconfidence-tallah', 'Overconfidence', 'Tallah', 'D minor', 148, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-silo-tallah', 'The Silo', 'Tallah', 'E minor', 156, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['im-not-right-tetrarch', "I'm Not Right", 'Tetrarch', 'E minor', 146, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['negative-noise-tetrarch', 'Negative Noise', 'Tetrarch', 'D minor', 156, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['excuse-me-fire-from-the-gods', 'Excuse Me', 'Fire from the Gods', 'E minor', 144, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['american-sun-fire-from-the-gods', 'American Sun', 'Fire from the Gods', 'D minor', 138, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['anti-everything-ded', 'Anti-Everything', 'Ded', 'D minor', 160, 3, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['remember-the-enemy-ded', 'Remember the Enemy', 'Ded', 'E minor', 152, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['thunderdome-ocean-grove', 'Thunderdome', 'Ocean Grove', 'E minor', 138, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['superstar-ocean-grove', 'Superstar', 'Ocean Grove', 'D minor', 144, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['akudama-alpha-wolf', 'Akudama', 'Alpha Wolf', 'D minor', 156, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['sub-zero-alpha-wolf', 'Sub-Zero', 'Alpha Wolf', 'E minor', 164, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['decay-void-of-vision', 'Decay', 'Void of Vision', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['ghost-in-the-machine-void-of-vision', 'Ghost in the Machine', 'Void of Vision', 'D minor', 146, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['erase-me-make-them-suffer', 'Erase Me', 'Make Them Suffer', 'D minor', 166, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['hollowed-heart-make-them-suffer', 'Hollowed Heart', 'Make Them Suffer', 'E minor', 158, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['apollo-crystal-lake', 'Apollo', 'Crystal Lake', 'E minor', 160, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['prometheus-crystal-lake', 'Prometheus', 'Crystal Lake', 'D minor', 168, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['disease-beartooth', 'Disease', 'Beartooth', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['devastation-beartooth', 'Devastation', 'Beartooth', 'E minor', 146, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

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

export const EXPANSION44_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION44_PATTERNS[pattern];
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

export const EXPANSION44_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
