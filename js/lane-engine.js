// Charts for the scrolling lane. Every chart is built from the lesson drills
// and the original practice excerpts already in the song library.

import { getLesson } from './data.js';
import { getSong, SONGS } from './song-data.js';
import { hasLaneForLesson } from './lane-lessons.js';
import { noteAt, chordToneNames } from './listen-engine.js';

export const LANE_SPEEDS = [0.5, 0.75, 1];
export const DEFAULT_LANE_SPEED = 0.75;
export const COUNT_IN_BEATS = 4;
export const HIT_EARLY_MS = 260;
export const HIT_LATE_MS = 300;

function noteEvent(beat, string, fret) {
  const note = noteAt(string, fret);
  if (!note) throw new Error(`Bad lane note: string ${string}, fret ${fret}`);
  return {
    type: 'note',
    beat,
    string: note.string,
    fret: note.fret,
    midi: note.midi,
    note: note.name,
    label: note.label,
    essential: [note.name]
  };
}

function chordEvent(beat, chord, fretText = '') {
  return {
    type: 'chord',
    beat,
    chord,
    label: chord,
    essential: chordToneNames(chord),
    ...(fretText ? { fretText } : {})
  };
}

function noteSequence(beats, string, fret) {
  return beats.map((beat) => noteEvent(beat, string, fret));
}

function chordSequence(chords, step = 2) {
  return chords.map((chord, index) => chordEvent(index * step, chord));
}

function chordPattern(pattern) {
  return pattern.map(([beat, chord]) => chordEvent(beat, chord));
}

function notePattern(pattern) {
  return pattern.map(([beat, string, fret]) => noteEvent(beat, string, fret));
}

const OPEN_ROAD_SHORT = [
  'C', 'G',
  'C', 'G', 'Am', 'F',
  'F', 'C', 'G', 'C',
  'C', 'G', 'C'
];

const OPEN_ROAD_FULL = [
  'C', 'G',
  'C', 'G', 'Am', 'F', 'C', 'G', 'F', 'G',
  'F', 'C', 'G', 'G', 'F', 'C', 'G', 'C',
  'Am', 'F', 'C', 'G',
  'C', 'G', 'C'
];

// ---------------------------------------------------------------------------
// Lesson drill charts
// ---------------------------------------------------------------------------

