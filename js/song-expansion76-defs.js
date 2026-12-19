// Catalog definitions for the 100 songs added in the seventy-sixth library
// expansion (song batch 74). Spread across five lanes: Swedish rock and metal
// (20 songs, 10 bands); heartland rock and roots rock (20 songs, 10 bands);
// Italian rock and metal (20 songs, 10 bands); Polish and Eastern European
// rock and metal (20 songs, 10 bands); and Spanish rock and metal (20 songs,
// 10 bands). All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION75_PATTERNS } from './song-expansion75-defs.js';

// Swedish rock and metal. Bright hooks, hard rock strums and heavy power chords.
const SWE_PATTERNS = {
  SWE_EM: EXPANSION75_PATTERNS.JP_EM,
  SWE_AM: EXPANSION75_PATTERNS.JP_AM,
  SWE_G: EXPANSION75_PATTERNS.JP_G,
  SWE_D: EXPANSION75_PATTERNS.NWV_D,
  SWE_DM: EXPANSION75_PATTERNS.JP_ALT2,
  SWE_POWER_EM: EXPANSION75_PATTERNS.JP_POWER_EM,
  SWE_POWER_D: EXPANSION75_PATTERNS.JP_POWER_D
};

// Heartland rock and roots rock. Open chords, steady strums and road songs.
const HRT_PATTERNS = {
  HRT_EM: EXPANSION75_PATTERNS.JP_EM,
  HRT_AM: EXPANSION75_PATTERNS.JP_AM,
  HRT_G: EXPANSION75_PATTERNS.JP_G,
  HRT_D: EXPANSION75_PATTERNS.NWV_D
};

// Italian rock and metal. Warm open changes, dramatic strums and fast power chords.
const ITA_PATTERNS = {
  ITA_EM: EXPANSION75_PATTERNS.JP_EM,
  ITA_AM: EXPANSION75_PATTERNS.JP_AM,
  ITA_G: EXPANSION75_PATTERNS.JP_G,
  ITA_D: EXPANSION75_PATTERNS.NWV_D,
  ITA_DM: EXPANSION75_PATTERNS.JP_ALT2,
  ITA_POWER_EM: EXPANSION75_PATTERNS.JP_POWER_EM,
  ITA_POWER_D: EXPANSION75_PATTERNS.JP_POWER_D
};

// Polish and Eastern European rock and metal. Rock strums, cold wave and heavy riffs.
const POL_PATTERNS = {
  POL_EM: EXPANSION75_PATTERNS.JP_EM,
  POL_AM: EXPANSION75_PATTERNS.JP_AM,
  POL_G: EXPANSION75_PATTERNS.JP_G,
  POL_D: EXPANSION75_PATTERNS.NWV_D,
  POL_DM: EXPANSION75_PATTERNS.JP_ALT2,
  POL_POWER_EM: EXPANSION75_PATTERNS.JP_POWER_EM,
  POL_POWER_D: EXPANSION75_PATTERNS.JP_POWER_D
};

// Spanish rock and metal. Bright open rock, punk speed and folk metal power.
const ESP_PATTERNS = {
  ESP_EM: EXPANSION75_PATTERNS.JP_EM,
  ESP_AM: EXPANSION75_PATTERNS.JP_AM,
  ESP_G: EXPANSION75_PATTERNS.JP_G,
  ESP_D: EXPANSION75_PATTERNS.NWV_D,
  ESP_DM: EXPANSION75_PATTERNS.JP_ALT2,
  ESP_POWER_EM: EXPANSION75_PATTERNS.JP_POWER_EM,
  ESP_POWER_D: EXPANSION75_PATTERNS.JP_POWER_D,
  ESP_POWER_AM: EXPANSION75_PATTERNS.JP_POWER_AM
};

