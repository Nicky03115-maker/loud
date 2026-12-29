// Catalog definitions for the 100 songs added in the twenty-ninth library
// expansion (song batch 27). Spread across five lanes, ten bands and two songs each:
// nu metal deeper cuts, modern heavy, blues rock and modern classic rock, punk
// and hardcore, and post-grunge and 2000s rock.
// Eighteen bands are new to the library: Taproot, Unloco, Motograter, Nonpoint,
// Orbit Culture, Bleed From Within, Stevie Ray Vaughan, Kenny Wayne Shepherd,
// Joe Bonamassa, Gary Clark Jr., George Thorogood, Whiskey Myers, The Pogues,
// Gorilla Biscuits, Crossfade, The Calling, Fuel and Eve 6. Every song was checked
// against the full library by title and artist before it was added. Songs are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Original tunings are
// stated in the matching chart note. Every chart has 11 sections.

import { EXPANSION17_PATTERNS } from './song-expansion17-defs.js';

// Same 11-section progression shapes as the seventeenth expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION29_PATTERNS = EXPANSION17_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  ["big-truck-coal-chamber", "Big Truck", "Coal Chamber", "E minor", 150, 4, "EmP2", "REP88", "DROP_C_POWER", "Em G D A"],
  ["sway-coal-chamber", "Sway", "Coal Chamber", "D minor", 145, 4, "DmP2", "REP88", "DROP_C_POWER", "Am F C G"],
  ["ultra-mega-powerman-5000", "Ultra Mega", "Powerman 5000", "E minor", 150, 3, "EmP2", "REP80", "DROP_D_POWER", "Em G D A"],
  ["free-powerman-5000", "Free", "Powerman 5000", "D minor", 140, 3, "DmP2", "REP80", "DROP_D_POWER", "Am F C G"],
  ["suckerface-orgy", "Suckerface", "Orgy", "E minor", 130, 3, "EmP2", "REP80", "STD_POWER", "Em G D A"],
  ["platinum-orgy", "Platinum", "Orgy", "D minor", 125, 3, "DmP2", "REP80", "STD_POWER", "Am F C G"],
  ["immortal-adema", "Immortal", "Adema", "E minor", 150, 3, "EmP2", "REP80", "DROP_D_POWER", "Em G D A"],
  ["everyone-adema", "Everyone", "Adema", "D minor", 140, 3, "DmP2", "REP80", "DROP_D_POWER", "Am F C G"],
  ["all-over-me-drowning-pool", "All Over Me", "Drowning Pool", "E minor", 150, 3, "EmP2", "REP80", "DROP_D_POWER", "Em G D A"],
  ["37-stitches-drowning-pool", "37 Stitches", "Drowning Pool", "D minor", 130, 3, "DmP2", "REP80", "DROP_D_POWER", "Am F C G"],
  ["poem-taproot", "Poem", "Taproot", "E minor", 140, 3, "EmP2", "REP80", "DROP_D_POWER", "Em G D A"],
  ["again-and-again-taproot", "Again & Again", "Taproot", "D minor", 135, 3, "DmP2", "REP80", "DROP_D_POWER", "Am F C G"],
  ["just-got-wicked-cold", "Just Got Wicked", "Cold", "E minor", 140, 3, "EmP2", "REP80", "DROP_D_POWER", "Em G D A"],
  ["no-one-cold", "No One", "Cold", "D minor", 120, 3, "DmP2", "REP80", "STD_POWER", "Am F C G"],
  ["bruise-unloco", "Bruise", "Unloco", "E minor", 145, 3, "EmP2", "REP80", "DROP_C_POWER", "Em G D A"],
  ["empty-unloco", "Empty", "Unloco", "D minor", 135, 3, "DmP2", "REP80", "DROP_C_POWER", "Am F C G"],
  ["wrong-motograter", "Wrong", "Motograter", "E minor", 150, 3, "EmP3", "REP80", "DROP_C_POWER", "Em G D A"],
  ["no-name-motograter", "No Name", "Motograter", "D minor", 140, 3, "DmP3", "REP80", "DROP_B_POWER", "Am F C G"],
  ["what-a-day-nonpoint", "What a Day", "Nonpoint", "E minor", 150, 3, "EmP2", "REP80", "DROP_D_POWER", "Em G D A"],
  ["bullet-with-a-name-nonpoint", "Bullet with a Name", "Nonpoint", "D minor", 155, 3, "DmP2", "REP80", "STD_POWER", "Am F C G"],

  // Modern heavy
    ["hurt-you-spiritbox", "Hurt You", "Spiritbox", "D minor", 120, 3, "DmP2", "REP80", "DROP_C_SHARP_POWER", "Am F C G"],
  ["soft-spine-spiritbox", "Soft Spine", "Spiritbox", "E minor", 145, 4, "EmP3", "REP88", "DROP_C_SHARP_POWER", "Em G D A"],
  ["teacher-teacher-jinjer", "Teacher, Teacher!", "Jinjer", "E minor", 150, 4, "EmP3", "REP88", "DROP_C_POWER", "Em G D A"],
  ["wallflower-jinjer", "Wallflower", "Jinjer", "D minor", 110, 3, "DmP2", "REP80", "DROP_C_POWER", "Am F C G"],
  ["limits-bad-omens", "Limits", "Bad Omens", "E minor", 150, 3, "EmP2", "REP80", "DROP_C_POWER", "Em G D A"],
  ["the-grey-bad-omens", "The Grey", "Bad Omens", "D minor", 140, 3, "DmP2", "REP80", "DROP_C_POWER", "Am F C G"],
  ["alien-love-call-turnstile", "Alien Love Call", "Turnstile", "E minor", 165, 3, "EmP2", "REP80", "STD_POWER", "Em G D A"],
  ["fool-turnstile", "Fool", "Turnstile", "D minor", 155, 3, "DmP2", "REP80", "STD_POWER", "Am F C G"],
  ["the-gospel-knocked-loose", "The Gospel", "Knocked Loose", "E minor", 170, 4, "EmP3", "REP88", "DROP_C_POWER", "Em G D A"],
  ["deep-in-the-willow-knocked-loose", "Deep in the Willow", "Knocked Loose", "D minor", 160, 4, "DmP3", "REP88", "DROP_B_POWER", "Am F C G"],
  ["born-for-one-thing-gojira", "Born for One Thing", "Gojira", "E minor", 155, 4, "EmP3", "REP88", "DSTANDARD_POWER", "Em G D A"],
  ["another-world-gojira", "Another World", "Gojira", "D minor", 140, 4, "DmP3", "REP88", "DSTANDARD_POWER", "Am F C G"],
  ["black-tongue-mastodon", "Black Tongue", "Mastodon", "E minor", 150, 4, "EmP2", "REP88", "DROP_C_POWER", "Em G D A"],
  ["teardrinker-mastodon", "Teardrinker", "Mastodon", "D minor", 130, 3, "DmP2", "REP80", "DROP_C_POWER", "Am F C G"],
  ["black-mountain-orbit-culture", "Black Mountain", "Orbit Culture", "E minor", 145, 4, "EmP3", "REP88", "DROP_C_POWER", "Em G D A"],
  ["mast-of-the-world-orbit-culture", "Mast of the World", "Orbit Culture", "D minor", 150, 4, "DmP3", "REP88", "DROP_C_POWER", "Am F C G"],
  ["i-am-damnation-bleed-from-within", "I Am Damnation", "Bleed From Within", "E minor", 160, 4, "EmP3", "REP88", "DROP_C_POWER", "Em G D A"],
  ["levitate-bleed-from-within", "Levitate", "Bleed From Within", "D minor", 150, 4, "DmP3", "REP88", "DROP_C_POWER", "Am F C G"],
  ["icarus-lives-periphery", "Icarus Lives!", "Periphery", "E minor", 160, 4, "EmP3", "REP88", "DROP_C_POWER", "Em G D A"],
  ["scarlet-periphery", "Scarlet", "Periphery", "D minor", 145, 4, "DmP2", "REP88", "DROP_C_POWER", "Am F C G"],

  // Blues rock and modern classic rock
    ["pride-and-joy-stevie-ray-vaughan", "Pride and Joy", "Stevie Ray Vaughan", "E major", 120, 3, "E1", "REP80", "EB_MIX", "E A B7 E"],
  ["texas-flood-stevie-ray-vaughan", "Texas Flood", "Stevie Ray Vaughan", "E major", 70, 2, "E1", "REP80", "EB_MIX", "E A B7 E"],
  ["blue-on-black-kenny-wayne-shepherd", "Blue on Black", "Kenny Wayne Shepherd", "D minor", 78, 2, "Dm2", "REP80", "EB_MIX", "Am F C G"],
  ["deja-voodoo-kenny-wayne-shepherd", "Deja Voodoo", "Kenny Wayne Shepherd", "E minor", 120, 3, "Em2", "REP80", "STD_MIX", "Em G D A"],
  ["sloe-gin-joe-bonamassa", "Sloe Gin", "Joe Bonamassa", "G major", 75, 3, "G1", "REP80", "STD_MIX", "G D Em C"],
  ["the-ballad-of-john-henry-joe-bonamassa", "The Ballad of John Henry", "Joe Bonamassa", "E minor", 95, 3, "Em2", "REP80", "STD_MIX", "Em G D A"],
  ["bright-lights-gary-clark-jr", "Bright Lights", "Gary Clark Jr.", "E minor", 105, 3, "Em2", "REP80", "STD_MIX", "Em G D A"],
  ["when-my-train-pulls-in-gary-clark-jr", "When My Train Pulls In", "Gary Clark Jr.", "D minor", 90, 3, "Dm2", "REP80", "STD_MIX", "Am F C G"],
  ["bad-to-the-bone-george-thorogood", "Bad to the Bone", "George Thorogood", "E major", 130, 2, "E1", "REP80", "STD_MIX", "E A B7 E"],
  ["who-do-you-love-george-thorogood", "Who Do You Love?", "George Thorogood", "E major", 145, 2, "E1", "REP80", "STD_MIX", "E A B7 E"],
  ["howlin-for-you-the-black-keys", "Howlin' for You", "The Black Keys", "E minor", 130, 2, "Em1", "REP80", "STD_MIX", "Em C G D"],
  ["gold-on-the-ceiling-the-black-keys", "Gold on the Ceiling", "The Black Keys", "G major", 130, 2, "G2", "REP80", "STD_MIX", "G D Em C"],
  ["keep-on-swinging-rival-sons", "Keep On Swinging", "Rival Sons", "E minor", 135, 3, "Em2", "REP80", "STD_MIX", "Em G D A"],
  ["electric-man-rival-sons", "Electric Man", "Rival Sons", "D major", 130, 3, "D2", "REP80", "STD_MIX", "D A G Em"],
  ["light-my-love-greta-van-fleet", "Light My Love", "Greta Van Fleet", "G major", 90, 2, "G1", "REP80", "STD_OPEN", "G D Em C"],
  ["heat-above-greta-van-fleet", "Heat Above", "Greta Van Fleet", "E minor", 125, 3, "Em2", "REP80", "STD_MIX", "Em G D A"],
  ["virginia-whiskey-myers", "Virginia", "Whiskey Myers", "G major", 135, 3, "G2", "REP80", "STD_MIX", "G D Em C"],
  ["ballad-of-a-southern-man-whiskey-myers", "Ballad of a Southern Man", "Whiskey Myers", "D major", 105, 2, "D2", "REP80", "STD_OPEN", "D A G Em"],
  ["beer-drinkers-and-hell-raisers-zz-top", "Beer Drinkers & Hell Raisers", "ZZ Top", "E major", 130, 3, "E1", "REP80", "STD_MIX", "E A B7 E"],
  ["waitin-for-the-bus-zz-top", "Waitin' for the Bus", "ZZ Top", "A major", 100, 2, "A1", "REP80", "STD_MIX", "A E D A"],

  // Punk and hardcore
    ["judy-is-a-punk-ramones", "Judy Is a Punk", "Ramones", "D major", 170, 3, "D3", "REP80", "STD_MIX", "D A G Em"],
  ["teenage-lobotomy-ramones", "Teenage Lobotomy", "Ramones", "A major", 175, 3, "A1", "REP80", "STD_MIX", "A E D A"],
  ["problems-sex-pistols", "Problems", "Sex Pistols", "E major", 150, 3, "E1", "REP80", "STD_MIX", "E A B7 E"],
  ["emi-sex-pistols", "EMI", "Sex Pistols", "D major", 140, 3, "D3", "REP80", "STD_MIX", "D A G Em"],
  ["white-riot-the-clash", "White Riot", "The Clash", "A major", 170, 3, "A1", "REP80", "STD_MIX", "A E D A"],
  ["safe-european-home-the-clash", "Safe European Home", "The Clash", "E major", 160, 3, "E1", "REP80", "STD_MIX", "E A B7 E"],
  ["teenagers-from-mars-misfits", "Teenagers from Mars", "Misfits", "E minor", 160, 3, "EmP2", "REP80", "STD_POWER", "Em G D A"],
  ["green-hell-misfits", "Green Hell", "Misfits", "D minor", 170, 3, "DmP2", "REP80", "STD_POWER", "Am F C G"],
  ["the-warriors-code-dropkick-murphys", "The Warrior's Code", "Dropkick Murphys", "G major", 150, 3, "G2", "REP80", "STD_MIX", "G D Em C"],
  ["tessie-dropkick-murphys", "Tessie", "Dropkick Murphys", "D major", 145, 3, "D3", "REP80", "STD_MIX", "D A G Em"],
  ["salty-dog-flogging-molly", "Salty Dog", "Flogging Molly", "G major", 160, 3, "G2", "REP80", "STD_MIX", "G D Em C"],
  ["requiem-for-a-dying-song-flogging-molly", "Requiem for a Dying Song", "Flogging Molly", "E minor", 170, 3, "Em2", "REP80", "STD_MIX", "Em G D A"],
  ["sally-maclennane-the-pogues", "Sally MacLennane", "The Pogues", "D major", 150, 2, "D3", "REP80", "STD_MIX", "D A G Em"],
  ["dirty-old-town-the-pogues", "Dirty Old Town", "The Pogues", "C major", 100, 2, "C1", "REP80", "STD_OPEN", "C G Am F"],
  ["nihilism-rancid", "Nihilism", "Rancid", "D major", 160, 3, "D3", "REP80", "STD_MIX", "D A G Em"],
  ["salvation-rancid", "Salvation", "Rancid", "E minor", 155, 3, "Em2", "REP80", "STD_MIX", "Em G D A"],
  ["start-today-gorilla-biscuits", "Start Today", "Gorilla Biscuits", "E major", 160, 3, "E1", "REP80", "STD_MIX", "E A B7 E"],
  ["new-direction-gorilla-biscuits", "New Direction", "Gorilla Biscuits", "D major", 170, 3, "D3", "REP80", "STD_MIX", "D A G Em"],
  ["perseverance-hatebreed", "Perseverance", "Hatebreed", "E minor", 170, 4, "EmP3", "REP88", "DROP_D_POWER", "Em G D A"],
  ["live-for-this-hatebreed", "Live for This", "Hatebreed", "D minor", 180, 4, "DmP3", "REP88", "DROP_D_POWER", "Am F C G"],

  // Post-grunge and 2000s rock
    ["control-puddle-of-mudd", "Control", "Puddle of Mudd", "E minor", 130, 3, "EmP2", "REP80", "DROP_D_POWER", "Em G D A"],
  ["drift-and-die-puddle-of-mudd", "Drift & Die", "Puddle of Mudd", "D minor", 120, 3, "Dm2", "REP80", "STD_MIX", "Am F C G"],
  ["rest-in-pieces-saliva", "Rest in Pieces", "Saliva", "E minor", 140, 3, "EmP2", "REP80", "DROP_D_POWER", "Em G D A"],
  ["family-reunion-saliva", "Family Reunion", "Saliva", "D minor", 130, 3, "DmP2", "REP80", "STD_POWER", "Am F C G"],
  ["echo-trapt", "Echo", "Trapt", "E minor", 140, 3, "Em2", "REP80", "STD_MIX", "Em G D A"],
  ["stand-up-trapt", "Stand Up", "Trapt", "D major", 150, 3, "D2", "REP80", "STD_MIX", "D A G Em"],
  ["no-giving-up-crossfade", "No Giving Up", "Crossfade", "E minor", 120, 2, "Em2", "REP80", "STD_MIX", "Em G D A"],
  ["colors-crossfade", "Colors", "Crossfade", "D major", 110, 2, "D2", "REP80", "STD_MIX", "D A G Em"],
  ["sooner-or-later-breaking-benjamin", "Sooner or Later", "Breaking Benjamin", "E minor", 140, 3, "EmP2", "REP80", "DROP_C_POWER", "Em G D A"],
  ["angels-fall-breaking-benjamin", "Angels Fall", "Breaking Benjamin", "D minor", 150, 3, "DmP2", "REP80", "DROP_C_POWER", "Am F C G"],
  ["i-am-machine-three-days-grace", "I Am Machine", "Three Days Grace", "E minor", 150, 3, "EmP2", "REP80", "DROP_C_POWER", "Em G D A"],
  ["lifetime-three-days-grace", "Lifetime", "Three Days Grace", "D minor", 140, 3, "DmP2", "REP80", "DROP_C_POWER", "Am F C G"],
  ["legendary-skillet", "Legendary", "Skillet", "E minor", 155, 3, "EmP2", "REP80", "DROP_D_POWER", "Em G D A"],
  ["feel-invincible-skillet", "Feel Invincible", "Skillet", "D minor", 145, 3, "DmP2", "REP80", "DROP_D_POWER", "Am F C G"],
  ["wherever-you-will-go-the-calling", "Wherever You Will Go", "The Calling", "D major", 112, 2, "D2", "REP80", "STD_OPEN", "D A G Em"],
  ["adrienne-the-calling", "Adrienne", "The Calling", "G major", 105, 2, "G2", "REP80", "STD_OPEN", "G D Em C"],
  ["hemorrhage-in-my-hands-fuel", "Hemorrhage (In My Hands)", "Fuel", "E minor", 95, 2, "Em2", "REP80", "STD_OPEN", "Em G D A"],
  ["shimmer-fuel", "Shimmer", "Fuel", "G major", 110, 2, "G2", "REP80", "STD_OPEN", "G D Em C"],
  ["promise-eve-6", "Promise", "Eve 6", "D major", 140, 3, "D3", "REP80", "STD_MIX", "D A G Em"],
  ["heres-to-the-night-eve-6", "Here's to the Night", "Eve 6", "G major", 95, 2, "G1", "REP80", "STD_OPEN", "G D Em C"]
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

export const EXPANSION29_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION29_PATTERNS[pattern];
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

export const EXPANSION29_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