const DRILL_DEFS = {
  'clean-notes': {
    title: 'Clean notes',
    subtitle: 'Lesson 5 drill · string 2, fret 1',
    description: 'Play clean C notes on string 2, fret 1. One note on each block.',
    bpm: 72,
    build: () => noteSequence([0, 1, 2, 3, 4, 5, 6, 7], 2, 1)
  },
  'first-chords': {
    title: 'First four chords',
    subtitle: 'Lesson 6 drill · Em → A → D → E',
    description: 'Change between Em, A, D and E. Hold each chord as its block reaches the line.',
    bpm: 72,
    build: () => chordSequence(['Em', 'A', 'D', 'E', 'Em', 'A', 'D', 'E'], 2)
  },
  'more-chords': {
    title: 'Three more open chords',
    subtitle: 'Lesson 7 drill · C → Am → G',
    description: 'Change between C, Am and G. Hold each chord as its block reaches the line.',
    bpm: 72,
    build: () => chordSequence(['C', 'Am', 'G', 'C', 'Am', 'G'], 2)
  },
  downstrokes: {
    title: 'Steady downstrokes',
    subtitle: 'Lesson 9 drill · hold Em',
    description: 'Hold Em and strum on each block. Keep the beat steady.',
    bpm: 60,
    build: () => chordSequence(Array.from({ length: 8 }, () => 'Em'), 1)
  },
  'change-on-beat': {
    title: 'Em to G changes',
    subtitle: 'Lesson 10 drill · change on the beat',
    description: 'Play Em, then change to G on the block. Keep the changes smooth.',
    bpm: 66,
    build: () => chordSequence(['Em', 'G', 'Em', 'G'], 2)
  },
  'power-chords': {
    title: 'Power chord slide',
    subtitle: 'Lesson 11 drill · E5 → F5 → F#5 → G5 → E5',
    description: 'Keep the power-chord shape and slide to each block.',
    bpm: 72,
    build: () => chordSequence(['E5', 'F5', 'F#5', 'G5', 'E5'], 2)
  },
  'faster-changes': {
    title: 'Faster changes',
    subtitle: 'Lesson 23 drill · Em → A → D → E',
    description: 'Change chord on each block. Keep your hand moving and your thumb behind the neck.',
    bpm: 80,
    build: () => chordSequence(['Em', 'A', 'D', 'E', 'Em', 'A', 'D', 'E'], 2)
  },
  'down-up-strums': {
    title: 'Down and up strums',
    subtitle: 'Lesson 24 drill · hold Em and G',
    description: 'Strum each chord for one bar with down and up strokes. Keep your wrist loose.',
    bpm: 72,
    build: () => chordSequence(['Em', 'G', 'Em', 'G'], 4)
  },
  'palm-mute-grooves': {
    title: 'Palm-mute groove',
    subtitle: 'Lesson 25 drill · chug E5',
    description: 'Chug E5 on each block. Keep each chug short and steady.',
    bpm: 80,
    build: () => chordSequence(Array.from({ length: 8 }, () => 'E5'), 1)
  },
  'move-power-chords': {
    title: 'Move the power chord',
    subtitle: 'Lesson 26 drill · E5 → G5 → A5 → G5',
    description: 'Play each power chord on its block. Keep only the low strings ringing.',
    bpm: 80,
    build: () => chordSequence(['E5', 'G5', 'A5', 'G5', 'E5', 'G5', 'A5', 'G5'], 2)
  },
  'count-rhythm': {
    title: 'Count four bars',
    subtitle: 'Lesson 27 drill · Em, one bar each',
    description: 'Strum the pattern down, down-up, down, down-up on each bar. Count 1 and 2 and 3 and 4 and.',
    bpm: 72,
    build: () => chordPattern([[0, 'Em'], [4, 'Em'], [8, 'Em'], [12, 'Em']])
  },
  'first-rock-riffs': {
    title: 'First rock riff',
    subtitle: 'Original practice · E5 E5 G5 E5 E5 A5 G5 E5',
    description: 'Play each chord on its block. Palm mute the E5 chugs and let G5 and A5 ring.',
    bpm: 80,
    build: () => chordSequence(['E5', 'E5', 'G5', 'E5', 'E5', 'A5', 'G5', 'E5'], 1)
  },
  'first-full-song': {
    title: 'Open Road',
    subtitle: 'Lesson 29 drill · the short version',
    description: 'Play the whole song with Easy chords. Strum each chord for one bar.',
    bpm: 76,
    build: () => chordSequence(OPEN_ROAD_SHORT, 4)
  },
  'grade2-set': {
    title: 'Grade 2 set',
    subtitle: 'Lesson 31 drill · song, strum, riff',
    description: 'Play Open Road chords, then your rock riff. Keep going between pieces.',
    bpm: 76,
    build: () => chordSequence(['C', 'G', 'Am', 'F', 'E5', 'E5', 'G5', 'E5', 'E5', 'A5', 'G5', 'E5'], 2)
  },
  'barre-chords': {
    title: 'Barre chord slide',
    subtitle: 'Lesson 32 drill · F → G → A → G → F',
    description: 'Hold Full F, G and A or use the Easy shape shown. Strum each block.',
    bpm: 64,
    build: () => chordSequence(['F', 'G', 'A', 'G', 'F'], 2)
  },
  'pentatonic-solo': {
    title: 'First solo phrase',
    subtitle: 'Lesson 33 drill · B 3, B 0, G 2, B 3, e 3, e 0',
    description: 'Play each note on its block. 0 means open string. Repeat the phrase twice.',
    bpm: 76,
    build: () => notePattern([
      [0, 2, 3], [1, 2, 0], [2, 3, 2], [3, 2, 3], [4, 1, 3], [5, 1, 0],
      [6, 2, 3], [7, 2, 0], [8, 3, 2], [9, 2, 3], [10, 1, 3], [11, 1, 0]
    ])
  },
  'hammer-pull-offs': {
    title: 'Hammer-on and pull-off',
    subtitle: 'Lesson 34 drill · D string 2 ↔ 3',
    description: 'Hammer up from fret 2 to 3. Pull off back to 2. Play each note on its block.',
    bpm: 72,
    build: () => notePattern([
      [0, 4, 2], [1, 4, 3], [2, 4, 3], [3, 4, 2],
      [4, 4, 2], [5, 4, 3], [6, 4, 3], [7, 4, 2]
    ])
  },
  'slides-bends': {
    title: 'Slides on the A string',
    subtitle: 'Lesson 35 drill · slide 2 → 3 → 4 → 3 → 2',
    description: 'Slide between the notes on the blocks. Keep your finger on the string.',
    bpm: 72,
    build: () => notePattern([
      [0, 5, 2], [1, 5, 3], [2, 5, 4], [3, 5, 3], [4, 5, 2],
      [5, 5, 2], [6, 5, 3], [7, 5, 4], [8, 5, 3], [9, 5, 2]
    ])
  },
  'mute-strings': {
    title: 'Mute and chug',
    subtitle: 'Lesson 36 drill · E5 and D5',
    description: 'Play each chord on its block. Keep the thin strings quiet with your palm.',
    bpm: 80,
    build: () => chordSequence(['E5', 'E5', 'D5', 'E5', 'E5', 'E5', 'D5', 'E5'], 1)
  },
  'full-song-open-road': {
    title: 'Open Road',
    subtitle: 'Lesson 38 drill · full song',
    description: 'Play the full song from intro to outro. Keep going if you miss a chord.',
    bpm: 76,
    build: () => chordSequence(OPEN_ROAD_FULL, 4)
  },
  'first-gig': {
    title: 'First gig set',
    subtitle: 'Lesson 39 drill · warm-up, song, riff, barre',
    description: 'Play your set from start to finish. Keep your hand moving between pieces.',
    bpm: 76,
    build: () => chordSequence(['Em', 'A', 'D', 'E', 'C', 'G', 'Am', 'F', 'E5', 'G5', 'A5', 'G5', 'F', 'G', 'A', 'G', 'F'], 2)
  },
  'grade4-barre-strength': {
    title: 'Barre strength',
    subtitle: 'Lesson 40 drill · F → Bm → F → Bm',
    description: 'Hold each barre chord on its block. Use the Easy shape if you need it.',
    bpm: 64,
    build: () => chordSequence(['F', 'Bm', 'F', 'Bm'], 2)
  },
  'grade4-power-shapes': {
    title: 'Power chord run',
    subtitle: 'Lesson 41 drill · E5 → G5 → A5 → C5 → A5 → G5 → E5',
    description: 'Play each power chord on its block. Keep only the low strings ringing.',
    bpm: 80,
    build: () => chordSequence(['E5', 'G5', 'A5', 'C5', 'A5', 'G5', 'E5'], 2)
  },
  'grade4-pentatonic-neck': {
    title: 'Pentatonic lick',
    subtitle: 'Lesson 42 drill · 5th-fret box',
    description: 'Play each note on its block. Use fingers 1 and 3.',
    bpm: 76,
    build: () => notePattern([
      [0, 6, 5], [1, 6, 8], [2, 5, 5], [3, 5, 7], [4, 4, 5], [5, 4, 7],
      [6, 3, 5], [7, 3, 7], [8, 2, 5], [9, 2, 8], [10, 2, 5], [11, 3, 7],
      [12, 3, 5], [13, 4, 7], [14, 4, 5], [15, 5, 7], [16, 5, 5]
    ])
  },
  'grade4-bends-vibrato': {
    title: 'Bend and hold',
    subtitle: 'Lesson 43 drill · G string 2 and 4',
    description: 'Play each note on its block. Bend up to the higher note, then hold the lower note with vibrato.',
    bpm: 72,
    build: () => notePattern([
      [0, 3, 2], [1, 3, 4], [2, 3, 2], [3, 3, 4],
      [4, 3, 2], [5, 3, 4], [6, 3, 2], [7, 3, 4]
    ])
  },
  'grade4-hammer-riff': {
    title: 'Hammer riff',
    subtitle: 'Lesson 44 drill · D 2-3 and G 2-4',
    description: 'Play each note on its block. Hammer up and pull off back down.',
    bpm: 80,
    build: () => notePattern([
      [0, 4, 2], [1, 4, 3], [2, 4, 2], [3, 3, 2], [4, 3, 4], [5, 3, 2],
      [6, 4, 2], [7, 4, 3], [8, 4, 2], [9, 3, 2], [10, 3, 4], [11, 3, 2]
    ])
  },
  'grade4-palm-mute-chug': {
    title: 'Chug groove',
    subtitle: 'Lesson 45 drill · E5 and G5',
    description: 'Play each chord on its block. Keep the chugs short and tight with your palm.',
    bpm: 84,
    build: () => chordSequence(['E5', 'E5', 'G5', 'E5', 'E5', 'A5', 'G5', 'E5'], 1)
  },
  'grade4-arpeggios': {
    title: 'Em arpeggio',
    subtitle: 'Lesson 46 drill · pick strings 6 to 1',
    description: 'Play each note on its block. Pick one string at a time and let it ring.',
    bpm: 72,
    build: () => notePattern([
      [0, 6, 0], [1, 5, 2], [2, 4, 2], [3, 3, 0], [4, 2, 0], [5, 1, 0],
      [6, 6, 0], [7, 5, 2], [8, 4, 2], [9, 3, 0], [10, 2, 0], [11, 1, 0]
    ])
  },
  'grade4-strum-feel': {
    title: 'Accent groove',
    subtitle: 'Lesson 47 drill · G → D → Em → C',
    description: 'Strum each chord on its block. Accent beats 1 and 3 and keep the swing relaxed.',
    bpm: 84,
    build: () => chordPattern([[0, 'G'], [2, 'G'], [4, 'D'], [6, 'D'], [8, 'Em'], [10, 'Em'], [12, 'C'], [14, 'C']])
  },
  'grade4-ear-training': {
    title: 'Ear check',
    subtitle: 'Lesson 48 drill · G → D → Em → C',
    description: 'Play each chord on its block. Listen to the chord change and keep it steady.',
    bpm: 76,
    build: () => chordSequence(['G', 'D', 'Em', 'C', 'G', 'D', 'Em', 'C'], 2)
  },
  'grade4-metronome': {
    title: 'Steady click',
    subtitle: 'Lesson 49 drill · Em and G at 70 BPM',
    description: 'Play each chord on its block. Keep your strum even with the beat.',
    bpm: 70,
    build: () => chordSequence(['Em', 'Em', 'G', 'G', 'Em', 'Em', 'G', 'G'], 2)
  },
  'grade4-tone-rig': {
    title: 'Tone check',
    subtitle: 'Lesson 50 drill · E5 → A5 → G5 → D5',
    description: 'Play each power chord on its block. Listen for a clear rock tone.',
    bpm: 80,
    build: () => chordSequence(['E5', 'A5', 'G5', 'D5', 'E5', 'A5', 'G5', 'D5'], 2)
  },
  'grade4-graduation': {
    title: 'Graduation run',
    subtitle: 'Lesson 51 drill · chords, power chords and barre',
    description: 'Play the full graduation run. Keep going between each part.',
    bpm: 80,
    build: () => chordSequence(['C', 'G', 'Am', 'F', 'E5', 'G5', 'A5', 'B5', 'F', 'G', 'A', 'G', 'F'], 2)
  },
  'grade5-barre-slide': {
    title: 'Barre slide',
    subtitle: 'Lesson 52 drill · F → G → A → G → F',
    description: 'Slide the same barre shape up and down the neck. Strum each chord on its block.',
    bpm: 64,
    build: () => chordSequence(['F', 'G', 'A', 'G', 'F'], 2)
  },
  'grade5-power-strings': {
    title: 'Across the strings',
    subtitle: 'Lesson 53 drill · low E, A and D strings',
    description: 'Play each power chord on its block. Keep only the 3 chord strings ringing.',
    bpm: 80,
    build: () => chordSequence(['E5', 'G5', 'A5', 'C5', 'D5', 'C5', 'A5', 'E5'], 2)
  },
  'grade5-palm-mute-control': {
    title: 'Mute and ring',
    subtitle: 'Lesson 54 drill · chug E5, ring G5 and A5',
    description: 'Palm mute the E5 chugs and let G5 and A5 ring. Keep the beat steady.',
    bpm: 80,
    build: () => chordSequence(['E5', 'E5', 'G5', 'G5', 'E5', 'E5', 'A5', 'A5'], 2)
  },
  'grade5-string-mute': {
    title: 'Clean strings',
    subtitle: 'Lesson 55 drill · E5 → G5 → A5 → G5 → E5',
    description: 'Play each power chord cleanly. Keep the extra strings quiet with a light touch.',
    bpm: 80,
    build: () => chordSequence(['E5', 'G5', 'A5', 'G5', 'E5', 'A5', 'G5', 'E5'], 2)
  },
  'grade5-hammer-pull': {
    title: 'Connected riff',
    subtitle: 'Lesson 56 drill · A string 5-7 and D string 5-7',
    description: 'Hammer up from fret 5 to 7. Pull off back to 5. Play each note on its block.',
    bpm: 76,
    build: () => notePattern([
      [0, 5, 5], [1, 5, 7], [2, 5, 5], [3, 4, 5], [4, 4, 7], [5, 4, 5],
      [6, 5, 5], [7, 5, 7], [8, 5, 5], [9, 4, 5], [10, 4, 7], [11, 4, 5]
    ])
  },
  'grade5-slides-bends': {
    title: 'Slide on the G string',
    subtitle: 'Lesson 57 drill · G string 2 ↔ 4',
    description: 'Slide between the notes on the blocks. Keep your finger on the string and use a small bend.',
    bpm: 72,
    build: () => notePattern([
      [0, 3, 2], [1, 3, 4], [2, 3, 2], [3, 3, 4],
      [4, 3, 2], [5, 3, 4], [6, 3, 2], [7, 3, 4]
    ])
  },
  'grade5-pentatonic-lead': {
    title: 'Pentatonic lead pattern',
    subtitle: 'Lesson 58 drill · A minor pentatonic climb',
    description: 'Play each note on its block. Use fingers 1 and 3, and finger 4 on fret 8.',
    bpm: 72,
    build: () => notePattern([
      [0, 5, 5], [1, 5, 7], [2, 4, 5], [3, 4, 7], [4, 3, 5], [5, 3, 7],
      [6, 2, 5], [7, 2, 8], [8, 1, 5], [9, 1, 8], [10, 1, 5], [11, 2, 8],
      [12, 2, 5], [13, 3, 7], [14, 3, 5], [15, 4, 7], [16, 4, 5], [17, 5, 7], [18, 5, 5]
    ])
  },
  'grade5-rock-riff': {
    title: 'Rock riff',
    subtitle: 'Lesson 59 drill · E5 E5 G5 E5 A5 A5 G5 E5',
    description: 'Play each power chord on its block. Keep the rests silent and the beat even.',
    bpm: 84,
    build: () => chordSequence(['E5', 'E5', 'G5', 'E5', 'A5', 'A5', 'G5', 'E5'], 2)
  },
  'grade5-steady-beat': {
    title: 'Steady eighth notes',
    subtitle: 'Lesson 60 drill · Em → G at 70 BPM',
    description: 'Strum each block in time. Count 1 and 2 and 3 and 4 and.',
    bpm: 70,
    build: () => chordPattern([
      [0, 'Em'], [0.5, 'Em'], [1, 'Em'], [1.5, 'Em'], [2, 'Em'], [2.5, 'Em'], [3, 'Em'], [3.5, 'Em'],
      [4, 'G'], [4.5, 'G'], [5, 'G'], [5.5, 'G'], [6, 'G'], [6.5, 'G'], [7, 'G'], [7.5, 'G']
    ])
  },
  'grade5-backing-track': {
    title: 'Backing track run',
    subtitle: 'Lesson 61 drill · E5, G5 and A5 with the beat',
    description: 'Play each chord on its block. Keep going with the beat and join back on beat 1.',
    bpm: 76,
    build: () => chordSequence(['E5', 'G5', 'E5', 'G5', 'E5', 'A5', 'E5', 'G5'], 4)
  },
  'grade5-song-riff': {
    title: 'Blew riff',
    subtitle: 'Lesson 62 drill · E5 → G5 → A5 → G5',
    description: 'Play the real Blew riff. Keep the low strings tight and the beat even.',
    bpm: 80,
    build: () => chordSequence(['E5', 'G5', 'A5', 'G5', 'E5', 'G5', 'A5', 'E5'], 2)
  },
  'grade5-graduation': {
    title: 'Grade 5 graduation run',
    subtitle: 'Lesson 63 drill · power chords and a full song',
    description: 'Play the full graduation run. Keep going and join back on the next bar.',
    bpm: 80,
    build: () => chordSequence(['E5', 'F#5', 'G5', 'E5', 'E5', 'G5', 'A5', 'G5', 'C5', 'A5', 'G5', 'E5'], 2)
  }
};

