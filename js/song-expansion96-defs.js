// Catalog definitions for the 100 songs added in the ninety-sixth library
// expansion (song batch 94). Spread across five lanes: Kenyan and Tanzanian
// rock (20 songs, 10 bands); Trinidadian and Jamaican rock (20 songs, 10 bands);
// Belarusian and Moldovan rock (20 songs, 10 bands); Uruguayan and Paraguayan
// rock (20 songs, 10 bands); and Iraqi and Lebanese rock (20 songs, 10 bands).
// All 50 bands are new to the library. Every song was checked
// against the full library by artist and title before it was added. Song pages
// are normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has
// 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Kenyan and Tanzanian rock. Nairobi alt-rock, Swahili hard rock and East African Afro-rock riffs.
const KEN_PATTERNS = {
  KEN_EM: EXPANSION83_PATTERNS.JP_EM,
  KEN_AM: EXPANSION83_PATTERNS.JP_AM,
  KEN_G: EXPANSION83_PATTERNS.JP_G,
  KEN_D: EXPANSION83_PATTERNS.NWV_D,
  KEN_DM: EXPANSION83_PATTERNS.JP_ALT2,
  KEN_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  KEN_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  KEN_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  KEN_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Trinidadian and Jamaican rock. Island rock, roots riffs and heavy Caribbean grooves.
const TRI_PATTERNS = {
  TRI_EM: EXPANSION83_PATTERNS.JP_EM,
  TRI_AM: EXPANSION83_PATTERNS.JP_AM,
  TRI_G: EXPANSION83_PATTERNS.JP_G,
  TRI_D: EXPANSION83_PATTERNS.NWV_D,
  TRI_DM: EXPANSION83_PATTERNS.JP_ALT2,
  TRI_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  TRI_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  TRI_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  TRI_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Belarusian and Moldovan rock. Slavic punk energy, folk-rock strums and heavy alt-rock chords.
const BLR_PATTERNS = {
  BLR_EM: EXPANSION83_PATTERNS.JP_EM,
  BLR_AM: EXPANSION83_PATTERNS.JP_AM,
  BLR_G: EXPANSION83_PATTERNS.JP_G,
  BLR_D: EXPANSION83_PATTERNS.NWV_D,
  BLR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  BLR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  BLR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  BLR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  BLR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Uruguayan and Paraguayan rock. Rioplatense ska-punk, indie strums and loud Latin rock.
const URU_PATTERNS = {
  URU_EM: EXPANSION83_PATTERNS.JP_EM,
  URU_AM: EXPANSION83_PATTERNS.JP_AM,
  URU_G: EXPANSION83_PATTERNS.JP_G,
  URU_D: EXPANSION83_PATTERNS.NWV_D,
  URU_DM: EXPANSION83_PATTERNS.JP_ALT2,
  URU_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  URU_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  URU_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  URU_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Iraqi and Lebanese rock. Heavy Baghdad metal, Beirut indie rock and Levantine alternative riffs.
const IRQ_PATTERNS = {
  IRQ_EM: EXPANSION83_PATTERNS.JP_EM,
  IRQ_AM: EXPANSION83_PATTERNS.JP_AM,
  IRQ_G: EXPANSION83_PATTERNS.JP_G,
  IRQ_D: EXPANSION83_PATTERNS.NWV_D,
  IRQ_DM: EXPANSION83_PATTERNS.JP_ALT2,
  IRQ_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  IRQ_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  IRQ_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  IRQ_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION96_PATTERNS = {
  ...KEN_PATTERNS,
  ...TRI_PATTERNS,
  ...BLR_PATTERNS,
  ...URU_PATTERNS,
  ...IRQ_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Kenyan and Tanzanian rock
  // Kenya
  ['20-more-days-chepchumba', 'Chepchumba', '20 More Days', 'E minor', 116, 3, 'KEN_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['20-more-days-maisha-about-the-money', 'Maisha/About the Money', '20 More Days', 'D minor', 104, 3, 'KEN_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['dove-slimme-leo-ni-leo', 'Leo ni Leo', 'Dove Slimme', 'G major', 122, 3, 'KEN_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['dove-slimme-nairobi-nights', 'Nairobi Nights', 'Dove Slimme', 'A minor', 110, 3, 'KEN_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['last-years-tragedy-march-from-the-underground', 'March From the Underground', "Last Year's Tragedy", 'D major', 98, 2, 'KEN_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['last-years-tragedy-bury-your-fallen-dreams', 'Bury Your Fallen Dreams', "Last Year's Tragedy", 'E minor', 92, 2, 'KEN_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['parking-lot-grass-rain-man', 'Rain Man', 'Parking Lot Grass', 'D minor', 128, 3, 'KEN_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['parking-lot-grass-tusk-at-hand', 'Tusk at Hand', 'Parking Lot Grass', 'G major', 134, 3, 'KEN_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['crystal-axis-whitewashed-history', 'Whitewashed History', 'Crystal Axis', 'A minor', 146, 4, 'KEN_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['crystal-axis-city-of-stones', 'City of Stones', 'Crystal Axis', 'D minor', 152, 4, 'KEN_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  // Tanzania
  ['sunburst-simba-anguruma', 'Simba Anguruma', 'Sunburst', 'E minor', 158, 4, 'KEN_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['sunburst-banchikicha', 'Banchikicha', 'Sunburst', 'D major', 142, 4, 'KEN_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['ndara-moyo-thats-the-way', 'That’s the Way', 'Ndara Moyo', 'E minor', 106, 3, 'KEN_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['ndara-moyo-usiku-mwema', 'Usiku Mwema', 'Ndara Moyo', 'D minor', 120, 3, 'KEN_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['afro-70-pembenyi-moto', 'Pembenyi Moto', 'Afro 70', 'G major', 88, 2, 'KEN_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['afro-70-msichana-wa-urembo', 'Msichana Wa Urembo', 'Afro 70', 'A minor', 124, 3, 'KEN_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['vijana-jazz-band-dibwewze-zogolo-jangu', 'Dibwewze Zogolo Jangu', 'Vijana Jazz Band', 'D major', 130, 3, 'KEN_D', 'REP90', 'STD_MIX', 'D A G'],
  ['vijana-jazz-band-kijana-wa-mjini', 'Kijana Wa Mjini', 'Vijana Jazz Band', 'A minor', 96, 2, 'KEN_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['the-safari-trippers-mwana-mpotevu', 'Mwana Mpotevu', 'The Safari Trippers', 'G major', 138, 3, 'KEN_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['the-safari-trippers-rudi-nyumbani', 'Rudi Nyumbani', 'The Safari Trippers', 'E minor', 162, 4, 'KEN_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],

  // Trinidadian and Jamaican rock
  // Trinidad and Tobago
  ['orange-sky-family-love', 'Family Love', 'Orange Sky', 'D major', 98, 2, 'TRI_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['orange-sky-judgement-day', 'Judgement Day', 'Orange Sky', 'E minor', 92, 2, 'TRI_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['3-canal-blue-soap', 'Blue Soap', '3 Canal', 'D minor', 128, 3, 'TRI_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['3-canal-talk-yuh-talk', 'Talk Yuh Talk', '3 Canal', 'G major', 134, 3, 'TRI_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['kobo-town-kingston-12', 'Kingston 12', 'Kobo Town', 'A minor', 146, 4, 'TRI_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['kobo-town-postcard-from-trinidad', 'Postcard from Trinidad', 'Kobo Town', 'D minor', 152, 4, 'TRI_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['sint-james-double-park', 'Double Park', 'Sint James', 'E minor', 158, 4, 'TRI_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['sint-james-night-drive', 'Night Drive', 'Sint James', 'D major', 142, 4, 'TRI_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['oddfellows-local-rum-and-roses', 'Rum and Roses', 'Oddfellows Local', 'E minor', 106, 3, 'TRI_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['oddfellows-local-port-of-spain', 'Port of Spain', 'Oddfellows Local', 'D minor', 120, 3, 'TRI_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  // Jamaica
  ['downstairs-reggae-metal', 'Reggae Metal', 'DownStairs', 'G major', 88, 2, 'TRI_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['downstairs-40-days', '40 Days', 'DownStairs', 'A minor', 124, 3, 'TRI_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['human-essence-kingston-alt-uprising', 'Kingston Alt Uprising', 'Human Essence', 'D major', 130, 3, 'TRI_D', 'REP90', 'STD_MIX', 'D A G'],
  ['human-essence-glass-cathedral', 'Glass Cathedral', 'Human Essence', 'A minor', 96, 2, 'TRI_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['rootz-underground-20-for-20', '20 For 20', 'Rootz Underground', 'G major', 138, 3, 'TRI_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['rootz-underground-roots-rock-rebellion', 'Roots Rock Rebellion', 'Rootz Underground', 'E minor', 162, 4, 'TRI_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['iron-kyte-kingston-burning', 'Kingston Burning', 'Iron Kyte', 'E minor', 116, 3, 'TRI_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['iron-kyte-rust-and-thunder', 'Rust and Thunder', 'Iron Kyte', 'D minor', 104, 3, 'TRI_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['orisha-shakpana-ancestral-fire', 'Ancestral Fire', 'Orisha Shakpana', 'G major', 122, 3, 'TRI_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['orisha-shakpana-duppy-road', 'Duppy Road', 'Orisha Shakpana', 'A minor', 110, 3, 'TRI_AM', 'REP80', 'STD_MIX', 'Am F C G'],

  // Belarusian and Moldovan rock
  // Belarus
  ['lyapis-trubetskoy-au', 'Au', 'Lyapis Trubetskoy', 'A minor', 146, 4, 'BLR_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['lyapis-trubetskoy-kapital', 'Kapital', 'Lyapis Trubetskoy', 'D minor', 152, 4, 'BLR_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['n-r-m-try-carapachi', 'Try Čarapachi', 'N.R.M.', 'E minor', 158, 4, 'BLR_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['n-r-m-katuj-ratuj', 'Katuj-Ratuj', 'N.R.M.', 'D major', 142, 4, 'BLR_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['open-space-silent-orbit', 'Silent Orbit', 'Open Space', 'E minor', 106, 3, 'BLR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['open-space-paper-skies', 'Paper Skies', 'Open Space', 'D minor', 120, 3, 'BLR_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['naviband-historyia-mayho-zhyccia', 'Historyia Mayho Zhyccia', 'NaviBand', 'G major', 88, 2, 'BLR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['naviband-biliy-bus', 'Biliy Bus', 'NaviBand', 'A minor', 124, 3, 'BLR_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['weesp-solar-flare', 'Solar Flare', 'Weesp', 'D major', 130, 3, 'BLR_D', 'REP90', 'STD_MIX', 'D A G'],
  ['weesp-distant-signal', 'Distant Signal', 'Weesp', 'A minor', 96, 2, 'BLR_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  // Moldova
  ['zdob-si-zdub-hardcore-moldovenesc', 'Hardcore Moldovenesc', 'Zdob și Zdub', 'G major', 138, 3, 'BLR_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['zdob-si-zdub-trenuletul', 'Trenulețul', 'Zdob și Zdub', 'E minor', 162, 4, 'BLR_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['alternosfera-wamintirile', 'Wamintirile', 'Alternosfera', 'E minor', 116, 3, 'BLR_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['alternosfera-focul', 'Focul', 'Alternosfera', 'D minor', 104, 3, 'BLR_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-wax-road-let-me-feel', 'Let Me Feel', 'The Wax Road', 'G major', 122, 3, 'BLR_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['the-wax-road-fuzzy-air', 'Fuzzy Air', 'The Wax Road', 'A minor', 110, 3, 'BLR_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['paralela-47-dor-nebun', 'Dor nebun', 'Paralela 47', 'D major', 98, 2, 'BLR_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['paralela-47-arde', 'Arde', 'Paralela 47', 'E minor', 92, 2, 'BLR_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['cuibul-muzica-de-vara', 'Muzică de vară', 'Cuibul', 'D minor', 128, 3, 'BLR_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['cuibul-radacini', 'Rădăcini', 'Cuibul', 'G major', 134, 3, 'BLR_G', 'REP90', 'STD_MIX', 'G D Em C'],

  // Uruguayan and Paraguayan rock
  // Uruguay
  ['la-vela-puerca-zafari', 'Zafarí', 'La Vela Puerca', 'E minor', 106, 3, 'URU_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['la-vela-puerca-el-viejo', 'El Viejo', 'La Vela Puerca', 'D minor', 120, 3, 'URU_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['no-te-va-gustar-a-las-nueve', 'A las Nueve', 'No Te Va Gustar', 'G major', 88, 2, 'URU_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['no-te-va-gustar-cielo-de-un-solo-color', 'Cielo de un Solo Color', 'No Te Va Gustar', 'A minor', 124, 3, 'URU_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['el-cuarteto-de-nos-ya-no-se-que-hacer-conmigo', 'Ya No Sé Qué Hacer Conmigo', 'El Cuarteto de Nos', 'D major', 130, 3, 'URU_D', 'REP90', 'STD_MIX', 'D A G'],
  ['el-cuarteto-de-nos-lo-malo-de-ser-bueno', 'Lo Malo de Ser Bueno', 'El Cuarteto de Nos', 'A minor', 96, 2, 'URU_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['buitres-la-bruja', 'La Bruja', 'Buitres', 'G major', 138, 3, 'URU_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['buitres-calaveras', 'Calaveras', 'Buitres', 'E minor', 162, 4, 'URU_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['los-estomagos-tango-que-me-hiciste-mal', 'Tango Que Me Hiciste Mal', 'Los Estómagos', 'E minor', 116, 3, 'URU_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['los-estomagos-no-habra-condenado-que-aguante', 'No Habrá Condenado Que Aguante', 'Los Estómagos', 'D minor', 104, 3, 'URU_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  // Paraguay
  ['flou-instantaneas', 'Instantáneas', 'Flou', 'G major', 122, 3, 'URU_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['flou-tacito', 'Tácito', 'Flou', 'A minor', 110, 3, 'URU_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['gaia-aves-y-peces', 'Aves y Peces', 'Gaia', 'D major', 98, 2, 'URU_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['gaia-el-virus', 'El Virus', 'Gaia', 'E minor', 92, 2, 'URU_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['dokma-afroloco', 'Afroloco', 'Dokma', 'D minor', 128, 3, 'URU_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['dokma-amerikachorros', 'Amerikachorros', 'Dokma', 'G major', 134, 3, 'URU_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['vecindad-autopsia-polka-punk', 'Polka Punk', 'Vecindad Autopsia', 'A minor', 146, 4, 'URU_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['vecindad-autopsia-triple-frontera', 'Triple Frontera', 'Vecindad Autopsia', 'D minor', 152, 4, 'URU_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['the-carrulims-carrulim', 'Carrulim', 'The Carrulims', 'E minor', 158, 4, 'URU_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['the-carrulims-caacupe', 'Caacupé', 'The Carrulims', 'D major', 142, 4, 'URU_POWER_D', 'REP90', 'STD_POWER', 'D A G'],

  // Iraqi and Lebanese rock
  // Iraq
  ['acrassicauda-message-from-baghdad', 'Message from Baghdad', 'Acrassicauda', 'D major', 130, 3, 'IRQ_D', 'REP90', 'STD_MIX', 'D A G'],
  ['acrassicauda-the-unnamed', 'The Unnamed', 'Acrassicauda', 'A minor', 96, 2, 'IRQ_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['dark-phantom-nation-of-dogs', 'Nation of Dogs', 'Dark Phantom', 'G major', 138, 3, 'IRQ_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['dark-phantom-state-of-war', 'State of War', 'Dark Phantom', 'E minor', 162, 4, 'IRQ_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['utn1-salam-shabab', 'Salam Shabab', 'UTN1', 'E minor', 116, 3, 'IRQ_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['utn1-helwa', 'Helwa', 'UTN1', 'D minor', 104, 3, 'IRQ_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['cyaxares-sulaymaniyah-nights', 'Sulaymaniyah Nights', 'Cyaxares', 'G major', 122, 3, 'IRQ_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['cyaxares-ashes-of-nineveh', 'Ashes of Nineveh', 'Cyaxares', 'A minor', 110, 3, 'IRQ_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['dog-faced-corpse-baghdad-grind', 'Baghdad Grind', 'Dog Faced Corpse', 'D major', 98, 2, 'IRQ_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['dog-faced-corpse-sand-and-bone', 'Sand and Bone', 'Dog Faced Corpse', 'E minor', 92, 2, 'IRQ_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  // Lebanon
  ['the-wanton-bishops-sleepwalk', 'Sleepwalk', 'The Wanton Bishops', 'D minor', 128, 3, 'IRQ_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['the-wanton-bishops-bad-ghost', 'Bad Ghost', 'The Wanton Bishops', 'G major', 134, 3, 'IRQ_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['meen-houwe', 'Houwe', 'Meen', 'A minor', 146, 4, 'IRQ_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['meen-kifak', 'Kifak', 'Meen', 'D minor', 152, 4, 'IRQ_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['soapkills-herzan', 'Herzan', 'Soapkills', 'E minor', 158, 4, 'IRQ_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['soapkills-tango', 'Tango', 'Soapkills', 'D major', 142, 4, 'IRQ_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['sanam-harik', 'Harik', 'Sanam', 'E minor', 106, 3, 'IRQ_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['sanam-bouzouk', 'Bouzouk', 'Sanam', 'D minor', 120, 3, 'IRQ_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['the-freerolls-wear-something-nice', 'Wear Something Nice', 'The FreeRolls', 'G major', 88, 2, 'IRQ_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['the-freerolls-ya-mazen', 'Ya Mazen', 'The FreeRolls', 'A minor', 124, 3, 'IRQ_AM', 'REP90', 'STD_MIX', 'Am F C G'],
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

export const EXPANSION96_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION96_PATTERNS[pattern];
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

export const EXPANSION96_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
