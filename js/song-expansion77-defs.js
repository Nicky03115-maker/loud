// Catalog definitions for the 100 songs added in the seventy-seventh library
// expansion (song batch 75). Spread across five lanes: South African rock and
// metal (20 songs, 10 bands); Indian rock and metal (20 songs, 10 bands);
// Korean rock and metal (20 songs, 10 bands); Greek and Balkan rock and metal
// (20 songs, 10 bands); and 1990s ska punk and skate rock (20 songs, 10 bands).
// All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION76_PATTERNS } from './song-expansion76-defs.js';

// South African rock and metal. Bright open rock, alternative strums and heavy power chords.
const ZAF_PATTERNS = {
  ZAF_EM: EXPANSION76_PATTERNS.JP_EM,
  ZAF_AM: EXPANSION76_PATTERNS.JP_AM,
  ZAF_G: EXPANSION76_PATTERNS.JP_G,
  ZAF_D: EXPANSION76_PATTERNS.NWV_D,
  ZAF_POWER_EM: EXPANSION76_PATTERNS.JP_POWER_EM,
  ZAF_POWER_DM: EXPANSION76_PATTERNS.JP_POWER_D,
  ZAF_POWER_D: EXPANSION76_PATTERNS.JP_POWER_D
};

// Indian rock and metal. Melodic open chords, folk rock strums and fast power chords.
const IND_PATTERNS = {
  IND_EM: EXPANSION76_PATTERNS.JP_EM,
  IND_AM: EXPANSION76_PATTERNS.JP_AM,
  IND_G: EXPANSION76_PATTERNS.JP_G,
  IND_D: EXPANSION76_PATTERNS.NWV_D,
  IND_DM: EXPANSION76_PATTERNS.JP_ALT2,
  IND_POWER_EM: EXPANSION76_PATTERNS.JP_POWER_EM,
  IND_POWER_DM: EXPANSION76_PATTERNS.JP_POWER_D,
  IND_POWER_D: EXPANSION76_PATTERNS.JP_POWER_D
};

// Korean rock and metal. Open indie rock, punk speed and heavy power chords.
const KOR_PATTERNS = {
  KOR_EM: EXPANSION76_PATTERNS.JP_EM,
  KOR_AM: EXPANSION76_PATTERNS.JP_AM,
  KOR_G: EXPANSION76_PATTERNS.JP_G,
  KOR_D: EXPANSION76_PATTERNS.NWV_D,
  KOR_POWER_EM: EXPANSION76_PATTERNS.JP_POWER_EM,
  KOR_POWER_DM: EXPANSION76_PATTERNS.JP_POWER_D,
  KOR_POWER_D: EXPANSION76_PATTERNS.JP_POWER_D
};

// Greek and Balkan rock and metal. Stoner rock, folk rock, garage rock and punk.
const GRB_PATTERNS = {
  GRB_EM: EXPANSION76_PATTERNS.JP_EM,
  GRB_AM: EXPANSION76_PATTERNS.JP_AM,
  GRB_G: EXPANSION76_PATTERNS.JP_G,
  GRB_D: EXPANSION76_PATTERNS.NWV_D,
  GRB_DM: EXPANSION76_PATTERNS.JP_ALT2,
  GRB_POWER_EM: EXPANSION76_PATTERNS.JP_POWER_EM,
  GRB_POWER_D: EXPANSION76_PATTERNS.JP_POWER_D
};

// 1990s ska punk and skate rock. Upstroke ska strums, skate punk speed and heavy riffs.
const SKA_PATTERNS = {
  SKA_EM: EXPANSION76_PATTERNS.JP_EM,
  SKA_AM: EXPANSION76_PATTERNS.JP_AM,
  SKA_G: EXPANSION76_PATTERNS.JP_G,
  SKA_D: EXPANSION76_PATTERNS.NWV_D,
  SKA_DM: EXPANSION76_PATTERNS.JP_ALT2,
  SKA_POWER_EM: EXPANSION76_PATTERNS.JP_POWER_EM,
  SKA_POWER_DM: EXPANSION76_PATTERNS.JP_POWER_D,
  SKA_POWER_AM: EXPANSION76_PATTERNS.JP_POWER_AM,
  SKA_POWER_D: EXPANSION76_PATTERNS.JP_POWER_D
};

