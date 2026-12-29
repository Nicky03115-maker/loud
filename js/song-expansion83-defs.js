// Catalog definitions for the 100 songs added in the eighty-third library
// expansion (song batch 81). Spread across five lanes: Australian and New
// Zealand rock (20 songs, 10 bands); hardcore punk and post-hardcore (20 songs,
// 10 bands); doom metal and sludge metal (20 songs, 10 bands); progressive
// metal and djent (20 songs, 10 bands); and instrumental guitar rock and shred
// (20 songs, 10 bands).
// All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION82_PATTERNS } from './song-expansion82-defs.js';

// Australian and New Zealand rock. Open rock strums, pub rock riffs and heavy power chords.
const AUZ_PATTERNS = {
  AUZ_EM: EXPANSION82_PATTERNS.JP_EM,
  AUZ_AM: EXPANSION82_PATTERNS.JP_AM,
  AUZ_G: EXPANSION82_PATTERNS.JP_G,
  AUZ_D: EXPANSION82_PATTERNS.NWV_D,
  AUZ_DM: EXPANSION82_PATTERNS.JP_ALT2,
  AUZ_POWER_EM: EXPANSION82_PATTERNS.JP_POWER_EM,
  AUZ_POWER_DM: EXPANSION82_PATTERNS.JP_POWER_D,
  AUZ_POWER_D: EXPANSION82_PATTERNS.JP_POWER_D,
  AUZ_POWER_AM: EXPANSION82_PATTERNS.JP_POWER_AM
};

// Hardcore punk and post-hardcore. Fast power-chord riffs and sharp chord changes.
const COR_PATTERNS = {
  COR_EM: EXPANSION82_PATTERNS.JP_EM,
  COR_AM: EXPANSION82_PATTERNS.JP_AM,
  COR_G: EXPANSION82_PATTERNS.JP_G,
  COR_D: EXPANSION82_PATTERNS.NWV_D,
  COR_DM: EXPANSION82_PATTERNS.JP_ALT2,
  COR_POWER_EM: EXPANSION82_PATTERNS.JP_POWER_EM,
  COR_POWER_DM: EXPANSION82_PATTERNS.JP_POWER_D,
  COR_POWER_D: EXPANSION82_PATTERNS.JP_POWER_D,
  COR_POWER_AM: EXPANSION82_PATTERNS.JP_POWER_AM
};

// Doom metal and sludge metal. Slow, heavy power-chord riffs.
const DOM_PATTERNS = {
  DOM_EM: EXPANSION82_PATTERNS.JP_EM,
  DOM_AM: EXPANSION82_PATTERNS.JP_AM,
  DOM_G: EXPANSION82_PATTERNS.JP_G,
  DOM_D: EXPANSION82_PATTERNS.NWV_D,
  DOM_DM: EXPANSION82_PATTERNS.JP_ALT2,
  DOM_POWER_EM: EXPANSION82_PATTERNS.JP_POWER_EM,
  DOM_POWER_DM: EXPANSION82_PATTERNS.JP_POWER_D,
  DOM_POWER_D: EXPANSION82_PATTERNS.JP_POWER_D,
  DOM_POWER_AM: EXPANSION82_PATTERNS.JP_POWER_AM
};

// Progressive metal and djent. Tight power-chord riffs and clean chord changes.
const PRG_PATTERNS = {
  PRG_EM: EXPANSION82_PATTERNS.JP_EM,
  PRG_AM: EXPANSION82_PATTERNS.JP_AM,
  PRG_G: EXPANSION82_PATTERNS.JP_G,
  PRG_D: EXPANSION82_PATTERNS.NWV_D,
  PRG_DM: EXPANSION82_PATTERNS.JP_ALT2,
  PRG_POWER_EM: EXPANSION82_PATTERNS.JP_POWER_EM,
  PRG_POWER_DM: EXPANSION82_PATTERNS.JP_POWER_D,
  PRG_POWER_D: EXPANSION82_PATTERNS.JP_POWER_D,
  PRG_POWER_AM: EXPANSION82_PATTERNS.JP_POWER_AM
};

// Instrumental guitar rock and shred. Fast power-chord riffs and open chord runs.
const SHD_PATTERNS = {
  SHD_EM: EXPANSION82_PATTERNS.JP_EM,
  SHD_AM: EXPANSION82_PATTERNS.JP_AM,
  SHD_G: EXPANSION82_PATTERNS.JP_G,
  SHD_D: EXPANSION82_PATTERNS.NWV_D,
  SHD_DM: EXPANSION82_PATTERNS.JP_ALT2,
  SHD_POWER_EM: EXPANSION82_PATTERNS.JP_POWER_EM,
  SHD_POWER_DM: EXPANSION82_PATTERNS.JP_POWER_D,
  SHD_POWER_D: EXPANSION82_PATTERNS.JP_POWER_D,
  SHD_POWER_AM: EXPANSION82_PATTERNS.JP_POWER_AM
};

