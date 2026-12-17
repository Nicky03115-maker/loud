// Catalog definitions for the 100 songs added in the nineteenth library expansion.
// 50 bands, two songs each: 25 bands new to the app and 25 bands already in the
// app, each adding two fresh deep cuts.
// The new half covers 80s and 90s hard rock and glam, post-grunge, nu metal,
// metalcore, gothic metal, pop punk and emo, stoner rock, prog rock and classic
// punk. The deep-cut half focuses on Nicky's favourite bands.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note, with standard tuning and no capo.
// Every chord name used here exists in the chord library.

import { EXPANSION18_PATTERNS } from './song-expansion18-defs.js';

// Same 11-section progression shapes as the eighteenth expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION19_PATTERNS = EXPANSION18_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Extreme (2) — new band
  ['more-than-words-extreme', 'More Than Words', 'Extreme', 'G major', 90, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['get-the-funk-out-extreme', 'Get the Funk Out', 'Extreme', 'E minor', 112, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Mr. Big (2) — new band
  ['to-be-with-you-mr-big', 'To Be with You', 'Mr. Big', 'G major', 86, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['green-tinted-sixties-mind-mr-big', 'Green-Tinted Sixties Mind', 'Mr. Big', 'E major', 130, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],

  // Slaughter (2) — new band
  ['up-all-night-slaughter', 'Up All Night', 'Slaughter', 'E major', 136, 3, 'E1', 'REP80', 'EB_MIX', 'E A B7 E'],
  ['fly-to-the-angels-slaughter', 'Fly to the Angels', 'Slaughter', 'D major', 88, 2, 'D1', 'REP80', 'EB_MIX', 'D A G D'],

  // Firehouse (2) — new band
  ['dont-treat-me-bad-firehouse', "Don't Treat Me Bad", 'Firehouse', 'A major', 130, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['love-of-a-lifetime-firehouse', 'Love of a Lifetime', 'Firehouse', 'G major', 86, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Hanoi Rocks (2) — new band
  ['malibu-beach-nightmare-hanoi-rocks', 'Malibu Beach Nightmare', 'Hanoi Rocks', 'D major', 150, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['tragedy-hanoi-rocks', 'Tragedy', 'Hanoi Rocks', 'E minor', 140, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Hinder (2) — new band
  ['get-stoned-hinder', 'Get Stoned', 'Hinder', 'G major', 140, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['lips-of-an-angel-hinder', 'Lips of an Angel', 'Hinder', 'G major', 132, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Saving Abel (2) — new band
  ['addicted-saving-abel', 'Addicted', 'Saving Abel', 'E minor', 150, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['18-days-saving-abel', '18 Days', 'Saving Abel', 'G major', 140, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // Theory of a Deadman (2) — new band
  ['bad-girlfriend-theory-of-a-deadman', 'Bad Girlfriend', 'Theory of a Deadman', 'E minor', 132, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['hate-my-life-theory-of-a-deadman', 'Hate My Life', 'Theory of a Deadman', 'G major', 140, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],

  // Trapt (2) — new band
  ['headstrong-trapt', 'Headstrong', 'Trapt', 'E minor', 160, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['still-frame-trapt', 'Still Frame', 'Trapt', 'E minor', 150, 3, 'EmP3', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // Cold (2) — new band
  ['stupid-girl-cold', 'Stupid Girl', 'Cold', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['suffocate-cold', 'Suffocate', 'Cold', 'E minor', 140, 3, 'EmP3', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // Flaw (2) — new band
  ['payback-flaw', 'Payback', 'Flaw', 'D minor', 150, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['whole-flaw', 'Whole', 'Flaw', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // The Amity Affliction (2) — new band
  ['pittsburgh-the-amity-affliction', 'Pittsburgh', 'The Amity Affliction', 'E minor', 160, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['dont-lean-on-me-the-amity-affliction', "Don't Lean on Me", 'The Amity Affliction', 'D minor', 170, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],

  // While She Sleeps (2) — new band
  ['brainwashed-while-she-sleeps', 'Brainwashed', 'While She Sleeps', 'E minor', 170, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['you-are-we-while-she-sleeps', 'You Are We', 'While She Sleeps', 'D minor', 160, 4, 'DmP3', 'REP88', 'DROP_B_POWER', 'Dm F C G'],

  // DevilDriver (2) — new band
  ['clouds-over-california-devildriver', 'Clouds Over California', 'DevilDriver', 'E minor', 140, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['meet-the-wretched-devildriver', 'Meet the Wretched', 'DevilDriver', 'D minor', 150, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],

  // Coal Chamber (2) — new band
  ['loco-coal-chamber', 'Loco', 'Coal Chamber', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['fiend-coal-chamber', 'Fiend', 'Coal Chamber', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Type O Negative (2) — new band
  ['black-no-1-type-o-negative', 'Black No. 1 (Little Miss Scare-All)', 'Type O Negative', 'E minor', 72, 3, 'Em2', 'REP_LONG', 'EB_MIX', 'Em G D A'],
  ['christian-woman-type-o-negative', 'Christian Woman', 'Type O Negative', 'D minor', 96, 3, 'Dm2', 'REP_LONG', 'EB_MIX', 'Dm F C G'],

  // The Starting Line (2) — new band
  ['best-of-me-the-starting-line', 'Best of Me', 'The Starting Line', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['the-way-we-talked-the-starting-line', 'The Way We Talked', 'The Starting Line', 'G major', 150, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],

  // Dashboard Confessional (2) — new band
  ['screaming-infidelities-dashboard-confessional', 'Screaming Infidelities', 'Dashboard Confessional', 'G major', 82, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['vindicated-dashboard-confessional', 'Vindicated', 'Dashboard Confessional', 'D major', 130, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Dorothy (2) — new band
  ['raise-hell-dorothy', 'Raise Hell', 'Dorothy', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['dark-nights-dorothy', 'Dark Nights', 'Dorothy', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Airbourne (2) — new band
  ['runnin-wild-airbourne', "Runnin' Wild", 'Airbourne', 'E major', 160, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['too-much-too-young-too-fast-airbourne', 'Too Much, Too Young, Too Fast', 'Airbourne', 'A major', 170, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],

  // Steel Panther (2) — new band
  ['death-to-all-but-metal-steel-panther', 'Death to All But Metal', 'Steel Panther', 'E minor', 150, 3, 'EmP2', 'REP80', 'EB_POWER', 'Em G D A'],
  ['community-property-steel-panther', 'Community Property', 'Steel Panther', 'D major', 140, 3, 'D2', 'REP80', 'EB_MIX', 'D A G A'],

  // Black Stone Cherry (2) — new band
  ['lonely-train-black-stone-cherry', 'Lonely Train', 'Black Stone Cherry', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['white-trash-millionaire-black-stone-cherry', 'White Trash Millionaire', 'Black Stone Cherry', 'G major', 140, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // Fu Manchu (2) — new band
  ['king-of-the-road-fu-manchu', 'King of the Road', 'Fu Manchu', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['mongoose-fu-manchu', 'Mongoose', 'Fu Manchu', 'E minor', 150, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // Porcupine Tree (2) — new band
  ['blackest-eyes-porcupine-tree', 'Blackest Eyes', 'Porcupine Tree', 'E minor', 130, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['trains-porcupine-tree', 'Trains', 'Porcupine Tree', 'D major', 120, 3, 'D1', 'REP_LONG', 'STD_MIX', 'D A G D'],

  // The Runaways (2) — new band
  ['cherry-bomb-the-runaways', 'Cherry Bomb', 'The Runaways', 'A major', 150, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['queens-of-noise-the-runaways', 'Queens of Noise', 'The Runaways', 'E major', 160, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],

  // Slipknot (2) — deep cuts
  ['gehenna-slipknot', 'Gehenna', 'Slipknot', 'D minor', 130, 4, 'DmP2', 'REP88', 'DROP_B_POWER', 'Dm F C G'],
  ['acidic-slipknot', 'Acidic', 'Slipknot', 'E minor', 140, 4, 'EmP3', 'REP88', 'DROP_B_POWER', 'Em G D A'],

  // Metallica (2) — deep cuts
  ['aint-my-bitch-metallica', "Ain't My Bitch", 'Metallica', 'E minor', 140, 3, 'EmP2', 'REP80', 'EB_POWER', 'Em G D A'],
  ['carpe-diem-baby-metallica', 'Carpe Diem Baby', 'Metallica', 'D minor', 120, 3, 'DmP2', 'REP80', 'EB_POWER', 'Dm F C G'],

  // Pantera (2) — deep cuts
  ['psycho-holiday-pantera', 'Psycho Holiday', 'Pantera', 'E minor', 150, 4, 'EmP2', 'REP88', 'EB_POWER', 'Em G D A'],
  ['war-nerve-pantera', 'War Nerve', 'Pantera', 'D minor', 160, 4, 'DmP3', 'REP88', 'DROP_D_POWER', 'Dm F C G'],

  // Nirvana (2) — deep cuts
  ['scoff-nirvana', 'Scoff', 'Nirvana', 'D major', 130, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['very-ape-nirvana', 'Very Ape', 'Nirvana', 'E minor', 160, 3, 'EmP2', 'REP80', 'EB_POWER', 'Em G D A'],

  // AC/DC (2) — deep cuts
  ['live-wire-ac-dc', 'Live Wire', 'AC/DC', 'A major', 145, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['guns-for-hire-ac-dc', 'Guns for Hire', 'AC/DC', 'E major', 140, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],

  // System Of A Down (2) — deep cuts
  ['forest-system-of-a-down', 'Forest', 'System Of A Down', 'E minor', 160, 4, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['science-system-of-a-down', 'Science', 'System Of A Down', 'D minor', 150, 4, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Korn (2) — deep cuts
  ['ball-tongue-korn', 'Ball Tongue', 'Korn', 'E minor', 130, 4, 'EmP2', 'REP80', 'DROP_A_POWER', 'Em G D A'],
  ['predictable-korn', 'Predictable', 'Korn', 'D minor', 140, 4, 'DmP3', 'REP80', 'DROP_A_POWER', 'Dm F C G'],

  // Limp Bizkit (2) — deep cuts
  ['pollution-limp-bizkit', 'Pollution', 'Limp Bizkit', 'E minor', 150, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['stalemate-limp-bizkit', 'Stalemate', 'Limp Bizkit', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Disturbed (2) — deep cuts
  ['the-game-disturbed', 'The Game', 'Disturbed', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['liberate-disturbed', 'Liberate', 'Disturbed', 'D minor', 150, 3, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Green Day (2) — deep cuts
  ['christie-road-green-day', 'Christie Road', 'Green Day', 'G major', 140, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['who-wrote-holden-caulfield-green-day', 'Who Wrote Holden Caulfield?', 'Green Day', 'D major', 150, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // blink-182 (2) — deep cuts
  ['wasting-time-blink-182', 'Wasting Time', 'blink-182', 'D major', 160, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['going-away-to-college-blink-182', 'Going Away to College', 'blink-182', 'A major', 170, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],

  // Alice In Chains (2) — deep cuts
  ['hate-to-feel-alice-in-chains', 'Hate to Feel', 'Alice In Chains', 'E minor', 130, 3, 'EmP2', 'REP80', 'EB_POWER', 'Em G D A'],
  ['dirt-alice-in-chains', 'Dirt', 'Alice In Chains', 'D minor', 140, 3, 'DmP2', 'REP80', 'EB_POWER', 'Dm F C G'],

  // Soundgarden (2) — deep cuts
  ['room-a-thousand-years-wide-soundgarden', 'Room a Thousand Years Wide', 'Soundgarden', 'E minor', 130, 4, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['new-damage-soundgarden', 'New Damage', 'Soundgarden', 'D minor', 120, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Deftones (2) — deep cuts
  ['bored-deftones', 'Bored', 'Deftones', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['lotion-deftones', 'Lotion', 'Deftones', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Tool (2) — deep cuts
  ['flood-tool', 'Flood', 'Tool', 'D minor', 120, 4, 'DmP2', 'REP_LONG', 'DROP_D_POWER', 'Dm F C G'],
  ['rosetta-stoned-tool', 'Rosetta Stoned', 'Tool', 'E minor', 130, 4, 'EmP3', 'REP_LONG', 'DROP_D_POWER', 'Em G D A'],

  // Foo Fighters (2) — deep cuts
  ['exhausted-foo-fighters', 'Exhausted', 'Foo Fighters', 'E minor', 120, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['my-poor-brain-foo-fighters', 'My Poor Brain', 'Foo Fighters', 'G major', 140, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // Audioslave (2) — deep cuts
  ['the-last-remaining-light-audioslave', 'The Last Remaining Light', 'Audioslave', 'D minor', 90, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['drown-me-slowly-audioslave', 'Drown Me Slowly', 'Audioslave', 'E minor', 120, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Staind (2) — deep cuts
  ['home-staind', 'Home', 'Staind', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['waste-staind', 'Waste', 'Staind', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // Godsmack (2) — deep cuts
  ['time-bomb-godsmack', 'Time Bomb', 'Godsmack', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['now-or-never-godsmack', 'Now or Never', 'Godsmack', 'D minor', 140, 3, 'DmP3', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Pearl Jam (2) — deep cuts
  ['wma-pearl-jam', 'W.M.A.', 'Pearl Jam', 'E minor', 130, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['present-tense-pearl-jam', 'Present Tense', 'Pearl Jam', 'D major', 120, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // Ice Nine Kills (2) — deep cuts
  ['connect-the-cuts-ice-nine-kills', 'Connect the Cuts', 'Ice Nine Kills', 'E minor', 160, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['the-nature-of-the-beast-ice-nine-kills', 'The Nature of the Beast', 'Ice Nine Kills', 'D minor', 170, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],

  // Linkin Park (2) — deep cuts
  ['forgotten-linkin-park', 'Forgotten', 'Linkin Park', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_CS_POWER', 'Em G D A'],
  ['a-place-for-my-head-linkin-park', 'A Place for My Head', 'Linkin Park', 'D minor', 150, 3, 'DmP2', 'REP80', 'DROP_CS_POWER', 'Dm F C G'],

  // Avenged Sevenfold (2) — deep cuts
  ['mia-avenged-sevenfold', 'M.I.A.', 'Avenged Sevenfold', 'D minor', 150, 4, 'DmP3', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['seize-the-day-avenged-sevenfold', 'Seize the Day', 'Avenged Sevenfold', 'E minor', 150, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // Rage Against The Machine (2) — deep cuts
  ['mic-check-ratm', 'Mic Check', 'Rage Against The Machine', 'D minor', 135, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['maria-ratm', 'Maria', 'Rage Against The Machine', 'E minor', 125, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // Slayer (2) — deep cuts
  ['die-by-the-sword-slayer', 'Die by the Sword', 'Slayer', 'E minor', 160, 4, 'EmP2', 'REP88', 'EB_POWER', 'Em G D A'],
  ['kill-again-slayer', 'Kill Again', 'Slayer', 'D minor', 150, 4, 'DmP3', 'REP88', 'EB_POWER', 'Dm F C G']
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

export const EXPANSION19_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION19_PATTERNS[pattern];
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

export const EXPANSION19_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