export const EXPANSION77_PATTERNS = {
  ...EXPANSION76_PATTERNS,
  ...ZAF_PATTERNS,
  ...IND_PATTERNS,
  ...KOR_PATTERNS,
  ...GRB_PATTERNS,
  ...SKA_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // South African rock and metal
  ['safe-as-houses-aking', 'Safe as Houses', 'aKing', 'G major', 132, 3, 'ZAF_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['once-i-arrive-aking', 'Once I Arrive', 'aKing', 'D major', 138, 3, 'ZAF_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['hello-sweet-world-gangs-of-ballet', 'Hello Sweet World', 'Gangs of Ballet', 'G major', 126, 3, 'ZAF_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['dont-let-me-go-gangs-of-ballet', "Don't Let Me Go", 'Gangs of Ballet', 'D major', 122, 2, 'ZAF_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['id-like-freshlyground', "I'd Like", 'Freshlyground', 'E minor', 100, 2, 'ZAF_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['doo-be-doo-freshlyground', 'Doo Be Doo', 'Freshlyground', 'G major', 112, 3, 'ZAF_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['take-yours-ill-take-mine-matthew-mole', "Take Yours, I'll Take Mine", 'Matthew Mole', 'G major', 120, 2, 'ZAF_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['running-after-you-matthew-mole', 'Running After You', 'Matthew Mole', 'D major', 128, 3, 'ZAF_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['klein-tambotieboom-die-heuwels-fantasties', 'Klein Tambotieboom', 'Die Heuwels Fantasties', 'A minor', 124, 2, 'ZAF_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['pille-vir-kersfees-die-heuwels-fantasties', 'Pille Vir Kersfees', 'Die Heuwels Fantasties', 'E minor', 136, 3, 'ZAF_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['dont-wake-the-scarecrow-the-black-cat-bones', "Don't Wake the Scarecrow", 'The Black Cat Bones', 'E minor', 146, 4, 'ZAF_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['the-worlds-in-the-halos-the-black-cat-bones', "The World's in the Halos", 'The Black Cat Bones', 'D major', 138, 3, 'ZAF_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['time-4-love-hog-hoggidy-hog', 'Time 4 Love', 'Hog Hoggidy Hog', 'G major', 162, 3, 'ZAF_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['just-a-lie-hog-hoggidy-hog', 'Just a Lie', 'Hog Hoggidy Hog', 'D major', 168, 3, 'ZAF_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['little-bird-fuzigish', 'Little Bird', 'Fuzigish', 'E minor', 154, 3, 'ZAF_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['scratching-fuzigish', 'Scratching', 'Fuzigish', 'G major', 158, 3, 'ZAF_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['mob-justice-vulvodynia', 'Mob Justice', 'Vulvodynia', 'E minor', 172, 4, 'ZAF_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['a-cosmic-betrayal-vulvodynia', 'A Cosmic Betrayal', 'Vulvodynia', 'D minor', 176, 4, 'ZAF_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['down-south-jeremy-loops', 'Down South', 'Jeremy Loops', 'G major', 116, 2, 'ZAF_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['mortal-man-jeremy-loops', 'Mortal Man', 'Jeremy Loops', 'D major', 110, 2, 'ZAF_D', 'REP80', 'STD_OPEN', 'D A G'],

  // Indian rock and metal
  ['maktub-motherjane', 'Maktub', 'Motherjane', 'E minor', 100, 3, 'IND_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['mindstreet-motherjane', 'Mindstreet', 'Motherjane', 'D minor', 108, 3, 'IND_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['nada-nada-avial', 'Nada Nada', 'Avial', 'E minor', 138, 3, 'IND_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['chekele-avial', 'Chekele', 'Avial', 'D major', 132, 3, 'IND_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['fish-rock-thaikkudam-bridge', 'Fish Rock', 'Thaikkudam Bridge', 'A minor', 148, 4, 'IND_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['navarasam-thaikkudam-bridge', 'Navarasam', 'Thaikkudam Bridge', 'E minor', 138, 4, 'IND_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['aaoge-tum-kabhi-the-local-train', 'Aaoge Tum Kabhi', 'The Local Train', 'G major', 92, 2, 'IND_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['choo-lo-the-local-train', 'Choo Lo', 'The Local Train', 'D major', 96, 2, 'IND_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['mysore-se-aayi-the-raghu-dixit-project', 'Mysore Se Aayi', 'The Raghu Dixit Project', 'G major', 116, 3, 'IND_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['hey-bhagwan-the-raghu-dixit-project', 'Hey Bhagwan', 'The Raghu Dixit Project', 'E minor', 124, 3, 'IND_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['marz-the-yellow-diary', 'Marz', 'The Yellow Diary', 'A minor', 110, 2, 'IND_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['roz-roz-the-yellow-diary', 'Roz Roz', 'The Yellow Diary', 'D minor', 106, 3, 'IND_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['joy-of-little-things-when-chai-met-toast', 'Joy of Little Things', 'When Chai Met Toast', 'G major', 118, 2, 'IND_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['kahaani-when-chai-met-toast', 'Kahaani', 'When Chai Met Toast', 'D major', 112, 2, 'IND_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['im-on-holiday-the-f16s', "I'm on Holiday", 'The F16s', 'E minor', 140, 3, 'IND_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['trouble-in-paradise-the-f16s', 'Trouble in Paradise', 'The F16s', 'G major', 146, 3, 'IND_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['ungentle-bhayanak-maut', 'Ungentle', 'Bhayanak Maut', 'E minor', 168, 4, 'IND_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['habemus-papam-bhayanak-maut', 'Habemus Papam', 'Bhayanak Maut', 'D minor', 172, 4, 'IND_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['apocalyptic-dawn-demonic-resurrection', 'Apocalyptic Dawn', 'Demonic Resurrection', 'E minor', 180, 4, 'IND_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['between-infinity-and-oblivion-demonic-resurrection', 'Between Infinity and Oblivion', 'Demonic Resurrection', 'D minor', 184, 4, 'IND_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Korean rock and metal
  ['a-flying-butterfly-yb', 'A Flying Butterfly', 'YB', 'G major', 134, 3, 'KOR_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['blue-whale-yb', 'Blue Whale', 'YB', 'E minor', 142, 4, 'KOR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['time-walking-on-memory-nell', 'Time Walking on Memory', 'Nell', 'E minor', 120, 3, 'KOR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['stay-nell', 'Stay', 'Nell', 'D major', 108, 2, 'KOR_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['romantic-cat-cherry-filter', 'Romantic Cat', 'Cherry Filter', 'E minor', 156, 3, 'KOR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['happy-day-cherry-filter', 'Happy Day', 'Cherry Filter', 'G major', 148, 3, 'KOR_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['speed-up-losers-crying-nut', 'Speed Up Losers', 'Crying Nut', 'D major', 176, 4, 'KOR_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['ride-a-horse-crying-nut', 'Ride a Horse', 'Crying Nut', 'A minor', 168, 3, 'KOR_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['spread-silk-on-my-heart-sanullim', 'Spread Silk On My Heart', 'Sanullim', 'E minor', 96, 2, 'KOR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['already-now-sanullim', 'Already Now', 'Sanullim', 'G major', 104, 2, 'KOR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['farewell-to-love-sinawe', 'Farewell to Love', 'Sinawe', 'D minor', 148, 4, 'KOR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['set-my-fire-sinawe', 'Set My Fire', 'Sinawe', 'E minor', 156, 4, 'KOR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['never-ending-story-boohwal', 'Never Ending Story', 'Boohwal', 'G major', 78, 2, 'KOR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['lonely-night-boohwal', 'Lonely Night', 'Boohwal', 'E minor', 144, 3, 'KOR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['wi-ing-wi-ing-hyukoh', 'Wi Ing Wi Ing', 'Hyukoh', 'D major', 116, 2, 'KOR_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['comes-and-goes-hyukoh', 'Comes and Goes', 'Hyukoh', 'E minor', 124, 2, 'KOR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['for-lovers-who-hesitate-jannabi', 'For Lovers Who Hesitate', 'Jannabi', 'G major', 132, 2, 'KOR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['dreams-books-power-and-walls-jannabi', 'Dreams, Books, Power, and Walls', 'Jannabi', 'D major', 138, 3, 'KOR_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['the-wave-se-so-neon', 'The Wave', 'Se So Neon', 'E minor', 142, 3, 'KOR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['long-dream-se-so-neon', 'Long Dream', 'Se So Neon', 'A minor', 130, 3, 'KOR_AM', 'REP88', 'STD_MIX', 'Am F C G'],

  // Greek and Balkan rock and metal
  ['vidage-1000mods', 'Vidage', '1000mods', 'E minor', 132, 3, 'GRB_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['electric-carve-1000mods', 'Electric Carve', '1000mods', 'D minor', 138, 4, 'GRB_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['leftovers-planet-of-zeus', 'Leftovers', 'Planet of Zeus', 'E minor', 144, 4, 'GRB_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['loyal-to-the-pack-planet-of-zeus', 'Loyal to the Pack', 'Planet of Zeus', 'D major', 148, 4, 'GRB_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['age-of-aquarius-villagers-of-ioannina-city', 'Age of Aquarius', 'Villagers of Ioannina City', 'E minor', 126, 3, 'GRB_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['zvara-villagers-of-ioannina-city', 'Zvara', 'Villagers of Ioannina City', 'G major', 132, 3, 'GRB_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['diogenes-acid-baby-jesus', 'Diogenes', 'Acid Baby Jesus', 'A minor', 112, 2, 'GRB_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['whos-first-acid-baby-jesus', "Who's First", 'Acid Baby Jesus', 'D major', 120, 3, 'GRB_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['always-the-sun-the-last-drive', 'Always the Sun', 'The Last Drive', 'G major', 138, 3, 'GRB_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['midnite-hop-the-last-drive', 'Midnite Hop', 'The Last Drive', 'A minor', 152, 3, 'GRB_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['skakavac-leb-i-sol', 'Skakavac', 'Leb i Sol', 'A minor', 142, 3, 'GRB_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['jovano-jovanke-leb-i-sol', 'Jovano Jovanke', 'Leb i Sol', 'E minor', 118, 3, 'GRB_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['krokodili-dolaze-elektricni-orgazam', 'Krokodili dolaze', 'Električni Orgazam', 'A minor', 152, 3, 'GRB_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['igra-rok-en-rol-cela-jugoslavija-elektricni-orgazam', 'Igra Rok En Rol Cela Jugoslavija', 'Električni Orgazam', 'G major', 156, 3, 'GRB_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['zenica-blues-zabranjeno-pusenje', 'Zenica Blues', 'Zabranjeno Pušenje', 'E minor', 112, 3, 'GRB_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['karabaja-zabranjeno-pusenje', 'Karabaja', 'Zabranjeno Pušenje', 'D minor', 118, 3, 'GRB_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['trening-za-umiranje-hladno-pivo', 'Trening za umiranje', 'Hladno Pivo', 'E minor', 168, 4, 'GRB_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['firma-hladno-pivo', 'Firma', 'Hladno Pivo', 'D major', 160, 3, 'GRB_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['nekako-s-proljeca-crvena-jabuka', 'Nekako s proljeća', 'Crvena Jabuka', 'G major', 124, 2, 'GRB_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['to-mi-radi-crvena-jabuka', 'To Mi Radi', 'Crvena Jabuka', 'D major', 132, 3, 'GRB_D', 'REP88', 'STD_OPEN', 'D A G'],

  // 90s ska punk and skate rock
  ['my-town-buck-o-nine', 'My Town', 'Buck-O-Nine', 'G major', 170, 3, 'SKA_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['irish-drinking-song-buck-o-nine', 'Irish Drinking Song', 'Buck-O-Nine', 'D major', 164, 3, 'SKA_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['fat-randy-voodoo-glow-skulls', 'Fat Randy', 'Voodoo Glow Skulls', 'E minor', 186, 4, 'SKA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['el-coo-cooi-voodoo-glow-skulls', 'El Coo Cooi', 'Voodoo Glow Skulls', 'A minor', 192, 4, 'SKA_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['lost-again-dance-hall-crashers', 'Lost Again', 'Dance Hall Crashers', 'G major', 156, 3, 'SKA_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['he-wants-me-back-dance-hall-crashers', 'He Wants Me Back', 'Dance Hall Crashers', 'D major', 162, 3, 'SKA_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['my-hair-skankin-pickle', 'My Hair', "Skankin' Pickle", 'E minor', 174, 4, 'SKA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['gas-in-my-car-skankin-pickle', 'Gas in My Car', "Skankin' Pickle", 'D major', 180, 4, 'SKA_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['married-girl-the-slackers', 'Married Girl', 'The Slackers', 'A minor', 112, 3, 'SKA_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['have-the-time-the-slackers', 'Have the Time', 'The Slackers', 'E minor', 118, 3, 'SKA_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['wasting-my-life-the-hippos', 'Wasting My Life', 'The Hippos', 'G major', 168, 3, 'SKA_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['lost-it-the-hippos', 'Lost It', 'The Hippos', 'D major', 172, 3, 'SKA_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['the-getaway-ten-foot-pole', 'The Getaway', 'Ten Foot Pole', 'E minor', 184, 4, 'SKA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['my-wall-ten-foot-pole', 'My Wall', 'Ten Foot Pole', 'D major', 176, 4, 'SKA_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['where-i-belong-spring-heeled-jack-u-s-a', 'Where I Belong', 'Spring Heeled Jack U.S.A.', 'G major', 160, 3, 'SKA_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['waiting-watching-spring-heeled-jack-u-s-a', 'Waiting, Watching', 'Spring Heeled Jack U.S.A.', 'D major', 166, 3, 'SKA_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['set-your-goals-civ', 'Set Your Goals', 'CIV', 'E minor', 152, 3, 'SKA_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['cant-wait-one-minute-more-civ', "Can't Wait One Minute More", 'CIV', 'G major', 158, 3, 'SKA_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['beat-em-down-no-fun-at-all', "Beat 'em Down", 'No Fun At All', 'D minor', 186, 4, 'SKA_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['master-celebrator-no-fun-at-all', 'Master Celebrator', 'No Fun At All', 'A minor', 190, 4, 'SKA_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],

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

export const EXPANSION77_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION77_PATTERNS[pattern];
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

export const EXPANSION77_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
