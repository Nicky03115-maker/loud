// Catalog definitions for the 100 songs added in the forty-eighth library
// expansion (song batch 46). Spread across five lanes, ten bands and two songs
// each: 2010s rock duos and blues rock; southern rock deeper cuts; German rock
// and metal; 80s women of rock and metal; and desert rock and stoner deeper
// cuts. 24 bands are new to the library and 26 bands add deeper cuts. Every
// song was checked against the full library by
// title and artist before it was added. Song pages are normal library entries.
// Chords only. No lyrics or words. All songs use standard-tuning shapes so they
// work on an acoustic guitar. Every chart has 11 sections.

import { EXPANSION47_PATTERNS } from './song-expansion47-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION48_PATTERNS = EXPANSION47_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // 2010s rock duos and blues rock
  ['come-on-over-royal-blood', 'Come On Over', 'Royal Blood', 'E minor', 126, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['hook-line-and-sinker-royal-blood', 'Hook, Line & Sinker', 'Royal Blood', 'D minor', 132, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['bloodfeather-highly-suspect', 'Bloodfeather', 'Highly Suspect', 'E minor', 92, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['natural-born-killer-highly-suspect', 'Natural Born Killer', 'Highly Suspect', 'D minor', 128, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['hang-you-from-the-heavens-the-dead-weather', 'Hang You from the Heavens', 'The Dead Weather', 'D minor', 118, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['treat-me-like-your-mother-the-dead-weather', 'Treat Me Like Your Mother', 'The Dead Weather', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['sour-cherry-the-kills', 'Sour Cherry', 'The Kills', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['future-starts-slow-the-kills', 'Future Starts Slow', 'The Kills', 'D minor', 112, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['i-know-what-i-am-band-of-skulls', 'I Know What I Am', 'Band of Skulls', 'E minor', 148, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['sweet-sour-band-of-skulls', 'Sweet Sour', 'Band of Skulls', 'D minor', 142, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['romantic-rights-death-from-above-1979', 'Romantic Rights', 'Death from Above 1979', 'D minor', 160, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['trainwreck-1979-death-from-above-1979', 'Trainwreck 1979', 'Death from Above 1979', 'E minor', 156, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['are-you-satisfied-reignwolf', 'Are You Satisfied?', 'Reignwolf', 'E minor', 112, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['black-and-red-reignwolf', 'Black and Red', 'Reignwolf', 'D minor', 138, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['heroin-badflower', 'Heroin', 'Badflower', 'D minor', 108, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['move-me-badflower', 'Move Me', 'Badflower', 'E minor', 124, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['going-to-hell-the-pretty-reckless', 'Going to Hell', 'The Pretty Reckless', 'D minor', 144, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['since-youre-gone-the-pretty-reckless', "Since You're Gone", 'The Pretty Reckless', 'E minor', 152, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['weatherman-dead-sara', 'Weatherman', 'Dead Sara', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['something-good-dead-sara', 'Something Good', 'Dead Sara', 'D minor', 104, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Southern rock deeper cuts
  ['rockin-into-the-night-38-special', "Rockin' into the Night", '.38 Special', 'G major', 128, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['wild-eyed-southern-boys-38-special', 'Wild-Eyed Southern Boys', '.38 Special', 'D major', 124, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['beatin-the-odds-molly-hatchet', "Beatin' the Odds", 'Molly Hatchet', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['fall-of-the-peacemakers-molly-hatchet', 'Fall of the Peacemakers', 'Molly Hatchet', 'D minor', 112, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['left-turn-on-a-red-light-blackfoot', 'Left Turn on a Red Light', 'Blackfoot', 'G major', 104, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['fly-away-blackfoot', 'Fly Away', 'Blackfoot', 'D major', 132, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['hurry-sundown-outlaws', 'Hurry Sundown', 'Outlaws', 'G major', 120, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['ghost-riders-in-the-sky-outlaws', 'Ghost Riders in the Sky', 'Outlaws', 'E minor', 144, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['heard-it-in-a-love-song-the-marshall-tucker-band', 'Heard It in a Love Song', 'The Marshall Tucker Band', 'G major', 96, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['this-ol-cowboy-the-marshall-tucker-band', "This Ol' Cowboy", 'The Marshall Tucker Band', 'D major', 106, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['in-america-the-charlie-daniels-band', 'In America', 'The Charlie Daniels Band', 'D major', 118, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['the-souths-gonna-do-it-again-the-charlie-daniels-band', "The South's Gonna Do It Again", 'The Charlie Daniels Band', 'G major', 132, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['straight-to-hell-drivin-n-cryin', 'Straight to Hell', 'Drivin n Cryin', 'G major', 132, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['honeysuckle-blue-drivin-n-cryin', 'Honeysuckle Blue', 'Drivin n Cryin', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['hippy-hippy-shake-georgia-satellites', 'Hippy Hippy Shake', 'Georgia Satellites', 'E major', 168, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['open-all-night-georgia-satellites', 'Open All Night', 'Georgia Satellites', 'D major', 152, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['hot-rod-black-oak-arkansas', 'Hot Rod', 'Black Oak Arkansas', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['high-on-the-hog-black-oak-arkansas', 'High on the Hog', 'Black Oak Arkansas', 'G major', 150, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['jesus-just-left-chicago-zz-top', 'Jesus Just Left Chicago', 'ZZ Top', 'A minor', 84, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['just-got-paid-zz-top', 'Just Got Paid', 'ZZ Top', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // German rock and metal
  ['augen-auf-oomph', 'Augen auf!', 'Oomph!', 'E minor', 128, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['sandmann-oomph', 'Sandmann', 'Oomph!', 'D minor', 120, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['antikorper-eisbrecher', 'Antikörper', 'Eisbrecher', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['verruckt-eisbrecher', 'Verrückt', 'Eisbrecher', 'D minor', 136, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['gott-sein-megaherz', 'Gott sein', 'Megaherz', 'D minor', 132, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['freiflug-megaherz', 'Freiflug', 'Megaherz', 'E minor', 116, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['geboren-um-zu-leben-unheilig', 'Geboren um zu leben', 'Unheilig', 'D major', 108, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['gro-e-freiheit-unheilig', 'Große Freiheit', 'Unheilig', 'G major', 112, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['hier-kommt-alex-die-toten-hosen', 'Hier kommt Alex', 'Die Toten Hosen', 'E minor', 168, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['tage-wie-diese-die-toten-hosen', 'Tage wie diese', 'Die Toten Hosen', 'G major', 144, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['schrei-nach-liebe-die-arzte', 'Schrei nach Liebe', 'Die Ärzte', 'D major', 156, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['zu-spat-die-arzte', 'Zu spät', 'Die Ärzte', 'E minor', 164, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['viva-los-tioz-bohse-onkelz', 'Viva los Tioz', 'Böhse Onkelz', 'E minor', 160, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['nichts-ist-fur-die-ewigkeit-bohse-onkelz', 'Nichts ist für die Ewigkeit', 'Böhse Onkelz', 'D minor', 150, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['demons-are-a-girls-best-friend-powerwolf', "Demons Are a Girl's Best Friend", 'Powerwolf', 'D minor', 148, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['werewolves-of-armenia-powerwolf', 'Werewolves of Armenia', 'Powerwolf', 'E minor', 156, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['paralyzed-caliban', 'Paralyzed', 'Caliban', 'D minor', 152, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['memories-caliban', 'Memories', 'Caliban', 'E minor', 140, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['endzeit-heaven-shall-burn', 'Endzeit', 'Heaven Shall Burn', 'E minor', 172, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['counterweight-heaven-shall-burn', 'Counterweight', 'Heaven Shall Burn', 'D minor', 166, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],

  // 80s women of rock and metal
  ['how-much-love-vixen', 'How Much Love', 'Vixen', 'D minor', 124, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['love-is-a-killer-vixen', 'Love Is a Killer', 'Vixen', 'E minor', 136, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['shot-of-poison-lita-ford', 'Shot of Poison', 'Lita Ford', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['back-to-the-cave-lita-ford', 'Back to the Cave', 'Lita Ford', 'D minor', 148, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['treat-me-right-pat-benatar', 'Treat Me Right', 'Pat Benatar', 'E minor', 150, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['promises-in-the-dark-pat-benatar', 'Promises in the Dark', 'Pat Benatar', 'D minor', 132, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-warrior-scandal', 'The Warrior', 'Scandal', 'E minor', 152, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['goodbye-to-you-scandal', 'Goodbye to You', 'Scandal', 'D major', 132, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['harden-my-heart-quarterflash', 'Harden My Heart', 'Quarterflash', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['find-another-fool-quarterflash', 'Find Another Fool', 'Quarterflash', 'D major', 116, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['never-say-never-romeo-void', 'Never Say Never', 'Romeo Void', 'D minor', 128, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['a-girl-in-trouble-is-a-temporary-thing-romeo-void', 'A Girl in Trouble (Is a Temporary Thing)', 'Romeo Void', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['our-lips-are-sealed-the-go-gos', 'Our Lips Are Sealed', "The Go-Go's", 'D major', 140, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['we-got-the-beat-the-go-gos', 'We Got the Beat', "The Go-Go's", 'E major', 152, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['screaming-blue-murder-girlschool', 'Screaming Blue Murder', 'Girlschool', 'E minor', 156, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['play-dirty-girlschool', 'Play Dirty', 'Girlschool', 'D minor', 148, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['unholy-love-doro', 'Unholy Love', 'Doro', 'D minor', 132, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['raise-your-fist-in-the-air-doro', 'Raise Your Fist in the Air', 'Doro', 'E minor', 152, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['east-meets-west-warlock', 'East Meets West', 'Warlock', 'E minor', 144, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['true-as-steel-warlock', 'True as Steel', 'Warlock', 'D minor', 150, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Desert rock and stoner deeper cuts
  ['next-girl-the-black-keys', 'Next Girl', 'The Black Keys', 'E minor', 120, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['i-got-mine-the-black-keys', 'I Got Mine', 'The Black Keys', 'D minor', 128, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['steady-as-she-goes-the-raconteurs', 'Steady, as She Goes', 'The Raconteurs', 'D minor', 136, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['salute-your-solution-the-raconteurs', 'Salute Your Solution', 'The Raconteurs', 'E minor', 148, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['i-only-want-you-eagles-of-death-metal', 'I Only Want You', 'Eagles of Death Metal', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['wannabe-in-l-a-eagles-of-death-metal', 'Wannabe in L.A.', 'Eagles of Death Metal', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['new-fang-them-crooked-vultures', 'New Fang', 'Them Crooked Vultures', 'D minor', 144, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dead-end-friends-them-crooked-vultures', 'Dead End Friends', 'Them Crooked Vultures', 'E minor', 138, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['50-000-unstoppable-watts-clutch', '50,000 Unstoppable Watts', 'Clutch', 'E minor', 112, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['earth-rocker-clutch', 'Earth Rocker', 'Clutch', 'D minor', 152, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['vote-with-a-bullet-corrosion-of-conformity', 'Vote with a Bullet', 'Corrosion of Conformity', 'D minor', 124, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['broken-man-corrosion-of-conformity', 'Broken Man', 'Corrosion of Conformity', 'E minor', 132, 4, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['time-to-live-fu-manchu', 'Time to Live', 'Fu Manchu', 'E minor', 138, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['hell-on-wheels-fu-manchu', 'Hell on Wheels', 'Fu Manchu', 'D minor', 146, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-clarity-sleep', 'The Clarity', 'Sleep', 'E minor', 88, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['sonic-titan-sleep', 'Sonic Titan', 'Sleep', 'D minor', 96, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['one-inch-man-kyuss', 'One Inch Man', 'Kyuss', 'D minor', 108, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['supa-scoopa-and-mighty-scoop-kyuss', 'Supa Scoopa and Mighty Scoop', 'Kyuss', 'E minor', 116, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['first-it-giveth-queens-of-the-stone-age', 'First It Giveth', 'Queens of the Stone Age', 'E minor', 142, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['my-god-is-the-sun-queens-of-the-stone-age', 'My God Is the Sun', 'Queens of the Stone Age', 'D minor', 148, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],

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

export const EXPANSION48_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION48_PATTERNS[pattern];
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

export const EXPANSION48_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
