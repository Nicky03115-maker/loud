// Catalog definitions for the 100 rock, metal and punk songs added in
// the twenty-sixth library expansion (song batch 24).
// Spread over 50 bands, two songs each: classic rock and hard rock, power and
// symphonic metal, modern hard rock, thrash and heavy metal, punk and emo, and
// newer crossover bands.
// Thirteen bands are new to the library: Sabaton, Powerwolf, Alestorm,
// DragonForce, Baroness, Corrosion of Conformity, All Time Low, Fever 333,
// grandson, Nova Twins, Wargasm, Vended and Malevolence.
// Every song was checked against the full library by title and artist before
// it was added. Songs are normal library entries. Chords only. No lyrics or words.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note. Every chart has 11 sections.

import { EXPANSION17_PATTERNS } from './song-expansion17-defs.js';

// Same 11-section progression shapes as the seventeenth expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION26_PATTERNS = EXPANSION17_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // --- Classic rock and hard rock (11 bands) ---
  // Led Zeppelin
  ['communication-breakdown-led-zeppelin', 'Communication Breakdown', 'Led Zeppelin', 'E minor', 170, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-ocean-led-zeppelin', 'The Ocean', 'Led Zeppelin', 'A major', 122, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  // The Who
  ['my-generation-the-who', 'My Generation', 'The Who', 'G major', 135, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['pinball-wizard-the-who', 'Pinball Wizard', 'The Who', 'D major', 130, 3, 'D1', 'REP80', 'STD_MIX', 'D A G Em'],
  // The Rolling Stones
  ["jumpin-jack-flash-the-rolling-stones", "Jumpin' Jack Flash", 'The Rolling Stones', 'E major', 135, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['honky-tonk-women-the-rolling-stones', 'Honky Tonk Women', 'The Rolling Stones', 'G major', 116, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  // The Beatles
  ['revolution-the-beatles', 'Revolution', 'The Beatles', 'A major', 130, 2, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['helter-skelter-the-beatles', 'Helter Skelter', 'The Beatles', 'E minor', 160, 3, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  // Jimi Hendrix
  ['foxey-lady-jimi-hendrix', 'Foxey Lady', 'Jimi Hendrix', 'E minor', 100, 3, 'EmP', 'REP80', 'EB_POWER', 'Em G D A'],
  ['fire-jimi-hendrix', 'Fire', 'Jimi Hendrix', 'D major', 150, 3, 'D1', 'REP80', 'EB_MIX', 'D A G Em'],
  // Cream
  ['crossroads-cream', 'Crossroads', 'Cream', 'A major', 120, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['badge-cream', 'Badge', 'Cream', 'A major', 110, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  // Deep Purple
  ['smoke-on-the-water-deep-purple', 'Smoke on the Water', 'Deep Purple', 'G minor', 112, 2, 'G5P', 'REP80', 'STD_POWER', 'G D Em C'],
  ['perfect-strangers-deep-purple', 'Perfect Strangers', 'Deep Purple', 'E minor', 100, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  // Thin Lizzy
  ['whiskey-in-the-jar-thin-lizzy', 'Whiskey in the Jar', 'Thin Lizzy', 'G major', 130, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['waiting-for-an-alibi-thin-lizzy', 'Waiting for an Alibi', 'Thin Lizzy', 'D major', 130, 3, 'D1', 'REP80', 'STD_MIX', 'D A G Em'],
  // Blue Oyster Cult
  ['cities-on-flame-with-rock-and-roll-blue-oyster-cult', 'Cities on Flame with Rock and Roll', 'Blue Oyster Cult', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['dominance-and-submission-blue-oyster-cult', 'Dominance and Submission', 'Blue Oyster Cult', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  // ZZ Top
  ['tush-zz-top', 'Tush', 'ZZ Top', 'G major', 140, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['cheap-sunglasses-zz-top', 'Cheap Sunglasses', 'ZZ Top', 'A minor', 110, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  // Saxon
  ['heavy-metal-thunder-saxon', 'Heavy Metal Thunder', 'Saxon', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-eagle-has-landed-saxon', 'The Eagle Has Landed', 'Saxon', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // --- Power and symphonic metal (7 bands) ---
  // Helloween
  ['dr-stein-helloween', 'Dr. Stein', 'Helloween', 'E minor', 160, 3, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['power-helloween', 'Power', 'Helloween', 'D minor', 160, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  // Blind Guardian
  ['imaginations-from-the-other-side-blind-guardian', 'Imaginations from the Other Side', 'Blind Guardian', 'D minor', 140, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-script-for-my-requiem-blind-guardian', 'The Script for My Requiem', 'Blind Guardian', 'D minor', 150, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  // Nightwish
  ['dark-chest-of-wonders-nightwish', 'Dark Chest of Wonders', 'Nightwish', 'E minor', 150, 3, 'EmP2', 'REP80', 'ORIG_LOW_POWER', 'Em G D A'],
  ['last-ride-of-the-day-nightwish', 'Last Ride of the Day', 'Nightwish', 'G major', 130, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  // Sabaton (new band)
  ['primo-victoria-sabaton', 'Primo Victoria', 'Sabaton', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['ghost-division-sabaton', 'Ghost Division', 'Sabaton', 'D minor', 160, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  // Powerwolf (new band)
  ['sanctified-with-dynamite-powerwolf', 'Sanctified with Dynamite', 'Powerwolf', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['army-of-the-night-powerwolf', 'Army of the Night', 'Powerwolf', 'D minor', 150, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  // Alestorm (new band)
  ['keelhauled-alestorm', 'Keelhauled', 'Alestorm', 'D minor', 170, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['shipwrecked-alestorm', 'Shipwrecked', 'Alestorm', 'E minor', 150, 3, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  // DragonForce (new band)
  ['through-the-fire-and-flames-dragonforce', 'Through the Fire and Flames', 'DragonForce', 'D minor', 200, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['fury-of-the-storm-dragonforce', 'Fury of the Storm', 'DragonForce', 'E minor', 190, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],

  // --- Modern hard rock (5 bands) ---
  // Evanescence
  ['my-last-breath-evanescence', 'My Last Breath', 'Evanescence', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['imaginary-evanescence', 'Imaginary', 'Evanescence', 'D minor', 145, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  // Halestorm
  ['wicked-ways-halestorm', 'Wicked Ways', 'Halestorm', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-steeple-halestorm', 'The Steeple', 'Halestorm', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  // The Pretty Reckless
  ['oh-my-god-the-pretty-reckless', 'Oh My God', 'The Pretty Reckless', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['25-the-pretty-reckless', '25', 'The Pretty Reckless', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  // Dorothy
  ['whiskey-fever-dorothy', 'Whiskey Fever', 'Dorothy', 'G minor', 140, 3, 'G5P', 'REP80', 'STD_POWER', 'G D Em C'],
  ['wicked-ones-dorothy', 'Wicked Ones', 'Dorothy', 'E minor', 110, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  // Greta Van Fleet
  ['black-smoke-rising-greta-van-fleet', 'Black Smoke Rising', 'Greta Van Fleet', 'D minor', 140, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['when-the-curtain-falls-greta-van-fleet', 'When the Curtain Falls', 'Greta Van Fleet', 'E minor', 130, 3, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],

  // --- Thrash, metal and stoner rock (12 bands) ---
  // Testament
  ['disciples-of-the-watch-testament', 'Disciples of the Watch', 'Testament', 'E minor', 180, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['low-testament', 'Low', 'Testament', 'D minor', 140, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  // Exodus
  ['piranha-exodus', 'Piranha', 'Exodus', 'E minor', 190, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['blacklist-exodus', 'Blacklist', 'Exodus', 'D minor', 180, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  // Death Angel
  ['thrown-to-the-wolves-death-angel', 'Thrown to the Wolves', 'Death Angel', 'E minor', 180, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['the-dream-calls-for-blood-death-angel', 'The Dream Calls for Blood', 'Death Angel', 'D minor', 170, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  // Anthrax
  ['got-the-time-anthrax', 'Got the Time', 'Anthrax', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ["fight-em-til-you-cant-anthrax", "Fight 'Em 'Til You Can't", 'Anthrax', 'D minor', 160, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  // Sepultura
  ['chaos-a-d-sepultura', 'Chaos A.D.', 'Sepultura', 'D minor', 150, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dead-embryonic-cells-sepultura', 'Dead Embryonic Cells', 'Sepultura', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  // Machine Head
  ['locust-machine-head', 'Locust', 'Machine Head', 'D minor', 150, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['darkness-within-machine-head', 'Darkness Within', 'Machine Head', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  // Lamb of God
  ['512-lamb-of-god', '512', 'Lamb of God', 'D minor', 140, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['memento-mori-lamb-of-god', 'Memento Mori', 'Lamb of God', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  // Trivium
  ['the-heart-from-your-hate-trivium', 'The Heart from Your Hate', 'Trivium', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['in-the-court-of-the-dragon-trivium', 'In the Court of the Dragon', 'Trivium', 'D minor', 170, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  // Gojira
  ['backbone-gojira', 'Backbone', 'Gojira', 'E minor', 150, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['ocean-planet-gojira', 'Ocean Planet', 'Gojira', 'D minor', 140, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  // Mastodon
  ['the-motherload-mastodon', 'The Motherload', 'Mastodon', 'D minor', 120, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['high-road-mastodon', 'High Road', 'Mastodon', 'E minor', 130, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  // Baroness (new band)
  ['take-my-bones-away-baroness', 'Take My Bones Away', 'Baroness', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['march-to-the-sea-baroness', 'March to the Sea', 'Baroness', 'D minor', 130, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  // Corrosion of Conformity (new band)
  ['albatross-corrosion-of-conformity', 'Albatross', 'Corrosion of Conformity', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['clean-my-wounds-corrosion-of-conformity', 'Clean My Wounds', 'Corrosion of Conformity', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // --- Punk, emo and pop punk (5 bands) ---
  // Green Day
  ['21st-century-breakdown-green-day', '21st Century Breakdown', 'Green Day', 'D major', 160, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['revolution-radio-green-day', 'Revolution Radio', 'Green Day', 'E minor', 150, 2, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  // Blink-182
  ['always-blink-182', 'Always', 'Blink-182', 'D major', 150, 2, 'D1', 'REP80', 'STD_MIX', 'D A G Em'],
  ['man-overboard-blink-182', 'Man Overboard', 'Blink-182', 'E major', 180, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  // My Chemical Romance
  ['na-na-na-my-chemical-romance', 'Na Na Na (Na Na Na Na Na Na Na Na Na)', 'My Chemical Romance', 'E minor', 164, 2, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['sing-my-chemical-romance', 'Sing', 'My Chemical Romance', 'E major', 130, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  // Paramore
  ['crushcrushcrush-paramore', 'Crushcrushcrush', 'Paramore', 'E minor', 170, 2, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['brick-by-boring-brick-paramore', 'Brick by Boring Brick', 'Paramore', 'D major', 160, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  // All Time Low (new band)
  ['dear-maria-count-me-in-all-time-low', 'Dear Maria, Count Me In', 'All Time Low', 'D major', 160, 2, 'D1', 'REP80', 'STD_MIX', 'D A G Em'],
  ['weightless-all-time-low', 'Weightless', 'All Time Low', 'E major', 150, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],

  // --- Newer and crossover bands (10 bands) ---
  // Turnstile
  ['real-thing-turnstile', 'Real Thing', 'Turnstile', 'E minor', 150, 3, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['fly-again-turnstile', 'Fly Again', 'Turnstile', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  // Spiritbox
  ['cellar-door-spiritbox', 'Cellar Door', 'Spiritbox', 'D minor', 140, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['rotoscope-spiritbox', 'Rotoscope', 'Spiritbox', 'E minor', 150, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  // Jinjer
  ['vortex-jinjer', 'Vortex', 'Jinjer', 'D minor', 140, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['i-speak-astronomy-jinjer', 'I Speak Astronomy', 'Jinjer', 'E minor', 130, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  // Sleep Token
  ['rain-sleep-token', 'Rain', 'Sleep Token', 'E minor', 110, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['ascensionism-sleep-token', 'Ascensionism', 'Sleep Token', 'D minor', 100, 3, 'Dm1', 'REP88', 'STD_MIX', 'Dm F C G'],
  // Fever 333 (new band)
  ['burn-it-down-fever-333', 'Burn It Down', 'Fever 333', 'D minor', 160, 3, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['made-an-america-fever-333', 'Made an America', 'Fever 333', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  // grandson (new band)
  ['blood-water-grandson', 'Blood // Water', 'grandson', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['apologize-grandson', 'Apologize', 'grandson', 'E minor', 150, 3, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  // Nova Twins (new band)
  ['taxi-nova-twins', 'Taxi', 'Nova Twins', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['cleopatra-nova-twins', 'Cleopatra', 'Nova Twins', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  // Wargasm (new band)
  ['salma-hayek-wargasm', 'Salma Hayek', 'Wargasm', 'D minor', 150, 3, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['spit-wargasm', 'Spit.', 'Wargasm', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  // Vended (new band)
  ['asylum-vended', 'Asylum', 'Vended', 'E minor', 150, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['antibody-vended', 'Antibody', 'Vended', 'D minor', 160, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  // Malevolence (new band)
  ['against-all-odds-malevolence', 'Against All Odds', 'Malevolence', 'D minor', 150, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['self-supremacy-malevolence', 'Self Supremacy', 'Malevolence', 'E minor', 160, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A']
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

export const EXPANSION26_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION26_PATTERNS[pattern];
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

export const EXPANSION26_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
