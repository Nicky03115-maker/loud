// Fingerpicking Pattern Trainer: three patterns, easy to hard.
// steps = finger picks in one 4/4 bar. slot 0..7 is the eighth-note place:
// 1, and, 2, and, 3, and, 4, and.
// T = thumb, 1 = index. Strings: 6 = low E, 5 = A, 3 = G, 2 = B.
// Finger names and beat numbers only.

export const FINGERPICK_TRAINER_BPM = Object.freeze({ min: 50, max: 120, step: 5, default: 100 });
export const FINGERPICK_TRAINER_COUNT_IN = 4;

export const FINGERPICK_TRAINER_PATTERNS = [
  {
    id: 'thumb-only',
    name: 'Thumb only',
    level: 'Easy',
    summary: 'Bass notes only. One thumb pluck on each beat.',
    steps: [
      { finger: 'T', string: '6', slot: 0 },
      { finger: 'T', string: '6', slot: 2 },
      { finger: 'T', string: '6', slot: 4 },
      { finger: 'T', string: '6', slot: 6 }
    ],
    tips: [
      'Rest your index and middle fingers. Let the thumb do all the work.',
      'Keep the thumb loose and pluck one bass note on each beat.',
      'Stay on the low E string for all four beats.'
    ],
    songs: [
      { id: 'blowin-in-the-wind-bob-dylan', style: 'Folk' },
      { id: 'the-sound-of-silence-simon-and-garfunkel', style: 'Folk' },
      { id: 'let-it-be', style: 'Ballad' },
      { id: 'take-me-home-country-roads-john-denver', style: 'Country' },
      { id: 'i-walk-the-line-johnny-cash', style: 'Country' },
      { id: 'vincent-don-mclean', style: 'Ballad' }
    ]
  },
  {
    id: 'alternating-thumb',
    name: 'Alternating thumb',
    level: 'Medium',
    summary: 'Thumb moves between two bass strings. Index picks a top string between them.',
    steps: [
      { finger: 'T', string: '5', slot: 0 },
      { finger: '1', string: '3', slot: 1 },
      { finger: 'T', string: '6', slot: 2 },
      { finger: 'T', string: '5', slot: 4 },
      { finger: '1', string: '3', slot: 5 },
      { finger: 'T', string: '6', slot: 6 }
    ],
    tips: [
      'Move the thumb between the A string and the low E string.',
      'Let the index finger pick the G string on the "and" after beats 1 and 3.',
      'Keep the top note light so the bass stays steady.'
    ],
    songs: [
      { id: 'elizabeth-cotten-freight-train', style: 'Fingerstyle' },
      { id: 'doc-watson-deep-river-blues', style: 'Fingerstyle' },
      { id: 'doc-watson-shady-grove', style: 'Folk' },
      { id: 'folsom-prison-blues-johnny-cash', style: 'Country' },
      { id: 'ring-of-fire', style: 'Country' },
      { id: 'the-house-of-the-rising-sun-the-animals', style: 'Ballad' }
    ]
  },
  {
    id: 'simple-travis',
    name: 'Simple Travis style',
    level: 'Hard',
    summary: 'Thumb keeps the bass moving while index picks top strings between each bass note.',
    steps: [
      { finger: 'T', string: '5', slot: 0 },
      { finger: '1', string: '3', slot: 1 },
      { finger: 'T', string: '6', slot: 2 },
      { finger: '1', string: '2', slot: 3 },
      { finger: 'T', string: '5', slot: 4 },
      { finger: '1', string: '3', slot: 5 },
      { finger: 'T', string: '6', slot: 6 },
      { finger: '1', string: '2', slot: 7 }
    ],
    tips: [
      'Keep the thumb moving between the A string and the low E string.',
      'Let the index finger pick the G and B strings between the bass notes.',
      'Play the thumb and finger at an even volume. Start slow before you raise the tempo.'
    ],
    songs: [
      { id: 'the-boxer-simon-and-garfunkel', style: 'Fingerstyle' },
      { id: 'merle-travis-sixteen-tons', style: 'Country' },
      { id: 'merle-travis-dark-as-a-dungeon', style: 'Country' },
      { id: '1952-vincent-black-lightning-richard-thompson', style: 'Fingerstyle' },
      { id: 'dust-in-the-wind', style: 'Fingerstyle' },
      { id: 'tears-in-heaven-eric-clapton', style: 'Ballad' }
    ]
  }
];

export function fingerpickTrainerPatternById(id) {
  return FINGERPICK_TRAINER_PATTERNS.find((pattern) => pattern.id === id) || null;
}

export function fingerpickTrainerBeatInfo(slot) {
  const beat = Math.floor(slot / 2) + 1;
  const isAnd = slot % 2 === 1;
  return { beat, isAnd };
}

export function fingerpickTrainerFingerWord(finger) {
  if (finger === 'T') return 'thumb';
  if (finger === '1') return 'index';
  if (finger === '2') return 'middle';
  return 'finger';
}

export function fingerpickTrainerStringName(string) {
  const names = {
    '6': 'low E',
    '5': 'A',
    '4': 'D',
    '3': 'G',
    '2': 'B',
    '1': 'high E'
  };
  return names[String(string)] || 'string ' + string;
}
