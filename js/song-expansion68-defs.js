// Catalog definitions for the 106 songs added in the sixty-eighth library
// expansion (song batch 66). Spread across five lanes: Indian and Pakistani
// rock (20 songs, 10 bands); modern prog and djent (20 songs, 8 new bands
// plus deeper cuts from Tool and Opeth); 70s acoustic folk rock (20 songs,
// 9 new bands plus deeper cuts from Simon & Garfunkel); 70s boogie and blues
// rock deeper cuts (20 songs, 10 bands); and South African rock (26 songs,
// 13 bands, including three extra bands). 40 bands are new to the library and
// 13 bands add deeper cuts. Every song was checked against the full library
// by artist and title before it was added. Song pages are normal library
// entries. Chords only. No lyrics or words. All songs use standard-tuning
// shapes so they work on an acoustic guitar. Every chart has 11 sections.

import { EXPANSION67_PATTERNS } from './song-expansion67-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION68_PATTERNS = EXPANSION67_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Indian and Pakistani rock
  ['rock-n-roll-renegade-indus-creed', "Rock 'n' Roll Renegade", 'Indus Creed', 'E major', 138, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['pretty-child-indus-creed', 'Pretty Child', 'Indus Creed', 'D major', 108, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['but-it-rained-parikrama', 'But It Rained', 'Parikrama', 'E minor', 88, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['am-i-dreaming-parikrama', 'Am I Dreaming', 'Parikrama', 'D minor', 132, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['maeri-euphoria', 'Maeri', 'Euphoria', 'D major', 84, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['dhoom-pichak-dhoom-euphoria', 'Dhoom Pichak Dhoom', 'Euphoria', 'G major', 112, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['bandeh-indian-ocean', 'Bandeh', 'Indian Ocean', 'E minor', 108, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['kandisa-indian-ocean', 'Kandisa', 'Indian Ocean', 'D minor', 96, 3, 'Dm1', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['sadho-re-agnee', 'Sadho Re', 'Agnee', 'E minor', 104, 3, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['shaam-tanha-agnee', 'Shaam Tanha', 'Agnee', 'G major', 88, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['voice-pentagram-india', 'Voice', 'Pentagram (India)', 'D minor', 132, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['electric-pentagram-india', 'Electric', 'Pentagram (India)', 'E minor', 122, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['heretic-supreme-kryptos', 'Heretic Supreme', 'Kryptos', 'E minor', 160, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['the-mask-of-anubis-kryptos', 'The Mask of Anubis', 'Kryptos', 'D minor', 152, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dil-dil-pakistan-vital-signs', 'Dil Dil Pakistan', 'Vital Signs', 'D major', 120, 2, 'D1', 'REP88', 'STD_MIX', 'D A G'],
  ['aitebar-vital-signs', 'Aitebar', 'Vital Signs', 'A minor', 116, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['sayonee-junoon', 'Sayonee', 'Junoon', 'E minor', 96, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['bulleya-junoon', 'Bulleya', 'Junoon', 'D minor', 104, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['duur-strings', 'Duur', 'Strings', 'G major', 96, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['dhaani-strings', 'Dhaani', 'Strings', 'D major', 90, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G'],

  // Modern prog and djent
  ['the-price-leprous', 'The Price', 'Leprous', 'E minor', 100, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['from-the-flame-leprous', 'From the Flame', 'Leprous', 'D minor', 126, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['marigold-caligulas-horse', 'Marigold', "Caligula's Horse", 'E minor', 100, 4, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['dream-the-dead-caligulas-horse', 'Dream the Dead', "Caligula's Horse", 'D major', 132, 4, 'D2', 'REP88', 'STD_MIX', 'D A G'],
  ['language-i-intuition-the-contortionist', 'Language I: Intuition', 'The Contortionist', 'E minor', 118, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['primordial-sound-the-contortionist', 'Primordial Sound', 'The Contortionist', 'D minor', 132, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['smartfriend-vola', 'Smartfriend', 'VOLA', 'D minor', 112, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['straight-lines-vola', 'Straight Lines', 'VOLA', 'E minor', 120, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['dark-water-agent-fresco', 'Dark Water', 'Agent Fresco', 'E minor', 132, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['see-hell-agent-fresco', 'See Hell', 'Agent Fresco', 'D minor', 140, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['feathergun-in-the-garden-of-the-sun-rishloo', 'Feathergun in the Garden of the Sun', 'Rishloo', 'E minor', 124, 4, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['just-a-ride-rishloo', 'Just a Ride', 'Rishloo', 'D minor', 136, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-space-on-the-wall-dead-letter-circus', 'The Space on the Wall', 'Dead Letter Circus', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['here-we-divide-dead-letter-circus', 'Here We Divide', 'Dead Letter Circus', 'D minor', 142, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['coming-for-you-twelve-foot-ninja', 'Coming for You', 'Twelve Foot Ninja', 'E minor', 116, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['one-hand-killing-twelve-foot-ninja', 'One Hand Killing', 'Twelve Foot Ninja', 'D minor', 128, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['swamp-song-tool', 'Swamp Song', 'Tool', 'E minor', 96, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['third-eye-tool', 'Third Eye', 'Tool', 'D minor', 124, 4, 'Dm2', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['bleak-opeth', 'Bleak', 'Opeth', 'E minor', 132, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['harlequin-forest-opeth', 'Harlequin Forest', 'Opeth', 'D minor', 118, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],

  // 70s acoustic folk rock
  ['a-horse-with-no-name-america', 'A Horse with No Name', 'America', 'E minor', 124, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em G D A'],
  ['ventura-highway-america', 'Ventura Highway', 'America', 'D major', 118, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G'],
  ['summer-breeze-seals-and-crofts', 'Summer Breeze', 'Seals and Crofts', 'D major', 88, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['diamond-girl-seals-and-crofts', 'Diamond Girl', 'Seals and Crofts', 'G major', 96, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['cats-in-the-cradle-harry-chapin', "Cat's in the Cradle", 'Harry Chapin', 'G major', 76, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['taxi-harry-chapin', 'Taxi', 'Harry Chapin', 'C major', 88, 2, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['longer-dan-fogelberg', 'Longer', 'Dan Fogelberg', 'G major', 92, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['part-of-the-plan-dan-fogelberg', 'Part of the Plan', 'Dan Fogelberg', 'D major', 104, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['california-dreamin-the-mamas-and-the-papas', "California Dreamin'", 'The Mamas & the Papas', 'E minor', 112, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['monday-monday-the-mamas-and-the-papas', 'Monday, Monday', 'The Mamas & the Papas', 'D major', 132, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['daydream-the-lovin-spoonful', 'Daydream', "The Lovin' Spoonful", 'C major', 112, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['summer-in-the-city-the-lovin-spoonful', 'Summer in the City', "The Lovin' Spoonful", 'G major', 116, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['crazy-love-poco', 'Crazy Love', 'Poco', 'A major', 76, 2, 'A1', 'REP80', 'STD_OPEN', 'A D E A'],
  ['rose-of-cimarron-poco', 'Rose of Cimarron', 'Poco', 'G major', 84, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['dannys-song-loggins-and-messina', "Danny's Song", 'Loggins & Messina', 'A major', 92, 2, 'A1', 'REP80', 'STD_OPEN', 'A D E A'],
  ['house-at-pooh-corner-loggins-and-messina', 'House at Pooh Corner', 'Loggins & Messina', 'G major', 84, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['city-of-new-orleans-arlo-guthrie', 'City of New Orleans', 'Arlo Guthrie', 'C major', 104, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['the-motorcycle-song-arlo-guthrie', 'The Motorcycle Song', 'Arlo Guthrie', 'G major', 120, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-only-living-boy-in-new-york-simon-and-garfunkel', 'The Only Living Boy in New York', 'Simon & Garfunkel', 'G major', 76, 3, 'G1', 'REP88', 'STD_MIX', 'G D Em C'],
  ['america-simon-and-garfunkel', 'America', 'Simon & Garfunkel', 'D major', 88, 3, 'D1', 'REP88', 'STD_MIX', 'D A G'],

  // 70s boogie and blues rock deeper cuts
  ['move-it-on-over-george-thorogood', 'Move It On Over', 'George Thorogood', 'E major', 150, 3, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['i-drink-alone-george-thorogood', 'I Drink Alone', 'George Thorogood', 'E major', 110, 3, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['look-at-little-sister-stevie-ray-vaughan', 'Look at Little Sister', 'Stevie Ray Vaughan', 'E major', 132, 3, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['crossfire-stevie-ray-vaughan', 'Crossfire', 'Stevie Ray Vaughan', 'E major', 112, 3, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['mean-town-blues-johnny-winter', 'Mean Town Blues', 'Johnny Winter', 'A minor', 116, 3, 'BluesAm', 'REP80', 'STD_MIX', 'Am Dm E'],
  ['good-morning-little-schoolgirl-johnny-winter', 'Good Morning Little Schoolgirl', 'Johnny Winter', 'E major', 120, 3, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['shadow-play-rory-gallagher', 'Shadow Play', 'Rory Gallagher', 'E major', 132, 3, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['tattood-lady-rory-gallagher', "Tattoo'd Lady", 'Rory Gallagher', 'G major', 120, 3, 'BluesG', 'REP80', 'STD_MIX', 'G C D G'],
  ['rollin-and-tumblin-canned-heat', "Rollin' and Tumblin'", 'Canned Heat', 'E major', 132, 2, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['time-was-canned-heat', 'Time Was', 'Canned Heat', 'D major', 84, 2, 'BluesD', 'REP80', 'STD_MIX', 'D G A D'],
  ['i-just-want-to-make-love-to-you-foghat', 'I Just Want to Make Love to You', 'Foghat', 'A major', 128, 3, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['drivin-wheel-foghat', "Drivin' Wheel", 'Foghat', 'G major', 136, 3, 'BluesG', 'REP80', 'STD_MIX', 'G C D G'],
  ['hot-n-nasty-humble-pie', "Hot 'n' Nasty", 'Humble Pie', 'A major', 130, 3, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['natural-born-bugie-humble-pie', 'Natural Born Bugie', 'Humble Pie', 'G major', 140, 3, 'BluesG', 'REP80', 'STD_MIX', 'G C D G'],
  ['choo-choo-mama-ten-years-after', 'Choo Choo Mama', 'Ten Years After', 'A major', 148, 3, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['i-woke-up-this-morning-ten-years-after', 'I Woke Up This Morning', 'Ten Years After', 'D major', 108, 3, 'BluesD', 'REP80', 'STD_MIX', 'D G A D'],
  ['blue-jean-blues-zz-top', 'Blue Jean Blues', 'ZZ Top', 'A minor', 64, 2, 'BluesAm', 'REP80', 'STD_MIX', 'Am Dm E'],
  ['heard-it-on-the-x-zz-top', 'Heard It on the X', 'ZZ Top', 'E major', 126, 3, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['call-me-the-breeze-lynyrd-skynyrd', 'Call Me the Breeze', 'Lynyrd Skynyrd', 'A major', 116, 2, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['the-ballad-of-curtis-loew-lynyrd-skynyrd', 'The Ballad of Curtis Loew', 'Lynyrd Skynyrd', 'G major', 84, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],

  // South African rock
  ['hello-prime-circle', 'Hello', 'Prime Circle', 'D major', 132, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['she-always-gets-what-she-wants-prime-circle', 'She Always Gets What She Wants', 'Prime Circle', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['come-with-me-now-kongos', 'Come with Me Now', 'Kongos', 'E minor', 126, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['im-only-joking-kongos', "I'm Only Joking", 'Kongos', 'D minor', 118, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['couch-potato-shortstraw', 'Couch Potato', 'Shortstraw', 'G major', 124, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['bikini-weather-shortstraw', 'Bikini Weather', 'Shortstraw', 'D major', 132, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['teenagers-desmond-and-the-tutus', 'Teenagers', 'Desmond and the Tutus', 'A major', 136, 2, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['pretoria-girls-desmond-and-the-tutus', 'Pretoria Girls', 'Desmond and the Tutus', 'G major', 128, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['lakeside-blk-jks', 'Lakeside', 'BLK JKS', 'E minor', 112, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['summertime-blk-jks', 'Summertime', 'BLK JKS', 'G major', 104, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['beautiful-the-parlotones', 'Beautiful', 'The Parlotones', 'D major', 96, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['life-design-the-parlotones', 'Life Design', 'The Parlotones', 'G major', 112, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['hemel-op-die-platteland-fokofpolisiekar', 'Hemel Op Die Platteland', 'Fokofpolisiekar', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['komma-fokofpolisiekar', 'Komma', 'Fokofpolisiekar', 'D minor', 146, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['blue-eyes-springbok-nude-girls', 'Blue Eyes', 'Springbok Nude Girls', 'G major', 112, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['genie-springbok-nude-girls', 'Genie', 'Springbok Nude Girls', 'A minor', 124, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['something-wrong-wonderboom', 'Something Wrong', 'Wonderboom', 'D major', 132, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['jafta-rebel-wonderboom', 'Jafta Rebel', 'Wonderboom', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['scatterlings-of-africa-johnny-clegg', 'Scatterlings of Africa', 'Johnny Clegg', 'G major', 128, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['asimbonanga-johnny-clegg', 'Asimbonanga', 'Johnny Clegg', 'D major', 104, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['lonely-lonely-the-narrow', 'Lonely-Lonely', 'The Narrow', 'E minor', 132, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['you-dont-get-to-quit-the-narrow', "You Don't Get to Quit", 'The Narrow', 'D minor', 144, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['tot-die-son-uitkom-van-coke-kartel', 'Tot Die Son Uitkom', 'Van Coke Kartel', 'D major', 138, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['dis-n-land-van-coke-kartel', "Dis 'N Land", 'Van Coke Kartel', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['homewrecker-the-dirty-skirts', 'Homewrecker', 'The Dirty Skirts', 'D major', 148, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['feeling-the-pressure-the-dirty-skirts', 'Feeling the Pressure', 'The Dirty Skirts', 'E minor', 156, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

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

export const EXPANSION68_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION68_PATTERNS[pattern];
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

export const EXPANSION68_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
