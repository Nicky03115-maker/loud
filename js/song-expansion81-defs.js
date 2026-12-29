// Catalog definitions for the 100 songs added in the eighty-first library
// expansion (song batch 79). Spread across five lanes: Portuguese rock and
// metal (20 songs, 10 bands); Slovenian and Croatian rock and metal (20 songs,
// 10 bands); Afro-rock and African guitar rock (20 songs, 10 bands); 1960s
// British blues boom and blues rock (20 songs, 10 bands); and Arabic and
// Middle Eastern rock and metal (20 songs, 10 bands).
// All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION80_PATTERNS } from './song-expansion80-defs.js';

// Portuguese rock and metal. Open rock strums, dark new wave and metal riffs.
const PRT_PATTERNS = {
  PRT_EM: EXPANSION80_PATTERNS.JP_EM,
  PRT_AM: EXPANSION80_PATTERNS.JP_AM,
  PRT_G: EXPANSION80_PATTERNS.JP_G,
  PRT_D: EXPANSION80_PATTERNS.NWV_D,
  PRT_DM: EXPANSION80_PATTERNS.JP_ALT2,
  PRT_POWER_EM: EXPANSION80_PATTERNS.JP_POWER_EM,
  PRT_POWER_DM: EXPANSION80_PATTERNS.JP_POWER_D,
  PRT_POWER_D: EXPANSION80_PATTERNS.JP_POWER_D,
  PRT_POWER_AM: EXPANSION80_PATTERNS.JP_POWER_AM
};

// Slovenian and Croatian rock and metal. Bright rock strums and sharp metal riffs.
const SLO_PATTERNS = {
  SLO_EM: EXPANSION80_PATTERNS.JP_EM,
  SLO_AM: EXPANSION80_PATTERNS.JP_AM,
  SLO_G: EXPANSION80_PATTERNS.JP_G,
  SLO_D: EXPANSION80_PATTERNS.NWV_D,
  SLO_DM: EXPANSION80_PATTERNS.JP_ALT2,
  SLO_POWER_EM: EXPANSION80_PATTERNS.JP_POWER_EM,
  SLO_POWER_DM: EXPANSION80_PATTERNS.JP_POWER_D,
  SLO_POWER_D: EXPANSION80_PATTERNS.JP_POWER_D,
  SLO_POWER_AM: EXPANSION80_PATTERNS.JP_POWER_AM
};

// Afro-rock and African guitar rock. Rolling open strums and driving riffs.
const AFR_PATTERNS = {
  AFR_EM: EXPANSION80_PATTERNS.JP_EM,
  AFR_AM: EXPANSION80_PATTERNS.JP_AM,
  AFR_G: EXPANSION80_PATTERNS.JP_G,
  AFR_D: EXPANSION80_PATTERNS.NWV_D,
  AFR_DM: EXPANSION80_PATTERNS.JP_ALT2,
  AFR_POWER_EM: EXPANSION80_PATTERNS.JP_POWER_EM,
  AFR_POWER_DM: EXPANSION80_PATTERNS.JP_POWER_D,
  AFR_POWER_D: EXPANSION80_PATTERNS.JP_POWER_D,
  AFR_POWER_AM: EXPANSION80_PATTERNS.JP_POWER_AM
};

// 1960s British blues boom and blues rock. Steady blues strums and raw riffs.
const BLU_PATTERNS = {
  BLU_EM: EXPANSION80_PATTERNS.JP_EM,
  BLU_AM: EXPANSION80_PATTERNS.JP_AM,
  BLU_G: EXPANSION80_PATTERNS.JP_G,
  BLU_D: EXPANSION80_PATTERNS.NWV_D,
  BLU_DM: EXPANSION80_PATTERNS.JP_ALT2,
  BLU_POWER_EM: EXPANSION80_PATTERNS.JP_POWER_EM,
  BLU_POWER_DM: EXPANSION80_PATTERNS.JP_POWER_D,
  BLU_POWER_D: EXPANSION80_PATTERNS.JP_POWER_D,
  BLU_POWER_AM: EXPANSION80_PATTERNS.JP_POWER_AM
};

// Arabic and Middle Eastern rock and metal. Open modal rock and heavy riffs.
const MEA_PATTERNS = {
  MEA_EM: EXPANSION80_PATTERNS.JP_EM,
  MEA_AM: EXPANSION80_PATTERNS.JP_AM,
  MEA_G: EXPANSION80_PATTERNS.JP_G,
  MEA_D: EXPANSION80_PATTERNS.NWV_D,
  MEA_DM: EXPANSION80_PATTERNS.JP_ALT2,
  MEA_POWER_EM: EXPANSION80_PATTERNS.JP_POWER_EM,
  MEA_POWER_DM: EXPANSION80_PATTERNS.JP_POWER_D,
  MEA_POWER_D: EXPANSION80_PATTERNS.JP_POWER_D,
  MEA_POWER_AM: EXPANSION80_PATTERNS.JP_POWER_AM
};

