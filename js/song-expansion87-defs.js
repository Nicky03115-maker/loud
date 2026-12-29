// Catalog definitions for the 100 songs added in the eighty-seventh library
// expansion (song batch 85). Spread across five lanes: Argentine rock (20 songs,
// 10 bands); drone metal and ambient metal (20 songs, 10 bands); screamo and
// emoviolence (20 songs, 10 bands); Merseybeat and 1960s beat groups (20 songs,
// 10 bands); and soul rock and gospel rock (20 songs, 10 bands).
// All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Argentine rock. Driving rock strums, big choruses and punchy power chords.
const ARG_PATTERNS = {
  ARG_EM: EXPANSION83_PATTERNS.JP_EM,
  ARG_AM: EXPANSION83_PATTERNS.JP_AM,
  ARG_G: EXPANSION83_PATTERNS.JP_G,
  ARG_D: EXPANSION83_PATTERNS.NWV_D,
  ARG_DM: EXPANSION83_PATTERNS.JP_ALT2,
  ARG_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  ARG_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  ARG_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  ARG_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Drone metal and ambient metal. Slow open shapes, long rings and deep power chords.
const DRN_PATTERNS = {
  DRN_EM: EXPANSION83_PATTERNS.JP_EM,
  DRN_AM: EXPANSION83_PATTERNS.JP_AM,
  DRN_G: EXPANSION83_PATTERNS.JP_G,
  DRN_D: EXPANSION83_PATTERNS.NWV_D,
  DRN_DM: EXPANSION83_PATTERNS.JP_ALT2,
  DRN_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  DRN_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  DRN_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  DRN_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Screamo and emoviolence. Fast, sharp power chords and urgent chord changes.
const SCR_PATTERNS = {
  SCR_EM: EXPANSION83_PATTERNS.JP_EM,
  SCR_AM: EXPANSION83_PATTERNS.JP_AM,
  SCR_G: EXPANSION83_PATTERNS.JP_G,
  SCR_D: EXPANSION83_PATTERNS.NWV_D,
  SCR_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SCR_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SCR_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  SCR_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SCR_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Merseybeat and 1960s beat groups. Bright open chords and clean mid-tempo beat strums.
const MER_PATTERNS = {
  MER_EM: EXPANSION83_PATTERNS.JP_EM,
  MER_AM: EXPANSION83_PATTERNS.JP_AM,
  MER_G: EXPANSION83_PATTERNS.JP_G,
  MER_D: EXPANSION83_PATTERNS.NWV_D,
  MER_DM: EXPANSION83_PATTERNS.JP_ALT2,
  MER_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  MER_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  MER_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  MER_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Soul rock and gospel rock. Warm open chords, big backbeat and full power chords.
const SOL_PATTERNS = {
  SOL_EM: EXPANSION83_PATTERNS.JP_EM,
  SOL_AM: EXPANSION83_PATTERNS.JP_AM,
  SOL_G: EXPANSION83_PATTERNS.JP_G,
  SOL_D: EXPANSION83_PATTERNS.NWV_D,
  SOL_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SOL_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SOL_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  SOL_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SOL_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION87_PATTERNS = {
  ...ARG_PATTERNS,
  ...DRN_PATTERNS,
  ...SCR_PATTERNS,
  ...MER_PATTERNS,
  ...SOL_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Argentine rock
  ['la-rubia-tarada-sumo', 'La Rubia Tarada', 'Sumo', 'D major', 148, 4, 'ARG_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['me-gusta-el-vino-sumo', 'Me Gusta el Vino', 'Sumo', 'A minor', 140, 4, 'ARG_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['la-soledad-bersuit-vergarabat', 'La Soledad', 'Bersuit Vergarabat', 'E minor', 96, 3, 'ARG_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['se-viene-bersuit-vergarabat', 'Se Viene', 'Bersuit Vergarabat', 'A minor', 108, 4, 'ARG_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['seminare-seru-giran', 'Seminare', 'Serú Girán', 'G major', 84, 2, 'ARG_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['eiti-leda-seru-giran', 'Eiti Leda', 'Serú Girán', 'D minor', 96, 3, 'ARG_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['muchacha-ojos-de-papel-almendra', 'Muchacha (Ojos de Papel)', 'Almendra', 'G major', 88, 2, 'ARG_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['fermin-almendra', 'Fermín', 'Almendra', 'E minor', 100, 3, 'ARG_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['la-balsa-los-gatos', 'La Balsa', 'Los Gatos', 'D major', 92, 2, 'ARG_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['viento-dile-a-la-lluvia-los-gatos', 'Viento Dile a la Lluvia', 'Los Gatos', 'A minor', 86, 2, 'ARG_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['intoxicado-viejas-locas', 'Intoxicado', 'Viejas Locas', 'E minor', 156, 4, 'ARG_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['viejo-kiosco-viejas-locas', 'Viejo Kiosco', 'Viejas Locas', 'D major', 146, 4, 'ARG_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['presente-vox-dei', 'Presente', 'Vox Dei', 'A minor', 112, 3, 'ARG_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['la-biblia-vox-dei', 'La Biblia', 'Vox Dei', 'E minor', 104, 3, 'ARG_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['el-cielo-puede-esperar-attaque-77', 'El Cielo Puede Esperar', 'Attaque 77', 'D major', 168, 4, 'ARG_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['hacelo-por-mi-attaque-77', 'Hacelo por Mí', 'Attaque 77', 'A minor', 174, 4, 'ARG_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['jugo-de-tomate-frio-manal', 'Jugo de Tomate Frío', 'Manal', 'E minor', 78, 2, 'ARG_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['no-pibe-manal', 'No Pibe', 'Manal', 'D minor', 90, 3, 'ARG_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['el-tesoro-el-mato-a-un-policia-motorizado', 'El Tesoro', 'El Mató a un Policía Motorizado', 'D major', 112, 2, 'ARG_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['la-noche-eterea-el-mato-a-un-policia-motorizado', 'La Noche Etérea', 'El Mató a un Policía Motorizado', 'E minor', 106, 2, 'ARG_EM', 'REP80', 'STD_OPEN', 'Em C G D'],

  // Drone metal and ambient metal
  ['ouroboros-is-broken-earth', 'Ouroboros Is Broken', 'Earth', 'D minor', 60, 2, 'DRN_DM', 'REP80', 'STD_OPEN', 'Dm F C G'],
  ['the-bees-made-honey-in-the-lions-skull-earth', "The Bees Made Honey in the Lion's Skull", 'Earth', 'G major', 64, 2, 'DRN_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['big-church-sunn-o', 'Big Church', 'Sunn O)))', 'E minor', 52, 3, 'DRN_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['it-took-the-night-to-believe-sunn-o', 'It Took the Night to Believe', 'Sunn O)))', 'D minor', 56, 3, 'DRN_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['things-viral-khanate', 'Things Viral', 'Khanate', 'A minor', 58, 4, 'DRN_POWER_AM', 'REP80', 'STD_POWER', 'Am F C G'],
  ['clean-hands-go-foul-khanate', 'Clean Hands Go Foul', 'Khanate', 'D minor', 54, 4, 'DRN_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['thaumogenesis-nadja', 'Thaumogenesis', 'Nadja', 'E minor', 66, 3, 'DRN_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['radiance-of-shadows-nadja', 'Radiance of Shadows', 'Nadja', 'A minor', 62, 3, 'DRN_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['conqueror-jesu', 'Conqueror', 'Jesu', 'D major', 72, 3, 'DRN_POWER_D', 'REP80', 'STD_POWER', 'D A G'],
  ['tired-of-me-jesu', 'Tired of Me', 'Jesu', 'E minor', 68, 3, 'DRN_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['bhimas-theme-om', "Bhima's Theme", 'Om', 'D minor', 70, 3, 'DRN_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['pilgrimage-om', 'Pilgrimage', 'Om', 'A minor', 74, 3, 'DRN_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['angels-of-distress-shape-of-despair', 'Angels of Distress', 'Shape of Despair', 'E minor', 50, 3, 'DRN_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['monotony-fields-shape-of-despair', 'Monotony Fields', 'Shape of Despair', 'D minor', 54, 3, 'DRN_DM', 'REP80', 'STD_OPEN', 'Dm F C G'],
  ['the-monad-of-creation-mournful-congregation', 'The Monad of Creation', 'Mournful Congregation', 'A minor', 56, 3, 'DRN_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['the-book-of-kings-mournful-congregation', 'The Book of Kings', 'Mournful Congregation', 'E minor', 52, 3, 'DRN_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['antithesis-of-light-evoken', 'Antithesis of Light', 'Evoken', 'D minor', 58, 4, 'DRN_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['quietus-evoken', 'Quietus', 'Evoken', 'A minor', 60, 4, 'DRN_POWER_AM', 'REP80', 'STD_POWER', 'Am F C G'],
  ['harmony-in-ultraviolet-tim-hecker', 'Harmony in Ultraviolet', 'Tim Hecker', 'G major', 76, 2, 'DRN_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['ravedeath-1972-tim-hecker', 'Ravedeath, 1972', 'Tim Hecker', 'E minor', 80, 2, 'DRN_EM', 'REP80', 'STD_OPEN', 'Em C G D'],

  // Screamo and emoviolence
  ['a-dead-sinking-story-envy', 'A Dead Sinking Story', 'Envy', 'E minor', 160, 4, 'SCR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['insomniac-doze-envy', 'Insomniac Doze', 'Envy', 'D minor', 172, 4, 'SCR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['seeing-means-more-than-safety-jeromes-dream', 'Seeing Means More Than Safety', 'Jeromes Dream', 'A minor', 216, 4, 'SCR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['its-more-like-a-message-to-you-jeromes-dream', "It's More Like a Message to You", 'Jeromes Dream', 'D major', 224, 4, 'SCR_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['disinformation-fix-usurp-synapse', 'Disinformation Fix', 'Usurp Synapse', 'D minor', 236, 4, 'SCR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['pink-and-green-usurp-synapse', 'Pink and Green', 'Usurp Synapse', 'E minor', 228, 4, 'SCR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['this-is-not-an-erect-all-red-neon-body-combatwoundedveteran', 'This Is Not an Erect, All-Red Neon Body', 'Combatwoundedveteran', 'A minor', 238, 4, 'SCR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['i-know-a-girl-who-develops-crime-scene-photos-combatwoundedveteran', 'I Know a Girl Who Develops Crime Scene Photos', 'Combatwoundedveteran', 'E minor', 220, 4, 'SCR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['a-small-setback-to-a-great-comeback-hot-cross', 'A Small Setback to a Great Comeback', 'Hot Cross', 'D minor', 188, 4, 'SCR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['put-your-ring-on-the-table-hot-cross', 'Put Your Ring on the Table', 'Hot Cross', 'A minor', 196, 4, 'SCR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['the-underdark-funeral-diner', 'The Underdark', 'Funeral Diner', 'E minor', 148, 4, 'SCR_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['i-was-the-sword-funeral-diner', 'I Was the Sword', 'Funeral Diner', 'D minor', 154, 4, 'SCR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['last-city-loma-prieta', 'Last City', 'Loma Prieta', 'A minor', 180, 4, 'SCR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['life-less-loma-prieta', 'Life/Less', 'Loma Prieta', 'D minor', 186, 4, 'SCR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['hiding-pianos-become-the-teeth', 'Hiding', 'Pianos Become the Teeth', 'E minor', 132, 3, 'SCR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['say-nothing-pianos-become-the-teeth', 'Say Nothing', 'Pianos Become the Teeth', 'D minor', 142, 3, 'SCR_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['to-a-husband-at-war-i-hate-myself', 'To a Husband at War', 'I Hate Myself', 'A minor', 126, 3, 'SCR_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['ten-songs-i-hate-myself', 'Ten Songs', 'I Hate Myself', 'E minor', 118, 3, 'SCR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['the-black-principle-in-humanity', 'The Black Principle', 'In/Humanity', 'D minor', 232, 4, 'SCR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dead-in-the-water-in-humanity', 'Dead in the Water', 'In/Humanity', 'A minor', 226, 4, 'SCR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],

  // Merseybeat and 1960s beat groups
  ['sweets-for-my-sweet-the-searchers', 'Sweets for My Sweet', 'The Searchers', 'G major', 126, 2, 'MER_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['when-you-walk-in-the-room-the-searchers', 'When You Walk in the Room', 'The Searchers', 'D major', 132, 3, 'MER_D', 'REP88', 'STD_MIX', 'D A G'],
  ['youre-no-good-the-swinging-blue-jeans', "You're No Good", 'The Swinging Blue Jeans', 'E minor', 150, 3, 'MER_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['its-too-late-now-the-swinging-blue-jeans', "It's Too Late Now", 'The Swinging Blue Jeans', 'G major', 118, 2, 'MER_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['i-think-of-you-the-merseybeats', 'I Think of You', 'The Merseybeats', 'D major', 144, 3, 'MER_D', 'REP88', 'STD_MIX', 'D A G'],
  ['wishin-and-hopin-the-merseybeats', "Wishin' and Hopin'", 'The Merseybeats', 'G major', 132, 2, 'MER_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['hello-little-girl-the-fourmost', 'Hello Little Girl', 'The Fourmost', 'D major', 138, 2, 'MER_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['im-in-love-the-fourmost', "I'm in Love", 'The Fourmost', 'G major', 142, 2, 'MER_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['a-world-without-love-peter-and-gordon', 'A World Without Love', 'Peter and Gordon', 'G major', 112, 2, 'MER_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['i-go-to-pieces-peter-and-gordon', 'I Go to Pieces', 'Peter and Gordon', 'D major', 128, 2, 'MER_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['little-children-billy-j-kramer-and-the-dakotas', 'Little Children', 'Billy J. Kramer & the Dakotas', 'G major', 136, 2, 'MER_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['bad-to-me-billy-j-kramer-and-the-dakotas', 'Bad to Me', 'Billy J. Kramer & the Dakotas', 'D major', 124, 2, 'MER_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['friday-on-my-mind-the-easybeats', 'Friday on My Mind', 'The Easybeats', 'E minor', 148, 3, 'MER_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['women-the-easybeats', 'Women', 'The Easybeats', 'D major', 138, 3, 'MER_D', 'REP88', 'STD_MIX', 'D A G'],
  ['making-time-the-creation', 'Making Time', 'The Creation', 'E minor', 156, 3, 'MER_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['painter-man-the-creation', 'Painter Man', 'The Creation', 'A minor', 138, 3, 'MER_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['ill-keep-holding-on-the-action', "I'll Keep Holding On", 'The Action', 'D major', 136, 3, 'MER_D', 'REP88', 'STD_MIX', 'D A G'],
  ['shadows-and-reflections-the-action', 'Shadows and Reflections', 'The Action', 'G major', 124, 2, 'MER_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['keep-on-running-the-spencer-davis-group', 'Keep On Running', 'The Spencer Davis Group', 'E minor', 132, 3, 'MER_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['gimme-some-lovin-the-spencer-davis-group', "Gimme Some Lovin'", 'The Spencer Davis Group', 'D major', 148, 4, 'MER_POWER_D', 'REP88', 'STD_POWER', 'D A G'],

  // Soul rock and gospel rock
  ['soul-man-sam-and-dave', 'Soul Man', 'Sam & Dave', 'D major', 132, 3, 'SOL_D', 'REP88', 'STD_MIX', 'D A G'],
  ['hold-on-im-comin-sam-and-dave', "Hold On, I'm Comin'", 'Sam & Dave', 'G major', 124, 3, 'SOL_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['everybody-needs-somebody-to-love-solomon-burke', 'Everybody Needs Somebody to Love', 'Solomon Burke', 'D major', 138, 3, 'SOL_D', 'REP88', 'STD_MIX', 'D A G'],
  ['cry-to-me-solomon-burke', 'Cry to Me', 'Solomon Burke', 'G major', 96, 2, 'SOL_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['respect-yourself-the-staple-singers', 'Respect Yourself', 'The Staple Singers', 'D major', 120, 3, 'SOL_D', 'REP88', 'STD_MIX', 'D A G'],
  ['lets-do-it-again-the-staple-singers', "Let's Do It Again", 'The Staple Singers', 'G major', 108, 3, 'SOL_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['people-get-ready-the-impressions', 'People Get Ready', 'The Impressions', 'G major', 88, 2, 'SOL_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['amen-the-impressions', 'Amen', 'The Impressions', 'D major', 112, 3, 'SOL_D', 'REP80', 'STD_MIX', 'D A G'],
  ['oh-happy-day-edwin-hawkins-singers', 'Oh Happy Day', 'Edwin Hawkins Singers', 'D major', 128, 3, 'SOL_D', 'REP88', 'STD_MIX', 'D A G'],
  ['lay-down-candles-in-the-rain-edwin-hawkins-singers', 'Lay Down (Candles in the Rain)', 'Edwin Hawkins Singers', 'G major', 104, 3, 'SOL_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['run-on-for-a-long-time-the-blind-boys-of-alabama', 'Run On for a Long Time', 'The Blind Boys of Alabama', 'E minor', 116, 4, 'SOL_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['i-shall-not-walk-alone-the-blind-boys-of-alabama', 'I Shall Not Walk Alone', 'The Blind Boys of Alabama', 'G major', 84, 2, 'SOL_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['up-above-my-head-sister-rosetta-tharpe', 'Up Above My Head', 'Sister Rosetta Tharpe', 'D major', 144, 4, 'SOL_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['strange-things-happening-every-day-sister-rosetta-tharpe', 'Strange Things Happening Every Day', 'Sister Rosetta Tharpe', 'G major', 136, 3, 'SOL_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['with-a-little-help-from-my-friends-joe-cocker', 'With a Little Help from My Friends', 'Joe Cocker', 'G major', 132, 4, 'SOL_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['the-letter-joe-cocker', 'The Letter', 'Joe Cocker', 'D major', 154, 4, 'SOL_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['respect-aretha-franklin', 'Respect', 'Aretha Franklin', 'D major', 124, 4, 'SOL_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['think-aretha-franklin', 'Think', 'Aretha Franklin', 'D major', 148, 4, 'SOL_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['hard-to-handle-otis-redding', 'Hard to Handle', 'Otis Redding', 'E minor', 150, 4, 'SOL_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['try-a-little-tenderness-otis-redding', 'Try a Little Tenderness', 'Otis Redding', 'G major', 90, 2, 'SOL_G', 'REP80', 'STD_OPEN', 'G D Em C'],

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

export const EXPANSION87_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION87_PATTERNS[pattern];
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

export const EXPANSION87_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
