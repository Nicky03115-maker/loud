// Catalog definitions for the 100 songs added in the hundred-and-first library
// expansion (song batch 99). Spread across five lanes: Omani and Emirati rock
// (20 songs, 10 bands); Kuwaiti and Qatari rock (20 songs, 10 bands); Tajik and
// Uzbek rock (20 songs, 10 bands); Afghan and Iranian rock (20 songs, 10 bands);
// and Cape Verdean and São Tomé rock (20 songs, 10 bands).
// All 50 bands are new to the library. Every song was checked
// against the full library by artist and title before it was added. Song pages
// are normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has
// 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Omani and Emirati rock. Muscat garage rock, Dubai grooves and Gulf riffs.
const OMN_PATTERNS = {
  OMN_EM: EXPANSION83_PATTERNS.JP_EM,
  OMN_AM: EXPANSION83_PATTERNS.JP_AM,
  OMN_G: EXPANSION83_PATTERNS.JP_G,
  OMN_D: EXPANSION83_PATTERNS.NWV_D,
  OMN_DM: EXPANSION83_PATTERNS.JP_ALT2,
  OMN_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  OMN_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  OMN_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  OMN_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Kuwaiti and Qatari rock. Kuwait City fuzz, Doha grooves and Arabian Gulf riffs.
const KUW_PATTERNS = {
  KUW_EM: EXPANSION83_PATTERNS.JP_EM,
  KUW_AM: EXPANSION83_PATTERNS.JP_AM,
  KUW_G: EXPANSION83_PATTERNS.JP_G,
  KUW_D: EXPANSION83_PATTERNS.NWV_D,
  KUW_DM: EXPANSION83_PATTERNS.JP_ALT2,
  KUW_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  KUW_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  KUW_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  KUW_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Tajik and Uzbek rock. Dushanbe garage rock, Tashkent grooves and Silk Road riffs.
const TAJ_PATTERNS = {
  TAJ_EM: EXPANSION83_PATTERNS.JP_EM,
  TAJ_AM: EXPANSION83_PATTERNS.JP_AM,
  TAJ_G: EXPANSION83_PATTERNS.JP_G,
  TAJ_D: EXPANSION83_PATTERNS.NWV_D,
  TAJ_DM: EXPANSION83_PATTERNS.JP_ALT2,
  TAJ_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  TAJ_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  TAJ_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  TAJ_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Afghan and Iranian rock. Kabul garage rock, Tehran grooves and Persian plateau riffs.
const AFG_PATTERNS = {
  AFG_EM: EXPANSION83_PATTERNS.JP_EM,
  AFG_AM: EXPANSION83_PATTERNS.JP_AM,
  AFG_G: EXPANSION83_PATTERNS.JP_G,
  AFG_D: EXPANSION83_PATTERNS.NWV_D,
  AFG_DM: EXPANSION83_PATTERNS.JP_ALT2,
  AFG_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  AFG_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  AFG_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  AFG_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Cape Verdean and São Tomé rock. Praia garage rock, São Tomé grooves and Atlantic island riffs.
const CVE_PATTERNS = {
  CVE_EM: EXPANSION83_PATTERNS.JP_EM,
  CVE_AM: EXPANSION83_PATTERNS.JP_AM,
  CVE_G: EXPANSION83_PATTERNS.JP_G,
  CVE_D: EXPANSION83_PATTERNS.NWV_D,
  CVE_DM: EXPANSION83_PATTERNS.JP_ALT2,
  CVE_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  CVE_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  CVE_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  CVE_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION101_PATTERNS = {
  ...OMN_PATTERNS,
  ...KUW_PATTERNS,
  ...TAJ_PATTERNS,
  ...AFG_PATTERNS,
  ...CVE_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Omani and Emirati rock
  // Oman
  ['muscat-static-muttrah-corniche', 'Muttrah Corniche', 'Muscat Static', 'E minor', 116, 3, 'OMN_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['muscat-static-al-alam-palace', 'Al Alam Palace', 'Muscat Static', 'D minor', 104, 3, 'OMN_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['muttrah-fuzz-qantab-beach', 'Qantab Beach', 'Muttrah Fuzz', 'G major', 122, 3, 'OMN_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['muttrah-fuzz-yiti-cliffs', 'Yiti Cliffs', 'Muttrah Fuzz', 'A minor', 110, 3, 'OMN_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['salalah-electric-khor-rori', 'Khor Rori', 'Salalah Electric', 'D major', 98, 2, 'OMN_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['salalah-electric-ayn-jarziz', 'Ayn Jarziz', 'Salalah Electric', 'E minor', 92, 2, 'OMN_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['nizwa-riot-nizwa-fort', 'Nizwa Fort', 'Nizwa Riot', 'D minor', 128, 3, 'OMN_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['nizwa-riot-jebel-akhdar', 'Jebel Akhdar', 'Nizwa Riot', 'G major', 134, 3, 'OMN_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['sohar-steel-sohar-port', 'Sohar Port', 'Sohar Steel', 'A minor', 146, 4, 'OMN_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['sohar-steel-batinah-coast', 'Batinah Coast', 'Sohar Steel', 'D minor', 152, 4, 'OMN_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  // United Arab Emirates
  ['dubai-static-jumeirah-beach', 'Jumeirah Beach', 'Dubai Static', 'E minor', 158, 4, 'OMN_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['dubai-static-dubai-creek', 'Dubai Creek', 'Dubai Static', 'D major', 142, 4, 'OMN_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['deira-fuzz-al-fahidi', 'Al Fahidi', 'Deira Fuzz', 'E minor', 106, 3, 'OMN_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['deira-fuzz-naif-souq', 'Naif Souq', 'Deira Fuzz', 'D minor', 120, 3, 'OMN_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['sharjah-electric-al-majaz', 'Al Majaz', 'Sharjah Electric', 'G major', 88, 2, 'OMN_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['sharjah-electric-sharjah-corniche', 'Sharjah Corniche', 'Sharjah Electric', 'A minor', 124, 3, 'OMN_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['ajman-riot-ajman-corniche', 'Ajman Corniche', 'Ajman Riot', 'D major', 130, 3, 'OMN_D', 'REP90', 'STD_MIX', 'D A G'],
  ['ajman-riot-al-zorah', 'Al Zorah', 'Ajman Riot', 'A minor', 96, 2, 'OMN_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['al-ain-steel-jebel-hafeet', 'Jebel Hafeet', 'Al Ain Steel', 'G major', 138, 3, 'OMN_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['al-ain-steel-al-ain-oasis', 'Al Ain Oasis', 'Al Ain Steel', 'E minor', 162, 4, 'OMN_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],

  // Kuwaiti and Qatari rock
  // Kuwait
  ['kuwait-city-static-kuwait-towers', 'Kuwait Towers', 'Kuwait City Static', 'A minor', 146, 4, 'KUW_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['kuwait-city-static-gulf-road', 'Gulf Road', 'Kuwait City Static', 'D minor', 152, 4, 'KUW_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['salmiya-fuzz-salmiya-pier', 'Salmiya Pier', 'Salmiya Fuzz', 'E minor', 158, 4, 'KUW_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['salmiya-fuzz-al-shaab-park', 'Al Shaab Park', 'Salmiya Fuzz', 'D major', 142, 4, 'KUW_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['hawalli-electric-ibn-khaldoun-street', 'Ibn Khaldoun Street', 'Hawalli Electric', 'E minor', 106, 3, 'KUW_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['hawalli-electric-hawalli-nights', 'Hawalli Nights', 'Hawalli Electric', 'D minor', 120, 3, 'KUW_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['jahra-riot-jahra-gate', 'Jahra Gate', 'Jahra Riot', 'G major', 88, 2, 'KUW_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['jahra-riot-wafra-road', 'Wafra Road', 'Jahra Riot', 'A minor', 124, 3, 'KUW_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['ahmadi-steel-ahmadi-hills', 'Ahmadi Hills', 'Ahmadi Steel', 'D major', 130, 3, 'KUW_D', 'REP90', 'STD_MIX', 'D A G'],
  ['ahmadi-steel-fahaheel-corniche', 'Fahaheel Corniche', 'Ahmadi Steel', 'A minor', 96, 2, 'KUW_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  // Qatar
  ['doha-static-doha-corniche', 'Doha Corniche', 'Doha Static', 'G major', 138, 3, 'KUW_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['doha-static-souq-waqif', 'Souq Waqif', 'Doha Static', 'E minor', 162, 4, 'KUW_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['lusail-fuzz-lusail-marina', 'Lusail Marina', 'Lusail Fuzz', 'E minor', 116, 3, 'KUW_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['lusail-fuzz-katara-beach', 'Katara Beach', 'Lusail Fuzz', 'D minor', 104, 3, 'KUW_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['al-wakrah-electric-al-wakrah-souq', 'Al Wakrah Souq', 'Al Wakrah Electric', 'G major', 122, 3, 'KUW_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['al-wakrah-electric-al-wakrah-beach', 'Al Wakrah Beach', 'Al Wakrah Electric', 'A minor', 110, 3, 'KUW_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['al-khor-riot-al-khor-harbor', 'Al Khor Harbor', 'Al Khor Riot', 'D major', 98, 2, 'KUW_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['al-khor-riot-al-thakhira', 'Al Thakhira', 'Al Khor Riot', 'E minor', 92, 2, 'KUW_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['zubarah-steel-al-zubarah-fort', 'Al Zubarah Fort', 'Zubarah Steel', 'D minor', 128, 3, 'KUW_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['zubarah-steel-fuwairit-beach', 'Fuwairit Beach', 'Zubarah Steel', 'G major', 134, 3, 'KUW_G', 'REP90', 'STD_MIX', 'G D Em C'],

  // Tajik and Uzbek rock
  // Tajikistan
  ['dushanbe-static-rudaki-avenue', 'Rudaki Avenue', 'Dushanbe Static', 'E minor', 116, 3, 'TAJ_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['dushanbe-static-kokhi-navruz', 'Kokhi Navruz', 'Dushanbe Static', 'D minor', 104, 3, 'TAJ_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['khujand-fuzz-khujand-fortress', 'Khujand Fortress', 'Khujand Fuzz', 'G major', 122, 3, 'TAJ_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['khujand-fuzz-panjshanbe-market', 'Panjshanbe Market', 'Khujand Fuzz', 'A minor', 110, 3, 'TAJ_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['panjakent-electric-sarazm-ruins', 'Sarazm Ruins', 'Panjakent Electric', 'D major', 98, 2, 'TAJ_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['panjakent-electric-zarafshan-river', 'Zarafshan River', 'Panjakent Electric', 'E minor', 92, 2, 'TAJ_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['khorog-riot-pamir-highway', 'Pamir Highway', 'Khorog Riot', 'D minor', 128, 3, 'TAJ_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['khorog-riot-khorog-park', 'Khorog Park', 'Khorog Riot', 'G major', 134, 3, 'TAJ_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['hissar-steel-hisor-fortress', 'Hisor Fortress', 'Hissar Steel', 'A minor', 146, 4, 'TAJ_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['hissar-steel-hulbuk-citadel', 'Hulbuk Citadel', 'Hissar Steel', 'D minor', 152, 4, 'TAJ_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  // Uzbekistan
  ['tashkent-static-tashkent-metro', 'Tashkent Metro', 'Tashkent Static', 'E minor', 158, 4, 'TAJ_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['tashkent-static-chorsu-bazaar', 'Chorsu Bazaar', 'Tashkent Static', 'D major', 142, 4, 'TAJ_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['samarkand-fuzz-registan-square', 'Registan Square', 'Samarkand Fuzz', 'E minor', 106, 3, 'TAJ_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['samarkand-fuzz-shah-i-zinda', 'Shah-i-Zinda', 'Samarkand Fuzz', 'D minor', 120, 3, 'TAJ_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['bukhara-electric-po-i-kalyan', 'Po-i-Kalyan', 'Bukhara Electric', 'G major', 88, 2, 'TAJ_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['bukhara-electric-ark-of-bukhara', 'Ark of Bukhara', 'Bukhara Electric', 'A minor', 124, 3, 'TAJ_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['khiva-riot-itchan-kala', 'Itchan Kala', 'Khiva Riot', 'D major', 130, 3, 'TAJ_D', 'REP90', 'STD_MIX', 'D A G'],
  ['khiva-riot-kalta-minor', 'Kalta Minor', 'Khiva Riot', 'A minor', 96, 2, 'TAJ_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['nukus-steel-savitsky-museum', 'Savitsky Museum', 'Nukus Steel', 'G major', 138, 3, 'TAJ_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['nukus-steel-moynaq-ship', 'Moynaq Ship', 'Nukus Steel', 'E minor', 162, 4, 'TAJ_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],

  // Afghan and Iranian rock
  // Afghanistan
  ['kabul-static-kabul-river', 'Kabul River', 'Kabul Static', 'A minor', 146, 4, 'AFG_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['kabul-static-bala-hissar', 'Bala Hissar', 'Kabul Static', 'D minor', 152, 4, 'AFG_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['herat-fuzz-herat-citadel', 'Herat Citadel', 'Herat Fuzz', 'E minor', 158, 4, 'AFG_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['herat-fuzz-herat-old-city', 'Herat Old City', 'Herat Fuzz', 'D major', 142, 4, 'AFG_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['kandahar-electric-kandahar-bazaar', 'Kandahar Bazaar', 'Kandahar Electric', 'E minor', 106, 3, 'AFG_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['kandahar-electric-arghandab-river', 'Arghandab River', 'Kandahar Electric', 'D minor', 120, 3, 'AFG_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['bamyan-riot-band-e-amir', 'Band-e-Amir', 'Bamyan Riot', 'G major', 88, 2, 'AFG_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['bamyan-riot-bamyan-cliffs', 'Bamyan Cliffs', 'Bamyan Riot', 'A minor', 124, 3, 'AFG_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['balkh-steel-balkh-blue-mosque', 'Balkh Blue Mosque', 'Balkh Steel', 'D major', 130, 3, 'AFG_D', 'REP90', 'STD_MIX', 'D A G'],
  ['balkh-steel-balkh-old-walls', 'Balkh Old Walls', 'Balkh Steel', 'A minor', 96, 2, 'AFG_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  // Iran
  ['tehran-static-azadi-tower', 'Azadi Tower', 'Tehran Static', 'G major', 138, 3, 'AFG_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['tehran-static-milad-tower', 'Milad Tower', 'Tehran Static', 'E minor', 162, 4, 'AFG_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['isfahan-fuzz-naqsh-e-jahan-square', 'Naqsh-e Jahan Square', 'Isfahan Fuzz', 'E minor', 116, 3, 'AFG_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['isfahan-fuzz-si-o-se-pol', 'Si-o-se-pol', 'Isfahan Fuzz', 'D minor', 104, 3, 'AFG_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['shiraz-electric-persepolis', 'Persepolis', 'Shiraz Electric', 'G major', 122, 3, 'AFG_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['shiraz-electric-eram-garden', 'Eram Garden', 'Shiraz Electric', 'A minor', 110, 3, 'AFG_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['tabriz-riot-blue-mosque-tabriz', 'Blue Mosque Tabriz', 'Tabriz Riot', 'D major', 98, 2, 'AFG_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['tabriz-riot-el-goli', 'El Goli', 'Tabriz Riot', 'E minor', 92, 2, 'AFG_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['mashhad-steel-imam-reza-shrine', 'Imam Reza Shrine', 'Mashhad Steel', 'D minor', 128, 3, 'AFG_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['mashhad-steel-tomb-of-ferdowsi', 'Tomb of Ferdowsi', 'Mashhad Steel', 'G major', 134, 3, 'AFG_G', 'REP90', 'STD_MIX', 'G D Em C'],

  // Cape Verdean and São Tomé rock
  // Cape Verde
  ['praia-static-praia-harbor', 'Praia Harbor', 'Praia Static', 'E minor', 116, 3, 'CVE_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['praia-static-quebra-canela', 'Quebra Canela', 'Praia Static', 'D minor', 104, 3, 'CVE_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['mindelo-fuzz-mindelo-pier', 'Mindelo Pier', 'Mindelo Fuzz', 'G major', 122, 3, 'CVE_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['mindelo-fuzz-monte-cara', 'Monte Cara', 'Mindelo Fuzz', 'A minor', 110, 3, 'CVE_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['santiago-electric-cidade-velha', 'Cidade Velha', 'Santiago Electric', 'D major', 98, 2, 'CVE_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['santiago-electric-assomada-market', 'Assomada Market', 'Santiago Electric', 'E minor', 92, 2, 'CVE_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['sal-riot-santa-maria-beach', 'Santa Maria Beach', 'Sal Riot', 'D minor', 128, 3, 'CVE_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['sal-riot-buracona', 'Buracona', 'Sal Riot', 'G major', 134, 3, 'CVE_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['fogo-steel-pico-do-fogo', 'Pico do Fogo', 'Fogo Steel', 'A minor', 146, 4, 'CVE_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['fogo-steel-cha-das-caldeiras', 'Chã das Caldeiras', 'Fogo Steel', 'D minor', 152, 4, 'CVE_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  // São Tomé and Príncipe
  ['sao-tome-static-baia-de-ana-chaves', 'Baía de Ana Chaves', 'São Tomé Static', 'E minor', 158, 4, 'CVE_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['sao-tome-static-sao-sebastiao-fort', 'São Sebastião Fort', 'São Tomé Static', 'D major', 142, 4, 'CVE_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['principe-fuzz-ilha-do-principe', 'Ilha do Príncipe', 'Príncipe Fuzz', 'E minor', 106, 3, 'CVE_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['principe-fuzz-praia-banana', 'Praia Banana', 'Príncipe Fuzz', 'D minor', 120, 3, 'CVE_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['santana-electric-monte-cafe', 'Monte Café', 'Santana Electric', 'G major', 88, 2, 'CVE_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['santana-electric-roca-agua-ize', 'Roça Água Izé', 'Santana Electric', 'A minor', 124, 3, 'CVE_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['neves-riot-praia-das-furnas', 'Praia das Furnas', 'Neves Riot', 'D major', 130, 3, 'CVE_D', 'REP90', 'STD_MIX', 'D A G'],
  ['neves-riot-lagoa-azul', 'Lagoa Azul', 'Neves Riot', 'A minor', 96, 2, 'CVE_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['pico-cao-grande-steel-pico-cao-grande', 'Pico Cão Grande', 'Pico Cão Grande Steel', 'G major', 138, 3, 'CVE_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['pico-cao-grande-steel-pico-de-sao-tome', 'Pico de São Tomé', 'Pico Cão Grande Steel', 'E minor', 162, 4, 'CVE_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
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

export const EXPANSION101_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION101_PATTERNS[pattern];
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

export const EXPANSION101_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
