// Grade 1 beginner lessons: easy G, thumb position, fretting-hand muting,
// capo for smaller stretches, G to C, Em to Am, the strumming hand and
// reading arrow marks. Same lesson shape as the lessons in data.js.
// Chords only. No lyrics. Your right hand frets and your left hand strums.

const EASY_G3 = {
  id: 'grade1-easy-g-three-finger',
  name: 'G',
  full: 'G major · easy three-finger shape',
  group: 'open',
  frets: [3, 2, 0, 0, 3, -1],
  fingers: [2, 1, 0, 0, 3, 0],
  tip: 'Three fingers. Skip the thin high e string. Strum the 5 thickest strings.'
};

export const BEGINNER_LESSONS = [
  {
    id: 'beginner-easy-g',
    number: 15,
    grade: 1,
    title: 'The easy G chord: three fingers, skip the high string',
    subtitle: 'A small-hand G shape that rings clean',
    kicker: 'Grade 1',
    minutes: 6,
    intro: 'G is a chord you will use in many songs. The full G can feel like a stretch for a small hand. This easy G uses three fingers and skips the thin high e string, so every finger can reach. Use it for slow songs and chord changes until the full G feels easy. Your right hand frets and your left hand strums.',
    steps: [
      {
        title: 'Make the small shape',
        text: 'Your right hand is the fretting hand. Put finger 2 on the thick E string at fret 3. Put finger 1 on the A string at fret 2. Put finger 3 on the B string at fret 3. Do not press the thin high e string. Strum the 5 thickest strings. For the Mic check, hold G.',
        diagrams: [EASY_G3],
        listen: { kind: 'chord', chord: 'G' },
        smallHands: 'Keep your thumb behind the neck and bring your wrist forward a little. Press near the fret bar with your fingertips.',
        lefty: 'Your right hand frets and your left hand strums. Turn on left-handed mode so the diagram matches your guitar.',
        ifHard: 'If finger 3 cannot reach the B string, use the 2-finger Easy G: finger 2 on the thick E string at fret 3 and finger 1 on the A string at fret 2. Skip the thin e string.'
      },
      {
        title: 'Strum the five strings',
        text: 'Strum from the thick E string down to the B string. Skip the thin high e string. Listen for a full G sound. If a string buzzes, move the fingertip closer to the metal fret bar. Keep your fingers curved so they do not touch the next string.',
        pattern: { label: 'Five-string G strum', items: ['Start on thick E', 'Strum A, D, G, B', 'Skip thin high e', 'Let G ring'] },
        smallHands: 'Use a small left wrist move. Keep your left arm still and your left wrist loose.',
        lefty: 'Your left hand strums the 5 thickest strings. Your right hand holds the shape.',
        ifHard: 'Strum only strings A, D, G and B. Add the thick E string when it sounds clean.'
      },
      {
        title: 'When to use Easy G',
        text: 'Use Easy G when you need a shape that your hand can reach cleanly. It is good for slow songs, for changes to C, Em, Am and D, and for a long strum. Use Full G when a song needs the thin high e string to ring, or when that string feels easy. For the Mic check, play G then C.',
        diagrams: [EASY_G3, 'C'],
        listen: { kind: 'change', chords: ['G', 'C'] },
        smallHands: 'Easy G keeps your fingers in one small area near fret 2 and fret 3.',
        lefty: 'Your right hand frets Easy G and C. Your left hand strums.',
        ifHard: 'Stay on Easy G today. Add C when the shape feels ready.'
      },
      {
        title: 'Play a slow G to C loop',
        text: 'Play Easy G for 4 slow down-strums. Then play C for 4 slow down-strums. Repeat the loop 4 times. Keep your thumb behind the neck. Let the shape land before you strum.',
        pattern: { label: 'Slow G to C loop', items: ['G easy x4', 'C x4', 'G easy x4', 'C x4'] },
        smallHands: 'Keep your right hand close to the strings between G and C.',
        lefty: 'Your left hand keeps a slow, loose strum while your right hand changes shape.',
        ifHard: 'Play Easy G x4 only. Add C when the change feels calm.'
      }
    ],
    drill: {
      title: 'Five-string G',
      goal: 'Hold Easy G and strum the 5 thickest strings cleanly. Do 10 clean strums in 60 seconds.',
      seconds: 60,
      target: 10,
      unit: 'clean G strums',
      tapLabel: '+1 CLEAN G',
      diagrams: [EASY_G3],
      tip: 'Skip the thin high e string. Keep your fingers curved and press near the fret bar.'
    }
  },
  {
    id: 'beginner-thumb-back',
    number: 16,
    grade: 1,
    title: 'Where your thumb goes: behind the neck',
    subtitle: 'Right thumb on the back, not hooked over the top',
    kicker: 'Grade 1',
    minutes: 5,
    intro: 'Your thumb helps your fretting hand stay steady. If it hooks over the top of the neck, your fingers cannot reach far and your hand gets tired. Keep your right thumb behind the neck, on the back. Then your fingers can reach farther with less squeeze. Your right hand frets and your left hand strums.',
    steps: [
      {
        title: 'Find the back of the neck',
        text: 'Hold your guitar in playing position. Your right hand frets and your left hand strums. Move your right thumb to the back of the neck, behind your first and second fingers. Rest the pad of your thumb on the wood. Do not hook it over the top. Keep your left hand ready to strum.',
        smallHands: 'Keep your right thumb near the middle of the back of the neck. Bring your wrist forward a little so your fingers curve over the strings.',
        lefty: 'Your right thumb goes behind the neck. Your left hand stays free to strum.',
        ifHard: 'Rest your right thumb on the back of the neck and count to 5. Do it again.'
      },
      {
        title: 'Keep the thumb loose',
        text: 'Press your fingertips on the strings to make G. Your right thumb stays behind the neck. It should touch the wood lightly, not squeeze. If your thumb turns white or your hand aches, let go and shake it out. For the Mic check, hold G.',
        diagrams: ['G'],
        listen: { kind: 'chord', chord: 'G' },
        smallHands: 'A light thumb gives your fingers more room to move. Do not squeeze the neck.',
        lefty: 'Your right thumb stays on the back. Your left hand relaxes at your side or over the strings.',
        ifHard: 'Hold G for 2 seconds. Rest your right hand. Try again when it feels easy.'
      },
      {
        title: 'Reach farther for C',
        text: 'Keep your right thumb behind the neck. Move finger 1 to the B string at fret 1 to make C. Notice how much farther your fingers reach when the thumb stays on the back. Do not hook it over the top to help. For the Mic check, play G then C.',
        diagrams: ['G', 'C'],
        listen: { kind: 'change', chords: ['G', 'C'] },
        smallHands: 'With your thumb on the back, your fingers can fan out to reach C without pain.',
        lefty: 'Your right hand makes G and C. Your left hand strums both chords.',
        ifHard: 'Hold G only. Move your thumb to the back and check your reach.'
      },
      {
        title: 'Check the thumb on every change',
        text: 'Before you strum Em, Am, G or C, check your right thumb. It should be on the back of the neck, not over the top. Play Em, G, C and G slowly. Say back, fingertips, strum each time. Stop if your hand feels sore.',
        pattern: { label: 'Thumb check loop', items: ['Em', 'G', 'C', 'G'] },
        smallHands: 'Check your thumb before each shape. Small hands need the extra reach.',
        lefty: 'Your left hand keeps a steady, loose strum while your right thumb stays on the back.',
        ifHard: 'Play G and C only. Check your thumb before each chord.'
      }
    ],
    drill: {
      title: 'Thumb check changes',
      goal: 'Keep your right thumb behind the neck. Play G to C 10 times in 2 minutes. Rest if your hand feels sore.',
      seconds: 120,
      target: 10,
      unit: 'clean changes',
      tapLabel: '+1 CLEAN CHANGE',
      diagrams: ['G', 'C'],
      tip: 'Thumb on the back, not over the top. Lift your fingers a little before you move.'
    }
  },
  {
    id: 'beginner-fret-hand-mute',
    number: 17,
    grade: 1,
    title: 'Stopping wrong strings: mute with your fretting hand',
    subtitle: 'A light touch keeps extra strings quiet',
    kicker: 'Grade 1',
    minutes: 6,
    intro: 'A ringing open string can ruin a chord. If the thick E string rings under a D chord, it adds a low E that does not belong to D major. You can stop extra strings with a light touch of your fretting hand. You do not need to press them down. Your right hand frets and your left hand strums.',
    steps: [
      {
        title: 'Light touch, not a press',
        text: 'Your right hand is the fretting hand. Touch the thick E string with the pad of a finger or the side of your right pinky. Use just enough touch to stop the ring. Do not press the string onto a fret. Pluck the thick E string: it should sound dead and short.',
        pattern: { label: 'Light touch check', items: ['Touch the thick E', 'Do not press a fret', 'Pluck the string', 'Listen for a short dead sound'] },
        smallHands: 'Use the side of your right pinky or the base of your index finger. A light touch is enough.',
        lefty: 'Your right hand does the muting. Your left hand strums or plucks the string.',
        ifHard: 'Touch the string with one fingertip. Do not squeeze. Listen for the ring to stop.'
      },
      {
        title: 'Hear why an open string can ruin D',
        text: 'Make D with your right hand: finger 1 on the G string at fret 2, finger 3 on the B string at fret 3, and finger 2 on the thin e string at fret 2. Leave the D string open. Strum the 4 thinnest strings. Now strum all 6 strings so the open thick E rings. D major needs D, F sharp and A. The open low E is not in D major, so the chord sounds muddy and wrong. For the Mic check, play D.',
        diagrams: ['D'],
        listen: { kind: 'chord', chord: 'D' },
        smallHands: 'Keep your fingertips curved so the open D string can ring clearly.',
        lefty: 'Your right hand holds D. Your left hand strums the 4 thinnest strings for a clean chord.',
        ifHard: 'Strum only the 4 thinnest strings. Listen to the clean D chord.'
      },
      {
        title: 'Mute the thick E on D',
        text: 'Hold D again. Let your right pinky touch the thick E string lightly. Do not press it down. Now strum all 6 strings. The 4 chord strings ring and the thick E stays quiet. If the E still rings, move your pinky so more of its side rests on the string.',
        diagrams: ['D'],
        pattern: { label: 'Clean D strum', items: ['D clean', 'Hold', 'D clean', 'Hold'] },
        smallHands: 'Rest your right pinky on the thick E string. Keep it light and relaxed.',
        lefty: 'Your left hand strums all 6 strings. Your right pinky stops the thick E ring.',
        ifHard: 'Strum only the 4 thinnest strings. Add the muted thick E when your pinky can reach.'
      },
      {
        title: 'Mute the thick E on C',
        text: 'Hold C with your right hand: finger 3 on the A string at fret 3, finger 2 on the D string at fret 2, and finger 1 on the B string at fret 1. Let the pad of finger 3 touch the thick E string just enough to stop it. Do not press the thick E onto a fret. Strum from the A string toward the thin e string for a clean C. For the Mic check, play D then C.',
        diagrams: ['C', 'D'],
        listen: { kind: 'change', chords: ['D', 'C'] },
        smallHands: 'Finger 3 already sits next to the thick E string. Let it brush the string lightly.',
        lefty: 'Your right hand holds C and mutes the thick E. Your left hand strums from the A string down.',
        ifHard: 'Play Easy C and strum only the 4 thinnest strings. Add the mute later.'
      },
      {
        title: 'Check with your ears',
        text: 'Play D, then C, then G. Before each strum, check that the extra strings are quiet. Listen for a clear chord. If an open string rings, touch it lightly with your right hand. Do not press hard. Stop and fix the mute before you count the chord.',
        pattern: { label: 'Clean chord check', items: ['D clean', 'C clean', 'G clean', 'D clean'] },
        smallHands: 'A light touch from your right hand is enough to stop an open string.',
        lefty: 'Your left hand strums. Your right hand does the muting and the fretting.',
        ifHard: 'Play D clean twice. Add C and G when the extra strings stay quiet.'
      }
    ],
    drill: {
      title: 'Clean chord mute',
      goal: 'Play D and C with the extra thick E string muted. Do 10 clean chords in 90 seconds.',
      seconds: 90,
      target: 10,
      unit: 'clean chords',
      tapLabel: '+1 CLEAN CHORD',
      diagrams: ['D', 'C'],
      tip: 'Light touch from your right hand. Strum all 6 strings and listen for a quiet thick E.'
    }
  },
  {
    id: 'beginner-capo-stretch',
    number: 18,
    grade: 1,
    title: 'Cutting the stretch with a capo',
    subtitle: 'Capo fret 2 or 3 for easier shapes and new chord names',
    kicker: 'Grade 1',
    minutes: 7,
    intro: 'Some songs use big stretches or barre chords in a high key. A capo lets you use the easy open shapes you already know. Put it on fret 2 or fret 3 and your hand can stay in one small area. The shapes stay the same, but the chord names change. Your right hand frets and your left hand strums.',
    steps: [
      {
        title: 'Pick fret 2 or fret 3',
        text: 'Ask an adult to help you put the capo across all 6 strings. Fret 2 is the second space from the head. Fret 3 is the next space. Put the capo just behind the metal fret bar. It makes the strings shorter, so the frets feel a little closer. Count your frets from the capo now, not from the head.',
        smallHands: 'A capo on fret 2 or fret 3 lets your right hand stay near the easy open shapes.',
        lefty: 'A capo works the same way for a left-handed player. Your right hand frets and your left hand strums.',
        ifHard: 'Ask an adult to fit the capo. Do not squeeze the clamp hard.'
      },
      {
        title: 'Use the shapes you know',
        text: 'With the capo on, play the same shapes you know: G, C, D, Em and Am. Keep your right hand on the body side of the capo. Do not move the capo. For the Mic check, play G shape then C shape.',
        diagrams: ['G', 'C'],
        listen: { kind: 'change', chords: ['G', 'C'] },
        smallHands: 'Use Easy G and Easy C if the full shapes feel too big.',
        lefty: 'Your left hand strums the shapes you know. Your right hand frets them on the body side of the capo.',
        ifHard: 'Play only the G shape 4 slow times. Add the C shape when it feels easy.'
      },
      {
        title: 'Capo 2: new chord names',
        text: 'On fret 2, every chord sounds 2 half steps higher. G shape sounds A. C shape sounds D. D shape sounds E. Em shape sounds F sharp minor. Am shape sounds B minor. The shape name stays G or C in your hand. The real chord name changes. Say shape G, sounds A as you play.',
        pattern: { label: 'Capo 2 names', items: ['G shape = A', 'C shape = D', 'D shape = E', 'Em shape = F sharp minor', 'Am shape = B minor'] },
        smallHands: 'Keep the same easy shapes. The capo does the hard part.',
        lefty: 'Your right hand keeps the easy shape. Count frets from the capo. Your left hand strums.',
        ifHard: 'Say only G shape sounds A. Then play the G shape once.'
      },
      {
        title: 'Capo 3: new chord names',
        text: 'On fret 3, every chord sounds 3 half steps higher. G shape sounds B flat. C shape sounds E flat. D shape sounds F. Em shape sounds G minor. Am shape sounds C minor. If a song in B flat or E flat feels stretchy, capo 3 and easy shapes can make it easier. Count frets from the capo.',
        pattern: { label: 'Capo 3 names', items: ['G shape = B flat', 'C shape = E flat', 'D shape = F', 'Em shape = G minor', 'Am shape = C minor'] },
        smallHands: 'Try fret 2 first. Fret 3 is a little higher and the frets sit closer.',
        lefty: 'Your right hand frets the shapes. Your left hand strums. The capo works the same way for you.',
        ifHard: 'Stay on fret 2 today. Try fret 3 another day.'
      },
      {
        title: 'Play a capo song loop',
        text: 'With the capo on fret 2, play the G shape, C shape, D shape and G shape. The shapes sound A, D, E and A. Strum each shape 4 slow times. Then ask an adult to take the capo off and play G, C, D and G again. Hear how the capo raised the sound.',
        pattern: { label: 'Capo 2 loop', items: ['G shape (A) x4', 'C shape (D) x4', 'D shape (E) x4', 'G shape (A) x4'] },
        diagrams: ['G', 'C', 'D'],
        smallHands: 'Keep your right hand in one small area near fret 2 and fret 3.',
        lefty: 'Your left hand strums the loop. Your right hand keeps the easy shapes.',
        ifHard: 'Play G shape x4 only. Add the other shapes when they feel ready.'
      }
    ],
    drill: {
      title: 'Capo 2 loop',
      goal: 'With the capo on fret 2, play the G shape, C shape, D shape and G shape slowly. Do 4 rounds in 3 minutes. Say the real chord names: A, D, E, A.',
      seconds: 180,
      target: 4,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      diagrams: ['G', 'C', 'D'],
      tip: 'Ask an adult to fit the capo. Count frets from the capo. Take the capo off when you finish.'
    }
  },
  {
    id: 'beginner-g-to-c',
    number: 19,
    grade: 1,
    title: 'G to C without a gap',
    subtitle: 'Finger 3 goes first, then land C before the next strum',
    kicker: 'Grade 1',
    minutes: 6,
    intro: 'The change from G to C comes up in many songs. A gap in the sound happens when you lift your hand and wait before you make C. If you know which finger goes first, you can land C before the next strum. Your right hand frets and your left hand strums.',
    steps: [
      {
        title: 'Check both shapes',
        text: 'Hold G with your right hand: finger 2 on the thick E string at fret 3, finger 1 on the A string at fret 2, and finger 3 on the thin high e string at fret 3. Then make C: finger 3 on the A string at fret 3, finger 2 on the D string at fret 2, and finger 1 on the B string at fret 1. Strum from the A string down for C. For the Mic check, play G then C.',
        diagrams: ['G', 'C'],
        listen: { kind: 'change', chords: ['G', 'C'] },
        smallHands: 'Use Easy G and Easy C if the full shapes feel too big. The order is the same: land the low note first.',
        lefty: 'Your right hand frets. Your right ring finger is finger 3. Your left hand strums.',
        ifHard: 'Build G, rest, then build C. Do the change slowly before you add strums.'
      },
      {
        title: 'Finger 3 goes first',
        text: 'On C, the lowest note is the A string at fret 3. That is finger 3. Lead with finger 3 and put it on the A string at fret 3 first. It starts the C bass note. Keep your right hand close to the strings. Do not throw it away from the neck.',
        smallHands: 'Finger 3 is your leader. Land it first, then let the other fingers follow.',
        lefty: 'Your right ring finger leads the move to C. Your left hand stays ready to strum.',
        ifHard: 'Move only finger 3 to the A string at fret 3. Stop and check it.'
      },
      {
        title: 'Then middle, then index',
        text: 'After finger 3, put finger 2 on the D string at fret 2. Then put finger 1 on the B string at fret 1. Land 3, 2, 1. Make the shape in the air near the neck. Do not land one finger, lift it and try again. One smooth move.',
        pattern: { label: 'Landing order 3-2-1', items: ['Finger 3 on A fret 3', 'Finger 2 on D fret 2', 'Finger 1 on B fret 1', 'Strum C'] },
        smallHands: 'Keep your fingers curved and use the tips. Stay close to the strings.',
        lefty: 'Your right hand lands 3, 2, 1. Your left hand strums when C is ready.',
        ifHard: 'Put the fingers down one at a time. Say 3, 2, 1 out loud. Speed comes later.'
      },
      {
        title: 'Land before the next strum',
        text: 'Count 1, 2, 3, 4 for G. Strum G on 1, 2 and 3. On 4, start the move to C. Lead with finger 3, then finger 2, then finger 1. Land C before the next beat 1, then strum C on that beat. If C is not ready, wait for the next beat 1 and join in. Do not strum a half-made chord.',
        pattern: { label: 'Four strums then change', items: ['G: count 1', 'G: count 2', 'G: count 3', 'Move on 4', 'C: count 1', 'C: count 2', 'C: count 3', 'C: count 4'] },
        smallHands: 'A small move is faster than a big move. Keep your thumb behind the neck.',
        lefty: 'Your left hand strums on the beat. Your right hand starts the move on count 4.',
        ifHard: 'Play G for 4 strums. Stop. Make C. Then play C for 4 strums.'
      },
      {
        title: 'Say the plan',
        text: 'Before you change, say 3, 2, 1 in your head. Move your right hand to C as one small block. Keep your right thumb behind the neck. Strum C on the next beat 1. Do it slowly 4 times.',
        pattern: { label: 'G to C loop', items: ['G strum x4', 'Say 3-2-1', 'C strum x4', 'Say 3-2-1'] },
        smallHands: 'Keep your right hand relaxed. Do not squeeze the neck.',
        lefty: 'Your left hand keeps the slow beat. Your right hand lands C without a gap.',
        ifHard: 'Change G to C with no strums. Add the strums when the shape lands cleanly.'
      }
    ],
    drill: {
      title: 'G to C landing',
      goal: 'Play G for 4 slow strums, then C for 4 slow strums. Land C before beat 1. Do 10 clean changes in 2 minutes.',
      seconds: 120,
      target: 10,
      unit: 'clean changes',
      tapLabel: '+1 CLEAN CHANGE',
      diagrams: ['G', 'C'],
      tip: 'Finger 3 lands first, then finger 2, then finger 1. Keep the gap small.'
    }
  },
  {
    id: 'beginner-em-to-am',
    number: 20,
    grade: 1,
    title: 'Em to Am: only one finger moves',
    subtitle: 'A small change with no squeak',
    kicker: 'Grade 1',
    minutes: 6,
    intro: 'Em and Am are close shapes. In the Easy shapes, only one finger moves to a new string and one finger joins in. If you lift too little, the strings squeak. If you lift too much, the sound stops. A small lift makes a clean change. Your right hand frets and your left hand strums.',
    steps: [
      {
        title: 'Start with Easy Em',
        text: 'Hold Easy Em with your right hand: finger 1 on the D string at fret 2. Leave the G, B and thin e strings open. Strum the 4 thinnest strings. Keep your right thumb behind the neck. For the Mic check, hold Em.',
        diagrams: ['Em'],
        listen: { kind: 'chord', chord: 'Em' },
        smallHands: 'Easy Em uses one finger and a small shape.',
        lefty: 'Your right hand frets Easy Em. Your left hand strums the 4 thinnest strings.',
        ifHard: 'Hold Easy Em and strum only once. Let it ring.'
      },
      {
        title: 'Move one finger to Easy Am',
        text: 'Now make Easy Am: finger 2 on the G string at fret 2, and finger 1 on the B string at fret 1. Leave the thin e string open. Strum the 3 thinnest strings. From Easy Em, only finger 1 moves to a new string. Finger 2 joins on the G string. That is the whole change. For the Mic check, hold Am.',
        diagrams: ['Am'],
        listen: { kind: 'chord', chord: 'Am' },
        smallHands: 'Easy Am uses two fingers close together. Keep them curved.',
        lefty: 'Your right hand makes Easy Am. Your left hand strums the 3 thinnest strings.',
        ifHard: 'Place finger 2 first, then finger 1. Check the shape before you strum.'
      },
      {
        title: 'Stop the squeak',
        text: 'A squeak comes from sliding a finger along a wound string while it presses hard. To stop it, ease the pressure with your right fingers just enough to leave the string. Lift a tiny bit, move to the next spot, then press down again. Keep your fingertips close to the strings. Do not drag them across the frets.',
        pattern: { label: 'Quiet move', items: ['Ease the pressure', 'Lift a tiny bit', 'Move', 'Press down', 'Listen for no squeak'] },
        smallHands: 'A tiny lift is enough. Keep your right fingers near the strings.',
        lefty: 'Your right hand makes the quiet move. Your left hand waits until the new shape is ready.',
        ifHard: 'Move slowly. Stop after each change and listen for a squeak.'
      },
      {
        title: 'Back to Em',
        text: 'From Easy Am, lift finger 2 off the G string. Move finger 1 from the B string at fret 1 back to the D string at fret 2. That is Easy Em again. Strum the 4 thinnest strings. For the Mic check, play Em then Am.',
        diagrams: ['Em', 'Am'],
        listen: { kind: 'change', chords: ['Em', 'Am'] },
        smallHands: 'Keep your wrist loose. Let your fingers stay close to the strings.',
        lefty: 'Your right hand changes between Em and Am. Your left hand strums both chords.',
        ifHard: 'Change Em to Am only. Add the way back when it feels easy.'
      },
      {
        title: 'Count ten quiet changes',
        text: 'Play Em, then Am, then Em. Count one change each time you land a new chord. Keep the beat slow. Count only changes with no squeak. If you hear a squeak, do not count it. Start again gently.',
        pattern: { label: 'Em to Am loop', items: ['Em strum x4', 'Am strum x4', 'Em strum x4', 'Am strum x4'] },
        smallHands: 'Relax your right hand between changes. A light touch moves faster than a hard press.',
        lefty: 'Your left hand keeps a slow, steady strum while your right hand changes.',
        ifHard: 'Do 5 quiet changes today. Add more when your fingers stay relaxed.'
      }
    ],
    drill: {
      title: 'Ten quiet Em to Am changes',
      goal: 'Play Em to Am and back with no squeak. Count 10 clean changes in 2 minutes.',
      seconds: 120,
      target: 10,
      unit: 'quiet changes',
      tapLabel: '+1 QUIET CHANGE',
      diagrams: ['Em', 'Am'],
      tip: 'Ease the pressure and lift a tiny bit before you move. Press down again when you land.'
    }
  },
  {
    id: 'beginner-strum-hand',
    number: 21,
    grade: 1,
    title: 'Your strumming hand: down, down, up, up, down',
    subtitle: 'A loose left wrist and a still left arm at a slow speed',
    kicker: 'Grade 1',
    minutes: 6,
    intro: 'Your left hand is your strumming hand. Your right hand frets. A steady strum comes from a loose wrist, not a fast arm. Start slowly with five strokes: down, down, up, up, down. Keep your left arm still and let your left wrist do the work.',
    steps: [
      {
        title: 'Hold Em and find your spot',
        text: 'Hold Easy Em with your right hand: finger 1 on the D string at fret 2. Rest your left forearm on the edge of the guitar body. Let your left hand sit over the strings near the sound hole or pickups. Keep your left wrist loose. For the Mic check, hold Em.',
        diagrams: ['Em'],
        listen: { kind: 'chord', chord: 'Em' },
        smallHands: 'Use the Easy Em shape so your right hand stays relaxed.',
        lefty: 'Your left hand strums and your right hand frets. This lesson uses your left wrist and your left arm.',
        ifHard: 'Hold Em and rest your left hand over the strings. Do not strum yet.'
      },
      {
        title: 'Keep the arm still',
        text: 'Let your left arm rest on the guitar body and stay still. Move only your left wrist and hand. Imagine waving with a loose wrist. Do not swing your whole arm from the shoulder. Keep your left shoulder down.',
        pattern: { label: 'Arm still, wrist loose', items: ['Arm rest', 'Shoulder down', 'Wrist loose'] },
        smallHands: 'Rest your left elbow close to your body. A small wrist move is enough.',
        lefty: 'Your left arm stays still on the guitar. Your left wrist moves freely.',
        ifHard: 'Rest your left arm and move only your left hand up and down 5 times.'
      },
      {
        title: 'Play the five strokes',
        text: 'Count 1, 2, 3, 4, 5 slowly. Strum down on 1. Strum down on 2. Strum up on 3. Strum up on 4. Strum down on 5. Say down, down, up, up, down as you go. Keep each stroke even. Do not rush.',
        pattern: { label: 'Down down up up down', items: ['1 down', '2 down', '3 up', '4 up', '5 down'] },
        smallHands: 'A thin pick or your left thumb can make a light strum. Do not squeeze the pick hard.',
        lefty: 'Your left wrist makes all five strokes. Your right hand holds Easy Em.',
        ifHard: 'Play only the first 3 strokes: down, down, up. Add the rest when they feel steady.'
      },
      {
        title: 'Use a slow click',
        text: 'Set the metronome to 60 BPM. Play one stroke on each slow click. Strum down, down, up, up, down for 5 clicks. Then start again on the next click. Keep the pattern steady. Stop if your left wrist feels tight.',
        link: { label: 'Open the metronome', href: '#/tools/metronome' },
        pattern: { label: 'Five clicks at 60 BPM', items: ['Click 1 down', 'Click 2 down', 'Click 3 up', 'Click 4 up', 'Click 5 down', 'Rest', 'Start again'] },
        smallHands: 'Stay at 50 or 60 BPM. Slow is better than choppy.',
        lefty: 'Your left hand follows the slow click. Your right hand keeps Em steady.',
        ifHard: 'Use 50 BPM. Play down, down, up only.'
      },
      {
        title: 'Check the sound on Em and G',
        text: 'Listen to your five strokes on Easy Em. The down strokes sound a little fuller. The up strokes sound lighter. That is normal. Then play the same five strokes on Easy G. Keep your left wrist loose and your left arm still. Do not squeeze the pick too hard. For the Mic check, play Em then G.',
        diagrams: ['Em', 'G'],
        listen: { kind: 'change', chords: ['Em', 'G'] },
        pattern: { label: 'Loose strum check', items: ['Em: down down up up down', 'G: down down up up down'] },
        smallHands: 'Keep your left shoulder soft. A loose wrist makes a smooth sound.',
        lefty: 'Your left arm stays still. Your left wrist keeps the pattern loose.',
        ifHard: 'Play the pattern 3 times slowly. Rest your left hand.'
      }
    ],
    drill: {
      title: 'Five-stroke strum',
      goal: 'Play down, down, up, up, down on Easy Em at 60 BPM. Do 10 rounds in 2 minutes without stopping.',
      seconds: 120,
      target: 10,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      diagrams: ['Em'],
      tip: 'Keep your left arm still. Move your left wrist only, like a loose wave.'
    }
  },
  {
    id: 'beginner-read-arrows',
    number: 22,
    grade: 1,
    title: 'Reading the arrow marks',
    subtitle: 'Follow the chord chart from top to bottom',
    kicker: 'Grade 1',
    minutes: 6,
    intro: 'A chord chart can show many chords and sections. Arrow marks tell you which chord comes next. If you read them the right way and keep your place line by line, you will not get lost in the middle of a song. Your right hand frets and your left hand strums.',
    steps: [
      {
        title: 'Read arrows from left to right',
        text: 'In LOUD, an arrow between two chord names means play the first chord, then the next. Example: G to C to D means play G, then C, then D. The arrow is the order. It is not a strum and it is not a rest. For the Mic check, play G then C.',
        diagrams: ['G', 'C', 'D'],
        listen: { kind: 'change', chords: ['G', 'C'] },
        pattern: { label: 'Read left to right', items: ['G → C', 'C → D', 'D → G'] },
        smallHands: 'Use Easy shapes if a full shape feels too big. Keep your right hand close to the strings.',
        lefty: 'Your right hand frets the chords in arrow order. Your left hand strums each one.',
        ifHard: 'Read only G → C. Play G then C slowly.'
      },
      {
        title: 'Start at the top line',
        text: 'Open a song page such as One. Find Follow the chords. The chart runs from top to bottom. Start at the first line under the first section name. Play the chord or chords on that line. Then move your eyes down one line. Do not jump to the bottom of the chart.',
        link: { label: 'Open One', href: '#/songs/one' },
        pattern: { label: 'Top to bottom', items: ['Find section name', 'Read line 1', 'Play line 1', 'Move down one line'] },
        smallHands: 'Point to the first chord with your eyes. Keep your right hand ready on the neck.',
        lefty: 'Your left hand strums each line. Your right hand frets the chords in order.',
        ifHard: 'Read only the first 2 lines. Move down when they feel easy.'
      },
      {
        title: 'Use the section names',
        text: 'Section names are the signposts. Intro, Verse 1, Chorus 1 and Outro tell you where you are. When you look up, find the section name first, then the first chord on the line below it. The section buttons at the top can jump you to the right place.',
        link: { label: 'Open One', href: '#/songs/one' },
        pattern: { label: 'Find your place', items: ['Find section name', 'Find first chord', 'Keep your eyes on the line', 'Play'] },
        smallHands: 'Point to the section name as you find it. Then move your eyes to the first chord.',
        lefty: 'Your hands keep their jobs: left hand strums, right hand frets. Your eyes follow the section names.',
        ifHard: 'Find just 2 section names: the first one and the chorus.'
      },
      {
        title: 'Keep your place with a marker',
        text: 'Keep both hands free for playing. Use a small piece of paper or a pencil on a table to point to the current line. Or let the on-screen highlight show the line when auto-scroll is on. Move down one line at a time. Do not scroll ahead with your hand.',
        pattern: { label: 'Stay on the line', items: ['Point to line 1', 'Play it twice', 'Move down one line', 'Point to line 2', 'Play it twice'] },
        smallHands: 'A pencil on the table does not need a finger from your fretting hand.',
        lefty: 'Your left hand strums and your right hand frets. Use a pencil or the on-screen highlight to mark your place.',
        ifHard: 'Play only the first 2 lines. Move down when they feel easy.'
      },
      {
        title: 'Follow a slow song loop',
        text: 'Open a song page. Play line 1, then line 2, then line 3. Follow the arrows from left to right on each line, then move down. Strum each chord 4 slow times. If you lose your place, stop, find the section name, and start again at the top of that section.',
        link: { label: 'Open One', href: '#/songs/one' },
        pattern: { label: 'Three lines slow', items: ['Line 1: G → C', 'Line 2: D → Em', 'Line 3: C → G', 'Start again at top'] },
        smallHands: 'Use Easy G, Easy C and Easy Em if the full shapes feel too big.',
        lefty: 'Your left hand strums each line slowly. Your right hand frets the arrows in order.',
        ifHard: 'Play line 1 only. Play it 3 times slowly.'
      }
    ],
    drill: {
      title: 'Arrow chart run',
      goal: 'Open a song and play 3 chord lines from top to bottom. Follow each arrow left to right. Do 4 rounds in 4 minutes.',
      seconds: 240,
      target: 4,
      unit: 'rounds',
      tapLabel: '+1 ROUND',
      diagrams: ['G', 'C', 'D', 'Em'],
      tip: 'Start at the top. Read arrows left to right. Move down one line when you finish.'
    }
  }
];
