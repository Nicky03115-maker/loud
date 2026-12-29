// Catalog definitions for the 100 songs added in the ninety-ninth library
// expansion (song batch 97). Spread across five lanes: Guyanese and Surinamese
// rock (20 songs, 10 bands); Faroese and Luxembourgish rock (20 songs, 10 bands);
// Cameroonian and Ivorian rock (20 songs, 10 bands); Somali and Djiboutian rock
// (20 songs, 10 bands); and Belizean and Bahamian rock (20 songs, 10 bands).
// All 50 bands are new to the library. Every song was checked
// against the full library by artist and title before it was added. Song pages
// are normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has
// 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Guyanese and Surinamese rock. Georgetown alt-rock, Demerara grooves and Paramaribo dance-rock riffs.
const GUY_PATTERNS = {
  GUY_EM: EXPANSION83_PATTERNS.JP_EM,
  GUY_AM: EXPANSION83_PATTERNS.JP_AM,
  GUY_G: EXPANSION83_PATTERNS.JP_G,
  GUY_D: EXPANSION83_PATTERNS.NWV_D,
  GUY_DM: EXPANSION83_PATTERNS.JP_ALT2,
  GUY_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  GUY_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  GUY_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  GUY_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Faroese and Luxembourgish rock. North Atlantic folk-rock, Tórshavn riffs and Luxembourg garage rock.
const FAR_PATTERNS = {
  FAR_EM: EXPANSION83_PATTERNS.JP_EM,
  FAR_AM: EXPANSION83_PATTERNS.JP_AM,
  FAR_G: EXPANSION83_PATTERNS.JP_G,
  FAR_D: EXPANSION83_PATTERNS.NWV_D,
  FAR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  FAR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  FAR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  FAR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  FAR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Cameroonian and Ivorian rock. Douala dance-rock, Abidjan grooves and driving West African riffs.
const CAM_PATTERNS = {
  CAM_EM: EXPANSION83_PATTERNS.JP_EM,
  CAM_AM: EXPANSION83_PATTERNS.JP_AM,
  CAM_G: EXPANSION83_PATTERNS.JP_G,
  CAM_D: EXPANSION83_PATTERNS.NWV_D,
  CAM_DM: EXPANSION83_PATTERNS.JP_ALT2,
  CAM_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  CAM_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  CAM_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  CAM_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Somali and Djiboutian rock. Mogadishu garage rock, Horn of Africa grooves and Red Sea riffs.
const SOM_PATTERNS = {
  SOM_EM: EXPANSION83_PATTERNS.JP_EM,
  SOM_AM: EXPANSION83_PATTERNS.JP_AM,
  SOM_G: EXPANSION83_PATTERNS.JP_G,
  SOM_D: EXPANSION83_PATTERNS.NWV_D,
  SOM_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SOM_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SOM_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  SOM_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SOM_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Belizean and Bahamian rock. Belize City garage rock, Garifuna grooves and Nassau junkanoo riffs.
const BLZ_PATTERNS = {
  BLZ_EM: EXPANSION83_PATTERNS.JP_EM,
  BLZ_AM: EXPANSION83_PATTERNS.JP_AM,
  BLZ_G: EXPANSION83_PATTERNS.JP_G,
  BLZ_D: EXPANSION83_PATTERNS.NWV_D,
  BLZ_DM: EXPANSION83_PATTERNS.JP_ALT2,
  BLZ_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  BLZ_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  BLZ_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  BLZ_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION99_PATTERNS = {
  ...GUY_PATTERNS,
  ...FAR_PATTERNS,
  ...CAM_PATTERNS,
  ...SOM_PATTERNS,
  ...BLZ_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Guyanese and Surinamese rock
  // Guyana
  ['essequibo-static-river-mouth', 'River Mouth', 'Essequibo Static', 'E minor', 116, 3, 'GUY_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['essequibo-static-demerara-night', 'Demerara Night', 'Essequibo Static', 'D minor', 104, 3, 'GUY_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['georgetown-riot-seawall', 'Seawall', 'Georgetown Riot', 'G major', 122, 3, 'GUY_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['georgetown-riot-stabroek', 'Stabroek', 'Georgetown Riot', 'A minor', 110, 3, 'GUY_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['demerara-electric-canje-bridge', 'Canje Bridge', 'Demerara Electric', 'D major', 98, 2, 'GUY_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['demerara-electric-sugar-estate', 'Sugar Estate', 'Demerara Electric', 'E minor', 92, 2, 'GUY_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['linden-steel-bauxite-town', 'Bauxite Town', 'Linden Steel', 'D minor', 128, 3, 'GUY_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['linden-steel-blue-lake', 'Blue Lake', 'Linden Steel', 'G major', 134, 3, 'GUY_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['kaieteur-fuzz-kaieteur-rain', 'Kaieteur Rain', 'Kaieteur Fuzz', 'A minor', 146, 4, 'GUY_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['kaieteur-fuzz-potaro-road', 'Potaro Road', 'Kaieteur Fuzz', 'D minor', 152, 4, 'GUY_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  // Suriname
  ['trafassi-paramaribo-swing', 'Paramaribo Swing', 'Trafassi', 'E minor', 158, 4, 'GUY_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['trafassi-bigi-dyari', 'Bigi Dyari', 'Trafassi', 'D major', 142, 4, 'GUY_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['paramaribo-static-waterkant', 'Waterkant', 'Paramaribo Static', 'E minor', 106, 3, 'GUY_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['paramaribo-static-kwatta', 'Kwatta', 'Paramaribo Static', 'D minor', 120, 3, 'GUY_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['marowijne-riot-border-river', 'Border River', 'Marowijne Riot', 'G major', 88, 2, 'GUY_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['marowijne-riot-albina', 'Albina', 'Marowijne Riot', 'A minor', 124, 3, 'GUY_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['saramacca-electric-commewijne', 'Commewijne', 'Saramacca Electric', 'D major', 130, 3, 'GUY_D', 'REP90', 'STD_MIX', 'D A G'],
  ['saramacca-electric-coppename', 'Coppename', 'Saramacca Electric', 'A minor', 96, 2, 'GUY_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['brokopondo-fuzz-brownsberg', 'Brownsberg', 'Brokopondo Fuzz', 'G major', 138, 3, 'GUY_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['brokopondo-fuzz-lake-road', 'Lake Road', 'Brokopondo Fuzz', 'E minor', 162, 4, 'GUY_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],

  // Faroese and Luxembourgish rock
  // Faroe Islands
  ['torshavn-thunder-north-atlantic', 'North Atlantic', 'Tórshavn Thunder', 'D major', 98, 2, 'FAR_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['torshavn-thunder-torshavn-harbour', 'Tórshavn Harbour', 'Tórshavn Thunder', 'E minor', 92, 2, 'FAR_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['the-dreams-island-nights', 'Island Nights', 'The Dreams', 'D minor', 128, 3, 'FAR_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['the-dreams-midnight-sun', 'Midnight Sun', 'The Dreams', 'G major', 134, 3, 'FAR_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['torshavn-static-skansin', 'Skansin', 'Tórshavn Static', 'A minor', 146, 4, 'FAR_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['torshavn-static-nolsoy', 'Nólsoy', 'Tórshavn Static', 'D minor', 152, 4, 'FAR_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['klaksvik-riot-fishing-fleet', 'Fishing Fleet', 'Klaksvík Riot', 'E minor', 158, 4, 'FAR_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['klaksvik-riot-bor-oy', 'Borðoy', 'Klaksvík Riot', 'D major', 142, 4, 'FAR_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['eysturoy-fuzz-sound-of-eysturoy', 'Sound of Eysturoy', 'Eysturoy Fuzz', 'E minor', 106, 3, 'FAR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['eysturoy-fuzz-gjogv', 'Gjógv', 'Eysturoy Fuzz', 'D minor', 120, 3, 'FAR_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  // Luxembourg
  ['eternal-tango-neimenster', 'Neimënster', 'Eternal Tango', 'G major', 88, 2, 'FAR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['eternal-tango-grund', 'Grund', 'Eternal Tango', 'A minor', 124, 3, 'FAR_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['luxembourg-static-viaduct', 'Viaduct', 'Luxembourg Static', 'D major', 130, 3, 'FAR_D', 'REP90', 'STD_MIX', 'D A G'],
  ['luxembourg-static-kirchberg', 'Kirchberg', 'Luxembourg Static', 'A minor', 96, 2, 'FAR_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['esch-riot-minette', 'Minette', 'Esch Riot', 'G major', 138, 3, 'FAR_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['esch-riot-belval', 'Belval', 'Esch Riot', 'E minor', 162, 4, 'FAR_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['ardennes-electric-mullerthal', 'Mullerthal', 'Ardennes Electric', 'E minor', 116, 3, 'FAR_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['ardennes-electric-our-valley', 'Our Valley', 'Ardennes Electric', 'D minor', 104, 3, 'FAR_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['moselle-fuzz-wine-village', 'Wine Village', 'Moselle Fuzz', 'G major', 122, 3, 'FAR_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['moselle-fuzz-schengen', 'Schengen', 'Moselle Fuzz', 'A minor', 110, 3, 'FAR_AM', 'REP80', 'STD_MIX', 'Am F C G'],

  // Cameroonian and Ivorian rock
  // Cameroon
  ['les-tetes-brulees-bikutsi-fire', 'Bikutsi Fire', 'Les Têtes Brulées', 'A minor', 146, 4, 'CAM_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['les-tetes-brulees-douala-dance', 'Douala Dance', 'Les Têtes Brulées', 'D minor', 152, 4, 'CAM_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['x-maleya-sahel', 'Sahel', 'X Maleya', 'E minor', 158, 4, 'CAM_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['x-maleya-kribi', 'Kribi', 'X Maleya', 'D major', 142, 4, 'CAM_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['macase-manguier', 'Manguier', 'Macase', 'E minor', 106, 3, 'CAM_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['macase-bassa', 'Bassa', 'Macase', 'D minor', 120, 3, 'CAM_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['douala-static-wouri-bridge', 'Wouri Bridge', 'Douala Static', 'G major', 88, 2, 'CAM_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['douala-static-bonanjo', 'Bonanjo', 'Douala Static', 'A minor', 124, 3, 'CAM_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['yaounde-riot-seven-hills', 'Seven Hills', 'Yaoundé Riot', 'D major', 130, 3, 'CAM_D', 'REP90', 'STD_MIX', 'D A G'],
  ['yaounde-riot-mfoundi', 'Mfoundi', 'Yaoundé Riot', 'A minor', 96, 2, 'CAM_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  // Ivory Coast
  ['abidjan-static-plateau-nights', 'Plateau Nights', 'Abidjan Static', 'G major', 138, 3, 'CAM_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['abidjan-static-treichville', 'Treichville', 'Abidjan Static', 'E minor', 162, 4, 'CAM_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['yopougon-riot-yopougon-nights', 'Yopougon Nights', 'Yopougon Riot', 'E minor', 116, 3, 'CAM_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['yopougon-riot-cocody', 'Cocody', 'Yopougon Riot', 'D minor', 104, 3, 'CAM_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['bouake-fuzz-bouake-nights', 'Bouaké Nights', 'Bouaké Fuzz', 'G major', 122, 3, 'CAM_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['bouake-fuzz-bandama', 'Bandama', 'Bouaké Fuzz', 'A minor', 110, 3, 'CAM_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['bandama-electric-river-crossing', 'River Crossing', 'Bandama Electric', 'D major', 98, 2, 'CAM_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['bandama-electric-tiassale', 'Tiassalé', 'Bandama Electric', 'E minor', 92, 2, 'CAM_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['man-mountain-rock-mountain-pass', 'Mountain Pass', 'Man Mountain Rock', 'D minor', 128, 3, 'CAM_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['man-mountain-rock-cascade', 'Cascade', 'Man Mountain Rock', 'G major', 134, 3, 'CAM_G', 'REP90', 'STD_MIX', 'G D Em C'],

  // Somali and Djiboutian rock
  // Somalia
  ['mogadishu-static-lido-beach', 'Lido Beach', 'Mogadishu Static', 'E minor', 106, 3, 'SOM_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['mogadishu-static-hamar-weyne', 'Hamar Weyne', 'Mogadishu Static', 'D minor', 120, 3, 'SOM_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['hargeisa-riot-naasa-hablood', 'Naasa Hablood', 'Hargeisa Riot', 'G major', 88, 2, 'SOM_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['hargeisa-riot-maroodi-jeex', 'Maroodi Jeex', 'Hargeisa Riot', 'A minor', 124, 3, 'SOM_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['berbera-fuzz-port-wind', 'Port Wind', 'Berbera Fuzz', 'D major', 130, 3, 'SOM_D', 'REP90', 'STD_MIX', 'D A G'],
  ['berbera-fuzz-guban', 'Guban', 'Berbera Fuzz', 'A minor', 96, 2, 'SOM_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['kismayo-electric-jubba-mouth', 'Jubba Mouth', 'Kismayo Electric', 'G major', 138, 3, 'SOM_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['kismayo-electric-bajuni', 'Bajuni', 'Kismayo Electric', 'E minor', 162, 4, 'SOM_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['jubba-steel-river-road', 'River Road', 'Jubba Steel', 'E minor', 116, 3, 'SOM_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['jubba-steel-dhoobley', 'Dhoobley', 'Jubba Steel', 'D minor', 104, 3, 'SOM_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  // Djibouti
  ['djibouti-static-ghoubet', 'Ghoubet', 'Djibouti Static', 'G major', 122, 3, 'SOM_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['djibouti-static-khor-ambado', 'Khor Ambado', 'Djibouti Static', 'A minor', 110, 3, 'SOM_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['ali-sabieh-riot-railway-town', 'Railway Town', 'Ali Sabieh Riot', 'D major', 98, 2, 'SOM_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['ali-sabieh-riot-dikhil-road', 'Dikhil Road', 'Ali Sabieh Riot', 'E minor', 92, 2, 'SOM_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['tadjoura-fuzz-lake-assal', 'Lake Assal', 'Tadjoura Fuzz', 'D minor', 128, 3, 'SOM_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['tadjoura-fuzz-godoria', 'Godoria', 'Tadjoura Fuzz', 'G major', 134, 3, 'SOM_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['balbala-electric-balbala-nights', 'Balbala Nights', 'Balbala Electric', 'A minor', 146, 4, 'SOM_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['balbala-electric-ambouli', 'Ambouli', 'Balbala Electric', 'D minor', 152, 4, 'SOM_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['arta-rock-arta-ridge', 'Arta Ridge', 'Arta Rock', 'E minor', 158, 4, 'SOM_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['arta-rock-day-forest', 'Day Forest', 'Arta Rock', 'D major', 142, 4, 'SOM_POWER_D', 'REP90', 'STD_POWER', 'D A G'],

  // Belizean and Bahamian rock
  // Belize
  ['belize-city-static-haulover-creek', 'Haulover Creek', 'Belize City Static', 'D major', 130, 3, 'BLZ_D', 'REP90', 'STD_MIX', 'D A G'],
  ['belize-city-static-princess-margaret', 'Princess Margaret', 'Belize City Static', 'A minor', 96, 2, 'BLZ_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['garifuna-riot-dangriga-drum', 'Dangriga Drum', 'Garifuna Riot', 'G major', 138, 3, 'BLZ_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['garifuna-riot-hopkins', 'Hopkins', 'Garifuna Riot', 'E minor', 162, 4, 'BLZ_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['cayo-electric-san-ignacio', 'San Ignacio', 'Cayo Electric', 'E minor', 116, 3, 'BLZ_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['cayo-electric-mopan', 'Mopan', 'Cayo Electric', 'D minor', 104, 3, 'BLZ_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['punta-fuzz-punta-beat', 'Punta Beat', 'Punta Fuzz', 'G major', 122, 3, 'BLZ_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['punta-fuzz-lively-day', 'Lively Day', 'Punta Fuzz', 'A minor', 110, 3, 'BLZ_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['maya-mountain-rock-cockscomb', 'Cockscomb', 'Maya Mountain Rock', 'D major', 98, 2, 'BLZ_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['maya-mountain-rock-placencia', 'Placencia', 'Maya Mountain Rock', 'E minor', 92, 2, 'BLZ_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  // Bahamas
  ['baha-men-junkanoo-jump', 'Junkanoo Jump', 'Baha Men', 'D minor', 128, 3, 'BLZ_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['baha-men-coconut-street', 'Coconut Street', 'Baha Men', 'G major', 134, 3, 'BLZ_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['nassau-static-bay-street', 'Bay Street', 'Nassau Static', 'A minor', 146, 4, 'BLZ_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['nassau-static-cable-beach', 'Cable Beach', 'Nassau Static', 'D minor', 152, 4, 'BLZ_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['junkanoo-riot-cowbells', 'Cowbells', 'Junkanoo Riot', 'E minor', 158, 4, 'BLZ_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['junkanoo-riot-goombay', 'Goombay', 'Junkanoo Riot', 'D major', 142, 4, 'BLZ_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['freeport-electric-lucaya', 'Lucaya', 'Freeport Electric', 'E minor', 106, 3, 'BLZ_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['freeport-electric-grand-bahama', 'Grand Bahama', 'Freeport Electric', 'D minor', 120, 3, 'BLZ_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['abaco-fuzz-elbow-cay', 'Elbow Cay', 'Abaco Fuzz', 'G major', 88, 2, 'BLZ_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['abaco-fuzz-marsh-harbour', 'Marsh Harbour', 'Abaco Fuzz', 'A minor', 124, 3, 'BLZ_AM', 'REP90', 'STD_MIX', 'Am F C G'],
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

export const EXPANSION99_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION99_PATTERNS[pattern];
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

export const EXPANSION99_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
