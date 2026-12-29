// Catalog definitions for the 100 songs added in the fifteenth library expansion.
// 50 bands, two songs each: 25 bands new to the app and 25 bands with deep cuts.
// The first half adds southern rock and blues rock, garage and blues revival,
// industrial metal, thrash, death metal and metalcore, pop punk and emo, and
// women-fronted rock and metal including NWOBHM and power metal.
// Many suggested bands from the brief were already in the app (Thin Lizzy,
// Blue Oyster Cult, Nazareth, UFO, Scorpions, Saxon, Diamond Head, Testament,
// Anthrax, Megadeth, Slayer, Sepultura, Machine Head, Lamb of God, Killswitch
// Engage, As I Lay Dying, All That Remains, Trivium, Avenged Sevenfold, Bullet
// for My Valentine, Bring Me The Horizon, Sleep Token, Spiritbox, Arch Enemy
// and Nightwish). They were kept for the deep-cut half. The new half uses real
// bands that were not in the app yet.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note, with standard tuning and no capo.
// Every chord name used here exists in the chord library with more than one shape.

import { EXPANSION14_PATTERNS } from './song-expansion14-defs.js';

// Same 11-section progression shapes as the fourteenth expansion: every chart uses
// all eleven sections in song order.
export const EXPANSION15_PATTERNS = EXPANSION14_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // The Allman Brothers Band (2) — new band
  ['midnight-rider-allman-brothers', 'Midnight Rider', 'The Allman Brothers Band', 'G major', 92, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['ramblin-man-allman-brothers', "Ramblin' Man", 'The Allman Brothers Band', 'G major', 160, 3, 'G2', 'REP88', 'STD_MIX', 'G D Em C'],

  // Molly Hatchet (2) — new band
  ['flirtin-with-disaster-molly-hatchet', "Flirtin' with Disaster", 'Molly Hatchet', 'D major', 128, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['dreams-ill-never-see-molly-hatchet', "Dreams I'll Never See", 'Molly Hatchet', 'D minor', 84, 3, 'Dm1', 'REP_LONG', 'STD_MIX', 'Dm F C G'],

  // Free (2) — new band
  ['all-right-now-free', 'All Right Now', 'Free', 'A major', 120, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['fire-and-water-free', 'Fire and Water', 'Free', 'A major', 72, 2, 'A2', 'REP88', 'STD_MIX', 'A E D A'],

  // Alabama Shakes (2) — new band
  ['hold-on-alabama-shakes', 'Hold On', 'Alabama Shakes', 'E minor', 100, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ["dont-wanna-fight-alabama-shakes", "Don't Wanna Fight", 'Alabama Shakes', 'E minor', 112, 3, 'Em1', 'REP88', 'STD_MIX', 'Em C G D'],

  // Larkin Poe (2) — new band
  ['holy-ghost-fire-larkin-poe', 'Holy Ghost Fire', 'Larkin Poe', 'D minor', 132, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ["shes-a-self-made-man-larkin-poe", "She's a Self Made Man", 'Larkin Poe', 'E minor', 118, 3, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],

  // The Black Keys (2) — new band
  ['lonely-boy-black-keys', 'Lonely Boy', 'The Black Keys', 'E major', 166, 2, 'E1', 'REP80', 'STD_OPEN', 'E A B7 E'],
  ['tighten-up-black-keys', 'Tighten Up', 'The Black Keys', 'G major', 110, 2, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],

  // The Hives (2) — new band
  ['hate-to-say-i-told-you-so-hives', 'Hate to Say I Told You So', 'The Hives', 'E minor', 138, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['tick-tick-boom-hives', 'Tick Tick Boom', 'The Hives', 'D major', 140, 3, 'D1', 'REP88', 'STD_MIX', 'D A G D'],

  // Rammstein (2) — new band
  ['du-hast-rammstein', 'Du Hast', 'Rammstein', 'D minor', 125, 3, 'DmP', 'REP80', 'LOW_POWER', 'Dm F C G'],
  ['sonne-rammstein', 'Sonne', 'Rammstein', 'E minor', 124, 3, 'EmP3', 'REP88', 'LOW_POWER', 'Em G D A'],

  // Ministry (2) — new band
  ['n-w-o-ministry', 'N.W.O.', 'Ministry', 'E minor', 140, 4, 'EmP2', 'REP80', 'EB_POWER', 'Em G D A'],
  ['jesus-built-my-hotrod-ministry', 'Jesus Built My Hotrod', 'Ministry', 'D minor', 160, 4, 'DmP2', 'REP88', 'EB_POWER', 'Dm F C G'],

  // Kreator (2) — new band
  ['pleasure-to-kill-kreator', 'Pleasure to Kill', 'Kreator', 'E minor', 196, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['violent-revolution-kreator', 'Violent Revolution', 'Kreator', 'D minor', 140, 3, 'DmP2', 'REP80', 'EB_POWER', 'Dm F C G'],

  // At the Gates (2) — new band
  ['slaughter-of-the-soul-at-the-gates', 'Slaughter of the Soul', 'At the Gates', 'E minor', 165, 4, 'EmP2', 'REP88', 'LOW_POWER', 'Em G D A'],
  ['blinded-by-fear-at-the-gates', 'Blinded by Fear', 'At the Gates', 'D minor', 180, 4, 'DmP3', 'REP80', 'LOW_POWER', 'Dm F C G'],

  // Carcass (2) — new band
  ['heartwork-carcass', 'Heartwork', 'Carcass', 'D minor', 150, 4, 'DmP2', 'REP88', 'LOW_POWER', 'Dm F C G'],
  ['corporal-jigsore-quandary-carcass', 'Corporal Jigsore Quandary', 'Carcass', 'E minor', 140, 4, 'EmP3', 'REP80', 'LOW_POWER', 'Em G D A'],

  // Converge (2) — new band
  ['concubine-converge', 'Concubine', 'Converge', 'E minor', 186, 4, 'EmP3', 'REP88', 'LOW_POWER', 'Em G D A'],
  ['the-broken-vow-converge', 'The Broken Vow', 'Converge', 'D minor', 170, 4, 'DmP3', 'REP80', 'LOW_POWER', 'Dm F C G'],

  // Every Time I Die (2) — new band
  ['werewolf-every-time-i-die', "We'rewolf", 'Every Time I Die', 'D minor', 160, 4, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['map-change-every-time-i-die', 'Map Change', 'Every Time I Die', 'E minor', 130, 3, 'EmP2', 'REP88', 'DROP_D_POWER', 'Em G D A'],

  // The Wonder Years (2) — new band
  ['came-out-swinging-wonder-years', 'Came Out Swinging', 'The Wonder Years', 'D major', 170, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['passing-through-a-screen-door-wonder-years', 'Passing Through a Screen Door', 'The Wonder Years', 'D major', 150, 3, 'D2', 'REP88', 'STD_MIX', 'D A G D'],

  // Mayday Parade (2) — new band
  ['jamie-all-over-mayday-parade', 'Jamie All Over', 'Mayday Parade', 'D major', 132, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],
  ['miserable-at-best-mayday-parade', 'Miserable at Best', 'Mayday Parade', 'C major', 76, 2, 'C1', 'REP88', 'STD_OPEN', 'C G Am F'],

  // Jinjer (2) — new band
  ['pisces-jinjer', 'Pisces', 'Jinjer', 'D minor', 125, 4, 'DmP3', 'REP88', 'LOW_POWER', 'Dm F C G'],
  ['judgement-and-punishment-jinjer', 'Judgement (& Punishment)', 'Jinjer', 'E minor', 140, 4, 'EmP2', 'REP80', 'LOW_POWER', 'Em G D A'],

  // Lacuna Coil (2) — new band
  ["heavens-a-lie-lacuna-coil", "Heaven's a Lie", 'Lacuna Coil', 'E minor', 130, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['our-truth-lacuna-coil', 'Our Truth', 'Lacuna Coil', 'D minor', 125, 3, 'Dm2', 'REP88', 'STD_MIX', 'Dm F C G'],

  // Within Temptation (2) — new band
  ['ice-queen-within-temptation', 'Ice Queen', 'Within Temptation', 'E minor', 128, 3, 'Em1', 'REP_LONG', 'STD_MIX', 'Em C G D'],
  ['stand-my-ground-within-temptation', 'Stand My Ground', 'Within Temptation', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Epica (2) — new band
  ['the-phantom-agony-epica', 'The Phantom Agony', 'Epica', 'D minor', 120, 4, 'DmP3', 'REP_LONG', 'STD_POWER', 'Dm F C G'],
  ['storm-the-sorrow-epica', 'Storm the Sorrow', 'Epica', 'E minor', 140, 3, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],

  // Otep (2) — new band
  ['blood-pigs-otep', 'Blood Pigs', 'Otep', 'D minor', 120, 4, 'DmP2', 'REP88', 'LOW_POWER', 'Dm F C G'],
  ['ghostflowers-otep', 'Ghostflowers', 'Otep', 'E minor', 130, 3, 'EmP2', 'REP80', 'LOW_POWER', 'Em G D A'],

  // Walls of Jericho (2) — new band
  ['a-trigger-full-of-promises-walls-of-jericho', 'A Trigger Full of Promises', 'Walls of Jericho', 'D minor', 170, 4, 'DmP3', 'REP88', 'LOW_POWER', 'Dm F C G'],
  ['the-american-dream-walls-of-jericho', 'The American Dream', 'Walls of Jericho', 'E minor', 160, 4, 'EmP3', 'REP80', 'LOW_POWER', 'Em G D A'],

  // Girlschool (2) — new band
  ['race-with-the-devil-girlschool', 'Race with the Devil', 'Girlschool', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['hit-and-run-girlschool', 'Hit and Run', 'Girlschool', 'D minor', 160, 3, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Battle Beast (2) — new band
  ['no-more-hollywood-endings-battle-beast', 'No More Hollywood Endings', 'Battle Beast', 'D minor', 140, 4, 'DmP3', 'REP88', 'LOW_POWER', 'Dm F C G'],
  ['eden-battle-beast', 'Eden', 'Battle Beast', 'E minor', 130, 3, 'EmP2', 'REP80', 'LOW_POWER', 'Em G D A'],

  // Fear Factory (2) — new band
  ['replica-fear-factory', 'Replica', 'Fear Factory', 'D minor', 150, 4, 'DmP3', 'REP88', 'LOW_POWER', 'Dm F C G'],
  ['demanufacture-fear-factory', 'Demanufacture', 'Fear Factory', 'E minor', 180, 4, 'EmP2', 'REP88', 'LOW_POWER', 'Em G D A'],

  // Thin Lizzy (2) — deep cuts
  ['emerald-thin-lizzy', 'Emerald', 'Thin Lizzy', 'E minor', 160, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['the-rocker-thin-lizzy', 'The Rocker', 'Thin Lizzy', 'A major', 140, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],

  // Blue Oyster Cult (2) — deep cuts
  ['burnin-for-you-blue-oyster-cult', "Burnin' for You", 'Blue Oyster Cult', 'A minor', 123, 3, 'Am1', 'REP80', 'STD_MIX', 'Am C G D'],
  ['astronomy-blue-oyster-cult', 'Astronomy', 'Blue Oyster Cult', 'E minor', 120, 3, 'Em2', 'REP_LONG', 'STD_MIX', 'Em G D A'],

  // UFO (2) — deep cuts
  ['lights-out-ufo', 'Lights Out', 'UFO', 'E minor', 145, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['too-hot-to-handle-ufo', 'Too Hot to Handle', 'UFO', 'A major', 150, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],

  // Scorpions (2) — deep cuts
  ['blackout-scorpions', 'Blackout', 'Scorpions', 'E minor', 140, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['the-zoo-scorpions', 'The Zoo', 'Scorpions', 'E minor', 120, 3, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],

  // Saxon (2) — deep cuts
  ['princess-of-the-night-saxon', 'Princess of the Night', 'Saxon', 'E minor', 145, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['strong-arm-of-the-law-saxon', 'Strong Arm of the Law', 'Saxon', 'E minor', 150, 3, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],

  // Testament (2) — deep cuts
  ['over-the-wall-testament', 'Over the Wall', 'Testament', 'E minor', 190, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['alone-in-the-dark-testament', 'Alone in the Dark', 'Testament', 'D minor', 160, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Anthrax (2) — deep cuts
  ['among-the-living-anthrax', 'Among the Living', 'Anthrax', 'E minor', 180, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['efilnikufesin-nfl-anthrax', 'Efilnikufesin (N.F.L.)', 'Anthrax', 'D minor', 160, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Megadeth (2) — deep cuts
  ['take-no-prisoners-megadeth', 'Take No Prisoners', 'Megadeth', 'E minor', 190, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['sweating-bullets-megadeth', 'Sweating Bullets', 'Megadeth', 'E minor', 140, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],

  // Slayer (2) — deep cuts
  ['postmortem-slayer', 'Postmortem', 'Slayer', 'E minor', 190, 4, 'EmP3', 'REP88', 'EB_POWER', 'Em G D A'],
  ['dead-skin-mask-slayer', 'Dead Skin Mask', 'Slayer', 'E minor', 120, 4, 'EmP2', 'REP80', 'EB_POWER', 'Em G D A'],

  // Sepultura (2) — deep cuts
  ['territory-sepultura', 'Territory', 'Sepultura', 'D minor', 145, 4, 'DmP2', 'REP88', 'LOW_POWER', 'Dm F C G'],
  ['arise-sepultura', 'Arise', 'Sepultura', 'E minor', 150, 4, 'EmP3', 'REP80', 'LOW_POWER', 'Em G D A'],

  // Machine Head (2) — deep cuts
  ['old-machine-head', 'Old', 'Machine Head', 'D minor', 145, 4, 'DmP3', 'REP88', 'EB_POWER', 'Dm F C G'],
  ['the-blood-the-sweat-the-tears-machine-head', 'The Blood, the Sweat, the Tears', 'Machine Head', 'E minor', 140, 3, 'EmP2', 'REP80', 'LOW_POWER', 'Em G D A'],

  // Lamb of God (2) — deep cuts
  ['hourglass-lamb-of-god', 'Hourglass', 'Lamb of God', 'E minor', 165, 4, 'EmP3', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['descending-lamb-of-god', 'Descending', 'Lamb of God', 'D minor', 160, 4, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Trivium (2) — deep cuts
  ['like-light-to-the-flies-trivium', 'Like Light to the Flies', 'Trivium', 'E minor', 172, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['throes-of-perdition-trivium', 'Throes of Perdition', 'Trivium', 'D minor', 160, 4, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Avenged Sevenfold (2) — deep cuts
  ['unholy-confessions-avenged-sevenfold', 'Unholy Confessions', 'Avenged Sevenfold', 'D minor', 165, 4, 'DmP2', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['the-stage-avenged-sevenfold', 'The Stage', 'Avenged Sevenfold', 'D minor', 135, 4, 'DmP3', 'REP_LONG', 'DROP_D_POWER', 'Dm F C G'],

  // Bullet for My Valentine (2) — deep cuts
  ['suffocating-under-words-of-sorrow-bfmv', 'Suffocating Under Words of Sorrow', 'Bullet for My Valentine', 'D minor', 160, 4, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['four-words-to-choke-upon-bfmv', '4 Words (To Choke Upon)', 'Bullet for My Valentine', 'E minor', 170, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],

  // Bring Me The Horizon (2) — deep cuts
  ['it-never-ends-bmth', 'It Never Ends', 'Bring Me The Horizon', 'D minor', 140, 4, 'DmP2', 'REP88', 'LOW_POWER', 'Dm F C G'],
  ['chelsea-smile-bmth', 'Chelsea Smile', 'Bring Me The Horizon', 'E minor', 180, 4, 'EmP3', 'REP80', 'LOW_POWER', 'Em G D A'],

  // Sleep Token (2) — deep cuts
  ['take-me-back-to-eden-sleep-token', 'Take Me Back to Eden', 'Sleep Token', 'E minor', 120, 3, 'EmP2', 'REP_LONG', 'LOW_POWER', 'Em G D A'],
  ['the-apparition-sleep-token', 'The Apparition', 'Sleep Token', 'D minor', 130, 3, 'DmP2', 'REP88', 'LOW_POWER', 'Dm F C G'],

  // Spiritbox (2) — deep cuts
  ['holy-roller-spiritbox', 'Holy Roller', 'Spiritbox', 'D minor', 180, 4, 'DmP3', 'REP88', 'DROP_CS_POWER', 'Dm F C G'],
  ['the-void-spiritbox', 'The Void', 'Spiritbox', 'E minor', 160, 4, 'EmP2', 'REP80', 'DROP_CS_POWER', 'Em G D A'],

  // Arch Enemy (2) — deep cuts
  ['war-eternal-arch-enemy', 'War Eternal', 'Arch Enemy', 'D minor', 170, 4, 'DmP3', 'REP88', 'LOW_POWER', 'Dm F C G'],
  ['you-will-know-my-name-arch-enemy', 'You Will Know My Name', 'Arch Enemy', 'E minor', 140, 4, 'EmP2', 'REP80', 'LOW_POWER', 'Em G D A'],

  // Nightwish (2) — deep cuts
  ['storytime-nightwish', 'Storytime', 'Nightwish', 'D minor', 130, 3, 'Dm1', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['amaranth-nightwish', 'Amaranth', 'Nightwish', 'D minor', 130, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Evanescence (2) — deep cuts
  ['sweet-sacrifice-evanescence', 'Sweet Sacrifice', 'Evanescence', 'D minor', 140, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['use-my-voice-evanescence', 'Use My Voice', 'Evanescence', 'D major', 120, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],

  // The Pretty Reckless (2) — deep cuts
  ['messed-up-world-pretty-reckless', 'Messed Up World', 'The Pretty Reckless', 'E minor', 135, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['take-me-down-pretty-reckless', 'Take Me Down', 'The Pretty Reckless', 'E minor', 100, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],

  // Flyleaf (2) — deep cuts
  ['fully-alive-flyleaf', 'Fully Alive', 'Flyleaf', 'E minor', 150, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['missing-flyleaf', 'Missing', 'Flyleaf', 'D minor', 140, 3, 'DmP2', 'REP88', 'DROP_D_POWER', 'Dm F C G'],

  // Foo Fighters (2) — deep cuts
  ['big-me-foo-fighters', 'Big Me', 'Foo Fighters', 'G major', 120, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['hey-johnny-park-foo-fighters', 'Hey, Johnny Park!', 'Foo Fighters', 'D major', 140, 3, 'D1', 'REP88', 'STD_MIX', 'D A G D'],

  // Alice In Chains (2) — deep cuts
  ['brush-away-alice-in-chains', 'Brush Away', 'Alice In Chains', 'E minor', 100, 3, 'Em1', 'REP80', 'EB_MIX', 'Em C G D'],
  ['your-decision-alice-in-chains', 'Your Decision', 'Alice In Chains', 'D major', 110, 2, 'D1', 'REP88', 'STD_MIX', 'D A G D']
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

export const EXPANSION15_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION15_PATTERNS[pattern];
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

export const EXPANSION15_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
