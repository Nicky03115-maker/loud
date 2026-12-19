// Catalog definitions for the 100 songs added in the eighty-second library
// expansion (song batch 80). Spread across five lanes: Baltic rock and metal
// (20 songs, 10 bands); post-rock and shoegaze (20 songs, 10 bands); jangle pop
// and college rock (20 songs, 10 bands); space rock (20 songs, 10 bands); and
// Canadian indie rock and alternative rock (20 songs, 10 bands).
// All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION81_PATTERNS } from './song-expansion81-defs.js';

// Baltic rock and metal. Open rock strums, punk drive and folk metal riffs.
const BAL_PATTERNS = {
  BAL_EM: EXPANSION81_PATTERNS.JP_EM,
  BAL_AM: EXPANSION81_PATTERNS.JP_AM,
  BAL_G: EXPANSION81_PATTERNS.JP_G,
  BAL_D: EXPANSION81_PATTERNS.NWV_D,
  BAL_DM: EXPANSION81_PATTERNS.JP_ALT2,
  BAL_POWER_EM: EXPANSION81_PATTERNS.JP_POWER_EM,
  BAL_POWER_DM: EXPANSION81_PATTERNS.JP_POWER_D,
  BAL_POWER_D: EXPANSION81_PATTERNS.JP_POWER_D,
  BAL_POWER_AM: EXPANSION81_PATTERNS.JP_POWER_AM
};

// Post-rock and shoegaze. Wide open strums, dreamy chords and thick power chords.
const PST_PATTERNS = {
  PST_EM: EXPANSION81_PATTERNS.JP_EM,
  PST_AM: EXPANSION81_PATTERNS.JP_AM,
  PST_G: EXPANSION81_PATTERNS.JP_G,
  PST_D: EXPANSION81_PATTERNS.NWV_D,
  PST_DM: EXPANSION81_PATTERNS.JP_ALT2,
  PST_POWER_EM: EXPANSION81_PATTERNS.JP_POWER_EM,
  PST_POWER_DM: EXPANSION81_PATTERNS.JP_POWER_D,
  PST_POWER_D: EXPANSION81_PATTERNS.JP_POWER_D,
  PST_POWER_AM: EXPANSION81_PATTERNS.JP_POWER_AM
};

// Jangle pop and college rock. Bright open strums and clean chord changes.
const JNG_PATTERNS = {
  JNG_EM: EXPANSION81_PATTERNS.JP_EM,
  JNG_AM: EXPANSION81_PATTERNS.JP_AM,
  JNG_G: EXPANSION81_PATTERNS.JP_G,
  JNG_D: EXPANSION81_PATTERNS.NWV_D,
  JNG_DM: EXPANSION81_PATTERNS.JP_ALT2,
  JNG_POWER_EM: EXPANSION81_PATTERNS.JP_POWER_EM,
  JNG_POWER_DM: EXPANSION81_PATTERNS.JP_POWER_D,
  JNG_POWER_D: EXPANSION81_PATTERNS.JP_POWER_D,
  JNG_POWER_AM: EXPANSION81_PATTERNS.JP_POWER_AM
};

// Space rock. Repeating open chords and heavy psychedelic riffs.
const SPC_PATTERNS = {
  SPC_EM: EXPANSION81_PATTERNS.JP_EM,
  SPC_AM: EXPANSION81_PATTERNS.JP_AM,
  SPC_G: EXPANSION81_PATTERNS.JP_G,
  SPC_D: EXPANSION81_PATTERNS.NWV_D,
  SPC_DM: EXPANSION81_PATTERNS.JP_ALT2,
  SPC_POWER_EM: EXPANSION81_PATTERNS.JP_POWER_EM,
  SPC_POWER_DM: EXPANSION81_PATTERNS.JP_POWER_D,
  SPC_POWER_D: EXPANSION81_PATTERNS.JP_POWER_D,
  SPC_POWER_AM: EXPANSION81_PATTERNS.JP_POWER_AM
};

// Canadian indie rock and alternative rock. Open indie strums and noisy riffs.
const CAN_PATTERNS = {
  CAN_EM: EXPANSION81_PATTERNS.JP_EM,
  CAN_AM: EXPANSION81_PATTERNS.JP_AM,
  CAN_G: EXPANSION81_PATTERNS.JP_G,
  CAN_D: EXPANSION81_PATTERNS.NWV_D,
  CAN_DM: EXPANSION81_PATTERNS.JP_ALT2,
  CAN_POWER_EM: EXPANSION81_PATTERNS.JP_POWER_EM,
  CAN_POWER_DM: EXPANSION81_PATTERNS.JP_POWER_D,
  CAN_POWER_D: EXPANSION81_PATTERNS.JP_POWER_D,
  CAN_POWER_AM: EXPANSION81_PATTERNS.JP_POWER_AM
};

