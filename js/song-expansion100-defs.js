// Catalog definitions for the 100 songs added in the hundredth library
// expansion (song batch 98). Spread across five lanes: Tongan and Fijian rock
// (20 songs, 10 bands); Papua New Guinean and Solomon Islands rock (20 songs,
// 10 bands); Gambian and Sierra Leonean rock (20 songs, 10 bands); Mozambican
// and Malagasy rock (20 songs, 10 bands); and Chadian and Central African rock
// (20 songs, 10 bands).
// All 50 bands are new to the library. Every song was checked
// against the full library by artist and title before it was added. Song pages
// are normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has
// 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Tongan and Fijian rock. Nuku'alofa garage rock, Suva grooves and South Pacific island riffs.
const TON_PATTERNS = {
  TON_EM: EXPANSION83_PATTERNS.JP_EM,
  TON_AM: EXPANSION83_PATTERNS.JP_AM,
  TON_G: EXPANSION83_PATTERNS.JP_G,
  TON_D: EXPANSION83_PATTERNS.NWV_D,
  TON_DM: EXPANSION83_PATTERNS.JP_ALT2,
  TON_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  TON_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  TON_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  TON_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Papua New Guinean and Solomon Islands rock. Port Moresby bars, Honiara grooves and Melanesian riffs.
const PNG_PATTERNS = {
  PNG_EM: EXPANSION83_PATTERNS.JP_EM,
  PNG_AM: EXPANSION83_PATTERNS.JP_AM,
  PNG_G: EXPANSION83_PATTERNS.JP_G,
  PNG_D: EXPANSION83_PATTERNS.NWV_D,
  PNG_DM: EXPANSION83_PATTERNS.JP_ALT2,
  PNG_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  PNG_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  PNG_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  PNG_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Gambian and Sierra Leonean rock. Banjul river rock, Freetown grooves and driving West African riffs.
const GAM_PATTERNS = {
  GAM_EM: EXPANSION83_PATTERNS.JP_EM,
  GAM_AM: EXPANSION83_PATTERNS.JP_AM,
  GAM_G: EXPANSION83_PATTERNS.JP_G,
  GAM_D: EXPANSION83_PATTERNS.NWV_D,
  GAM_DM: EXPANSION83_PATTERNS.JP_ALT2,
  GAM_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  GAM_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  GAM_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  GAM_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Mozambican and Malagasy rock. Maputo grooves, Malagasy highland rock and Indian Ocean riffs.
const MOZ_PATTERNS = {
  MOZ_EM: EXPANSION83_PATTERNS.JP_EM,
  MOZ_AM: EXPANSION83_PATTERNS.JP_AM,
  MOZ_G: EXPANSION83_PATTERNS.JP_G,
  MOZ_D: EXPANSION83_PATTERNS.NWV_D,
  MOZ_DM: EXPANSION83_PATTERNS.JP_ALT2,
  MOZ_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  MOZ_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  MOZ_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  MOZ_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Chadian and Central African rock. N'Djamena garage rock, Bangui grooves and Sahel riffs.
const CHA_PATTERNS = {
  CHA_EM: EXPANSION83_PATTERNS.JP_EM,
  CHA_AM: EXPANSION83_PATTERNS.JP_AM,
  CHA_G: EXPANSION83_PATTERNS.JP_G,
  CHA_D: EXPANSION83_PATTERNS.NWV_D,
  CHA_DM: EXPANSION83_PATTERNS.JP_ALT2,
  CHA_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  CHA_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  CHA_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  CHA_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION100_PATTERNS = {
  ...TON_PATTERNS,
  ...PNG_PATTERNS,
  ...GAM_PATTERNS,
  ...MOZ_PATTERNS,
  ...CHA_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Tongan and Fijian rock
  // Tonga
  ['nukualofa-static-vuna-road', 'Vuna Road', "Nuku'alofa Static", 'E minor', 116, 3, 'TON_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['nukualofa-static-talamahu', 'Talamahu', "Nuku'alofa Static", 'D minor', 104, 3, 'TON_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['haapai-steel-island-ferry', 'Island Ferry', "Ha'apai Steel", 'G major', 122, 3, 'TON_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['haapai-steel-lifuka', 'Lifuka', "Ha'apai Steel", 'A minor', 110, 3, 'TON_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['aho-fuzz-sunrise-reef', 'Sunrise Reef', 'Aho Fuzz', 'D major', 98, 2, 'TON_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['aho-fuzz-vavau', "Vava'u", 'Aho Fuzz', 'E minor', 92, 2, 'TON_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['kolofoou-riot-waterfront', 'Waterfront', "Kolofo'ou Riot", 'D minor', 128, 3, 'TON_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['kolofoou-riot-hihifo', 'Hihifo', "Kolofo'ou Riot", 'G major', 134, 3, 'TON_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['tongatapu-electric-coral-coast', 'Coral Coast', 'Tongatapu Electric', 'A minor', 146, 4, 'TON_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['tongatapu-electric-fuaamotu', "Fua'amotu", 'Tongatapu Electric', 'D minor', 152, 4, 'TON_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  // Fiji
  ['suva-static-cumming-street', 'Cumming Street', 'Suva Static', 'E minor', 158, 4, 'TON_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['suva-static-toorak', 'Toorak', 'Suva Static', 'D major', 142, 4, 'TON_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['fibre-fuzz-sugar-train', 'Sugar Train', 'Fibre Fuzz', 'E minor', 106, 3, 'TON_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['fibre-fuzz-lautoka', 'Lautoka', 'Fibre Fuzz', 'D minor', 120, 3, 'TON_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['nadi-riot-denarau-road', 'Denarau Road', 'Nadi Riot', 'G major', 88, 2, 'TON_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['nadi-riot-sabeto', 'Sabeto', 'Nadi Riot', 'A minor', 124, 3, 'TON_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['lau-electric-lau-passage', 'Lau Passage', 'Lau Electric', 'D major', 130, 3, 'TON_D', 'REP90', 'STD_MIX', 'D A G'],
  ['lau-electric-lakeba', 'Lakeba', 'Lau Electric', 'A minor', 96, 2, 'TON_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['kadavu-fuzz-great-astrolabe', 'Great Astrolabe', 'Kadavu Fuzz', 'G major', 138, 3, 'TON_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['kadavu-fuzz-vunisea', 'Vunisea', 'Kadavu Fuzz', 'E minor', 162, 4, 'TON_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],

  // Papua New Guinean and Solomon Islands rock
  // Papua New Guinea
  ['port-moresby-static-ela-beach', 'Ela Beach', 'Port Moresby Static', 'D major', 98, 2, 'PNG_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['port-moresby-static-waigani', 'Waigani', 'Port Moresby Static', 'E minor', 92, 2, 'PNG_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['morobe-riot-huon-gulf', 'Huon Gulf', 'Morobe Riot', 'D minor', 128, 3, 'PNG_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['morobe-riot-lae-road', 'Lae Road', 'Morobe Riot', 'G major', 134, 3, 'PNG_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['highlands-fuzz-mount-hagen', 'Mount Hagen', 'Highlands Fuzz', 'A minor', 146, 4, 'PNG_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['highlands-fuzz-kokoda', 'Kokoda', 'Highlands Fuzz', 'D minor', 152, 4, 'PNG_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['sepik-electric-river-spirit', 'River Spirit', 'Sepik Electric', 'E minor', 158, 4, 'PNG_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['sepik-electric-wewak', 'Wewak', 'Sepik Electric', 'D major', 142, 4, 'PNG_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['rabaul-steel-tavurvur', 'Tavurvur', 'Rabaul Steel', 'E minor', 106, 3, 'PNG_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['rabaul-steel-kokopo', 'Kokopo', 'Rabaul Steel', 'D minor', 120, 3, 'PNG_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  // Solomon Islands
  ['honiara-static-point-cruz', 'Point Cruz', 'Honiara Static', 'G major', 88, 2, 'PNG_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['honiara-static-mendana', 'Mendana', 'Honiara Static', 'A minor', 124, 3, 'PNG_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['guadalcanal-riot-iron-bottom-sound', 'Iron Bottom Sound', 'Guadalcanal Riot', 'D major', 130, 3, 'PNG_D', 'REP90', 'STD_MIX', 'D A G'],
  ['guadalcanal-riot-lunga', 'Lunga', 'Guadalcanal Riot', 'A minor', 96, 2, 'PNG_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['malaita-fuzz-auki', 'Auki', 'Malaita Fuzz', 'G major', 138, 3, 'PNG_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['malaita-fuzz-langalanga', 'Langalanga', 'Malaita Fuzz', 'E minor', 162, 4, 'PNG_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['temotu-electric-santa-cruz', 'Santa Cruz', 'Temotu Electric', 'E minor', 116, 3, 'PNG_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['temotu-electric-reef-passage', 'Reef Passage', 'Temotu Electric', 'D minor', 104, 3, 'PNG_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['western-province-rock-gizo', 'Gizo', 'Western Province Rock', 'G major', 122, 3, 'PNG_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['western-province-rock-munda', 'Munda', 'Western Province Rock', 'A minor', 110, 3, 'PNG_AM', 'REP80', 'STD_MIX', 'Am F C G'],

  // Gambian and Sierra Leonean rock
  // Gambia
  ['banjul-static-arch-22', 'Arch 22', 'Banjul Static', 'A minor', 146, 4, 'GAM_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['banjul-static-albert-market', 'Albert Market', 'Banjul Static', 'D minor', 152, 4, 'GAM_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['gambia-steel-river-gambia', 'River Gambia', 'Gambia Steel', 'E minor', 158, 4, 'GAM_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['gambia-steel-kunta-kinteh', 'Kunta Kinteh', 'Gambia Steel', 'D major', 142, 4, 'GAM_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['serrekunda-riot-serrekunda', 'Serrekunda', 'Serrekunda Riot', 'E minor', 106, 3, 'GAM_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['serrekunda-riot-westfield', 'Westfield', 'Serrekunda Riot', 'D minor', 120, 3, 'GAM_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['brikama-fuzz-brikama', 'Brikama', 'Brikama Fuzz', 'G major', 88, 2, 'GAM_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['brikama-fuzz-tanji', 'Tanji', 'Brikama Fuzz', 'A minor', 124, 3, 'GAM_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['kombo-electric-kombo', 'Kombo', 'Kombo Electric', 'D major', 130, 3, 'GAM_D', 'REP90', 'STD_MIX', 'D A G'],
  ['kombo-electric-gunjur', 'Gunjur', 'Kombo Electric', 'A minor', 96, 2, 'GAM_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  // Sierra Leone
  ['freetown-static-cotton-tree', 'Cotton Tree', 'Freetown Static', 'G major', 138, 3, 'GAM_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['freetown-static-lumley-beach', 'Lumley Beach', 'Freetown Static', 'E minor', 162, 4, 'GAM_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['refugee-all-stars-refugee-radio', 'Refugee Radio', 'Refugee All Stars', 'E minor', 116, 3, 'GAM_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['refugee-all-stars-freetown-nights', 'Freetown Nights', 'Refugee All Stars', 'D minor', 104, 3, 'GAM_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['makeni-riot-makeni', 'Makeni', 'Makeni Riot', 'G major', 122, 3, 'GAM_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['makeni-riot-magburaka', 'Magburaka', 'Makeni Riot', 'A minor', 110, 3, 'GAM_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['kono-fuzz-diamond-fields', 'Diamond Fields', 'Kono Fuzz', 'D major', 98, 2, 'GAM_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['kono-fuzz-koidu', 'Koidu', 'Kono Fuzz', 'E minor', 92, 2, 'GAM_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['bo-steel-bo-town', 'Bo Town', 'Bo Steel', 'D minor', 128, 3, 'GAM_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['bo-steel-sewa-river', 'Sewa River', 'Bo Steel', 'G major', 134, 3, 'GAM_G', 'REP90', 'STD_MIX', 'G D Em C'],

  // Mozambican and Malagasy rock
  // Mozambique
  ['maputo-static-avenida-marginal', 'Avenida Marginal', 'Maputo Static', 'E minor', 106, 3, 'MOZ_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['maputo-static-polana', 'Polana', 'Maputo Static', 'D minor', 120, 3, 'MOZ_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['marrabenta-riot-marrabenta', 'Marrabenta', 'Marrabenta Riot', 'G major', 88, 2, 'MOZ_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['marrabenta-riot-palm-beach', 'Palm Beach', 'Marrabenta Riot', 'A minor', 124, 3, 'MOZ_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['beira-fuzz-beira-nights', 'Beira Nights', 'Beira Fuzz', 'D major', 130, 3, 'MOZ_D', 'REP90', 'STD_MIX', 'D A G'],
  ['beira-fuzz-ponta-gea', 'Ponta Gea', 'Beira Fuzz', 'A minor', 96, 2, 'MOZ_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['nampula-electric-nampula', 'Nampula', 'Nampula Electric', 'G major', 138, 3, 'MOZ_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['nampula-electric-coral-bay', 'Coral Bay', 'Nampula Electric', 'E minor', 162, 4, 'MOZ_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['zambezi-steel-tete-bridge', 'Tete Bridge', 'Zambezi Steel', 'E minor', 116, 3, 'MOZ_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['zambezi-steel-chimoio', 'Chimoio', 'Zambezi Steel', 'D minor', 104, 3, 'MOZ_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  // Madagascar
  ['antananarivo-static-analakely', 'Analakely', 'Antananarivo Static', 'G major', 122, 3, 'MOZ_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['antananarivo-static-rova', 'Rova', 'Antananarivo Static', 'A minor', 110, 3, 'MOZ_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['mahajanga-riot-baobab-avenue', 'Baobab Avenue', 'Mahajanga Riot', 'D major', 98, 2, 'MOZ_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['mahajanga-riot-nosy-be', 'Nosy Be', 'Mahajanga Riot', 'E minor', 92, 2, 'MOZ_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['fianarantsoa-fuzz-highlands-train', 'Highlands Train', 'Fianarantsoa Fuzz', 'D minor', 128, 3, 'MOZ_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['fianarantsoa-fuzz-ranomafana', 'Ranomafana', 'Fianarantsoa Fuzz', 'G major', 134, 3, 'MOZ_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['tolanaro-electric-fort-dauphin', 'Fort Dauphin', 'Tolanaro Electric', 'A minor', 146, 4, 'MOZ_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['tolanaro-electric-andohahela', 'Andohahela', 'Tolanaro Electric', 'D minor', 152, 4, 'MOZ_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['mahaleo-toliara-road', 'Toliara Road', 'Mahaleo', 'E minor', 158, 4, 'MOZ_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['mahaleo-highland-wind', 'Highland Wind', 'Mahaleo', 'D major', 142, 4, 'MOZ_POWER_D', 'REP90', 'STD_POWER', 'D A G'],

  // Chadian and Central African rock
  // Chad
  ['ndjamena-static-chari-river', 'Chari River', "N'Djamena Static", 'D major', 130, 3, 'CHA_D', 'REP90', 'STD_MIX', 'D A G'],
  ['ndjamena-static-ndjamena-nights', "N'Djamena Nights", "N'Djamena Static", 'A minor', 96, 2, 'CHA_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['chari-fuzz-chari-logone', 'Chari Logone', 'Chari Fuzz', 'G major', 138, 3, 'CHA_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['chari-fuzz-moundou', 'Moundou', 'Chari Fuzz', 'E minor', 162, 4, 'CHA_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['tibesti-electric-tibesti', 'Tibesti', 'Tibesti Electric', 'E minor', 116, 3, 'CHA_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['tibesti-electric-ennedi', 'Ennedi', 'Tibesti Electric', 'D minor', 104, 3, 'CHA_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['abeche-riot-abeche', 'Abéché', 'Abéché Riot', 'G major', 122, 3, 'CHA_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['abeche-riot-ouaddai', 'Ouaddaï', 'Abéché Riot', 'A minor', 110, 3, 'CHA_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['lake-chad-rock-lake-chad', 'Lake Chad', 'Lake Chad Rock', 'D major', 98, 2, 'CHA_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['lake-chad-rock-bol', 'Bol', 'Lake Chad Rock', 'E minor', 92, 2, 'CHA_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  // Central African Republic
  ['bangui-static-oubangui', 'Oubangui', 'Bangui Static', 'D minor', 128, 3, 'CHA_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['bangui-static-bangui-nights', 'Bangui Nights', 'Bangui Static', 'G major', 134, 3, 'CHA_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['ubangi-steel-ubangi-river', 'Ubangi River', 'Ubangi Steel', 'A minor', 146, 4, 'CHA_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['ubangi-steel-bimbo', 'Bimbo', 'Ubangi Steel', 'D minor', 152, 4, 'CHA_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['bambari-fuzz-bambari', 'Bambari', 'Bambari Fuzz', 'E minor', 158, 4, 'CHA_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['bambari-fuzz-ouaka', 'Ouaka', 'Bambari Fuzz', 'D major', 142, 4, 'CHA_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['bouar-electric-bouar', 'Bouar', 'Bouar Electric', 'E minor', 106, 3, 'CHA_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['bouar-electric-carnot', 'Carnot', 'Bouar Electric', 'D minor', 120, 3, 'CHA_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['lobaye-rock-lobaye', 'Lobaye', 'Lobaye Rock', 'G major', 88, 2, 'CHA_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['lobaye-rock-mbaiki', 'Mbaiki', 'Lobaye Rock', 'A minor', 124, 3, 'CHA_AM', 'REP90', 'STD_MIX', 'Am F C G'],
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

export const EXPANSION100_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION100_PATTERNS[pattern];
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

export const EXPANSION100_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
