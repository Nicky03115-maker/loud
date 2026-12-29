// Catalog definitions for the 100 songs added in the hundred-and-fourth library
// expansion (song batch 102). Spread across five lanes: Kyrgyz and Turkmen rock
// (20 songs, 10 bands); Burundian and Rwandan rock (20 songs, 10 bands);
// Togolese and Beninese rock (20 songs, 10 bands); Guinean and Liberian rock
// (20 songs, 10 bands); and Curaçaoan and Aruban rock (20 songs, 10 bands).
// All 50 bands are new to the library. Every song was checked
// against the full library by artist and title before it was added. Song pages
// are normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has
// 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Kyrgyz and Turkmen rock. Bishkek garage rock, Ashgabat grooves and Central Asian riffs.
const KGZ_PATTERNS = {
  KGZ_EM: EXPANSION83_PATTERNS.JP_EM,
  KGZ_AM: EXPANSION83_PATTERNS.JP_AM,
  KGZ_G: EXPANSION83_PATTERNS.JP_G,
  KGZ_D: EXPANSION83_PATTERNS.NWV_D,
  KGZ_DM: EXPANSION83_PATTERNS.JP_ALT2,
  KGZ_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  KGZ_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  KGZ_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  KGZ_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Burundian and Rwandan rock. Bujumbura garage rock, Kigali grooves and Great Lakes riffs.
const BDI_PATTERNS = {
  BDI_EM: EXPANSION83_PATTERNS.JP_EM,
  BDI_AM: EXPANSION83_PATTERNS.JP_AM,
  BDI_G: EXPANSION83_PATTERNS.JP_G,
  BDI_D: EXPANSION83_PATTERNS.NWV_D,
  BDI_DM: EXPANSION83_PATTERNS.JP_ALT2,
  BDI_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  BDI_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  BDI_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  BDI_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Togolese and Beninese rock. Lomé garage rock, Cotonou grooves and Gulf of Guinea riffs.
const TGO_PATTERNS = {
  TGO_EM: EXPANSION83_PATTERNS.JP_EM,
  TGO_AM: EXPANSION83_PATTERNS.JP_AM,
  TGO_G: EXPANSION83_PATTERNS.JP_G,
  TGO_D: EXPANSION83_PATTERNS.NWV_D,
  TGO_DM: EXPANSION83_PATTERNS.JP_ALT2,
  TGO_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  TGO_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  TGO_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  TGO_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Guinean and Liberian rock. Conakry garage rock, Monrovia grooves and West African riffs.
const GIN_PATTERNS = {
  GIN_EM: EXPANSION83_PATTERNS.JP_EM,
  GIN_AM: EXPANSION83_PATTERNS.JP_AM,
  GIN_G: EXPANSION83_PATTERNS.JP_G,
  GIN_D: EXPANSION83_PATTERNS.NWV_D,
  GIN_DM: EXPANSION83_PATTERNS.JP_ALT2,
  GIN_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  GIN_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  GIN_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  GIN_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Curaçaoan and Aruban rock. Willemstad garage rock, Oranjestad grooves and Caribbean riffs.
const CUW_PATTERNS = {
  CUW_EM: EXPANSION83_PATTERNS.JP_EM,
  CUW_AM: EXPANSION83_PATTERNS.JP_AM,
  CUW_G: EXPANSION83_PATTERNS.JP_G,
  CUW_D: EXPANSION83_PATTERNS.NWV_D,
  CUW_DM: EXPANSION83_PATTERNS.JP_ALT2,
  CUW_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  CUW_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  CUW_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  CUW_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION104_PATTERNS = {
  ...KGZ_PATTERNS,
  ...BDI_PATTERNS,
  ...TGO_PATTERNS,
  ...GIN_PATTERNS,
  ...CUW_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Kyrgyz and Turkmen rock
  // Kyrgyzstan
  ['bishkek-voltage-ala-too-square', 'Ala-Too Square', 'Bishkek Voltage', 'A minor', 146, 4, 'KGZ_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['bishkek-voltage-osh-bazaar', 'Osh Bazaar', 'Bishkek Voltage', 'D minor', 152, 4, 'KGZ_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['osh-fuse-sulaiman-too', 'Sulaiman-Too', 'Osh Fuse', 'E minor', 158, 4, 'KGZ_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['osh-fuse-ak-buura-river', 'Ak-Buura River', 'Osh Fuse', 'D major', 142, 4, 'KGZ_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['karakol-echo-issyk-kul-shore', 'Issyk-Kul Shore', 'Karakol Echo', 'E minor', 106, 3, 'KGZ_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['karakol-echo-karakol-mosque', 'Karakol Mosque', 'Karakol Echo', 'D minor', 120, 3, 'KGZ_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['naryn-wire-tash-rabat', 'Tash Rabat', 'Naryn Wire', 'G major', 88, 2, 'KGZ_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['naryn-wire-naryn-river', 'Naryn River', 'Naryn Wire', 'A minor', 124, 3, 'KGZ_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['talas-ember-manas-ordo', 'Manas Ordo', 'Talas Ember', 'D major', 130, 3, 'KGZ_D', 'REP90', 'STD_MIX', 'D A G'],
  ['talas-ember-talas-valley', 'Talas Valley', 'Talas Ember', 'A minor', 162, 4, 'KGZ_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  // Turkmenistan
  ['ashgabat-fuzz-neutrality-monument', 'Neutrality Monument', 'Ashgabat Fuzz', 'A minor', 146, 4, 'KGZ_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['ashgabat-fuzz-independence-monument', 'Independence Monument', 'Ashgabat Fuzz', 'D minor', 152, 4, 'KGZ_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['mary-drift-ancient-merv', 'Ancient Merv', 'Mary Drift', 'E minor', 158, 4, 'KGZ_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['mary-drift-gonur-depe', 'Gonur Depe', 'Mary Drift', 'D major', 142, 4, 'KGZ_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['turkmenabat-steel-amu-darya', 'Amu Darya', 'Turkmenabat Steel', 'E minor', 106, 3, 'KGZ_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['turkmenabat-steel-turkmenabat-bridge', 'Turkmenabat Bridge', 'Turkmenabat Steel', 'D minor', 120, 3, 'KGZ_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['dashoguz-riot-konye-urgench', 'Konye-Urgench', 'Dashoguz Riot', 'G major', 88, 2, 'KGZ_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['dashoguz-riot-dashoguz-bazaar', 'Dashoguz Bazaar', 'Dashoguz Riot', 'A minor', 124, 3, 'KGZ_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['balkanabat-tide-yangykala-canyon', 'Yangykala Canyon', 'Balkanabat Tide', 'D major', 130, 3, 'KGZ_D', 'REP90', 'STD_MIX', 'D A G'],
  ['balkanabat-tide-caspian-shore', 'Caspian Shore', 'Balkanabat Tide', 'A minor', 162, 4, 'KGZ_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],

  // Burundian and Rwandan rock
  // Burundi
  ['bujumbura-voltage-lake-tanganyika', 'Lake Tanganyika', 'Bujumbura Voltage', 'A minor', 146, 4, 'BDI_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['bujumbura-voltage-bujumbura-central-market', 'Bujumbura Central Market', 'Bujumbura Voltage', 'D minor', 152, 4, 'BDI_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['gitega-fuse-gishora-drum-sanctuary', 'Gishora Drum Sanctuary', 'Gitega Fuse', 'E minor', 158, 4, 'BDI_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['gitega-fuse-gitega-hill', 'Gitega Hill', 'Gitega Fuse', 'D major', 142, 4, 'BDI_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['ngozi-echo-ngozi-coffee-hills', 'Ngozi Coffee Hills', 'Ngozi Echo', 'E minor', 106, 3, 'BDI_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['ngozi-echo-ruvubu-river', 'Ruvubu River', 'Ngozi Echo', 'D minor', 120, 3, 'BDI_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['rumonge-wire-rumonge-beach', 'Rumonge Beach', 'Rumonge Wire', 'G major', 88, 2, 'BDI_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['rumonge-wire-rumonge-palm-shore', 'Rumonge Palm Shore', 'Rumonge Wire', 'A minor', 124, 3, 'BDI_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['bururi-ember-bururi-forest', 'Bururi Forest', 'Bururi Ember', 'D major', 130, 3, 'BDI_D', 'REP90', 'STD_MIX', 'D A G'],
  ['bururi-ember-southern-ridge', 'Southern Ridge', 'Bururi Ember', 'A minor', 162, 4, 'BDI_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  // Rwanda
  ['kigali-static-kigali-convention-center', 'Kigali Convention Center', 'Kigali Static', 'A minor', 146, 4, 'BDI_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['kigali-static-kimironko-market', 'Kimironko Market', 'Kigali Static', 'D minor', 152, 4, 'BDI_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['huye-drift-huye-mountain', 'Huye Mountain', 'Huye Drift', 'E minor', 158, 4, 'BDI_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['huye-drift-ethnographic-museum', 'Ethnographic Museum', 'Huye Drift', 'D major', 142, 4, 'BDI_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['musanze-electric-volcanoes-national-park', 'Volcanoes National Park', 'Musanze Electric', 'E minor', 106, 3, 'BDI_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['musanze-electric-musanze-caves', 'Musanze Caves', 'Musanze Electric', 'D minor', 120, 3, 'BDI_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['rubavu-riot-lake-kivu-shore', 'Lake Kivu Shore', 'Rubavu Riot', 'G major', 88, 2, 'BDI_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['rubavu-riot-rubavu-beach', 'Rubavu Beach', 'Rubavu Riot', 'A minor', 124, 3, 'BDI_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['nyungwe-steel-nyungwe-canopy', 'Nyungwe Canopy', 'Nyungwe Steel', 'D major', 130, 3, 'BDI_D', 'REP90', 'STD_MIX', 'D A G'],
  ['nyungwe-steel-kivu-belt-trail', 'Kivu Belt Trail', 'Nyungwe Steel', 'A minor', 162, 4, 'BDI_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],

  // Togolese and Beninese rock
  // Togo
  ['lome-voltage-lome-grand-market', 'Lomé Grand Market', 'Lomé Voltage', 'A minor', 146, 4, 'TGO_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['lome-voltage-togo-national-museum', 'Togo National Museum', 'Lomé Voltage', 'D minor', 152, 4, 'TGO_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['kpalime-fuse-mount-agou', 'Mount Agou', 'Kpalimé Fuse', 'E minor', 158, 4, 'TGO_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['kpalime-fuse-kpalime-waterfall', 'Kpalimé Waterfall', 'Kpalimé Fuse', 'D major', 142, 4, 'TGO_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['aneho-electric-aneho-beach', 'Aného Beach', 'Aného Electric', 'E minor', 106, 3, 'TGO_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['aneho-electric-togoville-shore', 'Togoville Shore', 'Aného Electric', 'D minor', 120, 3, 'TGO_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['sokode-riot-sokode-grand-mosque', 'Sokodé Grand Mosque', 'Sokodé Riot', 'G major', 88, 2, 'TGO_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['sokode-riot-kabye-hills', 'Kabye Hills', 'Sokodé Riot', 'A minor', 124, 3, 'TGO_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['kara-ember-kara-valley', 'Kara Valley', 'Kara Ember', 'D major', 130, 3, 'TGO_D', 'REP90', 'STD_MIX', 'D A G'],
  ['kara-ember-koutammakou', 'Koutammakou', 'Kara Ember', 'A minor', 162, 4, 'TGO_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  // Benin
  ['cotonou-static-dantokpa-market', 'Dantokpa Market', 'Cotonou Static', 'A minor', 146, 4, 'TGO_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['cotonou-static-cotonou-lagoon', 'Cotonou Lagoon', 'Cotonou Static', 'D minor', 152, 4, 'TGO_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['porto-novo-drift-porto-novo-museum', 'Porto-Novo Museum', 'Porto-Novo Drift', 'E minor', 158, 4, 'TGO_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['porto-novo-drift-royal-palace-of-porto-novo', 'Royal Palace of Porto-Novo', 'Porto-Novo Drift', 'D major', 142, 4, 'TGO_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['abomey-fuse-abomey-palace', 'Abomey Palace', 'Abomey Fuse', 'E minor', 106, 3, 'TGO_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['abomey-fuse-dahomey-walls', 'Dahomey Walls', 'Abomey Fuse', 'D minor', 120, 3, 'TGO_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['ouidah-electric-door-of-no-return', 'Door of No Return', 'Ouidah Electric', 'G major', 88, 2, 'TGO_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['ouidah-electric-python-temple', 'Python Temple', 'Ouidah Electric', 'A minor', 124, 3, 'TGO_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['parakou-steel-parakou-market', 'Parakou Market', 'Parakou Steel', 'D major', 130, 3, 'TGO_D', 'REP90', 'STD_MIX', 'D A G'],
  ['parakou-steel-borgou-savanna', 'Borgou Savanna', 'Parakou Steel', 'A minor', 162, 4, 'TGO_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],

  // Guinean and Liberian rock
  // Guinea
  ['conakry-voltage-grand-mosque-of-conakry', 'Grand Mosque of Conakry', 'Conakry Voltage', 'A minor', 146, 4, 'GIN_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['conakry-voltage-conakry-harbor', 'Conakry Harbor', 'Conakry Voltage', 'D minor', 152, 4, 'GIN_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['kankan-fuse-kankan-market', 'Kankan Market', 'Kankan Fuse', 'E minor', 158, 4, 'GIN_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['kankan-fuse-milo-river', 'Milo River', 'Kankan Fuse', 'D major', 142, 4, 'GIN_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['kindia-echo-mount-nimba', 'Mount Nimba', 'Kindia Echo', 'E minor', 106, 3, 'GIN_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['kindia-echo-kindia-waterfall', 'Kindia Waterfall', 'Kindia Echo', 'D minor', 120, 3, 'GIN_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['labe-wire-fouta-djallon', 'Fouta Djallon', 'Labé Wire', 'G major', 88, 2, 'GIN_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['labe-wire-labe-mosque', 'Labé Mosque', 'Labé Wire', 'A minor', 124, 3, 'GIN_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['boke-ember-boke-bauxite-hills', 'Boké Bauxite Hills', 'Boké Ember', 'D major', 130, 3, 'GIN_D', 'REP90', 'STD_MIX', 'D A G'],
  ['boke-ember-rio-nunez', 'Rio Nunez', 'Boké Ember', 'A minor', 162, 4, 'GIN_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  // Liberia
  ['monrovia-static-providence-island', 'Providence Island', 'Monrovia Static', 'A minor', 146, 4, 'GIN_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['monrovia-static-monrovia-market', 'Monrovia Market', 'Monrovia Static', 'D minor', 152, 4, 'GIN_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['buchanan-tide-buchanan-harbor', 'Buchanan Harbor', 'Buchanan Tide', 'E minor', 158, 4, 'GIN_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['buchanan-tide-saint-john-river', 'Saint John River', 'Buchanan Tide', 'D major', 142, 4, 'GIN_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['gbarnga-fuse-gbarnga-market', 'Gbarnga Market', 'Gbarnga Fuse', 'E minor', 106, 3, 'GIN_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['gbarnga-fuse-kpatawee-waterfall', 'Kpatawee Waterfall', 'Gbarnga Fuse', 'D minor', 120, 3, 'GIN_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['harper-electric-cape-palmas', 'Cape Palmas', 'Harper Electric', 'G major', 88, 2, 'GIN_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['harper-electric-harper-lighthouse', 'Harper Lighthouse', 'Harper Electric', 'A minor', 124, 3, 'GIN_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['robertsport-steel-robertsport-beach', 'Robertsport Beach', 'Robertsport Steel', 'D major', 130, 3, 'GIN_D', 'REP90', 'STD_MIX', 'D A G'],
  ['robertsport-steel-lake-piso', 'Lake Piso', 'Robertsport Steel', 'A minor', 162, 4, 'GIN_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],

  // Curaçaoan and Aruban rock
  // Curaçao
  ['willemstad-voltage-queen-emma-bridge', 'Queen Emma Bridge', 'Willemstad Voltage', 'A minor', 146, 4, 'CUW_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['willemstad-voltage-handelskade-waterfront', 'Handelskade Waterfront', 'Willemstad Voltage', 'D minor', 152, 4, 'CUW_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['otrobanda-fuse-otrobanda-streets', 'Otrobanda Streets', 'Otrobanda Fuse', 'E minor', 158, 4, 'CUW_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['otrobanda-fuse-rif-fort', 'Rif Fort', 'Otrobanda Fuse', 'D major', 142, 4, 'CUW_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['punda-echo-punda-market', 'Punda Market', 'Punda Echo', 'E minor', 106, 3, 'CUW_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['punda-echo-fort-amsterdam', 'Fort Amsterdam', 'Punda Echo', 'D minor', 120, 3, 'CUW_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['westpunt-wire-christoffel-park', 'Christoffel Park', 'Westpunt Wire', 'G major', 88, 2, 'CUW_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['westpunt-wire-grote-knip-beach', 'Grote Knip Beach', 'Westpunt Wire', 'A minor', 124, 3, 'CUW_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['barber-ember-barber-market', 'Barber Market', 'Barber Ember', 'D major', 130, 3, 'CUW_D', 'REP90', 'STD_MIX', 'D A G'],
  ['barber-ember-sint-willibrordus', 'Sint Willibrordus', 'Barber Ember', 'A minor', 162, 4, 'CUW_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  // Aruba
  ['oranjestad-static-eagle-beach', 'Eagle Beach', 'Oranjestad Static', 'A minor', 146, 4, 'CUW_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['oranjestad-static-oranjestad-harbor', 'Oranjestad Harbor', 'Oranjestad Static', 'D minor', 152, 4, 'CUW_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['san-nicolas-fuse-san-nicolas-art-district', 'San Nicolas Art District', 'San Nicolas Fuse', 'E minor', 158, 4, 'CUW_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['san-nicolas-fuse-baby-beach', 'Baby Beach', 'San Nicolas Fuse', 'D major', 142, 4, 'CUW_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['noord-echo-california-lighthouse', 'California Lighthouse', 'Noord Echo', 'E minor', 106, 3, 'CUW_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['noord-echo-arashi-beach', 'Arashi Beach', 'Noord Echo', 'D minor', 120, 3, 'CUW_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['savaneta-wire-savaneta-cove', 'Savaneta Cove', 'Savaneta Wire', 'G major', 88, 2, 'CUW_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['savaneta-wire-mangel-halto', 'Mangel Halto', 'Savaneta Wire', 'A minor', 124, 3, 'CUW_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['arikok-drift-arikok-national-park', 'Arikok National Park', 'Arikok Drift', 'D major', 130, 3, 'CUW_D', 'REP90', 'STD_MIX', 'D A G'],
  ['arikok-drift-natural-pool', 'Natural Pool', 'Arikok Drift', 'A minor', 162, 4, 'CUW_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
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

export const EXPANSION104_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION104_PATTERNS[pattern];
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

export const EXPANSION104_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
