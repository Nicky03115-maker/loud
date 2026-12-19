// Catalog definitions for the 100 songs added in the ninety-fourth library
// expansion (song batch 92). Spread across five lanes: Ethiopian and Sudanese
// rock (20 songs, 10 bands); Guatemalan and Salvadoran rock (20 songs, 10 bands);
// Armenian and Georgian rock (20 songs, 10 bands); Taiwanese and Hong Kong rock
// (20 songs, 10 bands); and Bosnian and Macedonian rock (20 songs, 10 bands).
// All 50 bands are new to the library. Every song was checked against the full
// library by artist and title before it was added. Song pages are normal
// library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has
// 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Ethiopian and Sudanese rock. Open chords and bright, driving riffs.
const ETH_PATTERNS = {
  ETH_EM: EXPANSION83_PATTERNS.JP_EM,
  ETH_AM: EXPANSION83_PATTERNS.JP_AM,
  ETH_G: EXPANSION83_PATTERNS.JP_G,
  ETH_D: EXPANSION83_PATTERNS.NWV_D,
  ETH_DM: EXPANSION83_PATTERNS.JP_ALT2,
  ETH_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  ETH_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  ETH_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  ETH_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Guatemalan and Salvadoran rock. Warm open chords and punchy power chords.
const GUA_PATTERNS = {
  GUA_EM: EXPANSION83_PATTERNS.JP_EM,
  GUA_AM: EXPANSION83_PATTERNS.JP_AM,
  GUA_G: EXPANSION83_PATTERNS.JP_G,
  GUA_D: EXPANSION83_PATTERNS.NWV_D,
  GUA_DM: EXPANSION83_PATTERNS.JP_ALT2,
  GUA_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  GUA_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  GUA_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  GUA_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Armenian and Georgian rock. Open chords, minor moods and heavy riffs.
const ARM_PATTERNS = {
  ARM_EM: EXPANSION83_PATTERNS.JP_EM,
  ARM_AM: EXPANSION83_PATTERNS.JP_AM,
  ARM_G: EXPANSION83_PATTERNS.JP_G,
  ARM_D: EXPANSION83_PATTERNS.NWV_D,
  ARM_DM: EXPANSION83_PATTERNS.JP_ALT2,
  ARM_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  ARM_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  ARM_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  ARM_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Taiwanese and Hong Kong rock. Bright open chords and big rock chords.
const EAS_PATTERNS = {
  EAS_EM: EXPANSION83_PATTERNS.JP_EM,
  EAS_AM: EXPANSION83_PATTERNS.JP_AM,
  EAS_G: EXPANSION83_PATTERNS.JP_G,
  EAS_D: EXPANSION83_PATTERNS.NWV_D,
  EAS_DM: EXPANSION83_PATTERNS.JP_ALT2,
  EAS_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  EAS_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  EAS_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  EAS_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Bosnian and Macedonian rock. Dramatic minor chords and driving riffs.
const BAL_PATTERNS = {
  BAL_EM: EXPANSION83_PATTERNS.JP_EM,
  BAL_AM: EXPANSION83_PATTERNS.JP_AM,
  BAL_G: EXPANSION83_PATTERNS.JP_G,
  BAL_D: EXPANSION83_PATTERNS.NWV_D,
  BAL_DM: EXPANSION83_PATTERNS.JP_ALT2,
  BAL_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  BAL_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  BAL_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  BAL_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION94_PATTERNS = {
  ...ETH_PATTERNS,
  ...GUA_PATTERNS,
  ...ARM_PATTERNS,
  ...EAS_PATTERNS,
  ...BAL_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Ethiopian and Sudanese rock
  ['roha-band-yetikimt-abeba', 'Yetikimt Abeba', 'Roha Band', 'E minor', 112, 3, 'ETH_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['roha-band-yamral-tiletish', 'Yamral Tiletish', 'Roha Band', 'D minor', 106, 3, 'ETH_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['walias-band-tche-belew', 'Tche Belew', 'Walias Band', 'D minor', 104, 3, 'ETH_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['walias-band-musicawi-silt', 'Musicawi Silt', 'Walias Band', 'E minor', 118, 3, 'ETH_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['arat-kilo-toulo', 'Toulo', 'Arat Kilo', 'G major', 108, 3, 'ETH_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['arat-kilo-angafile', 'Angafile', 'Arat Kilo', 'A minor', 114, 3, 'ETH_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['dub-colossus-guragigna', 'Guragigna', 'Dub Colossus', 'E minor', 98, 2, 'ETH_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['dub-colossus-azmari-dub', 'Azmari Dub', 'Dub Colossus', 'D minor', 94, 2, 'ETH_DM', 'REP80', 'STD_OPEN', 'Dm F C G'],
  ['dahlak-band-sintayehu', 'Sintayehu', 'Dahlak Band', 'D major', 100, 2, 'ETH_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['dahlak-band-wede-harer-guzo', 'Wede Harer Guzo', 'Dahlak Band', 'E minor', 102, 3, 'ETH_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['ethio-stars-kermosew', 'Kermosew', 'Ethio Stars', 'G major', 110, 3, 'ETH_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['ethio-stars-yetentu-tez-alew', 'Yetentu Tez Alew', 'Ethio Stars', 'A minor', 104, 2, 'ETH_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ["igd-al-jalad-haja-amna", "Haja Am'na", 'Igd al-Jalad', 'D minor', 120, 3, 'ETH_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['igd-al-jalad-koll-al-khair', 'Koll Al-Khair', 'Igd al-Jalad', 'E minor', 126, 3, 'ETH_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['aswat-almadina-nari', 'Nari', 'Aswat Almadina', 'A minor', 124, 3, 'ETH_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['aswat-almadina-qiyama-qarrebt', 'Qiyama Qarrebt', 'Aswat Almadina', 'D minor', 132, 4, 'ETH_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['al-balabil-sikkat-madrasatna', 'Sikkat Madrasatna', 'Al Balabil', 'G major', 102, 2, 'ETH_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['al-balabil-mashaina', 'Mashaina', 'Al Balabil', 'E minor', 108, 2, 'ETH_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['alsarah-nubatones-habibi-taal', 'Habibi Taal', 'Alsarah & the Nubatones', 'A minor', 96, 2, 'ETH_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['alsarah-nubatones-sudani', 'Sudani', 'Alsarah & the Nubatones', 'E minor', 100, 2, 'ETH_EM', 'REP80', 'STD_OPEN', 'Em C G D'],

  // Guatemalan and Salvadoran rock
  ['alux-nahual-hombres-de-maiz', 'Hombres de Maíz', 'Alux Nahual', 'E minor', 136, 3, 'GUA_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['alux-nahual-la-fabula-del-grillo-y-el-mar', 'La Fábula del Grillo y el Mar', 'Alux Nahual', 'D minor', 124, 3, 'GUA_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['bohemia-suburbana-peces-e-iguanas', 'Peces e Iguanas', 'Bohemia Suburbana', 'E minor', 142, 3, 'GUA_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['bohemia-suburbana-en-el-jardin', 'En el Jardín', 'Bohemia Suburbana', 'D major', 128, 3, 'GUA_D', 'REP90', 'STD_MIX', 'D A G'],
  ['radio-viejo-una-cerveza-mas', 'Una Cerveza Más', 'Radio Viejo', 'G major', 134, 3, 'GUA_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['radio-viejo-volver-a-nacer', 'Volver a Nacer', 'Radio Viejo', 'E minor', 126, 3, 'GUA_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['malacates-trebol-shop-ni-un-centavo', 'Ni un Centavo', 'Malacates Trébol Shop', 'D major', 132, 3, 'GUA_D', 'REP90', 'STD_MIX', 'D A G'],
  ['malacates-trebol-shop-dejame-llegar', 'Déjame Llegar', 'Malacates Trébol Shop', 'G major', 120, 2, 'GUA_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['adrenalina-la-maldita', 'La Maldita', 'Adrenalina', 'E minor', 148, 4, 'GUA_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['adrenalina-patas-arriba', 'Patas Arriba', 'Adrenalina', 'D minor', 152, 4, 'GUA_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['nativa-geranio-abajo-del-agua', 'Abajo del Agua', 'Nativa Geranio', 'D minor', 116, 3, 'GUA_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['nativa-geranio-verde-oscuro', 'Verde Oscuro', 'Nativa Geranio', 'A minor', 110, 3, 'GUA_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['ovni-the-four-men', 'The Four Men', 'Ovni', 'E minor', 138, 3, 'GUA_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['ovni-nights', 'Nights', 'Ovni', 'D minor', 126, 3, 'GUA_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['dreamlore-fantasmas', 'Fantasmas', 'Dreamlore', 'D minor', 156, 4, 'GUA_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['dreamlore-demonios-personales', 'Demonios Personales', 'Dreamlore', 'E minor', 162, 4, 'GUA_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['broncco-ya-no-estas', 'Ya No Estás', 'Broncco', 'E minor', 122, 3, 'GUA_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['broncco-el-vendedor-de-suenos', 'El Vendedor de Sueños', 'Broncco', 'A minor', 130, 3, 'GUA_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['los-redd-un-tipo-normal', 'Un Tipo Normal', 'Los R.E.D.D.', 'G major', 146, 3, 'GUA_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['los-redd-bolo-y-solo', 'Bolo y Solo', 'Los R.E.D.D.', 'E minor', 150, 4, 'GUA_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],

  // Armenian and Georgian rock
  ['nemra-hmm', 'Hmm', 'Nemra', 'E minor', 128, 3, 'ARM_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['nemra-nare', 'Nare', 'Nemra', 'D minor', 120, 3, 'ARM_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['the-bambir-khio', 'Khio', 'The Bambir', 'E minor', 144, 4, 'ARM_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['the-bambir-grapes-of-sinai', 'Grapes of Sinai', 'The Bambir', 'D minor', 136, 4, 'ARM_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['the-beautified-project-all-alone', 'All Alone', 'The Beautified Project', 'D minor', 104, 2, 'ARM_DM', 'REP80', 'STD_OPEN', 'Dm F C G'],
  ['the-beautified-project-kilikia', 'Kilikia', 'The Beautified Project', 'E minor', 98, 2, 'ARM_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['vordan-karmir-sardarapat', 'Sardarapat', 'Vordan Karmir', 'E minor', 146, 4, 'ARM_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['vordan-karmir-sirts-dzuk', 'Sirts Dzuk', 'Vordan Karmir', 'A minor', 132, 3, 'ARM_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['the-deenjes-gutse-chkanq', 'Gutse Chkanq', 'The Deenjes', 'G major', 116, 3, 'ARM_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-deenjes-sirt-im', 'Sirt Im', 'The Deenjes', 'D minor', 108, 3, 'ARM_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['reincarnation-jan-rastaman', 'Jan Rastaman', 'Reincarnation', 'A minor', 92, 2, 'ARM_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['reincarnation-a-spoon-of-love', 'A Spoon of Love', 'Reincarnation', 'G major', 86, 2, 'ARM_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['mgzavrebi-mgzavruli', 'Mgzavruli', 'Mgzavrebi', 'E minor', 122, 3, 'ARM_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['mgzavrebi-gjerodes', 'Gjerodes', 'Mgzavrebi', 'G major', 114, 3, 'ARM_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['33a-fanduri', 'Fanduri', '33A', 'E minor', 126, 3, 'ARM_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['33a-galaktioni', 'Galaktioni', '33A', 'D minor', 118, 3, 'ARM_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['skazz-mdevari', 'Mdevari', 'SKAZZ', 'E minor', 160, 4, 'ARM_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['skazz-egoist', 'Egoist', 'SKAZZ', 'D minor', 154, 4, 'ARM_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['lucidlust-the-doorway', 'The Doorway', 'LucidLust', 'E minor', 112, 2, 'ARM_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['lucidlust-snowflake', 'Snowflake', 'LucidLust', 'A minor', 100, 2, 'ARM_AM', 'REP80', 'STD_OPEN', 'Am F C G'],

  // Taiwanese and Hong Kong rock
  ['fire-ex-good-night-formosa', 'Good Night! Formosa!', 'Fire EX.', 'E minor', 150, 4, 'EAS_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['fire-ex-a-man-on-the-sea', 'A Man on the Sea', 'Fire EX.', 'D major', 144, 3, 'EAS_D', 'REP90', 'STD_MIX', 'D A G'],
  ['no-party-for-cao-dong-da-feng-chui', '大風吹', 'No Party for Cao Dong', 'E minor', 132, 3, 'EAS_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['no-party-for-cao-dong-lan-ni', '爛泥', 'No Party for Cao Dong', 'D minor', 126, 3, 'EAS_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['1976-fang-xiang-gan', '方向感', '1976', 'G major', 140, 3, 'EAS_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['1976-mo-deng-shao-nian', '摩登少年', '1976', 'E minor', 146, 3, 'EAS_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['sunset-rollercoaster-my-jinji', 'My Jinji', 'Sunset Rollercoaster', 'D major', 92, 2, 'EAS_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['sunset-rollercoaster-new-drug', 'New Drug', 'Sunset Rollercoaster', 'G major', 100, 2, 'EAS_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['tizzy-bac-youll-see', "You'll See", 'Tizzy Bac', 'D minor', 112, 3, 'EAS_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['tizzy-bac-tie-zhi-bei-ke', '鐵之貝克', 'Tizzy Bac', 'E minor', 124, 3, 'EAS_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['beyond-hai-kuo-tian-kong', '海闊天空', 'Beyond', 'G major', 128, 3, 'EAS_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['beyond-guang-hui-sui-yue', '光輝歲月', 'Beyond', 'E minor', 136, 3, 'EAS_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['tat-ming-pair-shi-tou-ji', '石頭記', 'Tat Ming Pair', 'D minor', 108, 3, 'EAS_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['tat-ming-pair-jin-ye-xing-guang-can-lan', '今夜星光燦爛', 'Tat Ming Pair', 'A minor', 118, 3, 'EAS_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['rubberband-fa-xian-hao', '發現號', 'RubberBand', 'D major', 138, 3, 'EAS_D', 'REP90', 'STD_MIX', 'D A G'],
  ['rubberband-a-bo-luo', '阿波羅', 'RubberBand', 'G major', 132, 3, 'EAS_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['dear-jane-bu-xu-ni-zhu-ding-yi-ren', '不許你注定一人', 'Dear Jane', 'E minor', 128, 3, 'EAS_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['dear-jane-na-li-zhi-de-wo-gong-ni', '哪裡只得我共你', 'Dear Jane', 'D major', 120, 3, 'EAS_D', 'REP90', 'STD_MIX', 'D A G'],
  ['supper-moment-wu-jin', '無盡', 'Supper Moment', 'G major', 146, 4, 'EAS_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['supper-moment-xing-fu-zhi-ge', '幸福之歌', 'Supper Moment', 'E minor', 140, 3, 'EAS_EM', 'REP90', 'STD_MIX', 'Em C G D'],

  // Bosnian and Macedonian rock
  ['indexi-bacila-je-sve-niz-rijeku', 'Bacila je sve niz rijeku', 'Indexi', 'E minor', 118, 3, 'BAL_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['indexi-sve-ove-godine', 'Sve ove godine', 'Indexi', 'D minor', 108, 3, 'BAL_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['hari-mata-hari-lejla', 'Lejla', 'Hari Mata Hari', 'D minor', 112, 3, 'BAL_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['hari-mata-hari-ruzmarin', 'Ruzmarin', 'Hari Mata Hari', 'E minor', 120, 3, 'BAL_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ["vatreni-poljubac-doktor-za-rock-n-roll", "Doktor za Rock 'n' Roll", 'Vatreni Poljubac', 'E minor', 156, 4, 'BAL_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['vatreni-poljubac-na-vrat-na-nos', 'Na Vrat na Nos i na Svoju Ruku', 'Vatreni Poljubac', 'D minor', 150, 4, 'BAL_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['konvoj-fobija', 'Fobija', 'Konvoj', 'D minor', 126, 3, 'BAL_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['konvoj-ljubav-ima-razloge', 'Ljubav Ima Razloge', 'Konvoj', 'G major', 116, 3, 'BAL_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['skroz-sve-sam-jaci', 'Sve sam jači', 'Skroz', 'G major', 148, 4, 'BAL_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['skroz-srusio-sam-stan', 'Srušio sam stan', 'Skroz', 'E minor', 154, 4, 'BAL_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['mizar-devojka-od-bronza', 'Devojka od Bronza', 'Mizar', 'D minor', 128, 3, 'BAL_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['mizar-zlatno-sonce', 'Zlatno Sonce', 'Mizar', 'E minor', 136, 4, 'BAL_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['superhiks-300-prashanja', '300 Prashanja', 'Superhiks', 'E minor', 164, 4, 'BAL_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['superhiks-afrika', 'Afrika', 'Superhiks', 'A minor', 158, 4, 'BAL_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['arhangel-arhangel', 'Arhangel', 'Arhangel', 'D minor', 146, 4, 'BAL_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['arhangel-prevez', 'Prevez', 'Arhangel', 'E minor', 138, 4, 'BAL_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['noviot-pochetok-ambition', 'Ambition', 'Noviot Pochetok', 'E minor', 152, 4, 'BAL_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ["noviot-pochetok-im-from-the-street", "I'm From the Street", 'Noviot Pochetok', 'D minor', 144, 4, 'BAL_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['anastasia-by-the-rivers-of-babylon', 'By the Rivers of Babylon', 'Anastasia', 'D minor', 102, 2, 'BAL_DM', 'REP80', 'STD_OPEN', 'Dm F C G'],
  ['anastasia-pass-over', 'Pass Over', 'Anastasia', 'E minor', 96, 2, 'BAL_EM', 'REP80', 'STD_OPEN', 'Em C G D']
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

export const EXPANSION94_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION94_PATTERNS[pattern];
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

export const EXPANSION94_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
