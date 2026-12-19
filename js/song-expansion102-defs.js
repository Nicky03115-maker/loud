// Catalog definitions for the 100 songs added in the hundred-and-second library
// expansion (song batch 100). Spread across five lanes: Bruneian and Timorese rock
// (20 songs, 10 bands); New Caledonian and Vanuatuan rock (20 songs, 10 bands);
// Greenlandic and Sámi rock (20 songs, 10 bands); Andorran and Monégasque rock
// (20 songs, 10 bands); and Réunion and Mauritian rock (20 songs, 10 bands).
// All 50 bands are new to the library. Every song was checked
// against the full library by artist and title before it was added. Song pages
// are normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has
// 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Bruneian and Timorese rock. Bandar Seri Begawan garage rock, Dili grooves and island riffs.
const BRN_PATTERNS = {
  BRN_EM: EXPANSION83_PATTERNS.JP_EM,
  BRN_AM: EXPANSION83_PATTERNS.JP_AM,
  BRN_G: EXPANSION83_PATTERNS.JP_G,
  BRN_D: EXPANSION83_PATTERNS.NWV_D,
  BRN_DM: EXPANSION83_PATTERNS.JP_ALT2,
  BRN_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  BRN_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  BRN_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  BRN_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// New Caledonian and Vanuatuan rock. Nouméa garage rock, Port Vila grooves and South Pacific riffs.
const NCL_PATTERNS = {
  NCL_EM: EXPANSION83_PATTERNS.JP_EM,
  NCL_AM: EXPANSION83_PATTERNS.JP_AM,
  NCL_G: EXPANSION83_PATTERNS.JP_G,
  NCL_D: EXPANSION83_PATTERNS.NWV_D,
  NCL_DM: EXPANSION83_PATTERNS.JP_ALT2,
  NCL_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  NCL_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  NCL_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  NCL_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Greenlandic and Sámi rock. Nuuk garage rock, Sápmi grooves and Arctic riffs.
const GRL_PATTERNS = {
  GRL_EM: EXPANSION83_PATTERNS.JP_EM,
  GRL_AM: EXPANSION83_PATTERNS.JP_AM,
  GRL_G: EXPANSION83_PATTERNS.JP_G,
  GRL_D: EXPANSION83_PATTERNS.NWV_D,
  GRL_DM: EXPANSION83_PATTERNS.JP_ALT2,
  GRL_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  GRL_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  GRL_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  GRL_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Andorran and Monégasque rock. Andorra la Vella garage rock, Monaco grooves and Pyrenean riffs.
const AND_PATTERNS = {
  AND_EM: EXPANSION83_PATTERNS.JP_EM,
  AND_AM: EXPANSION83_PATTERNS.JP_AM,
  AND_G: EXPANSION83_PATTERNS.JP_G,
  AND_D: EXPANSION83_PATTERNS.NWV_D,
  AND_DM: EXPANSION83_PATTERNS.JP_ALT2,
  AND_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  AND_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  AND_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  AND_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Réunion and Mauritian rock. Saint-Denis garage rock, Port Louis grooves and Indian Ocean riffs.
const REU_PATTERNS = {
  REU_EM: EXPANSION83_PATTERNS.JP_EM,
  REU_AM: EXPANSION83_PATTERNS.JP_AM,
  REU_G: EXPANSION83_PATTERNS.JP_G,
  REU_D: EXPANSION83_PATTERNS.NWV_D,
  REU_DM: EXPANSION83_PATTERNS.JP_ALT2,
  REU_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  REU_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  REU_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  REU_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION102_PATTERNS = {
  ...BRN_PATTERNS,
  ...NCL_PATTERNS,
  ...GRL_PATTERNS,
  ...AND_PATTERNS,
  ...REU_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Bruneian and Timorese rock
  // Brunei
  ['bandar-static-bandar-seri-begawan', 'Bandar Seri Begawan', 'Bandar Static', 'E minor', 116, 3, 'BRN_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['bandar-static-omar-ali-saifuddien', 'Omar Ali Saifuddien', 'Bandar Static', 'D minor', 104, 3, 'BRN_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['kampong-ayer-fuzz-kampong-ayer', 'Kampong Ayer', 'Kampong Ayer Fuzz', 'G major', 122, 3, 'BRN_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['kampong-ayer-fuzz-water-village-stilts', 'Water Village Stilts', 'Kampong Ayer Fuzz', 'A minor', 110, 3, 'BRN_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['jerudong-electric-jerudong-beach', 'Jerudong Beach', 'Jerudong Electric', 'D major', 98, 2, 'BRN_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['jerudong-electric-tasek-lama', 'Tasek Lama', 'Jerudong Electric', 'E minor', 92, 2, 'BRN_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['tutong-riot-tutong-river', 'Tutong River', 'Tutong Riot', 'D minor', 128, 3, 'BRN_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['tutong-riot-tasek-merimbun', 'Tasek Merimbun', 'Tutong Riot', 'G major', 134, 3, 'BRN_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['temburong-steel-batu-apoi', 'Batu Apoi', 'Temburong Steel', 'A minor', 146, 4, 'BRN_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['temburong-steel-ulu-temburong', 'Ulu Temburong', 'Temburong Steel', 'D minor', 152, 4, 'BRN_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  // Timor-Leste
  ['dili-static-dili-harbor', 'Dili Harbor', 'Dili Static', 'E minor', 158, 4, 'BRN_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['dili-static-cristo-rei-beach', 'Cristo Rei Beach', 'Dili Static', 'D major', 142, 4, 'BRN_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['atauro-fuzz-atauro-island', 'Ataúro Island', 'Ataúro Fuzz', 'E minor', 106, 3, 'BRN_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['atauro-fuzz-beloi-beach', 'Beloi Beach', 'Ataúro Fuzz', 'D minor', 120, 3, 'BRN_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['baucau-electric-baucau-old-town', 'Baucau Old Town', 'Baucau Electric', 'G major', 88, 2, 'BRN_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['baucau-electric-baucau-market', 'Baucau Market', 'Baucau Electric', 'A minor', 124, 3, 'BRN_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['ermera-riot-ermera-hills', 'Ermera Hills', 'Ermera Riot', 'D major', 130, 3, 'BRN_D', 'REP90', 'STD_MIX', 'D A G'],
  ['ermera-riot-pico-saburai', 'Pico Saburai', 'Ermera Riot', 'A minor', 96, 2, 'BRN_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['lospalos-steel-lospalos-plateau', 'Lospalos Plateau', 'Lospalos Steel', 'G major', 138, 3, 'BRN_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['lospalos-steel-jaco-island', 'Jaco Island', 'Lospalos Steel', 'E minor', 162, 4, 'BRN_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],

  // New Caledonian and Vanuatuan rock
  // New Caledonia
  ['noumea-static-noumea-harbor', 'Nouméa Harbor', 'Nouméa Static', 'A minor', 146, 4, 'NCL_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['noumea-static-amedee-lighthouse', 'Amédée Lighthouse', 'Nouméa Static', 'D minor', 152, 4, 'NCL_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['lifou-fuzz-lifou-island', 'Lifou Island', 'Lifou Fuzz', 'E minor', 158, 4, 'NCL_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['lifou-fuzz-doking-cave', 'Doking Cave', 'Lifou Fuzz', 'D major', 142, 4, 'NCL_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['mare-electric-mare-island', 'Maré Island', 'Maré Electric', 'E minor', 106, 3, 'NCL_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['mare-electric-poe-beach', 'Poe Beach', 'Maré Electric', 'D minor', 120, 3, 'NCL_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['bourail-riot-bourail-beach', 'Bourail Beach', 'Bourail Riot', 'G major', 88, 2, 'NCL_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['bourail-riot-deva-domain', 'Deva Domain', 'Bourail Riot', 'A minor', 124, 3, 'NCL_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['kone-steel-kone-river', 'Koné River', 'Koné Steel', 'D major', 130, 3, 'NCL_D', 'REP90', 'STD_MIX', 'D A G'],
  ['kone-steel-mount-panie', 'Mount Panié', 'Koné Steel', 'A minor', 96, 2, 'NCL_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  // Vanuatu
  ['port-vila-static-port-vila-harbor', 'Port Vila Harbor', 'Port Vila Static', 'G major', 138, 3, 'NCL_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['port-vila-static-mele-bay', 'Mele Bay', 'Port Vila Static', 'E minor', 162, 4, 'NCL_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['espiritu-santo-fuzz-champagne-beach', 'Champagne Beach', 'Espiritu Santo Fuzz', 'E minor', 116, 3, 'NCL_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['espiritu-santo-fuzz-ss-president-coolidge', 'SS President Coolidge', 'Espiritu Santo Fuzz', 'D minor', 104, 3, 'NCL_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['tanna-electric-mount-yasur', 'Mount Yasur', 'Tanna Electric', 'G major', 122, 3, 'NCL_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['tanna-electric-port-resolution', 'Port Resolution', 'Tanna Electric', 'A minor', 110, 3, 'NCL_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['malekula-riot-malekula-island', 'Malekula Island', 'Malekula Riot', 'D major', 98, 2, 'NCL_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['malekula-riot-norsup-beach', 'Norsup Beach', 'Malekula Riot', 'E minor', 92, 2, 'NCL_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['pentecote-steel-pentecost-island', 'Pentecost Island', 'Pentecôte Steel', 'D minor', 128, 3, 'NCL_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['pentecote-steel-naghol-land-dive', 'Naghol Land Dive', 'Pentecôte Steel', 'G major', 134, 3, 'NCL_G', 'REP90', 'STD_MIX', 'G D Em C'],

  // Greenlandic and Sámi rock
  // Greenland
  ['nuuk-static-nuuk-harbor', 'Nuuk Harbor', 'Nuuk Static', 'E minor', 116, 3, 'GRL_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['nuuk-static-sermitsiaq-mountain', 'Sermitsiaq Mountain', 'Nuuk Static', 'D minor', 104, 3, 'GRL_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['ilulissat-fuzz-ilulissat-icefjord', 'Ilulissat Icefjord', 'Ilulissat Fuzz', 'G major', 122, 3, 'GRL_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['ilulissat-fuzz-sermermiut', 'Sermermiut', 'Ilulissat Fuzz', 'A minor', 110, 3, 'GRL_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['sisimiut-electric-sisimiut-harbor', 'Sisimiut Harbor', 'Sisimiut Electric', 'D major', 98, 2, 'GRL_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['sisimiut-electric-mount-nasaasaaq', 'Mount Nasaasaaq', 'Sisimiut Electric', 'E minor', 92, 2, 'GRL_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['qaqortoq-riot-qaqortoq-harbor', 'Qaqortoq Harbor', 'Qaqortoq Riot', 'D minor', 128, 3, 'GRL_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['qaqortoq-riot-qaqortoq-fountain', 'Qaqortoq Fountain', 'Qaqortoq Riot', 'G major', 134, 3, 'GRL_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['uummannaq-steel-uummannaq-mountain', 'Uummannaq Mountain', 'Uummannaq Steel', 'A minor', 146, 4, 'GRL_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['uummannaq-steel-uummannaq-heart', 'Uummannaq Heart', 'Uummannaq Steel', 'D minor', 152, 4, 'GRL_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  // Sápmi
  ['kautokeino-static-kautokeino-river', 'Kautokeino River', 'Kautokeino Static', 'E minor', 158, 4, 'GRL_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['kautokeino-static-kautokeino-winter-market', 'Kautokeino Winter Market', 'Kautokeino Static', 'D major', 142, 4, 'GRL_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['karasjohka-fuzz-karasjohka', 'Kárášjohka', 'Kárášjohka Fuzz', 'E minor', 106, 3, 'GRL_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['karasjohka-fuzz-karasjok-winter', 'Karasjok Winter', 'Kárášjohka Fuzz', 'D minor', 120, 3, 'GRL_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['inari-electric-lake-inari', 'Lake Inari', 'Inari Electric', 'G major', 88, 2, 'GRL_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['inari-electric-siida-museum', 'Siida Museum', 'Inari Electric', 'A minor', 124, 3, 'GRL_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['jokkmokk-riot-jokkmokk-market', 'Jokkmokk Market', 'Jokkmokk Riot', 'D major', 130, 3, 'GRL_D', 'REP90', 'STD_MIX', 'D A G'],
  ['jokkmokk-riot-arctic-circle-line', 'Arctic Circle Line', 'Jokkmokk Riot', 'A minor', 96, 2, 'GRL_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['kiruna-steel-kiruna-mine', 'Kiruna Mine', 'Kiruna Steel', 'G major', 138, 3, 'GRL_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['kiruna-steel-abisko-canyon', 'Abisko Canyon', 'Kiruna Steel', 'E minor', 162, 4, 'GRL_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],

  // Andorran and Monégasque rock
  // Andorra
  ['andorra-la-vella-static-andorra-la-vella', 'Andorra la Vella', 'Andorra la Vella Static', 'A minor', 146, 4, 'AND_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['andorra-la-vella-static-pont-de-paris', 'Pont de París', 'Andorra la Vella Static', 'D minor', 152, 4, 'AND_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['encamp-fuzz-engolasters-lake', 'Engolasters Lake', 'Encamp Fuzz', 'E minor', 158, 4, 'AND_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['encamp-fuzz-encamp-old-town', 'Encamp Old Town', 'Encamp Fuzz', 'D major', 142, 4, 'AND_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['canillo-electric-mirador-roc-del-quer', 'Mirador Roc del Quer', 'Canillo Electric', 'E minor', 106, 3, 'AND_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['canillo-electric-canillo-old-town', 'Canillo Old Town', 'Canillo Electric', 'D minor', 120, 3, 'AND_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['ordino-riot-sorteny-valley', 'Sorteny Valley', 'Ordino Riot', 'G major', 88, 2, 'AND_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['ordino-riot-ordino-old-town', 'Ordino Old Town', 'Ordino Riot', 'A minor', 124, 3, 'AND_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['sant-julia-steel-sant-julia-de-loria', 'Sant Julià de Lòria', 'Sant Julià Steel', 'D major', 130, 3, 'AND_D', 'REP90', 'STD_MIX', 'D A G'],
  ['sant-julia-steel-la-rabassa-forest', 'La Rabassa Forest', 'Sant Julià Steel', 'A minor', 96, 2, 'AND_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  // Monaco
  ['monte-carlo-static-monte-carlo', 'Monte Carlo', 'Monte Carlo Static', 'G major', 138, 3, 'AND_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['monte-carlo-static-casino-square', 'Casino Square', 'Monte Carlo Static', 'E minor', 162, 4, 'AND_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['la-condamine-fuzz-la-condamine', 'La Condamine', 'La Condamine Fuzz', 'E minor', 116, 3, 'AND_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['la-condamine-fuzz-port-hercule', 'Port Hercule', 'La Condamine Fuzz', 'D minor', 104, 3, 'AND_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['fontvieille-electric-fontvieille-harbor', 'Fontvieille Harbor', 'Fontvieille Electric', 'G major', 122, 3, 'AND_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['fontvieille-electric-princess-grace-rose-garden', 'Princess Grace Rose Garden', 'Fontvieille Electric', 'A minor', 110, 3, 'AND_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['larvotto-riot-larvotto-beach', 'Larvotto Beach', 'Larvotto Riot', 'D major', 98, 2, 'AND_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['larvotto-riot-japanese-garden', 'Japanese Garden', 'Larvotto Riot', 'E minor', 92, 2, 'AND_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['monaco-ville-steel-monaco-ville', 'Monaco-Ville', 'Monaco-Ville Steel', 'D minor', 128, 3, 'AND_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['monaco-ville-steel-prince-s-palace', 'Prince\'s Palace', 'Monaco-Ville Steel', 'G major', 134, 3, 'AND_G', 'REP90', 'STD_MIX', 'G D Em C'],

  // Réunion and Mauritian rock
  // Réunion
  ['saint-denis-static-saint-denis', 'Saint-Denis', 'Saint-Denis Static', 'E minor', 116, 3, 'REU_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['saint-denis-static-le-barachois', 'Le Barachois', 'Saint-Denis Static', 'D minor', 104, 3, 'REU_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['saint-pierre-fuzz-saint-pierre', 'Saint-Pierre', 'Saint-Pierre Fuzz', 'G major', 122, 3, 'REU_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['saint-pierre-fuzz-terre-sainte-beach', 'Terre Sainte Beach', 'Saint-Pierre Fuzz', 'A minor', 110, 3, 'REU_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['saint-gilles-electric-saint-gilles', 'Saint-Gilles', 'Saint-Gilles Electric', 'D major', 98, 2, 'REU_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['saint-gilles-electric-ermitage-lagoon', 'Ermitage Lagoon', 'Saint-Gilles Electric', 'E minor', 92, 2, 'REU_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['cilaos-riot-cilaos', 'Cilaos', 'Cilaos Riot', 'D minor', 128, 3, 'REU_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['cilaos-riot-piton-des-neiges', 'Piton des Neiges', 'Cilaos Riot', 'G major', 134, 3, 'REU_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['piton-de-la-fournaise-steel-piton-de-la-fournaise', 'Piton de la Fournaise', 'Piton de la Fournaise Steel', 'A minor', 146, 4, 'REU_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['piton-de-la-fournaise-steel-plaine-des-sables', 'Plaine des Sables', 'Piton de la Fournaise Steel', 'D minor', 152, 4, 'REU_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  // Mauritius
  ['port-louis-static-port-louis', 'Port Louis', 'Port Louis Static', 'E minor', 158, 4, 'REU_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['port-louis-static-caudan-waterfront', 'Caudan Waterfront', 'Port Louis Static', 'D major', 142, 4, 'REU_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['grand-baie-fuzz-grand-baie', 'Grand Baie', 'Grand Baie Fuzz', 'E minor', 106, 3, 'REU_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['grand-baie-fuzz-pereybere-beach', 'Pereybère Beach', 'Grand Baie Fuzz', 'D minor', 120, 3, 'REU_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['curepipe-electric-curepipe', 'Curepipe', 'Curepipe Electric', 'G major', 88, 2, 'REU_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['curepipe-electric-trou-aux-cerfs', 'Trou aux Cerfs', 'Curepipe Electric', 'A minor', 124, 3, 'REU_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['mahebourg-riot-mahebourg', 'Mahébourg', 'Mahébourg Riot', 'D major', 130, 3, 'REU_D', 'REP90', 'STD_MIX', 'D A G'],
  ['mahebourg-riot-blue-bay-beach', 'Blue Bay Beach', 'Mahébourg Riot', 'A minor', 96, 2, 'REU_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['chamarel-steel-chamarel', 'Chamarel', 'Chamarel Steel', 'G major', 138, 3, 'REU_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['chamarel-steel-seven-colored-earths', 'Seven Colored Earths', 'Chamarel Steel', 'E minor', 162, 4, 'REU_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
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

export const EXPANSION102_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION102_PATTERNS[pattern];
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

export const EXPANSION102_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
