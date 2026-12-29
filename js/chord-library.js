// Builds the complete chord library from a tuning table and chord recipes.
// Shapes are generated in code, checked for chord tones and fingered with
// Nicky's system: T = thumb, 1 = index, 2 = middle, 3 = ring, 4 = pinky.
// frets and fingers run from string 6 (low E) to string 1 (high e).
// fret: -1 = muted, 0 = open, 1+ = press that fret.

const OPEN_PCS = [4, 9, 2, 7, 11, 4]; // low E, A, D, G, B, high e
const MAX_SPAN = 3;
const MAX_FRET = 15;

export const LIBRARY_ROOTS = [
  { pc: 0, name: 'C', label: 'C', spoken: ['C'], aliases: ['C'] },
  { pc: 1, name: 'C#', label: 'C# / Db', spoken: ['C sharp'], aliases: ['C#', 'Db'], aliasSpoken: ['D flat'] },
  { pc: 2, name: 'D', label: 'D', spoken: ['D'], aliases: ['D'] },
  { pc: 3, name: 'Eb', label: 'D# / Eb', spoken: ['E flat'], aliases: ['Eb', 'D#'], aliasSpoken: ['D sharp'] },
  { pc: 4, name: 'E', label: 'E', spoken: ['E'], aliases: ['E'] },
  { pc: 5, name: 'F', label: 'F', spoken: ['F'], aliases: ['F'] },
  { pc: 6, name: 'F#', label: 'F# / Gb', spoken: ['F sharp'], aliases: ['F#', 'Gb'], aliasSpoken: ['G flat'] },
  { pc: 7, name: 'G', label: 'G', spoken: ['G'], aliases: ['G'] },
  { pc: 8, name: 'Ab', label: 'G# / Ab', spoken: ['A flat'], aliases: ['Ab', 'G#'], aliasSpoken: ['G sharp'] },
  { pc: 9, name: 'A', label: 'A', spoken: ['A'], aliases: ['A'] },
  { pc: 10, name: 'Bb', label: 'A# / Bb', spoken: ['B flat'], aliases: ['Bb', 'A#'], aliasSpoken: ['A sharp'] },
  { pc: 11, name: 'B', label: 'B', spoken: ['B'], aliases: ['B'] }
];

export const LIBRARY_TYPES = [
  { id: 'major', suffix: '', label: 'Major', full: 'major', intervals: [0, 4, 7], required: [0, 4, 7] },
  { id: 'minor', suffix: 'm', label: 'Minor', full: 'minor', intervals: [0, 3, 7], required: [0, 3, 7] },
  { id: 'power', suffix: '5', label: '5 (power)', full: 'power chord', intervals: [0, 7], required: [0, 7], fullName: 'power chord' },
  { id: 'dom7', suffix: '7', label: '7', full: 'seven', intervals: [0, 4, 7, 10], required: [0, 4, 10] },
  { id: 'maj7', suffix: 'maj7', label: 'maj7', full: 'major seven', intervals: [0, 4, 7, 11], required: [0, 4, 11] },
  { id: 'm7', suffix: 'm7', label: 'm7', full: 'minor seven', intervals: [0, 3, 7, 10], required: [0, 3, 10] },
  { id: 'sus2', suffix: 'sus2', label: 'sus2', full: 'suspended second', intervals: [0, 2, 7], required: [0, 2, 7] },
  { id: 'sus4', suffix: 'sus4', label: 'sus4', full: 'suspended fourth', intervals: [0, 5, 7], required: [0, 5, 7] },
  { id: 'six', suffix: '6', label: '6', full: 'six', intervals: [0, 4, 7, 9], required: [0, 4, 9] },
  { id: 'm6', suffix: 'm6', label: 'm6', full: 'minor six', intervals: [0, 3, 7, 9], required: [0, 3, 9] },
  { id: 'add9', suffix: 'add9', label: 'add9', full: 'add nine', intervals: [0, 2, 4, 7], required: [0, 2, 4] },
  { id: 'nine', suffix: '9', label: '9', full: 'nine', intervals: [0, 2, 4, 7, 10], required: [0, 2, 4, 10] },
  { id: 'dim', suffix: 'dim', label: 'dim', full: 'diminished', intervals: [0, 3, 6], required: [0, 3, 6] },
  { id: 'aug', suffix: 'aug', label: 'aug', full: 'augmented', intervals: [0, 4, 8], required: [0, 4, 8] },
  { id: 'dim7', suffix: 'dim7', label: 'dim7', full: 'diminished seven', intervals: [0, 3, 6, 9], required: [0, 3, 6, 9] },
  { id: 'm7b5', suffix: 'm7b5', label: 'm7b5', full: 'minor seven flat five', intervals: [0, 3, 6, 10], required: [0, 3, 6, 10] },
  { id: 'm9', suffix: 'm9', label: 'm9', full: 'minor nine', intervals: [0, 2, 3, 7, 10], required: [0, 2, 3, 10] },
  { id: 'mmaj7', suffix: 'mmaj7', label: 'mmaj7', full: 'minor major seven', intervals: [0, 3, 7, 11], required: [0, 3, 7, 11] },
  { id: 'maj9', suffix: 'maj9', label: 'maj9', full: 'major nine', intervals: [0, 2, 4, 7, 11], required: [0, 2, 4, 11] }
];

const TYPE_ORDER = Object.fromEntries(LIBRARY_TYPES.map((type, index) => [type.id, index]));

