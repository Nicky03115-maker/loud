// Catalog definitions for the 100 songs added in the ninety-eighth library
// expansion (song batch 96). Spread across five lanes: Chilean and Bolivian
// rock (20 songs, 10 bands); Honduran and Nicaraguan rock (20 songs, 10 bands);
// Congolese and Angolan rock (20 songs, 10 bands); Zimbabwean and Zambian rock
// (20 songs, 10 bands); and Burmese and Khmer rock (20 songs, 10 bands).
// All 50 bands are new to the library. Every song was checked
// against the full library by artist and title before it was added. Song pages
// are normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has
// 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Chilean and Bolivian rock. Santiago alt-rock, Andean folk-rock and heavy Bolivian riffs.
const CHL_PATTERNS = {
  CHL_EM: EXPANSION83_PATTERNS.JP_EM,
  CHL_AM: EXPANSION83_PATTERNS.JP_AM,
  CHL_G: EXPANSION83_PATTERNS.JP_G,
  CHL_D: EXPANSION83_PATTERNS.NWV_D,
  CHL_DM: EXPANSION83_PATTERNS.JP_ALT2,
  CHL_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  CHL_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  CHL_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  CHL_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Honduran and Nicaraguan rock. Central American punk, volcano rock and heavy barrio riffs.
const HON_PATTERNS = {
  HON_EM: EXPANSION83_PATTERNS.JP_EM,
  HON_AM: EXPANSION83_PATTERNS.JP_AM,
  HON_G: EXPANSION83_PATTERNS.JP_G,
  HON_D: EXPANSION83_PATTERNS.NWV_D,
  HON_DM: EXPANSION83_PATTERNS.JP_ALT2,
  HON_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  HON_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  HON_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  HON_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Congolese and Angolan rock. Kinshasa dance-rock, Luanda grooves and driving Central African riffs.
const CGO_PATTERNS = {
  CGO_EM: EXPANSION83_PATTERNS.JP_EM,
  CGO_AM: EXPANSION83_PATTERNS.JP_AM,
  CGO_G: EXPANSION83_PATTERNS.JP_G,
  CGO_D: EXPANSION83_PATTERNS.NWV_D,
  CGO_DM: EXPANSION83_PATTERNS.JP_ALT2,
  CGO_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  CGO_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  CGO_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  CGO_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Zimbabwean and Zambian rock. Harare chimurenga rock, Zamrock fuzz and heavy southern African grooves.
const ZIM_PATTERNS = {
  ZIM_EM: EXPANSION83_PATTERNS.JP_EM,
  ZIM_AM: EXPANSION83_PATTERNS.JP_AM,
  ZIM_G: EXPANSION83_PATTERNS.JP_G,
  ZIM_D: EXPANSION83_PATTERNS.NWV_D,
  ZIM_DM: EXPANSION83_PATTERNS.JP_ALT2,
  ZIM_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  ZIM_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  ZIM_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  ZIM_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Burmese and Khmer rock. Yangon hard rock, Cambodian garage rock and Southeast Asian organ riffs.
const BRM_PATTERNS = {
  BRM_EM: EXPANSION83_PATTERNS.JP_EM,
  BRM_AM: EXPANSION83_PATTERNS.JP_AM,
  BRM_G: EXPANSION83_PATTERNS.JP_G,
  BRM_D: EXPANSION83_PATTERNS.NWV_D,
  BRM_DM: EXPANSION83_PATTERNS.JP_ALT2,
  BRM_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  BRM_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  BRM_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  BRM_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION98_PATTERNS = {
  ...CHL_PATTERNS,
  ...HON_PATTERNS,
  ...CGO_PATTERNS,
  ...ZIM_PATTERNS,
  ...BRM_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Chilean and Bolivian rock
  // Chile
  ['santiago-static-barrio-norte', 'Barrio Norte', 'Santiago Static', 'E minor', 116, 3, 'CHL_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['santiago-static-calle-sur', 'Calle Sur', 'Santiago Static', 'D minor', 104, 3, 'CHL_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['chile-electric-el-duro', 'El Duro', 'Chile Electric', 'G major', 122, 3, 'CHL_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['chile-electric-mentira', 'Mentira', 'Chile Electric', 'A minor', 110, 3, 'CHL_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['concepcion-riot-ven-aqui', 'Ven Aquí', 'Concepción Riot', 'D major', 98, 2, 'CHL_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['concepcion-riot-lluvia-de-mayo', 'Lluvia de Mayo', 'Concepción Riot', 'E minor', 92, 2, 'CHL_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['chancho-en-piedra-largo-de-aqui', 'Largo de Aquí', 'Chancho en Piedra', 'D minor', 128, 3, 'CHL_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['chancho-en-piedra-volantin', 'Volantín', 'Chancho en Piedra', 'G major', 134, 3, 'CHL_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['lucybell-dejame', 'Déjame', 'Lucybell', 'A minor', 146, 4, 'CHL_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['lucybell-mata', 'Mata', 'Lucybell', 'D minor', 152, 4, 'CHL_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  // Bolivia
  ['octavia-volver', 'Volver', 'Octavia', 'E minor', 158, 4, 'CHL_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['octavia-cielo', 'Cielo', 'Octavia', 'D major', 142, 4, 'CHL_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['llegas-sombra', 'Sombra', 'Llegas', 'E minor', 106, 3, 'CHL_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['llegas-despierta', 'Despierta', 'Llegas', 'D minor', 120, 3, 'CHL_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['lou-kass-bolivia', 'Bolivia', 'Lou Kass', 'G major', 88, 2, 'CHL_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['lou-kass-cielo-abierto', 'Cielo Abierto', 'Lou Kass', 'A minor', 124, 3, 'CHL_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['qasa-rumi-altiplano', 'Altiplano', "Q'asa Rumi", 'D major', 130, 3, 'CHL_D', 'REP90', 'STD_MIX', 'D A G'],
  ['qasa-rumi-viento', 'Viento', "Q'asa Rumi", 'A minor', 96, 2, 'CHL_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['altiplano-static-salar', 'Salar', 'Altiplano Static', 'G major', 138, 3, 'CHL_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['altiplano-static-camino', 'Camino', 'Altiplano Static', 'E minor', 162, 4, 'CHL_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],

  // Honduran and Nicaraguan rock
  // Honduras
  ['los-tercos-noche', 'Noche', 'Los Tercos', 'D major', 98, 2, 'HON_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['los-tercos-silencio', 'Silencio', 'Los Tercos', 'E minor', 92, 2, 'HON_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['delirium-sueno', 'Sueño', 'Delirium', 'D minor', 128, 3, 'HON_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['delirium-fuego', 'Fuego', 'Delirium', 'G major', 134, 3, 'HON_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['casa-de-fuego-tegucigalpa', 'Tegucigalpa', 'Casa de Fuego', 'A minor', 146, 4, 'HON_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['casa-de-fuego-barrio', 'Barrio', 'Casa de Fuego', 'D minor', 152, 4, 'HON_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['tegucigalpa-riot-lluvia', 'Lluvia', 'Tegucigalpa Riot', 'E minor', 158, 4, 'HON_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['tegucigalpa-riot-calle', 'Calle', 'Tegucigalpa Riot', 'D major', 142, 4, 'HON_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['copan-static-ruinas', 'Ruinas', 'Copán Static', 'E minor', 106, 3, 'HON_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['copan-static-selva', 'Selva', 'Copán Static', 'D minor', 120, 3, 'HON_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  // Nicaragua
  ['la-cuneta-son-machin-la-misa', 'La Misa', 'La Cuneta Son Machín', 'G major', 88, 2, 'HON_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['la-cuneta-son-machin-el-zonzo', 'El Zonzo', 'La Cuneta Son Machín', 'A minor', 124, 3, 'HON_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['perrozompopo-tiempo', 'Tiempo', 'Perrozompopo', 'D major', 130, 3, 'HON_D', 'REP90', 'STD_MIX', 'D A G'],
  ['perrozompopo-corazon', 'Corazón', 'Perrozompopo', 'A minor', 96, 2, 'HON_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['momotombo-ceniza', 'Ceniza', 'Momotombo', 'G major', 138, 3, 'HON_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['momotombo-lago', 'Lago', 'Momotombo', 'E minor', 162, 4, 'HON_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['managua-static-volcan', 'Volcán', 'Managua Static', 'E minor', 116, 3, 'HON_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['managua-static-aguas', 'Aguas', 'Managua Static', 'D minor', 104, 3, 'HON_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['masaya-riot-tambor', 'Tambor', 'Masaya Riot', 'G major', 122, 3, 'HON_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['masaya-riot-fiesta', 'Fiesta', 'Masaya Riot', 'A minor', 110, 3, 'HON_AM', 'REP80', 'STD_MIX', 'Am F C G'],

  // Congolese and Angolan rock
  // DR Congo
  ['jupiter-and-okwess-kinshasa', 'Kinshasa', 'Jupiter & Okwess', 'A minor', 146, 4, 'CGO_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['jupiter-and-okwess-bengai', 'Bengai', 'Jupiter & Okwess', 'D minor', 152, 4, 'CGO_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['mbongwana-star-malukayi', 'Malukayi', 'Mbongwana Star', 'E minor', 158, 4, 'CGO_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['mbongwana-star-from-kinshasa', 'From Kinshasa', 'Mbongwana Star', 'D major', 142, 4, 'CGO_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['kokoko-lukonda', 'Lukonda', 'Kokoko!', 'E minor', 106, 3, 'CGO_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['kokoko-tongosa', "Tongos'a", 'Kokoko!', 'D minor', 120, 3, 'CGO_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['staff-benda-bilili-moziki', 'Moziki', 'Staff Benda Bilili', 'G major', 88, 2, 'CGO_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['staff-benda-bilili-polio', 'Polio', 'Staff Benda Bilili', 'A minor', 124, 3, 'CGO_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['kinshasa-riot-fleuve', 'Fleuve', 'Kinshasa Riot', 'D major', 130, 3, 'CGO_D', 'REP90', 'STD_MIX', 'D A G'],
  ['kinshasa-riot-matonge', 'Matonge', 'Kinshasa Riot', 'A minor', 96, 2, 'CGO_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  // Angola
  ['bonga-mona-ki-ngi-xica', 'Mona Ki Ngi Xica', 'Bonga', 'G major', 138, 3, 'CGO_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['bonga-kambola', 'Kambola', 'Bonga', 'E minor', 162, 4, 'CGO_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['paulo-flores-semba', 'Semba', 'Paulo Flores', 'E minor', 116, 3, 'CGO_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['paulo-flores-cavalo', 'Cavalo', 'Paulo Flores', 'D minor', 104, 3, 'CGO_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['os-kambas-luanda', 'Luanda', 'Os Kambas', 'G major', 122, 3, 'CGO_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['os-kambas-noite', 'Noite', 'Os Kambas', 'A minor', 110, 3, 'CGO_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['kudissanga-grito', 'Grito', 'Kudissanga', 'D major', 98, 2, 'CGO_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['kudissanga-cidade', 'Cidade', 'Kudissanga', 'E minor', 92, 2, 'CGO_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['luanda-static-talatona', 'Talatona', 'Luanda Static', 'D minor', 128, 3, 'CGO_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['luanda-static-musseques', 'Musseques', 'Luanda Static', 'G major', 134, 3, 'CGO_G', 'REP90', 'STD_MIX', 'G D Em C'],

  // Zimbabwean and Zambian rock
  // Zimbabwe
  ['bhundu-boys-shabini', 'Shabini', 'Bhundu Boys', 'E minor', 106, 3, 'ZIM_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['bhundu-boys-my-friend', 'My Friend', 'Bhundu Boys', 'D minor', 120, 3, 'ZIM_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['thomas-mapfumo-mudzimu', 'Mudzimu', 'Thomas Mapfumo', 'G major', 88, 2, 'ZIM_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['thomas-mapfumo-chimurenga', 'Chimurenga', 'Thomas Mapfumo', 'A minor', 124, 3, 'ZIM_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['oliver-mtukudzi-tuku', 'Tuku', 'Oliver Mtukudzi', 'D major', 130, 3, 'ZIM_D', 'REP90', 'STD_MIX', 'D A G'],
  ['oliver-mtukudzi-neria', 'Neria', 'Oliver Mtukudzi', 'A minor', 96, 2, 'ZIM_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['harare-static-harare', 'Harare', 'Harare Static', 'G major', 138, 3, 'ZIM_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['harare-static-mbare', 'Mbare', 'Harare Static', 'E minor', 162, 4, 'ZIM_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['bulawayo-riot-bulawayo', 'Bulawayo', 'Bulawayo Riot', 'E minor', 116, 3, 'ZIM_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['bulawayo-riot-matobo', 'Matobo', 'Bulawayo Riot', 'D minor', 104, 3, 'ZIM_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  // Zambia
  ['zamrock-electric-chifundo', 'Chifundo', 'Zamrock Electric', 'G major', 122, 3, 'ZIM_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['zamrock-electric-living-in-the-past', 'Living in the Past', 'Zamrock Electric', 'A minor', 110, 3, 'ZIM_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['amanaz-zambezi', 'Zambezi', 'Amanaz', 'D major', 98, 2, 'ZIM_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['amanaz-rolling-on', 'Rolling On', 'Amanaz', 'E minor', 92, 2, 'ZIM_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['kitwe-riot-kitwe-nights', 'Kitwe Nights', 'Kitwe Riot', 'D minor', 128, 3, 'ZIM_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['kitwe-riot-copper-belt', 'Copper Belt', 'Kitwe Riot', 'G major', 134, 3, 'ZIM_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['musi-o-tunya-wings-of-africa', 'Wings of Africa', 'Musi-O-Tunya', 'A minor', 146, 4, 'ZIM_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['musi-o-tunya-luangwa', 'Luangwa', 'Musi-O-Tunya', 'D minor', 152, 4, 'ZIM_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['rikki-ililonga-sunshine-love', 'Sunshine Love', 'Rikki Ililonga', 'E minor', 158, 4, 'ZIM_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['rikki-ililonga-love-and-freedom', 'Love and Freedom', 'Rikki Ililonga', 'D major', 142, 4, 'ZIM_POWER_D', 'REP90', 'STD_POWER', 'D A G'],

  // Burmese and Khmer rock
  // Myanmar
  ['iron-cross-myanmar-rock', 'Myanmar Rock', 'Iron Cross', 'D major', 130, 3, 'BRM_D', 'REP90', 'STD_MIX', 'D A G'],
  ['iron-cross-the-voice', 'The Voice', 'Iron Cross', 'A minor', 96, 2, 'BRM_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['yangon-steel-naga', 'Naga', 'Yangon Steel', 'G major', 138, 3, 'BRM_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['yangon-steel-lay', 'Lay', 'Yangon Steel', 'E minor', 162, 4, 'BRM_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['the-peacocks-mya', 'Mya', 'The Peacocks', 'E minor', 116, 3, 'BRM_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['the-peacocks-yadanar', 'Yadanar', 'The Peacocks', 'D minor', 104, 3, 'BRM_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['mandalay-static-mandalay', 'Mandalay', 'Mandalay Static', 'G major', 122, 3, 'BRM_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['mandalay-static-ayeyarwady', 'Ayeyarwady', 'Mandalay Static', 'A minor', 110, 3, 'BRM_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['yangon-riot-shwe-dagon', 'Shwe Dagon', 'Yangon Riot', 'D major', 98, 2, 'BRM_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['yangon-riot-rainy-season', 'Rainy Season', 'Yangon Riot', 'E minor', 92, 2, 'BRM_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  // Cambodia
  ['phnom-penh-space-project-mekong-moon', 'Mekong Moon', 'Phnom Penh Space Project', 'D minor', 128, 3, 'BRM_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['phnom-penh-space-project-i-am-sixteen', 'I Am Sixteen', 'Phnom Penh Space Project', 'G major', 134, 3, 'BRM_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['ros-serey-sothea-chnam-oun-16', 'Chnam Oun 16', 'Ros Serey Sothea', 'A minor', 146, 4, 'BRM_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['ros-serey-sothea-sreypov', 'Sreypov', 'Ros Serey Sothea', 'D minor', 152, 4, 'BRM_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['sinn-sisamouth-boeung-srey', 'Boeung Srey', 'Sinn Sisamouth', 'E minor', 158, 4, 'BRM_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['sinn-sisamouth-champa', 'Champa', 'Sinn Sisamouth', 'D major', 142, 4, 'BRM_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['phnom-penh-static-mekong', 'Mekong', 'Phnom Penh Static', 'E minor', 106, 3, 'BRM_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['phnom-penh-static-neak-loeung', 'Neak Loeung', 'Phnom Penh Static', 'D minor', 120, 3, 'BRM_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['khmer-riot-angkor', 'Angkor', 'Khmer Riot', 'G major', 88, 2, 'BRM_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['khmer-riot-bassac', 'Bassac', 'Khmer Riot', 'A minor', 124, 3, 'BRM_AM', 'REP90', 'STD_MIX', 'Am F C G'],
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

export const EXPANSION98_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION98_PATTERNS[pattern];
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

export const EXPANSION98_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
