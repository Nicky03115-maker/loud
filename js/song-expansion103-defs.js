// Catalog definitions for the 100 songs added in the hundred-and-third library
// expansion (song batch 101). Spread across five lanes: Kosovar and Albanian rock
// (20 songs, 10 bands); Maldivian and Seychellois rock (20 songs, 10 bands);
// Libyan and Sahrawi rock (20 songs, 10 bands); Bermudian and Caymanian rock
// (20 songs, 10 bands); and Antiguan and Saint Lucian rock (20 songs, 10 bands).
// All 50 bands are new to the library. Every song was checked
// against the full library by artist and title before it was added. Song pages
// are normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has
// 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Kosovar and Albanian rock. Pristina garage rock, Tirana grooves and Balkan riffs.
const KOS_PATTERNS = {
  KOS_EM: EXPANSION83_PATTERNS.JP_EM,
  KOS_AM: EXPANSION83_PATTERNS.JP_AM,
  KOS_G: EXPANSION83_PATTERNS.JP_G,
  KOS_D: EXPANSION83_PATTERNS.NWV_D,
  KOS_DM: EXPANSION83_PATTERNS.JP_ALT2,
  KOS_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  KOS_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  KOS_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  KOS_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Maldivian and Seychellois rock. Malé garage rock, Victoria grooves and Indian Ocean riffs.
const MDV_PATTERNS = {
  MDV_EM: EXPANSION83_PATTERNS.JP_EM,
  MDV_AM: EXPANSION83_PATTERNS.JP_AM,
  MDV_G: EXPANSION83_PATTERNS.JP_G,
  MDV_D: EXPANSION83_PATTERNS.NWV_D,
  MDV_DM: EXPANSION83_PATTERNS.JP_ALT2,
  MDV_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  MDV_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  MDV_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  MDV_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Libyan and Sahrawi rock. Tripoli garage rock, Laayoune grooves and desert riffs.
const LBY_PATTERNS = {
  LBY_EM: EXPANSION83_PATTERNS.JP_EM,
  LBY_AM: EXPANSION83_PATTERNS.JP_AM,
  LBY_G: EXPANSION83_PATTERNS.JP_G,
  LBY_D: EXPANSION83_PATTERNS.NWV_D,
  LBY_DM: EXPANSION83_PATTERNS.JP_ALT2,
  LBY_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  LBY_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  LBY_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  LBY_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Bermudian and Caymanian rock. Hamilton garage rock, George Town grooves and island riffs.
const BER_PATTERNS = {
  BER_EM: EXPANSION83_PATTERNS.JP_EM,
  BER_AM: EXPANSION83_PATTERNS.JP_AM,
  BER_G: EXPANSION83_PATTERNS.JP_G,
  BER_D: EXPANSION83_PATTERNS.NWV_D,
  BER_DM: EXPANSION83_PATTERNS.JP_ALT2,
  BER_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  BER_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  BER_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  BER_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Antiguan and Saint Lucian rock. St. John's garage rock, Castries grooves and Caribbean riffs.
const ATG_PATTERNS = {
  ATG_EM: EXPANSION83_PATTERNS.JP_EM,
  ATG_AM: EXPANSION83_PATTERNS.JP_AM,
  ATG_G: EXPANSION83_PATTERNS.JP_G,
  ATG_D: EXPANSION83_PATTERNS.NWV_D,
  ATG_DM: EXPANSION83_PATTERNS.JP_ALT2,
  ATG_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  ATG_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  ATG_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  ATG_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION103_PATTERNS = {
  ...KOS_PATTERNS,
  ...MDV_PATTERNS,
  ...LBY_PATTERNS,
  ...BER_PATTERNS,
  ...ATG_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Kosovar and Albanian rock
  // Kosovo
  ['prishtina-rust-mother-teresa-cathedral', 'Mother Teresa Cathedral', 'Prishtina Rust', 'E minor', 116, 3, 'KOS_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['prishtina-rust-germia-park', 'Germia Park', 'Prishtina Rust', 'D minor', 104, 3, 'KOS_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['mitrovica-fuse-ibar-bridge', 'Ibar Bridge', 'Mitrovica Fuse', 'G major', 122, 3, 'KOS_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['mitrovica-fuse-trepca-mines', 'Trepča Mines', 'Mitrovica Fuse', 'A minor', 110, 3, 'KOS_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['peja-echo-patriarchate-of-pec', 'Patriarchate of Peć', 'Peja Echo', 'D major', 98, 2, 'KOS_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['peja-echo-rugova-gorge', 'Rugova Gorge', 'Peja Echo', 'E minor', 92, 2, 'KOS_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['gjakova-wire-terzijski-bridge', 'Terzijski Bridge', 'Gjakova Wire', 'D minor', 128, 3, 'KOS_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['gjakova-wire-carshia-e-madhe', 'Çarshia e Madhe', 'Gjakova Wire', 'G major', 134, 3, 'KOS_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['prizren-drift-prizren-fortress', 'Prizren Fortress', 'Prizren Drift', 'A minor', 146, 4, 'KOS_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['prizren-drift-shadervan-square', 'Shadervan Square', 'Prizren Drift', 'D minor', 152, 4, 'KOS_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  // Albania
  ['tirana-voltage-skanderbeg-square', 'Skanderbeg Square', 'Tirana Voltage', 'E minor', 158, 4, 'KOS_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['tirana-voltage-pyramid-of-tirana', 'Pyramid of Tirana', 'Tirana Voltage', 'D major', 142, 4, 'KOS_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['durres-tide-durres-amphitheater', 'Durrës Amphitheater', 'Durrës Tide', 'E minor', 106, 3, 'KOS_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['durres-tide-vollga-promenade', 'Vollga Promenade', 'Durrës Tide', 'D minor', 120, 3, 'KOS_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['shkoder-fuse-rozafa-castle', 'Rozafa Castle', 'Shkodër Fuse', 'G major', 88, 2, 'KOS_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['shkoder-fuse-lake-shkoder', 'Lake Shkodër', 'Shkodër Fuse', 'A minor', 124, 3, 'KOS_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['vlora-ember-vlore-harbor', 'Vlorë Harbor', 'Vlora Ember', 'D major', 130, 3, 'KOS_D', 'REP90', 'STD_MIX', 'D A G'],
  ['vlora-ember-llogara-pass', 'Llogara Pass', 'Vlora Ember', 'A minor', 96, 2, 'KOS_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['berat-stone-berat-castle', 'Berat Castle', 'Berat Stone', 'G major', 138, 3, 'KOS_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['berat-stone-mangalem-quarter', 'Mangalem Quarter', 'Berat Stone', 'E minor', 162, 4, 'KOS_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],

  // Maldivian and Seychellois rock
  // Maldives
  ['male-static-male-fish-market', 'Malé Fish Market', 'Malé Static', 'A minor', 146, 4, 'MDV_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['male-static-republic-square', 'Republic Square', 'Malé Static', 'D minor', 152, 4, 'MDV_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['hulhumale-fuzz-hulhumale-beach', 'Hulhumalé Beach', 'Hulhumalé Fuzz', 'E minor', 158, 4, 'MDV_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['hulhumale-fuzz-eastern-beach', 'Eastern Beach', 'Hulhumalé Fuzz', 'D major', 142, 4, 'MDV_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['addu-electric-addu-atoll', 'Addu Atoll', 'Addu Electric', 'E minor', 106, 3, 'MDV_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['addu-electric-gan-ferry', 'Gan Ferry', 'Addu Electric', 'D minor', 120, 3, 'MDV_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['maafushi-riot-maafushi-harbor', 'Maafushi Harbor', 'Maafushi Riot', 'G major', 88, 2, 'MDV_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['maafushi-riot-bikini-beach', 'Bikini Beach', 'Maafushi Riot', 'A minor', 124, 3, 'MDV_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['fuvahmulah-steel-fuvahmulah-lagoon', 'Fuvahmulah Lagoon', 'Fuvahmulah Steel', 'D major', 130, 3, 'MDV_D', 'REP90', 'STD_MIX', 'D A G'],
  ['fuvahmulah-steel-thoondu-beach', 'Thoondu Beach', 'Fuvahmulah Steel', 'A minor', 96, 2, 'MDV_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  // Seychelles
  ['victoria-static-victoria-clock-tower', 'Victoria Clock Tower', 'Victoria Static', 'G major', 138, 3, 'MDV_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['victoria-static-victoria-market', 'Victoria Market', 'Victoria Static', 'E minor', 162, 4, 'MDV_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['mahe-fuzz-beau-vallon-beach', 'Beau Vallon Beach', 'Mahé Fuzz', 'E minor', 116, 3, 'MDV_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['mahe-fuzz-morne-seychellois', 'Morne Seychellois', 'Mahé Fuzz', 'D minor', 104, 3, 'MDV_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['praslin-electric-vallee-de-mai', 'Vallée de Mai', 'Praslin Electric', 'G major', 122, 3, 'MDV_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['praslin-electric-anse-lazio', 'Anse Lazio', 'Praslin Electric', 'A minor', 110, 3, 'MDV_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['la-digue-riot-anse-source-d-argent', 'Anse Source d\'Argent', 'La Digue Riot', 'D major', 98, 2, 'MDV_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['la-digue-riot-grand-anse', 'Grand Anse', 'La Digue Riot', 'E minor', 92, 2, 'MDV_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['aldabra-steel-aldabra-atoll', 'Aldabra Atoll', 'Aldabra Steel', 'D minor', 128, 3, 'MDV_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['aldabra-steel-cosmoledo-atoll', 'Cosmoledo Atoll', 'Aldabra Steel', 'G major', 134, 3, 'MDV_G', 'REP90', 'STD_MIX', 'G D Em C'],

  // Libyan and Sahrawi rock
  // Libya
  ['tripoli-voltage-martyrs-square', 'Martyrs\' Square', 'Tripoli Voltage', 'E minor', 116, 3, 'LBY_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['tripoli-voltage-red-castle-museum', 'Red Castle Museum', 'Tripoli Voltage', 'D minor', 104, 3, 'LBY_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['benghazi-fuzz-benghazi-corniche', 'Benghazi Corniche', 'Benghazi Fuzz', 'G major', 122, 3, 'LBY_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['benghazi-fuzz-al-berka-lagoon', 'Al-Berka Lagoon', 'Benghazi Fuzz', 'A minor', 110, 3, 'LBY_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['ghadames-electric-ghadames-old-town', 'Ghadames Old Town', 'Ghadames Electric', 'D major', 98, 2, 'LBY_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['ghadames-electric-ghadames-oasis', 'Ghadames Oasis', 'Ghadames Electric', 'E minor', 92, 2, 'LBY_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['leptis-riot-leptis-magna', 'Leptis Magna', 'Leptis Riot', 'D minor', 128, 3, 'LBY_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['leptis-riot-severan-basilica', 'Severan Basilica', 'Leptis Riot', 'G major', 134, 3, 'LBY_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['cyrene-steel-cyrene-ruins', 'Cyrene Ruins', 'Cyrene Steel', 'A minor', 146, 4, 'LBY_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['cyrene-steel-apollonia-harbor', 'Apollonia Harbor', 'Cyrene Steel', 'D minor', 152, 4, 'LBY_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  // Sahrawi
  ['laayoune-wire-laayoune-beach', 'Laayoune Beach', 'Laayoune Wire', 'E minor', 158, 4, 'LBY_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['laayoune-wire-mechouar-square', 'Mechouar Square', 'Laayoune Wire', 'D major', 142, 4, 'LBY_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['dakhla-ember-dakhla-lagoon', 'Dakhla Lagoon', 'Dakhla Ember', 'E minor', 106, 3, 'LBY_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['dakhla-ember-dragon-island', 'Dragon Island', 'Dakhla Ember', 'D minor', 120, 3, 'LBY_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['smara-fuse-smara-old-town', 'Smara Old Town', 'Smara Fuse', 'G major', 88, 2, 'LBY_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['smara-fuse-zemmour-mountains', 'Zemmour Mountains', 'Smara Fuse', 'A minor', 124, 3, 'LBY_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['tindouf-echo-tindouf-camp', 'Tindouf Camp', 'Tindouf Echo', 'D major', 130, 3, 'LBY_D', 'REP90', 'STD_MIX', 'D A G'],
  ['tindouf-echo-gara-djebilet', 'Gara Djebilet', 'Tindouf Echo', 'A minor', 96, 2, 'LBY_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['bir-lehlou-stone-bir-lehlou-ridge', 'Bir Lehlou Ridge', 'Bir Lehlou Stone', 'G major', 138, 3, 'LBY_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['bir-lehlou-stone-free-zone-dunes', 'Free Zone Dunes', 'Bir Lehlou Stone', 'E minor', 162, 4, 'LBY_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],

  // Bermudian and Caymanian rock
  // Bermuda
  ['hamilton-voltage-front-street', 'Front Street', 'Hamilton Voltage', 'A minor', 146, 4, 'BER_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['hamilton-voltage-king-s-square', 'King\'s Square', 'Hamilton Voltage', 'D minor', 152, 4, 'BER_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['st-george-s-fuzz-st-george-s-lighthouse', 'St. George\'s Lighthouse', 'St. George\'s Fuzz', 'E minor', 158, 4, 'BER_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['st-george-s-fuzz-tobacco-bay', 'Tobacco Bay', 'St. George\'s Fuzz', 'D major', 142, 4, 'BER_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['dockyard-electric-dockyard-clocktower', 'Dockyard Clocktower', 'Dockyard Electric', 'E minor', 106, 3, 'BER_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['dockyard-electric-commissioner-s-house', 'Commissioner\'s House', 'Dockyard Electric', 'D minor', 120, 3, 'BER_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['horseshoe-riot-horseshoe-bay', 'Horseshoe Bay', 'Horseshoe Riot', 'G major', 88, 2, 'BER_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['horseshoe-riot-elbow-beach', 'Elbow Beach', 'Horseshoe Riot', 'A minor', 124, 3, 'BER_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['crystal-cave-steel-crystal-caves', 'Crystal Caves', 'Crystal Cave Steel', 'D major', 130, 3, 'BER_D', 'REP90', 'STD_MIX', 'D A G'],
  ['crystal-cave-steel-fantasy-caves', 'Fantasy Caves', 'Crystal Cave Steel', 'A minor', 96, 2, 'BER_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  // Cayman Islands
  ['george-town-fuse-george-town-harbor', 'George Town Harbor', 'George Town Fuse', 'G major', 138, 3, 'BER_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['george-town-fuse-seven-mile-beach', 'Seven Mile Beach', 'George Town Fuse', 'E minor', 162, 4, 'BER_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['rum-point-wire-rum-point', 'Rum Point', 'Rum Point Wire', 'E minor', 116, 3, 'BER_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['rum-point-wire-starfish-point', 'Starfish Point', 'Rum Point Wire', 'D minor', 104, 3, 'BER_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['hell-ember-hell-village', 'Hell Village', 'Hell Ember', 'G major', 122, 3, 'BER_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['hell-ember-cayman-turtle-center', 'Cayman Turtle Center', 'Hell Ember', 'A minor', 110, 3, 'BER_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['cayman-brac-echo-cayman-brac-bluff', 'Cayman Brac Bluff', 'Cayman Brac Echo', 'D major', 98, 2, 'BER_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['cayman-brac-echo-tibbetts-point', 'Tibbetts Point', 'Cayman Brac Echo', 'E minor', 92, 2, 'BER_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['little-cayman-drift-bloody-bay-wall', 'Bloody Bay Wall', 'Little Cayman Drift', 'D minor', 128, 3, 'BER_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['little-cayman-drift-owen-island', 'Owen Island', 'Little Cayman Drift', 'G major', 134, 3, 'BER_G', 'REP90', 'STD_MIX', 'G D Em C'],

  // Antiguan and Saint Lucian rock
  // Antigua and Barbuda
  ['st-john-s-voltage-st-john-s-harbor', 'St. John\'s Harbor', 'St. John\'s Voltage', 'E minor', 116, 3, 'ATG_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['st-john-s-voltage-heritage-quay', 'Heritage Quay', 'St. John\'s Voltage', 'D minor', 104, 3, 'ATG_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['english-harbor-fuzz-nelson-s-dockyard', 'Nelson\'s Dockyard', 'English Harbor Fuzz', 'G major', 122, 3, 'ATG_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['english-harbor-fuzz-english-harbor', 'English Harbor', 'English Harbor Fuzz', 'A minor', 110, 3, 'ATG_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['shirley-heights-riot-shirley-heights', 'Shirley Heights', 'Shirley Heights Riot', 'D major', 98, 2, 'ATG_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['shirley-heights-riot-lookout-point', 'Lookout Point', 'Shirley Heights Riot', 'E minor', 92, 2, 'ATG_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['barbuda-electric-frigate-bird-sanctuary', 'Frigate Bird Sanctuary', 'Barbuda Electric', 'D minor', 128, 3, 'ATG_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['barbuda-electric-princess-diana-beach', 'Princess Diana Beach', 'Barbuda Electric', 'G major', 134, 3, 'ATG_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['half-moon-steel-half-moon-bay', 'Half Moon Bay', 'Half Moon Steel', 'A minor', 146, 4, 'ATG_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['half-moon-steel-dickenson-bay', 'Dickenson Bay', 'Half Moon Steel', 'D minor', 152, 4, 'ATG_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  // Saint Lucia
  ['castries-wire-castries-market', 'Castries Market', 'Castries Wire', 'E minor', 158, 4, 'ATG_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['castries-wire-derek-walcott-square', 'Derek Walcott Square', 'Castries Wire', 'D major', 142, 4, 'ATG_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['rodney-bay-fuse-rodney-bay', 'Rodney Bay', 'Rodney Bay Fuse', 'E minor', 106, 3, 'ATG_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['rodney-bay-fuse-reduit-beach', 'Reduit Beach', 'Rodney Bay Fuse', 'D minor', 120, 3, 'ATG_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['soufriere-ember-pitons-of-saint-lucia', 'Pitons of Saint Lucia', 'Soufrière Ember', 'G major', 88, 2, 'ATG_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['soufriere-ember-sulfur-springs', 'Sulfur Springs', 'Soufrière Ember', 'A minor', 124, 3, 'ATG_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['gros-islet-echo-gros-islet', 'Gros Islet', 'Gros Islet Echo', 'D major', 130, 3, 'ATG_D', 'REP90', 'STD_MIX', 'D A G'],
  ['gros-islet-echo-pigeon-island', 'Pigeon Island', 'Gros Islet Echo', 'A minor', 96, 2, 'ATG_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['marigot-stone-marigot-bay', 'Marigot Bay', 'Marigot Stone', 'G major', 138, 3, 'ATG_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['marigot-stone-anse-mamin', 'Anse Mamin', 'Marigot Stone', 'E minor', 162, 4, 'ATG_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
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

export const EXPANSION103_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION103_PATTERNS[pattern];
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

export const EXPANSION103_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
