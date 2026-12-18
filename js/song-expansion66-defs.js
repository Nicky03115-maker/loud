// Catalog definitions for the 100 songs added in the sixty-sixth library
// expansion (song batch 64). Spread across five lanes, ten bands and two songs
// each: neo-classical and shred metal deeper cuts; Midwest emo and math rock;
// outlaw country and country rock deeper cuts; Russian and Ukrainian rock; and
// Celtic punk and Irish punk. 33 bands are new to the library and 17 bands add deeper cuts. Every song was checked against
// the full library by artist and title before it was added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chart has
// 11 sections.

import { EXPANSION65_PATTERNS } from './song-expansion65-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION66_PATTERNS = EXPANSION65_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Neo-classical and shred metal deeper cuts
  ['the-masterplan-evergrey', 'The Masterplan', 'Evergrey', 'D minor', 132, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['your-darkest-hour-evergrey', 'Your Darkest Hour', 'Evergrey', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-ancestry-edu-falaschi', 'The Ancestry', 'Edu Falaschi', 'E minor', 156, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['land-ahoy-edu-falaschi', 'Land Ahoy', 'Edu Falaschi', 'D minor', 144, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['fire-dance-suite-timo-tolkki', 'Fire Dance Suite', 'Timo Tolkki', 'D minor', 136, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['key-to-the-universe-timo-tolkki', 'Key to the Universe', 'Timo Tolkki', 'E minor', 108, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['17th-century-chicken-pickin-impellitteri', "17th Century Chicken Pickin'", 'Impellitteri', 'E minor', 168, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-king-is-rising-impellitteri', 'The King Is Rising', 'Impellitteri', 'D minor', 150, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['machine-gunn-eddie-nitro', 'Machine Gunn Eddie', 'Nitro', 'E minor', 172, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['bring-it-down-nitro', 'Bring It Down', 'Nitro', 'D minor', 160, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['disciples-of-hell-yngwie-malmsteen', 'Disciples of Hell', 'Yngwie Malmsteen', 'E minor', 140, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['soldier-without-faith-yngwie-malmsteen', 'Soldier Without Faith', 'Yngwie Malmsteen', 'D minor', 132, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['phoenix-stratovarius', 'Phoenix', 'Stratovarius', 'E minor', 156, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['visions-southern-cross-stratovarius', 'Visions (Southern Cross)', 'Stratovarius', 'D minor', 138, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['church-of-the-machine-symphony-x', 'Church of the Machine', 'Symphony X', 'E minor', 144, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['egypt-symphony-x', 'Egypt', 'Symphony X', 'D minor', 132, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['gargoyles-angels-of-darkness-rhapsody', 'Gargoyles, Angels of Darkness', 'Rhapsody', 'D minor', 148, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-wizards-last-rhymes-rhapsody', "The Wizard's Last Rhymes", 'Rhapsody', 'E minor', 164, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['elizabeth-i-mirror-mirror-kamelot', 'Elizabeth I: Mirror Mirror', 'Kamelot', 'D minor', 128, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['descent-of-the-archangel-kamelot', 'Descent of the Archangel', 'Kamelot', 'D minor', 144, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Midwest emo and math rock
  ['honestly-american-football', 'Honestly?', 'American Football', 'G major', 96, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['but-the-regrets-are-killing-me-american-football', 'But the Regrets Are Killing Me', 'American Football', 'D major', 104, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['puddle-splashers-capn-jazz', 'Puddle Splashers', "Cap'n Jazz", 'D major', 138, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['yes-i-am-talking-to-you-capn-jazz', 'Yes, I Am Talking to You', "Cap'n Jazz", 'G major', 144, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['dolorosa-mineral', 'Dolorosa', 'Mineral', 'E minor', 112, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['take-the-picture-now-mineral', 'Take the Picture Now', 'Mineral', 'G major', 124, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-blankets-were-the-stairs-sunny-day-real-estate', 'The Blankets Were the Stairs', 'Sunny Day Real Estate', 'E minor', 108, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['pheurton-skeurto-sunny-day-real-estate', 'Pheurton Skeurto', 'Sunny Day Real Estate', 'A minor', 122, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['collect-from-clark-kent-braid', 'Collect from Clark Kent', 'Braid', 'G major', 148, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['milwaukee-sky-rocket-braid', 'Milwaukee Sky Rocket', 'Braid', 'D major', 152, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['a-picture-postcard-the-promise-ring', 'A Picture Postcard', 'The Promise Ring', 'G major', 112, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['pink-chimneys-the-promise-ring', 'Pink Chimneys', 'The Promise Ring', 'D major', 120, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['the-old-gospel-choir-modern-baseball', 'The Old Gospel Choir', 'Modern Baseball', 'D major', 120, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['charlie-black-modern-baseball', 'Charlie Black', 'Modern Baseball', 'A major', 132, 3, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['birdhouse-tiny-moving-parts', 'Birdhouse', 'Tiny Moving Parts', 'E major', 140, 4, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['headache-tiny-moving-parts', 'Headache', 'Tiny Moving Parts', 'D major', 146, 4, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['two-moons-toe', 'Two Moons', 'toe', 'D major', 108, 4, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['past-and-language-toe', 'Past And Language', 'toe', 'A major', 116, 4, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['left-aligned-ttng', 'Left Aligned', 'TTNG', 'G major', 126, 4, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['cat-fantastic-ttng', 'Cat Fantastic', 'TTNG', 'A major', 132, 4, 'A2', 'REP80', 'STD_MIX', 'A D E A'],

  // Outlaw country and country rock deeper cuts
  ['a-song-for-you-gram-parsons', 'A Song for You', 'Gram Parsons', 'G major', 88, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['kiss-the-children-gram-parsons', 'Kiss the Children', 'Gram Parsons', 'D major', 84, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G'],
  ['sin-city-flying-burrito-brothers', 'Sin City', 'Flying Burrito Brothers', 'G major', 104, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['juanita-flying-burrito-brothers', 'Juanita', 'Flying Burrito Brothers', 'D major', 112, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['glendale-train-new-riders-of-the-purple-sage', 'Glendale Train', 'New Riders of the Purple Sage', 'G major', 128, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['last-lonely-eagle-new-riders-of-the-purple-sage', 'Last Lonely Eagle', 'New Riders of the Purple Sage', 'D major', 92, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G'],
  ['early-morning-riser-pure-prairie-league', 'Early Morning Riser', 'Pure Prairie League', 'A major', 108, 2, 'A1', 'REP80', 'STD_OPEN', 'A D E A'],
  ['boulder-skies-pure-prairie-league', 'Boulder Skies', 'Pure Prairie League', 'D major', 96, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['boulder-to-birmingham-emmylou-harris', 'Boulder to Birmingham', 'Emmylou Harris', 'G major', 82, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['tulsa-queen-emmylou-harris', 'Tulsa Queen', 'Emmylou Harris', 'D major', 100, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['far-from-me-john-prine', 'Far from Me', 'John Prine', 'C major', 92, 2, 'C2', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['six-oclock-news-john-prine', "Six O'Clock News", 'John Prine', 'G major', 104, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['tecumseh-valley-townes-van-zandt', 'Tecumseh Valley', 'Townes Van Zandt', 'G major', 78, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['our-mother-the-mountain-townes-van-zandt', 'Our Mother the Mountain', 'Townes Van Zandt', 'D minor', 84, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['waymores-blues-waylon-jennings', "Waymore's Blues", 'Waylon Jennings', 'E major', 124, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['lonesome-onry-and-mean-waylon-jennings', "Lonesome, On'ry and Mean", 'Waylon Jennings', 'D major', 110, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['time-of-the-preacher-willie-nelson', 'Time of the Preacher', 'Willie Nelson', 'G major', 84, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['hands-on-the-wheel-willie-nelson', 'Hands on the Wheel', 'Willie Nelson', 'D major', 92, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['delias-gone-johnny-cash', "Delia's Gone", 'Johnny Cash', 'E minor', 104, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['let-the-train-blow-the-whistle-johnny-cash', 'Let the Train Blow the Whistle', 'Johnny Cash', 'G major', 112, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],

  // Russian and Ukrainian rock
  ['vosmiklassnitsa-kino', "Vos'miklassnitsa", 'Kino', 'E minor', 132, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['zakroy-za-mnoy-dver-ya-uhozhu-kino', "Zakroy za mnoy dver', ya uhozhu", 'Kino', 'A minor', 124, 2, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['rodina-ddt', 'Rodina', 'DDT', 'E minor', 118, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['prosvistela-ddt', 'Prosvistela', 'DDT', 'D minor', 126, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['krylya-nautilus-pompilius', 'Krylya', 'Nautilus Pompilius', 'G major', 104, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['sinoptiki-nautilus-pompilius', 'Sinoptiki', 'Nautilus Pompilius', 'E minor', 112, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['povorot-mashina-vremeni', 'Povorot', 'Mashina Vremeni', 'A minor', 132, 2, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['odnazhdy-mir-prognetsya-pod-nas-mashina-vremeni', 'Odnazhdy mir prognetsya pod nas', 'Mashina Vremeni', 'G major', 120, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['rok-n-roll-mertv-akvarium', 'Rok-n-roll mertv', 'Akvarium', 'E minor', 138, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['poezd-v-ogne-akvarium', 'Poezd v ogne', 'Akvarium', 'D minor', 116, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['nebo-slavian-alisa', 'Nebo slavian', 'Alisa', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['vereteno-alisa', 'Vereteno', 'Alisa', 'A minor', 128, 2, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['nikto-ne-uslyshit-chaif', 'Nikto ne uslyshit', 'Chaif', 'G major', 136, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['17-let-chaif', '17 let', 'Chaif', 'E minor', 126, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['vyhoda-net-splean', 'Vyhoda net', 'Splean', 'A minor', 120, 2, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['orbit-bez-sakhara-splean', 'Orbit bez sakhara', 'Splean', 'E minor', 132, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['bez-boyu-okean-elzy', 'Bez boyu', 'Okean Elzy', 'D minor', 128, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['sosny-okean-elzy', 'Sosny', 'Okean Elzy', 'E minor', 112, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['tantsi-vopli-vidopliassova', 'Tantsi', 'Vopli Vidopliassova', 'E minor', 148, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['vesna-vopli-vidopliassova', 'Vesna', 'Vopli Vidopliassova', 'D minor', 136, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Celtic punk and Irish punk
  ['barroom-hero-dropkick-murphys', 'Barroom Hero', 'Dropkick Murphys', 'G major', 152, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-gauntlet-dropkick-murphys', 'The Gauntlet', 'Dropkick Murphys', 'D major', 164, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['life-in-a-tenement-square-flogging-molly', 'Life in a Tenement Square', 'Flogging Molly', 'E minor', 148, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-likes-of-you-again-flogging-molly', 'The Likes of You Again', 'Flogging Molly', 'D major', 156, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['the-old-main-drag-the-pogues', 'The Old Main Drag', 'The Pogues', 'G major', 108, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['the-wake-of-the-medusa-the-pogues', 'The Wake of the Medusa', 'The Pogues', 'D minor', 136, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-crock-of-gold-the-tossers', 'The Crock of Gold', 'The Tossers', 'G major', 150, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['no-loot-no-booze-no-fun-the-tossers', 'No Loot, No Booze, No Fun', 'The Tossers', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['nessie-the-real-mckenzies', 'Nessie', 'The Real McKenzies', 'G major', 156, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['scots-round-the-world-the-real-mckenzies', "Scots 'Round the World", 'The Real McKenzies', 'D major', 162, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['justifiable-fisticuffs-street-dogs', 'Justifiable Fisticuffs', 'Street Dogs', 'E minor', 168, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['tobes-got-a-drinking-problem-street-dogs', "Tobe's Got a Drinking Problem", 'Street Dogs', 'G major', 150, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['drunken-lazy-bastard-the-mahones', 'Drunken Lazy Bastard', 'The Mahones', 'D major', 158, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['empty-bottles-the-mahones', 'Empty Bottles', 'The Mahones', 'G major', 146, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['hoity-toity-flatfoot-56', 'Hoity Toity', 'Flatfoot 56', 'D major', 172, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['chinatown-jail-break-flatfoot-56', 'Chinatown Jail Break', 'Flatfoot 56', 'E minor', 168, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['submission-in-portarlington-blood-or-whiskey', 'Submission in Portarlington', 'Blood or Whiskey', 'G major', 160, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['poxy-pub-blood-or-whiskey', 'Poxy Pub', 'Blood or Whiskey', 'D major', 156, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['party-like-a-pirate-paddy-and-the-rats', 'Party Like a Pirate', 'Paddy and the Rats', 'E minor', 152, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['ship-will-sail-paddy-and-the-rats', 'Ship Will Sail', 'Paddy and the Rats', 'D major', 144, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],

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

export const EXPANSION66_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION66_PATTERNS[pattern];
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

export const EXPANSION66_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