const DRILL_ORDER = [
  'clean-notes', 'first-chords', 'more-chords', 'downstrokes', 'change-on-beat', 'power-chords',
  'faster-changes', 'down-up-strums', 'palm-mute-grooves', 'move-power-chords', 'count-rhythm',
  'first-rock-riffs', 'first-full-song', 'grade2-set', 'barre-chords', 'pentatonic-solo',
  'hammer-pull-offs', 'slides-bends', 'mute-strings', 'full-song-open-road', 'first-gig',
  'grade4-barre-strength', 'grade4-power-shapes', 'grade4-pentatonic-neck', 'grade4-bends-vibrato',
  'grade4-hammer-riff', 'grade4-palm-mute-chug', 'grade4-arpeggios', 'grade4-strum-feel',
  'grade4-ear-training', 'grade4-metronome', 'grade4-tone-rig', 'grade4-graduation',
  'grade5-barre-slide', 'grade5-power-strings', 'grade5-palm-mute-control', 'grade5-string-mute',
  'grade5-hammer-pull', 'grade5-slides-bends', 'grade5-pentatonic-lead', 'grade5-rock-riff',
  'grade5-steady-beat', 'grade5-backing-track', 'grade5-song-riff', 'grade5-graduation'
];

// ---------------------------------------------------------------------------
// Song charts (only the original practice excerpts in song-library.js)
// ---------------------------------------------------------------------------

