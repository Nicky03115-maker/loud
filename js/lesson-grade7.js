// Grade 7 lessons: advanced rock and metal skills. Drop D, arpeggios,
// double stops, thrash gallop, tremolo picking, pinch harmonics, sweep
// picking, two-hand tapping, hybrid picking, band time, riff writing
// and learning by ear.
// Same lesson shape as Grade 6. Simple English for a left-handed beginner.
// No lyrics. No microphone needed for the drills.

const FINGERS = 'Finger labels: T is your thumb, 1 is your index finger, 2 is your middle finger, 3 is your ring finger, and 4 is your pinky. Your right hand frets and your left hand strums.';

const DROP_D_TUNING = ['D', 'A', 'D', 'G', 'B', 'E'];

const D5_DROP = {
  id: 'grade7-drop-d-D5', name: 'D5', full: 'D power chord · Drop D', group: 'power',
  tuning: DROP_D_TUNING, tuningLabel: 'Drop D',
  frets: [0, 0, 0, -1, -1, -1], fingers: [0, 0, 0, 0, 0, 0], startFret: 1,
  tip: 'Play strings 6, 5 and 4 open. In Drop D they sound D, A and D.'
};

function dropDPower(id, name, fret, startFret, fullName) {
  return {
    id, name, full: `${fullName} · Drop D`, group: 'power',
    tuning: DROP_D_TUNING, tuningLabel: 'Drop D',
    frets: [fret, fret, fret, -1, -1, -1], fingers: [1, 1, 1, 0, 0, 0],
    barre: { fret, from: 6, to: 4, finger: 1 }, startFret,
    tip: `One finger presses strings 6, 5 and 4 at fret ${fret}.`
  };
}

const E5_DROP = dropDPower('grade7-drop-d-E5', 'E5', 2, 2, 'E power chord');
const F5_DROP = dropDPower('grade7-drop-d-F5', 'F5', 3, 3, 'F power chord');
const G5_DROP = dropDPower('grade7-drop-d-G5', 'G5', 5, 4, 'G power chord');

const E5_TWO = {
  id: 'grade7-double-E5', name: 'E5', full: 'E5 double stop · 2 notes', group: 'power',
  frets: [0, 2, -1, -1, -1, -1], fingers: [0, 1, 0, 0, 0, 0], startFret: 1,
  tip: 'Play string 6 open and string 5 at fret 2. That is E and B.'
};

const G5_TWO = {
  id: 'grade7-double-G5', name: 'G5', full: 'G5 double stop · 2 notes', group: 'power',
  frets: [3, 5, -1, -1, -1, -1], fingers: [1, 3, 0, 0, 0, 0], startFret: 3,
  tip: 'Finger 1 on string 6 fret 3 and finger 3 on string 5 fret 5. Play only 2 strings.'
};

const A5_TWO = {
  id: 'grade7-double-A5', name: 'A5', full: 'A5 double stop · 2 notes', group: 'power',
  frets: [5, 7, -1, -1, -1, -1], fingers: [1, 3, 0, 0, 0, 0], startFret: 4,
  tip: 'Same shape as G5, moved up 2 frets. Slide both fingers together.'
};

