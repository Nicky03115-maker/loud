// Chord shapes, easy shapes, helpers and tunings used by lessons and songs.
// Songs and lessons import this small core so song pages do not load the course.

export const STANDARD_TUNING = ['E', 'A', 'D', 'G', 'B', 'E']; // low E to high e (strings 6 to 1)
export const DROP_B_TUNING = ['B', 'F#', 'B', 'E', 'G#', 'C#'];

// frets and fingers are listed from string 6 (thick E) to string 1 (thin e).
// fret: -1 = do not play, 0 = open, 1+ = press that fret.
// finger: 0 = no finger number, 1 = index, 2 = middle, 3 = ring, 4 = little finger.
export const CHORDS = {
  Em: {
    id: 'Em', name: 'Em', full: 'E minor', group: 'open',
    frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0],
    tip: 'Two fingers. Strum all 6 strings.'
  },
  Am: {
    id: 'Am', name: 'Am', full: 'A minor', group: 'open',
    frets: [-1, 0, 2, 2, 1, 0], fingers: [0, 0, 2, 3, 1, 0],
    tip: 'Skip the thick E string. Strum 5 strings.'
  },
  C: {
    id: 'C', name: 'C', full: 'C major', group: 'open',
    frets: [-1, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0],
    tip: 'Skip the thick E string. Strum 5 strings.'
  },
  G: {
    id: 'G', name: 'G', full: 'G major', group: 'open',
    frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3],
    tip: 'Three fingers. Strum all 6 strings.'
  },
  D: {
    id: 'D', name: 'D', full: 'D major', group: 'open',
    frets: [-1, -1, 0, 2, 3, 2], fingers: [0, 0, 0, 1, 3, 2],
    tip: 'Strum the 4 thinnest strings only.'
  },
  A: {
    id: 'A', name: 'A', full: 'A major', group: 'open',
    frets: [-1, 0, 2, 2, 2, 0], fingers: [0, 0, 1, 2, 3, 0],
    tip: 'Skip the thick E string. Strum 5 strings.'
  },
  E: {
    id: 'E', name: 'E', full: 'E major', group: 'open',
    frets: [0, 2, 2, 1, 0, 0], fingers: [0, 2, 3, 1, 0, 0],
    tip: 'Strum all 6 strings.'
  },
  Dm: {
    id: 'Dm', name: 'Dm', full: 'D minor', group: 'open',
    frets: [-1, -1, 0, 2, 3, 1], fingers: [0, 0, 0, 2, 3, 1],
    tip: 'Strum the 4 thinnest strings only.'
  },
  D7: {
    id: 'D7', name: 'D7', full: 'D seven', group: 'open',
    frets: [-1, -1, 0, 2, 1, 2], fingers: [0, 0, 0, 2, 1, 3],
    tip: 'Strum the 4 thinnest strings only.'
  },
  B7: {
    id: 'B7', name: 'B7', full: 'B seven', group: 'open',
    frets: [-1, 2, 1, 2, 0, 2], fingers: [0, 2, 1, 3, 0, 4],
    tip: 'Skip the thick E string. Strum 5 strings.'
  },
  Gmaj7: {
    id: 'Gmaj7', name: 'Gmaj7', full: 'G major seven', group: 'open',
    frets: [3, 2, 0, 0, 0, 2], fingers: [3, 2, 0, 0, 0, 1],
    tip: 'Three fingers. Strum all 6 strings.'
  },
  Em7: {
    id: 'Em7', name: 'Em7', full: 'E minor seven', group: 'open',
    frets: [0, 2, 2, 0, 3, 0], fingers: [0, 2, 3, 0, 4, 0],
    tip: 'Two fingers and the little finger. Strum all 6 strings.'
  },
  G9: {
    id: 'G9', name: 'G9', full: 'G nine', group: 'open',
    frets: [3, 0, 3, 0, 0, -1], fingers: [1, 0, 2, 0, 0, 0],
    tip: 'Two fingers. Let the open strings ring. Mute the thin e string.'
  },
  Em9: {
    id: 'Em9', name: 'Em9', full: 'E minor nine', group: 'open',
    frets: [0, 2, 0, 0, 0, 2], fingers: [0, 1, 0, 0, 0, 2],
    tip: 'Two fingers. Strum all 6 strings and let them ring.'
  },
  A9: {
    id: 'A9', name: 'A9', full: 'A nine', group: 'open',
    frets: [-1, 0, 2, 4, 2, 3], fingers: [0, 0, 1, 4, 2, 3],
    tip: 'Skip the thick E string. Strum 5 strings for a bright ninth chord.'
  },
  Am9: {
    id: 'Am9', name: 'Am9', full: 'A minor nine', group: 'open',
    frets: [-1, 0, 2, 4, 1, 3], fingers: [0, 0, 2, 4, 1, 3],
    tip: 'Skip the thick E string. Strum 5 strings for a warm minor ninth chord.'
  },
  D9: {
    id: 'D9', name: 'D9', full: 'D nine', group: 'open',
    frets: [-1, 5, 4, 5, 5, -1], fingers: [0, 2, 1, 3, 4, 0], startFret: 4,
    tip: 'Start at fret 4. Skip the thick E and thin e strings.'
  },
  'G/F#': {
    id: 'G/F#', name: 'G/F#', full: 'G over F sharp', group: 'open',
    frets: [2, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3],
    tip: 'Put F sharp in the bass. Strum all 6 strings.'
  },
  'D/A': {
    id: 'D/A', name: 'D/A', full: 'D over A', group: 'open',
    frets: [-1, 0, 0, 2, 3, 2], fingers: [0, 0, 0, 1, 3, 2],
    tip: 'Leave the A string open. Strum 5 strings.'
  },
  'C/E': {
    id: 'C/E', name: 'C/E', full: 'C over E', group: 'open',
    frets: [0, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0],
    tip: 'Leave the thick E string open. Strum all 6 strings.'
  },
  'Bm/A': {
    id: 'Bm/A', name: 'Bm/A', full: 'B minor over A', group: 'open',
    frets: [-1, 0, 4, 4, 3, 2], fingers: [0, 0, 3, 4, 2, 1],
    tip: 'Leave the A string open. Strum 5 strings.'
  },
  'A/C#': {
    id: 'A/C#', name: 'A/C#', full: 'A over C sharp', group: 'barre',
    frets: [-1, 4, 2, 2, 2, 0], fingers: [0, 3, 1, 1, 1, 0],
    barre: { fret: 2, from: 4, to: 2, finger: 1 },
    tip: 'Barre the 3 middle strings at fret 2. Add the A string at fret 4.'
  },
  F6: {
    id: 'F6', name: 'F6', full: 'F six', group: 'open',
    frets: [1, -1, 3, 2, 3, -1], fingers: [1, 0, 3, 2, 4, 0],
    tip: 'Play the thick E string and the 3 middle strings. Skip the A and thin e strings.'
  },
  'E/G#': {
    id: 'E/G#', name: 'E/G#', full: 'E over G sharp', group: 'open',
    frets: [4, 2, 2, 1, 0, 0], fingers: [4, 2, 3, 1, 0, 0],
    tip: 'Put G sharp in the bass. Strum all 6 strings.'
  },
  'E/B': {
    id: 'E/B', name: 'E/B', full: 'E over B', group: 'open',
    frets: [-1, 2, 2, 1, 0, 0], fingers: [0, 2, 3, 1, 0, 0],
    tip: 'Skip the thick E string. Strum 5 strings.'
  },
  'B/F#': {
    id: 'B/F#', name: 'B/F#', full: 'B over F sharp', group: 'barre',
    frets: [2, 2, 4, 4, 4, 2], fingers: [1, 1, 3, 4, 4, 1],
    barre: { fret: 2, from: 6, to: 1, finger: 1 },
    tip: 'Barre all 6 strings at fret 2. Add fret 4 on the D, G and B strings.'
  },
  F: {
    id: 'F', name: 'F', full: 'F major barre', group: 'barre',
    frets: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1],
    barre: { fret: 1, from: 6, to: 1, finger: 1 },
    tip: 'Lay your index finger across all 6 strings. It is hard at first. Keep trying.'
  },
  E5: {
    id: 'E5', name: 'E5', full: 'E power chord', group: 'power',
    frets: [0, 2, 2, -1, -1, -1], fingers: [0, 1, 3, 0, 0, 0],
    tip: 'Play only the 3 thickest strings.'
  },
  F5: {
    id: 'F5', name: 'F5', full: 'F power chord', group: 'power',
    frets: [1, 3, 3, -1, -1, -1], fingers: [1, 3, 4, 0, 0, 0],
    tip: 'Same shape as E5, moved up one fret.'
  },
  'F#5': {
    id: 'F#5', name: 'F#5', full: 'F sharp power chord', group: 'power',
    frets: [2, 4, 4, -1, -1, -1], fingers: [1, 3, 4, 0, 0, 0],
    tip: 'Same shape as E5, moved up two frets.'
  },
  G5: {
    id: 'G5', name: 'G5', full: 'G power chord', group: 'power',
    frets: [3, 5, 5, -1, -1, -1], fingers: [1, 3, 4, 0, 0, 0], startFret: 3,
    tip: 'Same shape as E5, moved up three frets.'
  },
  A5: {
    id: 'A5', name: 'A5', full: 'A power chord', group: 'power',
    frets: [-1, 0, 2, 2, -1, -1], fingers: [0, 0, 1, 3, 0, 0],
    tip: 'Start on the open A string. Play 3 strings.'
  },
  B5: {
    id: 'B5', name: 'B5', full: 'B power chord', group: 'power',
    frets: [-1, 2, 4, 4, -1, -1], fingers: [0, 1, 3, 4, 0, 0], startFret: 2,
    tip: 'Skip the thick E string. Play 3 strings.'
  },
  C5: {
    id: 'C5', name: 'C5', full: 'C power chord', group: 'power',
    frets: [-1, 3, 5, 5, -1, -1], fingers: [0, 1, 3, 4, 0, 0], startFret: 3,
    tip: 'Same shape as B5, moved up one fret.'
  },
  D5: {
    id: 'D5', name: 'D5', full: 'D power chord', group: 'power',
    frets: [-1, -1, 0, 2, 3, -1], fingers: [0, 0, 0, 1, 2, 0],
    tip: 'Start on the open D string. Play 3 strings.'
  }
};