const HAPPY_BIRTHDAY_EVENTS = [
  // Bar 1
  noteEvent(0, 2, 3), noteEvent(0.5, 2, 3), noteEvent(1, 2, 5), noteEvent(1.5, 2, 3),
  noteEvent(2.25, 1, 3), noteEvent(2.75, 1, 2),
  // Bar 2
  noteEvent(4, 2, 3), noteEvent(4.5, 2, 3), noteEvent(5, 2, 5), noteEvent(5.5, 2, 3),
  noteEvent(6.25, 1, 5), noteEvent(6.75, 1, 3),
  // Bar 3
  noteEvent(8, 2, 3), noteEvent(8.5, 2, 3), noteEvent(9, 1, 10), noteEvent(9.75, 1, 7),
  noteEvent(10.25, 1, 3), noteEvent(10.75, 1, 2), noteEvent(11, 2, 5),
  // Bar 4
  noteEvent(12, 1, 8), noteEvent(12.5, 1, 8), noteEvent(13, 1, 7), noteEvent(13.5, 1, 3),
  noteEvent(14, 1, 5), noteEvent(14.5, 1, 3)
];

const SONG_DEFS = {
  'three-little-birds': {
    bpm: 80,
    subtitle: 'Practice excerpt · A → D → E → A',
    description: 'Strum each chord once as its block reaches the line. Let it ring.',
    build: () => chordSequence(['A', 'D', 'E', 'A'], 4)
  },
  'ring-of-fire': {
    bpm: 80,
    subtitle: 'Practice excerpt · G → C → D → G',
    description: 'Strum each chord once as its block reaches the line. Keep it bouncy.',
    build: () => chordSequence(['G', 'C', 'D', 'G'], 4)
  },
  'stand-by-me': {
    bpm: 76,
    subtitle: 'Practice excerpt · G → Em → C → D',
    description: 'Strum each chord once as its block reaches the line. Play it slow.',
    build: () => chordSequence(['G', 'Em', 'C', 'D'], 4)
  },
  'happy-birthday': {
    bpm: 84,
    subtitle: 'Practice excerpt · the birthday melody',
    description: 'Pick one note at a time. Each block shows the fret on its string row.',
    build: () => HAPPY_BIRTHDAY_EVENTS.slice()
  },
  'nothing-else-matters': {
    bpm: 76,
    subtitle: 'Practice excerpt · Em → D → C → G',
    description: 'Strum each chord once as its block reaches the line.',
    build: () => chordSequence(['Em', 'D', 'C', 'G'], 4)
  },
  'back-in-black': {
    bpm: 84,
    subtitle: 'Practice excerpt · E5 → D5 → E5 → A5 → E5 → D5 → A5 → D5',
    description: 'Power chords on the thick strings. Hit each chord on its block.',
    build: () => chordSequence(['E5', 'D5', 'E5', 'A5', 'E5', 'D5', 'A5', 'D5'], 2)
  }
};

