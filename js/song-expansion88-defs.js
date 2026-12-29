// Catalog definitions for the 100 songs added in the eighty-eighth library
// expansion (song batch 86). Spread across five lanes: Nu metal and rap rock
// (20 songs, 10 bands); folk metal and pagan metal (20 songs, 10 bands);
// neo-psychedelia (20 songs, 10 bands); Peruvian rock and cumbia rock (20 songs,
// 10 bands); and Malaysian and Singaporean rock (20 songs, 10 bands).
// All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Nu metal and rap rock. Bouncy power chords, sharp riffs and rap-rock grooves.
const NUE_PATTERNS = {
  NUE_EM: EXPANSION83_PATTERNS.JP_EM,
  NUE_AM: EXPANSION83_PATTERNS.JP_AM,
  NUE_G: EXPANSION83_PATTERNS.JP_G,
  NUE_D: EXPANSION83_PATTERNS.NWV_D,
  NUE_DM: EXPANSION83_PATTERNS.JP_ALT2,
  NUE_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  NUE_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  NUE_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  NUE_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Folk metal and pagan metal. Driving riffs, open rings and big sing-along power chords.
const FLK_PATTERNS = {
  FLK_EM: EXPANSION83_PATTERNS.JP_EM,
  FLK_AM: EXPANSION83_PATTERNS.JP_AM,
  FLK_G: EXPANSION83_PATTERNS.JP_G,
  FLK_D: EXPANSION83_PATTERNS.NWV_D,
  FLK_DM: EXPANSION83_PATTERNS.JP_ALT2,
  FLK_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  FLK_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  FLK_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  FLK_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Neo-psychedelia. Loose open chords, warm rings and mid-tempo grooves.
const NEO_PATTERNS = {
  NEO_EM: EXPANSION83_PATTERNS.JP_EM,
  NEO_AM: EXPANSION83_PATTERNS.JP_AM,
  NEO_G: EXPANSION83_PATTERNS.JP_G,
  NEO_D: EXPANSION83_PATTERNS.NWV_D,
  NEO_DM: EXPANSION83_PATTERNS.JP_ALT2,
  NEO_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  NEO_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  NEO_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  NEO_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Peruvian rock and cumbia rock. Bright guitar lines, dance grooves and punchy chords.
const PER_PATTERNS = {
  PER_EM: EXPANSION83_PATTERNS.JP_EM,
  PER_AM: EXPANSION83_PATTERNS.JP_AM,
  PER_G: EXPANSION83_PATTERNS.JP_G,
  PER_D: EXPANSION83_PATTERNS.NWV_D,
  PER_DM: EXPANSION83_PATTERNS.JP_ALT2,
  PER_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  PER_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  PER_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  PER_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Malaysian and Singaporean rock. Big ballads, sharp riffs and full power chords.
const MYR_PATTERNS = {
  MYR_EM: EXPANSION83_PATTERNS.JP_EM,
  MYR_AM: EXPANSION83_PATTERNS.JP_AM,
  MYR_G: EXPANSION83_PATTERNS.JP_G,
  MYR_D: EXPANSION83_PATTERNS.NWV_D,
  MYR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  MYR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  MYR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  MYR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  MYR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION88_PATTERNS = {
  ...NUE_PATTERNS,
  ...FLK_PATTERNS,
  ...NEO_PATTERNS,
  ...PER_PATTERNS,
  ...MYR_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Nu metal and rap rock
  ['loose-primer-55', 'Loose', 'Primer 55', 'D major', 150, 4, 'NUE_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['supa-freak-love-primer-55', 'Supa Freak Love', 'Primer 55', 'A minor', 140, 4, 'NUE_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['down-here-reveille', 'Down Here', 'Reveille', 'E minor', 148, 4, 'NUE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['what-you-got-reveille', 'What You Got', 'Reveille', 'D major', 152, 4, 'NUE_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['my-balls-snot', 'My Balls', 'Snot', 'A minor', 160, 4, 'NUE_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['stoopid-snot', 'Stoopid', 'Snot', 'D major', 156, 4, 'NUE_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['self-medicate-40-below-summer', 'Self Medicate', '40 Below Summer', 'E minor', 142, 4, 'NUE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['little-girl-40-below-summer', 'Little Girl', '40 Below Summer', 'D minor', 136, 3, 'NUE_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['shhh-hope-diggy-the-apex-theory', 'Shhh... (Hope Diggy)', 'The Apex Theory', 'A minor', 150, 4, 'NUE_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['apossibly-the-apex-theory', 'Apossibly', 'The Apex Theory', 'A minor', 132, 3, 'NUE_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['save-myself-switched', 'Save Myself', 'Switched', 'E minor', 146, 4, 'NUE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['inside-switched', 'Inside', 'Switched', 'D minor', 140, 4, 'NUE_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['fade-away-diecast', 'Fade Away', 'Diecast', 'D minor', 155, 4, 'NUE_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['seasons-diecast', 'Seasons', 'Diecast', 'A minor', 150, 4, 'NUE_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['scapegoat-skinlab', 'Scapegoat', 'Skinlab', 'E minor', 144, 4, 'NUE_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['slave-the-way-skinlab', 'Slave the Way', 'Skinlab', 'D major', 138, 4, 'NUE_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['beat-the-world-pressure-4-5', 'Beat the World', 'Pressure 4-5', 'D major', 150, 4, 'NUE_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['melt-me-down-pressure-4-5', 'Melt Me Down', 'Pressure 4-5', 'E minor', 128, 3, 'NUE_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['medicated-downthesun', 'Medicated', 'Downthesun', 'D minor', 136, 4, 'NUE_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['oversoul-downthesun', 'Oversoul', 'Downthesun', 'E minor', 142, 3, 'NUE_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],

  // Folk metal and pagan metal
  ['the-middle-kingdom-cruachan', 'The Middle Kingdom', 'Cruachan', 'E minor', 140, 3, 'FLK_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['michael-collins-cruachan', 'Michael Collins', 'Cruachan', 'E minor', 132, 3, 'FLK_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['born-to-the-fight-waylander', 'Born to the Fight', 'Waylander', 'D major', 148, 4, 'FLK_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['echoes-of-the-sidhe-waylander', 'Echoes of the Sidhe', 'Waylander', 'D minor', 120, 3, 'FLK_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-cloisters-mael-mordha', 'The Cloisters', 'Mael Mórdha', 'A minor', 116, 3, 'FLK_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['paupers-affair-mael-mordha', "Pauper's Affair", 'Mael Mórdha', 'E minor', 132, 4, 'FLK_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['trollslottet-otyg', 'Trollslottet', 'Otyg', 'G major', 138, 2, 'FLK_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['huldran-otyg', 'Huldran', 'Otyg', 'E minor', 126, 3, 'FLK_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['the-widdershins-jig-skyclad', 'The Widdershins Jig', 'Skyclad', 'D major', 156, 4, 'FLK_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['the-one-piece-puzzle-skyclad', 'The One Piece Puzzle', 'Skyclad', 'E minor', 144, 3, 'FLK_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['heathenpride-falkenbach', 'Heathenpride', 'Falkenbach', 'E minor', 128, 3, 'FLK_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['heralder-falkenbach', 'Heralder', 'Falkenbach', 'G major', 112, 2, 'FLK_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['vredens-tid-manegarm', 'Vredens Tid', 'Månegarm', 'D minor', 152, 4, 'FLK_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dodsfard-manegarm', 'Dödsfärd', 'Månegarm', 'A minor', 146, 4, 'FLK_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['valdr-galga-thyrfing', 'Valdr Galga', 'Thyrfing', 'D major', 150, 4, 'FLK_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['from-wilderness-came-death-thyrfing', 'From Wilderness Came Death', 'Thyrfing', 'E minor', 142, 4, 'FLK_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['odin-owns-ye-all-einherjer', 'Odin Owns Ye All', 'Einherjer', 'A minor', 136, 4, 'FLK_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['dragons-of-the-north-einherjer', 'Dragons of the North', 'Einherjer', 'D minor', 140, 4, 'FLK_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['a-pagan-storm-wolfchant', 'A Pagan Storm', 'Wolfchant', 'E minor', 148, 4, 'FLK_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['winterhymn-wolfchant', 'Winterhymn', 'Wolfchant', 'G major', 118, 2, 'FLK_G', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Neo-psychedelia
  ['anemone-the-brian-jonestown-massacre', 'Anemone', 'The Brian Jonestown Massacre', 'G major', 92, 2, 'NEO_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['swallowtail-the-brian-jonestown-massacre', 'Swallowtail', 'The Brian Jonestown Massacre', 'E minor', 108, 2, 'NEO_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['young-men-dead-the-black-angels', 'Young Men Dead', 'The Black Angels', 'D minor', 124, 3, 'NEO_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['black-grease-the-black-angels', 'Black Grease', 'The Black Angels', 'E minor', 132, 3, 'NEO_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['shake-the-dope-out-the-warlocks', 'Shake the Dope Out', 'The Warlocks', 'E minor', 136, 3, 'NEO_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['hurricane-heart-attack-the-warlocks', 'Hurricane Heart Attack', 'The Warlocks', 'D minor', 126, 3, 'NEO_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['wraith-pinned-to-the-mist-and-other-games-of-montreal', 'Wraith Pinned to the Mist and Other Games', 'Of Montreal', 'G major', 122, 2, 'NEO_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['oslo-in-the-summertime-of-montreal', 'Oslo in the Summertime', 'Of Montreal', 'D major', 110, 2, 'NEO_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['goddess-on-a-hiway-mercury-rev', 'Goddess on a Hiway', 'Mercury Rev', 'G major', 106, 2, 'NEO_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['holes-mercury-rev', 'Holes', 'Mercury Rev', 'A minor', 96, 2, 'NEO_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['race-for-the-prize-the-flaming-lips', 'Race for the Prize', 'The Flaming Lips', 'D major', 124, 2, 'NEO_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['do-you-realize-the-flaming-lips', 'Do You Realize??', 'The Flaming Lips', 'G major', 116, 2, 'NEO_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['my-girls-animal-collective', 'My Girls', 'Animal Collective', 'E minor', 120, 2, 'NEO_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['summertime-clothes-animal-collective', 'Summertime Clothes', 'Animal Collective', 'D minor', 128, 3, 'NEO_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['time-to-pretend-mgmt', 'Time to Pretend', 'MGMT', 'G major', 128, 2, 'NEO_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['electric-feel-mgmt', 'Electric Feel', 'MGMT', 'E minor', 104, 2, 'NEO_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['shelter-song-temples', 'Shelter Song', 'Temples', 'D major', 126, 2, 'NEO_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['mesmerise-temples', 'Mesmerise', 'Temples', 'E minor', 138, 3, 'NEO_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['multi-love-unknown-mortal-orchestra', 'Multi-Love', 'Unknown Mortal Orchestra', 'A minor', 118, 3, 'NEO_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['swim-and-sleep-like-a-shark-unknown-mortal-orchestra', 'Swim and Sleep (Like a Shark)', 'Unknown Mortal Orchestra', 'G major', 100, 2, 'NEO_G', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Peruvian rock and cumbia rock
  ['elsa-los-destellos', 'Elsa', 'Los Destellos', 'G major', 128, 2, 'PER_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['muchachita-celosa-los-destellos', 'Muchachita Celosa', 'Los Destellos', 'D major', 132, 3, 'PER_D', 'REP88', 'STD_MIX', 'D A G'],
  ['la-danza-de-los-mirlos-los-mirlos', 'La Danza de los Mirlos', 'Los Mirlos', 'E minor', 136, 3, 'PER_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['lamento-en-la-selva-los-mirlos', 'Lamento en la Selva', 'Los Mirlos', 'A minor', 128, 3, 'PER_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['mujer-hilandera-juaneco-y-su-combo', 'Mujer Hilandera', 'Juaneco y Su Combo', 'D major', 124, 2, 'PER_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['ya-se-ha-muerto-mi-abuelo-juaneco-y-su-combo', 'Ya Se Ha Muerto Mi Abuelo', 'Juaneco y Su Combo', 'A minor', 132, 3, 'PER_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['no-juegue-con-el-diablo-bareto', 'No Juegue con el Diablo', 'Bareto', 'E minor', 138, 3, 'PER_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['ves-lo-que-quieres-ver-bareto', 'Ves Lo Que Quieres Ver', 'Bareto', 'E minor', 122, 2, 'PER_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['meshkalina-traffic-sound', 'Meshkalina', 'Traffic Sound', 'D major', 118, 3, 'PER_POWER_D', 'REP80', 'STD_POWER', 'D A G'],
  ['yellow-sea-traffic-sound', 'Yellow Sea', 'Traffic Sound', 'D minor', 104, 3, 'PER_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['cuando-la-cama-me-da-vueltas-arena-hash', 'Cuando la Cama Me Da Vueltas', 'Arena Hash', 'D major', 142, 3, 'PER_D', 'REP88', 'STD_MIX', 'D A G'],
  ['me-resfrie-en-brasil-arena-hash', 'Me Resfrié en Brasil', 'Arena Hash', 'G major', 136, 3, 'PER_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['avenida-larco-fragil', 'Avenida Larco', 'Frágil', 'A minor', 112, 3, 'PER_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['los-dias-y-las-sombras-fragil', 'Los Días y las Sombras', 'Frágil', 'G major', 98, 2, 'PER_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['en-esta-habitacion-libido', 'En Esta Habitación', 'Libido', 'D major', 132, 3, 'PER_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['como-un-perro-libido', 'Como un Perro', 'Libido', 'E minor', 144, 3, 'PER_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['yo-soy-tu-chacalon-y-la-nueva-crema', 'Yo Soy Tú', 'Chacalón y La Nueva Crema', 'D major', 126, 2, 'PER_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['soy-provinciano-chacalon-y-la-nueva-crema', 'Soy Provinciano', 'Chacalón y La Nueva Crema', 'G major', 132, 3, 'PER_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['el-aguajal-los-shapis', 'El Aguajal', 'Los Shapis', 'A minor', 138, 3, 'PER_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['el-agua-del-rio-los-shapis', 'El Agua del Río', 'Los Shapis', 'D major', 140, 3, 'PER_D', 'REP88', 'STD_MIX', 'D A G'],

  // Malaysian and Singaporean rock
  ['semangat-yang-hilang-xpdc', 'Semangat Yang Hilang', 'XPDC', 'E minor', 152, 4, 'MYR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['hentian-ini-xpdc', 'Hentian Ini', 'XPDC', 'A minor', 142, 4, 'MYR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['suci-dalam-debu-iklim', 'Suci Dalam Debu', 'Iklim', 'A minor', 112, 2, 'MYR_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['gerhana-cinta-luka-iklim', 'Gerhana Cinta Luka', 'Iklim', 'E minor', 108, 2, 'MYR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['situasi-bunkface', 'Situasi', 'Bunkface', 'D major', 160, 4, 'MYR_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['through-my-window-bunkface', 'Through My Window', 'Bunkface', 'D major', 132, 2, 'MYR_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['shanty-the-quests', 'Shanty', 'The Quests', 'G major', 136, 2, 'MYR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['teabreak-the-quests', 'Teabreak', 'The Quests', 'D major', 142, 2, 'MYR_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['mr-twister-the-crescendos', 'Mr. Twister', 'The Crescendos', 'E minor', 150, 3, 'MYR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['the-boy-next-door-the-crescendos', 'The Boy Next Door', 'The Crescendos', 'G major', 124, 2, 'MYR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['gerimis-mengundang-slam', 'Gerimis Mengundang', 'Slam', 'A minor', 104, 2, 'MYR_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['kembali-merindu-slam', 'Kembali Merindu', 'Slam', 'G major', 100, 2, 'MYR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['mencari-alasan-exist', 'Mencari Alasan', 'Exist', 'E minor', 108, 3, 'MYR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['untukmu-ibu-exist', 'Untukmu Ibu', 'Exist', 'D major', 112, 2, 'MYR_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['tiada-lagi-aku-rusty-blade', 'Tiada Lagi Aku', 'Rusty Blade', 'E minor', 148, 4, 'MYR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['penantian-rusty-blade', 'Penantian', 'Rusty Blade', 'A minor', 136, 4, 'MYR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['aku-skandal-hujan', 'Aku Skandal', 'Hujan', 'D major', 156, 4, 'MYR_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['kotak-hati-hujan', 'Kotak Hati', 'Hujan', 'D major', 128, 3, 'MYR_D', 'REP88', 'STD_MIX', 'D A G'],
  ['another-you-cromok', 'Another You', 'Cromok', 'D minor', 160, 4, 'MYR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['misty-cromok', 'Misty', 'Cromok', 'E minor', 144, 4, 'MYR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],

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

export const EXPANSION88_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION88_PATTERNS[pattern];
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

export const EXPANSION88_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
