// Read-only short warm-up list for the Chords page.
// These rows show text only. They do not start timers, play sound, or save data.
// Left-handed setup: the left hand strums and the right hand frets.

export const CHORD_WARMUPS = [
  {
    id: 'finger-stretch',
    name: 'Finger stretch',
    how: 'Open both hands wide, then make a soft fist five times.',
    seconds: 30
  },
  {
    id: 'one-chord-strum',
    name: 'One-chord strum',
    how: 'Hold Em with your right hand and strum down slowly with your left hand.',
    seconds: 60
  },
  {
    id: 'two-chord-switch',
    name: 'Two-chord switch',
    how: 'Switch slowly between Em and C and strum once on each chord.',
    seconds: 60
  },
  {
    id: 'string-picking',
    name: 'String-by-string picking',
    how: 'Pick down and up on each string from low E to high e.',
    seconds: 60
  },
  {
    id: 'chord-shape-hold',
    name: 'Chord shape hold',
    how: 'Hold the Em shape with your right hand for one slow count of eight, then rest.',
    seconds: 30
  },
  {
    id: 'down-up-strum',
    name: 'Down-up strumming',
    how: 'Rest your right hand on muted strings and strum down and up with your left hand.',
    seconds: 60
  }
];
