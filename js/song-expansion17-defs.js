// Catalog definitions for the 100 songs added in the seventeenth library expansion.
// 50 bands, two songs each: 25 bands new to the app and 25 existing bands
// with only two songs so far, each adding two fresh deep cuts.
// The new half covers British metal and hard rock (Raven, Tank, Grim Reaper,
// Warlock, Gamma Ray), glam and sleaze rock (Tigertailz, Britny Fox, Dangerous
// Toys, Enuff Z'Nuff), grunge and 90s alt rock (Mudhoney, Screaming Trees,
// Local H, Veruca Salt), pop punk and skate punk (Lagwagon, No Use For A Name,
// Face to Face, The Vandals, Neck Deep), ska punk (Reel Big Fish, Less Than
// Jake) and modern rock (Nothing But Thieves, Royal Blood, Highly Suspect,
// Badflower, Des Rocs).
// Suggested bands that were already in the app were skipped for the new half:
// Iron Maiden, Judas Priest, Motörhead, Accept, Helloween, Blind Guardian, Kix,
// Mother Love Bone, Hole, Millencolin, The Story So Far and Dead Poet Society.
// Accept, Helloween and Blind Guardian are used in the deep-cut half instead.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note, with standard tuning and no capo.
// Every chord name used here exists in the chord library with more than one shape.

import { EXPANSION16_PATTERNS } from './song-expansion16-defs.js';

