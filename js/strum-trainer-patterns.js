// Strum Pattern Trainer: four patterns, easy to hard.
// slots = eight eighth-note places in one 4/4 bar: 1, and, 2, and, 3, and, 4, and.
// A null slot is a rest. Arrows only. No lyrics and no song words.

export const STRUM_TRAINER_BPM = Object.freeze({ min: 50, max: 120, step: 5, default: 100 });
export const STRUM_TRAINER_COUNT_IN = 4;

export const STRUM_TRAINER_PATTERNS = [
  {
    id: 'all-downs',
    name: 'All downs',
    level: 'Easy',
    slots: ['down', null, 'down', null, 'down', null, 'down', null],
    strokes: ['down', 'down', 'down', 'down'],
    tips: [
      'Keep the strumming hand loose.',
      'Move from the wrist.',
      'Use the elbow only for big strums.'
    ],
    songs: [
      "knockin-on-heavens-door",
      'wish-you-were-here',
      'patience',
      'wanted-dead-or-alive',
      'ring-of-fire',
      'free-fallin'
    ]
  },
  {
    id: 'down-down-up',
    name: 'Down, down-up',
    level: 'Easy',
    slots: ['down', null, 'down', 'up', 'down', null, 'down', 'up'],
    strokes: ['down', 'down', 'up', 'down', 'down', 'up'],
    tips: [
      'Keep the strumming hand loose.',
      'Move from the wrist.',
      'Make the up stroke light and short.'
    ],
    songs: [
      'seven-nation-army',
      'learn-to-fly',
      'when-i-come-around',
      'semi-charmed-life',
      '1985',
      'wake-me-up-when-september-ends'
    ]
  },
  {
    id: 'down-up-down-up',
    name: 'Down-up, down-up',
    level: 'Medium',
    slots: ['down', 'up', 'down', 'up', 'down', 'up', 'down', 'up'],
    strokes: ['down', 'up', 'down', 'up', 'down', 'up', 'down', 'up'],
    tips: [
      'Keep the strumming hand loose.',
      'Keep the down and up strokes even.',
      'Move from the wrist.'
    ],
    songs: [
      'blitzkrieg-bop',
      'basket-case',
      'american-idiot',
      'self-esteem',
      'song-2',
      'smells-like-teen-spirit'
    ]
  },
  {
    id: 'rock-pattern',
    name: 'Rock pattern',
    level: 'Hard',
    slots: ['down', null, 'down', 'up', null, 'up', 'down', 'up'],
    strokes: ['down', 'down', 'up', 'up', 'down', 'up'],
    tips: [
      'Keep the strumming hand loose.',
      'Move from the wrist.',
      'Use the elbow only for big strums.'
    ],
    songs: [
      'back-in-black',
      'highway-to-hell',
      'sweet-child-o-mine',
      'free-fallin',
      'walk',
      'duality'
    ]
  }
];

export function strumTrainerPatternById(id) {
  return STRUM_TRAINER_PATTERNS.find((pattern) => pattern.id === id) || null;
}

export function strumTrainerBeatInfo(slot) {
  const beat = Math.floor(slot / 2) + 1;
  const isAnd = slot % 2 === 1;
  return { beat, isAnd };
}
