// Catalog definitions for the 100 songs added in the eighty-ninth library
// expansion (song batch 87). Spread across five lanes: Catalan rock
// (20 songs, 10 bands); Pinoy rock (20 songs, 10 bands); Southern rock
// (20 songs, 10 bands); psychobilly and rockabilly (20 songs, 10 bands);
// and desert rock and stoner rock (20 songs, 10 bands).
// All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Catalan rock. Bright open chords, punchy riffs and sing-along rock songs.
const CAT_PATTERNS = {
  CAT_EM: EXPANSION83_PATTERNS.JP_EM,
  CAT_AM: EXPANSION83_PATTERNS.JP_AM,
  CAT_G: EXPANSION83_PATTERNS.JP_G,
  CAT_D: EXPANSION83_PATTERNS.NWV_D,
  CAT_DM: EXPANSION83_PATTERNS.JP_ALT2,
  CAT_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  CAT_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  CAT_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  CAT_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Pinoy rock (Filipino rock). Big riffs, open ballads and full power chords.
const PIN_PATTERNS = {
  PIN_EM: EXPANSION83_PATTERNS.JP_EM,
  PIN_AM: EXPANSION83_PATTERNS.JP_AM,
  PIN_G: EXPANSION83_PATTERNS.JP_G,
  PIN_D: EXPANSION83_PATTERNS.NWV_D,
  PIN_DM: EXPANSION83_PATTERNS.JP_ALT2,
  PIN_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  PIN_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  PIN_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  PIN_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Southern rock. Warm open chords, boogie grooves and twin-guitar swagger.
const SOU_PATTERNS = {
  SOU_EM: EXPANSION83_PATTERNS.JP_EM,
  SOU_AM: EXPANSION83_PATTERNS.JP_AM,
  SOU_G: EXPANSION83_PATTERNS.JP_G,
  SOU_D: EXPANSION83_PATTERNS.NWV_D,
  SOU_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SOU_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SOU_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  SOU_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SOU_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Psychobilly and rockabilly. Fast slapback rhythms, open chords and driving power chords.
const PSY_PATTERNS = {
  PSY_EM: EXPANSION83_PATTERNS.JP_EM,
  PSY_AM: EXPANSION83_PATTERNS.JP_AM,
  PSY_G: EXPANSION83_PATTERNS.JP_G,
  PSY_D: EXPANSION83_PATTERNS.NWV_D,
  PSY_DM: EXPANSION83_PATTERNS.JP_ALT2,
  PSY_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  PSY_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  PSY_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  PSY_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Desert rock and stoner rock. Heavy power chords, slow grooves and wide open riffs.
const DES_PATTERNS = {
  DES_EM: EXPANSION83_PATTERNS.JP_EM,
  DES_AM: EXPANSION83_PATTERNS.JP_AM,
  DES_G: EXPANSION83_PATTERNS.JP_G,
  DES_D: EXPANSION83_PATTERNS.NWV_D,
  DES_DM: EXPANSION83_PATTERNS.JP_ALT2,
  DES_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  DES_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  DES_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  DES_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION89_PATTERNS = {
  ...CAT_PATTERNS,
  ...PIN_PATTERNS,
  ...SOU_PATTERNS,
  ...PSY_PATTERNS,
  ...DES_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Catalan rock
  ['bona-nit-els-pets', 'Bona nit', 'Els Pets', 'G major', 124, 2, 'CAT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['vine-a-la-festa-els-pets', 'Vine a la festa', 'Els Pets', 'D major', 138, 3, 'CAT_D', 'REP88', 'STD_MIX', 'D A G'],
  ['el-boig-de-la-ciutat-sopa-de-cabra', 'El boig de la ciutat', 'Sopa de Cabra', 'E minor', 136, 3, 'CAT_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['camins-sopa-de-cabra', 'Camins', 'Sopa de Cabra', 'G major', 108, 2, 'CAT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['boig-per-tu-sau', 'Boig per tu', 'Sau', 'A minor', 112, 2, 'CAT_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['el-tren-del-temps-sau', 'El tren del temps', 'Sau', 'E minor', 142, 4, 'CAT_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['la-meva-terra-es-el-mar-laxnbusto', 'La meva terra és el mar', "Lax'n'Busto", 'D major', 148, 4, 'CAT_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['miami-beach-laxnbusto', 'Miami Beach', "Lax'n'Busto", 'A minor', 152, 4, 'CAT_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['el-vol-de-lhome-ocell-sangtrait', "El vol de l'home ocell", 'Sangtraït', 'E minor', 132, 3, 'CAT_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['la-nit-dels-vampirs-sangtrait', 'La nit dels vampirs', 'Sangtraït', 'D minor', 146, 4, 'CAT_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dansa-de-la-mort-companyia-electrica-dharma', 'Dansa de la mort', 'Companyia Elèctrica Dharma', 'E minor', 128, 3, 'CAT_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['la-preso-del-rei-de-franca-companyia-electrica-dharma', 'La presó del rei de França', 'Companyia Elèctrica Dharma', 'G major', 118, 2, 'CAT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['corren-gossos', 'Corren', 'Gossos', 'D major', 144, 4, 'CAT_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['a-fora-de-mi-gossos', 'A fora de mi', 'Gossos', 'G major', 126, 2, 'CAT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['calgary-antonia-font', 'Calgary', 'Antònia Font', 'G major', 104, 2, 'CAT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['sesta-be-antonia-font', "S'està bé", 'Antònia Font', 'D major', 116, 2, 'CAT_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['la-flama-obrint-pas', 'La flama', 'Obrint Pas', 'E minor', 156, 4, 'CAT_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['del-sud-obrint-pas', 'Del sud', 'Obrint Pas', 'A minor', 148, 4, 'CAT_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['jenifer-els-catarres', 'Jenifer', 'Els Catarres', 'G major', 132, 3, 'CAT_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['tintoreries-els-catarres', 'Tintoreries', 'Els Catarres', 'D major', 138, 3, 'CAT_D', 'REP88', 'STD_MIX', 'D A G'],

  // Pinoy rock (Filipino rock)
  ['harana-parokya-ni-edgar', 'Harana', 'Parokya ni Edgar', 'G major', 108, 2, 'PIN_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['bagsakan-parokya-ni-edgar', 'Bagsakan', 'Parokya ni Edgar', 'A minor', 138, 3, 'PIN_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['noypi-bamboo', 'Noypi', 'Bamboo', 'E minor', 152, 4, 'PIN_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['much-has-been-said-bamboo', 'Much Has Been Said', 'Bamboo', 'G major', 104, 2, 'PIN_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['halaga-wolfgang', 'Halaga', 'Wolfgang', 'A minor', 128, 3, 'PIN_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['mata-ng-diyos-wolfgang', 'Mata ng Diyos', 'Wolfgang', 'D minor', 156, 4, 'PIN_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['narda-kamikazee', 'Narda', 'Kamikazee', 'D major', 162, 4, 'PIN_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['huling-sayaw-kamikazee', 'Huling Sayaw', 'Kamikazee', 'E minor', 132, 3, 'PIN_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['sugod-sandwich', 'Sugod', 'Sandwich', 'D major', 158, 4, 'PIN_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['salawikain-sandwich', 'Salawikain', 'Sandwich', 'E minor', 146, 3, 'PIN_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['tulog-na-sugarfree', 'Tulog Na', 'Sugarfree', 'G major', 100, 2, 'PIN_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['hari-ng-sablay-sugarfree', 'Hari ng Sablay', 'Sugarfree', 'D major', 136, 3, 'PIN_D', 'REP88', 'STD_MIX', 'D A G'],
  ['tadhana-up-dharma-down', 'Tadhana', 'Up Dharma Down', 'A minor', 118, 2, 'PIN_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['indak-up-dharma-down', 'Indak', 'Up Dharma Down', 'E minor', 124, 3, 'PIN_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['bitiw-sponge-cola', 'Bitiw', 'Sponge Cola', 'D major', 148, 3, 'PIN_D', 'REP88', 'STD_MIX', 'D A G'],
  ['tambay-sponge-cola', 'Tambay', 'Sponge Cola', 'G major', 134, 3, 'PIN_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['carino-brutal-slapshock', 'Cariño Brutal', 'Slapshock', 'D minor', 168, 4, 'PIN_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['atay-slapshock', 'Atay', 'Slapshock', 'E minor', 172, 4, 'PIN_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['bakit-part-2-mayonnaise', 'Bakit Part 2', 'Mayonnaise', 'G major', 120, 3, 'PIN_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['jopay-mayonnaise', 'Jopay', 'Mayonnaise', 'D major', 138, 3, 'PIN_D', 'REP88', 'STD_MIX', 'D A G'],

  // Southern rock
  ['keep-on-smilin-wet-willie', "Keep On Smilin'", 'Wet Willie', 'G major', 112, 2, 'SOU_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['country-side-of-life-wet-willie', 'Country Side of Life', 'Wet Willie', 'D major', 128, 3, 'SOU_D', 'REP80', 'STD_MIX', 'D A G'],
  ['pickin-the-blues-grinderswitch', "Pickin' the Blues", 'Grinderswitch', 'E minor', 138, 3, 'SOU_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['kiss-the-blues-goodbye-grinderswitch', 'Kiss the Blues Goodbye', 'Grinderswitch', 'A minor', 122, 3, 'SOU_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['thats-your-secret-sea-level', "That's Your Secret", 'Sea Level', 'D major', 116, 3, 'SOU_D', 'REP80', 'STD_MIX', 'D A G'],
  ['living-in-a-dream-sea-level', 'Living in a Dream', 'Sea Level', 'G major', 108, 2, 'SOU_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['take-it-off-the-top-dixie-dregs', 'Take It Off the Top', 'Dixie Dregs', 'E minor', 152, 4, 'SOU_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['the-bash-dixie-dregs', 'The Bash', 'Dixie Dregs', 'D major', 146, 4, 'SOU_D', 'REP88', 'STD_MIX', 'D A G'],
  ['so-into-you-atlanta-rhythm-section', 'So Into You', 'Atlanta Rhythm Section', 'A minor', 106, 2, 'SOU_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['imaginary-lover-atlanta-rhythm-section', 'Imaginary Lover', 'Atlanta Rhythm Section', 'D minor', 118, 3, 'SOU_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['camel-walk-southern-culture-on-the-skids', 'Camel Walk', 'Southern Culture on the Skids', 'E minor', 142, 3, 'SOU_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['voodoo-cadillac-southern-culture-on-the-skids', 'Voodoo Cadillac', 'Southern Culture on the Skids', 'E minor', 148, 4, 'SOU_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['absolutely-sweet-marie-jason-and-the-scorchers', 'Absolutely Sweet Marie', 'Jason & the Scorchers', 'D major', 154, 4, 'SOU_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['broken-whiskey-glass-jason-and-the-scorchers', 'Broken Whiskey Glass', 'Jason & the Scorchers', 'G major', 126, 3, 'SOU_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['jackie-blue-the-ozark-mountain-daredevils', 'Jackie Blue', 'The Ozark Mountain Daredevils', 'A minor', 104, 2, 'SOU_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['if-you-wanna-get-to-heaven-the-ozark-mountain-daredevils', 'If You Wanna Get to Heaven', 'The Ozark Mountain Daredevils', 'G major', 132, 3, 'SOU_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['troubled-wine-pride-and-glory', 'Troubled Wine', 'Pride & Glory', 'E minor', 138, 4, 'SOU_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['horse-called-war-pride-and-glory', 'Horse Called War', 'Pride & Glory', 'D minor', 156, 4, 'SOU_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['axe-the-steel-woods', 'Axe', 'The Steel Woods', 'D minor', 124, 3, 'SOU_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['straw-in-the-wind-the-steel-woods', 'Straw in the Wind', 'The Steel Woods', 'G major', 110, 2, 'SOU_G', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Psychobilly and rockabilly
  ['psychobilly-jekyll-and-mr-hyde-the-quakes', 'Psychobilly Jekyll and Mr. Hyde', 'The Quakes', 'E minor', 176, 4, 'PSY_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['youre-dead-the-quakes', "You're Dead", 'The Quakes', 'A minor', 168, 4, 'PSY_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['brainstorm-mad-sin', 'Brainstorm', 'Mad Sin', 'D major', 184, 4, 'PSY_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['dead-moon-mad-sin', 'Dead Moon', 'Mad Sin', 'E minor', 172, 4, 'PSY_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['im-your-nightmare-the-brains', "I'm Your Nightmare", 'The Brains', 'D minor', 180, 4, 'PSY_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['four-beasts-ride-the-brains', 'Four Beasts Ride', 'The Brains', 'A minor', 170, 4, 'PSY_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['everyday-is-halloween-rezurex', 'Everyday Is Halloween', 'Rezurex', 'E minor', 164, 4, 'PSY_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['dia-de-los-muertos-rezurex', 'Dia de los Muertos', 'Rezurex', 'D minor', 176, 4, 'PSY_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['voices-of-the-dead-calabrese', 'Voices of the Dead', 'Calabrese', 'E minor', 168, 4, 'PSY_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['he-who-flees-the-light-calabrese', 'He Who Flees the Light', 'Calabrese', 'A minor', 160, 4, 'PSY_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['my-love-for-evermore-the-hillbilly-moon-explosion', 'My Love for Evermore', 'The Hillbilly Moon Explosion', 'A minor', 132, 3, 'PSY_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['jackson-the-hillbilly-moon-explosion', 'Jackson', 'The Hillbilly Moon Explosion', 'G major', 148, 3, 'PSY_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['tear-it-up-johnny-burnette', 'Tear It Up', 'Johnny Burnette', 'D major', 178, 4, 'PSY_D', 'REP88', 'STD_MIX', 'D A G'],
  ['sweet-love-on-my-mind-johnny-burnette', 'Sweet Love on My Mind', 'Johnny Burnette', 'G major', 168, 3, 'PSY_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['fujiyama-mama-wanda-jackson', 'Fujiyama Mama', 'Wanda Jackson', 'D major', 156, 3, 'PSY_D', 'REP88', 'STD_MIX', 'D A G'],
  ['mean-mean-man-wanda-jackson', 'Mean Mean Man', 'Wanda Jackson', 'E minor', 164, 3, 'PSY_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['la-do-dada-dale-hawkins', 'La-Do-Dada', 'Dale Hawkins', 'G major', 152, 3, 'PSY_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['tornado-dale-hawkins', 'Tornado', 'Dale Hawkins', 'E minor', 160, 3, 'PSY_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['feelin-kinda-lucky-big-sandy-and-his-fly-rite-boys', "Feelin' Kinda Lucky", 'Big Sandy & His Fly-Rite Boys', 'D major', 146, 3, 'PSY_D', 'REP88', 'STD_MIX', 'D A G'],
  ['jumping-from-6-to-6-big-sandy-and-his-fly-rite-boys', 'Jumping from 6 to 6', 'Big Sandy & His Fly-Rite Boys', 'G major', 158, 3, 'PSY_G', 'REP88', 'STD_MIX', 'G D Em C'],

  // Desert rock and stoner rock
  ['black-woman-unida', 'Black Woman', 'Unida', 'E minor', 124, 4, 'DES_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['if-only-two-unida', 'If Only Two', 'Unida', 'D minor', 116, 3, 'DES_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-bottle-hermano', 'The Bottle', 'Hermano', 'E minor', 108, 3, 'DES_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['senor-morenos-plan-hermano', "Senor Moreno's Plan", 'Hermano', 'A minor', 120, 4, 'DES_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['pilot-the-dune-slo-burn', 'Pilot the Dune', 'Slo Burn', 'D minor', 132, 4, 'DES_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['july-slo-burn', 'July', 'Slo Burn', 'E minor', 140, 4, 'DES_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['rock-formations-yawning-man', 'Rock Formations', 'Yawning Man', 'D minor', 96, 2, 'DES_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['perpetual-oyster-yawning-man', 'Perpetual Oyster', 'Yawning Man', 'E minor', 104, 2, 'DES_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['pleasure-bent-fatso-jetson', 'Pleasure Bent', 'Fatso Jetson', 'E minor', 148, 4, 'DES_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['wire-wheels-and-robots-fatso-jetson', 'Wire Wheels and Robots', 'Fatso Jetson', 'A minor', 136, 4, 'DES_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['electric-machine-acid-king', 'Electric Machine', 'Acid King', 'D minor', 92, 3, 'DES_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['drive-fast-take-chances-acid-king', 'Drive Fast, Take Chances', 'Acid King', 'E minor', 100, 3, 'DES_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['to-the-center-nebula', 'To the Center', 'Nebula', 'D major', 144, 4, 'DES_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['do-it-now-nebula', 'Do It Now', 'Nebula', 'A minor', 152, 4, 'DES_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['big-sky-theory-dozer', 'Big Sky Theory', 'Dozer', 'E minor', 128, 4, 'DES_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['rising-dozer', 'Rising', 'Dozer', 'D major', 138, 4, 'DES_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['trails-and-passes-greenleaf', 'Trails & Passes', 'Greenleaf', 'A minor', 132, 3, 'DES_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['highway-officer-greenleaf', 'Highway Officer', 'Greenleaf', 'D major', 146, 4, 'DES_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['hearts-aflame-valley-of-the-sun', 'Hearts Aflame', 'Valley of the Sun', 'E minor', 134, 4, 'DES_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['riding-the-dunes-valley-of-the-sun', 'Riding the Dunes', 'Valley of the Sun', 'D major', 142, 4, 'DES_POWER_D', 'REP88', 'STD_POWER', 'D A G'],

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

export const EXPANSION89_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION89_PATTERNS[pattern];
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

export const EXPANSION89_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
