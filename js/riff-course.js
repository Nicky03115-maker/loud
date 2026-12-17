// Riff Course: 10 short riffs from easiest to hardest.
// All versions are simplified for standard tuning and acoustic guitar.
// No lyrics. Only string and fret numbers, fingers and short steps.

const n = (string, fret, finger = 'open') => ({ string, fret, finger });
const step = (label, ...notes) => ({ label, notes });

export const RIFF_COURSE = [
  {
    id: 'smoke-on-the-water',
    number: 1,
    title: 'Smoke on the Water',
    artist: 'Deep Purple',
    level: 'Easiest',
    minutes: 5,
    tagline: 'One string. Three frets. The first riff to learn.',
    goal: 'Play the famous riff on one string.',
    intro: 'This riff lives on one string. You only need one finger. Take it slow and let every note ring.',
    simplified: 'Simplified one-string version. The original uses two-note power chords.',
    tuning: 'Standard tuning. No capo.',
    steps: [
      { title: 'Find the G string', text: 'The G string is string 3. It is the third string from the floor when you hold the guitar. Pluck it without pressing. That is fret 0.' },
      { title: 'Learn the first three notes', text: 'Press fret 3, then fret 5, on the G string. Play 0, 3, 5. Use finger 1 for both fretted notes and slide it along.' },
      { title: 'Add the high note', text: 'Play 0, 3, 6, 5. Fret 6 is one step above fret 5. Keep your finger close to the string.' },
      { title: 'Put the whole riff together', text: 'Play 0, 3, 5. Then 0, 3, 6, 5. Then 0, 3, 5, 3, 0. Start again.' },
      { title: 'Play it with the click', text: 'Start the metronome at 70 BPM. Play the riff 3 times. Then try 90 BPM.' }
    ],
    riff: {
      label: 'Main riff',
      rows: [
        { label: 'First part', steps: [step('', n(3, 0)), step('', n(3, 3, '1')), step('', n(3, 5, '1'))] },
        { label: 'Second part', steps: [step('', n(3, 0)), step('', n(3, 3, '1')), step('', n(3, 6, '1')), step('', n(3, 5, '1'))] },
        { label: 'Last part', steps: [step('', n(3, 0)), step('', n(3, 3, '1')), step('', n(3, 5, '1')), step('', n(3, 3, '1')), step('', n(3, 0))] }
      ]
    },
    fingers: 'Use finger 1 for every fretted note. Slide it along the G string.',
    lefty: 'You fret with your right hand. The G string is still string 3. The fret numbers are the same.',
    smallHands: 'Keep your thumb behind the neck. Let your finger stay close to the frets. Do not squeeze hard.',
    slowBpm: 70,
    fastBpm: 90,
    passGoal: 'Play the whole riff slowly 3 times without stopping.'
  },
  {
    id: 'seven-nation-army',
    number: 2,
    title: 'Seven Nation Army',
    artist: 'The White Stripes',
    level: 'Very easy',
    minutes: 5,
    tagline: 'One string. One finger. A huge sound.',
    goal: 'Play the single-note riff on the A string.',
    intro: 'This riff is one note at a time on the A string. It sounds big even on an acoustic guitar. Keep the notes even.',
    simplified: 'Simplified single-note version. The original uses an octave pedal to sound lower.',
    tuning: 'Standard tuning. No capo.',
    steps: [
      { title: 'Find the A string', text: 'The A string is string 5. It is the second thickest string. Pluck it open to hear it.' },
      { title: 'Learn the first four notes', text: 'On the A string, play fret 7, 7, 10, 7. Use finger 1 for fret 7 and finger 3 for fret 10.' },
      { title: 'Add the low notes', text: 'Play fret 5, then fret 3, then fret 2. Use finger 1 for fret 5, finger 2 for fret 3 and finger 1 for fret 2.' },
      { title: 'Play the whole riff', text: 'Play 7, 7, 10, 7, 5, 3, 2. Pause. Then play it again.' },
      { title: 'Play it with the click', text: 'Start at 80 BPM. Play the riff 4 times. Then try 100 BPM.' }
    ],
    riff: {
      label: 'Main riff',
      rows: [
        { label: 'Play left to right', steps: [step('', n(5, 7, '1')), step('', n(5, 7, '1')), step('', n(5, 10, '3')), step('', n(5, 7, '1')), step('', n(5, 5, '1')), step('', n(5, 3, '2')), step('', n(5, 2, '1'))] }
      ]
    },
    fingers: 'Use finger 1 for frets 2, 3 and 5. Use finger 3 for frets 7 and 10. Slide your hand along the string.',
    lefty: 'You fret with your right hand. The A string is still string 5. Keep your thumb behind the neck and let your fingers reach the frets.',
    smallHands: 'Fret 10 is far from fret 2. Move your whole hand, not just your fingers. Keep your thumb loose behind the neck.',
    slowBpm: 80,
    fastBpm: 100,
    passGoal: 'Play the whole riff slowly 3 times without stopping.'
  },
  {
    id: 'walk',
    number: 3,
    title: 'Walk',
    artist: 'Pantera',
    level: 'Easy',
    minutes: 6,
    tagline: 'Slow, heavy and only two frets.',
    goal: 'Play the slow heavy riff on the A string.',
    intro: 'This is a slow, heavy riff. You only need two frets on one string. Let the notes ring and keep the beat steady.',
    simplified: 'Simplified standard-tuning version on the A string. The original is lower and uses a bend.',
    tuning: 'Standard tuning. No capo. The original is in a lower tuning, so this version sounds higher.',
    steps: [
      { title: 'Find the A string', text: 'The A string is string 5. Put your finger on fret 5. Pluck it. That is the first note.' },
      { title: 'Add the next fret', text: 'Play fret 5, then fret 6. Use finger 1 for fret 5 and finger 2 for fret 6. Keep both fingers close.' },
      { title: 'Play the four-note pattern', text: 'Play 5, 5, 6, 5. Count 1, 2, 3, 4. Let the last note ring.' },
      { title: 'Repeat it slowly', text: 'Play the pattern 4 times. Keep the same speed. Do not rush.' },
      { title: 'Play it with the click', text: 'Start at 60 BPM. Play the pattern 4 times. Then try 80 BPM.' }
    ],
    riff: {
      label: 'Main riff',
      rows: [
        { label: 'Play left to right', steps: [step('', n(5, 5, '1')), step('', n(5, 5, '1')), step('', n(5, 6, '2')), step('', n(5, 5, '1'))] }
      ]
    },
    fingers: 'Use finger 1 on fret 5 and finger 2 on fret 6. Keep your thumb behind the neck.',
    lefty: 'You fret with your right hand. The A string is still string 5. The fret numbers are the same.',
    smallHands: 'Frets 5 and 6 are close together. Keep your fingers curved and close to the strings. Do not squeeze.',
    slowBpm: 60,
    fastBpm: 80,
    passGoal: 'Play the pattern 4 times slowly without stopping.'
  },
  {
    id: 'come-as-you-are',
    number: 4,
    title: 'Come As You Are',
    artist: 'Nirvana',
    level: 'Easy',
    minutes: 6,
    tagline: 'A two-string riff with a smooth, watery sound.',
    goal: 'Play the two-string riff on the D and G strings.',
    intro: 'This riff uses two strings next to each other. Most notes are open or on fret 1 and 2. Play it slowly and let the notes blend.',
    simplified: 'Simplified standard-tuning version on the D and G strings. The original is tuned down a whole step, so this version sounds one octave higher.',
    tuning: 'Standard tuning. No capo. The original uses D standard tuning.',
    steps: [
      { title: 'Find the D and G strings', text: 'The D string is string 4. The G string is string 3. They are next to each other. Pluck each open string.' },
      { title: 'Learn the first part', text: 'On the D string, play 0, 0, 1, 2. Use finger 1 for fret 1 and finger 2 for fret 2.' },
      { title: 'Add the G string', text: 'Play the G string open twice. Then play the D string 2, 2, 1, 0.' },
      { title: 'Add the last part', text: 'Play the G string fret 2 twice. Then play the D string 0, 1. Use finger 3 for the G string fret 2.' },
      { title: 'Play it with the click', text: 'Start at 80 BPM. Play the whole riff 3 times. Then try 105 BPM.' }
    ],
    riff: {
      label: 'Main riff',
      rows: [
        { label: 'First part', steps: [step('', n(4, 0)), step('', n(4, 0)), step('', n(4, 1, '1')), step('', n(4, 2, '2')), step('', n(3, 0)), step('', n(3, 0))] },
        { label: 'Second part', steps: [step('', n(4, 2, '2')), step('', n(4, 2, '2')), step('', n(4, 1, '1')), step('', n(4, 0)), step('', n(3, 2, '3')), step('', n(3, 2, '3'))] },
        { label: 'Last part', steps: [step('', n(4, 0)), step('', n(4, 1, '1'))] }
      ]
    },
    fingers: 'Use finger 1 for D string fret 1. Use finger 2 for D string fret 2. Use finger 3 for G string fret 2. Open strings need no finger.',
    lefty: 'You fret with your right hand. The D string is string 4 and the G string is string 3. The numbers are the same.',
    smallHands: 'Keep your fingers close to the frets. Use finger 2 for the D string fret 2 and finger 3 for the G string fret 2. If that feels tight, use finger 2 for both and move it.',
    slowBpm: 80,
    fastBpm: 105,
    passGoal: 'Play the whole riff slowly 3 times without stopping.'
  },
  {
    id: 'iron-man',
    number: 5,
    title: 'Iron Man',
    artist: 'Black Sabbath',
    level: 'Easy+',
    minutes: 7,
    tagline: 'Slow and heavy with two-note power chords.',
    goal: 'Play the slow heavy riff with two-note power chords.',
    intro: 'This riff uses power chords. A power chord is two notes played together: the root note and the note five steps above it. It sounds strong and heavy. Play it slowly.',
    simplified: 'Simplified low-position version with two-note power chords. The original uses higher frets and more notes.',
    tuning: 'Standard tuning. No capo.',
    steps: [
      { title: 'Learn the power chord shape', text: 'Put finger 1 on the A string fret 2. Put finger 3 on the D string fret 4. Play both strings together. That is B5.' },
      { title: 'Move the shape', text: 'Keep the same shape. Move it to A string fret 5 and D string fret 7. That is D5. Then move to A string fret 7 and D string fret 9. That is E5.' },
      { title: 'Learn the last shape', text: 'Move to A string fret 10 and D string fret 12. That is G5. Keep your thumb behind the neck.' },
      { title: 'Play the riff', text: 'Play B5, D5, E5, G5, D5, E5. Then play it again. Keep the chords short and even.' },
      { title: 'Play it with the click', text: 'Start at 60 BPM. Play the riff 3 times. Then try 80 BPM.' }
    ],
    riff: {
      label: 'Main riff',
      rows: [
        { label: 'Play left to right', steps: [step('B5', n(5, 2, '1'), n(4, 4, '3')), step('D5', n(5, 5, '1'), n(4, 7, '3')), step('E5', n(5, 7, '1'), n(4, 9, '3')), step('G5', n(5, 10, '1'), n(4, 12, '3')), step('D5', n(5, 5, '1'), n(4, 7, '3')), step('E5', n(5, 7, '1'), n(4, 9, '3'))] }
      ]
    },
    fingers: 'Use finger 1 for the root note and finger 3 for the fifth. For B5, finger 1 on A2 and finger 3 on D4. Keep the same shape as you move.',
    lefty: 'You fret with your right hand. The A string is string 5 and the D string is string 4. The shape is the same.',
    smallHands: 'The stretch is two frets. If it feels big, use finger 1 and finger 4, or play just the root note on the A string. Keep your thumb behind the neck.',
    slowBpm: 60,
    fastBpm: 80,
    passGoal: 'Play the riff twice slowly without stopping.'
  },
  {
    id: 'paranoid',
    number: 6,
    title: 'Paranoid',
    artist: 'Black Sabbath',
    level: 'Medium',
    minutes: 7,
    tagline: 'Fast and steady with three power chords.',
    goal: 'Play the fast verse riff with three power chords.',
    intro: 'This is the verse riff. It uses three power chords and a steady beat. Start slow. Speed comes later.',
    simplified: 'Simplified verse riff with two-note power chords. The intro hammer-on riff is left out.',
    tuning: 'Standard tuning. No capo.',
    steps: [
      { title: 'Learn E5', text: 'Play the low E string open and the A string fret 2 together. Use finger 1 on the A string. That is E5.' },
      { title: 'Learn D5 and G5', text: 'For D5, put finger 1 on A string fret 5 and finger 3 on D string fret 7. For G5, put finger 1 on low E string fret 3 and finger 3 on A string fret 5.' },
      { title: 'Play the pattern', text: 'Play E5, E5, D5, G5, D5, E5. Count 1, 2, 3, 4, 5, 6. Keep the chords short and tight.' },
      { title: 'Repeat it', text: 'Play the pattern 4 times. Keep the same speed. Do not speed up.' },
      { title: 'Play it with the click', text: 'Start at 90 BPM. Play the pattern 4 times. Then try 120 BPM.' }
    ],
    riff: {
      label: 'Verse riff',
      rows: [
        { label: 'Play left to right', steps: [step('E5', n(6, 0), n(5, 2, '1')), step('E5', n(6, 0), n(5, 2, '1')), step('D5', n(5, 5, '1'), n(4, 7, '3')), step('G5', n(6, 3, '1'), n(5, 5, '3')), step('D5', n(5, 5, '1'), n(4, 7, '3')), step('E5', n(6, 0), n(5, 2, '1'))] }
      ]
    },
    fingers: 'E5 uses finger 1 on A2. D5 uses fingers 1 and 3 on A5 and D7. G5 uses fingers 1 and 3 on low E3 and A5.',
    lefty: 'You fret with your right hand. The low E string is string 6 and the A string is string 5. The numbers are the same.',
    smallHands: 'Keep your thumb behind the neck. For E5, only one finger is needed. For D5 and G5, use fingers 1 and 3. If the stretch feels big, play just the root note.',
    slowBpm: 90,
    fastBpm: 120,
    passGoal: 'Play the pattern 4 times at 90 BPM without stopping.'
  },
  {
    id: 'back-in-black',
    number: 7,
    title: 'Back in Black',
    artist: 'AC/DC',
    level: 'Medium',
    minutes: 7,
    tagline: 'Three power chords and a rock-solid beat.',
    goal: 'Play the open-string power-chord riff.',
    intro: 'This riff uses three power chords with open strings. Each chord needs only one finger. The trick is to keep the beat steady and let the chords stop cleanly.',
    simplified: 'Simplified two-note power chords. The original uses three-note power chords and a full band arrangement.',
    tuning: 'Standard tuning. No capo.',
    steps: [
      { title: 'Learn E5', text: 'Play the low E string open and the A string fret 2 together. Use finger 1 on the A string. That is E5.' },
      { title: 'Learn D5', text: 'Play the D string open and the G string fret 2 together. Use finger 1 on the G string. That is D5.' },
      { title: 'Learn A5', text: 'Play the A string open and the D string fret 2 together. Use finger 1 on the D string. That is A5.' },
      { title: 'Play the riff', text: 'Play E5, D5, A5, A5. Then play it again. Keep the chords short and even.' },
      { title: 'Play it with the click', text: 'Start at 80 BPM. Play the riff 4 times. Then try 100 BPM.' }
    ],
    riff: {
      label: 'Main riff',
      rows: [
        { label: 'First time', steps: [step('E5', n(6, 0), n(5, 2, '1')), step('D5', n(4, 0), n(3, 2, '1')), step('A5', n(5, 0), n(4, 2, '1')), step('A5', n(5, 0), n(4, 2, '1'))] },
        { label: 'Second time', steps: [step('E5', n(6, 0), n(5, 2, '1')), step('D5', n(4, 0), n(3, 2, '1')), step('A5', n(5, 0), n(4, 2, '1')), step('A5', n(5, 0), n(4, 2, '1'))] }
      ]
    },
    fingers: 'Use finger 1 for every chord. E5: finger 1 on A2. D5: finger 1 on G2. A5: finger 1 on D2. The open strings ring without a finger.',
    lefty: 'You fret with your right hand. The low E string is string 6, the A string is string 5, the D string is string 4 and the G string is string 3. The numbers are the same.',
    smallHands: 'Each chord uses one finger. Keep your thumb behind the neck and press only the one fretted string. Let the open string ring.',
    slowBpm: 80,
    fastBpm: 100,
    passGoal: 'Play the riff 4 times at 80 BPM without stopping.'
  },
  {
    id: 'enter-sandman',
    number: 8,
    title: 'Enter Sandman',
    artist: 'Metallica',
    level: 'Medium+',
    minutes: 8,
    tagline: 'Slow and heavy with palm muting.',
    goal: 'Play the slow heavy riff with palm muting.',
    intro: 'This riff is slow and heavy. It uses three power chords and palm muting. Palm muting means resting the side of your strumming hand lightly on the strings near the bridge to make a short, chunky sound.',
    simplified: 'Simplified two-note power chords. The recorded version adds a slide and a fill.',
    tuning: 'Standard tuning. No capo.',
    steps: [
      { title: 'Learn E5', text: 'Play the low E string open and the A string fret 2 together. Use finger 1 on the A string. That is E5.' },
      { title: 'Learn G5 and F#5', text: 'For G5, put finger 1 on low E string fret 3 and finger 3 on A string fret 5. For F#5, move both fingers down one fret: low E fret 2 and A fret 4.' },
      { title: 'Add palm muting', text: 'Rest the side of your strumming hand lightly on the strings near the bridge. Play E5 four times with short, chunky notes.' },
      { title: 'Play the riff', text: 'Play E5 four times. Then play G5, F#5, G5, F#5. Then play E5 once. Keep it slow.' },
      { title: 'Play it with the click', text: 'Start at 70 BPM. Play the riff 3 times. Then try 90 BPM.' }
    ],
    riff: {
      label: 'Main riff',
      rows: [
        { label: 'First part', steps: [step('E5', n(6, 0), n(5, 2, '1')), step('E5', n(6, 0), n(5, 2, '1')), step('E5', n(6, 0), n(5, 2, '1')), step('E5', n(6, 0), n(5, 2, '1'))] },
        { label: 'Second part', steps: [step('G5', n(6, 3, '1'), n(5, 5, '3')), step('F#5', n(6, 2, '1'), n(5, 4, '3')), step('G5', n(6, 3, '1'), n(5, 5, '3')), step('F#5', n(6, 2, '1'), n(5, 4, '3')), step('E5', n(6, 0), n(5, 2, '1'))] }
      ]
    },
    fingers: 'E5 uses finger 1 on A2. G5 uses fingers 1 and 3 on low E3 and A5. F#5 uses fingers 1 and 3 on low E2 and A4.',
    lefty: 'You fret with your right hand. The low E string is string 6 and the A string is string 5. The numbers are the same.',
    smallHands: 'Keep your thumb behind the neck. For G5 and F#5, use fingers 1 and 3. If the stretch feels big, play just the root note on the low E string.',
    slowBpm: 70,
    fastBpm: 90,
    passGoal: 'Play the riff 3 times at 70 BPM with short, even notes.'
  },
  {
    id: 'highway-to-hell',
    number: 9,
    title: 'Highway to Hell',
    artist: 'AC/DC',
    level: 'Harder',
    minutes: 8,
    tagline: 'Three open chords and a fast rock beat.',
    goal: 'Play the open-chord riff with A, D and G.',
    intro: 'This riff uses three open chords: A, D and G. An open chord uses some strings without pressing them. Keep your strumming hand loose and change chords on time.',
    simplified: 'Simplified open-chord version. The original uses a D/F# chord and a faster rhythm.',
    tuning: 'Standard tuning. No capo.',
    steps: [
      { title: 'Learn A', text: 'Hold A: A string open, D string fret 2, G string fret 2, B string fret 2, high e open. Use fingers 1, 2 and 3. Strum from the A string down.' },
      { title: 'Learn D', text: 'Hold D: D string open, G string fret 2, B string fret 3, high e fret 2. Use finger 1 on G2, finger 3 on B3 and finger 2 on high e2. Strum from the D string down.' },
      { title: 'Learn G', text: 'Hold G: low E fret 3, A string fret 2, D, G and B open, high e fret 3. Use finger 2 on low E3, finger 1 on A2 and finger 3 on high e3. Strum all six strings.' },
      { title: 'Play the chord path', text: 'Play A, D, G, D, G, D, G, D, A. Strum each chord once. Keep the beat steady.' },
      { title: 'Play it with the click', text: 'Start at 90 BPM. Play the path 3 times. Then try 110 BPM.' }
    ],
    chordPath: ['A', 'D', 'G', 'D', 'G', 'D', 'G', 'D', 'A'],
    chordRefs: ['A', 'D', 'G'],
    chordRecipes: [
      { name: 'A', notes: 'A string 0 · D string 2 · G string 2 · B string 2 · high e 0' },
      { name: 'D', notes: 'D string 0 · G string 2 · B string 3 · high e 2' },
      { name: 'G', notes: 'low E string 3 · A string 2 · D 0 · G 0 · B 0 · high e 3' }
    ],
    micNotes: [
      n(5, 0), n(4, 2), n(3, 2), n(2, 2), n(1, 0),
      n(4, 0), n(3, 2), n(2, 3), n(1, 2),
      n(6, 3), n(5, 2), n(4, 0), n(3, 0), n(2, 0), n(1, 3)
    ],
    fingers: 'A: fingers 1, 2, 3 on D2, G2, B2. D: finger 1 on G2, finger 3 on B3, finger 2 on high e2. G: finger 2 on low E3, finger 1 on A2, finger 3 on high e3.',
    lefty: 'You fret with your right hand. The chord shapes are the same. Strum with your left hand and keep your right thumb behind the neck.',
    smallHands: 'Open chords need a small stretch. Keep your thumb behind the neck and your fingers curved. If A feels tight, press only the three fretted strings. If G feels wide, use finger 4 on high e3 instead of finger 3.',
    slowBpm: 90,
    fastBpm: 110,
    passGoal: 'Play the chord path 3 times at 90 BPM without stopping.'
  },
  {
    id: 'smells-like-teen-spirit',
    number: 10,
    title: 'Smells Like Teen Spirit',
    artist: 'Nirvana',
    level: 'Stretch goal',
    minutes: 9,
    tagline: 'Four power chords. Fast and loud. The stretch goal.',
    goal: 'Play the four-chord power riff at a steady speed.',
    intro: 'This is the stretch goal. It uses four power chords and a fast beat. Start slow. Keep the chords short and let your fretting hand move as one shape.',
    simplified: 'Simplified two-note power chords. The original uses three-note power chords and muted strums.',
    tuning: 'Standard tuning. No capo.',
    steps: [
      { title: 'Learn F5 and Bb5', text: 'For F5, put finger 1 on low E string fret 1 and finger 3 on A string fret 3. For Bb5, move the same shape to A string fret 1 and D string fret 3.' },
      { title: 'Learn Ab5 and Db5', text: 'For Ab5, put finger 1 on low E string fret 4 and finger 3 on A string fret 6. For Db5, move the same shape to A string fret 4 and D string fret 6.' },
      { title: 'Play the four chords', text: 'Play F5, Bb5, Ab5, Db5. Keep the chords short. Then play it again.' },
      { title: 'Keep the beat', text: 'Play the four chords 4 times. Count 1, 2, 3, 4. Do not rush the chord changes.' },
      { title: 'Play it with the click', text: 'Start at 90 BPM. Play the four chords 4 times. Then try 115 BPM.' }
    ],
    riff: {
      label: 'Main riff',
      rows: [
        { label: 'First time', steps: [step('F5', n(6, 1, '1'), n(5, 3, '3')), step('Bb5', n(5, 1, '1'), n(4, 3, '3')), step('Ab5', n(6, 4, '1'), n(5, 6, '3')), step('Db5', n(5, 4, '1'), n(4, 6, '3'))] },
        { label: 'Second time', steps: [step('F5', n(6, 1, '1'), n(5, 3, '3')), step('Bb5', n(5, 1, '1'), n(4, 3, '3')), step('Ab5', n(6, 4, '1'), n(5, 6, '3')), step('Db5', n(5, 4, '1'), n(4, 6, '3'))] }
      ]
    },
    fingers: 'Use fingers 1 and 3 for every power chord. F5: low E1 and A3. Bb5: A1 and D3. Ab5: low E4 and A6. Db5: A4 and D6.',
    lefty: 'You fret with your right hand. The low E string is string 6, the A string is string 5 and the D string is string 4. The shapes are the same.',
    smallHands: 'The shape is two frets wide. If it feels big, use fingers 1 and 4, or play just the root note. Keep your thumb behind the neck and move your whole hand.',
    slowBpm: 90,
    fastBpm: 115,
    passGoal: 'Play the four chords 4 times at 90 BPM without stopping.'
  }
];

export function getRiff(id) {
  return RIFF_COURSE.find((riff) => riff.id === id) || null;
}