export const GRADE7_LESSONS = [
  {
    id: 'grade7-drop-d',
    number: 66,
    grade: 7,
    title: 'Drop D tuning: one finger, big power',
    subtitle: 'Retune string 6 and play one-finger power chords',
    kicker: 'Grade 7',
    minutes: 9,
    intro: `Drop D tuning changes one string. You turn string 6 down from E to D. Then one finger can play a power chord on the 3 thickest strings. You must retune string 6 back to E before you play standard songs. ${FINGERS}`,
    steps: [
      {
        title: 'Retune string 6 to D',
        text: 'Turn the tuner peg for string 6 slowly down until the tuner shows D. Use the Tuner in Tools. Do not force the peg. The open strings from thick to thin are now D, A, D, G, B, E. Check string 6 once more. It should be D, not E.',
        strip: { labels: ['D', 'A', 'D', 'G', 'B', 'E'], caption: 'Drop D tuning: string 6 goes down from E to D.' },
        link: { label: 'Open Tuner', href: '#/tools/tuner' },
        smallHands: 'Turn the peg a tiny bit at a time. Stop when the tuner says D.',
        lefty: 'Your left hand holds the neck. Your right hand turns the tuner peg slowly.',
        ifHard: 'Ask an adult to help with the tuner peg. You can tune back to E together.'
      },
      {
        title: 'Play open D5',
        text: 'Now play the 3 thickest strings open. They are string 6 (D), string 5 (A) and string 4 (D). Strum only those 3 strings. This chord is D5. Do not play the 3 thin strings. Do it 4 times.',
        diagrams: [D5_DROP],
        tab: { label: 'TAB: open D5 in Drop D', lines: ['e |--------|', 'B |--------|', 'G |--------|', 'D |--0-----|', 'A |--0-----|', 'D6|--0-----|'] },
        smallHands: 'Strum slowly. You do not need to press any string.',
        lefty: 'Your left hand strums strings 6, 5 and 4. Your right hand stays off the neck for now.',
        ifHard: 'Pluck the 3 open strings one at a time. Then strum them together.'
      },
      {
        title: 'One-finger E5',
        text: 'Put finger 1 flat across strings 6, 5 and 4 at fret 2. Press all 3 strings with one finger. Strum only those 3 strings. That is E5. In Drop D, one finger makes a full power chord. Hold it for 2 seconds and listen. For the Mic check, hold E5.',
        diagrams: [E5_DROP],
        tab: { label: 'TAB: one-finger E5 in Drop D', lines: ['e |--------|', 'B |--------|', 'G |--------|', 'D |--2-----|', 'A |--2-----|', 'D6|--2-----|'] },
        listen: { kind: 'chord', chord: 'E5' },
        smallHands: 'Use the flat pad of finger 1, not just the tip. Keep your thumb T behind the neck.',
        lefty: 'Your right hand uses finger 1 across the 3 thick strings. Your left hand strums only those strings.',
        ifHard: 'Press just strings 6 and 5 at fret 2. That is a 2-note power chord.'
      },
      {
        title: 'Move the shape up',
        text: 'Keep the same one-finger shape. Move your hand to fret 3 for F5. Then move to fret 5 for G5. Play D5, E5, F5, G5, F5, E5, D5. Strum only the 3 thickest strings each time. Do it 2 times slowly.',
        diagrams: [D5_DROP, E5_DROP, F5_DROP, G5_DROP],
        pattern: { label: 'One-finger chord path', items: ['D5 open', 'E5 fret 2', 'F5 fret 3', 'G5 fret 5', 'F5 fret 3', 'E5 fret 2', 'D5 open'] },
        smallHands: 'Move your whole hand as one piece. Do not stretch your fingers.',
        lefty: 'Your right hand slides up and down the neck. Your left hand strums the 3 thick strings.',
        ifHard: 'Play D5 open and E5 only. Rest between each chord.'
      },
      {
        title: 'Try this: Drop D riff',
        text: 'Play D5, D5, E5, E5, F5, G5, D5, D5. Pick down each time. Keep the sound short and tight. Play it at 60 BPM, then try 70 BPM. Before you finish, retune string 6 back to E. Use the tuner and check that string 6 shows E. This step is very important.',
        diagrams: [D5_DROP, E5_DROP, F5_DROP, G5_DROP],
        pattern: { label: 'Drop D riff', items: ['D5', 'D5', 'E5', 'E5', 'F5', 'G5', 'D5', 'D5'] },
        listen: { kind: 'change', chords: ['E5', 'F5'] },
        link: { label: 'Open Tuner', href: '#/tools/tuner' },
        smallHands: 'Rest your hand between rounds. Stop if your finger feels sore.',
        lefty: 'Your right hand moves the one-finger shape. Your left hand picks the low strings.',
        ifHard: 'Play D5, D5, E5, E5 only. Retune back to E after.'
      }
    ],
    drill: {
      title: 'Drop D riff',
      bpm: '60 → 70 BPM',
      goal: 'Pass check: play the Drop D riff at 60 BPM, then at 70 BPM. Do 3 rounds in 2 minutes. Retune string 6 back to E after.',
      seconds: 120,
      target: 3,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'One finger across strings 6, 5 and 4. Retune string 6 back to E when you finish.'
    }
  },
  {
    id: 'grade7-arpeggios',
    number: 67,
    grade: 7,
    title: 'Arpeggios: pick a chord one string at a time',
    subtitle: 'Open chords first, from low string to high',
    kicker: 'Grade 7',
    minutes: 9,
    intro: `An arpeggio plays the notes of a chord one at a time. You hold a chord shape and pick the strings in order. Start with open chords and let every note ring. ${FINGERS}`,
    steps: [
      {
        title: 'Em arpeggio',
        text: 'Hold Em. Pick strings 6, 5, 4, 3, 2 and 1 one at a time, from thick to thin. Do not strum. Let each note ring while you pick the next one. Count 1, 2, 3, 4, 5, 6 slowly. Do it 2 times. For the Mic check, hold Em and strum all 6 strings once.',
        diagrams: ['Em'],
        pattern: { label: 'Em arpeggio up', items: ['E 0', 'A 2', 'D 2', 'G 0', 'B 0', 'e 0'] },
        listen: { kind: 'chord', chord: 'Em' },
        smallHands: 'Keep your fingers close to the strings. Pick slowly.',
        lefty: 'Your right hand holds Em. Your left hand picks each string in order.',
        ifHard: 'Pick only strings 6, 5 and 4. Add the thin strings tomorrow.'
      },
      {
        title: 'Em arpeggio down',
        text: 'Now pick the same Em strings from thin to thick: string 1, 2, 3, 4, 5 and 6. Let each note ring. Count 1, 2, 3, 4, 5, 6 slowly. Then go up and down without stopping. Do it 2 times.',
        diagrams: ['Em'],
        pattern: { label: 'Em arpeggio down', items: ['e 0', 'B 0', 'G 0', 'D 2', 'A 2', 'E 0'] },
        smallHands: 'Keep the chord held down the whole time. Do not lift your fingers.',
        lefty: 'Your left hand picks from the thin string to the thick string.',
        ifHard: 'Pick down from string 3 to string 6 only.'
      },
      {
        title: 'C arpeggio',
        text: 'Hold C. Pick strings 5, 4, 3, 2 and 1 one at a time. Do not play string 6. Count 1, 2, 3, 4, 5. Let the notes ring. Do it 2 times. For the Mic check, hold C and strum strings 5 to 1.',
        diagrams: ['C'],
        pattern: { label: 'C arpeggio up', items: ['A 3', 'D 2', 'G 0', 'B 1', 'e 0'] },
        listen: { kind: 'chord', chord: 'C' },
        smallHands: 'Start on the A string. The thick E string is not part of this arpeggio.',
        lefty: 'Your left hand skips string 6 and picks from string 5 up to string 1.',
        ifHard: 'Pick strings 5, 4 and 3 only. Add the thin strings later.'
      },
      {
        title: 'G arpeggio',
        text: 'Hold G. Pick strings 6, 5, 4, 3, 2 and 1 one at a time. Count 1, 2, 3, 4, 5, 6 slowly. Let all 6 notes ring. Do it 2 times. For the Mic check, hold G and strum all 6 strings once.',
        diagrams: ['G'],
        pattern: { label: 'G arpeggio up', items: ['E 3', 'A 2', 'D 0', 'G 0', 'B 0', 'e 3'] },
        listen: { kind: 'chord', chord: 'G' },
        smallHands: 'Move your whole hand into the G shape. Keep your thumb T behind the neck.',
        lefty: 'Your right hand holds G. Your left hand picks each string from low to high.',
        ifHard: 'Pick strings 6, 5 and 4 only. Rest, then pick all 6 slowly.'
      },
      {
        title: 'Try this: arpeggio loop',
        text: 'Play an arpeggio loop with 4 open chords: Em up, Em down, C down, C up, G up, G down, D down, D up. Hold each chord and pick one string at a time. One chord lasts 2 beats at 60 BPM. Do it 3 times. Then try 70 BPM.',
        diagrams: ['Em', 'C', 'G', 'D'],
        pattern: { label: 'Arpeggio loop', items: ['Em up', 'Em down', 'C down', 'C up', 'G up', 'G down', 'D down', 'D up'] },
        smallHands: 'Change chords slowly. Stop if your fretting hand feels tired.',
        lefty: 'Your right hand moves between the chord shapes. Your left hand keeps picking.',
        ifHard: 'Play Em up and down only. Add the other chords when it feels easy.'
      }
    ],
    drill: {
      title: 'Arpeggio loop',
      bpm: '60 → 70 BPM',
      goal: 'Pass check: play the Em, C, G and D arpeggio loop at 60 BPM, then at 70 BPM. Do 3 rounds in 3 minutes.',
      seconds: 180,
      target: 3,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Hold each chord. Pick one string at a time and let the notes ring.'
    }
  },
  {
    id: 'grade7-double-stops',
    number: 68,
    grade: 7,
    title: 'Double stops: two notes, one shape',
    subtitle: 'Play 2-note power shapes and slide them',
    kicker: 'Grade 7',
    minutes: 8,
    intro: `A double stop is 2 notes played at the same time. A 2-note power chord is a double stop. You can slide the same shape up the neck to make a new chord. ${FINGERS}`,
    steps: [
      {
        title: 'Check 2-note E5',
        text: 'Play string 6 open and string 5 at fret 2 at the same time. Pick both strings together. That is a 2-note E5 double stop. Play only those 2 strings. Do it 4 times. For the Mic check, play E5.',
        diagrams: [E5_TWO],
        listen: { kind: 'chord', chord: 'E5' },
        pattern: { label: 'E5 double stop', items: ['E 0 + A 2'] },
        smallHands: 'Use finger 1 on the A string at fret 2. Let the E string ring open.',
        lefty: 'Your right hand presses finger 1 on the A string. Your left hand picks both strings together.',
        ifHard: 'Pick string 6 open first. Then add string 5 at fret 2.'
      },
      {
        title: 'Check 2-note G5',
        text: 'Put finger 1 on string 6 at fret 3. Put finger 3 on string 5 at fret 5. Pick both strings together. That is G5. Play only those 2 strings. Do it 4 times. For the Mic check, play G5.',
        diagrams: [G5_TWO],
        listen: { kind: 'chord', chord: 'G5' },
        tab: { label: 'TAB: 2-note G5', lines: ['A |--5-----|', 'E |--3-----|'] },
        smallHands: 'Keep fingers 1 and 3 close together. Move your whole hand.',
        lefty: 'Your right hand holds both notes. Your left hand picks only strings 6 and 5.',
        ifHard: 'Hold G5 for 2 seconds only. Rest your hand between tries.'
      },
      {
        title: 'Slide to A5',
        text: 'Keep the same 2-finger shape. Pick G5, then slide both fingers up 2 frets. Now finger 1 is on string 6 fret 5 and finger 3 is on string 5 fret 7. That is A5. Pick both strings again. Slide back down to G5. Do it 4 times slowly.',
        diagrams: [G5_TWO, A5_TWO],
        tab: { label: 'TAB: double-stop slide', lines: ['A |--5---7---7---5-|', 'E |--3---5---5---3-|'] },
        pattern: { label: 'Slide up and back', items: ['G5', 'Slide up 2', 'A5', 'Slide down 2'] },
        smallHands: 'Keep your fingers pressed on the strings as you slide. Do not lift them high.',
        lefty: 'Your right hand slides both fingers together. Your left hand picks G5 and A5.',
        ifHard: 'Play G5 and A5 only. Rest after each pair.'
      },
      {
        title: 'Double-stop groove',
        text: 'Play G5, G5, A5, A5, G5, G5, E5, E5. Pick both strings together each time. Count 1 and 2 and 3 and 4 and. Keep the notes short and even. Do it 3 times slowly.',
        diagrams: [E5_TWO, G5_TWO, A5_TWO],
        pattern: { label: 'Double-stop groove', items: ['G5', 'G5', 'A5', 'A5', 'G5', 'G5', 'E5', 'E5'] },
        smallHands: 'Move your whole hand between G5 and E5. Do not stretch.',
        lefty: 'Your right hand moves the 2-finger shapes. Your left hand keeps picking both strings.',
        ifHard: 'Play G5, G5, A5, A5 only. Add E5 later.'
      },
      {
        title: 'Try this: slide ladder',
        text: 'Slide G5 up to A5 and back down to G5. Do it 4 times at 60 BPM. Rest. Do it 4 times at 70 BPM. Listen for 2 clean notes at every slide. Stop if your hand feels sore.',
        pattern: { label: 'Slide ladder', items: ['G5', 'A5', 'G5', 'Rest'] },
        smallHands: 'Keep the pressure light. Let your whole hand move.',
        lefty: 'Your right hand slides up and down. Your left hand picks each 2-note shape.',
        ifHard: 'Do 2 slides at 60 BPM. That is enough for today.'
      }
    ],
    drill: {
      title: 'Double-stop slide',
      bpm: '60 → 70 BPM',
      goal: 'Pass check: play the G5 to A5 double-stop slide up and down at 60 BPM, then at 70 BPM. Do 3 rounds in 2 minutes.',
      seconds: 120,
      target: 3,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Pick both strings together. Slide both fingers as one shape.'
    }
  },
  {
    id: 'grade7-thrash-gallop',
    number: 69,
    grade: 7,
    title: 'Thrash gallop: down-pick long-short-short',
    subtitle: 'A palm-muted gallop from slow to fast',
    kicker: 'Grade 7',
    minutes: 9,
    intro: `A thrash gallop is a fast rhythm with 3 down picks in each beat: one long note and two short notes. Count it 1 and a. Palm mute near the bridge with your picking hand. Start slow and keep your wrist loose. ${FINGERS}`,
    steps: [
      {
        title: 'Check E5 and the chug spot',
        text: 'Hold E5. Rest the edge of your picking hand near the bridge for a short, tight sound. Pick down 4 times. Count 1, 2, 3, 4. Keep the chugs even. Do it 2 times. For the Mic check, hold E5.',
        diagrams: ['E5'],
        listen: { kind: 'chord', chord: 'E5' },
        pattern: { label: 'Four chugs', items: ['Chug 1', 'Chug 2', 'Chug 3', 'Chug 4'] },
        smallHands: 'Rest your palm lightly. Do not press the strings down onto the frets.',
        lefty: 'Your left palm mutes near the bridge. Your right hand holds E5.',
        ifHard: 'Move your palm closer to the bridge. It will mute less.'
      },
      {
        title: 'One gallop beat',
        text: 'Count 1 and a. Pick down on 1 and hold it a little longer. Then pick down twice quickly on and a. Say LONG-short-short. Do 4 gallop beats slowly at 60 BPM. Rest after each beat. Every pick goes down.',
        pattern: { label: 'One gallop beat', items: ['1: LONG', 'and: short', 'a: short'] },
        tab: { label: 'Gallop count and picks', lines: ['Count: 1 & a, 2 & a', 'Count: 3 & a, 4 & a', 'Pick:  D D D  D D D', 'Pick:  D D D  D D D'] },
        link: { label: 'Open Metronome', href: '#/tools/metronome' },
        smallHands: 'Use a small wrist move. Do not swing your whole arm.',
        lefty: 'Your left hand picks all 3 down strokes. Your right hand stays on E5.',
        ifHard: 'Play 2 gallop beats at 60 BPM, then rest.'
      },
      {
        title: 'Four bars at 60 BPM',
        text: 'Hold E5 with a light palm mute. Play 4 bars of the gallop at 60 BPM. Each bar has 4 beats. Count 1 and a, 2 and a, 3 and a, 4 and a. Pick down every note. Rest for one bar. Do it 2 times.',
        diagrams: ['E5'],
        pattern: { label: 'Gallop bar', items: ['1 & a', '2 & a', '3 & a', '4 & a'] },
        link: { label: 'Open Metronome', href: '#/tools/metronome' },
        smallHands: 'Keep your shoulder low. Let the click set the speed.',
        lefty: 'Your left hand follows the click. Your right hand keeps E5 held down.',
        ifHard: 'Play one bar at 60 BPM. Rest for 4 clicks, then play one more bar.'
      },
      {
        title: 'Add 5 BPM at a time',
        text: 'Play 4 bars at 60 BPM. If every note is clean, go to 65 BPM. Then try 70 BPM, then 75 BPM, then 80 BPM. Add only 5 BPM at a time. Stop if your wrist or forearm feels tight. Clean notes come first.',
        pattern: { label: 'Gallop speed ladder', items: ['60 BPM', '65 BPM', '70 BPM', '75 BPM', '80 BPM'] },
        link: { label: 'Open Metronome', href: '#/tools/metronome' },
        smallHands: 'Keep the same small wrist move at every speed.',
        lefty: 'Do not rush your left hand. Let the metronome click carry you.',
        ifHard: 'Stay at 60 BPM today. Two clean bars are a good win.'
      },
      {
        title: 'Try this: gallop ladder',
        text: 'Play 4 bars of the gallop at 60 BPM. Rest. Play 4 bars at 70 BPM. Rest. Play 4 bars at 80 BPM. Use all down picks and keep the palm mute light. Write down your top clean speed.',
        diagrams: ['E5'],
        pattern: { label: 'Try this', items: ['60 BPM x4 bars', '70 BPM x4 bars', '80 BPM x4 bars', 'Rest'] },
        smallHands: 'Shake out your picking hand after each speed. Small rests keep you fast.',
        lefty: 'Your left hand picks the gallop. Relax your left wrist.',
        ifHard: 'Play 2 bars at 60 BPM and 2 bars at 70 BPM. That is a good ladder.'
      }
    ],
    drill: {
      title: 'Thrash gallop',
      bpm: '60 → 70 → 80 BPM',
      goal: 'Pass check: play 4 bars of the E5 gallop at 60, 70 and 80 BPM. Do 3 rounds in 3 minutes.',
      seconds: 180,
      target: 3,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'All down picks: LONG-short-short. Add speed only when the low notes stay clean.'
    }
  },
  {
    id: 'grade7-tremolo-picking',
    number: 70,
    grade: 7,
    title: 'Tremolo picking: fast picks, short bursts',
    subtitle: 'A relaxed wrist on one note',
    kicker: 'Grade 7',
    minutes: 8,
    intro: `Tremolo picking is many fast picks on one note. Use short bursts and a loose wrist. Do not squeeze the pick. Stop and rest if your hand feels tight. ${FINGERS}`,
    steps: [
      {
        title: 'Relaxed pick grip',
        text: 'Hold the pick with a light grip. Rest the edge of your picking hand near the bridge. Pluck the open A string 4 times: down, up, down, up. Keep your wrist loose and your shoulder low. For the Mic check, play the open A string.',
        pattern: { label: 'Pick strokes', items: ['Down', 'Up', 'Down', 'Up'] },
        tab: { label: 'TAB: open A string', lines: ['A |--0-0-0-0--|', 'Pick: D U D U'] },
        listen: { kind: 'note', midi: 45, name: 'A2', label: 'A', string: 5, fret: 0 },
        smallHands: 'Hold the pick with just enough grip so it does not fall. Keep your hand loose.',
        lefty: 'Your left hand holds the pick and picks the A string. Your right hand stays relaxed.',
        ifHard: 'Pluck the open A string 4 times slowly. Do not go fast yet.'
      },
      {
        title: 'Four-pick burst at 60 BPM',
        text: 'Set the metronome to 60 BPM. Pick down, up, down, up on the open A string in 1 beat. Then rest for 3 beats. That is one short burst. Do 4 bursts, then rest your hand.',
        pattern: { label: 'One-burst round', items: ['1 beat: D U D U', 'Rest 3 beats', 'Repeat 4 times'] },
        link: { label: 'Open Metronome', href: '#/tools/metronome' },
        smallHands: 'Use a tiny wrist move. Do not move your whole arm.',
        lefty: 'Your left hand picks 4 quick strokes. Keep your left shoulder low.',
        ifHard: 'Pick 2 strokes at 60 BPM, then rest. Add the other 2 strokes later.'
      },
      {
        title: 'Eight-pick burst at 60 BPM',
        text: 'Now play 8 picks in 2 beats: down, up, down, up, down, up, down, up. Count 1 and 2 and. Use small wrist moves. Rest for 2 beats. Do 4 bursts.',
        pattern: { label: 'Two-beat burst', items: ['D U D U', 'D U D U', 'Rest'] },
        tab: { label: 'TAB: 2-beat burst', lines: ['A |--0-0-0-0-0-0-0-0--|', 'Pick: D U D U D U D U'] },
        smallHands: 'Keep the pick moving up and down like a small pendulum.',
        lefty: 'Your left hand does the fast picks. Let the wrist move, not the elbow.',
        ifHard: 'Play 4 picks, rest for 2 beats, then play 4 more.'
      },
      {
        title: 'Add speed slowly',
        text: 'Play one 2-beat burst at 60 BPM, then rest. Do the same at 70 BPM, then 80 BPM. Keep the pick loose. If the sound gets messy, go back to 60 BPM. Short bursts are better than one long, tight run.',
        pattern: { label: 'Burst speed ladder', items: ['60 BPM burst', 'Rest', '70 BPM burst', 'Rest', '80 BPM burst'] },
        link: { label: 'Open Metronome', href: '#/tools/metronome' },
        smallHands: 'Shake out your hand between speeds. Rest keeps your wrist loose.',
        lefty: 'Your left hand follows the click. Do not rush ahead.',
        ifHard: 'Stay at 60 BPM. Two clean bursts are enough for today.'
      },
      {
        title: 'Try this: four bursts',
        text: 'Play 4 short bursts at 60 BPM, with 2 beats of rest between bursts. Then play 4 bursts at 70 BPM. Finish with one slow down pick. Shake out your hand.',
        pattern: { label: 'Try this', items: ['Burst', 'Rest', 'Burst', 'Rest', 'Burst', 'Rest', 'Burst', 'Rest'] },
        smallHands: 'Relax your hand after each burst. Do not squeeze the pick.',
        lefty: 'Your left hand makes all the picks. Keep your right hand still on the guitar.',
        ifHard: 'Play 2 bursts at 60 BPM. That is a good start.'
      }
    ],
    drill: {
      title: 'Tremolo bursts',
      bpm: '60 → 70 → 80 BPM',
      goal: 'Pass check: play 4 clean 2-beat bursts on the open A string at 60, 70 and 80 BPM. Do 3 rounds in 3 minutes.',
      seconds: 180,
      target: 3,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Small wrist moves, light grip, short bursts. Rest between bursts.'
    }
  },
  {
    id: 'grade7-pinch-harmonics',
    number: 71,
    grade: 7,
    title: 'Pinch harmonics: make the squeal',
    subtitle: 'Pick a note and touch the string with your thumb',
    kicker: 'Grade 7',
    minutes: 10,
    intro: `A pinch harmonic is a high squeal from one note. You pick the note and touch the string lightly with the side of your picking-hand thumb at the same moment. It works best on an electric guitar with some distortion. On an acoustic guitar it may be very quiet or not sound. That is normal. ${FINGERS}`,
    steps: [
      {
        title: 'Find the note',
        text: 'Put finger 1 on the A string at fret 5. Pick it normally. Listen to the note. It is D. Do not press hard with your picking hand. For the Mic check, play D on string 5, fret 5.',
        pattern: { label: 'Starting note', items: ['A string', 'Fret 5', 'Pick once'] },
        tab: { label: 'TAB: normal note on A string', lines: ['A |--5--|', 'Pick  once'] },
        listen: { kind: 'note', midi: 50, name: 'D3', label: 'D', string: 5, fret: 5 },
        smallHands: 'Use finger 1 on the A string. Keep your thumb T behind the neck.',
        lefty: 'Your right hand holds fret 5. Your left hand picks the A string.',
        ifHard: 'Play the note 4 times slowly. Listen to how it sounds.'
      },
      {
        title: 'Make the squeal',
        text: 'Pick the same note again. Right after the pick hits the string, touch the string lightly with the side of your picking-hand thumb. Do not press the string down to the fretboard. A tiny touch is enough. Let the note ring. Try it 6 times.',
        pattern: { label: 'Normal and pinch', items: ['Pick', 'Pinch', 'Pick', 'Pinch'] },
        tab: { label: 'TAB: pinch touch', lines: ['A |--5--|--5--|--5--|', 'Pick  normal pinch pinch', 'Thumb   none  touch touch'] },
        smallHands: 'Relax your picking hand. Light touch, not a hard press.',
        lefty: 'Your left hand picks and lightly touches the string with the side of its thumb. Your right hand holds fret 5.',
        ifHard: 'Pick normally first. Then try the light thumb touch once. Two or three squeals is a great start.'
      },
      {
        title: 'Move the picking spot',
        text: 'The squeal depends on where you pick. Pick near the bridge first. Then move your picking hand a little toward the neck and try again. Find the spot where the squeal is loudest and clearest. Try 4 picks at each spot.',
        pattern: { label: 'Find the sweet spot', items: ['Near bridge', 'A little toward neck', 'Find best spot', 'Repeat'] },
        smallHands: 'Move your picking hand in small steps. Do not press harder.',
        lefty: 'Your left hand moves closer to the neck or bridge to find the best spot. Your right hand holds the note.',
        ifHard: 'Try 2 spots only: near the bridge and in the middle. Pick the one that sounds best.'
      },
      {
        title: 'Turn the pick a little',
        text: 'Hold the pick so its edge hits the string first. Let the side of your thumb touch the string just after the pick. Do not squeeze hard. Try 4 slow pinch harmonics on A string fret 5. Rest your hand after each one.',
        pattern: { label: 'Pinch check', items: ['Pick edge first', 'Thumb touches after', 'Let it ring', 'Rest'] },
        tab: { label: 'TAB: pinch check', lines: ['A |--5--|--5--|', 'Pick: pinch, rest'] },
        smallHands: 'Turn the pick a little with your fingers. Keep your grip light.',
        lefty: 'Your left hand holds the pick at a small angle. The thumb side just brushes the string.',
        ifHard: 'Try the pick angle without touching the string. Then add the light thumb touch.'
      },
      {
        title: 'Try this: normal then squeal',
        text: 'Play a normal A string fret 5, then a pinch harmonic on the same note. Do it 4 times at 60 BPM. Then try 4 times at 70 BPM. If the squeal is not clear on acoustic, just try the touch and move on. There is no mic check on the squeal.',
        pattern: { label: 'Try this', items: ['Normal', 'Pinch', 'Normal', 'Pinch', 'Rest'] },
        smallHands: 'Rest your hand after each set. Stop if your thumb feels sore.',
        lefty: 'Your left hand makes the squeal. Keep your right hand steady on fret 5.',
        ifHard: 'Play the normal note, then one pinch try. Do that 3 times.'
      }
    ],
    drill: {
      title: 'Pinch squeal',
      bpm: '60 → 70 BPM',
      goal: 'Pass check: make 4 clear pinch harmonics on A string fret 5 at 60 BPM, then 4 at 70 BPM. Do 3 rounds in 2 minutes.',
      seconds: 120,
      target: 3,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Pick near the bridge and touch the string lightly with the side of your thumb. Do not press it down.'
    }
  },
  {
    id: 'grade7-sweep-picking',
    number: 72,
    grade: 7,
    title: 'Sweep picking: one smooth motion',
    subtitle: 'Across 2 strings, then 3 strings, slow',
    kicker: 'Grade 7',
    minutes: 10,
    intro: `Sweep picking uses one smooth pick motion across several strings. One pick stroke plays one string after another. Start with 2 strings, then add a 3rd string. Go very slowly so every note sounds clean. ${FINGERS}`,
    steps: [
      {
        title: 'Check A5',
        text: 'Hold A5. Finger 1 goes on the D string at fret 2. Finger 3 goes on the G string at fret 2. Keep the A string open. Play only strings 5, 4 and 3. For the Mic check, hold A5 and strum strings 5, 4 and 3.',
        diagrams: ['A5'],
        listen: { kind: 'chord', chord: 'A5' },
        pattern: { label: 'A5 shape', items: ['A 0', 'D 2', 'G 2'] },
        smallHands: 'Keep your fingers close to the strings. Strum only the 3 chord strings.',
        lefty: 'Your right hand holds A5. Your left hand strums strings 5, 4 and 3.',
        ifHard: 'Strum strings 5 and 4 only. Add string 3 when it feels easy.'
      },
      {
        title: 'Sweep 2 strings',
        text: 'Start on the open A string. Pick down once and let the pick move through the open A string and the D string at fret 2. That is a 2-string down sweep: A, then E. Do not pick each string on its own. Do it 4 times slowly.',
        diagrams: ['A5'],
        tab: { label: 'TAB: 2-string sweep', lines: ['A |--0--------|', 'D |-----2-----|', 'Pick: one down sweep'] },
        pattern: { label: '2-string down sweep', items: ['A open', 'D fret 2', 'One smooth motion'] },
        smallHands: 'Let the pick fall across both strings. Do not dig in hard.',
        lefty: 'Your left hand sweeps down across strings 5 and 4. Your right hand holds the shape.',
        ifHard: 'Pick string 5, then string 4 slowly. Then try one smooth sweep.'
      },
      {
        title: 'Sweep back up',
        text: 'Now sweep back up. Pick up once across the D string at fret 2, then the open A string. One smooth motion. Do down then up 4 times slowly at 50 BPM. Listen for 2 clear notes.',
        pattern: { label: 'Down then up', items: ['Down: A then D', 'Up: D then A', 'Rest'] },
        tab: { label: 'TAB: down and up', lines: ['A |--0--------0--|', 'D |-----2--2-----|', 'Pick: down sweep, up sweep'] },
        link: { label: 'Open Metronome', href: '#/tools/metronome' },
        smallHands: 'Turn your wrist a little for the up sweep. Keep it loose.',
        lefty: 'Your left hand sweeps down, then back up. Keep the pick moving.',
        ifHard: 'Play down sweeps only today. Add the up sweep tomorrow.'
      },
      {
        title: 'Add the 3rd string',
        text: 'Now add the G string at fret 2. Pick down once across the open A string, the D string at fret 2, then the G string at fret 2. That is a 3-string A5 sweep. Then sweep back up: G, D, A. Do it 4 times at 50 BPM.',
        diagrams: ['A5'],
        tab: { label: 'TAB: 3-string A5 sweep', lines: ['G |--------2--2--------|', 'D |-----2--------2-----|', 'A |--0--------------0--|'] },
        pattern: { label: '3-string sweep', items: ['Down: A open, D 2, G 2', 'Up: G 2, D 2, A open'] },
        smallHands: 'Let the pick move across all 3 strings in one go. Do not stop in the middle.',
        lefty: 'Your left hand moves across strings 5, 4 and 3. Your right hand keeps A5 held.',
        ifHard: 'Sweep A and D only. Add the G string when the 2-string sweep is clean.'
      },
      {
        title: 'Try this: slow sweep ladder',
        text: 'Play the 3-string A5 sweep down and up 4 times at 50 BPM. Rest. Do it at 60 BPM. Then try 70 BPM. Keep the pick moving in one smooth motion. Let only the 3 chord strings ring.',
        pattern: { label: 'Try this', items: ['50 BPM', '60 BPM', '70 BPM', 'Rest'] },
        diagrams: ['A5'],
        smallHands: 'Rest your hand between speeds. Clean notes matter more than speed.',
        lefty: 'Your left hand keeps the sweep smooth. Your right hand stays on A5.',
        ifHard: 'Stay at 50 BPM. Four clean sweeps are a great start.'
      }
    ],
    drill: {
      title: 'A5 sweep',
      bpm: '50 → 60 → 70 BPM',
      goal: 'Pass check: play the 3-string A5 sweep down and up at 50, 60 and 70 BPM. Do 3 rounds in 3 minutes.',
      seconds: 180,
      target: 3,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'One pick motion across all 3 strings. Go slowly and keep every note clean.'
    }
  },
  {
    id: 'grade7-two-hand-tapping',
    number: 73,
    grade: 7,
    title: 'Two-hand tapping: one slow phrase',
    subtitle: 'Pick, tap and pull off on one string',
    kicker: 'Grade 7',
    minutes: 10,
    intro: `Two-hand tapping uses both hands on the fretboard. Your fretting hand holds a note. Your tapping hand taps a higher fret to make a new note sound. Then you pull off back to the first note. Go very slowly. ${FINGERS}`,
    steps: [
      {
        title: 'Hold fret 5',
        text: 'Put finger 1 of your fretting hand on the A string at fret 5. Rest a finger of your tapping hand above the same string at fret 12. Do not press yet. Pick the A string at fret 5. That is D. Hold it. For the Mic check, play D on string 5, fret 5.',
        pattern: { label: 'Starting note', items: ['A string', 'Fret 5', 'Pick once'] },
        listen: { kind: 'note', midi: 50, name: 'D3', label: 'D', string: 5, fret: 5 },
        smallHands: 'Use finger 1 of your fretting hand on fret 5. Keep your thumb T light behind the neck.',
        lefty: 'Your right hand holds fret 5. Your left hand picks the A string and gets ready to tap.',
        ifHard: 'Hold fret 5 and pick it 4 times. Just listen to the note.'
      },
      {
        title: 'Tap fret 12',
        text: 'Pick the A string at fret 5. Then tap the same string at fret 12 with your tapping-hand index finger. Tap firmly onto the string near the fret bar. Do not pick with the pick again. Let the note ring. Do it 4 times slowly.',
        pattern: { label: 'Tap phrase', items: ['Pick A 5', 'Tap A 12', 'Pull off to A 5'] },
        tab: { label: 'TAB: tap phrase', lines: ['A |--5--12--5--|', '   pick tap pull'] },
        smallHands: 'Tap close to the fret bar. Use a firm fingertip, not a hard slam.',
        lefty: 'Your left hand taps fret 12. Your right hand keeps finger 1 pressed on fret 5.',
        ifHard: 'Tap fret 12 once slowly. Then rest. Do it 3 times.'
      },
      {
        title: 'Pull off back to fret 5',
        text: 'Pick fret 5, tap fret 12, then pull your tapping finger off the string with a small flick. Keep finger 1 pressed on fret 5. The note at fret 5 sounds again. Count 1 (pick), 2 (tap), 3 (pull), 4 (rest). Do it 4 times slowly.',
        pattern: { label: 'Count the phrase', items: ['1: pick', '2: tap', '3: pull off', '4: rest'] },
        tab: { label: 'TAB: pick, tap, pull', lines: ['A |--5--12--5--|', '   1   2   3  rest'] },
        smallHands: 'Pull off with a small flick of the tapping finger. Do not lift your whole hand.',
        lefty: 'Your left hand flicks off the string. Your right hand stays on fret 5 the whole time.',
        ifHard: 'Pick fret 5 and tap fret 12 only. Add the pull off later.'
      },
      {
        title: 'Play at 50 BPM',
        text: 'Set the metronome to 50 BPM. Play the tap phrase with one note on each click: click 1 pick, click 2 tap, click 3 pull off, click 4 rest. Do it 4 times. Then try 60 BPM.',
        pattern: { label: 'Slow tapping', items: ['50 BPM: 4 phrases', 'Rest', '60 BPM: 4 phrases'] },
        link: { label: 'Open Metronome', href: '#/tools/metronome' },
        smallHands: 'Go with the click. Do not rush the tap.',
        lefty: 'Your left hand taps on the click. Keep your right hand steady.',
        ifHard: 'Stay at 50 BPM. Four slow phrases are enough.'
      },
      {
        title: 'Try this: tapping ladder',
        text: 'Play the tap phrase 4 times at 50 BPM. Rest. Play 4 times at 60 BPM. If the tapped note is quiet, tap closer to the fret bar with a firm fingertip. Stop if your hand feels sore.',
        pattern: { label: 'Try this', items: ['4 phrases at 50 BPM', 'Rest', '4 phrases at 60 BPM'] },
        tab: { label: 'TAB: slow tap phrase', lines: ['A |--5--12--5--|', 'A |--5--12--5--|', 'Pick, tap, pull twice'] },
        smallHands: 'Rest your tapping hand after each set. Tap lightly and cleanly.',
        lefty: 'Your left hand taps. Keep your left wrist loose and stop if it hurts.',
        ifHard: 'Play 2 phrases at 50 BPM. That is a good start.'
      }
    ],
    drill: {
      title: 'Tap phrase',
      bpm: '50 → 60 BPM',
      goal: 'Pass check: play the pick, tap and pull-off phrase 4 times at 50 BPM, then 4 times at 60 BPM. Do 3 rounds in 3 minutes.',
      seconds: 180,
      target: 3,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Tap near the fret bar. Pull off with a small flick. Keep finger 1 pressed on fret 5.'
    }
  },
  {
    id: 'grade7-hybrid-picking',
    number: 74,
    grade: 7,
    title: 'Hybrid picking: pick and fingers together',
    subtitle: 'A simple pattern on open Em',
    kicker: 'Grade 7',
    minutes: 9,
    intro: `Hybrid picking uses the pick and your fingers together. The pick plays some strings. The fingers of your picking hand pluck other strings. Start with a simple pattern on Em. ${FINGERS}`,
    steps: [
      {
        title: 'Hold pick and Em',
        text: 'Hold Em. Keep the pick between your thumb and index finger of your picking hand. Let your middle finger rest near the A string and your ring finger near the D string. Pluck the thick E string with the pick. Do it 4 times.',
        diagrams: ['Em'],
        pattern: { label: 'Pick the low E', items: ['Pick E string', 'Pick E string', 'Pick E string', 'Pick E string'] },
        smallHands: 'Keep your picking hand loose. The fingers can curl a little toward the strings.',
        lefty: 'Your left hand holds the pick and plucks with its fingers. Your right hand holds Em.',
        ifHard: 'Pick the thick E string 4 times slowly. Let your fingers rest.'
      },
      {
        title: 'Pick, finger, finger',
        text: 'Pick the thick E string with the pick. Then pluck the A string with your middle finger. Then pluck the D string with your ring finger. Let each note ring. Count 1, 2, 3, 4 and rest on 4. Do it 4 times slowly.',
        pattern: { label: 'Pick and fingers', items: ['Pick E', 'Pluck A with middle finger', 'Pluck D with ring finger', 'Rest'] },
        tab: { label: 'TAB: pick and fingers on Em', lines: ['E |--0-----------|', 'A |-----2--------|', 'D |--------2-----|', '   pick finger finger'] },
        smallHands: 'Use the tips of your picking-hand fingers. Small moves are enough.',
        lefty: 'Your left hand picks with the pick, then plucks with the middle and ring fingers. Your right hand holds Em.',
        ifHard: 'Pick the E string, then pluck the A string only. Add D when it feels easy.'
      },
      {
        title: 'Add a pick in the middle',
        text: 'Now use the pick again in the middle: pick the thick E string, pluck the A string with your middle finger, pick the D string, then pluck the G string with your ring finger. Count 1, 2, 3, 4. Do it 4 times slowly.',
        diagrams: ['Em'],
        pattern: { label: 'Hybrid pattern on Em', items: ['Pick E', 'Finger A', 'Pick D', 'Finger G'] },
        tab: { label: 'TAB: hybrid pattern on Em', lines: ['E |--0----------------|', 'A |------2------------|', 'D |----------2--------|', 'G |--------------0----|', '   pick  finger pick finger'] },
        smallHands: 'Let the pick and fingers work as a team. Do not tense your hand.',
        lefty: 'Your left hand does the pick and finger plucks. Your right hand holds Em still.',
        ifHard: 'Do pick E, finger A, pick D only. Add the G string later.'
      },
      {
        title: 'Play at 60 and 70 BPM',
        text: 'Play the 4-note hybrid pattern 4 times at 60 BPM. Rest. Play it 4 times at 70 BPM. Keep your picking hand loose. Let the pick and fingers do small moves. If a finger misses, slow down and try again.',
        pattern: { label: 'Hybrid speed ladder', items: ['60 BPM: 4 times', 'Rest', '70 BPM: 4 times'] },
        link: { label: 'Open Metronome', href: '#/tools/metronome' },
        smallHands: 'Keep your shoulder low. Shake out your hand between rounds.',
        lefty: 'Your left hand picks the pattern. Keep your wrist relaxed.',
        ifHard: 'Stay at 60 BPM. Play the pattern 2 times cleanly.'
      },
      {
        title: 'Try this with C',
        text: 'Hold C. Use the same idea: pick the A string at fret 3, pluck the D string with your middle finger, pick the G string open, then pluck the B string at fret 1 with your ring finger. Do it 4 times slowly.',
        diagrams: ['C'],
        pattern: { label: 'Hybrid pattern on C', items: ['Pick A 3', 'Finger D 2', 'Pick G 0', 'Finger B 1'] },
        tab: { label: 'TAB: hybrid pattern on C', lines: ['A |--3----------------|', 'D |------2------------|', 'G |----------0--------|', 'B |--------------1----|', '   pick  finger pick finger'] },
        smallHands: 'Move your whole fretting hand to C first. Keep the picking hand loose.',
        lefty: 'Your left hand picks with the pick and fingers. Your right hand moves to C.',
        ifHard: 'Try C with just pick A and finger D. That is a good start.'
      }
    ],
    drill: {
      title: 'Hybrid loop',
      bpm: '60 → 70 BPM',
      goal: 'Pass check: play the 4-note Em hybrid pattern 4 times at 60 BPM, then 4 times at 70 BPM. Do 3 rounds in 2 minutes.',
      seconds: 120,
      target: 3,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Pick the low string. Use your middle and ring fingers for the higher strings. Keep your hand loose.'
    }
  },
  {
    id: 'grade7-band-time',
    number: 75,
    grade: 7,
    title: 'Playing in a band: keep time and count',
    subtitle: 'Hold the beat and count rests',
    kicker: 'Grade 7',
    minutes: 9,
    intro: `In a band, everyone must keep the same beat. Other players may be loud or fast. Your job is to hold your part steady and count your rests. A rest is a beat or a bar where you do not play. ${FINGERS}`,
    steps: [
      {
        title: 'Tap the beat',
        text: 'Hold E5. Tap your foot on each beat: 1, 2, 3, 4. Count out loud. Strum E5 on beat 1 only, then let it ring for beats 2, 3 and 4. Do not speed up. For the Mic check, hold E5.',
        diagrams: ['E5'],
        listen: { kind: 'chord', chord: 'E5' },
        pattern: { label: 'One bar', items: ['Beat 1: E5 strum', 'Beat 2: count', 'Beat 3: count', 'Beat 4: count'] },
        smallHands: 'Keep your foot moving. Counting out loud helps you stay steady.',
        lefty: 'Your right hand holds E5. Your left hand strums once on beat 1.',
        ifHard: 'Count 1, 2, 3, 4 and clap on beat 1. Add the guitar when you are ready.'
      },
      {
        title: 'Count a 4-bar rest',
        text: 'A 4-bar rest means you do not play for 4 bars. Count each bar: Bar 1: 1-2-3-4. Bar 2: 2-2-3-4. Bar 3: 3-2-3-4. Bar 4: 4-2-3-4. On bar 5, play on beat 1. Say the bar number first so you do not lose your place.',
        pattern: { label: 'Count 4 bars of rest', items: ['Bar 1: 1-2-3-4', 'Bar 2: 2-2-3-4', 'Bar 3: 3-2-3-4', 'Bar 4: 4-2-3-4', 'Bar 5: PLAY'] },
        smallHands: 'Tap your foot on every beat. Count out loud.',
        lefty: 'Keep both hands resting during the rest. Count with your voice.',
        ifHard: 'Count just 2 bars of rest first. Then try 4 bars.'
      },
      {
        title: 'Enter after a rest',
        text: 'Set the metronome to 70 BPM. Play E5 on beat 1 of bar 1. Then rest for bars 2, 3 and 4. Count out loud. Enter with E5 on beat 1 of bar 5. Do it 4 times. Keep your foot tapping during the rest.',
        diagrams: ['E5'],
        pattern: { label: 'Play, rest, enter', items: ['Bar 1: E5 on beat 1', 'Bar 2: rest', 'Bar 3: rest', 'Bar 4: rest', 'Bar 5: E5 on beat 1'] },
        link: { label: 'Open Metronome', href: '#/tools/metronome' },
        smallHands: 'Do not stop your foot during the rest. The foot keeps the time.',
        lefty: 'Your left hand waits during the rest. Strum E5 when bar 5 starts.',
        ifHard: 'Play E5 on bar 1 and bar 3. Rest for one bar between them.'
      },
      {
        title: 'Play with someone else',
        text: 'Ask a friend or family member to clap a steady beat at 70 BPM. Or play with the metronome. Play E5 for bars 1 and 2, then G5 for bars 3 and 4. One strum on beat 1 of each bar. Keep your own count and stay with the click.',
        diagrams: ['E5', 'G5'],
        pattern: { label: 'Four-bar part', items: ['Bar 1: E5', 'Bar 2: E5', 'Bar 3: G5', 'Bar 4: G5'] },
        smallHands: 'Count out loud, even if the other person is loud.',
        lefty: 'Your right hand changes from E5 to G5. Your left hand strums once on beat 1.',
        ifHard: 'Play E5 for all 4 bars. Change chords later.'
      },
      {
        title: 'Try this: lock in',
        text: 'Play a 4-bar part: E5, E5, G5, G5. Then rest for 4 bars. Then play the part again. Count every bar out loud. Try it at 70 BPM, then at 80 BPM. If you miss a note, do not stop. Keep counting and join on the next beat.',
        pattern: { label: 'Band form', items: ['Part: E5 E5 G5 G5', 'Rest 4 bars', 'Part: E5 E5 G5 G5'] },
        link: { label: 'Open Metronome', href: '#/tools/metronome' },
        smallHands: 'Stay relaxed. Keep your foot tapping the whole time.',
        lefty: 'Your left hand keeps the strum steady. Do not rush when the rest ends.',
        ifHard: 'Play the part, then rest for 2 bars, then play it again.'
      }
    ],
    drill: {
      title: 'Band entry',
      bpm: '70 → 80 BPM',
      goal: 'Pass check: count 4 bars of rest and enter on bar 5 at 70 BPM. Then do it at 80 BPM. Do 3 rounds in 3 minutes.',
      seconds: 180,
      target: 3,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Count every bar out loud. Tap your foot. Keep going if you miss a note.'
    }
  },
  {
    id: 'grade7-write-riff',
    number: 76,
    grade: 7,
    title: 'Write your own riff',
    subtitle: 'A 4-bar riff with power chords and palm mutes',
    kicker: 'Grade 7',
    minutes: 11,
    intro: `A riff is a short pattern of notes or chords that repeats. You can write your own 4-bar riff with power chords and palm mutes. Use 4 beats in each bar. Keep it simple. ${FINGERS}`,
    steps: [
      {
        title: 'Choose your chords',
        text: 'Pick 2 or 3 power chords. E5, G5 and A5 sound good together. E5 is home. Try starting on E5 and ending on E5. You do not need more chords to make a strong riff. For the Mic check, hold E5.',
        diagrams: ['E5', 'G5', 'A5'],
        listen: { kind: 'chord', chord: 'E5' },
        pattern: { label: 'Chord choices', items: ['E5', 'G5', 'A5'] },
        smallHands: 'Choose chords that feel good in your hand today.',
        lefty: 'Your right hand moves the power chord shapes. Your left hand strums them.',
        ifHard: 'Use just E5 and G5. Two chords are enough for a riff.'
      },
      {
        title: 'Choose a rhythm',
        text: 'Each bar has 4 beats. A chug is a palm-muted pick. A ring is a chord you let sound. Pick one rhythm for bar 1. Example: chug, chug, chug, rest. Say it out loud: chug, chug, chug, rest. Tap the beat with your foot.',
        pattern: { label: 'Rhythm choices', items: ['chug chug chug rest', 'chug chug rest chug', 'chug chug ring rest'] },
        smallHands: 'Say the rhythm out loud before you play it. Tap your foot on each beat.',
        lefty: 'Your left hand keeps the chugs short with a light palm touch near the bridge.',
        ifHard: 'Use chug, chug, rest, rest for bar 1. Simple is strong.'
      },
      {
        title: 'Build bars 1 and 2',
        text: 'Write bar 1 and bar 2 on paper. Put one chord or rest on each beat. Example: Bar 1: E5 chug, E5 chug, E5 chug, rest. Bar 2: E5 chug, E5 chug, G5 ring, rest. Play your 2 bars slowly at 60 BPM.',
        diagrams: ['E5', 'G5'],
        pattern: { label: 'Example bars 1 and 2', items: ['Bar 1: E5 chug, E5 chug, E5 chug, rest', 'Bar 2: E5 chug, E5 chug, G5 ring, rest'] },
        smallHands: 'Keep the rhythm simple. Write the beats in big letters.',
        lefty: 'Your right hand holds E5 and G5. Your left hand chugs or lets the chord ring.',
        ifHard: 'Play bar 1 only. Write bar 2 tomorrow.'
      },
      {
        title: 'Add bars 3 and 4',
        text: 'Now write bars 3 and 4. Add one new chord in bar 3. End on E5 in bar 4. Example: Bar 3: A5 chug, A5 chug, G5 ring, rest. Bar 4: E5 chug, E5 chug, E5 chug, rest. Play all 4 bars at 60 BPM.',
        diagrams: ['E5', 'G5', 'A5'],
        pattern: { label: 'Example 4-bar riff', items: ['Bar 1: E5, E5, E5, rest', 'Bar 2: E5, E5, G5 ring, rest', 'Bar 3: A5, A5, G5 ring, rest', 'Bar 4: E5, E5, E5, rest'] },
        smallHands: 'Rest your hand between tries. Keep your wrist loose.',
        lefty: 'Your right hand moves between E5, G5 and A5. Your left hand plays the rhythm.',
        ifHard: 'Use only E5 in bars 3 and 4. One chord can still sound strong.'
      },
      {
        title: 'Try this: riff worksheet',
        text: 'Copy this worksheet on paper. Fill in each beat with a chord and chug, or with rest. Then play your riff 3 times without stopping. Play it at 60 BPM, then at 70 BPM. Ask a friend to clap along.',
        pattern: { label: 'Riff worksheet', items: ['Bar 1: 4 beats', 'Bar 2: 4 beats', 'Bar 3: 4 beats', 'Bar 4: 4 beats'] },
        tab: { label: 'Worksheet: fill in your 4-bar riff', lines: ['Bar 1 | ____ | ____ |', '      | ____ | ____ |', 'Bar 2 | ____ | ____ |', '      | ____ | ____ |', 'Bar 3 | ____ | ____ |', '      | ____ | ____ |', 'Bar 4 | ____ | ____ |', '      | ____ | ____ |'] },
        smallHands: 'Use short words in the boxes: chug, ring or rest.',
        lefty: 'Your right hand plays the chords you wrote. Your left hand keeps the beat.',
        ifHard: 'Write just 2 bars. Play them 3 times slowly.'
      }
    ],
    drill: {
      title: 'Riff writer',
      bpm: '60 → 70 BPM',
      goal: 'Pass check: play your own 4-bar riff 3 times at 60 BPM, then 3 times at 70 BPM. Do 3 rounds in 3 minutes.',
      seconds: 180,
      target: 3,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Use 2 or 3 power chords. Add palm-muted chugs and one rest. Keep the beat steady.'
    }
  },
  {
    id: 'grade7-learn-by-ear',
    number: 77,
    grade: 7,
    title: 'Learning by ear: find a riff',
    subtitle: 'Listen, hum and test notes on one string',
    kicker: 'Grade 7',
    minutes: 10,
    intro: `Learning by ear means finding a riff without TAB. You listen, hum, and test notes on the guitar. Go one note at a time. Start with a simple 4-note riff on one string. ${FINGERS}`,
    steps: [
      {
        title: 'Pick one string',
        text: 'Use the G string (string 3). Pluck it open. Listen to the note. Hum it. That is your starting note. Do not press any fret yet. Pluck it 4 times slowly. For the Mic check, play the open G string.',
        pattern: { label: 'Starting note', items: ['G string open', 'Hum it', 'Pluck 4 times'] },
        listen: { kind: 'note', midi: 55, name: 'G3', label: 'G', string: 3, fret: 0 },
        smallHands: 'Rest your thumb T behind the neck. You do not need to press a string yet.',
        lefty: 'Your left hand plucks the open G string. Your right hand stays relaxed.',
        ifHard: 'Pluck the open G string 2 times and hum the note.'
      },
      {
        title: 'Find the first note',
        text: 'Think of a short riff. For this lesson, use the example: open G, then 3, then 5, then 3. Play the open G string. Then try fret 3. Listen. Does it sound higher or lower than the note in your head? Move one fret at a time until it matches. Do not rush.',
        pattern: { label: 'Step by step', items: ['Step 1: open G', 'Step 2: try fret 3', 'Listen and compare'] },
        tab: { label: 'TAB: example riff on G string', lines: ['G |--0--3--5--3--|'] },
        smallHands: 'Use finger 1 for fret 3. Keep your fingers close to the strings.',
        lefty: 'Your right hand presses fret 3. Your left hand plucks the string.',
        ifHard: 'Find just the open G and fret 3. That is a good start.'
      },
      {
        title: 'Find the next notes',
        text: 'Keep the open G as your home note. Try fret 5 after fret 3. Listen: the note goes higher. Then try fret 3 again. The example riff is 0, 3, 5, 3. Play each note on one beat at 60 BPM. Say the fret numbers out loud.',
        pattern: { label: 'Example riff', items: ['G 0', 'G 3', 'G 5', 'G 3'] },
        tab: { label: 'TAB: example riff on G string', lines: ['e |----------------|', 'B |----------------|', 'G |--0--3--5--3----|', 'D |----------------|', 'A |----------------|', 'E |----------------|'] },
        smallHands: 'Use finger 1 for fret 3 and finger 3 for fret 5. Keep your hand in one spot.',
        lefty: 'Your right hand moves along the G string. Your left hand picks each note.',
        ifHard: 'Play 0, 3, 5 only. Add the last 3 later.'
      },
      {
        title: 'Play from memory',
        text: 'Play the 4-note riff 4 times slowly. If one note sounds wrong, stop and test the frets around it. Compare high and low. When it sounds right, play it again without looking at the TAB. Try to remember the sound in your head.',
        pattern: { label: 'Play from memory', items: ['0', '3', '5', '3', 'Rest', '0', '3', '5', '3'] },
        smallHands: 'Say the fret numbers before you play. Then try without looking.',
        lefty: 'Your left hand keeps picking. Your right hand finds each fret by sound.',
        ifHard: 'Play just 0 and 3 from memory. Add the other notes later.'
      },
      {
        title: 'Try this: riff at 60 and 70 BPM',
        text: 'Play your riff 4 times at 60 BPM. Then try 4 times at 70 BPM. After this lesson, open Riff Course and try Smoke on the Water. It uses the same G string. Find each note by ear first, then check the lesson.',
        pattern: { label: 'Try this', items: ['60 BPM: 4 times', '70 BPM: 4 times'] },
        link: { label: 'Open Riff Course: Smoke on the Water', href: '#/riff/smoke-on-the-water' },
        smallHands: 'Rest your hands between speeds. Enjoy finding the notes yourself.',
        lefty: 'Your right hand finds the frets. Your left hand keeps the pick moving.',
        ifHard: 'Stay at 60 BPM and play the riff 2 times. That is a real win.'
      }
    ],
    drill: {
      title: 'By-ear riff',
      bpm: '60 → 70 BPM',
      goal: 'Pass check: find and play the 4-note G string example riff from memory at 60 BPM, then at 70 BPM. Do 3 rounds in 2 minutes.',
      seconds: 120,
      target: 3,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Go one note at a time. Listen, hum, then test the frets.'
    }
  }
];