// Extra small-hand shapes for common barre-heavy chords. Each one is checked
// against the chord recipe below before it joins the library.
// frets and fingers run from string 6 (low E) to string 1 (high e).
const SMALL_HAND_SHAPES = {
  'B:major': {
    frets: [-1, 2, 4, 4, 4, -1], fingers: [0, '1', '2', '3', '4', 0],
    tip: 'Play the 4 middle strings: A, D, G and B. No barre needed.'
  },
  'B:minor': {
    frets: [-1, 2, 4, 4, 3, -1], fingers: [0, '1', '3', '4', '2', 0],
    tip: 'Play the 4 middle strings: A, D, G and B. No barre needed.'
  },
  'Bb:major': {
    frets: [-1, -1, 3, 3, 3, 1], fingers: [0, 0, '2', '3', '4', '1'],
    tip: 'Play the 4 thin strings: D, G, B and thin e. No barre needed.'
  },
  'Bb:minor': {
    frets: [-1, -1, 3, 3, 2, 1], fingers: [0, 0, '3', '4', '2', '1'],
    tip: 'Play the 4 thin strings: D, G, B and thin e. No barre needed.'
  },
  'C#:major': {
    frets: [-1, -1, 3, 1, 2, 1], fingers: [0, 0, '3', '1', '2', '1'],
    barre: { fret: 1, from: 3, to: 1, finger: '1' },
    tip: 'Mini barre: finger 1 across strings G, B and thin e at fret 1.'
  },
  'C#:minor': {
    frets: [-1, -1, 2, 1, 2, 0], fingers: [0, 0, '2', '1', '3', 0],
    tip: 'Play the 4 thin strings: D, G, B and thin e. Leave thin e open.'
  },
  'D:nine': {
    frets: [-1, 5, 4, 5, 5, -1], fingers: [0, '2', '1', '3', '4', 0],
    tip: 'Play the 4 middle strings: A, D, G and B. No barre needed.'
  },
  'D:m9': {
    frets: [-1, 5, 3, 5, 5, -1], fingers: [0, '2', '1', '3', '4', 0],
    tip: 'Play the 4 middle strings: A, D, G and B. No barre needed.'
  },
  'Eb:sus2': {
    frets: [-1, -1, 3, 3, 4, -1], fingers: [0, 0, '1', '2', '3', 0],
    tip: 'Play the 3 middle strings: D, G and B. No barre needed.'
  },
  'Eb:m9': {
    frets: [-1, 6, 4, 6, 6, -1], fingers: [0, '2', '1', '3', '4', 0],
    tip: 'Play the 4 middle strings: A, D, G and B. No barre needed.'
  },
  'Eb:major': {
    frets: [-1, -1, 5, 3, 4, 3], fingers: [0, 0, '3', '1', '2', '1'],
    barre: { fret: 3, from: 3, to: 1, finger: '1' },
    tip: 'Mini barre: finger 1 across strings G, B and thin e at fret 3.'
  },
  'F:minor': {
    frets: [-1, -1, 3, 1, 1, 1], fingers: [0, 0, '3', '1', '1', '1'],
    barre: { fret: 1, from: 3, to: 1, finger: '1' },
    tip: 'Mini barre: finger 1 across strings G, B and thin e at fret 1.'
  },
  'F#:major': {
    frets: [-1, -1, 4, 3, 2, 2], fingers: [0, 0, '4', '3', '1', '1'],
    barre: { fret: 2, from: 2, to: 1, finger: '1' },
    tip: 'Mini barre: finger 1 across B and thin e at fret 2.'
  },
  'F#:minor': {
    frets: [-1, -1, 4, 2, 2, 2], fingers: [0, 0, '3', '1', '1', '1'],
    barre: { fret: 2, from: 3, to: 1, finger: '1' },
    tip: 'Mini barre: finger 1 across strings G, B and thin e at fret 2.'
  },
  'G:minor': {
    frets: [-1, -1, 0, 3, 3, 3], fingers: [0, 0, 0, '1', '2', '3'],
    tip: 'Leave the D string open. Use fingers 1, 2 and 3 on the 3 thin strings.'
  },
  'Ab:major': {
    frets: [-1, -1, 6, 5, 4, 4], fingers: [0, 0, '4', '3', '1', '1'],
    barre: { fret: 4, from: 2, to: 1, finger: '1' },
    tip: 'Mini barre: finger 1 across B and thin e at fret 4.'
  },
  'Ab:minor': {
    frets: [-1, -1, 6, 4, 4, 4], fingers: [0, 0, '3', '1', '1', '1'],
    barre: { fret: 4, from: 3, to: 1, finger: '1' },
    tip: 'Mini barre: finger 1 across strings G, B and thin e at fret 4.'
  },
  'F:major': {
    frets: [-1, -1, 3, 2, 1, 1], fingers: [0, 0, '3', '2', '1', '1'],
    barre: { fret: 1, from: 2, to: 1, finger: '1' },
    tip: 'Mini barre: finger 1 across strings B and thin e at fret 1. Use finger 2 on G fret 2 and finger 3 on D fret 3.'
  }
};

// Hand-picked easy ways that must be in the library for every chord that
// needs one. The rest are chosen from the checked open and movable shapes.
// Power chords use two fingers only: finger 1 for the root and finger 3 across
// the next two strings. The tip on every power chord tells you how to move it.
const EASY_SHAPE_DEFS = {
  'C:major': {
    frets: [-1, -1, 2, 0, 1, 0], fingers: [0, 0, '2', 0, '1', 0],
    tip: 'Easy 2-finger C. Finger 2 on the D string at fret 2 and finger 1 on the B string at fret 1. Strum the 4 thinnest strings.'
  },
  'F:major': {
    frets: [-1, -1, 3, 2, 1, -1], fingers: [0, 0, '3', '2', '1', 0],
    tip: 'Easy 3-finger F with no barre. Use fingers 3, 2 and 1. Strum the D, G and B strings.'
  },
  'G:major': {
    frets: [3, 2, 0, 0, 0, -1], fingers: ['2', '1', 0, 0, 0, 0],
    tip: 'Easy 2-finger G. Use fingers 2 and 1. Leave off the thin e string and strum the 5 thickest strings.'
  },
  'C:power': {
    frets: [-1, 3, 5, 5, -1, -1], fingers: [0, '1', '3', '3', 0, 0],
    tip: 'Easy 2-finger C5. Finger 1 on A fret 3, finger 3 across D and G at fret 5. Move the same shape up or down the neck to play other power chords.'
  },
  'C#:power': {
    frets: [-1, 4, 6, 6, -1, -1], fingers: [0, '1', '3', '3', 0, 0],
    tip: 'Easy 2-finger C#5. Finger 1 on A fret 4, finger 3 across D and G at fret 6. Move the same shape up or down the neck to play other power chords.'
  },
  'D:power': {
    frets: [-1, -1, 0, 2, 3, -1], fingers: [0, 0, 0, '1', '2', 0],
    tip: 'Easy 2-finger D5. Use the open D string, finger 1 on G fret 2 and finger 2 on B fret 3. Move the same shape up or down the neck to play other power chords.'
  },
  'Eb:power': {
    frets: [-1, 6, 8, 8, -1, -1], fingers: [0, '1', '3', '3', 0, 0],
    tip: 'Easy 2-finger Eb5. Finger 1 on A fret 6, finger 3 across D and G at fret 8. Move the same shape up or down the neck to play other power chords.'
  },
  'E:power': {
    frets: [0, 2, 2, -1, -1, -1], fingers: [0, '1', '3', 0, 0, 0],
    tip: 'Easy 2-finger E5. Leave the low E string open, finger 1 on A fret 2 and finger 3 on D fret 2. Move the same shape up or down the neck to play other power chords.'
  },
  'F:power': {
    frets: [1, 3, 3, -1, -1, -1], fingers: ['1', '3', '3', 0, 0, 0],
    tip: 'Easy 2-finger F5. Finger 1 on low E fret 1, finger 3 across A and D at fret 3. Move the same shape up or down the neck to play other power chords.'
  },
  'F#:power': {
    frets: [2, 4, 4, -1, -1, -1], fingers: ['1', '3', '3', 0, 0, 0],
    tip: 'Easy 2-finger F#5. Finger 1 on low E fret 2, finger 3 across A and D at fret 4. Move the same shape up or down the neck to play other power chords.'
  },
  'G:power': {
    frets: [3, 5, 5, -1, -1, -1], fingers: ['1', '3', '3', 0, 0, 0],
    tip: 'Easy 2-finger G5. Finger 1 on low E fret 3, finger 3 across A and D at fret 5. Move the same shape up or down the neck to play other power chords.'
  },
  'Ab:power': {
    frets: [4, 6, 6, -1, -1, -1], fingers: ['1', '3', '3', 0, 0, 0],
    tip: 'Easy 2-finger Ab5. Finger 1 on low E fret 4, finger 3 across A and D at fret 6. Move the same shape up or down the neck to play other power chords.'
  },
  'A:power': {
    frets: [-1, 0, 2, 2, -1, -1], fingers: [0, 0, '1', '3', 0, 0],
    tip: 'Easy 2-finger A5. Leave the A string open, finger 1 on D fret 2 and finger 3 on G fret 2. Move the same shape up or down the neck to play other power chords.'
  },
  'Bb:power': {
    frets: [-1, 1, 3, 3, -1, -1], fingers: [0, '1', '3', '3', 0, 0],
    tip: 'Easy 2-finger Bb5. Finger 1 on A fret 1, finger 3 across D and G at fret 3. Move the same shape up or down the neck to play other power chords.'
  },
  'B:power': {
    frets: [-1, 2, 4, 4, -1, -1], fingers: [0, '1', '3', '3', 0, 0],
    tip: 'Easy 2-finger B5. Finger 1 on A fret 2, finger 3 across D and G at fret 4. Move the same shape up or down the neck to play other power chords.'
  },
  'C#:maj9': {
    frets: [-1, 4, 1, 1, 1, 1], fingers: [0, '3', '1', '1', '1', '1'],
    barre: { fret: 1, from: 4, to: 1, finger: '1' },
    tip: 'Easy 2-finger C#maj9 shape. Lay finger 1 across strings D, G, B and thin e at fret 1. Use finger 3 on A fret 4.'
  },
  'D:maj9': {
    frets: [-1, 5, 2, 2, 2, 2], fingers: [0, '3', '1', '1', '1', '1'],
    barre: { fret: 2, from: 4, to: 1, finger: '1' },
    tip: 'Easy 2-finger Dmaj9 shape. Lay finger 1 across strings D, G, B and thin e at fret 2. Use finger 3 on A fret 5.'
  }
};

