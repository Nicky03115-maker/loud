// Catalog definitions for the 100 songs added in the seventy-fourth library
// expansion (song batch 72). Spread across five lanes: modern German rock and
// metal (20 songs, 10 bands); trap metal and nu-metalcore (20 songs, 10 bands);
// 2010s-2020s metalcore and deathcore (20 songs, 10 bands); Indonesian and
// Southeast Asian rock and metal (20 songs, 10 bands); and Mexican rock and
// Latin alternative (20 songs, 10 bands). All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION73_PATTERNS } from './song-expansion73-defs.js';

// Modern German rock and metal. Driving rock changes and tight power chords.
const DE_PATTERNS = {
  DE_ROCK_EM: EXPANSION73_PATTERNS.JP_EM,
  DE_ROCK_AM: EXPANSION73_PATTERNS.JP_AM,
  DE_ROCK_G: EXPANSION73_PATTERNS.JP_G,
  DE_ROCK_D: EXPANSION73_PATTERNS.NWV_D,
  DE_DM: EXPANSION73_PATTERNS.JP_ALT2,
  DE_POWER_EM: EXPANSION73_PATTERNS.JP_POWER_EM,
  DE_POWER_D: EXPANSION73_PATTERNS.JP_POWER_D,
  DE_POWER_AM: EXPANSION73_PATTERNS.JP_POWER_AM
};

// Trap metal and nu-metalcore. Dark loops, low power chords and sharp stops.
const TRAP_PATTERNS = {
  TRAP_EM: EXPANSION73_PATTERNS.JP_EM,
  TRAP_DM: EXPANSION73_PATTERNS.JP_ALT2,
  TRAP_POWER_EM: EXPANSION73_PATTERNS.JP_POWER_EM,
  TRAP_POWER_D: EXPANSION73_PATTERNS.JP_POWER_D,
  TRAP_POWER_AM: EXPANSION73_PATTERNS.JP_POWER_AM
};

// 2010s-2020s metalcore and deathcore. Fast power chords with clean lifts.
const CORE_PATTERNS = {
  CORE_EM: EXPANSION73_PATTERNS.JP_EM,
  CORE_DM: EXPANSION73_PATTERNS.JP_ALT2,
  CORE_POWER_EM: EXPANSION73_PATTERNS.JP_POWER_EM,
  CORE_POWER_D: EXPANSION73_PATTERNS.JP_POWER_D
};

// Indonesian and Southeast Asian rock and metal. Open rock songs and heavy riffs.
const SEA_PATTERNS = {
  SEA_ROCK_EM: EXPANSION73_PATTERNS.JP_EM,
  SEA_ROCK_AM: EXPANSION73_PATTERNS.JP_AM,
  SEA_ROCK_G: EXPANSION73_PATTERNS.JP_G,
  SEA_ROCK_D: EXPANSION73_PATTERNS.NWV_D,
  SEA_POWER_EM: EXPANSION73_PATTERNS.JP_POWER_EM,
  SEA_POWER_D: EXPANSION73_PATTERNS.JP_POWER_D
};

// Mexican rock and Latin alternative. Bright open changes and dance-rock riffs.
const LAT_PATTERNS = {
  LAT_EM: EXPANSION73_PATTERNS.JP_EM,
  LAT_AM: EXPANSION73_PATTERNS.JP_AM,
  LAT_G: EXPANSION73_PATTERNS.JP_G,
  LAT_D: EXPANSION73_PATTERNS.NWV_D,
  LAT_DM: EXPANSION73_PATTERNS.JP_ALT2,
  LAT_POWER_EM: EXPANSION73_PATTERNS.JP_POWER_EM
};