export const EXPANSION82_PATTERNS = {
  ...EXPANSION81_PATTERNS,
  ...BAL_PATTERNS,
  ...PST_PATTERNS,
  ...JNG_PATTERNS,
  ...SPC_PATTERNS,
  ...CAN_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Baltic rock and metal
  ['kitoks-pasaulis-foje', 'Kitoks Pasaulis', 'Foje', 'G major', 122, 3, 'BAL_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['liudesys-foje', 'Liūdesys', 'Foje', 'E minor', 112, 2, 'BAL_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['tarp-europos-ir-honkongo-bix', 'Tarp Europos Ir Honkongo', 'Bix', 'E minor', 164, 3, 'BAL_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['akli-kariai-bix', 'Akli Kariai', 'Bix', 'D major', 152, 3, 'BAL_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['is-sirdies-obtest', 'Iš Širdies', 'Obtest', 'E minor', 148, 4, 'BAL_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['anapus-nemuno-obtest', 'Anapus Nemuno', 'Obtest', 'D minor', 140, 4, 'BAL_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dingsta-sraiges-efektas', 'Dingsta', 'Sraigės Efektas', 'A minor', 142, 3, 'BAL_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['vaikas-sraiges-efektas', 'Vaikas', 'Sraigės Efektas', 'E minor', 132, 3, 'BAL_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['bailes-par-zingi-livi', 'Bailes Par Ziņģi', 'Līvi', 'G major', 126, 3, 'BAL_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['zilite-livi', 'Zīlīte', 'Līvi', 'D major', 118, 2, 'BAL_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['labu-vakar-perkons', 'Labu vakar', 'Pērkons', 'A minor', 138, 3, 'BAL_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['zala-dziesma-perkons', 'Zaļā dziesma', 'Pērkons', 'E minor', 128, 3, 'BAL_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['dieva-suns-skyforger', 'Dieva suns', 'Skyforger', 'E minor', 152, 4, 'BAL_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['spelmanis-skyforger', 'Spēlmanis', 'Skyforger', 'D major', 146, 4, 'BAL_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['ma-laulaks-seda-luguda-metsatoll', 'Ma laulaks seda luguda', 'Metsatöll', 'E minor', 144, 4, 'BAL_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['lahinguvaljal-naeme-raisk-metsatoll', 'Lahinguväljal näeme, raisk!', 'Metsatöll', 'D minor', 156, 4, 'BAL_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['mortsukdaamid-vennaskond', 'Mõrtsukdaamid', 'Vennaskond', 'A minor', 158, 3, 'BAL_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['kindlus-vennaskond', 'Kindlus', 'Vennaskond', 'G major', 142, 3, 'BAL_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['the-principle-manatark', 'The Principle', 'Manatark', 'E minor', 176, 4, 'BAL_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['parallels-and-parity-manatark', 'Parallels And Parity', 'Manatark', 'D minor', 168, 4, 'BAL_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Post-rock and shoegaze
  ['fredericia-do-make-say-think', 'Fredericia', 'Do Make Say Think', 'G major', 110, 3, 'PST_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['war-on-want-do-make-say-think', 'War on Want', 'Do Make Say Think', 'E minor', 118, 3, 'PST_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['retreat-retreat-65daysofstatic', 'Retreat! Retreat!', '65daysofstatic', 'A minor', 138, 4, 'PST_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['the-fall-of-math-65daysofstatic', 'The Fall of Math', '65daysofstatic', 'E minor', 144, 4, 'PST_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['one-day-you-will-teach-me-to-let-go-of-my-fears-sleepmakeswaves', 'One Day You Will Teach Me to Let Go of My Fears', 'sleepmakeswaves', 'D major', 124, 3, 'PST_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['its-dark-its-cold-its-winter-sleepmakeswaves', "It's Dark, It's Cold, It's Winter", 'sleepmakeswaves', 'A minor', 116, 3, 'PST_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['a-gallant-gentleman-we-lost-the-sea', 'A Gallant Gentleman', 'We Lost the Sea', 'E minor', 104, 2, 'PST_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['bogatyri-we-lost-the-sea', 'Bogatyri', 'We Lost the Sea', 'D minor', 112, 3, 'PST_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['imagine-hearts-ringo-deathstarr', 'Imagine Hearts', 'Ringo Deathstarr', 'E minor', 142, 3, 'PST_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['do-it-every-time-ringo-deathstarr', 'Do It Every Time', 'Ringo Deathstarr', 'G major', 150, 3, 'PST_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['strawberries-asobi-seksu', 'Strawberries', 'Asobi Seksu', 'D major', 134, 3, 'PST_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['new-years-asobi-seksu', 'New Years', 'Asobi Seksu', 'A minor', 126, 3, 'PST_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['hare-tarot-lies-no-joy', 'Hare Tarot Lies', 'No Joy', 'E minor', 148, 4, 'PST_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['prodigy-no-joy', 'Prodigy', 'No Joy', 'D major', 138, 3, 'PST_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['wish-we-were-pinkshinyultrablast', 'Wish We Were', 'Pinkshinyultrablast', 'A minor', 152, 4, 'PST_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['holy-forest-pinkshinyultrablast', 'Holy Forest', 'Pinkshinyultrablast', 'G major', 146, 3, 'PST_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['waiting-for-godel-rev-rev-rev', 'Waiting for Gödel', 'Rev Rev Rev', 'D minor', 136, 4, 'PST_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['clutching-the-blade-rev-rev-rev', 'Clutching the blade', 'Rev Rev Rev', 'E minor', 144, 4, 'PST_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['escapade-pandelic', 'Escapade', 'Pandelic', 'G major', 128, 3, 'PST_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['meteor-chase-pandelic', 'Meteor Chase', 'Pandelic', 'E minor', 134, 3, 'PST_EM', 'REP88', 'STD_MIX', 'Em C G D'],

  // Jangle pop and college rock
  ['its-only-life-the-feelies', "It's Only Life", 'The Feelies', 'G major', 132, 3, 'JNG_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['deep-fascination-the-feelies', 'Deep Fascination', 'The Feelies', 'D major', 138, 3, 'JNG_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['easy-does-lets-active', 'Easy Does', "Let's Active", 'E minor', 140, 3, 'JNG_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['waters-part-lets-active', 'Waters Part', "Let's Active", 'G major', 128, 2, 'JNG_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['here-comes-everybody-game-theory', 'Here Comes Everybody', 'Game Theory', 'A minor', 142, 3, 'JNG_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['real-nighttime-game-theory', 'Real Nighttime', 'Game Theory', 'D major', 136, 3, 'JNG_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['dynamite-the-dbs', 'Dynamite', "The dB's", 'G major', 146, 3, 'JNG_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['shes-not-worried-the-dbs', "She's Not Worried", "The dB's", 'E minor', 136, 3, 'JNG_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['heavenly-pop-hit-the-chills', 'Heavenly Pop Hit', 'The Chills', 'D major', 128, 2, 'JNG_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['the-oncoming-day-the-chills', 'The Oncoming Day', 'The Chills', 'G major', 132, 3, 'JNG_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['billy-two-the-clean', 'Billy Two', 'The Clean', 'E minor', 148, 3, 'JNG_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['anything-could-happen-the-clean', 'Anything Could Happen', 'The Clean', 'A minor', 140, 3, 'JNG_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['love-goes-on-the-go-betweens', 'Love Goes On!', 'The Go-Betweens', 'D major', 142, 3, 'JNG_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['quiet-heart-the-go-betweens', 'Quiet Heart', 'The Go-Betweens', 'G major', 118, 2, 'JNG_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['everyone-thinks-he-looks-daft-the-wedding-present', 'Everyone Thinks He Looks Daft', 'The Wedding Present', 'E minor', 156, 3, 'JNG_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['a-million-miles-the-wedding-present', 'A Million Miles', 'The Wedding Present', 'D major', 148, 3, 'JNG_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['easy-real-estate', 'Easy', 'Real Estate', 'G major', 122, 2, 'JNG_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['its-real-real-estate', "It's Real", 'Real Estate', 'E minor', 126, 3, 'JNG_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['18-cigarettes-ducks-ltd', '18 Cigarettes', 'Ducks Ltd.', 'A minor', 150, 3, 'JNG_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['under-the-rolling-moon-ducks-ltd', 'Under the Rolling Moon', 'Ducks Ltd.', 'D major', 144, 3, 'JNG_D', 'REP88', 'STD_OPEN', 'D A G'],

  // Space rock
  ['you-cant-kill-me-gong', "You Can't Kill Me", 'Gong', 'E minor', 124, 3, 'SPC_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['fohat-digs-holes-in-space-gong', 'Fohat Digs Holes in Space', 'Gong', 'A minor', 118, 3, 'SPC_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['you-play-for-us-today-agitation-free', 'You Play for Us Today', 'Agitation Free', 'D minor', 108, 3, 'SPC_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['sahara-city-agitation-free', 'Sahara City', 'Agitation Free', 'E minor', 112, 3, 'SPC_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['kick-muck-ozric-tentacles', 'Kick Muck', 'Ozric Tentacles', 'G major', 136, 4, 'SPC_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['eternal-wheel-ozric-tentacles', 'Eternal Wheel', 'Ozric Tentacles', 'D major', 128, 4, 'SPC_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['terra-hidria-hidria-spacefolk', 'Terra Hidria', 'Hidria Spacefolk', 'E minor', 132, 3, 'SPC_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['kaneh-bosm-hidria-spacefolk', 'Kaneh Bosm', 'Hidria Spacefolk', 'A minor', 126, 3, 'SPC_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['open-the-skies-oresund-space-collective', 'Open the Skies', 'Øresund Space Collective', 'D minor', 96, 3, 'SPC_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['flyby-guitar-hero-oresund-space-collective', 'Flyby Guitar Hero', 'Øresund Space Collective', 'E minor', 104, 3, 'SPC_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['homage-causa-sui', 'Homage', 'Causa Sui', 'D major', 138, 4, 'SPC_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['the-juice-causa-sui', 'The Juice', 'Causa Sui', 'E minor', 132, 4, 'SPC_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['godspeed-earthless', 'Godspeed', 'Earthless', 'E minor', 156, 4, 'SPC_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['sonic-prayer-earthless', 'Sonic Prayer', 'Earthless', 'A minor', 148, 4, 'SPC_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['spirals-monkey3', 'Spirals', 'Monkey3', 'D minor', 142, 4, 'SPC_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['prism-monkey3', 'Prism', 'Monkey3', 'E minor', 134, 4, 'SPC_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['ummon-slift', 'Ummon', 'Slift', 'E minor', 160, 4, 'SPC_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['citadel-on-a-satellite-slift', 'Citadel on a Satellite', 'Slift', 'D minor', 152, 4, 'SPC_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dripping-sun-kikagaku-moyo', 'Dripping Sun', 'Kikagaku Moyo', 'G major', 118, 3, 'SPC_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['nazo-nazo-kikagaku-moyo', 'Nazo Nazo', 'Kikagaku Moyo', 'A minor', 124, 3, 'SPC_AM', 'REP88', 'STD_MIX', 'Am F C G'],

  // Canadian indie rock and alternative rock
  ['picture-my-face-teenage-head', 'Picture My Face', 'Teenage Head', 'E minor', 164, 3, 'CAN_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['some-kinda-fun-teenage-head', 'Some Kinda Fun', 'Teenage Head', 'D major', 172, 3, 'CAN_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['its-catching-up-nomeansno', "It's Catching Up", 'NoMeansNo', 'A minor', 168, 4, 'CAN_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['two-lips-two-lungs-and-one-tongue-nomeansno', 'Two Lips, Two Lungs and One Tongue', 'NoMeansNo', 'E minor', 174, 4, 'CAN_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['record-body-count-rheostatics', 'Record Body Count', 'Rheostatics', 'G major', 128, 3, 'CAN_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['claire-rheostatics', 'Claire', 'Rheostatics', 'D major', 116, 2, 'CAN_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['salesmen-cheats-and-liars-the-lowest-of-the-low', 'Salesmen, Cheats and Liars', 'The Lowest of the Low', 'E minor', 134, 3, 'CAN_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['eternal-fatalist-the-lowest-of-the-low', 'Eternal Fatalist', 'The Lowest of the Low', 'G major', 142, 3, 'CAN_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['view-master-erics-trip', 'View Master', "Eric's Trip", 'E minor', 148, 4, 'CAN_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['my-bed-is-red-erics-trip', 'My Bed Is Red', "Eric's Trip", 'D major', 138, 3, 'CAN_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['my-old-self-wide-mouth-mason', 'My Old Self', 'Wide Mouth Mason', 'E minor', 126, 3, 'CAN_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['sugarcane-wide-mouth-mason', 'Sugarcane', 'Wide Mouth Mason', 'G major', 118, 3, 'CAN_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['1990-jean-leloup', '1990', 'Jean Leloup', 'A minor', 146, 3, 'CAN_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['i-lost-my-baby-jean-leloup', 'I Lost My Baby', 'Jean Leloup', 'E minor', 132, 3, 'CAN_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['la-monogamie-malajube', 'La monogamie', 'Malajube', 'G major', 140, 3, 'CAN_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['montreal-40-c-malajube', 'Montréal -40°C', 'Malajube', 'D major', 148, 4, 'CAN_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['lost-in-the-plot-the-dears', 'Lost in the Plot', 'The Dears', 'A minor', 118, 3, 'CAN_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['22-the-death-of-all-the-romance-the-dears', '22: The Death of All the Romance', 'The Dears', 'E minor', 112, 3, 'CAN_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['get-off-metz', 'Get Off', 'METZ', 'E minor', 176, 4, 'CAN_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['wet-blanket-metz', 'Wet Blanket', 'METZ', 'D major', 168, 4, 'CAN_POWER_D', 'REP88', 'STD_POWER', 'D A G'],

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

export const EXPANSION82_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION82_PATTERNS[pattern];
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

export const EXPANSION82_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