// Extra checked ways to play common open and barre chords. These sit beside
// the generated shapes: open and 3-finger ways first, harder shapes after.
const EXTRA_SHAPES = {
  'C:major': [
    {
      frets: [-1, 3, 2, 0, 1, -1], fingers: [0, '3', '2', 0, '1', 0],
      tip: 'Play the 4 thickest strings: A, D, G and B. Leave the thin e string off.'
    }
  ],
  'G:major': [
    {
      frets: [3, 2, 0, 0, 3, -1], fingers: ['2', '1', 0, 0, '3', 0],
      tip: 'Play the 5 thickest strings. Use finger 3 on the B string at fret 3. Leave the thin e string off.'
    },
    {
      frets: [-1, -1, 5, 4, 3, 3], fingers: [0, 0, '3', '2', '1', '1'],
      barre: { fret: 3, from: 2, to: 1, finger: '1' },
      tip: 'Mini barre: finger 1 across strings B and thin e at fret 3. Use finger 2 on G fret 4 and finger 3 on D fret 5.'
    }
  ],
  'D:major': [
    {
      frets: [-1, 5, 4, 2, -1, -1], fingers: [0, '3', '2', '1', 0, 0],
      tip: 'Play the A, D and G strings. Use finger 1 on G fret 2, finger 2 on D fret 4 and finger 3 on A fret 5.'
    }
  ],
  'A:major': [
    {
      frets: [-1, 0, 2, 2, 2, -1], fingers: [0, 0, '1', '2', '3', 0],
      tip: 'Play the 4 thickest strings: A, D, G and B. Leave the thin e string off.'
    }
  ],
  'E:major': [
    {
      frets: [0, 2, 2, 1, -1, -1], fingers: [0, '2', '3', '1', 0, 0],
      tip: 'Play the 4 thickest strings: low E, A, D and G. Leave the 2 thin strings off.'
    }
  ],
  'Bb:major': [
    {
      frets: [-1, 1, 3, 3, 3, -1], fingers: [0, '1', '2', '3', '4', 0],
      tip: 'Play the 4 thickest strings: A, D, G and B. Leave the thin e string off.'
    }
  ],
  'E:minor': [
    {
      frets: [-1, -1, 2, 0, 0, 3], fingers: [0, 0, '1', 0, 0, '3'],
      tip: 'Play the 4 thinnest strings. Use finger 1 on D fret 2 and finger 3 on thin e fret 3.'
    }
  ],
  'A:minor': [
    {
      frets: [-1, 0, 2, 2, 1, -1], fingers: [0, 0, '2', '3', '1', 0],
      tip: 'Play the 4 thickest strings: A, D, G and B. Leave the thin e string off.'
    }
  ],
  'D:minor': [
    {
      frets: [-1, 5, 3, 2, -1, -1], fingers: [0, '3', '2', '1', 0, 0],
      tip: 'Play the A, D and G strings. Use finger 1 on G fret 2, finger 2 on D fret 3 and finger 3 on A fret 5.'
    }
  ],
  'F#:minor': [
    {
      frets: [-1, -1, 4, 2, 2, -1], fingers: [0, 0, '3', '1', '1', 0],
      barre: { fret: 2, from: 3, to: 2, finger: '1' },
      tip: 'Mini barre: finger 1 across strings G and B at fret 2. Use finger 3 on D fret 4. Leave the thin e string off.'
    }
  ],
  'B:minor': [
    {
      frets: [-1, -1, -1, 4, 3, 2], fingers: [0, 0, 0, '3', '2', '1'],
      tip: 'Play the 3 thinnest strings: G, B and thin e. Use finger 1 on thin e fret 2, finger 2 on B fret 3 and finger 3 on G fret 4.'
    }
  ]
};

function mod(value, base = 12) {
  return ((value % base) + base) % base;
}

function uniqueLabels(fingers) {
  const used = new Set();
  for (const finger of fingers) {
    if (finger === 'T' || (typeof finger === 'string' && finger.length)) used.add(String(finger));
    else if (typeof finger === 'number' && finger > 0) used.add(String(finger));
  }
  return used;
}

