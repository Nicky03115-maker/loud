// Catalog definitions for the 100 songs added in the forty-ninth library
// expansion (song batch 47). Spread across five lanes, ten bands and two songs
// each: atmospheric black, post-metal and Greek dark metal; African guitar and
// desert blues; 2000s scene and neon pop punk; 70s and 80s classic rock radio;
// and occult and retro rock. 34 bands are new to the library and 16 bands add
// deeper cuts. Every song was checked against the full library by title and
// artist before it was added. Song pages are normal library entries. Chords
// only. No lyrics or words. All songs use standard-tuning shapes so they work
// on an acoustic guitar. Every chart has 11 sections.

import { EXPANSION48_PATTERNS } from './song-expansion48-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION49_PATTERNS = EXPANSION48_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Atmospheric black, post-metal and Greek dark metal
  ['souvenirs-dun-autre-monde-alcest', "Souvenirs d'un autre monde", 'Alcest', 'E minor', 112, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['les-voyages-de-lame-alcest', "Les Voyages de l'âme", 'Alcest', 'D minor', 118, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['dream-house-deafheaven', 'Dream House', 'Deafheaven', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['sunbather-deafheaven', 'Sunbather', 'Deafheaven', 'D major', 132, 4, 'D2', 'REP88', 'STD_MIX', 'D A G'],
  ['vastness-and-sorrow-wolves-in-the-throne-room', 'Vastness and Sorrow', 'Wolves in the Throne Room', 'E minor', 138, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['thuja-magus-imperium-wolves-in-the-throne-room', 'Thuja Magus Imperium', 'Wolves in the Throne Room', 'D minor', 126, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['in-the-shadow-of-our-pale-companion-agalloch', 'In the Shadow of Our Pale Companion', 'Agalloch', 'E minor', 108, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['falling-snow-agalloch', 'Falling Snow', 'Agalloch', 'D minor', 120, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['blood-in-our-wells-drudkh', 'Blood in Our Wells', 'Drudkh', 'D minor', 112, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['furrows-of-gods-drudkh', 'Furrows of Gods', 'Drudkh', 'E minor', 118, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['exercises-in-futility-i-mg-a', 'Exercises in Futility I', 'Mgła', 'E minor', 140, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['age-of-excuse-ii-mg-a', 'Age of Excuse II', 'Mgła', 'D minor', 146, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['fjara-solstafir', 'Fjara', 'Sólstafir', 'E minor', 108, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['hafsol-solstafir', 'Hafsol', 'Sólstafir', 'D minor', 102, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['non-serviam-rotting-christ', 'Non Serviam', 'Rotting Christ', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-sign-of-evil-existence-rotting-christ', 'The Sign of Evil Existence', 'Rotting Christ', 'E minor', 144, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['the-primeval-dark-insomnium', 'The Primeval Dark', 'Insomnium', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['mortal-share-insomnium', 'Mortal Share', 'Insomnium', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['house-of-sleep-amorphis', 'House of Sleep', 'Amorphis', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-bee-amorphis', 'The Bee', 'Amorphis', 'D minor', 132, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // African guitar and desert blues
  ['tamatant-tilay-tinariwen', 'Tamatant Tilay', 'Tinariwen', 'E minor', 112, 2, 'BluesEm', 'REP80', 'STD_MIX', 'Em Am B7 Em'],
  ['cler-achel-tinariwen', 'Cler Achel', 'Tinariwen', 'A minor', 104, 2, 'BluesAm', 'REP80', 'STD_MIX', 'Am F C G'],
  ['savane-ali-farka-toure', 'Savane', 'Ali Farka Touré', 'A minor', 96, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['ai-du-ali-farka-toure', 'Ai Du', 'Ali Farka Touré', 'E major', 88, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['agadez-bombino', 'Agadez', 'Bombino', 'E minor', 116, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['imuhar-bombino', 'Imuhar', 'Bombino', 'D minor', 110, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['afrique-victime-mdou-moctar', 'Afrique Victime', 'Mdou Moctar', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['tarhatazed-mdou-moctar', 'Tarhatazed', 'Mdou Moctar', 'A minor', 132, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['soubor-songhoy-blues', 'Soubor', 'Songhoy Blues', 'G major', 124, 2, 'BluesG', 'REP80', 'STD_MIX', 'G D Em C'],
  ['bamako-songhoy-blues', 'Bamako', 'Songhoy Blues', 'D major', 118, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['sabali-amadou-and-mariam', 'Sabali', 'Amadou & Mariam', 'D minor', 96, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['dimanche-a-bamako-amadou-and-mariam', 'Dimanche à Bamako', 'Amadou & Mariam', 'G major', 108, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['mandjou-salif-keita', 'Mandjou', 'Salif Keita', 'A minor', 100, 2, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['tekere-salif-keita', 'Tekere', 'Salif Keita', 'G major', 112, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['teacher-dont-teach-me-nonsense-fela-kuti', "Teacher Don't Teach Me Nonsense", 'Fela Kuti', 'E minor', 108, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['water-no-get-enemy-fela-kuti', 'Water No Get Enemy', 'Fela Kuti', 'A minor', 104, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['ja-funmi-king-sunny-ade', 'Ja Funmi', 'King Sunny Adé', 'D major', 112, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['synchro-system-king-sunny-ade', 'Synchro System', 'King Sunny Adé', 'G major', 116, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['yekermo-sew-mulatu-astatke', 'Yèkèrmo Sèw', 'Mulatu Astatke', 'E minor', 96, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['tezeta-mulatu-astatke', 'Tezeta', 'Mulatu Astatke', 'D minor', 84, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // 2000s scene and neon pop punk
  ['memory-sugarcult', 'Memory', 'Sugarcult', 'E major', 148, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['bouncing-off-the-walls-sugarcult', 'Bouncing Off the Walls', 'Sugarcult', 'D major', 164, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['my-favorite-accident-motion-city-soundtrack', 'My Favorite Accident', 'Motion City Soundtrack', 'E major', 148, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['attractive-today-motion-city-soundtrack', 'Attractive Today', 'Motion City Soundtrack', 'G major', 152, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['ever-so-sweet-the-early-november', 'Ever So Sweet', 'The Early November', 'D major', 128, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['i-want-to-hear-you-sad-the-early-november', 'I Want to Hear You Sad', 'The Early November', 'G major', 138, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['punk-rock-princess-something-corporate', 'Punk Rock Princess', 'Something Corporate', 'C major', 148, 2, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['i-woke-up-in-a-car-something-corporate', 'I Woke Up in a Car', 'Something Corporate', 'D major', 140, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['the-mixed-tape-jacks-mannequin', 'The Mixed Tape', "Jack's Mannequin", 'E minor', 144, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['dark-blue-jacks-mannequin', 'Dark Blue', "Jack's Mannequin", 'D major', 132, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['here-in-your-arms-hellogoodbye', 'Here (In Your Arms)', 'Hellogoodbye', 'C major', 130, 2, 'C2', 'REP80', 'STD_MIX', 'C G Am F'],
  ['baby-its-fact-hellogoodbye', "Baby It's Fact", 'Hellogoodbye', 'G major', 138, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['checkmarks-the-academy-is', 'Checkmarks', 'The Academy Is...', 'D major', 148, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['the-phrase-that-pays-the-academy-is', 'The Phrase That Pays', 'The Academy Is...', 'E major', 152, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['the-feel-good-drag-anberlin', 'The Feel Good Drag', 'Anberlin', 'E minor', 164, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['paperthin-hymn-anberlin', 'Paperthin Hymn', 'Anberlin', 'D minor', 152, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-take-over-the-breaks-over-fall-out-boy', 'The Take Over, the Breaks Over', 'Fall Out Boy', 'D minor', 152, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['disloyal-order-of-water-buffaloes-fall-out-boy', 'Disloyal Order of Water Buffaloes', 'Fall Out Boy', 'E minor', 148, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-ballad-of-mona-lisa-panic-at-the-disco', 'The Ballad of Mona Lisa', 'Panic! At The Disco', 'D minor', 128, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['dont-threaten-me-with-a-good-time-panic-at-the-disco', "Don't Threaten Me with a Good Time", 'Panic! At The Disco', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // 70s and 80s classic rock radio
  ['mr-roboto-styx', 'Mr. Roboto', 'Styx', 'D minor', 144, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['suite-madame-blue-styx', 'Suite Madame Blue', 'Styx', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['point-of-know-return-kansas', 'Point of Know Return', 'Kansas', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['play-the-game-tonight-kansas', 'Play the Game Tonight', 'Kansas', 'D major', 132, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['amanda-boston', 'Amanda', 'Boston', 'G major', 116, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['rock-and-roll-band-boston', 'Rock & Roll Band', 'Boston', 'E major', 140, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['rosanna-toto', 'Rosanna', 'Toto', 'G major', 88, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['i-wont-hold-you-back-toto', "I Won't Hold You Back", 'Toto', 'D major', 96, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['cant-fight-this-feeling-reo-speedwagon', "Can't Fight This Feeling", 'REO Speedwagon', 'D major', 104, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['ridin-the-storm-out-reo-speedwagon', "Ridin' the Storm Out", 'REO Speedwagon', 'E minor', 142, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['give-a-little-bit-supertramp', 'Give a Little Bit', 'Supertramp', 'G major', 124, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-logical-song-supertramp', 'The Logical Song', 'Supertramp', 'D minor', 120, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['telephone-line-electric-light-orchestra', 'Telephone Line', 'Electric Light Orchestra', 'E major', 96, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['livin-thing-electric-light-orchestra', "Livin' Thing", 'Electric Light Orchestra', 'C major', 128, 2, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['reelin-in-the-years-steely-dan', "Reelin' in the Years", 'Steely Dan', 'G major', 130, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['rikki-dont-lose-that-number-steely-dan', "Rikki Don't Lose That Number", 'Steely Dan', 'D major', 116, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['cold-as-ice-foreigner', 'Cold as Ice', 'Foreigner', 'D minor', 128, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['hot-blooded-foreigner', 'Hot Blooded', 'Foreigner', 'E minor', 120, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['separate-ways-worlds-apart-journey', 'Separate Ways (Worlds Apart)', 'Journey', 'E minor', 132, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['wheel-in-the-sky-journey', 'Wheel in the Sky', 'Journey', 'D major', 128, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],

  // Occult and retro rock
  ['the-great-god-pan-blood-ceremony', 'The Great God Pan', 'Blood Ceremony', 'D minor', 112, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['oliver-haddo-blood-ceremony', 'Oliver Haddo', 'Blood Ceremony', 'E minor', 118, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['ill-be-your-ghost-the-devils-blood', "I'll Be Your Ghost", "The Devil's Blood", 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-madness-of-the-age-the-devils-blood', 'The Madness of the Age', "The Devil's Blood", 'D minor', 110, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['one-tin-soldier-coven', 'One Tin Soldier', 'Coven', 'D minor', 92, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['white-witch-of-rose-hall-coven', 'White Witch of Rose Hall', 'Coven', 'E minor', 104, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['ghost-digger-lucifer', 'Ghost Digger', 'Lucifer', 'D minor', 136, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['sabbath-truth-lucifer', 'Sabbath Truth', 'Lucifer', 'E minor', 144, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['high-class-woman-blues-pills', 'High Class Woman', 'Blues Pills', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['lady-in-gold-blues-pills', 'Lady in Gold', 'Blues Pills', 'D minor', 124, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['writing-on-the-wall-horisont', 'Writing on the Wall', 'Horisont', 'E minor', 148, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['bad-news-horisont', 'Bad News', 'Horisont', 'D major', 138, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['grey-garden-windhand', 'Grey Garden', 'Windhand', 'D minor', 76, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['two-urns-windhand', 'Two Urns', 'Windhand', 'E minor', 84, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['supernaut-black-sabbath', 'Supernaut', 'Black Sabbath', 'E minor', 148, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['snowblind-black-sabbath', 'Snowblind', 'Black Sabbath', 'D minor', 136, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['relentless-pentagram', 'Relentless', 'Pentagram', 'E minor', 152, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['sign-of-the-wolf-pentagram', 'Sign of the Wolf', 'Pentagram', 'D minor', 142, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['veteran-of-the-psychic-wars-blue-oyster-cult', 'Veteran of the Psychic Wars', 'Blue Oyster Cult', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['career-of-evil-blue-oyster-cult', 'Career of Evil', 'Blue Oyster Cult', 'D minor', 146, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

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

export const EXPANSION49_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION49_PATTERNS[pattern];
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

export const EXPANSION49_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
