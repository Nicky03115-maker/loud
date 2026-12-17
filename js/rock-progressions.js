// Rock Progressions: famous four-chord loops for the Learn page.
// Easiest first. Every chord name is in the chord library.
// Songs are only listed when the app song is known to use the loop.

export const PROG_BPM = Object.freeze({ min: 50, max: 120, default: 70 });
export const PROG_BEATS = 4;
export const PROG_COUNT_IN = 4;
export const PROG_PATTERN_IDS = Object.freeze(['four-down', 'eighth-rock', 'classic-rock']);

export const PROGRESSIONS = [
  {
    id: 'd-a-g-d',
    name: 'The Campfire',
    chords: ['D', 'A', 'G', 'D'],
    note: 'Warm and simple. A classic campfire and classic rock loop.',
    songs: ['bad-moon-rising']
  },
  {
    id: 'g-c-d-g',
    name: 'The Stadium Anthem',
    chords: ['G', 'C', 'D', 'G'],
    note: 'Big and bright. A stadium sing-along sound.',
    songs: []
  },
  {
    id: 'a-d-e-a',
    name: 'The Rock and Roll',
    chords: ['A', 'D', 'E', 'A'],
    note: 'Bold and easy. The classic three-chord rock sound.',
    songs: ['blitzkrieg-bop']
  },
  {
    id: 'e-a-b7-e',
    name: 'The Old-School Rock',
    chords: ['E', 'A', 'B7', 'E'],
    note: 'Bright 1950s rock and roll. B7 pulls the loop back to E.',
    songs: []
  },
  {
    id: 'g-d-em-c',
    name: 'The Singalong',
    chords: ['G', 'D', 'Em', 'C'],
    note: 'Bright and hopeful. One of the most used pop and rock loops.',
    songs: ['when-i-come-around', 'dont-stop-believin']
  },
  {
    id: 'em-c-g-d',
    name: 'The Minor Lift',
    chords: ['Em', 'C', 'G', 'D'],
    note: 'Starts sad and lifts up. Great for big rock choruses.',
    songs: ['zombie']
  },
  {
    id: 'em-g-d-a',
    name: 'The Driving Climb',
    chords: ['Em', 'G', 'D', 'A'],
    note: 'A driving minor climb. Common in modern rock.',
    songs: ['boulevard-of-broken-dreams']
  },
  {
    id: 'c-g-am-f',
    name: 'The Pop Loop',
    chords: ['C', 'G', 'Am', 'F'],
    note: 'A warm pop loop. Used in many acoustic sing-alongs.',
    songs: ['let-it-be']
  },
  {
    id: 'am-f-c-g',
    name: 'The Heartbreaker',
    chords: ['Am', 'F', 'C', 'G'],
    note: 'A warm, emotional roll. Common in ballads and rock songs.',
    songs: ['otherside']
  },
  {
    id: 'am-c-d-f',
    name: 'The Minor Walk',
    chords: ['Am', 'C', 'D', 'F'],
    note: 'A tense minor walk. It pulls back to Am on the repeat.',
    songs: []
  }
];