// Checks the shape and gives every pressed note a finger.
// Index barre is used when more than four strings are pressed. The thumb can
// take the low E bass note when five notes are pressed and no barre fits.
function fingerShape(frets) {
  const fretted = [];
  for (let i = 0; i < 6; i += 1) {
    if (frets[i] > 0) fretted.push({ i, fret: frets[i] });
  }
  if (!fretted.length) return null;
  const min = Math.min(...fretted.map((note) => note.fret));
  const max = Math.max(...fretted.map((note) => note.fret));
  if (max - min > MAX_SPAN) return null;
  const fingers = [0, 0, 0, 0, 0, 0];

  if (fretted.length > 4) {
    const atMin = fretted.filter((note) => note.fret === min).map((note) => note.i).sort((a, b) => a - b);
    if (atMin.length >= 2) {
      const low = atMin[0];
      const high = atMin[atMin.length - 1];
      let coveredOk = true;
      for (let i = low; i <= high; i += 1) {
        if (frets[i] <= 0) {
          coveredOk = false;
          break;
        }
      }
      const others = fretted
        .filter((note) => note.fret > min)
        .sort((a, b) => a.fret - b.fret || a.i - b.i);
      if (coveredOk && others.length <= 3) {
        for (const stringIndex of atMin) fingers[stringIndex] = '1';
        const labels = ['2', '3', '4'];
        others.forEach((note, index) => {
          fingers[note.i] = labels[index];
        });
        return {
          fingers,
          barre: { fret: min, from: 6 - low, to: 6 - high, finger: '1' }
        };
      }
    }
    // Thumb grip: low E string takes the bass note, four fingers cover the rest.
    if (frets[0] > 0 && fretted.length === 5) {
      const others = fretted
        .filter((note) => note.i !== 0)
        .sort((a, b) => a.fret - b.fret || a.i - b.i);
      if (others.length <= 4) {
        fingers[0] = 'T';
        const labels = ['1', '2', '3', '4'];
        others.forEach((note, index) => {
          fingers[note.i] = labels[index];
        });
        return { fingers, barre: null, thumb: true };
      }
    }
    return null;
  }

  // Four fingers or fewer: sort by fret, then by string, low to high.
  const sorted = fretted.slice().sort((a, b) => a.fret - b.fret || a.i - b.i);
  const labels = ['1', '2', '3', '4'];
  sorted.forEach((note, index) => {
    fingers[note.i] = labels[index];
  });

  // Reject a reach that needs a barre but cannot use one (e.g. a wide
  // same-fret pair with higher notes trapped between them and no open space).
  if (fretted.length === 4) {
    const atMin = fretted.filter((note) => note.fret === min).map((note) => note.i).sort((a, b) => a - b);
    if (atMin.length >= 2) {
      const low = atMin[0];
      const high = atMin[atMin.length - 1];
      if (high - low >= 3) {
        let trappedHigher = false;
        for (let i = low + 1; i < high; i += 1) {
          if (frets[i] > min) trappedHigher = true;
        }
        if (trappedHigher) return null;
      }
    }
  }

  return { fingers, barre: null };
}

// Power chords look best with index, ring and pinky on the standard shape.
function applyPowerFingers(frets, result) {
  const sounding = [];
  for (let i = 0; i < 6; i += 1) {
    if (frets[i] >= 0) sounding.push(i);
  }
  if (sounding.length !== 3) return;
  const [a, b, c] = sounding;
  const fa = frets[a];
  const fb = frets[b];
  const fc = frets[c];
  const fingers = [0, 0, 0, 0, 0, 0];
  if (fa === 0 && fb > 0 && fb === fc) {
    fingers[b] = '1';
    fingers[c] = '3';
    result.fingers = fingers;
    result.barre = null;
    result.thumb = false;
  } else if (fa > 0 && fb === fa + 2 && fc === fa + 2) {
    fingers[a] = '1';
    fingers[b] = '3';
    fingers[c] = '4';
    result.fingers = fingers;
    result.barre = null;
    result.thumb = false;
  }
}

function validateAuthoredShape(def, rootPc, type, source = 'small') {
  const frets = def.frets;
  const fingers = def.fingers;
  if (!Array.isArray(frets) || frets.length !== 6 || !Array.isArray(fingers) || fingers.length !== 6) return null;
  const allowed = new Set(type.intervals);
  const required = type.required;
  const soundingIndexes = [];
  let openCount = 0;
  let frettedCount = 0;
  let minFret = Infinity;
  let maxFret = -Infinity;
  for (let i = 0; i < 6; i += 1) {
    const fret = frets[i];
    if (!Number.isInteger(fret) || fret < -1 || fret > MAX_FRET) return null;
    if (fret >= 0) soundingIndexes.push(i);
    if (fret === 0) openCount += 1;
    if (fret > 0) {
      frettedCount += 1;
      if (fret < minFret) minFret = fret;
      if (fret > maxFret) maxFret = fret;
    }
    const finger = fingers[i];
    if (fret > 0) {
      if (!['T', '1', '2', '3', '4'].includes(String(finger))) return null;
    } else if (finger !== 0) {
      return null;
    }
  }
  if (soundingIndexes.length < 3 || frettedCount < 1) return null;
  if (frettedCount && maxFret - minFret > MAX_SPAN) return null;
  const bassIndex = soundingIndexes[0];
  const highestString = soundingIndexes[soundingIndexes.length - 1];
  if (soundingIndexes.length !== highestString - bassIndex + 1) return null;
  const found = new Set();
  for (const index of soundingIndexes) {
    const interval = mod(OPEN_PCS[index] + frets[index] - rootPc, 12);
    if (!allowed.has(interval)) return null;
    found.add(interval);
  }
  if (!required.every((interval) => found.has(interval))) return null;

  const barre = def.barre || null;
  if (barre) {
    if (!barre.finger || !['1', '2', '3', '4'].includes(String(barre.finger))) return null;
    if (!Number.isInteger(barre.fret) || barre.fret !== minFret) return null;
    if (barre.from > 6 || barre.to < 1 || barre.from < barre.to) return null;
    for (let stringNo = barre.to; stringNo <= barre.from; stringNo += 1) {
      const i = 6 - stringNo;
      if (frets[i] < barre.fret) return null;
      if (frets[i] === barre.fret && String(fingers[i]) !== String(barre.finger)) return null;
    }
  }
  const labels = uniqueLabels(fingers);
  if (labels.size > 5) return null;
  if (labels.size === 5 && !labels.has('T')) return null;

  const coversAll = type.intervals.every((interval) => found.has(interval));
  const hasOpen = openCount > 0;
  const baseFret = hasOpen ? 1 : (barre ? barre.fret : minFret);
  const span = frettedCount ? maxFret - minFret : 0;
  return {
    frets: frets.slice(),
    fingers: fingers.slice(),
    barre,
    source,
    tip: def.tip || '',
    metrics: {
      openCount,
      frettedCount,
      mutedCount: 6 - soundingIndexes.length,
      sounding: soundingIndexes.length,
      minFret: frettedCount ? minFret : 0,
      maxFret: frettedCount ? maxFret : 0,
      span,
      baseFret,
      fingersUsed: labels.size,
      thumb: labels.has('T'),
      barre: Boolean(barre),
      barreFret: barre ? barre.fret : 0,
      coversAll,
      hasOpen,
      bassIndex,
      highestString,
      barreFrom: barre ? barre.from : 0,
      barreTo: barre ? barre.to : 0
    }
  };
}

