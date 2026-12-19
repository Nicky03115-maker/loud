// Catalog definitions for the 100 songs added in the eighty-fourth library
// expansion (song batch 82). Spread across five lanes: swamp rock and Cajun
// rock (20 songs, 10 bands); pub rock and bar band rock (20 songs, 10 bands);
// math rock (20 songs, 10 bands); symphonic metal and power metal (20 songs,
// 10 bands); and Thai and Southeast Asian rock (20 songs, 10 bands).
// All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Swamp rock and Cajun rock. Loose open strums, swamp grooves and zydeco power chords.
const SWP_PATTERNS = {
  SWP_EM: EXPANSION83_PATTERNS.JP_EM,
  SWP_AM: EXPANSION83_PATTERNS.JP_AM,
  SWP_G: EXPANSION83_PATTERNS.JP_G,
  SWP_D: EXPANSION83_PATTERNS.NWV_D,
  SWP_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SWP_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SWP_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  SWP_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SWP_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Pub rock and bar band rock. Straight rock strums and bar-band power chords.
const PUB_PATTERNS = {
  PUB_EM: EXPANSION83_PATTERNS.JP_EM,
  PUB_AM: EXPANSION83_PATTERNS.JP_AM,
  PUB_G: EXPANSION83_PATTERNS.JP_G,
  PUB_D: EXPANSION83_PATTERNS.NWV_D,
  PUB_DM: EXPANSION83_PATTERNS.JP_ALT2,
  PUB_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  PUB_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  PUB_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  PUB_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Math rock. Clean open chords and tight power-chord riffs.
const MTH_PATTERNS = {
  MTH_EM: EXPANSION83_PATTERNS.JP_EM,
  MTH_AM: EXPANSION83_PATTERNS.JP_AM,
  MTH_G: EXPANSION83_PATTERNS.JP_G,
  MTH_D: EXPANSION83_PATTERNS.NWV_D,
  MTH_DM: EXPANSION83_PATTERNS.JP_ALT2,
  MTH_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  MTH_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  MTH_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  MTH_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Symphonic metal and power metal. Fast power-chord riffs and open chord runs.
const SYM_PATTERNS = {
  SYM_EM: EXPANSION83_PATTERNS.JP_EM,
  SYM_AM: EXPANSION83_PATTERNS.JP_AM,
  SYM_G: EXPANSION83_PATTERNS.JP_G,
  SYM_D: EXPANSION83_PATTERNS.NWV_D,
  SYM_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SYM_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SYM_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  SYM_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SYM_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Thai and Southeast Asian rock. Open rock strums and heavy power chords.
const SEA_PATTERNS = {
  SEA_EM: EXPANSION83_PATTERNS.JP_EM,
  SEA_AM: EXPANSION83_PATTERNS.JP_AM,
  SEA_G: EXPANSION83_PATTERNS.JP_G,
  SEA_D: EXPANSION83_PATTERNS.NWV_D,
  SEA_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SEA_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SEA_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  SEA_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SEA_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION84_PATTERNS = {
  ...SWP_PATTERNS,
  ...PUB_PATTERNS,
  ...MTH_PATTERNS,
  ...SYM_PATTERNS,
  ...SEA_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Swamp rock and Cajun rock
  ['oye-isabel-the-iguanas', 'Oye, Isabel', 'The Iguanas', 'G major', 118, 3, 'SWP_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['para-donde-vas-the-iguanas', 'Para Donde Vas', 'The Iguanas', 'A minor', 112, 3, 'SWP_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['king-zydeco-steve-riley-and-the-mamou-playboys', 'King Zydeco', 'Steve Riley & the Mamou Playboys', 'D major', 132, 3, 'SWP_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['la-toussaint-steve-riley-and-the-mamou-playboys', 'La Toussaint', 'Steve Riley & the Mamou Playboys', 'G major', 108, 2, 'SWP_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['la-ti-da-marcia-ball', 'La Ti Da', 'Marcia Ball', 'D major', 124, 3, 'SWP_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['thats-enough-of-that-stuff-marcia-ball', "That's Enough of That Stuff", 'Marcia Ball', 'A minor', 128, 4, 'SWP_POWER_AM', 'REP80', 'STD_POWER', 'Am F C G'],
  ['i-aint-no-playboy-c-j-chenier-and-the-red-hot-louisiana-band', "I Ain't No Playboy", 'C.J. Chenier & the Red Hot Louisiana Band', 'E minor', 136, 4, 'SWP_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['road-dog-c-j-chenier-and-the-red-hot-louisiana-band', 'Road Dog', 'C.J. Chenier & the Red Hot Louisiana Band', 'A minor', 126, 3, 'SWP_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['take-my-hand-wayne-toups', 'Take My Hand', 'Wayne Toups', 'D major', 116, 3, 'SWP_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['i-saw-johnnie-dance-wayne-toups', 'I Saw Johnnie Dance', 'Wayne Toups', 'G major', 138, 3, 'SWP_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['need-somebody-the-subdudes', 'Need Somebody', 'The Subdudes', 'E minor', 104, 3, 'SWP_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['any-cure-the-subdudes', 'Any Cure', 'The Subdudes', 'D major', 110, 3, 'SWP_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['cane-sugar-honey-island-swamp-band', 'Cane Sugar', 'Honey Island Swamp Band', 'A minor', 114, 4, 'SWP_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['prodigal-son-honey-island-swamp-band', 'Prodigal Son', 'Honey Island Swamp Band', 'E minor', 122, 4, 'SWP_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['the-real-deal-the-deslondes', 'The Real Deal', 'The Deslondes', 'G major', 106, 2, 'SWP_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['fought-the-blues-and-won-the-deslondes', 'Fought the Blues and Won', 'The Deslondes', 'D minor', 100, 3, 'SWP_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['new-orleans-ladies-leroux', 'New Orleans Ladies', 'LeRoux', 'G major', 92, 2, 'SWP_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['nobody-said-it-was-easy-leroux', 'Nobody Said It Was Easy', 'LeRoux', 'A minor', 96, 3, 'SWP_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['cheer-potliquor', 'Cheer', 'Potliquor', 'D major', 120, 3, 'SWP_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['levee-blues-potliquor', 'Levee Blues', 'Potliquor', 'E minor', 108, 4, 'SWP_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],

  // Pub rock and bar band rock
  ['country-girl-brinsley-schwarz', 'Country Girl', 'Brinsley Schwarz', 'G major', 122, 3, 'PUB_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['surrender-to-the-rhythm-brinsley-schwarz', 'Surrender to the Rhythm', 'Brinsley Schwarz', 'D major', 128, 3, 'PUB_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['hey-lord-dont-ask-me-questions-graham-parker-and-the-rumour', "Hey Lord, Don't Ask Me Questions", 'Graham Parker & the Rumour', 'A minor', 138, 4, 'PUB_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['local-girls-graham-parker-and-the-rumour', 'Local Girls', 'Graham Parker & the Rumour', 'E minor', 146, 4, 'PUB_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['we-get-along-chilli-willi-and-the-red-hot-peppers', 'We Get Along', 'Chilli Willi and the Red Hot Peppers', 'G major', 132, 3, 'PUB_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['breathe-a-little-chilli-willi-and-the-red-hot-peppers', 'Breathe a Little', 'Chilli Willi and the Red Hot Peppers', 'D major', 118, 3, 'PUB_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['little-does-she-know-the-kursaal-flyers', 'Little Does She Know', 'The Kursaal Flyers', 'D major', 136, 3, 'PUB_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['radio-romance-the-kursaal-flyers', 'Radio Romance', 'The Kursaal Flyers', 'G major', 130, 3, 'PUB_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['keys-to-your-heart-the-101ers', 'Keys to Your Heart', 'The 101ers', 'E minor', 142, 4, 'PUB_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['letsagetabitarockin-the-101ers', "Letsagetabitarockin'", 'The 101ers', 'A minor', 152, 4, 'PUB_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['i-dont-want-to-go-home-southside-johnny-and-the-asbury-jukes', "I Don't Want to Go Home", 'Southside Johnny & the Asbury Jukes', 'D major', 134, 3, 'PUB_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['the-fever-southside-johnny-and-the-asbury-jukes', 'The Fever', 'Southside Johnny & the Asbury Jukes', 'E minor', 126, 3, 'PUB_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['must-of-got-lost-the-j-geils-band', 'Must of Got Lost', 'The J. Geils Band', 'A minor', 140, 4, 'PUB_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['freeze-frame-the-j-geils-band', 'Freeze-Frame', 'The J. Geils Band', 'E minor', 148, 4, 'PUB_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['ridin-in-my-car-nrbq', "Ridin' in My Car", 'NRBQ', 'G major', 124, 3, 'PUB_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['me-and-the-boys-nrbq', 'Me and the Boys', 'NRBQ', 'D major', 132, 3, 'PUB_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['spanish-stroll-mink-deville', 'Spanish Stroll', 'Mink DeVille', 'E minor', 114, 3, 'PUB_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['mixed-up-shook-up-girl-mink-deville', 'Mixed Up, Shook Up Girl', 'Mink DeVille', 'D minor', 108, 3, 'PUB_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['dont-run-wild-the-del-fuegos', "Don't Run Wild", 'The Del Fuegos', 'A minor', 142, 4, 'PUB_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['i-still-want-you-the-del-fuegos', 'I Still Want You', 'The Del Fuegos', 'E minor', 136, 4, 'PUB_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],

  // Math rock
  ['slice-where-you-live-like-pie-don-caballero', 'Slice Where You Live Like Pie', 'Don Caballero', 'D minor', 148, 4, 'MTH_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-peter-criss-jazz-don-caballero', 'The Peter Criss Jazz', 'Don Caballero', 'E minor', 156, 4, 'MTH_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['been-a-long-time-cousin-hella', 'Been A Long Time Cousin', 'Hella', 'A minor', 168, 4, 'MTH_POWER_AM', 'REP80', 'STD_POWER', 'Am F C G'],
  ['republic-of-rough-and-ready-hella', 'Republic of Rough and Ready', 'Hella', 'D major', 176, 4, 'MTH_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['thermal-treasure-polvo', 'Thermal Treasure', 'Polvo', 'D minor', 116, 4, 'MTH_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['fast-canoe-polvo', 'Fast Canoe', 'Polvo', 'E minor', 124, 4, 'MTH_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['break-up-your-band-chavez', 'Break Up Your Band', 'Chavez', 'A minor', 138, 4, 'MTH_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['top-pocket-man-chavez', 'Top Pocket Man', 'Chavez', 'G major', 144, 4, 'MTH_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['everyone-is-my-friend-owls', 'Everyone Is My Friend', 'Owls', 'D major', 152, 4, 'MTH_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['anyone-can-have-a-good-time-owls', 'Anyone Can Have a Good Time', 'Owls', 'E minor', 146, 4, 'MTH_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['i-capture-castles-and-so-i-watch-you-from-afar', 'I Capture Castles', 'And So I Watch You from Afar', 'D minor', 132, 4, 'MTH_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['beautifuluniversemasterchampion-and-so-i-watch-you-from-afar', 'BEAUTIFULUNIVERSEMASTERCHAMPION', 'And So I Watch You from Afar', 'E minor', 160, 4, 'MTH_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['international-dreambeat-adebisi-shank', 'International Dreambeat', 'Adebisi Shank', 'A minor', 164, 4, 'MTH_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['genki-shank-adebisi-shank', 'Genki Shank', 'Adebisi Shank', 'D major', 172, 4, 'MTH_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['i-walk-lite', 'I Walk', 'LITE', 'G major', 128, 4, 'MTH_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['spiral-gate-lite', 'Spiral Gate', 'LITE', 'E minor', 136, 4, 'MTH_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['finger-elephant-gym', 'Finger', 'Elephant Gym', 'D minor', 118, 4, 'MTH_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['ocean-in-the-night-elephant-gym', 'Ocean in the Night', 'Elephant Gym', 'A minor', 104, 3, 'MTH_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['smile-standards', 'Smile', 'standards', 'D major', 140, 4, 'MTH_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['cloudberry-standards', 'Cloudberry', 'standards', 'G major', 150, 4, 'MTH_G', 'REP88', 'STD_OPEN', 'G D Em C'],

  // Symphonic metal and power metal
  ['succumb-seven-spires', 'Succumb', 'Seven Spires', 'D minor', 156, 4, 'SYM_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['lightbringer-seven-spires', 'Lightbringer', 'Seven Spires', 'E minor', 168, 4, 'SYM_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['melancholy-angel-visions-of-atlantis', 'Melancholy Angel', 'Visions of Atlantis', 'A minor', 148, 4, 'SYM_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['master-the-hurricane-visions-of-atlantis', 'Master the Hurricane', 'Visions of Atlantis', 'D minor', 160, 4, 'SYM_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['marching-on-versailles-ad-infinitum', 'Marching on Versailles', 'Ad Infinitum', 'E minor', 164, 4, 'SYM_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['live-before-you-die-ad-infinitum', 'Live Before You Die', 'Ad Infinitum', 'D major', 152, 4, 'SYM_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['not-your-monster-the-dark-element', 'Not Your Monster', 'The Dark Element', 'A minor', 138, 4, 'SYM_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['songs-the-night-sings-the-dark-element', 'Songs the Night Sings', 'The Dark Element', 'D minor', 128, 3, 'SYM_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['metal-is-for-everyone-freedom-call', 'Metal Is for Everyone', 'Freedom Call', 'D major', 176, 4, 'SYM_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['hammer-of-the-gods-freedom-call', 'Hammer of the Gods', 'Freedom Call', 'E minor', 184, 4, 'SYM_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['through-my-veins-ancient-bards', 'Through My Veins', 'Ancient Bards', 'A minor', 158, 4, 'SYM_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['across-this-life-ancient-bards', 'Across This Life', 'Ancient Bards', 'D minor', 166, 4, 'SYM_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['lords-of-the-hunt-dragony', 'Lords of the Hunt', 'Dragony', 'E minor', 170, 4, 'SYM_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['call-of-the-wild-dragony', 'Call of the Wild', 'Dragony', 'G major', 178, 4, 'SYM_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['the-last-hope-in-a-world-of-hopes-temperance', 'The Last Hope in a World of Hopes', 'Temperance', 'D minor', 144, 4, 'SYM_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['of-jupiter-and-moons-temperance', 'Of Jupiter and Moons', 'Temperance', 'A minor', 150, 4, 'SYM_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['above-the-sky-majestica', 'Above the Sky', 'Majestica', 'D major', 182, 4, 'SYM_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['rising-tide-majestica', 'Rising Tide', 'Majestica', 'E minor', 172, 4, 'SYM_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['rebellion-the-clans-are-marching-grave-digger', 'Rebellion (The Clans Are Marching)', 'Grave Digger', 'A minor', 188, 4, 'SYM_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['scotland-united-grave-digger', 'Scotland United', 'Grave Digger', 'E minor', 180, 4, 'SYM_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],

  // Thai and Southeast Asian rock
  ['made-in-thailand-carabao', 'Made in Thailand', 'Carabao', 'E minor', 132, 4, 'SEA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['bua-loy-carabao', 'Bua Loy', 'Carabao', 'G major', 96, 2, 'SEA_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['thang-phan-big-ass', 'Thang Phan', 'Big Ass', 'D major', 118, 3, 'SEA_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['len-khong-soong-big-ass', 'Len Khong Soong', 'Big Ass', 'A minor', 144, 4, 'SEA_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['phan-yesterday-slot-machine', 'Phan (Yesterday)', 'Slot Machine', 'E minor', 152, 4, 'SEA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['kham-sutthai-song-for-u-slot-machine', 'Kham Sutthai (Song for U)', 'Slot Machine', 'D minor', 146, 4, 'SEA_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['terlalu-manis-slank', 'Terlalu Manis', 'Slank', 'G major', 124, 3, 'SEA_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['kamu-harus-pulang-slank', 'Kamu Harus Pulang', 'Slank', 'A minor', 136, 4, 'SEA_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['rumah-kita-god-bless', 'Rumah Kita', 'God Bless', 'E minor', 130, 4, 'SEA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['kehidupan-god-bless', 'Kehidupan', 'God Bless', 'D minor', 140, 4, 'SEA_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['taman-rashidah-utama-wings', 'Taman Rashidah Utama', 'Wings', 'A minor', 122, 3, 'SEA_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['sejati-wings', 'Sejati', 'Wings', 'D major', 110, 3, 'SEA_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['214-rivermaya', '214', 'Rivermaya', 'G major', 108, 3, 'SEA_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['himala-rivermaya', 'Himala', 'Rivermaya', 'E minor', 126, 3, 'SEA_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['first-of-summer-urbandub', 'First of Summer', 'Urbandub', 'D minor', 150, 4, 'SEA_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-fight-is-over-urbandub', 'The Fight Is Over', 'Urbandub', 'E minor', 142, 4, 'SEA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['duong-den-ngay-vinh-quang-buc-tuong', 'Đường đến ngày vinh quang', 'Bức Tường', 'A minor', 156, 4, 'SEA_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['bong-hong-thuy-tinh-buc-tuong', 'Bông hồng thủy tinh', 'Bức Tường', 'D minor', 138, 4, 'SEA_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['here-comes-the-rain-the-cambodian-space-project', 'Here Comes the Rain', 'The Cambodian Space Project', 'E minor', 128, 3, 'SEA_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['black-to-gold-the-cambodian-space-project', 'Black to Gold', 'The Cambodian Space Project', 'G major', 134, 4, 'SEA_G', 'REP88', 'STD_OPEN', 'G D Em C'],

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

export const EXPANSION84_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION84_PATTERNS[pattern];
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

export const EXPANSION84_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