const SONG_ORDER = ['three-little-birds', 'ring-of-fire', 'stand-by-me', 'happy-birthday', 'nothing-else-matters', 'back-in-black'];

function chordFretText(chord) {
  if (!chord || !Array.isArray(chord.frets)) return '';
  if (chord.fretText) return chord.fretText;
  return chord.frets.filter((fret) => fret >= 0).join('·');
}

function fretTextForSongChord(song, name) {
  if (!song) return '';
  if (song.fretHints && song.fretHints[name]) return song.fretHints[name];
  const chord = (song.chords || []).find((item) => item.name === name);
  return chordFretText(chord);
}

function addFretText(events, song) {
  return events.map((event) => {
    if (event.type !== 'chord' || event.fretText) return event;
    const fretText = fretTextForSongChord(song, event.chord);
    return fretText ? { ...event, fretText } : event;
  });
}

function defaultSongLane(song) {
  if (song.lane) {
    return {
      bpm: song.lane.bpm || song.bpm || 84,
      bars: song.lane.bars,
      subtitle: song.lane.subtitle || `Practice chart · ${song.chords.map((chord) => chord.name).join(' → ')}`,
      description: song.lane.description || 'Play each chord block as it reaches the orange line. Pick a speed you like.'
    };
  }
  const names = song.chords.map((chord) => chord.name);
  const bars = [];
  for (let index = 0; index < 4; index += 1) {
    const start = (index * 4) % Math.max(1, names.length);
    const bar = [];
    for (let step = 0; step < 4; step += 1) bar.push(names[(start + step) % names.length]);
    bars.push(bar);
  }
  const bpmByLevel = { 1: 76, 2: 84, 3: 92, 4: 100, 5: 110 };
  return {
    bpm: song.bpm || bpmByLevel[song.difficulty.level] || 84,
    bars,
    subtitle: `Practice chart · ${names.join(' → ')}`,
    description: 'Play each chord block as it reaches the orange line. Pick a speed you like.'
  };
}