function validateShape(frets, rootPc, type, source) {
  const allowed = new Set(type.intervals);
  const required = type.required;
  const soundingIndexes = [];
  let openCount = 0;
  let frettedCount = 0;
  let minFret = Infinity;
  let maxFret = -Infinity;
  for (let i = 0; i < 6; i += 1) {
    const fret = frets[i];
    if (fret >= 0) soundingIndexes.push(i);
    if (fret === 0) openCount += 1;
    if (fret > 0) {
      frettedCount += 1;
      if (fret < minFret) minFret = fret;
      if (fret > maxFret) maxFret = fret;
    }
  }
  if (soundingIndexes.length < 3) return null;
  if (maxFret > MAX_FRET) return null;
  if (frettedCount && maxFret - minFret > MAX_SPAN) return null;

  const bassIndex = soundingIndexes[0];
  const highestString = soundingIndexes[soundingIndexes.length - 1];
  // No muted holes inside a shape. The strings you play are next to each other.
  if (soundingIndexes.length !== highestString - bassIndex + 1) return null;
  if (mod(OPEN_PCS[bassIndex] + frets[bassIndex] - rootPc, 12) !== 0) return null;
  const found = new Set();
  for (const index of soundingIndexes) {
    const interval = mod(OPEN_PCS[index] + frets[index] - rootPc, 12);
    if (!allowed.has(interval)) return null;
    found.add(interval);
  }
  if (!required.every((interval) => found.has(interval))) return null;

  if (type.id === 'power') {
    if (soundingIndexes.length !== 3) return null;
    if (soundingIndexes[1] !== bassIndex + 1 || soundingIndexes[2] !== bassIndex + 2) return null;
    // Standard power shapes sit on the low E, A or D string.
    if (bassIndex > 2) return null;
  }

  const fingered = fingerShape(frets);
  if (!fingered) return null;
  if (type.id === 'power') applyPowerFingers(frets, fingered);

  // Four-finger diagonal stretches (one fret apart on four strings) are hard
  // and rarely useful as a higher chord shape. Keep them out of movable shapes.
  if (source === 'movable' && !fingered.barre && frettedCount === 4 && frettedCount && maxFret - minFret === 3) {
    return null;
  }

  const labels = uniqueLabels(fingered.fingers);
  if (labels.size > 5) return null;
  if (labels.size === 5 && !labels.has('T')) return null;

  const coversAll = type.intervals.every((interval) => found.has(interval));
  const hasOpen = openCount > 0;
  const baseFret = hasOpen ? 1 : (fingered.barre ? fingered.barre.fret : minFret);
  const span = frettedCount ? maxFret - minFret : 0;
  return {
    frets: frets.slice(),
    fingers: fingered.fingers,
    barre: fingered.barre || null,
    source,
    metrics: {
      openCount,
      frettedCount,
      mutedCount: 6 - soundingIndexes.length,
      sounding: soundingIndexes.length,
      minFret: frettedCount ? minFret : 0,
      maxFret: frettedCount ? maxFret : 0,
      span,
      baseFret,
      fingersUsed: labels.size,
      thumb: Boolean(fingered.thumb),
      barre: Boolean(fingered.barre),
      barreFret: fingered.barre ? fingered.barre.fret : 0,
      coversAll,
      hasOpen,
      bassIndex,
      highestString,
      barreFrom: fingered.barre ? fingered.barre.from : 0,
      barreTo: fingered.barre ? fingered.barre.to : 0
    }
  };
}

// Finds shapes that live at the nut and first few frets. Open strings are allowed.
function openCandidates(rootPc, type) {
  const allowed = new Set(type.intervals);
  const requiredMask = type.required.reduce((mask, interval) => mask | (1 << interval), 0);
  const results = new Map();

  for (let bass = 0; bass <= 3; bass += 1) {
    const rootFret = mod(rootPc - OPEN_PCS[bass], 12);
    if (rootFret > 4) continue;

    const options = [];
    for (let i = bass + 1; i < 6; i += 1) {
      const list = [];
      for (let fret = 0; fret <= 4; fret += 1) {
        const interval = mod(OPEN_PCS[i] + fret - rootPc, 12);
        if (allowed.has(interval)) list.push({ fret, interval });
      }
      options.push(list);
    }
    const suffixMasks = new Array(options.length + 1).fill(0);
    for (let idx = options.length - 1; idx >= 0; idx -= 1) {
      let mask = suffixMasks[idx + 1];
      for (const option of options[idx]) mask |= 1 << option.interval;
      suffixMasks[idx] = mask;
    }

    const frets = new Array(6).fill(-1);
    frets[bass] = rootFret;

    function walk(idx, mask, minFret, maxFret, sounding) {
      if (((mask | suffixMasks[idx]) & requiredMask) !== requiredMask) return;
      if (sounding + (options.length - idx) < 3) return;
      if (idx === options.length) {
        if ((mask & requiredMask) !== requiredMask) return;
        const key = frets.join(',');
        if (!results.has(key)) results.set(key, frets.slice());
        return;
      }
      const stringIndex = bass + 1 + idx;
      frets[stringIndex] = -1;
      walk(idx + 1, mask, minFret, maxFret, sounding);
      for (const option of options[idx]) {
        if (option.fret > 0) {
          const nextMin = minFret < 0 ? option.fret : Math.min(minFret, option.fret);
          const nextMax = maxFret < 0 ? option.fret : Math.max(maxFret, option.fret);
          if (nextMax - nextMin > MAX_SPAN) continue;
          frets[stringIndex] = option.fret;
          walk(idx + 1, mask | (1 << option.interval), nextMin, nextMax, sounding + 1);
        } else {
          frets[stringIndex] = 0;
          walk(idx + 1, mask | (1 << option.interval), minFret, maxFret, sounding + 1);
        }
      }
      frets[stringIndex] = -1;
    }

    walk(0, 1, rootFret > 0 ? rootFret : -1, rootFret > 0 ? rootFret : -1, 1);
  }

  const out = [];
  for (const frets of results.values()) {
    const shape = validateShape(frets, rootPc, type, 'open');
    if (shape) out.push(shape);
  }
  return out;
}

