// Catalog definitions for the 100 songs added in the ninety-second library
// expansion (song batch 90). Spread across five lanes: Deathcore
// (20 songs, 10 bands); Gothic metal (20 songs, 10 bands); acoustic rock and
// unplugged (20 songs, 10 bands); Pakistani rock (20 songs, 10 bands); and
// Cuban rock (20 songs, 10 bands). All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Deathcore. Low, fast power chords with short, tight changes.
const DTH_PATTERNS = {
  DTH_EM: EXPANSION83_PATTERNS.JP_EM,
  DTH_AM: EXPANSION83_PATTERNS.JP_AM,
  DTH_G: EXPANSION83_PATTERNS.JP_G,
  DTH_D: EXPANSION83_PATTERNS.NWV_D,
  DTH_DM: EXPANSION83_PATTERNS.JP_ALT2,
  DTH_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  DTH_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  DTH_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  DTH_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Gothic metal. Dark minor keys, steady riffs and open space.
const GTH_PATTERNS = {
  GTH_EM: EXPANSION83_PATTERNS.JP_EM,
  GTH_AM: EXPANSION83_PATTERNS.JP_AM,
  GTH_G: EXPANSION83_PATTERNS.JP_G,
  GTH_D: EXPANSION83_PATTERNS.NWV_D,
  GTH_DM: EXPANSION83_PATTERNS.JP_ALT2,
  GTH_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  GTH_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  GTH_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  GTH_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Acoustic rock and unplugged. Warm open chords and a clean strum.
const ACR_PATTERNS = {
  ACR_EM: EXPANSION83_PATTERNS.JP_EM,
  ACR_AM: EXPANSION83_PATTERNS.JP_AM,
  ACR_G: EXPANSION83_PATTERNS.JP_G,
  ACR_D: EXPANSION83_PATTERNS.NWV_D,
  ACR_DM: EXPANSION83_PATTERNS.JP_ALT2
};

// Pakistani rock. Open chords with bright, ringing changes.
const PKR_PATTERNS = {
  PKR_EM: EXPANSION83_PATTERNS.JP_EM,
  PKR_AM: EXPANSION83_PATTERNS.JP_AM,
  PKR_G: EXPANSION83_PATTERNS.JP_G,
  PKR_D: EXPANSION83_PATTERNS.NWV_D,
  PKR_DM: EXPANSION83_PATTERNS.JP_ALT2
};

// Cuban rock. Big open chords and full power chords.
const CUB_PATTERNS = {
  CUB_EM: EXPANSION83_PATTERNS.JP_EM,
  CUB_AM: EXPANSION83_PATTERNS.JP_AM,
  CUB_G: EXPANSION83_PATTERNS.JP_G,
  CUB_D: EXPANSION83_PATTERNS.NWV_D,
  CUB_DM: EXPANSION83_PATTERNS.JP_ALT2,
  CUB_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  CUB_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  CUB_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  CUB_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION92_PATTERNS = {
  ...DTH_PATTERNS,
  ...GTH_PATTERNS,
  ...ACR_PATTERNS,
  ...PKR_PATTERNS,
  ...CUB_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Deathcore
  ['eradication-all-shall-perish', 'Eradication', 'All Shall Perish', 'E minor', 180, 4, 'DTH_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['wage-slaves-all-shall-perish', 'Wage Slaves', 'All Shall Perish', 'D minor', 190, 4, 'DTH_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['district-of-misery-oceano', 'District of Misery', 'Oceano', 'D minor', 172, 4, 'DTH_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['a-mandatory-sacrifice-oceano', 'A Mandatory Sacrifice', 'Oceano', 'E minor', 168, 4, 'DTH_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['leech-angelmaker', 'Leech', 'AngelMaker', 'D minor', 176, 4, 'DTH_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['a-dark-omen-angelmaker', 'A Dark Omen', 'AngelMaker', 'E minor', 164, 3, 'DTH_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ["satan-s-upheaval-a-night-in-texas", "Satan's Upheaval", 'A Night in Texas', 'E minor', 195, 4, 'DTH_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['population-extermination-a-night-in-texas', 'Population Extermination', 'A Night in Texas', 'D major', 188, 4, 'DTH_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['nailed-dead-risen-impending-doom', 'Nailed. Dead. Risen.', 'Impending Doom', 'D minor', 170, 4, 'DTH_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['death-will-reign-impending-doom', 'Death Will Reign', 'Impending Doom', 'E minor', 160, 3, 'DTH_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['devour-the-children-molotov-solution', 'Devour the Children', 'Molotov Solution', 'D minor', 186, 4, 'DTH_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['the-golden-tower-molotov-solution', 'The Golden Tower', 'Molotov Solution', 'E minor', 180, 4, 'DTH_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['two-inches-from-a-main-artery-through-the-eyes-of-the-dead', 'Two Inches from a Main Artery', 'Through the Eyes of the Dead', 'E minor', 182, 4, 'DTH_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['skepsis-through-the-eyes-of-the-dead', 'Skepsis', 'Through the Eyes of the Dead', 'A minor', 174, 4, 'DTH_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['antman-the-red-chord', 'Antman', 'The Red Chord', 'D minor', 192, 4, 'DTH_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['black-santa-the-red-chord', 'Black Santa', 'The Red Chord', 'E minor', 184, 4, 'DTH_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['disillusion-in-a-discordant-system-acrania', 'Disillusion in a Discordant System', 'Acrania', 'D minor', 190, 4, 'DTH_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['exterminate-the-liberated-acrania', 'Exterminate the Liberated', 'Acrania', 'E minor', 196, 4, 'DTH_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['blasphemian-infant-annihilator', 'Blasphemian', 'Infant Annihilator', 'D minor', 205, 4, 'DTH_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['three-bastards-infant-annihilator', 'Three Bastards', 'Infant Annihilator', 'E minor', 200, 4, 'DTH_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],

  // Gothic metal
  ['she-dies-draconian', 'She Dies', 'Draconian', 'D minor', 116, 3, 'GTH_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['rivers-between-us-draconian', 'Rivers Between Us', 'Draconian', 'E minor', 108, 2, 'GTH_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['little-angel-charon', 'Little Angel', 'Charon', 'E minor', 132, 3, 'GTH_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['colder-charon', 'Colder', 'Charon', 'A minor', 126, 3, 'GTH_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['new-dawn-entwine', 'New Dawn', 'Entwine', 'E minor', 138, 3, 'GTH_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['bitter-sweet-entwine', 'Bitter Sweet', 'Entwine', 'D minor', 130, 3, 'GTH_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['autumn-harmony-for-my-pain', 'Autumn Harmony', 'For My Pain...', 'A minor', 120, 2, 'GTH_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['queen-misery-for-my-pain', 'Queen Misery', 'For My Pain...', 'D minor', 124, 3, 'GTH_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['illusionate-beseech', 'Illusionate', 'Beseech', 'E minor', 128, 3, 'GTH_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['souls-highway-beseech', 'Souls Highway', 'Beseech', 'D minor', 122, 2, 'GTH_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['when-silence-cries-trail-of-tears', 'When Silence Cries...', 'Trail of Tears', 'A minor', 112, 2, 'GTH_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['splendid-coma-visions-trail-of-tears', 'Splendid Coma Visions', 'Trail of Tears', 'E minor', 118, 3, 'GTH_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['sons-of-riddermark-battlelore', 'Sons of Riddermark', 'Battlelore', 'E minor', 148, 3, 'GTH_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['the-curse-of-the-kings-battlelore', 'The Curse of the Kings', 'Battlelore', 'D minor', 142, 3, 'GTH_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['another-return-midnattsol', 'Another Return', 'Midnattsol', 'E minor', 136, 3, 'GTH_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['en-natt-i-nord-midnattsol', 'En Natt i Nord', 'Midnattsol', 'D minor', 108, 2, 'GTH_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['lifelong-hope-macbeth', 'Lifelong Hope', 'Macbeth', 'D minor', 140, 3, 'GTH_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['miss-murderess-macbeth', 'Miss Murderess', 'Macbeth', 'E minor', 146, 3, 'GTH_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['copycat-lacrimosa', 'Copycat', 'Lacrimosa', 'D minor', 128, 3, 'GTH_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['alles-luge-lacrimosa', 'Alles Lüge', 'Lacrimosa', 'E minor', 134, 3, 'GTH_EM', 'REP90', 'STD_MIX', 'Em C G D'],

  // Acoustic rock and unplugged
  ['the-general-dispatch', 'The General', 'Dispatch', 'G major', 104, 2, 'ACR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['two-coins-dispatch', 'Two Coins', 'Dispatch', 'D major', 96, 2, 'ACR_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['shattered-turn-the-car-around-o-a-r', 'Shattered (Turn the Car Around)', 'O.A.R.', 'G major', 84, 2, 'ACR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['crazy-game-of-poker-o-a-r', 'Crazy Game of Poker', 'O.A.R.', 'D major', 92, 2, 'ACR_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['all-for-you-sister-hazel', 'All for You', 'Sister Hazel', 'G major', 108, 2, 'ACR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['change-your-mind-sister-hazel', 'Change Your Mind', 'Sister Hazel', 'D major', 100, 2, 'ACR_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['collide-howie-day', 'Collide', 'Howie Day', 'E minor', 92, 2, 'ACR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['she-says-howie-day', 'She Says', 'Howie Day', 'G major', 98, 2, 'ACR_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['trouble-ray-lamontagne', 'Trouble', 'Ray LaMontagne', 'D minor', 74, 2, 'ACR_DM', 'REP80', 'STD_OPEN', 'Dm F C G'],
  ['you-are-the-best-thing-ray-lamontagne', 'You Are the Best Thing', 'Ray LaMontagne', 'G major', 86, 2, 'ACR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ["ain-t-no-reason-brett-dennen", "Ain't No Reason", 'Brett Dennen', 'G major', 96, 2, 'ACR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['make-you-crazy-brett-dennen', 'Make You Crazy', 'Brett Dennen', 'D major', 102, 3, 'ACR_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['falling-slowly-glen-hansard', 'Falling Slowly', 'Glen Hansard', 'A minor', 76, 2, 'ACR_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ["when-your-mind-s-made-up-glen-hansard", "When Your Mind's Made Up", 'Glen Hansard', 'E minor', 88, 3, 'ACR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['heartbeats-jose-gonzalez', 'Heartbeats', 'José González', 'A minor', 104, 3, 'ACR_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['crosses-jose-gonzalez', 'Crosses', 'José González', 'E minor', 98, 2, 'ACR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['let-her-go-passenger', 'Let Her Go', 'Passenger', 'D minor', 76, 2, 'ACR_DM', 'REP80', 'STD_OPEN', 'Dm F C G'],
  ['scare-away-the-dark-passenger', 'Scare Away the Dark', 'Passenger', 'G major', 92, 3, 'ACR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['she-is-love-parachute', 'She Is Love', 'Parachute', 'G major', 110, 2, 'ACR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['forever-and-always-parachute', 'Forever and Always', 'Parachute', 'D major', 106, 2, 'ACR_D', 'REP80', 'STD_OPEN', 'D A G'],

  // Pakistani rock
  ['aadat-jal', 'Aadat', 'Jal', 'E minor', 92, 3, 'PKR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['kash-yeh-pal-jal', 'Kash Yeh Pal', 'Jal', 'D major', 104, 3, 'PKR_D', 'REP80', 'STD_MIX', 'D A G'],
  ['humein-aazma-entity-paradigm', 'Humein Aazma', 'Entity Paradigm', 'D minor', 118, 3, 'PKR_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['hamesha-entity-paradigm', 'Hamesha', 'Entity Paradigm', 'E minor', 110, 3, 'PKR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['suno-ke-main-hoon-jawan-noori', 'Suno Ke Main Hoon Jawan', 'Noori', 'G major', 124, 3, 'PKR_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['dil-ki-kasam-noori', 'Dil Ki Kasam', 'Noori', 'D major', 112, 3, 'PKR_D', 'REP90', 'STD_MIX', 'D A G'],
  ['na-jaane-kyun-aaroh', 'Na Jaane Kyun', 'Aaroh', 'E minor', 98, 2, 'PKR_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['bina-mahi-aaroh', 'Bina Mahi', 'Aaroh', 'A minor', 106, 3, 'PKR_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['aankhon-ke-saagar-fuzon', 'Aankhon Ke Saagar', 'Fuzön', 'D minor', 114, 3, 'PKR_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['mahi-fuzon', 'Mahi', 'Fuzön', 'G major', 108, 3, 'PKR_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['laiyan-laiyan-call', 'Laiyan Laiyan', 'Call', 'E minor', 128, 3, 'PKR_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['jilawatan-call', 'Jilawatan', 'Call', 'D minor', 122, 3, 'PKR_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['malangi-roxen', 'Malangi', 'Roxen', 'D major', 116, 3, 'PKR_D', 'REP90', 'STD_MIX', 'D A G'],
  ['bujh-hai-gaya-roxen', 'Bujh Hai Gaya', 'Roxen', 'A minor', 104, 3, 'PKR_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['umeed-qayaas', 'Umeed', 'Qayaas', 'E minor', 132, 4, 'PKR_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['pukaar-qayaas', 'Pukaar', 'Qayaas', 'D minor', 126, 3, 'PKR_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['sanwal-mekaal-hasan-band', 'Sanwal', 'Mekaal Hasan Band', 'G major', 94, 3, 'PKR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['sajan-mekaal-hasan-band', 'Sajan', 'Mekaal Hasan Band', 'D major', 100, 3, 'PKR_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['din-dhalay-bayaan', 'Din Dhalay', 'Bayaan', 'A minor', 90, 2, 'PKR_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['nahin-milta-bayaan', 'Nahin Milta', 'Bayaan', 'E minor', 96, 2, 'PKR_EM', 'REP80', 'STD_OPEN', 'Em C G D'],

  // Cuban rock
  ['marginal-paisaje-con-rio', 'Marginal', 'Paisaje con Río', 'E minor', 140, 4, 'CUB_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['pais-de-cristal-paisaje-con-rio', 'País de Cristal', 'Paisaje con Río', 'D minor', 132, 3, 'CUB_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['cuba-en-rebelion-escape', 'Cuba en Rebelión', 'Escape', 'D minor', 156, 4, 'CUB_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['ahora-o-nunca-escape', 'Ahora o Nunca', 'Escape', 'E minor', 150, 4, 'CUB_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['diablo-al-infierno-zeus', 'Diablo al Infierno', 'Zeus', 'E minor', 148, 4, 'CUB_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['el-renacer-de-los-muertos-zeus', 'El Renacer de los Muertos', 'Zeus', 'D minor', 142, 4, 'CUB_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['la-buena-onda-moneda-dura', 'La Buena Onda', 'Moneda Dura', 'G major', 120, 3, 'CUB_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['sin-hablar-moneda-dura', 'Sin Hablar', 'Moneda Dura', 'D minor', 112, 3, 'CUB_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['horizonte-anima-mundi', 'Horizonte', 'Anima Mundi', 'D major', 108, 3, 'CUB_D', 'REP90', 'STD_MIX', 'D A G'],
  ['we-are-the-light-anima-mundi', 'We Are the Light', 'Anima Mundi', 'G major', 104, 3, 'CUB_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['bacalao-con-pan-irakere', 'Bacalao con Pan', 'Irakere', 'A minor', 132, 4, 'CUB_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['juana-1600-irakere', 'Juana 1600', 'Irakere', 'D minor', 138, 4, 'CUB_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['septimo-cielo-athanai', 'Séptimo Cielo', 'Athanai', 'E minor', 124, 3, 'CUB_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['hora-athanai', 'Hora', 'Athanai', 'D minor', 130, 3, 'CUB_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['incomunicados-tesis-de-menta', 'Incomunicados', 'Tesis de Menta', 'E minor', 152, 4, 'CUB_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['soltando-amarras-tesis-de-menta', 'Soltando Amarras', 'Tesis de Menta', 'A minor', 146, 4, 'CUB_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['gritando-chlover', 'Gritando', 'Chlover', 'D minor', 160, 4, 'CUB_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['rabia-de-puro-concreto-chlover', 'Rabia de Puro Concreto', 'Chlover', 'E minor', 164, 4, 'CUB_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['nostalgia-los-locos-tristes', 'Nostalgia', 'Los Locos Tristes', 'A minor', 100, 2, 'CUB_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['naufragio-los-locos-tristes', 'Naufragio', 'Los Locos Tristes', 'D minor', 96, 2, 'CUB_DM', 'REP80', 'STD_MIX', 'Dm F C G']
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

export const EXPANSION92_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION92_PATTERNS[pattern];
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

export const EXPANSION92_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
