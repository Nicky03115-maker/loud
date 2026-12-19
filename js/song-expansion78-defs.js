// Catalog definitions for the 100 songs added in the seventy-eighth library
// expansion (song batch 76). Spread across five lanes: 1970s hard rock and
// album rock (20 songs, 10 bands); gothic rock and darkwave (20 songs, 10
// bands); reggae rock and ska (20 songs, 10 bands); modern British indie and
// alt rock (20 songs, 10 bands); and Ukrainian rock and metal (20 songs, 10
// bands).
// All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION77_PATTERNS } from './song-expansion77-defs.js';

// 1970s hard rock and album rock. Heavy riffs, open rock and prog ballads.
const SVT_PATTERNS = {
  SVT_EM: EXPANSION77_PATTERNS.JP_EM,
  SVT_AM: EXPANSION77_PATTERNS.JP_AM,
  SVT_G: EXPANSION77_PATTERNS.JP_G,
  SVT_D: EXPANSION77_PATTERNS.NWV_D,
  SVT_DM: EXPANSION77_PATTERNS.JP_ALT2,
  SVT_POWER_EM: EXPANSION77_PATTERNS.JP_POWER_EM,
  SVT_POWER_DM: EXPANSION77_PATTERNS.JP_POWER_D,
  SVT_POWER_D: EXPANSION77_PATTERNS.JP_POWER_D,
  SVT_POWER_AM: EXPANSION77_PATTERNS.JP_POWER_AM
};

// Gothic rock and darkwave. Minor keys, chorus strums and driving power chords.
const GTH_PATTERNS = {
  GTH_EM: EXPANSION77_PATTERNS.JP_EM,
  GTH_AM: EXPANSION77_PATTERNS.JP_AM,
  GTH_G: EXPANSION77_PATTERNS.JP_G,
  GTH_D: EXPANSION77_PATTERNS.NWV_D,
  GTH_DM: EXPANSION77_PATTERNS.JP_ALT2,
  GTH_POWER_EM: EXPANSION77_PATTERNS.JP_POWER_EM,
  GTH_POWER_DM: EXPANSION77_PATTERNS.JP_POWER_D,
  GTH_POWER_D: EXPANSION77_PATTERNS.JP_POWER_D,
  GTH_POWER_AM: EXPANSION77_PATTERNS.JP_POWER_AM
};

// Reggae rock and ska. Offbeat-friendly open strums with a relaxed pulse.
const REG_PATTERNS = {
  REG_EM: EXPANSION77_PATTERNS.JP_EM,
  REG_AM: EXPANSION77_PATTERNS.JP_AM,
  REG_G: EXPANSION77_PATTERNS.JP_G,
  REG_D: EXPANSION77_PATTERNS.NWV_D,
  REG_DM: EXPANSION77_PATTERNS.JP_ALT2,
  REG_POWER_EM: EXPANSION77_PATTERNS.JP_POWER_EM,
  REG_POWER_DM: EXPANSION77_PATTERNS.JP_POWER_D,
  REG_POWER_D: EXPANSION77_PATTERNS.JP_POWER_D,
  REG_POWER_AM: EXPANSION77_PATTERNS.JP_POWER_AM
};

// Modern British indie and alt rock. Bright open chords and punchy power chords.
const BRI_PATTERNS = {
  BRI_EM: EXPANSION77_PATTERNS.JP_EM,
  BRI_AM: EXPANSION77_PATTERNS.JP_AM,
  BRI_G: EXPANSION77_PATTERNS.JP_G,
  BRI_D: EXPANSION77_PATTERNS.NWV_D,
  BRI_DM: EXPANSION77_PATTERNS.JP_ALT2,
  BRI_POWER_EM: EXPANSION77_PATTERNS.JP_POWER_EM,
  BRI_POWER_DM: EXPANSION77_PATTERNS.JP_POWER_D,
  BRI_POWER_D: EXPANSION77_PATTERNS.JP_POWER_D,
  BRI_POWER_AM: EXPANSION77_PATTERNS.JP_POWER_AM
};

// Ukrainian rock and metal. Stoner grooves, folk rock and modern metal riffs.
const UKR_PATTERNS = {
  UKR_EM: EXPANSION77_PATTERNS.JP_EM,
  UKR_AM: EXPANSION77_PATTERNS.JP_AM,
  UKR_G: EXPANSION77_PATTERNS.JP_G,
  UKR_D: EXPANSION77_PATTERNS.NWV_D,
  UKR_DM: EXPANSION77_PATTERNS.JP_ALT2,
  UKR_POWER_EM: EXPANSION77_PATTERNS.JP_POWER_EM,
  UKR_POWER_DM: EXPANSION77_PATTERNS.JP_POWER_D,
  UKR_POWER_D: EXPANSION77_PATTERNS.JP_POWER_D,
  UKR_POWER_AM: EXPANSION77_PATTERNS.JP_POWER_AM
};

