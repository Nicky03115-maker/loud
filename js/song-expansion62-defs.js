// Catalog definitions for the 100 songs added in the sixty-second library
// expansion (song batch 60). Spread across five lanes, ten bands and two songs
// each: Eastern European metal and rock; dark country, gothic folk and murder
// ballads; rock en español; 2000s garage rock revival; and US power metal and
// speed metal 80s to 90s. 31 bands are new to the library and 19 bands add deeper cuts. Every song was checked against
// the full library by title and artist before it was added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chart has
// 11 sections.

import { EXPANSION61_PATTERNS } from './song-expansion61-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION62_PATTERNS = EXPANSION61_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Eastern European metal and rock
  ['flag-of-hate-kreator', 'Flag of Hate', 'Kreator', 'E minor', 196, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['enemy-of-god-kreator', 'Enemy of God', 'Kreator', 'D minor', 188, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['conquer-all-behemoth', 'Conquer All', 'Behemoth', 'E minor', 172, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['ov-fire-and-the-void-behemoth', 'Ov Fire and the Void', 'Behemoth', 'D minor', 164, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['winds-of-creation-decapitated', 'Winds of Creation', 'Decapitated', 'E minor', 188, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['spheres-of-madness-decapitated', 'Spheres of Madness', 'Decapitated', 'D minor', 176, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['dark-age-vader', 'Dark Age', 'Vader', 'E minor', 176, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['sothis-vader', 'Sothis', 'Vader', 'D minor', 184, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['with-hearts-toward-none-i-mgla', 'With Hearts Toward None I', 'Mgła', 'D minor', 132, 3, 'Dm2', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['with-hearts-toward-none-ii-mgla', 'With Hearts Toward None II', 'Mgła', 'E minor', 144, 3, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['yekteniya-i-batushka', 'Yekteniya I', 'Batushka', 'D minor', 112, 3, 'Dm2', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['yekteniya-iii-batushka', 'Yekteniya III', 'Batushka', 'E minor', 120, 3, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['procreation-of-the-wicked-celtic-frost', 'Procreation (Of the Wicked)', 'Celtic Frost', 'D minor', 148, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['dethroned-emperor-celtic-frost', 'Dethroned Emperor', 'Celtic Frost', 'E minor', 156, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['slavsia-rus-arkona', 'Slavsia, Rus!', 'Arkona', 'E minor', 164, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['goi-rode-goi-arkona', 'Goi, Rode, Goi!', 'Arkona', 'D minor', 152, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['geroy-asfalta-aria', 'Geroy Asfalta', 'Aria', 'E minor', 144, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['ulitsa-roz-aria', 'Ulitsa Roz', 'Aria', 'D minor', 136, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['arivederchi-zemfira', 'Arivederchi', 'Zemfira', 'E minor', 128, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['iskala-zemfira', 'Iskala', 'Zemfira', 'A minor', 116, 2, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],

  // Dark country, gothic folk and murder ballads
  ['folsom-prison-blues-johnny-cash', 'Folsom Prison Blues', 'Johnny Cash', 'G major', 104, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['i-walk-the-line-johnny-cash', 'I Walk the Line', 'Johnny Cash', 'A major', 104, 2, 'A2', 'REP80', 'STD_OPEN', 'A D E A'],
  ['red-right-hand-nick-cave-and-the-bad-seeds', 'Red Right Hand', 'Nick Cave and the Bad Seeds', 'D minor', 96, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-mercy-seat-nick-cave-and-the-bad-seeds', 'The Mercy Seat', 'Nick Cave and the Bad Seeds', 'E minor', 104, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['gods-away-on-business-tom-waits', "God's Away on Business", 'Tom Waits', 'D minor', 108, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['way-down-in-the-hole-tom-waits', 'Way Down in the Hole', 'Tom Waits', 'E minor', 88, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['black-soul-choir-16-horsepower', 'Black Soul Choir', '16 Horsepower', 'D minor', 112, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['american-wheeze-16-horsepower', 'American Wheeze', '16 Horsepower', 'E minor', 96, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-beautiful-axe-wovenhand', 'The Beautiful Axe', 'Wovenhand', 'D minor', 92, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['sparrow-falls-wovenhand', 'Sparrow Falls', 'Wovenhand', 'E minor', 88, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['far-from-any-road-the-handsome-family', 'Far from Any Road', 'The Handsome Family', 'A minor', 96, 2, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['weightless-again-the-handsome-family', 'Weightless Again', 'The Handsome Family', 'G major', 92, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['brother-murder-by-death', 'Brother', 'Murder by Death', 'D minor', 124, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['good-morning-magpie-murder-by-death', 'Good Morning, Magpie', 'Murder by Death', 'E minor', 116, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['down-to-rest-odeath', 'Down to Rest', "O'Death", 'A minor', 132, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['grey-sun-odeath', 'Grey Sun', "O'Death", 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['old-number-seven-the-devil-makes-three', 'Old Number Seven', 'The Devil Makes Three', 'G major', 144, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['do-wrong-right-the-devil-makes-three', 'Do Wrong Right', 'The Devil Makes Three', 'A minor', 132, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['my-own-way-bridge-city-sinners', 'My Own Way', 'Bridge City Sinners', 'D minor', 148, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-fear-bridge-city-sinners', 'The Fear', 'Bridge City Sinners', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Rock en español
  ['en-la-ciudad-de-la-furia-soda-stereo', 'En la Ciudad de la Furia', 'Soda Stereo', 'A minor', 124, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['cuando-pase-el-temblor-soda-stereo', 'Cuando Pase el Temblor', 'Soda Stereo', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['vasos-vacios-los-fabulosos-cadillacs', 'Vasos Vacíos', 'Los Fabulosos Cadillacs', 'D minor', 148, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['mi-columna-vertebral-los-fabulosos-cadillacs', 'Mi Columna Vertebral', 'Los Fabulosos Cadillacs', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['no-dejes-que-caifanes', 'No Dejes Que...', 'Caifanes', 'A minor', 118, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['matenme-porque-me-muero-caifanes', 'Mátenme Porque Me Muero', 'Caifanes', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['en-el-muelle-de-san-blas-mana', 'En el Muelle de San Blas', 'Maná', 'G major', 108, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['clavado-en-un-bar-mana', 'Clavado en un Bar', 'Maná', 'D major', 128, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['la-chispa-adecuada-heroes-del-silencio', 'La Chispa Adecuada', 'Héroes del Silencio', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['el-mar-no-cesa-heroes-del-silencio', 'El Mar No Cesa', 'Héroes del Silencio', 'D minor', 132, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['chilanga-banda-cafe-tacvba', 'Chilanga Banda', 'Café Tacvba', 'E minor', 104, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['las-flores-cafe-tacvba', 'Las Flores', 'Café Tacvba', 'D major', 124, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['muevan-las-industrias-los-prisioneros', 'Muevan las Industrias', 'Los Prisioneros', 'A minor', 148, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['we-are-sudamerican-rockers-los-prisioneros', 'We Are Sudamerican Rockers', 'Los Prisioneros', 'E minor', 156, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['irresponsables-babasonicos', 'Irresponsables', 'Babasónicos', 'D minor', 136, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['putita-babasonicos', 'Putita', 'Babasónicos', 'A minor', 144, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['lamento-boliviano-enanitos-verdes', 'Lamento Boliviano', 'Enanitos Verdes', 'E minor', 104, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['la-muralla-verde-enanitos-verdes', 'La Muralla Verde', 'Enanitos Verdes', 'D minor', 140, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['triste-cancion-el-tri', 'Triste Canción', 'El Tri', 'G major', 112, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['pobre-sonador-el-tri', 'Pobre Soñador', 'El Tri', 'D major', 120, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],

  // 2000s garage rock revival
  ['ball-and-biscuit-the-white-stripes', 'Ball and Biscuit', 'The White Stripes', 'E minor', 144, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['my-doorbell-the-white-stripes', 'My Doorbell', 'The White Stripes', 'D major', 124, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['is-this-it-the-strokes', 'Is This It', 'The Strokes', 'E minor', 156, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-end-has-no-end-the-strokes', 'The End Has No End', 'The Strokes', 'D minor', 148, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['try-it-again-the-hives', 'Try It Again', 'The Hives', 'E minor', 172, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['a-little-more-for-little-you-the-hives', 'A Little More for Little You', 'The Hives', 'D minor', 164, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['maps-yeah-yeah-yeahs', 'Maps', 'Yeah Yeah Yeahs', 'A minor', 120, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['heads-will-roll-yeah-yeah-yeahs', 'Heads Will Roll', 'Yeah Yeah Yeahs', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['cmon-cmon-the-von-bondies', "C'mon C'mon", 'The Von Bondies', 'E minor', 164, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['lack-of-communication-the-von-bondies', 'Lack of Communication', 'The Von Bondies', 'D minor', 156, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['love-in-a-trashcan-the-raveonettes', 'Love in a Trashcan', 'The Raveonettes', 'E minor', 128, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['attack-of-the-ghost-riders-the-raveonettes', 'Attack of the Ghost Riders', 'The Raveonettes', 'D minor', 136, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['cha-cha-twist-the-detroit-cobras', 'Cha Cha Twist', 'The Detroit Cobras', 'E minor', 144, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['breakaway-the-detroit-cobras', 'Breakaway', 'The Detroit Cobras', 'D major', 136, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['danger-high-voltage-electric-six', 'Danger! High Voltage', 'Electric Six', 'D minor', 148, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['gay-bar-electric-six', 'Gay Bar', 'Electric Six', 'E minor', 160, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['formed-a-band-art-brut', 'Formed a Band', 'Art Brut', 'E minor', 168, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['emily-kane-art-brut', 'Emily Kane', 'Art Brut', 'D major', 152, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['22-grand-job-the-rakes', '22 Grand Job', 'The Rakes', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['retreat-the-rakes', 'Retreat', 'The Rakes', 'D minor', 152, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // US power metal and speed metal 80s to 90s
  ['battlefield-blind-guardian', 'Battlefield', 'Blind Guardian', 'E minor', 176, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['journey-through-the-dark-blind-guardian', 'Journey Through the Dark', 'Blind Guardian', 'D minor', 168, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['burning-times-iced-earth', 'Burning Times', 'Iced Earth', 'D minor', 148, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-coming-curse-iced-earth', 'The Coming Curse', 'Iced Earth', 'E minor', 156, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-heart-collector-nevermore', 'The Heart Collector', 'Nevermore', 'D minor', 136, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['enemies-of-reality-nevermore', 'Enemies of Reality', 'Nevermore', 'E minor', 148, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['eden-lies-obscured-sanctuary', 'Eden Lies Obscured', 'Sanctuary', 'D minor', 156, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['future-tense-sanctuary', 'Future Tense', 'Sanctuary', 'E minor', 164, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-dark-metal-church', 'The Dark', 'Metal Church', 'E minor', 148, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['fake-healer-metal-church', 'Fake Healer', 'Metal Church', 'D minor', 160, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['edge-of-thorns-savatage', 'Edge of Thorns', 'Savatage', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['chance-savatage', 'Chance', 'Savatage', 'D minor', 140, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['somewhere-out-in-space-gamma-ray', 'Somewhere Out in Space', 'Gamma Ray', 'E minor', 152, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['anywhere-in-the-galaxy-gamma-ray', 'Anywhere in the Galaxy', 'Gamma Ray', 'D minor', 164, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['warrior-riot', 'Warrior', 'Riot', 'E minor', 168, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['thundersteel-riot', 'Thundersteel', 'Riot', 'D minor', 176, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['licensed-to-kill-jag-panzer', 'Licensed to Kill', 'Jag Panzer', 'E minor', 160, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['harder-than-steel-jag-panzer', 'Harder Than Steel', 'Jag Panzer', 'D minor', 168, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['under-jolly-roger-running-wild', 'Under Jolly Roger', 'Running Wild', 'E minor', 148, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['port-royal-running-wild', 'Port Royal', 'Running Wild', 'D minor', 156, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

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

export const EXPANSION62_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION62_PATTERNS[pattern];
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

export const EXPANSION62_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
