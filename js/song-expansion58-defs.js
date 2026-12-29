// Catalog definitions for the 100 songs added in the fifty-eighth library
// expansion (song batch 56). Spread across five lanes, ten bands and two songs
// each: modern classic and southern rock 2010s to 2020s; jazz guitar and
// fusion; Brazilian rock and metal; screamo, post-hardcore and noise punk
// 1990s to 2000s; and 80s arena rock and AOR. 21 bands are new to the library and 29 bands add deeper cuts. Every song was checked against
// the full library by title and artist before it was added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chart has
// 11 sections.

import { EXPANSION57_PATTERNS } from './song-expansion57-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION58_PATTERNS = EXPANSION57_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Modern classic and southern rock, 2010s to 2020s
  ['royal-highness-the-struts', 'Royal Highness', 'The Struts', 'G major', 132, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['too-good-at-raising-hell-the-struts', 'Too Good at Raising Hell', 'The Struts', 'A major', 140, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['feral-roots-rival-sons', 'Feral Roots', 'Rival Sons', 'A major', 112, 3, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['sugar-on-the-bone-rival-sons', 'Sugar on the Bone', 'Rival Sons', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['one-horse-town-blackberry-smoke', 'One Horse Town', 'Blackberry Smoke', 'G major', 118, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['aint-much-left-of-me-blackberry-smoke', "Ain't Much Left of Me", 'Blackberry Smoke', 'D major', 110, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['early-morning-shakes-whiskey-myers', 'Early Morning Shakes', 'Whiskey Myers', 'G major', 128, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['where-the-sun-dont-shine-whiskey-myers', "Where the Sun Don't Shine", 'Whiskey Myers', 'D major', 96, 2, 'D3', 'REP80', 'STD_MIX', 'D A G'],
  ['rollin-on-dirty-honey', "Rollin' On", 'Dirty Honey', 'A major', 120, 3, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['another-last-time-dirty-honey', 'Another Last Time', 'Dirty Honey', 'D minor', 108, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['rocking-chair-kaleo', 'Rocking Chair', 'Kaleo', 'G major', 96, 2, 'BluesG', 'REP80', 'STD_MIX', 'G C D G'],
  ['i-cant-go-on-without-you-kaleo', "I Can't Go On Without You", 'Kaleo', 'A minor', 72, 3, 'BluesAm', 'REP80', 'STD_MIX', 'Am F C G'],
  ['danger-in-the-morning-goodbye-june', 'Danger in the Morning', 'Goodbye June', 'E minor', 144, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['liberty-goodbye-june', 'Liberty', 'Goodbye June', 'G major', 132, 3, 'G3', 'REP80', 'STD_MIX', 'G D Em C'],
  ['just-a-man-ayron-jones', 'Just a Man', 'Ayron Jones', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['baptize-me-ayron-jones', 'Baptize Me', 'Ayron Jones', 'D minor', 140, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['flower-power-greta-van-fleet', 'Flower Power', 'Greta Van Fleet', 'A major', 120, 3, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['age-of-man-greta-van-fleet', 'Age of Man', 'Greta Van Fleet', 'G major', 88, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['turn-blue-the-black-keys', 'Turn Blue', 'The Black Keys', 'E minor', 96, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['weight-of-love-the-black-keys', 'Weight of Love', 'The Black Keys', 'D minor', 84, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Jazz guitar and fusion
  ['four-on-six-wes-montgomery', 'Four on Six', 'Wes Montgomery', 'D minor', 168, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['west-coast-blues-wes-montgomery', 'West Coast Blues', 'Wes Montgomery', 'G major', 132, 4, 'BluesG', 'REP80', 'STD_MIX', 'G C D G'],
  ['minor-swing-django-reinhardt', 'Minor Swing', 'Django Reinhardt', 'A minor', 208, 4, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['nuages-django-reinhardt', 'Nuages', 'Django Reinhardt', 'G major', 96, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['blues-for-alican-joe-pass', 'Blues for Alican', 'Joe Pass', 'A minor', 120, 4, 'BluesAm', 'REP80', 'STD_MIX', 'Am F C G'],
  ['for-django-joe-pass', 'For Django', 'Joe Pass', 'G major', 140, 4, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['phase-dance-pat-metheny', 'Phase Dance', 'Pat Metheny', 'A major', 128, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['last-train-home-pat-metheny', 'Last Train Home', 'Pat Metheny', 'G major', 116, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['miles-beyond-john-mclaughlin', 'Miles Beyond', 'John McLaughlin', 'E minor', 156, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['peace-one-john-mclaughlin', 'Peace One', 'John McLaughlin', 'D major', 104, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['breezin-george-benson', "Breezin'", 'George Benson', 'D major', 108, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['affirmation-george-benson', 'Affirmation', 'George Benson', 'C major', 126, 3, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['birdland-weather-report', 'Birdland', 'Weather Report', 'E minor', 156, 4, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['a-remark-you-made-weather-report', 'A Remark You Made', 'Weather Report', 'D minor', 78, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['meeting-of-the-spirits-mahavishnu-orchestra', 'Meeting of the Spirits', 'Mahavishnu Orchestra', 'E minor', 176, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['noonward-race-mahavishnu-orchestra', 'Noonward Race', 'Mahavishnu Orchestra', 'D minor', 184, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['spain-return-to-forever', 'Spain', 'Return to Forever', 'A major', 168, 4, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['the-romantic-warrior-return-to-forever', 'The Romantic Warrior', 'Return to Forever', 'D minor', 132, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['autumn-leaves-jazz-standards', 'Autumn Leaves', 'Jazz Standards', 'A minor', 108, 2, 'Am1', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['fly-me-to-the-moon-jazz-standards', 'Fly Me to the Moon', 'Jazz Standards', 'C major', 120, 2, 'C2', 'REP80', 'STD_OPEN', 'C Am F G'],

  // Brazilian rock and metal
  ['angels-cry-angra', 'Angels Cry', 'Angra', 'E minor', 152, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['spread-your-fire-angra', 'Spread Your Fire', 'Angra', 'D minor', 136, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['reason-shaman', 'Reason', 'Shaman', 'E minor', 144, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['fairy-tale-shaman', 'Fairy Tale', 'Shaman', 'D minor', 112, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['coma-rage-viper', 'Coma Rage', 'Viper', 'E minor', 152, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['soldier-of-fortune-viper', 'Soldier of Fortune', 'Viper', 'D minor', 140, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['down-in-the-gutter-dr-sin', 'Down in the Gutter', 'Dr. Sin', 'A major', 132, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['emotional-catastrophe-dr-sin', 'Emotional Catastrophe', 'Dr. Sin', 'E minor', 144, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['thorns-of-impurity-krisiun', 'Thorns of Impurity', 'Krisiun', 'D minor', 190, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['combustion-inferno-krisiun', 'Combustion Inferno', 'Krisiun', 'E minor', 200, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['steel-lord-on-wheels-hibria', 'Steel Lord on Wheels', 'Hibria', 'E minor', 172, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['tiger-punch-hibria', 'Tiger Punch', 'Hibria', 'D minor', 164, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dias-atras-cpm-22', 'Dias Atrás', 'CPM 22', 'D major', 172, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['um-minuto-para-o-fim-do-mundo-cpm-22', 'Um Minuto para o Fim do Mundo', 'CPM 22', 'G major', 164, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['so-os-loucos-sabem-charlie-brown-jr', 'Só os Loucos Sabem', 'Charlie Brown Jr.', 'G major', 144, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['lugar-ao-sol-charlie-brown-jr', 'Lugar ao Sol', 'Charlie Brown Jr.', 'D major', 136, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['tempo-perdido-legiao-urbana', 'Tempo Perdido', 'Legião Urbana', 'E minor', 152, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['eduardo-e-monica-legiao-urbana', 'Eduardo e Mônica', 'Legião Urbana', 'G major', 132, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['slave-new-world-sepultura', 'Slave New World', 'Sepultura', 'E minor', 148, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['kaiowas-sepultura', 'Kaiowas', 'Sepultura', 'D minor', 104, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Screamo, post-hardcore and noise punk 1990s to 2000s
  ['new-ideas-in-mathematics-orchid', 'New Ideas in Mathematics', 'Orchid', 'E minor', 188, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['chaos-is-me-orchid', 'Chaos Is Me', 'Orchid', 'D minor', 196, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['venus-and-bacchus-saetia', 'Venus and Bacchus', 'Saetia', 'E minor', 160, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['an-open-letter-saetia', 'An Open Letter', 'Saetia', 'D minor', 168, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['in-love-with-an-apparition-pg-99', 'In Love with an Apparition', 'pg.99', 'E minor', 176, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['we-sing-sin-pg-99', 'We Sing Sin', 'pg.99', 'D minor', 152, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['driving-spain-up-a-wall-city-of-caterpillar', 'Driving Spain Up a Wall', 'City of Caterpillar', 'G major', 132, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['a-lust-for-lore-city-of-caterpillar', 'A Lust for Lore', 'City of Caterpillar', 'E minor', 144, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['in-the-nervous-light-of-sunday-circle-takes-the-square', 'In the Nervous Light of Sunday', 'Circle Takes the Square', 'D minor', 160, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['non-objective-portrait-of-karma-circle-takes-the-square', 'Non-Objective Portrait of Karma', 'Circle Takes the Square', 'E minor', 172, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['signals-over-the-air-thursday', 'Signals Over the Air', 'Thursday', 'E minor', 148, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['jet-black-new-year-thursday', 'Jet Black New Year', 'Thursday', 'D minor', 164, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['cosmopolitan-bloodloss-glassjaw', 'Cosmopolitan Bloodloss', 'Glassjaw', 'E minor', 140, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['pretty-lush-glassjaw', 'Pretty Lush', 'Glassjaw', 'D minor', 132, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['liberation-frequency-refused', 'Liberation Frequency', 'Refused', 'E minor', 176, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['the-shape-of-punk-to-come-refused', 'The Shape of Punk to Come', 'Refused', 'D minor', 184, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['a-composer-for-winter-poison-the-well', 'A Composer for Winter', 'Poison the Well', 'E minor', 152, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['botchla-poison-the-well', 'Botchla', 'Poison the Well', 'D minor', 164, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['arcarsenal-at-the-drive-in', 'Arcarsenal', 'At the Drive-In', 'E minor', 168, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['napoleon-solo-at-the-drive-in', 'Napoleon Solo', 'At the Drive-In', 'D minor', 148, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // 80s arena rock and AOR
  ['urgent-foreigner', 'Urgent', 'Foreigner', 'E minor', 112, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['double-vision-foreigner', 'Double Vision', 'Foreigner', 'G major', 124, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['smokin-boston', "Smokin'", 'Boston', 'E major', 124, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['feelin-satisfied-boston', "Feelin' Satisfied", 'Boston', 'G major', 128, 3, 'G3', 'REP80', 'STD_MIX', 'G D Em C'],
  ['roll-with-the-changes-reo-speedwagon', 'Roll with the Changes', 'REO Speedwagon', 'A major', 144, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['time-for-me-to-fly-reo-speedwagon', 'Time for Me to Fly', 'REO Speedwagon', 'G major', 124, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-best-of-times-styx', 'The Best of Times', 'Styx', 'D major', 128, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['lorelei-styx', 'Lorelei', 'Styx', 'A major', 132, 3, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['99-toto', '99', 'Toto', 'A major', 120, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['georgy-porgy-toto', 'Georgy Porgy', 'Toto', 'G major', 108, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['high-on-you-survivor', 'High on You', 'Survivor', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-search-is-over-survivor', 'The Search Is Over', 'Survivor', 'G major', 96, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['dont-tell-me-you-love-me-night-ranger', "Don't Tell Me You Love Me", 'Night Ranger', 'A major', 148, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['when-you-close-your-eyes-night-ranger', 'When You Close Your Eyes', 'Night Ranger', 'D major', 116, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['when-the-children-cry-white-lion', 'When the Children Cry', 'White Lion', 'D major', 72, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G'],
  ['hungry-white-lion', 'Hungry', 'White Lion', 'E minor', 140, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['what-you-give-tesla', 'What You Give', 'Tesla', 'G major', 108, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['mamas-fool-tesla', "Mama's Fool", 'Tesla', 'A major', 120, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['stone-in-love-journey', 'Stone in Love', 'Journey', 'A major', 124, 3, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['lights-journey', 'Lights', 'Journey', 'D major', 104, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G'],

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

export const EXPANSION58_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION58_PATTERNS[pattern];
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

export const EXPANSION58_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
