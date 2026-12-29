// Catalog definitions for the 100 songs added in the thirty-ninth library
// expansion (song batch 37). Spread across five lanes, ten bands and two songs
// each: djent and modern prog metal; 90s women-fronted alternative and pop
// rock; 60s garage and psychedelic rock; 80s underground heavy and thrash;
// and Latin rock. 43 bands are new to the library, including
// Volumes, Textures, Skyharbor, Intervals, Plini, Chon, Fiona Apple, Sheryl Crow, Meredith Brooks, Jewel, Natalie Merchant, The Cardigans, Sixpence None the Richer, Lisa Loeb, Tracy Chapman, Tori Amos, The Byrds, Buffalo Springfield, Love, The Zombies, The Animals, The Yardbirds, Jefferson Airplane, Grateful Dead, Small Faces, The Troggs, Armored Saint, Helstar, Cirith Ungol, Liege Lord, Sanctuary, Dark Angel, Hirax, Soda Stereo, Maná, Café Tacvba, Caifanes, Héroes del Silencio, La Ley, Los Prisioneros, Aterciopelados, Los Fabulosos Cadillacs, Rata Blanca.
// Every song was checked against the full library by title and artist before it
// was added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chart has 11 sections.

import { EXPANSION38_PATTERNS } from './song-expansion38-defs.js';

