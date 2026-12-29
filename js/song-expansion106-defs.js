// Catalog definitions for the 100 songs added in the hundred-and-sixth library
// expansion (song batch 104). Spread across five lanes: Burkinabe and
// Nigerien rock (20 songs, 10 bands); Ugandan and Comorian rock (20 songs,
// 10 bands); Gabonese and Equatorial Guinean rock (20 songs, 10 bands);
// Haitian rock (20 songs, 10 bands); and Saint Vincentian and Grenadian
// rock (20 songs, 10 bands).
// All 50 bands are new to the library. Every song was checked
// against the full library by artist and title before it was added. Song pages
// are normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has
// 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Burkinabe and Nigerien rock. Ouagadougou garage rock, Niamey grooves and Sahel riffs.
const BFA_PATTERNS = {
  BFA_EM: EXPANSION83_PATTERNS.JP_EM,
  BFA_AM: EXPANSION83_PATTERNS.JP_AM,
  BFA_G: EXPANSION83_PATTERNS.JP_G,
  BFA_D: EXPANSION83_PATTERNS.NWV_D,
  BFA_DM: EXPANSION83_PATTERNS.JP_ALT2,
  BFA_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  BFA_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  BFA_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  BFA_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

const NER_PATTERNS = {
  NER_EM: EXPANSION83_PATTERNS.JP_EM,
  NER_AM: EXPANSION83_PATTERNS.JP_AM,
  NER_G: EXPANSION83_PATTERNS.JP_G,
  NER_D: EXPANSION83_PATTERNS.NWV_D,
  NER_DM: EXPANSION83_PATTERNS.JP_ALT2,
  NER_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  NER_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  NER_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  NER_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Ugandan and Comorian rock. Kampala garage rock, Moroni grooves and Indian Ocean riffs.

const UGA_PATTERNS = {
  UGA_EM: EXPANSION83_PATTERNS.JP_EM,
  UGA_AM: EXPANSION83_PATTERNS.JP_AM,
  UGA_G: EXPANSION83_PATTERNS.JP_G,
  UGA_D: EXPANSION83_PATTERNS.NWV_D,
  UGA_DM: EXPANSION83_PATTERNS.JP_ALT2,
  UGA_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  UGA_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  UGA_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  UGA_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

const COM_PATTERNS = {
  COM_EM: EXPANSION83_PATTERNS.JP_EM,
  COM_AM: EXPANSION83_PATTERNS.JP_AM,
  COM_G: EXPANSION83_PATTERNS.JP_G,
  COM_D: EXPANSION83_PATTERNS.NWV_D,
  COM_DM: EXPANSION83_PATTERNS.JP_ALT2,
  COM_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  COM_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  COM_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  COM_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Gabonese and Equatorial Guinean rock. Libreville garage rock, Malabo grooves and Atlantic riffs.

const GAB_PATTERNS = {
  GAB_EM: EXPANSION83_PATTERNS.JP_EM,
  GAB_AM: EXPANSION83_PATTERNS.JP_AM,
  GAB_G: EXPANSION83_PATTERNS.JP_G,
  GAB_D: EXPANSION83_PATTERNS.NWV_D,
  GAB_DM: EXPANSION83_PATTERNS.JP_ALT2,
  GAB_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  GAB_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  GAB_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  GAB_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

const GNQ_PATTERNS = {
  GNQ_EM: EXPANSION83_PATTERNS.JP_EM,
  GNQ_AM: EXPANSION83_PATTERNS.JP_AM,
  GNQ_G: EXPANSION83_PATTERNS.JP_G,
  GNQ_D: EXPANSION83_PATTERNS.NWV_D,
  GNQ_DM: EXPANSION83_PATTERNS.JP_ALT2,
  GNQ_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  GNQ_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  GNQ_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  GNQ_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Haitian rock. Port-au-Prince garage rock, Jacmel grooves and Creole riffs.

const HTI_PATTERNS = {
  HTI_EM: EXPANSION83_PATTERNS.JP_EM,
  HTI_AM: EXPANSION83_PATTERNS.JP_AM,
  HTI_G: EXPANSION83_PATTERNS.JP_G,
  HTI_D: EXPANSION83_PATTERNS.NWV_D,
  HTI_DM: EXPANSION83_PATTERNS.JP_ALT2,
  HTI_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  HTI_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  HTI_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  HTI_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Saint Vincentian and Grenadian rock. Kingstown garage rock, St George's grooves and Grenadine riffs.

const VCT_PATTERNS = {
  VCT_EM: EXPANSION83_PATTERNS.JP_EM,
  VCT_AM: EXPANSION83_PATTERNS.JP_AM,
  VCT_G: EXPANSION83_PATTERNS.JP_G,
  VCT_D: EXPANSION83_PATTERNS.NWV_D,
  VCT_DM: EXPANSION83_PATTERNS.JP_ALT2,
  VCT_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  VCT_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  VCT_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  VCT_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

const GRD_PATTERNS = {
  GRD_EM: EXPANSION83_PATTERNS.JP_EM,
  GRD_AM: EXPANSION83_PATTERNS.JP_AM,
  GRD_G: EXPANSION83_PATTERNS.JP_G,
  GRD_D: EXPANSION83_PATTERNS.NWV_D,
  GRD_DM: EXPANSION83_PATTERNS.JP_ALT2,
  GRD_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  GRD_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  GRD_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  GRD_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION106_PATTERNS = {
  ...BFA_PATTERNS,
  ...NER_PATTERNS,
  ...UGA_PATTERNS,
  ...COM_PATTERNS,
  ...GAB_PATTERNS,
  ...GNQ_PATTERNS,
  ...HTI_PATTERNS,
  ...VCT_PATTERNS,
  ...GRD_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Burkinabe and Nigerien
  // Burkina Faso
  ['ouaga-skyline-kadiogo-dawn', 'Kadiogo Dawn', 'Ouaga Skyline', 'A minor', 146, 4, 'BFA_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['ouaga-skyline-place-des-cineastes', 'Place des Cineastes', 'Ouaga Skyline', 'D minor', 152, 4, 'BFA_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['bobo-nightline-bobo-grand-mosque', 'Bobo Grand Mosque', 'Bobo Nightline', 'E minor', 158, 4, 'BFA_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['bobo-nightline-tengrela-shore', 'Tengrela Shore', 'Bobo Nightline', 'D major', 142, 4, 'BFA_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['sindou-drift-sindou-peaks', 'Sindou Peaks', 'Sindou Drift', 'E minor', 106, 3, 'BFA_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['sindou-drift-karfiguela-falls', 'Karfiguela Falls', 'Sindou Drift', 'D minor', 120, 3, 'BFA_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['loropeni-riff-loropeni-walls', 'Loropeni Walls', 'Loropeni Riff', 'G major', 88, 2, 'BFA_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['loropeni-riff-nazinga-trail', 'Nazinga Trail', 'Loropeni Riff', 'A minor', 124, 3, 'BFA_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['nakambe-wire-mouhoun-bend', 'Mouhoun Bend', 'Nakambe Wire', 'D major', 130, 3, 'BFA_D', 'REP90', 'STD_MIX', 'D A G'],
  ['nakambe-wire-lake-bam-morning', 'Lake Bam Morning', 'Nakambe Wire', 'A minor', 162, 4, 'BFA_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  // Niger
  ['niamey-current-kennedy-bridge', 'Kennedy Bridge', 'Niamey Current', 'A minor', 146, 4, 'NER_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['niamey-current-niger-river-glow', 'Niger River Glow', 'Niamey Current', 'D minor', 152, 4, 'NER_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['agadez-riff-agadez-minaret', 'Agadez Minaret', 'Agadez Riff', 'E minor', 158, 4, 'NER_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['agadez-riff-tenere-dust', 'Tenere Dust', 'Agadez Riff', 'D major', 142, 4, 'NER_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['zinder-fuse-zinder-sultan-palace', 'Zinder Sultan Palace', 'Zinder Fuse', 'E minor', 106, 3, 'NER_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['zinder-fuse-birni-gate', 'Birni Gate', 'Zinder Fuse', 'D minor', 120, 3, 'NER_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['maradi-static-maradi-market', 'Maradi Market', 'Maradi Static', 'G major', 88, 2, 'NER_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['maradi-static-goulbi-stream', 'Goulbi Stream', 'Maradi Static', 'A minor', 124, 3, 'NER_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['bilma-drift-bilma-oasis', 'Bilma Oasis', 'Bilma Drift', 'D major', 130, 3, 'NER_D', 'REP90', 'STD_MIX', 'D A G'],
  ['bilma-drift-koure-giraffes', 'Koure Giraffes', 'Bilma Drift', 'A minor', 162, 4, 'NER_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],

  // Ugandan and Comorian
  // Uganda
  ['kampala-signal-nakasero-hill', 'Nakasero Hill', 'Kampala Signal', 'A minor', 146, 4, 'UGA_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['kampala-signal-owino-morning', 'Owino Morning', 'Kampala Signal', 'D minor', 152, 4, 'UGA_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['jinja-source-source-of-the-nile', 'Source of the Nile', 'Jinja Source', 'E minor', 158, 4, 'UGA_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['jinja-source-bujagali-rapids', 'Bujagali Rapids', 'Jinja Source', 'D major', 142, 4, 'UGA_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['bwindi-mist-bwindi-canopy', 'Bwindi Canopy', 'Bwindi Mist', 'E minor', 106, 3, 'UGA_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['bwindi-mist-lake-bunyonyi', 'Lake Bunyonyi', 'Bwindi Mist', 'D minor', 120, 3, 'UGA_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['gulu-ember-gulu-market', 'Gulu Market', 'Gulu Ember', 'G major', 88, 2, 'UGA_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['gulu-ember-aruu-falls', 'Aruu Falls', 'Gulu Ember', 'A minor', 124, 3, 'UGA_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['entebbe-breeze-entebbe-pier', 'Entebbe Pier', 'Entebbe Breeze', 'D major', 130, 3, 'UGA_D', 'REP90', 'STD_MIX', 'D A G'],
  ['entebbe-breeze-ssese-islands', 'Ssese Islands', 'Entebbe Breeze', 'A minor', 162, 4, 'UGA_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  // Comoros
  ['moroni-current-volo-volo-market', 'Volo Volo Market', 'Moroni Current', 'A minor', 146, 4, 'COM_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['moroni-current-old-friday-mosque', 'Old Friday Mosque', 'Moroni Current', 'D minor', 152, 4, 'COM_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['karthala-riff-karthala-crater', 'Karthala Crater', 'Karthala Riff', 'E minor', 158, 4, 'COM_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['karthala-riff-lac-sale-shore', 'Lac Sale Shore', 'Karthala Riff', 'D major', 142, 4, 'COM_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['mutsamudu-drift-mutsamudu-harbor', 'Mutsamudu Harbor', 'Mutsamudu Drift', 'E minor', 106, 3, 'COM_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['mutsamudu-drift-chomoni-beach', 'Chomoni Beach', 'Mutsamudu Drift', 'D minor', 120, 3, 'COM_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['moheli-tides-moheli-marine-park', 'Moheli Marine Park', 'Moheli Tides', 'G major', 88, 2, 'COM_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['moheli-tides-itsamia-shore', 'Itsamia Shore', 'Moheli Tides', 'A minor', 124, 3, 'COM_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['iconi-fuzz-iconi-ancient-mosque', 'Iconi Ancient Mosque', 'Iconi Fuzz', 'D major', 130, 3, 'COM_D', 'REP90', 'STD_MIX', 'D A G'],
  ['iconi-fuzz-itsandra-bay', 'Itsandra Bay', 'Iconi Fuzz', 'A minor', 162, 4, 'COM_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],

  // Gabonese and Equatorial Guinean
  // Gabon
  ['libreville-drift-sainte-marie-spire', 'Sainte-Marie Spire', 'Libreville Drift', 'A minor', 146, 4, 'GAB_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['libreville-drift-sibang-arboretum', 'Sibang Arboretum', 'Libreville Drift', 'D minor', 152, 4, 'GAB_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['loango-riff-loango-beach', 'Loango Beach', 'Loango Riff', 'E minor', 158, 4, 'GAB_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['loango-riff-iguela-lagoon', 'Iguela Lagoon', 'Loango Riff', 'D major', 142, 4, 'GAB_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['lope-ember-lope-canopy', 'Lope Canopy', 'Lope Ember', 'E minor', 106, 3, 'GAB_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['lope-ember-mikongo-forest', 'Mikongo Forest', 'Lope Ember', 'D minor', 120, 3, 'GAB_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['port-gentil-tides-cap-lopez-light', 'Cap Lopez Light', 'Port-Gentil Tides', 'G major', 88, 2, 'GAB_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['port-gentil-tides-mandji-shore', 'Mandji Shore', 'Port-Gentil Tides', 'A minor', 124, 3, 'GAB_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['ivindo-fuse-kongou-falls', 'Kongou Falls', 'Ivindo Fuse', 'D major', 130, 3, 'GAB_D', 'REP90', 'STD_MIX', 'D A G'],
  ['ivindo-fuse-langoue-bai', 'Langoue Bai', 'Ivindo Fuse', 'A minor', 162, 4, 'GAB_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  // Equatorial Guinea
  ['malabo-signal-pico-basile-view', 'Pico Basile View', 'Malabo Signal', 'A minor', 146, 4, 'GNQ_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['malabo-signal-malabo-cathedral', 'Malabo Cathedral', 'Malabo Signal', 'D minor', 152, 4, 'GNQ_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['bata-tides-bata-waterfront', 'Bata Waterfront', 'Bata Tides', 'E minor', 158, 4, 'GNQ_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['bata-tides-santiago-cathedral', 'Santiago Cathedral', 'Bata Tides', 'D major', 142, 4, 'GNQ_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['luba-cove-arena-blanca', 'Arena Blanca', 'Luba Cove', 'E minor', 106, 3, 'GNQ_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['luba-cove-luba-bay', 'Luba Bay', 'Luba Cove', 'D minor', 120, 3, 'GNQ_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['monte-alen-drift-monte-alen-canopy', 'Monte Alen Canopy', 'Monte Alen Drift', 'G major', 88, 2, 'GNQ_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['monte-alen-drift-ureca-falls', 'Ureca Falls', 'Monte Alen Drift', 'A minor', 124, 3, 'GNQ_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['bioko-ember-san-carlos-shore', 'San Carlos Shore', 'Bioko Ember', 'D major', 130, 3, 'GNQ_D', 'REP90', 'STD_MIX', 'D A G'],
  ['bioko-ember-moka-valley', 'Moka Valley', 'Bioko Ember', 'A minor', 162, 4, 'GNQ_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],

  // Haitian
  // Haiti
  ['port-au-prince-volt-champs-de-mars', 'Champs de Mars', 'Port-au-Prince Volt', 'A minor', 146, 4, 'HTI_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['port-au-prince-volt-boutilliers-night', 'Boutilliers Night', 'Port-au-Prince Volt', 'D minor', 152, 4, 'HTI_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['citadelle-riot-citadelle-laferriere', 'Citadelle Laferriere', 'Citadelle Riot', 'E minor', 158, 4, 'HTI_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['citadelle-riot-sans-souci-steps', 'Sans-Souci Steps', 'Citadelle Riot', 'D major', 142, 4, 'HTI_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['jacmel-current-bassin-bleu', 'Bassin Bleu', 'Jacmel Current', 'E minor', 106, 3, 'HTI_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['jacmel-current-jacmel-boardwalk', 'Jacmel Boardwalk', 'Jacmel Current', 'D minor', 120, 3, 'HTI_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['cap-haitien-signal-labadee-shore', 'Labadee Shore', 'Cap-Haitien Signal', 'G major', 88, 2, 'HTI_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['cap-haitien-signal-milot-road', 'Milot Road', 'Cap-Haitien Signal', 'A minor', 124, 3, 'HTI_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['gonaives-tides-gonaives-square', 'Gonaives Square', 'Gonaives Tides', 'D major', 130, 3, 'HTI_D', 'REP90', 'STD_MIX', 'D A G'],
  ['gonaives-tides-fort-de-la-crete', 'Fort de la Crete', 'Gonaives Tides', 'A minor', 162, 4, 'HTI_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['les-cayes-drift-aquin-bay', 'Aquin Bay', 'Les Cayes Drift', 'A minor', 146, 4, 'HTI_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['les-cayes-drift-ile-a-vache', 'Ile-a-Vache', 'Les Cayes Drift', 'D minor', 152, 4, 'HTI_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['jeremie-ember-pic-macaya', 'Pic Macaya', 'Jeremie Ember', 'E minor', 158, 4, 'HTI_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['jeremie-ember-anse-d-azur', 'Anse d\'Azur', 'Jeremie Ember', 'D major', 142, 4, 'HTI_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['saint-marc-fuzz-saint-marc-pier', 'Saint-Marc Pier', 'Saint-Marc Fuzz', 'E minor', 106, 3, 'HTI_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['saint-marc-fuzz-artibonite-plain', 'Artibonite Plain', 'Saint-Marc Fuzz', 'D minor', 120, 3, 'HTI_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['hinche-static-saut-d-eau-falls', 'Saut-d\'Eau Falls', 'Hinche Static', 'G major', 88, 2, 'HTI_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['hinche-static-lac-de-peligre', 'Lac de Peligre', 'Hinche Static', 'A minor', 124, 3, 'HTI_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['petion-ville-mist-kenscoff-morning', 'Kenscoff Morning', 'Petion-Ville Mist', 'D major', 130, 3, 'HTI_D', 'REP90', 'STD_MIX', 'D A G'],
  ['petion-ville-mist-petion-ville-steps', 'Petion-Ville Steps', 'Petion-Ville Mist', 'A minor', 162, 4, 'HTI_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],

  // Saint Vincentian and Grenadian
  // Saint Vincent and the Grenadines
  ['kingstown-signal-fort-charlotte', 'Fort Charlotte', 'Kingstown Signal', 'A minor', 146, 4, 'VCT_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['kingstown-signal-arnos-vale-shore', 'Arnos Vale Shore', 'Kingstown Signal', 'D minor', 152, 4, 'VCT_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['soufriere-mist-la-soufriere-trail', 'La Soufriere Trail', 'Soufriere Mist', 'E minor', 158, 4, 'VCT_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['soufriere-mist-falls-of-baleine', 'Falls of Baleine', 'Soufriere Mist', 'D major', 142, 4, 'VCT_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['bequia-tides-port-elizabeth-harbor', 'Port Elizabeth Harbor', 'Bequia Tides', 'E minor', 106, 3, 'VCT_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['bequia-tides-princess-margaret-beach', 'Princess Margaret Beach', 'Bequia Tides', 'D minor', 120, 3, 'VCT_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['union-island-drift-tobago-cays', 'Tobago Cays', 'Union Island Drift', 'G major', 88, 2, 'VCT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['union-island-drift-clifton-harbor', 'Clifton Harbor', 'Union Island Drift', 'A minor', 124, 3, 'VCT_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['mustique-echo-mustique-reef', 'Mustique Reef', 'Mustique Echo', 'D major', 130, 3, 'VCT_D', 'REP90', 'STD_MIX', 'D A G'],
  ['mustique-echo-macaroni-beach', 'Macaroni Beach', 'Mustique Echo', 'A minor', 162, 4, 'VCT_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  // Grenada
  ['st-george-s-volt-carenage-lights', 'Carenage Lights', 'St George\'s Volt', 'A minor', 146, 4, 'GRD_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['st-george-s-volt-fort-george-walls', 'Fort George Walls', 'St George\'s Volt', 'D minor', 152, 4, 'GRD_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['grand-anse-fuzz-grand-anse-beach', 'Grand Anse Beach', 'Grand Anse Fuzz', 'E minor', 158, 4, 'GRD_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['grand-anse-fuzz-underwater-statues', 'Underwater Statues', 'Grand Anse Fuzz', 'D major', 142, 4, 'GRD_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['gouyave-ember-nutmeg-station', 'Nutmeg Station', 'Gouyave Ember', 'E minor', 106, 3, 'GRD_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['gouyave-ember-dougaldston-estate', 'Dougaldston Estate', 'Gouyave Ember', 'D minor', 120, 3, 'GRD_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['grenville-drift-grenville-market', 'Grenville Market', 'Grenville Drift', 'G major', 88, 2, 'GRD_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['grenville-drift-lake-antoine', 'Lake Antoine', 'Grenville Drift', 'A minor', 124, 3, 'GRD_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['carriacou-tides-hillsborough-ferry', 'Hillsborough Ferry', 'Carriacou Tides', 'D major', 130, 3, 'GRD_D', 'REP90', 'STD_MIX', 'D A G'],
  ['carriacou-tides-sandy-island', 'Sandy Island', 'Carriacou Tides', 'A minor', 162, 4, 'GRD_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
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

export const EXPANSION106_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION106_PATTERNS[pattern];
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

export const EXPANSION106_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
