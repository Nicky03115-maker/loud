// Rock Progressions: common chord loops for the Learn page.
// Easiest first. Every chord name is in the chord library.
// Songs are only listed when the app song is known to use the loop.

export const PROG_BPM = Object.freeze({ min: 50, max: 120, default: 70, step: 5 });
export const PROG_BEATS = 4;
export const PROG_COUNT_IN = 4;
export const PROG_PATTERN_IDS = Object.freeze(['four-down', 'eighth-rock', 'classic-rock']);

export const PROGRESSIONS = [
  {
    id: 'em-c',
    name: 'Em and C',
    chords: ['Em', 'C'],
    roman: 'Two chord beginner loop',
    note: 'Start here. One open chord per bar. Change on the click.',
    songs: []
  },
  {
    id: 'am-g',
    name: 'Am and G',
    chords: ['Am', 'G'],
    roman: 'Two chord beginner loop',
    note: 'Two open chords. Let both shapes ring between changes.',
    songs: []
  },
  {
    id: 'g-d-em-c',
    name: 'Pop Rock Loop',
    chords: ['G', 'D', 'Em', 'C'],
    roman: 'I · V · vi · IV',
    note: 'Bright and strong. One of the most used rock loops.',
    songs: ['when-i-come-around', 'dont-stop-believin']
  },
  {
    id: 'em-c-g-d',
    name: 'Minor Lift',
    chords: ['Em', 'C', 'G', 'D'],
    roman: 'vi · IV · I · V',
    note: 'Starts minor and lifts up. Good for big choruses.',
    songs: ['zombie']
  },
  {
    id: 'g-c-d',
    name: 'Three Chord Rock',
    chords: ['G', 'C', 'D'],
    roman: 'I · IV · V',
    note: 'Three chords. One bar each. Loops back to G.',
    songs: []
  },
  {
    id: 'am-f-c-g',
    name: 'Minor Rock Loop',
    chords: ['Am', 'F', 'C', 'G'],
    roman: 'i · VI · III · VII',
    note: 'A warm minor roll. Loops back to Am.',
    songs: ['otherside']
  },
  {
    id: 'blues-12bar-a',
    name: '12-Bar Blues in A',
    chords: ['A', 'A', 'A', 'A', 'D', 'D', 'A', 'A', 'E', 'D', 'A', 'E'],
    roman: 'I · IV · V in A',
    note: 'Twelve bars. One chord per bar. Count four beats on each chord.',
    songs: []
  },
  {
    id: 'c-g-am-f',
    name: 'Pop Loop',
    chords: ['C', 'G', 'Am', 'F'],
    roman: 'I · V · vi · IV',
    note: 'A warm pop loop for acoustic strumming.',
    songs: ['let-it-be']
  },
  {
    id: 'em-g-d-a',
    name: 'Driving Climb',
    chords: ['Em', 'G', 'D', 'A'],
    roman: 'vi · I · IV · V',
    note: 'A driving minor climb. Common in modern rock.',
    songs: ['boulevard-of-broken-dreams']
  },
  {
    id: 'd-a-g-d',
    name: 'Campfire Loop',
    chords: ['D', 'A', 'G', 'D'],
    roman: 'I · V · IV · I',
    note: 'Warm and simple. A classic campfire loop.',
    songs: ['bad-moon-rising']
  }
];
