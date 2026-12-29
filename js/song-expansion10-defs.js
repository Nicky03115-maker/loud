// Catalog definitions for the 100 songs added in the tenth library expansion.
// 50 bands, two songs each: 25 bands new to the app and 25 bands with deep cuts.
// Rush, Boston, ZZ Top and Thin Lizzy were already in the app, so they were
// swapped for Bad Company, Nazareth, Bachman-Turner Overdrive and Tesla.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note, with standard tuning and no capo.
// Every chord name used here exists in the chord library with more than one shape.

import { EXPANSION9_PATTERNS } from './song-expansion9-defs.js';

// Same 11-section progression shapes as the ninth expansion: every chart uses
// all eleven sections in song order.
export const EXPANSION10_PATTERNS = EXPANSION9_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // UFO (2) — new band
  ['doctor-doctor-ufo', 'Doctor Doctor', 'UFO', 'A major', 138, 2, 'A1', 'REP80', 'STD_MIX', 'D A E A'],
  ['rock-bottom-ufo', 'Rock Bottom', 'UFO', 'E minor', 138, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],

  // Deep Purple (2) — new band
  ['highway-star', 'Highway Star', 'Deep Purple', 'E minor', 168, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['burn-deep-purple', 'Burn', 'Deep Purple', 'E minor', 136, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Rainbow (2) — new band
  ['since-you-been-gone', 'Since You Been Gone', 'Rainbow', 'A major', 124, 2, 'A1', 'REP80', 'STD_MIX', 'D A E A'],
  ['long-live-rock-and-roll', "Long Live Rock 'n' Roll", 'Rainbow', 'E minor', 128, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],

  // Blue Oyster Cult (2) — new band
  ['dont-fear-the-reaper', "(Don't Fear) The Reaper", 'Blue Oyster Cult', 'A minor', 140, 2, 'Am1', 'REP80', 'STD_MIX', 'Am C G D'],
  ['godzilla-blue-oyster-cult', 'Godzilla', 'Blue Oyster Cult', 'E minor', 136, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Steppenwolf (2) — new band
  ['born-to-be-wild-steppenwolf', 'Born to Be Wild', 'Steppenwolf', 'E major', 122, 2, 'E1', 'REP80', 'STD_OPEN', 'E A B7 E'],
  ['magic-carpet-ride', 'Magic Carpet Ride', 'Steppenwolf', 'A minor', 112, 2, 'Am2', 'REP80', 'STD_OPEN', 'Am C G D'],

  // Grand Funk Railroad (2) — new band
  ['were-an-american-band', "We're an American Band", 'Grand Funk Railroad', 'A major', 128, 2, 'A1', 'REP80', 'STD_MIX', 'D A E A'],
  ['some-kind-of-wonderful', 'Some Kind of Wonderful', 'Grand Funk Railroad', 'C major', 130, 2, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],

  // Ted Nugent (2) — new band
  ['cat-scratch-fever', 'Cat Scratch Fever', 'Ted Nugent', 'E minor', 124, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['stranglehold', 'Stranglehold', 'Ted Nugent', 'E minor', 110, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Europe (2) — new band
  ['the-final-countdown', 'The Final Countdown', 'Europe', 'E minor', 118, 3, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['rock-the-night', 'Rock the Night', 'Europe', 'E minor', 132, 3, 'EmP', 'REP80', 'EB_POWER', 'Em G D A'],

  // Cinderella (2) — new band
  ['shake-me-cinderella', 'Shake Me', 'Cinderella', 'E minor', 140, 3, 'EmP2', 'REP80', 'EB_POWER', 'Em G D A'],
  ['nobodys-fool', "Nobody's Fool", 'Cinderella', 'E minor', 72, 2, 'Em1', 'REP80', 'EB_OPEN', 'Em C G D'],

  // Skid Row (2) — new band
  ['18-and-life', '18 and Life', 'Skid Row', 'E minor', 92, 2, 'Em1', 'REP80', 'EB_OPEN', 'Em C G D'],
  ['slave-to-the-grind', 'Slave to the Grind', 'Skid Row', 'E minor', 152, 4, 'EmP3', 'REP80', 'EB_POWER', 'Em G D A'],

  // Warrant (2) — new band
  ['cherry-pie', 'Cherry Pie', 'Warrant', 'A major', 122, 2, 'A1', 'REP80', 'EB_MIX', 'D A E A'],
  ['heaven-warrant', 'Heaven', 'Warrant', 'G major', 76, 1, 'G1', 'REP80', 'EB_OPEN', 'G D Em C'],

  // W.A.S.P. (2) — new band
  ['wild-child-wasp', 'Wild Child', 'W.A.S.P.', 'E minor', 140, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['i-wanna-be-somebody', 'I Wanna Be Somebody', 'W.A.S.P.', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Accept (2) — new band
  ['balls-to-the-wall', 'Balls to the Wall', 'Accept', 'E minor', 120, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['metal-heart', 'Metal Heart', 'Accept', 'E minor', 140, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],

  // Saxon (2) — new band
  ['wheels-of-steel', 'Wheels of Steel', 'Saxon', 'E minor', 136, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['denim-and-leather', 'Denim and Leather', 'Saxon', 'E major', 130, 2, 'E1', 'REP80', 'STD_OPEN', 'E A B7 E'],

  // Diamond Head (2) — new band
  ['am-i-evil', 'Am I Evil?', 'Diamond Head', 'E minor', 164, 4, 'EmP', 'REP88', 'STD_POWER', 'Em G D A'],
  ['helpless-diamond-head', 'Helpless', 'Diamond Head', 'E minor', 140, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],

  // Venom (2) — new band
  ['black-metal-venom', 'Black Metal', 'Venom', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['countess-bathory', 'Countess Bathory', 'Venom', 'E minor', 150, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],

  // Twisted Sister (2) — new band
  ['were-not-gonna-take-it', "We're Not Gonna Take It", 'Twisted Sister', 'E major', 128, 2, 'E1', 'REP80', 'STD_OPEN', 'E A B7 E'],
  ['i-wanna-rock', 'I Wanna Rock', 'Twisted Sister', 'E major', 144, 3, 'E1', 'REP80', 'STD_OPEN', 'E A B7 E'],

  // Quiet Riot (2) — new band
  ['metal-health', 'Metal Health (Bang Your Head)', 'Quiet Riot', 'E minor', 130, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['cum-on-feel-the-noize', 'Cum on Feel the Noize', 'Quiet Riot', 'E major', 128, 2, 'E1', 'REP80', 'STD_OPEN', 'E A B7 E'],

  // Poison (2) — new band
  ['talk-dirty-to-me', 'Talk Dirty to Me', 'Poison', 'A major', 140, 2, 'A1', 'REP80', 'STD_MIX', 'D A E A'],
  ['every-rose-has-its-thorn', 'Every Rose Has Its Thorn', 'Poison', 'G major', 70, 1, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Ratt (2) — new band
  ['round-and-round-ratt', 'Round and Round', 'Ratt', 'E minor', 128, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['lay-it-down-ratt', 'Lay It Down', 'Ratt', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Dokken (2) — new band
  ['tooth-and-nail', 'Tooth and Nail', 'Dokken', 'E minor', 136, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['alone-again-dokken', 'Alone Again', 'Dokken', 'E minor', 80, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],

  // Bad Company (2) — new band, swapped in for Rush
  ['cant-get-enough', "Can't Get Enough", 'Bad Company', 'C major', 118, 2, 'C2', 'REP80', 'STD_MIX', 'C G Am F'],
  ['shooting-star-bad-company', 'Shooting Star', 'Bad Company', 'A minor', 76, 2, 'Am1', 'REP80', 'STD_MIX', 'Am C G D'],

  // Nazareth (2) — new band, swapped in for Boston
  ['hair-of-the-dog', 'Hair of the Dog', 'Nazareth', 'E minor', 134, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['love-hurts', 'Love Hurts', 'Nazareth', 'A major', 76, 2, 'A1', 'REP80', 'STD_MIX', 'D A E A'],

  // Bachman-Turner Overdrive (2) — new band, swapped in for ZZ Top
  ['you-aint-seen-nothing-yet', "You Ain't Seen Nothing Yet", 'Bachman-Turner Overdrive', 'A major', 122, 2, 'A1', 'REP80', 'STD_MIX', 'D A E A'],
  ['takin-care-of-business', "Takin' Care of Business", 'Bachman-Turner Overdrive', 'C major', 126, 2, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],

  // Tesla (2) — new band, swapped in for Thin Lizzy
  ['modern-day-cowboy', 'Modern Day Cowboy', 'Tesla', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['heavens-trail-no-way-out', "Heaven's Trail (No Way Out)", 'Tesla', 'E minor', 128, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],

  // Slipknot (2) — deep cuts
  ['prelude-3-0', 'Prelude 3.0', 'Slipknot', 'E minor', 128, 3, 'EmP', 'REP80', 'DROP_B_POWER', 'Em G D A'],
  ['circle-slipknot', 'Circle', 'Slipknot', 'E minor', 108, 3, 'EmP2', 'REP80', 'DROP_B_POWER', 'Em G D A'],

  // Metallica (2) — deep cuts
  ['the-shortest-straw', 'The Shortest Straw', 'Metallica', 'E minor', 140, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['dyers-eve', 'Dyers Eve', 'Metallica', 'E minor', 196, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],

  // Pantera (2) — deep cuts
  ['drag-the-waters', 'Drag the Waters', 'Pantera', 'D minor', 125, 3, 'DmP', 'REP80', 'D_STD_POWER', 'Dm F C G'],
  ['suicide-note-pt-2', 'Suicide Note Pt. 2', 'Pantera', 'D minor', 140, 4, 'DmP3', 'REP88', 'D_STD_POWER', 'Dm F C G'],

  // Korn (2) — deep cuts
  ['dead-bodies-everywhere', 'Dead Bodies Everywhere', 'Korn', 'D minor', 110, 3, 'DmP2', 'REP80', 'DROP_A_POWER', 'Dm F C G'],
  ['good-god-korn', 'Good God', 'Korn', 'D minor', 120, 3, 'DmP', 'REP80', 'DROP_A_POWER', 'Dm F C G'],

  // Deftones (2) — deep cuts
  ['root-deftones', 'Root', 'Deftones', 'D minor', 132, 3, 'DmP2', 'REP80', 'DROP_CS_POWER', 'Dm F C G'],
  ['rocket-skates', 'Rocket Skates', 'Deftones', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_CS_POWER', 'Em G D A'],

  // Tool (2) — deep cuts
  ['prison-sex', 'Prison Sex', 'Tool', 'D minor', 112, 3, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['eulogy-tool', 'Eulogy', 'Tool', 'D minor', 102, 4, 'DmP3', 'REP88', 'DROP_D_POWER', 'Dm F C G'],

  // Alice In Chains (2) — deep cuts
  ['dont-follow-aic', "Don't Follow", 'Alice In Chains', 'E minor', 88, 2, 'Em1', 'REP80', 'EB_OPEN', 'Em C G D'],
  ['shame-in-you', 'Shame in You', 'Alice In Chains', 'E minor', 82, 2, 'Em1', 'REP80', 'EB_OPEN', 'Em C G D'],

  // Soundgarden (2) — deep cuts
  ['hunted-down-soundgarden', 'Hunted Down', 'Soundgarden', 'D minor', 130, 3, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['searching-with-my-good-eye-closed', 'Searching with My Good Eye Closed', 'Soundgarden', 'E minor', 120, 4, 'EmP3', 'REP88', 'DROP_D_POWER', 'Em G D A'],

  // Nirvana (2) — deep cuts
  ['radio-friendly-unit-shifter', 'Radio Friendly Unit Shifter', 'Nirvana', 'D minor', 150, 3, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['lounge-act', 'Lounge Act', 'Nirvana', 'E minor', 132, 2, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Marilyn Manson (2) — deep cuts
  ['lunchbox', 'Lunchbox', 'Marilyn Manson', 'E minor', 136, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['the-reflecting-god', 'The Reflecting God', 'Marilyn Manson', 'E minor', 132, 3, 'EmP3', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // Ice Nine Kills (2) — deep cuts
  ['communion-of-the-cursed', 'Communion of the Cursed', 'Ice Nine Kills', 'D minor', 160, 4, 'DmP', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['wurst-vacation', 'Wurst Vacation', 'Ice Nine Kills', 'D minor', 150, 4, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // System Of A Down (2) — deep cuts
  ['deer-dance', 'Deer Dance', 'System Of A Down', 'E minor', 124, 4, 'EmP3', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['revenga', 'Revenga', 'System Of A Down', 'E minor', 140, 4, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Limp Bizkit (2) — deep cuts
  ['stuck-limp-bizkit', 'Stuck', 'Limp Bizkit', 'E minor', 132, 3, 'EmP2', 'REP80', 'DROP_CS_POWER', 'Em G D A'],
  ['n-2-gether-now', 'N 2 Gether Now', 'Limp Bizkit', 'E minor', 100, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],

  // Slayer (2) — deep cuts
  ['hell-awaits', 'Hell Awaits', 'Slayer', 'D minor', 160, 4, 'DmP', 'REP88', 'EB_POWER', 'Dm F C G'],
  ['chemical-warfare', 'Chemical Warfare', 'Slayer', 'E minor', 180, 4, 'EmP3', 'REP80', 'EB_POWER', 'Em G D A'],

  // Megadeth (2) — deep cuts
  ['hangar-18', 'Hangar 18', 'Megadeth', 'E minor', 168, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['tornado-of-souls', 'Tornado of Souls', 'Megadeth', 'E minor', 180, 4, 'EmP', 'REP88', 'STD_POWER', 'Em G D A'],

  // Iron Maiden (2) — deep cuts
  ['phantom-of-the-opera', 'Phantom of the Opera', 'Iron Maiden', 'E minor', 160, 4, 'EmP', 'REP88', 'STD_POWER', 'Em G D A'],
  ['rime-of-the-ancient-mariner', 'Rime of the Ancient Mariner', 'Iron Maiden', 'E minor', 140, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],

  // Judas Priest (2) — deep cuts
  ['victim-of-changes', 'Victim of Changes', 'Judas Priest', 'E minor', 150, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-sentinel', 'The Sentinel', 'Judas Priest', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Black Sabbath (2) — deep cuts
  ['symptom-of-the-universe', 'Symptom of the Universe', 'Black Sabbath', 'E minor', 128, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-mob-rules', 'The Mob Rules', 'Black Sabbath', 'E minor', 140, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Motörhead (2) — deep cuts
  ['stay-clean', 'Stay Clean', 'Motörhead', 'E minor', 156, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['deaf-forever', 'Deaf Forever', 'Motörhead', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // AC/DC (2) — deep cuts
  ['riff-raff', 'Riff Raff', 'AC/DC', 'E minor', 150, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['if-you-want-blood', "If You Want Blood (You've Got It)", 'AC/DC', 'E minor', 148, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Testament (2) — deep cuts
  ['practice-what-you-preach', 'Practice What You Preach', 'Testament', 'E minor', 160, 4, 'EmP3', 'REP80', 'EB_POWER', 'Em G D A'],
  ['souls-of-black', 'Souls of Black', 'Testament', 'E minor', 150, 4, 'EmP2', 'REP88', 'EB_POWER', 'Em G D A'],

  // Candlebox (2) — deep cuts
  ['cover-me-candlebox', 'Cover Me', 'Candlebox', 'E minor', 130, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['simple-lessons', 'Simple Lessons', 'Candlebox', 'E minor', 108, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],

  // Cream (2) — deep cuts
  ['tales-of-brave-ulysses', 'Tales of Brave Ulysses', 'Cream', 'D minor', 112, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['swlabr', 'SWLABR', 'Cream', 'E minor', 126, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // The Doors (2) — deep cuts
  ['the-crystal-ship', 'The Crystal Ship', 'The Doors', 'D minor', 70, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['when-the-musics-over', "When the Music's Over", 'The Doors', 'E minor', 120, 3, 'EmP', 'REP_LONG', 'STD_POWER', 'Em G D A'],

  // Heart (2) — deep cuts
  ['magic-man', 'Magic Man', 'Heart', 'A minor', 100, 3, 'Am1', 'REP80', 'STD_MIX', 'Am C G D'],
  ['straight-on', 'Straight On', 'Heart', 'E minor', 128, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A']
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

export const EXPANSION10_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION10_PATTERNS[pattern];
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

export const EXPANSION10_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