// Same 11-section progression shapes as the previous expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION39_PATTERNS = EXPANSION38_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Djent and modern prog metal
  ['future-breed-machine-meshuggah', 'Future Breed Machine', 'Meshuggah', 'E minor', 112, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['rational-gaze-meshuggah', 'Rational Gaze', 'Meshuggah', 'E minor', 150, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['the-bad-thing-periphery', 'The Bad Thing', 'Periphery', 'D minor', 130, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['luck-as-a-constant-periphery', 'Luck as a Constant', 'Periphery', 'D minor', 160, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['the-woven-web-animals-as-leaders', 'The Woven Web', 'Animals as Leaders', 'E minor', 145, 4, 'EmP2', 'REP88', 'ORIG_LOW_POWER', 'Em G D A'],
  ['tempting-time-animals-as-leaders', 'Tempting Time', 'Animals as Leaders', 'E minor', 160, 4, 'EmP3', 'REP88', 'ORIG_LOW_POWER', 'Em G D A'],
  ['cursed-to-die-lorna-shore', 'Cursed to Die', 'Lorna Shore', 'D minor', 160, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['of-the-abyss-lorna-shore', 'Of the Abyss', 'Lorna Shore', 'D minor', 180, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['the-mixture-volumes', 'The Mixture', 'Volumes', 'D minor', 140, 4, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['wormholes-volumes', 'Wormholes', 'Volumes', 'E minor', 145, 4, 'EmP3', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['reaching-home-textures', 'Reaching Home', 'Textures', 'E minor', 150, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['regenesis-textures', 'Regenesis', 'Textures', 'D minor', 165, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['guiding-light-skyharbor', 'Guiding Light', 'Skyharbor', 'E minor', 130, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['evolution-skyharbor', 'Evolution', 'Skyharbor', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['mata-mars-intervals', 'Mata Mars', 'Intervals', 'D minor', 140, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['libra-intervals', 'Libra', 'Intervals', 'E minor', 150, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['handmade-cities-plini', 'Handmade Cities', 'Plini', 'E minor', 110, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['electric-sunrise-plini', 'Electric Sunrise', 'Plini', 'G major', 120, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['bubble-dream-chon', 'Bubble Dream', 'Chon', 'G major', 140, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['pitch-dark-chon', 'Pitch Dark', 'Chon', 'D major', 130, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // 90s women-fronted alternative and pop rock
  ['criminal-fiona-apple', 'Criminal', 'Fiona Apple', 'D minor', 104, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['paper-bag-fiona-apple', 'Paper Bag', 'Fiona Apple', 'D minor', 92, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['if-it-makes-you-happy-sheryl-crow', 'If It Makes You Happy', 'Sheryl Crow', 'G major', 100, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['strong-enough-sheryl-crow', 'Strong Enough', 'Sheryl Crow', 'D major', 124, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['bitch-meredith-brooks', 'Bitch', 'Meredith Brooks', 'E major', 132, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['what-would-happen-meredith-brooks', 'What Would Happen', 'Meredith Brooks', 'G major', 116, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['who-will-save-your-soul-jewel', 'Who Will Save Your Soul', 'Jewel', 'G major', 104, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['foolish-games-jewel', 'Foolish Games', 'Jewel', 'C major', 76, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['carnival-natalie-merchant', 'Carnival', 'Natalie Merchant', 'C major', 116, 2, 'C2', 'REP80', 'STD_MIX', 'C G Am F'],
  ['kind-and-generous-natalie-merchant', 'Kind & Generous', 'Natalie Merchant', 'G major', 104, 2, 'G3', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['lovefool-the-cardigans', 'Lovefool', 'The Cardigans', 'A major', 112, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['my-favourite-game-the-cardigans', 'My Favourite Game', 'The Cardigans', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['kiss-me-sixpence-none-the-richer', 'Kiss Me', 'Sixpence None the Richer', 'D major', 100, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G A'],
  ['breathe-your-name-sixpence-none-the-richer', 'Breathe Your Name', 'Sixpence None the Richer', 'G major', 120, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['stay-i-missed-you-lisa-loeb', 'Stay (I Missed You)', 'Lisa Loeb', 'G major', 108, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['do-you-sleep-lisa-loeb', 'Do You Sleep?', 'Lisa Loeb', 'C major', 116, 2, 'C3', 'REP80', 'STD_MIX', 'C G Am F'],
  ['fast-car-tracy-chapman', 'Fast Car', 'Tracy Chapman', 'C major', 104, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['give-me-one-reason-tracy-chapman', 'Give Me One Reason', 'Tracy Chapman', 'G major', 100, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['cornflake-girl-tori-amos', 'Cornflake Girl', 'Tori Amos', 'A minor', 132, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['silent-all-these-years-tori-amos', 'Silent All These Years', 'Tori Amos', 'D minor', 84, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],

  // 60s garage and psychedelic rock
  ['mr-tambourine-man-the-byrds', 'Mr. Tambourine Man', 'The Byrds', 'D major', 124, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G A'],
  ['eight-miles-high-the-byrds', 'Eight Miles High', 'The Byrds', 'A minor', 134, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['for-what-its-worth-buffalo-springfield', "For What It's Worth", 'Buffalo Springfield', 'E minor', 100, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['mr-soul-buffalo-springfield', 'Mr. Soul', 'Buffalo Springfield', 'G major', 132, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['alone-again-or-love', 'Alone Again Or', 'Love', 'A major', 116, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['seven-and-seven-is-love', 'Seven and Seven Is', 'Love', 'E minor', 156, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['shes-not-there-the-zombies', "She's Not There", 'The Zombies', 'A minor', 132, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['time-of-the-season-the-zombies', 'Time of the Season', 'The Zombies', 'E minor', 116, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-house-of-the-rising-sun-the-animals', 'The House of the Rising Sun', 'The Animals', 'A minor', 80, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['dont-let-me-be-misunderstood-the-animals', "Don't Let Me Be Misunderstood", 'The Animals', 'A minor', 116, 2, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['heart-full-of-soul-the-yardbirds', 'Heart Full of Soul', 'The Yardbirds', 'G major', 136, 3, 'G3', 'REP80', 'STD_MIX', 'G D Em C'],
  ['shapes-of-things-the-yardbirds', 'Shapes of Things', 'The Yardbirds', 'A minor', 136, 3, 'Am3', 'REP80', 'STD_MIX', 'Am F C G'],
  ['comin-back-to-me-jefferson-airplane', "Comin' Back to Me", 'Jefferson Airplane', 'D major', 104, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['volunteers-jefferson-airplane', 'Volunteers', 'Jefferson Airplane', 'A major', 128, 2, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['friend-of-the-devil-grateful-dead', 'Friend of the Devil', 'Grateful Dead', 'G major', 112, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['ripple-grateful-dead', 'Ripple', 'Grateful Dead', 'G major', 104, 2, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['itchycoo-park-small-faces', 'Itchycoo Park', 'Small Faces', 'G major', 116, 2, 'G3', 'REP80', 'STD_MIX', 'G D Em C'],
  ['all-or-nothing-small-faces', 'All or Nothing', 'Small Faces', 'A major', 140, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['wild-thing-the-troggs', 'Wild Thing', 'The Troggs', 'A major', 132, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['love-is-all-around-the-troggs', 'Love Is All Around', 'The Troggs', 'G major', 116, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],

  // 80s underground heavy and thrash
  ['the-hunt-death-angel', 'The Hunt', 'Death Angel', 'D minor', 180, 4, 'DmP3', 'REP88', 'EB_POWER', 'Dm F C G'],
  ['mistress-of-pain-death-angel', 'Mistress of Pain', 'Death Angel', 'E minor', 168, 4, 'EmP2', 'REP88', 'EB_POWER', 'Em G D A'],
  ['the-years-of-decay-overkill', 'The Years of Decay', 'Overkill', 'E minor', 140, 4, 'EmP2', 'REP88', 'EB_POWER', 'Em G D A'],
  ['in-union-we-stand-overkill', 'In Union We Stand', 'Overkill', 'D minor', 160, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['perilous-nation-testament', 'Perilous Nation', 'Testament', 'E minor', 176, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['sins-of-omission-testament', 'Sins of Omission', 'Testament', 'D minor', 180, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['march-of-the-saint-armored-saint', 'March of the Saint', 'Armored Saint', 'E minor', 142, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['can-u-deliver-armored-saint', 'Can U Deliver', 'Armored Saint', 'A minor', 152, 4, 'AmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  ['baptized-in-blood-helstar', 'Baptized in Blood', 'Helstar', 'E minor', 172, 4, 'EmP3', 'REP88', 'EB_POWER', 'Em G D A'],
  ['to-sleep-perchance-to-scream-helstar', 'To Sleep, Perchance to Scream', 'Helstar', 'D minor', 182, 4, 'DmP2', 'REP88', 'EB_POWER', 'Dm F C G'],
  ['frost-and-fire-cirith-ungol', 'Frost and Fire', 'Cirith Ungol', 'D minor', 148, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['king-of-the-dead-cirith-ungol', 'King of the Dead', 'Cirith Ungol', 'E minor', 140, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['master-control-liege-lord', 'Master Control', 'Liege Lord', 'E minor', 176, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['fear-itself-liege-lord', 'Fear Itself', 'Liege Lord', 'D minor', 168, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['battle-angels-sanctuary', 'Battle Angels', 'Sanctuary', 'E minor', 178, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['into-the-mirror-black-sanctuary', 'Into the Mirror Black', 'Sanctuary', 'D minor', 160, 4, 'DmP', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['darkness-descends-dark-angel', 'Darkness Descends', 'Dark Angel', 'D minor', 200, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['merciless-death-dark-angel', 'Merciless Death', 'Dark Angel', 'E minor', 192, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['raging-violence-hirax', 'Raging Violence', 'Hirax', 'A minor', 198, 4, 'AmP2', 'REP88', 'STD_POWER', 'Am F C G'],
  ['bombs-of-death-hirax', 'Bombs of Death', 'Hirax', 'E minor', 186, 4, 'EmP', 'REP88', 'STD_POWER', 'Em G D A'],

  // Latin rock
  ['de-musica-ligera-soda-stereo', 'De Música Ligera', 'Soda Stereo', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['persiana-americana-soda-stereo', 'Persiana Americana', 'Soda Stereo', 'D major', 136, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['oye-mi-amor-mana', 'Oye Mi Amor', 'Maná', 'D major', 126, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G A'],
  ['rayando-el-sol-mana', 'Rayando el Sol', 'Maná', 'G major', 120, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['eres-cafe-tacvba', 'Eres', 'Café Tacvba', 'G major', 96, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['la-ingrata-cafe-tacvba', 'La Ingrata', 'Café Tacvba', 'A minor', 138, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['afuera-caifanes', 'Afuera', 'Caifanes', 'E minor', 132, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['la-negra-tomasa-caifanes', 'La Negra Tomasa', 'Caifanes', 'D minor', 108, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['entre-dos-tierras-heroes-del-silencio', 'Entre Dos Tierras', 'Héroes del Silencio', 'D minor', 120, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['maldito-duende-heroes-del-silencio', 'Maldito Duende', 'Héroes del Silencio', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['el-duelo-la-ley', 'El Duelo', 'La Ley', 'A minor', 112, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['aqui-la-ley', 'Aquí', 'La Ley', 'D major', 124, 2, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['el-baile-de-los-que-sobran-los-prisioneros', 'El Baile de los Que Sobran', 'Los Prisioneros', 'A minor', 124, 2, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['tren-al-sur-los-prisioneros', 'Tren al Sur', 'Los Prisioneros', 'G major', 116, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['bolero-falaz-aterciopelados', 'Bolero Falaz', 'Aterciopelados', 'A minor', 124, 3, 'Am3', 'REP80', 'STD_MIX', 'Am F C G'],
  ['el-estuche-aterciopelados', 'El Estuche', 'Aterciopelados', 'D minor', 132, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['matador-los-fabulosos-cadillacs', 'Matador', 'Los Fabulosos Cadillacs', 'E minor', 128, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['calaveras-y-diablitos-los-fabulosos-cadillacs', 'Calaveras y Diablitos', 'Los Fabulosos Cadillacs', 'A minor', 112, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['mujer-amante-rata-blanca', 'Mujer Amante', 'Rata Blanca', 'D minor', 86, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['la-leyenda-del-hada-y-el-mago-rata-blanca', 'La Leyenda del Hada y el Mago', 'Rata Blanca', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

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

export const EXPANSION39_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION39_PATTERNS[pattern];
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

export const EXPANSION39_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
