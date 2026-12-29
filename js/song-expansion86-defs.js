// Catalog definitions for the 100 songs added in the eighty-sixth library
// expansion (song batch 84). Spread across five lanes: Russian rock (20 songs,
// 10 bands); grindcore and powerviolence (20 songs, 10 bands); theatrical rock
// and rock opera (20 songs, 10 bands); post-grunge and 2000s alternative rock
// (20 songs, 10 bands); and noise rock and no wave (20 songs, 10 bands).
// All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Russian rock. Open rock strums, punk drive and heavy power chords.
const RUS_PATTERNS = {
  RUS_EM: EXPANSION83_PATTERNS.JP_EM,
  RUS_AM: EXPANSION83_PATTERNS.JP_AM,
  RUS_G: EXPANSION83_PATTERNS.JP_G,
  RUS_D: EXPANSION83_PATTERNS.NWV_D,
  RUS_DM: EXPANSION83_PATTERNS.JP_ALT2,
  RUS_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  RUS_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  RUS_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  RUS_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Grindcore and powerviolence. Fast, short power-chord bursts and sharp changes.
const GRD_PATTERNS = {
  GRD_EM: EXPANSION83_PATTERNS.JP_EM,
  GRD_AM: EXPANSION83_PATTERNS.JP_AM,
  GRD_G: EXPANSION83_PATTERNS.JP_G,
  GRD_D: EXPANSION83_PATTERNS.NWV_D,
  GRD_DM: EXPANSION83_PATTERNS.JP_ALT2,
  GRD_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  GRD_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  GRD_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  GRD_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Theatrical rock and rock opera. Big open chords, dramatic minor turns and heavy power chords.
const THR_PATTERNS = {
  THR_EM: EXPANSION83_PATTERNS.JP_EM,
  THR_AM: EXPANSION83_PATTERNS.JP_AM,
  THR_G: EXPANSION83_PATTERNS.JP_G,
  THR_D: EXPANSION83_PATTERNS.NWV_D,
  THR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  THR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  THR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  THR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  THR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Post-grunge and 2000s alternative rock. Clean open strums, mid-tempo rock and heavy power chords.
const ALT_PATTERNS = {
  ALT_EM: EXPANSION83_PATTERNS.JP_EM,
  ALT_AM: EXPANSION83_PATTERNS.JP_AM,
  ALT_G: EXPANSION83_PATTERNS.JP_G,
  ALT_D: EXPANSION83_PATTERNS.NWV_D,
  ALT_DM: EXPANSION83_PATTERNS.JP_ALT2,
  ALT_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  ALT_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  ALT_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  ALT_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Noise rock and no wave. Raw open chords, sharp power chords and off-kilter changes.
const NOI_PATTERNS = {
  NOI_EM: EXPANSION83_PATTERNS.JP_EM,
  NOI_AM: EXPANSION83_PATTERNS.JP_AM,
  NOI_G: EXPANSION83_PATTERNS.JP_G,
  NOI_D: EXPANSION83_PATTERNS.NWV_D,
  NOI_DM: EXPANSION83_PATTERNS.JP_ALT2,
  NOI_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  NOI_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  NOI_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  NOI_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION86_PATTERNS = {
  ...RUS_PATTERNS,
  ...GRD_PATTERNS,
  ...THR_PATTERNS,
  ...ALT_PATTERNS,
  ...NOI_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Russian rock
  ['moya-oborona-grazhdanskaya-oborona', 'Moya Oborona', 'Grazhdanskaya Oborona', 'E minor', 152, 4, 'RUS_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['vsyo-idet-po-planu-grazhdanskaya-oborona', 'Vsyo Idet Po Planu', 'Grazhdanskaya Oborona', 'A minor', 160, 4, 'RUS_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['vladivostok-2000-mumiy-troll', 'Vladivostok 2000', 'Mumiy Troll', 'D major', 124, 3, 'RUS_D', 'REP88', 'STD_MIX', 'D A G'],
  ['moya-devochka-mumiy-troll', 'Moya Devochka', 'Mumiy Troll', 'G major', 118, 3, 'RUS_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['polkovnik-bi-2', 'Polkovnik', 'Bi-2', 'D minor', 116, 3, 'RUS_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['serebro-bi-2', 'Serebro', 'Bi-2', 'E minor', 128, 3, 'RUS_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['lesnik-korol-i-shut', 'Lesnik', 'Korol i Shut', 'E minor', 164, 4, 'RUS_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['kukla-kolduna-korol-i-shut', 'Kukla Kolduna', 'Korol i Shut', 'A minor', 156, 4, 'RUS_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['uezdnyi-gorod-zoopark', 'Uezdnyi Gorod', 'Zoopark', 'G major', 138, 3, 'RUS_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['dva-paltsa-zoopark', 'Dva Paltsa', 'Zoopark', 'E minor', 146, 3, 'RUS_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['schastlivaya-zhizn-televizor', 'Schastlivaya Zhizn', 'Televizor', 'D minor', 142, 4, 'RUS_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dom-televizor', 'Dom', 'Televizor', 'A minor', 130, 3, 'RUS_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['moscow-calling-gorky-park', 'Moscow Calling', 'Gorky Park', 'E minor', 144, 4, 'RUS_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['bang-gorky-park', 'Bang', 'Gorky Park', 'D major', 150, 4, 'RUS_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['kak-na-voine-agatha-christie', 'Kak na Voine', 'Agatha Christie', 'A minor', 136, 3, 'RUS_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['opium-dlya-nikogo-agatha-christie', 'Opium dlya Nikogo', 'Agatha Christie', 'D minor', 126, 3, 'RUS_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['kto-vinovat-voskreseniye', 'Kto Vinovat', 'Voskreseniye', 'G major', 132, 3, 'RUS_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['put-v-tvoikh-glazakh-voskreseniye', 'Put v Tvoikh Glazakh', 'Voskreseniye', 'E minor', 120, 3, 'RUS_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['yevakuator-piknik', 'Yevakuator', 'Piknik', 'D minor', 118, 3, 'RUS_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['koroleva-piknik', 'Koroleva', 'Piknik', 'A minor', 122, 3, 'RUS_AM', 'REP88', 'STD_MIX', 'Am F C G'],

  // Grindcore and powerviolence
  ['the-killing-gods-misery-index', 'The Killing Gods', 'Misery Index', 'D minor', 220, 4, 'GRD_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['heirs-to-thievery-misery-index', 'Heirs to Thievery', 'Misery Index', 'E minor', 228, 4, 'GRD_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['the-everlasting-shame-nasum', 'The Everlasting Shame', 'Nasum', 'E minor', 232, 4, 'GRD_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['time-to-discharge-nasum', 'Time to Discharge', 'Nasum', 'A minor', 236, 4, 'GRD_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['misery-index-assuck', 'Misery Index', 'Assück', 'A minor', 224, 4, 'GRD_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['salt-mine-assuck', 'Salt Mine', 'Assück', 'D minor', 230, 4, 'GRD_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['protest-dropdead', 'Protest', 'Dropdead', 'E minor', 200, 4, 'GRD_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['idiot-icon-dropdead', 'Idiot Icon', 'Dropdead', 'D minor', 208, 4, 'GRD_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['destroy-all-infest', 'Destroy All', 'Infest', 'A minor', 188, 4, 'GRD_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['no-motive-infest', 'No Motive', 'Infest', 'E minor', 196, 4, 'GRD_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['spazz-out-spazz', 'Spazz Out', 'Spazz', 'D major', 212, 4, 'GRD_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['bump-of-chicken-spazz', 'Bump of Chicken', 'Spazz', 'E minor', 218, 4, 'GRD_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['lets-get-in-a-fight-charles-bronson', "Let's Get In a Fight", 'Charles Bronson', 'A minor', 202, 4, 'GRD_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['youth-attack-charles-bronson', 'Youth Attack', 'Charles Bronson', 'D minor', 210, 4, 'GRD_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['boggy-creek-man-is-the-bastard', 'Boggy Creek', 'Man Is the Bastard', 'E minor', 126, 4, 'GRD_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['face-first-man-is-the-bastard', 'Face First', 'Man Is the Bastard', 'A minor', 118, 4, 'GRD_POWER_AM', 'REP80', 'STD_POWER', 'Am F C G'],
  ['the-inalienable-dreamless-discordance-axis', 'The Inalienable Dreamless', 'Discordance Axis', 'D minor', 214, 4, 'GRD_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['pattern-blue-discordance-axis', 'Pattern Blue', 'Discordance Axis', 'E minor', 206, 4, 'GRD_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['tenfold-cloud-rat', 'Tenfold', 'Cloud Rat', 'A minor', 192, 4, 'GRD_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['sodium-cloud-rat', 'Sodium', 'Cloud Rat', 'D minor', 198, 4, 'GRD_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Theatrical rock and rock opera
  ['bat-out-of-hell-meat-loaf', 'Bat Out of Hell', 'Meat Loaf', 'D major', 152, 4, 'THR_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['paradise-by-the-dashboard-light-meat-loaf', 'Paradise by the Dashboard Light', 'Meat Loaf', 'A minor', 148, 3, 'THR_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['in-cauda-venenum-the-dear-hunter', 'In Cauda Venenum', 'The Dear Hunter', 'D minor', 138, 4, 'THR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-old-haunt-the-dear-hunter', 'The Old Haunt', 'The Dear Hunter', 'E minor', 126, 3, 'THR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['hope-rides-alone-the-protomen', 'Hope Rides Alone', 'The Protomen', 'A minor', 150, 4, 'THR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['light-up-the-night-the-protomen', 'Light Up the Night', 'The Protomen', 'D major', 156, 4, 'THR_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['balrog-boogie-diablo-swing-orchestra', 'Balrog Boogie', 'Diablo Swing Orchestra', 'E minor', 132, 4, 'THR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['a-tapdancers-dilemma-diablo-swing-orchestra', "A Tapdancer's Dilemma", 'Diablo Swing Orchestra', 'D minor', 140, 4, 'THR_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['girl-anachronism-the-dresden-dolls', 'Girl Anachronism', 'The Dresden Dolls', 'A minor', 162, 3, 'THR_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['coin-operated-boy-the-dresden-dolls', 'Coin-Operated Boy', 'The Dresden Dolls', 'G major', 118, 3, 'THR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['push-the-button-stolen-babies', 'Push the Button', 'Stolen Babies', 'D minor', 144, 4, 'THR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['anesthetic-stolen-babies', 'Anesthetic', 'Stolen Babies', 'E minor', 136, 4, 'THR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['to-mega-therion-therion', 'To Mega Therion', 'Therion', 'D minor', 128, 4, 'THR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-rise-of-sodom-and-gomorrah-therion', 'The Rise of Sodom and Gomorrah', 'Therion', 'A minor', 120, 4, 'THR_POWER_AM', 'REP80', 'STD_POWER', 'Am F C G'],
  ['abigail-king-diamond', 'Abigail', 'King Diamond', 'D minor', 172, 4, 'THR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-family-ghost-king-diamond', 'The Family Ghost', 'King Diamond', 'E minor', 166, 4, 'THR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['into-the-coven-mercyful-fate', 'Into the Coven', 'Mercyful Fate', 'A minor', 176, 4, 'THR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['curse-of-the-pharaohs-mercyful-fate', 'Curse of the Pharaohs', 'Mercyful Fate', 'D minor', 168, 4, 'THR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['undertow-pain-of-salvation', 'Undertow', 'Pain of Salvation', 'E minor', 108, 3, 'THR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['ashes-pain-of-salvation', 'Ashes', 'Pain of Salvation', 'D minor', 114, 4, 'THR_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Post-grunge and 2000s alternative rock
  ['wasting-my-time-default', 'Wasting My Time', 'Default', 'E minor', 132, 3, 'ALT_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['deny-default', 'Deny', 'Default', 'D minor', 144, 4, 'ALT_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['maybe-sick-puppies', 'Maybe', 'Sick Puppies', 'G major', 124, 3, 'ALT_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['all-the-same-sick-puppies', 'All the Same', 'Sick Puppies', 'E minor', 138, 4, 'ALT_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['spillwater-drive-project-86', 'Spillwater Drive', 'Project 86', 'D minor', 152, 4, 'ALT_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-spy-hunter-project-86', 'The Spy Hunter', 'Project 86', 'A minor', 158, 4, 'ALT_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['follow-the-sun-down-dark-new-day', 'Follow the Sun Down', 'Dark New Day', 'E minor', 136, 3, 'ALT_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['taking-me-alive-dark-new-day', 'Taking Me Alive', 'Dark New Day', 'D minor', 148, 4, 'ALT_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['father-figure-army-of-anyone', 'Father Figure', 'Army of Anyone', 'G major', 128, 3, 'ALT_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['generation-army-of-anyone', 'Generation', 'Army of Anyone', 'A minor', 140, 4, 'ALT_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['bohemian-like-you-the-dandy-warhols', 'Bohemian Like You', 'The Dandy Warhols', 'D major', 132, 3, 'ALT_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['we-used-to-be-friends-the-dandy-warhols', 'We Used to Be Friends', 'The Dandy Warhols', 'G major', 128, 3, 'ALT_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['lazy-eye-silversun-pickups', 'Lazy Eye', 'Silversun Pickups', 'E minor', 116, 3, 'ALT_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['panic-switch-silversun-pickups', 'Panic Switch', 'Silversun Pickups', 'D minor', 146, 4, 'ALT_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-funeral-band-of-horses', 'The Funeral', 'Band of Horses', 'G major', 112, 3, 'ALT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['is-there-a-ghost-band-of-horses', 'Is There a Ghost', 'Band of Horses', 'D major', 124, 3, 'ALT_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['the-underdog-spoon', 'The Underdog', 'Spoon', 'A minor', 128, 3, 'ALT_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['got-nuffin-spoon', 'Got Nuffin', 'Spoon', 'E minor', 132, 4, 'ALT_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['one-big-holiday-my-morning-jacket', 'One Big Holiday', 'My Morning Jacket', 'D major', 142, 3, 'ALT_D', 'REP80', 'STD_MIX', 'D A G'],
  ['wordless-chorus-my-morning-jacket', 'Wordless Chorus', 'My Morning Jacket', 'A minor', 118, 3, 'ALT_AM', 'REP80', 'STD_MIX', 'Am F C G'],

  // Noise rock and no wave
  ['prayer-to-god-shellac', 'Prayer to God', 'Shellac', 'A minor', 104, 4, 'NOI_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['the-end-of-radio-shellac', 'The End of Radio', 'Shellac', 'E minor', 96, 3, 'NOI_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['mouth-breather-the-jesus-lizard', 'Mouth Breather', 'The Jesus Lizard', 'D minor', 158, 4, 'NOI_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['puss-the-jesus-lizard', 'Puss', 'The Jesus Lizard', 'A minor', 168, 4, 'NOI_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['the-greatest-gift-scratch-acid', 'The Greatest Gift', 'Scratch Acid', 'E minor', 172, 4, 'NOI_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['monkey-trick-scratch-acid', 'Monkey Trick', 'Scratch Acid', 'D minor', 164, 4, 'NOI_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['sex-bomb-flipper', 'Sex Bomb', 'Flipper', 'A minor', 112, 4, 'NOI_POWER_AM', 'REP80', 'STD_POWER', 'Am F C G'],
  ['ha-ha-ha-flipper', 'Ha Ha Ha', 'Flipper', 'E minor', 126, 4, 'NOI_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['hamburger-martyr-killdozer', 'Hamburger Martyr', 'Killdozer', 'D minor', 102, 4, 'NOI_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['new-pants-and-shirt-killdozer', 'New Pants and Shirt', 'Killdozer', 'E minor', 98, 4, 'NOI_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['orphans-teenage-jesus-and-the-jerks', 'Orphans', 'Teenage Jesus and the Jerks', 'A minor', 136, 3, 'NOI_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['the-closet-teenage-jesus-and-the-jerks', 'The Closet', 'Teenage Jesus and the Jerks', 'D minor', 144, 4, 'NOI_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['contort-yourself-james-chance-and-the-contortions', 'Contort Yourself', 'James Chance and the Contortions', 'E minor', 152, 3, 'NOI_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['designed-to-kill-james-chance-and-the-contortions', 'Designed to Kill', 'James Chance and the Contortions', 'A minor', 160, 4, 'NOI_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['blonde-redhead-dna', 'Blonde Redhead', 'DNA', 'D minor', 138, 4, 'NOI_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['egomaniacs-kiss-dna', "Egomaniac's Kiss", 'DNA', 'A minor', 146, 4, 'NOI_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['helen-fordsdale-mars', 'Helen Fordsdale', 'Mars', 'E minor', 132, 4, 'NOI_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['3e-mars', '3E', 'Mars', 'D minor', 140, 4, 'NOI_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['theoretical-girls-theoretical-girls', 'Theoretical Girls', 'Theoretical Girls', 'A minor', 148, 3, 'NOI_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['u-s-millie-theoretical-girls', 'U.S. Millie', 'Theoretical Girls', 'G major', 138, 3, 'NOI_G', 'REP80', 'STD_MIX', 'G D Em C'],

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

export const EXPANSION86_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION86_PATTERNS[pattern];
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

export const EXPANSION86_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