// Relative fret templates for movable shapes. Each template has its root on
// the bass string and uses fret offsets from -3 to +3, so it can be moved to
// any root fret. Fingering and chord-tone checks are root-independent.
function movableTemplates(type) {
  const allowed = new Set(type.intervals);
  const requiredMask = type.required.reduce((mask, interval) => mask | (1 << interval), 0);
  const templates = [];
  const seen = new Set();

  for (let bass = 0; bass <= 3; bass += 1) {
    const options = [];
    for (let i = bass + 1; i < 6; i += 1) {
      const list = [];
      for (let rel = -3; rel <= 3; rel += 1) {
        const interval = mod(OPEN_PCS[i] - OPEN_PCS[bass] + rel, 12);
        if (allowed.has(interval)) list.push({ rel, interval });
      }
      options.push(list);
    }
    const suffixMasks = new Array(options.length + 1).fill(0);
    for (let idx = options.length - 1; idx >= 0; idx -= 1) {
      let mask = suffixMasks[idx + 1];
      for (const option of options[idx]) mask |= 1 << option.interval;
      suffixMasks[idx] = mask;
    }

    const rels = new Array(6).fill(null);
    rels[bass] = 0;

    function walk(idx, mask, minRel, maxRel, sounding) {
      if (((mask | suffixMasks[idx]) & requiredMask) !== requiredMask) return;
      if (sounding + (options.length - idx) < 3) return;
      if (idx === options.length) {
        if ((mask & requiredMask) !== requiredMask) return;
        if (type.id === 'power') {
          let count = 0;
          let first = -1;
          let contiguous = true;
          for (let i = 0; i < 6; i += 1) {
            if (rels[i] !== null) {
              if (first < 0) first = i;
              else if (i !== first + count) contiguous = false;
              count += 1;
            }
          }
          if (!contiguous || count !== 3) return;
        }
        const key = rels.map((value) => (value === null ? 'x' : value)).join(',');
        if (seen.has(key)) return;
        // Shift the relative frets into positive fret numbers to check fingers.
        const testFrets = rels.map((value) => (value === null ? -1 : value + 7));
        const fingered = fingerShape(testFrets);
        if (!fingered) return;
        if (type.id === 'power') {
          // Standard movable power shapes use index, ring, pinky.
          const shift = 7;
          applyPowerFingers(testFrets, fingered);
        }
        seen.add(key);
        templates.push({ bass, rels: rels.slice() });
        return;
      }
      const stringIndex = bass + 1 + idx;
      rels[stringIndex] = null;
      walk(idx + 1, mask, minRel, maxRel, sounding);
      for (const option of options[idx]) {
        const nextMin = Math.min(minRel, option.rel);
        const nextMax = Math.max(maxRel, option.rel);
        if (nextMax - nextMin > MAX_SPAN) continue;
        rels[stringIndex] = option.rel;
        walk(idx + 1, mask | (1 << option.interval), nextMin, nextMax, sounding + 1);
      }
      rels[stringIndex] = null;
    }

    walk(0, 1, 0, 0, 1);
  }
  return templates;
}

const TEMPLATE_CACHE = new Map();

function templatesFor(type) {
  if (!TEMPLATE_CACHE.has(type.id)) TEMPLATE_CACHE.set(type.id, movableTemplates(type));
  return TEMPLATE_CACHE.get(type.id);
}

function movableCandidates(rootPc, type) {
  const out = [];
  const templates = templatesFor(type);
  for (const template of templates) {
    const baseFret = mod(rootPc - OPEN_PCS[template.bass], 12);
    // Root-open strings (E, A, D, G) also get their 12th-fret movable shape.
    const rootFrets = baseFret === 0 ? [12] : [baseFret];
    for (const rootFret of rootFrets) {
      if (template.rels.some((rel) => rel !== null && rootFret + rel < 1)) continue;
      const frets = template.rels.map((rel) => (rel === null ? -1 : rootFret + rel));
      if (Math.max(...frets) > MAX_FRET) continue;
      const shape = validateShape(frets, rootPc, type, 'movable');
      if (shape) out.push(shape);
    }
  }
  return out;
}

function fingerNumber(value) {
  if (value === 'T') return 0;
  if (value === '1') return 1;
  if (value === '2') return 2;
  if (value === '3') return 3;
  if (value === '4') return 4;
  if (typeof value === 'number') return value;
  return 0;
}

function awkwardFingerJumps(frets, fingers) {
  let jumps = 0;
  let previous = 0;
  for (let i = 0; i < 6; i += 1) {
    if (frets[i] <= 0) continue;
    const current = fingerNumber(fingers[i]);
    if (current > 0 && previous > 0 && Math.abs(current - previous) > 2) jumps += 1;
    previous = current;
  }
  return jumps;
}

function scoreFirst(shape) {
  const m = shape.metrics;
  let score = 0;
  score += m.sounding * 11;
  score += m.openCount * 3;
  score -= m.fingersUsed * 6;
  score -= m.maxFret * 2;
  score -= m.span * 2;
  score -= m.mutedCount * 2;
  if (m.coversAll) score += 15;
  if (m.barre) score -= 6;
  if (m.thumb) score -= 25;
  if (m.hasOpen) score += 10;
  if (m.baseFret <= 2) score += 4;
  if (m.sounding === 3) score -= 10;
  // A four-finger open shape that stretches up the neck is tiring for a beginner.
  if (m.hasOpen && m.fingersUsed >= 4 && m.maxFret >= 3) score -= 18;
  score -= awkwardFingerJumps(shape.frets, shape.fingers) * 6;
  return score;
}

function isPreferredBarre(shape) {
  const m = shape.metrics;
  return Boolean(shape.barre)
    && shape.barre.from === 6 - m.bassIndex
    && (Math.abs(shape.barre.from - shape.barre.to) + 1) >= 4;
}

function scoreHigh(shape, barreShape) {
  const m = shape.metrics;
  if (m.hasOpen) return -1000;
  let score = 0;
  if (m.sounding === 4) score += 28;
  else if (m.sounding === 5) score += 22;
  else if (m.sounding === 6) score += 14;
  else if (m.sounding === 3) score += 12;
  score -= Math.abs(m.baseFret - 8) * 2;
  if (m.coversAll) score += 8;
  score -= Math.max(0, m.fingersUsed - 3) * 2;
  if (m.baseFret >= 5) score += 10;
  else score -= (5 - m.baseFret) * 8;
  if (m.barre) score -= 6;
  if (barreShape && m.baseFret <= barreShape.metrics.baseFret) score -= 8;
  score -= awkwardFingerJumps(shape.frets, shape.fingers) * 6;
  return score;
}

// True when two shapes use the same frets and one is just a cut-down or padded
// copy of the other (for example a barre shape with the high e string muted).
function sameFretFamily(a, b) {
  let shared = 0;
  for (let i = 0; i < 6; i += 1) {
    if (a.frets[i] >= 0 && b.frets[i] >= 0) {
      if (a.frets[i] !== b.frets[i]) return false;
      shared += 1;
    }
  }
  return shared >= 2;
}

function shapeKey(shape) {
  return shape.frets.join(',');
}

function easeScore(shape) {
  const m = shape.metrics;
  let score = 0;
  if (m.hasOpen) score += 24;
  score -= m.fingersUsed * 10;
  if (m.thumb) score -= 28;
  if (m.barre) score -= 16;
  score -= Math.max(0, m.maxFret - 3) * 8;
  score -= Math.max(0, m.maxFret - 5) * 6;
  score -= m.span * 5;
  score += m.sounding * 2;
  score -= m.mutedCount;
  if (m.sounding === 3) score -= 2;
  if (shape.source === 'small') score += 45;
  return score;
}

function shapePreferenceOrder(shape) {
  const fingers = uniqueLabels(shape.fingers || []).size;
  const open = Array.isArray(shape.frets) && shape.frets.includes(0);
  const barreLen = shape.barre ? Math.abs(shape.barre.from - shape.barre.to) + 1 : 0;
  if (open && fingers <= 3 && !shape.barre) return 0;
  if (!shape.barre && fingers <= 3) return 1;
  if (open) return 2;
  if (fingers <= 3 && barreLen > 0 && barreLen <= 3) return 3;
  return 4;
}

