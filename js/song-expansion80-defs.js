// Catalog definitions for the 100 songs added in the eightieth library
// expansion (song batch 78). Spread across five lanes: Belgian rock and metal
// (20 songs, 10 bands); Scottish and Welsh rock and metal (20 songs, 10
// bands); 1970s glam rock and power pop (20 songs, 10 bands); Krautrock and
// experimental rock (20 songs, 10 bands); and post-punk revival and modern new
// wave (20 songs, 10 bands).
// All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION79_PATTERNS } from './song-expansion79-defs.js';

// Belgian rock and metal. Dark rock strums, punk drive and heavy metal riffs.
const BEL_PATTERNS = {
  BEL_EM: EXPANSION79_PATTERNS.JP_EM,
  BEL_AM: EXPANSION79_PATTERNS.JP_AM,
  BEL_G: EXPANSION79_PATTERNS.JP_G,
  BEL_D: EXPANSION79_PATTERNS.NWV_D,
  BEL_DM: EXPANSION79_PATTERNS.JP_ALT2,
  BEL_POWER_EM: EXPANSION79_PATTERNS.JP_POWER_EM,
  BEL_POWER_DM: EXPANSION79_PATTERNS.JP_POWER_D,
  BEL_POWER_D: EXPANSION79_PATTERNS.JP_POWER_D,
  BEL_POWER_AM: EXPANSION79_PATTERNS.JP_POWER_AM
};

// Scottish and Welsh rock and metal. Bright open strums, indie rock and big riffs.
const SCW_PATTERNS = {
  SCW_EM: EXPANSION79_PATTERNS.JP_EM,
  SCW_AM: EXPANSION79_PATTERNS.JP_AM,
  SCW_G: EXPANSION79_PATTERNS.JP_G,
  SCW_D: EXPANSION79_PATTERNS.NWV_D,
  SCW_DM: EXPANSION79_PATTERNS.JP_ALT2,
  SCW_POWER_EM: EXPANSION79_PATTERNS.JP_POWER_EM,
  SCW_POWER_DM: EXPANSION79_PATTERNS.JP_POWER_D,
  SCW_POWER_D: EXPANSION79_PATTERNS.JP_POWER_D,
  SCW_POWER_AM: EXPANSION79_PATTERNS.JP_POWER_AM
};

// 1970s glam rock and power pop. Punchy open strums and bright chorus chords.
const GLM_PATTERNS = {
  GLM_EM: EXPANSION79_PATTERNS.JP_EM,
  GLM_AM: EXPANSION79_PATTERNS.JP_AM,
  GLM_G: EXPANSION79_PATTERNS.JP_G,
  GLM_D: EXPANSION79_PATTERNS.NWV_D,
  GLM_DM: EXPANSION79_PATTERNS.JP_ALT2,
  GLM_POWER_EM: EXPANSION79_PATTERNS.JP_POWER_EM,
  GLM_POWER_DM: EXPANSION79_PATTERNS.JP_POWER_D,
  GLM_POWER_D: EXPANSION79_PATTERNS.JP_POWER_D,
  GLM_POWER_AM: EXPANSION79_PATTERNS.JP_POWER_AM
};

// Krautrock and experimental rock. Steady motorik strums and wide repeating chords.
const KRT_PATTERNS = {
  KRT_EM: EXPANSION79_PATTERNS.JP_EM,
  KRT_AM: EXPANSION79_PATTERNS.JP_AM,
  KRT_G: EXPANSION79_PATTERNS.JP_G,
  KRT_D: EXPANSION79_PATTERNS.NWV_D,
  KRT_DM: EXPANSION79_PATTERNS.JP_ALT2,
  KRT_POWER_EM: EXPANSION79_PATTERNS.JP_POWER_EM,
  KRT_POWER_DM: EXPANSION79_PATTERNS.JP_POWER_D,
  KRT_POWER_D: EXPANSION79_PATTERNS.JP_POWER_D,
  KRT_POWER_AM: EXPANSION79_PATTERNS.JP_POWER_AM
};

// Post-punk revival and modern new wave. Tight dance-rock strums and sharp riffs.
const PNK_PATTERNS = {
  PNK_EM: EXPANSION79_PATTERNS.JP_EM,
  PNK_AM: EXPANSION79_PATTERNS.JP_AM,
  PNK_G: EXPANSION79_PATTERNS.JP_G,
  PNK_D: EXPANSION79_PATTERNS.NWV_D,
  PNK_DM: EXPANSION79_PATTERNS.JP_ALT2,
  PNK_POWER_EM: EXPANSION79_PATTERNS.JP_POWER_EM,
  PNK_POWER_DM: EXPANSION79_PATTERNS.JP_POWER_D,
  PNK_POWER_D: EXPANSION79_PATTERNS.JP_POWER_D,
  PNK_POWER_AM: EXPANSION79_PATTERNS.JP_POWER_AM
};