// Smaller, easier versions for chords that stretch small hands.
// The full shape always stays in the app next to the easy shape.
// frets and fingers run from string 6 (thick low E) to string 1 (thin high e).
export const EASY_SHAPES = {
  C: {
    frets: [-1, -1, 2, 0, 1, 0], fingers: [0, 0, 2, 0, 1, 0],
    tip: 'Fingers 2 and 1 only. Strum only the 4 thin strings: D, G, B and thin e.'
  },
  Am: {
    frets: [-1, 0, 2, 0, 1, 0], fingers: [0, 0, 2, 0, 1, 0],
    tip: 'Fingers 2 and 1 only. It adds one note, so it sounds close to Am. Strum the 5 thinnest strings.'
  },
  F: {
    frets: [-1, -1, 3, 2, 1, -1], fingers: [0, 0, 3, 2, 1, 0],
    tip: 'No barre. Fingers 3, 2 and 1. Strum only the D, G and B strings.'
  },
  G: {
    frets: [3, 2, 0, 0, 0, -1], fingers: [2, 1, 0, 0, 0, 0],
    tip: 'Fingers 2 and 1 only. Leave off the thin e string. Strum the 5 thickest strings.'
  }
};

// Barre shapes used in Grade 3. Each keeps an easy shape next to the full one.
export const G_BARRE_CHORD = {
  id: 'G-barre', name: 'G', full: 'G major barre', group: 'barre',
  frets: [3, 5, 5, 4, 3, 3], fingers: [1, 3, 4, 2, 1, 1],
  barre: { fret: 3, from: 6, to: 1, finger: 1 }, startFret: 3,
  tip: 'Same shape as Full F, moved up to fret 3.',
  easyShape: {
    frets: [3, 2, 0, 0, 0, -1], fingers: [2, 1, 0, 0, 0, 0],
    tip: 'Easy G open shape. Skip the thin e string.'
  }
};

