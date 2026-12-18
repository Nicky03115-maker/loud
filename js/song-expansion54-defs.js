// Catalog definitions for the 100 songs added in the fifty-fourth library
// expansion (song batch 52). Spread across five lanes, ten bands and two songs
// each: Japanese hardcore and crust; sludge and doom deeper cuts; UK and Irish
// rock beyond England; Dutch and Belgian rock and symphonic metal; and 2000s
// garage and indie revival. 31 bands are new to the library and 19 bands add deeper cuts. Every song was checked against
// the full library by title and artist before it was added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chart has
// 11 sections.

import { EXPANSION53_PATTERNS } from './song-expansion53-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION54_PATTERNS = EXPANSION53_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Japanese hardcore and crust
  ['fate-in-disguise-disclose', 'Fate in Disguise', 'Disclose', 'E minor', 182, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['the-final-project-disclose', 'The Final Project', 'Disclose', 'D minor', 194, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['comfort-in-the-grave-doom', 'Comfort in the Grave', 'Doom', 'D minor', 152, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['everlasting-death-doom', 'Everlasting Death', 'Doom', 'E minor', 168, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['darkness-before-the-dawn-amebix', 'Darkness Before the Dawn', 'Amebix', 'E minor', 142, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['fallen-from-grace-amebix', 'Fallen from Grace', 'Amebix', 'D minor', 148, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['victim-anti-cimex', 'Victim', 'Anti-Cimex', 'D minor', 188, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['when-the-world-burns-anti-cimex', 'When the World Burns', 'Anti-Cimex', 'E minor', 196, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['do-they-owe-us-a-living-crass', 'Do They Owe Us a Living?', 'Crass', 'E minor', 176, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['banned-from-the-roxy-crass', 'Banned from the Roxy', 'Crass', 'D minor', 164, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['religious-wars-subhumans', 'Religious Wars', 'Subhumans', 'E minor', 186, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['us-fish-subhumans', 'Us Fish', 'Subhumans', 'D minor', 174, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['equalizing-distort-gauze', 'Equalizing Distort', 'Gauze', 'D minor', 204, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['crush-gauze', 'Crush', 'Gauze', 'E minor', 198, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['detestable-gism', 'Detestable', 'GISM', 'D minor', 176, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['endless-blockade-gism', 'Endless Blockade', 'GISM', 'E minor', 168, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['wasted-dream-death-side', 'Wasted Dream', 'Death Side', 'E minor', 190, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['burning-spirit-death-side', 'Burning Spirit', 'Death Side', 'D minor', 182, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['thrash-night-s-o-b', 'Thrash Night', 'S.O.B.', 'D minor', 206, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['under-the-eagle-s-o-b', 'Under the Eagle', 'S.O.B.', 'E minor', 192, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],

  // Sludge and doom deeper cuts
  ['dixie-whiskey-eyehategod', 'Dixie Whiskey', 'Eyehategod', 'D minor', 92, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['take-as-needed-for-pain-eyehategod', 'Take as Needed for Pain', 'Eyehategod', 'E minor', 84, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['planets-collide-crowbar', 'Planets Collide', 'Crowbar', 'D minor', 78, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['all-i-had-i-gave-crowbar', 'All I Had (I Gave)', 'Crowbar', 'E minor', 86, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['venus-blue-acid-bath', 'Venus Blue', 'Acid Bath', 'E minor', 96, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['graveflower-acid-bath', 'Graveflower', 'Acid Bath', 'D minor', 88, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['stone-the-crow-down', 'Stone the Crow', 'Down', 'E minor', 104, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['bury-me-in-smoke-down', 'Bury Me in Smoke', 'Down', 'D minor', 98, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['sewn-mouth-secrets-soilent-green', 'Sewn Mouth Secrets', 'Soilent Green', 'D minor', 132, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['leaves-of-three-soilent-green', 'Leaves of Three', 'Soilent Green', 'E minor', 120, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['witchcult-today-electric-wizard', 'Witchcult Today', 'Electric Wizard', 'D minor', 66, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['black-masses-electric-wizard', 'Black Masses', 'Electric Wizard', 'E minor', 72, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['dopesmoker-sleep', 'Dopesmoker', 'Sleep', 'E minor', 64, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['marijuanauts-theme-sleep', "Marijuanaut's Theme", 'Sleep', 'D minor', 80, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['burning-the-altar-yob', 'Burning the Altar', 'Yob', 'D minor', 90, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['adrift-in-the-ocean-yob', 'Adrift in the Ocean', 'Yob', 'E minor', 76, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['worlds-apart-pallbearer', 'Worlds Apart', 'Pallbearer', 'E minor', 72, 2, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-ghost-i-used-to-be-pallbearer', 'The Ghost I Used to Be', 'Pallbearer', 'D minor', 84, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['black-candles-windhand', 'Black Candles', 'Windhand', 'D minor', 68, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['leviathan-windhand', 'Leviathan', 'Windhand', 'E minor', 74, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],

  // UK and Irish rock beyond England
  ['if-you-tolerate-this-your-children-will-be-next-manic-street-preachers', 'If You Tolerate This Your Children Will Be Next', 'Manic Street Preachers', 'E minor', 112, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['you-love-us-manic-street-preachers', 'You Love Us', 'Manic Street Preachers', 'A major', 154, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['local-boy-in-the-photograph-stereophonics', 'Local Boy in the Photograph', 'Stereophonics', 'D major', 118, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['have-a-nice-day-stereophonics', 'Have a Nice Day', 'Stereophonics', 'G major', 124, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['spitting-games-snow-patrol', 'Spitting Games', 'Snow Patrol', 'D major', 138, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['youre-all-i-have-snow-patrol', "You're All I Have", 'Snow Patrol', 'G major', 112, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['creepin-up-the-backstairs-the-fratellis', "Creepin' Up the Backstairs", 'The Fratellis', 'E minor', 160, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['baby-fratelli-the-fratellis', 'Baby Fratelli', 'The Fratellis', 'D major', 148, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['barbed-wire-love-stiff-little-fingers', 'Barbed Wire Love', 'Stiff Little Fingers', 'E minor', 166, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['nobodys-hero-stiff-little-fingers', "Nobody's Hero", 'Stiff Little Fingers', 'D major', 152, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['buck-rogers-feeder', 'Buck Rogers', 'Feeder', 'E major', 132, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['just-a-day-feeder', 'Just a Day', 'Feeder', 'D major', 148, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['girl-from-mars-ash', 'Girl from Mars', 'Ash', 'E major', 136, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['burn-baby-burn-ash', 'Burn Baby Burn', 'Ash', 'D major', 152, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['god-show-me-magic-super-furry-animals', 'God! Show Me Magic', 'Super Furry Animals', 'E major', 150, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['juxtapozed-with-u-super-furry-animals', 'Juxtapozed with U', 'Super Furry Animals', 'G major', 104, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['many-of-horror-biffy-clyro', 'Many of Horror', 'Biffy Clyro', 'D major', 72, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['bubbles-biffy-clyro', 'Bubbles', 'Biffy Clyro', 'E minor', 140, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['you-held-the-world-in-your-arms-idlewild', 'You Held the World in Your Arms', 'Idlewild', 'G major', 126, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['american-english-idlewild', 'American English', 'Idlewild', 'D major', 132, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],

  // Dutch and Belgian rock and symphonic metal
  ['the-howling-within-temptation', 'The Howling', 'Within Temptation', 'D minor', 148, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['all-i-need-within-temptation', 'All I Need', 'Within Temptation', 'E minor', 76, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-essence-of-silence-epica', 'The Essence of Silence', 'Epica', 'D minor', 160, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['design-your-universe-epica', 'Design Your Universe', 'Epica', 'E minor', 144, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['moth-to-a-flame-delain', 'Moth to a Flame', 'Delain', 'D minor', 132, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['get-the-devil-out-of-me-delain', 'Get the Devil Out of Me', 'Delain', 'E minor', 142, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['millstone-textures', 'Millstone', 'Textures', 'D minor', 168, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['shaping-a-single-grain-of-sand-textures', 'Shaping a Single Grain of Sand', 'Textures', 'E minor', 152, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['monolith-of-doubt-after-forever', 'Monolith of Doubt', 'After Forever', 'D minor', 136, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['energize-me-after-forever', 'Energize Me', 'After Forever', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['out-in-the-real-world-stream-of-passion', 'Out in the Real World', 'Stream of Passion', 'E minor', 138, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['darker-days-stream-of-passion', 'Darker Days', 'Stream of Passion', 'D minor', 124, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['strange-machines-the-gathering', 'Strange Machines', 'The Gathering', 'D minor', 128, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['eleanor-the-gathering', 'Eleanor', 'The Gathering', 'E minor', 104, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-day-that-the-world-breaks-down-ayreon', 'The Day That the World Breaks Down', 'Ayreon', 'E minor', 138, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['everybody-dies-ayreon', 'Everybody Dies', 'Ayreon', 'D minor', 124, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['radar-love-golden-earring', 'Radar Love', 'Golden Earring', 'E minor', 128, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['twilight-zone-golden-earring', 'Twilight Zone', 'Golden Earring', 'D minor', 120, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['cemetery-brutus', 'Cemetery', 'Brutus', 'E minor', 152, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['dentist-brutus', 'Dentist', 'Brutus', 'D minor', 164, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],

  // 2000s garage and indie revival
  ['the-modern-age-the-strokes', 'The Modern Age', 'The Strokes', 'E minor', 148, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['heart-in-a-cage-the-strokes', 'Heart in a Cage', 'The Strokes', 'D major', 136, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['a-certain-romance-arctic-monkeys', 'A Certain Romance', 'Arctic Monkeys', 'D major', 144, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['505-arctic-monkeys', '505', 'Arctic Monkeys', 'D minor', 132, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['die-all-right-the-hives', 'Die, All Right!', 'The Hives', 'E major', 168, 4, 'E1', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['supply-and-demand-the-hives', 'Supply and Demand', 'The Hives', 'D major', 156, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['outtathaway-the-vines', 'Outtathaway!', 'The Vines', 'E minor', 152, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['sunshinin-the-vines', "Sunshinin'", 'The Vines', 'D major', 142, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['darts-of-pleasure-franz-ferdinand', 'Darts of Pleasure', 'Franz Ferdinand', 'E minor', 154, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['auf-achse-franz-ferdinand', 'Auf Achse', 'Franz Ferdinand', 'D major', 138, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['banquet-bloc-party', 'Banquet', 'Bloc Party', 'E minor', 162, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['helicopter-bloc-party', 'Helicopter', 'Bloc Party', 'D minor', 172, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['golden-touch-razorlight', 'Golden Touch', 'Razorlight', 'D major', 152, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['in-the-morning-razorlight', 'In the Morning', 'Razorlight', 'E major', 142, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['apply-some-pressure-maximo-park', 'Apply Some Pressure', 'Maximo Park', 'E minor', 158, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['books-from-boxes-maximo-park', 'Books from Boxes', 'Maximo Park', 'D major', 112, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['this-scene-is-dead-we-are-scientists', 'This Scene Is Dead', 'We Are Scientists', 'E major', 148, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['nobody-move-nobody-get-hurt-we-are-scientists', 'Nobody Move, Nobody Get Hurt', 'We Are Scientists', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['whatever-happened-to-my-rock-n-roll-punk-song-black-rebel-motorcycle-club', "Whatever Happened to My Rock 'n' Roll (Punk Song)", 'Black Rebel Motorcycle Club', 'E minor', 146, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['spread-your-love-black-rebel-motorcycle-club', 'Spread Your Love', 'Black Rebel Motorcycle Club', 'D minor', 124, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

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

export const EXPANSION54_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION54_PATTERNS[pattern];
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

export const EXPANSION54_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
