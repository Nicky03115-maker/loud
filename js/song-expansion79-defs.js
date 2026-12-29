// Catalog definitions for the 100 songs added in the seventy-ninth library
// expansion (song batch 77). Spread across five lanes: Czech and Slovak rock
// and metal (20 songs, 10 bands); Hungarian rock and metal (20 songs, 10
// bands); 1980s AOR and melodic rock (20 songs, 10 bands); funk rock and 90s
// fusion (20 songs, 10 bands); and modern garage rock and blues revival
// (20 songs, 10 bands).
// All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION78_PATTERNS } from './song-expansion78-defs.js';

// Czech and Slovak rock and metal. Open rock strums, punk drive and metal riffs.
const CZS_PATTERNS = {
  CZS_EM: EXPANSION78_PATTERNS.JP_EM,
  CZS_AM: EXPANSION78_PATTERNS.JP_AM,
  CZS_G: EXPANSION78_PATTERNS.JP_G,
  CZS_D: EXPANSION78_PATTERNS.NWV_D,
  CZS_DM: EXPANSION78_PATTERNS.JP_ALT2,
  CZS_POWER_EM: EXPANSION78_PATTERNS.JP_POWER_EM,
  CZS_POWER_DM: EXPANSION78_PATTERNS.JP_POWER_D,
  CZS_POWER_D: EXPANSION78_PATTERNS.JP_POWER_D,
  CZS_POWER_AM: EXPANSION78_PATTERNS.JP_POWER_AM
};

// Hungarian rock and metal. Classic rock strums, big choruses and metal riffs.
const HUN_PATTERNS = {
  HUN_EM: EXPANSION78_PATTERNS.JP_EM,
  HUN_AM: EXPANSION78_PATTERNS.JP_AM,
  HUN_G: EXPANSION78_PATTERNS.JP_G,
  HUN_D: EXPANSION78_PATTERNS.NWV_D,
  HUN_DM: EXPANSION78_PATTERNS.JP_ALT2,
  HUN_POWER_EM: EXPANSION78_PATTERNS.JP_POWER_EM,
  HUN_POWER_DM: EXPANSION78_PATTERNS.JP_POWER_D,
  HUN_POWER_D: EXPANSION78_PATTERNS.JP_POWER_D,
  HUN_POWER_AM: EXPANSION78_PATTERNS.JP_POWER_AM
};

// 1980s AOR and melodic rock. Bright open chords and big chorus strums.
const AOR_PATTERNS = {
  AOR_EM: EXPANSION78_PATTERNS.JP_EM,
  AOR_AM: EXPANSION78_PATTERNS.JP_AM,
  AOR_G: EXPANSION78_PATTERNS.JP_G,
  AOR_D: EXPANSION78_PATTERNS.NWV_D,
  AOR_DM: EXPANSION78_PATTERNS.JP_ALT2,
  AOR_POWER_EM: EXPANSION78_PATTERNS.JP_POWER_EM,
  AOR_POWER_DM: EXPANSION78_PATTERNS.JP_POWER_D,
  AOR_POWER_D: EXPANSION78_PATTERNS.JP_POWER_D,
  AOR_POWER_AM: EXPANSION78_PATTERNS.JP_POWER_AM
};

// Funk rock and 90s fusion. Tight rhythmic strums and punchy power chords.
const FNK_PATTERNS = {
  FNK_EM: EXPANSION78_PATTERNS.JP_EM,
  FNK_AM: EXPANSION78_PATTERNS.JP_AM,
  FNK_G: EXPANSION78_PATTERNS.JP_G,
  FNK_D: EXPANSION78_PATTERNS.NWV_D,
  FNK_DM: EXPANSION78_PATTERNS.JP_ALT2,
  FNK_POWER_EM: EXPANSION78_PATTERNS.JP_POWER_EM,
  FNK_POWER_DM: EXPANSION78_PATTERNS.JP_POWER_D,
  FNK_POWER_D: EXPANSION78_PATTERNS.JP_POWER_D,
  FNK_POWER_AM: EXPANSION78_PATTERNS.JP_POWER_AM
};

// Modern garage rock and blues revival. Raw open strums and tight power chords.
const GAR_PATTERNS = {
  GAR_EM: EXPANSION78_PATTERNS.JP_EM,
  GAR_AM: EXPANSION78_PATTERNS.JP_AM,
  GAR_G: EXPANSION78_PATTERNS.JP_G,
  GAR_D: EXPANSION78_PATTERNS.NWV_D,
  GAR_DM: EXPANSION78_PATTERNS.JP_ALT2,
  GAR_POWER_EM: EXPANSION78_PATTERNS.JP_POWER_EM,
  GAR_POWER_DM: EXPANSION78_PATTERNS.JP_POWER_D,
  GAR_POWER_D: EXPANSION78_PATTERNS.JP_POWER_D,
  GAR_POWER_AM: EXPANSION78_PATTERNS.JP_POWER_AM
};

