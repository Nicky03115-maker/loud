// Catalog definitions for the 100 songs added in the fifty-sixth library
// expansion (song batch 54). Spread across five lanes, ten bands and two songs
// each: proto-punk and Australian punk; modern UK post-hardcore and alt rock;
// modern death, thrash and hardcore metal; rock and roll roots and British
// invasion deeper cuts; and 90s women of alternative rock. 31 bands are new to the library and 19 bands add deeper cuts. Every song was checked against
// the full library by title and artist before it was added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chart has
// 11 sections.

import { EXPANSION55_PATTERNS } from './song-expansion55-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION56_PATTERNS = EXPANSION55_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Proto-punk and Australian punk
  ['looking-for-a-kiss-new-york-dolls', 'Looking for a Kiss', 'New York Dolls', 'A major', 148, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['trash-new-york-dolls', 'Trash', 'New York Dolls', 'D major', 132, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['ramblin-rose-mc5', "Ramblin' Rose", 'MC5', 'A major', 168, 4, 'A1', 'REP88', 'STD_MIX', 'A D E A'],
  ['sister-anne-mc5', 'Sister Anne', 'MC5', 'E major', 132, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['politicians-in-my-eyes-death', 'Politicians in My Eyes', 'Death', 'E minor', 152, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['keep-on-knocking-death', 'Keep On Knocking', 'Death', 'E minor', 144, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['what-love-is-rocket-from-the-tombs', 'What Love Is', 'Rocket from the Tombs', 'E minor', 148, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['life-stinks-rocket-from-the-tombs', 'Life Stinks', 'Rocket from the Tombs', 'D major', 156, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['friction-television', 'Friction', 'Television', 'A major', 152, 4, 'A2', 'REP88', 'STD_MIX', 'A D E A'],
  ['prove-it-television', 'Prove It', 'Television', 'G major', 140, 4, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['blank-generation-richard-hell-and-the-voidoids', 'Blank Generation', 'Richard Hell and the Voidoids', 'A major', 156, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['love-comes-in-spurts-richard-hell-and-the-voidoids', 'Love Comes in Spurts', 'Richard Hell and the Voidoids', 'D major', 164, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['im-stranded-the-saints', "(I'm) Stranded", 'The Saints', 'E minor', 176, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['know-your-product-the-saints', 'Know Your Product', 'The Saints', 'A major', 164, 3, 'A1', 'REP88', 'STD_MIX', 'A D E A'],
  ['aloha-steve-and-danno-radio-birdman', 'Aloha Steve & Danno', 'Radio Birdman', 'D major', 168, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['do-the-pop-radio-birdman', 'Do the Pop', 'Radio Birdman', 'E minor', 176, 4, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['we-had-love-the-scientists', 'We Had Love', 'The Scientists', 'E minor', 164, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['swampland-the-scientists', 'Swampland', 'The Scientists', 'D minor', 156, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['release-the-bats-the-birthday-party', 'Release the Bats', 'The Birthday Party', 'E minor', 168, 4, 'Em3', 'REP88', 'STD_MIX', 'Em G D A'],
  ['nick-the-stripper-the-birthday-party', 'Nick the Stripper', 'The Birthday Party', 'D minor', 172, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Modern UK post-hardcore and alt rock
  ['sleeps-society-while-she-sleeps', 'Sleeps Society', 'While She Sleeps', 'E minor', 172, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['anti-social-while-she-sleeps', 'Anti-Social', 'While She Sleeps', 'D minor', 164, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-comedown-bring-me-the-horizon', 'The Comedown', 'Bring Me The Horizon', 'D minor', 164, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['blessed-with-a-curse-bring-me-the-horizon', 'Blessed with a Curse', 'Bring Me The Horizon', 'E minor', 148, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['these-colours-dont-run-architects', "These Colours Don't Run", 'Architects', 'D minor', 180, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dead-butterflies-architects', 'Dead Butterflies', 'Architects', 'E minor', 156, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['emily-lower-than-atlantis', 'Emily', 'Lower Than Atlantis', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['here-we-go-lower-than-atlantis', 'Here We Go', 'Lower Than Atlantis', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['bones-young-guns', 'Bones', 'Young Guns', 'E minor', 156, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['weight-of-the-world-young-guns', 'Weight of the World', 'Young Guns', 'D minor', 144, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['priorities-don-broco', 'Priorities', 'Don Broco', 'D minor', 148, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['everybody-don-broco', 'Everybody', 'Don Broco', 'E minor', 160, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['laika-boston-manor', 'Laika', 'Boston Manor', 'E minor', 148, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['flowers-in-your-dustbin-boston-manor', 'Flowers in Your Dustbin', 'Boston Manor', 'D minor', 156, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['penance-holding-absence', 'Penance', 'Holding Absence', 'D minor', 148, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['like-a-shadow-holding-absence', 'Like a Shadow', 'Holding Absence', 'E minor', 156, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['white-lies-dream-state', 'White Lies', 'Dream State', 'E minor', 152, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['new-waves-dream-state', 'New Waves', 'Dream State', 'D minor', 160, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['hiding-from-myself-as-everything-unfolds', 'Hiding from Myself', 'As Everything Unfolds', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['blindspot-as-everything-unfolds', 'Blindspot', 'As Everything Unfolds', 'D minor', 168, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Modern death, thrash and hardcore metal
  ['kill-grid-enforced', 'Kill Grid', 'Enforced', 'E minor', 186, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['hemorrhage-enforced', 'Hemorrhage', 'Enforced', 'D minor', 196, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['beyond-the-wall-of-desolation-high-command', 'Beyond the Wall of Desolation', 'High Command', 'D minor', 178, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-box-high-command', 'The Box', 'High Command', 'E minor', 190, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['arctic-stranglehold-frozen-soul', 'Arctic Stranglehold', 'Frozen Soul', 'D minor', 112, 4, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['encased-in-ice-frozen-soul', 'Encased in Ice', 'Frozen Soul', 'E minor', 104, 4, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['deserted-gatecreeper', 'Deserted', 'Gatecreeper', 'D minor', 132, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['rotting-as-one-gatecreeper', 'Rotting as One', 'Gatecreeper', 'E minor', 140, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['lesions-of-a-different-kind-undeath', 'Lesions of a Different Kind', 'Undeath', 'E minor', 172, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['enraptured-by-decay-undeath', 'Enraptured by Decay', 'Undeath', 'D minor', 164, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['starspawn-blood-incantation', 'Starspawn', 'Blood Incantation', 'D minor', 112, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['inner-paths-to-outer-space-blood-incantation', 'Inner Paths (to Outer Space)', 'Blood Incantation', 'E minor', 124, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['manor-of-infinite-forms-tomb-mold', 'Manor of Infinite Forms', 'Tomb Mold', 'D minor', 156, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['beg-for-life-tomb-mold', 'Beg for Life', 'Tomb Mold', 'E minor', 168, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['executioners-tax-swing-of-the-axe-power-trip', "Executioner's Tax (Swing of the Axe)", 'Power Trip', 'E minor', 188, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['nightmare-logic-power-trip', 'Nightmare Logic', 'Power Trip', 'D minor', 176, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['wretched-illusions-creeping-death', 'Wretched Illusions', 'Creeping Death', 'D minor', 172, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['bloodlust-creeping-death', 'Bloodlust', 'Creeping Death', 'E minor', 180, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['scab-nails', 'Scab', 'Nails', 'E minor', 204, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['gods-cold-hands-nails', "God's Cold Hands", 'Nails', 'D minor', 196, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Rock and roll roots and British invasion deeper cuts
  ['maybellene-chuck-berry', 'Maybellene', 'Chuck Berry', 'A major', 156, 3, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['sweet-little-sixteen-chuck-berry', 'Sweet Little Sixteen', 'Chuck Berry', 'G major', 172, 3, 'BluesG', 'REP80', 'STD_OPEN', 'G C D G'],
  ['rip-it-up-little-richard', 'Rip It Up', 'Little Richard', 'G major', 180, 3, 'BluesG', 'REP80', 'STD_OPEN', 'G C D G'],
  ['good-golly-miss-molly-little-richard', 'Good Golly Miss Molly', 'Little Richard', 'E major', 176, 3, 'BluesE', 'REP80', 'STD_OPEN', 'E A B7 E'],
  ['not-fade-away-buddy-holly', 'Not Fade Away', 'Buddy Holly', 'E major', 148, 2, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['rave-on-buddy-holly', 'Rave On', 'Buddy Holly', 'G major', 164, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['great-balls-of-fire-jerry-lee-lewis', 'Great Balls of Fire', 'Jerry Lee Lewis', 'G major', 172, 3, 'BluesG', 'REP80', 'STD_OPEN', 'G C D G'],
  ['whole-lotta-shakin-goin-on-jerry-lee-lewis', "Whole Lotta Shakin' Goin' On", 'Jerry Lee Lewis', 'A major', 168, 3, 'BluesA', 'REP80', 'STD_OPEN', 'A D E A'],
  ['only-the-lonely-roy-orbison', 'Only the Lonely', 'Roy Orbison', 'D major', 108, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['crying-roy-orbison', 'Crying', 'Roy Orbison', 'E major', 92, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['wipe-out-the-surfaris', 'Wipe Out', 'The Surfaris', 'D major', 164, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['surfer-joe-the-surfaris', 'Surfer Joe', 'The Surfaris', 'A major', 148, 2, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['apache-the-shadows', 'Apache', 'The Shadows', 'A minor', 132, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['fbi-the-shadows', 'FBI', 'The Shadows', 'E major', 136, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['shakin-all-over-johnny-kidd-and-the-pirates', "Shakin' All Over", 'Johnny Kidd & the Pirates', 'E major', 152, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['please-dont-touch-johnny-kidd-and-the-pirates', "Please Don't Touch", 'Johnny Kidd & the Pirates', 'A major', 156, 2, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['look-through-any-window-the-hollies', 'Look Through Any Window', 'The Hollies', 'G major', 144, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['stop-stop-stop-the-hollies', 'Stop Stop Stop', 'The Hollies', 'E minor', 148, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['we-gotta-get-out-of-this-place-the-animals', 'We Gotta Get Out of This Place', 'The Animals', 'E minor', 132, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['dont-bring-me-down-the-animals', "Don't Bring Me Down", 'The Animals', 'A major', 144, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],

  // 90s women of alternative rock
  ['hand-in-my-pocket-alanis-morissette', 'Hand in My Pocket', 'Alanis Morissette', 'G major', 92, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['ironic-alanis-morissette', 'Ironic', 'Alanis Morissette', 'D major', 100, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['sleep-to-dream-fiona-apple', 'Sleep to Dream', 'Fiona Apple', 'E minor', 128, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['shadowboxer-fiona-apple', 'Shadowboxer', 'Fiona Apple', 'D minor', 92, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['crucify-tori-amos', 'Crucify', 'Tori Amos', 'E minor', 104, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['caught-a-lite-sneeze-tori-amos', 'Caught a Lite Sneeze', 'Tori Amos', 'D minor', 108, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['down-by-the-water-pj-harvey', 'Down by the Water', 'PJ Harvey', 'D minor', 92, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['dress-pj-harvey', 'Dress', 'PJ Harvey', 'E minor', 112, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['never-said-liz-phair', 'Never Said', 'Liz Phair', 'G major', 120, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['supernova-liz-phair', 'Supernova', 'Liz Phair', 'D major', 128, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['32-flavors-ani-difranco', '32 Flavors', 'Ani DiFranco', 'G major', 104, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['untouchable-face-ani-difranco', 'Untouchable Face', 'Ani DiFranco', 'C major', 96, 2, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['all-i-wanna-do-sheryl-crow', 'All I Wanna Do', 'Sheryl Crow', 'G major', 112, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['everyday-is-a-winding-road-sheryl-crow', 'Everyday Is a Winding Road', 'Sheryl Crow', 'D major', 116, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['connection-elastica', 'Connection', 'Elastica', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['stutter-elastica', 'Stutter', 'Elastica', 'D major', 148, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['modern-girl-sleater-kinney', 'Modern Girl', 'Sleater-Kinney', 'G major', 136, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['jumpers-sleater-kinney', 'Jumpers', 'Sleater-Kinney', 'E minor', 144, 3, 'Em3', 'REP88', 'STD_MIX', 'Em G D A'],
  ['inbetweener-sleeper', 'Inbetweener', 'Sleeper', 'D major', 128, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['sale-of-the-century-sleeper', 'Sale of the Century', 'Sleeper', 'G major', 124, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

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

export const EXPANSION56_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION56_PATTERNS[pattern];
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

export const EXPANSION56_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
