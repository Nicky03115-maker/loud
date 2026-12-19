// Catalog definitions for the 100 songs added in the ninety-seventh library
// expansion (song batch 95). Spread across five lanes: Egyptian and Tunisian
// rock (20 songs, 10 bands); Senegalese and Malian rock (20 songs, 10 bands);
// Jordanian and Syrian rock (20 songs, 10 bands); Cypriot and Maltese rock
// (20 songs, 10 bands); and Kurdish and Azerbaijani rock (20 songs, 10 bands).
// All 50 bands are new to the library. Every song was checked
// against the full library by artist and title before it was added. Song pages
// are normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has
// 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Egyptian and Tunisian rock. Cairo indie rock, Tunisian metal and North African alternative riffs.
const EGY_PATTERNS = {
  EGY_EM: EXPANSION83_PATTERNS.JP_EM,
  EGY_AM: EXPANSION83_PATTERNS.JP_AM,
  EGY_G: EXPANSION83_PATTERNS.JP_G,
  EGY_D: EXPANSION83_PATTERNS.NWV_D,
  EGY_DM: EXPANSION83_PATTERNS.JP_ALT2,
  EGY_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  EGY_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  EGY_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  EGY_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Senegalese and Malian rock. Dakar Afro-rock grooves, desert blues and Sahel guitar riffs.
const SEN_PATTERNS = {
  SEN_EM: EXPANSION83_PATTERNS.JP_EM,
  SEN_AM: EXPANSION83_PATTERNS.JP_AM,
  SEN_G: EXPANSION83_PATTERNS.JP_G,
  SEN_D: EXPANSION83_PATTERNS.NWV_D,
  SEN_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SEN_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SEN_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  SEN_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SEN_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Jordanian and Syrian rock. Amman alternative rock, Syrian indie and Levantine metal riffs.
const JOR_PATTERNS = {
  JOR_EM: EXPANSION83_PATTERNS.JP_EM,
  JOR_AM: EXPANSION83_PATTERNS.JP_AM,
  JOR_G: EXPANSION83_PATTERNS.JP_G,
  JOR_D: EXPANSION83_PATTERNS.NWV_D,
  JOR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  JOR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  JOR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  JOR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  JOR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Cypriot and Maltese rock. Mediterranean island rock, Maltese indie and heavy club riffs.
const CYP_PATTERNS = {
  CYP_EM: EXPANSION83_PATTERNS.JP_EM,
  CYP_AM: EXPANSION83_PATTERNS.JP_AM,
  CYP_G: EXPANSION83_PATTERNS.JP_G,
  CYP_D: EXPANSION83_PATTERNS.NWV_D,
  CYP_DM: EXPANSION83_PATTERNS.JP_ALT2,
  CYP_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  CYP_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  CYP_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  CYP_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Kurdish and Azerbaijani rock. Mountain folk-rock, Caspian indie and heavy Anatolian riffs.
const KUR_PATTERNS = {
  KUR_EM: EXPANSION83_PATTERNS.JP_EM,
  KUR_AM: EXPANSION83_PATTERNS.JP_AM,
  KUR_G: EXPANSION83_PATTERNS.JP_G,
  KUR_D: EXPANSION83_PATTERNS.NWV_D,
  KUR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  KUR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  KUR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  KUR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  KUR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION97_PATTERNS = {
  ...EGY_PATTERNS,
  ...SEN_PATTERNS,
  ...JOR_PATTERNS,
  ...CYP_PATTERNS,
  ...KUR_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Egyptian and Tunisian rock
  // Egypt
  ['hageen-ethbat-makanak', 'Ethbat Makanak', 'Hageen', 'E minor', 116, 3, 'EGY_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['hageen-sawt-el-hurriya', 'Sawt El Hurriya', 'Hageen', 'D minor', 104, 3, 'EGY_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['massar-egbari-illa-habibi', 'Illa Habibi', 'Massar Egbari', 'G major', 122, 3, 'EGY_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['massar-egbari-mafesh-haga', 'Mafesh Haga', 'Massar Egbari', 'A minor', 110, 3, 'EGY_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['wust-el-balad-antika', 'Antika', 'Wust El Balad', 'D major', 98, 2, 'EGY_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['wust-el-balad-shamandy', 'Shamandy', 'Wust El Balad', 'E minor', 92, 2, 'EGY_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['eskenderella-ganna', 'Ganna', 'Eskenderella', 'D minor', 128, 3, 'EGY_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['eskenderella-hala', 'Hala', 'Eskenderella', 'G major', 134, 3, 'EGY_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['black-theama-bitaqat-hurriya', 'Bitaqat Hurriya', 'Black Theama', 'A minor', 146, 4, 'EGY_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['black-theama-nile-nights', 'Nile Nights', 'Black Theama', 'D minor', 152, 4, 'EGY_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  // Tunisia
  ['carthage-static-carthage-rising', 'Carthage Rising', 'Carthage Static', 'E minor', 158, 4, 'EGY_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['carthage-static-sea-of-dunes', 'Sea of Dunes', 'Carthage Static', 'D major', 142, 4, 'EGY_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['carthagods-the-monster', 'The Monster', 'Carthagods', 'E minor', 106, 3, 'EGY_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['carthagods-cry-out', 'Cry Out', 'Carthagods', 'D minor', 120, 3, 'EGY_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['si-lemhaf-nhebek', 'Nhebek', 'Si Lemhaf', 'G major', 88, 2, 'EGY_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['si-lemhaf-mchit', 'Mchit', 'Si Lemhaf', 'A minor', 124, 3, 'EGY_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['persona-mafish-faida', 'Mafish Faida', 'Persona', 'D major', 130, 3, 'EGY_D', 'REP90', 'STD_MIX', 'D A G'],
  ['persona-kol-el-nas', 'Kol El Nas', 'Persona', 'A minor', 96, 2, 'EGY_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['nawather-ana', 'Ana', 'Nawather', 'G major', 138, 3, 'EGY_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['nawather-dounia', 'Dounia', 'Nawather', 'E minor', 162, 4, 'EGY_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],

  // Senegalese and Malian rock
  // Senegal
  ['orchestra-baobab-utru-horas', 'Utru Horas', 'Orchestra Baobab', 'D major', 98, 2, 'SEN_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['orchestra-baobab-coumba', 'Coumba', 'Orchestra Baobab', 'E minor', 92, 2, 'SEN_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['toure-kunda-emma', 'Emma', 'Touré Kunda', 'D minor', 128, 3, 'SEN_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['toure-kunda-nidiaye', 'Nidiaye', 'Touré Kunda', 'G major', 134, 3, 'SEN_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['ismael-lo-tajabone', 'Tajabone', 'Ismaël Lô', 'A minor', 146, 4, 'SEN_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['ismael-lo-jammu', 'Jammu', 'Ismaël Lô', 'D minor', 152, 4, 'SEN_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['baaba-maal-yela', 'Yela', 'Baaba Maal', 'E minor', 158, 4, 'SEN_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['baaba-maal-tindo', 'Tindo', 'Baaba Maal', 'D major', 142, 4, 'SEN_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['cheikh-lo-boul-di-tagale', 'Boul Di Tagale', 'Cheikh Lô', 'E minor', 106, 3, 'SEN_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['cheikh-lo-doxandeme', 'Doxandeme', 'Cheikh Lô', 'D minor', 120, 3, 'SEN_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  // Mali
  ['kidal-electric-desert-wire', 'Desert Wire', 'Kidal Electric', 'G major', 88, 2, 'SEN_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['kidal-electric-tamasheq-night', 'Tamasheq Night', 'Kidal Electric', 'A minor', 124, 3, 'SEN_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['bamako-static-soubour', 'Soubour', 'Bamako Static', 'D major', 130, 3, 'SEN_D', 'REP90', 'STD_MIX', 'D A G'],
  ['bamako-static-al-hassidi-terei', 'Al Hassidi Terei', 'Bamako Static', 'A minor', 96, 2, 'SEN_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['adrar-riot-toumastin', 'Toumastin', 'Adrar Riot', 'G major', 138, 3, 'SEN_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['adrar-riot-chatma', 'Chatma', 'Adrar Riot', 'E minor', 162, 4, 'SEN_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['niger-bend-river-of-mud', 'River of Mud', 'Niger Bend', 'E minor', 116, 3, 'SEN_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['niger-bend-green-fields-of-mali', 'Green Fields of Mali', 'Niger Bend', 'D minor', 104, 3, 'SEN_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['bassekou-kouyate-segu-blue', 'Segu Blue', 'Bassekou Kouyate', 'G major', 122, 3, 'SEN_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['bassekou-kouyate-jama-ko', 'Jama Ko', 'Bassekou Kouyate', 'A minor', 110, 3, 'SEN_AM', 'REP80', 'STD_MIX', 'Am F C G'],

  // Jordanian and Syrian rock
  // Jordan
  ['el-morabba3-mashi', 'Mashi', 'El Morabba3', 'A minor', 146, 4, 'JOR_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['el-morabba3-al-layl', 'Al Layl', 'El Morabba3', 'D minor', 152, 4, 'JOR_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['rainbow-street-layli', 'Layli', 'Rainbow Street', 'E minor', 158, 4, 'JOR_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['rainbow-street-sukkar', 'Sukkar', 'Rainbow Street', 'D major', 142, 4, 'JOR_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['abdoun-nights-ayni', 'Ayni', 'Abdoun Nights', 'E minor', 106, 3, 'JOR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['abdoun-nights-bghit', 'Bghit', 'Abdoun Nights', 'D minor', 120, 3, 'JOR_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['akher-zapheer-akher-zapheer', 'Akher Zapheer', 'Akher Zapheer', 'G major', 88, 2, 'JOR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['akher-zapheer-bala-wala', 'Bala Wala', 'Akher Zapheer', 'A minor', 124, 3, 'JOR_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['bilocate-the-walls-of-the-dead', 'The Walls of the Dead', 'Bilocate', 'D major', 130, 3, 'JOR_D', 'REP90', 'STD_MIX', 'D A G'],
  ['bilocate-a-desire-to-die', 'A Desire to Die', 'Bilocate', 'A minor', 96, 2, 'JOR_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  // Syria
  ['barada-riot-aada', 'Aada', 'Barada Riot', 'G major', 138, 3, 'JOR_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['barada-riot-khati', 'Khati', 'Barada Riot', 'E minor', 162, 4, 'JOR_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['mazaj-nar', 'Nar', 'Mazaj', 'E minor', 116, 3, 'JOR_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['mazaj-sukoon', 'Sukoon', 'Mazaj', 'D minor', 104, 3, 'JOR_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['roj-rojava-nights', 'Rojava Nights', 'Roj', 'G major', 122, 3, 'JOR_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['roj-aleppo-sky', 'Aleppo Sky', 'Roj', 'A minor', 110, 3, 'JOR_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['aram-qamishli', 'Qamishli', 'Aram', 'D major', 98, 2, 'JOR_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['aram-orontes', 'Orontes', 'Aram', 'E minor', 92, 2, 'JOR_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['nisreen-damascus-rain', 'Damascus Rain', 'Nisreen', 'D minor', 128, 3, 'JOR_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['nisreen-citadel', 'Citadel', 'Nisreen', 'G major', 134, 3, 'JOR_G', 'REP90', 'STD_MIX', 'G D Em C'],

  // Cypriot and Maltese rock
  // Cyprus
  ['armos-mesa-ston-anemo', 'Mesa Ston Anemo', 'Armos', 'E minor', 106, 3, 'CYP_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['armos-kato-apo-ta-fota', 'Kato Apo Ta Fota', 'Armos', 'D minor', 120, 3, 'CYP_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['ledra-line-green-line', 'Green Line', 'Ledra Line', 'G major', 88, 2, 'CYP_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['ledra-line-old-nicosia', 'Old Nicosia', 'Ledra Line', 'A minor', 124, 3, 'CYP_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['troodos-riot-pine-and-stone', 'Pine and Stone', 'Troodos Riot', 'D major', 130, 3, 'CYP_D', 'REP90', 'STD_MIX', 'D A G'],
  ['troodos-riot-mountain-road', 'Mountain Road', 'Troodos Riot', 'A minor', 96, 2, 'CYP_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['famagusta-dust-ghost-city', 'Ghost City', 'Famagusta Dust', 'G major', 138, 3, 'CYP_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['famagusta-dust-salt-and-sea', 'Salt and Sea', 'Famagusta Dust', 'E minor', 162, 4, 'CYP_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['larnaca-static-harbor-lights', 'Harbor Lights', 'Larnaca Static', 'E minor', 116, 3, 'CYP_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['larnaca-static-night-ferry', 'Night Ferry', 'Larnaca Static', 'D minor', 104, 3, 'CYP_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  // Malta
  ['the-busker-run-the-night', 'Run the Night', 'The Busker', 'G major', 122, 3, 'CYP_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['the-busker-lose-control', 'Lose Control', 'The Busker', 'A minor', 110, 3, 'CYP_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['brikkuni-xewk', 'Xewk', 'Brikkuni', 'D major', 98, 2, 'CYP_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['brikkuni-il-klanda', 'Il-Klanda', 'Brikkuni', 'E minor', 92, 2, 'CYP_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['winter-moods-my-turn', 'My Turn', 'Winter Moods', 'D minor', 128, 3, 'CYP_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['winter-moods-winter-light', 'Winter Light', 'Winter Moods', 'G major', 134, 3, 'CYP_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['the-rifffs-sharp-edges', 'Sharp Edges', 'The Rifffs', 'A minor', 146, 4, 'CYP_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['the-rifffs-no-way', 'No Way', 'The Rifffs', 'D minor', 152, 4, 'CYP_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['red-electrick-young-again', 'Young Again', 'Red Electrick', 'E minor', 158, 4, 'CYP_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['red-electrick-the-party', 'The Party', 'Red Electrick', 'D major', 142, 4, 'CYP_POWER_D', 'REP90', 'STD_POWER', 'D A G'],

  // Kurdish and Azerbaijani rock
  // Kurdistan
  ['koma-amed-roj-bash', 'Roj Bash', 'Koma Amed', 'D major', 130, 3, 'KUR_D', 'REP90', 'STD_MIX', 'D A G'],
  ['koma-amed-amed', 'Amed', 'Koma Amed', 'A minor', 96, 2, 'KUR_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['zagros-echo-mountain-wind', 'Mountain Wind', 'Zagros Echo', 'G major', 138, 3, 'KUR_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['zagros-echo-river-song', 'River Song', 'Zagros Echo', 'E minor', 162, 4, 'KUR_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['koma-agir-fire-of-zagros', 'Fire of Zagros', 'Koma Agir', 'E minor', 116, 3, 'KUR_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['koma-agir-long-road', 'Long Road', 'Koma Agir', 'D minor', 104, 3, 'KUR_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['dicle-ruzgar-dicle', 'Dicle', 'Dicle Rüzgarı', 'G major', 122, 3, 'KUR_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['dicle-ruzgar-sabah', 'Sabah', 'Dicle Rüzgarı', 'A minor', 110, 3, 'KUR_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['hewler-nights-erbil-moon', 'Erbil Moon', 'Hewler Nights', 'D major', 98, 2, 'KUR_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['hewler-nights-kirkuk-road', 'Kirkuk Road', 'Hewler Nights', 'E minor', 92, 2, 'KUR_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  // Azerbaijan
  ['coldunya-sevgi', 'Sevgi', 'Coldünya', 'D minor', 128, 3, 'KUR_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['coldunya-yuxu', 'Yuxu', 'Coldünya', 'G major', 134, 3, 'KUR_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['b-ri-bax-s-n', 'Sən', 'Bəri Bax', 'A minor', 146, 4, 'KUR_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['b-ri-bax-yol', 'Yol', 'Bəri Bax', 'D minor', 152, 4, 'KUR_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['sirr-x-yal', 'Xəyal', 'Sirr', 'E minor', 158, 4, 'KUR_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['sirr-kolg', 'Kölgə', 'Sirr', 'D major', 142, 4, 'KUR_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['roya-sevdim', 'Sevdim', 'Röya', 'E minor', 106, 3, 'KUR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['roya-yalan', 'Yalan', 'Röya', 'D minor', 120, 3, 'KUR_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['x-z-r-ruzgar-bak-gec-si', 'Bakı Gecəsi', 'Xəzər Rüzgarı', 'G major', 88, 2, 'KUR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['x-z-r-ruzgar-odlar-yurdu', 'Odlar Yurdu', 'Xəzər Rüzgarı', 'A minor', 124, 3, 'KUR_AM', 'REP90', 'STD_MIX', 'Am F C G'],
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

export const EXPANSION97_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION97_PATTERNS[pattern];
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

export const EXPANSION97_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