function describeShape(shape, chordName, orderIndex) {
  const m = shape.metrics;
  let label;
  let position;
  if (shape.source === 'small') {
    label = 'Small-hand';
    position = m.minFret === m.maxFret
      ? `Small-hand · fret ${m.minFret}`
      : `Small-hand · frets ${m.minFret}–${m.maxFret}`;
    if (m.hasOpen) position = m.maxFret === 0 ? 'Small-hand' : `Small-hand · frets 0–${m.maxFret}`;
  } else if (m.hasOpen) {
    label = 'Open';
    position = m.minFret === m.maxFret ? `Open · fret ${m.minFret}` : `Open · frets ${m.minFret}–${m.maxFret}`;
  } else if (m.barre) {
    label = 'Barre';
    position = `Barre · fret ${m.barreFret}`;
  } else if (orderIndex === 0) {
    label = 'First position';
    position = m.minFret === m.maxFret ? `First position · fret ${m.minFret}` : `First position · frets ${m.minFret}–${m.maxFret}`;
  } else if (m.baseFret >= 5) {
    label = 'Higher voicing';
    position = m.minFret === m.maxFret ? `Higher voicing · fret ${m.minFret}` : `Higher voicing · frets ${m.minFret}–${m.maxFret}`;
  } else {
    label = 'Voicing';
    position = m.minFret === m.maxFret ? `Voicing · fret ${m.minFret}` : `Voicing · frets ${m.minFret}–${m.maxFret}`;
  }
  const startFret = m.hasOpen ? 1 : Math.max(1, m.minFret);
  return {
    id: `${chordName}:${shapeKey(shape)}`,
    label,
    position,
    frets: shape.frets,
    fingers: shape.fingers,
    barre: shape.barre,
    startFret,
    smallHand: shape.source === 'small',
    tip: shape.tip || '',
    ease: easeScore(shape),
    diagram: {
      name: `${chordName} (${position})`,
      variant: shape.source === 'small' ? 'Small-hand' : '',
      frets: shape.frets,
      fingers: shape.fingers,
      barre: shape.barre,
      startFret
    }
  };
}

function pickCandidates(candidates, openCands) {
  const byKey = new Map();
  for (const shape of candidates) {
    const key = shapeKey(shape);
    if (!byKey.has(key)) byKey.set(key, shape);
  }
  const all = [...byKey.values()];
  if (all.length < 2) return all.slice();

  // Way 1: an open or first-position shape. Open shapes get a bonus, but a
  // clean barre at the first fret beats a cramped or thumb-only open shape.
  const firstPool = openCands.length ? openCands : all;
  const first = firstPool.slice().sort((a, b) => scoreFirst(b) - scoreFirst(a)
    || a.metrics.baseFret - b.metrics.baseFret)[0];
  const picked = [first];
  const pickedKeys = new Set([shapeKey(first)]);

  // Way 2: a barre shape up the neck, higher than the first shape.
  const threshold = first.metrics.barre ? first.metrics.barreFret : 1;
  const barrePool = all.filter((shape) => shape.metrics.barre && !pickedKeys.has(shapeKey(shape)));
  const cleanBarres = barrePool.filter(isPreferredBarre);
  let barreCandidatesPool = cleanBarres.length ? cleanBarres : barrePool;
  const above = barreCandidatesPool.filter((shape) => shape.metrics.barreFret > threshold);
  if (above.length) barreCandidatesPool = above;
  barreCandidatesPool.sort((a, b) => a.metrics.barreFret - b.metrics.barreFret
    || b.metrics.sounding - a.metrics.sounding
    || a.metrics.fingersUsed - b.metrics.fingersUsed
    || Number(b.metrics.coversAll) - Number(a.metrics.coversAll));
  const barre = barreCandidatesPool[0] || null;
  if (barre) {
    picked.push(barre);
    pickedKeys.add(shapeKey(barre));
  }

  // Way 3: a higher voicing at a real new position, not a cut-down copy of a
  // shape we already show.
  const chosenSoFar = picked.slice();
  const restAll = all.filter((shape) => !pickedKeys.has(shapeKey(shape)));
  const fresh = restAll.filter((shape) => !chosenSoFar.some((other) => sameFretFamily(shape, other)));
  const rest = fresh.length ? fresh : restAll;
  rest.sort((a, b) => scoreHigh(b, barre) - scoreHigh(a, barre));
  const high = rest[0] || null;
  if (high) {
    picked.push(high);
    pickedKeys.add(shapeKey(high));
  }

  // Always try to show three ways where another real shape exists.
  const familyPool = restAll.filter((shape) => !pickedKeys.has(shapeKey(shape)) && !picked.some((other) => sameFretFamily(shape, other)));
  const remaining = familyPool.length ? familyPool : restAll.filter((shape) => !pickedKeys.has(shapeKey(shape)));
  remaining.sort((a, b) => scoreHigh(b, barre) - scoreHigh(a, barre));
  while (picked.length < 3 && remaining.length) {
    const next = remaining.shift();
    picked.push(next);
    pickedKeys.add(shapeKey(next));
  }

  return picked;
}

function easyShapeInfo(shape) {
  const labels = uniqueLabels(shape.fingers || []);
  const frets = shape.frets || [];
  const fretted = frets.filter((fret) => fret > 0);
  const minFret = fretted.length ? Math.min(...fretted) : 0;
  const maxFret = fretted.length ? Math.max(...fretted) : 0;
  const barreLen = shape.barre ? Math.abs(shape.barre.from - shape.barre.to) + 1 : 0;
  return {
    fingersUsed: labels.size,
    thumb: labels.has('T'),
    span: fretted.length ? maxFret - minFret : 0,
    maxFret,
    hasOpen: frets.includes(0),
    barreLen,
    sounding: frets.filter((fret) => fret >= 0).length
  };
}

// Score easy candidates for an 11-year-old with small hands. Fewer fingers and
// no barre come first. Small barres of 4 strings or fewer are allowed only
// when they beat every open and no-barre shape. No shape may stretch over
// more than 3 frets.
function easyCandidateScore(shape) {
  const info = easyShapeInfo(shape);
  if (info.thumb || info.fingersUsed > 4 || info.span > 3 || info.barreLen > 4) return -Infinity;
  let score = 0;
  if (info.hasOpen) score += 16;
  score -= info.fingersUsed * 24;
  if (info.barreLen) score -= 8 + info.barreLen * 2;
  score -= Math.max(0, info.maxFret - 2) * 3;
  score -= Math.max(0, info.maxFret - 5) * 5;
  score -= info.span * 4;
  score += info.sounding * 2;
  return score;
}

function compareEasyCandidates(a, b) {
  if (b.score !== a.score) return b.score - a.score;
  const ia = easyShapeInfo(a.shape);
  const ib = easyShapeInfo(b.shape);
  return ia.fingersUsed - ib.fingersUsed
    || ia.barreLen - ib.barreLen
    || ia.maxFret - ib.maxFret
    || ib.sounding - ia.sounding;
}

