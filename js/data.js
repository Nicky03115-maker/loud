// All course content, chords and song pages live here.
// Lessons and chords live in this file. Songs live in song-library.js.

import { createSongLibrary } from './song-library.js';
import { buildCatalogSongs, augmentSong } from './song-catalog.js';
import { BEGINNER_LESSONS } from './lesson-beginner.js';
import { GRADE5_LESSONS } from './lesson-grade5.js';
import { GRADE6_LESSONS } from './lesson-grade6.js';
import { GRADE7_LESSONS } from './lesson-grade7.js';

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
const G_BARRE_CHORD = {
  id: 'G-barre', name: 'G', full: 'G major barre', group: 'barre',
  frets: [3, 5, 5, 4, 3, 3], fingers: [1, 3, 4, 2, 1, 1],
  barre: { fret: 3, from: 6, to: 1, finger: 1 }, startFret: 3,
  tip: 'Same shape as Full F, moved up to fret 3.',
  easyShape: {
    frets: [3, 2, 0, 0, 0, -1], fingers: [2, 1, 0, 0, 0, 0],
    tip: 'Easy G open shape. Skip the thin e string.'
  }
};

const A_BARRE_CHORD = {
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
const B_MINOR_BARRE = {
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

// ---------------------------------------------------------------------------
// LESSONS
// ---------------------------------------------------------------------------

export const LESSONS = [
  {
    id: 'parts',
    number: 1,
    title: 'Parts of the guitar',
    subtitle: 'Head, neck, body, and strings',
    kicker: 'Basics',
    minutes: 4,
    intro: 'Get to know your guitar before you play a note.',
    steps: [
      {
        title: 'The head and tuners',
        text: 'The head is the top end of the guitar. The tuners are the turning pegs on it. Turn a tuner to make a string tighter or looser. Tighter makes the note higher. Looser makes it lower.',
        ifHard: 'Turn a tuner only a tiny bit. Ask an adult if a tuner feels stuck.'
      },
      {
        title: 'The neck and frets',
        text: 'The long part is the neck. It has metal bars called frets. Press a string in the space between two frets. Do not press on the metal bar itself.',
        smallHands: 'Rest your thumb behind the neck so your fingers can reach the strings.'
      },
      {
        title: 'Count the frets',
        text: 'Fret 1 is the space closest to the head. Fret 2 is next. Count up as you move toward the body.'
      },
      {
        title: 'The body and strings',
        text: 'The big part is the body. Six strings run from the head to the body. The thickest string is string 6. The thinnest is string 1. Their names, from thick to thin, are E, A, D, G, B, E. Pluck the thick E string once. For the Mic check, hold it for a second.',
        strip: { labels: ['E', 'A', 'D', 'G', 'B', 'E'], caption: 'Thickest and lowest on the left. Thinnest and highest on the right.' },
        listen: { kind: 'note', midi: 40, name: 'E2', label: 'E', string: 6, fret: 0 },
        smallHands: 'If the guitar feels big, rest it on your leg and bring the neck up.'
      },
      {
        title: 'The pick and the amp',
        text: 'A pick is a small piece of plastic. Hold it between your thumb and index finger. If you have an amp, plug the cable into the guitar. Keep the volume low for now.',
        ifHard: 'A thin pick is easier to hold. Hold it between your thumb and index finger.'
      }
    ],
    drill: {
      title: 'Name the parts',
      goal: 'Name 6 parts of the guitar in 60 seconds.',
      seconds: 60,
      target: 6,
      unit: 'parts',
      tapLabel: '+1 PART NAMED',
      tip: 'Point to each part and say its name out loud.'
    }
  },
  {
    id: 'hold',
    number: 2,
    title: 'Hold it like a rock star',
    subtitle: 'Sit tall and hold the neck up',
    kicker: 'Basics',
    minutes: 4,
    intro: 'Good posture makes playing easier. Sit tall or stand tall, and let the guitar sit close to your body.',
    steps: [
      {
        title: 'Sit or stand tall',
        text: 'Keep your back straight. Let your shoulders relax. Do not hunch over the guitar.',
        ifHard: 'Sit on a firm chair with your feet flat on the floor.'
      },
      {
        title: 'Rest it on your leg',
        text: 'Sit on a chair. Rest the guitar on your right thigh. The body sits near your belly button. The neck points to your left. If you are left-handed, swap left and right in these steps.'
      },
      {
        title: 'Lift the neck a little',
        text: 'The head of the guitar should be a little higher than the body. This helps your fretting hand reach the frets. Do not let the neck point at the floor.',
        smallHands: 'Lift the neck a little more. A strap can help you hold it up.'
      },
      {
        title: 'Your fretting hand',
        text: 'For most players, the left hand presses the strings. Put your thumb behind the neck. Let your fingers curl toward the strings. Do not hook your thumb over the top.',
        smallHands: 'Keep your thumb behind the neck and do not squeeze.'
      },
      {
        title: 'Your strumming hand',
        text: 'Rest your right forearm on the edge of the guitar body. Your hand sits over the strings near the sound hole or pickups. Keep your wrist loose.',
        ifHard: 'Rest your arm lightly. Let your wrist stay loose.'
      },
      {
        title: 'Check your set-up',
        text: 'Sit tall. Neck up a little. Thumb behind the neck. Wrist loose. Now you are ready to play. Strum the open strings once. For the Mic check, hold the thick E string.',
        listen: { kind: 'note', midi: 40, name: 'E2', label: 'E', string: 6, fret: 0 },
        ifHard: 'Check one thing at a time. Sit tall first.'
      }
    ],
    drill: {
      title: 'Set up and reset',
      goal: 'Get into your playing position 3 times in 60 seconds.',
      seconds: 60,
      target: 3,
      unit: 'set-ups',
      tapLabel: '+1 SET-UP',
      tip: 'Let go and shake out your hands between set-ups.'
    }
  },
  {
    id: 'tuning',
    number: 3,
    title: 'Tune your guitar',
    subtitle: 'Tune each string to E A D G B E',
    kicker: 'Basics',
    minutes: 5,
    intro: 'A guitar in tune makes every chord sound better. Tune up before you play.',
    steps: [
      {
        title: 'Sharp and flat',
        text: 'If a string is too tight, its note is too high. We say it is sharp. If a string is too loose, its note is too low. We say it is flat. Turn the peg a tiny bit at a time. Tighten it to go higher. Loosen it to go lower.',
        ifHard: 'Turn the peg a tiny bit, then pluck the string again to check.'
      },
      {
        title: 'The six notes',
        text: 'In standard tuning, the open strings are E, A, D, G, B, E. Start with the thickest string, string 6. Finish with the thinnest, string 1.',
        strip: { labels: ['E', 'A', 'D', 'G', 'B', 'E'], caption: 'Standard tuning. Strings 6, 5, 4, 3, 2, 1.' }
      },
      {
        title: 'Open the tuner',
        text: 'Tap Tools, then Tuner. Tap Start tuner. Allow the microphone when your phone asks. Pluck one string at a time and keep your phone close to the guitar.',
        link: { label: 'Open the tuner', href: '#/tools/tuner' }
      },
      {
        title: 'Tune one string',
        text: 'Pluck the thick E string by itself. Turn its peg slowly. Pluck again. Stop when the tuner shows E and the meter is green. If the note is flat, tighten the peg. If it is sharp, loosen it.',
        listen: { kind: 'note', midi: 40, name: 'E2', label: 'E', string: 6, fret: 0 },
        ifHard: 'If the peg feels stiff, ask an adult. Never force it.'
      },
      {
        title: 'Tune all six',
        text: 'Tune A, D, G, B, then the thin E. Then check the thick E again. Tuning one string can pull the others a little. Keep going until all six show green.'
      }
    ],
    drill: {
      title: 'Tune all six',
      goal: 'Tune all 6 strings in 3 minutes.',
      seconds: 180,
      target: 6,
      unit: 'strings in tune',
      tapLabel: '+1 STRING IN TUNE',
      tip: 'Tuning slowly is normal. Never force a peg. Ask an adult if a peg feels stuck.'
    }
  },
  {
    id: 'fingers',
    number: 4,
    title: 'Finger names',
    subtitle: 'Numbers 1 to 4 for your fretting hand',
    kicker: 'Basics',
    minutes: 3,
    intro: 'Guitar players use numbers for the fingers on the fretting hand. These numbers show up in every chord diagram.',
    steps: [
      {
        title: 'Your fretting hand',
        text: 'For most players, the left hand presses the strings. We number its fingers 1 to 4. If you hold the guitar the other way, use your other hand.'
      },
      {
        title: 'Finger 1: the index finger',
        text: 'Your index finger is next to your thumb. It is finger 1. It is the finger you use to point.',
        ifHard: 'Point with your index finger. That is finger 1.'
      },
      {
        title: 'Fingers 2, 3, and 4',
        text: 'Middle finger is 2. Ring finger is 3. Little finger is 4. Your thumb has no number. It rests behind the neck.',
        smallHands: 'Your little finger may feel weak at first. That is normal.'
      },
      {
        title: 'See the numbers in a chord',
        text: 'Chord diagrams put these numbers inside the dots. A dot with a 3 means use your ring finger. In Em, finger 2 holds the A string and finger 3 holds the D string. Play Em once for the Mic check.',
        diagrams: ['Em'],
        listen: { kind: 'chord', chord: 'Em' },
        smallHands: 'Keep your thumb behind the neck and use your fingertips.',
        ifHard: 'Put one finger down at a time. Check each number.'
      },
      {
        title: 'Say and touch',
        text: 'Hold up your fretting hand. Say 1, 2, 3, 4. Touch each fingertip as you say its number. Go faster when it feels easy.',
        ifHard: 'Say each number slowly. Speed comes later.'
      }
    ],
    drill: {
      title: 'Finger call-out',
      goal: 'Touch fingers 1, 2, 3, 4, 1, 2, 3, 4. Do 8 rounds in 60 seconds.',
      seconds: 60,
      target: 8,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Say each number as you touch the finger.'
    }
  },
  {
    id: 'clean-notes',
    number: 5,
    title: 'Fret clean notes',
    subtitle: 'Press behind the fret for a clear ring',
    kicker: 'Basics',
    minutes: 6,
    intro: 'A clean note rings out clear and strong. It does not buzz, and it does not sound dead. Let us make one.',
    steps: [
      {
        title: 'Find your spot',
        text: 'Put your index finger on string 2, the B string, at fret 1. Use the very tip of your finger. Keep your nails short.',
        smallHands: 'Keep your thumb behind the neck so your index finger can reach fret 1.',
        ifHard: 'If the string buzzes, move closer to the fret bar.'
      },
      {
        title: 'Press behind the fret',
        text: 'Put your finger in the fret space, close to the metal bar. Do not press on top of the bar. Press firmly enough to hold the string down.',
        ifHard: 'Move your finger a little closer to the fret bar and press again.'
      },
      {
        title: 'Curl your finger',
        text: 'Curve your finger like a claw. Use the tip, not the flat pad. This stops your finger from touching the strings next to it.',
        smallHands: 'Keep your wrist forward a little so your finger can curve.'
      },
      {
        title: 'Keep other strings clear',
        text: 'Only string 2 needs to be held down. Check that your finger is not touching string 1 or string 3. Those strings should still ring open.',
        ifHard: 'Pluck string 1 and string 3 open. If they ring, your finger is clear.'
      },
      {
        title: 'Pluck and listen',
        text: 'Pluck string 2 with your picking hand. The note should ring for about 2 seconds. No buzz. No thud. If it buzzes, press a little harder or move closer to the fret.',
        listen: { kind: 'note', midi: 60, name: 'C4', label: 'C', string: 2, fret: 1 },
        smallHands: 'Keep your finger curled and use just the tip.'
      },
      {
        title: 'Make it a habit',
        text: 'Play one clean note. Stop. Check your fingers. Play another. Five clean notes in a row is a great start.',
        listen: { kind: 'note', midi: 60, name: 'C4', label: 'C', string: 2, fret: 1 },
        ifHard: 'Double-check your finger spot after every note.'
      }
    ],
    drill: {
      title: 'Clean note check',
      goal: 'Play 10 clean notes on string 2 in 60 seconds. A clean note rings out for 2 seconds with no buzz.',
      seconds: 60,
      target: 10,
      unit: 'clean notes',
      tapLabel: '+1 CLEAN NOTE',
      tip: 'Stop and fix any buzz before you count the note.'
    }
  },
  {
    id: 'first-chords',
    number: 6,
    title: 'Your first four chords',
    subtitle: 'Em, A, D, and E',
    kicker: 'Chords',
    minutes: 8,
    intro: 'A chord is a group of notes played together. Press the shape, then strum the right strings. Let us learn Em, A, D, and E first.',
    steps: [
      {
        title: 'How a chord works',
        text: 'Hold strings down at different frets with your fretting hand. Then sweep your picking hand across several strings. That is strumming. The notes ring together and make a chord.',
        smallHands: 'Keep your thumb on the back of the neck.',
        ifHard: 'Start with Easy shapes when they are shown.'
      },
      {
        title: 'Em: E minor',
        text: 'Put finger 2 on the A string at fret 2. Put finger 3 on the D string at fret 2. Leave the other four strings open. Strum all 6 strings.',
        diagrams: ['Em'],
        listen: { kind: 'chord', chord: 'Em' },
        skip: 'Em',
        smallHands: 'Thumb down behind the neck, fingertips just behind the fret bar.',
        ifHard: 'Curve your fingers and move your wrist forward.'
      },
      {
        title: 'A: A major',
        text: 'Put finger 1 on the D string at fret 2. Put finger 2 on the G string at fret 2. Put finger 3 on the B string at fret 2. The A string and thin e string stay open. Do not play the thick E string.',
        diagrams: ['A'],
        listen: { kind: 'chord', chord: 'A' },
        skip: 'A',
        smallHands: 'Use fingertips only and keep your thumb behind the neck.',
        ifHard: 'Press just behind the fret bar, not on it.'
      },
      {
        title: 'D: D major',
        text: 'Put finger 1 on the G string at fret 2. Put finger 3 on the B string at fret 3. Put finger 2 on the thin e string at fret 2. Leave the D string open. Strum only the 4 thinnest strings.',
        diagrams: ['D'],
        listen: { kind: 'chord', chord: 'D' },
        skip: 'D',
        smallHands: 'Keep your thumb behind the neck and use your fingertips.',
        ifHard: 'Move your wrist forward a little.'
      },
      {
        title: 'E: E major',
        text: 'Put finger 2 on the A string at fret 2. Put finger 3 on the D string at fret 2. Put finger 1 on the G string at fret 1. Strum all 6 strings.',
        diagrams: ['E'],
        listen: { kind: 'chord', chord: 'E' },
        skip: 'E',
        smallHands: 'Thumb down behind the neck, fingers curled like a claw.',
        ifHard: 'Press with fingertips just behind the frets.'
      },
      {
        title: 'One finger moves',
        text: 'Look at Em and E. They use the same two fingers on the A and D strings. Em leaves the G string open. E adds finger 1 on the G string at fret 1. Small changes make a big difference.',
        diagrams: ['Em', 'E'],
        listen: { kind: 'change', chords: ['Em', 'E'] },
        smallHands: 'Keep your thumb behind the neck as finger 1 moves.',
        ifHard: 'Move slowly and lift finger 1 only a little.'
      }
    ],
    drill: {
      title: 'Four-chord check',
      goal: 'Play Em, A, D, and E five times each in 2 minutes. Count a chord only when it rings cleanly.',
      seconds: 120,
      target: 20,
      unit: 'clean chords',
      tapLabel: '+1 CLEAN CHORD',
      tip: 'Make the shape first. Strum only when all fingers are in place.'
    }
  },
  {
    id: 'more-chords',
    number: 7,
    title: 'Three more open chords',
    subtitle: 'C, Am, and G',
    kicker: 'Chords',
    minutes: 8,
    intro: 'You know Em, A, D, and E. Add three more: C, Am, and G. Take them one at a time. Try the Easy shape first if the Full shape feels hard.',
    steps: [
      {
        title: 'C: C major',
        text: 'Easy C uses 2 fingers: index on the B string at fret 1 and middle on the D string at fret 2. Strum only the 4 thin strings. Full C adds ring finger 3 on the A string at fret 3, with the G and thin e open and the thick E skipped.',
        diagrams: ['C'],
        listen: { kind: 'chord', chord: 'C' },
        skip: 'C',
        smallHands: 'Thumb down behind the neck, wrist forward, fingertips only.',
        ifHard: 'Start with Easy C, then try Full C later.'
      },
      {
        title: 'Am: A minor',
        text: 'Easy Am uses 2 fingers: index on the B string at fret 1 and middle on the D string at fret 2. Leave the G string open and strum the 5 thinnest strings. It sounds close to Am. Full Am adds ring finger 3 on the G string at fret 2.',
        diagrams: ['Am'],
        listen: { kind: 'chord', chord: 'Am' },
        skip: 'Am',
        smallHands: 'Keep your thumb behind the neck and bring your wrist forward.',
        ifHard: 'Use Easy Am first, then add ring finger 3 later.'
      },
      {
        title: 'G: G major',
        text: 'Easy G uses 2 fingers: middle on the thick E string at fret 3 and index on the A string at fret 2. Leave the D, G and B strings open. Strum the 5 thickest strings and skip the thin e. Full G adds ring finger 3 on the thin e string at fret 3.',
        diagrams: ['G'],
        listen: { kind: 'chord', chord: 'G' },
        skip: 'G',
        smallHands: 'Lift the neck a little and keep your thumb behind it.',
        ifHard: 'Use Easy G if the thin e string feels too far.'
      },
      {
        title: 'Hear the difference',
        text: 'Play C, then Am, then G. Let each chord ring. C sounds bright. Am sounds a little sad. G sounds full and open. Try the Easy shape if a Full shape feels hard.',
        listen: { kind: 'change', chords: ['C', 'Am', 'G'] },
        smallHands: 'Keep your thumb behind the neck as you change shape.',
        ifHard: 'Stop between chords, check your fingers, then strum.'
      }
    ],
    drill: {
      title: 'Three-chord check',
      goal: 'Play C, Am, and G five times each in 2 minutes. Count a chord only when it rings cleanly.',
      seconds: 120,
      target: 15,
      unit: 'clean chords',
      tapLabel: '+1 CLEAN CHORD',
      tip: 'Make the shape first. Strum only when all fingers are in place.'
    }
  },
  {
    id: 'read-diagrams',
    number: 8,
    title: 'Read chord diagrams',
    subtitle: 'Strings, frets, dots, O and X',
    kicker: 'Chords',
    minutes: 6,
    intro: 'A chord diagram is a small map of the guitar neck. Learn to read it, and you can learn any chord.',
    steps: [
      {
        title: 'The six lines are strings',
        text: 'The diagram is a small map of the neck. The letters above it are the string names. They run from the thick low E to the thin high E. In right-handed view, low E is on the left. In left-handed view, the diagram is a mirror, so low E is on the right. The letters move with the strings.',
        diagrams: ['Em'],
        smallHands: 'Hold the neck up a little so you can see all six strings.',
        ifHard: 'Say the string names out loud as you point.'
      },
      {
        title: 'The lines across are frets',
        text: 'The thick line at the top is the nut. The space below it is fret 1. The next space is fret 2. Count down the diagram as you move toward the guitar body.',
        diagrams: ['Em'],
        smallHands: 'Keep your thumb behind the neck when you look at the frets.',
        ifHard: 'Count the spaces slowly from the nut.'
      },
      {
        title: 'Dots show where to press',
        text: 'A dot sits in the space where you press a string. The number inside the dot tells you which finger to use. T is thumb, 1 is index, 2 is middle, 3 is ring, 4 is pinky.',
        diagrams: ['Em'],
        smallHands: 'Use fingertips only, with your thumb down behind the neck.',
        ifHard: 'Press just behind the fret bar, not on top of it.'
      },
      {
        title: 'O and X marks',
        text: 'An O above a string means play it open. An X above a string means do not play it. In Am, the thick E string has an X, so leave it out.',
        diagrams: ['Am'],
        smallHands: 'Keep your thumb behind the neck when you leave a string out.',
        ifHard: 'Move your wrist forward so your fingers can reach.'
      },
      {
        title: 'Read C step by step',
        text: 'Easy C: index on the B string at fret 1, and middle on the D string at fret 2. Strum only the 4 thin strings. Full C adds finger 3 on the A string at fret 3, with the G and thin e open. Use Easy C if Full C feels like a stretch.',
        diagrams: ['C'],
        listen: { kind: 'chord', chord: 'C' },
        skip: 'C',
        smallHands: 'Thumb down behind the neck, wrist forward, fingertips only.',
        ifHard: 'Use Easy C first, then add ring finger 3 later.'
      },
      {
        title: 'Barre chords',
        text: 'A thick bar across several strings means one finger presses them all. That is a barre chord. Full F is a common one. It is hard at first. Try Easy F: fingers 3, 2 and 1 on the D, G and B strings. Strum only those 3 strings. Come back to Full F later.',
        diagrams: ['F'],
        skip: 'F',
        smallHands: 'Use fingertips only and keep your thumb behind the neck.',
        ifHard: 'Start with Easy F and do not squeeze hard.'
      }
    ],
    drill: {
      title: 'Diagram to fingers',
      goal: 'Build 5 chords from their diagrams in 2 minutes. Pick any chords you like.',
      seconds: 120,
      target: 5,
      unit: 'chords built',
      tapLabel: '+1 CHORD BUILT',
      tip: 'Say the string and fret out loud before you press.'
    }
  },
  {
    id: 'downstrokes',
    number: 9,
    title: 'Strumming downstrokes',
    subtitle: 'One smooth sweep across the strings',
    kicker: 'Chords',
    minutes: 6,
    intro: 'A strum is one smooth sweep across several strings. Start with downstrokes only.',
    steps: [
      {
        title: 'Hold Em',
        text: 'Press Em. Check that all 6 strings can ring. Keep your fretting fingers firm, but do not squeeze too hard.',
        diagrams: ['Em'],
        listen: { kind: 'chord', chord: 'Em' },
        skip: 'Em',
        smallHands: 'Thumb down behind the neck, grip loose.',
        ifHard: 'Press just behind the fret bar and let it ring.'
      },
      {
        title: 'Hold your pick',
        text: 'Hold the pick between your thumb and index finger. Let only a little tip stick out. If you do not have a pick, use your thumb.',
        smallHands: 'Hold the pick between your thumb and index finger.',
        ifHard: 'Let only a little tip stick out.'
      },
      {
        title: 'Sweep down',
        text: 'Start above the thick E string. Sweep your picking hand across all 6 strings toward the floor. Hit every string in one smooth move. That is a downstroke.',
        listen: { kind: 'chord', chord: 'Em' },
        smallHands: 'Keep your wrist loose and your thumb behind the neck.',
        ifHard: 'Start slow and hit a few strings at first.'
      },
      {
        title: 'Count out loud',
        text: 'Say 1, 2, 3, 4 slowly. Play one downstroke on each number. Keep the speed steady. Do not stop between strums.',
        link: { label: 'Open the metronome', href: '#/tools/metronome' },
        listen: { kind: 'chord', chord: 'Em' },
        smallHands: 'Keep your fretting hand relaxed while you count.',
        ifHard: 'Say the numbers slowly; speed comes later.'
      },
      {
        title: 'Let the chord ring',
        text: 'Your fretting hand keeps the chord held. Only your picking hand moves. Keep your wrist loose. A stiff arm makes a choppy sound.',
        smallHands: 'Use fingertips only so the other strings stay clear.',
        ifHard: 'Shake out your hand if it feels tight.'
      }
    ],
    drill: {
      title: 'Steady downstrokes',
      goal: 'Strum Em 16 times with a steady beat in 60 seconds. Use the metronome at 60.',
      seconds: 60,
      target: 16,
      unit: 'downstrokes',
      tapLabel: '+1 DOWNSTROKE',
      tip: 'Count 1, 2, 3, 4 out loud. Keep the beat steady.'
    }
  },
  {
    id: 'change-on-beat',
    number: 10,
    title: 'Change chords on a beat',
    subtitle: 'Keep the strumming hand moving',
    kicker: 'Chords',
    minutes: 7,
    intro: 'Strumming starts to sound like music when your chord changes land on time. Count out loud and keep going.',
    steps: [
      {
        title: 'Start with Em and G',
        text: 'Hold Em. Keep your fretting fingers ready. You will change between Em and G for this lesson. The G diagram shows Easy G and Full G. Use Easy G if Full G stretches too far.',
        diagrams: ['Em', 'G'],
        smallHands: 'Thumb behind the neck, wrist forward for G.',
        ifHard: 'Use Easy G and skip the thin e if Full G feels wide.'
      },
      {
        title: 'Count four beats',
        text: 'Say 1, 2, 3, 4 slowly. Tap your foot on each number. Four beats make one bar.',
        smallHands: 'Keep your thumb behind the neck and your hand ready.',
        ifHard: 'Tap slowly; four beats is one bar.'
      },
      {
        title: 'Play four strums',
        text: 'Strum Em on beats 1, 2, 3, and 4. Count out loud. Then keep counting 1, 2, 3, 4 in your head while you change to G.',
        listen: { kind: 'change', chords: ['Em', 'G'] },
        smallHands: 'Keep your wrist loose for each downstroke.',
        ifHard: 'If the chord buzzes, press just behind the fret bar.'
      },
      {
        title: 'Land on beat 1',
        text: 'Move your fingers before the next beat 1. Your first G strum must land on that beat. If you are late, do not rush. Start again slower.',
        smallHands: 'Move your thumb on the back of the neck, not over the top.',
        ifHard: 'Move early and slowly; start again if you are late.'
      },
      {
        title: 'Use a slow click',
        text: 'Set the metronome to 60. Play Em for 4 clicks. Change to G on the next click. Play G for 4 clicks. Change back to Em on the next click. That is one round.',
        link: { label: 'Open the metronome', href: '#/tools/metronome' },
        listen: { kind: 'change', chords: ['Em', 'G'] },
        smallHands: 'Keep your fretting fingers curved and light.',
        ifHard: 'Use Easy G until the change feels easy.'
      },
      {
        title: 'Keep going',
        text: 'If you miss a change, do not stop. Wait for the next beat 1 and join back in. A steady beat is better than fast fingers.',
        smallHands: 'Drop your shoulder and keep your thumb behind the neck.',
        ifHard: 'Take a short rest if your hand feels sore.'
      }
    ],
    drill: {
      title: 'Em to G on the beat',
      goal: 'Switch Em to G 20 times in one minute. Make each change on a beat.',
      seconds: 60,
      target: 20,
      unit: 'clean switches',
      tapLabel: '+1 SWITCH',
      tip: 'Do not stop if you miss. Join back on the next beat.',
      diagrams: ['Em', 'G']
    }
  },
  {
    id: 'power-chords',
    number: 11,
    title: 'Power chords: the metal sound',
    subtitle: 'E5 and the secret of heavy riffs',
    kicker: 'Rock',
    minutes: 7,
    intro: 'Power chords are simple, loud, and heavy. They are the secret behind the metal sound.',
    steps: [
      {
        title: 'Two notes, big sound',
        text: 'A power chord has a root note and the fifth note above it. It has no happy or sad sound. It sounds strong and neutral. Rock and metal guitarists love it.',
        smallHands: 'Keep your thumb behind the neck and your wrist loose.',
        ifHard: 'Start with finger 1 on the A string and finger 3 on the D string.'
      },
      {
        title: 'Why is it called 5?',
        text: 'Guitar players write a power chord with a 5 after the letter. E5 means an E power chord. The 5 stands for the fifth note above E. That note is B.',
        smallHands: 'Hold your hand ready with your thumb behind the neck.',
        ifHard: 'Say root and fifth out loud to help you remember.'
      },
      {
        title: 'Make E5',
        text: 'Put finger 1 on the A string at fret 2. Put finger 3 on the D string at fret 2. Leave the thick E string open. Play only the 3 thickest strings. That is E5.',
        diagrams: ['E5'],
        listen: { kind: 'chord', chord: 'E5' },
        skip: 'E5',
        smallHands: 'Use fingertips only and keep your thumb behind the neck.',
        ifHard: 'Rest your palm on the thin strings to keep them quiet.'
      },
      {
        title: 'Slide the shape',
        text: 'Keep the same shape and slide your hand toward the body. At fret 1 of the thick E string it is F5. At fret 2 it is F#5. At fret 3 it is G5. The shape stays the same.',
        diagrams: ['F5', 'F#5', 'G5'],
        listen: { kind: 'change', chords: ['F5', 'F#5', 'G5'] },
        smallHands: 'Keep your thumb loose on the back of the neck while you slide.',
        ifHard: 'Move the whole hand together and do not stretch your fingers.'
      },
      {
        title: 'Add distortion',
        text: 'If your amp has a distortion or overdrive button, press it. Play E5 with a strong pick stroke. That crunchy sound is the metal sound. Keep the volume low enough to protect your ears.',
        listen: { kind: 'chord', chord: 'E5' },
        smallHands: 'Keep your fretting hand relaxed when you pick harder.',
        ifHard: 'Keep the volume low to protect your ears.'
      },
      {
        title: 'Keep the thin strings quiet',
        text: 'Do not hit the G, B, and thin e strings. Rest your picking hand lightly on them to keep them quiet. Only the 3 thickest strings should ring.',
        smallHands: 'Rest the side of your palm lightly on the thin strings.',
        ifHard: 'Do not press the palm down; a light touch is enough.'
      }
    ],
    drill: {
      title: 'Power chord slide',
      goal: 'Play E5, F5, F#5, G5, then back to E5. Do 8 rounds in 2 minutes.',
      seconds: 120,
      target: 8,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Move the same shape. Let your whole hand slide.'
    }
  },
  {
    id: 'palm-muting',
    number: 12,
    title: 'Palm muting',
    subtitle: 'The tight chug that drives metal riffs',
    kicker: 'Rock',
    minutes: 5,
    intro: 'Palm muting turns a ringing note into a tight, chugging sound. It is the metal chug.',
    steps: [
      {
        title: 'What is palm muting?',
        text: 'Palm muting makes a note short and thick. It sounds like chug instead of riiiing. Metal guitarists use it for fast, heavy riffs.',
        ifHard: 'Start slow. One chug at a time.',
        smallHands: 'Turn your picking hand a little so the side of your palm can rest on the strings.'
      },
      {
        title: 'Find the bridge',
        text: 'The bridge is the metal part on the guitar body that holds the strings. Rest the edge of your picking hand on the strings right next to the bridge.',
        smallHands: 'Rest your forearm on the guitar body. Only the edge of your palm touches the strings.'
      },
      {
        title: 'Use a light touch',
        text: 'Do not press hard. Touch the strings lightly with the side of your palm. Too much pressure kills the sound. Too little gives a normal ringing note.',
        ifHard: 'Lift your palm a tiny bit. You only need a light touch.'
      },
      {
        title: 'Try the thick E string',
        text: 'Pick the thick E string with your palm resting near the bridge. The note should start strong and stop quickly. Say chug. That is one palm-muted note.',
        listen: { kind: 'note', midi: 40, name: 'E2', label: 'E', string: 6, fret: 0 },
        smallHands: 'Use a thin pick or just your thumb. Keep your hand relaxed.'
      },
      {
        title: 'Mix chug and ring',
        text: 'Play 3 muted chugs on the thick E string. Then play 1 open E note and let it ring. Say chug, chug, chug, ring. Repeat. Hear the difference?',
        listen: { kind: 'note', midi: 40, name: 'E2', label: 'E', string: 6, fret: 0 },
        ifHard: 'Play the chugs slowly. Leave a tiny gap before the ringing note.'
      },
      {
        title: 'Keep it steady',
        text: 'Set the metronome to 80. Play one muted chug on each click. Keep your palm in the same spot. A steady chug is better than a fast, messy one.',
        link: { label: 'Open the metronome', href: '#/tools/metronome' },
        listen: { kind: 'note', midi: 40, name: 'E2', label: 'E', string: 6, fret: 0 },
        ifHard: 'Set the metronome slower. Steady is better than fast.'
      }
    ],
    drill: {
      title: 'Chug check',
      goal: 'Play 20 clean palm-muted chugs on the thick E string in one minute. Use the metronome at 80.',
      seconds: 60,
      target: 20,
      unit: 'clean chugs',
      tapLabel: '+1 CHUG',
      tip: 'Light touch with the side of your palm. Not too much.'
    }
  },
  {
    id: 'notes-on-each-string',
    number: 13,
    grade: 1,
    title: 'The notes on each string',
    subtitle: 'Open strings and frets 1 to 5',
    kicker: 'Basics',
    minutes: 6,
    intro: 'Each open string has a name. Every fret after that raises the note by one half step. Here are the notes on all six strings, from the open string up to fret 5.',
    steps: [
      {
        title: 'How frets change a note',
        text: 'A fret is one half step higher than the fret before it. A sharp (#) means one half step higher than the plain note. For example, F# is one half step above F. Say sharp when you see the # sign.',
        ifHard: 'Move up one fret at a time. Say each note name out loud.'
      },
      {
        title: 'String 6: the thick E string',
        text: 'Start with string 6, the thickest string. Its open note is E. Fret 1 is F. Fret 2 is F#. Fret 3 is G. Fret 4 is G#. Fret 5 is A.',
        pattern: { label: 'String 6 notes, open string to fret 5', items: ['Open E', 'Fret 1 F', 'Fret 2 F#', 'Fret 3 G', 'Fret 4 G#', 'Fret 5 A'] },
        listen: { kind: 'note', midi: 40, name: 'E2', label: 'E', string: 6, fret: 0 },
        smallHands: 'Use one finger at a time and keep your thumb behind the neck.'
      },
      {
        title: 'String 5: the A string',
        text: 'String 5 is the A string. Its open note is A. Fret 1 is A#. Fret 2 is B. Fret 3 is C. Fret 4 is C#. Fret 5 is D.',
        pattern: { label: 'String 5 notes, open string to fret 5', items: ['Open A', 'Fret 1 A#', 'Fret 2 B', 'Fret 3 C', 'Fret 4 C#', 'Fret 5 D'] },
        listen: { kind: 'note', midi: 45, name: 'A2', label: 'A', string: 5, fret: 0 }
      },
      {
        title: 'String 4: the D string',
        text: 'String 4 is the D string. Its open note is D. Fret 1 is D#. Fret 2 is E. Fret 3 is F. Fret 4 is F#. Fret 5 is G.',
        pattern: { label: 'String 4 notes, open string to fret 5', items: ['Open D', 'Fret 1 D#', 'Fret 2 E', 'Fret 3 F', 'Fret 4 F#', 'Fret 5 G'] },
        listen: { kind: 'note', midi: 50, name: 'D3', label: 'D', string: 4, fret: 0 }
      },
      {
        title: 'String 3: the G string',
        text: 'String 3 is the G string. Its open note is G. Fret 1 is G#. Fret 2 is A. Fret 3 is A#. Fret 4 is B. Fret 5 is C.',
        pattern: { label: 'String 3 notes, open string to fret 5', items: ['Open G', 'Fret 1 G#', 'Fret 2 A', 'Fret 3 A#', 'Fret 4 B', 'Fret 5 C'] },
        listen: { kind: 'note', midi: 55, name: 'G3', label: 'G', string: 3, fret: 0 }
      },
      {
        title: 'String 2: the B string',
        text: 'String 2 is the B string. Its open note is B. Fret 1 is C. Fret 2 is C#. Fret 3 is D. Fret 4 is D#. Fret 5 is E.',
        pattern: { label: 'String 2 notes, open string to fret 5', items: ['Open B', 'Fret 1 C', 'Fret 2 C#', 'Fret 3 D', 'Fret 4 D#', 'Fret 5 E'] },
        listen: { kind: 'note', midi: 59, name: 'B3', label: 'B', string: 2, fret: 0 }
      },
      {
        title: 'String 1: the thin e string',
        text: 'String 1 is the thinnest string, the high E string. Its open note is E. Fret 1 is F. Fret 2 is F#. Fret 3 is G. Fret 4 is G#. Fret 5 is A.',
        pattern: { label: 'String 1 notes, open string to fret 5', items: ['Open E', 'Fret 1 F', 'Fret 2 F#', 'Fret 3 G', 'Fret 4 G#', 'Fret 5 A'] },
        listen: { kind: 'note', midi: 64, name: 'E4', label: 'E', string: 1, fret: 0 },
        lefty: 'String names and frets are the same if you play left-handed. Your right hand is the fretting hand.'
      },
      {
        title: 'Say the notes in order',
        text: 'Pluck each string open and say its name. Start with string 6 and finish with string 1. Then pick one string and say its notes from open to fret 5. Say each note out loud. Go slowly and keep your hand relaxed.',
        pattern: { label: 'Open strings, thick to thin', items: ['E', 'A', 'D', 'G', 'B', 'E'] },
        ifHard: 'Pick one string a day. Say its six notes slowly. That is enough.'
      }
    ],
    drill: {
      title: 'Name the notes',
      goal: 'Name the notes on all 6 strings from open to fret 5. Do 6 strings in 90 seconds.',
      seconds: 90,
      target: 6,
      unit: 'strings',
      tapLabel: '+1 STRING',
      tip: 'Say each note out loud. Say sharp when you see the # sign.'
    }
  },
  {
    id: 'strumming-patterns',
    number: 14,
    grade: 1,
    title: 'Strumming patterns',
    subtitle: 'Four down and up patterns to try',
    kicker: 'Basics',
    minutes: 5,
    intro: 'Hold one easy chord, such as Em. Play each pattern slowly at first. Keep your strumming hand moving and say the letters out loud.',
    steps: [
      {
        title: 'All down (D D D D)',
        text: 'Play All down (D D D D). Hold Em. Strum down on every beat. Count 1, 2, 3, 4 out loud and keep each strum even.',
        pattern: { label: 'All down', items: ['D', 'D', 'D', 'D'] },
        ifHard: 'Go slower. One down strum on each slow count is enough.'
      },
      {
        title: 'Down down up (D D U)',
        text: 'Play Down down up (D D U). Hold Em. Strum down, down, up. Say down, down, up as you play and keep the beat steady.',
        pattern: { label: 'Down down up', items: ['D', 'D', 'U'] },
        ifHard: 'Play the two down strums first. Add the up strum when that feels easy.'
      },
      {
        title: 'Down up down up (D U D U)',
        text: 'Play Down up down up (D U D U). Hold Em. Strum down, up, down, up. Keep your wrist loose and let the pick move lightly.',
        pattern: { label: 'Down up down up', items: ['D', 'U', 'D', 'U'] },
        ifHard: 'Use only your wrist. Keep the motion small and relaxed.'
      },
      {
        title: 'The easy rock pattern (D D U U D U)',
        text: 'Play The easy rock pattern (D D U U D U). Hold Em. Strum down, down, up, up, down, up. Count 1 and 2 and 3 and 4 and. Keep the beat slow and even.',
        pattern: { label: 'The easy rock pattern', items: ['D', 'D', 'U', 'U', 'D', 'U'] },
        ifHard: 'Say the letters out loud before you strum. Then play them slowly.'
      }
    ],
    drill: {
      title: 'Four pattern run',
      goal: 'Play all 4 strumming patterns on Em, slowly and evenly. Do 4 rounds in 90 seconds.',
      seconds: 90,
      target: 4,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Keep your wrist loose and say each pattern out loud.'
    }
  },
  ...BEGINNER_LESSONS,
  {
    id: 'faster-changes',
    number: 23,
    grade: 2,
    title: 'Faster chord changes',
    subtitle: 'Keep your hand moving between Em, A, D and E',
    kicker: 'Grade 2',
    minutes: 7,
    intro: 'Now make your chord changes quicker. Move your hand together and keep your thumb behind the neck.',
    steps: [
      {
        title: 'Plan the next shape',
        text: 'Strum one chord. While it rings, move your fingers to the next shape. Lift them only a little. A clean change is better than a fast, messy one.',
        smallHands: 'Keep your thumb behind the neck and stay close to the strings.',
        ifHard: 'Start with just two chords. Add the others when those changes feel easy.'
      },
      {
        title: 'Em to A',
        text: 'Hold Em. Move fingers 1, 2 and 3 to the A shape. Keep your hand close to the strings. Strum Em, then A, and let both ring.',
        diagrams: ['Em', 'A'],
        listen: { kind: 'change', chords: ['Em', 'A'] },
        smallHands: 'Use fingertips only and bring your wrist forward a little.',
        ifHard: 'Change slowly. Wait for a clean chord before you go back.'
      },
      {
        title: 'A to D',
        text: 'Hold A. Move to D on the thin strings. Keep the A string and thick E string quiet. Strum only the 4 thinnest strings for D.',
        diagrams: ['A', 'D'],
        smallHands: 'Keep your thumb behind the neck while your fingers move to D.',
        ifHard: 'Look at the D shape first. Move one finger at a time.'
      },
      {
        title: 'D to E',
        text: 'Hold D. Move to E. The E shape uses fingers 2 and 3 on the A and D strings, and finger 1 on the G string at fret 1.',
        diagrams: ['D', 'E'],
        listen: { kind: 'change', chords: ['D', 'E'] },
        smallHands: 'Curve your fingers and press just behind the fret bar.',
        ifHard: 'Pause between chords. Make each shape clean.'
      },
      {
        title: 'Change on the beat',
        text: 'Play Em for 4 beats. Change to D and play 4 beats. Try to land the new chord on beat 1. Use the metronome at 60.',
        link: { label: 'Open the metronome', href: '#/tools/metronome' },
        listen: { kind: 'change', chords: ['Em', 'D'] },
        smallHands: 'Move your whole hand, not just your fingertips.',
        ifHard: 'Count out loud. Slow is smooth, and smooth is fast.'
      },
      {
        title: 'Four-chord loop',
        text: 'Play Em, A, D, E, then go back to Em. That is one round. Keep the beat steady and take your hand off the neck if it feels tight.',
        pattern: { label: 'Loop', items: ['Em', 'A', 'D', 'E'] },
        smallHands: 'Shake out your hand between rounds.',
        ifHard: 'Start with Em, A, Em, A. Build up one chord at a time.'
      }
    ],
    drill: {
      title: 'Chord change race',
      goal: 'Make 12 clean changes between Em, A, D and E in 60 seconds. Count a change only when both chords ring.',
      seconds: 60,
      target: 12,
      unit: 'clean changes',
      tapLabel: '+1 CLEAN CHANGE',
      tip: 'Keep your hand moving. Do not stop to fix a small buzz.'
    }
  },
  {
    id: 'down-up-strums',
    number: 24,
    grade: 2,
    title: 'Down and up strums',
    subtitle: 'Add upstrokes to your strumming',
    kicker: 'Grade 2',
    minutes: 7,
    intro: 'You can strum down. Now add upstrokes. Your wrist stays loose and your hand keeps moving.',
    steps: [
      {
        title: 'Down and up',
        text: 'A downstroke sweeps toward the floor. An upstroke sweeps back toward your face. On an upstroke, hit only the thin strings you need. Keep your wrist loose.',
        smallHands: 'Use your wrist, not your whole arm. Let the pick move lightly.',
        ifHard: 'Practice downstrokes first. Add one upstroke when that feels easy.'
      },
      {
        title: 'Hold Em',
        text: 'Hold Em. Check that all 6 strings can ring. Keep your thumb behind the neck.',
        diagrams: ['Em'],
        listen: { kind: 'chord', chord: 'Em' },
        smallHands: 'Press with fingertips just behind the fret bar.',
        ifHard: 'Strum only 4 strings if hitting all 6 feels hard.'
      },
      {
        title: 'The pattern',
        text: 'Count 1, 2, 3, and, 4, and. Strum down on 1 and 2. Strum up on 3 and on the and after 3. Strum down on 4 and up on the and after 4.',
        pattern: { label: 'Strum pattern', items: ['Down', 'Down', 'Up', 'Up', 'Down', 'Up'] },
        smallHands: 'Keep the pick between your thumb and index finger.',
        ifHard: 'Say the words down and up as you strum. Go slowly.'
      },
      {
        title: 'Try it on G',
        text: 'Hold Easy G or Full G. Play the pattern slowly. Stop if the chord buzzes, fix your fingers, and start again.',
        diagrams: ['G'],
        listen: { kind: 'chord', chord: 'G' },
        smallHands: 'Use Easy G and skip the thin e if Full G feels wide.',
        ifHard: 'Play the pattern with just downstrokes first.'
      },
      {
        title: 'Keep the sound clean',
        text: 'Your fretting hand stays still while your picking hand moves. Do not squeeze hard. A light, steady strum sounds best.',
        smallHands: 'Relax your shoulder and keep your thumb behind the neck.',
        ifHard: 'Rest the side of your palm lightly on the strings you do not want.'
      }
    ],
    drill: {
      title: 'Down-up strum',
      goal: 'Strum Em with the pattern down, down, up, up, down, up for 8 rounds in 60 seconds.',
      seconds: 60,
      target: 8,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Keep your wrist loose. Let the pick move lightly.'
    }
  },
  {
    id: 'palm-mute-grooves',
    number: 25,
    grade: 2,
    title: 'Palm-muted grooves',
    subtitle: 'Turn chugs into a rock groove',
    kicker: 'Grade 2',
    minutes: 7,
    intro: 'Palm muting makes a short, tight chug. Now put chugs together into a groove.',
    steps: [
      {
        title: 'Chug like a drum',
        text: 'Rest the side of your palm near the bridge. Touch the strings lightly. Pick, and hear the note stop quickly. Say chug. That is your drum sound.',
        smallHands: 'Let your palm do the work. Keep your fingers relaxed.',
        ifHard: 'Move your palm a little nearer the bridge for a longer note.'
      },
      {
        title: 'Hold E5',
        text: 'Put finger 1 on the A string at fret 2. Put finger 3 on the D string at fret 2. Play only the 3 thickest strings. Rest your palm lightly near the bridge.',
        diagrams: ['E5'],
        listen: { kind: 'chord', chord: 'E5' },
        smallHands: 'Use fingertips only and keep your thumb behind the neck.',
        ifHard: 'Rest your palm on the thin strings so they stay quiet.'
      },
      {
        title: 'Three chugs and a rest',
        text: 'Say chug, chug, chug, rest. Play 3 palm-muted E5 chords, then leave one beat silent. Keep the beat steady in your head.',
        pattern: { label: 'Groove', items: ['Chug', 'Chug', 'Chug', 'Rest'] },
        smallHands: 'Do not press hard with your palm. A light touch is enough.',
        ifHard: 'Start slow. Clap the rest beat before you play it.'
      },
      {
        title: 'Chug and ring',
        text: 'Play 3 muted chugs on E5, then 1 E5 without muting. Let the last chord ring. Say chug, chug, chug, ring. Repeat.',
        pattern: { label: 'Mix', items: ['Chug', 'Chug', 'Chug', 'Ring'] },
        listen: { kind: 'note', midi: 40, name: 'E2', label: 'E', string: 6, fret: 0 },
        smallHands: 'Lift the palm edge a little for the ringing chord.',
        ifHard: 'Make the ring chord louder by picking it a little firmer.'
      },
      {
        title: 'Lock with the click',
        text: 'Set the metronome to 80. Play one chug on each click. Keep your palm in the same spot. A steady chug is better than a fast one.',
        link: { label: 'Open the metronome', href: '#/tools/metronome' },
        smallHands: 'Keep your wrist loose while your palm stays near the bridge.',
        ifHard: 'Use 60 on the metronome until the chugs feel even.'
      }
    ],
    drill: {
      title: 'Chug groove',
      goal: 'Play 16 clean palm-muted chugs on E5 in 60 seconds. Count only the clean chugs.',
      seconds: 60,
      target: 16,
      unit: 'clean chugs',
      tapLabel: '+1 CHUG',
      tip: 'Light palm, steady wrist. Say chug, chug, chug, rest.'
    }
  },
  {
    id: 'move-power-chords',
    number: 26,
    grade: 2,
    title: 'Move your power chords',
    subtitle: 'E5, F5, G5 and A5',
    kicker: 'Grade 2',
    minutes: 8,
    intro: 'A power chord is one shape you can move. Keep the shape and move your whole hand up the neck.',
    steps: [
      {
        title: 'One shape, many names',
        text: 'A power chord has a root and a fifth. The shape stays the same when you move it. The note on the thick E string gives the chord its name.',
        smallHands: 'Move your whole hand together. Do not stretch your fingers apart.',
        ifHard: 'Start with E5 and G5 only. Add F5 when you are ready.'
      },
      {
        title: 'E5 to F5 to G5',
        text: 'E5 uses the open thick E string, index finger 1 on A fret 2, and finger 3 on D fret 2. F5 is at fret 1 on the thick E string. G5 is at fret 3. For F5 and G5, use index finger 1, ring finger 3 and pinky 4.',
        diagrams: ['E5', 'F5', 'G5'],
        listen: { kind: 'change', chords: ['E5', 'G5'] },
        smallHands: 'Keep your thumb loose on the back of the neck while you move.',
        ifHard: 'Pause on each chord. Check that only the 3 thick strings ring.'
      },
      {
        title: 'Find A5',
        text: 'A5 starts on the open A string. Put finger 1 on the D string at fret 2 and finger 3 on the G string at fret 2. Play only those 3 strings: A, D and G.',
        diagrams: ['A5'],
        listen: { kind: 'chord', chord: 'A5' },
        smallHands: 'Keep your thumb behind the neck and use fingertips only.',
        ifHard: 'Rest your palm lightly on the thick E and thin e strings.'
      },
      {
        title: 'Slide between G5 and A5',
        text: 'Play G5, then A5, then G5 again. Notice how the shape is in a new place. Say the chord names out loud as you change.',
        pattern: { label: 'Power chord run', items: ['E5', 'G5', 'A5', 'G5'] },
        smallHands: 'Move your elbow a little to help your hand reach fret 3 and 5.',
        ifHard: 'Play slowly. Land on all 3 strings for each chord.'
      },
      {
        title: 'Keep the thin strings quiet',
        text: 'Only the low strings should ring. Rest the side of your picking palm on the G, B and thin e strings. Keep the touch light.',
        smallHands: 'Let your palm rest on the strings; do not press them down.',
        ifHard: 'Pluck only the 3 strings in the shape until you can keep the others quiet.'
      }
    ],
    drill: {
      title: 'Power chord moves',
      goal: 'Play E5, G5, A5, G5 in order for 6 rounds in 2 minutes. Count a round only when all 3 strings ring.',
      seconds: 120,
      target: 6,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Keep the shape the same. Let your whole hand move.'
    }
  },
  {
    id: 'count-rhythm',
    number: 27,
    grade: 2,
    title: 'Count rhythm',
    subtitle: 'Count 1 and 2 and 3 and 4 and',
    kicker: 'Grade 2',
    minutes: 6,
    intro: 'Rhythm is how long each note lasts. Count out loud so your strumming stays steady.',
    steps: [
      {
        title: 'Four beats in a bar',
        text: 'Say 1, 2, 3, 4. Tap your foot on each number. That is one bar. A count of 1 and 2 and 3 and 4 and has a half beat between each number.',
        pattern: { label: 'Count out loud', items: ['1', 'and', '2', 'and', '3', 'and', '4', 'and'] },
        smallHands: 'Tap your foot or your leg. Keep your hands relaxed.',
        ifHard: 'Clap the count slowly. Speed comes later.'
      },
      {
        title: 'Down on the number',
        text: 'Strum down on 1, 2, 3 and 4. Strum up on each and. Keep your wrist loose and let the pick move.',
        pattern: { label: 'Count and strum', items: ['1 Down', '& Up', '2 Down', '& Up', '3 Down', '& Up', '4 Down', '& Up'] },
        smallHands: 'Use a small, light strum. You do not need a big arm swing.',
        ifHard: 'Say the count first. Add the strum when the count feels easy.'
      },
      {
        title: 'Play it on Em',
        text: 'Hold Em. Count 1 and 2 and 3 and 4 and. Strum down on the numbers and up on the ands. Keep the same speed all the way through.',
        diagrams: ['Em'],
        listen: { kind: 'chord', chord: 'Em' },
        smallHands: 'Keep your thumb behind the neck and your wrist loose.',
        ifHard: 'Use just downstrokes on the numbers until you feel steady.'
      },
      {
        title: 'Pattern: down, down-up, down, down-up',
        text: 'Count 1, 2 and, 3, 4 and. Strum down on 1. On 2, strum down then up. On 3, strum down. On 4, strum down then up. Try it on G.',
        diagrams: ['G'],
        listen: { kind: 'chord', chord: 'G' },
        pattern: { label: 'Pattern', items: ['Down', 'Down-up', 'Down', 'Down-up'] },
        smallHands: 'Use Easy G if Full G feels wide.',
        ifHard: 'Play the pattern without a chord first. Clap it.'
      },
      {
        title: 'Use the metronome',
        text: 'Set the metronome to 60. Count with the click. When the count feels easy, try 70. Do not rush. A steady beat sounds better than a fast one.',
        link: { label: 'Open the metronome', href: '#/tools/metronome' },
        smallHands: 'Tap your foot on each click. Let your wrist follow.',
        ifHard: 'Slow the metronome down. Stay slow until it feels easy.'
      }
    ],
    drill: {
      title: 'Count it out',
      goal: 'Play the pattern down, down-up, down, down-up for 8 bars in 60 seconds. Count out loud.',
      seconds: 60,
      target: 8,
      unit: 'bars',
      tapLabel: '+1 BAR',
      tip: 'Say 1, 2 and, 3, 4 and as you play.'
    }
  },
  {
    id: 'first-rock-riffs',
    number: 28,
    grade: 2,
    title: 'Your first rock riffs',
    subtitle: 'Short practice patterns on the low strings',
    kicker: 'Grade 2',
    minutes: 8,
    intro: 'A riff is a short pattern that repeats. Here is our own rock riff. It is not from a song.',
    steps: [
      {
        title: 'What is a riff?',
        text: 'A riff is a short run of notes or chords that sounds good again and again. Play it slowly at first. Say the chord names out loud.',
        pattern: { label: 'Riff 1', items: ['E5', 'E5', 'G5', 'E5', 'E5', 'A5', 'G5', 'E5'] },
        smallHands: 'Keep your thumb behind the neck. Use the same power chord shape.',
        ifHard: 'Learn just the first 4 chords today. Add the rest later.'
      },
      {
        title: 'First half',
        text: 'Play E5, E5, G5, E5. Keep each chord short and even. Say one, two, three, four as you play.',
        diagrams: ['E5', 'G5'],
        listen: { kind: 'change', chords: ['E5', 'G5'] },
        smallHands: 'Move your whole hand from E5 to G5.',
        ifHard: 'Pause after each chord. Check that only the low strings ring.'
      },
      {
        title: 'Second half',
        text: 'Play E5, A5, G5, E5. A5 uses the open A string. Keep the beat steady and do not stop between chords.',
        diagrams: ['A5'],
        listen: { kind: 'change', chords: ['A5', 'G5'] },
        smallHands: 'Keep your thumb light on the back of the neck when you move to A5.',
        ifHard: 'Play only E5 and A5 first. Add G5 when it feels easy.'
      },
      {
        title: 'Chug the E5',
        text: 'Palm mute the E5 chords so they sound short and tight. Let G5 and A5 ring a little longer. That makes the riff bounce.',
        pattern: { label: 'Chug and ring', items: ['E5 chug', 'E5 chug', 'G5 ring', 'E5 chug', 'E5 chug', 'A5 ring', 'G5 ring', 'E5 chug'] },
        smallHands: 'Rest your palm near the bridge for the chugs.',
        ifHard: 'Play everything without palm muting first. Add the chugs later.'
      },
      {
        title: 'Put the riff together',
        text: 'Play all 8 chords slowly: E5, E5, G5, E5, E5, A5, G5, E5. Then play it again. Keep going if one chord sounds rough.',
        smallHands: 'Relax your arm. Let your whole hand move between shapes.',
        ifHard: 'Use the lane at 0.5x to learn the path.'
      }
    ],
    drill: {
      title: 'First rock riff',
      goal: 'Play the riff E5, E5, G5, E5, E5, A5, G5, E5 four times in 2 minutes.',
      seconds: 120,
      target: 4,
      unit: 'riff rounds',
      tapLabel: '+1 ROUND',
      tip: 'Say the chord names out loud. Keep the beat steady.'
    }
  },
  {
    id: 'first-full-song',
    number: 29,
    grade: 2,
    title: 'Your first full song',
    subtitle: 'Play Open Road with Easy chords',
    kicker: 'Grade 2',
    minutes: 10,
    intro: 'Open Road is our own practice song. You will play it with Easy C, Easy G, Easy Am and Easy F.',
    steps: [
      {
        title: 'Meet Open Road',
        text: 'This song has 4 parts. Each chord lasts 4 beats. Play slowly and keep going. There are no lyrics to learn. Just play the chords.',
        pattern: { label: 'Song map', items: ['Intro: C G', 'Verse: C G Am F', 'Chorus: F C G C', 'Ending: C G C'] },
        smallHands: 'Use the Easy shapes if Full shapes feel like a stretch.',
        ifHard: 'Play just the intro and verse today. Add the chorus later.'
      },
      {
        title: 'Intro and verse',
        text: 'Play C, then G for the intro. For the verse play C, G, Am, F. Let each chord ring for 4 beats. Use Easy C and Easy G.',
        diagrams: ['C', 'G'],
        listen: { kind: 'change', chords: ['C', 'G'] },
        smallHands: 'Keep your thumb behind the neck and wrist forward for G.',
        ifHard: 'Stop after each chord. Check your shape, then strum.'
      },
      {
        title: 'Am and F with Easy shapes',
        text: 'Easy Am uses index on B fret 1 and middle on D fret 2. Easy F uses fingers 3, 2 and 1 on the D, G and B strings. Strum only the strings in the diagram.',
        diagrams: ['Am', 'F'],
        listen: { kind: 'change', chords: ['Am', 'F'] },
        smallHands: 'Use fingertips only. Press just behind the fret bar.',
        ifHard: 'Use Easy F and strum only the 3 strings shown.'
      },
      {
        title: 'Chorus and ending',
        text: 'The chorus is F, C, G, C. The ending is C, G, C. Use the strum pattern from lesson 15, or strum down once on each beat.',
        diagrams: ['F', 'C'],
        listen: { kind: 'change', chords: ['F', 'C'] },
        pattern: { label: 'Chorus', items: ['F', 'C', 'G', 'C'] },
        smallHands: 'Take a breath between parts. Keep your hand loose.',
        ifHard: 'Play one downstroke per beat. You can add upstrokes later.'
      },
      {
        title: 'Play it all',
        text: 'Play the intro, verse, chorus and ending without stopping. If you miss a chord, do not stop. Wait for the next bar and join back in.',
        pattern: { label: 'Whole song', items: ['Intro C G', 'Verse C G Am F', 'Chorus F C G C', 'Ending C G C'] },
        smallHands: 'Relax your thumb and wrist between parts.',
        ifHard: 'Use the lane at 0.5x with Mic scoring off. Then play it yourself.'
      }
    ],
    drill: {
      title: 'Open Road full song',
      goal: 'Play Open Road from the intro to the ending without stopping. Do 3 full runs in 5 minutes.',
      seconds: 300,
      target: 3,
      unit: 'full runs',
      tapLabel: '+1 FULL RUN',
      tip: 'Keep going if you miss a chord. Join again on the next bar.'
    }
  },
  {
    id: 'what-a-capo-does',
    number: 30,
    grade: 2,
    title: 'What a capo does',
    subtitle: 'Clamp the strings to play higher keys',
    kicker: 'Grade 2',
    minutes: 6,
    intro: 'A capo is a small clamp for your guitar. It holds all 6 strings down at one fret so you can play the same chord shapes in a higher key. A capo works the same way on a left-handed guitar.',
    steps: [
      {
        title: 'What is a capo?',
        text: 'A capo is a small clamp that fits on the neck of your guitar. It holds all 6 strings down across one fret. It does the job of your finger, but for every string at the same time.',
        smallHands: 'Ask an adult to help you open and close the clamp the first time.',
        ifHard: 'Hold the capo in your hand first. Look at how the clamp opens and closes.'
      },
      {
        title: 'Where it goes',
        text: 'Put the capo on the neck, across all 6 strings. It goes in the fret space just behind a metal fret bar, not on top of the bar. Close the clamp so it holds the strings down. Fret 1 is the space closest to the head of the guitar. Count the frets from the head.',
        smallHands: 'Keep the clamp flat across the neck. Do not let it bend to one side.',
        lefty: 'Your right hand frets the strings. The capo still crosses all 6 strings in the same spot.',
        ifHard: 'Ask an adult to help you fit the capo. Check that it sits straight across the neck.'
      },
      {
        title: 'Why players use one',
        text: 'A capo lets you play chord shapes you already know in a higher key. One fret raises every chord by one half step. Put the capo on fret 2. Hold G and hear A. Hold D and hear E. A capo also helps a song fit the voice of a singer. You can move the song up or down without learning new shapes.',
        diagrams: ['G', 'D'],
        lefty: 'Your right hand holds G and D on the body side of the capo. Your left hand strums.',
        ifHard: 'Try just G. With the capo on fret 2, it sounds like A. Listen for the higher note.'
      },
      {
        title: 'Try it with chords you know',
        text: 'Ask an adult to help you put the capo on fret 2. Play Em, C, Am, G, A, D, and E. Hold each chord shape the same way you learned it, on the body side of the capo. Count frets from the capo. Listen to each chord. Every chord sounds higher. Then take the capo off and play the 7 shapes again. Compare the sound.',
        diagrams: ['Em', 'C', 'Am', 'G', 'A', 'D', 'E'],
        pattern: { label: 'Try with capo 2', items: ['Em', 'C', 'Am', 'G', 'A', 'D', 'E'] },
        smallHands: 'Keep your thumb behind the neck. Use the same easy shapes you know.',
        lefty: 'Your right hand holds the shapes. Turn on left-handed mode so the diagrams match your guitar.',
        ifHard: 'Try 3 chords first: Em, C, and Am. Add the others when your hand feels ready.'
      },
      {
        title: 'Open Capo Helper',
        text: 'Capo Helper shows what each chord shape sounds like with a capo. Pick a capo fret and a home chord shape. It shows the key you hear and the shapes to hold. On a song page, open Capo finder to see where the capo goes for that song. Try the chords from step 4 again with the capo on fret 2.',
        link: { label: 'Open Capo Helper', href: '#/capo' },
        lefty: 'Use left-handed mode so the chord diagrams match your guitar.',
        ifHard: 'Stay on fret 2 and try Em and G. That is enough for today.'
      }
    ],
    drill: {
      title: 'Capo check',
      goal: 'With the capo on fret 2, play Em, C, Am, G, A, D and E. Do 3 rounds in 3 minutes.',
      seconds: 180,
      target: 3,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Ask an adult to help with the capo. Count frets from the capo. Take the capo off when you are done.'
    }
  },
  {
    id: 'grade2-set',
    number: 31,
    grade: 2,
    title: 'Play a Grade 2 set',
    subtitle: 'Chords, strumming, power chords and a riff',
    kicker: 'Grade 2',
    minutes: 8,
    intro: 'You have finished Grade 2. Now put your skills together in a short set. Play 3 pieces in a row.',
    steps: [
      {
        title: 'Your set list',
        text: 'Your set has 3 pieces: Open Road, the down-up strum pattern, and your first rock riff. Play them in that order. Do not stop between pieces.',
        pattern: { label: 'Set list', items: ['1. Open Road', '2. Strum pattern on Em', '3. First rock riff'] },
        smallHands: 'Shake out your hands before you start.',
        ifHard: 'Play just 2 pieces today. Add the third when you feel ready.'
      },
      {
        title: 'Warm up with Em and A',
        text: 'Play Em, then A, 4 times each. Keep the changes clean. This gets your fingers ready for the song.',
        diagrams: ['Em', 'A'],
        listen: { kind: 'change', chords: ['Em', 'A'] },
        smallHands: 'Keep your thumb behind the neck and stay close to the strings.',
        ifHard: 'Go slowly. A clean change is better than a fast one.'
      },
      {
        title: 'Play Open Road',
        text: 'Play your song from the intro to the ending. Use Easy shapes where you need them. Keep the beat steady.',
        listen: { kind: 'chord', chord: 'G' },
        smallHands: 'Use Easy G and skip the thin e if Full G feels wide.',
        ifHard: 'Start at 0.5x on the lane, then play it on your own.'
      },
      {
        title: 'Play the strum pattern',
        text: 'Hold Em and play the pattern: down, down, up, up, down, up. Keep your wrist loose. Play it for 4 bars.',
        diagrams: ['Em'],
        pattern: { label: 'Strum pattern', items: ['Down', 'Down', 'Up', 'Up', 'Down', 'Up'] },
        smallHands: 'Use your wrist, not your whole arm.',
        ifHard: 'Play downstrokes only at first. Add the upstrokes one at a time.'
      },
      {
        title: 'Play the riff',
        text: 'Play your rock riff: E5, E5, G5, E5, E5, A5, G5, E5. Palm mute the E5 chords. Let G5 and A5 ring a little.',
        diagrams: ['E5', 'A5'],
        listen: { kind: 'change', chords: ['E5', 'G5'] },
        smallHands: 'Move your whole hand between shapes. Keep your thumb loose.',
        ifHard: 'Play only the first 4 chords. Add the rest later.'
      },
      {
        title: 'Record yourself',
        text: 'Ask an adult to record your set on a phone. Listen back. Pick one thing to make better next time. Then play it again.',
        smallHands: 'Drop your shoulders and breathe out before you play.',
        ifHard: 'If you feel nervous, play for one person first.'
      }
    ],
    drill: {
      title: 'Grade 2 set',
      goal: 'Play Open Road, the strum pattern and the riff in one go. Do 3 full sets in 5 minutes.',
      seconds: 300,
      target: 3,
      unit: 'full sets',
      tapLabel: '+1 FULL SET',
      tip: 'Keep going between pieces. A small mistake is not a stop sign.'
    }
  },
  {
    id: 'barre-chords',
    number: 32,
    grade: 3,
    title: 'Barre chords: F shape and move it',
    subtitle: 'One finger across six strings',
    kicker: 'Grade 3',
    minutes: 9,
    intro: 'A barre chord uses one finger to press several strings. Start with Full F, then move the same shape up the neck.',
    steps: [
      {
        title: 'The barre secret',
        text: 'Lay your index finger across all 6 strings at fret 1. Turn it a little so the side of the finger presses the strings, not the soft pad. Put your thumb behind the neck and bring your wrist forward.',
        smallHands: 'Use the side of your index finger. Your thumb stays behind the neck.',
        ifHard: 'Start with Easy F. Try the barre for a few seconds at a time.'
      },
      {
        title: 'Make Full F',
        text: 'Index finger 1 lies across all 6 strings at fret 1. Middle finger 2 goes on the G string at fret 2. Ring finger 3 goes on the A string at fret 3. Pinky 4 goes on the D string at fret 3. Strum all 6 strings.',
        diagrams: ['F'],
        listen: { kind: 'chord', chord: 'F' },
        skip: 'F',
        smallHands: 'Press near the fret bar with the side of finger 1.',
        ifHard: 'Use Easy F if Full F hurts. Come back to Full F when your hand feels stronger.'
      },
      {
        title: 'Move to G',
        text: 'Keep the same shape and move your hand to fret 3 on the thick E string. Your index finger now lies across fret 3. That is a G barre chord. Easy G is shown too if you need it.',
        diagrams: [G_BARRE_CHORD],
        listen: { kind: 'chord', chord: 'G' },
        skip: 'G barre',
        smallHands: 'Move your whole hand. Do not stretch your fingers.',
        ifHard: 'Use Easy G for now. Try the barre on fret 3 for a few seconds.'
      },
      {
        title: 'Move to A',
        text: 'Keep the same shape and move to fret 5 on the thick E string. That is an A barre chord. Your fingers stay in the same pattern. Easy A is shown too if you need it.',
        diagrams: [A_BARRE_CHORD],
        listen: { kind: 'chord', chord: 'A' },
        skip: 'A barre',
        smallHands: 'Lift the neck a little so your wrist can stay loose.',
        ifHard: 'Use the open A shape for now. Try the barre for a few seconds.'
      },
      {
        title: 'Roll and relax',
        text: 'Do not squeeze hard. Check that each string rings. If your hand feels sore, stop and shake it out. Play F, G, A, G, F slowly.',
        pattern: { label: 'Barre run', items: ['F', 'G', 'A', 'G', 'F'] },
        smallHands: 'Keep your thumb behind the neck and your wrist forward.',
        ifHard: 'Rest between chords. Play only 2 chords at a time.'
      }
    ],
    drill: {
      title: 'Barre chord slide',
      goal: 'Play F, G, A, G, F with barre shapes for 4 rounds in 2 minutes.',
      seconds: 120,
      target: 4,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Use the side of your index finger. Do not squeeze hard.'
    }
  },
  {
    id: 'pentatonic-solo',
    number: 33,
    grade: 3,
    title: 'The minor pentatonic scale',
    subtitle: 'Five notes and your first rock solo shape',
    kicker: 'Grade 3',
    minutes: 8,
    intro: 'The minor pentatonic scale has five notes. It is the sound of rock solos. We will learn it in the open position, near the nut.',
    steps: [
      {
        title: 'Five notes',
        text: 'E minor pentatonic uses E, G, A, B and D. No other notes. These five notes sound good together in any order.',
        pattern: { label: 'Five notes', items: ['E', 'G', 'A', 'B', 'D'] },
        smallHands: 'Your fingers only need frets 0 to 3 for this scale.',
        ifHard: 'Just say the five note names today. Play them tomorrow.'
      },
      {
        title: 'Low strings',
        text: 'Play the thick E string open, then fret 3. Play the A string open, then fret 2. Play the D string open, then fret 2. 0 means play the string open. For the Mic check, hold the G on the thick E string at fret 3.',
        pattern: { label: 'Low strings', items: ['E 0', 'E 3', 'A 0', 'A 2', 'D 0', 'D 2'] },
        listen: { kind: 'note', midi: 43, name: 'G2', label: 'G', string: 6, fret: 3 },
        smallHands: 'Use fingertips only. Keep your thumb behind the neck.',
        ifHard: 'Play only the thick E and A strings today.'
      },
      {
        title: 'High strings',
        text: 'Play the G string open, then fret 2. Play the B string open, then fret 3. Play the thin e string open, then fret 3. For the Mic check, hold the D on the B string at fret 3.',
        pattern: { label: 'High strings', items: ['G 0', 'G 2', 'B 0', 'B 3', 'e 0', 'e 3'] },
        listen: { kind: 'note', midi: 62, name: 'D4', label: 'D', string: 2, fret: 3 },
        smallHands: 'Keep your wrist forward so your fingers can reach fret 3.',
        ifHard: 'Play only the G and B strings today.'
      },
      {
        title: 'Your first solo shape',
        text: 'This box uses the 3 thinnest strings: G, B and thin e. Play G string fret 2, B string open, B string fret 3, thin e open, and thin e fret 3. Then come back down. For the Mic check, hold the G on the thin e string at fret 3.',
        pattern: { label: 'Solo box', items: ['G 2', 'B 0', 'B 3', 'e 0', 'e 3'] },
        listen: { kind: 'note', midi: 67, name: 'G4', label: 'G', string: 1, fret: 3 },
        smallHands: 'Use fingers 1, 2 and 3. Keep your thumb behind the neck.',
        ifHard: 'Play just G string fret 2 and B string fret 3. Add the open strings later.'
      },
      {
        title: 'First solo phrase',
        text: 'Play this phrase slowly: B string fret 3, B string open, G string fret 2, B string fret 3, thin e fret 3, thin e open. That is 6 notes. Repeat it.',
        pattern: { label: 'Solo phrase', items: ['B 3', 'B 0', 'G 2', 'B 3', 'e 3', 'e 0'] },
        smallHands: 'Keep your fingers close to the strings. Small moves are enough.',
        ifHard: 'Play just the first 3 notes. Add the rest when they feel easy.'
      }
    ],
    drill: {
      title: 'First solo phrase',
      goal: 'Play the 6-note solo phrase four times slowly in 2 minutes.',
      seconds: 120,
      target: 4,
      unit: 'phrases',
      tapLabel: '+1 PHRASE',
      tip: 'Say the string and fret out loud before you play.'
    }
  },
  {
    id: 'hammer-pull-offs',
    number: 34,
    grade: 3,
    title: 'Hammer-ons and pull-offs',
    subtitle: 'Two notes with one pick stroke',
    kicker: 'Grade 3',
    minutes: 7,
    intro: 'A hammer-on and a pull-off let you play two notes with one pick stroke. Your fretting hand makes the second note.',
    steps: [
      {
        title: 'What is a hammer-on?',
        text: 'Put finger 1 on the D string at fret 2. Pick the string. Then press finger 2 down at fret 3, hard and quick, without picking again. That is a hammer-on. The note goes from E up to F.',
        pattern: { label: 'Hammer-on', items: ['Pick D 2', 'Hammer D 3'] },
        smallHands: 'Use your fingertip. Press just behind the fret bar.',
        ifHard: 'Press slowly at first. Then make it quicker and firmer.'
      },
      {
        title: 'Try the hammer-on',
        text: 'Pick the D string at fret 2 and hammer finger 2 onto fret 3. Let the F ring. For the Mic check, hold the F for half a second.',
        listen: { kind: 'note', midi: 53, name: 'F3', label: 'F', string: 4, fret: 3 },
        smallHands: 'Keep your thumb behind the neck. Do not squeeze.',
        ifHard: 'Use two fingers from each side of the fret if the hammer feels weak.'
      },
      {
        title: 'What is a pull-off?',
        text: 'Keep finger 1 on the D string at fret 2 and finger 2 on fret 3. Pick the string at fret 3. Then pull finger 2 off so finger 1 stays down. The note goes from F down to E. That is a pull-off.',
        pattern: { label: 'Pull-off', items: ['Pick D 3', 'Pull to D 2'] },
        smallHands: 'Pull with a small flick of your finger. Keep finger 1 pressed.',
        ifHard: 'Let the E ring for a moment before you pick again.'
      },
      {
        title: 'Try the pull-off',
        text: 'Pick D string fret 3 and pull finger 2 off to fret 2. Let the E ring. For the Mic check, hold the E for half a second.',
        listen: { kind: 'note', midi: 52, name: 'E3', label: 'E', string: 4, fret: 2 },
        smallHands: 'Keep your fingertip close to the fret bar.',
        ifHard: 'Play the two notes with separate picks first. Then join them.'
      },
      {
        title: 'Slow pair',
        text: 'Play 2, then hammer to 3. Pick 3, then pull off to 2. Say pick, hammer, pick, pull. Do it 4 times slowly.',
        pattern: { label: 'One round', items: ['Pick D 2', 'Hammer D 3', 'Pick D 3', 'Pull to D 2'] },
        smallHands: 'Keep your hand relaxed. Shake it out if it gets tight.',
        ifHard: 'Practice the hammer-on for one minute. Then practice the pull-off.'
      }
    ],
    drill: {
      title: 'Hammer and pull',
      goal: 'Play 12 clean hammer-ons and pull-offs on the D string in 60 seconds.',
      seconds: 60,
      target: 12,
      unit: 'clean pairs',
      tapLabel: '+1 CLEAN PAIR',
      tip: 'Hammer on 2 to 3. Pull off back to 2. Keep the second note ringing.'
    }
  },
  {
    id: 'slides-bends',
    number: 35,
    grade: 3,
    title: 'Slides and bends',
    subtitle: 'Make the string sing',
    kicker: 'Grade 3',
    minutes: 8,
    intro: 'A slide moves a note up or down the neck. A bend raises the note by pushing the string. Both make the guitar sing.',
    steps: [
      {
        title: 'Slide up',
        text: 'Put finger 1 on the A string at fret 2. Pick the string, then slide your finger to fret 3 without lifting it. Keep a light pressure. For the Mic check, hold the C at fret 3.',
        pattern: { label: 'Slide up', items: ['Pick A 2', 'Slide to A 3'] },
        listen: { kind: 'note', midi: 48, name: 'C3', label: 'C', string: 5, fret: 3 },
        smallHands: 'Keep your thumb loose on the back of the neck.',
        ifHard: 'Slide slowly and listen to the sound between the frets.'
      },
      {
        title: 'Slide back',
        text: 'Put finger 1 on the A string at fret 4. Pick the string, then slide down to fret 2. Keep your finger on the string. For the Mic check, hold the B at fret 2.',
        pattern: { label: 'Slide back', items: ['Pick A 4', 'Slide to A 2'] },
        listen: { kind: 'note', midi: 47, name: 'B2', label: 'B', string: 5, fret: 2 },
        smallHands: 'Use one finger for the whole slide. Let your hand move as one.',
        ifHard: 'Slide just one fret first. Then try two frets.'
      },
      {
        title: 'Bend up',
        text: 'Put finger 1 on the G string at fret 2. That note is A. Pick it and push or pull the string sideways to make the note higher. Bend it up until it sounds like B. For the Mic check, hold the bent B.',
        pattern: { label: 'Bend up', items: ['Pick G 2', 'Bend up to B'] },
        listen: { kind: 'note', midi: 59, name: 'B3', label: 'B' },
        smallHands: 'Use your wrist and whole hand. Keep your thumb behind the neck.',
        ifHard: 'Bend just a little at first. You do not need a big bend.'
      },
      {
        title: 'Bend back down',
        text: 'Bend the G string at fret 2 up again, then let it back down slowly. The note should return to A. Keep your finger on the string. For the Mic check, hold the A at fret 2.',
        listen: { kind: 'note', midi: 57, name: 'A3', label: 'A', string: 3, fret: 2 },
        pattern: { label: 'Bend down', items: ['Bend up', 'Release slow'] },
        smallHands: 'Do not squeeze hard. Use your wrist to move the string.',
        ifHard: 'Rest your hand after 5 bends. Bends use new muscles.'
      },
      {
        title: 'Slide and bend',
        text: 'Play a slide up the A string: 2, 3, 4, 3, 2. Then play one slow bend on the G string. Take your time between them.',
        pattern: { label: 'Slide run', items: ['A 2', 'A 3', 'A 4', 'A 3', 'A 2'] },
        smallHands: 'Keep your fingers light and loose. Let the neck move a little in your hand.',
        ifHard: 'Practice slides only today. Add one bend at the end.'
      }
    ],
    drill: {
      title: 'Slides and bends',
      goal: 'Play 10 clean slides and 10 clean bends in 2 minutes.',
      seconds: 120,
      target: 20,
      unit: 'clean moves',
      tapLabel: '+1 CLEAN MOVE',
      tip: 'Slides stay on the string. Bends use your wrist, not just your finger.'
    }
  },
  {
    id: 'mute-strings',
    number: 36,
    grade: 3,
    title: 'Mute unwanted strings',
    subtitle: 'Let only the right strings ring',
    kicker: 'Grade 3',
    minutes: 6,
    intro: 'Extra strings can ring and make your sound messy. Learn to keep the strings you do not play quiet.',
    steps: [
      {
        title: 'Two ways to mute',
        text: 'Use your picking palm near the bridge to mute strings. You can also let your fretting fingers touch the strings you do not want, without pressing them down. Light touch only.',
        smallHands: 'Rest your palm on the strings. Do not press them down.',
        ifHard: 'Try one way at a time. Palm muting is the easier start.'
      },
      {
        title: 'Mute the thin strings',
        text: 'Hold E5: finger 1 on A fret 2 and finger 3 on D fret 2. Rest the side of your picking palm on the G, B and thin e strings. Play only the 3 thickest strings.',
        diagrams: ['E5'],
        listen: { kind: 'chord', chord: 'E5' },
        smallHands: 'Use fingertips only and keep your thumb behind the neck.',
        ifHard: 'Play only the 3 strings in the shape. Let the palm rest lightly.'
      },
      {
        title: 'Clean single note',
        text: 'Put finger 1 on the D string at fret 2. Rest your palm on the thin strings. Pick only the D string. The other strings should stay quiet. For the Mic check, hold the E on the D string at fret 2.',
        listen: { kind: 'note', midi: 52, name: 'E3', label: 'E', string: 4, fret: 2 },
        smallHands: 'Use a fingertip on the D string and keep the other fingers light.',
        ifHard: 'Play slowly. Listen for any extra ring before you pick again.'
      },
      {
        title: 'Mute and chug',
        text: 'Play E5 and D5 with a light palm mute. Keep the thin strings quiet with your palm. For the Mic check, play E5 then D5 and let D5 ring.',
        diagrams: ['E5', 'D5'],
        listen: { kind: 'change', chords: ['E5', 'D5'] },
        smallHands: 'Let your palm do the mute. Keep your fingers light.',
        ifHard: 'Play E5 only until the extra strings stay quiet.'
      },
      {
        title: 'Check with your ears',
        text: 'Play a chord and listen. Can you hear a thin string ringing that should be quiet? Cover it with your palm and play again. Good tone is clean and clear.',
        pattern: { label: 'Clean chug pattern', items: ['E5', 'E5', 'D5', 'Rest', 'E5', 'E5', 'D5', 'Rest'] },
        smallHands: 'Relax your shoulder. A light palm mute sounds best.',
        ifHard: 'Turn the volume down and listen closely.'
      }
    ],
    drill: {
      title: 'Clean and quiet',
      goal: 'Play 16 clean chugs on E5 and D5 without ringing the thin strings in 60 seconds.',
      seconds: 60,
      target: 16,
      unit: 'clean chugs',
      tapLabel: '+1 CHUG',
      tip: 'Light palm near the bridge. Listen for extra strings.'
    }
  },
  {
    id: 'amp-eq-tone',
    number: 37,
    grade: 3,
    title: 'Amp and tone',
    subtitle: 'Shape your sound with the knobs',
    kicker: 'Grade 3',
    minutes: 7,
    intro: 'Your guitar and amp can make many sounds. Learn which knobs change volume, tone and crunch.',
    steps: [
      {
        title: 'Find the knobs',
        text: 'Your guitar has a volume knob and a tone knob. Your amp has a volume knob. It may also have a gain or overdrive knob and a tone or EQ knob. EQ means tone control. Start with the volume low.',
        smallHands: 'Turn the knobs in small steps. Listen after each turn.',
        ifHard: 'Ask an adult to help you set the amp volume safely.'
      },
      {
        title: 'Clean sound',
        text: 'Set the guitar volume to about 7. Set the guitar tone to the middle. Keep the amp volume low and the gain or overdrive low. Play E5. The sound should be clean and clear.',
        diagrams: ['E5'],
        listen: { kind: 'chord', chord: 'E5' },
        smallHands: 'Keep your fingers light. Let the amp make the volume.',
        ifHard: 'Turn the amp volume down a little. You can still hear it.'
      },
      {
        title: 'Warm sound',
        text: 'Turn the guitar tone knob down a little. Or turn the amp tone knob down. Play A5. Hear how the sound gets darker and warmer.',
        diagrams: ['A5'],
        listen: { kind: 'chord', chord: 'A5' },
        smallHands: 'Turn one knob at a time. Small turns are enough.',
        ifHard: 'If you cannot hear a change, turn the knob a little more.'
      },
      {
        title: 'Crunchy sound',
        text: 'Turn the gain or overdrive knob up a little. Play G5 with a light palm mute. The sound is now crunchy. Do not turn it up too high. Keep the volume low to protect your ears.',
        diagrams: ['G5'],
        listen: { kind: 'chord', chord: 'G5' },
        smallHands: 'Keep your fretting hand relaxed when the sound gets crunchier.',
        ifHard: 'Use just a little crunch. Too much can sound fuzzy.'
      },
      {
        title: 'Shape the EQ',
        text: 'The tone or EQ knob changes low, middle and high sounds. Turn one knob at a time. Find a warm sound for chords and a bright sound for solos. Write down the settings you like.',
        pattern: { label: 'Try 3 sounds', items: ['Clean', 'Warm', 'Crunchy'] },
        smallHands: 'Keep your hand light on the guitar knobs.',
        ifHard: 'Pick one sound today. Try the others tomorrow.'
      }
    ],
    drill: {
      title: 'Three sounds',
      goal: 'Play E5, A5 and G5 with 3 sounds: clean, warm and crunchy. Try each sound for 10 seconds.',
      seconds: 90,
      target: 3,
      unit: 'sounds tested',
      tapLabel: '+1 SOUND',
      tip: 'Keep the amp volume low. Protect your ears.'
    }
  },
  {
    id: 'full-song-open-road',
    number: 38,
    grade: 3,
    title: 'Play a full song end to end',
    subtitle: 'Open Road, from intro to outro',
    kicker: 'Grade 3',
    minutes: 10,
    intro: 'Now play Open Road from the first chord to the last. This is the full version. Keep going even when a chord sounds rough.',
    steps: [
      {
        title: 'Meet Open Road',
        text: 'Open Road is our own practice song. The full version has 5 parts. Each chord lasts 4 beats. There are no lyrics to learn. Just play the chords.',
        pattern: { label: 'Full song map', items: ['Intro: C G', 'Verse: C G Am F / C G F G', 'Chorus: F C G G / F C G C', 'Bridge: Am F C G', 'Outro: C G C'] },
        smallHands: 'Use Easy C, G, Am and F where you need them. Full shapes are welcome too.',
        ifHard: 'Play the song in two halves. Rest between them.'
      },
      {
        title: 'Intro and verse',
        text: 'Play the intro C, G. Then the verse: C, G, Am, F, then C, G, F, G. Keep the beat steady. Use the down-up strum if you like.',
        diagrams: ['C', 'G'],
        listen: { kind: 'change', chords: ['C', 'G'] },
        smallHands: 'Keep your thumb behind the neck and wrist forward for G.',
        ifHard: 'Play one downstroke per beat. Add upstrokes when ready.'
      },
      {
        title: 'Chorus',
        text: 'The chorus is F, C, G, G, then F, C, G, C. Play it slowly. Let each chord ring for 4 beats.',
        diagrams: ['F', 'C'],
        listen: { kind: 'change', chords: ['F', 'C'] },
        smallHands: 'Use Easy F and Easy C if Full shapes feel like a stretch.',
        ifHard: 'Play only the first 4 chords of the chorus today.'
      },
      {
        title: 'Bridge and outro',
        text: 'The bridge is Am, F, C, G. The outro is C, G, C. Then the song is done. Take a breath before the outro.',
        diagrams: ['Am', 'F'],
        listen: { kind: 'change', chords: ['Am', 'F'] },
        pattern: { label: 'Bridge', items: ['Am', 'F', 'C', 'G'] },
        smallHands: 'Relax your hand between the bridge and the outro.',
        ifHard: 'Play the bridge alone. Then add the outro.'
      },
      {
        title: 'One full run',
        text: 'Play all 5 parts in order without stopping. If you miss a chord, keep going and join on the next bar. At the end, smile. You played a whole song.',
        pattern: { label: 'Song order', items: ['Intro', 'Verse', 'Chorus', 'Bridge', 'Outro'] },
        smallHands: 'Drop your shoulder and keep your thumb loose.',
        ifHard: 'Play along with the lane at 0.5x. Then play it on your own.'
      }
    ],
    drill: {
      title: 'Open Road full run',
      goal: 'Play Open Road from the first chord to the last without stopping. Do 3 full runs in 6 minutes.',
      seconds: 360,
      target: 3,
      unit: 'full runs',
      tapLabel: '+1 FULL RUN',
      tip: 'Do not stop for one missed chord. Join again on the next bar.'
    }
  },
  {
    id: 'first-gig',
    number: 39,
    grade: 3,
    title: 'Your first gig',
    subtitle: 'Put your set together and play it',
    kicker: 'Grade 3',
    minutes: 9,
    intro: 'This is your first gig. Play three pieces in a row. You have learned everything you need.',
    steps: [
      {
        title: 'Your set list',
        text: 'Your set has 3 pieces: Open Road, your first rock riff, and your first solo phrase. Warm up with Em, A, D and E first. Add barre F, G and A if you want.',
        pattern: { label: 'Set list', items: ['1. Open Road', '2. First rock riff', '3. First solo phrase'] },
        smallHands: 'Shake out your hands and drop your shoulders before you start.',
        ifHard: 'Play just 2 pieces today. Add the third when you wake up ready.'
      },
      {
        title: 'Warm up',
        text: 'Play Em, A, D, E slowly. Make each chord clean. Then play Em to A for the Mic check.',
        diagrams: ['Em', 'A'],
        listen: { kind: 'change', chords: ['Em', 'A'] },
        smallHands: 'Keep your thumb behind the neck and stay close to the strings.',
        ifHard: 'Warm up with just Em and A. Add the others when your fingers feel loose.'
      },
      {
        title: 'Play your song',
        text: 'Play Open Road from the intro to the outro. Use Easy shapes if you need them. Keep going to the end.',
        listen: { kind: 'change', chords: ['C', 'G'] },
        smallHands: 'Use Easy C and Easy G. Move your whole hand between chords.',
        ifHard: 'Play the song at 0.5x on the lane first.'
      },
      {
        title: 'Play your riff and solo',
        text: 'Play the rock riff: E5, E5, G5, E5, E5, A5, G5, E5. Then play the solo phrase: B 3, B 0, G 2, B 3, e 3, e 0. For the Mic check, hold E5.',
        diagrams: ['E5'],
        listen: { kind: 'chord', chord: 'E5' },
        pattern: { label: 'Riff', items: ['E5', 'E5', 'G5', 'E5', 'E5', 'A5', 'G5', 'E5'] },
        smallHands: 'Move your whole hand for the power chords. Keep your solo fingers close to the strings.',
        ifHard: 'Play the riff today. Play the solo after a short rest.'
      },
      {
        title: 'Stage check',
        text: 'Tune your guitar. Set the amp volume low. Stand tall and breathe. If you miss a note, do not stop. Smile and join back in. The audience wants you to do well.',
        link: { label: 'Open the tuner', href: '#/tools/tuner' },
        smallHands: 'Keep your thumb behind the neck. Shake out your hands if they feel tight.',
        ifHard: 'Take a slow breath. Start the song a little slower.'
      },
      {
        title: 'Play your first gig',
        text: 'Ask your family or a friend to be your audience. Play your 3 pieces in a row without stopping. When you finish, take a bow. You did it.',
        pattern: { label: 'Gig order', items: ['Open Road', 'First rock riff', 'First solo phrase'] },
        smallHands: 'Relax your shoulders and have fun.',
        ifHard: 'Play for one person first. Then play for more people.'
      }
    ],
    drill: {
      title: 'First gig set',
      goal: 'Play Open Road, the first rock riff and the first solo phrase in one go. Do 2 full sets in 6 minutes.',
      seconds: 360,
      target: 2,
      unit: 'full sets',
      tapLabel: '+1 FULL SET',
      tip: 'Tune first. Then play all 3 pieces without stopping.'
    }
  },
  {
    id: 'grade4-barre-strength',
    number: 40,
    grade: 4,
    title: 'Full barre chord: build strength slowly',
    subtitle: 'F and Bm, a little at a time',
    kicker: 'Grade 4',
    minutes: 9,
    intro: 'A full barre chord presses several strings with one finger. It takes time. Build strength slowly and stop if your hand hurts.',
    steps: [
      {
        title: 'Check your hand',
        text: 'Put your thumb behind the neck. Bring your wrist forward a little. Use the side of finger 1, not the soft pad. Keep your shoulder loose.',
        smallHands: 'Use the side of your index finger. Your thumb stays behind the neck.',
        ifHard: 'Use Easy F for now. Try the full barre for a few seconds only.'
      },
      {
        title: 'Make Full F',
        text: 'Finger 1 lies across all 6 strings at fret 1. Finger 2 goes on the G string at fret 2. Finger 3 goes on the A string at fret 3. Finger 4 goes on the D string at fret 3. Strum all 6 strings.',
        diagrams: ['F'],
        listen: { kind: 'chord', chord: 'F' },
        skip: 'F',
        smallHands: 'Press near the fret bar with the side of finger 1. Do not squeeze hard.',
        ifHard: 'Use Easy F if Full F hurts. Come back to Full F when your hand feels stronger.'
      },
      {
        title: 'Try Bm',
        text: 'Finger 1 lies across 5 strings at fret 2. Skip the thick E string. Finger 2 goes on the B string at fret 3. Finger 3 goes on the D string at fret 4. Finger 4 goes on the G string at fret 4. Strum from the A string down.',
        diagrams: [B_MINOR_BARRE],
        listen: { kind: 'chord', chord: 'Bm' },
        skip: 'Bm',
        smallHands: 'Use the side of finger 1. Keep your thumb behind the neck.',
        ifHard: 'Use Easy Bm. It uses only the 4 thinnest strings.'
      },
      {
        title: 'Strength game',
        text: 'Hold Full F for 5 seconds. Rest for 10 seconds. Do it 3 times. Then do the same with Bm. Stop if your hand feels sore.',
        pattern: { label: 'Strength game', items: ['Hold F 5s', 'Rest 10s', 'Hold Bm 5s', 'Rest 10s'] },
        smallHands: 'Shake out your hand between rounds. Small rests build strength.',
        ifHard: 'Hold each chord for 2 seconds. Rest longer.'
      },
      {
        title: 'F to Bm slowly',
        text: 'Play F, rest, then Bm, rest. Do 4 slow rounds. Keep your hand loose. For the Mic check, play F then Bm.',
        diagrams: ['F', B_MINOR_BARRE],
        listen: { kind: 'change', chords: ['F', 'Bm'] },
        smallHands: 'Move your whole hand. Do not stretch your fingers.',
        ifHard: 'Play F only today. Add Bm when your hand feels ready.'
      }
    ],
    drill: {
      title: 'Barre strength',
      goal: 'Hold Full F and Bm cleanly for 5 seconds each. Do 4 slow rounds in 3 minutes.',
      seconds: 180,
      target: 4,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Use the side of finger 1. Rest between rounds.'
    }
  },
  {
    id: 'grade4-power-shapes',
    number: 41,
    grade: 4,
    title: 'Power chords up the low strings',
    subtitle: 'Move one shape and keep it tight',
    kicker: 'Grade 4',
    minutes: 8,
    intro: 'A power chord uses two notes: the root and the fifth. You can move the same shape along the thick strings.',
    steps: [
      {
        title: 'One shape, many names',
        text: 'A power chord has a root note and a fifth note. The root is the lowest note. Move your whole hand to change the chord. Keep only the 3 thickest strings ringing.',
        diagrams: ['E5'],
        listen: { kind: 'chord', chord: 'E5' },
        smallHands: 'Move your whole hand. Do not stretch your fingers.',
        ifHard: 'Play E5 only today. Add the other shapes tomorrow.'
      },
      {
        title: 'E5 to G5',
        text: 'Play E5 with the open thick E string. Then move the same shape to fret 3 for G5. Keep the low strings tight. For the Mic check, play E5 then G5.',
        diagrams: ['E5', 'G5'],
        listen: { kind: 'change', chords: ['E5', 'G5'] },
        smallHands: 'Use fingers 1 and 3. Keep your thumb behind the neck.',
        ifHard: 'Slide slowly between E5 and G5. Stop on each chord.'
      },
      {
        title: 'A5 and C5',
        text: 'A5 starts on the open A string. C5 starts on the A string at fret 3. Play A5, then C5. For the Mic check, play A5 then C5.',
        diagrams: ['A5', 'C5'],
        listen: { kind: 'change', chords: ['A5', 'C5'] },
        smallHands: 'Keep your fingers close to the strings. Small moves are enough.',
        ifHard: 'Play A5 only. Add C5 when it feels clean.'
      },
      {
        title: 'Low-string run',
        text: 'Play E5, G5, A5, C5, A5, G5, E5. Say each chord name before you play it. Keep the beat slow and even.',
        pattern: { label: 'Power chord run', items: ['E5', 'G5', 'A5', 'C5', 'A5', 'G5', 'E5'] },
        smallHands: 'Move your whole hand. Keep your wrist loose.',
        ifHard: 'Play just E5, G5 and A5 today.'
      },
      {
        title: 'Keep it clean',
        text: 'Rest the side of your picking palm on the thin strings. Play the run again. Only the 3 thickest strings should ring.',
        pattern: { label: 'Clean run', items: ['E5', 'G5', 'A5', 'G5', 'E5'] },
        smallHands: 'Light palm only. Do not press the strings down.',
        ifHard: 'Play E5 and G5 only. Listen for extra strings.'
      }
    ],
    drill: {
      title: 'Power chord run',
      goal: 'Play E5, G5, A5, C5, A5, G5, E5 cleanly 4 times in 2 minutes.',
      seconds: 120,
      target: 4,
      unit: 'runs',
      tapLabel: '+1 RUN',
      tip: 'Move your whole hand. Keep the low strings tight.'
    }
  },
  {
    id: 'grade4-pentatonic-neck',
    number: 42,
    grade: 4,
    title: 'Pentatonic scale up the neck',
    subtitle: 'Five notes, higher up the fretboard',
    kicker: 'Grade 4',
    minutes: 9,
    intro: 'The pentatonic scale has five notes. You learned it near the nut. Now move the same shape up the neck.',
    steps: [
      {
        title: 'Find the box',
        text: 'Put finger 1 on the thick E string at fret 5. This box uses frets 5, 7 and 8. The notes are A, C, D, E and G. Keep your hand in one place.',
        pattern: { label: '5th-fret box', items: ['E 5', 'E 8', 'A 5', 'A 7', 'D 5', 'D 7', 'G 5', 'G 7', 'B 5', 'B 8', 'e 5', 'e 8'] },
        smallHands: 'Use fingers 1 and 3. Keep your thumb behind the neck.',
        ifHard: 'Stay on the thick E and A strings today.'
      },
      {
        title: 'Low strings up',
        text: 'Play thick E string fret 5, then fret 8. Play A string fret 5, then fret 7. Play D string fret 5, then fret 7. For the Mic check, hold the A on the thick E string at fret 5.',
        pattern: { label: 'Low strings', items: ['E 5', 'E 8', 'A 5', 'A 7', 'D 5', 'D 7'] },
        listen: { kind: 'note', midi: 45, name: 'A2', label: 'A', string: 6, fret: 5 },
        smallHands: 'Use fingertips only. Keep your wrist forward.',
        ifHard: 'Play only the thick E string today.'
      },
      {
        title: 'High strings up',
        text: 'Play G string fret 5, then fret 7. Play B string fret 5, then fret 8. Play thin e string fret 5, then fret 8. For the Mic check, hold the A on the thin e string at fret 5.',
        pattern: { label: 'High strings', items: ['G 5', 'G 7', 'B 5', 'B 8', 'e 5', 'e 8'] },
        listen: { kind: 'note', midi: 69, name: 'A4', label: 'A', string: 1, fret: 5 },
        smallHands: 'Keep your fingers close to the strings.',
        ifHard: 'Play only the G and B strings today.'
      },
      {
        title: 'Simple lick',
        text: 'Play this lick slowly: A 5, A 7, D 5, D 7, G 5, G 7, B 5, B 8. Then come back down: B 5, G 7, G 5, D 7, D 5, A 7, A 5.',
        pattern: { label: 'Simple lick', items: ['A 5', 'A 7', 'D 5', 'D 7', 'G 5', 'G 7', 'B 5', 'B 8', 'B 5', 'G 7', 'G 5', 'D 7', 'D 5', 'A 7', 'A 5'] },
        smallHands: 'Use fingers 1 and 3. Move your whole hand, not just one finger.',
        ifHard: 'Play just the first 5 notes. Add the rest when they feel easy.'
      },
      {
        title: 'Play it slow',
        text: 'Play the lick 3 times slowly. Listen for clean notes. For the Mic check, hold the A on the D string at fret 7.',
        listen: { kind: 'note', midi: 57, name: 'A3', label: 'A', string: 4, fret: 7 },
        smallHands: 'Keep your thumb loose on the back of the neck.',
        ifHard: 'Play the first half of the lick 3 times.'
      }
    ],
    drill: {
      title: 'Pentatonic climb',
      goal: 'Play the 5th-fret pentatonic box up and down 4 times in 2 minutes.',
      seconds: 120,
      target: 4,
      unit: 'climbs',
      tapLabel: '+1 CLIMB',
      tip: 'Use fingers 1 and 3. Move your whole hand.'
    }
  },
  {
    id: 'grade4-bends-vibrato',
    number: 43,
    grade: 4,
    title: 'Bend to pitch and add vibrato',
    subtitle: 'Make one note sing',
    kicker: 'Grade 4',
    minutes: 9,
    intro: 'A bend pushes the string to raise the note. Vibrato is a small wobble on a held note. Both use your wrist, not a hard squeeze.',
    steps: [
      {
        title: 'Bend with your wrist',
        text: 'Put finger 1 on the G string at fret 2. That note is A. Pick it and push the string sideways with your wrist. The note goes higher. Do not squeeze with your thumb.',
        smallHands: 'Use your wrist and whole hand. Keep your thumb behind the neck.',
        ifHard: 'Bend just a little at first. You do not need a big bend.'
      },
      {
        title: 'Bend to B',
        text: 'Bend the G string at fret 2 until it sounds like the G string at fret 4. That note is B. Pick, bend up, and hold it. For the Mic check, hold the bent B.',
        pattern: { label: 'Bend up', items: ['Pick G 2', 'Bend up to B'] },
        listen: { kind: 'note', midi: 59, name: 'B3', label: 'B' },
        smallHands: 'Use your wrist. Keep your finger on the string.',
        ifHard: 'Bend a little and listen. Stop after 5 bends and rest.'
      },
      {
        title: 'Bend back down',
        text: 'Bend the G string at fret 2 up again. Then let it back down slowly. The note returns to A. Keep your finger on the string. For the Mic check, hold the A at fret 2.',
        pattern: { label: 'Bend down', items: ['Bend up', 'Release slow'] },
        listen: { kind: 'note', midi: 57, name: 'A3', label: 'A', string: 3, fret: 2 },
        smallHands: 'Do not squeeze hard. Let your wrist do the work.',
        ifHard: 'Rest your hand after 5 bends. Bends use new muscles.'
      },
      {
        title: 'Add vibrato',
        text: 'Hold the G string at fret 2. Move your wrist a tiny bit back and forth. The note wobbles a little. That is vibrato. Keep it slow and even. For the Mic check, hold the A.',
        listen: { kind: 'note', midi: 57, name: 'A3', label: 'A', string: 3, fret: 2 },
        smallHands: 'Make a small movement. Do not shake your whole arm.',
        ifHard: 'Try 2 slow wobbles. Rest, then try 2 more.'
      },
      {
        title: 'Bend and wobble',
        text: 'Bend up to B. Hold it and add 2 small wobbles. Then release slowly. Do it 3 times. Stop if your hand feels sore.',
        pattern: { label: 'Singing note', items: ['Bend up', 'Hold', 'Wobble', 'Release'] },
        smallHands: 'Keep your shoulder loose. Use your wrist only.',
        ifHard: 'Do the bend only today. Add vibrato tomorrow.'
      }
    ],
    drill: {
      title: 'Singing note',
      goal: 'Play 8 clean bends and 8 smooth vibrato holds in 2 minutes.',
      seconds: 120,
      target: 16,
      unit: 'clean moves',
      tapLabel: '+1 CLEAN MOVE',
      tip: 'Use your wrist. Stop if your hand feels sore.'
    }
  },
  {
    id: 'grade4-hammer-riff',
    number: 44,
    grade: 4,
    title: 'Hammer-on and pull-off riff',
    subtitle: 'A rock riff with one pick stroke',
    kicker: 'Grade 4',
    minutes: 8,
    intro: 'Hammer-ons and pull-offs let your fretting hand play notes without picking again. Use them in a short rock riff.',
    steps: [
      {
        title: 'Warm up the pair',
        text: 'Put finger 1 on the D string at fret 2. Pick it, then hammer finger 2 onto fret 3. Pick fret 3, then pull finger 2 off to fret 2. Do it 4 times slowly.',
        pattern: { label: 'One round', items: ['Pick D 2', 'Hammer D 3', 'Pick D 3', 'Pull to D 2'] },
        smallHands: 'Use your fingertips. Keep your thumb behind the neck.',
        ifHard: 'Pick both notes with the pick first. Then join them.'
      },
      {
        title: 'Add the G string',
        text: 'Put finger 1 on the G string at fret 2. Pick it, then hammer finger 3 onto fret 4. Pick fret 4, then pull finger 3 off to fret 2. For the Mic check, hold the B on the G string at fret 4.',
        pattern: { label: 'G string pair', items: ['Pick G 2', 'Hammer G 4', 'Pick G 4', 'Pull to G 2'] },
        listen: { kind: 'note', midi: 59, name: 'B3', label: 'B', string: 3, fret: 4 },
        smallHands: 'Use fingers 1 and 3. Keep your hand relaxed.',
        ifHard: 'Play the hammer-on only. Add the pull-off later.'
      },
      {
        title: 'Build the riff',
        text: 'Play D 2, hammer D 3, pull D 2. Then play G 2, hammer G 4, pull G 2. That is 6 notes. Say pick, hammer, pull, pick, hammer, pull.',
        pattern: { label: 'Hammer riff', items: ['D 2', 'D 3', 'D 2', 'G 2', 'G 4', 'G 2'] },
        smallHands: 'Keep your fingers close to the strings. Small moves are enough.',
        ifHard: 'Play the D string part 4 times. Add the G string part tomorrow.'
      },
      {
        title: 'Play the riff',
        text: 'Play the 6-note riff 4 times slowly. Let each note ring. For the Mic check, hold the F on the D string at fret 3.',
        listen: { kind: 'note', midi: 53, name: 'F3', label: 'F', string: 4, fret: 3 },
        smallHands: 'Keep your wrist loose. Do not squeeze the neck.',
        ifHard: 'Play the riff 2 times. Rest, then play 2 more.'
      },
      {
        title: 'Make it sing',
        text: 'Play the riff again. Keep your fingers close to the strings so the notes join up. Stop if your hand feels tight.',
        pattern: { label: 'Riff x2', items: ['D 2', 'D 3', 'D 2', 'G 2', 'G 4', 'G 2', 'Repeat'] },
        smallHands: 'Shake out your hand after 4 riffs.',
        ifHard: 'Play the riff slowly with separate picks.'
      }
    ],
    drill: {
      title: 'Hammer riff',
      goal: 'Play the 6-note hammer-on and pull-off riff 6 times cleanly in 2 minutes.',
      seconds: 120,
      target: 6,
      unit: 'riffs',
      tapLabel: '+1 RIFF',
      tip: 'Hammer with a firm fingertip. Pull off with a small flick.'
    }
  },
  {
    id: 'grade4-palm-mute-chug',
    number: 45,
    grade: 4,
    title: 'Palm mute and chug in time',
    subtitle: 'A tight rock rhythm',
    kicker: 'Grade 4',
    minutes: 8,
    intro: 'Palm muting stops the strings from ringing too long. It makes a tight chugging sound for rock and metal.',
    steps: [
      {
        title: 'Find the palm spot',
        text: 'Rest the edge of your picking palm on the strings near the bridge. Use a light touch. Pick a string. The sound should be short and tight, not dead.',
        smallHands: 'Rest your palm lightly. Do not press the strings down.',
        ifHard: 'Move your palm a little closer to the bridge. It will mute less.'
      },
      {
        title: 'Chug E5',
        text: 'Hold E5. Rest your palm near the bridge. Pick 8 even chugs. Count 1 and 2 and 3 and 4 and. For the Mic check, hold E5.',
        diagrams: ['E5'],
        listen: { kind: 'chord', chord: 'E5' },
        smallHands: 'Keep your fretting fingers light. Let the palm do the mute.',
        ifHard: 'Play 4 chugs. Rest, then play 4 more.'
      },
      {
        title: 'Add accents',
        text: 'Play 8 chugs again. Make chugs 1 and 3 a little louder. That is an accent. Keep the other chugs soft. Count out loud.',
        pattern: { label: 'Accent chugs', items: ['LOUD', 'soft', 'LOUD', 'soft', 'soft', 'soft', 'soft', 'soft'] },
        smallHands: 'Use your wrist. Do not hit harder with your whole arm.',
        ifHard: 'Accent only chug 1. Add chug 3 later.'
      },
      {
        title: 'Move to G5',
        text: 'Play 4 chugs on E5, then 4 chugs on G5. Keep the palm mute going when you change. For the Mic check, play E5 then G5.',
        diagrams: ['E5', 'G5'],
        listen: { kind: 'change', chords: ['E5', 'G5'] },
        smallHands: 'Move your whole hand. Keep your palm near the bridge.',
        ifHard: 'Play E5 only. Add G5 when the chugs stay tight.'
      },
      {
        title: 'Rock groove',
        text: 'Play this groove slowly: E5, E5, G5, E5, E5, A5, G5, E5. Keep every chug short and even.',
        pattern: { label: 'Chug groove', items: ['E5', 'E5', 'G5', 'E5', 'E5', 'A5', 'G5', 'E5'] },
        smallHands: 'Relax your shoulder. A light palm mute sounds best.',
        ifHard: 'Play the first 4 chugs 4 times.'
      }
    ],
    drill: {
      title: 'Chug groove',
      goal: 'Play 16 tight palm-muted chugs on E5 and G5 in 60 seconds.',
      seconds: 60,
      target: 16,
      unit: 'clean chugs',
      tapLabel: '+1 CHUG',
      tip: 'Light palm near the bridge. Keep the chugs short and even.'
    }
  },
  {
    id: 'grade4-arpeggios',
    number: 46,
    grade: 4,
    title: 'Arpeggios: pick chords one string at a time',
    subtitle: 'Break a chord into single notes',
    kicker: 'Grade 4',
    minutes: 8,
    intro: 'An arpeggio plays the notes of a chord one at a time. It sounds clean and pretty, and it helps your picking hand.',
    steps: [
      {
        title: 'What is an arpeggio?',
        text: 'Hold a chord. Instead of strumming all the strings, pick them one by one. That is an arpeggio. Let each note ring into the next.',
        pattern: { label: 'Arpeggio idea', items: ['Hold chord', 'Pick string 1', 'Pick string 2', 'Pick string 3'] },
        smallHands: 'Keep your fretting hand still. Let your picking hand move.',
        ifHard: 'Pick just 3 strings today. Add more later.'
      },
      {
        title: 'Em arpeggio',
        text: 'Hold Em. Pick the thick E string, A string, D string, G string, B string, then thin e string. Pick slowly. For the Mic check, hold Em.',
        diagrams: ['Em'],
        listen: { kind: 'chord', chord: 'Em' },
        pattern: { label: 'Em arpeggio', items: ['E 0', 'A 2', 'D 2', 'G 0', 'B 0', 'e 0'] },
        smallHands: 'Use fingers 2 and 3 for Em. Keep your thumb behind the neck.',
        ifHard: 'Pick only the 4 thickest strings.'
      },
      {
        title: 'C arpeggio',
        text: 'Hold C. Pick the A string, D string, G string, B string, then thin e string. Skip the thick E string. For the Mic check, hold C.',
        diagrams: ['C'],
        listen: { kind: 'chord', chord: 'C' },
        pattern: { label: 'C arpeggio', items: ['A 3', 'D 2', 'G 0', 'B 1', 'e 0'] },
        smallHands: 'Use Easy C if the full shape feels like a stretch.',
        ifHard: 'Pick only the A, D and G strings.'
      },
      {
        title: 'G arpeggio',
        text: 'Hold G. Pick the thick E string, A string, D string, G string, B string, then thin e string. For the Mic check, hold G.',
        diagrams: ['G'],
        listen: { kind: 'chord', chord: 'G' },
        pattern: { label: 'G arpeggio', items: ['E 3', 'A 2', 'D 0', 'G 0', 'B 0', 'e 3'] },
        smallHands: 'Use Easy G if you need it. Keep your wrist loose.',
        ifHard: 'Pick only the 4 thickest strings.'
      },
      {
        title: 'Em to C',
        text: 'Play the Em arpeggio, then the C arpeggio. Keep the beat slow. For the Mic check, play Em then C.',
        diagrams: ['Em', 'C'],
        listen: { kind: 'change', chords: ['Em', 'C'] },
        smallHands: 'Move your whole hand between chords. Do not stretch.',
        ifHard: 'Play Em only today. Add C tomorrow.'
      }
    ],
    drill: {
      title: 'Arpeggio flow',
      goal: 'Play Em, C and G arpeggios slowly 4 times in 2 minutes.',
      seconds: 120,
      target: 4,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Pick one string at a time. Let each note ring.'
    }
  },
  {
    id: 'grade4-strum-feel',
    number: 47,
    grade: 4,
    title: 'Strum with accents and swing',
    subtitle: 'Make the rhythm move',
    kicker: 'Grade 4',
    minutes: 8,
    intro: 'An accent is a strum you play a little louder. Swing makes the beat feel bouncy. Both make a simple pattern sound like a real song.',
    steps: [
      {
        title: 'Count the beat',
        text: 'Count 1 and 2 and 3 and 4 and. Strum down on the numbers. Strum up on the ands. Keep your wrist loose.',
        pattern: { label: 'Count', items: ['1 down', 'and up', '2 down', 'and up', '3 down', 'and up', '4 down', 'and up'] },
        smallHands: 'Use a light grip on the pick. Let your wrist move.',
        ifHard: 'Strum down only on the numbers today.'
      },
      {
        title: 'Accent the beat',
        text: 'Hold Em. Strum down-up 8 times. Make beats 1 and 3 a little louder. The other strums stay soft. For the Mic check, hold Em.',
        diagrams: ['Em'],
        listen: { kind: 'chord', chord: 'Em' },
        pattern: { label: 'Accent pattern', items: ['LOUD down', 'soft up', 'soft down', 'soft up', 'LOUD down', 'soft up', 'soft down', 'soft up'] },
        smallHands: 'Accent with your wrist, not your whole arm.',
        ifHard: 'Accent beat 1 only. Add beat 3 later.'
      },
      {
        title: 'Swing feel',
        text: 'Count 1, 2, 3, 4. Make the up-strum a little late, like a bounce. Say down, up, down, up. Keep it relaxed. Do not rush.',
        pattern: { label: 'Swing', items: ['1 down', 'up late', '2 down', 'up late', '3 down', 'up late', '4 down', 'up late'] },
        smallHands: 'Keep your wrist loose. A small bounce is enough.',
        ifHard: 'Clap the swing first. Then strum it slowly.'
      },
      {
        title: 'G to D with accents',
        text: 'Strum G 4 times, then D 4 times. Accent beat 1 of each chord. For the Mic check, play G then D.',
        diagrams: ['G', 'D'],
        listen: { kind: 'change', chords: ['G', 'D'] },
        smallHands: 'Use Easy G if you need it. Keep your thumb behind the neck.',
        ifHard: 'Play G only. Add D when the strum feels steady.'
      },
      {
        title: 'Play a groove',
        text: 'Play G, G, D, D, Em, Em, C, C. Use the accent pattern. Keep the swing relaxed. Stop if your wrist feels tired.',
        pattern: { label: 'Groove', items: ['G', 'G', 'D', 'D', 'Em', 'Em', 'C', 'C'] },
        smallHands: 'Shake out your wrist between rounds.',
        ifHard: 'Play G and D only today.'
      }
    ],
    drill: {
      title: 'Accent groove',
      goal: 'Play the accent strum pattern on G, D, Em and C for 4 rounds in 2 minutes.',
      seconds: 120,
      target: 4,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Accent beats 1 and 3. Keep your wrist loose.'
    }
  },
  {
    id: 'grade4-ear-training',
    number: 48,
    grade: 4,
    title: 'Find notes and chords by ear',
    subtitle: 'Listen first, then play',
    kicker: 'Grade 4',
    minutes: 8,
    intro: 'Ear training means finding a note or chord by listening. Start with two easy chords. Guess, play, and check with the mic.',
    steps: [
      {
        title: 'Hear two chords',
        text: 'Play G, then D. Listen to how each one sounds. G sounds big and open. D sounds a little brighter. Play them again and listen.',
        diagrams: ['G', 'D'],
        pattern: { label: 'Listen', items: ['G', 'D', 'G', 'D'] },
        smallHands: 'Use Easy G if you need it. Keep your hand relaxed.',
        ifHard: 'Play G only. Listen to its sound.'
      },
      {
        title: 'Find G by ear',
        text: 'Ask someone to play G or D. Guess which one it is. Then play G and check with the mic. For the Mic check, hold G.',
        diagrams: ['G'],
        listen: { kind: 'chord', chord: 'G' },
        smallHands: 'Use Easy G if it feels easier.',
        ifHard: 'Ask them to play G only. Then play it back.'
      },
      {
        title: 'Find D by ear',
        text: 'Ask someone to play G or D again. Guess. Then play D and check with the mic. For the Mic check, hold D.',
        diagrams: ['D'],
        listen: { kind: 'chord', chord: 'D' },
        smallHands: 'Strum only the 4 thinnest strings for D.',
        ifHard: 'Ask them to play D only. Then play it back.'
      },
      {
        title: 'Find Em by ear',
        text: 'Ask someone to play Em or G. Guess. Then play Em and check with the mic. For the Mic check, hold Em.',
        diagrams: ['Em'],
        listen: { kind: 'chord', chord: 'Em' },
        smallHands: 'Use fingers 2 and 3 for Em. Keep your thumb behind the neck.',
        ifHard: 'Play Em only. Listen to its sad sound.'
      },
      {
        title: 'Sing it back',
        text: 'Hum the lowest note of G. Then play G. Hum the lowest note of D. Then play D. Singing helps your ears hear the chord.',
        link: { label: 'Open Sing', href: '#/sing' },
        smallHands: 'Relax your shoulders. Hum softly.',
        ifHard: 'Just hum one chord today.'
      }
    ],
    drill: {
      title: 'Ear check',
      goal: 'Find and play G, D and Em by ear. Do 3 rounds in 2 minutes.',
      seconds: 120,
      target: 3,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Listen first. Guess, then play and check.'
    }
  },
  {
    id: 'grade4-metronome',
    number: 49,
    grade: 4,
    title: 'Play in time with the metronome',
    subtitle: 'Steady speed, no rushing',
    kicker: 'Grade 4',
    minutes: 8,
    intro: 'A metronome clicks a steady beat. Playing in time means your notes land with the click. Start slow and keep it even.',
    steps: [
      {
        title: 'Set the click',
        text: 'Open the metronome. Set it to 70 BPM. BPM means beats per minute. Listen to the click for 8 beats before you play.',
        link: { label: 'Open the metronome', href: '#/tools/metronome' },
        smallHands: 'Tap your foot with the click. Keep your shoulders loose.',
        ifHard: 'Set it to 60 BPM. Slower is easier.'
      },
      {
        title: 'One chord per click',
        text: 'Hold Em. Strum once on each click for 8 clicks. Keep the strums even. For the Mic check, hold Em.',
        diagrams: ['Em'],
        listen: { kind: 'chord', chord: 'Em' },
        pattern: { label: 'One per click', items: ['Click 1 Em', 'Click 2 Em', 'Click 3 Em', 'Click 4 Em'] },
        smallHands: 'Use a light grip on the pick.',
        ifHard: 'Strum on every second click. Count the clicks between.'
      },
      {
        title: 'Change on the click',
        text: 'Play Em for 4 clicks. Then play G for 4 clicks. Change on the click. For the Mic check, play Em then G.',
        diagrams: ['Em', 'G'],
        listen: { kind: 'change', chords: ['Em', 'G'] },
        smallHands: 'Move your whole hand between chords.',
        ifHard: 'Play Em only. Add G when the beat feels steady.'
      },
      {
        title: 'Speed up slowly',
        text: 'Play Em and G at 70 BPM. Then try 80 BPM. Then try 90 BPM. Only speed up if the notes stay clean.',
        pattern: { label: 'Speeds', items: ['70 BPM', '80 BPM', '90 BPM'] },
        smallHands: 'Keep your wrist loose at faster speeds.',
        ifHard: 'Stay at 70 BPM today. Speed up next time.'
      },
      {
        title: 'Play a bar',
        text: 'Count 1 2 3 4 with the click. Strum down-up on each beat. Keep the strums even. Do it for 8 beats.',
        pattern: { label: 'One bar', items: ['1 down-up', '2 down-up', '3 down-up', '4 down-up'] },
        smallHands: 'Use a small wrist movement. Do not swing your arm.',
        ifHard: 'Strum down only on each beat.'
      }
    ],
    drill: {
      title: 'Steady click',
      goal: 'Play Em and G with the metronome at 70 BPM for 2 minutes without rushing.',
      seconds: 120,
      target: 1,
      unit: 'steady run',
      tapLabel: '+1 STEADY RUN',
      tip: 'Start slow. If you rush, stop and start again at 60 BPM.'
    }
  },
  {
    id: 'grade4-tone-rig',
    number: 50,
    grade: 4,
    title: 'Build a rock tone',
    subtitle: 'Amp, EQ and Tonebridge style effects',
    kicker: 'Grade 4',
    minutes: 9,
    intro: 'Your guitar, amp and effects shape your sound. Learn to set a clean rock tone without making your ears hurt.',
    steps: [
      {
        title: 'Start clean',
        text: 'Set the guitar volume to about 7. Set the guitar tone to the middle. Keep the amp volume low and the gain low. Gain adds crunch. Play E5. The sound should be clean.',
        diagrams: ['E5'],
        listen: { kind: 'chord', chord: 'E5' },
        smallHands: 'Turn the knobs in small steps. Listen after each turn.',
        ifHard: 'Ask an adult to help you set the amp volume safely.'
      },
      {
        title: 'Add crunch',
        text: 'Turn the gain or overdrive knob up a little. Play E5 again. The sound is now crunchy. Do not turn it up too high. Keep the volume low to protect your ears.',
        diagrams: ['E5'],
        listen: { kind: 'chord', chord: 'E5' },
        smallHands: 'Keep your fretting hand relaxed when the sound gets crunchier.',
        ifHard: 'Use just a little crunch. Too much can sound fuzzy.'
      },
      {
        title: 'Shape the EQ',
        text: 'EQ means tone control. It changes low, middle and high sounds. Turn one knob at a time. Find a warm sound for chords and a bright sound for solos.',
        pattern: { label: 'EQ test', items: ['Low', 'Middle', 'High'] },
        smallHands: 'Turn one knob at a time. Small turns are enough.',
        ifHard: 'Pick one sound today. Try the others tomorrow.'
      },
      {
        title: 'Tonebridge style effects',
        text: 'Tonebridge is a phone app that adds guitar effects. If you use it, pick one simple rock preset. Keep the volume low. Do not stack many effects at once. Ask an adult for help if needed.',
        link: { label: 'Open my gear', href: '#/me/gear' },
        smallHands: 'Keep the phone volume low. Protect your ears.',
        ifHard: 'Use the amp only today. Try effects later.'
      },
      {
        title: 'Save your sound',
        text: 'Write down the settings you like. Play E5, A5 and G5 with your new tone. Listen for a clear rock sound. Keep the volume easy on your ears.',
        diagrams: ['E5', 'A5', 'G5'],
        pattern: { label: 'Tone check', items: ['E5', 'A5', 'G5'] },
        smallHands: 'Relax your shoulders. Good tone comes from clean playing.',
        ifHard: 'Play E5 only. Listen to the tone.'
      }
    ],
    drill: {
      title: 'Rock tone check',
      goal: 'Set a clean rock tone and play E5, A5 and G5 for 10 seconds each. Do 2 rounds in 2 minutes.',
      seconds: 120,
      target: 2,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Keep the amp volume low. Turn one knob at a time.'
    }
  },
  {
    id: 'grade4-graduation',
    number: 51,
    grade: 4,
    title: 'Graduation: play a full song',
    subtitle: 'Put it all together',
    kicker: 'Grade 4',
    minutes: 12,
    intro: 'This is your Grade 4 graduation. Play a full song from start to finish. Use chords, power chords and a steady beat.',
    steps: [
      {
        title: 'Warm up',
        text: 'Play Em, G, C and D slowly. Make each chord clean. Then play Em to G for the Mic check.',
        diagrams: ['Em', 'G'],
        listen: { kind: 'change', chords: ['Em', 'G'] },
        smallHands: 'Use Easy C and Easy G if you need them.',
        ifHard: 'Warm up with Em and G only.'
      },
      {
        title: 'Barre check',
        text: 'Play Full F, then G, then A. Use the barre shapes if they feel good. Use Easy F if your hand is tired. For the Mic check, hold F.',
        diagrams: ['F'],
        listen: { kind: 'chord', chord: 'F' },
        smallHands: 'Use the side of finger 1. Rest if your hand feels sore.',
        ifHard: 'Use Easy F. Play the full barre for a few seconds only.'
      },
      {
        title: 'Power chord check',
        text: 'Play E5, G5, A5 and B5. Keep only the low strings ringing. For the Mic check, play E5 then G5.',
        diagrams: ['E5', 'G5'],
        listen: { kind: 'change', chords: ['E5', 'G5'] },
        smallHands: 'Move your whole hand. Keep your wrist loose.',
        ifHard: 'Play E5 and G5 only.'
      },
      {
        title: 'Pick a song',
        text: 'Open Songs and pick one ready song you like. Use the chord changes in order to follow along. You can also use the lane at 0.5x.',
        link: { label: 'Open Songs', href: '#/songs' },
        smallHands: 'Pick a song with easy chords if your hand feels tired.',
        ifHard: 'Pick a short song or play only the first half.'
      },
      {
        title: 'Play it end to end',
        text: 'Play the song from the first chord to the last. If you miss a chord, keep going and join on the next bar. Do not stop for one small mistake.',
        pattern: { label: 'Full song', items: ['Start', 'Keep going', 'Finish'] },
        smallHands: 'Drop your shoulders. Keep your thumb loose.',
        ifHard: 'Play the song in two halves. Rest between them.'
      },
      {
        title: 'Graduation',
        text: 'Play your song for a family member or a friend. Take a bow at the end. You finished Grade 4. Keep playing the songs you love.',
        smallHands: 'Relax and have fun. You worked hard for this.',
        ifHard: 'Play for one person. That is a real gig.'
      }
    ],
    drill: {
      title: 'Graduation run',
      goal: 'Play a full song from start to finish without stopping. Do 2 full runs in 8 minutes.',
      seconds: 480,
      target: 2,
      unit: 'full runs',
      tapLabel: '+1 FULL RUN',
      tip: 'Keep going if you miss a chord. Join back on the next bar.'
    }
  },
  ...GRADE5_LESSONS,
  ...GRADE6_LESSONS,
  ...GRADE7_LESSONS
];

export function getLesson(id) {
  return LESSONS.find((lesson) => lesson.id === id) || null;
}

// ---------------------------------------------------------------------------
// SONGS
// ---------------------------------------------------------------------------

const library = createSongLibrary({ CHORDS, STANDARD_TUNING, makeTab });
const catalogEnv = { CHORDS, STANDARD_TUNING, makeTab, existingSongs: library.SONGS };
const catalogSongs = buildCatalogSongs(catalogEnv);

export const SONGS = [...library.SONGS, ...catalogSongs].map((song) => augmentSong(song, catalogEnv));
export function getSong(id) {
  return SONGS.find((song) => song.id === id) || null;
}
export const RIFF_NOTE = library.RIFF_NOTE;