export const EXPANSION83_PATTERNS = {
  ...EXPANSION82_PATTERNS,
  ...AUZ_PATTERNS,
  ...COR_PATTERNS,
  ...DOM_PATTERNS,
  ...PRG_PATTERNS,
  ...SHD_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Australian and New Zealand rock
  ['rock-n-roll-outlaw-rose-tattoo', "Rock 'n' Roll Outlaw", 'Rose Tattoo', 'E minor', 152, 3, 'AUZ_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['nice-boys-rose-tattoo', 'Nice Boys', 'Rose Tattoo', 'G major', 138, 2, 'AUZ_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['straight-jacket-the-angels', 'Straight Jacket', 'The Angels', 'A minor', 146, 3, 'AUZ_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['take-a-long-line-the-angels', 'Take a Long Line', 'The Angels', 'D major', 134, 3, 'AUZ_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['dirty-jeans-magic-dirt', 'Dirty Jeans', 'Magic Dirt', 'E minor', 136, 3, 'AUZ_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['she-riff-magic-dirt', 'She-Riff', 'Magic Dirt', 'D minor', 144, 4, 'AUZ_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['saturation-the-superjesus', 'Saturation', 'The Superjesus', 'G major', 140, 3, 'AUZ_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['shut-my-eyes-the-superjesus', 'Shut My Eyes', 'The Superjesus', 'A minor', 132, 3, 'AUZ_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['the-contender-the-mark-of-cain', 'The Contender', 'The Mark of Cain', 'E minor', 148, 4, 'AUZ_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['point-man-the-mark-of-cain', 'Point Man', 'The Mark of Cain', 'D minor', 142, 4, 'AUZ_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['everyday-formula-regurgitator', 'Everyday Formula', 'Regurgitator', 'A minor', 150, 3, 'AUZ_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['polyester-girl-regurgitator', 'Polyester Girl', 'Regurgitator', 'G major', 126, 3, 'AUZ_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['harmonic-generator-the-datsuns', 'Harmonic Generator', 'The Datsuns', 'E minor', 166, 4, 'AUZ_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['what-would-i-know-the-datsuns', 'What Would I Know', 'The Datsuns', 'D major', 158, 3, 'AUZ_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['start-a-revolution-devilskin', 'Start a Revolution', 'Devilskin', 'D minor', 152, 4, 'AUZ_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['never-see-the-light-devilskin', 'Never See the Light', 'Devilskin', 'E minor', 142, 4, 'AUZ_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['damn-the-sky-beastwars', 'Damn the Sky', 'Beastwars', 'D minor', 116, 4, 'AUZ_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['empire-beastwars', 'Empire', 'Beastwars', 'E minor', 108, 4, 'AUZ_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['future-me-hates-me-the-beths', 'Future Me Hates Me', 'The Beths', 'G major', 152, 3, 'AUZ_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['happy-unhappy-the-beths', 'Happy Unhappy', 'The Beths', 'D major', 144, 3, 'AUZ_D', 'REP88', 'STD_OPEN', 'D A G'],

  // Hardcore punk and post-hardcore
  ['the-badge-poison-idea', 'The Badge', 'Poison Idea', 'E minor', 168, 4, 'COR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['taken-by-surprise-poison-idea', 'Taken by Surprise', 'Poison Idea', 'A minor', 172, 4, 'COR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['rumors-die-kreuzen', 'Rumors', 'Die Kreuzen', 'E minor', 184, 4, 'COR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['in-school-die-kreuzen', 'In School', 'Die Kreuzen', 'D minor', 178, 4, 'COR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['i-dont-belong-jerrys-kids', "I Don't Belong", "Jerry's Kids", 'A minor', 182, 4, 'COR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['crucify-me-jerrys-kids', 'Crucify Me', "Jerry's Kids", 'E minor', 188, 4, 'COR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['m-a-d-cryptic-slaughter', 'M.A.D.', 'Cryptic Slaughter', 'D minor', 196, 4, 'COR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['little-world-cryptic-slaughter', 'Little World', 'Cryptic Slaughter', 'E minor', 192, 4, 'COR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['drop-dead-siege', 'Drop Dead', 'Siege', 'A minor', 204, 4, 'COR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['conform-siege', 'Conform', 'Siege', 'E minor', 198, 4, 'COR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['the-cloud-song-rudimentary-peni', 'The Cloud Song', 'Rudimentary Peni', 'D minor', 156, 4, 'COR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['vampire-state-building-rudimentary-peni', 'Vampire State Building', 'Rudimentary Peni', 'E minor', 148, 3, 'COR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['cut-self-not-faraquet', 'Cut Self Not', 'Faraquet', 'A minor', 154, 4, 'COR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['study-in-complacency-faraquet', 'Study in Complacency', 'Faraquet', 'D major', 146, 4, 'COR_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['soft-pyramids-q-and-not-u', 'Soft Pyramids', 'Q and Not U', 'G major', 158, 3, 'COR_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['this-are-flashes-q-and-not-u', 'This Are Flashes', 'Q and Not U', 'E minor', 150, 4, 'COR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['the-tree-raein', 'The Tree', 'Raein', 'D minor', 164, 4, 'COR_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['tigersuit-raein', 'Tigersuit', 'Raein', 'E minor', 172, 4, 'COR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['marbles-single-mothers', 'Marbles', 'Single Mothers', 'A minor', 176, 4, 'COR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['womb-single-mothers', 'Womb', 'Single Mothers', 'D major', 168, 4, 'COR_POWER_D', 'REP88', 'STD_POWER', 'D A G'],

  // Doom metal and sludge metal
  ['temple-doors-crypt-sermon', 'Temple Doors', 'Crypt Sermon', 'D minor', 92, 4, 'DOM_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['heavy-riders-crypt-sermon', 'Heavy Riders', 'Crypt Sermon', 'E minor', 100, 4, 'DOM_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['babalon-messa', 'Babalon', 'Messa', 'A minor', 88, 4, 'DOM_POWER_AM', 'REP80', 'STD_POWER', 'Am F C G'],
  ['hour-of-the-wolf-messa', 'Hour of the Wolf', 'Messa', 'D minor', 84, 4, 'DOM_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['moonhorse-avatarium', 'Moonhorse', 'Avatarium', 'E minor', 96, 3, 'DOM_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['boneflower-avatarium', 'Boneflower', 'Avatarium', 'D minor', 76, 4, 'DOM_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['trapped-in-the-web-the-gates-of-slumber', 'Trapped in the Web', 'The Gates of Slumber', 'E minor', 112, 4, 'DOM_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['ice-worm-the-gates-of-slumber', 'Ice Worm', 'The Gates of Slumber', 'A minor', 104, 4, 'DOM_POWER_AM', 'REP80', 'STD_POWER', 'Am F C G'],
  ['conjurer-procession', 'Conjurer', 'Procession', 'D minor', 86, 4, 'DOM_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['to-reap-heavens-apart-procession', 'To Reap Heavens Apart', 'Procession', 'E minor', 80, 4, 'DOM_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['earthworm-grief', 'Earthworm', 'Grief', 'D minor', 72, 4, 'DOM_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['world-of-hurt-grief', 'World of Hurt', 'Grief', 'E minor', 66, 4, 'DOM_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['sacred-predictions-burning-witch', 'Sacred Predictions', 'Burning Witch', 'D minor', 60, 4, 'DOM_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['country-doctor-burning-witch', 'Country Doctor', 'Burning Witch', 'A minor', 64, 4, 'DOM_POWER_AM', 'REP80', 'STD_POWER', 'Am F C G'],
  ['bad-year-iron-monkey', 'Bad Year', 'Iron Monkey', 'E minor', 78, 4, 'DOM_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['supagorgonizer-iron-monkey', 'Supagorgonizer', 'Iron Monkey', 'D minor', 74, 4, 'DOM_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['an-invisible-thread-rwake', 'An Invisible Thread', 'Rwake', 'A minor', 98, 4, 'DOM_POWER_AM', 'REP80', 'STD_POWER', 'Am F C G'],
  ['the-culling-rwake', 'The Culling', 'Rwake', 'E minor', 108, 4, 'DOM_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['embers-minsk', 'Embers', 'Minsk', 'D minor', 90, 4, 'DOM_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['white-wings-minsk', 'White Wings', 'Minsk', 'E minor', 82, 4, 'DOM_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],

  // Progressive metal and djent
  ['dagger-vildhjarta', 'Dagger', 'Vildhjarta', 'D minor', 136, 4, 'PRG_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['traces-vildhjarta', 'Traces', 'Vildhjarta', 'E minor', 128, 4, 'PRG_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['double-negative-fellsilent', 'Double Negative', 'Fellsilent', 'A minor', 148, 4, 'PRG_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['age-of-deception-fellsilent', 'Age of Deception', 'Fellsilent', 'D minor', 142, 4, 'PRG_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['frost-uneven-structure', 'Frost', 'Uneven Structure', 'E minor', 120, 4, 'PRG_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['hail-uneven-structure', 'Hail', 'Uneven Structure', 'D minor', 112, 4, 'PRG_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['dark-age-of-technology-chimp-spanner', 'Dark Age of Technology', 'Chimp Spanner', 'G major', 132, 4, 'PRG_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['cloud-city-chimp-spanner', 'Cloud City', 'Chimp Spanner', 'D major', 124, 4, 'PRG_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['balance-of-creators-disperse', 'Balance of Creators', 'Disperse', 'A minor', 126, 4, 'PRG_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['above-clouds-disperse', 'Above Clouds', 'Disperse', 'E minor', 118, 4, 'PRG_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['the-messenger-circles', 'The Messenger', 'Circles', 'D minor', 138, 4, 'PRG_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dream-sequence-circles', 'Dream Sequence', 'Circles', 'E minor', 144, 4, 'PRG_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['stone-of-mourning-kadinja', 'Stone of Mourning', 'Kadinja', 'A minor', 152, 4, 'PRG_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['episteme-kadinja', 'Episteme', 'Kadinja', 'D minor', 158, 4, 'PRG_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['gods-of-neglect-ghost-iris', 'Gods of Neglect', 'Ghost Iris', 'E minor', 140, 4, 'PRG_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['the-flower-of-life-ghost-iris', 'The Flower of Life', 'Ghost Iris', 'D major', 134, 4, 'PRG_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['mute-native-construct', 'Mute', 'Native Construct', 'A minor', 146, 4, 'PRG_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['chromatic-aberration-native-construct', 'Chromatic Aberration', 'Native Construct', 'D minor', 154, 4, 'PRG_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['maxims-pomegranate-tiger', 'Maxims', 'Pomegranate Tiger', 'E minor', 150, 4, 'PRG_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['sign-of-ruin-pomegranate-tiger', 'Sign of Ruin', 'Pomegranate Tiger', 'D minor', 142, 4, 'PRG_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Instrumental guitar rock and shred
  ['carpathia-michael-romeo', 'Carpathia', 'Michael Romeo', 'E minor', 152, 4, 'SHD_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['cask-of-amontillado-michael-romeo', 'Cask of Amontillado', 'Michael Romeo', 'D minor', 160, 4, 'SHD_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['under-the-influence-rusty-cooley', 'Under the Influence', 'Rusty Cooley', 'D major', 168, 4, 'SHD_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['the-butcher-rusty-cooley', 'The Butcher', 'Rusty Cooley', 'E minor', 176, 4, 'SHD_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['shouting-fire-at-a-funeral-jeff-loomis', 'Shouting Fire at a Funeral', 'Jeff Loomis', 'D minor', 164, 4, 'SHD_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['jato-unit-jeff-loomis', 'Jato Unit', 'Jeff Loomis', 'E minor', 172, 4, 'SHD_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['adrenaline-angel-vivaldi', 'Adrenaline', 'Angel Vivaldi', 'A minor', 158, 4, 'SHD_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['dopamine-angel-vivaldi', 'Dopamine', 'Angel Vivaldi', 'G major', 146, 4, 'SHD_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['still-hurts-marco-sfogli', 'Still Hurts', 'Marco Sfogli', 'E minor', 124, 3, 'SHD_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['andromeda-marco-sfogli', 'Andromeda', 'Marco Sfogli', 'D major', 138, 4, 'SHD_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['ignore-alien-orders-nick-johnston', 'Ignore Alien Orders', 'Nick Johnston', 'D minor', 132, 4, 'SHD_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['remarkably-human-nick-johnston', 'Remarkably Human', 'Nick Johnston', 'G major', 118, 3, 'SHD_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['the-shadows-compendium-stephan-forte', 'The Shadows Compendium', 'Stephan Forte', 'E minor', 154, 4, 'SHD_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['spiritual-bliss-stephan-forte', 'Spiritual Bliss', 'Stephan Forte', 'A minor', 142, 4, 'SHD_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['glimpse-of-light-lari-basilio', 'Glimpse of Light', 'Lari Basilio', 'D major', 116, 3, 'SHD_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['california-waves-lari-basilio', 'California Waves', 'Lari Basilio', 'G major', 108, 3, 'SHD_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['pagans-hedras-ramos', 'Pagans', 'Hedras Ramos', 'D minor', 166, 4, 'SHD_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dissipation-hedras-ramos', 'Dissipation', 'Hedras Ramos', 'E minor', 174, 4, 'SHD_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['embracing-solace-sarah-longfield', 'Embracing Solace', 'Sarah Longfield', 'E minor', 128, 4, 'SHD_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['cataclysm-sarah-longfield', 'Cataclysm', 'Sarah Longfield', 'D minor', 150, 4, 'SHD_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],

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

export const EXPANSION83_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION83_PATTERNS[pattern];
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

export const EXPANSION83_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