export const EXPANSION76_PATTERNS = {
  ...EXPANSION75_PATTERNS,
  ...SWE_PATTERNS,
  ...HRT_PATTERNS,
  ...ITA_PATTERNS,
  ...POL_PATTERNS,
  ...ESP_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Swedish rock and metal
  ['by-the-grace-of-god-the-hellacopters', 'By the Grace of God', 'The Hellacopters', 'G major', 148, 3, 'SWE_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['carry-me-home-the-hellacopters', 'Carry Me Home', 'The Hellacopters', 'D major', 152, 3, 'SWE_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['living-in-america-the-sounds', 'Living in America', 'The Sounds', 'E minor', 152, 3, 'SWE_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['painted-by-numbers-the-sounds', 'Painted by Numbers', 'The Sounds', 'A minor', 144, 3, 'SWE_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['the-state-im-in-the-ark', "The State I'm In", 'The Ark', 'D major', 132, 3, 'SWE_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['calleth-you-cometh-i-the-ark', 'Calleth You, Cometh I', 'The Ark', 'G major', 128, 3, 'SWE_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['double-nature-mustasch', 'Double Nature', 'Mustasch', 'E minor', 150, 4, 'SWE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['bring-me-everyone-mustasch', 'Bring Me Everyone', 'Mustasch', 'D minor', 156, 4, 'SWE_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['drop-dead-cynical-amaranthe', 'Drop Dead Cynical', 'Amaranthe', 'E minor', 130, 3, 'SWE_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['the-nexus-amaranthe', 'The Nexus', 'Amaranthe', 'A minor', 128, 3, 'SWE_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['minus-celsius-backyard-babies', 'Minus Celsius', 'Backyard Babies', 'D major', 154, 4, 'SWE_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['brand-new-hate-backyard-babies', 'Brand New Hate', 'Backyard Babies', 'A minor', 148, 4, 'SWE_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['shoreline-broder-daniel', 'Shoreline', 'Broder Daniel', 'E minor', 136, 3, 'SWE_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['when-we-were-winning-broder-daniel', 'When We Were Winning', 'Broder Daniel', 'G major', 142, 3, 'SWE_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['curly-sue-takida', 'Curly Sue', 'Takida', 'D minor', 124, 2, 'SWE_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['bury-the-lies-takida', 'Bury the Lies', 'Takida', 'E minor', 132, 3, 'SWE_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['very-loud-shout-out-louds', 'Very Loud', 'Shout Out Louds', 'G major', 126, 3, 'SWE_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['please-please-please-shout-out-louds', 'Please Please Please', 'Shout Out Louds', 'D major', 118, 2, 'SWE_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['financial-declaration-union-carbide-productions', 'Financial Declaration', 'Union Carbide Productions', 'A minor', 140, 3, 'SWE_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['born-in-a-womb-union-carbide-productions', 'Born in a Womb', 'Union Carbide Productions', 'E minor', 144, 4, 'SWE_EM', 'REP88', 'STD_MIX', 'Em C G D'],

  // Heartland rock and roots rock
  ['born-to-run-bruce-springsteen', 'Born to Run', 'Bruce Springsteen', 'G major', 148, 3, 'HRT_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['dancing-in-the-dark-bruce-springsteen', 'Dancing in the Dark', 'Bruce Springsteen', 'D major', 136, 3, 'HRT_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['have-a-little-faith-in-me-john-hiatt', 'Have a Little Faith in Me', 'John Hiatt', 'G major', 78, 2, 'HRT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['drive-south-john-hiatt', 'Drive South', 'John Hiatt', 'D major', 124, 3, 'HRT_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['guitar-town-steve-earle', 'Guitar Town', 'Steve Earle', 'G major', 146, 3, 'HRT_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['copperhead-road-steve-earle', 'Copperhead Road', 'Steve Earle', 'E minor', 132, 4, 'HRT_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['passionate-kisses-lucinda-williams', 'Passionate Kisses', 'Lucinda Williams', 'D major', 128, 3, 'HRT_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['car-wheels-on-a-gravel-road-lucinda-williams', 'Car Wheels on a Gravel Road', 'Lucinda Williams', 'G major', 96, 2, 'HRT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['blue-the-jayhawks', 'Blue', 'The Jayhawks', 'G major', 112, 2, 'HRT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['waiting-for-the-sun-the-jayhawks', 'Waiting for the Sun', 'The Jayhawks', 'D major', 120, 3, 'HRT_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['whiskey-bottle-uncle-tupelo', 'Whiskey Bottle', 'Uncle Tupelo', 'G major', 108, 2, 'HRT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['screen-door-uncle-tupelo', 'Screen Door', 'Uncle Tupelo', 'D major', 116, 2, 'HRT_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['stuck-between-stations-the-hold-steady', 'Stuck Between Stations', 'The Hold Steady', 'E minor', 148, 4, 'HRT_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['sequestered-in-memphis-the-hold-steady', 'Sequestered in Memphis', 'The Hold Steady', 'D major', 138, 3, 'HRT_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['cover-me-up-jason-isbell', 'Cover Me Up', 'Jason Isbell', 'G major', 82, 2, 'HRT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['24-frames-jason-isbell', '24 Frames', 'Jason Isbell', 'D major', 132, 3, 'HRT_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['6th-avenue-heartache-the-wallflowers', '6th Avenue Heartache', 'The Wallflowers', 'G major', 118, 3, 'HRT_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['one-headlight-the-wallflowers', 'One Headlight', 'The Wallflowers', 'D major', 108, 3, 'HRT_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['s-o-b-nathaniel-rateliff-and-the-night-sweats', 'S.O.B.', 'Nathaniel Rateliff & The Night Sweats', 'E minor', 128, 3, 'HRT_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['i-need-never-get-old-nathaniel-rateliff-and-the-night-sweats', 'I Need Never Get Old', 'Nathaniel Rateliff & The Night Sweats', 'A minor', 138, 4, 'HRT_AM', 'REP88', 'STD_MIX', 'Am F C G'],

  // Italian rock and metal
  ['impressioni-di-settembre-premiata-forneria-marconi', 'Impressioni di settembre', 'Premiata Forneria Marconi', 'E minor', 112, 3, 'ITA_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['la-carrozza-di-hans-premiata-forneria-marconi', 'La carrozza di Hans', 'Premiata Forneria Marconi', 'A minor', 108, 3, 'ITA_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['io-sono-nato-libero-banco-del-mutuo-soccorso', 'Io sono nato libero', 'Banco del Mutuo Soccorso', 'D minor', 104, 3, 'ITA_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['non-mi-rompete-banco-del-mutuo-soccorso', 'Non mi rompete', 'Banco del Mutuo Soccorso', 'G major', 116, 2, 'ITA_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['sguardo-verso-il-cielo-le-orme', 'Sguardo verso il cielo', 'Le Orme', 'E minor', 102, 2, 'ITA_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['gioco-di-bimba-le-orme', 'Gioco di bimba', 'Le Orme', 'D major', 110, 2, 'ITA_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['vita-spericolata-vasco-rossi', 'Vita spericolata', 'Vasco Rossi', 'D major', 136, 3, 'ITA_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['albachiara-vasco-rossi', 'Albachiara', 'Vasco Rossi', 'G major', 132, 3, 'ITA_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['senza-una-donna-zucchero', 'Senza una donna', 'Zucchero', 'E minor', 98, 2, 'ITA_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['diamante-zucchero', 'Diamante', 'Zucchero', 'G major', 104, 2, 'ITA_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['certe-notti-ligabue', 'Certe notti', 'Ligabue', 'D major', 132, 3, 'ITA_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['balliamo-sul-mondo-ligabue', 'Balliamo sul mondo', 'Ligabue', 'G major', 124, 3, 'ITA_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['rusty-verdena', 'Rusty', 'Verdena', 'E minor', 148, 4, 'ITA_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['angelo-verdena', 'Angelo', 'Verdena', 'D minor', 142, 3, 'ITA_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['luce-tramonti-a-nord-est-elisa', 'Luce (tramonti a nord est)', 'Elisa', 'E minor', 110, 3, 'ITA_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['una-poesia-anche-per-te-elisa', 'Una poesia anche per te', 'Elisa', 'D major', 116, 2, 'ITA_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['mama-mae-negrita', 'Mama maè', 'Negrita', 'A minor', 142, 4, 'ITA_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['rotolando-verso-sud-negrita', 'Rotolando verso sud', 'Negrita', 'G major', 136, 3, 'ITA_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['the-violation-fleshgod-apocalypse', 'The Violation', 'Fleshgod Apocalypse', 'E minor', 164, 4, 'ITA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['epilogue-fleshgod-apocalypse', 'Epilogue', 'Fleshgod Apocalypse', 'D minor', 168, 4, 'ITA_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Polish and Eastern European rock and metal
  ['whisky-dzem', 'Whisky', 'Dżem', 'G major', 104, 2, 'POL_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['czerwony-jak-ceg-a-dzem', 'Czerwony jak cegła', 'Dżem', 'A minor', 112, 3, 'POL_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['wciaz-bardziej-obcy-lady-pank', 'Wciąż bardziej obcy', 'Lady Pank', 'E minor', 132, 3, 'POL_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['mniej-niz-zero-lady-pank', 'Mniej niż zero', 'Lady Pank', 'D major', 136, 3, 'POL_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['autobiografia-perfect', 'Autobiografia', 'Perfect', 'G major', 118, 3, 'POL_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['niepokonani-perfect', 'Niepokonani', 'Perfect', 'D major', 128, 3, 'POL_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['kocham-cie-kochanie-moje-maanam', 'Kocham cię kochanie moje', 'Maanam', 'A minor', 140, 3, 'POL_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['sza-niebieskich-cia-maanam', 'Szał niebieskich ciał', 'Maanam', 'E minor', 138, 3, 'POL_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['51-tsa', '51', 'TSA', 'E minor', 156, 4, 'POL_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['cybermetal-tsa', 'Cybermetal', 'TSA', 'D minor', 160, 4, 'POL_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['polska-kult', 'Polska', 'Kult', 'E minor', 148, 4, 'POL_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['arahja-kult', 'Arahja', 'Kult', 'A minor', 144, 3, 'POL_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['d-ugosc-dzwieku-samotnosci-myslovitz', 'Długość dźwięku samotności', 'Myslovitz', 'G major', 108, 2, 'POL_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['peggy-brown-myslovitz', 'Peggy Brown', 'Myslovitz', 'D major', 112, 2, 'POL_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['conceiving-you-riverside', 'Conceiving You', 'Riverside', 'E minor', 116, 3, 'POL_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['the-depth-of-self-delusion-riverside', 'The Depth of Self-Delusion', 'Riverside', 'D minor', 120, 3, 'POL_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['life-is-life-laibach', 'Life Is Life', 'Laibach', 'E minor', 130, 3, 'POL_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['geburt-einer-nation-laibach', 'Geburt einer Nation', 'Laibach', 'A minor', 136, 4, 'POL_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['gyongyhaju-lany-omega', 'Gyöngyhajú lány', 'Omega', 'D major', 118, 2, 'POL_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['petroleum-lampa-omega', 'Petróleum lámpa', 'Omega', 'G major', 124, 3, 'POL_G', 'REP88', 'STD_OPEN', 'G D Em C'],

  // Spanish rock and metal
  ['ama-y-ensancha-el-alma-extremoduro', 'Ama y ensancha el alma', 'Extremoduro', 'D major', 138, 3, 'ESP_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['la-vereda-de-la-puerta-de-atras-extremoduro', 'La vereda de la puerta de atrás', 'Extremoduro', 'E minor', 146, 4, 'ESP_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['un-abecedario-sin-letras-platero-y-tu', 'Un abecedario sin letras', 'Platero y Tú', 'G major', 148, 4, 'ESP_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['el-roce-de-tu-cuerpo-platero-y-tu', 'El roce de tu cuerpo', 'Platero y Tú', 'A minor', 140, 3, 'ESP_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['bailare-sobre-tu-tumba-siniestro-total', 'Bailaré sobre tu tumba', 'Siniestro Total', 'D major', 160, 3, 'ESP_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['ayatollah-siniestro-total', 'Ayatollah', 'Siniestro Total', 'E minor', 156, 4, 'ESP_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['no-hay-tregua-barricada', 'No hay tregua', 'Barricada', 'A minor', 154, 4, 'ESP_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['rojo-barricada', 'Rojo', 'Barricada', 'E minor', 148, 3, 'ESP_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['agradecido-rosendo', 'Agradecido', 'Rosendo', 'G major', 126, 3, 'ESP_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['maneras-de-vivir-rosendo', 'Maneras de vivir', 'Rosendo', 'D major', 132, 3, 'ESP_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['molinos-de-viento-mago-de-oz', 'Molinos de viento', 'Mago de Oz', 'E minor', 156, 4, 'ESP_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['fiesta-pagana-mago-de-oz', 'Fiesta pagana', 'Mago de Oz', 'A minor', 160, 4, 'ESP_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['pegaso-tierra-santa', 'Pegaso', 'Tierra Santa', 'D minor', 158, 4, 'ESP_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['la-cancion-del-pirata-tierra-santa', 'La canción del pirata', 'Tierra Santa', 'E minor', 162, 4, 'ESP_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['ji-ji-ji-patricio-rey-y-sus-redonditos-de-ricota', 'Ji Ji Ji', 'Patricio Rey y sus Redonditos de Ricota', 'E minor', 140, 3, 'ESP_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['la-bestia-pop-patricio-rey-y-sus-redonditos-de-ricota', 'La bestia pop', 'Patricio Rey y sus Redonditos de Ricota', 'A minor', 146, 4, 'ESP_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['salve-la-polla-records', 'Salve', 'La Polla Records', 'D major', 172, 3, 'ESP_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['no-somos-nada-la-polla-records', 'No somos nada', 'La Polla Records', 'E minor', 168, 4, 'ESP_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['serenade-dover', 'Serenade', 'Dover', 'D minor', 148, 4, 'ESP_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['cherry-lee-dover', 'Cherry Lee', 'Dover', 'A minor', 144, 3, 'ESP_AM', 'REP88', 'STD_MIX', 'Am F C G'],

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

export const EXPANSION76_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION76_PATTERNS[pattern];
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

export const EXPANSION76_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
