// Full-song charts for the 62 songs that were "Coming soon".
// Same shape as FULL_CHARTS in song-full-charts.js.

const r = (count, ...bars) => {
  const out = [];
  for (let i = 0; i < count; i += 1) out.push(...bars.map((bar) => bar.slice()));
  return out;
};

const sec = (name, bars, options = {}) => ({ name, bars, ...options });

export const COMING_SOON_CHARTS = {
  // 1-24
  'bring-em-back-alive': {
    bpm: 125,
    sections: [
      sec('Intro Riff', [['B5'], ['B5']], { repeat: 4 }),
      sec('Pre-Chorus', [['B5'], ['A5']], { repeat: 4 }),
      sec('Verse 1', [['D5'], ['E5'], ['D5'], ['E5']], { repeat: 6 }),
      sec('Chorus 1', [['B5'], ['B5'], ['B5'], ['B5']], { repeat: 4 }),
      sec('Verse 2', [['D5'], ['E5'], ['D5'], ['E5']], { repeat: 6 }),
      sec('Chorus 2', [['B5'], ['B5'], ['B5'], ['B5']], { repeat: 4 }),
      sec('Solo', [['D5'], ['E5'], ['D5'], ['E5']], { repeat: 4 }),
      sec('Break', [['B5'], ['B5']], { repeat: 4 }),
      sec('Chorus 3', [['B5'], ['B5'], ['B5'], ['B5']], { repeat: 4 }),
      sec('Outro', [['B5'], ['B5'], ['D5'], ['E5']], { repeat: 2 })
    ]
  },
  'oceans': {
    bpm: 85,
    note: 'Original uses open D tuning. This chart uses standard tuning with sounding chords and no capo.',
    sections: [
      sec('Intro', [['D'], ['C#5'], ['Bm'], ['D']]),
      sec('Verse 1', [['D'], ['C#5'], ['Bm'], ['D'], ['C#5'], ['Bm']]),
      sec('Pre-Chorus', [['B'], ['C'], ['B'], ['C']]),
      sec('Chorus 1', [['D'], ['C#5'], ['D'], ['C'], ['B'], ['C']], { repeat: 2 }),
      sec('Verse 2', [['D'], ['C#5'], ['Bm'], ['D'], ['C#5'], ['Bm']]),
      sec('Pre-Chorus 2', [['B'], ['C'], ['B'], ['C']]),
      sec('Chorus 2', [['D'], ['C#5'], ['D'], ['C'], ['B'], ['C']], { repeat: 2 }),
      sec('Outro', [['D'], ['C#5'], ['Bm'], ['D']])
    ]
  },
  'deep': {
    bpm: 160,
    note: 'Original uses open A slide guitar. This chart uses standard-tuning power chords and no capo.',
    sections: [
      sec('Intro', [['C5'], ['B5']], { repeat: 4 }),
      sec('Intro End', [['E5']], { repeat: 4 }),
      sec('Pre-Verse', [['F#5'], ['A5'], ['F#5'], ['C5', 'B5']], { repeat: 2 }),
      sec('Verse 1', [['F#5'], ['A5'], ['F#5'], ['A5'], ['F#5'], ['C5'], ['B5'], ['F#5'], ['A5']], { repeat: 3 }),
      sec('Chorus 1', [['F#5', 'C5', 'B5'], ['F#5', 'A5']], { repeat: 5 }),
      sec('Verse 2', [['F#5'], ['A5'], ['F#5'], ['A5'], ['F#5'], ['C5'], ['B5'], ['F#5'], ['A5']], { repeat: 3 }),
      sec('Chorus 2', [['F#5', 'C5', 'B5'], ['F#5', 'A5']], { repeat: 5 }),
      sec('Bridge', [['A5'], ['C5'], ['A5'], ['C5']], { repeat: 4 }),
      sec('Verse 3', [['F#5'], ['A5'], ['F#5'], ['A5'], ['F#5'], ['C5'], ['B5'], ['F#5'], ['A5']], { repeat: 3 }),
      sec('Chorus 3', [['F#5', 'C5', 'B5'], ['F#5', 'A5']], { repeat: 5 }),
      sec('Outro', [['C5'], ['B5'], ['A5'], ['A5']], { repeat: 5 })
    ]
  },
  'the-god-that-failed': {
    bpm: 83,
    sections: [
      sec('Intro', [['Eb5'], ['Eb5'], ['E5'], ['E5']], { repeat: 2 }),
      sec('Verse 1', [['Eb5'], ['Eb5'], ['E5'], ['E5'], ['Gb5'], ['E5'], ['Gb5'], ['E5']], { repeat: 2 }),
      sec('Pre-Chorus 1', [['E5'], ['E5'], ['Gb5'], ['Bb5']], { repeat: 2 }),
      sec('Chorus 1', [['Eb5'], ['Gb5'], ['Bb5'], ['Eb5'], ['Gb5'], ['Bb5'], ['Eb5'], ['Eb5']]),
      sec('Interlude', [['Eb5'], ['Eb5'], ['E5'], ['E5']]),
      sec('Verse 2', [['Eb5'], ['Eb5'], ['E5'], ['E5'], ['Gb5'], ['E5'], ['Gb5'], ['E5']], { repeat: 2 }),
      sec('Pre-Chorus 2', [['E5'], ['E5'], ['Gb5'], ['Bb5']], { repeat: 2 }),
      sec('Chorus 2', [['Eb5'], ['Gb5'], ['Bb5'], ['Eb5'], ['Gb5'], ['Bb5'], ['Eb5'], ['Eb5']]),
      sec('Solo', [['Eb5'], ['Gb5'], ['Bb5'], ['Eb5']], { repeat: 2 }),
      sec('Chorus 3', [['Eb5'], ['Gb5'], ['Bb5'], ['Eb5'], ['Gb5'], ['Bb5'], ['Eb5'], ['Eb5']], { repeat: 2 }),
      sec('Outro', [['Eb5'], ['Eb5'], ['E5'], ['E5']])
    ]
  },
  'my-friend-of-misery': {
    bpm: 120,
    sections: [
      sec('Intro', [['Dm'], ['A5'], ['Dm'], ['Am']], { repeat: 5 }),
      sec('Verse 1', [['Dm'], ['Am'], ['Dm'], ['Am'], ['Dm'], ['Am'], ['Dm'], ['A5']], { repeat: 4 }),
      sec('Chorus 1', [['F#5'], ['E5'], ['A5'], ['B5'], ['F#5'], ['E5'], ['A5'], ['Bb5']], { repeat: 2 }),
      sec('Instrumental', [['Dm'], ['A5'], ['Dm'], ['Am']], { repeat: 4 }),
      sec('Verse 2', [['Dm'], ['Am'], ['Dm'], ['Am'], ['Dm'], ['Am'], ['Dm'], ['A5']], { repeat: 4 }),
      sec('Chorus 2', [['F#5'], ['E5'], ['A5'], ['B5'], ['F#5'], ['E5'], ['A5'], ['Bb5']], { repeat: 2 }),
      sec('Bridge', [['Dm'], ['Bb5'], ['C5'], ['Dm']], { repeat: 5 }),
      sec('Solo', [['Dm'], ['A5'], ['F#5'], ['E5']], { repeat: 4 }),
      sec('Chorus 3', [['F#5'], ['E5'], ['A5'], ['B5'], ['F#5'], ['E5'], ['A5'], ['Bb5']], { repeat: 2 }),
      sec('Outro', [['Dm'], ['A5'], ['Dm'], ['Am']], { repeat: 5 })
    ]
  },
  'scared-of-fear': {
    bpm: 168,
    sections: [
      sec('Intro', [['Gm'], ['Bb'], ['F'], ['G']], { repeat: 4 }),
      sec('Verse 1', [['G'], ['G'], ['Bb'], ['F'], ['G'], ['G'], ['Bb'], ['F'], ['Em']], { repeat: 3 }),
      sec('Chorus 1', [['Eb5'], ['F5'], ['G5'], ['Bb5'], ['Eb5'], ['D5'], ['C5'], ['Bb5']], { repeat: 2 }),
      sec('Verse 2', [['G'], ['G'], ['Bb'], ['F'], ['G'], ['G'], ['Bb'], ['F'], ['Em']], { repeat: 3 }),
      sec('Chorus 2', [['Eb5'], ['F5'], ['G5'], ['Bb5'], ['Eb5'], ['D5'], ['C5'], ['Bb5']], { repeat: 2 }),
      sec('Solo', [['Gm'], ['Bb'], ['F'], ['G']], { repeat: 4 }),
      sec('Bridge 1', [['Gm'], ['F'], ['C'], ['Eb']], { repeat: 4 }),
      sec('Bridge 2', [['G5'], ['F5'], ['G5'], ['F5'], ['E5'], ['Eb5'], ['D5'], ['G5']], { repeat: 2 }),
      sec('Chorus 3', [['Eb5'], ['F5'], ['G5'], ['Bb5'], ['Eb5'], ['D5'], ['C5'], ['Bb5']], { repeat: 2 }),
      sec('Outro', [['G'], ['G'], ['G'], ['G']], { repeat: 5 })
    ]
  },
  'dark-matter': {
    bpm: 100,
    sections: [
      sec('Intro', [['E5'], ['E5'], ['F#5'], ['G5']], { repeat: 2 }),
      sec('Verse 1', [['E5'], ['E5'], ['G5'], ['A5'], ['Bb5'], ['E5'], ['E5'], ['G5'], ['A5'], ['Bb5']]),
      sec('Pre-Chorus', [['C5'], ['C5'], ['C5'], ['C5'], ['C5'], ['G5'], ['F#5'], ['D5'], ['C#5']]),
      sec('Chorus 1', [['E5'], ['G5'], ['A5'], ['Bb5'], ['E5'], ['G5'], ['A5'], ['Bb5']], { repeat: 2 }),
      sec('Verse 2', [['E5'], ['E5'], ['G5'], ['A5'], ['Bb5'], ['E5'], ['E5'], ['G5'], ['A5'], ['Bb5']]),
      sec('Pre-Chorus 2', [['C5'], ['C5'], ['C5'], ['C5'], ['C5'], ['G5'], ['F#5'], ['D5'], ['C#5']]),
      sec('Chorus 2', [['E5'], ['G5'], ['A5'], ['Bb5'], ['E5'], ['G5'], ['A5'], ['Bb5']], { repeat: 2 }),
      sec('Solo', [['E5'], ['F#5'], ['G5'], ['A5'], ['Bb5'], ['E5'], ['F#5'], ['G5']]),
      sec('Chorus 3', [['E5'], ['G5'], ['A5'], ['Bb5'], ['E5'], ['G5'], ['A5'], ['Bb5']], { repeat: 2 })
    ]
  },
  'wont-tell': {
    bpm: 86,
    sections: [
      sec('Intro', [['G#m'], ['E'], ['B'], ['C#m']]),
      sec('Verse 1', [['G#m'], ['E'], ['G#m'], ['E'], ['C#m'], ['G#m'], ['E'], ['C#m']]),
      sec('Chorus 1', [['B'], ['C#m'], ['A'], ['B'], ['C#m'], ['E'], ['B'], ['C#m'], ['A']], { repeat: 2 }),
      sec('Post-Chorus', [['E'], ['B'], ['E'], ['B']]),
      sec('Verse 2', [['G#m'], ['E'], ['G#m'], ['E'], ['C#m'], ['G#m'], ['E'], ['C#m']]),
      sec('Chorus 2', [['B'], ['C#m'], ['A'], ['B'], ['C#m'], ['E'], ['B'], ['C#m'], ['A']], { repeat: 2 }),
      sec('Bridge', [['E'], ['B'], ['C#m'], ['B'], ['E'], ['B'], ['F#'], ['E'], ['F#'], ['B']]),
      sec('Instrumental', [['C#m'], ['A'], ['B'], ['C#m']]),
      sec('Outro', [['E'], ['B'], ['C#m'], ['A'], ['B'], ['C#m'], ['E'], ['B']], { repeat: 2 })
    ]
  },
  'upper-hand': {
    bpm: 71,
    sections: [
      sec('Intro', [['F#m'], ['F'], ['A'], ['E']], { repeat: 2 }),
      sec('Verse 1', [['F#m'], ['F'], ['A'], ['E'], ['F#m'], ['F'], ['A'], ['E'], ['D'], ['A'], ['E'], ['E']]),
      sec('Chorus 1', [['D'], ['A'], ['G'], ['D'], ['A'], ['E'], ['D'], ['A'], ['G'], ['Bm'], ['E'], ['D']], { repeat: 2 }),
      sec('Solo', [['F#m'], ['F'], ['A'], ['E']], { repeat: 2 }),
      sec('Verse 2', [['F#m'], ['F'], ['A'], ['E'], ['F#m'], ['F'], ['A'], ['E'], ['D'], ['A'], ['E'], ['E']], { repeat: 2 }),
      sec('Chorus 2', [['D'], ['A'], ['G'], ['D'], ['A'], ['E'], ['D'], ['A'], ['G'], ['Bm'], ['E'], ['D']], { repeat: 2 }),
      sec('Post-Chorus', [['A'], ['B'], ['D'], ['A'], ['B'], ['D']]),
      sec('Outro', [['A'], ['B'], ['D'], ['A']])
    ]
  },
  'waiting-for-stevie': {
    bpm: 86,
    sections: [
      sec('Part I Intro', [['D'], ['Am'], ['F'], ['G'], ['D']]),
      sec('Verse 1', [['Bb'], ['Bb'], ['D'], ['D'], ['Bb'], ['Bb'], ['D'], ['C']], { repeat: 2 }),
      sec('Chorus 1', [['D'], ['Am'], ['F'], ['G'], ['D']], { repeat: 2 }),
      sec('Verse 2', [['Bb'], ['Bb'], ['D'], ['D'], ['Bb'], ['Bb'], ['D'], ['C']], { repeat: 2 }),
      sec('Chorus 2', [['D'], ['Am'], ['F'], ['G'], ['D']], { repeat: 2 }),
      sec('Bridge', [['Bm'], ['D'], ['G'], ['Em'], ['Bm'], ['D'], ['G'], ['Em'], ['A']]),
      sec('Instrumental', [['D'], ['Am'], ['F'], ['G'], ['D']]),
      sec('Chorus 3', [['D'], ['Am'], ['F'], ['G'], ['D']], { repeat: 3 }),
      sec('Solo', [['D'], ['Am'], ['F'], ['G'], ['D']]),
      sec('Outro', [['D'], ['Am'], ['F'], ['G'], ['D']], { repeat: 3 }),
      sec('Part II', [['D'], ['G'], ['D'], ['G']], { repeat: 4 })
    ]
  },
  'got-to-give': {
    bpm: 111,
    sections: [
      sec('Intro', [['E'], ['A'], ['E'], ['B'], ['E'], ['A'], ['E'], ['E']], { repeat: 2 }),
      sec('Verse 1', [['E'], ['A'], ['E'], ['B'], ['E'], ['A'], ['E'], ['D']], { repeat: 2 }),
      sec('Chorus 1', [['B'], ['A'], ['B'], ['A'], ['B'], ['A'], ['G'], ['A'], ['E']], { repeat: 2 }),
      sec('Break', [['E'], ['A'], ['E'], ['E']], { repeat: 2 }),
      sec('Verse 2', [['E'], ['A'], ['E'], ['B'], ['E'], ['A'], ['E'], ['D']], { repeat: 2 }),
      sec('Chorus 2', [['B'], ['A'], ['B'], ['A'], ['B'], ['A'], ['G'], ['A'], ['E']], { repeat: 2 }),
      sec('Bridge', [['B'], ['A'], ['E'], ['B'], ['A'], ['A'], ['G'], ['A'], ['E']], { repeat: 2 }),
      sec('Outro', [['E'], ['A'], ['E'], ['A']], { repeat: 4 })
    ]
  },
  'setting-sun': {
    bpm: 127,
    sections: [
      sec('Intro', [['G'], ['C'], ['G'], ['C']], { repeat: 3 }),
      sec('Verse 1', [['G'], ['G'], ['C'], ['C']], { repeat: 5 }),
      sec('Chorus 1', [['F'], ['C'], ['G'], ['G']], { repeat: 4 }),
      sec('Instrumental', [['G'], ['C'], ['G'], ['C']], { repeat: 2 }),
      sec('Verse 2', [['G'], ['G'], ['C'], ['C']], { repeat: 5 }),
      sec('Chorus 2', [['F'], ['C'], ['G'], ['G']], { repeat: 4 }),
      sec('Instrumental 2', [['Dm'], ['C'], ['G'], ['G']], { repeat: 4 }),
      sec('Bridge', [['Dm'], ['C'], ['G'], ['G']], { repeat: 4 }),
      sec('Instrumental 3', [['F'], ['C'], ['G'], ['G']], { repeat: 2 }),
      sec('Chorus 3', [['F'], ['C'], ['G'], ['G']], { repeat: 5 }),
      sec('Outro', [['F'], ['C'], ['G'], ['G']], { repeat: 4 }),
      sec('Outro 2', [['F'], ['C'], ['G'], ['G']], { repeat: 4 })
    ]
  },
  'wreckage': {
    bpm: 104,
    note: 'One guitar on the record uses open G tuning. This chart uses standard tuning and no capo.',
    sections: [
      sec('Intro', [['G'], ['Bm'], ['G'], ['Bm'], ['G'], ['Bm'], ['Em'], ['D']], { repeat: 2 }),
      sec('Verse 1', [['G'], ['Bm'], ['G'], ['Bm'], ['G'], ['Bm'], ['Em'], ['D']]),
      sec('Pre-Chorus', [['C'], ['G'], ['Em'], ['D']]),
      sec('Verse 2', [['G'], ['Bm'], ['G'], ['Bm'], ['G'], ['Bm'], ['Em'], ['D']]),
      sec('Pre-Chorus 2', [['C'], ['G'], ['Em'], ['D']]),
      sec('Chorus 1', [['G'], ['F'], ['Em'], ['Am'], ['G'], ['F'], ['Em'], ['Am']], { repeat: 2 }),
      sec('Verse 3', [['G'], ['Bm'], ['G'], ['Bm'], ['G'], ['Bm'], ['Em'], ['D']]),
      sec('Pre-Chorus 3', [['C'], ['G'], ['Em'], ['D']]),
      sec('Bridge', [['C'], ['C'], ['Bm'], ['Bm']], { repeat: 2 }),
      sec('Chorus 2', [['G'], ['F'], ['Em'], ['Am'], ['G'], ['F'], ['Em'], ['Am']], { repeat: 2 }),
      sec('Outro', [['C'], ['G'], ['Em'], ['D']], { repeat: 2 })
    ]
  },
  'tremor-christ': {
    bpm: 156,
    sections: [
      sec('Intro', [['A'], ['G#5'], ['A'], ['E']], { repeat: 4 }),
      sec('Verse 1', [['A'], ['G#5'], ['A'], ['G#5'], ['A'], ['G#5'], ['A'], ['G#5']], { repeat: 2 }),
      sec('Chorus 1', [['F#5'], ['G#5'], ['F#5'], ['G#5']], { repeat: 4 }),
      sec('Instrumental', [['A'], ['G#5'], ['A'], ['G#5']], { repeat: 4 }),
      sec('Verse 2', [['A'], ['G#5'], ['A'], ['G#5'], ['A'], ['G#5'], ['A'], ['G#5']], { repeat: 2 }),
      sec('Chorus 2', [['F#5'], ['G#5'], ['F#5'], ['G#5']], { repeat: 4 }),
      sec('Instrumental 2', [['A'], ['G#5'], ['A'], ['G#5']], { repeat: 4 }),
      sec('Bridge', [['A'], ['G#5'], ['A'], ['G#5']], { repeat: 4 }),
      sec('Chorus 3', [['F#5'], ['G#5'], ['F#5'], ['G#5']], { repeat: 4 }),
      sec('Outro', [['F#5'], ['G#5'], ['F#5'], ['G#5']], { repeat: 4 })
    ]
  },
  'nothingman': {
    bpm: 96,
    sections: [
      sec('Intro', [['F'], ['Dm'], ['C'], ['Bb']]),
      sec('Verse 1', [['F'], ['Dm'], ['C'], ['Bb'], ['F'], ['Dm'], ['C'], ['Bb']], { repeat: 2 }),
      sec('Pre-Chorus', [['Dm'], ['Dm'], ['Bb'], ['C'], ['C'], ['Am']]),
      sec('Chorus 1', [['F'], ['F'], ['Bb'], ['C'], ['C'], ['F'], ['F'], ['Bb'], ['C']], { repeat: 2 }),
      sec('Verse 2', [['F'], ['Dm'], ['C'], ['Bb'], ['F'], ['Dm'], ['C'], ['Bb']], { repeat: 2 }),
      sec('Pre-Chorus 2', [['Dm'], ['Dm'], ['Bb'], ['C'], ['C'], ['Am']]),
      sec('Chorus 2', [['F'], ['F'], ['Bb'], ['C'], ['C'], ['F'], ['F'], ['Bb'], ['C']], { repeat: 2 }),
      sec('Bridge', [['Dm'], ['Bb'], ['F'], ['C']]),
      sec('Chorus 3', [['F'], ['F'], ['Bb'], ['C'], ['C'], ['F'], ['F'], ['Bb'], ['C']], { repeat: 2 }),
      sec('Outro', [['F'], ['Dm'], ['C'], ['Bb']])
    ]
  },
  'whipping': {
    bpm: 165,
    sections: [
      sec('Intro', [['E'], ['E'], ['E'], ['E'], ['E'], ['G'], ['A'], ['C']]),
      sec('Verse 1', [['E'], ['G'], ['A'], ['C']], { repeat: 6 }),
      sec('Interlude', [['E'], ['G'], ['A'], ['C']], { repeat: 2 }),
      sec('Chorus 1', [['Em'], ['Em'], ['Em'], ['Em']], { repeat: 4 }),
      sec('Verse 2', [['E'], ['G'], ['A'], ['C']], { repeat: 6 }),
      sec('Chorus 2', [['Em'], ['Em'], ['Em'], ['Em']], { repeat: 4 }),
      sec('Bridge', [['E'], ['G'], ['A'], ['C']], { repeat: 2 }),
      sec('Outro', [['Em'], ['Em'], ['Em'], ['Em']], { repeat: 4 })
    ]
  },
  'pry-to': {
    bpm: 103,
    note: 'Original is a short single-note riff with no chord chart. This is a playable standard-tuning version on Am.',
    sections: [
      sec('Intro Riff', [['Am'], ['Am'], ['Am'], ['Am']], { repeat: 2 }),
      sec('Middle Stabs', [['D#5'], ['G5'], ['C5'], ['C5']], { repeat: 2 }),
      sec('Outro Riff', [['Am'], ['Am'], ['Am'], ['Am']], { repeat: 2 }),
      sec('End', [['Am']])
    ]
  },
  'bugs': {
    bpm: 65,
    note: 'Original is accordion-led. This is a standard-tuning guitar arrangement with no capo.',
    sections: [
      sec('Intro', [['Bb'], ['Bb'], ['F'], ['F']], { repeat: 2 }),
      sec('Verse 1', [['Bb'], ['Bb'], ['F'], ['F']], { repeat: 2 }),
      sec('Verse 2', [['Bb'], ['Bb'], ['F'], ['F']], { repeat: 2 }),
      sec('Verse 3', [['Bb'], ['Bb'], ['F'], ['F']], { repeat: 2 }),
      sec('Outro', [['Eb'], ['Eb'], ['Eb'], ['Eb']], { repeat: 3 })
    ]
  },
  'satans-bed': {
    bpm: 140,
    sections: [
      sec('Intro', [['A'], ['G'], ['A'], ['G']], { repeat: 2 }),
      sec('Verse 1', [['A'], ['G'], ['A'], ['G']], { repeat: 6 }),
      sec('Chorus 1', [['C'], ['G'], ['D'], ['A']], { repeat: 2 }),
      sec('Verse 2', [['A'], ['G'], ['A'], ['G']], { repeat: 6 }),
      sec('Chorus 2', [['C'], ['G'], ['D'], ['A']], { repeat: 2 }),
      sec('Bridge', [['A'], ['A'], ['A'], ['A']], { repeat: 2 }),
      sec('Verse 3', [['A'], ['G'], ['A'], ['G']], { repeat: 6 }),
      sec('Chorus 3', [['C'], ['G'], ['D'], ['A']], { repeat: 2 }),
      sec('Outro', [['C'], ['G'], ['D'], ['A']], { repeat: 2 })
    ]
  },
  'aya-davanita': {
    bpm: 131,
    sections: [
      sec('Vamp Intro', [['E'], ['Em7'], ['E'], ['Em7']], { repeat: 4 }),
      sec('Vamp 1', [['E'], ['Em7'], ['E'], ['Em7']], { repeat: 8 }),
      sec('Vamp 2', [['E'], ['Em7'], ['A'], ['Em7']], { repeat: 8 }),
      sec('Vamp 3', [['E'], ['Em7'], ['E'], ['Em7']], { repeat: 4 }),
      sec('Outro', [['E'], ['Em7'], ['E'], ['Em7']], { repeat: 2 })
    ]
  },
  'stupidmop': {
    bpm: 76,
    note: 'Original is a sound collage with no fixed chords. This is a playable standard-tuning drone version on E.',
    sections: [
      sec('Drone 1', [['E5'], ['E5'], ['Em7'], ['Em7']], { repeat: 8 }),
      sec('Drone 2', [['E5'], ['E5'], ['Em7'], ['Em7']], { repeat: 8 }),
      sec('Drone 3', [['E5'], ['E5'], ['Em7'], ['Em7']], { repeat: 8 }),
      sec('Drone 4', [['E5'], ['E5'], ['Em7'], ['Em7']], { repeat: 8 }),
      sec('Outro', [['E5'], ['Em7'], ['E5'], ['Em7']], { repeat: 4 })
    ]
  },
  'got-the-life': {
    bpm: 125,
    note: 'Original uses a 7-string guitar in A standard. This chart uses 6-string D standard tuning with power chords.',
    sections: [
      sec('Intro', [['A5'], ['G5'], ['Eb5'], ['D5']], { repeat: 2 }),
      sec('Verse 1', [['A5'], ['G5'], ['Eb5'], ['D5']], { repeat: 4 }),
      sec('Chorus 1', [['A5'], ['G5'], ['Eb5'], ['D5']], { repeat: 4 }),
      sec('Verse 2', [['A5'], ['G5'], ['Eb5'], ['D5']], { repeat: 4 }),
      sec('Chorus 2', [['A5'], ['G5'], ['Eb5'], ['D5']], { repeat: 4 }),
      sec('Interlude', [['D5'], ['C#5'], ['D5'], ['C#5']], { repeat: 4 }),
      sec('Verse 3', [['A5'], ['G5'], ['Eb5'], ['D5']], { repeat: 4 }),
      sec('Bridge', [['A5'], ['G5'], ['Eb5'], ['D5']], { repeat: 2 }),
      sec('Chorus 3', [['A5'], ['G5'], ['Eb5'], ['D5']], { repeat: 4 }),
      sec('Outro', [['A5'], ['G5'], ['Eb5'], ['D5']], { repeat: 2 })
    ]
  },
  'infallible': {
    bpm: 76,
    sections: [
      sec('Intro', [['F5'], ['Eb5'], ['Db5'], ['C5']], { repeat: 4 }),
      sec('Verse 1', [['F5'], ['Eb5'], ['Db5'], ['C5']], { repeat: 4 }),
      sec('Pre-Chorus', [['Db5'], ['B5'], ['Db5'], ['B5']]),
      sec('Chorus 1', [['Ab5'], ['Gb5'], ['F5'], ['Eb5']], { repeat: 4 }),
      sec('Verse 2', [['F5'], ['Eb5'], ['Db5'], ['C5']], { repeat: 4 }),
      sec('Pre-Chorus 2', [['Db5'], ['B5'], ['Db5'], ['B5']]),
      sec('Chorus 2', [['Ab5'], ['Gb5'], ['F5'], ['Eb5']], { repeat: 4 }),
      sec('Solo', [['F5'], ['Eb5'], ['Db5'], ['C5']], { repeat: 2 }),
      sec('Chorus 3', [['Ab5'], ['Gb5'], ['F5'], ['Eb5']], { repeat: 2 }),
      sec('Outro', [['Db5'], ['B5'], ['Db5'], ['B5']])
    ]
  },
  'crown-of-thorns-pj': {
    bpm: 72,
    sections: [
      sec('Intro', [['A'], ['G'], ['A'], ['G']]),
      sec('Verse 1', [['D'], ['A'], ['C'], ['Bm'], ['G'], ['D'], ['A'], ['C'], ['Bm'], ['G']]),
      sec('Chorus 1', [['D'], ['C#5'], ['D'], ['C#5'], ['A'], ['C'], ['Bm'], ['C'], ['Bm'], ['G']]),
      sec('Verse 2', [['D'], ['A'], ['C'], ['Bm'], ['G'], ['D'], ['A'], ['C'], ['Bm'], ['G']]),
      sec('Chorus 2', [['D'], ['C#5'], ['D'], ['C#5'], ['A'], ['C'], ['Bm'], ['C'], ['Bm'], ['G']]),
      sec('Bridge', [['A'], ['C'], ['C'], ['Bm'], ['G'], ['A'], ['C'], ['D']]),
      sec('Chorus 3', [['D'], ['C#5'], ['D'], ['C#5'], ['A'], ['C'], ['Bm'], ['C'], ['Bm'], ['G']], { repeat: 2 }),
      sec('Outro', [['Em'], ['D'], ['Em'], ['G'], ['Em'], ['C'], ['Bm'], ['A']])
    ]
  },
  // 25-48
  'unthought-known': {
    bpm: 119,
    sections: [
      sec('Intro', [['F'], ['Dm'], ['C'], ['C']], { repeat: 2 }),
      sec('Verse 1', [['F'], ['Dm'], ['C'], ['C']], { repeat: 6 }),
      sec('Chorus 1', [['Dm'], ['F'], ['C'], ['G']], { repeat: 6 }),
      sec('Solo', [['F'], ['Dm'], ['C'], ['C']], { repeat: 2 }),
      sec('Verse 2', [['F'], ['Dm'], ['C'], ['C']], { repeat: 6 }),
      sec('Chorus 2', [['Dm'], ['F'], ['C'], ['G']], { repeat: 6 }),
      sec('Outro', [['F'], ['Dm'], ['C'], ['C']], { repeat: 4 })
    ]
  },
  'quick-escape': {
    bpm: 164,
    sections: [
      sec('Intro', [['D'], ['E'], ['D'], ['E']], { repeat: 4 }),
      sec('Verse 1', [['D'], ['E'], ['D'], ['E']], { repeat: 8 }),
      sec('Pre-Chorus', [['D'], ['E'], ['D'], ['E']], { repeat: 4 }),
      sec('Chorus 1', [['C'], ['A'], ['E'], ['E'], ['C'], ['A'], ['B'], ['E']], { repeat: 2 }),
      sec('Verse 2', [['D'], ['E'], ['D'], ['E']], { repeat: 8 }),
      sec('Pre-Chorus 2', [['D'], ['E'], ['D'], ['E']], { repeat: 4 }),
      sec('Chorus 2', [['C'], ['A'], ['E'], ['E'], ['C'], ['A'], ['B'], ['E']], { repeat: 2 }),
      sec('Instrumental', [['D'], ['E'], ['D'], ['E']], { repeat: 4 }),
      sec('Bridge', [['C'], ['A'], ['E'], ['E']], { repeat: 4 }),
      sec('Outro Solo', [['D'], ['E'], ['D'], ['E']], { repeat: 4 })
    ]
  },
  'giving-in': {
    bpm: 152,
    sections: [
      sec('Intro', [['G#5'], ['B5'], ['C#5'], ['E5']], { repeat: 4 }),
      sec('Verse 1', [['G#5'], ['B5'], ['C#5'], ['G#5']], { repeat: 4 }),
      sec('Pre-Verse', [['G#5'], ['B5'], ['C#5'], ['B5']], { repeat: 2 }),
      sec('Chorus 1', [['G#5'], ['B5'], ['C#5'], ['C#5']], { repeat: 4 }),
      sec('Verse 2', [['G#5'], ['B5'], ['C#5'], ['G#5']], { repeat: 4 }),
      sec('Pre-Verse 2', [['G#5'], ['B5'], ['C#5'], ['B5']], { repeat: 2 }),
      sec('Chorus 2', [['G#5'], ['B5'], ['C#5'], ['C#5']], { repeat: 4 }),
      sec('Solo', [['G#5'], ['B5'], ['C#5'], ['E5']], { repeat: 4 }),
      sec('Bridge', [['G#5'], ['B5'], ['G5'], ['F#5']], { repeat: 4 }),
      sec('Breakdown', [['G#5'], ['B5'], ['C#5'], ['C#5']], { repeat: 2 }),
      sec('Outro', [['G#5'], ['B5'], ['C#5'], ['E5']], { repeat: 2 })
    ]
  },
  'blue-monday': {
    bpm: 130,
    sections: [
      sec('Intro', [['Gb5'], ['Db5'], ['Eb5'], ['Ab5'], ['Db5'], ['Eb5']], { repeat: 2 }),
      sec('Verse 1', [['Gb5'], ['Db5'], ['Eb5'], ['Ab5'], ['Db5'], ['Eb5']], { repeat: 4 }),
      sec('Chorus 1', [['Gb5'], ['Db5'], ['Eb5'], ['Ab5'], ['Db5'], ['Eb5']], { repeat: 2 }),
      sec('Verse 2', [['Gb5'], ['Db5'], ['Eb5'], ['Ab5'], ['Db5'], ['Eb5']], { repeat: 4 }),
      sec('Interlude', [['Gb5'], ['Db5'], ['Eb5'], ['Ab5']], { repeat: 2 }),
      sec('Verse 3', [['Gb5'], ['Db5'], ['Eb5'], ['Ab5'], ['Db5'], ['Eb5']], { repeat: 4 }),
      sec('Interlude 2', [['Gb5'], ['Db5'], ['Eb5'], ['Ab5']], { repeat: 2 }),
      sec('Verse 4', [['Gb5'], ['Db5'], ['Eb5'], ['Ab5'], ['Db5'], ['Eb5']], { repeat: 4 }),
      sec('Chorus 2', [['Gb5'], ['Db5'], ['Eb5'], ['Ab5'], ['Db5'], ['Eb5']], { repeat: 2 }),
      sec('Chorus 3', [['Gb5'], ['Db5'], ['Eb5'], ['Ab5'], ['Db5'], ['Eb5']], { repeat: 2 })
    ]
  },
  'the-laugh-track': {
    bpm: 157,
    sections: [
      sec('Verse 1', [['Gm'], ['Eb'], ['Bb'], ['D']], { repeat: 3 }),
      sec('Pre-Chorus', [['G5'], ['Eb5'], ['D5'], ['Db5'], ['D5'], ['G5'], ['Eb5'], ['D5']]),
      sec('Chorus 1', [['Eb5'], ['Bb5'], ['F5'], ['G5'], ['D5'], ['Eb5'], ['Bb5'], ['F5'], ['D5']], { repeat: 3 }),
      sec('Break', [['G5'], ['Eb5'], ['D5'], ['Db5']]),
      sec('Verse 2', [['Gm'], ['Eb'], ['Bb'], ['D']], { repeat: 3 }),
      sec('Pre-Chorus 2', [['G5'], ['Eb5'], ['D5'], ['Db5'], ['D5'], ['G5'], ['Eb5'], ['D5']]),
      sec('Chorus 2', [['Eb5'], ['Bb5'], ['F5'], ['G5'], ['D5'], ['Eb5'], ['Bb5'], ['F5'], ['D5']], { repeat: 3 }),
      sec('Bridge 1', [['Gm'], ['Eb'], ['Bb'], ['D']]),
      sec('Break 2', [['G5'], ['Eb5'], ['D5'], ['Db5']]),
      sec('Bridge 2', [['Gm'], ['Eb'], ['Bb'], ['D']]),
      sec('Chorus 3', [['Eb5'], ['Bb5'], ['F5'], ['G5'], ['D5'], ['Eb5'], ['Bb5'], ['F5'], ['D5']], { repeat: 2 }),
      sec('Outro', [['Gm'], ['Eb'], ['Bb'], ['D']], { repeat: 3 })
    ]
  },
  'a-work-of-art': {
    bpm: 200,
    note: 'Original uses a 7-string drop A guitar. This chart uses 6-string Drop A tuning with power chords.',
    sections: [
      sec('Intro', [['C5'], ['G5'], ['C5'], ['Ab5'], ['Eb5'], ['C5'], ['Ab5'], ['G5']], { repeat: 4 }),
      sec('Verse 1', [['Ab5'], ['G5'], ['Ab5'], ['G5']], { repeat: 4 }),
      sec('Pre-Chorus', [['Ab5'], ['G5'], ['Ab5'], ['G5']], { repeat: 4 }),
      sec('Chorus 1', [['C5'], ['Ab5'], ['Eb5'], ['G5']], { repeat: 4 }),
      sec('Verse 2', [['Ab5'], ['G5'], ['Ab5'], ['G5']], { repeat: 4 }),
      sec('Pre-Chorus 2', [['Ab5'], ['G5'], ['Ab5'], ['G5']], { repeat: 4 }),
      sec('Chorus 2', [['C5'], ['Ab5'], ['Eb5'], ['G5']], { repeat: 4 }),
      sec('Bridge 1', [['C5'], ['Ab5'], ['Eb5'], ['G5']], { repeat: 4 }),
      sec('Bridge 2', [['C5'], ['Ab5'], ['G5'], ['C5']], { repeat: 4 }),
      sec('Bridge 3', [['C5'], ['Eb5'], ['Ab5'], ['G5']], { repeat: 4 }),
      sec('Interlude', [['C5'], ['G5'], ['C5'], ['Ab5']], { repeat: 4 }),
      sec('Final Chorus', [['D5'], ['Bb5'], ['F5'], ['A5']], { repeat: 4 }),
      sec('Outro', [['C5'], ['G5'], ['C5'], ['Ab5']], { repeat: 4 })
    ]
  },
  'the-american-nightmare': {
    bpm: 120,
    sections: [
      sec('Intro', [['Dm'], ['Bb'], ['Am'], ['Gm']]),
      sec('Verse 1', [['Dm'], ['Bb'], ['Am'], ['Gm']], { repeat: 4 }),
      sec('Verse 2', [['Dm'], ['Bb'], ['Am'], ['Gm'], ['Dm'], ['Bb']], { repeat: 2 }),
      sec('Pre-Chorus', [['Dm'], ['Bb'], ['Am'], ['Gm']]),
      sec('Chorus 1', [['Dm'], ['Bb'], ['Am'], ['Gm'], ['Dm'], ['Bb'], ['Am']], { repeat: 2 }),
      sec('Verse 3', [['Dm'], ['Bb'], ['Am'], ['Gm'], ['Dm'], ['Bb'], ['Am'], ['Gm'], ['Dm'], ['Am']], { repeat: 2 }),
      sec('Pre-Chorus 2', [['Dm'], ['Bb'], ['Am'], ['Gm']]),
      sec('Chorus 2', [['Dm'], ['Bb'], ['Am'], ['Gm'], ['Dm'], ['Bb'], ['Am']], { repeat: 2 }),
      sec('Bridge', [['Dm'], ['Bb'], ['Am'], ['Gm']], { repeat: 2 }),
      sec('Pre-Chorus 3', [['Dm'], ['Bb'], ['Am'], ['Gm']]),
      sec('Chorus 3', [['Dm'], ['Bb'], ['Am'], ['Gm'], ['Dm'], ['Bb'], ['Am']], { repeat: 2 })
    ]
  },
  'stabbing-in-the-dark': {
    bpm: 165,
    sections: [
      sec('Intro', [['Bb5'], ['Eb5'], ['Gb5'], ['F5']], { repeat: 4 }),
      sec('Chorus 1', [['Bb5'], ['Eb5'], ['Gb5'], ['F5']], { repeat: 4 }),
      sec('Post-Chorus', [['Gb5'], ['F5'], ['Bb5'], ['Bb5']], { repeat: 4 }),
      sec('Verse 1', [['Bb5'], ['F5'], ['Eb5'], ['Gb5'], ['F5'], ['Bb5'], ['F5'], ['Eb5'], ['Gb5'], ['F5']], { repeat: 2 }),
      sec('Chorus 2', [['Bb5'], ['Eb5'], ['Gb5'], ['F5']], { repeat: 4 }),
      sec('Post-Chorus 2', [['Gb5'], ['F5'], ['Bb5'], ['Bb5']], { repeat: 4 }),
      sec('Verse 2', [['Bb5'], ['F5'], ['Eb5'], ['Gb5'], ['F5'], ['Bb5'], ['F5'], ['Eb5'], ['Gb5'], ['F5']], { repeat: 2 }),
      sec('Chorus 3', [['Bb5'], ['Eb5'], ['Gb5'], ['F5']], { repeat: 4 }),
      sec('Sound Bit', [['Bb5'], ['Eb5'], ['Gb5'], ['F5']], { repeat: 2 }),
      sec('Bridge', [['Eb5'], ['F5'], ['Eb5'], ['Gb5'], ['F5']], { repeat: 2 }),
      sec('Solo', [['Bb5'], ['Eb5'], ['Gb5'], ['F5']], { repeat: 4 }),
      sec('Chorus 4', [['Bb5'], ['Eb5'], ['Gb5'], ['F5']], { repeat: 4 })
    ]
  },
  'a-grave-mistake': {
    bpm: 175,
    note: 'Original uses drop A tuning. This chart uses standard tuning with sounding chords and no capo.',
    sections: [
      sec('Intro', [['F#m'], ['E'], ['C#m'], ['D']], { repeat: 4 }),
      sec('Verse 1', [['F#m'], ['E'], ['C#m'], ['D'], ['E'], ['F#m'], ['E'], ['F#m'], ['D'], ['E']], { repeat: 2 }),
      sec('Pre-Chorus 1', [['D'], ['E'], ['F#m'], ['D'], ['C#5'], ['F#m'], ['D'], ['C#5']], { repeat: 2 }),
      sec('Chorus 1', [['F#m'], ['D'], ['A'], ['E'], ['F#m'], ['D'], ['A'], ['E'], ['F#m']], { repeat: 2 }),
      sec('Verse 2', [['F#m'], ['E'], ['C#m'], ['D'], ['E'], ['F#m'], ['E'], ['F#m'], ['D'], ['E']], { repeat: 2 }),
      sec('Pre-Chorus 2', [['D'], ['E'], ['F#m'], ['D'], ['C#5'], ['F#m'], ['D'], ['C#5']], { repeat: 2 }),
      sec('Chorus 2', [['F#m'], ['D'], ['A'], ['E'], ['F#m'], ['D'], ['A'], ['E'], ['F#m']], { repeat: 2 }),
      sec('Bridge', [['F#m'], ['E'], ['D'], ['C#5']], { repeat: 4 }),
      sec('Solo', [['F#m'], ['D'], ['A'], ['E']], { repeat: 4 }),
      sec('Chorus 3', [['F#m'], ['D'], ['A'], ['E'], ['F#m'], ['D'], ['A'], ['E'], ['F#m']], { repeat: 2 }),
      sec('Outro', [['F#m'], ['E'], ['D'], ['C#5']], { repeat: 4 })
    ]
  },
  'thank-god-its-friday': {
    bpm: 158,
    sections: [
      sec('Intro', [['C#m'], ['A'], ['E'], ['G#5']], { repeat: 2 }),
      sec('Verse 1', [['C#m'], ['A'], ['E'], ['G#5']], { repeat: 4 }),
      sec('Verse 2', [['C#m'], ['C#m'], ['G#m'], ['G#m'], ['A'], ['G#5']], { repeat: 2 }),
      sec('Chorus 1', [['A'], ['G#5'], ['C#m'], ['F#m'], ['A'], ['G#5'], ['C#m'], ['A'], ['E'], ['G#5']], { repeat: 2 }),
      sec('Verse 3', [['C#m'], ['A'], ['E'], ['G#5']], { repeat: 4 }),
      sec('Interlude', [['C#m'], ['A'], ['E'], ['G#5']], { repeat: 2 }),
      sec('Chorus 2', [['A'], ['G#5'], ['C#m'], ['F#m'], ['A'], ['G#5'], ['C#m'], ['A'], ['E'], ['G#5']], { repeat: 2 }),
      sec('Bridge', [['A'], ['G#5'], ['C#m'], ['A'], ['G#5'], ['C#m'], ['F#m'], ['A'], ['F#m'], ['A'], ['G#5']], { repeat: 2 }),
      sec('Outro', [['C#m'], ['A'], ['E'], ['G#5']], { repeat: 4 })
    ]
  },
  'your-numbers-up': {
    bpm: 158,
    note: 'Original uses a 7-string guitar in drop G#. This chart uses 6-string standard tuning with power chords.',
    sections: [
      sec('Intro', [['C#5'], ['C#5'], ['C#5'], ['C5']], { repeat: 4 }),
      sec('Intro 2', [['C#5'], ['C5'], ['F#5'], ['G#5'], ['F#5'], ['C#5']], { repeat: 2 }),
      sec('Chorus 1', [['C#5'], ['F#5'], ['G#5'], ['A5'], ['G#5'], ['F#5']], { repeat: 4 }),
      sec('Bridge', [['C#5'], ['C5'], ['F#5'], ['G#5'], ['F#5'], ['C#5']], { repeat: 2 }),
      sec('Chorus 2', [['C#5'], ['F#5'], ['G#5'], ['A5'], ['G#5'], ['F#5']], { repeat: 4 }),
      sec('Outro', [['C#5'], ['C#5'], ['C#5'], ['C5']], { repeat: 4 })
    ]
  },
  'forty-six-and-2': {
    bpm: 80,
    sections: [
      sec('Intro Riff', [['D5'], ['D5'], ['D5'], ['D5']], { repeat: 8 }),
      sec('Verse 1', [['D5'], ['D5'], ['D5'], ['D5']], { repeat: 3 }),
      sec('Chorus 1', [['D5'], ['C5'], ['Bb5'], ['Eb5']], { repeat: 3 }),
      sec('Interlude', [['D5'], ['C5'], ['Eb5'], ['D5'], ['C5'], ['Eb5'], ['D5'], ['C5'], ['Eb5'], ['D5'], ['Bb5'], ['C5']], { repeat: 2 }),
      sec('Verse 2', [['D5'], ['D5'], ['D5'], ['D5']], { repeat: 3 }),
      sec('Chorus 2', [['D5'], ['C5'], ['Bb5'], ['Eb5']], { repeat: 3 }),
      sec('Bridge', [['D5'], ['D5'], ['D5'], ['D5']], { repeat: 3 }),
      sec('Outro', [['D5'], ['C5'], ['Bb5'], ['Eb5']], { repeat: 3 })
    ]
  },
  'click-click-boom': {
    bpm: 96,
    sections: [
      sec('Intro', [['Db5'], ['B5'], ['Gb5'], ['Db5']], { repeat: 4 }),
      sec('Verse 1', [['Db5'], ['D5'], ['E5'], ['Db5']], { repeat: 4 }),
      sec('Intro 2', [['Db5'], ['B5'], ['Gb5'], ['Db5']], { repeat: 2 }),
      sec('Interlude', [['A5'], ['Gb5'], ['A5'], ['Gb5']], { repeat: 2 }),
      sec('Intro 3', [['Db5'], ['B5'], ['Gb5'], ['Db5']], { repeat: 2 }),
      sec('Verse 2', [['Db5'], ['D5'], ['E5'], ['Db5']], { repeat: 4 }),
      sec('Intro 4', [['Db5'], ['B5'], ['Gb5'], ['Db5']], { repeat: 2 }),
      sec('Interlude 2', [['A5'], ['Gb5'], ['A5'], ['Gb5']], { repeat: 2 }),
      sec('Bridge', [['Db5'], ['B5'], ['Gb5'], ['Db5']], { repeat: 2 }),
      sec('Outro', [['Db5'], ['B5'], ['Gb5'], ['Db5']], { repeat: 2 })
    ]
  },
  'sad': {
    bpm: 142,
    sections: [
      sec('Intro', [['Dm'], ['F'], ['Am'], ['Dm']], { repeat: 2 }),
      sec('Verse 1', [['Dm'], ['F'], ['Am'], ['Dm']], { repeat: 3 }),
      sec('Chorus 1', [['F'], ['Am'], ['Bb'], ['A'], ['Dm']], { repeat: 4 }),
      sec('Verse 2', [['Dm'], ['F'], ['Am'], ['Dm']], { repeat: 3 }),
      sec('Chorus 2', [['F'], ['Am'], ['Bb'], ['A'], ['Dm']], { repeat: 4 }),
      sec('Bridge', [['C'], ['A'], ['C'], ['A'], ['Dm']], { repeat: 3 }),
      sec('Solo', [['Dm'], ['F'], ['Am'], ['Dm']], { repeat: 3 }),
      sec('Chorus 3', [['F'], ['Am'], ['Bb'], ['A'], ['Dm']], { repeat: 4 }),
      sec('Outro', [['Dm'], ['F'], ['Am'], ['Dm']], { repeat: 2 })
    ]
  },
  'i-got-id': {
    bpm: 93,
    sections: [
      sec('Intro', [['D'], ['Bb'], ['D'], ['Bb'], ['D'], ['C']], { repeat: 2 }),
      sec('Verse 1', [['D'], ['Bb'], ['D'], ['Bb'], ['D'], ['C']]),
      sec('Pre-Chorus 1', [['Bm'], ['F#'], ['G'], ['G']], { repeat: 4 }),
      sec('Chorus 1', [['D'], ['Am'], ['C'], ['G']], { repeat: 4 }),
      sec('Instrumental', [['D'], ['Bb'], ['D'], ['Bb'], ['D'], ['C']]),
      sec('Verse 2', [['D'], ['Bb'], ['D'], ['Bb'], ['D'], ['C']]),
      sec('Pre-Chorus 2', [['Bm'], ['F#'], ['G'], ['G']], { repeat: 4 }),
      sec('Chorus 2', [['D'], ['Am'], ['C'], ['G']], { repeat: 4 }),
      sec('Instrumental 2', [['D'], ['Bb'], ['D'], ['Bb'], ['D'], ['C']]),
      sec('Outro', [['D'], ['Bb'], ['D'], ['Bb'], ['C'], ['Bb'], ['D']], { repeat: 2 })
    ]
  },
  'fuckin-up': {
    bpm: 117,
    note: 'Original uses Drop D tuning. This chart uses standard tuning with power chords and no capo.',
    sections: [
      sec('Intro', [['D5'], ['D5'], ['C5'], ['D5'], ['D5'], ['C5'], ['D5'], ['C5']], { repeat: 4 }),
      sec('Verse 1', [['D5'], ['A5'], ['C5'], ['F5'], ['G5'], ['F5'], ['G5'], ['G5']], { repeat: 2 }),
      sec('Chorus 1', [['D5'], ['A5'], ['C5'], ['C5']], { repeat: 4 }),
      sec('Instrumental', [['D5'], ['D5'], ['C5'], ['D5']], { repeat: 4 }),
      sec('Verse 2', [['D5'], ['A5'], ['C5'], ['F5'], ['G5'], ['F5'], ['G5'], ['G5']], { repeat: 2 }),
      sec('Chorus 2', [['D5'], ['A5'], ['C5'], ['C5']], { repeat: 4 }),
      sec('Instrumental 2', [['D5'], ['D5'], ['C5'], ['D5']], { repeat: 4 }),
      sec('Bridge', [['D5'], ['C5'], ['Bb5'], ['Bb5'], ['C5']], { repeat: 4 }),
      sec('Outro', [['D5'], ['D5'], ['C5'], ['D5']], { repeat: 4 })
    ]
  },
  'state-of-love-and-trust': {
    bpm: 160,
    sections: [
      sec('Intro', [['F'], ['Am'], ['F'], ['Am']], { repeat: 2 }),
      sec('Verse 1', [['F'], ['Am'], ['F'], ['Am'], ['F'], ['Am'], ['F'], ['Am']], { repeat: 2 }),
      sec('Chorus 1', [['F'], ['Am'], ['C'], ['G'], ['Am'], ['B'], ['C'], ['D']], { repeat: 2 }),
      sec('Verse 2', [['F'], ['Am'], ['F'], ['Am'], ['F'], ['Am'], ['F'], ['Am']], { repeat: 2 }),
      sec('Chorus 2', [['F'], ['Am'], ['C'], ['G'], ['Am'], ['B'], ['C'], ['D']], { repeat: 2 }),
      sec('Bridge', [['F'], ['Am'], ['F'], ['Am']], { repeat: 2 }),
      sec('Solo 1', [['F'], ['Am'], ['C'], ['G'], ['Am'], ['B'], ['C'], ['D']], { repeat: 2 }),
      sec('Chorus 3', [['F'], ['Am'], ['C'], ['G'], ['Am'], ['B'], ['C'], ['D']], { repeat: 2 }),
      sec('Solo 2', [['F'], ['Am'], ['C'], ['G'], ['Am'], ['B'], ['C'], ['D']], { repeat: 2 }),
      sec('Outro', [['F'], ['Am'], ['F'], ['Am']], { repeat: 2 })
    ]
  },
  'it-is-the-end': {
    bpm: 93,
    sections: [
      sec('Intro', [['C#5'], ['C#5'], ['C#5'], ['C#5']], { repeat: 2 }),
      sec('Verse 1', [['C#5'], ['C#5'], ['D5'], ['C#5']], { repeat: 2 }),
      sec('Breakdown', [['C#5'], ['C#5'], ['C#5'], ['C#5']]),
      sec('Pre-Chorus', [['F#5'], ['F#5'], ['G#5'], ['G#5']]),
      sec('Chorus 1', [['C#5'], ['F#5'], ['A5'], ['G#5'], ['C5']], { repeat: 4 }),
      sec('Break', [['C#5'], ['C#5'], ['C#5'], ['C#5']]),
      sec('Verse 2', [['C#5'], ['C#5'], ['D5'], ['C#5']], { repeat: 2 }),
      sec('Breakdown 2', [['C#5'], ['C#5'], ['C#5'], ['C#5']]),
      sec('Pre-Chorus 2', [['F#5'], ['F#5'], ['G#5'], ['G#5']]),
      sec('Chorus 2', [['C#5'], ['F#5'], ['A5'], ['G#5'], ['C5']], { repeat: 4 }),
      sec('Bridge', [['C#5'], ['G#5'], ['A5'], ['A5']]),
      sec('Outro', [['C#5'], ['A5'], ['F#5'], ['G#5']])
    ]
  },
  'down-in-a-hole': {
    bpm: 96,
    sections: [
      sec('Intro', [['Ab5'], ['Gb5'], ['Db5'], ['Ab5']], { repeat: 2 }),
      sec('Verse 1', [['Ab5'], ['Gb5'], ['Db5'], ['Ab5']], { repeat: 4 }),
      sec('Chorus 1', [['C#5'], ['B5'], ['F#5'], ['C#5'], ['B5'], ['F#5'], ['Db5'], ['Eb5'], ['E5'], ['B5'], ['F#5'], ['E5'], ['Ab5']], { repeat: 2 }),
      sec('Instrumental', [['Ab5'], ['Gb5'], ['Db5'], ['Ab5']]),
      sec('Verse 2', [['Ab5'], ['Gb5'], ['Db5'], ['Ab5']], { repeat: 4 }),
      sec('Chorus 2', [['C#5'], ['B5'], ['F#5'], ['C#5'], ['B5'], ['F#5'], ['Db5'], ['Eb5'], ['E5'], ['B5'], ['F#5'], ['E5'], ['Ab5']], { repeat: 2 }),
      sec('Instrumental 2', [['Ab5'], ['Gb5'], ['Db5'], ['Ab5']]),
      sec('Verse 3', [['Ab5'], ['Gb5'], ['Db5'], ['Ab5']], { repeat: 4 }),
      sec('Chorus 3', [['C#5'], ['B5'], ['F#5'], ['C#5'], ['B5'], ['F#5'], ['Db5'], ['Eb5'], ['E5'], ['B5'], ['F#5'], ['E5'], ['Ab5']]),
      sec('Outro', [['Ab5'], ['Gb5'], ['Db5'], ['Ab5']], { repeat: 2 })
    ]
  },
  'jesus-doesnt-want-me': {
    bpm: 115,
    sections: [
      sec('Intro', [['Eb5'], ['Db5'], ['Ab5'], ['Ab5']], { repeat: 2 }),
      sec('Verse 1', [['Eb5'], ['Db5'], ['Ab5'], ['Ab5']], { repeat: 4 }),
      sec('Chorus 1', [['Eb5'], ['Db5'], ['Eb5'], ['Db5'], ['Eb5'], ['Db5'], ['Ab5']], { repeat: 2 }),
      sec('Verse 2', [['Eb5'], ['Db5'], ['Ab5'], ['Ab5']], { repeat: 4 }),
      sec('Chorus 2', [['Eb5'], ['Db5'], ['Eb5'], ['Db5'], ['Eb5'], ['Db5'], ['Ab5']], { repeat: 2 }),
      sec('Instrumental', [['Eb5'], ['Db5'], ['Ab5'], ['Ab5']]),
      sec('Chorus 3', [['Eb5'], ['Db5'], ['Eb5'], ['Db5'], ['Eb5'], ['Db5'], ['Ab5']], { repeat: 2 }),
      sec('Verse 3', [['Eb5'], ['Db5'], ['Ab5'], ['Ab5']], { repeat: 4 }),
      sec('Outro', [['Eb5'], ['Db5'], ['Ab5'], ['Ab5']])
    ]
  },
  'oh-me': {
    bpm: 72,
    sections: [
      sec('Intro', [['Eb5'], ['Db5'], ['Eb5'], ['Db5']]),
      sec('Verse 1', [['Eb5'], ['Db5'], ['Db5'], ['B5'], ['Db5'], ['Eb5']]),
      sec('Verse 2', [['Eb5'], ['Db5'], ['Db5'], ['B5'], ['Db5'], ['Eb5']]),
      sec('Verse 3', [['Eb5'], ['Db5'], ['Db5'], ['B5'], ['Db5'], ['Eb5']]),
      sec('Chorus', [['Gb5'], ['Eb5'], ['Gb5'], ['Eb5'], ['Gb5'], ['Eb5'], ['Gb5'], ['Eb5'], ['B5'], ['Db5'], ['Eb5']]),
      sec('Solo', [['Gb5'], ['Eb5'], ['Gb5'], ['Db5']]),
      sec('Verse 4', [['Eb5'], ['Db5'], ['Db5'], ['B5'], ['Db5'], ['Eb5']]),
      sec('Verse 5', [['Eb5'], ['Db5'], ['Db5'], ['B5'], ['Db5'], ['Eb5']]),
      sec('Chorus 2', [['Gb5'], ['Eb5'], ['Gb5'], ['Eb5'], ['Gb5'], ['Eb5'], ['Gb5'], ['Eb5'], ['B5'], ['Db5'], ['Eb5']]),
      sec('Outro', [['B5'], ['Db5'], ['Eb5'], ['Eb5']])
    ]
  },
  'blind': {
    bpm: 92,
    note: 'Original uses a 7-string guitar in A D G C F A D. This chart uses 6-string D standard tuning with power chords.',
    sections: [
      sec('Intro', [['D5'], ['Eb5'], ['D5'], ['Eb5']], { repeat: 4 }),
      sec('Main Riff', [['A5'], ['A5'], ['A5'], ['A5']], { repeat: 4 }),
      sec('Verse 1', [['D5'], ['Bb5'], ['A5'], ['D5']], { repeat: 4 }),
      sec('Verse 2', [['D5'], ['Bb5'], ['A5'], ['D5']], { repeat: 4 }),
      sec('Chorus 1', [['D5'], ['Eb5'], ['D5'], ['Eb5'], ['G#5'], ['C#5']], { repeat: 2 }),
      sec('Bridge', [['D5'], ['Bb5'], ['A5'], ['A5']], { repeat: 2 }),
      sec('Chorus 2', [['D5'], ['Eb5'], ['D5'], ['Eb5'], ['G#5'], ['C#5']], { repeat: 2 }),
      sec('Outro', [['D5'], ['Eb5'], ['D5'], ['Eb5']], { repeat: 4 })
    ]
  },
  'once': {
    bpm: 114,
    sections: [
      sec('Intro', [['A5'], ['A5'], ['A5'], ['A5']], { repeat: 4 }),
      sec('Verse 1', [['A5'], ['A5'], ['C5'], ['D5'], ['A5'], ['A5'], ['C5'], ['D5']], { repeat: 2 }),
      sec('Chorus 1', [['G'], ['A'], ['Bb'], ['C'], ['G'], ['A'], ['Bb'], ['C']], { repeat: 2 }),
      sec('Verse 2', [['A5'], ['A5'], ['C5'], ['D5'], ['A5'], ['A5'], ['C5'], ['D5']], { repeat: 2 }),
      sec('Chorus 2', [['G'], ['A'], ['Bb'], ['C'], ['G'], ['A'], ['Bb'], ['C']], { repeat: 2 }),
      sec('Bridge', [['A5'], ['A5'], ['A5'], ['A5']], { repeat: 4 }),
      sec('Solo', [['G'], ['A'], ['Bb'], ['C']], { repeat: 4 }),
      sec('Outro', [['G'], ['A'], ['Bb'], ['C'], ['A5']], { repeat: 2 })
    ]
  },
  'jesus-of-suburbia': {
    bpm: 147,
    sections: [
      sec('Part I Intro', [['Db5'], ['Bb5'], ['Gb5'], ['Ab5']], { repeat: 4 }),
      sec('Part I Verse', [['Db5'], ['Bb5'], ['Gb5'], ['Ab5']], { repeat: 6 }),
      sec('Part I Chorus', [['Gb5'], ['Ab5'], ['Gb5'], ['Ab5'], ['Gb5'], ['Ab5'], ['Db5'], ['Ab5'], ['Gb5']], { repeat: 2 }),
      sec('Part I Interlude', [['Db5'], ['Ab5'], ['Gb5'], ['Gb5']], { repeat: 2 }),
      sec('Part II Verse', [['C#5'], ['Bb'], ['G#5'], ['F#5']], { repeat: 6 }),
      sec('Part II Chorus', [['Bb'], ['G#5'], ['C#5'], ['F#5'], ['Bb'], ['G#5'], ['F#5']], { repeat: 2 }),
      sec('Part III Verse', [['G#5'], ['C#5'], ['G#5'], ['C#5'], ['F#5'], ['C#5'], ['G#5'], ['G#5']], { repeat: 5 }),
      sec('Part III Bridge', [['A'], ['G#5'], ['A'], ['G#5']], { repeat: 4 }),
      sec('Part III Chorus', [['F#5'], ['G#5'], ['C#5'], ['G#5']], { repeat: 2 }),
      sec('Part IV Verse', [['G#5'], ['Cm'], ['C#5'], ['G#5'], ['Eb']], { repeat: 6 }),
      sec('Part IV Chorus', [['G#5'], ['Cm'], ['C#5'], ['G#5'], ['Eb']], { repeat: 4 }),
      sec('Part V Intro', [['G#5'], ['F#5'], ['C#5'], ['C#5']], { repeat: 4 }),
      sec('Part V Verse', [['C#5'], ['G#5'], ['F#5'], ['C#5'], ['Eb'], ['G#5'], ['C#5']], { repeat: 6 }),
      sec('Part V Chorus', [['F#5'], ['C#5'], ['G#5'], ['F#5'], ['C#5'], ['G#5'], ['F#5'], ['C#5'], ['G#5']], { repeat: 6 }),
      sec('Part V Outro', [['Db5'], ['Ab5'], ['Gb5'], ['Ab5']], { repeat: 4 })
    ]
  },
  // 49-62
  'are-we-the-waiting-st-jimmy': {
    bpm: 69,
    sections: [
      sec('Part I Intro', [['Ab5'], ['Ab5'], ['Db5'], ['Db5']]),
      sec('Part I Verse 1', [['Ab5'], ['Ab5'], ['Db5'], ['Db5']], { repeat: 2 }),
      sec('Part I Pre-Chorus', [['F5'], ['Eb5'], ['Db5']], { repeat: 2 }),
      sec('Part I Chorus', [['Ab5'], ['Ab5'], ['Db5'], ['Db5']], { repeat: 2 }),
      sec('Part I Verse 2', [['Ab5'], ['Ab5'], ['Db5'], ['Db5']], { repeat: 2 }),
      sec('Part I Pre-Chorus 2', [['F5'], ['Eb5'], ['Db5']], { repeat: 2 }),
      sec('Part I Outro', [['Ab5'], ['Ab5'], ['Db5'], ['Db5']], { repeat: 3 }),
      sec('Part II Intro', [['Ab5'], ['Ab5'], ['Ab5'], ['Ab5']], { bpm: 137 }),
      sec('Part II Verse 1', [['Db5'], ['Ab5'], ['Db5'], ['Ab5'], ['Db5'], ['Ab5'], ['Db5'], ['Eb5'], ['Db5']], { bpm: 137 }),
      sec('Part II Bridge 1', [['Ab5'], ['Db5'], ['Eb5'], ['Ab5']], { repeat: 2, bpm: 137 }),
      sec('Part II Verse 2', [['Ab5'], ['Db5'], ['Eb5'], ['Ab5']], { repeat: 3, bpm: 137 }),
      sec('Part II Chorus 1', [['Db5'], ['Ab5'], ['Db5'], ['Eb5']], { repeat: 2, bpm: 137 }),
      sec('Part II Bridge 2', [['Ab5'], ['Db5'], ['Eb5'], ['Ab5']], { repeat: 2, bpm: 137 }),
      sec('Part II Verse 3', [['Db5'], ['Ab5'], ['Db5'], ['Ab5'], ['Db5'], ['Ab5'], ['Db5'], ['Eb5'], ['Db5']], { bpm: 137 }),
      sec('Part II Chorus 2', [['Db5'], ['Ab5'], ['Db5'], ['Eb5']], { repeat: 2, bpm: 137 }),
      sec('Part II Bridge 3', [['Ab5'], ['Db5'], ['Ab5'], ['Db5'], ['Eb5'], ['Ab5'], ['Eb5'], ['B5'], ['D5']], { repeat: 2, bpm: 137 }),
      sec('Part II Solo', [['Ab5'], ['Db5'], ['Gb5'], ['Db5'], ['Ab5']], { repeat: 2, bpm: 137 }),
      sec('Part II Outro', [['Db5'], ['Ab5'], ['Db5'], ['Eb5'], ['Ab5']], { repeat: 2, bpm: 137 })
    ]
  },
  'give-me-novacaine-shes-a-rebel': {
    bpm: 77,
    sections: [
      sec('Part I Intro', [['Ab5'], ['F5'], ['Bb5'], ['Eb5']]),
      sec('Part I Verse 1', [['Ab5'], ['F5'], ['Bb5'], ['Eb5']], { repeat: 2 }),
      sec('Part I Chorus 1', [['Db5'], ['Ab5'], ['Db5'], ['Ab5'], ['Db5'], ['F5'], ['B5'], ['Eb5']]),
      sec('Part I Bridge', [['Ab5'], ['F5'], ['Bb5'], ['Eb5']]),
      sec('Part I Verse 2', [['Ab5'], ['F5'], ['Bb5'], ['Eb5']], { repeat: 2 }),
      sec('Part I Chorus 2', [['Db5'], ['Ab5'], ['Db5'], ['Ab5'], ['Db5'], ['F5'], ['B5'], ['Eb5']]),
      sec('Part I Solo', [['F5'], ['Ab5'], ['F5'], ['Ab5'], ['F5'], ['Ab5'], ['B5'], ['Eb5']]),
      sec('Part I Chorus 3', [['Db5'], ['Ab5'], ['Db5'], ['Ab5'], ['Db5'], ['F5'], ['B5'], ['Eb5']]),
      sec('Part I Outro', [['Ab5'], ['F5'], ['Bb5'], ['Eb5'], ['Ab5']]),
      sec('Part II Chorus 1', [['Gb5'], ['Gb5'], ['Gb5'], ['Db5'], ['B5'], ['Gb5'], ['Gb5'], ['Gb5'], ['Db5'], ['B5']], { bpm: 154 }),
      sec('Part II Verse 1', [['Gb5'], ['B5'], ['Gb5'], ['B5'], ['Gb5'], ['B5'], ['Db5'], ['B5']], { bpm: 154 }),
      sec('Part II Verse 2', [['Gb5'], ['B5'], ['Gb5'], ['B5'], ['Gb5'], ['B5'], ['Db5'], ['B5']], { bpm: 154 }),
      sec('Part II Bridge', [['Eb5'], ['Bb5'], ['B5'], ['Gb5'], ['B5'], ['Bb5'], ['Eb5'], ['E5'], ['Db5'], ['Bb5'], ['Ab5'], ['B5'], ['Gb5'], ['Db5']], { bpm: 154 }),
      sec('Part II Solo', [['Gb5'], ['B5'], ['Gb5'], ['B5'], ['Gb5'], ['B5'], ['Db5'], ['B5']], { bpm: 154 }),
      sec('Part II Bridge 2', [['Eb5'], ['Bb5'], ['B5'], ['Gb5'], ['B5'], ['Bb5'], ['Eb5'], ['E5'], ['Db5'], ['Bb5'], ['Ab5'], ['B5'], ['Gb5'], ['Db5']], { bpm: 154 }),
      sec('Part II Chorus 2', [['Gb5'], ['B5'], ['Gb5'], ['B5'], ['Gb5'], ['B5'], ['Db5'], ['B5']], { repeat: 2, bpm: 154 }),
      sec('Part II Outro', [['Gb5'], ['B5'], ['Gb5'], ['B5'], ['Gb5'], ['B5'], ['Db5'], ['B5'], ['Gb5']], { bpm: 154 })
    ]
  },
  'extraordinary-girl-letterbomb': {
    bpm: 138,
    sections: [
      sec('Part I Intro', [['A'], ['Dm'], ['A'], ['Dm']]),
      sec('Part I Verse 1', [['A'], ['Dm'], ['A'], ['Dm'], ['A'], ['G'], ['A'], ['A'], ['A'], ['Dm'], ['A'], ['Dm'], ['A'], ['G'], ['A'], ['A']], { repeat: 2 }),
      sec('Part I Chorus 1', [['F#m'], ['E'], ['D'], ['E'], ['F#m'], ['E'], ['D'], ['E'], ['D'], ['E'], ['D'], ['Dm']]),
      sec('Part I Interlude', [['A'], ['Dm'], ['A'], ['Dm']]),
      sec('Part I Verse 2', [['A'], ['Dm'], ['A'], ['Dm'], ['A'], ['G'], ['A'], ['A'], ['A'], ['Dm'], ['A'], ['Dm'], ['A'], ['G'], ['A'], ['A']], { repeat: 2 }),
      sec('Part I Chorus 2', [['F#m'], ['E'], ['D'], ['E'], ['F#m'], ['E'], ['D'], ['E'], ['D'], ['E'], ['D'], ['Dm']]),
      sec('Part I Bridge', [['A'], ['Dm'], ['A'], ['Dm'], ['A'], ['Dm'], ['A'], ['Dm'], ['A'], ['G'], ['A'], ['A']]),
      sec('Part I Chorus 3', [['D'], ['E'], ['D'], ['E'], ['D'], ['E'], ['D'], ['Dm']]),
      sec('Part I Outro', [['A'], ['Dm'], ['A'], ['Dm'], ['A'], ['Dm'], ['A'], ['Dm'], ['A'], ['Dm'], ['A'], ['Dm'], ['A'], ['Dm'], ['A'], ['Dm']]),
      sec('Part II Intro', [['E5'], ['G#5'], ['C#5'], ['A5']], { bpm: 179 }),
      sec('Part II Verse 1', [['E5'], ['A5'], ['F#5'], ['A5'], ['E5'], ['G#5'], ['C#5'], ['G#5'], ['C#5'], ['A5'], ['F#5'], ['B5'], ['A5'], ['B5']], { repeat: 2, bpm: 179 }),
      sec('Part II Verse 2', [['E5'], ['A5'], ['F#5'], ['A5'], ['E5'], ['G#5'], ['C#5'], ['G#5'], ['C#5'], ['A5'], ['F#5'], ['B5'], ['A5'], ['B5']], { repeat: 2, bpm: 179 }),
      sec('Part II Pre-Chorus', [['A5'], ['E5'], ['B5'], ['A5'], ['E5'], ['B5'], ['A5'], ['A5'], ['B5'], ['B5'], ['E5'], ['B5'], ['E5'], ['B5']], { bpm: 179 }),
      sec('Part II Chorus 1', [['E5'], ['B5'], ['A5'], ['E5'], ['B5'], ['A5'], ['E5'], ['B5'], ['A5'], ['A5'], ['C5'], ['E5'], ['B5'], ['A5'], ['F#5'], ['A5']], { repeat: 2, bpm: 179 }),
      sec('Part II Bridge', [['E5'], ['D#5'], ['E5'], ['D#5'], ['B5'], ['D#5'], ['E5'], ['D#5'], ['B5'], ['E5'], ['G#5'], ['C#5'], ['A5']], { bpm: 179 }),
      sec('Part II Solo', [['E5'], ['G#5'], ['C#5'], ['A5']], { repeat: 2, bpm: 179 }),
      sec('Part II Pre-Chorus 2', [['A5'], ['A5'], ['B5'], ['B5'], ['E5'], ['B5'], ['E5'], ['B5']], { bpm: 179 }),
      sec('Part II Chorus 2', [['E5'], ['B5'], ['A5'], ['E5'], ['B5'], ['A5'], ['E5'], ['B5'], ['A5'], ['A5'], ['C5'], ['E5'], ['B5'], ['A5'], ['F#5'], ['A5']], { repeat: 2, bpm: 179 }),
      sec('Part II Outro', [['E5'], ['G#5'], ['C#5'], ['A5']], { repeat: 3, bpm: 179 }),
      sec('Part II End', [['E5']], { repeat: 4, bpm: 179 })
    ]
  },
  'too-much-too-soon': {
    bpm: 180,
    sections: [
      sec('Intro', [['B5'], ['B5'], ['E5'], ['F#5']], { repeat: 4 }),
      sec('Verse 1', [['B5'], ['E5'], ['F#5'], ['F#5']], { repeat: 4 }),
      sec('Pre-Chorus', [['E5'], ['F#5'], ['G#5'], ['E5'], ['F#5'], ['E5'], ['F#5']], { repeat: 2 }),
      sec('Chorus 1', [['B5'], ['E5'], ['F#5'], ['F#5']], { repeat: 4 }),
      sec('Intro 2', [['B5'], ['B5'], ['E5'], ['F#5']], { repeat: 4 }),
      sec('Verse 2', [['B5'], ['E5'], ['F#5'], ['F#5']], { repeat: 4 }),
      sec('Pre-Chorus 2', [['E5'], ['F#5'], ['G#5'], ['E5'], ['F#5'], ['E5'], ['F#5']], { repeat: 2 }),
      sec('Chorus 2', [['B5'], ['E5'], ['F#5'], ['F#5']], { repeat: 4 }),
      sec('Bridge', [['B5'], ['D#5'], ['C#5'], ['E5'], ['D5'], ['D5']], { repeat: 2 }),
      sec('Chorus 3', [['B5'], ['E5'], ['F#5'], ['F#5']], { repeat: 4 }),
      sec('Outro', [['B5'], ['E5'], ['F#5'], ['B5']], { repeat: 4 })
    ]
  },
  'shoplifter': {
    bpm: 143,
    sections: [
      sec('Intro', [['E5'], ['E5'], ['E5'], ['E5'], ['A5'], ['A5'], ['E5'], ['E5']], { repeat: 2 }),
      sec('Verse 1', [['E'], ['A'], ['E'], ['B']], { repeat: 4 }),
      sec('Verse 2', [['E'], ['A'], ['E'], ['B']], { repeat: 4 }),
      sec('Chorus 1', [['C#m'], ['C#m'], ['E5'], ['E5'], ['C#m'], ['C#m'], ['A'], ['B']], { repeat: 2 }),
      sec('Verse 3', [['E'], ['A'], ['E'], ['B']], { repeat: 4 }),
      sec('Bridge', [['E'], ['A'], ['E'], ['E'], ['B']], { repeat: 2 }),
      sec('Chorus 2', [['C#m'], ['C#m'], ['E5'], ['E5'], ['C#m'], ['C#m'], ['A'], ['B']], { repeat: 2 }),
      sec('Outro', [['E'], ['A'], ['E'], ['B']], { repeat: 2 })
    ]
  },
  'governator': {
    bpm: 174,
    sections: [
      sec('Intro', [['E5'], ['D5'], ['B5'], ['B5']], { repeat: 2 }),
      sec('Verse 1', [['E5'], ['D5'], ['B5'], ['B5'], ['E5'], ['A5'], ['D5'], ['D5']], { repeat: 2 }),
      sec('Hook 1', [['E5'], ['B5'], ['E5'], ['B5']], { repeat: 2 }),
      sec('Chorus 1', [['E5'], ['D5'], ['A5'], ['D5']], { repeat: 4 }),
      sec('Verse 2', [['E5'], ['D5'], ['B5'], ['B5'], ['E5'], ['A5'], ['D5'], ['D5']], { repeat: 2 }),
      sec('Hook 2', [['E5'], ['B5'], ['E5'], ['B5']], { repeat: 2 }),
      sec('Chorus 2', [['E5'], ['D5'], ['A5'], ['D5']], { repeat: 4 }),
      sec('Hook 3', [['E5'], ['B5'], ['E5'], ['B5']], { repeat: 2 }),
      sec('Bridge', [['E5'], ['D5'], ['B5'], ['A5'], ['E5'], ['F#5'], ['F#5'], ['D5']], { repeat: 2 }),
      sec('Outro', [['E5'], ['D5'], ['A5'], ['D5']], { repeat: 2 })
    ]
  },
  'emenius-sleepus': {
    bpm: 180,
    sections: [
      sec('Intro', [['Bb5'], ['Eb5'], ['Bb5'], ['Eb5'], ['Bb5'], ['Eb5'], ['Ab5'], ['F5']]),
      sec('Verse 1', [['Bb5'], ['Eb5'], ['Bb5'], ['Eb5'], ['Bb5'], ['Eb5'], ['Ab5'], ['F5']], { repeat: 2 }),
      sec('Chorus 1', [['Eb5'], ['F5'], ['Eb5'], ['F5'], ['Eb5'], ['F5'], ['Bb5']]),
      sec('Verse 2', [['Bb5'], ['Eb5'], ['Bb5'], ['Eb5'], ['Bb5'], ['Eb5'], ['Ab5'], ['F5']], { repeat: 2 }),
      sec('Chorus 2', [['Eb5'], ['F5'], ['Eb5'], ['F5'], ['Eb5'], ['F5'], ['Bb5']]),
      sec('Bridge', [['Bb5'], ['Ab5'], ['Bb5'], ['Ab5'], ['Bb5'], ['Ab5'], ['Bb5'], ['Ab5'], ['F5']]),
      sec('Outro', [['Bb5'], ['Eb5'], ['Bb5'], ['Eb5']])
    ]
  },
  'all-by-myself': {
    bpm: 118,
    sections: [
      sec('Intro / Verse 1', [['D'], ['D'], ['D'], ['D']], { repeat: 3 }),
      sec('Chorus 1', [['E'], ['A'], ['E'], ['A'], ['E'], ['A'], ['E'], ['A5']], { repeat: 2 }),
      sec('Verse 2', [['D'], ['D'], ['D'], ['D']], { repeat: 2 }),
      sec('Chorus 2', [['E'], ['A'], ['E'], ['A'], ['E'], ['A'], ['E'], ['A5']], { repeat: 2 })
    ]
  },
  'the-call-of-ktulu': {
    bpm: 140,
    note: 'Some books list Eb standard. This chart uses standard tuning with power chords and no capo.',
    sections: [
      sec('A', [['D5'], ['D5'], ['A5'], ['A5'], ['Bb5'], ['Bb5'], ['C5'], ['C5'], ['D5'], ['D5'], ['A5'], ['A5']], { repeat: 2 }),
      sec('B', [['A5'], ['A5'], ['D5'], ['Bb5'], ['D5'], ['D5']], { repeat: 4 }),
      sec('C', [['A5'], ['Eb5'], ['E5'], ['F#5'], ['D5'], ['Bb5'], ['B5'], ['C5']], { repeat: 4 }),
      sec('D', [['E5'], ['F5'], ['F#5'], ['G5']], { repeat: 4 }),
      sec('E', [['E5'], ['F5'], ['F#5'], ['G5'], ['G#5'], ['A5'], ['A5'], ['Bb5']], { repeat: 4 }),
      sec('F', [['A5'], ['E5'], ['Eb5'], ['A5']], { repeat: 4 }),
      sec('G', [['E5'], ['F5'], ['F#5'], ['G5'], ['G#5'], ['A5'], ['A5'], ['Bb5']], { repeat: 4 }),
      sec('H', [['A5'], ['E5'], ['Eb5'], ['A5']], { repeat: 4 }),
      sec('I', [['A5'], ['A5'], ['D5'], ['Bb5'], ['D5'], ['D5']], { repeat: 4 }),
      sec('J', [['G5'], ['F#5'], ['G5'], ['E5']], { repeat: 8 }),
      sec('K', [['A5'], ['A5'], ['D5'], ['Bb5'], ['D5'], ['D5']], { repeat: 4 }),
      sec('L', [['D5'], ['G5'], ['A5'], ['Bb5'], ['D5'], ['C5'], ['D5'], ['A5']], { repeat: 4 })
    ]
  },
  'holiday-boulevard': {
    bpm: 146,
    sections: [
      sec('Part I Intro', [['F5', 'Db5', 'Ab5', 'Eb5']], { repeat: 16 }),
      sec('Part I Verse 1', [['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'C5'], ['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'C5']], { repeat: 4 }),
      sec('Part I Chorus', [['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'C5'], ['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'Eb5']], { repeat: 4 }),
      sec('Part I Verse 2', [['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'C5'], ['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'C5']], { repeat: 4 }),
      sec('Part I Chorus 2', [['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'C5'], ['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'Eb5']], { repeat: 4 }),
      sec('Part I Interlude', [['F5', 'Ab5', 'Db5', 'Bb5'], ['Eb5', 'C5', 'F5', 'Ab5'], ['Eb5', 'C5', 'F5', 'Ab5']], { repeat: 4 }),
      sec('Part I Solo', [['Db5', 'Ab5', 'C5', 'F5'], ['Eb5', 'Db5', 'Ab5', 'C5']], { repeat: 6 }),
      sec('Part I Bridge', [['F5', 'Ab5', 'Db5', 'Bb5'], ['Eb5', 'C5', 'F5', 'Ab5'], ['Eb5', 'C5', 'F5', 'Ab5']], { repeat: 6 }),
      sec('Part I Final Chorus', [['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'C5'], ['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'C5'], ['F5', 'Db5', 'Ab5', 'Eb5']], { repeat: 3 }),
      sec('Part I Outro', [['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Eb5', 'C5'], ['F5']]),
      sec('Part II Intro', [['E5', 'G5'], ['D5', 'A5']], { repeat: 2, bpm: 84 }),
      sec('Part II Verse 1', [['Em', 'G'], ['D', 'A'], ['Em', 'G'], ['D', 'A'], ['Em', 'G'], ['D', 'A'], ['Em', 'G'], ['D', 'A5', 'B5']], { bpm: 84 }),
      sec('Part II Chorus 1', [['C5', 'G5'], ['D5', 'E5'], ['C5', 'G5'], ['D5', 'E5'], ['C5', 'G5'], ['D5', 'E5'], ['C5', 'G5'], ['B5']], { bpm: 84 }),
      sec('Part II Interlude', [['E5', 'G5'], ['D5', 'A5']], { repeat: 2, bpm: 84 }),
      sec('Part II Verse 2', [['Em', 'G'], ['D', 'A'], ['Em', 'G'], ['D', 'A'], ['Em', 'G'], ['D', 'A'], ['Em', 'G'], ['D', 'A5', 'B5']], { bpm: 84 }),
      sec('Part II Chorus 2', [['C5', 'G5'], ['D5', 'E5'], ['C5', 'G5'], ['D5', 'E5'], ['C5', 'G5'], ['D5', 'E5'], ['C5', 'G5'], ['B5']], { bpm: 84 }),
      sec('Part II Interlude 2', [['E5', 'G5'], ['D5', 'A5'], ['Em', 'G'], ['D', 'A5', 'B5']], { bpm: 84 }),
      sec('Part II Solo', [['C', 'G'], ['D', 'Em'], ['C', 'G'], ['D', 'Em'], ['C'], ['G'], ['D', 'Em'], ['C'], ['G'], ['B']], { repeat: 2, bpm: 84 }),
      sec('Part II Verse 3', [['Em', 'G'], ['D', 'A'], ['Em', 'G'], ['D', 'A'], ['Em', 'G'], ['D', 'A'], ['Em', 'G'], ['D', 'A5', 'B5']], { bpm: 84 }),
      sec('Part II Chorus 3', [['C5', 'G5'], ['D5', 'E5'], ['C5', 'G5'], ['D5', 'E5'], ['C5', 'G5'], ['D5', 'E5'], ['C5', 'G5'], ['C5'], ['C5']], { bpm: 84 }),
      sec('Part II Outro', [['E5', 'C5'], ['D5', 'A5'], ['G5', 'Eb5']], { repeat: 4, bpm: 84 })
    ]
  },
  'kashmir': {
    bpm: 80,
    note: 'Original uses DADGAD tuning. This chart uses standard tuning with power chords and no capo.',
    sections: [
      sec('Intro', [['D5'], ['Bb5'], ['B5'], ['C5'], ['C5'], ['D5'], ['D5'], ['C5'], ['G5'], ['D5'], ['D5'], ['C5'], ['D5'], ['A5'], ['C5'], ['G5']], { repeat: 2 }),
      sec('Verse 1', [['D5'], ['Bb5'], ['B5'], ['C5'], ['C5'], ['D5'], ['D5'], ['C5'], ['G5'], ['D5'], ['D5'], ['C5']], { repeat: 2 }),
      sec('Instrumental 1', [['G5'], ['D5'], ['D5'], ['C5'], ['D5'], ['A5'], ['C5'], ['G5'], ['Bb5'], ['D5']]),
      sec('Verse 2', [['D5'], ['Bb5'], ['B5'], ['C5'], ['C5'], ['D5'], ['D5'], ['C5'], ['G5'], ['D5'], ['D5'], ['C5']], { repeat: 2 }),
      sec('Instrumental 2', [['G5'], ['D5'], ['D5'], ['C5'], ['D5'], ['A5'], ['C5'], ['G5'], ['Bb5'], ['D5']]),
      sec('Unison', [['A5'], ['A5'], ['A5'], ['A5']], { repeat: 2 }),
      sec('Instrumental 3', [['G5'], ['D5'], ['D5'], ['C5'], ['D5'], ['A5'], ['C5'], ['G5'], ['Bb5'], ['D5']]),
      sec('Bridge', [['G5'], ['G5'], ['A5'], ['A5']], { repeat: 2 }),
      sec('Instrumental 4', [['G5'], ['D5'], ['D5'], ['C5'], ['D5'], ['A5'], ['C5'], ['G5'], ['Bb5'], ['D5']]),
      sec('Verse 3', [['D5'], ['Bb5'], ['B5'], ['C5'], ['C5'], ['D5'], ['D5'], ['C5'], ['G5'], ['D5'], ['D5'], ['C5']]),
      sec('Instrumental 5', [['G5'], ['D5'], ['D5'], ['C5'], ['D5'], ['A5'], ['C5'], ['G5'], ['Bb5'], ['D5']]),
      sec('Verse 4', [['D5'], ['Bb5'], ['B5'], ['C5'], ['C5'], ['D5'], ['D5'], ['C5'], ['G5'], ['D5'], ['D5'], ['C5']]),
      sec('Outro', [['G5'], ['G5'], ['A5'], ['A5']], { repeat: 2 })
    ]
  },
  'the-fight-song': {
    bpm: 130,
    sections: [
      sec('Intro', [['F#5'], ['E5'], ['F#5'], ['A5']], { repeat: 2 }),
      sec('Verse 1', [['F#5'], ['E5'], ['F#5'], ['A5']], { repeat: 2 }),
      sec('Chorus 1', [['F#5'], ['E5'], ['F#5'], ['A5']], { repeat: 4 }),
      sec('Interlude 1', [['F#5'], ['E5'], ['F#5'], ['A5']], { repeat: 2 }),
      sec('Verse 2', [['F#5'], ['E5'], ['F#5'], ['A5']], { repeat: 2 }),
      sec('Interlude 2', [['F#5'], ['E5'], ['F#5'], ['A5']], { repeat: 2 }),
      sec('Chorus 2', [['F#5'], ['E5'], ['F#5'], ['A5']], { repeat: 4 }),
      sec('Bridge', [['B5'], ['A5'], ['B5'], ['A5'], ['D5'], ['B5'], ['A5'], ['E5'], ['C5'], ['A5'], ['C5'], ['A5'], ['A5'], ['F#5']]),
      sec('Chorus 3', [['F#5'], ['E5'], ['F#5'], ['A5']], { repeat: 2 }),
      sec('Outro', [['F#5'], ['E5'], ['F#5'], ['A5']], { repeat: 2 })
    ]
  },
  'mr-blue-sky': {
    bpm: 89,
    sections: [
      sec('Intro', [['F'], ['F'], ['F'], ['F']]),
      sec('Verse 1', [['F'], ['Em7'], ['A'], ['Dm'], ['G'], ['Em'], ['A'], ['Bb'], ['C'], ['F'], ['C']], { repeat: 2 }),
      sec('Verse 2', [['F'], ['Em7'], ['A'], ['Dm'], ['G'], ['Em'], ['A'], ['Bb'], ['C'], ['F'], ['C']]),
      sec('Chorus 1', [['Dm'], ['Dm'], ['Bb'], ['F'], ['Gm'], ['F'], ['Eb'], ['Bb']], { repeat: 2 }),
      sec('Solo', [['F'], ['Em7'], ['A'], ['Dm'], ['G'], ['Em'], ['A'], ['Bb']]),
      sec('Verse 3', [['F'], ['Em7'], ['A'], ['Dm'], ['G'], ['Em'], ['A'], ['Bb'], ['C'], ['F'], ['C']]),
      sec('Chorus 2', [['Dm'], ['Dm'], ['Bb'], ['F'], ['Gm'], ['F'], ['Eb'], ['Bb']], { repeat: 2 }),
      sec('Bridge', [['Dm'], ['Bb'], ['F'], ['C'], ['Dm'], ['Bb'], ['F'], ['C']]),
      sec('Ending', [['F'], ['Bb'], ['C'], ['F']])
    ]
  },
  'hey-you': {
    bpm: 103,
    sections: [
      sec('Intro', [['C#5'], ['B5'], ['C#5'], ['B5']], { repeat: 2 }),
      sec('Verse 1', [['C#5'], ['B5'], ['C#5'], ['B5'], ['F#5'], ['E5']]),
      sec('Bridge', [['C#5'], ['B5'], ['F#5'], ['E5']]),
      sec('Chorus 1', [['D5'], ['B5'], ['F#5'], ['E5'], ['D5'], ['F#5'], ['G5'], ['F#5']], { repeat: 2 }),
      sec('Riff', [['C#5'], ['B5'], ['C#5'], ['B5']]),
      sec('Verse 2', [['C#5'], ['B5'], ['C#5'], ['B5'], ['F#5'], ['E5']]),
      sec('Bridge 2', [['C#5'], ['B5'], ['F#5'], ['E5']]),
      sec('Chorus 2', [['D5'], ['B5'], ['F#5'], ['E5'], ['D5'], ['F#5'], ['G5'], ['F#5']], { repeat: 2 }),
      sec('Riff 2', [['C#5'], ['B5'], ['C#5'], ['B5']]),
      sec('Verse 3', [['C#5'], ['B5'], ['C#5'], ['B5'], ['F#5'], ['E5']]),
      sec('Chorus 3', [['D5'], ['B5'], ['F#5'], ['E5'], ['D5'], ['F#5'], ['G5'], ['F#5']], { repeat: 2 }),
      sec('Outro', [['C#5'], ['B5'], ['C#5'], ['B5']], { repeat: 2 })
    ]
  }
};