// Same 11-section progression shapes as the sixteenth expansion: every chart uses
// all eleven sections in song order.
export const EXPANSION17_PATTERNS = EXPANSION16_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Raven (2) — new band
  ['all-for-one-raven', 'All for One', 'Raven', 'E minor', 140, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['on-and-on-raven', 'On and On', 'Raven', 'D minor', 145, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Tank (2) — new band
  ['blood-guts-and-beer-tank', 'Blood, Guts and Beer', 'Tank', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['turn-your-head-around-tank', 'Turn Your Head Around', 'Tank', 'D minor', 140, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Grim Reaper (2) — new band
  ['see-you-in-hell-grim-reaper', 'See You in Hell', 'Grim Reaper', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['fear-no-evil-grim-reaper', 'Fear No Evil', 'Grim Reaper', 'D minor', 135, 3, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Warlock (2) — new band
  ['all-we-are-warlock', 'All We Are', 'Warlock', 'E minor', 130, 3, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['burning-the-witches-warlock', 'Burning the Witches', 'Warlock', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Gamma Ray (2) — new band
  ['heaven-can-wait-gamma-ray', 'Heaven Can Wait', 'Gamma Ray', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['rebellion-in-dreamland-gamma-ray', 'Rebellion in Dreamland', 'Gamma Ray', 'D minor', 150, 4, 'DmP2', 'REP_LONG', 'STD_POWER', 'Dm F C G'],

  // Tigertailz (2) — new band
  ['love-bomb-baby-tigertailz', 'Love Bomb Baby', 'Tigertailz', 'D major', 150, 3, 'D1', 'REP80', 'EB_MIX', 'D A G D'],
  ["livin-without-you-tigertailz", "Livin' Without You", 'Tigertailz', 'E minor', 140, 3, 'EmP2', 'REP80', 'EB_POWER', 'Em G D A'],

  // Britny Fox (2) — new band
  ['long-way-to-love-britny-fox', 'Long Way to Love', 'Britny Fox', 'A major', 140, 3, 'A1', 'REP80', 'EB_MIX', 'A E D A'],
  ['girlschool-britny-fox', 'Girlschool', 'Britny Fox', 'E minor', 150, 3, 'Em2', 'REP80', 'STD_MIX', 'Em C G D'],

  // Dangerous Toys (2) — new band
  ['scared-dangerous-toys', 'Scared', 'Dangerous Toys', 'D minor', 130, 3, 'DmP2', 'REP80', 'EB_POWER', 'Dm F C G'],
  ["teasn-pleasn-dangerous-toys", "Teas'n, Pleas'n", 'Dangerous Toys', 'E minor', 150, 3, 'EmP3', 'REP80', 'EB_POWER', 'Em G D A'],

  // Enuff Z'Nuff (2) — new band
  ['new-thing-enuff-znuff', 'New Thing', "Enuff Z'Nuff", 'G major', 130, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['fly-high-michelle-enuff-znuff', 'Fly High Michelle', "Enuff Z'Nuff", 'D major', 120, 2, 'D2', 'REP88', 'STD_OPEN', 'D A G A'],

  // Mudhoney (2) — new band
  ['touch-me-im-sick-mudhoney', "Touch Me I'm Sick", 'Mudhoney', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['suck-you-dry-mudhoney', 'Suck You Dry', 'Mudhoney', 'D minor', 150, 3, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Screaming Trees (2) — new band
  ['nearly-lost-you-screaming-trees', 'Nearly Lost You', 'Screaming Trees', 'G major', 140, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['dollar-bill-screaming-trees', 'Dollar Bill', 'Screaming Trees', 'E minor', 120, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],

  // Local H (2) — new band
  ['bound-for-the-floor-local-h', 'Bound for the Floor', 'Local H', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['eddie-vedder-local-h', 'Eddie Vedder', 'Local H', 'E minor', 140, 3, 'EmP3', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // Veruca Salt (2) — new band
  ['seether-veruca-salt', 'Seether', 'Veruca Salt', 'D major', 130, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['volcano-girls-veruca-salt', 'Volcano Girls', 'Veruca Salt', 'G major', 140, 3, 'G2', 'REP88', 'STD_MIX', 'G D Em C'],

  // Lagwagon (2) — new band
  ['may-16-lagwagon', 'May 16', 'Lagwagon', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['violins-lagwagon', 'Violins', 'Lagwagon', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // No Use For A Name (2) — new band
  ['justified-black-eye-nufan', 'Justified Black Eye', 'No Use For A Name', 'D major', 150, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['international-you-day-nufan', 'International You Day', 'No Use For A Name', 'G major', 140, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],

  // Face to Face (2) — new band
  ['disconnected-face-to-face', 'Disconnected', 'Face to Face', 'E minor', 170, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['blind-face-to-face', 'Blind', 'Face to Face', 'D major', 160, 3, 'D2', 'REP88', 'STD_MIX', 'D A G A'],

  // The Vandals (2) — new band
  ['my-girlfriends-dead-vandals', "My Girlfriend's Dead", 'The Vandals', 'G major', 170, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['i-have-a-date-vandals', 'I Have a Date', 'The Vandals', 'D major', 160, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Neck Deep (2) — new band
  ['losing-myself-neck-deep', 'Losing Myself', 'Neck Deep', 'D major', 150, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['in-bloom-neck-deep', 'In Bloom', 'Neck Deep', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Reel Big Fish (2) — new band
  ['sell-out-reel-big-fish', 'Sell Out', 'Reel Big Fish', 'A major', 165, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['beer-reel-big-fish', 'Beer', 'Reel Big Fish', 'G major', 170, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],

  // Less Than Jake (2) — new band
  ['all-my-best-friends-are-metalheads-ltj', 'All My Best Friends Are Metalheads', 'Less Than Jake', 'D major', 180, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['the-science-of-selling-yourself-short-ltj', 'The Science of Selling Yourself Short', 'Less Than Jake', 'G major', 160, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // Nothing But Thieves (2) — new band
  ['trip-switch-nothing-but-thieves', 'Trip Switch', 'Nothing But Thieves', 'D minor', 150, 3, 'Dm2', 'REP80', 'ALT_MIX', 'Dm F C G'],
  ['amsterdam-nothing-but-thieves', 'Amsterdam', 'Nothing But Thieves', 'E minor', 140, 3, 'Em2', 'REP80', 'ALT_MIX', 'Em G D A'],

  // Royal Blood (2) — new band
  ['figure-it-out-royal-blood', 'Figure It Out', 'Royal Blood', 'D minor', 130, 4, 'DmP3', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['little-monster-royal-blood', 'Little Monster', 'Royal Blood', 'E minor', 140, 4, 'EmP2', 'REP88', 'DROP_D_POWER', 'Em G D A'],

  // Highly Suspect (2) — new band
  ['lydia-highly-suspect', 'Lydia', 'Highly Suspect', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['my-name-is-human-highly-suspect', 'My Name Is Human', 'Highly Suspect', 'D minor', 120, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Badflower (2) — new band
  ['ghost-badflower', 'Ghost', 'Badflower', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-jester-badflower', 'The Jester', 'Badflower', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Des Rocs (2) — new band
  ['let-me-live-let-me-die-des-rocs', 'Let Me Live / Let Me Die', 'Des Rocs', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['used-to-the-darkness-des-rocs', 'Used to the Darkness', 'Des Rocs', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Accept (2) — deep cuts
  ['restless-and-wild-accept', 'Restless and Wild', 'Accept', 'E minor', 150, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['princess-of-the-dawn-accept', 'Princess of the Dawn', 'Accept', 'D minor', 120, 3, 'DmP', 'REP_LONG', 'STD_POWER', 'Dm F C G'],

  // Helloween (2) — deep cuts
  ['halloween-helloween', 'Halloween', 'Helloween', 'E minor', 150, 4, 'EmP2', 'REP_LONG', 'STD_POWER', 'Em G D A'],
  ['future-world-helloween', 'Future World', 'Helloween', 'D major', 160, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Blind Guardian (2) — deep cuts
  ['valhalla-blind-guardian', 'Valhalla', 'Blind Guardian', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['nightfall-blind-guardian', 'Nightfall', 'Blind Guardian', 'D minor', 140, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],

  // W.A.S.P. (2) — deep cuts
  ['mean-man-wasp', 'Mean Man', 'W.A.S.P.', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-idol-wasp', 'The Idol', 'W.A.S.P.', 'D minor', 120, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Twisted Sister (2) — deep cuts
  ['burn-in-hell-twisted-sister', 'Burn in Hell', 'Twisted Sister', 'E minor', 150, 3, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-price-twisted-sister', 'The Price', 'Twisted Sister', 'D minor', 120, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Diamond Head (2) — deep cuts
  ['sucking-my-love-diamond-head', 'Sucking My Love', 'Diamond Head', 'E minor', 130, 4, 'EmP2', 'REP_LONG', 'STD_POWER', 'Em G D A'],
  ['in-the-heat-of-the-night-diamond-head', 'In the Heat of the Night', 'Diamond Head', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Venom (2) — deep cuts
  ['die-hard-venom', 'Die Hard', 'Venom', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['in-league-with-satan-venom', 'In League with Satan', 'Venom', 'D minor', 140, 3, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Deep Purple (2) — deep cuts
  ['fireball-deep-purple', 'Fireball', 'Deep Purple', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['woman-from-tokyo-deep-purple', 'Woman from Tokyo', 'Deep Purple', 'D major', 130, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Rainbow (2) — deep cuts
  ['man-on-the-silver-mountain-rainbow', 'Man on the Silver Mountain', 'Rainbow', 'E minor', 140, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['all-night-long-rainbow', 'All Night Long', 'Rainbow', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // Tesla (2) — deep cuts
  ['love-song-tesla', 'Love Song', 'Tesla', 'D major', 140, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['edisons-medicine-tesla', "Edison's Medicine", 'Tesla', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Queens of the Stone Age (2) — deep cuts
  ['the-lost-art-of-keeping-a-secret-qotsa', 'The Lost Art of Keeping a Secret', 'Queens of the Stone Age', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['little-sister-qotsa', 'Little Sister', 'Queens of the Stone Age', 'D minor', 150, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // 311 (2) — deep cuts
  ['all-mixed-up-311', 'All Mixed Up', '311', 'G major', 130, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['beautiful-disaster-311', 'Beautiful Disaster', '311', 'D major', 140, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // The White Stripes (2) — deep cuts
  ['icky-thump-white-stripes', 'Icky Thump', 'The White Stripes', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['hotel-yorba-white-stripes', 'Hotel Yorba', 'The White Stripes', 'G major', 150, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Paramore (2) — deep cuts
  ['thats-what-you-get-paramore', "That's What You Get", 'Paramore', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['ignorance-paramore', 'Ignorance', 'Paramore', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Fall Out Boy (2) — deep cuts
  ['dance-dance-fall-out-boy', 'Dance, Dance', 'Fall Out Boy', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['my-songs-know-what-you-did-in-the-dark-fob', 'My Songs Know What You Did in the Dark (Light Em Up)', 'Fall Out Boy', 'D minor', 150, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Yellowcard (2) — deep cuts
  ['way-away-yellowcard', 'Way Away', 'Yellowcard', 'D major', 160, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['lights-and-sounds-yellowcard', 'Lights and Sounds', 'Yellowcard', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // New Found Glory (2) — deep cuts
  ['all-downhill-from-here-new-found-glory', 'All Downhill from Here', 'New Found Glory', 'D major', 170, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['dressed-to-kill-new-found-glory', 'Dressed to Kill', 'New Found Glory', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Taking Back Sunday (2) — deep cuts
  ['youre-so-last-summer-taking-back-sunday', "You're So Last Summer", 'Taking Back Sunday', 'D major', 150, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['liar-it-takes-one-to-know-one-tbs', 'Liar (It Takes One to Know One)', 'Taking Back Sunday', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Pierce the Veil (2) — deep cuts
  ['caraphernelia-pierce-the-veil', 'Caraphernelia', 'Pierce the Veil', 'D minor', 150, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['hell-above-pierce-the-veil', 'Hell Above', 'Pierce the Veil', 'E minor', 140, 4, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Sleeping With Sirens (2) — deep cuts
  ['alone-sleeping-with-sirens', 'Alone', 'Sleeping With Sirens', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['fly-sleeping-with-sirens', 'Fly', 'Sleeping With Sirens', 'E minor', 150, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Volbeat (2) — deep cuts
  ['heaven-nor-hell-volbeat', 'Heaven nor Hell', 'Volbeat', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['lola-montez-volbeat', 'Lola Montez', 'Volbeat', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Dropkick Murphys (2) — deep cuts
  ['rose-tattoo-dropkick-murphys', 'Rose Tattoo', 'Dropkick Murphys', 'G major', 130, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-boys-are-back-dropkick-murphys', 'The Boys Are Back', 'Dropkick Murphys', 'D major', 160, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Flogging Molly (2) — deep cuts
  ['the-worst-day-since-yesterday-flogging-molly', 'The Worst Day Since Yesterday', 'Flogging Molly', 'G major', 140, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['if-i-ever-leave-this-world-alive-flogging-molly', 'If I Ever Leave This World Alive', 'Flogging Molly', 'D major', 120, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Social Distortion (2) — deep cuts
  ['reach-for-the-sky-social-distortion', 'Reach for the Sky', 'Social Distortion', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['bad-luck-social-distortion', 'Bad Luck', 'Social Distortion', 'D major', 150, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Danzig (2) — deep cuts
  ['how-the-gods-kill-danzig', 'How the Gods Kill', 'Danzig', 'E minor', 120, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['dirty-black-summer-danzig', 'Dirty Black Summer', 'Danzig', 'D minor', 120, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G']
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

export const EXPANSION17_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION17_PATTERNS[pattern];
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

export const EXPANSION17_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
