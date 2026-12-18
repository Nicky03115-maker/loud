// Catalog definitions for the 100 songs added in the forty-third library
// expansion (song batch 41). Spread across five lanes, ten bands and two songs
// each: modern women-fronted metal; 2020s UK and US post-punk and buzz rock;
// 2020s pop punk and rap rock new wave; instrumental guitar virtuosos; and
// Celtic punk, folk punk and melodic punk. 40 bands are new to the library and
// 10 bands add deeper cuts.
// Every song was checked against the full library by title and artist before it
// was added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chart has 11 sections.

import { EXPANSION42_PATTERNS } from './song-expansion42-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION43_PATTERNS = EXPANSION42_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Modern women-fronted metal
  ['monsters-ball-butcher-babies', "Monster's Ball", 'Butcher Babies', 'E minor', 160, 3, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['dead-giveaway-butcher-babies', 'Dead Giveaway', 'Butcher Babies', 'D minor', 168, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['make-a-move-icon-for-hire', 'Make a Move', 'Icon for Hire', 'E minor', 152, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['get-well-icon-for-hire', 'Get Well', 'Icon for Hire', 'D minor', 144, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['children-of-the-dark-september-mourning', 'Children of the Dark', 'September Mourning', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['eye-of-the-storm-september-mourning', 'Eye of the Storm', 'September Mourning', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['finally-free-stitched-up-heart', 'Finally Free', 'Stitched Up Heart', 'E minor', 136, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['catch-me-when-i-fall-stitched-up-heart', 'Catch Me When I Fall', 'Stitched Up Heart', 'D minor', 128, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['lullaby-infected-rain', 'Lullaby', 'Infected Rain', 'E minor', 128, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['dying-light-infected-rain', 'Dying Light', 'Infected Rain', 'D minor', 138, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['lost-in-forever-beyond-the-black', 'Lost in Forever', 'Beyond the Black', 'D minor', 138, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['heart-of-the-hurricane-beyond-the-black', 'Heart of the Hurricane', 'Beyond the Black', 'E minor', 146, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['burning-angel-arch-enemy', 'Burning Angel', 'Arch Enemy', 'E minor', 164, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['dead-eyes-see-no-future-arch-enemy', 'Dead Eyes See No Future', 'Arch Enemy', 'D minor', 172, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['cloud-factory-jinjer', 'Cloud Factory', 'Jinjer', 'D minor', 150, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['sit-stay-roll-over-jinjer', 'Sit Stay Roll Over', 'Jinjer', 'E minor', 158, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['taking-over-me-evanescence', 'Taking Over Me', 'Evanescence', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['even-in-death-evanescence', 'Even in Death', 'Evanescence', 'D minor', 126, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['mine-halestorm', 'Mine', 'Halestorm', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-reckoning-halestorm', 'The Reckoning', 'Halestorm', 'D minor', 148, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // 2020s UK and US post-punk and buzz rock
  ['chaise-longue-wet-leg', 'Chaise Longue', 'Wet Leg', 'A major', 154, 2, 'A1', 'REP80', 'STD_MIX', 'A D E'],
  ['wet-dream-wet-leg', 'Wet Dream', 'Wet Leg', 'D major', 152, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['racist-sexist-boy-the-linda-lindas', 'Racist, Sexist Boy', 'The Linda Lindas', 'E minor', 168, 2, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['growing-up-the-linda-lindas', 'Growing Up', 'The Linda Lindas', 'G major', 160, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['guided-by-angels-amyl-and-the-sniffers', 'Guided by Angels', 'Amyl and the Sniffers', 'E minor', 156, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['hertz-amyl-and-the-sniffers', 'Hertz', 'Amyl and the Sniffers', 'D minor', 164, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['beg-for-it-destroy-boys', 'Beg for It', 'Destroy Boys', 'E minor', 148, 2, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['locker-room-bully-destroy-boys', 'Locker Room Bully', 'Destroy Boys', 'A minor', 150, 3, 'AmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  ['danny-nedelko-idles', 'Danny Nedelko', 'Idles', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['never-fight-a-man-with-a-perm-idles', 'Never Fight a Man with a Perm', 'Idles', 'D minor', 152, 3, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['boys-in-the-better-land-fontaines-d-c', 'Boys in the Better Land', 'Fontaines D.C.', 'E minor', 146, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['jackie-down-the-line-fontaines-d-c', 'Jackie Down the Line', 'Fontaines D.C.', 'D major', 136, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['concrete-shame', 'Concrete', 'Shame', 'E minor', 154, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['water-in-the-well-shame', 'Water in the Well', 'Shame', 'G major', 144, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['sports-viagra-boys', 'Sports', 'Viagra Boys', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['research-chemicals-viagra-boys', 'Research Chemicals', 'Viagra Boys', 'D minor', 158, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['houseplants-squid', 'Houseplants', 'Squid', 'A minor', 148, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['the-cleaner-squid', 'The Cleaner', 'Squid', 'E minor', 138, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['dont-play-turnstile', "Don't Play", 'Turnstile', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['burning-down-turnstile', 'Burning Down', 'Turnstile', 'D minor', 168, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],

  // 2020s pop punk and rap rock new wave
  ['lavender-bones-stand-atlantic', 'Lavender Bones', 'Stand Atlantic', 'D major', 160, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['hair-out-stand-atlantic', 'Hair Out', 'Stand Atlantic', 'E minor', 176, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['get-a-job-games-we-play', 'Get a Job', 'Games We Play', 'C major', 168, 2, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['all-my-friends-games-we-play', 'All My Friends', 'Games We Play', 'G major', 160, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['angels-and-demons-jxdn', 'Angels & Demons', 'Jxdn', 'E minor', 148, 3, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['so-what-jxdn', 'So What!', 'Jxdn', 'D minor', 156, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['estella-kennyhoopla', 'Estella', 'KennyHoopla', 'E minor', 142, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['smoke-break-kennyhoopla', 'Smoke Break', 'KennyHoopla', 'D major', 150, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['eyes-wide-shut-girlfriends', 'Eyes Wide Shut', 'Girlfriends', 'D major', 152, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['ill-be-back-girlfriends', "I'll Be Back", 'Girlfriends', 'A major', 158, 2, 'A1', 'REP80', 'STD_MIX', 'A D E'],
  ['deadbeat-valentine-nothing-nowhere', 'Deadbeat Valentine', 'nothing,nowhere.', 'A minor', 144, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['clarity-nothing-nowhere', 'Clarity', 'nothing,nowhere.', 'E minor', 136, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['nosedive-dropout-kings', 'Nosedive', 'Dropout Kings', 'D minor', 162, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['pit-up-dropout-kings', 'Pit Up', 'Dropout Kings', 'E minor', 170, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['picture-me-now-zero-9-36', 'Picture Me Now', 'Zero 9:36', 'E minor', 148, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['missed-calls-zero-9-36', 'Missed Calls', 'Zero 9:36', 'D minor', 142, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['did-it-again-mod-sun', 'Did It Again', 'Mod Sun', 'G major', 154, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['i-remember-way-too-much-mod-sun', 'I Remember Way Too Much', 'Mod Sun', 'C major', 146, 2, 'C2', 'REP80', 'STD_MIX', 'C G Am F'],
  ['title-track-machine-gun-kelly', 'Title Track', 'Machine Gun Kelly', 'E minor', 140, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['glass-house-machine-gun-kelly', 'Glass House', 'Machine Gun Kelly', 'A minor', 144, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],

  // Instrumental guitar virtuosos
  ['scarified-paul-gilbert', 'Scarified', 'Paul Gilbert', 'E minor', 170, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['technical-difficulties-paul-gilbert', 'Technical Difficulties', 'Paul Gilbert', 'E minor', 180, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['forbidden-city-marty-friedman', 'Forbidden City', 'Marty Friedman', 'D minor', 150, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['thunder-march-marty-friedman', 'Thunder March', 'Marty Friedman', 'E minor', 144, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['altitudes-jason-becker', 'Altitudes', 'Jason Becker', 'G major', 140, 4, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['perpetual-burn-jason-becker', 'Perpetual Burn', 'Jason Becker', 'E minor', 168, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['glasgow-kiss-john-petrucci', 'Glasgow Kiss', 'John Petrucci', 'E minor', 152, 4, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['damage-control-john-petrucci', 'Damage Control', 'John Petrucci', 'D minor', 160, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['mediterranean-sundance-al-di-meola', 'Mediterranean Sundance', 'Al Di Meola', 'A minor', 148, 4, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['race-with-devil-on-spanish-highway-al-di-meola', 'Race with Devil on Spanish Highway', 'Al Di Meola', 'D minor', 156, 4, 'Dm2', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['wonderful-slippery-thing-guthrie-govan', 'Wonderful Slippery Thing', 'Guthrie Govan', 'G major', 136, 4, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['erotic-cakes-guthrie-govan', 'Erotic Cakes', 'Guthrie Govan', 'E minor', 150, 4, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['alegria-nita-strauss', 'Alegria', 'Nita Strauss', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['mariana-trench-nita-strauss', 'Mariana Trench', 'Nita Strauss', 'D minor', 152, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['no-boundaries-michael-angelo-batio', 'No Boundaries', 'Michael Angelo Batio', 'E minor', 164, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['hands-without-shadows-michael-angelo-batio', 'Hands Without Shadows', 'Michael Angelo Batio', 'D minor', 158, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['rain-forest-vinnie-moore', 'Rain Forest', 'Vinnie Moore', 'E minor', 142, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['time-odyssey-vinnie-moore', 'Time Odyssey', 'Vinnie Moore', 'D minor', 150, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['deliver-us-andy-timmons', 'Deliver Us', 'Andy Timmons', 'E minor', 128, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['cry-for-you-andy-timmons', 'Cry for You', 'Andy Timmons', 'D major', 120, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],

  // Celtic punk, folk punk and melodic punk
  ['going-out-in-style-dropkick-murphys', 'Going Out in Style', 'Dropkick Murphys', 'G major', 168, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['johnny-i-hardly-knew-ya-dropkick-murphys', 'Johnny, I Hardly Knew Ya', 'Dropkick Murphys', 'E minor', 176, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['a-pair-of-brown-eyes-the-pogues', 'A Pair of Brown Eyes', 'The Pogues', 'G major', 132, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['if-i-should-fall-from-grace-with-god-the-pogues', 'If I Should Fall from Grace with God', 'The Pogues', 'D major', 156, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['the-seven-deadly-sins-flogging-molly', 'The Seven Deadly Sins', 'Flogging Molly', 'E minor', 172, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['black-friday-rule-flogging-molly', 'Black Friday Rule', 'Flogging Molly', 'D minor', 140, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['farewell-to-nova-scotia-the-real-mckenzies', 'Farewell to Nova Scotia', 'The Real McKenzies', 'G major', 152, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['mainland-the-real-mckenzies', 'Mainland', 'The Real McKenzies', 'D major', 160, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['polka-never-dies-the-dreadnoughts', 'Polka Never Dies', 'The Dreadnoughts', 'A minor', 168, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['sleep-is-for-the-weak-the-dreadnoughts', 'Sleep Is for the Weak', 'The Dreadnoughts', 'E minor', 176, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['start-wearing-purple-gogol-bordello', 'Start Wearing Purple', 'Gogol Bordello', 'A minor', 164, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['american-wedding-gogol-bordello', 'American Wedding', 'Gogol Bordello', 'E minor', 172, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['an-irish-pub-song-the-rumjacks', 'An Irish Pub Song', 'The Rumjacks', 'D major', 168, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['saint-georges-road-the-rumjacks', "Saint George's Road", 'The Rumjacks', 'E minor', 156, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['recovery-frank-turner', 'Recovery', 'Frank Turner', 'D major', 160, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['i-still-believe-frank-turner', 'I Still Believe', 'Frank Turner', 'G major', 156, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['good-things-the-menzingers', 'Good Things', 'The Menzingers', 'A major', 152, 2, 'A1', 'REP80', 'STD_MIX', 'A D E'],
  ['thick-as-thieves-the-menzingers', 'Thick as Thieves', 'The Menzingers', 'C major', 148, 3, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['time-to-waste-alkaline-trio', 'Time to Waste', 'Alkaline Trio', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['mercy-me-alkaline-trio', 'Mercy Me', 'Alkaline Trio', 'D major', 150, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],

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

export const EXPANSION43_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION43_PATTERNS[pattern];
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

export const EXPANSION43_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