export const EXPANSION78_PATTERNS = {
  ...EXPANSION77_PATTERNS,
  ...SVT_PATTERNS,
  ...GTH_PATTERNS,
  ...REG_PATTERNS,
  ...BRI_PATTERNS,
  ...UKR_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // 1970s hard rock and album rock
  ['rock-the-nation-montrose', 'Rock the Nation', 'Montrose', 'E minor', 150, 3, 'SVT_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['bad-motor-scooter-montrose', 'Bad Motor Scooter', 'Montrose', 'D major', 138, 3, 'SVT_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['keep-your-hands-on-the-wheel-ram-jam', 'Keep Your Hands on the Wheel', 'Ram Jam', 'E minor', 132, 3, 'SVT_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['let-it-all-out-ram-jam', 'Let It All Out', 'Ram Jam', 'G major', 146, 3, 'SVT_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['cherry-baby-starz', 'Cherry Baby', 'Starz', 'A minor', 148, 3, 'SVT_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['violation-starz', 'Violation', 'Starz', 'E minor', 156, 4, 'SVT_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['rock-and-rollers-angel', 'Rock & Rollers', 'Angel', 'D major', 138, 3, 'SVT_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['wild-and-hot-angel', 'Wild and Hot', 'Angel', 'A minor', 144, 3, 'SVT_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['can-the-can-suzi-quatro', 'Can the Can', 'Suzi Quatro', 'E minor', 142, 3, 'SVT_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['48-crash-suzi-quatro', '48 Crash', 'Suzi Quatro', 'D major', 152, 3, 'SVT_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['frankenstein-the-edgar-winter-group', 'Frankenstein', 'The Edgar Winter Group', 'E minor', 124, 4, 'SVT_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['free-ride-the-edgar-winter-group', 'Free Ride', 'The Edgar Winter Group', 'G major', 118, 2, 'SVT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['death-walks-behind-you-atomic-rooster', 'Death Walks Behind You', 'Atomic Rooster', 'D minor', 108, 4, 'SVT_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['devils-answer-atomic-rooster', "Devil's Answer", 'Atomic Rooster', 'E minor', 126, 3, 'SVT_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['lady-fantasy-camel', 'Lady Fantasy', 'Camel', 'A minor', 84, 3, 'SVT_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['never-let-go-camel', 'Never Let Go', 'Camel', 'D minor', 96, 3, 'SVT_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['mocking-bird-barclay-james-harvest', 'Mocking Bird', 'Barclay James Harvest', 'G major', 76, 2, 'SVT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['hymn-barclay-james-harvest', 'Hymn', 'Barclay James Harvest', 'D major', 82, 2, 'SVT_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['ships-in-the-night-be-bop-deluxe', 'Ships in the Night', 'Be-Bop Deluxe', 'G major', 112, 3, 'SVT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['maid-in-heaven-be-bop-deluxe', 'Maid in Heaven', 'Be-Bop Deluxe', 'D major', 126, 3, 'SVT_D', 'REP88', 'STD_OPEN', 'D A G'],

  // gothic rock and darkwave
  ['christian-says-tones-on-tail', 'Christian Says', 'Tones on Tail', 'E minor', 136, 3, 'GTH_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['lions-tones-on-tail', 'Lions', 'Tones on Tail', 'A minor', 124, 3, 'GTH_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['heaven-is-waiting-the-danse-society', 'Heaven Is Waiting', 'The Danse Society', 'D minor', 132, 3, 'GTH_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['somewhere-the-danse-society', 'Somewhere', 'The Danse Society', 'E minor', 118, 3, 'GTH_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['the-tenant-play-dead', 'The Tenant', 'Play Dead', 'E minor', 148, 4, 'GTH_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['company-of-justice-play-dead', 'Company of Justice', 'Play Dead', 'D minor', 140, 3, 'GTH_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['beasts-sex-gang-children', 'Beasts', 'Sex Gang Children', 'A minor', 156, 3, 'GTH_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['sebastiane-sex-gang-children', 'Sebastiane', 'Sex Gang Children', 'E minor', 142, 3, 'GTH_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['promised-land-skeletal-family', 'Promised Land', 'Skeletal Family', 'E minor', 152, 3, 'GTH_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['she-cries-alone-skeletal-family', 'She Cries Alone', 'Skeletal Family', 'A minor', 146, 3, 'GTH_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['belladonna-and-aconite-inkubus-sukkubus', 'Belladonna & Aconite', 'Inkubus Sukkubus', 'D minor', 138, 3, 'GTH_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['vampyres-inkubus-sukkubus', 'Vampyres', 'Inkubus Sukkubus', 'E minor', 144, 3, 'GTH_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['cantus-faith-and-the-muse', 'Cantus', 'Faith and the Muse', 'D minor', 100, 2, 'GTH_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['sredni-vashtar-faith-and-the-muse', 'Sredni Vashtar', 'Faith and the Muse', 'E minor', 108, 3, 'GTH_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['gutter-glitter-switchblade-symphony', 'Gutter Glitter', 'Switchblade Symphony', 'A minor', 112, 3, 'GTH_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['sweet-switchblade-symphony', 'Sweet', 'Switchblade Symphony', 'D minor', 96, 2, 'GTH_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['rituel-she-past-away', 'Ritüel', 'She Past Away', 'E minor', 138, 3, 'GTH_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['kasvetli-kutlama-she-past-away', 'Kasvetli Kutlama', 'She Past Away', 'A minor', 132, 3, 'GTH_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['morphine-boy-harsher', 'Morphine', 'Boy Harsher', 'D minor', 120, 3, 'GTH_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['motion-boy-harsher', 'Motion', 'Boy Harsher', 'E minor', 126, 3, 'GTH_EM', 'REP88', 'STD_MIX', 'Em C G D'],

  // reggae rock and ska
  ['long-shot-kick-de-bucket-the-pioneers', 'Long Shot Kick De Bucket', 'The Pioneers', 'G major', 84, 2, 'REG_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['let-your-yeah-be-yeah-the-pioneers', 'Let Your Yeah Be Yeah', 'The Pioneers', 'D major', 92, 2, 'REG_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['rivers-of-babylon-the-melodians', 'Rivers of Babylon', 'The Melodians', 'G major', 76, 2, 'REG_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['sweet-sensation-the-melodians', 'Sweet Sensation', 'The Melodians', 'D major', 88, 2, 'REG_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['on-the-beach-the-paragons', 'On the Beach', 'The Paragons', 'A minor', 82, 2, 'REG_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['when-the-lights-are-low-the-paragons', 'When the Lights Are Low', 'The Paragons', 'G major', 78, 2, 'REG_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['book-of-rules-the-heptones', 'Book of Rules', 'The Heptones', 'D major', 80, 2, 'REG_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['i-hold-the-handle-the-heptones', 'I Hold the Handle', 'The Heptones', 'G major', 86, 2, 'REG_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['satta-massagana-the-abyssinians', 'Satta Massagana', 'The Abyssinians', 'A minor', 74, 2, 'REG_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['declaration-of-rights-the-abyssinians', 'Declaration of Rights', 'The Abyssinians', 'E minor', 72, 2, 'REG_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['roots-natty-the-gladiators', 'Roots Natty', 'The Gladiators', 'G major', 84, 2, 'REG_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['rich-man-poor-man-the-gladiators', 'Rich Man Poor Man', 'The Gladiators', 'A minor', 80, 2, 'REG_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['the-same-song-israel-vibration', 'The Same Song', 'Israel Vibration', 'E minor', 78, 2, 'REG_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['weep-and-mourn-israel-vibration', 'Weep & Mourn', 'Israel Vibration', 'D minor', 76, 2, 'REG_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['out-all-night-the-pietasters', 'Out All Night', 'The Pietasters', 'G major', 144, 3, 'REG_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['dont-wanna-know-the-pietasters', "Don't Wanna Know", 'The Pietasters', 'D major', 152, 3, 'REG_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['this-town-the-skints', 'This Town', 'The Skints', 'E minor', 98, 3, 'REG_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['rat-at-at-the-skints', 'Rat-at-at', 'The Skints', 'A minor', 104, 3, 'REG_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['96-degrees-in-the-shade-third-world', '96 Degrees in the Shade', 'Third World', 'G major', 102, 3, 'REG_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['now-that-we-found-love-third-world', 'Now That We Found Love', 'Third World', 'D major', 108, 3, 'REG_D', 'REP88', 'STD_OPEN', 'D A G'],

  // modern British indie and alt rock
  ['im-not-sorry-the-pigeon-detectives', "I'm Not Sorry", 'The Pigeon Detectives', 'G major', 148, 3, 'BRI_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['take-her-back-the-pigeon-detectives', 'Take Her Back', 'The Pigeon Detectives', 'D major', 152, 3, 'BRI_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['decent-days-and-nights-the-futureheads', 'Decent Days and Nights', 'The Futureheads', 'E minor', 164, 3, 'BRI_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['meantime-the-futureheads', 'Meantime', 'The Futureheads', 'A minor', 158, 3, 'BRI_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['raoul-the-automatic', 'Raoul', 'The Automatic', 'E minor', 150, 3, 'BRI_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['steve-mcqueen-the-automatic', 'Steve McQueen', 'The Automatic', 'D major', 146, 3, 'BRI_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['you-me-dancing-los-campesinos', 'You! Me! Dancing!', 'Los Campesinos!', 'G major', 172, 4, 'BRI_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['death-to-los-campesinos-los-campesinos', 'Death to Los Campesinos!', 'Los Campesinos!', 'E minor', 176, 4, 'BRI_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['last-january-the-twilight-sad', 'Last January', 'The Twilight Sad', 'D minor', 132, 3, 'BRI_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['i-became-a-prostitute-the-twilight-sad', 'I Became a Prostitute', 'The Twilight Sad', 'E minor', 142, 3, 'BRI_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['quiet-little-voices-we-were-promised-jetpacks', 'Quiet Little Voices', 'We Were Promised Jetpacks', 'D major', 154, 3, 'BRI_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['its-thunder-and-its-lightning-we-were-promised-jetpacks', "It's Thunder and It's Lightning", 'We Were Promised Jetpacks', 'E minor', 160, 3, 'BRI_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['heart-and-soul-twin-atlantic', 'Heart and Soul', 'Twin Atlantic', 'G major', 144, 3, 'BRI_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['make-a-beast-of-myself-twin-atlantic', 'Make a Beast of Myself', 'Twin Atlantic', 'D major', 148, 3, 'BRI_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['sucker-the-big-moon', 'Sucker', 'The Big Moon', 'G major', 132, 2, 'BRI_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['cupid-the-big-moon', 'Cupid', 'The Big Moon', 'D major', 126, 2, 'BRI_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['hey-heartbreaker-dream-wife', 'Hey Heartbreaker', 'Dream Wife', 'A minor', 156, 3, 'BRI_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['lets-make-out-dream-wife', "Let's Make Out", 'Dream Wife', 'E minor', 162, 3, 'BRI_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['husbands-savages', 'Husbands', 'Savages', 'D minor', 148, 3, 'BRI_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['she-will-savages', 'She Will', 'Savages', 'A minor', 152, 3, 'BRI_AM', 'REP88', 'STD_MIX', 'Am F C G'],

  // Ukrainian rock and metal
  ['im-the-mountain-stoned-jesus', "I'm the Mountain", 'Stoned Jesus', 'E minor', 92, 4, 'UKR_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['black-woods-stoned-jesus', 'Black Woods', 'Stoned Jesus', 'D minor', 84, 4, 'UKR_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['loom-somali-yacht-club', 'Loom', 'Somali Yacht Club', 'A minor', 108, 3, 'UKR_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['vero-somali-yacht-club', 'Vero', 'Somali Yacht Club', 'E minor', 100, 3, 'UKR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['alga-ignea', 'Alga', 'Ignea', 'E minor', 140, 4, 'UKR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['queen-dies-ignea', 'Queen Dies', 'Ignea', 'D minor', 146, 4, 'UKR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['tibet-space-of-variations', 'Tibet', 'Space of Variations', 'D minor', 156, 4, 'UKR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['tribe-space-of-variations', 'TRIBE', 'Space of Variations', 'E minor', 160, 4, 'UKR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['love-exchange-failure-white-ward', 'Love Exchange Failure', 'White Ward', 'A minor', 112, 4, 'UKR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['poisonous-flowers-of-violence-white-ward', 'Poisonous Flowers of Violence', 'White Ward', 'D minor', 104, 4, 'UKR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['wisdom-of-centuries-khors', 'Wisdom of Centuries', 'Khors', 'E minor', 118, 4, 'UKR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['my-cossack-way-khors', 'My Cossack Way', 'Khors', 'A minor', 126, 4, 'UKR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['kryk-o-torvald', 'Kryk', 'O.Torvald', 'E minor', 142, 3, 'UKR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['bez-tebe-o-torvald', 'Bez tebe', 'O.Torvald', 'D minor', 136, 3, 'UKR_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['zradzhui-epolets', 'Zradzhui', 'Epolets', 'G major', 138, 3, 'UKR_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['misto-spyt-epolets', 'Misto spyt', 'Epolets', 'E minor', 146, 3, 'UKR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['slidy-malenkykh-ruk-vivienne-mort', 'Slidy malenkykh ruk', 'Vivienne Mort', 'D minor', 112, 2, 'UKR_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['fata-vivienne-mort', 'Fata', 'Vivienne Mort', 'A minor', 106, 2, 'UKR_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['lira-komu-vnyz', 'Lira', 'Komu Vnyz', 'E minor', 124, 3, 'UKR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['vorony-komu-vnyz', 'Vorony', 'Komu Vnyz', 'A minor', 132, 3, 'UKR_AM', 'REP88', 'STD_MIX', 'Am F C G'],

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

export const EXPANSION78_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION78_PATTERNS[pattern];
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

export const EXPANSION78_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