function laneEventsFromBars(bars, song) {
  const events = [];
  let beat = 0;
  for (const bar of bars) {
    const step = 4 / Math.max(1, bar.length);
    bar.forEach((name, index) => {
      events.push(chordEvent(beat + index * step, name, fretTextForSongChord(song, name)));
    });
    beat += 4;
  }
  return events;
}

function sortEvents(events) {
  return events.slice().sort((a, b) => a.beat - b.beat);
}

function finalise(base, events) {
  const sorted = sortEvents(events);
  return {
    ...base,
    events: sorted,
    hits: sorted.length,
    lastBeat: sorted.length ? sorted[sorted.length - 1].beat : 0
  };
}

export function getLaneChart(kind, id) {
  if (kind === 'lesson') {
    const def = DRILL_DEFS[id];
    const lesson = getLesson(id);
    if (!def || !lesson) return null;
    const events = def.build();
    return finalise({
      kind: 'lesson',
      id,
      sourceId: id,
      title: def.title,
      subtitle: def.subtitle,
      description: def.description,
      bpm: def.bpm,
      lessonNumber: lesson.number,
      drillTitle: lesson.drill?.title || def.title
    }, events);
  }
  if (kind === 'song') {
    const song = getSong(id);
    if (!song) return null;
    const def = SONG_DEFS[id];
    if (def) {
      const events = addFretText(def.build(), song);
      return finalise({
        kind: 'song',
        id,
        sourceId: id,
        title: song.title,
        subtitle: def.subtitle,
        description: def.description,
        bpm: def.bpm,
        artist: song.artist,
        level: song.difficulty.level,
        levelLabel: song.difficulty.label,
        theme: song.theme
      }, events);
    }
    const lane = defaultSongLane(song);
    const events = addFretText(laneEventsFromBars(lane.bars, song), song);
    return finalise({
      kind: 'song',
      id,
      sourceId: id,
      title: song.title,
      subtitle: lane.subtitle,
      description: lane.description,
      bpm: lane.bpm,
      artist: song.artist,
      level: song.difficulty.level,
      levelLabel: song.difficulty.label,
      theme: song.theme
    }, events);
  }
  return null;
}

export function getLaneDrills() {
  return DRILL_ORDER.map((id) => {
    const chart = getLaneChart('lesson', id);
    const lesson = getLesson(id);
    return {
      ...chart,
      lessonTitle: lesson?.title || '',
      lessonKicker: `Lesson ${lesson?.number} · ${chart.title}`
    };
  }).filter((chart) => chart && chart.hits > 0);
}

export function getLaneSongs() {
  return SONGS.map((song) => getLaneChart('song', song.id)).filter(Boolean);
}

export { hasLaneForLesson };

export function hasLaneForSong(songId) {
  return Boolean(getSong(songId));
}

export function laneSongIds() {
  return getLaneSongs().map((chart) => chart.id);
}
