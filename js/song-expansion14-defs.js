// Catalog definitions for the 100 songs added in the fourteenth library expansion.
// 50 bands, two songs each: 25 bands new to the app and 25 bands with deep cuts.
// The first half adds punk and hardcore, post-punk and goth, alt rock, funk metal
// and nu metal. The second half mixes favourites with bands that have only a few
// songs so far. Rancid, Static-X, Spineshank, Dry Kill Logic, In This Moment,
// The Pretty Reckless and The Warning were already in the app, so they were
// skipped for the new-band half.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note, with standard tuning and no capo.
// Every chord name used here exists in the chord library with more than one shape.

import { EXPANSION13_PATTERNS } from './song-expansion13-defs.js';

// Same 11-section progression shapes as the thirteenth expansion: every chart uses
// all eleven sections in song order.
export const EXPANSION14_PATTERNS = EXPANSION13_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Fugazi (2) — new band
  ['waiting-room-fugazi', 'Waiting Room', 'Fugazi', 'E minor', 104, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['repeater-fugazi', 'Repeater', 'Fugazi', 'D minor', 126, 3, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Minor Threat (2) — new band
  ['straight-edge-minor-threat', 'Straight Edge', 'Minor Threat', 'E minor', 168, 3, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['out-of-step-minor-threat', 'Out of Step', 'Minor Threat', 'D minor', 178, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Bad Brains (2) — new band
  ['pay-to-cum-bad-brains', 'Pay to Cum', 'Bad Brains', 'E minor', 190, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['banned-in-dc-bad-brains', 'Banned in D.C.', 'Bad Brains', 'D minor', 180, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Operation Ivy (2) — new band
  ['knowledge-operation-ivy', 'Knowledge', 'Operation Ivy', 'D major', 170, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['sound-system-operation-ivy', 'Sound System', 'Operation Ivy', 'E major', 160, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],

  // The Replacements (2) — new band
  ['bastards-of-young-replacements', 'Bastards of Young', 'The Replacements', 'D major', 140, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['i-will-dare-replacements', 'I Will Dare', 'The Replacements', 'G major', 150, 2, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Hüsker Dü (2) — new band
  ['makes-no-sense-at-all-husker-du', 'Makes No Sense at All', 'Hüsker Dü', 'E major', 170, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['celebrated-summer-husker-du', 'Celebrated Summer', 'Hüsker Dü', 'D major', 150, 3, 'D2', 'REP80', 'STD_MIX', 'D A G D'],

  // Sonic Youth (2) — new band
  ['teen-age-riot-sonic-youth', 'Teen Age Riot', 'Sonic Youth', 'D major', 150, 3, 'D1', 'REP_LONG', 'ALT_MIX', 'D A G D'],
  ['kool-thing-sonic-youth', 'Kool Thing', 'Sonic Youth', 'E minor', 120, 3, 'Em2', 'REP80', 'ALT_MIX', 'Em G D A'],

  // Pixies (2) — new band
  ['where-is-my-mind-pixies', 'Where Is My Mind?', 'Pixies', 'E major', 80, 2, 'E1', 'REP88', 'STD_OPEN', 'E A B7 E'],
  ['debaser-pixies', 'Debaser', 'Pixies', 'D major', 152, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // The Cure (2) — new band
  ['just-like-heaven-the-cure', 'Just Like Heaven', 'The Cure', 'A major', 150, 2, 'A1', 'REP80', 'STD_OPEN', 'A E D A'],
  ['pictures-of-you-the-cure', 'Pictures of You', 'The Cure', 'A major', 130, 3, 'A2', 'REP_LONG', 'STD_MIX', 'A E D A'],

  // Joy Division (2) — new band
  ['love-will-tear-us-apart-joy-division', 'Love Will Tear Us Apart', 'Joy Division', 'D major', 148, 2, 'D1', 'REP88', 'STD_MIX', 'D A G D'],
  ['disorder-joy-division', 'Disorder', 'Joy Division', 'E minor', 160, 3, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],

  // Depeche Mode (2) — new band
  ['personal-jesus-depeche-mode', 'Personal Jesus', 'Depeche Mode', 'F# minor', 130, 3, 'FsharpP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['enjoy-the-silence-depeche-mode', 'Enjoy the Silence', 'Depeche Mode', 'C minor', 113, 3, 'Cm1', 'REP80', 'STD_MIX', 'Em C G D'],

  // Bauhaus (2) — new band
  ['bela-lugosis-dead-bauhaus', "Bela Lugosi's Dead", 'Bauhaus', 'E minor', 100, 2, 'Em1', 'REP_EPIC', 'STD_MIX', 'Em C G D'],
  ['shes-in-parties-bauhaus', "She's in Parties", 'Bauhaus', 'D minor', 130, 3, 'Dm1', 'REP_LONG', 'STD_MIX', 'Dm F C G'],

  // The Sisters of Mercy (2) — new band
  ['this-corrosion-sisters-of-mercy', 'This Corrosion', 'The Sisters of Mercy', 'E minor', 140, 3, 'Em2', 'REP_LONG', 'STD_MIX', 'Em G D A'],
  ['temple-of-love-sisters-of-mercy', 'Temple of Love', 'The Sisters of Mercy', 'D minor', 150, 3, 'Dm2', 'REP_LONG', 'STD_MIX', 'Dm F C G'],

  // Siouxsie and the Banshees (2) — new band
  ['cities-in-dust-siouxsie', 'Cities in Dust', 'Siouxsie and the Banshees', 'A minor', 130, 3, 'Am1', 'REP80', 'STD_MIX', 'Am C G D'],
  ['spellbound-siouxsie', 'Spellbound', 'Siouxsie and the Banshees', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Killing Joke (2) — new band
  ['love-like-blood-killing-joke', 'Love Like Blood', 'Killing Joke', 'E minor', 150, 3, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['eighties-killing-joke', 'Eighties', 'Killing Joke', 'D minor', 150, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Faith No More (2) — new band
  ['epic-faith-no-more', 'Epic', 'Faith No More', 'E minor', 120, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['midlife-crisis-faith-no-more', 'Midlife Crisis', 'Faith No More', 'D minor', 100, 3, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Primus (2) — new band
  ['my-name-is-mud-primus', 'My Name Is Mud', 'Primus', 'E minor', 100, 3, 'Em3', 'REP80', 'STD_MIX', 'Em C G D'],
  ['jerry-was-a-race-car-driver-primus', 'Jerry Was a Race Car Driver', 'Primus', 'D minor', 130, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Living Colour (2) — new band
  ['cult-of-personality-living-colour', 'Cult of Personality', 'Living Colour', 'E minor', 125, 3, 'EmP3', 'REP88', 'EB_POWER', 'Em G D A'],
  ['love-rears-its-ugly-head-living-colour', 'Love Rears Its Ugly Head', 'Living Colour', 'D minor', 100, 3, 'Dm2', 'REP80', 'EB_MIX', 'Dm F C G'],

  // Fishbone (2) — new band
  ['party-at-ground-zero-fishbone', 'Party at Ground Zero', 'Fishbone', 'E minor', 160, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['everyday-sunshine-fishbone', 'Everyday Sunshine', 'Fishbone', 'D major', 120, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],

  // 311 (2) — new band
  ['down-311', 'Down', '311', 'D minor', 90, 3, 'DmP2', 'REP80', 'LOW_POWER', 'Dm F C G'],
  ['amber-311', 'Amber', '311', 'G major', 80, 2, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],

  // (hed) p.e. (2) — new band
  ['bartender-hed-pe', 'Bartender', '(hed) p.e.', 'D minor', 90, 3, 'DmP3', 'REP80', 'LOW_POWER', 'Dm F C G'],
  ['the-meadow-hed-pe', 'The Meadow', '(hed) p.e.', 'E minor', 100, 3, 'EmP2', 'REP80', 'LOW_POWER', 'Em G D A'],

  // Powerman 5000 (2) — new band
  ['when-worlds-collide-powerman-5000', 'When Worlds Collide', 'Powerman 5000', 'E minor', 150, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['nobodys-real-powerman-5000', "Nobody's Real", 'Powerman 5000', 'D minor', 120, 3, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Ill Niño (2) — new band
  ['what-comes-around-ill-nino', 'What Comes Around', 'Ill Niño', 'D minor', 100, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['how-can-i-live-ill-nino', 'How Can I Live', 'Ill Niño', 'E minor', 110, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Kittie (2) — new band
  ['brackish-kittie', 'Brackish', 'Kittie', 'D minor', 120, 3, 'DmP3', 'REP80', 'LOW_POWER', 'Dm F C G'],
  ['spit-kittie', 'Spit', 'Kittie', 'E minor', 160, 4, 'EmP3', 'REP88', 'LOW_POWER', 'Em G D A'],

  // Mushroomhead (2) — new band
  ['solitaire-unraveling-mushroomhead', 'Solitaire Unraveling', 'Mushroomhead', 'D minor', 130, 3, 'DmP2', 'REP80', 'LOW_POWER', 'Dm F C G'],
  ['sun-doesnt-rise-mushroomhead', "Sun Doesn't Rise", 'Mushroomhead', 'E minor', 120, 3, 'EmP2', 'REP80', 'LOW_POWER', 'Em G D A'],

  // Foo Fighters (2) — deep cuts
  ['these-days-foo-fighters', 'These Days', 'Foo Fighters', 'D major', 125, 3, 'D1', 'REP88', 'STD_MIX', 'D A G D'],
  ['arlandria-foo-fighters', 'Arlandria', 'Foo Fighters', 'E minor', 150, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Rob Zombie (2) — deep cuts
  ['never-gonna-stop-rob-zombie', 'Never Gonna Stop (The Red Red Kroovy)', 'Rob Zombie', 'D minor', 125, 3, 'DmP2', 'REP80', 'LOW_POWER', 'Dm F C G'],
  ['feel-so-numb-rob-zombie', 'Feel So Numb', 'Rob Zombie', 'E minor', 130, 3, 'EmP2', 'REP80', 'LOW_POWER', 'Em G D A'],

  // White Zombie (2) — deep cuts
  ['electric-head-pt-2-white-zombie', 'Electric Head Pt. 2 (The Ecstasy)', 'White Zombie', 'D minor', 130, 4, 'DmP3', 'REP88', 'LOW_POWER', 'Dm F C G'],
  ['super-charger-heaven-white-zombie', 'Super-Charger Heaven', 'White Zombie', 'E minor', 140, 4, 'EmP3', 'REP88', 'LOW_POWER', 'Em G D A'],

  // Seether (2) — deep cuts
  ['country-song-seether', 'Country Song', 'Seether', 'D minor', 120, 3, 'DmP2', 'REP80', 'LOW_POWER', 'Dm F C G'],
  ['words-as-weapons-seether', 'Words as Weapons', 'Seether', 'E minor', 150, 3, 'EmP2', 'REP80', 'LOW_POWER', 'Em G D A'],

  // Halestorm (2) — deep cuts
  ['freak-like-me-halestorm', 'Freak Like Me', 'Halestorm', 'D minor', 130, 3, 'DmP2', 'REP80', 'LOW_POWER', 'Dm F C G'],
  ['back-from-the-dead-halestorm', 'Back from the Dead', 'Halestorm', 'E minor', 150, 3, 'EmP3', 'REP80', 'LOW_POWER', 'Em G D A'],

  // Buckcherry (2) — deep cuts
  ['lit-up-buckcherry', 'Lit Up', 'Buckcherry', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['crazy-bitch-buckcherry', 'Crazy Bitch', 'Buckcherry', 'E minor', 140, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],

  // Hole (2) — deep cuts
  ['violet-hole', 'Violet', 'Hole', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['malibu-hole', 'Malibu', 'Hole', 'D major', 120, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],

  // Garbage (2) — deep cuts
  ['only-happy-when-it-rains-garbage', 'Only Happy When It Rains', 'Garbage', 'E minor', 115, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['stupid-girl-garbage', 'Stupid Girl', 'Garbage', 'A minor', 120, 3, 'Am2', 'REP80', 'STD_MIX', 'Am C G D'],

  // Radiohead (2) — deep cuts
  ['karma-police-radiohead', 'Karma Police', 'Radiohead', 'E minor', 75, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['no-surprises-radiohead', 'No Surprises', 'Radiohead', 'C major', 75, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],

  // The Cranberries (2) — deep cuts
  ['linger-the-cranberries', 'Linger', 'The Cranberries', 'D major', 90, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],
  ['ode-to-my-family-the-cranberries', 'Ode to My Family', 'The Cranberries', 'G major', 95, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],

  // Chris Cornell (2) — deep cuts
  ['you-know-my-name-chris-cornell', 'You Know My Name', 'Chris Cornell', 'C minor', 100, 3, 'Cm1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['nearly-forgot-my-broken-heart-chris-cornell', 'Nearly Forgot My Broken Heart', 'Chris Cornell', 'G major', 90, 2, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Slash (2) — deep cuts
  ['starlight-slash', 'Starlight', 'Slash', 'D major', 130, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['back-from-cali-slash', 'Back from Cali', 'Slash', 'E minor', 130, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Mother Love Bone (2) — deep cuts
  ['stardog-champion-mother-love-bone', 'Stardog Champion', 'Mother Love Bone', 'E minor', 130, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['holy-roller-mother-love-bone', 'Holy Roller', 'Mother Love Bone', 'G major', 120, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],

  // Temple Of The Dog (2) — deep cuts
  ['say-hello-2-heaven-temple-of-the-dog', 'Say Hello 2 Heaven', 'Temple Of The Dog', 'D major', 120, 3, 'D1', 'REP_LONG', 'STD_MIX', 'D A G D'],
  ['all-night-thing-temple-of-the-dog', 'All Night Thing', 'Temple Of The Dog', 'D major', 100, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G D'],

  // Orgy (2) — deep cuts
  ['stitches-orgy', 'Stitches', 'Orgy', 'D minor', 130, 3, 'DmP2', 'REP80', 'LOW_POWER', 'Dm F C G'],
  ['opticon-orgy', 'Opticon', 'Orgy', 'E minor', 130, 3, 'EmP2', 'REP80', 'LOW_POWER', 'Em G D A'],

  // Monster Magnet (2) — deep cuts
  ['negasonic-teenage-warhead-monster-magnet', 'Negasonic Teenage Warhead', 'Monster Magnet', 'E minor', 140, 3, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['powertrip-monster-magnet', 'Powertrip', 'Monster Magnet', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Saliva (2) — deep cuts
  ['always-saliva', 'Always', 'Saliva', 'D major', 100, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['ladies-and-gentlemen-saliva', 'Ladies and Gentlemen', 'Saliva', 'E minor', 140, 3, 'EmP2', 'REP80', 'LOW_POWER', 'Em G D A'],

  // Third Eye Blind (2) — deep cuts
  ['jumper-third-eye-blind', 'Jumper', 'Third Eye Blind', 'D major', 105, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],
  ['hows-it-going-to-be-third-eye-blind', "How's It Going to Be", 'Third Eye Blind', 'G major', 100, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Adema (2) — deep cuts
  ['the-way-you-like-it-adema', 'The Way You Like It', 'Adema', 'E minor', 140, 3, 'EmP2', 'REP80', 'LOW_POWER', 'Em G D A'],
  ['close-friends-adema', 'Close Friends', 'Adema', 'D minor', 120, 3, 'DmP2', 'REP80', 'LOW_POWER', 'Dm F C G'],

  // Creed (2) — deep cuts
  ['higher-creed', 'Higher', 'Creed', 'D major', 140, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['with-arms-wide-open-creed', 'With Arms Wide Open', 'Creed', 'D major', 120, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G D'],

  // Blur (2) — deep cuts
  ['girls-and-boys-blur', 'Girls & Boys', 'Blur', 'A minor', 120, 3, 'Am2', 'REP80', 'STD_MIX', 'Am C G D'],
  ['parklife-blur', 'Parklife', 'Blur', 'C major', 130, 2, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],

  // Rancid (2) — deep cuts
  ['ruby-soho-rancid', 'Ruby Soho', 'Rancid', 'D major', 160, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['roots-radicals-rancid', 'Roots Radicals', 'Rancid', 'E minor', 170, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // NOFX (2) — deep cuts
  ['bob-nofx', 'Bob', 'NOFX', 'E major', 170, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['dinosaurs-will-die-nofx', 'Dinosaurs Will Die', 'NOFX', 'D major', 180, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Bad Religion (2) — deep cuts
  ['sorrow-bad-religion', 'Sorrow', 'Bad Religion', 'D major', 160, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['infected-bad-religion', 'Infected', 'Bad Religion', 'E minor', 150, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Turnstile (2) — deep cuts
  ['tlc-turnstile', 'T.L.C.', 'Turnstile', 'D minor', 130, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['underwater-boi-turnstile', 'Underwater Boi', 'Turnstile', 'D major', 140, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D']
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

export const EXPANSION14_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION14_PATTERNS[pattern];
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

export const EXPANSION14_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
