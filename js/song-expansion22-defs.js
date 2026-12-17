// Catalog definitions for the 24 songs added in the twenty-second library expansion.
// All songs come from two GTA radio stations:
// The Chamber 106.6 (GTA VI) — 6 new songs, and Channel X (GTA V) — 18 new songs.
// Existing songs already in the library were not duplicated.
// Songs are normal library entries. The station name is in each chart note.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note, with standard tuning and no capo.
// Every chord name used here exists in the chord library.

import { EXPANSION18_PATTERNS } from './song-expansion18-defs.js';

// Same 11-section progression shapes as the eighteenth expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION22_PATTERNS = EXPANSION18_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // The Chamber 106.6 (GTA VI) — new songs
  ['black-sabbath-i', 'I', 'Black Sabbath', 'Eb minor', 95, 3, 'EmP2', 'REP80', 'CH_EB_POWER', 'Em G D A'],
  ['hammerhead-flotsam-and-jetsam', 'Hammerhead', 'Flotsam and Jetsam', 'E minor', 172, 4, 'EmP3', 'REP88', 'CH_STD_POWER', 'Em G D A'],
  ['freewheel-burning-judas-priest', 'Freewheel Burning', 'Judas Priest', 'G major', 124, 4, 'G5P', 'REP88', 'CH_STD_POWER', 'G D Em C'],
  ['mutual-death-warrant-power-trip', 'Mutual Death Warrant', 'Power Trip', 'B major', 105, 4, 'B5P', 'REP88', 'CH_STD_POWER', 'Em G D A'],
  ['payback-slayer', 'Payback', 'Slayer', 'B minor', 132, 4, 'B5P', 'REP88', 'CH_B_POWER', 'Em G D A'],
  ['panorama-voivod', 'Panorama', 'Voivod', 'E minor', 122, 3, 'Em2', 'REP80', 'CH_STD_MIX', 'Em G D A'],

  // Channel X (GTA V) — new songs
  ['bored-of-you-agent-orange', 'Bored of You', 'Agent Orange', 'C# minor', 144, 3, 'CsharpP', 'REP80', 'CX_STD_POWER', 'Em G D A'],
  ['my-war-black-flag', 'My War', 'Black Flag', 'C# minor', 115, 2, 'CsharpP', 'REP80', 'CX_STD_POWER', 'Em G D A'],
  ['rock-house-circle-jerks', 'Rock House', 'Circle Jerks', 'E minor', 186, 3, 'EmP2', 'REP80', 'CX_STD_POWER', 'Em G D A'],
  ['the-mouth-dont-stop-fear', "The Mouth Don't Stop (The Trouble with Women Is)", 'Fear', 'E minor', 170, 3, 'EmP2', 'REP80', 'CX_STD_POWER', 'Em G D A'],
  ['whats-next-off', "What's Next?", 'OFF!', 'D minor', 155, 3, 'DmP2', 'REP80', 'CX_STD_POWER', 'Dm F C G'],
  ['amoeba-adolescents', 'Amoeba', 'Adolescents', 'A major', 184, 3, 'A2', 'REP80', 'CX_STD_MIX', 'A E D A'],
  ['pervert-descendents', 'Pervert', 'Descendents', 'E major', 196, 3, 'E1', 'REP88', 'CX_STD_MIX', 'E A B7 E'],
  ['lexicon-devil-the-germs', 'Lexicon Devil', 'The Germs', 'E minor', 204, 4, 'EmP3', 'REP88', 'CX_STD_POWER', 'Em G D A'],
  ['life-of-crime-the-weirdos', 'Life of Crime', 'The Weirdos', 'E major', 174, 3, 'E1', 'REP80', 'CX_STD_MIX', 'E A B7 E'],
  ['abolish-government-silent-majority-tsol', 'Abolish Government / Silent Majority', 'T.S.O.L.', 'E minor', 200, 4, 'EmP3', 'REP88', 'CX_STD_POWER', 'Em G D A'],
  ['blown-away-youth-brigade', 'Blown Away', 'Youth Brigade', 'D major', 188, 3, 'D2', 'REP80', 'CX_STD_MIX', 'D A G A'],
  ['subliminal-suicidal-tendencies', 'Subliminal', 'Suicidal Tendencies', 'E minor', 168, 3, 'EmP2', 'REP80', 'CX_STD_POWER', 'Em G D A'],
  ['the-enemy-doa', 'The Enemy', 'D.O.A.', 'E minor', 184, 3, 'EmP2', 'REP80', 'CX_STD_POWER', 'Em G D A'],
  ['john-wayne-was-a-nazi-mdc', 'John Wayne Was a Nazi', 'MDC', 'E minor', 202, 4, 'EmP3', 'REP88', 'CX_STD_POWER', 'Em G D A'],
  ['dont-push-me-around-the-zeros', "Don't Push Me Around", 'The Zeros', 'A major', 172, 2, 'A1', 'REP80', 'CX_STD_MIX', 'A E D A'],
  ['los-angeles-x', 'Los Angeles', 'X', 'G major', 186, 3, 'G2', 'REP80', 'CX_STD_MIX', 'G D Em C'],
  ['i-dont-need-society-dri', "I Don't Need Society", 'D.R.I.', 'D minor', 184, 4, 'DmP3', 'REP88', 'CX_STD_POWER', 'Dm F C G'],
  ['linda-blair-redd-kross', 'Linda Blair', 'Redd Kross', 'E major', 176, 2, 'E1', 'REP80', 'CX_STD_MIX', 'E A B7 E']
];

const HARD_POWER = {
  1: 'A slow, heavy riff with simple power chords.',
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
  1: 'Chug the first power chord slowly. Add the next chord when ready.',
  2: 'Loop the verse power chords slowly. Keep the chugs short.',
  3: 'Start at half speed. Loop the verse riff before the chorus.',
  4: 'Start very slowly. Loop the first two power chords before adding more.'
};

export const EXPANSION22_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION22_PATTERNS[pattern];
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

export const EXPANSION22_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