export const EXPANSION81_PATTERNS = {
  ...EXPANSION80_PATTERNS,
  ...PRT_PATTERNS,
  ...SLO_PATTERNS,
  ...AFR_PATTERNS,
  ...BLU_PATTERNS,
  ...MEA_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Portuguese rock and metal
  ['contentores-xutos-and-pontapes', 'Contentores', 'Xutos & Pontapés', 'E minor', 148, 3, 'PRT_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['nao-sou-o-unico-xutos-and-pontapes', 'Não Sou o Único', 'Xutos & Pontapés', 'G major', 140, 3, 'PRT_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['dunas-gnr', 'Dunas', 'GNR', 'A minor', 126, 3, 'PRT_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['efectivamente-gnr', 'Efectivamente', 'GNR', 'E minor', 136, 3, 'PRT_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['cavalos-de-corrida-uhf', 'Cavalos de Corrida', 'UHF', 'D major', 138, 3, 'PRT_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['rua-do-carmo-uhf', 'Rua do Carmo', 'UHF', 'G major', 122, 2, 'PRT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['ouvi-dizer-ornatos-violeta', 'Ouvi Dizer', 'Ornatos Violeta', 'A minor', 116, 3, 'PRT_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['capitao-romance-ornatos-violeta', 'Capitão Romance', 'Ornatos Violeta', 'E minor', 124, 3, 'PRT_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['sete-mares-setima-legiao', 'Sete Mares', 'Sétima Legião', 'G major', 118, 2, 'PRT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['por-quem-nao-esqueci-setima-legiao', 'Por Quem Não Esqueci', 'Sétima Legião', 'D major', 112, 2, 'PRT_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['amor-herois-do-mar', 'Amor', 'Heróis do Mar', 'A minor', 132, 3, 'PRT_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['paixao-herois-do-mar', 'Paixão', 'Heróis do Mar', 'E minor', 128, 3, 'PRT_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['highway-to-glory-tarantula', 'Highway to Glory', 'Tarantula', 'E minor', 150, 4, 'PRT_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['lusitania-tarantula', 'Lusitania', 'Tarantula', 'D major', 142, 4, 'PRT_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['frozen-images-heavenwood', 'Frozen Images', 'Heavenwood', 'D minor', 138, 4, 'PRT_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['heartquake-heavenwood', 'Heartquake', 'Heavenwood', 'E minor', 142, 4, 'PRT_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['dust-the-circle-part-i-process-of-guilt', 'Dust (The Circle Part I)', 'Process of Guilt', 'E minor', 88, 3, 'PRT_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['waves-the-circle-part-ii-process-of-guilt', 'Waves (The Circle Part II)', 'Process of Guilt', 'D minor', 92, 3, 'PRT_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['black-tie-ramp', 'Black Tie', 'Ramp', 'E minor', 178, 4, 'PRT_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['all-men-taste-hell-ramp', 'All Men Taste Hell', 'Ramp', 'D major', 184, 4, 'PRT_POWER_D', 'REP88', 'STD_POWER', 'D A G'],

  // Slovenian and Croatian rock and metal
  ['pot-v-x-siddharta', 'Pot v X', 'Siddharta', 'E minor', 138, 3, 'SLO_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['rave-siddharta', 'Rave', 'Siddharta', 'A minor', 146, 3, 'SLO_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['se-mal-bolj-dol-big-foot-mama', 'Še mal bolj dol', 'Big Foot Mama', 'G major', 136, 3, 'SLO_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['neki-sladkega-big-foot-mama', 'Neki sladkega', 'Big Foot Mama', 'D major', 128, 3, 'SLO_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['pleses-dan-d', 'Plešeš', 'Dan D', 'E minor', 124, 3, 'SLO_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['cas-dan-d', 'Čas', 'Dan D', 'G major', 118, 2, 'SLO_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['the-falsifier-noctiferia', 'The Falsifier', 'Noctiferia', 'D minor', 150, 4, 'SLO_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['i-am-you-noctiferia', 'I Am You', 'Noctiferia', 'E minor', 142, 4, 'SLO_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['the-awakening-eruption', 'The Awakening', 'Eruption', 'E minor', 160, 4, 'SLO_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['worms-eruption', 'Worms', 'Eruption', 'A minor', 172, 4, 'SLO_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['kad-misli-mi-vrludaju-aerodrom', 'Kad misli mi vrludaju', 'Aerodrom', 'G major', 130, 3, 'SLO_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['kraj-tebe-u-tami-aerodrom', 'Kraj tebe u tami', 'Aerodrom', 'D major', 122, 2, 'SLO_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['vrijeme-je-da-se-krene-majke', 'Vrijeme je da se krene', 'Majke', 'E minor', 150, 3, 'SLO_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['mene-ne-zanima-majke', 'Mene ne zanima', 'Majke', 'A minor', 158, 4, 'SLO_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['lutko-moja-takav-sam-ti-ja-osmi-putnik', 'Lutko moja, takav sam ti ja', 'Osmi Putnik', 'A minor', 138, 3, 'SLO_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['ulicna-molitva-osmi-putnik', 'Ulična molitva', 'Osmi Putnik', 'E minor', 146, 4, 'SLO_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['dan-mrak-pips-chips-and-videoclips', 'Dan, mrak', 'Pips, Chips & Videoclips', 'E minor', 132, 3, 'SLO_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['narko-pips-chips-and-videoclips', 'Narko', 'Pips, Chips & Videoclips', 'D major', 140, 3, 'SLO_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['ponocni-lov-pogavranjen', 'Ponoćni Lov', 'Pogavranjen', 'D minor', 152, 4, 'SLO_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['jeziva-susa-pogavranjen', 'Jeziva Suša', 'Pogavranjen', 'E minor', 146, 4, 'SLO_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],

  // Afro-rock and African guitar rock
  ['dancing-time-the-funkees', 'Dancing Time', 'The Funkees', 'A minor', 118, 3, 'AFR_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['abraka-the-funkees', 'Abraka', 'The Funkees', 'E minor', 120, 3, 'AFR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['try-and-love-ofege', 'Try and Love', 'Ofege', 'G major', 104, 2, 'AFR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['gbe-mi-lo-ofege', 'Gbe Mi Lo', 'Ofege', 'E minor', 110, 3, 'AFR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['jailer-asa', 'Jailer', 'Aṣa', 'G major', 102, 2, 'AFR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['bibanke-asa', 'Bibanke', 'Aṣa', 'E minor', 96, 2, 'AFR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['sunshine-day-osibisa', 'Sunshine Day', 'Osibisa', 'D major', 124, 3, 'AFR_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['dance-the-body-music-osibisa', 'Dance the Body Music', 'Osibisa', 'G major', 132, 3, 'AFR_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['love-and-death-ebo-taylor', 'Love and Death', 'Ebo Taylor', 'A minor', 108, 3, 'AFR_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['nga-nga-ebo-taylor', 'Nga Nga', 'Ebo Taylor', 'E minor', 116, 3, 'AFR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['kokrokoo-santrofi', 'Kokrokoo', 'Santrofi', 'G major', 118, 3, 'AFR_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['alewa-santrofi', 'Alewa', 'Santrofi', 'D major', 112, 3, 'AFR_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['ayrak-jano-band', 'Ayrak', 'Jano Band', 'E minor', 138, 4, 'AFR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['yigermal-jano-band', 'Yigermal', 'Jano Band', 'D minor', 132, 4, 'AFR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['awnafin-tamikrest', 'Awnafin', 'Tamikrest', 'E minor', 110, 3, 'AFR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['azawad-tamikrest', 'Azawad', 'Tamikrest', 'A minor', 104, 3, 'AFR_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['introduction-witch', 'Introduction', 'WITCH', 'G major', 124, 3, 'AFR_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['home-town-witch', 'Home Town', 'WITCH', 'D major', 118, 3, 'AFR_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['hi-babe-ngozi-family', 'Hi Babe', 'Ngozi Family', 'E minor', 148, 4, 'AFR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['day-of-judgement-ngozi-family', 'Day of Judgement', 'Ngozi Family', 'A minor', 154, 4, 'AFR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],

  // 1960s British blues boom and blues rock
  ['gotta-move-alexis-korners-blues-incorporated', 'Gotta Move', "Alexis Korner's Blues Incorporated", 'E minor', 116, 3, 'BLU_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['down-town-alexis-korners-blues-incorporated', 'Down Town', "Alexis Korner's Blues Incorporated", 'G major', 108, 2, 'BLU_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['country-line-special-cyril-davies-and-his-rhythm-and-blues-all-stars', 'Country Line Special', 'Cyril Davies & His Rhythm and Blues All-Stars', 'A minor', 132, 3, 'BLU_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['chicago-calling-cyril-davies-and-his-rhythm-and-blues-all-stars', 'Chicago Calling', 'Cyril Davies & His Rhythm and Blues All-Stars', 'E minor', 128, 3, 'BLU_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['molly-andersons-cookery-book-the-artwoods', "Molly Anderson's Cookery Book", 'The Artwoods', 'D major', 120, 3, 'BLU_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['routine-the-artwoods', 'Routine', 'The Artwoods', 'A minor', 114, 2, 'BLU_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['waking-blues-the-groundhogs', 'Waking Blues', 'The Groundhogs', 'E minor', 102, 3, 'BLU_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['man-trouble-the-groundhogs', 'Man Trouble', 'The Groundhogs', 'A minor', 108, 3, 'BLU_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['in-the-land-of-the-few-love-sculpture', 'In the Land of the Few', 'Love Sculpture', 'G major', 126, 3, 'BLU_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['think-of-love-love-sculpture', 'Think of Love', 'Love Sculpture', 'D major', 118, 3, 'BLU_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['blister-on-the-moon-taste', 'Blister on the Moon', 'Taste', 'A minor', 140, 4, 'BLU_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['born-on-the-wrong-side-of-time-taste', 'Born on the Wrong Side of Time', 'Taste', 'E minor', 132, 3, 'BLU_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['dear-jill-blodwyn-pig', 'Dear Jill', 'Blodwyn Pig', 'G major', 112, 2, 'BLU_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['its-only-love-blodwyn-pig', "It's Only Love", 'Blodwyn Pig', 'A minor', 118, 3, 'BLU_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['going-down-this-road-the-climax-chicago-blues-band', 'Going Down This Road', 'The Climax Chicago Blues Band', 'E minor', 124, 3, 'BLU_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['youve-been-drinking-the-climax-chicago-blues-band', "You've Been Drinking", 'The Climax Chicago Blues Band', 'G major', 110, 2, 'BLU_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['big-bear-ffolly-bakerloo', 'Big Bear Ffolly', 'Bakerloo', 'A minor', 136, 4, 'BLU_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['this-worried-feeling-bakerloo', 'This Worried Feeling', 'Bakerloo', 'E minor', 106, 3, 'BLU_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['self-discipline-zoot-moneys-big-roll-band', 'Self-Discipline', "Zoot Money's Big Roll Band", 'D major', 130, 3, 'BLU_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['zoots-sermon-zoot-moneys-big-roll-band', "Zoot's Sermon", "Zoot Money's Big Roll Band", 'G major', 122, 3, 'BLU_G', 'REP88', 'STD_OPEN', 'G D Em C'],

  // Arabic and Middle Eastern rock and metal
  ['gods-wrath-kimaera', "God's Wrath", 'Kimaera', 'D minor', 140, 4, 'MEA_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['ya-beirut-kimaera', 'Ya Beirut', 'Kimaera', 'E minor', 120, 3, 'MEA_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['the-line-of-fear-blaakyum', 'The Line of Fear', 'Blaakyum', 'E minor', 158, 4, 'MEA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['freedom-denied-blaakyum', 'Freedom Denied', 'Blaakyum', 'D minor', 152, 4, 'MEA_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['yekserni-adonis', 'Yekserni', 'Adonis', 'E minor', 136, 3, 'MEA_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['wedyan-adonis', 'Wedyan', 'Adonis', 'A minor', 128, 3, 'MEA_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['city-upon-a-hell-exile', 'City upon a Hell', 'Exile', 'E minor', 176, 4, 'MEA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['earthly-cloak-exile', 'Earthly Cloak', 'Exile', 'A minor', 168, 4, 'MEA_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['gates-of-the-sun-crescent', 'Gates of the Sun', 'Crescent', 'D minor', 172, 4, 'MEA_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['pyramid-slaves-crescent', 'Pyramid Slaves', 'Crescent', 'E minor', 164, 4, 'MEA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['pray-massive-scar-era', 'Pray', 'Massive Scar Era', 'E minor', 146, 4, 'MEA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['comes-around-you-massive-scar-era', 'Comes Around You', 'Massive Scar Era', 'A minor', 138, 4, 'MEA_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['tawdeeh-khebez-dawle', 'Tawdeeh', 'Khebez Dawle', 'A minor', 136, 3, 'MEA_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['betaammer-khebez-dawle', "Beta'ammer", 'Khebez Dawle', 'E minor', 128, 3, 'MEA_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['nabth-al-namrood', 'Nabth', 'Al-Namrood', 'D minor', 160, 4, 'MEA_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['halak-al-namrood', 'Halak', 'Al-Namrood', 'E minor', 150, 4, 'MEA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['paramnesia-lelahell', 'Paramnesia', 'Lelahell', 'D minor', 174, 4, 'MEA_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['ignis-fatuus-lelahell', 'Ignis Fatuus', 'Lelahell', 'E minor', 166, 4, 'MEA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['cyrus-the-great-arsames', 'Cyrus the Great', 'Arsames', 'E minor', 156, 4, 'MEA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['homo-sapiens-arsames', 'Homo Sapiens', 'Arsames', 'A minor', 148, 4, 'MEA_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],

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

export const EXPANSION81_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION81_PATTERNS[pattern];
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

export const EXPANSION81_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