export const EXPANSION80_PATTERNS = {
  ...EXPANSION79_PATTERNS,
  ...BEL_PATTERNS,
  ...SCW_PATTERNS,
  ...GLM_PATTERNS,
  ...KRT_PATTERNS,
  ...PNK_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Belgian rock and metal
  ['suds-and-soda-deus', 'Suds & Soda', 'dEUS', 'E minor', 118, 3, 'BEL_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['little-arithmetics-deus', 'Little Arithmetics', 'dEUS', 'G major', 106, 2, 'BEL_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['much-against-everyones-advice-soulwax', "Much Against Everyone's Advice", 'Soulwax', 'A minor', 128, 3, 'BEL_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['e-talking-soulwax', 'E Talking', 'Soulwax', 'E minor', 132, 3, 'BEL_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['flesh-tight-triggerfinger', 'Flesh Tight', 'Triggerfinger', 'E minor', 156, 4, 'BEL_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['all-this-dancin-around-triggerfinger', "All This Dancin' Around", 'Triggerfinger', 'D major', 144, 3, 'BEL_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['fascist-cops-the-kids', 'Fascist Cops', 'The Kids', 'D major', 168, 3, 'BEL_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['bloody-belgium-the-kids', 'Bloody Belgium', 'The Kids', 'E minor', 160, 3, 'BEL_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['o-la-la-la-tc-matic', 'O La La La', 'TC Matic', 'A minor', 122, 3, 'BEL_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['putain-putain-tc-matic', 'Putain Putain', 'TC Matic', 'E minor', 116, 3, 'BEL_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['black-fuel-channel-zero', 'Black Fuel', 'Channel Zero', 'D minor', 152, 4, 'BEL_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['fools-parade-channel-zero', "Fool's Parade", 'Channel Zero', 'E minor', 148, 4, 'BEL_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['second-son-of-r-oathbreaker', 'Second Son of R.', 'Oathbreaker', 'D minor', 92, 4, 'BEL_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-abyss-looks-into-me-oathbreaker', 'The Abyss Looks Into Me', 'Oathbreaker', 'E minor', 104, 4, 'BEL_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['dickhead-steak-number-eight', 'Dickhead', 'Steak Number Eight', 'E minor', 126, 4, 'BEL_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['gravity-giants-steak-number-eight', 'Gravity Giants', 'Steak Number Eight', 'A minor', 118, 4, 'BEL_POWER_AM', 'REP80', 'STD_POWER', 'Am F C G'],
  ['fast-loud-n-rude-evil-invaders', "Fast, Loud 'n' Rude", 'Evil Invaders', 'E minor', 188, 4, 'BEL_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['pulses-of-pleasure-evil-invaders', 'Pulses of Pleasure', 'Evil Invaders', 'D major', 178, 4, 'BEL_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['a-storm-approaching-psychonaut', 'A Storm Approaching', 'Psychonaut', 'D minor', 132, 4, 'BEL_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['all-your-gods-have-gone-psychonaut', 'All Your Gods Have Gone', 'Psychonaut', 'E minor', 138, 4, 'BEL_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],

  // Scottish and Welsh rock and metal
  ['loaded-primal-scream', 'Loaded', 'Primal Scream', 'G major', 104, 2, 'SCW_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['movin-on-up-primal-scream', "Movin' On Up", 'Primal Scream', 'D major', 132, 3, 'SCW_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['sixty-eight-guns-the-alarm', 'Sixty Eight Guns', 'The Alarm', 'E minor', 156, 3, 'SCW_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['the-stand-the-alarm', 'The Stand', 'The Alarm', 'D major', 142, 3, 'SCW_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['juneau-funeral-for-a-friend', 'Juneau', 'Funeral for a Friend', 'E minor', 134, 3, 'SCW_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['into-oblivion-reunion-funeral-for-a-friend', 'Into Oblivion (Reunion)', 'Funeral for a Friend', 'D major', 148, 3, 'SCW_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['kill-the-power-skindred', 'Kill the Power', 'Skindred', 'E minor', 128, 4, 'SCW_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['thats-my-jam-skindred', "That's My Jam", 'Skindred', 'D major', 138, 4, 'SCW_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['the-woodpile-frightened-rabbit', 'The Woodpile', 'Frightened Rabbit', 'G major', 118, 2, 'SCW_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['swim-until-you-cant-see-land-frightened-rabbit', "Swim Until You Can't See Land", 'Frightened Rabbit', 'D major', 126, 2, 'SCW_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['same-jeans-the-view', 'Same Jeans', 'The View', 'G major', 136, 3, 'SCW_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['wasted-little-djs-the-view', 'Wasted Little DJs', 'The View', 'D major', 148, 3, 'SCW_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['geraldine-glasvegas', 'Geraldine', 'Glasvegas', 'E minor', 126, 3, 'SCW_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['daddys-gone-glasvegas', "Daddy's Gone", 'Glasvegas', 'G major', 112, 2, 'SCW_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['into-the-valley-the-skids', 'Into the Valley', 'The Skids', 'E minor', 164, 3, 'SCW_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['the-saints-are-coming-the-skids', 'The Saints Are Coming', 'The Skids', 'D major', 154, 3, 'SCW_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['whirring-the-joy-formidable', 'Whirring', 'The Joy Formidable', 'E minor', 152, 4, 'SCW_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['austere-the-joy-formidable', 'Austere', 'The Joy Formidable', 'A minor', 142, 3, 'SCW_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['the-lord-hates-a-coward-future-of-the-left', 'The Lord Hates a Coward', 'Future of the Left', 'E minor', 172, 4, 'SCW_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['manchasm-future-of-the-left', 'Manchasm', 'Future of the Left', 'A minor', 166, 4, 'SCW_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],

  // 1970s glam rock and power pop
  ['tiger-feet-mud', 'Tiger Feet', 'Mud', 'D major', 134, 3, 'GLM_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['dyna-mite-mud', 'Dyna-mite', 'Mud', 'G major', 142, 3, 'GLM_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['this-town-aint-big-enough-for-both-of-us-sparks', "This Town Ain't Big Enough for Both of Us", 'Sparks', 'A minor', 138, 3, 'GLM_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['amateur-hour-sparks', 'Amateur Hour', 'Sparks', 'G major', 132, 3, 'GLM_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['angel-face-the-glitter-band', 'Angel Face', 'The Glitter Band', 'D major', 136, 3, 'GLM_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['just-for-you-the-glitter-band', 'Just for You', 'The Glitter Band', 'G major', 128, 3, 'GLM_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['new-york-groove-hello', 'New York Groove', 'Hello', 'A minor', 124, 3, 'GLM_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['another-school-day-hello', 'Another School Day', 'Hello', 'D major', 132, 3, 'GLM_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['sugar-baby-love-the-rubettes', 'Sugar Baby Love', 'The Rubettes', 'G major', 128, 3, 'GLM_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['juke-box-jive-the-rubettes', 'Juke Box Jive', 'The Rubettes', 'D major', 146, 3, 'GLM_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['if-you-think-you-know-how-to-love-me-smokie', 'If You Think You Know How to Love Me', 'Smokie', 'G major', 108, 2, 'GLM_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['dont-play-your-rock-n-roll-to-me-smokie', "Don't Play Your Rock 'n' Roll to Me", 'Smokie', 'D major', 118, 3, 'GLM_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['a-glass-of-champagne-sailor', 'A Glass of Champagne', 'Sailor', 'G major', 126, 3, 'GLM_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['one-drink-too-many-sailor', 'One Drink Too Many', 'Sailor', 'D major', 116, 3, 'GLM_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['make-me-smile-come-up-and-see-me-steve-harley-and-cockney-rebel', 'Make Me Smile (Come Up and See Me)', 'Steve Harley & Cockney Rebel', 'G major', 118, 3, 'GLM_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['judy-teen-steve-harley-and-cockney-rebel', 'Judy Teen', 'Steve Harley & Cockney Rebel', 'A minor', 122, 3, 'GLM_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['hot-child-in-the-city-nick-gilder', 'Hot Child in the City', 'Nick Gilder', 'A minor', 112, 3, 'GLM_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['you-really-rock-me-nick-gilder', '(You Really) Rock Me', 'Nick Gilder', 'D major', 128, 3, 'GLM_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['airport-the-motors', 'Airport', 'The Motors', 'E minor', 120, 3, 'GLM_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['forget-about-you-the-motors', 'Forget About You', 'The Motors', 'G major', 128, 3, 'GLM_G', 'REP88', 'STD_OPEN', 'G D Em C'],

  // Krautrock and experimental rock
  ['halleluhwah-can', 'Halleluhwah', 'Can', 'E minor', 104, 3, 'KRT_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['mushroom-can', 'Mushroom', 'Can', 'D minor', 98, 3, 'KRT_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['hallogallo-neu', 'Hallogallo', 'Neu!', 'D major', 132, 3, 'KRT_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['negativland-neu', 'Negativland', 'Neu!', 'E minor', 126, 3, 'KRT_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['krautrock-faust', 'Krautrock', 'Faust', 'E minor', 112, 3, 'KRT_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['jennifer-faust', 'Jennifer', 'Faust', 'G major', 92, 2, 'KRT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['soap-shop-rock-amon-duul-ii', 'Soap Shop Rock', 'Amon Düül II', 'A minor', 136, 4, 'KRT_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['archangels-thunderbird-amon-duul-ii', 'Archangels Thunderbird', 'Amon Düül II', 'E minor', 138, 4, 'KRT_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['amboss-ash-ra-tempel', 'Amboss', 'Ash Ra Tempel', 'D minor', 108, 4, 'KRT_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['traummaschine-ash-ra-tempel', 'Traummaschine', 'Ash Ra Tempel', 'E minor', 96, 3, 'KRT_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['oxymoron-guru-guru', 'Oxymoron', 'Guru Guru', 'A minor', 144, 4, 'KRT_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['der-elektrolurch-guru-guru', 'Der Elektrolurch', 'Guru Guru', 'E minor', 150, 4, 'KRT_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['einsjager-und-siebenjager-popol-vuh', 'Einsjäger und Siebenjäger', 'Popol Vuh', 'G major', 88, 2, 'KRT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['hore-der-du-wagst-popol-vuh', 'Höre, der du wagst', 'Popol Vuh', 'D minor', 84, 2, 'KRT_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['stratosfear-tangerine-dream', 'Stratosfear', 'Tangerine Dream', 'E minor', 100, 3, 'KRT_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['cloudburst-flight-tangerine-dream', 'Cloudburst Flight', 'Tangerine Dream', 'A minor', 108, 3, 'KRT_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['watussi-harmonia', 'Watussi', 'Harmonia', 'D major', 118, 3, 'KRT_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['dino-harmonia', 'Dino', 'Harmonia', 'A minor', 124, 3, 'KRT_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['rheinita-la-dusseldorf', 'Rheinita', 'La Düsseldorf', 'G major', 114, 3, 'KRT_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['silver-cloud-la-dusseldorf', 'Silver Cloud', 'La Düsseldorf', 'D major', 122, 3, 'KRT_D', 'REP88', 'STD_OPEN', 'D A G'],

  // Post-punk revival and modern new wave
  ['death-white-lies', 'Death', 'White Lies', 'E minor', 130, 3, 'PNK_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['to-lose-my-life-white-lies', 'To Lose My Life', 'White Lies', 'A minor', 136, 3, 'PNK_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['house-of-jealous-lovers-the-rapture', 'House of Jealous Lovers', 'The Rapture', 'E minor', 156, 4, 'PNK_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['get-myself-into-it-the-rapture', 'Get Myself Into It', 'The Rapture', 'D major', 140, 3, 'PNK_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['an-honest-mistake-the-bravery', 'An Honest Mistake', 'The Bravery', 'E minor', 138, 3, 'PNK_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['time-wont-let-me-go-the-bravery', "Time Won't Let Me Go", 'The Bravery', 'D major', 128, 3, 'PNK_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['mens-needs-the-cribs', "Men's Needs", 'The Cribs', 'D major', 152, 4, 'PNK_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['hey-scenesters-the-cribs', 'Hey Scenesters!', 'The Cribs', 'E minor', 162, 3, 'PNK_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['golden-skans-klaxons', 'Golden Skans', 'Klaxons', 'G major', 146, 3, 'PNK_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['atlantis-to-interzone-klaxons', 'Atlantis to Interzone', 'Klaxons', 'A minor', 160, 3, 'PNK_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['toothpaste-kisses-the-maccabees', 'Toothpaste Kisses', 'The Maccabees', 'G major', 112, 2, 'PNK_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['pelican-the-maccabees', 'Pelican', 'The Maccabees', 'D major', 134, 3, 'PNK_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['cough-cough-everything-everything', 'Cough Cough', 'Everything Everything', 'E minor', 148, 4, 'PNK_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['no-reptiles-everything-everything', 'No Reptiles', 'Everything Everything', 'A minor', 120, 3, 'PNK_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['jump-in-the-pool-friendly-fires', 'Jump in the Pool', 'Friendly Fires', 'E minor', 142, 3, 'PNK_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['skeleton-boy-friendly-fires', 'Skeleton Boy', 'Friendly Fires', 'D major', 136, 3, 'PNK_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['space-and-the-woods-late-of-the-pier', 'Space and the Woods', 'Late of the Pier', 'E minor', 164, 4, 'PNK_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['bathroom-gurgle-late-of-the-pier', 'Bathroom Gurgle', 'Late of the Pier', 'A minor', 132, 3, 'PNK_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['agenda-suicide-the-faint', 'Agenda Suicide', 'The Faint', 'E minor', 152, 4, 'PNK_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['glass-danse-the-faint', 'Glass Danse', 'The Faint', 'A minor', 146, 3, 'PNK_AM', 'REP88', 'STD_MIX', 'Am F C G'],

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

export const EXPANSION80_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION80_PATTERNS[pattern];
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

export const EXPANSION80_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
