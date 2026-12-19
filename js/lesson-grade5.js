// Grade 5 lessons: barre slides, power chords across strings, muting, lead
// moves, timing, a backing track and a real song performance challenge.
// Same lesson shape as the lessons in data.js. Chords only. No lyrics.

const G_BARRE = {
  id: 'G-barre', name: 'G', full: 'G major barre', group: 'barre',
  frets: [3, 5, 5, 4, 3, 3], fingers: [1, 3, 4, 2, 1, 1],
  barre: { fret: 3, from: 6, to: 1, finger: 1 }, startFret: 3,
  tip: 'Same shape as Full F, moved up to fret 3.'
};

const A_BARRE = {
  id: 'A-barre', name: 'A', full: 'A major barre', group: 'barre',
  frets: [5, 7, 7, 6, 5, 5], fingers: [1, 3, 4, 2, 1, 1],
  barre: { fret: 5, from: 6, to: 1, finger: 1 }, startFret: 5,
  tip: 'Same shape as Full F, moved up to fret 5.'
};

export const GRADE5_LESSONS = [
  {
    id: 'grade5-barre-slide',
    number: 42,
    grade: 5,
    title: 'Barre chords: slide the same shape',
    subtitle: 'F to G to A with one hand shape',
    kicker: 'Grade 5',
    minutes: 9,
    intro: 'A barre chord uses finger 1 to press several strings. You can slide that same shape up the neck to make new chords. Finger labels: T is your thumb, 1 is your index finger, 2 is your middle finger, 3 is your ring finger, and 4 is your pinky. Your right hand frets and your left hand strums.',
    steps: [
      {
        title: 'Check the shape',
        text: 'Hold Full F. Finger 1 lies across all 6 strings at fret 1. Finger 2 goes on the G string at fret 2. Finger 3 goes on the A string at fret 3. Finger 4 goes on the D string at fret 3. Keep your thumb T behind the neck. Strum all 6 strings.',
        diagrams: ['F'],
        listen: { kind: 'chord', chord: 'F' },
        smallHands: 'Use the side of finger 1, not the soft pad. Keep your thumb T behind the neck.',
        lefty: 'Your right hand is the fretting hand. Use the side of your right index finger. Turn on left-handed mode so the diagrams match your guitar.',
        ifHard: 'Hold the shape for 3 seconds only. Rest your hand. Use Easy F for songs.'
      },
      {
        title: 'Slide to G',
        text: 'Keep the same shape. Lift your fingers a little, then move your whole hand up to fret 3. That is G barre. Slide, do not let go of the shape. Strum all 6 strings.',
        diagrams: [G_BARRE],
        listen: { kind: 'chord', chord: 'G' },
        smallHands: 'Move your whole hand as one piece. Do not stretch your fingers.',
        lefty: 'Keep your right elbow relaxed. Let your right hand move as one piece.',
        ifHard: 'Slide from F to G only. Stop and rest between tries.'
      },
      {
        title: 'Slide to A',
        text: 'Move the same shape up to fret 5. That is A barre. Keep finger 1 across all 6 strings at fret 5. Finger 3 goes on the A string at fret 7. Finger 4 goes on the D string at fret 7. Finger 2 goes on the G string at fret 6. Strum all 6 strings.',
        diagrams: [A_BARRE],
        listen: { kind: 'chord', chord: 'A' },
        smallHands: 'Stay near the fret bars. Move your whole hand, not just one finger.',
        lefty: 'Your right hand slides up the neck. Keep your left hand loose.',
        ifHard: 'Play F barre and G barre only today.'
      },
      {
        title: 'F to G to A',
        text: 'Slide F, then G, then A. Play each chord once and let it ring. Then slide back: A, G, F. Count 1, 2, 3, 4 for each chord.',
        pattern: { label: 'Barre slide', items: ['F barre', 'G barre', 'A barre', 'G barre', 'F barre'] },
        listen: { kind: 'change', chords: ['F', 'G'] },
        smallHands: 'Keep your fingers close to the strings between chords.',
        lefty: 'If your right wrist feels tight, stop and shake it out.',
        ifHard: 'Play F barre and G barre only. Add A barre tomorrow.'
      },
      {
        title: 'Check the glide',
        text: 'Play the slide again. Listen for clean notes at each fret. Do not press too hard. A clean slide sounds smooth. Stop if your hand feels sore.',
        pattern: { label: 'Slide up and back', items: ['F', 'G', 'A', 'A', 'G', 'F'] },
        smallHands: 'Rest your hand after 4 slides. Small rests keep your hand fresh.',
        lefty: 'Keep your right thumb light behind the neck. Let the side of finger 1 do the work.',
        ifHard: 'Do 2 slides. That is enough for today.'
      }
    ],
    drill: {
      title: 'Barre slide',
      goal: 'Pass check: slide F, G and A barre cleanly 4 times in 3 minutes.',
      seconds: 180,
      target: 4,
      unit: 'slides',
      tapLabel: '+1 SLIDE',
      tip: 'Move your whole hand. Use the side of finger 1. Rest if your hand hurts.'
    }
  },
  {
    id: 'grade5-power-strings',
    number: 43,
    grade: 5,
    title: 'Power chords across strings',
    subtitle: 'Move from the low E to the A and D strings',
    kicker: 'Grade 5',
    minutes: 9,
    intro: 'A power chord uses 2 notes: the root and the fifth. The root is the lowest note. You can play the same kind of power chord on the low E, A or D string. Finger labels: T is your thumb, 1 is your index finger, 2 is your middle finger, 3 is your ring finger, and 4 is your pinky. Your right hand frets and your left hand strums.',
    steps: [
      {
        title: 'Power chord on low E',
        text: 'Hold E5. Keep the thick E string open. Finger 1 goes on the A string at fret 2. Finger 3 goes on the D string at fret 2. Play only the 3 thickest strings.',
        diagrams: ['E5'],
        listen: { kind: 'chord', chord: 'E5' },
        smallHands: 'Use fingers 1 and 3. Keep your thumb T behind the neck.',
        lefty: 'Your right hand holds the shape. Your left hand picks only the 3 thickest strings.',
        ifHard: 'Play the open thick E string only. Listen to its low sound.'
      },
      {
        title: 'Move to the A string',
        text: 'Hold A5. Keep the A string open. Finger 1 goes on the D string at fret 2. Finger 3 goes on the G string at fret 2. Play only strings A, D and G. Skip the thick E string.',
        diagrams: ['A5'],
        listen: { kind: 'chord', chord: 'A5' },
        smallHands: 'Use fingers 1 and 3. Keep them close together.',
        lefty: 'Move your right hand to the A string. Do not stretch.',
        ifHard: 'Play A5 on the 3 middle strings only.'
      },
      {
        title: 'Move to the D string',
        text: 'Hold D5. Keep the D string open. Finger 1 goes on the G string at fret 2. Finger 2 goes on the B string at fret 3. Play only strings D, G and B. Skip the thick E and A strings.',
        diagrams: ['D5'],
        listen: { kind: 'chord', chord: 'D5' },
        smallHands: 'Use finger 1 and finger 2 for D5. It is a small shape.',
        lefty: 'Your left hand picks the 3 middle strings. Keep your right elbow close to your body.',
        ifHard: 'Play D5 only. Play it slowly.'
      },
      {
        title: 'E5 to G5 on low E',
        text: 'Hold E5. Move fingers 1, 3 and 4 to make G5: finger 1 on the thick E string at fret 3, finger 3 on the A string at fret 5, finger 4 on the D string at fret 5. Play only the 3 thickest strings. For the Mic check, play E5 then G5.',
        diagrams: ['E5', 'G5'],
        listen: { kind: 'change', chords: ['E5', 'G5'] },
        smallHands: 'Slide your hand up. Keep fingers close to the strings.',
        lefty: 'Use finger 4 only if it feels easy. You can use finger 3 on both strings if not.',
        ifHard: 'Play E5 only. Add G5 when your hand feels ready.'
      },
      {
        title: 'Across the strings',
        text: 'Play this slow run: E5, G5, A5, C5, D5, C5, A5, E5. Say each string name: low E, low E, A, A, D, D, A, low E. Keep only the 3 strings under your fingers ringing.',
        pattern: { label: 'Across the strings', items: ['E5', 'G5', 'A5', 'C5', 'D5', 'C5', 'A5', 'E5'] },
        smallHands: 'Move your whole right hand. Keep your thumb behind the neck.',
        lefty: 'Your left hand stays relaxed. Let your right hand do the moving.',
        ifHard: 'Play E5, A5 and D5 only. Rest between strings.'
      }
    ],
    drill: {
      title: 'Across the strings',
      goal: 'Pass check: play E5, G5, A5, C5, D5, C5, A5, E5 cleanly 4 times in 2 minutes.',
      seconds: 120,
      target: 4,
      unit: 'runs',
      tapLabel: '+1 RUN',
      tip: 'Move your whole hand. Play only the 3 strings for each power chord.'
    }
  },
  {
    id: 'grade5-palm-mute-control',
    number: 44,
    grade: 5,
    title: 'Palm muting: chug, then let go',
    subtitle: 'Control the short and long sound',
    kicker: 'Grade 5',
    minutes: 8,
    intro: 'Palm muting means resting the edge of your picking hand on the strings to make a short sound. Your left hand strums and picks, so your left palm does the mute. Finger labels: T is your thumb, 1 is your index finger, 2 is your middle finger, 3 is your ring finger, and 4 is your pinky. Your right hand frets.',
    steps: [
      {
        title: 'Find the right spot',
        text: 'Hold E5. Rest the edge of your left palm near the bridge, on the strings. Pick a string. The sound is short and tight. If it is dead, move your palm a little closer to the bridge.',
        diagrams: ['E5'],
        smallHands: 'Rest your palm lightly. Do not press the strings down onto the frets.',
        lefty: 'Your left hand picks the strings. Use the edge of your left palm near the bridge.',
        ifHard: 'Move your palm closer to the bridge. It will mute less.'
      },
      {
        title: 'Mute and ring',
        text: 'Hold E5. Play 4 short palm-muted chugs. Then play 1 big E5 and let it ring. Lift your palm a little for the ringing chord. Do it 3 times.',
        diagrams: ['E5'],
        listen: { kind: 'chord', chord: 'E5' },
        pattern: { label: 'Mute then ring', items: ['chug', 'chug', 'chug', 'chug', 'RING'] },
        smallHands: 'Keep your fretting fingers light. The palm does the work.',
        lefty: 'Let your left hand lift off the strings a little for the ringing chord.',
        ifHard: 'Play 2 chugs, then 1 ringing E5.'
      },
      {
        title: 'Chug with rests',
        text: 'Hold E5. Chug 2 times, then rest for 2 beats. Count 1, 2, rest, rest. Do it 4 times. A rest is a beat with no sound. Keep your palm ready.',
        pattern: { label: 'Chug and rest', items: ['Chug 1', 'Chug 2', 'Rest', 'Rest', 'Chug 1', 'Chug 2', 'Rest', 'Rest'] },
        smallHands: 'Use a small wrist move. Count out loud.',
        lefty: 'Keep your left hand near the bridge during the rest. Do not lift it far.',
        ifHard: 'Count the rests out loud and tap your foot.'
      },
      {
        title: 'Move and mute',
        text: 'Play 4 chugs on E5. Then move your right hand to G5 and play 4 chugs. Keep your left palm near the bridge when you change. For the Mic check, play E5 then G5.',
        diagrams: ['E5', 'G5'],
        listen: { kind: 'change', chords: ['E5', 'G5'] },
        smallHands: 'Move your whole hand. Keep your palm near the bridge.',
        lefty: 'When you move your right hand, keep your left palm in the same spot.',
        ifHard: 'Play E5 chugs only. Add G5 when they stay tight.'
      },
      {
        title: 'Palm-mute groove',
        text: 'Play this groove slowly: E5, E5, rest, G5, E5, E5, rest, A5. Mute every E5. Let G5 and A5 ring. Say chug, chug, rest, ring.',
        pattern: { label: 'Chug groove', items: ['E5 chug', 'E5 chug', 'Rest', 'G5 ring', 'E5 chug', 'E5 chug', 'Rest', 'A5 ring'] },
        smallHands: 'Relax your shoulder. A light palm mute sounds best.',
        lefty: 'Your left hand controls the mute. Keep your wrist loose.',
        ifHard: 'Play the E5 chugs only. Add G5 and A5 later.'
      }
    ],
    drill: {
      title: 'Mute and ring',
      goal: 'Pass check: play the 8-beat mute-and-ring groove 4 times in 2 minutes.',
      seconds: 120,
      target: 4,
      unit: 'grooves',
      tapLabel: '+1 GROOVE',
      tip: 'Light palm near the bridge. Lift it for ringing chords.'
    }
  },
  {
    id: 'grade5-string-mute',
    number: 45,
    grade: 5,
    title: 'String muting: keep extra strings quiet',
    subtitle: 'Stop noise you do not want',
    kicker: 'Grade 5',
    minutes: 8,
    intro: 'String muting means stopping strings you do not want to hear. It keeps power chords clean. You can mute with your fretting hand and with your picking palm. Finger labels: T is your thumb, 1 is your index finger, 2 is your middle finger, 3 is your ring finger, and 4 is your pinky. Your right hand frets.',
    steps: [
      {
        title: 'Light touch test',
        text: 'Hold E5 with your right hand. Rest your right index finger lightly across the thin G, B and e strings. Do not press them onto the frets. Pick the 3 thickest strings. The thin strings stay quiet. That is muting.',
        diagrams: ['E5'],
        listen: { kind: 'chord', chord: 'E5' },
        smallHands: 'Use a light touch with finger 1. Do not press the thin strings down.',
        lefty: 'Your right hand does the muting. Your left hand picks only the low strings.',
        ifHard: 'Rest your left palm on the thin strings near the bridge. It also stops them ringing.'
      },
      {
        title: 'Clean E5',
        text: 'Hold E5. Check that only the thick E, A and D strings ring. Pick 4 times. Listen for extra noise. If you hear the thin strings, touch them with finger 1 or your palm.',
        diagrams: ['E5'],
        pattern: { label: 'Clean picks', items: ['Clean E5', 'Clean E5', 'Clean E5', 'Clean E5'] },
        smallHands: 'Keep your fingers close to the strings. Move only a little.',
        lefty: 'Your left hand picks the low strings. Keep the pick movement small.',
        ifHard: 'Pick the low strings one at a time and listen.'
      },
      {
        title: 'Stop the sound',
        text: 'Play E5. Then touch the strings with your left palm to stop the sound. Count 1, stop, 2, stop. Keep the beat slow. For the Mic check, hold E5.',
        diagrams: ['E5'],
        listen: { kind: 'chord', chord: 'E5' },
        pattern: { label: 'Play and stop', items: ['E5', 'Stop', 'E5', 'Stop'] },
        smallHands: 'A light touch stops the sound. Do not hit the strings.',
        lefty: 'Your left palm is the stop button. Rest it on the strings for one beat.',
        ifHard: 'Play E5 and stop. Rest. Then do it again.'
      },
      {
        title: 'Clean G5 and A5',
        text: 'Hold G5. Keep the thin strings quiet with finger 1 or your left palm. Play G5, then A5. Play only 3 strings each time. For the Mic check, play G5 then A5.',
        diagrams: ['G5', 'A5'],
        listen: { kind: 'change', chords: ['G5', 'A5'] },
        smallHands: 'Move your right hand as one piece. Keep finger 1 flat to mute.',
        lefty: 'Your left hand picks only the 3 strings for each chord. Move it to the right string.',
        ifHard: 'Play G5 only. Add A5 when it sounds clean.'
      },
      {
        title: 'Clean run',
        text: 'Play this run slowly: E5, G5, A5, G5, E5, A5, G5, E5. Before each chord, check that the thin strings are quiet. Keep your hand relaxed.',
        pattern: { label: 'Clean run', items: ['E5', 'G5', 'A5', 'G5', 'E5', 'A5', 'G5', 'E5'] },
        smallHands: 'Keep your right thumb behind the neck. Do not squeeze.',
        lefty: 'Your left hand stays close to the strings. Small moves are enough.',
        ifHard: 'Play the first 4 chords 3 times.'
      }
    ],
    drill: {
      title: 'Clean strings',
      goal: 'Pass check: play the 8-chord clean run with no extra strings ringing, 4 times in 2 minutes.',
      seconds: 120,
      target: 4,
      unit: 'clean runs',
      tapLabel: '+1 CLEAN RUN',
      tip: 'Mute the thin strings with a light touch. Pick only the chord strings.'
    }
  },
  {
    id: 'grade5-hammer-pull',
    number: 46,
    grade: 5,
    title: 'Hammer-ons and pull-offs: connect notes',
    subtitle: 'Play more notes with one pick',
    kicker: 'Grade 5',
    minutes: 8,
    intro: 'A hammer-on is when your fretting finger lands hard on a fret to sound a note without picking. A pull-off is when that finger pulls off the string to sound the lower note. They help you play fast without tiring your picking hand. Finger labels: T is your thumb, 1 is your index finger, 2 is your middle finger, 3 is your ring finger, and 4 is your pinky. Your right hand frets.',
    steps: [
      {
        title: 'Hammer on the A string',
        text: 'Put finger 1 on the A string at fret 5. Pick it. Then hammer finger 3 onto the A string at fret 7. Sound the note with finger 3 only. Do not pick again. Do it 4 times slowly. For the Mic check, hold the E on the A string at fret 7.',
        pattern: { label: 'Hammer on', items: ['Pick A 5', 'Hammer A 7', 'Pick A 5', 'Hammer A 7'] },
        listen: { kind: 'note', midi: 52, name: 'E3', label: 'E', string: 5, fret: 7 },
        smallHands: 'Use your fingertip. Keep your thumb T behind the neck.',
        lefty: 'Hammer with your right hand finger 3. Keep your left hand ready to pick.',
        ifHard: 'Pick both notes with the pick first. Then try the hammer-on.'
      },
      {
        title: 'Pull off back',
        text: 'Hold finger 1 on the A string at fret 5. Put finger 3 on fret 7. Pick fret 7. Pull finger 3 off the string with a small flick. The note at fret 5 sounds. Do it 4 times.',
        pattern: { label: 'Pull off', items: ['Pick A 7', 'Pull to A 5', 'Pick A 7', 'Pull to A 5'] },
        smallHands: 'Pull with a small flick. Do not lift your whole hand.',
        lefty: 'Use your right ring finger to pull off. Keep the fingertip on the string.',
        ifHard: 'Pull off slowly. You can pick the lower note if it is quiet.'
      },
      {
        title: 'Hammer and pull on D',
        text: 'Move to the D string. Put finger 1 at fret 5 and finger 3 at fret 7. Pick fret 5, hammer fret 7, then pull back to fret 5. Do it 4 times.',
        pattern: { label: 'D string pair', items: ['Pick D 5', 'Hammer D 7', 'Pull to D 5'] },
        smallHands: 'Keep fingers 1 and 3 close together. Small hands can do this easily.',
        lefty: 'Your right hand stays in one spot on the D string. Use fingers 1 and 3.',
        ifHard: 'Do the hammer-on only today.'
      },
      {
        title: 'Six-note riff',
        text: 'Play this riff slowly: A 5, hammer A 7, pull A 5, D 5, hammer D 7, pull D 5. Count 1, 2, 3, 4, 5, 6. Use one pick stroke at the start of each pair.',
        pattern: { label: 'Hammer riff', items: ['A 5', 'A 7', 'A 5', 'D 5', 'D 7', 'D 5'] },
        smallHands: 'Let your fingers stay close to the strings.',
        lefty: 'Say pick, hammer, pull for each pair. Your left hand picks twice only.',
        ifHard: 'Play the A string part 4 times. Add the D string part later.'
      },
      {
        title: 'Keep it smooth',
        text: 'Play the 6-note riff 4 times without stopping. Listen for clear notes. If a note is quiet, hammer or pull a little firmer. Stop if your hand feels tight. For the Mic check, hold the E at fret 7 on the A string.',
        pattern: { label: 'Riff x4', items: ['Riff', 'Riff', 'Riff', 'Riff'] },
        listen: { kind: 'note', midi: 52, name: 'E3', label: 'E', string: 5, fret: 7 },
        smallHands: 'Shake out your hand after 4 riffs.',
        lefty: 'Keep your right hand loose. Let the fingers do the work.',
        ifHard: 'Play the riff 2 times slowly.'
      }
    ],
    drill: {
      title: 'Connected riff',
      goal: 'Pass check: play the 6-note hammer-on and pull-off riff 6 times cleanly in 2 minutes.',
      seconds: 120,
      target: 6,
      unit: 'riffs',
      tapLabel: '+1 RIFF',
      tip: 'Hammer with a firm fingertip. Pull off with a small flick.'
    }
  },
  {
    id: 'grade5-slides-bends',
    number: 47,
    grade: 5,
    title: 'Slides and easy bends on acoustic',
    subtitle: 'Make notes sing without big bends',
    kicker: 'Grade 5',
    minutes: 9,
    intro: 'A slide moves your finger along the string while you press down. A bend pushes the string to make a higher note. On an acoustic guitar, bends are harder, so start with small bends and use slides for a big rock sound. Finger labels: T is your thumb, 1 is your index finger, 2 is your middle finger, 3 is your ring finger, and 4 is your pinky. Your right hand frets.',
    steps: [
      {
        title: 'Slide up on G',
        text: 'Put finger 1 on the G string at fret 2. Pick it. Keep pressing the string and slide finger 1 up to fret 4. Do not lift your finger. The note goes from A to B. Do it 4 times. For the Mic check, hold the B on the G string at fret 4.',
        pattern: { label: 'Slide up', items: ['Pick G 2', 'Slide to G 4', 'Pick G 2', 'Slide to G 4'] },
        listen: { kind: 'note', midi: 59, name: 'B3', label: 'B', string: 3, fret: 4 },
        smallHands: 'Use one finger. Slide your whole hand a little. Do not stretch.',
        lefty: 'Use your right index finger to slide. Your left hand picks once at the start.',
        ifHard: 'Slide from fret 2 to fret 3 only. That is a half-step.'
      },
      {
        title: 'Slide back down',
        text: 'Start at G string fret 4. Pick it. Slide finger 1 back down to fret 2. Keep your finger on the string. Do it 4 times slowly.',
        pattern: { label: 'Slide down', items: ['Pick G 4', 'Slide to G 2'] },
        smallHands: 'Keep your thumb T loose behind the neck.',
        lefty: 'Let your right hand lead the slide. Your left hand stays relaxed.',
        ifHard: 'Slide down slowly. Stop if the string feels rough.'
      },
      {
        title: 'Small acoustic bend',
        text: 'Put finger 1 on G string fret 2. Pick it. Push the string a little toward the ceiling with your wrist. The note goes up a little. On acoustic, a small bend is enough. Stop if your finger hurts. For the Mic check, hold the A on the G string at fret 2.',
        listen: { kind: 'note', midi: 57, name: 'A3', label: 'A', string: 3, fret: 2 },
        smallHands: 'Use your wrist, not a hard squeeze. Keep your thumb behind the neck.',
        lefty: 'Your right wrist pushes the string. Do not squeeze with your right thumb.',
        ifHard: 'Bend just a tiny bit. Or slide up instead. Slides are easier on acoustic.'
      },
      {
        title: 'Slide and bend',
        text: 'Try this phrase: slide G 2 to G 4, hold it, then slide back to G 2. Add a small bend at G 2. Do it 3 times.',
        pattern: { label: 'Slide and bend', items: ['Slide 2 to 4', 'Hold', 'Slide 4 to 2', 'Small bend'] },
        smallHands: 'Rest your hand after 3 bends. Bends use new muscles.',
        lefty: 'Keep your right shoulder loose. Use your right wrist only.',
        ifHard: 'Do the slide part only today. Add the bend tomorrow.'
      },
      {
        title: 'Make it sing',
        text: 'Play the phrase again. Keep the slide smooth and the bend small. Listen for the note to rise and fall. You can use a slide instead of a bend any time.',
        pattern: { label: 'Singing note', items: ['Slide up', 'Hold', 'Slide down', 'Small bend'] },
        smallHands: 'Keep your fingers close to the strings. Small moves are enough.',
        lefty: 'Your right hand does the sliding. Your left hand picks and lets the note ring.',
        ifHard: 'Play 2 slow slides. That is a pass for today.'
      }
    ],
    drill: {
      title: 'Slide and bend',
      goal: 'Pass check: play 6 smooth slides and 4 small bends in 2 minutes.',
      seconds: 120,
      target: 10,
      unit: 'clean moves',
      tapLabel: '+1 CLEAN MOVE',
      tip: 'Use your wrist for bends. Stop if your hand feels sore.'
    }
  },
  {
    id: 'grade5-pentatonic-lead',
    number: 48,
    grade: 5,
    title: 'Pentatonic lead pattern',
    subtitle: 'A repeating rock lead shape up the neck',
    kicker: 'Grade 5',
    minutes: 9,
    intro: 'The pentatonic scale is a set of 5 notes that fit rock and metal. You will play a lead pattern using 2 notes on each string. A lead pattern is a short note order you can repeat. Finger labels: T is your thumb, 1 is your index finger, 2 is your middle finger, 3 is your ring finger, and 4 is your pinky. Your right hand frets.',
    steps: [
      {
        title: 'Two notes on the A string',
        text: 'Put finger 1 on the A string at fret 5. Put finger 3 on the A string at fret 7. Pick fret 5, then fret 7. Then come back: 7, 5. Do it 4 times. For the Mic check, hold the E on the A string at fret 7.',
        pattern: { label: 'A string pair', items: ['A 5', 'A 7', 'A 7', 'A 5'] },
        listen: { kind: 'note', midi: 52, name: 'E3', label: 'E', string: 5, fret: 7 },
        smallHands: 'Use fingers 1 and 3. Keep your thumb T behind the neck.',
        lefty: 'Your right hand uses fingers 1 and 3. Your left hand picks the notes.',
        ifHard: 'Play A string fret 5 only. Then add fret 7.'
      },
      {
        title: 'Add the D string',
        text: 'Play A 5, A 7. Then move to the D string and play D 5, D 7. Keep your hand in one spot. Pick each note clearly.',
        pattern: { label: 'Two strings', items: ['A 5', 'A 7', 'D 5', 'D 7'] },
        smallHands: 'Move your whole right hand a little. Do not reach with one finger.',
        lefty: 'Your right hand stays near the 5th fret. Your left hand picks slowly.',
        ifHard: 'Play the A string pair 4 times. Add the D string pair tomorrow.'
      },
      {
        title: 'Climb the strings',
        text: 'Play 2 notes on each string: A 5, A 7, D 5, D 7, G 5, G 7, B 5, B 8, e 5, e 8. Use finger 1 for fret 5 and finger 3 for fret 7. On the B and thin e strings, use finger 4 for fret 8.',
        pattern: { label: 'Climb up', items: ['A 5', 'A 7', 'D 5', 'D 7', 'G 5', 'G 7', 'B 5', 'B 8', 'e 5', 'e 8'] },
        smallHands: 'Use finger 4 only on fret 8. Keep it close to the string.',
        lefty: 'Your right hand climbs the neck. Keep your right thumb behind it.',
        ifHard: 'Climb only the A, D and G strings today.'
      },
      {
        title: 'Come back down',
        text: 'Play the same notes down the strings: e 8, e 5, B 8, B 5, G 7, G 5, D 7, D 5, A 7, A 5. Keep each note clean.',
        pattern: { label: 'Climb down', items: ['e 8', 'e 5', 'B 8', 'B 5', 'G 7', 'G 5', 'D 7', 'D 5', 'A 7', 'A 5'] },
        smallHands: 'Keep your fingers close to the strings. Small moves.',
        lefty: 'Listen for each note. Go slowly at first.',
        ifHard: 'Play the first 5 notes down only.'
      },
      {
        title: 'Lead pattern',
        text: 'Play up and down once without stopping. Then play it again with a steady beat. Say the string name and fret number as you play. For the Mic check, hold the A on the D string at fret 7.',
        pattern: { label: 'Lead pattern', items: ['Climb up', 'Climb down', 'Climb up', 'Climb down'] },
        listen: { kind: 'note', midi: 57, name: 'A3', label: 'A', string: 4, fret: 7 },
        smallHands: 'Shake out your right hand between climbs.',
        lefty: 'Your right hand does the lead. Your left hand keeps the pick moving.',
        ifHard: 'Play just the A and D string notes. That is a good lead pattern.'
      }
    ],
    drill: {
      title: 'Pentatonic lead climb',
      goal: 'Pass check: play the pentatonic lead pattern up and down 4 times in 2 minutes.',
      seconds: 120,
      target: 4,
      unit: 'climbs',
      tapLabel: '+1 CLIMB',
      tip: 'Use fingers 1 and 3. Keep your hand in one spot.'
    }
  },
  {
    id: 'grade5-rock-riff',
    number: 49,
    grade: 5,
    title: 'Build a simple rock riff',
    subtitle: 'Power chords with a beat and a rest',
    kicker: 'Grade 5',
    minutes: 8,
    intro: 'A riff is a short pattern of notes or chords that repeats. This riff uses power chords and a rest. A rest is a beat with no sound. Finger labels: T is your thumb, 1 is your index finger, 2 is your middle finger, 3 is your ring finger, and 4 is your pinky. Your right hand frets.',
    steps: [
      {
        title: 'Two-chord move',
        text: 'Play E5 twice, then G5 twice. Keep only the low strings ringing. For the Mic check, play E5 then G5.',
        diagrams: ['E5', 'G5'],
        listen: { kind: 'change', chords: ['E5', 'G5'] },
        smallHands: 'Move your whole right hand. Keep your thumb behind the neck.',
        lefty: 'Your left hand strums the chords. Your right hand moves the shape.',
        ifHard: 'Play E5 twice only. Add G5 when it feels easy.'
      },
      {
        title: 'Add a rest',
        text: 'Play E5, E5, rest. Count 1, 2, 3. The rest is silent. Do it 4 times. Keep your left hand ready on the strings.',
        pattern: { label: 'E5 and rest', items: ['E5', 'E5', 'Rest', 'E5', 'E5', 'Rest'] },
        smallHands: 'Count out loud and tap your foot on the rest.',
        lefty: 'Your left hand stops the strings for the rest. Touch them lightly.',
        ifHard: 'Say rest out loud instead of playing.'
      },
      {
        title: 'Build four bars',
        text: 'Play this 4-bar riff slowly: E5 E5 rest E5 | G5 G5 rest G5 | A5 A5 G5 E5 | E5 E5 rest E5.',
        pattern: { label: '4-bar riff', items: ['E5', 'E5', 'Rest', 'E5', 'G5', 'G5', 'Rest', 'G5', 'A5', 'A5', 'G5', 'E5'] },
        smallHands: 'Move your whole hand for each chord. Do not stretch.',
        lefty: 'Keep your left hand strumming down. Let your right hand change the chord.',
        ifHard: 'Play the first 2 bars only.'
      },
      {
        title: 'Add palm mute',
        text: 'Play the riff again. Palm mute the first two E5 chugs in each bar. Let the last chord ring. Keep your left palm near the bridge.',
        diagrams: ['E5', 'G5', 'A5'],
        smallHands: 'Use a light palm mute. Do not press hard.',
        lefty: 'Your left palm mutes the strings. Lift it for the ringing chord.',
        ifHard: 'Play the riff without palm mute. Add it when the changes are clean.'
      },
      {
        title: 'Riff check',
        text: 'Play the 4-bar riff 2 times without stopping. Keep the beat even. If you miss a chord, keep going and join on the next bar. For the Mic check, play A5 then G5.',
        diagrams: ['A5', 'G5'],
        listen: { kind: 'change', chords: ['A5', 'G5'] },
        pattern: { label: 'Riff x2', items: ['Riff', 'Riff'] },
        smallHands: 'Relax your shoulder. Keep your wrist loose.',
        lefty: 'Your left hand keeps the beat. Your right hand stays loose.',
        ifHard: 'Play 1 time. Rest, then play it again.'
      }
    ],
    drill: {
      title: 'Rock riff',
      goal: 'Pass check: play the 4-bar power-chord riff 6 times cleanly in 2 minutes.',
      seconds: 120,
      target: 6,
      unit: 'riffs',
      tapLabel: '+1 RIFF',
      tip: 'Count the rests. Keep the chords tight and even.'
    }
  },
  {
    id: 'grade5-steady-beat',
    number: 50,
    grade: 5,
    title: 'Play with a steady beat',
    subtitle: 'Eighth notes and no rushing',
    kicker: 'Grade 5',
    minutes: 8,
    intro: 'A steady beat means your notes land in time and do not speed up. Eighth notes are two equal notes in one beat. Count 1 and 2 and 3 and 4 and. Finger labels: T is your thumb, 1 is your index finger, 2 is your middle finger, 3 is your ring finger, and 4 is your pinky. Your right hand frets.',
    steps: [
      {
        title: 'Count the ands',
        text: 'Open the metronome at 70 BPM. BPM means beats per minute. Count 1 and 2 and 3 and 4 and with the click. Clap on every word. Do it 2 times.',
        link: { label: 'Open the metronome', href: '#/tools/metronome' },
        pattern: { label: 'Count', items: ['1 and', '2 and', '3 and', '4 and'] },
        smallHands: 'Tap your foot with the click. Keep your shoulders loose.',
        lefty: 'Clap with your hands or tap your leg. Keep the beat steady.',
        ifHard: 'Count only 1, 2, 3, 4 with the click.'
      },
      {
        title: 'Up and down strums',
        text: 'Hold Em. Strum down on 1, up on and, down on 2, up on and. Keep doing it for 8 beats. Your left hand strums down and up. Use a small wrist move.',
        diagrams: ['Em'],
        listen: { kind: 'chord', chord: 'Em' },
        pattern: { label: 'Down and up', items: ['1 down', 'and up', '2 down', 'and up', '3 down', 'and up', '4 down', 'and up'] },
        smallHands: 'Use a light grip on the pick. Let your left wrist move.',
        lefty: 'Your left hand strums down and up. Your right hand holds Em lightly.',
        ifHard: 'Strum down only on the numbers. Add the ups later.'
      },
      {
        title: 'Chug on the ands',
        text: 'Hold E5. Palm mute and chug on every word: 1 and 2 and 3 and 4 and. Keep every chug even. For the Mic check, hold E5.',
        diagrams: ['E5'],
        listen: { kind: 'chord', chord: 'E5' },
        pattern: { label: 'Eight chugs', items: ['1 chug', 'and chug', '2 chug', 'and chug', '3 chug', 'and chug', '4 chug', 'and chug'] },
        smallHands: 'Keep your right hand relaxed. The palm does the mute.',
        lefty: 'Your left palm mutes near the bridge. Chug with a small wrist move.',
        ifHard: 'Chug on the numbers only. Rest on the ands.'
      },
      {
        title: 'Change on the beat',
        text: 'Play Em for 4 beats, then G for 4 beats. Change on beat 1. Keep counting out loud. For the Mic check, play Em then G.',
        diagrams: ['Em', 'G'],
        listen: { kind: 'change', chords: ['Em', 'G'] },
        pattern: { label: 'Change on 1', items: ['Em 1 2 3 4', 'G 1 2 3 4'] },
        smallHands: 'Move your whole right hand between chords. Do not stretch.',
        lefty: 'Your left hand keeps strumming while your right hand changes chord.',
        ifHard: 'Play Em only. Add G when the beat stays steady.'
      },
      {
        title: 'Test your speed',
        text: 'Play Em and G at 70 BPM. Then try 80 BPM. Only speed up if the beat stays even. If you rush, go back to 70 BPM. Count every beat.',
        pattern: { label: 'Speed test', items: ['70 BPM', '80 BPM', '70 BPM'] },
        smallHands: 'Keep your wrist loose at faster speeds.',
        lefty: 'Listen to the click. Let your left hand follow it.',
        ifHard: 'Stay at 70 BPM today.'
      }
    ],
    drill: {
      title: 'Steady beat',
      goal: 'Pass check: play Em and G with the metronome at 70 BPM for 2 minutes without rushing.',
      seconds: 120,
      target: 1,
      unit: 'steady run',
      tapLabel: '+1 STEADY RUN',
      tip: 'Count out loud. If you rush, slow down and start again.'
    }
  },
  {
    id: 'grade5-backing-track',
    number: 51,
    grade: 5,
    title: 'Play along with a backing track',
    subtitle: 'Join the music and keep going',
    kicker: 'Grade 5',
    minutes: 9,
    intro: 'A backing track is music without the main guitar part. You play your guitar over it. Use a rock backing track or drum loop at low volume. You can also use the app metronome as your track. Finger labels: T is your thumb, 1 is your index finger, 2 is your middle finger, 3 is your ring finger, and 4 is your pinky. Your right hand frets.',
    steps: [
      {
        title: 'Pick a slow track',
        text: 'Ask an adult to help you play a rock backing track or drum loop at low volume. Start with a slow tempo, about 70 to 80 BPM. Listen for 8 beats before you play.',
        link: { label: 'Open the metronome', href: '#/tools/metronome' },
        smallHands: 'Keep the volume low to protect your ears.',
        lefty: 'Sit so your guitar can ring without hitting the chair. Keep your left arm free.',
        ifHard: 'Use the metronome click only. It is a simple track.'
      },
      {
        title: 'Count in',
        text: 'Count 1, 2, 3, 4 with the track. Count 1, 2, 3, 4 again and start on the next beat 1. Starting together is called a count-in. Do it 3 times.',
        pattern: { label: 'Count in', items: ['Count 1 2 3 4', 'Count 1 2 3 4', 'Start on 1'] },
        smallHands: 'Tap your foot on every beat. Keep your shoulder loose.',
        lefty: 'Your left hand taps your leg or the guitar body. Then start strumming on 1.',
        ifHard: 'Count 1 2 3 4 and start on beat 1 only.'
      },
      {
        title: 'Play E5 chugs',
        text: 'Start with the track. Play E5 palm-muted chugs on every beat: 1, 2, 3, 4. Keep going for 8 beats. If you get lost, stop and count 4 beats, then join again. For the Mic check, hold E5.',
        diagrams: ['E5'],
        listen: { kind: 'chord', chord: 'E5' },
        pattern: { label: 'Chug with the beat', items: ['E5 1', 'E5 2', 'E5 3', 'E5 4', 'E5 1', 'E5 2', 'E5 3', 'E5 4'] },
        smallHands: 'Use a light palm mute and a small wrist move.',
        lefty: 'Your left hand keeps the chugs even. Your right hand holds E5.',
        ifHard: 'Chug on beats 1 and 3 only.'
      },
      {
        title: 'Add chord changes',
        text: 'Start with the track again. Play E5 for 4 beats, then G5 for 4 beats. Change on beat 1. Keep your left palm near the bridge. For the Mic check, play E5 then G5.',
        diagrams: ['E5', 'G5'],
        listen: { kind: 'change', chords: ['E5', 'G5'] },
        pattern: { label: 'Change with the beat', items: ['E5 1 2 3 4', 'G5 1 2 3 4', 'E5 1 2 3 4', 'G5 1 2 3 4'] },
        smallHands: 'Move your whole right hand. Keep your thumb behind the neck.',
        lefty: 'Your left hand strums on the beat. Your right hand changes chord on beat 1.',
        ifHard: 'Play E5 only. Change to G5 when the beat feels easy.'
      },
      {
        title: 'Play the whole track part',
        text: 'Play E5, E5, G5, G5, E5, E5, A5, G5, one bar each. Keep going to the end of the track or 8 bars. If you make a mistake, keep the beat and join again. For the Mic check, play G5 then A5.',
        diagrams: ['G5', 'A5'],
        listen: { kind: 'change', chords: ['G5', 'A5'] },
        pattern: { label: 'Track part', items: ['E5 bar', 'E5 bar', 'G5 bar', 'G5 bar', 'E5 bar', 'E5 bar', 'A5 bar', 'G5 bar'] },
        smallHands: 'Relax your shoulders. Let the beat carry you.',
        lefty: 'Your left hand keeps the strums steady. Do not stop for a small mistake.',
        ifHard: 'Play 4 bars only. Rest, then try 8 bars.'
      }
    ],
    drill: {
      title: 'Backing track run',
      goal: 'Pass check: play along with a slow backing track for 8 bars without stopping. Do 3 runs in 2 minutes.',
      seconds: 120,
      target: 3,
      unit: 'runs',
      tapLabel: '+1 RUN',
      tip: 'Listen for the beat. If you get lost, count 4 and join on beat 1.'
    }
  },
  {
    id: 'grade5-song-riff',
    number: 52,
    grade: 5,
    title: 'Real song riff: Blew by Nirvana',
    subtitle: 'Play a real grunge riff from the song library',
    kicker: 'Grade 5',
    minutes: 10,
    intro: 'This is a real song in your library: Blew by Nirvana. The app chart uses standard tuning and power chords on the low strings. You do not need to retune. The riff repeats E5, G5 and A5. Finger labels: T is your thumb, 1 is your index finger, 2 is your middle finger, 3 is your ring finger, and 4 is your pinky. Your right hand frets.',
    steps: [
      {
        title: 'Open the song',
        text: 'Open Blew in Songs. Find the Intro Riff section. Look at the order: E5, G5, A5, G5. You will learn it slowly, one chord at a time. Tap the song to see the full chart.',
        link: { label: 'Open Blew', href: '#/songs/blew' },
        smallHands: 'Use the chord diagrams in the song to check your fingers.',
        lefty: 'Turn on left-handed mode so the song chords match your guitar.',
        ifHard: 'Look at the first 2 chords only: E5 and G5.'
      },
      {
        title: 'E5 to G5',
        text: 'Hold E5 on the thick E string. Pick it 2 times. Then move to G5 on fret 3 and pick it 2 times. Keep only the low strings ringing. For the Mic check, play E5 then G5.',
        diagrams: ['E5', 'G5'],
        listen: { kind: 'change', chords: ['E5', 'G5'] },
        smallHands: 'Move your whole right hand up the neck.',
        lefty: 'Your left hand picks the low strings. Your right hand slides up to fret 3.',
        ifHard: 'Play E5 4 times. Then G5 4 times.'
      },
      {
        title: 'Add A5',
        text: 'Hold A5 on the A string. Finger 1 goes on the D string at fret 2. Finger 3 goes on the G string at fret 2. Pick it 2 times. Then go back to G5. For the Mic check, play G5 then A5.',
        diagrams: ['A5', 'G5'],
        listen: { kind: 'change', chords: ['G5', 'A5'] },
        smallHands: 'Move your right hand to the A string. Keep fingers close.',
        lefty: 'Your left hand moves to pick A5 on the middle strings.',
        ifHard: 'Play A5 on the 3 middle strings only.'
      },
      {
        title: 'Build the riff',
        text: 'Play the full riff slowly: E5, G5, A5, G5, E5, G5, A5, E5. Keep the beat even. Count 1 and 2 and 3 and 4 and.',
        pattern: { label: 'Blew riff', items: ['E5', 'G5', 'A5', 'G5', 'E5', 'G5', 'A5', 'E5'] },
        smallHands: 'Move your whole right hand. Do not stretch your fingers.',
        lefty: 'Keep your left hand strumming. Your right hand changes chords.',
        ifHard: 'Play E5, G5, A5, G5. Stop there for today.'
      },
      {
        title: 'Play it with the song',
        text: 'Open the scrolling lane for Blew at 0.5x. Play the riff with the blocks. When it feels easy, try 0.75x. Keep going if you miss a block. For the Mic check, play A5 then E5.',
        link: { label: 'Open the Blew lane', href: '#/lane/song/blew' },
        diagrams: ['A5', 'E5'],
        listen: { kind: 'change', chords: ['A5', 'E5'] },
        smallHands: 'Relax your shoulder. Keep your wrist loose.',
        lefty: 'Use the orange line in the lane to keep your left hand on time.',
        ifHard: 'Play at 0.5x only. That is a real speed for learning.'
      }
    ],
    drill: {
      title: 'Blew riff',
      goal: 'Pass check: play the 8-note Blew riff cleanly 6 times in 2 minutes.',
      seconds: 120,
      target: 6,
      unit: 'riffs',
      tapLabel: '+1 RIFF',
      tip: 'Keep the low strings tight. Count the beat out loud.'
    }
  },
  {
    id: 'grade5-graduation',
    number: 53,
    grade: 5,
    title: 'Graduation: perform a full song',
    subtitle: 'Put Grade 5 together and earn your badge',
    kicker: 'Grade 5',
    minutes: 12,
    intro: 'This is your Grade 5 graduation. You will play a full song from the library. You can pick any ready song. Try Fistful of Steel by Rage Against The Machine or Blew by Nirvana. Finger labels: T is your thumb, 1 is your index finger, 2 is your middle finger, 3 is your ring finger, and 4 is your pinky. Your right hand frets.',
    steps: [
      {
        title: 'Warm up your barre slide',
        text: 'Slide F barre, G barre and A barre 2 times. Use the side of finger 1. Rest if your hand feels sore. For the Mic check, hold F.',
        diagrams: ['F', G_BARRE],
        listen: { kind: 'chord', chord: 'F' },
        smallHands: 'Use the side of finger 1. Keep your thumb behind the neck.',
        lefty: 'Your right hand slides the barre shape. Keep your right wrist loose.',
        ifHard: 'Use Easy F. Play Full F for 3 seconds only.'
      },
      {
        title: 'Warm up power chords',
        text: 'Play E5, G5, A5 and D5. Keep only the low strings ringing. Mute the thin strings with finger 1 or your left palm. For the Mic check, play E5 then G5.',
        diagrams: ['E5', 'G5', 'A5', 'D5'],
        listen: { kind: 'change', chords: ['E5', 'G5'] },
        smallHands: 'Move your whole right hand. Keep your thumb behind the neck.',
        lefty: 'Your left hand picks only the chord strings.',
        ifHard: 'Play E5 and G5 only.'
      },
      {
        title: 'Pick your song',
        text: 'Open Songs and pick one full song you like. Fistful of Steel by Rage Against The Machine uses power chords in standard tuning. Blew by Nirvana uses E5, G5 and A5. You can also pick a different ready song. Read the tuning note first.',
        link: { label: 'Open Fistful of Steel', href: '#/songs/fistful-of-steel' },
        smallHands: 'Pick a song with power chords if barre chords feel hard today.',
        lefty: 'Use left-handed mode so the diagrams match your guitar.',
        ifHard: 'Pick a short song or play only the first half.'
      },
      {
        title: 'Learn the sections',
        text: 'Play the song at 0.5x in the scrolling lane. Play one section at a time: Intro, Verse, Chorus. Stop and rest between sections. When a section feels clean, join two sections together.',
        link: { label: 'Open the Fistful of Steel lane', href: '#/lane/song/fistful-of-steel' },
        smallHands: 'Keep your hands loose. Shake them out between sections.',
        lefty: 'Keep your left hand strumming in time with the blocks.',
        ifHard: 'Learn the Intro only today.'
      },
      {
        title: 'Full run',
        text: 'Play the song from the first chord to the last. If you miss a chord, keep going and join on the next bar. Do not stop for one small mistake. Stay with the beat.',
        pattern: { label: 'Full song', items: ['Start', 'Keep going', 'Finish'] },
        smallHands: 'Drop your shoulders. Keep your right thumb light.',
        lefty: 'Sit or stand how you feel best. Left-handed players can play anywhere.',
        ifHard: 'Play the song in two halves. Rest between them.'
      },
      {
        title: 'Graduation',
        text: 'Play your song for a family member or a friend. Take a bow at the end. Tick off this lesson and look for your Grade 5 Guitarist badge. You finished Grade 5. Keep playing the songs you love.',
        smallHands: 'Relax and have fun. You worked hard for this.',
        lefty: 'Show your friend your left-handed setup. Be proud of it.',
        ifHard: 'Play for one person. That is a real gig.'
      }
    ],
    drill: {
      title: 'Graduation run',
      goal: 'Pass check: play a full song from start to finish without stopping. Do 2 full runs in 8 minutes.',
      seconds: 480,
      target: 2,
      unit: 'full runs',
      tapLabel: '+1 FULL RUN',
      tip: 'Keep going if you miss a chord. Join back on the next bar.'
    }
  }
];
