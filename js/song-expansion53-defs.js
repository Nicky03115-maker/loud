// Catalog definitions for the 100 songs added in the fifty-third library
// expansion (song batch 51). Spread across five lanes, ten bands and two songs
// each: Christian rock and metal; shoegaze and dreamy alt rock; NWOBHM deeper
// cuts; post-rock and atmospheric; and Canadian rock and metal. 33 bands are new to the library and 17 bands add deeper cuts. Every song was checked against
// the full library by title and artist before it was added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chart has
// 11 sections.

import { EXPANSION52_PATTERNS } from './song-expansion52-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION53_PATTERNS = EXPANSION52_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Christian rock and metal
  ['the-last-night-skillet', 'The Last Night', 'Skillet', 'E minor', 148, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['rise-skillet', 'Rise', 'Skillet', 'D minor', 156, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['rawkfist-thousand-foot-krutch', 'Rawkfist', 'Thousand Foot Krutch', 'E minor', 160, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['phenomenon-thousand-foot-krutch', 'Phenomenon', 'Thousand Foot Krutch', 'D minor', 168, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['unbreakable-fireflight', 'Unbreakable', 'Fireflight', 'E minor', 150, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['stronger-than-you-think-fireflight', 'Stronger Than You Think', 'Fireflight', 'D minor', 160, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['bring-me-down-pillar', 'Bring Me Down', 'Pillar', 'D minor', 172, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['fireproof-pillar', 'Fireproof', 'Pillar', 'E minor', 164, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['sea-of-faces-kutless', 'Sea of Faces', 'Kutless', 'D major', 92, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['strong-tower-kutless', 'Strong Tower', 'Kutless', 'G major', 104, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['through-the-storm-day-of-fire', 'Through the Storm', 'Day of Fire', 'D minor', 148, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['cornered-day-of-fire', 'Cornered', 'Day of Fire', 'E minor', 156, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['the-wait-is-over-disciple', 'The Wait Is Over', 'Disciple', 'E minor', 168, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['scars-remain-disciple', 'Scars Remain', 'Disciple', 'D minor', 160, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['calling-on-you-stryper', 'Calling on You', 'Stryper', 'A major', 136, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['always-there-for-you-stryper', 'Always There for You', 'Stryper', 'G major', 84, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['beyond-belief-petra', 'Beyond Belief', 'Petra', 'E major', 144, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['this-means-war-petra', 'This Means War', 'Petra', 'D minor', 152, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['in-regards-to-myself-underoath', 'In Regards to Myself', 'Underoath', 'E minor', 176, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['too-bright-to-see-too-loud-to-hear-underoath', 'Too Bright to See, Too Loud to Hear', 'Underoath', 'D minor', 132, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Shoegaze and dreamy alt rock
  ['only-shallow-my-bloody-valentine', 'Only Shallow', 'My Bloody Valentine', 'E minor', 156, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['when-you-sleep-my-bloody-valentine', 'When You Sleep', 'My Bloody Valentine', 'D major', 128, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['alison-slowdive', 'Alison', 'Slowdive', 'G major', 110, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['when-the-sun-hits-slowdive', 'When the Sun Hits', 'Slowdive', 'D major', 118, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['vapour-trail-ride', 'Vapour Trail', 'Ride', 'G major', 144, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['leave-them-all-behind-ride', 'Leave Them All Behind', 'Ride', 'E minor', 136, 4, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['sweetness-and-light-lush', 'Sweetness and Light', 'Lush', 'D major', 132, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['ladykillers-lush', 'Ladykillers', 'Lush', 'E major', 148, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['black-metallic-catherine-wheel', 'Black Metallic', 'Catherine Wheel', 'E minor', 112, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['crank-catherine-wheel', 'Crank', 'Catherine Wheel', 'D major', 150, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['duel-swervedriver', 'Duel', 'Swervedriver', 'E major', 148, 4, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['rave-down-swervedriver', 'Rave Down', 'Swervedriver', 'D minor', 140, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['kick-the-tragedy-drop-nineteens', 'Kick the Tragedy', 'Drop Nineteens', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['winona-drop-nineteens', 'Winona', 'Drop Nineteens', 'D major', 132, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['guilty-of-everything-nothing', 'Guilty of Everything', 'Nothing', 'D minor', 128, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['vertigo-flowers-nothing', 'Vertigo Flowers', 'Nothing', 'E minor', 140, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['doused-diiv', 'Doused', 'DIIV', 'E minor', 152, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['under-the-sun-diiv', 'Under the Sun', 'DIIV', 'D major', 136, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['symmetry-title-fight', 'Symmetry', 'Title Fight', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['safe-in-your-skin-title-fight', 'Safe in Your Skin', 'Title Fight', 'E minor', 150, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // NWOBHM deeper cuts
  ['seventh-son-of-a-seventh-son-iron-maiden', 'Seventh Son of a Seventh Son', 'Iron Maiden', 'E minor', 112, 4, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['caught-somewhere-in-time-iron-maiden', 'Caught Somewhere in Time', 'Iron Maiden', 'D minor', 160, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['too-late-for-love-def-leppard', 'Too Late for Love', 'Def Leppard', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['rock-brigade-def-leppard', 'Rock Brigade', 'Def Leppard', 'A major', 144, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['lightning-to-the-nations-diamond-head', 'Lightning to the Nations', 'Diamond Head', 'E minor', 168, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['shoot-out-the-lights-diamond-head', 'Shoot Out the Lights', 'Diamond Head', 'D minor', 152, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['747-strangers-in-the-night-saxon', '747 (Strangers in the Night)', 'Saxon', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['crusader-saxon', 'Crusader', 'Saxon', 'D minor', 148, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['atlantis-angel-witch', 'Atlantis', 'Angel Witch', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['sorcerers-angel-witch', 'Sorcerers', 'Angel Witch', 'D minor', 152, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['blood-suckers-tygers-of-pan-tang', 'Blood Suckers', 'Tygers of Pan Tang', 'E minor', 164, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['wild-catz-tygers-of-pan-tang', 'Wild Catz', 'Tygers of Pan Tang', 'D minor', 156, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['captured-city-praying-mantis', 'Captured City', 'Praying Mantis', 'A major', 132, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['children-of-the-earth-praying-mantis', 'Children of the Earth', 'Praying Mantis', 'E minor', 116, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['riding-with-the-angels-samson', 'Riding with the Angels', 'Samson', 'E minor', 160, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['vice-versa-samson', 'Vice Versa', 'Samson', 'D minor', 152, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['blitzkrieg-blitzkrieg', 'Blitzkrieg', 'Blitzkrieg', 'E minor', 172, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['a-time-of-changes-blitzkrieg', 'A Time of Changes', 'Blitzkrieg', 'D minor', 160, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['gates-of-gehenna-cloven-hoof', 'Gates of Gehenna', 'Cloven Hoof', 'D minor', 156, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['mistress-of-the-forest-cloven-hoof', 'Mistress of the Forest', 'Cloven Hoof', 'E minor', 148, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Post-rock and atmospheric
  ['mogwai-fear-satan-mogwai', 'Mogwai Fear Satan', 'Mogwai', 'E minor', 96, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['take-me-somewhere-nice-mogwai', 'Take Me Somewhere Nice', 'Mogwai', 'D major', 100, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['the-only-moment-we-were-alone-explosions-in-the-sky', 'The Only Moment We Were Alone', 'Explosions in the Sky', 'G major', 120, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['catastrophe-and-the-cure-explosions-in-the-sky', 'Catastrophe and the Cure', 'Explosions in the Sky', 'D major', 132, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['storm-godspeed-you-black-emperor', 'Storm', 'Godspeed You! Black Emperor', 'E minor', 88, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['mladic-godspeed-you-black-emperor', 'Mladic', 'Godspeed You! Black Emperor', 'D minor', 104, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['hoppipolla-sigur-ros', 'Hoppípolla', 'Sigur Rós', 'G major', 84, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['svefn-g-englar-sigur-ros', 'Svefn-g-englar', 'Sigur Rós', 'D major', 92, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['a-three-legged-workhorse-this-will-destroy-you', 'A Three-Legged Workhorse', 'This Will Destroy You', 'E minor', 108, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['they-move-on-tracks-of-never-ending-light-this-will-destroy-you', 'They Move on Tracks of Never-Ending Light', 'This Will Destroy You', 'D major', 112, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['ashes-in-the-snow-mono', 'Ashes in the Snow', 'Mono', 'E minor', 88, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['dream-odyssey-mono', 'Dream Odyssey', 'Mono', 'D minor', 96, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['youngblood-russian-circles', 'Youngblood', 'Russian Circles', 'E minor', 124, 3, 'EmP2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['tupilak-russian-circles', 'Tupilak', 'Russian Circles', 'D minor', 136, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-cliff-pelican', 'The Cliff', 'Pelican', 'D minor', 104, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['dead-between-the-walls-pelican', 'Dead Between the Walls', 'Pelican', 'E minor', 116, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-beginning-and-the-end-isis', 'The Beginning and the End', 'Isis', 'D minor', 88, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['in-fiction-isis', 'In Fiction', 'Isis', 'E minor', 100, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['ghost-trail-cult-of-luna', 'Ghost Trail', 'Cult of Luna', 'D minor', 108, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-watchtower-cult-of-luna', 'The Watchtower', 'Cult of Luna', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Canadian rock and metal
  ['burn-it-to-the-ground-nickelback', 'Burn It to the Ground', 'Nickelback', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['too-bad-nickelback', 'Too Bad', 'Nickelback', 'D minor', 132, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['make-up-your-mind-theory-of-a-deadman', 'Make Up Your Mind', 'Theory of a Deadman', 'G major', 96, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['nothing-could-come-between-us-theory-of-a-deadman', 'Nothing Could Come Between Us', 'Theory of a Deadman', 'D major', 132, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['gone-forever-three-days-grace', 'Gone Forever', 'Three Days Grace', 'E minor', 156, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['expectations-three-days-grace', 'Expectations', 'Three Days Grace', 'D minor', 148, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['killing-technology-voivod', 'Killing Technology', 'Voivod', 'D minor', 152, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['tribal-convictions-voivod', 'Tribal Convictions', 'Voivod', 'E minor', 144, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['stonewall-annihilator', 'Stonewall', 'Annihilator', 'E minor', 160, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['set-the-world-on-fire-annihilator', 'Set the World on Fire', 'Annihilator', 'D minor', 168, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['try-honesty-billy-talent', 'Try Honesty', 'Billy Talent', 'E minor', 160, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['devil-in-a-midnight-mass-billy-talent', 'Devil in a Midnight Mass', 'Billy Talent', 'D minor', 152, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['supermans-dead-our-lady-peace', "Superman's Dead", 'Our Lady Peace', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['clumsy-our-lady-peace', 'Clumsy', 'Our Lady Peace', 'D major', 112, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['the-oaf-big-wreck', 'The Oaf', 'Big Wreck', 'D major', 124, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['that-song-big-wreck', 'That Song', 'Big Wreck', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['so-gently-we-go-i-mother-earth', 'So Gently We Go', 'I Mother Earth', 'G major', 116, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['one-more-astronaut-i-mother-earth', 'One More Astronaut', 'I Mother Earth', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['hail-destroyer-cancer-bats', 'Hail Destroyer', 'Cancer Bats', 'D minor', 188, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['deathsmarch-cancer-bats', 'Deathsmarch', 'Cancer Bats', 'E minor', 196, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],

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

export const EXPANSION53_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION53_PATTERNS[pattern];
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

export const EXPANSION53_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