export const A_BARRE_CHORD = {
  id: 'A-barre', name: 'A', full: 'A major barre', group: 'barre',
  frets: [5, 7, 7, 6, 5, 5], fingers: [1, 3, 4, 2, 1, 1],
  barre: { fret: 5, from: 6, to: 1, finger: 1 }, startFret: 5,
  tip: 'Same shape as Full F, moved up to fret 5.',
  easyShape: {
    frets: [-1, 0, 2, 2, 2, 0], fingers: [0, 0, 1, 2, 3, 0],
    tip: 'Open A shape. No barre needed.'
  }
};

// B minor barre for Grade 4. The easy shape uses only the 4 thinnest strings.
export const B_MINOR_BARRE = {
  id: 'Bm', name: 'Bm', full: 'B minor barre', group: 'barre',
  frets: [-1, 2, 4, 4, 3, 2], fingers: [0, 1, 3, 4, 2, 1],
  barre: { fret: 2, from: 5, to: 1, finger: 1 }, startFret: 2,
  tip: 'Barre across 5 strings at fret 2. Skip the thick E string.',
  easyShape: {
    frets: [-1, -1, 4, 4, 3, 2], fingers: [0, 0, 3, 4, 2, 1],
    barre: { fret: 2, from: 4, to: 1, finger: 1 }, startFret: 2,
    tip: 'Small 4-string shape. Skip the 2 thickest strings.'
  }
};