function pickEasyCandidate(candidates) {
  const byFrets = new Map();
  for (const shape of candidates) {
    const score = easyCandidateScore(shape);
    if (score === -Infinity) continue;
    const key = shape.frets.join(',');
    const entry = { shape, score };
    const current = byFrets.get(key);
    if (!current || compareEasyCandidates(entry, current) < 0) byFrets.set(key, entry);
  }
  const best = [...byFrets.values()].sort(compareEasyCandidates)[0];
  return best ? best.shape : null;
}

function easyTipFor(shape, chordName) {
  const info = easyShapeInfo(shape);
  if (info.barreLen) {
    return `Easy small-barre ${chordName} shape. Keep finger ${shape.barre.finger} flat across the marked strings.`;
  }
  if (info.hasOpen) return `Easy ${info.fingersUsed}-finger open ${chordName} shape. Let the open strings ring.`;
  return `Easy ${info.fingersUsed}-finger ${chordName} shape with no barre.`;
}

function buildChord(root, type) {
  const openCands = openCandidates(root.pc, type);
  const movableCands = movableCandidates(root.pc, type);
  const chosen = pickCandidates([...openCands, ...movableCands], openCands);

  // Order the ways by neck position: low shapes first, higher shapes last.
  chosen.sort((a, b) => a.metrics.baseFret - b.metrics.baseFret
    || a.metrics.maxFret - b.metrics.maxFret
    || (a.metrics.hasOpen === b.metrics.hasOpen ? 0 : (a.metrics.hasOpen ? -1 : 1)));

  const name = `${root.name}${type.suffix}`;
  const chordKey = `${root.name}:${type.id}`;
  const smallDef = SMALL_HAND_SHAPES[chordKey];
  const smallShape = smallDef ? validateAuthoredShape(smallDef, root.pc, type) : null;
  const full = `${root.spoken[0]} ${type.fullName || type.full}`;
  const searchParts = [
    name,
    full,
    `${root.label}`,
    `${type.label}`,
    `${type.full}`,
    ...root.aliases.map((alias) => `${alias}${type.suffix}`),
    ...root.aliases.map((alias) => `${alias} ${type.full}`),
    ...(root.aliasSpoken || []).map((spoken) => `${spoken} ${type.full}`)
  ];
  if (type.id === 'power') searchParts.push('power', 'power chord', '5', 'fifth');
  if (type.id === 'major') searchParts.push('major');
  if (type.id === 'minor') searchParts.push('minor');
  const searchText = searchParts.join(' ').toLowerCase();

  // Pick exactly one Easy way for every chord. Use an authored easy shape when
  // one is defined, otherwise the easiest checked open or movable shape.
  let easyRaw = null;
  const easyDef = EASY_SHAPE_DEFS[chordKey];
  if (easyDef) {
    const checked = validateAuthoredShape(easyDef, root.pc, type);
    if (checked) easyRaw = { ...checked, source: 'easy', tip: easyDef.tip || '' };
  }
  if (!easyRaw) {
    const easyPool = [...openCands, ...movableCands, ...(smallShape ? [smallShape] : [])];
    easyRaw = pickEasyCandidate(easyPool);
  }
  if (!easyRaw) easyRaw = chosen[0];

  const extraShapes = (EXTRA_SHAPES[chordKey] || [])
    .map((def) => validateAuthoredShape(def, root.pc, type, 'extra'))
    .filter(Boolean);
  const rawShapes = [];
  const seenRaw = new Set();
  const addRaw = (shape) => {
    if (!shape) return;
    const key = shapeKey(shape);
    if (seenRaw.has(key)) return;
    seenRaw.add(key);
    rawShapes.push(shape);
  };
  if (smallShape) addRaw(smallShape);
  chosen.forEach(addRaw);
  extraShapes.forEach(addRaw);
  rawShapes.sort((a, b) => shapePreferenceOrder(a) - shapePreferenceOrder(b)
    || a.metrics.baseFret - b.metrics.baseFret
    || a.metrics.maxFret - b.metrics.maxFret
    || (a.metrics.hasOpen === b.metrics.hasOpen ? 0 : (a.metrics.hasOpen ? -1 : 1)));
  const described = rawShapes.map((shape, index) => describeShape(shape, name, index));

  const baseEasy = describeShape(easyRaw, name, -1);
  const easyShape = {
    ...baseEasy,
    label: 'Easy',
    position: 'Easy way',
    tip: easyRaw.tip || easyTipFor(easyRaw, name),
    source: 'easy',
    isEasy: true,
    isDefault: true,
    diagram: {
      ...baseEasy.diagram,
      name: `${name} (Easy way)`,
      variant: 'Easy'
    }
  };
  const existingIndex = described.findIndex((shape) => shape.frets.join(',') === easyShape.frets.join(','));
  if (existingIndex >= 0) {
    const old = described[existingIndex];
    easyShape.smallHand = Boolean(old.smallHand || easyRaw.source === 'small');
    described[existingIndex] = easyShape;
  } else {
    described.unshift(easyShape);
  }

  // The Easy way is always first and is the only default shape.
  const shapes = [easyShape, ...described.filter((shape) => shape !== easyShape)];
  shapes.forEach((shape, index) => {
    shape.isDefault = index === 0;
    shape.isEasy = index === 0;
    shape.easy = index === 0;
  });

  const hasOpen = shapes.some((shape) => shape.label === 'Open' || (shape.isEasy && shape.frets.includes(0)));
  const hasBarre = shapes.some((shape) => shape.barre);
  const easyOpenPool = [...chosen, ...(easyRaw ? [easyRaw] : [])];
  const easyOpen = easyOpenPool.some((shape) => {
    const m = shape.metrics;
    if (!m) return false;
    return m.hasOpen && !m.barre && !m.thumb && m.fingersUsed <= 3 && m.maxFret <= 3;
  });

  return {
    id: `${root.name}:${type.id}`,
    name,
    full,
    root: root.name,
    rootLabel: root.label,
    rootPc: root.pc,
    type: type.id,
    typeLabel: type.label,
    typeOrder: TYPE_ORDER[type.id],
    searchText,
    hasOpen,
    hasBarre,
    easyOpen,
    shapes
  };
}

function buildLibrary() {
  const chords = [];
  for (const type of LIBRARY_TYPES) {
    for (const root of LIBRARY_ROOTS) {
      chords.push(buildChord(root, type));
    }
  }
  return chords;
}

export const CHORD_LIBRARY = buildLibrary();
export const CHORD_LIBRARY_STATS = {
  names: CHORD_LIBRARY.length,
  shapes: CHORD_LIBRARY.reduce((total, chord) => total + chord.shapes.length, 0),
  easyShapes: CHORD_LIBRARY.reduce((total, chord) => total + chord.shapes.filter((shape) => shape.isEasy).length, 0),
  easyChords: CHORD_LIBRARY.filter((chord) => chord.shapes.some((shape) => shape.isEasy)).length,
  smallHandShapes: CHORD_LIBRARY.reduce((total, chord) => total + chord.shapes.filter((shape) => shape.smallHand).length, 0),
  roots: LIBRARY_ROOTS.length,
  types: LIBRARY_TYPES.length
};

export function libraryChord(ref) {
  return CHORD_LIBRARY.find((chord) => chord.id === ref) || null;
}
