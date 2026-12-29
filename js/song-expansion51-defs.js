// Catalog definitions for the 100 songs added in the fifty-first library
// expansion (song batch 49). Spread across five lanes, ten bands and two songs
// each: modern alt-metal and post-hardcore 2020s; roots rock and Americana;
// grindcore and powerviolence; 2010s emo revival; and noise rock and 90s heavy
// alt. 40 bands are new to the library and 10 bands add deeper cuts. Every song was checked against
// the full library by title and artist before it was added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chart has
// 11 sections.

import { EXPANSION50_PATTERNS } from './song-expansion50-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION51_PATTERNS = EXPANSION50_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Modern alt-metal and post-hardcore 2020s
  ['crying-while-youre-dancing-dayseeker', "Crying While You're Dancing", 'Dayseeker', 'D minor', 136, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['neon-grave-dayseeker', 'Neon Grave', 'Dayseeker', 'E minor', 148, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['glass-heart-caskets', 'Glass Heart', 'Caskets', 'E minor', 152, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['lost-in-echoes-caskets', 'Lost in Echoes', 'Caskets', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['inside-my-head-until-i-wake', 'Inside My Head', 'Until I Wake', 'D minor', 160, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['self-medicated-until-i-wake', 'Self Medicated', 'Until I Wake', 'E minor', 154, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['wayfinder-kingdom-of-giants', 'Wayfinder', 'Kingdom of Giants', 'E minor', 144, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['damaged-goods-kingdom-of-giants', 'Damaged Goods', 'Kingdom of Giants', 'D minor', 150, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['disposable-fix-the-plot-in-you', 'Disposable Fix', 'The Plot in You', 'D minor', 148, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['face-me-the-plot-in-you', 'Face Me', 'The Plot in You', 'E minor', 142, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['heavener-invent-animate', 'Heavener', 'Invent Animate', 'E minor', 146, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['false-meridian-invent-animate', 'False Meridian', 'Invent Animate', 'D minor', 140, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-night-does-not-belong-to-god-sleep-token', 'The Night Does Not Belong to God', 'Sleep Token', 'E minor', 92, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['dark-signs-sleep-token', 'Dark Signs', 'Sleep Token', 'D minor', 104, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['sun-killer-spiritbox', 'Sun Killer', 'Spiritbox', 'E minor', 128, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['silk-in-the-strings-spiritbox', 'Silk in the Strings', 'Spiritbox', 'D minor', 160, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['clean-static-dress', 'Clean.', 'Static Dress', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['for-the-attention-of-static-dress', 'For the Attention Of', 'Static Dress', 'D minor', 156, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['armed-with-their-teeth-seeyouspacecowboy', 'Armed with Their Teeth', 'SeeYouSpaceCowboy', 'D minor', 160, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['with-high-hopes-and-higher-heads-seeyouspacecowboy', 'With High Hopes and Higher Heads', 'SeeYouSpaceCowboy', 'E minor', 168, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],

  // Roots rock and Americana
  ['up-on-cripple-creek-the-band', 'Up on Cripple Creek', 'The Band', 'G major', 104, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['rag-mama-rag-the-band', 'Rag Mama Rag', 'The Band', 'D major', 132, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['authority-song-john-mellencamp', 'Authority Song', 'John Mellencamp', 'G major', 132, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['lonely-ol-night-john-mellencamp', "Lonely Ol' Night", 'John Mellencamp', 'D major', 124, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['lawyers-guns-and-money-warren-zevon', 'Lawyers, Guns and Money', 'Warren Zevon', 'G major', 116, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['roland-the-headless-thompson-gunner-warren-zevon', 'Roland the Headless Thompson Gunner', 'Warren Zevon', 'D minor', 108, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['vigilante-man-ry-cooder', 'Vigilante Man', 'Ry Cooder', 'E minor', 92, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['feelin-bad-blues-ry-cooder', "Feelin' Bad Blues", 'Ry Cooder', 'A minor', 84, 2, 'BluesAm', 'REP80', 'STD_MIX', 'Am F C G'],
  ['fat-man-in-the-bathtub-little-feat', 'Fat Man in the Bathtub', 'Little Feat', 'G major', 108, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['sailin-shoes-little-feat', 'Sailin Shoes', 'Little Feat', 'D major', 120, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['never-ending-song-of-love-delaney-and-bonnie', 'Never Ending Song of Love', 'Delaney & Bonnie', 'G major', 112, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['only-you-know-and-i-know-delaney-and-bonnie', 'Only You Know and I Know', 'Delaney & Bonnie', 'D major', 116, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['a-song-for-you-leon-russell', 'A Song for You', 'Leon Russell', 'C major', 72, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['tight-rope-leon-russell', 'Tight Rope', 'Leon Russell', 'E minor', 126, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['right-place-wrong-time-dr-john', 'Right Place Wrong Time', 'Dr. John', 'E minor', 104, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['i-walk-on-guilded-splinters-dr-john', 'I Walk on Guilded Splinters', 'Dr. John', 'D minor', 92, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['yellow-moon-the-neville-brothers', 'Yellow Moon', 'The Neville Brothers', 'E minor', 96, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['fire-on-the-bayou-the-neville-brothers', 'Fire on the Bayou', 'The Neville Brothers', 'G major', 108, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['red-dress-the-radiators', 'Red Dress', 'The Radiators', 'E major', 120, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['like-dreamers-do-the-radiators', 'Like Dreamers Do', 'The Radiators', 'G major', 112, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],

  // Grindcore and powerviolence
  ['piss-angel-pig-destroyer', 'Piss Angel', 'Pig Destroyer', 'D minor', 180, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['towering-flesh-pig-destroyer', 'Towering Flesh', 'Pig Destroyer', 'E minor', 168, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['agorapocalypse-now-agoraphobic-nosebleed', 'Agorapocalypse Now', 'Agoraphobic Nosebleed', 'E minor', 200, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['hung-from-the-inverted-cross-agoraphobic-nosebleed', 'Hung from the Inverted Cross', 'Agoraphobic Nosebleed', 'D minor', 190, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['ill-neglect-brutal-truth', 'Ill-Neglect', 'Brutal Truth', 'D minor', 186, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['godplayer-brutal-truth', 'Godplayer', 'Brutal Truth', 'E minor', 192, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['fear-of-napalm-terrorizer', 'Fear of Napalm', 'Terrorizer', 'D minor', 188, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dead-shall-rise-terrorizer', 'Dead Shall Rise', 'Terrorizer', 'E minor', 196, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['the-stench-of-burning-death-repulsion', 'The Stench of Burning Death', 'Repulsion', 'E minor', 184, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['maggots-in-your-coffin-repulsion', 'Maggots in Your Coffin', 'Repulsion', 'D minor', 176, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['deluminate-full-of-hell', 'Deluminate', 'Full of Hell', 'D minor', 190, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['trumpeting-ecstasy-full-of-hell', 'Trumpeting Ecstasy', 'Full of Hell', 'E minor', 182, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['unsilent-death-nails', 'Unsilent Death', 'Nails', 'E minor', 176, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['you-will-never-be-one-of-us-nails', 'You Will Never Be One of Us', 'Nails', 'D minor', 184, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['a-buried-boy-wormrot', 'A Buried Boy', 'Wormrot', 'D minor', 200, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['glass-shards-wormrot', 'Glass Shards', 'Wormrot', 'E minor', 210, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['siege-of-power-napalm-death', 'Siege of Power', 'Napalm Death', 'E minor', 180, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['mentally-murdered-napalm-death', 'Mentally Murdered', 'Napalm Death', 'D minor', 172, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['jane-doe-converge', 'Jane Doe', 'Converge', 'D minor', 132, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['axe-to-fall-converge', 'Axe to Fall', 'Converge', 'E minor', 168, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],

  // 2010s emo revival
  ['january-10th-2014-the-world-is-a-beautiful-place-and-i-am-no-longer-afraid-to-die', 'January 10th, 2014', 'The World Is a Beautiful Place and I Am No Longer Afraid to Die', 'D major', 132, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['heartbeat-in-the-brain-the-world-is-a-beautiful-place-and-i-am-no-longer-afraid-to-die', 'Heartbeat in the Brain', 'The World Is a Beautiful Place and I Am No Longer Afraid to Die', 'G major', 148, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['two-good-things-modern-baseball', 'Two Good Things', 'Modern Baseball', 'D major', 138, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['wedding-singer-modern-baseball', 'Wedding Singer', 'Modern Baseball', 'E major', 144, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['art-school-wannabe-sorority-noise', 'Art School Wannabe', 'Sorority Noise', 'D major', 140, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['no-halo-sorority-noise', 'No Halo', 'Sorority Noise', 'G major', 128, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['always-focused-tiny-moving-parts', 'Always Focused', 'Tiny Moving Parts', 'E major', 160, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['common-cold-tiny-moving-parts', 'Common Cold', 'Tiny Moving Parts', 'D major', 152, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['two-beers-in-free-throw', 'Two Beers In', 'Free Throw', 'E major', 156, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['cacao-and-coconut-free-throw', 'Cacao and Coconut', 'Free Throw', 'D major', 150, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['scott-pilgrim-v-my-gpa-mom-jeans', 'Scott Pilgrim v. My GPA', 'Mom Jeans', 'G major', 132, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['movember-mom-jeans', 'Movember', 'Mom Jeans', 'D major', 140, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['yer-killin-me-remo-drive', "Yer Killin' Me", 'Remo Drive', 'E major', 148, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['hunting-for-sport-remo-drive', 'Hunting for Sport', 'Remo Drive', 'D major', 152, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['doctor-whomst-origami-angel', 'Doctor Whomst', 'Origami Angel', 'E major', 160, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['sapphire-origami-angel', 'Sapphire', 'Origami Angel', 'D major', 150, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['cosmic-thrill-seekers-prince-daddy-and-the-hyena', 'Cosmic Thrill Seekers', 'Prince Daddy and the Hyena', 'G major', 144, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['really-really-prince-daddy-and-the-hyena', 'Really? Really.', 'Prince Daddy and the Hyena', 'D major', 152, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['festival-song-jeff-rosenstock', 'Festival Song', 'Jeff Rosenstock', 'E major', 156, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['hellmode-jeff-rosenstock', 'HELLMODE', 'Jeff Rosenstock', 'D major', 164, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],

  // Noise rock and 90s heavy alt
  ['unsung-helmet', 'Unsung', 'Helmet', 'D minor', 124, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['milquetoast-helmet', 'Milquetoast', 'Helmet', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['snap-your-fingers-snap-your-neck-prong', 'Snap Your Fingers, Snap Your Neck', 'Prong', 'D minor', 132, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['beg-to-differ-prong', 'Beg to Differ', 'Prong', 'E minor', 144, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['hate-song-fudge-tunnel', 'Hate Song', 'Fudge Tunnel', 'D minor', 120, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['tweezers-fudge-tunnel', 'Tweezers', 'Fudge Tunnel', 'E minor', 128, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['you-cant-kill-us-all-coalesce', "You Can't Kill Us All", 'Coalesce', 'D minor', 168, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['functioning-on-impatience-coalesce', 'Functioning on Impatience', 'Coalesce', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['die-with-your-mask-on-deadguy', 'Die With Your Mask On', 'Deadguy', 'D minor', 152, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['baby-arm-deadguy', 'Baby Arm', 'Deadguy', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['temple-of-the-morning-star-today-is-the-day', 'Temple of the Morning Star', 'Today Is the Day', 'D minor', 136, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['willpower-today-is-the-day', 'Willpower', 'Today Is the Day', 'E minor', 148, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['vandal-x-unsane', 'Vandal X', 'Unsane', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['body-bomb-unsane', 'Body Bomb', 'Unsane', 'E minor', 152, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['like-rats-godflesh', 'Like Rats', 'Godflesh', 'E minor', 108, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['streetcleaner-godflesh', 'Streetcleaner', 'Godflesh', 'D minor', 116, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['preaching-the-blues-big-black', 'Preaching the Blues', 'Big Black', 'D minor', 148, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['jordan-minnesota-big-black', 'Jordan, Minnesota', 'Big Black', 'E minor', 156, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['pepper-butthole-surfers', 'Pepper', 'Butthole Surfers', 'G major', 120, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['who-was-in-my-room-last-night-butthole-surfers', 'Who Was in My Room Last Night?', 'Butthole Surfers', 'E minor', 148, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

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

export const EXPANSION51_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION51_PATTERNS[pattern];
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

export const EXPANSION51_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
