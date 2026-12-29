// Catalog definitions for the 100 songs added in the ninetieth library
// expansion (song batch 88). Spread across five lanes: Metalcore
// (20 songs, 10 bands); 1960s and 1970s folk rock (20 songs, 10 bands);
// yacht rock and soft rock (20 songs, 10 bands); bubblegum and sunshine pop
// rock (20 songs, 10 bands); and Irish rock (20 songs, 10 bands).
// All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Metalcore. Tight power-chord riffs, big choruses and hard-driving rhythms.
const MET_PATTERNS = {
  MET_EM: EXPANSION83_PATTERNS.JP_EM,
  MET_AM: EXPANSION83_PATTERNS.JP_AM,
  MET_G: EXPANSION83_PATTERNS.JP_G,
  MET_D: EXPANSION83_PATTERNS.NWV_D,
  MET_DM: EXPANSION83_PATTERNS.JP_ALT2,
  MET_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  MET_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  MET_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  MET_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// 1960s and 1970s folk rock. Open acoustic chords and warm, steady changes.
const FOLK_PATTERNS = {
  FOLK_EM: EXPANSION83_PATTERNS.JP_EM,
  FOLK_AM: EXPANSION83_PATTERNS.JP_AM,
  FOLK_G: EXPANSION83_PATTERNS.JP_G,
  FOLK_D: EXPANSION83_PATTERNS.NWV_D,
  FOLK_DM: EXPANSION83_PATTERNS.JP_ALT2
};

// Yacht rock and soft rock. Smooth open chords with clean major turns.
const YAC_PATTERNS = {
  YAC_EM: EXPANSION83_PATTERNS.JP_EM,
  YAC_AM: EXPANSION83_PATTERNS.JP_AM,
  YAC_G: EXPANSION83_PATTERNS.JP_G,
  YAC_D: EXPANSION83_PATTERNS.NWV_D,
  YAC_DM: EXPANSION83_PATTERNS.JP_ALT2
};

// Bubblegum and sunshine pop rock. Bright open chords and bouncy changes.
const BUB_PATTERNS = {
  BUB_EM: EXPANSION83_PATTERNS.JP_EM,
  BUB_AM: EXPANSION83_PATTERNS.JP_AM,
  BUB_G: EXPANSION83_PATTERNS.JP_G,
  BUB_D: EXPANSION83_PATTERNS.NWV_D,
  BUB_DM: EXPANSION83_PATTERNS.JP_ALT2
};

// Irish rock. Open pub-rock changes, ringing riffs and full power chords.
const IRE_PATTERNS = {
  IRE_EM: EXPANSION83_PATTERNS.JP_EM,
  IRE_AM: EXPANSION83_PATTERNS.JP_AM,
  IRE_G: EXPANSION83_PATTERNS.JP_G,
  IRE_D: EXPANSION83_PATTERNS.NWV_D,
  IRE_DM: EXPANSION83_PATTERNS.JP_ALT2,
  IRE_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  IRE_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  IRE_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  IRE_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION90_PATTERNS = {
  ...MET_PATTERNS,
  ...FOLK_PATTERNS,
  ...YAC_PATTERNS,
  ...BUB_PATTERNS,
  ...IRE_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Metalcore
  ['a-well-intentioned-virus-zao', 'A Well-Intentioned Virus', 'Zao', 'E minor', 156, 4, 'MET_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['the-weeping-glass-zao', 'The Weeping Glass', 'Zao', 'D minor', 148, 4, 'MET_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['misanthropy-pure-shai-hulud', 'Misanthropy Pure', 'Shai Hulud', 'D major', 168, 4, 'MET_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['reach-beyond-the-sun-shai-hulud', 'Reach Beyond the Sun', 'Shai Hulud', 'A minor', 160, 4, 'MET_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['firestorm-earth-crisis', 'Firestorm', 'Earth Crisis', 'E minor', 172, 4, 'MET_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['destroy-the-machines-earth-crisis', 'Destroy the Machines', 'Earth Crisis', 'D minor', 164, 4, 'MET_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['progression-through-unlearning-snapcase', 'Progression Through Unlearning', 'Snapcase', 'A minor', 152, 4, 'MET_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['incarnation-snapcase', 'Incarnation', 'Snapcase', 'D major', 146, 4, 'MET_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['the-bending-hopesfall', 'The Bending', 'Hopesfall', 'E minor', 138, 3, 'MET_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['dana-walker-hopesfall', 'Dana Walker', 'Hopesfall', 'D minor', 144, 4, 'MET_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-after-dinner-payback-from-autumn-to-ashes', 'The After Dinner Payback', 'From Autumn to Ashes', 'G major', 162, 4, 'MET_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['milligram-smile-from-autumn-to-ashes', 'Milligram Smile', 'From Autumn to Ashes', 'A minor', 154, 4, 'MET_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['a-threnody-for-modern-romance-it-dies-today', 'A Threnody for Modern Romance', 'It Dies Today', 'D minor', 150, 4, 'MET_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['my-promise-it-dies-today', 'My Promise', 'It Dies Today', 'E minor', 158, 4, 'MET_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['business-suits-and-combat-boots-the-agonist', 'Business Suits and Combat Boots', 'The Agonist', 'D minor', 166, 4, 'MET_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['thank-you-pain-the-agonist', 'Thank You, Pain', 'The Agonist', 'A minor', 158, 4, 'MET_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['the-dissentience-protest-the-hero', 'The Dissentience', 'Protest the Hero', 'E minor', 176, 4, 'MET_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['bloodmeat-protest-the-hero', 'Bloodmeat', 'Protest the Hero', 'D major', 184, 4, 'MET_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['man-on-fire-bury-tomorrow', 'Man on Fire', 'Bury Tomorrow', 'E minor', 160, 4, 'MET_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['black-flame-bury-tomorrow', 'Black Flame', 'Bury Tomorrow', 'D minor', 154, 4, 'MET_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],

  // 1960s and 1970s folk rock
  ['pink-moon-nick-drake', 'Pink Moon', 'Nick Drake', 'G major', 76, 1, 'FOLK_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['river-man-nick-drake', 'River Man', 'Nick Drake', 'D major', 72, 2, 'FOLK_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['some-things-just-stick-in-your-mind-vashti-bunyan', 'Some Things Just Stick in Your Mind', 'Vashti Bunyan', 'G major', 108, 2, 'FOLK_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['diamond-day-vashti-bunyan', 'Diamond Day', 'Vashti Bunyan', 'D major', 96, 1, 'FOLK_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['blackwaterside-bert-jansch', 'Blackwaterside', 'Bert Jansch', 'E minor', 84, 2, 'FOLK_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['needle-of-death-bert-jansch', 'Needle of Death', 'Bert Jansch', 'A minor', 80, 2, 'FOLK_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['brand-new-key-melanie', 'Brand New Key', 'Melanie', 'G major', 144, 2, 'FOLK_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['look-what-theyve-done-to-my-song-ma-melanie', "Look What They've Done to My Song, Ma", 'Melanie', 'D major', 118, 2, 'FOLK_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['hurdy-gurdy-man-donovan', 'Hurdy Gurdy Man', 'Donovan', 'E minor', 124, 3, 'FOLK_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['season-of-the-witch-donovan', 'Season of the Witch', 'Donovan', 'A minor', 112, 3, 'FOLK_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['diamonds-and-rust-joan-baez', 'Diamonds & Rust', 'Joan Baez', 'D major', 92, 2, 'FOLK_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['the-night-they-drove-old-dixie-down-joan-baez', 'The Night They Drove Old Dixie Down', 'Joan Baez', 'G major', 104, 2, 'FOLK_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['the-hedgehogs-song-the-incredible-string-band', "The Hedgehog's Song", 'The Incredible String Band', 'G major', 116, 2, 'FOLK_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['first-girl-i-loved-the-incredible-string-band', 'First Girl I Loved', 'The Incredible String Band', 'A minor', 88, 2, 'FOLK_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['song-to-the-siren-tim-buckley', 'Song to the Siren', 'Tim Buckley', 'E minor', 82, 2, 'FOLK_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['once-i-was-tim-buckley', 'Once I Was', 'Tim Buckley', 'D major', 96, 2, 'FOLK_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['handsome-johnny-richie-havens', 'Handsome Johnny', 'Richie Havens', 'G major', 102, 2, 'FOLK_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['going-back-to-my-roots-richie-havens', 'Going Back to My Roots', 'Richie Havens', 'D major', 118, 3, 'FOLK_D', 'REP88', 'STD_MIX', 'D A G'],
  ['the-lady-and-the-unicorn-john-renbourn', 'The Lady and the Unicorn', 'John Renbourn', 'G major', 92, 1, 'FOLK_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['down-by-the-river-john-renbourn', 'Down by the River', 'John Renbourn', 'E minor', 98, 2, 'FOLK_EM', 'REP80', 'STD_MIX', 'Em C G D'],

  // Yacht rock and soft rock
  ['how-long-ace', 'How Long', 'Ace', 'A minor', 120, 2, 'YAC_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['rock-and-roll-runaway-ace', 'Rock and Roll Runaway', 'Ace', 'G major', 128, 3, 'YAC_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['brandy-youre-a-fine-girl-looking-glass', "Brandy (You're a Fine Girl)", 'Looking Glass', 'G major', 108, 2, 'YAC_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['niagara-looking-glass', 'Niagara', 'Looking Glass', 'D major', 114, 2, 'YAC_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['still-the-one-orleans', 'Still the One', 'Orleans', 'D major', 124, 2, 'YAC_D', 'REP80', 'STD_MIX', 'D A G'],
  ['dance-with-me-orleans', 'Dance with Me', 'Orleans', 'G major', 112, 2, 'YAC_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['you-are-the-woman-firefall', 'You Are the Woman', 'Firefall', 'D major', 116, 2, 'YAC_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['just-remember-i-love-you-firefall', 'Just Remember I Love You', 'Firefall', 'G major', 104, 2, 'YAC_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['id-really-love-to-see-you-tonight-england-dan-and-john-ford-coley', "I'd Really Love to See You Tonight", 'England Dan & John Ford Coley', 'G major', 118, 2, 'YAC_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['nights-are-forever-without-you-england-dan-and-john-ford-coley', 'Nights Are Forever Without You', 'England Dan & John Ford Coley', 'D major', 102, 2, 'YAC_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['lost-in-love-air-supply', 'Lost in Love', 'Air Supply', 'G major', 100, 2, 'YAC_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['all-out-of-love-air-supply', 'All Out of Love', 'Air Supply', 'D major', 110, 2, 'YAC_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['lido-shuffle-boz-scaggs', 'Lido Shuffle', 'Boz Scaggs', 'E minor', 132, 3, 'YAC_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['lowdown-boz-scaggs', 'Lowdown', 'Boz Scaggs', 'D minor', 116, 3, 'YAC_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['lotta-love-nicolette-larson', 'Lotta Love', 'Nicolette Larson', 'A minor', 122, 2, 'YAC_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['give-a-little-nicolette-larson', 'Give a Little', 'Nicolette Larson', 'G major', 114, 2, 'YAC_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['save-it-for-a-rainy-day-stephen-bishop', 'Save It for a Rainy Day', 'Stephen Bishop', 'D major', 110, 2, 'YAC_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['it-might-be-you-stephen-bishop', 'It Might Be You', 'Stephen Bishop', 'G major', 96, 2, 'YAC_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['thank-you-for-being-a-friend-andrew-gold', 'Thank You for Being a Friend', 'Andrew Gold', 'G major', 104, 2, 'YAC_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['never-let-her-slip-away-andrew-gold', 'Never Let Her Slip Away', 'Andrew Gold', 'D major', 114, 2, 'YAC_D', 'REP80', 'STD_OPEN', 'D A G'],

  // Bubblegum and sunshine pop rock
  ['sugar-sugar-the-archies', 'Sugar, Sugar', 'The Archies', 'G major', 124, 2, 'BUB_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['jingle-jangle-the-archies', 'Jingle Jangle', 'The Archies', 'D major', 132, 2, 'BUB_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['the-rain-the-park-and-other-things-the-cowsills', 'The Rain, the Park & Other Things', 'The Cowsills', 'G major', 112, 2, 'BUB_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['indian-lake-the-cowsills', 'Indian Lake', 'The Cowsills', 'D major', 126, 2, 'BUB_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['green-tambourine-the-lemon-pipers', 'Green Tambourine', 'The Lemon Pipers', 'E minor', 120, 2, 'BUB_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['rice-is-nice-the-lemon-pipers', 'Rice Is Nice', 'The Lemon Pipers', 'G major', 128, 2, 'BUB_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['simon-says-the-1910-fruitgum-company', 'Simon Says', 'The 1910 Fruitgum Company', 'G major', 126, 2, 'BUB_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['1-2-3-red-light-the-1910-fruitgum-company', '1, 2, 3 Red Light', 'The 1910 Fruitgum Company', 'D major', 130, 2, 'BUB_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['yummy-yummy-yummy-ohio-express', 'Yummy Yummy Yummy', 'Ohio Express', 'G major', 128, 2, 'BUB_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['chewy-chewy-ohio-express', 'Chewy Chewy', 'Ohio Express', 'D major', 132, 2, 'BUB_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['little-bit-o-soul-the-music-explosion', "Little Bit o' Soul", 'The Music Explosion', 'G major', 136, 3, 'BUB_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['sunshine-games-the-music-explosion', 'Sunshine Games', 'The Music Explosion', 'D major', 128, 2, 'BUB_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['dizzy-tommy-roe', 'Dizzy', 'Tommy Roe', 'G major', 118, 2, 'BUB_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['sweet-pea-tommy-roe', 'Sweet Pea', 'Tommy Roe', 'D major', 122, 2, 'BUB_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['julie-do-ya-love-me-bobby-sherman', 'Julie, Do Ya Love Me', 'Bobby Sherman', 'G major', 116, 2, 'BUB_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['little-woman-bobby-sherman', 'Little Woman', 'Bobby Sherman', 'D major', 120, 2, 'BUB_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['i-think-i-love-you-the-partridge-family', 'I Think I Love You', 'The Partridge Family', 'G major', 124, 2, 'BUB_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['i-woke-up-in-love-this-morning-the-partridge-family', 'I Woke Up in Love This Morning', 'The Partridge Family', 'D major', 128, 2, 'BUB_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['happy-together-the-turtles', 'Happy Together', 'The Turtles', 'E minor', 120, 2, 'BUB_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['elenore-the-turtles', 'Elenore', 'The Turtles', 'G major', 122, 2, 'BUB_G', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Irish rock
  ['i-dont-like-mondays-the-boomtown-rats', "I Don't Like Mondays", 'The Boomtown Rats', 'D major', 132, 3, 'IRE_D', 'REP88', 'STD_MIX', 'D A G'],
  ['rat-trap-the-boomtown-rats', 'Rat Trap', 'The Boomtown Rats', 'E minor', 148, 3, 'IRE_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['dearg-doom-horslips', 'Dearg Doom', 'Horslips', 'E minor', 140, 4, 'IRE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['trouble-with-a-capital-t-horslips', 'Trouble (With a Capital T)', 'Horslips', 'D major', 152, 4, 'IRE_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['the-whole-of-the-moon-the-waterboys', 'The Whole of the Moon', 'The Waterboys', 'G major', 140, 3, 'IRE_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['fishermans-blues-the-waterboys', "Fisherman's Blues", 'The Waterboys', 'D major', 128, 3, 'IRE_D', 'REP88', 'STD_MIX', 'D A G'],
  ['this-is-not-a-song-aslan', 'This Is Not a Song', 'Aslan', 'G major', 132, 3, 'IRE_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['crazy-world-aslan', 'Crazy World', 'Aslan', 'E minor', 126, 3, 'IRE_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['parachute-something-happens', 'Parachute', 'Something Happens', 'D major', 138, 3, 'IRE_D', 'REP88', 'STD_MIX', 'D A G'],
  ['hello-hello-hello-hello-hello-something-happens', 'Hello, Hello, Hello, Hello, Hello', 'Something Happens', 'E minor', 146, 4, 'IRE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['after-all-the-frank-and-walters', 'After All', 'The Frank and Walters', 'G major', 134, 3, 'IRE_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['fashion-crisis-hits-new-york-the-frank-and-walters', 'Fashion Crisis Hits New York', 'The Frank and Walters', 'D major', 142, 4, 'IRE_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['something-for-the-weekend-the-divine-comedy', 'Something for the Weekend', 'The Divine Comedy', 'E minor', 124, 3, 'IRE_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['national-express-the-divine-comedy', 'National Express', 'The Divine Comedy', 'G major', 118, 3, 'IRE_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['all-works-out-the-riptide-movement', 'All Works Out', 'The Riptide Movement', 'D major', 136, 3, 'IRE_D', 'REP88', 'STD_MIX', 'D A G'],
  ['elephant-in-the-room-the-riptide-movement', 'Elephant in the Room', 'The Riptide Movement', 'E minor', 144, 4, 'IRE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['bear-claws-the-academic', 'Bear Claws', 'The Academic', 'D major', 146, 3, 'IRE_D', 'REP88', 'STD_MIX', 'D A G'],
  ['different-the-academic', 'Different', 'The Academic', 'G major', 138, 3, 'IRE_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['under-the-sky-the-answer', 'Under the Sky', 'The Answer', 'E minor', 150, 4, 'IRE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['come-follow-me-the-answer', 'Come Follow Me', 'The Answer', 'D major', 156, 4, 'IRE_POWER_D', 'REP88', 'STD_POWER', 'D A G'],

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

export const EXPANSION90_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION90_PATTERNS[pattern];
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

export const EXPANSION90_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