export const EXPANSION74_PATTERNS = {
  ...EXPANSION73_PATTERNS,
  ...DE_PATTERNS,
  ...TRAP_PATTERNS,
  ...CORE_PATTERNS,
  ...SEA_PATTERNS,
  ...LAT_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Modern German rock and metal
  ['hypa-hypa-electric-callboy', 'Hypa Hypa', 'Electric Callboy', 'E minor', 140, 3, 'DE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['we-got-the-moves-electric-callboy', 'We Got the Moves', 'Electric Callboy', 'E minor', 160, 4, 'DE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['oft-gefragt-annenmaykantereit', 'Oft gefragt', 'AnnenMayKantereit', 'G major', 124, 2, 'DE_ROCK_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['barfuss-am-klavier-annenmaykantereit', 'Barfuß am Klavier', 'AnnenMayKantereit', 'D major', 108, 2, 'DE_ROCK_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['songs-fur-liam-kraftklub', 'Songs für Liam', 'Kraftklub', 'A minor', 156, 3, 'DE_ROCK_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['eure-madchen-kraftklub', 'Eure Mädchen', 'Kraftklub', 'E minor', 150, 3, 'DE_ROCK_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['der-tag-an-dem-die-welt-unterging-we-butter-the-bread-with-butter', 'Der Tag an dem die Welt unterging', 'We Butter the Bread with Butter', 'D minor', 170, 4, 'DE_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['breekachu-we-butter-the-bread-with-butter', 'Breekachu', 'We Butter the Bread with Butter', 'E minor', 180, 4, 'DE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['woche-fur-woche-saltatio-mortis', 'Woche für Woche', 'Saltatio Mortis', 'E minor', 136, 3, 'DE_ROCK_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['sie-tanzt-allein-saltatio-mortis', 'Sie tanzt allein', 'Saltatio Mortis', 'A minor', 128, 3, 'DE_ROCK_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['drag-me-to-hell-lord-of-the-lost', 'Drag Me to Hell', 'Lord of the Lost', 'D minor', 148, 4, 'DE_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['blood-for-blood-lord-of-the-lost', 'Blood for Blood', 'Lord of the Lost', 'E minor', 154, 4, 'DE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['metal-is-forever-primal-fear', 'Metal Is Forever', 'Primal Fear', 'E minor', 176, 4, 'DE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['chainbreaker-primal-fear', 'Chainbreaker', 'Primal Fear', 'A minor', 168, 4, 'DE_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['digital-ist-besser-tocotronic', 'Digital ist besser', 'Tocotronic', 'G major', 132, 2, 'DE_ROCK_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['pure-vernunft-darf-niemals-siegen-tocotronic', 'Pure Vernunft darf niemals siegen', 'Tocotronic', 'E minor', 124, 2, 'DE_ROCK_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['deiche-kettcar', 'Deiche', 'Kettcar', 'D major', 138, 2, 'DE_ROCK_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['balkon-kettcar', 'Balkon', 'Kettcar', 'E minor', 132, 2, 'DE_ROCK_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['nordwind-versengold', 'Nordwind', 'Versengold', 'D minor', 120, 2, 'DE_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['feiern-mit-den-reichen-versengold', 'Feiern mit den Reichen', 'Versengold', 'G major', 136, 3, 'DE_ROCK_G', 'REP88', 'STD_MIX', 'G D Em C'],

  // Trap metal and nu-metalcore
  ['33rd-blakk-glass-city-morgue', '33rd Blakk Glass', 'City Morgue', 'E minor', 150, 4, 'TRAP_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['sk8-head-city-morgue', 'Sk8 Head', 'City Morgue', 'D minor', 160, 4, 'TRAP_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['black-god-ghostemane', 'Black God', 'Ghostemane', 'E minor', 140, 3, 'TRAP_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['squeeze-ghostemane', 'Squeeze', 'Ghostemane', 'D minor', 150, 4, 'TRAP_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['heart-attack-scarlxrd', 'Heart Attack', 'Scarlxrd', 'E minor', 170, 4, 'TRAP_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['king-scar-scarlxrd', 'King Scar', 'Scarlxrd', 'D minor', 165, 4, 'TRAP_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['united-states-of-horror-ho99o9', 'United States of Horror', 'Ho99o9', 'A minor', 160, 4, 'TRAP_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['blood-waves-ho99o9', 'Blood Waves', 'Ho99o9', 'E minor', 155, 4, 'TRAP_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['guillotine-death-grips', 'Guillotine', 'Death Grips', 'E minor', 145, 3, 'TRAP_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['get-got-death-grips', 'Get Got', 'Death Grips', 'D minor', 150, 3, 'TRAP_POWER_D', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['paris-uicideboy', 'Paris', '$uicideboy$', 'D minor', 120, 3, 'TRAP_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['antarctica-uicideboy', 'Antarctica', '$uicideboy$', 'E minor', 112, 3, 'TRAP_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['gaslight-fox-lake', 'Gaslight', 'Fox Lake', 'E minor', 158, 4, 'TRAP_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['double-edge-fox-lake', 'Double Edge', 'Fox Lake', 'D minor', 162, 4, 'TRAP_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['traum-ten56', 'Traum', 'ten56.', 'D minor', 168, 4, 'TRAP_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['yenta-ten56', 'Yenta', 'ten56.', 'E minor', 172, 4, 'TRAP_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['make-me-famous-kim-dracula', 'Make Me Famous', 'Kim Dracula', 'E minor', 160, 4, 'TRAP_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['a-gradual-decline-in-morale-kim-dracula', 'A Gradual Decline in Morale', 'Kim Dracula', 'D minor', 152, 4, 'TRAP_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['hyperreal-my-ticket-home', 'Hyperreal', 'My Ticket Home', 'A minor', 145, 4, 'TRAP_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['push-pull-my-ticket-home', 'Push Pull', 'My Ticket Home', 'E minor', 150, 4, 'TRAP_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],

  // 2010s-2020s metalcore and deathcore
  ['lifeblood-brand-of-sacrifice', 'Lifeblood', 'Brand of Sacrifice', 'D minor', 180, 4, 'CORE_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['altered-eyes-brand-of-sacrifice', 'Altered Eyes', 'Brand of Sacrifice', 'E minor', 185, 4, 'CORE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['ultima-hypocrita-mental-cruelty', 'Ultima Hypocrita', 'Mental Cruelty', 'D minor', 190, 4, 'CORE_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['a-hill-to-die-upon-mental-cruelty', 'A Hill to Die Upon', 'Mental Cruelty', 'E minor', 185, 4, 'CORE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['heirs-of-torment-distant', 'Heirs of Torment', 'Distant', 'D minor', 195, 4, 'CORE_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['hellmotel-distant', 'Hellmotel', 'Distant', 'E minor', 200, 4, 'CORE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['amongst-the-low-and-empty-signs-of-the-swarm', 'Amongst the Low & Empty', 'Signs of the Swarm', 'D minor', 175, 4, 'CORE_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['pray-for-death-signs-of-the-swarm', 'Pray for Death', 'Signs of the Swarm', 'E minor', 180, 4, 'CORE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['afflicted-hollow-front', 'Afflicted', 'Hollow Front', 'E minor', 165, 4, 'CORE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['treading-water-hollow-front', 'Treading Water', 'Hollow Front', 'D minor', 160, 4, 'CORE_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['my-body-is-a-cage-boundaries', 'My Body Is a Cage', 'Boundaries', 'D minor', 170, 4, 'CORE_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['kill-me-boundaries', 'Kill Me', 'Boundaries', 'E minor', 175, 4, 'CORE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['romance-varials', 'Romance', 'Varials', 'D minor', 158, 4, 'CORE_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['south-of-one-varials', 'South of One', 'Varials', 'E minor', 162, 4, 'CORE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['in-search-of-truth-chamber', 'In Search of Truth', 'Chamber', 'E minor', 178, 4, 'CORE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['ripping-teeth-chamber', 'Ripping Teeth', 'Chamber', 'D minor', 182, 4, 'CORE_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['chlorine-tears-foreign-hands', 'Chlorine Tears', 'Foreign Hands', 'E minor', 156, 4, 'CORE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['distort-define-derive-foreign-hands', 'Distort Define Derive', 'Foreign Hands', 'D minor', 160, 4, 'CORE_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['paramount-imminence', 'Paramount', 'Imminence', 'E minor', 145, 3, 'CORE_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['chasing-shadows-imminence', 'Chasing Shadows', 'Imminence', 'D minor', 150, 3, 'CORE_DM', 'REP88', 'STD_MIX', 'Dm F C G'],

  // Indonesian and Southeast Asian rock and metal
  ['persetan-denganmu-seringai', 'Persetan Denganmu', 'Seringai', 'E minor', 150, 4, 'SEA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['membakar-jakarta-seringai', 'Membakar Jakarta', 'Seringai', 'D minor', 158, 4, 'SEA_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['penjarakan-aku-burgerkill', 'Penjarakan Aku', 'Burgerkill', 'E minor', 160, 4, 'SEA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['sakit-hati-burgerkill', 'Sakit Hati', 'Burgerkill', 'D minor', 156, 4, 'SEA_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['biarlah-killing-me-inside', 'Biarlah', 'Killing Me Inside', 'E minor', 148, 3, 'SEA_ROCK_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['merasuk-killing-me-inside', 'Merasuk', 'Killing Me Inside', 'D minor', 152, 4, 'SEA_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['reinkarnasi-jasad', 'Reinkarnasi', 'Jasad', 'D minor', 180, 4, 'SEA_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['sri-nadi-jasad', 'Sri Nadi', 'Jasad', 'E minor', 176, 4, 'SEA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['sunset-di-tanah-anarki-superman-is-dead', 'Sunset di Tanah Anarki', 'Superman Is Dead', 'G major', 160, 3, 'SEA_ROCK_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['kuta-rock-city-superman-is-dead', 'Kuta Rock City', 'Superman Is Dead', 'D major', 168, 3, 'SEA_ROCK_D', 'REP88', 'STD_MIX', 'D A G'],
  ['dan-sheila-on-7', 'Dan', 'Sheila on 7', 'G major', 112, 2, 'SEA_ROCK_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['sephia-sheila-on-7', 'Sephia', 'Sheila on 7', 'D major', 108, 2, 'SEA_ROCK_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['kangen-dewa-19', 'Kangen', 'Dewa 19', 'A minor', 120, 3, 'SEA_ROCK_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['pupus-dewa-19', 'Pupus', 'Dewa 19', 'E minor', 116, 2, 'SEA_ROCK_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['nang-fah-bodyslam', 'Nang Fah', 'Bodyslam', 'A minor', 132, 3, 'SEA_ROCK_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['pai-bodyslam', 'Pai', 'Bodyslam', 'E minor', 128, 3, 'SEA_ROCK_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['ang-huling-el-bimbo-eraserheads', 'Ang Huling El Bimbo', 'Eraserheads', 'G major', 124, 3, 'SEA_ROCK_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['ligaya-eraserheads', 'Ligaya', 'Eraserheads', 'D major', 136, 3, 'SEA_ROCK_D', 'REP88', 'STD_MIX', 'D A G'],
  ['isabella-search', 'Isabella', 'Search', 'A minor', 140, 3, 'SEA_ROCK_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['fantasia-bulan-madu-search', 'Fantasia Bulan Madu', 'Search', 'E minor', 132, 3, 'SEA_ROCK_EM', 'REP80', 'STD_MIX', 'Em C G D'],

  // Mexican rock and Latin alternative
  ['gimme-tha-power-molotov', 'Gimme tha Power', 'Molotov', 'E minor', 110, 3, 'LAT_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['frijolero-molotov', 'Frijolero', 'Molotov', 'A minor', 104, 3, 'LAT_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['como-tu-jaguares', 'Como Tú', 'Jaguares', 'E minor', 128, 3, 'LAT_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['entre-tus-jardines-jaguares', 'Entre Tus Jardines', 'Jaguares', 'A minor', 132, 3, 'LAT_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['labios-rotos-zoe', 'Labios Rotos', 'Zoé', 'G major', 116, 2, 'LAT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['sone-zoe', 'Soñé', 'Zoé', 'D major', 124, 3, 'LAT_D', 'REP80', 'STD_MIX', 'D A G'],
  ['pachuco-maldita-vecindad', 'Pachuco', 'Maldita Vecindad', 'E minor', 138, 3, 'LAT_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['kumbala-maldita-vecindad', 'Kumbala', 'Maldita Vecindad', 'A minor', 128, 3, 'LAT_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['libres-y-locos-el-gran-silencio', 'Libres y Locos', 'El Gran Silencio', 'G major', 146, 3, 'LAT_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['chuntaros-radio-poder-el-gran-silencio', 'Chúntaros Radio Poder', 'El Gran Silencio', 'D major', 140, 3, 'LAT_D', 'REP80', 'STD_MIX', 'D A G'],
  ['mas-kinky', 'Mas', 'Kinky', 'E minor', 120, 3, 'LAT_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['soun-tha-mi-primer-amor-kinky', 'Soun Tha Mi Primer Amor', 'Kinky', 'A minor', 115, 3, 'LAT_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['el-son-del-dolor-la-cuca', 'El Son del Dolor', 'La Cuca', 'D minor', 150, 3, 'LAT_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['diferente-la-cuca', 'Diferente', 'La Cuca', 'E minor', 142, 3, 'LAT_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['beber-de-tu-sangre-los-amantes-de-lola', 'Beber de tu Sangre', 'Los Amantes de Lola', 'A minor', 136, 3, 'LAT_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['manto-negro-los-amantes-de-lola', 'Manto Negro', 'Los Amantes de Lola', 'E minor', 130, 3, 'LAT_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['brillando-en-el-sol-la-gusana-ciega', 'Brillando en el Sol', 'La Gusana Ciega', 'G major', 148, 3, 'LAT_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['me-gusta-el-futbol-la-gusana-ciega', 'Me Gusta el Futbol', 'La Gusana Ciega', 'D major', 152, 3, 'LAT_D', 'REP88', 'STD_MIX', 'D A G'],
  ['fotografia-jumbo', 'Fotografía', 'Jumbo', 'E minor', 132, 3, 'LAT_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['siento-que-me-voy-jumbo', 'Siento Que Me Voy', 'Jumbo', 'D major', 138, 3, 'LAT_D', 'REP80', 'STD_MIX', 'D A G'],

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

export const EXPANSION74_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION74_PATTERNS[pattern];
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

export const EXPANSION74_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
