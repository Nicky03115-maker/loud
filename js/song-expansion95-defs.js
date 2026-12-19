// Catalog definitions for the 100 songs added in the ninety-fifth library
// expansion (song batch 93). Spread across five lanes: Panamanian and Costa
// Rican rock (20 songs, 10 bands); Puerto Rican and Dominican rock (20 songs,
// 10 bands); Nepali and Bhutanese rock (20 songs, 10 bands); Algerian and
// Moroccan rock (20 songs, 10 bands); and Nigerian and Ghanaian rock (20 songs,
// 10 bands). All 50 bands are new to the library. Every song was checked
// against the full library by artist and title before it was added. Song pages
// are normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has
// 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Panamanian and Costa Rican rock. Bright Latin rock strums and driving riffs.
const PAN_PATTERNS = {
  PAN_EM: EXPANSION83_PATTERNS.JP_EM,
  PAN_AM: EXPANSION83_PATTERNS.JP_AM,
  PAN_G: EXPANSION83_PATTERNS.JP_G,
  PAN_D: EXPANSION83_PATTERNS.NWV_D,
  PAN_DM: EXPANSION83_PATTERNS.JP_ALT2,
  PAN_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  PAN_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  PAN_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  PAN_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Puerto Rican and Dominican rock. Big open chords, punk energy and heavy riffs.
const PUR_PATTERNS = {
  PUR_EM: EXPANSION83_PATTERNS.JP_EM,
  PUR_AM: EXPANSION83_PATTERNS.JP_AM,
  PUR_G: EXPANSION83_PATTERNS.JP_G,
  PUR_D: EXPANSION83_PATTERNS.NWV_D,
  PUR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  PUR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  PUR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  PUR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  PUR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Nepali and Bhutanese rock. Folk rock strums and strong mountain-rock chords.
const NEP_PATTERNS = {
  NEP_EM: EXPANSION83_PATTERNS.JP_EM,
  NEP_AM: EXPANSION83_PATTERNS.JP_AM,
  NEP_G: EXPANSION83_PATTERNS.JP_G,
  NEP_D: EXPANSION83_PATTERNS.NWV_D,
  NEP_DM: EXPANSION83_PATTERNS.JP_ALT2,
  NEP_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  NEP_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  NEP_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  NEP_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Algerian and Moroccan rock. Desert rock grooves, punk and Amazigh riffs.
const ALG_PATTERNS = {
  ALG_EM: EXPANSION83_PATTERNS.JP_EM,
  ALG_AM: EXPANSION83_PATTERNS.JP_AM,
  ALG_G: EXPANSION83_PATTERNS.JP_G,
  ALG_D: EXPANSION83_PATTERNS.NWV_D,
  ALG_DM: EXPANSION83_PATTERNS.JP_ALT2,
  ALG_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  ALG_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  ALG_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  ALG_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Nigerian and Ghanaian rock. Afro-rock grooves, fuzz riffs and highlife rock.
const NGA_PATTERNS = {
  NGA_EM: EXPANSION83_PATTERNS.JP_EM,
  NGA_AM: EXPANSION83_PATTERNS.JP_AM,
  NGA_G: EXPANSION83_PATTERNS.JP_G,
  NGA_D: EXPANSION83_PATTERNS.NWV_D,
  NGA_DM: EXPANSION83_PATTERNS.JP_ALT2,
  NGA_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  NGA_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  NGA_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  NGA_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION95_PATTERNS = {
  ...PAN_PATTERNS,
  ...PUR_PATTERNS,
  ...NEP_PATTERNS,
  ...ALG_PATTERNS,
  ...NGA_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Panamanian and Costa Rican rock
  // Panama
  ['los-rabanes-senorita-a-mi-me-gusta-su-style', 'Señorita a Mi Me Gusta Su Style', 'Los Rabanes', 'E minor', 116, 3, 'PAN_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['los-rabanes-my-commanding-wife', 'My Commanding Wife', 'Los Rabanes', 'D minor', 104, 3, 'PAN_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['senor-loop-guarumo', 'Guarumo', 'Señor Loop', 'G major', 122, 3, 'PAN_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['senor-loop-triste-perro', 'Triste Perro', 'Señor Loop', 'A minor', 110, 3, 'PAN_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['os-almirantes-el-alacran', 'El Alacrán', 'Os Almirantes', 'D major', 98, 2, 'PAN_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['os-almirantes-al-filo-de-tu-piel', 'Al Filo de tu Piel', 'Os Almirantes', 'E minor', 92, 2, 'PAN_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['los-33-mudate-o-muerete', 'Múdate o Muérete', 'Los 33', 'D minor', 128, 3, 'PAN_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['los-33-alguien-te-espera', 'Alguien Te Espera', 'Los 33', 'G major', 134, 3, 'PAN_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['son-miserables-marchita-la-flor', 'Marchita la Flor', 'Son Miserables', 'A minor', 146, 4, 'PAN_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['son-miserables-ganas-de-verte', 'Ganas de Verte', 'Son Miserables', 'D minor', 152, 4, 'PAN_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  // Costa Rica
  ['gandhi-quisieras', 'Quisieras', 'Gandhi', 'E minor', 158, 4, 'PAN_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['gandhi-al-son-del-dolor', 'Al Son del Dolor', 'Gandhi', 'D major', 142, 4, 'PAN_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['cafe-con-leche-la-historia-salvaje-gloria', 'La Historia Salvaje (Gloria)', 'Café con Leche', 'E minor', 106, 3, 'PAN_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['cafe-con-leche-mama-y-papa', 'Mamá y Papá', 'Café con Leche', 'D minor', 120, 3, 'PAN_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['el-parque-laura', 'Laura', 'El Parque', 'G major', 88, 2, 'PAN_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['el-parque-nada-cambia', 'Nada Cambia', 'El Parque', 'A minor', 124, 3, 'PAN_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['kadeho-duerme-en-mi-piel', 'Duerme en mi Piel', 'Kadeho', 'D major', 130, 3, 'PAN_D', 'REP90', 'STD_MIX', 'D A G'],
  ['kadeho-sola', 'Sola', 'Kadeho', 'A minor', 96, 2, 'PAN_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['los-garbanzos-cartas-al-viento', 'Cartas al Viento', 'Los Garbanzos', 'G major', 138, 3, 'PAN_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['los-garbanzos-voy-a-buscarte', 'Voy a Buscarte', 'Los Garbanzos', 'E minor', 162, 4, 'PAN_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],

  // Puerto Rican and Dominican rock
  // Puerto Rico
  ['fiel-a-la-vega-salimos-de-aqui', 'Salimos de Aquí', 'Fiel a la Vega', 'D major', 98, 2, 'PUR_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['fiel-a-la-vega-el-wanabi', 'El Wanabí', 'Fiel a la Vega', 'E minor', 92, 2, 'PUR_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['la-secta-allstar-la-locura-automatica', 'La Locura Automática', 'La Secta Allstar', 'D minor', 128, 3, 'PUR_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['la-secta-allstar-bombon-de-azucar', 'Bombón de Azúcar', 'La Secta Allstar', 'G major', 134, 3, 'PUR_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['puya-oasis', 'Oasis', 'Puya', 'A minor', 146, 4, 'PUR_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['puya-montate', 'Montate', 'Puya', 'D minor', 152, 4, 'PUR_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['davila-666-esa-nena-nunca-regreso', 'Esa Nena Nunca Regresó', 'Dávila 666', 'E minor', 158, 4, 'PUR_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['davila-666-tu', 'Tu', 'Dávila 666', 'D major', 142, 4, 'PUR_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['black-guayaba-lejos', 'Lejos', 'Black:Guayaba', 'E minor', 106, 3, 'PUR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['black-guayaba-despacio', 'Despacio', 'Black:Guayaba', 'D minor', 120, 3, 'PUR_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  // Dominican Republic
  ['toque-profundo-mi-pais', 'Mi País', 'Toque Profundo', 'G major', 88, 2, 'PUR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['toque-profundo-noche-sin-luna', 'Noche Sin Luna', 'Toque Profundo', 'A minor', 124, 3, 'PUR_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['aljadaqui-mentirosa', 'Mentirosa', 'Aljadaqui', 'D major', 130, 3, 'PUR_D', 'REP90', 'STD_MIX', 'D A G'],
  ['aljadaqui-si-piensas-volver', 'Si Piensas Volver', 'Aljadaqui', 'A minor', 96, 2, 'PUR_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['cahobazul-gazcue-es-arte', 'Gazcue es Arte', 'Cahobazul', 'G major', 138, 3, 'PUR_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['cahobazul-solo-tu', 'Solo Tú', 'Cahobazul', 'E minor', 162, 4, 'PUR_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['bocatabu-tempestad', 'Tempestad', 'Bocatabú', 'E minor', 116, 3, 'PUR_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['bocatabu-la-ley-de-los-cuerpos', 'La Ley de los Cuerpos', 'Bocatabú', 'D minor', 104, 3, 'PUR_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['solo-fernandez-rompecabezas', 'Rompecabezas', 'Solo Fernández', 'G major', 122, 3, 'PUR_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['solo-fernandez-por-que-eres-asi', '¿Por Qué Eres Así?', 'Solo Fernández', 'A minor', 110, 3, 'PUR_AM', 'REP80', 'STD_MIX', 'Am F C G'],

  // Nepali and Bhutanese rock
  // Nepal
  ['nepathya-resham', 'Resham', 'Nepathya', 'A minor', 146, 4, 'NEP_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['nepathya-taal-ko-pani', 'Taal Ko Pani', 'Nepathya', 'D minor', 152, 4, 'NEP_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['1974-ad-parelima', 'Parelima', '1974 AD', 'E minor', 158, 4, 'NEP_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['1974-ad-sambodhan', 'Sambodhan', '1974 AD', 'D major', 142, 4, 'NEP_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['albatross-nischal', 'Nischal', 'Albatross', 'E minor', 106, 3, 'NEP_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['albatross-farki-farki', 'Farki Farki', 'Albatross', 'D minor', 120, 3, 'NEP_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['the-shadows-nepal-hidne-manche-ladcha', 'Hidne Manche Ladcha', 'The Shadows Nepal', 'G major', 88, 2, 'NEP_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['the-shadows-nepal-prakriti', 'Prakriti', 'The Shadows Nepal', 'A minor', 124, 3, 'NEP_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['cobweb-maryo-ni-maryo', 'Maryo Ni Maryo', 'Cobweb', 'D major', 130, 3, 'NEP_D', 'REP90', 'STD_MIX', 'D A G'],
  ['cobweb-anjaan', 'Anjaan', 'Cobweb', 'A minor', 96, 2, 'NEP_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  // Bhutan
  ['north-h-ngelam', 'Ngelam', 'North H', 'G major', 138, 3, 'NEP_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['north-h-my-darling', 'My Darling', 'North H', 'E minor', 162, 4, 'NEP_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['misty-terrace-nga-gi-ya-mashey', 'Nga Gi Ya Mashey', 'Misty Terrace', 'E minor', 116, 3, 'NEP_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['misty-terrace-la-nye-ngam', 'La Nye Ngam', 'Misty Terrace', 'D minor', 104, 3, 'NEP_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['ostrangers-haema-haema', 'Haema Haema', "O'Strangers", 'G major', 122, 3, 'NEP_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['ostrangers-soung', 'Soung', "O'Strangers", 'A minor', 110, 3, 'NEP_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['the-baby-boomrs-she-said', 'She Said', 'The Baby Boomrs', 'D major', 98, 2, 'NEP_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['the-baby-boomrs-ol-moon', 'Ol! Moon', 'The Baby Boomrs', 'E minor', 92, 2, 'NEP_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['paktsho-boiz-zay-nyam', 'Zay Nyam', 'Paktsho Boiz', 'D minor', 128, 3, 'NEP_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['paktsho-boiz-zhingkham-mijo', 'Zhingkham Mijo', 'Paktsho Boiz', 'G major', 134, 3, 'NEP_G', 'REP90', 'STD_MIX', 'G D Em C'],

  // Algerian and Moroccan rock
  // Algeria
  ['les-abranis-athedjaladde', 'Athedjaladde', 'Les Abranis', 'E minor', 106, 3, 'ALG_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['les-abranis-chenar-le-blues', 'Chenar Le Blues', 'Les Abranis', 'D minor', 120, 3, 'ALG_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['t34-boualem-el-far', 'Boualem El Far', 'T34', 'G major', 88, 2, 'ALG_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['t34-jamais-doukh', 'Jamais Doukh', 'T34', 'A minor', 124, 3, 'ALG_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['raina-rai-zina-diri-latay', 'Zina Diri Latay', 'Raïna Raï', 'D major', 130, 3, 'ALG_D', 'REP90', 'STD_MIX', 'D A G'],
  ['raina-rai-hagda', 'Hagda', 'Raïna Raï', 'A minor', 96, 2, 'ALG_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['imarhan-assossam', 'Assossam', 'Imarhan', 'G major', 138, 3, 'ALG_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['imarhan-adar-newlan', 'Adar Newlan', 'Imarhan', 'E minor', 162, 4, 'ALG_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['barbaros-amalu-n-zik', 'Amalu n Zik', 'Barbaros', 'E minor', 116, 3, 'ALG_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['barbaros-my-blood-for-tamazgha', 'My Blood for Tamazgha', 'Barbaros', 'D minor', 104, 3, 'ALG_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  // Morocco
  ['hoba-hoba-spirit-gnawa-blues', 'Gnawa Blues', 'Hoba Hoba Spirit', 'G major', 122, 3, 'ALG_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['hoba-hoba-spirit-aourioura', 'Aourioura', 'Hoba Hoba Spirit', 'A minor', 110, 3, 'ALG_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['bab-lbluz-ila-mata', 'Ila Mata', "Bab L'Bluz", 'D major', 98, 2, 'ALG_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['bab-lbluz-africa-manayo', 'Africa Manayo', "Bab L'Bluz", 'E minor', 92, 2, 'ALG_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['betweenatna-zouwaka', 'Zouwaka', 'Betweenatna', 'D minor', 128, 3, 'ALG_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['betweenatna-probleme-a-3chiri', 'Problème a 3chiri', 'Betweenatna', 'G major', 134, 3, 'ALG_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['meteor-airlines-misery-misery', 'Misery Misery', 'Meteor Airlines', 'A minor', 146, 4, 'ALG_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['meteor-airlines-tawada', 'Tawada', 'Meteor Airlines', 'D minor', 152, 4, 'ALG_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['z-w-m-ma-tsibch-ki-dir', 'Ma Tsibch Ki Dir', 'Z.W.M.', 'E minor', 158, 4, 'ALG_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['z-w-m-khalti-lbitala', "Khalti l'Bitala", 'Z.W.M.', 'D major', 142, 4, 'ALG_POWER_D', 'REP90', 'STD_POWER', 'D A G'],

  // Nigerian and Ghanaian rock
  // Nigeria
  ['grotto-come-along-with-me', 'Come Along With Me', 'Grotto', 'D major', 130, 3, 'NGA_D', 'REP90', 'STD_MIX', 'D A G'],
  ['grotto-funk-from-mother', 'Funk From Mother', 'Grotto', 'A minor', 96, 2, 'NGA_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['blo-chant-to-mother-earth', 'Chant to Mother Earth', 'BLO', 'G major', 138, 3, 'NGA_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['blo-preacherman', 'Preacherman', 'BLO', 'E minor', 162, 4, 'NGA_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['tirogo-float', 'Float', 'Tirogo', 'E minor', 116, 3, 'NGA_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['tirogo-gypsy-girl', 'Gypsy Girl', 'Tirogo', 'D minor', 104, 3, 'NGA_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-hygrades-in-the-jungle', 'In the Jungle', 'The Hygrades', 'G major', 122, 3, 'NGA_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['the-hygrades-somebodys-gonna-lose-or-win', "Somebody's Gonna Lose or Win", 'The Hygrades', 'A minor', 110, 3, 'NGA_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['monomono-kenimania', 'Kenimania', 'MonoMono', 'D major', 98, 2, 'NGA_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['monomono-give-the-beggar-a-chance', 'Give the Beggar a Chance', 'MonoMono', 'E minor', 92, 2, 'NGA_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  // Ghana
  ['akra-accra-we-dey', 'Accra We Dey', 'Akra', 'D minor', 128, 3, 'NGA_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['akra-shege', 'Shege', 'Akra', 'G major', 134, 3, 'NGA_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['edzayawa-darkness', 'Darkness', 'Edzayawa', 'A minor', 146, 4, 'NGA_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['edzayawa-gondzin', 'Gondzin', 'Edzayawa', 'D minor', 152, 4, 'NGA_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['dark-suburb-i-dey-feel-you-die', 'I Dey Feel You Die', 'Dark Suburb', 'E minor', 158, 4, 'NGA_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['dark-suburb-get-out', 'Get Out', 'Dark Suburb', 'D major', 142, 4, 'NGA_POWER_D', 'REP90', 'STD_POWER', 'D A G'],
  ['the-psychedelic-aliens-were-laughing', "We're Laughing", 'The Psychedelic Aliens', 'E minor', 106, 3, 'NGA_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['the-psychedelic-aliens-extraordinary-woman', 'Extraordinary Woman', 'The Psychedelic Aliens', 'D minor', 120, 3, 'NGA_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['fra-kokonsa', 'Kokonsa', 'FRA!', 'G major', 88, 2, 'NGA_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['fra-you-dey-feel-the-vibe', 'You Dey Feel The Vibe', 'FRA!', 'A minor', 124, 3, 'NGA_AM', 'REP90', 'STD_MIX', 'Am F C G'],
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

export const EXPANSION95_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION95_PATTERNS[pattern];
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

export const EXPANSION95_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
