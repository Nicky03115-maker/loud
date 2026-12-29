// Catalog definitions for the 100 songs added in the hundred-and-seventh library
// expansion (song batch 105). Spread across five lanes: Guadeloupean and
// Martiniquan rock (20 songs, 10 bands); Barbadian rock (20 songs, 10 bands);
// Ecuadorian rock (20 songs, 10 bands); Montenegrin rock (20 songs, 10 bands);
// and Manx and Cornish rock (20 songs, 10 bands).
// All 50 bands are new to the library. Every song was checked
// against the full library by artist and title before it was added. Song pages
// are normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has
// 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Guadeloupean and Martiniquan rock. Basse-Terre garage rock, Fort-de-France grooves and Antillean riffs.
const GLP_PATTERNS = {
  GLP_EM: EXPANSION83_PATTERNS.JP_EM,
  GLP_AM: EXPANSION83_PATTERNS.JP_AM,
  GLP_G: EXPANSION83_PATTERNS.JP_G,
  GLP_D: EXPANSION83_PATTERNS.NWV_D,
  GLP_DM: EXPANSION83_PATTERNS.JP_ALT2,
  GLP_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  GLP_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  GLP_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  GLP_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

const MTQ_PATTERNS = {
  MTQ_EM: EXPANSION83_PATTERNS.JP_EM,
  MTQ_AM: EXPANSION83_PATTERNS.JP_AM,
  MTQ_G: EXPANSION83_PATTERNS.JP_G,
  MTQ_D: EXPANSION83_PATTERNS.NWV_D,
  MTQ_DM: EXPANSION83_PATTERNS.JP_ALT2,
  MTQ_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  MTQ_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  MTQ_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  MTQ_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Barbadian rock. Bridgetown garage rock, Bathsheba grooves and Bajan riffs.

const BRB_PATTERNS = {
  BRB_EM: EXPANSION83_PATTERNS.JP_EM,
  BRB_AM: EXPANSION83_PATTERNS.JP_AM,
  BRB_G: EXPANSION83_PATTERNS.JP_G,
  BRB_D: EXPANSION83_PATTERNS.NWV_D,
  BRB_DM: EXPANSION83_PATTERNS.JP_ALT2,
  BRB_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  BRB_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  BRB_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  BRB_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Ecuadorian rock. Quito garage rock, Guayaquil grooves and Andean riffs.

const ECU_PATTERNS = {
  ECU_EM: EXPANSION83_PATTERNS.JP_EM,
  ECU_AM: EXPANSION83_PATTERNS.JP_AM,
  ECU_G: EXPANSION83_PATTERNS.JP_G,
  ECU_D: EXPANSION83_PATTERNS.NWV_D,
  ECU_DM: EXPANSION83_PATTERNS.JP_ALT2,
  ECU_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  ECU_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  ECU_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  ECU_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Montenegrin rock. Podgorica garage rock, Kotor grooves and Adriatic riffs.

const MNE_PATTERNS = {
  MNE_EM: EXPANSION83_PATTERNS.JP_EM,
  MNE_AM: EXPANSION83_PATTERNS.JP_AM,
  MNE_G: EXPANSION83_PATTERNS.JP_G,
  MNE_D: EXPANSION83_PATTERNS.NWV_D,
  MNE_DM: EXPANSION83_PATTERNS.JP_ALT2,
  MNE_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  MNE_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  MNE_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  MNE_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Manx and Cornish rock. Douglas garage rock, Penzance grooves and Celtic riffs.

const IOM_PATTERNS = {
  IOM_EM: EXPANSION83_PATTERNS.JP_EM,
  IOM_AM: EXPANSION83_PATTERNS.JP_AM,
  IOM_G: EXPANSION83_PATTERNS.JP_G,
  IOM_D: EXPANSION83_PATTERNS.NWV_D,
  IOM_DM: EXPANSION83_PATTERNS.JP_ALT2,
  IOM_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  IOM_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  IOM_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  IOM_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

const CON_PATTERNS = {
  CON_EM: EXPANSION83_PATTERNS.JP_EM,
  CON_AM: EXPANSION83_PATTERNS.JP_AM,
  CON_G: EXPANSION83_PATTERNS.JP_G,
  CON_D: EXPANSION83_PATTERNS.NWV_D,
  CON_DM: EXPANSION83_PATTERNS.JP_ALT2,
  CON_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  CON_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  CON_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  CON_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION107_PATTERNS = {
  ...GLP_PATTERNS,
  ...MTQ_PATTERNS,
  ...BRB_PATTERNS,
  ...ECU_PATTERNS,
  ...MNE_PATTERNS,
  ...IOM_PATTERNS,
  ...CON_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Guadeloupean and Martiniquan
  // Guadeloupe
  ['basse-terre-voltage-soufriere-steam', 'Soufriere Steam', 'Basse-Terre Voltage', 'A minor', 146, 4, 'GLP_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['basse-terre-voltage-basse-terre-dawn', 'Basse-Terre Dawn', 'Basse-Terre Voltage', 'D minor', 152, 4, 'GLP_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['pointe-a-pitre-fuse-darse-market', 'Darse Market', 'Pointe-a-Pitre Fuse', 'E minor', 158, 4, 'GLP_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['pointe-a-pitre-fuse-memorial-acte-lights', 'Memorial ACTe Lights', 'Pointe-a-Pitre Fuse', 'D major', 142, 4, 'GLP_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['grande-terre-tides-gosier-shore', 'Gosier Shore', 'Grande-Terre Tides', 'E minor', 106, 3, 'GLP_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['grande-terre-tides-port-louis-fort', 'Port-Louis Fort', 'Grande-Terre Tides', 'D minor', 120, 3, 'GLP_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['marie-galante-drift-saint-louis-mill', 'Saint-Louis Mill', 'Marie-Galante Drift', 'G major', 88, 2, 'GLP_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['marie-galante-drift-cemetery-beach', 'Cemetery Beach', 'Marie-Galante Drift', 'A minor', 124, 3, 'GLP_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['les-saintes-echo-fort-napoleon', 'Fort Napoleon', 'Les Saintes Echo', 'D major', 130, 3, 'GLP_D', 'REP90', 'STD_MIX', 'D A G'],
  ['les-saintes-echo-sugar-loaf-rock', 'Sugar Loaf Rock', 'Les Saintes Echo', 'A minor', 162, 4, 'GLP_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  // Martinique
  ['fort-de-france-riot-savanna-evening', 'Savanna Evening', 'Fort-de-France Riot', 'A minor', 146, 4, 'MTQ_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['fort-de-france-riot-schoelcher-library', 'Schoelcher Library', 'Fort-de-France Riot', 'D minor', 152, 4, 'MTQ_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['montagne-pelee-wire-pelee-ash', 'Pelee Ash', 'Montagne Pelee Wire', 'E minor', 158, 4, 'MTQ_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['montagne-pelee-wire-saint-pierre-ruins', 'Saint-Pierre Ruins', 'Montagne Pelee Wire', 'D major', 142, 4, 'MTQ_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['le-diamant-static-diamond-rock', 'Diamond Rock', 'Le Diamant Static', 'E minor', 106, 3, 'MTQ_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['le-diamant-static-anse-cafard', 'Anse Cafard', 'Le Diamant Static', 'D minor', 120, 3, 'MTQ_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['sainte-anne-current-pointe-marin', 'Pointe Marin', 'Sainte-Anne Current', 'G major', 88, 2, 'MTQ_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['sainte-anne-current-petrification-savanna', 'Petrification Savanna', 'Sainte-Anne Current', 'A minor', 124, 3, 'MTQ_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['tartane-breeze-caravelle-peninsula', 'Caravelle Peninsula', 'Tartane Breeze', 'D major', 130, 3, 'MTQ_D', 'REP90', 'STD_MIX', 'D A G'],
  ['tartane-breeze-basse-pointe-shore', 'Basse-Pointe Shore', 'Tartane Breeze', 'A minor', 162, 4, 'MTQ_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],

  // Barbadian
  // Barbados
  ['bridgetown-signal-chamberlain-bridge', 'Chamberlain Bridge', 'Bridgetown Signal', 'A minor', 146, 4, 'BRB_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['bridgetown-signal-swan-street-morning', 'Swan Street Morning', 'Bridgetown Signal', 'D minor', 152, 4, 'BRB_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['bathsheba-drift-soup-bowl', 'Soup Bowl', 'Bathsheba Drift', 'E minor', 158, 4, 'BRB_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['bathsheba-drift-bathsheba-bay', 'Bathsheba Bay', 'Bathsheba Drift', 'D major', 142, 4, 'BRB_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['oistins-ember-oistins-fish-fry', 'Oistins Fish Fry', 'Oistins Ember', 'E minor', 106, 3, 'BRB_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['oistins-ember-enterprise-beach', 'Enterprise Beach', 'Oistins Ember', 'D minor', 120, 3, 'BRB_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['speightstown-fuzz-arlington-house', 'Arlington House', 'Speightstown Fuzz', 'G major', 88, 2, 'BRB_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['speightstown-fuzz-speightstown-pier', 'Speightstown Pier', 'Speightstown Fuzz', 'A minor', 124, 3, 'BRB_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['harrison-riff-harrison-s-cave', 'Harrison\'s Cave', 'Harrison Riff', 'D major', 130, 3, 'BRB_D', 'REP90', 'STD_MIX', 'D A G'],
  ['harrison-riff-welchman-hall-gully', 'Welchman Hall Gully', 'Harrison Riff', 'A minor', 162, 4, 'BRB_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['crane-tides-crane-beach', 'Crane Beach', 'Crane Tides', 'A minor', 146, 4, 'BRB_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['crane-tides-sam-lord-s-castle', 'Sam Lord\'s Castle', 'Crane Tides', 'D minor', 152, 4, 'BRB_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['holetown-echo-holetown-monument', 'Holetown Monument', 'Holetown Echo', 'E minor', 158, 4, 'BRB_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['holetown-echo-folkestone-beach', 'Folkestone Beach', 'Holetown Echo', 'D major', 142, 4, 'BRB_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['ragged-point-volt-ragged-point-light', 'Ragged Point Light', 'Ragged Point Volt', 'E minor', 106, 3, 'BRB_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['ragged-point-volt-east-coast-road', 'East Coast Road', 'Ragged Point Volt', 'D minor', 120, 3, 'BRB_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['farley-mist-farley-hill', 'Farley Hill', 'Farley Mist', 'G major', 88, 2, 'BRB_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['farley-mist-barbados-wildlife-reserve', 'Barbados Wildlife Reserve', 'Farley Mist', 'A minor', 124, 3, 'BRB_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['carlisle-current-carlisle-bay', 'Carlisle Bay', 'Carlisle Current', 'D major', 130, 3, 'BRB_D', 'REP90', 'STD_MIX', 'D A G'],
  ['carlisle-current-needham-s-point', 'Needham\'s Point', 'Carlisle Current', 'A minor', 162, 4, 'BRB_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],

  // Ecuadorian
  // Ecuador
  ['quito-signal-panecillo-view', 'Panecillo View', 'Quito Signal', 'A minor', 146, 4, 'ECU_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['quito-signal-mitad-del-mundo', 'Mitad del Mundo', 'Quito Signal', 'D minor', 152, 4, 'ECU_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['guayaquil-tides-malecon-2000', 'Malecon 2000', 'Guayaquil Tides', 'E minor', 158, 4, 'ECU_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['guayaquil-tides-las-penas-steps', 'Las Penas Steps', 'Guayaquil Tides', 'D major', 142, 4, 'ECU_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['cuenca-drift-cathedral-domes', 'Cathedral Domes', 'Cuenca Drift', 'E minor', 106, 3, 'ECU_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['cuenca-drift-turquoise-river', 'Turquoise River', 'Cuenca Drift', 'D minor', 120, 3, 'ECU_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['banos-ember-pailon-del-diablo', 'Pailon del Diablo', 'Banos Ember', 'G major', 88, 2, 'ECU_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['banos-ember-treehouse-view', 'Treehouse View', 'Banos Ember', 'A minor', 124, 3, 'ECU_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['otavalo-fuse-poncho-market', 'Poncho Market', 'Otavalo Fuse', 'D major', 130, 3, 'ECU_D', 'REP90', 'STD_MIX', 'D A G'],
  ['otavalo-fuse-cotacachi-peak', 'Cotacachi Peak', 'Otavalo Fuse', 'A minor', 162, 4, 'ECU_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['mindo-mist-cloud-forest', 'Cloud Forest', 'Mindo Mist', 'A minor', 146, 4, 'ECU_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['mindo-mist-mindo-waterfalls', 'Mindo Waterfalls', 'Mindo Mist', 'D minor', 152, 4, 'ECU_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['loja-static-city-gate', 'City Gate', 'Loja Static', 'E minor', 158, 4, 'ECU_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['loja-static-podocarpus-trail', 'Podocarpus Trail', 'Loja Static', 'D major', 142, 4, 'ECU_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['manta-riff-malecon-lights', 'Malecon Lights', 'Manta Riff', 'E minor', 106, 3, 'ECU_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['manta-riff-montanita-shore', 'Montanita Shore', 'Manta Riff', 'D minor', 120, 3, 'ECU_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['cotopaxi-volt-snow-line', 'Snow Line', 'Cotopaxi Volt', 'G major', 88, 2, 'ECU_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['cotopaxi-volt-limpiopungo-lake', 'Limpiopungo Lake', 'Cotopaxi Volt', 'A minor', 124, 3, 'ECU_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['galapagos-echo-tortuga-bay', 'Tortuga Bay', 'Galapagos Echo', 'D major', 130, 3, 'ECU_D', 'REP90', 'STD_MIX', 'D A G'],
  ['galapagos-echo-bartolome-peak', 'Bartolome Peak', 'Galapagos Echo', 'A minor', 162, 4, 'ECU_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],

  // Montenegrin
  // Montenegro
  ['podgorica-riot-moraca-bridge', 'Moraca Bridge', 'Podgorica Riot', 'A minor', 146, 4, 'MNE_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['podgorica-riot-gorica-hill', 'Gorica Hill', 'Podgorica Riot', 'D minor', 152, 4, 'MNE_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['kotor-current-san-giovanni-walls', 'San Giovanni Walls', 'Kotor Current', 'E minor', 158, 4, 'MNE_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['kotor-current-bay-of-kotor', 'Bay of Kotor', 'Kotor Current', 'D major', 142, 4, 'MNE_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['budva-tides-mogren-beach', 'Mogren Beach', 'Budva Tides', 'E minor', 106, 3, 'MNE_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['budva-tides-old-town-gate', 'Old Town Gate', 'Budva Tides', 'D minor', 120, 3, 'MNE_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['herceg-novi-fuse-forte-mare', 'Forte Mare', 'Herceg Novi Fuse', 'G major', 88, 2, 'MNE_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['herceg-novi-fuse-savina-monastery', 'Savina Monastery', 'Herceg Novi Fuse', 'A minor', 124, 3, 'MNE_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['zabljak-drift-black-lake', 'Black Lake', 'Zabljak Drift', 'D major', 130, 3, 'MNE_D', 'REP90', 'STD_MIX', 'D A G'],
  ['zabljak-drift-tara-canyon', 'Tara Canyon', 'Zabljak Drift', 'A minor', 162, 4, 'MNE_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['cetinje-signal-blue-palace', 'Blue Palace', 'Cetinje Signal', 'A minor', 146, 4, 'MNE_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['cetinje-signal-lovcen-steps', 'Lovcen Steps', 'Cetinje Signal', 'D minor', 152, 4, 'MNE_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['perast-echo-our-lady-of-rocks', 'Our Lady of Rocks', 'Perast Echo', 'E minor', 158, 4, 'MNE_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['perast-echo-perast-quay', 'Perast Quay', 'Perast Echo', 'D major', 142, 4, 'MNE_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['ulcinj-ember-velika-plaza', 'Velika Plaza', 'Ulcinj Ember', 'E minor', 106, 3, 'MNE_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['ulcinj-ember-old-town-walls', 'Old Town Walls', 'Ulcinj Ember', 'D minor', 120, 3, 'MNE_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['bar-static-stari-bar', 'Stari Bar', 'Bar Static', 'G major', 88, 2, 'MNE_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['bar-static-ratac-shore', 'Ratac Shore', 'Bar Static', 'A minor', 124, 3, 'MNE_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['pljevlja-wire-holy-trinity-church', 'Holy Trinity Church', 'Pljevlja Wire', 'D major', 130, 3, 'MNE_D', 'REP90', 'STD_MIX', 'D A G'],
  ['pljevlja-wire-tara-bridge', 'Tara Bridge', 'Pljevlja Wire', 'A minor', 162, 4, 'MNE_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],

  // Manx and Cornish
  // Isle of Man
  ['douglas-signal-tower-of-refuge', 'Tower of Refuge', 'Douglas Signal', 'A minor', 146, 4, 'IOM_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['douglas-signal-douglas-promenade', 'Douglas Promenade', 'Douglas Signal', 'D minor', 152, 4, 'IOM_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['peel-drift-peel-castle', 'Peel Castle', 'Peel Drift', 'E minor', 158, 4, 'IOM_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['peel-drift-glen-maye', 'Glen Maye', 'Peel Drift', 'D major', 142, 4, 'IOM_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['ramsey-tides-queen-s-pier', 'Queen\'s Pier', 'Ramsey Tides', 'E minor', 106, 3, 'IOM_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['ramsey-tides-maughold-head', 'Maughold Head', 'Ramsey Tides', 'D minor', 120, 3, 'IOM_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['castletown-fuse-castle-rushen', 'Castle Rushen', 'Castletown Fuse', 'G major', 88, 2, 'IOM_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['castletown-fuse-old-grammar-school', 'Old Grammar School', 'Castletown Fuse', 'A minor', 124, 3, 'IOM_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['snaefell-echo-snaefell-summit', 'Snaefell Summit', 'Snaefell Echo', 'D major', 130, 3, 'IOM_D', 'REP90', 'STD_MIX', 'D A G'],
  ['snaefell-echo-laxey-wheel', 'Laxey Wheel', 'Snaefell Echo', 'A minor', 162, 4, 'IOM_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  // Cornwall
  ['penzance-current-st-michael-s-mount', 'St Michael\'s Mount', 'Penzance Current', 'A minor', 146, 4, 'CON_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['penzance-current-jubilee-pool', 'Jubilee Pool', 'Penzance Current', 'D minor', 152, 4, 'CON_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['st-ives-ember-porthmeor-beach', 'Porthmeor Beach', 'St Ives Ember', 'E minor', 158, 4, 'CON_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['st-ives-ember-tate-st-ives', 'Tate St Ives', 'St Ives Ember', 'D major', 142, 4, 'CON_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['falmouth-riff-pendennis-castle', 'Pendennis Castle', 'Falmouth Riff', 'E minor', 106, 3, 'CON_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['falmouth-riff-swanpool-beach', 'Swanpool Beach', 'Falmouth Riff', 'D minor', 120, 3, 'CON_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['padstow-tides-padstow-quay', 'Padstow Quay', 'Padstow Tides', 'G major', 88, 2, 'CON_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['padstow-tides-trevose-head', 'Trevose Head', 'Padstow Tides', 'A minor', 124, 3, 'CON_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['land-s-end-static-first-and-last-house', 'First and Last House', 'Land\'s End Static', 'D major', 130, 3, 'CON_D', 'REP90', 'STD_MIX', 'D A G'],
  ['land-s-end-static-cape-cornwall', 'Cape Cornwall', 'Land\'s End Static', 'A minor', 162, 4, 'CON_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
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

export const EXPANSION107_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION107_PATTERNS[pattern];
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

export const EXPANSION107_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