export const EXPANSION79_PATTERNS = {
  ...EXPANSION78_PATTERNS,
  ...CZS_PATTERNS,
  ...HUN_PATTERNS,
  ...AOR_PATTERNS,
  ...FNK_PATTERNS,
  ...GAR_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Czech and Slovak rock and metal
  ['pohoda-kabat', 'Pohoda', 'Kabát', 'E minor', 140, 3, 'CZS_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['mala-dama-kabat', 'Malá dáma', 'Kabát', 'G major', 132, 3, 'CZS_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['zivot-je-takovej-tri-sestry', 'Život je takovej', 'Tři Sestry', 'D major', 168, 3, 'CZS_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['kovarna-i-tri-sestry', 'Kovárna I.', 'Tři Sestry', 'E minor', 172, 4, 'CZS_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['tabacek-chinaski', 'Tabáček', 'Chinaski', 'G major', 126, 2, 'CZS_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['klara-chinaski', 'Klára', 'Chinaski', 'D major', 130, 2, 'CZS_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['plakala-divokej-bill', 'Plakala', 'Divokej Bill', 'A minor', 144, 3, 'CZS_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['cmelak-divokej-bill', 'Čmelák', 'Divokej Bill', 'G major', 152, 3, 'CZS_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['seherezad-arakain', 'Šeherezád', 'Arakain', 'E minor', 166, 4, 'CZS_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['kamennej-andel-arakain', 'Kamennej anděl', 'Arakain', 'D minor', 156, 4, 'CZS_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['uz-couvam-citron', 'Už couvám', 'Citron', 'A minor', 144, 3, 'CZS_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['zase-dal-citron', 'Zase dál', 'Citron', 'G major', 132, 3, 'CZS_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['dnes-tublatanka', 'Dnes', 'Tublatanka', 'E minor', 138, 3, 'CZS_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['pravda-vitazi-tublatanka', 'Pravda víťazí', 'Tublatanka', 'D major', 146, 3, 'CZS_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['laska-moja-elan', 'Láska moja', 'Elán', 'G major', 120, 2, 'CZS_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['neviem-byt-sam-elan', 'Neviem byť sám', 'Elán', 'D major', 118, 2, 'CZS_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['vlak-horkyze-slize', 'Vlak', 'Horkýže Slíže', 'E minor', 176, 3, 'CZS_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['silny-refren-horkyze-slize', 'Silný refrén', 'Horkýže Slíže', 'D major', 168, 3, 'CZS_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['vianoce-ine-kafe', 'Vianoce', 'Iné Kafe', 'G major', 158, 3, 'CZS_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['uspesne-zapojeni-ine-kafe', 'Úspešne zapojení', 'Iné Kafe', 'A minor', 164, 3, 'CZS_AM', 'REP88', 'STD_MIX', 'Am F C G'],

  // Hungarian rock and metal
  ['ringasd-el-magad-locomotiv-gt', 'Ringasd el magad', 'Locomotiv GT', 'E minor', 112, 3, 'HUN_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['gyere-gyere-ki-a-hegyoldalba-locomotiv-gt', 'Gyere, gyere ki a hegyoldalba', 'Locomotiv GT', 'D major', 124, 3, 'HUN_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['amikor-en-meg-kissrac-voltam-illes', 'Amikor én még kissrác voltam', 'Illés', 'G major', 132, 2, 'HUN_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['little-richard-illes', 'Little Richard', 'Illés', 'D major', 140, 3, 'HUN_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['a-kor-edda-muvek', 'A kör', 'Edda Művek', 'E minor', 128, 3, 'HUN_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['almodtam-egy-vilagot-edda-muvek', 'Álmodtam egy világot', 'Edda Művek', 'D major', 118, 2, 'HUN_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['ketforintos-dal-p-mobil', 'Kétforintos dal', 'P. Mobil', 'E minor', 146, 4, 'HUN_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['utolso-cigaretta-p-mobil', 'Utolsó cigaretta', 'P. Mobil', 'A minor', 132, 3, 'HUN_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['kozeli-helyeken-bikini', 'Közeli helyeken', 'Bikini', 'G major', 136, 3, 'HUN_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['mielott-elmegyek-bikini', 'Mielőtt elmegyek', 'Bikini', 'E minor', 122, 2, 'HUN_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['mennyorszag-tourist-tankcsapda', 'Mennyország tourist', 'Tankcsapda', 'E minor', 158, 4, 'HUN_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['adjon-az-eg-tankcsapda', 'Adjon az ég', 'Tankcsapda', 'A minor', 150, 3, 'HUN_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['ha-az-eletben-kispal-es-a-borz', 'Ha az életben', 'Kispál és a Borz', 'G major', 144, 3, 'HUN_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['husrago-hidvero-kispal-es-a-borz', 'Húsrágó hídverő', 'Kispál és a Borz', 'D major', 150, 3, 'HUN_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['hoppa-quimby', 'Hoppá', 'Quimby', 'A minor', 138, 3, 'HUN_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['hol-volt-hol-nem-volt-quimby', 'Hol volt, hol nem volt', 'Quimby', 'D major', 142, 3, 'HUN_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['a-jel-pokolgep', 'A Jel', 'Pokolgép', 'E minor', 164, 4, 'HUN_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['itelet-helyett-pokolgep', 'Ítélet helyett', 'Pokolgép', 'D minor', 158, 4, 'HUN_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['acelsziv-ossian', 'Acélszív', 'Ossian', 'E minor', 162, 4, 'HUN_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['iteletnap-ossian', 'Ítéletnap', 'Ossian', 'A minor', 156, 4, 'HUN_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],

  // 1980s AOR and melodic rock
  ['forever-young-tyketto', 'Forever Young', 'Tyketto', 'D major', 126, 2, 'AOR_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['wings-tyketto', 'Wings', 'Tyketto', 'E minor', 132, 3, 'AOR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['ill-see-you-in-my-dreams-giant', "I'll See You in My Dreams", 'Giant', 'G major', 124, 3, 'AOR_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['im-a-believer-giant', "I'm a Believer", 'Giant', 'D major', 128, 3, 'AOR_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['when-i-see-you-smile-bad-english', 'When I See You Smile', 'Bad English', 'G major', 100, 2, 'AOR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['price-of-love-bad-english', 'Price of Love', 'Bad English', 'D major', 118, 3, 'AOR_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['naughty-naughty-danger-danger', 'Naughty Naughty', 'Danger Danger', 'E minor', 142, 3, 'AOR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['i-still-think-about-you-danger-danger', 'I Still Think About You', 'Danger Danger', 'G major', 96, 2, 'AOR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['love-has-taken-its-toll-saraya', 'Love Has Taken Its Toll', 'Saraya', 'A minor', 132, 3, 'AOR_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['back-to-the-bullet-saraya', 'Back to the Bullet', 'Saraya', 'E minor', 146, 4, 'AOR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['world-of-promises-treat', 'World of Promises', 'Treat', 'D major', 130, 3, 'AOR_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['get-you-on-the-run-treat', 'Get You on the Run', 'Treat', 'A minor', 136, 3, 'AOR_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['love-cries-stage-dolls', 'Love Cries', 'Stage Dolls', 'G major', 112, 2, 'AOR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['love-dont-bother-me-stage-dolls', "Love Don't Bother Me", 'Stage Dolls', 'E minor', 126, 3, 'AOR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['i-wanna-be-loved-house-of-lords', 'I Wanna Be Loved', 'House of Lords', 'A minor', 124, 3, 'AOR_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['love-dont-lie-house-of-lords', "Love Don't Lie", 'House of Lords', 'E minor', 118, 3, 'AOR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['dont-it-make-ya-feel-headpins', "Don't It Make Ya Feel", 'Headpins', 'E minor', 138, 3, 'AOR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['just-one-more-time-headpins', 'Just One More Time', 'Headpins', 'D major', 132, 3, 'AOR_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['hey-operator-coney-hatch', 'Hey Operator', 'Coney Hatch', 'A minor', 144, 3, 'AOR_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['devils-deck-coney-hatch', "Devil's Deck", 'Coney Hatch', 'E minor', 150, 4, 'AOR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],

  // Funk rock and 90s fusion
  ['baby-love-mothers-finest', 'Baby Love', "Mother's Finest", 'E minor', 112, 3, 'FNK_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['piece-of-the-rock-mothers-finest', 'Piece of the Rock', "Mother's Finest", 'A minor', 126, 3, 'FNK_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['stuntman-24-7-spyz', 'Stuntman', '24-7 Spyz', 'E minor', 148, 4, 'FNK_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['grandma-dynamite-24-7-spyz', 'Grandma Dynamite', '24-7 Spyz', 'A minor', 142, 4, 'FNK_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['if-i-were-a-killer-galactic-cowboys', 'If I Were a Killer', 'Galactic Cowboys', 'D minor', 128, 4, 'FNK_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['im-not-amused-galactic-cowboys', "I'm Not Amused", 'Galactic Cowboys', 'E minor', 136, 4, 'FNK_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['sugar-aint-so-sweet-mind-funk', "Sugar Ain't So Sweet", 'Mind Funk', 'E minor', 124, 3, 'FNK_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['blood-runs-red-mind-funk', 'Blood Runs Red', 'Mind Funk', 'D minor', 132, 4, 'FNK_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dont-call-me-dude-scatterbrain', "Don't Call Me Dude", 'Scatterbrain', 'D major', 164, 4, 'FNK_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['down-with-the-ship-slight-return-scatterbrain', 'Down with the Ship (Slight Return)', 'Scatterbrain', 'E minor', 156, 4, 'FNK_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['veil-of-maya-cynic', 'Veil of Maya', 'Cynic', 'D minor', 140, 4, 'FNK_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['how-could-i-cynic', 'How Could I', 'Cynic', 'E minor', 152, 4, 'FNK_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['mother-man-atheist', 'Mother Man', 'Atheist', 'D minor', 164, 4, 'FNK_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['piece-of-time-atheist', 'Piece of Time', 'Atheist', 'E minor', 158, 4, 'FNK_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['control-and-resistance-watchtower', 'Control and Resistance', 'Watchtower', 'E minor', 176, 4, 'FNK_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['instruments-of-random-murder-watchtower', 'Instruments of Random Murder', 'Watchtower', 'A minor', 168, 4, 'FNK_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['paradigm-shift-liquid-tension-experiment', 'Paradigm Shift', 'Liquid Tension Experiment', 'E minor', 150, 4, 'FNK_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['acid-rain-liquid-tension-experiment', 'Acid Rain', 'Liquid Tension Experiment', 'D minor', 118, 4, 'FNK_POWER_DM', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-sun-road-bozzio-levin-stevens', 'The Sun Road', 'Bozzio Levin Stevens', 'A minor', 104, 4, 'FNK_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['duende-bozzio-levin-stevens', 'Duende', 'Bozzio Levin Stevens', 'E minor', 114, 4, 'FNK_EM', 'REP80', 'STD_MIX', 'Em C G D'],

  // Modern garage rock and blues revival
  ['blue-collar-jane-the-strypes', 'Blue Collar Jane', 'The Strypes', 'E minor', 172, 3, 'GAR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['what-a-shame-the-strypes', 'What a Shame', 'The Strypes', 'D major', 160, 3, 'GAR_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['who-needs-you-the-orwells', 'Who Needs You', 'The Orwells', 'A minor', 168, 3, 'GAR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['mallrats-la-la-la-the-orwells', 'Mallrats (La La La)', 'The Orwells', 'E minor', 158, 3, 'GAR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['north-side-gal-j-d-mcpherson', 'North Side Gal', 'J.D. McPherson', 'G major', 140, 2, 'GAR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['lucky-penny-j-d-mcpherson', 'Lucky Penny', 'J.D. McPherson', 'D major', 132, 2, 'GAR_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['some-place-nick-waterhouse', 'Some Place', 'Nick Waterhouse', 'E minor', 118, 3, 'GAR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['i-can-only-give-you-everything-nick-waterhouse', 'I Can Only Give You Everything', 'Nick Waterhouse', 'A minor', 128, 3, 'GAR_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['i-dont-know-the-sheepdogs', "I Don't Know", 'The Sheepdogs', 'G major', 124, 3, 'GAR_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['feeling-good-the-sheepdogs', 'Feeling Good', 'The Sheepdogs', 'D major', 118, 2, 'GAR_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['lucky-dutch-radio-moscow', 'Lucky Dutch', 'Radio Moscow', 'E minor', 146, 4, 'GAR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['250-miles-radio-moscow', '250 Miles', 'Radio Moscow', 'A minor', 138, 4, 'GAR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['broken-bones-and-pocket-change-st-paul-and-the-broken-bones', 'Broken Bones and Pocket Change', 'St. Paul & The Broken Bones', 'G major', 112, 3, 'GAR_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['flow-with-it-you-got-me-feeling-like-st-paul-and-the-broken-bones', 'Flow with It (You Got Me Feeling Like)', 'St. Paul & The Broken Bones', 'A minor', 108, 3, 'GAR_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['the-south-the-cadillac-three', 'The South', 'The Cadillac Three', 'D major', 104, 3, 'GAR_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['white-lightning-the-cadillac-three', 'White Lightning', 'The Cadillac Three', 'E minor', 110, 3, 'GAR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['take-it-back-the-temperance-movement', 'Take It Back', 'The Temperance Movement', 'E minor', 132, 3, 'GAR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['midnight-black-the-temperance-movement', 'Midnight Black', 'The Temperance Movement', 'A minor', 126, 3, 'GAR_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['chevrolet-van-the-nude-party', 'Chevrolet Van', 'The Nude Party', 'G major', 142, 3, 'GAR_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['water-on-mars-the-nude-party', 'Water on Mars', 'The Nude Party', 'D major', 136, 3, 'GAR_D', 'REP88', 'STD_OPEN', 'D A G'],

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

export const EXPANSION79_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION79_PATTERNS[pattern];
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

export const EXPANSION79_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
