// Catalog definitions for the 100 songs added in the forty-sixth library
// expansion (song batch 44). Spread across five lanes, ten bands and two songs
// each: modern country and country rock; jam bands and bluegrass rock;
// symphonic and gothic metal; Latin American metal; and 2010s-2020s indie and
// pop rock. 41 bands are new to the library and 9 bands add deeper cuts.
// Every song was checked against the full library by title and artist before it
// was added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chart has 11 sections.

import { EXPANSION45_PATTERNS } from './song-expansion45-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION46_PATTERNS = EXPANSION45_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Modern country and country rock
  ['one-number-away-luke-combs', 'One Number Away', 'Luke Combs', 'D major', 124, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['beautiful-crazy-luke-combs', 'Beautiful Crazy', 'Luke Combs', 'G major', 88, 1, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['broken-halos-chris-stapleton', 'Broken Halos', 'Chris Stapleton', 'D major', 72, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['you-should-probably-leave-chris-stapleton', 'You Should Probably Leave', 'Chris Stapleton', 'G major', 84, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['drink-in-my-hand-eric-church', 'Drink in My Hand', 'Eric Church', 'G major', 128, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['give-me-back-my-hometown-eric-church', 'Give Me Back My Hometown', 'Eric Church', 'D major', 120, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['whiskey-glasses-morgan-wallen', 'Whiskey Glasses', 'Morgan Wallen', 'G major', 104, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['sand-in-my-boots-morgan-wallen', 'Sand in My Boots', 'Morgan Wallen', 'D major', 120, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['mud-on-the-tires-brad-paisley', 'Mud on the Tires', 'Brad Paisley', 'A major', 132, 3, 'A1', 'REP80', 'STD_MIX', 'A D E'],
  ['shes-everything-brad-paisley', "She's Everything", 'Brad Paisley', 'G major', 104, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['somebody-like-you-keith-urban', 'Somebody Like You', 'Keith Urban', 'E major', 116, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['blue-aint-your-color-keith-urban', "Blue Ain't Your Color", 'Keith Urban', 'A major', 80, 2, 'A1', 'REP80', 'STD_OPEN', 'A D E'],
  ['kerosene-miranda-lambert', 'Kerosene', 'Miranda Lambert', 'E minor', 128, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-house-that-built-me-miranda-lambert', 'The House That Built Me', 'Miranda Lambert', 'G major', 76, 1, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['before-he-cheats-carrie-underwood', 'Before He Cheats', 'Carrie Underwood', 'E minor', 148, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['jesus-take-the-wheel-carrie-underwood', 'Jesus, Take the Wheel', 'Carrie Underwood', 'G major', 76, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['follow-your-arrow-kacey-musgraves', 'Follow Your Arrow', 'Kacey Musgraves', 'G major', 112, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['merry-go-round-kacey-musgraves', "Merry Go 'Round", 'Kacey Musgraves', 'D major', 112, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['chicken-fried-zac-brown-band', 'Chicken Fried', 'Zac Brown Band', 'G major', 176, 3, 'G2', 'REP88', 'STD_MIX', 'G D Em C'],
  ['colder-weather-zac-brown-band', 'Colder Weather', 'Zac Brown Band', 'C major', 76, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],

  // Jam bands and bluegrass rock
  ['mean-ol-wind-died-down-north-mississippi-allstars', "Mean Ol' Wind Died Down", 'North Mississippi Allstars', 'D minor', 98, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['goodbye-baby-north-mississippi-allstars', 'Goodbye Baby', 'North Mississippi Allstars', 'G major', 112, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['aint-nothing-wrong-with-that-robert-randolph', "Ain't Nothing Wrong with That", 'Robert Randolph', 'E major', 118, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['them-changes-robert-randolph', 'Them Changes', 'Robert Randolph', 'D minor', 92, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['sleeping-dog-derek-trucks', 'Sleeping Dog', 'Derek Trucks', 'E minor', 92, 4, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['sahib-teri-bandi-derek-trucks', 'Sahib Teri Bandi', 'Derek Trucks', 'D minor', 110, 4, 'Dm2', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['la-bamba-los-lobos', 'La Bamba', 'Los Lobos', 'C major', 148, 2, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['will-the-wolf-survive-los-lobos', 'Will the Wolf Survive?', 'Los Lobos', 'D major', 128, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['joyful-sound-string-cheese-incident', 'Joyful Sound', 'String Cheese Incident', 'G major', 112, 3, 'G2', 'REP88', 'STD_MIX', 'G D Em C'],
  ['close-your-eyes-string-cheese-incident', 'Close Your Eyes', 'String Cheese Incident', 'D major', 108, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['rebubula-moe', 'Rebubula', 'moe.', 'E minor', 108, 3, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['plane-crash-moe', 'Plane Crash', 'moe.', 'G major', 126, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['in-the-kitchen-umphreys-mcgee', 'In the Kitchen', "Umphrey's McGee", 'D minor', 112, 4, 'Dm2', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['booth-love-umphreys-mcgee', 'Booth Love', "Umphrey's McGee", 'E minor', 118, 4, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['wagon-wheel-old-crow-medicine-show', 'Wagon Wheel', 'Old Crow Medicine Show', 'A major', 148, 2, 'A1', 'REP80', 'STD_OPEN', 'A D E'],
  ['tell-it-to-me-old-crow-medicine-show', 'Tell It to Me', 'Old Crow Medicine Show', 'G major', 164, 3, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['rye-whiskey-punch-brothers', 'Rye Whiskey', 'Punch Brothers', 'G major', 92, 4, 'G1', 'REP88', 'STD_MIX', 'G D Em C'],
  ['movement-and-location-punch-brothers', 'Movement and Location', 'Punch Brothers', 'D minor', 140, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['wait-so-long-trampled-by-turtles', 'Wait So Long', 'Trampled by Turtles', 'E minor', 152, 4, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['wild-animals-trampled-by-turtles', 'Wild Animals', 'Trampled by Turtles', 'G major', 136, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // Symphonic and gothic metal
  ['ravenheart-xandria', 'Ravenheart', 'Xandria', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['valentine-xandria', 'Valentine', 'Xandria', 'D minor', 136, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-path-to-decay-sirenia', 'The Path to Decay', 'Sirenia', 'D minor', 126, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['lost-in-life-sirenia', 'Lost in Life', 'Sirenia', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['angina-tristania', 'Angina', 'Tristania', 'D minor', 108, 4, 'Dm2', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['evenfall-tristania', 'Evenfall', 'Tristania', 'E minor', 112, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['elegy-leaves-eyes', 'Elegy', "Leaves' Eyes", 'D minor', 128, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['my-destiny-leaves-eyes', 'My Destiny', "Leaves' Eyes", 'E minor', 136, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['cassandra-theatre-of-tragedy', 'Cassandra', 'Theatre of Tragedy', 'D minor', 118, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['a-rose-for-the-dead-theatre-of-tragedy', 'A Rose for the Dead', 'Theatre of Tragedy', 'E minor', 104, 3, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['april-rain-delain', 'April Rain', 'Delain', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['we-are-the-others-delain', 'We Are the Others', 'Delain', 'D minor', 138, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['angels-within-temptation', 'Angels', 'Within Temptation', 'D minor', 124, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['raise-your-banner-within-temptation', 'Raise Your Banner', 'Within Temptation', 'E minor', 136, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['cry-for-the-moon-epica', 'Cry for the Moon', 'Epica', 'D minor', 122, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['unchain-utopia-epica', 'Unchain Utopia', 'Epica', 'E minor', 132, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['stargazers-nightwish', 'Stargazers', 'Nightwish', 'D minor', 140, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['sleeping-sun-nightwish', 'Sleeping Sun', 'Nightwish', 'E minor', 110, 3, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['what-you-want-evanescence', 'What You Want', 'Evanescence', 'D minor', 150, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['made-of-stone-evanescence', 'Made of Stone', 'Evanescence', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Latin American metal
  ['carry-on-angra', 'Carry On', 'Angra', 'E minor', 164, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['nova-era-angra', 'Nova Era', 'Angra', 'D minor', 160, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['conquerors-of-armageddon-krisiun', 'Conquerors of Armageddon', 'Krisiun', 'D minor', 196, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['reign-of-terror-krisiun', 'Reign of Terror', 'Krisiun', 'E minor', 188, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['kasai-nervosa', 'Kasai', 'Nervosa', 'E minor', 176, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['perpetual-chaos-nervosa', 'Perpetual Chaos', 'Nervosa', 'D minor', 180, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['from-the-ashes-crypta', 'From the Ashes', 'Crypta', 'D minor', 168, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['starvation-crypta', 'Starvation', 'Crypta', 'E minor', 172, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['matando-gueros-brujeria', 'Matando Güeros', 'Brujeria', 'E minor', 164, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['la-migra-brujeria', 'La Migra', 'Brujeria', 'D minor', 156, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['i-n-r-i-sarcofago', 'I.N.R.I.', 'Sarcofago', 'E minor', 190, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['christs-death-sarcofago', "Christ's Death", 'Sarcofago', 'D minor', 184, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['crucificados-pelo-sistema-ratos-de-porao', 'Crucificados pelo Sistema', 'Ratos de Porao', 'D minor', 168, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['crise-geral-ratos-de-porao', 'Crise Geral', 'Ratos de Porao', 'E minor', 172, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['pandemonium-torture-squad', 'Pandemonium', 'Torture Squad', 'D minor', 156, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['hellbound-torture-squad', 'Hellbound', 'Torture Squad', 'E minor', 170, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['ritual-shaman', 'Ritual', 'Shaman', 'E minor', 148, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['for-tomorrow-shaman', 'For Tomorrow', 'Shaman', 'D minor', 136, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['living-for-the-night-viper', 'Living for the Night', 'Viper', 'D major', 142, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['rebel-maniac-viper', 'Rebel Maniac', 'Viper', 'E minor', 168, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],

  // 2010s-2020s indie and pop rock
  ['somebody-else-the-1975', 'Somebody Else', 'The 1975', 'D major', 106, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['robbers-the-1975', 'Robbers', 'The 1975', 'E minor', 108, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['kathleen-catfish-and-the-bottlemen', 'Kathleen', 'Catfish and the Bottlemen', 'D major', 136, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['cocoon-catfish-and-the-bottlemen', 'Cocoon', 'Catfish and the Bottlemen', 'E minor', 144, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['t-shirt-weather-circa-waves', 'T-Shirt Weather', 'Circa Waves', 'G major', 152, 3, 'G2', 'REP88', 'STD_MIX', 'G D Em C'],
  ['movies-circa-waves', 'Movies', 'Circa Waves', 'D major', 144, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['charlemagne-blossoms', 'Charlemagne', 'Blossoms', 'E minor', 108, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['honey-sweet-blossoms', 'Honey Sweet', 'Blossoms', 'D major', 112, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['fight-on-the-lathums', 'Fight On', 'The Lathums', 'G major', 148, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['how-beautiful-life-can-be-the-lathums', 'How Beautiful Life Can Be', 'The Lathums', 'D major', 120, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['hypersonic-missiles-sam-fender', 'Hypersonic Missiles', 'Sam Fender', 'E major', 152, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['seventeen-going-under-sam-fender', 'Seventeen Going Under', 'Sam Fender', 'D major', 158, 3, 'D2', 'REP88', 'STD_MIX', 'D A G'],
  ['not-nineteen-forever-courteeners', 'Not Nineteen Forever', 'Courteeners', 'E minor', 144, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['are-you-in-love-with-a-notion-courteeners', 'Are You in Love with a Notion?', 'Courteeners', 'D major', 138, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['is-everybody-going-crazy-nothing-but-thieves', 'Is Everybody Going Crazy?', 'Nothing But Thieves', 'E minor', 128, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['particles-nothing-but-thieves', 'Particles', 'Nothing But Thieves', 'D minor', 118, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['daft-pretty-boys-bad-suns', 'Daft Pretty Boys', 'Bad Suns', 'D major', 124, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['cardiac-arrest-bad-suns', 'Cardiac Arrest', 'Bad Suns', 'E major', 144, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['theres-a-honey-pale-waves', "There's a Honey", 'Pale Waves', 'D major', 120, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['kiss-pale-waves', 'Kiss', 'Pale Waves', 'E minor', 136, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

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

export const EXPANSION46_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION46_PATTERNS[pattern];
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

export const EXPANSION46_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
