// Catalog definitions for the 100 songs added in the eighty-fifth library
// expansion (song batch 83). Spread across five lanes: Icelandic rock and
// metal (20 songs, 10 bands); Romanian and Bulgarian rock (20 songs, 10 bands);
// 1970s progressive rock and Canterbury scene (20 songs, 10 bands); Chicano
// rock and Latin punk (20 songs, 10 bands); and Hawaiian and Pacific Islands
// rock (20 songs, 10 bands).
// All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Icelandic rock and metal. Open rock strums, punk drive and heavy power chords.
const ICE_PATTERNS = {
  ICE_EM: EXPANSION83_PATTERNS.JP_EM,
  ICE_AM: EXPANSION83_PATTERNS.JP_AM,
  ICE_G: EXPANSION83_PATTERNS.JP_G,
  ICE_D: EXPANSION83_PATTERNS.NWV_D,
  ICE_DM: EXPANSION83_PATTERNS.JP_ALT2,
  ICE_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  ICE_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  ICE_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  ICE_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Romanian and Bulgarian rock. Classic rock strums and heavy power chords.
const ROB_PATTERNS = {
  ROB_EM: EXPANSION83_PATTERNS.JP_EM,
  ROB_AM: EXPANSION83_PATTERNS.JP_AM,
  ROB_G: EXPANSION83_PATTERNS.JP_G,
  ROB_D: EXPANSION83_PATTERNS.NWV_D,
  ROB_DM: EXPANSION83_PATTERNS.JP_ALT2,
  ROB_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  ROB_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  ROB_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  ROB_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// 1970s progressive rock and Canterbury scene. Open chords, odd-feel runs and clean strums.
const PRG_PATTERNS = {
  PRG_EM: EXPANSION83_PATTERNS.JP_EM,
  PRG_AM: EXPANSION83_PATTERNS.JP_AM,
  PRG_G: EXPANSION83_PATTERNS.JP_G,
  PRG_D: EXPANSION83_PATTERNS.NWV_D,
  PRG_DM: EXPANSION83_PATTERNS.JP_ALT2,
  PRG_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  PRG_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  PRG_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  PRG_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Chicano rock and Latin punk. Bright open chords and fast punk power chords.
const CHC_PATTERNS = {
  CHC_EM: EXPANSION83_PATTERNS.JP_EM,
  CHC_AM: EXPANSION83_PATTERNS.JP_AM,
  CHC_G: EXPANSION83_PATTERNS.JP_G,
  CHC_D: EXPANSION83_PATTERNS.NWV_D,
  CHC_DM: EXPANSION83_PATTERNS.JP_ALT2,
  CHC_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  CHC_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  CHC_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  CHC_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Hawaiian and Pacific Islands rock. Island rock strums and heavy power chords.
const PAC_PATTERNS = {
  PAC_EM: EXPANSION83_PATTERNS.JP_EM,
  PAC_AM: EXPANSION83_PATTERNS.JP_AM,
  PAC_G: EXPANSION83_PATTERNS.JP_G,
  PAC_D: EXPANSION83_PATTERNS.NWV_D,
  PAC_DM: EXPANSION83_PATTERNS.JP_ALT2,
  PAC_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  PAC_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  PAC_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  PAC_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION85_PATTERNS = {
  ...ICE_PATTERNS,
  ...ROB_PATTERNS,
  ...PRG_PATTERNS,
  ...CHC_PATTERNS,
  ...PAC_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Icelandic rock and metal
  ['fyrsti-kossinn-hljomar', 'Fyrsti kossinn', 'Hljómar', 'D major', 132, 3, 'ICE_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['blau-augun-thin-hljomar', 'Bláu augun þín', 'Hljómar', 'G major', 118, 3, 'ICE_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['afgangar-trubrot', 'Afgangar', 'Trúbrot', 'A minor', 126, 4, 'ICE_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['stjornuryk-trubrot', 'Stjörnuryk', 'Trúbrot', 'D minor', 132, 4, 'ICE_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['einsetumadur-einu-sinni-hinn-islenzki-thursaflokkur', 'Einsetumaður einu sinni', 'Hinn íslenzki Þursaflokkur', 'E minor', 140, 4, 'ICE_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['grafskript-hinn-islenzki-thursaflokkur', 'Grafskript', 'Hinn íslenzki Þursaflokkur', 'D minor', 146, 4, 'ICE_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['tilfinning-purrkur-pillnikk', 'Tilfinning', 'Purrkur Pillnikk', 'A minor', 168, 4, 'ICE_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['andlit-purrkur-pillnikk', 'Andlit', 'Purrkur Pillnikk', 'E minor', 176, 4, 'ICE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['birthday-the-sugarcubes', 'Birthday', 'The Sugarcubes', 'D major', 124, 3, 'ICE_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['coldsweat-the-sugarcubes', 'Coldsweat', 'The Sugarcubes', 'A minor', 112, 3, 'ICE_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['jacuzzi-suzy-brain-police', 'Jacuzzi Suzy', 'Brain Police', 'E minor', 142, 4, 'ICE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['rocket-fuel-brain-police', 'Rocket Fuel', 'Brain Police', 'D major', 152, 4, 'ICE_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['cats-eyes-minus', "Cat's Eyes", 'Mínus', 'D minor', 160, 4, 'ICE_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['throwaway-angel-minus', 'Throwaway Angel', 'Mínus', 'A minor', 168, 4, 'ICE_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['kvadning-skalmold', 'Kvaðning', 'Skálmöld', 'E minor', 172, 4, 'ICE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['narfi-skalmold', 'Narfi', 'Skálmöld', 'A minor', 164, 4, 'ICE_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['whispers-the-vintage-caravan', 'Whispers', 'The Vintage Caravan', 'G major', 120, 3, 'ICE_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['crystallized-the-vintage-caravan', 'Crystallized', 'The Vintage Caravan', 'D major', 136, 4, 'ICE_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['svefnsykt-mammut', 'Svefnsýkt', 'Mammút', 'E minor', 128, 3, 'ICE_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['raudilaekur-mammut', 'Rauðilækur', 'Mammút', 'D minor', 118, 3, 'ICE_DM', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Romanian and Bulgarian rock
  ['trenul-fara-nas-iris', 'Trenul fără naș', 'Iris', 'E minor', 140, 4, 'ROB_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['cine-ma-striga-in-noapte-iris', 'Cine mă strigă în noapte', 'Iris', 'D minor', 132, 4, 'ROB_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['doi-pasi-cargo', 'Doi pași', 'Cargo', 'A minor', 146, 4, 'ROB_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['aproape-de-voi-cargo', 'Aproape de voi', 'Cargo', 'E minor', 138, 4, 'ROB_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['un-sfarsit-e-un-inceput-celelalte-cuvinte', 'Un sfârșit e un început', 'Celelalte Cuvinte', 'D major', 144, 4, 'ROB_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['iarba-prin-par-celelalte-cuvinte', 'Iarbă prin păr', 'Celelalte Cuvinte', 'G major', 126, 3, 'ROB_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['chip-coma', 'Chip', 'Coma', 'E minor', 156, 4, 'ROB_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['hectic-coma', 'Hectic', 'Coma', 'D minor', 164, 4, 'ROB_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dincolo-de-moarte-bucovina', 'Dincolo de moarte', 'Bucovina', 'A minor', 152, 4, 'ROB_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['asteapta-ma-bucovina', 'Așteaptă-mă', 'Bucovina', 'D minor', 134, 4, 'ROB_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['kletva-shturcite', 'Kletva', 'Shturcite', 'E minor', 130, 3, 'ROB_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['konnikat-shturcite', 'Konnikat', 'Shturcite', 'D major', 138, 3, 'ROB_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['chernata-ovtsa-ahat', 'Chernata ovtsa', 'Ahat', 'A minor', 148, 4, 'ROB_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['pohodat-ahat', 'Pohodat', 'Ahat', 'E minor', 154, 4, 'ROB_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['tsvete-ot-lunata-b-t-r', 'Tsvete ot lunata', 'B.T.R.', 'D minor', 132, 4, 'ROB_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['zabravena-nezhnost-b-t-r', 'Zabravena nezhnost', 'B.T.R.', 'G major', 120, 3, 'ROB_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['nashiyat-grad-tangra', 'Nashiyat grad', 'Tangra', 'A minor', 128, 3, 'ROB_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['bogatstvo-tangra', 'Bogatstvo', 'Tangra', 'E minor', 134, 4, 'ROB_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['shte-doydesh-li-s-men-ostava', 'Shte doydesh li s men', 'Ostava', 'D major', 140, 4, 'ROB_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['shokolad-ostava', 'Shokolad', 'Ostava', 'A minor', 146, 4, 'ROB_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],

  // 1970s progressive rock and Canterbury scene
  ['moon-in-june-soft-machine', 'Moon in June', 'Soft Machine', 'D minor', 120, 4, 'PRG_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['out-bloody-rageous-soft-machine', 'Out-Bloody-Rageous', 'Soft Machine', 'E minor', 128, 4, 'PRG_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['nine-feet-underground-caravan', 'Nine Feet Underground', 'Caravan', 'A minor', 112, 3, 'PRG_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['golf-girl-caravan', 'Golf Girl', 'Caravan', 'G major', 104, 3, 'PRG_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['a-visit-to-newport-hospital-egg', 'A Visit to Newport Hospital', 'Egg', 'D major', 118, 4, 'PRG_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['long-piece-no-3-egg', 'Long Piece No. 3', 'Egg', 'E minor', 124, 4, 'PRG_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['o-caroline-matching-mole', 'O Caroline', 'Matching Mole', 'G major', 96, 3, 'PRG_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['signed-curtain-matching-mole', 'Signed Curtain', 'Matching Mole', 'D minor', 108, 3, 'PRG_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['shaving-is-boring-hatfield-and-the-north', 'Shaving Is Boring', 'Hatfield and the North', 'A minor', 132, 4, 'PRG_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['licks-for-the-ladies-hatfield-and-the-north', 'Licks for the Ladies', 'Hatfield and the North', 'D major', 138, 4, 'PRG_POWER_D', 'REP80', 'STD_POWER', 'D A G'],
  ['the-collapso-national-health', 'The Collapso', 'National Health', 'E minor', 142, 4, 'PRG_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['squarer-for-maud-national-health', 'Squarer for Maud', 'National Health', 'D minor', 136, 4, 'PRG_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['nirvana-for-mice-henry-cow', 'Nirvana for Mice', 'Henry Cow', 'A minor', 148, 4, 'PRG_POWER_AM', 'REP80', 'STD_POWER', 'Am F C G'],
  ['ruins-henry-cow', 'Ruins', 'Henry Cow', 'E minor', 154, 4, 'PRG_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['a-plague-of-lighthouse-keepers-van-der-graaf-generator', 'A Plague of Lighthouse Keepers', 'Van der Graaf Generator', 'D minor', 92, 3, 'PRG_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['man-erg-van-der-graaf-generator', 'Man-Erg', 'Van der Graaf Generator', 'A minor', 100, 3, 'PRG_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['proclamation-gentle-giant', 'Proclamation', 'Gentle Giant', 'E minor', 134, 4, 'PRG_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['the-advent-of-panurge-gentle-giant', 'The Advent of Panurge', 'Gentle Giant', 'G major', 126, 4, 'PRG_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['the-light-from-deep-darkness-eloy', 'The Light From Deep Darkness', 'Eloy', 'A minor', 110, 4, 'PRG_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['castle-in-the-air-eloy', 'Castle in the Air', 'Eloy', 'D major', 104, 3, 'PRG_D', 'REP80', 'STD_OPEN', 'D A G'],

  // Chicano rock and Latin punk
  ['whittier-blvd-thee-midniters', 'Whittier Blvd.', 'Thee Midniters', 'G major', 136, 3, 'CHC_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['the-ballad-of-cesar-chavez-thee-midniters', 'The Ballad of César Chávez', 'Thee Midniters', 'D major', 118, 3, 'CHC_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['suavecito-malo', 'Suavecito', 'Malo', 'A minor', 104, 3, 'CHC_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['nena-malo', 'Nena', 'Malo', 'G major', 112, 3, 'CHC_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['black-lipstick-chicano-batman', 'Black Lipstick', 'Chicano Batman', 'D minor', 116, 3, 'CHC_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['cycles-of-existential-rhyme-chicano-batman', 'Cycles of Existential Rhyme', 'Chicano Batman', 'E minor', 124, 4, 'CHC_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['a-gain-a-loss-the-plugz', 'A Gain – A Loss', 'The Plugz', 'A minor', 168, 4, 'CHC_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['electrify-me-the-plugz', 'Electrify Me', 'The Plugz', 'E minor', 176, 4, 'CHC_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['survive-the-bags', 'Survive', 'The Bags', 'D minor', 182, 4, 'CHC_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['babylonian-gorgon-the-bags', 'Babylonian Gorgon', 'The Bags', 'A minor', 188, 4, 'CHC_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['the-cry-the-brat', 'The Cry', 'The Brat', 'E minor', 174, 4, 'CHC_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['swift-moves-the-brat', 'Swift Moves', 'The Brat', 'D major', 180, 4, 'CHC_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['el-lay-los-illegals', 'El Lay', 'Los Illegals', 'A minor', 160, 4, 'CHC_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['we-dont-need-a-tan-los-illegals', "We Don't Need a Tan", 'Los Illegals', 'E minor', 166, 4, 'CHC_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['demolicion-los-saicos', 'Demolición', 'Los Saicos', 'D major', 156, 4, 'CHC_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['el-entierro-de-los-gatos-los-saicos', 'El entierro de los gatos', 'Los Saicos', 'A minor', 164, 4, 'CHC_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['pobre-de-ti-tijuana-no', 'Pobre de Ti', 'Tijuana No!', 'E minor', 152, 4, 'CHC_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['transgresores-de-la-ley-tijuana-no', 'Transgresores de la Ley', 'Tijuana No!', 'D minor', 158, 4, 'CHC_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['represion-los-violadores', 'Represión', 'Los Violadores', 'A minor', 170, 4, 'CHC_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['uno-dos-ultraviolento-los-violadores', 'Uno, Dos, Ultraviolento', 'Los Violadores', 'E minor', 178, 4, 'CHC_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],

  // Hawaiian and Pacific Islands rock
  ['give-it-up-pepper', 'Give It Up', 'Pepper', 'G major', 108, 3, 'PAC_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['stone-love-pepper', 'Stone Love', 'Pepper', 'A minor', 102, 3, 'PAC_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['way-she-goes-kings-of-spade', 'Way She Goes', 'Kings of Spade', 'D major', 132, 4, 'PAC_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['boys-in-the-band-kings-of-spade', 'Boys in the Band', 'Kings of Spade', 'E minor', 138, 4, 'PAC_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['in-between-times-go-jimmy-go', 'In Between Times', 'Go Jimmy Go', 'A minor', 146, 3, 'PAC_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['bang-the-skillet-go-jimmy-go', 'Bang the Skillet', 'Go Jimmy Go', 'D major', 152, 4, 'PAC_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['thanks-for-the-eggs-pimpbot', 'Thanks for the Eggs', 'Pimpbot', 'E minor', 164, 4, 'PAC_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['meet-you-at-the-bar-pimpbot', 'Meet You at the Bar', 'Pimpbot', 'A minor', 170, 4, 'PAC_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['shut-it-down-rotten-blossom', 'Shut It Down', 'Rotten Blossom', 'D minor', 176, 4, 'PAC_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['hypocrite-rotten-blossom', 'Hypocrite', 'Rotten Blossom', 'E minor', 182, 4, 'PAC_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['black-sand-kalapana', 'Black Sand', 'Kalapana', 'G major', 96, 2, 'PAC_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['many-classic-moments-kalapana', 'Many Classic Moments', 'Kalapana', 'D major', 100, 2, 'PAC_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['sweet-talking-inside-out', 'Sweet Talking', 'Inside Out', 'D major', 118, 3, 'PAC_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['pocket-romance-inside-out', 'Pocket Romance', 'Inside Out', 'A minor', 124, 3, 'PAC_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['tapea-te-paari-tikahiri', 'Tapea Te Paari', 'Tikahiri', 'E minor', 136, 4, 'PAC_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['merahi-kerekere-tikahiri', 'Merahi Kerekere', 'Tikahiri', 'D minor', 130, 4, 'PAC_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['le-manu-shepherds-reign', 'Le Manu', 'Shepherds Reign', 'D minor', 172, 4, 'PAC_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['aiga-shepherds-reign', 'Aiga', 'Shepherds Reign', 'E minor', 166, 4, 'PAC_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['stay-the-same-local-deluxe', 'Stay the Same', 'Local Deluxe', 'G major', 128, 3, 'PAC_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['speak-up-local-deluxe', 'Speak Up', 'Local Deluxe', 'A minor', 134, 4, 'PAC_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],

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

export const EXPANSION85_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION85_PATTERNS[pattern];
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

export const EXPANSION85_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
