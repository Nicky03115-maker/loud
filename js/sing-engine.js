// Singing helpers and content. No DOM and no lyrics: only note names and vowels.

const NOTE_PC = {
  C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5,
  'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11
};

export function midiFor(noteName) {
  const match = String(noteName || '').trim().match(/^([A-G][#b]?)(-?\d)$/);
  if (!match || NOTE_PC[match[1]] === undefined) return null;
  return NOTE_PC[match[1]] + (Number(match[2]) + 1) * 12;
}

export function freqFor(noteName) {
  const midi = midiFor(noteName);
  if (midi === null) return 0;
  return 440 * 2 ** ((midi - 69) / 12);
}

export function centsBetween(frequency, targetFrequency) {
  const freq = Number(frequency);
  const target = Number(targetFrequency);
  if (!Number.isFinite(freq) || !Number.isFinite(target) || freq <= 0 || target <= 0) return NaN;
  return 1200 * Math.log2(freq / target);
}

function withPitch(item) {
  const note = typeof item === 'string' ? item : item.note;
  return { ...(typeof item === 'string' ? {} : item), note, midi: midiFor(note), freq: freqFor(note) };
}

// Five easy notes, low to high. All sit inside the comfortable C3 to C4 area.
export const PITCH_CHECK_NOTES = ['C3', 'D3', 'E3', 'G3', 'A3'].map(withPitch);

// Short voice range test: start easy, go up a few notes, then step back down.
export const RANGE_NOTES = [
  { note: 'G3', dir: 'start' },
  { note: 'A3', dir: 'up' },
  { note: 'B3', dir: 'up' },
  { note: 'C4', dir: 'up' },
  { note: 'B3', dir: 'down' },
  { note: 'G3', dir: 'down' },
  { note: 'E3', dir: 'down' },
  { note: 'D3', dir: 'down' },
  { note: 'C3', dir: 'down' }
].map(withPitch);

export function rangeDirectionLabel(dir) {
  if (dir === 'up') return 'Step up';
  if (dir === 'down') return 'Step down';
  return 'Start easy';
}

export function rangeSummary(matchedNotes) {
  const unique = [...new Set(matchedNotes.filter((note) => midiFor(note) !== null))]
    .sort((a, b) => midiFor(a) - midiFor(b));
  if (!unique.length) return 'No easy notes today. Rest your voice and try again later.';
  if (unique.length === 1) return `You sing easily on ${unique[0]}.`;
  return `You sing easily from ${unique[0]} to ${unique[unique.length - 1]}.`;
}

export function sortedNotes(notes) {
  return [...new Set(notes.filter((note) => midiFor(note) !== null))]
    .sort((a, b) => midiFor(a) - midiFor(b));
}

export function formatTime(totalSeconds) {
  const safe = Math.max(0, Math.ceil(Number(totalSeconds) || 0));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export function rangeWords(low, high) {
  if (!low && !high) return 'No saved range yet. Finish the test or pick your notes by hand.';
  if (!low || !high) return `One easy note saved: ${low || high}.`;
  let lo = low;
  let hi = high;
  if (midiFor(lo) > midiFor(hi)) { lo = high; hi = low; }
  const a = midiFor(lo);
  const b = midiFor(hi);
  if (a === null || b === null) return 'Pick two easy notes to save your range.';
  if (a === b) return `Your easy note today is ${lo}.`;
  const count = b - a + 1;
  return `Lowest easy note: ${lo}. Highest easy note: ${hi}. That is ${count} notes you can sing comfortably.`;
}

export function starsForPercent(percent) {
  const value = Math.max(0, Math.min(100, Number(percent) || 0));
  return value >= 80 ? 3 : value >= 55 ? 2 : value >= 30 ? 1 : 0;
}

export function closenessWords(cents) {
  const value = Number(cents);
  if (!Number.isFinite(value)) return 'No clear note heard yet.';
  const away = Math.abs(Math.round(value));
  if (away <= 12) return `Very close! Only ${away} cents away.`;
  const dir = value < 0 ? 'flat' : 'sharp';
  if (away <= 45) return `Close! ${away} cents ${dir}.`;
  if (away <= 90) return `${away} cents ${dir}. A little more practice will help.`;
  return `${away} cents ${dir}. Take a breath and try again softly.`;
}

export const RANGE_PICK_NOTES = ['C3', 'D3', 'E3', 'F3', 'G3', 'A3', 'B3', 'C4', 'D4', 'E4'];

export const WARMUPS = [
  {
    id: 'humming',
    title: 'Humming',
    tag: 'Gentle start',
    startLabel: 'Start humming',
    seconds: 120,
    intro: 'A soft "mmm" on one easy note. Feel the buzz, not the effort.',
    guide: [
      { at: 0, y: 0.6, label: 'Breathe in' },
      { at: 30, y: 0.45, label: 'Hum mmm' },
      { at: 60, y: 0.45, label: 'Feel the buzz' },
      { at: 90, y: 0.55, label: 'Keep it soft' },
      { at: 120, y: 0.55, label: 'Rest' }
    ],
    cues: [
      { at: 0, text: 'Breathe in through your nose. Let your belly move out.' },
      { at: 30, text: 'Close your lips and hum "mmm" softly.' },
      { at: 60, text: 'Feel the buzz in your lips and nose. Keep your jaw loose.' },
      { at: 90, text: 'Keep it quiet. If you feel any tickle, stop and rest.' }
    ]
  },
  {
    id: 'lip-trills',
    title: 'Lip trills',
    tag: 'Soft air',
    startLabel: 'Start lip trills',
    seconds: 120,
    intro: 'Let your lips flutter like a small motor. Keep the air steady.',
    guide: [
      { at: 0, y: 0.55, label: 'Relax lips' },
      { at: 30, y: 0.4, label: 'brrr' },
      { at: 60, y: 0.5, label: 'brrr' },
      { at: 90, y: 0.42, label: 'brrr' },
      { at: 120, y: 0.55, label: 'Rest' }
    ],
    cues: [
      { at: 0, text: 'Let your lips flutter and say "brrr".' },
      { at: 30, text: 'Use a steady, gentle stream of air. Do not push.' },
      { at: 60, text: 'If the trill stops, relax your lips and start again.' },
      { at: 90, text: 'Keep it light. Stop if you feel dizzy or tight.' }
    ]
  },
  {
    id: 'sirens',
    title: 'Sirens up and down',
    tag: 'Smooth slides',
    startLabel: 'Start sirens',
    seconds: 120,
    intro: 'Slide up and down on a soft "oo". Never push the top note.',
    guide: [
      { at: 0, y: 0.7, label: 'Low and soft' },
      { at: 30, y: 0.15, label: 'Slide up' },
      { at: 60, y: 0.7, label: 'Slide down' },
      { at: 90, y: 0.25, label: 'Slide up' },
      { at: 120, y: 0.65, label: 'Rest' }
    ],
    cues: [
      { at: 0, text: 'Start soft on a low easy note. Sing "oo".' },
      { at: 30, text: 'Slide up like a siren. Do not push the top note.' },
      { at: 60, text: 'Slide back down slowly with the same soft air.' },
      { at: 90, text: 'Keep it smooth. Stop if your throat feels tight.' }
    ]
  },
  {
    id: 'ng-slides',
    title: '"ng" slides',
    tag: 'Open buzz',
    startLabel: 'Start ng slides',
    seconds: 120,
    intro: 'Say "ng" like the end of the word "sing". Keep it light.',
    guide: [
      { at: 0, y: 0.65, label: 'Low and soft' },
      { at: 30, y: 0.2, label: 'Slide up' },
      { at: 60, y: 0.65, label: 'Slide down' },
      { at: 90, y: 0.3, label: 'Slide up' },
      { at: 120, y: 0.6, label: 'Rest' }
    ],
    cues: [
      { at: 0, text: 'Say "ng" like the end of the word "sing".' },
      { at: 30, text: 'Slide up a few notes on "ng". Keep your tongue soft.' },
      { at: 60, text: 'Slide slowly back down on "ng". Do not press.' },
      { at: 90, text: 'Finish soft. Shake out your shoulders and rest.' }
    ]
  },
  {
    id: 'mmm-to-ah',
    title: 'Mmm to ah',
    tag: 'Open softly',
    startLabel: 'Start mmm to ah',
    seconds: 60,
    intro: 'Start with a soft closed hum, then open your mouth to a gentle "ah".',
    guide: [
      { at: 0, y: 0.5, label: 'Hum mmm' },
      { at: 15, y: 0.5, label: 'Hum mmm' },
      { at: 30, y: 0.35, label: 'Open to ah' },
      { at: 45, y: 0.35, label: 'Soft ah' },
      { at: 60, y: 0.55, label: 'Rest' }
    ],
    cues: [
      { at: 0, text: 'Breathe in through your nose. Keep your shoulders still.' },
      { at: 15, text: 'Hum "mmm" softly on one easy note.' },
      { at: 30, text: 'Open your mouth slowly to "ah" with the same soft air.' },
      { at: 45, text: 'Keep "ah" gentle and round. Stop if your throat feels tight.' }
    ]
  },
  {
    id: 'easy-scale',
    title: 'Easy five-note scale',
    tag: 'Gentle scale',
    startLabel: 'Start easy scale',
    seconds: 60,
    intro: 'Sing five easy notes up and back down on "ah". Keep every note soft.',
    guide: [
      { at: 0, y: 0.75, label: 'Breathe in' },
      { at: 15, y: 0.15, label: 'Up: C D E G A' },
      { at: 30, y: 0.15, label: 'Top note soft' },
      { at: 45, y: 0.75, label: 'Down: A G E D C' },
      { at: 60, y: 0.75, label: 'Rest' }
    ],
    cues: [
      { at: 0, text: 'Breathe in through your nose. Let your belly move out.' },
      { at: 15, text: 'Sing up slowly on "ah": C3, D3, E3, G3, A3.' },
      { at: 30, text: 'Sing back down slowly: A3, G3, E3, D3, C3.' },
      { at: 45, text: 'Finish soft. Shake out your shoulders and rest.' }
    ]
  }
];

export const CLEAN_LESSONS = [
  {
    id: 'belly-breath',
    title: 'Breathe from the belly',
    kicker: 'Clean singing 1',
    summary: 'Strong singing starts with steady air, not a squeezed throat.',
    steps: [
      'Sit or stand tall and let your shoulders drop.',
      'Breathe in through your nose. Let your belly move out, not your shoulders.',
      'Breathe out slowly on a soft "sss" or "ah". Count to five if it feels easy.',
      'If it feels hard: lie on your back and put a hand on your belly to feel it rise.'
    ]
  },
  {
    id: 'open-throat',
    title: 'Keep the throat open',
    kicker: 'Clean singing 2',
    summary: 'A relaxed throat makes an open sound.',
    steps: [
      'Start with a soft yawn-sigh: "haah".',
      'Let your jaw hang loose and your tongue rest behind your bottom teeth.',
      'Picture warm air fogging a mirror. The sound should feel easy.',
      'Do not lift your chin or stretch your neck.'
    ]
  },
  {
    id: 'no-throat-push',
    title: 'Do not push from the throat',
    kicker: 'Clean singing 3',
    summary: 'Power comes from breath and belly support, not from squeezing your throat.',
    steps: [
      'Sing a soft "ah" on G3.',
      'Put one hand on your belly and one on the front of your throat.',
      'Your belly stays active. Your throat stays loose and wide.',
      'If your throat feels tight or your voice gets rough, stop and rest. Never push through it.'
    ]
  },
  {
    id: 'mic-and-amp',
    title: 'Use the mic and amp, not shouting',
    kicker: 'Clean singing 4',
    summary: 'Let the gear carry the volume so your voice can stay relaxed.',
    steps: [
      'Sing "ah" softly on G3 or A3. Keep the sound gentle.',
      'Hold the mic close to your mouth, about one fist away, or turn the amp toward you.',
      'Turn the volume up on the amp or mic instead of pushing your voice.',
      'If your throat feels tight, turn down and sing softer.'
    ]
  },
  {
    id: 'clean-rock-tone',
    title: 'Clean rock tone with safe grit',
    kicker: 'Clean singing 5 · The Corey Taylor sound',
    summary: 'Corey Taylor sings with power from breath and support. Copying a scream tone with your throat hurts. Learn the safe way instead.',
    steps: [
      'Breathe low into your belly and keep your throat relaxed.',
      'Sing "ah" on an easy note with steady air. Let the tone be clear and strong, not squeezed.',
      'For a little grit, add a soft breathy "h" before the "ah": "h-ah". Keep it light and quiet.',
      'Feel a gentle rattle? Keep it relaxed. Do not scratch or push from your throat.',
      'Use the mic and amp for volume. If it hurts, tickles or feels rough, stop and rest your voice for the day.'
    ]
  }
];

export const SCREAM_STOP_RULE = 'Stop at any pain, tickle or loss of voice, and rest for the day.';

export const SCREAM_STEPS = [
  {
    n: 1,
    title: 'Soft sigh',
    text: 'Breathe out gently: "hhh" or "hah". Drop your shoulders. Use no force.'
  },
  {
    n: 2,
    title: 'Add a creak',
    text: 'Keep the sigh very light. Let a tiny slow crackle or creak appear, like a door opening slowly. It stays quiet.'
  },
  {
    n: 3,
    title: 'Add voice',
    text: 'Add a tiny bit of soft voice into the creak: "ah". Keep it small and relaxed. If it scratches or hurts, stop.'
  },
  {
    n: 4,
    title: 'Volume through the mic',
    text: 'Turn the mic or amp up, not your throat. Let the gear make it loud while your throat stays quiet and relaxed.'
  }
];

export const VOICE_CARE = [
  'Drink water.',
  'Warm up first.',
  'Take breaks.',
  'Do not sing through pain.',
  'Rest after a lot of singing.'
];

// Short melody exercises for the scrolling singing view. No lyrics: just one
// easy vowel per exercise. Notes sit in the same easy range as the pitch check.
export const SCROLLER_EXERCISES = [
  {
    id: 'hold-three',
    title: 'Hold three notes',
    subtitle: 'Three easy held notes',
    vowel: 'ah',
    beatMs: 700,
    notes: [
      { note: 'G3', beat: 0, beats: 3 },
      { note: 'A3', beat: 4, beats: 3 },
      { note: 'G3', beat: 8, beats: 3 }
    ]
  },
  {
    id: 'up-down',
    title: 'Step up and down',
    subtitle: 'Short up and down pattern',
    vowel: 'oh',
    beatMs: 700,
    notes: [
      { note: 'G3', beat: 0, beats: 2 },
      { note: 'A3', beat: 2, beats: 2 },
      { note: 'B3', beat: 4, beats: 2 },
      { note: 'A3', beat: 6, beats: 2 },
      { note: 'G3', beat: 8, beats: 2 }
    ]
  },
  {
    id: 'la-run',
    title: 'La run',
    subtitle: 'Up and down on "la"',
    vowel: 'la',
    beatMs: 650,
    notes: [
      { note: 'G3', beat: 0, beats: 2 },
      { note: 'A3', beat: 2, beats: 2 },
      { note: 'B3', beat: 4, beats: 2 },
      { note: 'C4', beat: 6, beats: 2 },
      { note: 'B3', beat: 8, beats: 2 },
      { note: 'A3', beat: 10, beats: 2 },
      { note: 'G3', beat: 12, beats: 2 }
    ]
  }
].map((exercise) => ({
  ...exercise,
  totalBeats: Math.max(...exercise.notes.map((note) => note.beat + note.beats)),
  notes: exercise.notes.map((note) => ({ ...note, ...withPitch(note.note) }))
}));

// Short, practical tips for a young rock and metal singer.
export const SINGING_TIPS = [
  {
    title: 'Warm up soft',
    text: 'Hum "mmm" and do lip trills like "brrr" for a minute. Keep both quiet and easy.'
  },
  {
    title: 'Breathe from the belly',
    text: 'Breathe in through your nose. Let your belly move out. Keep your shoulders still.'
  },
  {
    title: 'Stand tall, jaw loose',
    text: 'Stand or sit tall. Drop your shoulders. Let your jaw hang loose and your tongue rest.'
  },
  {
    title: 'Match the scroller',
    text: 'Sing the vowel on each bar. Watch your voice line meet the bar. Hold it steady.'
  },
  {
    title: 'Shape the vowel',
    text: 'Keep "ah" open, "oh" round and "la" light. Move your mouth, not your throat.'
  },
  {
    title: 'Use an easy volume',
    text: 'Sing at a volume that feels easy. Use the mic or amp for loud, not your throat.'
  },
  {
    title: 'Stop if it hurts',
    text: 'Stop right away if you feel pain, a tickle or your voice gets rough. Rest for the day.'
  },
  {
    title: 'Drink water',
    text: 'Take small sips of water. Keep your throat wet. Do not shout over loud noise.'
  },
  {
    title: 'Cool down after singing',
    text: 'Hum softly and slide down to an easy low note. Then rest your voice for a while.'
  },
  {
    title: 'Build clean grit slowly',
    text: 'For a Corey Taylor style clean distortion, start with a soft breathy "h-ah". Add a little gentle rattle. Keep it quiet and relaxed. Try it for a few seconds at a time. Use the mic and amp for volume. Stop if it hurts or feels rough.'
  }
];

export const BREATH_DRILLS = [
  {
    id: 'steady-in',
    title: 'Steady in',
    tag: 'Belly breath',
    seconds: 30,
    intro: 'Breathe in slowly through your nose. Let your belly grow like a balloon. Keep your shoulders still.',
    cues: [
      { at: 0, text: 'Sit or stand tall. Rest one hand on your belly.' },
      { at: 4, text: 'Breathe in through your nose for 4 slow counts.' },
      { at: 14, text: 'Breathe out softly and rest. Do not hold your breath.' },
      { at: 22, text: 'Breathe in slowly again. Keep it easy.' }
    ]
  },
  {
    id: 'controlled-out',
    title: 'Steady out',
    tag: 'Long soft out',
    seconds: 35,
    intro: 'Breathe in through your nose, then let the air out slowly on "oo". Keep the out breath smooth.',
    cues: [
      { at: 0, text: 'Breathe in through your nose for 4 slow counts.' },
      { at: 6, text: 'Let the air out slowly on "oo" for 6 counts.' },
      { at: 16, text: 'Rest. Breathe in again. Do not push the last bit of air out.' },
      { at: 24, text: 'Breathe out slowly on "oo" one more time.' }
    ]
  },
  {
    id: 'hiss',
    title: 'Hiss',
    tag: 'Sss like a snake',
    seconds: 25,
    intro: 'Take a soft breath in. Let it out on "sss" like a slow snake. Keep the sound quiet and even.',
    cues: [
      { at: 0, text: 'Breathe in through your nose. Keep your jaw loose.' },
      { at: 4, text: 'Let the air out on "sss". Keep it soft and even.' },
      { at: 14, text: 'Rest and breathe in again.' },
      { at: 18, text: 'One more soft "sss". Do not squeeze your throat.' }
    ]
  },
  {
    id: 's-and-sh',
    title: '"S" and "sh"',
    tag: 'Two soft sounds',
    seconds: 35,
    intro: 'Breathe in through your nose. Let the air out on "sss", then on "shh". Keep both sounds soft and steady.',
    cues: [
      { at: 0, text: 'Breathe in through your nose for 4 slow counts.' },
      { at: 5, text: 'Let the air out on "sss" for 4 counts.' },
      { at: 11, text: 'Breathe in again. Then let it out on "shh" for 4 counts.' },
      { at: 20, text: 'Rest. If you feel dizzy, stop and breathe normally.' },
      { at: 27, text: 'Finish with one soft "shh". Keep it quiet.' }
    ]
  }
];

export const PITCH_GAMES = [
  {
    id: 'steady',
    title: 'Hold a steady note',
    subtitle: 'Hold one soft "ah" and keep it steady.',
    vowel: 'ah',
    beatMs: 900,
    notes: [
      { note: 'A3', beat: 0, beats: 4 }
    ]
  },
  {
    id: 'match',
    title: 'Match a note',
    subtitle: 'Hear one note, then sing it back.',
    vowel: 'ah',
    beatMs: 900,
    matchChoices: ['G3', 'A3', 'B3', 'C4'],
    notes: [
      { note: 'G3', beat: 0, beats: 4 }
    ]
  },
  {
    id: 'steps',
    title: 'Step up and down',
    subtitle: 'Sing G, A, B, A, G softly on "oh".',
    vowel: 'oh',
    beatMs: 600,
    notes: [
      { note: 'G3', beat: 0, beats: 2 },
      { note: 'A3', beat: 2, beats: 2 },
      { note: 'B3', beat: 4, beats: 2 },
      { note: 'A3', beat: 6, beats: 2 },
      { note: 'G3', beat: 8, beats: 2 }
    ]
  },
  {
    id: 'melody',
    title: 'Follow a short melody',
    subtitle: 'Climb up and back down on "ah".',
    vowel: 'ah',
    beatMs: 480,
    notes: [
      { note: 'G3', beat: 0, beats: 2 },
      { note: 'A3', beat: 2, beats: 2 },
      { note: 'B3', beat: 4, beats: 2 },
      { note: 'C4', beat: 6, beats: 2 },
      { note: 'B3', beat: 8, beats: 2 },
      { note: 'A3', beat: 10, beats: 2 },
      { note: 'G3', beat: 12, beats: 2 }
    ]
  }
].map((game) => {
  const totalBeats = game.notes.reduce((max, item) => Math.max(max, item.beat + item.beats), 0);
  return {
    ...game,
    totalBeats,
    notes: game.notes.map((item) => ({
      ...item,
      midi: midiFor(item.note),
      freq: freqFor(item.note)
    }))
  };
});

export const THROAT_OPTIONS = [
  {
    id: 'ok',
    label: 'Feels fine',
    short: 'Feels fine',
    advice: 'Good. Drink some water and warm up soft. Keep your voice easy and have fun.'
  },
  {
    id: 'rough',
    label: 'A bit rough',
    short: 'A bit rough',
    advice: 'Take a short rest. Sip water. Sing only if it feels easy. Stop if it gets worse.'
  },
  {
    id: 'sore',
    label: 'Sore',
    short: 'Sore',
    advice: 'Rest your voice today. No singing or screaming. Sip water. Tell an adult if it is still sore tomorrow.'
  },
  {
    id: 'hurts',
    label: 'Hurts',
    short: 'Hurts',
    advice: 'Stop singing now. Rest your voice. Tell an adult. If it hurts a lot, or it is hard to breathe or swallow, ask an adult to get medical help.'
  }
];

export const THROAT_NOTE = 'This is general singing care, not medical advice.';

export const SAFE_SCREAM_RULES = [
  'Never push through pain, a tickle, or a rough voice.',
  'Start quiet and short. Keep every try soft.',
  'Do not do a real hard scream. This path is for a safe rock sound only.',
  'Use the mic or amp for volume, not your throat.',
  'Stop and rest if anything hurts.'
];

export const SAFE_SCREAM_PATH = [
  {
    id: 'check',
    title: 'Check your voice first',
    text: 'Ask yourself: does my throat feel fine? If it feels rough, sore, or hurts, stop and rest. Drink some water. Use the throat check-in before you sing.'
  },
  {
    id: 'clean-shout',
    title: 'Find a clean shout',
    text: 'Say "hey" at speaking volume, like calling a friend across a small room. Let it come out easy. Start quiet and short. Do not scrape or push from your throat.'
  },
  {
    id: 'breath-support',
    title: 'Breathe and support',
    text: 'Put one hand on your belly. Breathe in through your nose and let your belly move out. Breathe out with a soft "hah". Support means steady belly air, not squeezing your throat.'
  },
  {
    id: 'gentle-yeah',
    title: 'Try a gentle "yeah"',
    text: 'With steady belly air, say "yeah" softly. Keep your throat loose and open like a soft yawn. Make it a little brighter, not louder. Keep it short. Never push.'
  },
  {
    id: 'corey-safe',
    title: 'Use the mic, not your throat',
    text: 'Turn up the mic or amp to be loud. Keep your voice relaxed and quiet. Corey Taylor sounds strong because of breath, control, and power. Copy his control, not a throat scream. If it hurts or your voice gets rough, stop and rest for the day.'
  }
];
