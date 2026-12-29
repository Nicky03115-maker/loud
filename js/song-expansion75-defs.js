// Catalog definitions for the 100 songs added in the seventy-fifth library
// expansion (song batch 73). Spread across five lanes: classic punk and
// hardcore (20 songs, 10 bands); Celtic punk and folk punk (20 songs, 10 bands);
// industrial rock and electronic metal (20 songs, 10 bands); Brazilian rock
// and metal (20 songs, 10 bands); and Japanese rock and video game or anime
// metal (20 songs, 10 bands). All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION74_PATTERNS } from './song-expansion74-defs.js';

// Classic punk and hardcore. Fast open changes and tight power chords.
const PUNK_PATTERNS = {
  PUNK_EM: EXPANSION74_PATTERNS.JP_EM,
  PUNK_AM: EXPANSION74_PATTERNS.JP_AM,
  PUNK_G: EXPANSION74_PATTERNS.JP_G,
  PUNK_D: EXPANSION74_PATTERNS.NWV_D,
  PUNK_DM: EXPANSION74_PATTERNS.JP_ALT2,
  PUNK_POWER_EM: EXPANSION74_PATTERNS.JP_POWER_EM,
  PUNK_POWER_D: EXPANSION74_PATTERNS.JP_POWER_D,
  PUNK_POWER_AM: EXPANSION74_PATTERNS.JP_POWER_AM
};

// Celtic punk and folk punk. Bright open shanties and fast pub riffs.
const CELT_PATTERNS = {
  CELT_EM: EXPANSION74_PATTERNS.JP_EM,
  CELT_AM: EXPANSION74_PATTERNS.JP_AM,
  CELT_G: EXPANSION74_PATTERNS.JP_G,
  CELT_D: EXPANSION74_PATTERNS.NWV_D,
  CELT_DM: EXPANSION74_PATTERNS.JP_ALT2,
  CELT_POWER_EM: EXPANSION74_PATTERNS.JP_POWER_EM,
  CELT_POWER_AM: EXPANSION74_PATTERNS.JP_POWER_AM
};

// Industrial rock and electronic metal. Dark loops and hard power chords.
const IND_PATTERNS = {
  IND_EM: EXPANSION74_PATTERNS.JP_EM,
  IND_AM: EXPANSION74_PATTERNS.JP_AM,
  IND_DM: EXPANSION74_PATTERNS.JP_ALT2,
  IND_POWER_EM: EXPANSION74_PATTERNS.JP_POWER_EM,
  IND_POWER_D: EXPANSION74_PATTERNS.JP_POWER_D,
  IND_POWER_AM: EXPANSION74_PATTERNS.JP_POWER_AM
};

// Brazilian rock and metal. Open tropicalia changes and heavy thrash riffs.
const BRA_PATTERNS = {
  BRA_EM: EXPANSION74_PATTERNS.JP_EM,
  BRA_AM: EXPANSION74_PATTERNS.JP_AM,
  BRA_G: EXPANSION74_PATTERNS.JP_G,
  BRA_D: EXPANSION74_PATTERNS.NWV_D,
  BRA_DM: EXPANSION74_PATTERNS.JP_ALT2,
  BRA_POWER_EM: EXPANSION74_PATTERNS.JP_POWER_EM,
  BRA_POWER_D: EXPANSION74_PATTERNS.JP_POWER_D
};

// Japanese rock and video game or anime metal. Bright hooks and fast power chords.
const JPN_PATTERNS = {
  JPN_EM: EXPANSION74_PATTERNS.JP_EM,
  JPN_D: EXPANSION74_PATTERNS.NWV_D,
  JPN_DM: EXPANSION74_PATTERNS.JP_ALT2,
  JPN_POWER_EM: EXPANSION74_PATTERNS.JP_POWER_EM,
  JPN_POWER_D: EXPANSION74_PATTERNS.JP_POWER_D,
  JPN_POWER_AM: EXPANSION74_PATTERNS.JP_POWER_AM
};

