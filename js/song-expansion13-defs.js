// Catalog definitions for the 100 songs added in the thirteenth library expansion.
// 50 bands, two songs each: 25 bands new to the app and 25 bands with deep cuts.
// The first half adds punk and hardcore classics, thrash, metalcore and rock.
// The second half mixes favourites with bands that have only a few songs so far.
// Misfits, Ramones, The Clash, Sex Pistols, Testament, Shadows Fall, Sleep Token,
// Bad Omens, The Struts, Rival Sons, Greta Van Fleet, Dirty Honey and Mammoth WVH
// were already in the app, so they were skipped or kept for the deep-cut half.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note, with standard tuning and no capo.
// Every chord name used here exists in the chord library with more than one shape.

import { EXPANSION12_PATTERNS } from './song-expansion12-defs.js';

// Same 11-section progression shapes as the twelfth expansion: every chart uses
// all eleven sections in song order.
export const EXPANSION13_PATTERNS = EXPANSION12_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Black Flag (2) — new band
  ['rise-above-black-flag', 'Rise Above', 'Black Flag', 'E minor', 160, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['six-pack-black-flag', 'Six Pack', 'Black Flag', 'D minor', 170, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Dead Kennedys (2) — new band
  ['california-uber-alles', 'California Über Alles', 'Dead Kennedys', 'E minor', 165, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['holiday-in-cambodia', 'Holiday in Cambodia', 'Dead Kennedys', 'D minor', 150, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Circle Jerks (2) — new band
  ['wild-in-the-streets-circle-jerks', 'Wild in the Streets', 'Circle Jerks', 'E minor', 170, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['operation-circle-jerks', 'Operation', 'Circle Jerks', 'D minor', 190, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Buzzcocks (2) — new band
  ['ever-fallen-in-love-buzzcocks', "Ever Fallen in Love (With Someone You Shouldn't've)", 'Buzzcocks', 'D major', 170, 2, 'D2', 'REP80', 'STD_MIX', 'D A G D'],
  ['what-do-i-get-buzzcocks', 'What Do I Get?', 'Buzzcocks', 'E major', 180, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],

  // The Stooges (2) — new band
  ['i-wanna-be-your-dog', 'I Wanna Be Your Dog', 'The Stooges', 'D minor', 120, 2, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['search-and-destroy', 'Search and Destroy', 'The Stooges', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // MC5 (2) — new band
  ['motor-city-is-burning', 'Motor City Is Burning', 'MC5', 'E minor', 140, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['looking-at-you-mc5', 'Looking at You', 'MC5', 'A minor', 150, 3, 'AmP', 'REP80', 'STD_POWER', 'Am C G D'],

  // Exodus (2) — new band
  ['bonded-by-blood-exodus', 'Bonded by Blood', 'Exodus', 'E minor', 180, 4, 'EmP3', 'REP88', 'EB_POWER', 'Em G D A'],
  ['toxic-waltz-exodus', 'Toxic Waltz', 'Exodus', 'D minor', 190, 4, 'DmP3', 'REP88', 'EB_POWER', 'Dm F C G'],

  // Death Angel (2) — new band
  ['kill-as-one-death-angel', 'Kill as One', 'Death Angel', 'E minor', 180, 4, 'EmP2', 'REP88', 'EB_POWER', 'Em G D A'],
  ['seemingly-endless-time', 'Seemingly Endless Time', 'Death Angel', 'D minor', 150, 4, 'DmP3', 'REP88', 'EB_POWER', 'Dm F C G'],

  // Overkill (2) — new band
  ['elimination-overkill', 'Elimination', 'Overkill', 'E minor', 160, 4, 'EmP3', 'REP80', 'EB_POWER', 'Em G D A'],
  ['rotten-to-the-core', 'Rotten to the Core', 'Overkill', 'D minor', 170, 4, 'DmP2', 'REP80', 'EB_POWER', 'Dm F C G'],

  // Annihilator (2) — new band
  ['alison-hell-annihilator', 'Alison Hell', 'Annihilator', 'E minor', 150, 4, 'EmP2', 'REP_LONG', 'STD_POWER', 'Em G D A'],
  ['king-of-the-kill-annihilator', 'King of the Kill', 'Annihilator', 'D minor', 160, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Metal Church (2) — new band
  ['metal-church-metal-church', 'Metal Church', 'Metal Church', 'E minor', 150, 4, 'EmP', 'REP88', 'STD_POWER', 'Em G D A'],
  ['watch-the-children-pray', 'Watch the Children Pray', 'Metal Church', 'D minor', 120, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Suicidal Tendencies (2) — new band
  ['institutionalized-suicidal', 'Institutionalized', 'Suicidal Tendencies', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['you-cant-bring-me-down', "You Can't Bring Me Down", 'Suicidal Tendencies', 'D minor', 140, 3, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Cro-Mags (2) — new band
  ['hard-times-cro-mags', 'Hard Times', 'Cro-Mags', 'E minor', 170, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['we-gotta-know-cro-mags', 'We Gotta Know', 'Cro-Mags', 'D minor', 160, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Agnostic Front (2) — new band
  ['victim-in-pain-agnostic-front', 'Victim in Pain', 'Agnostic Front', 'E minor', 170, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['your-mistake-agnostic-front', 'Your Mistake', 'Agnostic Front', 'D minor', 160, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Sick of It All (2) — new band
  ['scratch-the-surface-soia', 'Scratch the Surface', 'Sick of It All', 'E minor', 160, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['step-down-soia', 'Step Down', 'Sick of It All', 'D minor', 150, 3, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Madball (2) — new band
  ['set-it-off-madball', 'Set It Off', 'Madball', 'E minor', 160, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['hold-it-down-madball', 'Hold It Down', 'Madball', 'D minor', 150, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Terror (2) — new band
  ['overcome-terror', 'Overcome', 'Terror', 'D minor', 170, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['keepers-of-the-faith-terror', 'Keepers of the Faith', 'Terror', 'E minor', 160, 3, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],

  // Hatebreed (2) — new band
  ['i-will-be-heard-hatebreed', 'I Will Be Heard', 'Hatebreed', 'D minor', 170, 4, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['destroy-everything-hatebreed', 'Destroy Everything', 'Hatebreed', 'E minor', 160, 4, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Unearth (2) — new band
  ['zombie-autopilot-unearth', 'Zombie Autopilot', 'Unearth', 'D minor', 180, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['my-will-be-done-unearth', 'My Will Be Done', 'Unearth', 'E minor', 170, 4, 'EmP3', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Chimaira (2) — new band
  ['impossibility-of-reason-chimaira', 'The Impossibility of Reason', 'Chimaira', 'D minor', 160, 4, 'DmP2', 'REP_LONG', 'DROP_C_POWER', 'Dm F C G'],
  ['resurrection-chimaira', 'Resurrection', 'Chimaira', 'E minor', 150, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],

  // Darkest Hour (2) — new band
  ['convalescence-darkest-hour', 'Convalescence', 'Darkest Hour', 'E minor', 170, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['doomsayer-darkest-hour', 'Doomsayer (The Beginning of the End)', 'Darkest Hour', 'D minor', 180, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],

  // Great White (2) — new band
  ['once-bitten-twice-shy-great-white', 'Once Bitten, Twice Shy', 'Great White', 'A major', 130, 2, 'A1', 'REP80', 'STD_MIX', 'D A E A'],
  ['rock-me-great-white', 'Rock Me', 'Great White', 'E minor', 125, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],

  // Faster Pussycat (2) — new band
  ['bathroom-wall-faster-pussycat', 'Bathroom Wall', 'Faster Pussycat', 'E minor', 140, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['house-of-pain-faster-pussycat', 'House of Pain', 'Faster Pussycat', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // L.A. Guns (2) — new band
  ['ballad-of-jayne-la-guns', 'Ballad of Jayne', 'L.A. Guns', 'D major', 120, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],
  ['rip-and-tear-la-guns', 'Rip and Tear', 'L.A. Guns', 'E minor', 145, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Jackyl (2) — new band
  ['the-lumberjack-jackyl', 'The Lumberjack', 'Jackyl', 'E minor', 130, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['down-on-me-jackyl', 'Down on Me', 'Jackyl', 'G major', 140, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // Foo Fighters (2) — deep cuts
  ['generator-foo-fighters', 'Generator', 'Foo Fighters', 'E minor', 150, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['aurora-foo-fighters', 'Aurora', 'Foo Fighters', 'D major', 140, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Weezer (2) — deep cuts
  ['el-scorcho-weezer', 'El Scorcho', 'Weezer', 'E major', 130, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['pork-and-beans-weezer', 'Pork and Beans', 'Weezer', 'G major', 160, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // The Offspring (2) — deep cuts
  ['meaning-of-life-offspring', 'The Meaning of Life', 'The Offspring', 'D minor', 160, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['want-you-bad-offspring', 'Want You Bad', 'The Offspring', 'E major', 165, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],

  // blink-182 (2) — deep cuts
  ['carousel-blink-182', 'Carousel', 'blink-182', 'D major', 170, 3, 'D2', 'REP80', 'STD_MIX', 'D A G D'],
  ['stay-together-for-the-kids-blink', 'Stay Together for the Kids', 'blink-182', 'E minor', 150, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Sum 41 (2) — deep cuts
  ['motivation-sum-41', 'Motivation', 'Sum 41', 'E minor', 170, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['were-all-to-blame-sum-41', "We're All to Blame", 'Sum 41', 'D minor', 160, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Rise Against (2) — deep cuts
  ['re-education-rise-against', 'Re-Education (Through Labor)', 'Rise Against', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['good-left-undone-rise-against', 'The Good Left Undone', 'Rise Against', 'D major', 150, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Red Hot Chili Peppers (2) — deep cuts
  ['suck-my-kiss-rhcp', 'Suck My Kiss', 'Red Hot Chili Peppers', 'E minor', 100, 4, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['around-the-world-rhcp', 'Around the World', 'Red Hot Chili Peppers', 'A minor', 110, 4, 'Am2', 'REP80', 'STD_MIX', 'Am C G D'],

  // Bush (2) — deep cuts
  ['everything-zen-bush', 'Everything Zen', 'Bush', 'E minor', 130, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['swallowed-bush', 'Swallowed', 'Bush', 'E minor', 120, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],

  // Candlebox (2) — deep cuts
  ['you-candlebox', 'You', 'Candlebox', 'G major', 140, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['change-candlebox', 'Change', 'Candlebox', 'D minor', 130, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Silverchair (2) — deep cuts
  ['freak-silverchair', 'Freak', 'Silverchair', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['anthem-for-the-year-2000', 'Anthem for the Year 2000', 'Silverchair', 'E minor', 130, 3, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],

  // Ramones (2) — deep cuts
  ['sheena-is-a-punk-rocker', 'Sheena Is a Punk Rocker', 'Ramones', 'A major', 170, 2, 'A1', 'REP80', 'STD_OPEN', 'D A E A'],
  ['rockaway-beach-ramones', 'Rockaway Beach', 'Ramones', 'D major', 170, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],

  // The Clash (2) — deep cuts
  ['complete-control-clash', 'Complete Control', 'The Clash', 'D major', 170, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['clampdown-clash', 'Clampdown', 'The Clash', 'E minor', 130, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Sex Pistols (2) — deep cuts
  ['god-save-the-queen-sex-pistols', 'God Save the Queen', 'Sex Pistols', 'E major', 150, 3, 'E1', 'REP80', 'STD_POWER', 'E A B7 E'],
  ['holidays-in-the-sun-sex-pistols', 'Holidays in the Sun', 'Sex Pistols', 'D major', 160, 3, 'D2', 'REP80', 'STD_POWER', 'D A G D'],

  // Misfits (2) — deep cuts
  ['where-eagles-dare-misfits', 'Where Eagles Dare', 'Misfits', 'E minor', 140, 2, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['skulls-misfits', 'Skulls', 'Misfits', 'D minor', 150, 2, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Testament (2) — deep cuts
  ['the-new-order-testament', 'The New Order', 'Testament', 'E minor', 140, 4, 'EmP3', 'REP88', 'EB_POWER', 'Em G D A'],
  ['electric-crown-testament', 'Electric Crown', 'Testament', 'D minor', 130, 3, 'DmP2', 'REP80', 'EB_POWER', 'Dm F C G'],

  // Shadows Fall (2) — deep cuts
  ['what-drives-the-weak-shadows-fall', 'What Drives the Weak', 'Shadows Fall', 'D minor', 150, 4, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['envy-on-the-coast-shadows-fall', 'Envy on the Coast', 'Shadows Fall', 'E minor', 160, 4, 'EmP3', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Skid Row (2) — deep cuts
  ['youth-gone-wild-skid-row', 'Youth Gone Wild', 'Skid Row', 'E minor', 140, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['monkey-business-skid-row', 'Monkey Business', 'Skid Row', 'D minor', 150, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Warrant (2) — deep cuts
  ['uncle-toms-cabin-warrant', "Uncle Tom's Cabin", 'Warrant', 'E minor', 130, 3, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['down-boys-warrant', 'Down Boys', 'Warrant', 'D major', 140, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Poison (2) — deep cuts
  ['nothin-but-a-good-time-poison', "Nothin' but a Good Time", 'Poison', 'E major', 130, 2, 'E1', 'REP80', 'EB_MIX', 'E A B7 E'],
  ['fallen-angel-poison', 'Fallen Angel', 'Poison', 'D major', 120, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Cinderella (2) — deep cuts
  ['gypsy-road-cinderella', 'Gypsy Road', 'Cinderella', 'E minor', 150, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['somebody-save-me-cinderella', 'Somebody Save Me', 'Cinderella', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Dokken (2) — deep cuts
  ['dream-warriors-dokken', 'Dream Warriors', 'Dokken', 'D minor', 120, 3, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['its-not-love-dokken', "It's Not Love", 'Dokken', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Winger (2) — deep cuts
  ['headed-for-a-heartbreak-winger', 'Headed for a Heartbreak', 'Winger', 'E minor', 130, 3, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['cant-get-enuff-winger', "Can't Get Enuff", 'Winger', 'D major', 140, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Y&T (2) — deep cuts
  ['dont-stop-runnin-y-t', "Don't Stop Runnin'", 'Y&T', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['rescue-me-y-t', 'Rescue Me', 'Y&T', 'D minor', 140, 3, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Europe (2) — deep cuts
  ['cherokee-europe', 'Cherokee', 'Europe', 'E minor', 130, 4, 'Em2', 'REP88', 'EB_MIX', 'Em G D A'],
  ['sign-of-the-times-europe', 'Sign of the Times', 'Europe', 'D minor', 120, 3, 'Dm1', 'REP80', 'EB_MIX', 'Dm F C G'],

  // Styx (2) — deep cuts
  ['the-grand-illusion-styx', 'The Grand Illusion', 'Styx', 'D major', 130, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['fooling-yourself-styx', 'Fooling Yourself (The Angry Young Man)', 'Styx', 'E minor', 130, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A']
];

const HARD_OPEN = {
  1: 'A slow, gentle song with open chords and space.',
  2: 'A steady acoustic strum with clean chord changes.',
  3: 'A quicker strum with barre chords and tight changes.',
  4: 'A fast, demanding strum with big chord leaps.'
};
const HARD_POWER = {
  1: 'A slow, heavy riff with simple power chords.',
  2: 'A steady rock riff with tight power chords.',
  3: 'A fast, driving riff with strict timing.',
  4: 'Very fast power chords with sharp changes and stamina.'
};
const LEARN_OPEN = {
  1: 'Start with the first two chords. Strum slowly and let each chord ring.',
  2: 'Loop the verse chords slowly. Keep the strum even.',
  3: 'Loop the main changes at half speed before adding the chorus.',
  4: 'Start very slowly and keep the chord changes clean.'
};
const LEARN_POWER = {
  1: 'Chug the first power chord slowly. Add the next chord when ready.',
  2: 'Loop the verse power chords slowly. Keep the chugs short.',
  3: 'Start at half speed. Loop the verse riff before the chorus.',
  4: 'Start very slowly. Loop the first two power chords before adding more.'
};

export const EXPANSION13_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION13_PATTERNS[pattern];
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

export const EXPANSION13_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
