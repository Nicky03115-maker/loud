// Grade 6 lessons: rock and metal skills. Power chords, palm muting, barre
// chords, the A minor pentatonic box, hammer-ons, pull-offs, down picking,
// bends, slides, lead over a vamp, song charts, metronome speed and a full song.
// Same lesson shape as the lessons in data.js. No lyrics. No microphone needed.

const B6_BM = {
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

const FINGERS = 'Finger labels: T is your thumb, 1 is your index finger, 2 is your middle finger, 3 is your ring finger, and 4 is your pinky. Your right hand frets and your left hand strums.';

export const GRADE6_LESSONS = [
  {
    id: 'grade6-power-chords',
    number: 53,
    grade: 6,
    title: 'Power chords: two fingers, big sound',
    subtitle: 'Move one shape up the low strings',
    kicker: 'Grade 6',
    minutes: 9,
    intro: `A power chord has 2 notes: the root and the fifth. The root is the lowest note. You can move the same shape up the neck to make new chords. ${FINGERS}`,
    steps: [
      {
        title: 'Check E5',
        text: 'Hold E5. Keep the thick E string open. Finger 1 goes on the A string at fret 2. Finger 3 goes on the D string at fret 2. Play only strings E, A and D. Do not play the thin strings. For the Mic check, hold E5.',
        diagrams: ['E5'],
        listen: { kind: 'chord', chord: 'E5' },
        smallHands: 'Use fingers 1 and 3. You do not need your pinky. Keep your thumb T behind the neck.',
        lefty: 'Your right hand holds the shape. Your left hand picks only the 3 thickest strings.',
        ifHard: 'Play the open thick E string only. Add finger 1 and finger 3 when it feels easy.'
      },
      {
        title: 'Move on the thick E string',
        text: 'Keep the same shape. Move your whole hand up the neck. Fret 1 is F5. Fret 2 is F#5. Fret 3 is G5. Move your hand, not just one finger. Play only strings E, A and D. For the Mic check, play F5 then G5.',
        diagrams: ['F5', 'F#5', 'G5'],
        listen: { kind: 'change', chords: ['F5', 'G5'] },
        smallHands: 'Move your whole hand as one piece. Do not stretch your fingers.',
        lefty: 'Your right hand slides up the neck. Keep your left hand loose and pick the low strings.',
        ifHard: 'Play F5 and G5 only. Rest between each chord.'
      },
      {
        title: 'Move to the A string',
        text: 'Now put your root on the A string. A5 has the A string open, finger 1 on the D string at fret 2, and finger 3 on the G string at fret 2. Move that same shape up to fret 2 for B5 and fret 3 for C5. Skip the thick E string. For the Mic check, play A5 then C5.',
        diagrams: ['A5', 'B5', 'C5'],
        listen: { kind: 'change', chords: ['A5', 'C5'] },
        smallHands: 'Use fingers 1 and 3. Keep them close together.',
        lefty: 'Your right hand moves to the A string. Your left hand picks only strings A, D and G.',
        ifHard: 'Play A5 and C5 only. Play each chord 4 times.'
      },
      {
        title: 'Keep the thin strings quiet',
        text: 'A power chord can sound messy if the thin strings ring. Let finger 1 touch the thin strings with a light flat touch. Do not press them down onto the frets. You can also rest your left palm near the bridge. Play E5, then G5, then A5. Listen for clean low chords. For the Mic check, play E5 then G5.',
        diagrams: ['E5', 'G5', 'A5'],
        listen: { kind: 'change', chords: ['E5', 'G5'] },
        smallHands: 'A light touch stops the thin strings. Do not press hard.',
        lefty: 'Your left palm can rest on the thin strings near the bridge. Your right hand does the fretting.',
        ifHard: 'Play E5 only. Listen for any extra thin string noise.'
      },
      {
        title: 'Try this: power chord lap',
        text: 'Play E5, F5, G5, A5, B5, C5, G5, E5. Say each name before you play it. Keep only the 3 chord strings ringing. Play the lap slowly 3 times. Rest your hand between laps.',
        pattern: { label: 'Try this', items: ['E5', 'F5', 'G5', 'A5', 'B5', 'C5', 'G5', 'E5'] },
        smallHands: 'Move your whole hand. Keep your wrist loose and your thumb T behind the neck.',
        lefty: 'Your left hand keeps the pick moving. Change chords with your right hand.',
        ifHard: 'Play E5, F5, G5, E5 only. That is a good start.'
      }
    ],
    drill: {
      title: 'Power chord lap',
      goal: 'Pass check: play E5, F5, G5, A5, B5, C5, G5, E5 cleanly 3 times in 2 minutes.',
      seconds: 120,
      target: 3,
      unit: 'laps',
      tapLabel: '+1 LAP',
      tip: 'Use fingers 1 and 3. Keep only the 3 chord strings ringing.'
    }
  },
  {
    id: 'grade6-palm-mute-metal',
    number: 54,
    grade: 6,
    title: 'Palm muting: the metal chug',
    subtitle: 'Short, tight notes with a light palm',
    kicker: 'Grade 6',
    minutes: 8,
    intro: `Palm muting makes a short, tight sound. Rest the edge of your picking hand on the strings near the bridge. It is the main sound in metal rhythm guitar. ${FINGERS}`,
    steps: [
      {
        title: 'Find the chug spot',
        text: 'Hold E5 with your right hand. Rest the edge of your left palm on the strings near the bridge. Pick the low strings. The sound is short and tight. If the sound is dead, move your palm a little closer to the bridge. Do it 4 times. For the Mic check, hold E5.',
        diagrams: ['E5'],
        listen: { kind: 'chord', chord: 'E5' },
        smallHands: 'Rest your palm lightly. Do not press the strings down onto the frets.',
        lefty: 'Your left palm does the mute near the bridge. Your right hand holds the shape.',
        ifHard: 'Move your palm closer to the bridge. It will mute less.'
      },
      {
        title: 'Eight chugs',
        text: 'Hold E5. Play 8 short chugs. Pick down each time. Count 1 and 2 and 3 and 4 and. Keep the beat slow and even. Do not lift your palm. Do it 2 times.',
        diagrams: ['E5'],
        pattern: { label: 'Eight chugs', items: ['Chug 1', 'Chug 2', 'Chug 3', 'Chug 4', 'Chug 5', 'Chug 6', 'Chug 7', 'Chug 8'] },
        smallHands: 'Use a small wrist move. Count out loud and tap your foot.',
        lefty: 'Your left hand picks each down stroke. Keep your wrist loose.',
        ifHard: 'Play 4 chugs, then rest. Do it again.'
      },
      {
        title: 'Accent beat 1',
        text: 'Play 4 chugs in a bar and 4 more in the next bar. Make the first chug of each bar loud. Pick it a little harder and lift your palm a tiny bit. Keep the other chugs soft. Say LOUD, soft, soft, soft.',
        pattern: { label: 'Accent chugs', items: ['LOUD', 'soft', 'soft', 'soft', 'LOUD', 'soft', 'soft', 'soft'] },
        smallHands: 'Keep your shoulder down. Use a small move, not a big swing.',
        lefty: 'Your left hand does the loud and soft chugs. Your right hand stays on E5.',
        ifHard: 'Make all 8 chugs the same. Add the loud one later.'
      },
      {
        title: 'Chug and move',
        text: 'Play 4 chugs on E5. Then move your right hand to G5 and play 4 chugs. Keep your left palm near the bridge when you move. For the Mic check, play E5 then G5.',
        diagrams: ['E5', 'G5'],
        listen: { kind: 'change', chords: ['E5', 'G5'] },
        pattern: { label: 'Chug and move', items: ['E5 chug', 'E5 chug', 'E5 chug', 'E5 chug', 'G5 chug', 'G5 chug', 'G5 chug', 'G5 chug'] },
        smallHands: 'Move your whole right hand. Do not stretch your fingers.',
        lefty: 'Your right hand moves the chord. Your left palm stays near the bridge.',
        ifHard: 'Play E5 chugs only. Add G5 when they stay tight.'
      },
      {
        title: 'Try this: metal groove',
        text: 'Play E5 chug 3 times, then rest. Play G5 chug 3 times, then rest. Count 1, 2, 3, rest. Do the groove slowly 4 times. Keep the sound short and tight.',
        pattern: { label: 'Try this', items: ['E5 chug', 'E5 chug', 'E5 chug', 'Rest', 'G5 chug', 'G5 chug', 'G5 chug', 'Rest'] },
        smallHands: 'Relax your shoulder. A light palm mute sounds best.',
        lefty: 'Your left hand controls the mute and the rest. Lift it a little on the rest.',
        ifHard: 'Play 2 chugs, then rest. That is enough for today.'
      }
    ],
    drill: {
      title: 'Chug machine',
      goal: 'Pass check: play the 8-beat metal groove 4 times cleanly in 2 minutes.',
      seconds: 120,
      target: 4,
      unit: 'grooves',
      tapLabel: '+1 GROOVE',
      tip: 'Light palm near the bridge. Lift it a little for the loud chug.'
    }
  },
  {
    id: 'grade6-barre-f-bm',
    number: 55,
    grade: 6,
    title: 'Barre chords: F and B minor',
    subtitle: 'Small-hand tips for two big shapes',
    kicker: 'Grade 6',
    minutes: 9,
    intro: `A barre chord uses finger 1 to press several strings at once. F and B minor are the two shapes you will use most. Go slowly and rest your hand. ${FINGERS}`,
    steps: [
      {
        title: 'Check Full F',
        text: 'Finger 1 lies across all 6 strings at fret 1. Finger 2 goes on the G string at fret 2. Finger 3 goes on the A string at fret 3. Finger 4 goes on the D string at fret 3. Strum all 6 strings. For the Mic check, hold F.',
        diagrams: ['F'],
        listen: { kind: 'chord', chord: 'F' },
        smallHands: 'Use the side of finger 1, not the soft pad. Keep your thumb T behind the neck.',
        lefty: 'Your right index finger does the barre. Use the side of the finger. Turn on left-handed mode so the diagram matches your guitar.',
        ifHard: 'Use Easy F for songs. Hold Full F for 3 seconds, then rest.'
      },
      {
        title: 'Check B minor',
        text: 'Finger 1 lies across 5 strings at fret 2. Skip the thick E string. Finger 2 goes on the B string at fret 3. Finger 3 goes on the D string at fret 4. Finger 4 goes on the G string at fret 4. Strum from the A string down. For the Mic check, hold Bm.',
        diagrams: [B6_BM],
        listen: { kind: 'chord', chord: 'Bm' },
        smallHands: 'Use Easy Bm if the full barre feels too big. It uses only the 4 thinnest strings.',
        lefty: 'Your right index finger does the barre. Your left hand strums from the A string down.',
        ifHard: 'Hold the Easy Bm shape. Play the full shape for 3 seconds only.'
      },
      {
        title: 'Small-hand helpers',
        text: 'Move your wrist forward a little. Press near the fret bar, not in the middle of the gap. Keep your thumb T loose behind the neck. Hold F for 4 seconds, then rest for 8 seconds. Do the same with Bm. Stop if your hand feels sore.',
        diagrams: ['F', B6_BM],
        pattern: { label: 'Hold and rest', items: ['Hold F 4s', 'Rest 8s', 'Hold Bm 4s', 'Rest 8s'] },
        smallHands: 'Use the side of finger 1. Rest your hand between holds. Strength comes from short holds, not hard squeezing.',
        lefty: 'Your right hand does the holds. Shake it out during the rest.',
        ifHard: 'Hold each chord for 2 seconds. Rest longer.'
      },
      {
        title: 'F to Bm slow swap',
        text: 'Play F, rest, then Bm, rest. Do 4 slow rounds. Move your whole hand. Do not stretch your fingers. For the Mic check, play F then Bm.',
        diagrams: ['F', B6_BM],
        listen: { kind: 'change', chords: ['F', 'Bm'] },
        smallHands: 'Move your hand as one piece. Keep your fingers close to the strings.',
        lefty: 'Your right hand moves the barre shape. Your left hand strums on the beat.',
        ifHard: 'Play F only today. Add Bm when your hand feels ready.'
      },
      {
        title: 'Try this: barre swap',
        text: 'Play F twice, rest, then Bm twice, rest. Do 4 slow rounds. Let each chord ring for a second. If your hand feels sore, stop and rest. That is good practice.',
        pattern: { label: 'Try this', items: ['F strum', 'F strum', 'Rest', 'Bm strum', 'Bm strum', 'Rest'] },
        smallHands: 'Rest after every round. Small rests keep your hand fresh.',
        lefty: 'Keep your right thumb light behind the neck. Let the side of finger 1 do the work.',
        ifHard: 'Play F twice, then rest. Add Bm tomorrow.'
      }
    ],
    drill: {
      title: 'Barre swap',
      goal: 'Pass check: play F then Bm cleanly 4 times in 3 minutes.',
      seconds: 180,
      target: 4,
      unit: 'swaps',
      tapLabel: '+1 SWAP',
      tip: 'Use the side of finger 1. Rest between swaps if your hand feels sore.'
    }
  },
  {
    id: 'grade6-pentatonic-box1',
    number: 56,
    grade: 6,
    title: 'A minor pentatonic: box 1',
    subtitle: 'Five notes that fit rock and metal',
    kicker: 'Grade 6',
    minutes: 9,
    intro: `The pentatonic scale has 5 notes. Box 1 for A minor sits at frets 5, 7 and 8. The notes are A, C, D, E and G. These notes fit many rock and metal songs. ${FINGERS}`,
    steps: [
      {
        title: 'Find box 1',
        text: 'Box 1 uses frets 5, 7 and 8. Put finger 1 on fret 5 and finger 3 on fret 7. On the B and thin e strings, use finger 4 on fret 8. The notes from the thick E string to the thin e string are: E 5, E 8, A 5, A 7, D 5, D 7, G 5, G 7, B 5, B 8, e 5, e 8. Keep your hand in one spot.',
        pattern: { label: 'Box 1', items: ['E 5', 'E 8', 'A 5', 'A 7', 'D 5', 'D 7', 'G 5', 'G 7', 'B 5', 'B 8', 'e 5', 'e 8'] },
        smallHands: 'Use fingers 1 and 3 for frets 5 and 7. Keep your thumb T behind the neck.',
        lefty: 'Your right hand makes the shape. Your left hand picks the notes.',
        ifHard: 'Start with the thick E and A strings only: E 5, E 8, A 5, A 7.'
      },
      {
        title: 'Find the root A',
        text: 'The root note of this box is A. Play A on the thick E string at fret 5. Then play A on the thin e string at fret 5. Those two notes are the same name in two places. Play them 4 times slowly. For the Mic check, hold A on the thick E string at fret 5.',
        pattern: { label: 'Root notes', items: ['E 5', 'e 5', 'E 5', 'e 5'] },
        listen: { kind: 'note', midi: 45, name: 'A2', label: 'A', string: 6, fret: 5 },
        smallHands: 'Use finger 1 for fret 5. Keep your wrist loose.',
        lefty: 'Your right hand presses both root notes with finger 1.',
        ifHard: 'Play the A on the thick E string only. Then find it on the thin e string.'
      },
      {
        title: 'Climb up',
        text: 'Play up the box one note at a time. Say the string and fret as you play. Use a slow, even beat. E 5, E 8, A 5, A 7, D 5, D 7, G 5, G 7, B 5, B 8, e 5, e 8. Do it 2 times.',
        pattern: { label: 'Climb up', items: ['E 5', 'E 8', 'A 5', 'A 7', 'D 5', 'D 7', 'G 5', 'G 7', 'B 5', 'B 8', 'e 5', 'e 8'] },
        smallHands: 'Keep your fingers close to the strings. Small moves are enough.',
        lefty: 'Your left hand picks each note. Keep the pick moving down and up.',
        ifHard: 'Climb the thick E, A and D strings only.'
      },
      {
        title: 'Climb down',
        text: 'Now play the same notes down the box: e 8, e 5, B 8, B 5, G 7, G 5, D 7, D 5, A 7, A 5, E 8, E 5. Keep your hand in one spot. Do it 2 times. For the Mic check, hold A on the D string at fret 7.',
        pattern: { label: 'Climb down', items: ['e 8', 'e 5', 'B 8', 'B 5', 'G 7', 'G 5', 'D 7', 'D 5', 'A 7', 'A 5', 'E 8', 'E 5'] },
        listen: { kind: 'note', midi: 57, name: 'A3', label: 'A', string: 4, fret: 7 },
        smallHands: 'Use finger 4 only on fret 8. Keep it close to the string.',
        lefty: 'Listen for each note. Go slowly at first.',
        ifHard: 'Play the first 6 notes down only.'
      },
      {
        title: 'Try this: up and down',
        text: 'Play box 1 up, then down. Do that 2 times without stopping. Keep the beat slow and even. If a note sounds dull, press closer to the fret bar. Then rest your hand.',
        pattern: { label: 'Try this', items: ['Climb up', 'Climb down', 'Climb up', 'Climb down'] },
        smallHands: 'Keep your wrist forward and your thumb T loose behind the neck.',
        lefty: 'Your right hand stays in the box. Your left hand keeps the pick moving.',
        ifHard: 'Play up and down on the thick E and A strings only.'
      }
    ],
    drill: {
      title: 'Box 1 ladder',
      goal: 'Pass check: play box 1 up and down 4 times in 2 minutes.',
      seconds: 120,
      target: 4,
      unit: 'climbs',
      tapLabel: '+1 CLIMB',
      tip: 'Use fingers 1, 3 and 4. Keep your hand in one spot.'
    }
  },
  {
    id: 'grade6-hammer-pull',
    number: 57,
    grade: 6,
    title: 'Hammer-ons and pull-offs: fast and clean',
    subtitle: 'More notes with one pick stroke',
    kicker: 'Grade 6',
    minutes: 8,
    intro: `A hammer-on sounds a note when your fretting finger lands on a fret. A pull-off sounds a note when that finger flicks off the string. They let you play fast runs with fewer pick strokes. ${FINGERS}`,
    steps: [
      {
        title: 'Clean hammer-on',
        text: 'Put finger 1 on the A string at fret 5. Pick it. Then hammer finger 3 onto the A string at fret 7. Sound the note with finger 3 only. Do not pick again. Do it 4 times slowly. For the Mic check, hold the E on the A string at fret 7.',
        pattern: { label: 'Hammer on', items: ['Pick A 5', 'Hammer A 7', 'Pick A 5', 'Hammer A 7'] },
        listen: { kind: 'note', midi: 52, name: 'E3', label: 'E', string: 5, fret: 7 },
        smallHands: 'Use your fingertip. Keep your thumb T behind the neck.',
        lefty: 'Hammer with your right hand finger 3. Keep your left hand ready to pick.',
        ifHard: 'Pick both notes with the pick first. Then try the hammer-on.'
      },
      {
        title: 'Clean pull-off',
        text: 'Hold finger 1 on the A string at fret 5. Put finger 3 on fret 7. Pick fret 7. Pull finger 3 off the string with a small flick. The note at fret 5 sounds. Do it 4 times slowly.',
        pattern: { label: 'Pull off', items: ['Pick A 7', 'Pull to A 5', 'Pick A 7', 'Pull to A 5'] },
        smallHands: 'Pull with a small flick. Do not lift your whole hand.',
        lefty: 'Use your right ring finger to pull off. Keep the fingertip on the string.',
        ifHard: 'Pull off slowly. You can pick the lower note if it sounds quiet.'
      },
      {
        title: 'Move to the D string',
        text: 'Move to the D string. Put finger 1 at fret 5 and finger 3 at fret 7. Pick fret 5, hammer fret 7, then pull back to fret 5. Do it 4 times. Then play the same pair on the G string at frets 5 and 7. Keep the notes even.',
        pattern: { label: 'D string pair', items: ['Pick D 5', 'Hammer D 7', 'Pull to D 5'] },
        smallHands: 'Keep fingers 1 and 3 close together. Small hands can do this easily.',
        lefty: 'Your right hand stays in one spot on the D string. Use fingers 1 and 3.',
        ifHard: 'Do the hammer-on only today. Add the pull-off tomorrow.'
      },
      {
        title: 'Three-string lick',
        text: 'Play this lick slowly: A 5, A 7, A 5, D 5, D 7, D 5, G 5, G 7, G 5. Use one pick stroke at the start of each group of 3 notes. Count 1, 2, 3 for each string. Keep the notes clean and even.',
        pattern: { label: 'Hammer-pull lick', items: ['A 5', 'A 7', 'A 5', 'D 5', 'D 7', 'D 5', 'G 5', 'G 7', 'G 5'] },
        smallHands: 'Let your fingers stay close to the strings. Do not lift them high.',
        lefty: 'Say pick, hammer, pull for each group. Your left hand picks once per group.',
        ifHard: 'Play the A string group 4 times. Add the D string group later.'
      },
      {
        title: 'Try this: four clean licks',
        text: 'Play the 9-note lick 4 times without stopping. Listen for clear hammer-ons and pull-offs. If a note is quiet, hammer or pull a little firmer. Rest your hand after the 4 licks.',
        pattern: { label: 'Try this', items: ['Lick', 'Lick', 'Lick', 'Lick'] },
        smallHands: 'Shake out your hand after 4 licks. Small rests keep your fingers fast.',
        lefty: 'Keep your right hand loose. Let the fingers do the work.',
        ifHard: 'Play the lick 2 times slowly.'
      }
    ],
    drill: {
      title: 'Connected lick',
      goal: 'Pass check: play the three-string hammer-on and pull-off lick 4 times cleanly in 2 minutes.',
      seconds: 120,
      target: 4,
      unit: 'licks',
      tapLabel: '+1 LICK',
      tip: 'Hammer with a firm fingertip. Pull off with a small flick.'
    }
  },
  {
    id: 'grade6-down-picking',
    number: 58,
    grade: 6,
    title: 'Palm-muted down picking',
    subtitle: 'Build speed with short down strokes',
    kicker: 'Grade 6',
    minutes: 8,
    intro: `Down picking is the engine of metal rhythm. You pick every note with a down stroke only. Start slow and keep your wrist loose. ${FINGERS}`,
    steps: [
      {
        title: 'Down strokes only',
        text: 'Hold E5. Rest the edge of your left palm near the bridge for a short, tight sound. Pick down only. Do not pick up. Play 8 slow down strokes. Count 1 and 2 and 3 and 4 and. Keep each chug the same length. For the Mic check, hold E5.',
        diagrams: ['E5'],
        listen: { kind: 'chord', chord: 'E5' },
        pattern: { label: 'Down only', items: ['Down', 'Down', 'Down', 'Down', 'Down', 'Down', 'Down', 'Down'] },
        smallHands: 'Use a small wrist move. Do not swing your whole arm.',
        lefty: 'Your left hand picks each down stroke. Keep your wrist loose near the bridge.',
        ifHard: 'Play 4 down strokes, then rest. Do that 2 times.'
      },
      {
        title: 'Play with the metronome',
        text: 'Open the metronome and set it to 60 BPM. Pick one down stroke on each click. Play 8 clicks, then stop. Keep your palm near the bridge the whole time. If you miss a click, stop and start again on click 1.',
        link: { label: 'Open Metronome', href: '#/tools/metronome' },
        pattern: { label: 'Metronome at 60', items: ['1 down', '2 down', '3 down', '4 down', '1 down', '2 down', '3 down', '4 down'] },
        smallHands: 'Tap your foot on each click. Let the click set the speed.',
        lefty: 'Your left hand follows the click. Your right hand stays on E5.',
        ifHard: 'Play 4 clicks only. Rest, then play 4 more.'
      },
      {
        title: 'Stay relaxed',
        text: 'Check your hand before you go faster. Hold the pick with a light grip. Move from your wrist. Keep your shoulder low and your thumb T loose behind the neck. If your forearm burns, stop and rest. Speed comes from clean, relaxed practice.',
        smallHands: 'A light grip is faster than a hard grip. Shake out your hand if it feels tight.',
        lefty: 'Your left wrist does the work. Drop your left shoulder and keep it loose.',
        ifHard: 'Rest for one minute, then play 4 slow down strokes.'
      },
      {
        title: 'Add 5 BPM at a time',
        text: 'Play 8 clean down chugs at 60 BPM. Rest. Play 2 rounds in a row with no messy notes. Then set the metronome to 65 BPM and play 8 chugs. If it stays clean, try 70 BPM. Never jump more than 5 BPM at once.',
        pattern: { label: 'Speed ladder', items: ['60 BPM', '65 BPM', '70 BPM', '75 BPM'] },
        smallHands: 'Keep the same small wrist move at every speed.',
        lefty: 'Do not rush your left hand. Let the click carry you.',
        ifHard: 'Stay at 60 BPM today. Clean notes are better than fast messy notes.'
      },
      {
        title: 'Try this: down-pick ladder',
        text: 'Play 8 palm-muted down chugs at 60 BPM. If they are clean, play 8 at 65 BPM. If those are clean, play 8 at 70 BPM. Stop if your pick hand feels tight. Write down your top clean speed.',
        diagrams: ['E5'],
        pattern: { label: 'Try this', items: ['8 chugs at 60', '8 chugs at 65', '8 chugs at 70'] },
        smallHands: 'Keep your palm light near the bridge and your wrist loose.',
        lefty: 'Your left hand keeps the chugs even. Your right hand stays on E5.',
        ifHard: 'Do 4 chugs at 60 BPM. That is a good ladder for today.'
      }
    ],
    drill: {
      title: 'Down-pick ladder',
      goal: 'Pass check: play 8 palm-muted down chugs at 60 BPM, then 8 at 65 BPM. Do 3 ladders in 2 minutes.',
      seconds: 120,
      target: 3,
      unit: 'ladders',
      tapLabel: '+1 LADDER',
      tip: 'Loose wrist, light grip. Add only 5 BPM when the notes stay clean.'
    }
  },
  {
    id: 'grade6-bends',
    number: 59,
    grade: 6,
    title: 'String bending: half step and full step',
    subtitle: 'Make a note rise by one or two frets',
    kicker: 'Grade 6',
    minutes: 10,
    intro: `A bend pushes the string to make the note higher. A half-step bend goes up one fret. A full-step bend goes up two frets. Steel strings are tight, so use your wrist and rest your hand. ${FINGERS}`,
    steps: [
      {
        title: 'Bend with your wrist',
        text: 'Put finger 1 on the G string at fret 2. That note is A. Pick it and push the string sideways with your wrist. Do not squeeze with your thumb T. Stop if your finger hurts. Do 3 small pushes and rest.',
        listen: { kind: 'note', midi: 57, name: 'A3', label: 'A', string: 3, fret: 2 },
        smallHands: 'Use your wrist and whole hand. Keep your thumb T behind the neck.',
        lefty: 'Your right hand pushes the string with the wrist. Your left hand picks the note and lets it ring.',
        ifHard: 'Push just a little. You do not need a big bend at first.'
      },
      {
        title: 'Half-step bend',
        text: 'First play the G string at fret 3. Listen to that note. That is B flat. Now put finger 1 on the G string at fret 2 and pick it. Bend the string until it sounds like fret 3. That is a half-step bend: one fret higher. Then let it down slowly. Do it 4 times.',
        pattern: { label: 'Half-step bend', items: ['Pick G 3', 'Pick G 2', 'Bend to match G 3', 'Release slow'] },
        smallHands: 'Use two fingers on the same string if it feels easier. Stop if your hand is sore.',
        lefty: 'Your right hand bends the string. You can bend on the B or thin e string if it feels easier.',
        ifHard: 'Play G 3 and listen. Then push G 2 a tiny bit. That is enough.'
      },
      {
        title: 'Full-step bend',
        text: 'First play the G string at fret 4. Listen to that note. That is B. Now put finger 1 on the G string at fret 2 and pick it. Bend the string until it sounds like fret 4. That is a full-step bend: two frets higher. It needs more push. Do it 3 times slowly and rest.',
        pattern: { label: 'Full-step bend', items: ['Pick G 4', 'Pick G 2', 'Bend to match G 4', 'Release slow'] },
        smallHands: 'Keep your finger on the string. Use your wrist, not just your fingers.',
        lefty: 'Your right hand does the push. Keep your right shoulder loose. Rest after 3 bends.',
        ifHard: 'Do the half-step bend only today. A full-step bend can wait.'
      },
      {
        title: 'Use support fingers',
        text: 'Put finger 1 on the G string at fret 2. Add finger 2 on the same string at fret 3 and finger 3 on the same string at fret 4. All 3 fingers push the string together. The note is still A because finger 1 is closest to the head. Small hands can use just 2 fingers on the same string.',
        smallHands: 'Two fingers on the same string are enough. Add the third finger when your hand feels strong.',
        lefty: 'Use your right fingers 1, 2 and 3 on the same string. Bend with the wrist.',
        ifHard: 'Keep one finger on G 2. Use it only. That is fine.'
      },
      {
        title: 'Try this: match the note',
        text: 'Pick G 4, then bend G 2 up to match it and let it down slowly. Do that 3 times. Then pick G 3, then bend G 2 up to match it and let it down slowly. Do that 3 times. Rest your hand between each set.',
        pattern: { label: 'Try this', items: ['G 2 half-step bend', 'Release', 'G 2 full-step bend', 'Release', 'Rest'] },
        smallHands: 'Keep your thumb T loose. Rest your hand after each set of 3 bends.',
        lefty: 'Your right hand bends the string. Put your guitar on your lap if it feels easier.',
        ifHard: 'Do 3 half-step bends only. Rest, then stop for today.'
      }
    ],
    drill: {
      title: 'Bend match',
      goal: 'Pass check: play 4 clean half-step bends and 4 clean full-step bends in 3 minutes.',
      seconds: 180,
      target: 8,
      unit: 'clean bends',
      tapLabel: '+1 CLEAN BEND',
      tip: 'Use your wrist. Match the target note. Stop if your hand feels sore.'
    }
  },
  {
    id: 'grade6-slides',
    number: 60,
    grade: 6,
    title: 'Slides: travel between frets',
    subtitle: 'Move one finger and keep the note alive',
    kicker: 'Grade 6',
    minutes: 8,
    intro: `A slide moves your finger along the string while you press down. Pick the note once, then slide to the new fret. Keep the pressure even so the note stays clear. ${FINGERS}`,
    steps: [
      {
        title: 'Slide up the A string',
        text: 'Put finger 1 on the A string at fret 5. Pick it. Keep pressing the string and slide finger 1 up to fret 7. Do not lift your finger. Do it 4 times slowly. For the Mic check, hold the E on the A string at fret 7.',
        pattern: { label: 'Slide up', items: ['Pick A 5', 'Slide to A 7', 'Pick A 5', 'Slide to A 7'] },
        listen: { kind: 'note', midi: 52, name: 'E3', label: 'E', string: 5, fret: 7 },
        smallHands: 'Use one finger. Slide your whole hand a little. Do not stretch.',
        lefty: 'Use your right index finger to slide. Your left hand picks once at the start.',
        ifHard: 'Slide from fret 5 to fret 6 only. That is a half step.'
      },
      {
        title: 'Slide back down',
        text: 'Start at the A string at fret 7. Pick it. Slide finger 1 back down to fret 5. Keep your finger on the string. Do it 4 times slowly. Listen for a clear note at both ends.',
        pattern: { label: 'Slide down', items: ['Pick A 7', 'Slide to A 5', 'Pick A 7', 'Slide to A 5'] },
        smallHands: 'Keep your thumb T loose behind the neck.',
        lefty: 'Let your right hand lead the slide. Your left hand stays relaxed.',
        ifHard: 'Slide down slowly. Stop if the string feels rough on your finger.'
      },
      {
        title: 'Slide across box 1',
        text: 'Slide on the D string from fret 5 to fret 7. Then slide on the G string from fret 5 to fret 7. Pick once at the start of each slide. Count 1, 2 for each one. Keep your hand in one spot near fret 5.',
        pattern: { label: 'Box slides', items: ['A 5 to 7', 'D 5 to 7', 'G 5 to 7'] },
        smallHands: 'Move your whole hand a little. Do not reach with one finger.',
        lefty: 'Your right hand moves along the strings. Your left hand picks the start of each slide.',
        ifHard: 'Slide on the A string only. Add the D and G strings later.'
      },
      {
        title: 'Slide into a note',
        text: 'Put finger 1 on the A string at fret 3. Pick it and slide up to fret 5. The note at fret 5 is your target. Do not pick again at fret 5. Then try D 5 sliding to D 7. The target note rings clear.',
        pattern: { label: 'Slide into a note', items: ['Pick A 3', 'Slide to A 5', 'Pick D 5', 'Slide to D 7'] },
        smallHands: 'Aim for the target fret. Keep your finger pressed as you land.',
        lefty: 'Your right index finger does the slide. Listen for a clear target note.',
        ifHard: 'Slide A 3 to A 5 only. Do it 4 times.'
      },
      {
        title: 'Try this: slide run',
        text: 'Play A 5 to 7, D 5 to 7, G 5 to 7. Then slide back down on G 7 to 5 and D 7 to 5. Play the run slowly 3 times. Pick only at the start of each slide. Keep the sound smooth.',
        pattern: { label: 'Try this', items: ['A 5 to 7', 'D 5 to 7', 'G 5 to 7', 'G 7 to 5', 'D 7 to 5'] },
        smallHands: 'Press light but firm. Do not squeeze hard on the string.',
        lefty: 'Your right hand does the sliding. Your left hand picks only the start of each slide.',
        ifHard: 'Play the A and D string slides only.'
      }
    ],
    drill: {
      title: 'Slide run',
      goal: 'Pass check: play the slide run cleanly 4 times in 2 minutes.',
      seconds: 120,
      target: 4,
      unit: 'runs',
      tapLabel: '+1 RUN',
      tip: 'Pick once at the start. Keep the finger pressed along the slide.'
    }
  },
  {
    id: 'grade6-lead-vamp',
    number: 61,
    grade: 6,
    title: 'Lead over a rock vamp',
    subtitle: 'Play a pentatonic phrase over four power chords',
    kicker: 'Grade 6',
    minutes: 9,
    intro: `A vamp is a short chord loop that repeats. You can play a lead phrase over it. Use box 1 of A minor pentatonic: its notes fit the A5, G5 and C5 chords in this vamp. ${FINGERS}`,
    steps: [
      {
        title: 'Learn the vamp',
        text: 'A5 on the A string, G5 on the thick E string at fret 3, and C5 on the A string at fret 3. Play A5, G5, A5, C5. Strum each chord once and count 1, 2, 3, 4. One chord lasts one bar. For the Mic check, play A5 then G5.',
        diagrams: ['A5', 'G5', 'C5'],
        listen: { kind: 'change', chords: ['A5', 'G5'] },
        pattern: { label: 'Vamp', items: ['A5 bar', 'G5 bar', 'A5 bar', 'C5 bar'] },
        smallHands: 'Move your whole right hand. Keep your thumb behind the neck.',
        lefty: 'Your left hand strums once on beat 1. Your right hand moves the chord.',
        ifHard: 'Play A5 and G5 only. Count 4 beats on each chord.'
      },
      {
        title: 'Pick the lead notes',
        text: 'These lead notes are in box 1: A 5, A 7, D 5 and D 7. They all fit the vamp. Play A 5, A 7, D 7, D 5. Hold each note for one beat. Count slowly: 1, 2, 3, 4.',
        pattern: { label: 'Lead notes', items: ['A 5', 'A 7', 'D 7', 'D 5'] },
        smallHands: 'Use fingers 1 and 3. Keep your hand near fret 5.',
        lefty: 'Your right hand plays the lead notes. Your left hand picks each note clearly.',
        ifHard: 'Play A 5 and A 7 only. That is a two-note lead.'
      },
      {
        title: 'A short lead phrase',
        text: 'Play this 6-note phrase slowly: A 5, A 7, D 7, D 5, A 7, A 5. Play each note cleanly. Do it 4 times. For the Mic check, hold A on the D string at fret 7.',
        pattern: { label: 'Lead phrase', items: ['A 5', 'A 7', 'D 7', 'D 5', 'A 7', 'A 5'] },
        listen: { kind: 'note', midi: 57, name: 'A3', label: 'A', string: 4, fret: 7 },
        smallHands: 'Keep fingers close to the strings. Move your hand a little for D 7.',
        lefty: 'Your right hand plays the phrase. Keep your right wrist loose.',
        ifHard: 'Play the phrase 2 times slowly. Add the rest later.'
      },
      {
        title: 'Vamp and lead together',
        text: 'Strum A5 on beat 1, then play the 6-note phrase while the chord rings. When you reach the next chord, strum it on beat 1 and play the phrase again. Go slowly at first. Keep going if a note is missed.',
        diagrams: ['A5', 'G5', 'A5', 'C5'],
        pattern: { label: 'Vamp and lead', items: ['A5 + phrase', 'G5 + phrase', 'A5 + phrase', 'C5 + phrase'] },
        smallHands: 'Relax your shoulder. Play the phrase at your own speed.',
        lefty: 'Your left hand strums the chord. Your right hand plays the lead phrase.',
        ifHard: 'Play the vamp only. Add the phrase on the A5 bars only.'
      },
      {
        title: 'Try this: four-bar solo',
        text: 'Play the 4-bar vamp 2 times. Play the lead phrase after each chord. Stay in box 1. If the chord stops ringing, strum it again on the next bar. Rest after 2 rounds.',
        pattern: { label: 'Try this', items: ['Vamp', 'Lead phrase', 'Vamp', 'Lead phrase', 'Rest'] },
        smallHands: 'Rest your hands between rounds. Keep your wrist loose.',
        lefty: 'Your left hand keeps the vamp going. Your right hand adds the lead.',
        ifHard: 'Play the vamp and the phrase on A5 bars only.'
      }
    ],
    drill: {
      title: 'Vamp lead',
      goal: 'Pass check: play the 4-bar vamp with a lead phrase in each bar 4 times in 3 minutes.',
      seconds: 180,
      target: 4,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      tip: 'Keep the vamp slow. Stay in box 1 for the lead phrase.'
    }
  },
  {
    id: 'grade6-song-chart',
    number: 62,
    grade: 6,
    title: 'Read a song chart',
    subtitle: 'Sections, repeats and jump buttons on a LOUD song page',
    kicker: 'Grade 6',
    minutes: 8,
    intro: 'A song page in LOUD shows the chords in order. It has section names, repeat marks and jump buttons. Learning to read it helps you learn a full song in small parts. No microphone needed.',
    steps: [
      {
        title: 'Open a song page',
        text: 'Open the song Father of Mine from My playlist. Look at the top of the page first. Check the tuning and the key. Then scroll to the chord chart. Turn on left-handed mode in Me so the chord shapes match your guitar.',
        link: { label: 'Open Father of Mine', href: '#/songs/father-of-mine' },
        smallHands: 'Use the chord diagrams on the song page. Use Easy shapes if they are shown.',
        lefty: 'Turn on left-handed mode in Me. The chord diagrams on the song page will match your guitar.',
        ifHard: 'Look at the title, tuning and first section only.'
      },
      {
        title: 'Find the sections',
        text: 'A full song chart is split into sections. Each section has a name, like Intro, Verse or Chorus. The section name sits above the chords. A small label tells you how many bars are in the section. Count the bars out loud before you play.',
        pattern: { label: 'Song map', items: ['Intro', 'Verse', 'Chorus', 'Outro'] },
        smallHands: 'Point at each section name as you find it.',
        lefty: 'The chart shows the same chords for both hands. Use the left-handed diagrams.',
        ifHard: 'Find just 2 sections: the first one and the chorus.'
      },
      {
        title: 'Read the repeats',
        text: 'When you see x2 next to a section, play that section 2 times before you move on. A repeat is a short way to write the same part again. Say again out loud when you reach the repeat. Then play the section one more time.',
        pattern: { label: 'Repeat', items: ['Section x2', 'Play 1st time', 'Play 2nd time'] },
        smallHands: 'Count the bars the same way on both repeats.',
        lefty: 'Keep your strumming hand steady on both repeats.',
        ifHard: 'Play a short section 2 times. Rest between them.'
      },
      {
        title: 'Use the jump buttons',
        text: 'Above the chart is a row of buttons, one for each section. Tap Chorus to jump to the chorus. Tap Verse to jump back. The page moves to that part for you. Use the jump buttons to practise one section at a time.',
        link: { label: 'Open Father of Mine', href: '#/songs/father-of-mine' },
        pattern: { label: 'Jump buttons', items: ['Tap Intro', 'Play it', 'Tap Chorus', 'Play it'] },
        smallHands: 'Jump to a short section first. Then jump to a longer one.',
        lefty: 'Jump to a section and check the chord diagrams in left-handed view.',
        ifHard: 'Tap the first section button. Play that part only.'
      },
      {
        title: 'Turn the chart into practice',
        text: 'You can turn the chords on or off with the switch on the song page. Auto-scroll moves through the sections at the song tempo. It is a guide, not synced to a recording. Pick one section. Play it slowly. Then tap the next jump button.',
        pattern: { label: 'Try this', items: ['Open a song', 'Tap a jump button', 'Count the bars', 'Play the section', 'Play it again'] },
        smallHands: 'Use the chord shapes that feel best for your hand today.',
        lefty: 'Check that the chord shapes follow your left-handed setting.',
        ifHard: 'Learn the first 2 sections only. That is a good start.'
      }
    ],
    drill: {
      title: 'Chart reader',
      goal: 'Pass check: open one song and play 3 sections from the chart. Do 3 turns in 4 minutes.',
      seconds: 240,
      target: 3,
      unit: 'turns',
      tapLabel: '+1 TURN',
      tip: 'Tap a jump button. Count the bars. Play the section 2 times.'
    }
  },
  {
    id: 'grade6-metronome-speed',
    number: 63,
    grade: 6,
    title: 'Build speed with a metronome',
    subtitle: 'Start slow and add 5 BPM',
    kicker: 'Grade 6',
    minutes: 8,
    intro: `A metronome is a click that keeps time. Speed comes from clean slow practice, not from rushing. Pick one short phrase and add 5 BPM only when it stays clean. ${FINGERS}`,
    steps: [
      {
        title: 'Find your clean speed',
        text: 'Open the metronome and set it to 60 BPM. Hold E5 and palm mute it with your left palm. Pick 8 slow down strokes, one on each click. If the notes are messy, stay at 60 BPM. Do not go faster yet.',
        link: { label: 'Open Metronome', href: '#/tools/metronome' },
        diagrams: ['E5'],
        pattern: { label: 'Metronome at 60', items: ['Click 1', 'Click 2', 'Click 3', 'Click 4', 'Click 5', 'Click 6', 'Click 7', 'Click 8'] },
        smallHands: 'Tap your foot on each click. Keep your wrist loose.',
        lefty: 'Your left hand picks the down strokes. Your right hand stays on E5.',
        ifHard: 'Play 4 clicks only. Rest, then play 4 more.'
      },
      {
        title: 'Add 5 BPM only when clean',
        text: 'Play 8 chugs at 60 BPM. Rest for 8 clicks. Play another 8 chugs. If both rounds are clean, set the metronome to 65 BPM and play 8 chugs. Clean means no missed click and no messy notes. Never jump more than 5 BPM at once.',
        pattern: { label: 'BPM steps', items: ['60 BPM', '65 BPM', '70 BPM', '75 BPM'] },
        smallHands: 'Keep the same small wrist move at every speed.',
        lefty: 'Your left hand follows the click. Do not rush ahead of it.',
        ifHard: 'Stay at 60 BPM today. Two clean rounds are a win.'
      },
      {
        title: 'Keep your hands loose',
        text: 'Check your body before you add speed. Drop your shoulders. Hold the pick with a light grip. Move from your wrist, not your whole arm. If your forearm burns, stop and rest. A short rest now helps you play faster later.',
        smallHands: 'Shake out your pick hand after every ladder. Loose hands move faster.',
        lefty: 'Relax your left wrist and shoulder. Let the pick do the work.',
        ifHard: 'Rest for one minute. Then play 4 slow chugs at 60 BPM.'
      },
      {
        title: 'Try the lead phrase with the click',
        text: 'Use box 1 notes A 5, A 7, D 5 and D 7. Play the 4-note phrase 2 times at 60 BPM, one note per click. Start the phrase on click 1. If it stays clean, try 65 BPM. For the Mic check, hold A on the D string at fret 7.',
        pattern: { label: 'Lead phrase', items: ['A 5', 'A 7', 'D 5', 'D 7', 'A 5', 'A 7', 'D 5', 'D 7'] },
        listen: { kind: 'note', midi: 57, name: 'A3', label: 'A', string: 4, fret: 7 },
        smallHands: 'Keep your hand in one spot near fret 5.',
        lefty: 'Your right hand plays the phrase. Keep your left hand picking on the click.',
        ifHard: 'Play the first 4 notes only at 60 BPM.'
      },
      {
        title: 'Try this: BPM ladder',
        text: 'Play the 4-note phrase at 60 BPM. When it is clean 2 times in a row, go to 65 BPM. When it is clean again, go to 70 BPM. Stop if your hand feels tight. Write down your top clean speed for next time.',
        pattern: { label: 'Try this', items: ['60 BPM', '65 BPM', '70 BPM', 'Rest'] },
        smallHands: 'Add speed only when the notes stay clean. Rest between steps.',
        lefty: 'Your right hand follows the click. Keep your left hand ready to pick.',
        ifHard: 'Stay at 60 BPM and play the phrase 3 times.'
      }
    ],
    drill: {
      title: 'BPM ladder',
      goal: 'Pass check: play the 4-note phrase cleanly at 60, 65 and 70 BPM. Do 3 ladders in 3 minutes.',
      seconds: 180,
      target: 3,
      unit: 'ladders',
      tapLabel: '+1 LADDER',
      tip: 'Start at 60 BPM. Add 5 BPM only when the notes stay clean.'
    }
  },
  {
    id: 'grade6-full-song',
    number: 64,
    grade: 6,
    title: 'Put it together: learn a full song',
    subtitle: 'Start to finish, one part at a time',
    kicker: 'Grade 6',
    minutes: 12,
    intro: `This is your Grade 6 graduation. Pick one full song and learn it from the first chord to the last. Use the chart, the jump buttons and your Practice Timer. Go one part at a time. ${FINGERS}`,
    steps: [
      {
        title: 'Pick one full song',
        text: 'Open Songs and pick one ready full song you like. Father of Mine is in My playlist. Check the tuning first. Turn on left-handed mode in Me so the chord diagrams match your guitar. You do not need to play it fast today.',
        link: { label: 'Open Father of Mine', href: '#/songs/father-of-mine' },
        smallHands: 'Pick a song with chords that feel good in your hand today.',
        lefty: 'Use left-handed mode. The chord shapes on the song page will match your guitar.',
        ifHard: 'Pick one song with easy chords. You can learn the other parts later.'
      },
      {
        title: 'Map the sections',
        text: 'Use the jump buttons above the chart to find each section. Write the section order on paper: Intro, Verse, Chorus, Outro. Look for repeats like x2. Now you have a map of the whole song. Keep the map next to you.',
        link: { label: 'Open Father of Mine', href: '#/songs/father-of-mine' },
        pattern: { label: 'Song map', items: ['Intro', 'Verse', 'Chorus', 'Outro'] },
        smallHands: 'Write the map in big letters so it is easy to read.',
        lefty: 'Read the map from left to right. Keep your pick hand ready.',
        ifHard: 'Find just the first 2 sections and write them down.'
      },
      {
        title: 'Learn one section at a time',
        text: 'Start with the first section. Tap its jump button. Play it slowly 5 times. Rest for one minute. Then tap the next section button and learn that part. A short Practice Timer can help you focus.',
        link: { label: 'Open Practice Timer', href: '#/practice-timer' },
        pattern: { label: 'One part at a time', items: ['Learn Intro', 'Rest', 'Learn Verse', 'Rest', 'Learn Chorus'] },
        smallHands: 'Shake out your hands during the rest. Small rests keep you playing longer.',
        lefty: 'Keep your left hand strumming slowly. Let your right hand move between shapes.',
        ifHard: 'Learn the Intro only today. That is one real part of the song.'
      },
      {
        title: 'Join two sections',
        text: 'Play the intro, then go straight into the verse without stopping. Count 1, 2, 3, 4 between them. If you miss a chord, keep the beat and join again on the next bar. Then join the verse to the chorus in the same way.',
        pattern: { label: 'Join the parts', items: ['Part 1', 'Part 2', 'Part 1 + 2', 'Part 2 + 3', 'Part 1 + 2 + 3'] },
        smallHands: 'Do not squeeze the neck. Keep your hand loose between chords.',
        lefty: 'Your left hand keeps the beat going. Do not stop for one small mistake.',
        ifHard: 'Play 2 sections together. Rest, then play them again.'
      },
      {
        title: 'Full run',
        text: 'Play the whole song from the first chord to the last. If you miss a chord, keep going and join on the next bar. Do not stop for one small mistake. Stay with the beat. Use the metronome if it helps you keep time.',
        pattern: { label: 'Full song', items: ['Start', 'Keep going', 'Finish'] },
        smallHands: 'Drop your shoulders. Breathe. Keep your thumb T light behind the neck.',
        lefty: 'Sit or stand how you feel best. Left-handed players can play anywhere.',
        ifHard: 'Play the song in 2 halves. Rest between them.'
      },
      {
        title: 'Try this: graduation run',
        text: 'Play your full song for a family member or a friend. Take a bow at the end. Then tick off this lesson. Look for your Grade 6 Guitarist badge. You finished Grade 6. Now go and find a song you love.',
        pattern: { label: 'Try this', items: ['Pick a song', 'Map the sections', 'Learn one part', 'Join the parts', 'Play it start to finish'] },
        smallHands: 'Relax and have fun. You worked hard for this.',
        lefty: 'Show your friend your left-handed setup. Be proud of it.',
        ifHard: 'Play for one person. That is a real gig.'
      }
    ],
    drill: {
      title: 'Full song run',
      goal: 'Pass check: play one full song from start to finish without stopping. Do 2 full runs in 8 minutes.',
      seconds: 480,
      target: 2,
      unit: 'full runs',
      tapLabel: '+1 FULL RUN',
      tip: 'Keep going if you miss a chord. Join back on the next bar.'
    }
  }
];