export const EXPANSION75_PATTERNS = {
  ...EXPANSION74_PATTERNS,
  ...PUNK_PATTERNS,
  ...CELT_PATTERNS,
  ...IND_PATTERNS,
  ...BRA_PATTERNS,
  ...JPN_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Classic punk and hardcore
  ['babylons-burning-the-ruts', "Babylon's Burning", 'The Ruts', 'D minor', 176, 4, 'PUNK_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['staring-at-the-rude-boys-the-ruts', 'Staring at the Rude Boys', 'The Ruts', 'A minor', 164, 3, 'PUNK_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['we-are-the-league-anti-nowhere-league', 'We Are the League', 'Anti-Nowhere League', 'D minor', 160, 4, 'PUNK_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['i-hate-people-anti-nowhere-league', 'I Hate People', 'Anti-Nowhere League', 'E minor', 168, 4, 'PUNK_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['young-til-i-die-7-seconds', "Young 'Til I Die", '7 Seconds', 'G major', 170, 3, 'PUNK_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['walk-together-rock-together-7-seconds', 'Walk Together, Rock Together', '7 Seconds', 'D major', 160, 2, 'PUNK_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['what-happened-h2o', 'What Happened?', 'H2O', 'D major', 180, 3, 'PUNK_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['faster-than-the-world-h2o', 'Faster Than the World', 'H2O', 'E minor', 190, 3, 'PUNK_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['one-chord-wonders-the-adverts', 'One Chord Wonders', 'The Adverts', 'D major', 150, 2, 'PUNK_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['gary-gilmores-eyes-the-adverts', "Gary Gilmore's Eyes", 'The Adverts', 'A minor', 176, 3, 'PUNK_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['17-years-of-hell-the-partisans', '17 Years of Hell', 'The Partisans', 'E minor', 170, 4, 'PUNK_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['police-story-the-partisans', 'Police Story', 'The Partisans', 'D minor', 180, 4, 'PUNK_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['someones-gonna-die-blitz', "Someone's Gonna Die", 'Blitz', 'E minor', 175, 4, 'PUNK_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['never-give-up-blitz', 'Never Give Up', 'Blitz', 'A minor', 165, 4, 'PUNK_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['ready-to-fight-negative-approach', 'Ready to Fight', 'Negative Approach', 'D minor', 190, 4, 'PUNK_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['tied-down-negative-approach', 'Tied Down', 'Negative Approach', 'E minor', 185, 4, 'PUNK_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['degenerated-reagan-youth', 'Degenerated', 'Reagan Youth', 'D major', 170, 3, 'PUNK_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['new-aryans-reagan-youth', 'New Aryans', 'Reagan Youth', 'A minor', 168, 3, 'PUNK_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['code-blue-tsol', 'Code Blue', 'TSOL', 'E minor', 180, 4, 'PUNK_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['abolish-government-tsol', 'Abolish Government', 'TSOL', 'A minor', 185, 4, 'PUNK_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],

  // Celtic punk and folk punk
  ['rocky-road-to-dublin-fiddlers-green', 'Rocky Road to Dublin', "Fiddler's Green", 'E minor', 152, 3, 'CELT_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['blarney-roses-fiddlers-green', 'Blarney Roses', "Fiddler's Green", 'G major', 140, 3, 'CELT_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['green-blood-the-oreillys-and-the-paddyhats', 'Green Blood', "The O'Reillys and the Paddyhats", 'E minor', 150, 4, 'CELT_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['circus-of-fools-the-oreillys-and-the-paddyhats', 'Circus of Fools', "The O'Reillys and the Paddyhats", 'A minor', 148, 4, 'CELT_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['trouble-on-oxford-street-skinny-lister', 'Trouble on Oxford Street', 'Skinny Lister', 'G major', 150, 3, 'CELT_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['this-city-skinny-lister', 'This City', 'Skinny Lister', 'D major', 138, 3, 'CELT_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['the-colours-the-men-they-couldnt-hang', 'The Colours', "The Men They Couldn't Hang", 'E minor', 132, 3, 'CELT_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['ghosts-of-cable-street-the-men-they-couldnt-hang', 'Ghosts of Cable Street', "The Men They Couldn't Hang", 'A minor', 148, 4, 'CELT_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['james-connolly-black-47', 'James Connolly', 'Black 47', 'D major', 140, 3, 'CELT_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['big-fellah-black-47', 'Big Fellah', 'Black 47', 'E minor', 150, 4, 'CELT_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['the-price-of-rice-beans-on-toast', 'The Price of Rice', 'Beans on Toast', 'G major', 120, 2, 'CELT_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['watching-the-world-go-by-beans-on-toast', 'Watching the World Go By', 'Beans on Toast', 'D major', 116, 2, 'CELT_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['misanthropic-drunken-loner-days-n-daze', 'Misanthropic Drunken Loner', 'Days N Daze', 'A minor', 190, 4, 'CELT_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['call-in-the-coroner-days-n-daze', 'Call in the Coroner', 'Days N Daze', 'D minor', 180, 4, 'CELT_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['brave-as-a-noun-ajj', 'Brave as a Noun', 'AJJ', 'G major', 140, 3, 'CELT_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['people-ii-the-reckoning-ajj', 'People II: The Reckoning', 'AJJ', 'D major', 168, 3, 'CELT_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['your-heart-is-a-muscle-the-size-of-your-fist-ramshackle-glory', 'Your Heart Is a Muscle the Size of Your Fist', 'Ramshackle Glory', 'G major', 150, 3, 'CELT_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['from-here-to-utopia-ramshackle-glory', 'From Here to Utopia', 'Ramshackle Glory', 'E minor', 144, 3, 'CELT_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['the-hearse-song-harley-poe', 'The Hearse Song', 'Harley Poe', 'D minor', 156, 3, 'CELT_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['transvestites-can-be-cannibals-too-harley-poe', 'Transvestites Can Be Cannibals Too', 'Harley Poe', 'A minor', 164, 4, 'CELT_AM', 'REP88', 'STD_MIX', 'Am F C G'],

  // Industrial rock and electronic metal
  ['metal-machine-music-die-krupps', 'Metal Machine Music', 'Die Krupps', 'E minor', 140, 4, 'IND_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['fatherland-die-krupps', 'Fatherland', 'Die Krupps', 'D minor', 148, 4, 'IND_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['guilty-gravity-kills', 'Guilty', 'Gravity Kills', 'D minor', 128, 3, 'IND_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['enough-gravity-kills', 'Enough', 'Gravity Kills', 'E minor', 132, 3, 'IND_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['suicide-jag-chemlab', 'Suicide Jag', 'Chemlab', 'E minor', 150, 4, 'IND_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['codeine-glue-and-you-chemlab', 'Codeine, Glue and You', 'Chemlab', 'D minor', 142, 4, 'IND_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['skin-16volt', 'Skin', '16Volt', 'A minor', 138, 4, 'IND_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['stitched-16volt', 'Stitched', '16Volt', 'E minor', 146, 4, 'IND_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['stonefist-health', 'Stonefist', 'Health', 'D minor', 124, 3, 'IND_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['crime-health', 'CRIME', 'Health', 'E minor', 130, 3, 'IND_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['access-granted-the-algorithm', 'Access Granted', 'The Algorithm', 'E minor', 160, 4, 'IND_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['trojans-the-algorithm', 'Trojans', 'The Algorithm', 'D minor', 165, 4, 'IND_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['bioactive-sybreed', 'Bioactive', 'Sybreed', 'D minor', 150, 4, 'IND_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['emma-0-sybreed', 'Emma 0', 'Sybreed', 'E minor', 145, 4, 'IND_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['deathbox-mnemic', 'Deathbox', 'Mnemic', 'D minor', 164, 4, 'IND_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['mechanical-spin-phenomena-mnemic', 'Mechanical Spin Phenomena', 'Mnemic', 'E minor', 158, 4, 'IND_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['synthetic-generation-deathstars', 'Synthetic Generation', 'Deathstars', 'A minor', 138, 3, 'IND_POWER_AM', 'REP80', 'STD_POWER', 'Am F C G'],
  ['death-dies-hard-deathstars', 'Death Dies Hard', 'Deathstars', 'E minor', 150, 4, 'IND_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['not-alone-the-browning', 'Not Alone', 'The Browning', 'E minor', 165, 4, 'IND_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['carnage-the-browning', 'Carnage', 'The Browning', 'D minor', 170, 4, 'IND_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Brazilian rock and metal
  ['papai-noel-velho-batuta-garotos-podres', 'Papai Noel Velho Batuta', 'Garotos Podres', 'D minor', 186, 4, 'BRA_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['rock-de-suburbio-garotos-podres', 'Rock de Subúrbio', 'Garotos Podres', 'E minor', 192, 4, 'BRA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['dominios-of-death-vulcano', 'Dominios of Death', 'Vulcano', 'D minor', 180, 4, 'BRA_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['bloody-vengeance-vulcano', 'Bloody Vengeance', 'Vulcano', 'E minor', 185, 4, 'BRA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['agony-korzus', 'Agony', 'Korzus', 'E minor', 170, 4, 'BRA_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['mass-illusion-korzus', 'Mass Illusion', 'Korzus', 'D minor', 175, 4, 'BRA_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['a-minha-menina-os-mutantes', 'A Minha Menina', 'Os Mutantes', 'G major', 120, 3, 'BRA_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['bat-macumba-os-mutantes', 'Bat Macumba', 'Os Mutantes', 'D major', 132, 3, 'BRA_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['mulher-de-fases-raimundos', 'Mulher de Fases', 'Raimundos', 'A minor', 132, 3, 'BRA_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['a-mais-pedida-raimundos', 'A Mais Pedida', 'Raimundos', 'G major', 144, 3, 'BRA_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['anna-julia-los-hermanos', 'Anna Júlia', 'Los Hermanos', 'G major', 128, 2, 'BRA_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['ultimo-romance-los-hermanos', 'Último Romance', 'Los Hermanos', 'D major', 116, 2, 'BRA_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['cedo-ou-tarde-nx-zero', 'Cedo ou Tarde', 'NX Zero', 'E minor', 148, 3, 'BRA_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['razoes-e-emocoes-nx-zero', 'Razões e Emoções', 'NX Zero', 'D major', 144, 3, 'BRA_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['thievery-far-from-alaska', 'Thievery', 'Far From Alaska', 'D minor', 150, 3, 'BRA_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['wolves-far-from-alaska', 'Wolves', 'Far From Alaska', 'E minor', 156, 4, 'BRA_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['histeria-scalene', 'Histeria', 'Scalene', 'E minor', 140, 3, 'BRA_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['sublimacao-scalene', 'Sublimação', 'Scalene', 'D minor', 148, 3, 'BRA_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['6000-dias-boogarins', '6000 Dias', 'Boogarins', 'D major', 118, 2, 'BRA_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['tempo-boogarins', 'Tempo', 'Boogarins', 'G major', 110, 2, 'BRA_G', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Japanese rock and video game or anime metal
  ['crazy-nights-loudness', 'Crazy Nights', 'Loudness', 'E minor', 150, 4, 'JPN_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['heavy-chains-loudness', 'Heavy Chains', 'Loudness', 'D minor', 145, 4, 'JPN_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['gatchaman-no-uta-animetal', 'Gatchaman no Uta', 'Animetal', 'E minor', 180, 4, 'JPN_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['mazinger-z-animetal', 'Mazinger Z', 'Animetal', 'A minor', 176, 4, 'JPN_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['embrace-me-blood-stain-child', 'Embrace Me', 'Blood Stain Child', 'E minor', 160, 4, 'JPN_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['final-sky-blood-stain-child', 'Final Sky', 'Blood Stain Child', 'D minor', 155, 4, 'JPN_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['haruka-kanata-asian-kung-fu-generation', 'Haruka Kanata', 'Asian Kung-Fu Generation', 'E minor', 180, 3, 'JPN_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['rewrite-asian-kung-fu-generation', 'Rewrite', 'Asian Kung-Fu Generation', 'D major', 170, 3, 'JPN_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['d-technolife-uverworld', 'D-Technolife', 'UVERworld', 'D minor', 150, 3, 'JPN_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['core-pride-uverworld', 'CORE PRIDE', 'UVERworld', 'E minor', 155, 4, 'JPN_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['sign-flow', 'Sign', 'FLOW', 'D major', 140, 3, 'JPN_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['re-member-flow', 'Re:member', 'FLOW', 'E minor', 164, 3, 'JPN_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['hunting-for-your-dream-galneryus', 'Hunting for Your Dream', 'Galneryus', 'D minor', 178, 4, 'JPN_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['raise-my-sword-galneryus', 'Raise My Sword', 'Galneryus', 'E minor', 184, 4, 'JPN_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['abnormalize-ling-tosite-sigure', 'Abnormalize', 'Ling Tosite Sigure', 'D minor', 150, 4, 'JPN_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['enigmatic-feeling-ling-tosite-sigure', 'Enigmatic Feeling', 'Ling Tosite Sigure', 'E minor', 156, 4, 'JPN_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['kuusou-mesorogiwi-yousei-teikoku', 'Kuusou Mesorogiwi', 'Yousei Teikoku', 'E minor', 170, 4, 'JPN_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['filament-yousei-teikoku', 'Filament', 'Yousei Teikoku', 'D minor', 164, 4, 'JPN_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['midnights-appointment-hello-sleepwalkers', "Midnight's Appointment", 'Hello Sleepwalkers', 'E minor', 168, 3, 'JPN_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['bloody-mary-hello-sleepwalkers', 'Bloody Mary', 'Hello Sleepwalkers', 'D minor', 160, 3, 'JPN_DM', 'REP88', 'STD_MIX', 'Dm F C G'],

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

export const EXPANSION75_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION75_PATTERNS[pattern];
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

export const EXPANSION75_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