export const CHORD_GROUPS = {
  open: {
    label: 'Open chords',
    note: 'Your first chords. Some strings stay open.'
  },
  power: {
    label: 'Power chords',
    note: 'Two notes and a big sound. This is the metal sound. Play only the strings marked.'
  },
  barre: {
    label: 'Barre chord',
    note: 'One finger presses several strings. This one is hard. Come back when your fingers feel stronger.'
  }
};
export const CHORD_GROUP_ORDER = ['open', 'power', 'barre'];

export function resolveChord(ref) {
  return typeof ref === 'string' ? CHORDS[ref] : ref;
}

export function easyChordFor(ref) {
  const chord = resolveChord(ref);
  if (!chord) return null;
  const easy = EASY_SHAPES[chord.id] || chord.easyShape;
  if (!easy) return null;
  return {
    ...chord,
    ...easy,
    id: `${chord.id}:easy`,
    name: chord.name,
    full: chord.full,
    variant: 'Easy',
    barre: easy.barre || null,
    startFret: easy.startFret,
    easy: null
  };
}

export function chordsForGroup(group) {
  return Object.values(CHORDS).filter((chord) => chord.group === group);
}

export const ALL_CHORDS = Object.values(CHORDS);

// A small helper for tab text. labels run from the top line to the bottom line.
// Each bar is a list of [lineIndex, fret, column]. Column 0 is the first spot in the bar.
export function makeTab(labels, bars, barWidth = 13, barsPerSystem = 2) {
  const labelWidth = Math.max(...labels.map((label) => label.length));
  const systems = [];

  for (let start = 0; start < bars.length; start += barsPerSystem) {
    const chunk = bars.slice(start, start + barsPerSystem);
    const barRows = chunk.map((bar, barIndex) => {
      const grid = labels.map(() => Array(barWidth).fill(' '));
      for (const [row, fret, col] of bar) {
        if (!Number.isInteger(row) || row < 0 || row >= labels.length) {
          throw new Error(`Bad tab line in bar ${start + barIndex + 1}`);
        }
        const text = String(fret);
        const cells = text.split('');
        if (col < 0 || col + cells.length > barWidth) {
          throw new Error(`Tab note is outside bar ${start + barIndex + 1}`);
        }
        for (let k = 0; k < cells.length; k += 1) {
          if (grid[row][col + k] !== ' ') {
            throw new Error(`Two tab notes overlap in bar ${start + barIndex + 1}`);
          }
        }
        cells.forEach((char, k) => { grid[row][col + k] = char; });
      }
      return grid.map((line) => line.join(''));
    });

    systems.push(labels.map((label, row) => (
      `${label.padEnd(labelWidth, ' ')}|${barRows.map((rows) => rows[row]).join('|')}|`
    )).join('\n'));
  }

  return systems.join('\n\n');
}

// Builds stacked power-chord notes from a list like [['E5', [0, 1, 3]], ['G5', [6, 7]]].
function stackBar(chordRows, sequence) {
  const events = [];
  for (const [chordName, columns] of sequence) {
    const rows = chordRows[chordName];
    for (const col of columns) {
      rows.forEach((fret, row) => events.push([row, fret, col]));
    }
  }
  return events;
}

const CHUG_COLS_4 = [0, 1, 3, 4];
const CHUG_COLS_2 = [6, 7];
const CHUG_COLS_LAST = [9, 10];
