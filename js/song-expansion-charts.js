// Full-song charts for the 72 new songs added in the big library expansion.
// Same shape as FULL_CHARTS in song-full-charts.js. Chords only. No lyrics.

const sec = (name, bars, options = {}) => ({ name, bars, ...options });

export const EXPANSION_CHARTS = {
  // -------------------------------------------------------------------------
  // Slipknot (Drop B)
  // -------------------------------------------------------------------------
  'eyeless': {
    bpm: 112,
    note: 'Original uses Drop B tuning. This chart is written in Drop B with power chords.',
    sections: [
      sec('Intro Riff', [['B5'], ['B5'], ['D5'], ['D5']], { repeat: 4 }),
      sec('Verse 1', [['B5'], ['B5'], ['C5'], ['C5']], { repeat: 6 }),
      sec('Pre-Chorus', [['B5'], ['D5'], ['C5'], ['D5']], { repeat: 4 }),
      sec('Chorus 1', [['B5'], ['B5'], ['D5'], ['C5']], { repeat: 4 }),
      sec('Verse 2', [['B5'], ['B5'], ['C5'], ['C5']], { repeat: 6 }),
      sec('Chorus 2', [['B5'], ['B5'], ['D5'], ['C5']], { repeat: 4 }),
      sec('Bridge', [['B5'], ['C5'], ['D5'], ['C5']], { repeat: 2 }),
      sec('Outro', [['B5'], ['B5'], ['B5'], ['D5']])
    ]
  },
  'disasterpiece': {
    bpm: 108,
    note: 'Original uses Drop B tuning. This chart is written in Drop B with power chords.',
    sections: [
      sec('Intro Riff', [['B5'], ['B5'], ['C5'], ['C5']], { repeat: 4 }),
      sec('Verse 1', [['B5'], ['C5'], ['B5'], ['C5']], { repeat: 8 }),
      sec('Chorus 1', [['B5'], ['D5'], ['C5'], ['B5']], { repeat: 5 }),
      sec('Verse 2', [['B5'], ['C5'], ['B5'], ['C5']], { repeat: 8 }),
      sec('Chorus 2', [['B5'], ['D5'], ['C5'], ['B5']], { repeat: 5 }),
      sec('Bridge', [['D5'], ['C5'], ['B5'], ['C5']], { repeat: 4 }),
      sec('Outro', [['B5'], ['C5']])
    ]
  },
  'vermilion': {
    bpm: 143,
    note: 'Original uses Drop B tuning. This chart is written in Drop B with power chords.',
    sections: [
      sec('Intro', [['G#5'], ['B5'], ['F#5'], ['A5']], { repeat: 4 }),
      sec('Verse 1', [['G#5'], ['B5'], ['F#5'], ['A5']], { repeat: 6 }),
      sec('Pre-Chorus', [['B5'], ['F#5'], ['G#5'], ['A5']], { repeat: 4 }),
      sec('Chorus 1', [['G#5'], ['B5'], ['F#5'], ['A5']], { repeat: 6 }),
      sec('Verse 2', [['G#5'], ['B5'], ['F#5'], ['A5']], { repeat: 6 }),
      sec('Chorus 2', [['G#5'], ['B5'], ['F#5'], ['A5']], { repeat: 6 }),
      sec('Bridge', [['G#5'], ['F#5'], ['B5'], ['A5']], { repeat: 4 }),
      sec('Solo', [['G#5'], ['B5'], ['F#5'], ['A5']], { repeat: 3 }),
      sec('Outro', [['G#5'], ['B5'], ['F#5'], ['A5']], { repeat: 2 })
    ]
  },
  'dead-memories': {
    bpm: 130,
    note: 'Original uses Drop B tuning. This chart is written in Drop B with power chords.',
    sections: [
      sec('Intro', [['E5'], ['G5'], ['F5']], { repeat: 4 }),
      sec('Verse 1', [['E5'], ['G5'], ['F5'], ['E5']], { repeat: 6 }),
      sec('Chorus 1', [['E5'], ['G5'], ['B5'], ['E5']], { repeat: 6 }),
      sec('Verse 2', [['E5'], ['G5'], ['F5'], ['E5']], { repeat: 6 }),
      sec('Chorus 2', [['E5'], ['G5'], ['B5'], ['E5']], { repeat: 6 }),
      sec('Bridge', [['A5'], ['E5'], ['G5'], ['D5']], { repeat: 3 }),
      sec('Outro', [['E5'], ['G5'], ['F5'], ['E5']])
    ]
  },
  'sulfur': {
    bpm: 105,
    note: 'Original uses Drop B tuning. This chart is written in Drop B with power chords.',
    sections: [
      sec('Intro Riff', [['D5'], ['C#5'], ['D5']], { repeat: 4 }),
      sec('Verse 1', [['D5'], ['C#5'], ['D5'], ['E5']], { repeat: 6 }),
      sec('Pre-Chorus', [['A5'], ['G#5'], ['F#5'], ['B5']], { repeat: 4 }),
      sec('Chorus 1', [['A5'], ['G#5'], ['F#5'], ['B5']], { repeat: 5 }),
      sec('Verse 2', [['D5'], ['C#5'], ['D5'], ['E5']], { repeat: 6 }),
      sec('Chorus 2', [['A5'], ['G#5'], ['F#5'], ['B5']], { repeat: 5 }),
      sec('Outro', [['D5'], ['C#5'], ['D5'], ['E5']])
    ]
  },
  'custer': {
    bpm: 140,
    note: 'Original uses Drop B tuning. This chart is written in Drop B with power chords.',
    sections: [
      sec('Intro', [['E5'], ['F5']], { repeat: 6 }),
      sec('Verse 1', [['E5'], ['F5'], ['E5'], ['F5']], { repeat: 4 }),
      sec('Pre-Chorus', [['C5'], ['A5']], { repeat: 6 }),
      sec('Chorus 1', [['D5'], ['E5'], ['C5'], ['A5']], { repeat: 4 }),
      sec('Verse 2', [['E5'], ['F5'], ['E5'], ['F5']], { repeat: 4 }),
      sec('Chorus 2', [['D5'], ['E5'], ['C5'], ['A5']], { repeat: 2 }),
      sec('Outro', [['D5'], ['E5']], { repeat: 2 })
    ]
  },
  'left-behind': {
    bpm: 157,
    note: 'Original uses Drop B tuning. This chart is written in Drop B with power chords.',
    sections: [
      sec('Intro', [['C5'], ['B5'], ['F5'], ['D5']], { repeat: 6 }),
      sec('Verse 1', [['G5'], ['C5'], ['F5'], ['D5']], { repeat: 8 }),
      sec('Chorus 1', [['C5'], ['B5'], ['F5'], ['D5']], { repeat: 6 }),
      sec('Verse 2', [['G5'], ['C5'], ['F5'], ['D5']], { repeat: 8 }),
      sec('Chorus 2', [['C5'], ['B5'], ['F5'], ['D5']], { repeat: 6 }),
      sec('Bridge', [['G5'], ['C5'], ['F5'], ['B5']], { repeat: 4 }),
      sec('Outro', [['C5'], ['B5'], ['F5'], ['D5']], { repeat: 2 })
    ]
  },
  'unsainted': {
    bpm: 102,
    note: 'Original uses Drop B tuning. This chart is written in Drop B with power chords.',
    sections: [
      sec('Intro Choir', [['B5'], ['D5'], ['G5'], ['F#5']], { repeat: 3 }),
      sec('Verse 1', [['B5'], ['D5'], ['G5'], ['F#5']], { repeat: 5 }),
      sec('Pre-Chorus', [['B5'], ['D5'], ['G5'], ['A5']], { repeat: 3 }),
      sec('Chorus 1', [['B5'], ['D5'], ['G5'], ['F#5']], { repeat: 5 }),
      sec('Bridge', [['B5'], ['G5'], ['A5'], ['F#5']], { repeat: 4 }),
      sec('Verse 2', [['B5'], ['D5'], ['G5'], ['F#5']], { repeat: 3 }),
      sec('Chorus 2', [['B5'], ['D5'], ['G5'], ['F#5']], { repeat: 4 }),
      sec('Outro', [['B5'], ['D5'], ['G5'], ['F#5']])
    ]
  },

  // -------------------------------------------------------------------------
  // Rage Against The Machine
  // -------------------------------------------------------------------------
  'freedom-ratm': {
    bpm: 114,
    note: 'Original uses Drop D tuning. This chart is written in Drop D with power chords.',
    sections: [
      sec('Intro Riff', [['D5'], ['F5'], ['G5'], ['A5']], { repeat: 8 }),
      sec('Verse 1', [['D5'], ['C5'], ['F5'], ['D5']], { repeat: 8 }),
      sec('Chorus 1', [['D5'], ['F5'], ['G5'], ['A5']], { repeat: 8 }),
      sec('Verse 2', [['D5'], ['C5'], ['F5'], ['D5']], { repeat: 8 }),
      sec('Bridge', [['G5'], ['F5'], ['D5'], ['F5']], { repeat: 6 }),
      sec('Solo', [['D5'], ['F5'], ['G5'], ['A5']], { repeat: 4 }),
      sec('Outro', [['D5'], ['F5'], ['G5'], ['A5']])
    ]
  },
  'down-rodeo': {
    bpm: 85,
    sections: [
      sec('Intro', [['E5'], ['G5'], ['A5']], { repeat: 4 }),
      sec('Verse 1', [['E5'], ['G5'], ['A5'], ['E5']], { repeat: 8 }),
      sec('Chorus 1', [['E5'], ['G5'], ['A5'], ['G5']], { repeat: 6 }),
      sec('Verse 2', [['E5'], ['G5'], ['A5'], ['E5']], { repeat: 8 }),
      sec('Bridge', [['C5'], ['D5'], ['E5'], ['G5']], { repeat: 2 }),
      sec('Outro', [['E5'], ['G5'], ['A5']], { repeat: 2 })
    ]
  },
  'calm-like-a-bomb': {
    bpm: 150,
    sections: [
      sec('Intro', [['B7'], ['Bm'], ['A'], ['G']], { repeat: 4 }),
      sec('Verse 1', [['B7'], ['Bm'], ['A'], ['G']], { repeat: 6 }),
      sec('Chorus 1', [['D'], ['Em'], ['G'], ['A']], { repeat: 6 }),
      sec('Verse 2', [['B7'], ['Bm'], ['A'], ['G']], { repeat: 6 }),
      sec('Chorus 2', [['D'], ['Em'], ['G'], ['A']], { repeat: 6 }),
      sec('Bridge', [['Bm'], ['A'], ['G'], ['D']], { repeat: 4 }),
      sec('Solo', [['B7'], ['Bm'], ['A'], ['G']], { repeat: 2 }),
      sec('Outro', [['B7'], ['Bm'], ['A'], ['G']])
    ]
  },
  'no-shelter': {
    bpm: 99,
    note: 'Original uses Drop D tuning. This chart is written in Drop D with power chords.',
    sections: [
      sec('Intro', [['G5'], ['A5'], ['G5'], ['A5']], { repeat: 4 }),
      sec('Verse 1', [['G5'], ['A5'], ['G5'], ['A5']], { repeat: 6 }),
      sec('Chorus 1', [['E5'], ['D5'], ['G5'], ['A5']], { repeat: 6 }),
      sec('Verse 2', [['G5'], ['A5'], ['G5'], ['A5']], { repeat: 6 }),
      sec('Bridge', [['E5'], ['D5'], ['G5'], ['A5']], { repeat: 2 }),
      sec('Outro', [['G5'], ['A5']], { repeat: 3 })
    ]
  },

  // -------------------------------------------------------------------------
  // Metallica
  // -------------------------------------------------------------------------
  'battery': {
    bpm: 98,
    sections: [
      sec('Intro Riff', [['E5'], ['E5'], ['G5'], ['A5']], { repeat: 4 }),
      sec('Verse 1', [['Em'], ['E5'], ['G5'], ['A5']], { repeat: 8 }),
      sec('Chorus 1', [['E5'], ['G5'], ['A5'], ['Bb5']], { repeat: 6 }),
      sec('Verse 2', [['Em'], ['E5'], ['G5'], ['A5']], { repeat: 6 }),
      sec('Chorus 2', [['E5'], ['G5'], ['A5'], ['Bb5']], { repeat: 4 }),
      sec('Clean Bridge', [['Em'], ['D'], ['C'], ['B7']], { repeat: 2 }),
      sec('Outro', [['E5'], ['E5'], ['G5'], ['A5']])
    ]
  },
  'welcome-home-sanitarium': {
    bpm: 112,
    sections: [
      sec('Clean Intro', [['Em'], ['Em'], ['C/E'], ['Em']], { repeat: 4 }),
      sec('Verse 1', [['Em'], ['C/E'], ['G'], ['A']], { repeat: 6 }),
      sec('Pre-Chorus', [['D'], ['A'], ['B'], ['A']], { repeat: 4 }),
      sec('Chorus 1', [['C'], ['D'], ['Em'], ['Em']], { repeat: 6 }),
      sec('Verse 2', [['Em'], ['C/E'], ['G'], ['A']], { repeat: 6 }),
      sec('Chorus 2', [['C'], ['D'], ['Em'], ['Em']], { repeat: 6 }),
      sec('Bridge', [['Em'], ['D'], ['C'], ['B']], { repeat: 4 }),
      sec('Solo', [['Em'], ['C/E'], ['G'], ['A']], { repeat: 4 }),
      sec('Chorus 3', [['C'], ['D'], ['Em'], ['Em']], { repeat: 4 }),
      sec('Outro', [['Em'], ['Em']])
    ]
  },
  'harvester-of-sorrow': {
    bpm: 140,
    sections: [
      sec('Intro', [['E5'], ['E5'], ['F5'], ['F5']], { repeat: 4 }),
      sec('Verse 1', [['E5'], ['G5'], ['F5'], ['E5']], { repeat: 8 }),
      sec('Pre-Chorus', [['E5'], ['F5'], ['G5'], ['F5']], { repeat: 6 }),
      sec('Chorus 1', [['E5'], ['E5'], ['F5'], ['Bb5']], { repeat: 8 }),
      sec('Verse 2', [['E5'], ['G5'], ['F5'], ['E5']], { repeat: 8 }),
      sec('Chorus 2', [['E5'], ['E5'], ['F5'], ['Bb5']], { repeat: 8 }),
      sec('Bridge', [['Eb5'], ['E5'], ['F5'], ['Bb5']], { repeat: 4 }),
      sec('Solo', [['E5'], ['G5'], ['F5'], ['E5']], { repeat: 3 }),
      sec('Outro', [['E5'], ['E5'], ['F5'], ['E5']])
    ]
  },
  'orion': {
    bpm: 128,
    note: 'Instrumental track. This is a full-song chord chart of the main sections, chords only.',
    sections: [
      sec('Clean Intro', [['E'], ['Bm'], ['B'], ['E']], { repeat: 8 }),
      sec('Main Theme', [['E'], ['Bm'], ['B'], ['E']], { repeat: 8 }),
      sec('Verse 1', [['Am'], ['D'], ['B'], ['A']], { repeat: 8 }),
      sec('Verse 2', [['Bm'], ['E'], ['B'], ['E']], { repeat: 8 }),
      sec('Solo 1', [['A'], ['D'], ['A'], ['D']], { repeat: 8 }),
      sec('Interlude', [['E'], ['A'], ['E'], ['A']], { repeat: 8 }),
      sec('Solo 2', [['Am'], ['D'], ['B'], ['A']], { repeat: 8 }),
      sec('Outro', [['Am'], ['E'], ['Am'], ['E']], { repeat: 8 }),
      sec('Final Riff', [['E'], ['Bm'], ['B'], ['E']], { repeat: 3 })
    ]
  },

  // -------------------------------------------------------------------------
  // Pantera
  // -------------------------------------------------------------------------
  'cemetery-gates': {
    bpm: 146,
    sections: [
      sec('Clean Intro', [['F#m'], ['A'], ['E'], ['D']], { repeat: 8 }),
      sec('Verse 1', [['F#m'], ['A'], ['E'], ['D']], { repeat: 8 }),
      sec('Pre-Chorus', [['D'], ['E'], ['F#m'], ['A']], { repeat: 6 }),
      sec('Chorus 1', [['A5'], ['F#5'], ['E5'], ['D5']], { repeat: 8 }),
      sec('Verse 2', [['F#m'], ['A'], ['E'], ['D']], { repeat: 8 }),
      sec('Chorus 2', [['A5'], ['F#5'], ['E5'], ['D5']], { repeat: 8 }),
      sec('Bridge', [['Bm'], ['D'], ['E'], ['F#m']], { repeat: 8 }),
      sec('Solo', [['A5'], ['F#5'], ['E5'], ['D5']], { repeat: 8 }),
      sec('Outro', [['F#m'], ['A'], ['E'], ['D']], { repeat: 2 })
    ]
  },
  'mouth-for-war': {
    bpm: 160,
    note: 'Original uses Eb tuning. This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro Riff', [['Eb5'], ['Bb5'], ['Eb5'], ['Bb5']], { repeat: 6 }),
      sec('Verse 1', [['Eb5'], ['Bb5'], ['Eb5'], ['Bb5']], { repeat: 8 }),
      sec('Pre-Chorus', [['Ab5'], ['Bb5'], ['Eb5'], ['Eb5']], { repeat: 6 }),
      sec('Chorus 1', [['Ab5'], ['Bb5'], ['Eb5'], ['F5']], { repeat: 6 }),
      sec('Verse 2', [['Eb5'], ['Bb5'], ['Eb5'], ['Bb5']], { repeat: 8 }),
      sec('Bridge', [['Bb5'], ['Bb5'], ['Ab5'], ['Ab5']], { repeat: 4 }),
      sec('Outro', [['Eb5'], ['Bb5']], { repeat: 3 })
    ]
  },
  'this-love': {
    bpm: 103,
    note: 'Original uses a low tuning (Eb or D standard). This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro', [['F5'], ['Ab5'], ['Db5'], ['Eb5']], { repeat: 4 }),
      sec('Verse 1', [['F5'], ['Ab5'], ['Db5'], ['Eb5']], { repeat: 8 }),
      sec('Pre-Chorus', [['Db5'], ['Eb5'], ['F5'], ['F5']], { repeat: 6 }),
      sec('Chorus 1', [['F5'], ['Ab5'], ['Db5'], ['C5']], { repeat: 8 }),
      sec('Verse 2', [['F5'], ['Ab5'], ['Db5'], ['Eb5']], { repeat: 8 }),
      sec('Chorus 2', [['F5'], ['Ab5'], ['Db5'], ['C5']], { repeat: 5 }),
      sec('Bridge', [['Db5'], ['C5'], ['F5'], ['Eb5']], { repeat: 2 }),
      sec('Outro', [['F5'], ['F5']], { repeat: 2 })
    ]
  },
  'five-minutes-alone': {
    bpm: 97,
    note: 'Original uses D standard tuning. This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro', [['D5'], ['F5'], ['D5'], ['F5']], { repeat: 4 }),
      sec('Verse 1', [['D5'], ['F5'], ['D5'], ['G5']], { repeat: 8 }),
      sec('Chorus 1', [['Eb5'], ['F5'], ['D5'], ['Eb5']], { repeat: 6 }),
      sec('Verse 2', [['D5'], ['F5'], ['D5'], ['G5']], { repeat: 8 }),
      sec('Chorus 2', [['Eb5'], ['F5'], ['D5'], ['Eb5']], { repeat: 6 }),
      sec('Bridge', [['G5'], ['A5'], ['D5'], ['Eb5']]),
      sec('Outro', [['G5'], ['A5'], ['D5'], ['D5']], { repeat: 2 })
    ]
  },

  // -------------------------------------------------------------------------
  // AC/DC
  // -------------------------------------------------------------------------
  'hells-bells': {
    bpm: 63,
    sections: [
      sec('Bells Intro', [['Am'], ['Am'], ['Am'], ['Am']], { repeat: 4 }),
      sec('Verse 1', [['Am'], ['Am'], ['D'], ['D']], { repeat: 4 }),
      sec('Chorus 1', [['E'], ['E'], ['D'], ['D']], { repeat: 2 }),
      sec('Verse 2', [['Am'], ['Am'], ['D'], ['D']], { repeat: 4 }),
      sec('Chorus 2', [['A'], ['A'], ['G'], ['G']], { repeat: 2 }),
      sec('Solo', [['Am'], ['D'], ['Am'], ['D']], { repeat: 2 }),
      sec('Outro', [['Am'], ['Am'], ['D'], ['D']], { repeat: 2 })
    ]
  },
  'dirty-deeds': {
    bpm: 135,
    sections: [
      sec('Intro Riff', [['E5'], ['E5'], ['E5'], ['E5']], { repeat: 6 }),
      sec('Verse 1', [['D5'], ['E5'], ['D5'], ['E5']], { repeat: 8 }),
      sec('Chorus 1', [['A5'], ['G5'], ['A5'], ['E5']], { repeat: 6 }),
      sec('Verse 2', [['D5'], ['E5'], ['D5'], ['E5']], { repeat: 8 }),
      sec('Chorus 2', [['A5'], ['G5'], ['A5'], ['E5']], { repeat: 6 }),
      sec('Outro', [['E5'], ['E5'], ['A5'], ['E5']])
    ]
  },

  // -------------------------------------------------------------------------
  // Nirvana
  // -------------------------------------------------------------------------
  'aneurysm': {
    bpm: 132,
    sections: [
      sec('Intro Riff', [['F#5'], ['C5'], ['B5'], ['A5']], { repeat: 6 }),
      sec('Verse 1', [['B5'], ['D5'], ['B5'], ['D5']], { repeat: 8 }),
      sec('Pre-Chorus', [['F#5'], ['A5'], ['B5'], ['D5']], { repeat: 6 }),
      sec('Chorus 1', [['F#5'], ['G#5'], ['A5'], ['B5']], { repeat: 8 }),
      sec('Verse 2', [['B5'], ['D5'], ['B5'], ['D5']], { repeat: 6 }),
      sec('Chorus 2', [['F#5'], ['G#5'], ['A5'], ['B5']], { repeat: 3 }),
      sec('Outro', [['F#5'], ['C5'], ['B5'], ['A5']])
    ]
  },
  'sliver': {
    bpm: 141,
    sections: [
      sec('Intro', [['C5'], ['F5'], ['C5'], ['A5']], { repeat: 3 }),
      sec('Verse 1', [['C5'], ['F5'], ['C5'], ['A5']], { repeat: 4 }),
      sec('Chorus 1', [['C5'], ['A5'], ['C5'], ['A5']], { repeat: 4 }),
      sec('Verse 2', [['C5'], ['F5'], ['C5'], ['A5']], { repeat: 4 }),
      sec('Chorus 2', [['C5'], ['A5'], ['C5'], ['A5']], { repeat: 4 }),
      sec('Outro', [['C5'], ['A5']], { repeat: 2 })
    ]
  },

  // -------------------------------------------------------------------------
  // Limp Bizkit
  // -------------------------------------------------------------------------
  'faith': {
    bpm: 98,
    note: 'Original uses Drop B tuning. This chart is a standard-tuning chord version with no capo.',
    sections: [
      sec('Intro', [['B'], ['Bm'], ['A'], ['F#']], { repeat: 4 }),
      sec('Verse 1', [['B'], ['Bm'], ['A'], ['F#']], { repeat: 6 }),
      sec('Chorus 1', [['B'], ['Bm'], ['A'], ['F#']], { repeat: 6 }),
      sec('Verse 2', [['B'], ['Bm'], ['A'], ['F#']], { repeat: 4 }),
      sec('Bridge', [['E'], ['F#'], ['B'], ['B']], { repeat: 2 }),
      sec('Chorus 2', [['B'], ['Bm'], ['A'], ['F#']]),
      sec('Outro', [['B'], ['B']], { repeat: 2 })
    ]
  },
  'behind-blue-eyes': {
    bpm: 120,
    sections: [
      sec('Intro', [['Em'], ['G'], ['D'], ['C']], { repeat: 4 }),
      sec('Verse 1', [['Em'], ['G'], ['D'], ['A']], { repeat: 6 }),
      sec('Chorus 1', [['C'], ['D'], ['G'], ['G']], { repeat: 4 }),
      sec('Verse 2', [['Em'], ['G'], ['D'], ['C']], { repeat: 4 }),
      sec('Chorus 2', [['C'], ['D'], ['E'], ['E']], { repeat: 4 }),
      sec('Bridge', [['Bm'], ['C'], ['D'], ['A']], { repeat: 4 }),
      sec('Outro', [['Em'], ['G'], ['D'], ['C']], { repeat: 4 })
    ]
  },

  // -------------------------------------------------------------------------
  // System Of A Down
  // -------------------------------------------------------------------------
  'prison-song': {
    bpm: 200,
    note: 'Original uses Drop C tuning. This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro Riff', [['C5'], ['Db5'], ['Eb5'], ['C5']], { repeat: 6 }),
      sec('Verse 1', [['C5'], ['Db5'], ['Eb5'], ['C5']], { repeat: 8 }),
      sec('Chorus 1', [['C5'], ['Bb5'], ['Ab5'], ['G5']], { repeat: 6 }),
      sec('Verse 2', [['C5'], ['Db5'], ['Eb5'], ['C5']], { repeat: 8 }),
      sec('Chorus 2', [['C5'], ['Bb5'], ['Ab5'], ['G5']], { repeat: 6 }),
      sec('Bridge', [['C5'], ['Bb5'], ['Ab5'], ['C5']], { repeat: 6 }),
      sec('Outro', [['C5'], ['Db5']], { repeat: 4 })
    ]
  },
  'needles': {
    bpm: 143,
    note: 'Original uses Drop C tuning. This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro', [['F5'], ['Eb5'], ['Db5'], ['C5']], { repeat: 4 }),
      sec('Verse 1', [['F5'], ['Eb5'], ['Db5'], ['C5']], { repeat: 8 }),
      sec('Chorus 1', [['F5'], ['Gb5'], ['F5'], ['Eb5']], { repeat: 6 }),
      sec('Verse 2', [['F5'], ['Eb5'], ['Db5'], ['C5']], { repeat: 6 }),
      sec('Bridge', [['Db5'], ['C5'], ['F5'], ['F5']], { repeat: 4 }),
      sec('Outro', [['F5'], ['Eb5'], ['F5'], ['F5']])
    ]
  },

  // -------------------------------------------------------------------------
  // Disturbed
  // -------------------------------------------------------------------------
  'inside-the-fire': {
    bpm: 94,
    note: 'Original uses Drop C tuning. This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro', [['G5'], ['C5'], ['G5'], ['D5']], { repeat: 4 }),
      sec('Verse 1', [['G5'], ['C5'], ['G5'], ['C5']], { repeat: 6 }),
      sec('Chorus 1', [['G5'], ['C5'], ['D5'], ['D5']], { repeat: 4 }),
      sec('Verse 2', [['G5'], ['C5'], ['G5'], ['C5']], { repeat: 3 }),
      sec('Bridge', [['C5'], ['D5'], ['G5'], ['G5']], { repeat: 2 }),
      sec('Outro', [['G5'], ['C5'], ['D5'], ['G5']])
    ]
  },
  'indestructible': {
    bpm: 92,
    note: 'Original uses Drop C tuning. This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro', [['C5'], ['Ab5'], ['Bb5'], ['C5']], { repeat: 4 }),
      sec('Verse 1', [['C5'], ['Ab5'], ['Bb5'], ['C5']], { repeat: 6 }),
      sec('Chorus 1', [['C5'], ['Ab5'], ['Bb5'], ['F5']], { repeat: 6 }),
      sec('Verse 2', [['C5'], ['Ab5'], ['Bb5'], ['C5']], { repeat: 4 }),
      sec('Bridge', [['Ab5'], ['Bb5'], ['C5'], ['F5']], { repeat: 2 }),
      sec('Outro', [['C5'], ['Ab5'], ['Bb5'], ['C5']])
    ]
  },

  // -------------------------------------------------------------------------
  // Pearl Jam
  // -------------------------------------------------------------------------
  'daughter': {
    bpm: 96,
    note: 'Original uses open G tuning. This chart is a standard-tuning version with no capo.',
    sections: [
      sec('Intro', [['G'], ['C'], ['G'], ['C']], { repeat: 4 }),
      sec('Verse 1', [['G'], ['C'], ['G'], ['C']], { repeat: 6 }),
      sec('Chorus 1', [['G'], ['C'], ['Em'], ['D']], { repeat: 4 }),
      sec('Verse 2', [['G'], ['C'], ['Em'], ['D']], { repeat: 4 }),
      sec('Chorus 2', [['C'], ['D'], ['G'], ['G']], { repeat: 4 }),
      sec('Outro', [['G'], ['C'], ['G']], { repeat: 2 })
    ]
  },
  'animal': {
    bpm: 112,
    sections: [
      sec('Intro', [['C'], ['A']], { repeat: 8 }),
      sec('Verse 1', [['D'], ['A'], ['D'], ['A']], { repeat: 6 }),
      sec('Chorus 1', [['A'], ['C'], ['D'], ['G']], { repeat: 4 }),
      sec('Verse 2', [['D'], ['A']], { repeat: 6 }),
      sec('Chorus 2', [['D/A'], ['A'], ['D/A'], ['A']], { repeat: 3 }),
      sec('Outro', [['C'], ['A']])
    ]
  },
  'dissident': {
    bpm: 110,
    sections: [
      sec('Intro', [['G'], ['D'], ['F'], ['F']], { repeat: 4 }),
      sec('Verse 1', [['G'], ['D'], ['F'], ['F']], { repeat: 6 }),
      sec('Chorus 1', [['Em'], ['G'], ['G'], ['D']], { repeat: 4 }),
      sec('Verse 2', [['C'], ['Bb'], ['Dm'], ['Dm']], { repeat: 4 }),
      sec('Chorus 2', [['C'], ['Bb'], ['G'], ['G']], { repeat: 4 }),
      sec('Bridge', [['Em'], ['G'], ['D'], ['C']], { repeat: 2 }),
      sec('Outro', [['G'], ['D'], ['F'], ['F']])
    ]
  },

  // -------------------------------------------------------------------------
  // Marilyn Manson
  // -------------------------------------------------------------------------
  'the-dope-show': {
    bpm: 90,
    sections: [
      sec('Intro', [['Em'], ['D'], ['C'], ['B']], { repeat: 4 }),
      sec('Verse 1', [['Em'], ['D'], ['C'], ['B']], { repeat: 6 }),
      sec('Chorus 1', [['E5'], ['G5'], ['A5'], ['C5']], { repeat: 6 }),
      sec('Verse 2', [['Em'], ['D'], ['C'], ['B']], { repeat: 3 }),
      sec('Bridge', [['Em'], ['D'], ['C'], ['D5']], { repeat: 2 }),
      sec('Chorus 2', [['E5'], ['G5'], ['A5'], ['D5']], { repeat: 2 }),
      sec('Outro', [['Em'], ['D'], ['C'], ['B']])
    ]
  },
  'tourniquet': {
    bpm: 89,
    note: 'Original uses Drop D tuning. This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro', [['Eb5'], ['Bb5'], ['G5'], ['F5']], { repeat: 4 }),
      sec('Verse 1', [['Eb5'], ['Bb5'], ['G5'], ['F5']], { repeat: 6 }),
      sec('Chorus 1', [['Eb5'], ['F5'], ['G5'], ['F5']], { repeat: 6 }),
      sec('Verse 2', [['Eb5'], ['Bb5'], ['G5'], ['F5']], { repeat: 4 }),
      sec('Bridge', [['Bb5'], ['F5'], ['G5'], ['Eb5']], { repeat: 4 }),
      sec('Outro', [['Eb5'], ['Bb5'], ['G5'], ['F5']])
    ]
  },
  'disposable-teens': {
    bpm: 134,
    note: 'Original uses Drop D tuning. This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro', [['D5'], ['F5'], ['D5'], ['F5']], { repeat: 4 }),
      sec('Verse 1', [['D5'], ['F5'], ['C5'], ['F5']], { repeat: 8 }),
      sec('Chorus 1', [['D5'], ['F5'], ['D5'], ['F5']], { repeat: 6 }),
      sec('Verse 2', [['D5'], ['F5'], ['C5'], ['F5']], { repeat: 6 }),
      sec('Bridge', [['C5'], ['F5'], ['D5'], ['D5']], { repeat: 4 }),
      sec('Chorus 2', [['D5'], ['F5'], ['C5'], ['F5']], { repeat: 2 }),
      sec('Outro', [['D5'], ['F5'], ['D5'], ['F5']])
    ]
  },

  // -------------------------------------------------------------------------
  // Green Day
  // -------------------------------------------------------------------------
  'warning': {
    bpm: 121,
    sections: [
      sec('Intro', [['A'], ['D'], ['G'], ['D']], { repeat: 4 }),
      sec('Verse 1', [['A'], ['D'], ['G'], ['D']], { repeat: 6 }),
      sec('Chorus 1', [['A'], ['G'], ['D'], ['A']], { repeat: 6 }),
      sec('Verse 2', [['A'], ['D'], ['G'], ['D']], { repeat: 6 }),
      sec('Chorus 2', [['A'], ['G'], ['D'], ['A']], { repeat: 4 }),
      sec('Bridge', [['G'], ['D'], ['A'], ['A']]),
      sec('Outro', [['A'], ['D'], ['G'], ['D']])
    ]
  },
  'waiting': {
    bpm: 160,
    note: 'Original uses Eb tuning. This chart uses standard tuning with power chords and no capo.',
    sections: [
      sec('Intro', [['Ab5'], ['Db5'], ['Bb5'], ['Ab5']], { repeat: 4 }),
      sec('Verse 1', [['Ab5'], ['Db5'], ['Bb5'], ['Ab5']], { repeat: 8 }),
      sec('Chorus 1', [['Ab5'], ['Db5'], ['Bb5'], ['Eb5']], { repeat: 6 }),
      sec('Verse 2', [['Ab5'], ['Db5'], ['Bb5'], ['Ab5']], { repeat: 6 }),
      sec('Bridge', [['F5'], ['Eb5'], ['Bb5'], ['Eb5']], { repeat: 4 }),
      sec('Chorus 2', [['Ab5'], ['Db5'], ['Bb5'], ['Ab5']], { repeat: 4 }),
      sec('Outro', [['Ab5'], ['Db5']])
    ]
  },
  'nice-guys-finish-last': {
    bpm: 150,
    sections: [
      sec('Intro', [['E'], ['A'], ['B'], ['F#']], { repeat: 4 }),
      sec('Verse 1', [['E'], ['A'], ['B'], ['F#']], { repeat: 8 }),
      sec('Chorus 1', [['E'], ['A'], ['B'], ['E']], { repeat: 6 }),
      sec('Verse 2', [['E'], ['A'], ['B'], ['F#']], { repeat: 6 }),
      sec('Chorus 2', [['E'], ['A'], ['B'], ['E']], { repeat: 4 }),
      sec('Outro', [['E'], ['A'], ['B'], ['E']])
    ]
  },

  // -------------------------------------------------------------------------
  // blink-182
  // -------------------------------------------------------------------------
  'dammit': {
    bpm: 125,
    sections: [
      sec('Intro', [['C'], ['G'], ['Am'], ['F']], { repeat: 4 }),
      sec('Verse 1', [['C'], ['G'], ['Am'], ['F']], { repeat: 4 }),
      sec('Chorus 1', [['C'], ['G'], ['Am'], ['F']], { repeat: 4 }),
      sec('Verse 2', [['C'], ['G'], ['Am'], ['F']], { repeat: 4 }),
      sec('Chorus 2', [['C'], ['G'], ['Am'], ['F']], { repeat: 4 }),
      sec('Outro', [['C'], ['G'], ['Am'], ['F']], { repeat: 2 })
    ]
  },
  'i-miss-you': {
    bpm: 110,
    note: 'Original is tuned half a step down (Eb standard). This chart uses standard tuning and simple chord shapes. It sounds one half step higher than the record.',
    sections: [
      sec('Intro', [['C'], ['G'], ['Am'], ['F']], { repeat: 4 }),
      sec('Verse 1', [['C'], ['G'], ['Am'], ['F']], { repeat: 6 }),
      sec('Chorus 1', [['C'], ['B'], ['Am'], ['G']], { repeat: 6 }),
      sec('Verse 2', [['C'], ['G'], ['Am'], ['F']], { repeat: 4 }),
      sec('Bridge', [['F'], ['G'], ['Am'], ['Am']], { repeat: 4 }),
      sec('Chorus 2', [['C'], ['G'], ['Am'], ['F']], { repeat: 2 })
    ]
  },
  'feeling-this': {
    bpm: 174,
    sections: [
      sec('Intro', [['E'], ['B'], ['C#m'], ['A']], { repeat: 6 }),
      sec('Verse 1', [['E'], ['B'], ['C#m'], ['A']], { repeat: 8 }),
      sec('Chorus 1', [['E'], ['B'], ['C#m'], ['A']], { repeat: 8 }),
      sec('Verse 2', [['E'], ['B'], ['C#m'], ['A']], { repeat: 6 }),
      sec('Bridge', [['A'], ['E'], ['B'], ['B']], { repeat: 6 }),
      sec('Chorus 2', [['E'], ['B'], ['C#m'], ['A']], { repeat: 6 }),
      sec('Outro', [['E'], ['B'], ['C#m'], ['A']], { repeat: 2 })
    ]
  },

  // -------------------------------------------------------------------------
  // Alice In Chains
  // -------------------------------------------------------------------------
  'again': {
    bpm: 123,
    sections: [
      sec('Intro Riff', [['G'], ['F#5'], ['G'], ['G#5']], { repeat: 4 }),
      sec('Verse 1', [['G'], ['F#5'], ['G'], ['G#5']], { repeat: 8 }),
      sec('Chorus 1', [['G5'], ['F#5'], ['G5'], ['E5']], { repeat: 6 }),
      sec('Verse 2', [['G'], ['F#5'], ['G'], ['G#5']], { repeat: 6 }),
      sec('Chorus 2', [['G5'], ['F#5'], ['G5'], ['E5']], { repeat: 4 }),
      sec('Bridge', [['Em'], ['G'], ['D'], ['A']], { repeat: 2 }),
      sec('Outro', [['G'], ['F#5'], ['G'], ['G#5']])
    ]
  },
  'heaven-beside-you': {
    bpm: 112,
    note: 'Original is tuned half a step down (Eb standard). This chart uses standard tuning and the same chord shapes, so it sounds one half step higher.',
    sections: [
      sec('Intro', [['A'], ['G'], ['C'], ['B']], { repeat: 4 }),
      sec('Verse 1', [['A'], ['G'], ['C'], ['B']], { repeat: 6 }),
      sec('Chorus 1', [['A'], ['G'], ['C'], ['B']], { repeat: 6 }),
      sec('Verse 2', [['A'], ['G'], ['C'], ['B']], { repeat: 6 }),
      sec('Bridge', [['G'], ['D'], ['A'], ['A']], { repeat: 4 }),
      sec('Solo', [['A'], ['G'], ['C'], ['B']], { repeat: 6 }),
      sec('Chorus 2', [['A'], ['G'], ['C'], ['B']], { repeat: 4 }),
      sec('Outro', [['A'], ['G'], ['C'], ['B']], { repeat: 2 })
    ]
  },
  'grind': {
    bpm: 88,
    note: 'Original is tuned half a step down (Eb standard). This chart uses standard tuning and the same chord shapes, so it sounds one half step higher.',
    sections: [
      sec('Intro', [['B'], ['E'], ['G'], ['F#']], { repeat: 4 }),
      sec('Verse 1', [['B'], ['E'], ['G'], ['F#']], { repeat: 6 }),
      sec('Chorus 1', [['E'], ['F#'], ['B'], ['B']], { repeat: 6 }),
      sec('Verse 2', [['B'], ['E'], ['G'], ['F#']], { repeat: 4 }),
      sec('Solo', [['B'], ['E'], ['G'], ['F#']], { repeat: 4 }),
      sec('Outro', [['B'], ['E'], ['F#'], ['F#']], { repeat: 2 })
    ]
  },

  // -------------------------------------------------------------------------
  // Soundgarden
  // -------------------------------------------------------------------------
  'jesus-christ-pose': {
    bpm: 134,
    note: 'Original uses Drop D tuning. This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro', [['D5'], ['D5'], ['F5'], ['F5']], { repeat: 4 }),
      sec('Verse 1', [['D5'], ['F5'], ['G5'], ['A5']], { repeat: 8 }),
      sec('Chorus 1', [['D5'], ['D5'], ['F5'], ['G5']], { repeat: 8 }),
      sec('Verse 2', [['D5'], ['F5'], ['G5'], ['A5']], { repeat: 8 }),
      sec('Chorus 2', [['D5'], ['D5'], ['F5'], ['G5']], { repeat: 8 }),
      sec('Bridge', [['F5'], ['G5'], ['A5'], ['D5']], { repeat: 8 }),
      sec('Solo', [['D5'], ['F5'], ['G5'], ['A5']], { repeat: 4 }),
      sec('Outro', [['D5'], ['D5']], { repeat: 2 })
    ]
  },
  'rusty-cage': {
    bpm: 102,
    note: 'Original uses a custom low tuning. This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro', [['A5'], ['G5'], ['E5'], ['D5']], { repeat: 4 }),
      sec('Verse 1', [['A5'], ['G5'], ['A5'], ['G5']], { repeat: 8 }),
      sec('Chorus 1', [['A5'], ['G5'], ['E5'], ['D5']], { repeat: 6 }),
      sec('Verse 2', [['A5'], ['G5'], ['A5'], ['G5']], { repeat: 4 }),
      sec('Solo', [['A5'], ['G5'], ['A5'], ['G5']], { repeat: 4 }),
      sec('Outro', [['A5'], ['G5'], ['E5'], ['D5']], { repeat: 3 })
    ]
  },
  'pretty-noose': {
    bpm: 151,
    note: 'Original uses open C tuning. This chart uses standard tuning with open, barre and power chords and no capo.',
    sections: [
      sec('Intro', [['G'], ['Eb'], ['F'], ['Ab5']], { repeat: 4 }),
      sec('Verse 1', [['G'], ['Eb'], ['F'], ['B']], { repeat: 8 }),
      sec('Chorus 1', [['G'], ['Eb'], ['F'], ['Ab5']], { repeat: 6 }),
      sec('Verse 2', [['G'], ['Eb'], ['F'], ['B']], { repeat: 6 }),
      sec('Chorus 2', [['G'], ['Eb'], ['F'], ['Ab5']], { repeat: 6 }),
      sec('Solo', [['G'], ['Eb'], ['F'], ['B']], { repeat: 6 }),
      sec('Outro', [['G'], ['Eb'], ['F'], ['G']], { repeat: 3 })
    ]
  },

  // -------------------------------------------------------------------------
  // Deftones
  // -------------------------------------------------------------------------
  'diamond-eyes': {
    bpm: 77,
    note: 'Original uses a low 8-string tuning (Drop Bb). This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro', [['B5'], ['A#5']], { repeat: 8 }),
      sec('Verse 1', [['B5'], ['A#5'], ['G#5'], ['B5']], { repeat: 6 }),
      sec('Chorus 1', [['B5'], ['A#5'], ['G#5'], ['F5']], { repeat: 4 }),
      sec('Bridge', [['B5'], ['A#5'], ['G#5'], ['B5']], { repeat: 2 }),
      sec('Chorus 2', [['B5'], ['A#5'], ['G#5'], ['F5']], { repeat: 2 }),
      sec('Outro', [['B5'], ['A#5']])
    ]
  },
  'sextape': {
    bpm: 90,
    note: 'Original uses Drop C tuning. This chart is a standard-tuning chord version with no capo.',
    sections: [
      sec('Intro', [['C'], ['Am'], ['F'], ['G']], { repeat: 4 }),
      sec('Verse 1', [['C'], ['Am'], ['F'], ['G']], { repeat: 6 }),
      sec('Chorus 1', [['C'], ['Am'], ['F'], ['G']], { repeat: 6 }),
      sec('Verse 2', [['C'], ['Am'], ['F'], ['G']], { repeat: 4 }),
      sec('Bridge', [['Am'], ['F'], ['C'], ['G']], { repeat: 4 }),
      sec('Chorus 2', [['C'], ['Am'], ['F'], ['G']], { repeat: 4 }),
      sec('Outro', [['C'], ['Am']])
    ]
  },
  'digital-bath': {
    bpm: 92,
    note: 'Original uses a low tuning (Drop C / Drop D). This chart is a standard-tuning chord version with no capo.',
    sections: [
      sec('Intro', [['Em'], ['C'], ['D'], ['Bm']], { repeat: 4 }),
      sec('Verse 1', [['Em'], ['C'], ['D'], ['Bm']], { repeat: 6 }),
      sec('Chorus 1', [['G'], ['A'], ['Em'], ['C']], { repeat: 6 }),
      sec('Verse 2', [['Em'], ['C'], ['D'], ['Bm']], { repeat: 4 }),
      sec('Bridge', [['G'], ['A'], ['Em'], ['Em']], { repeat: 2 }),
      sec('Outro', [['Em'], ['C'], ['D'], ['Bm']], { repeat: 2 }),
      sec('End', [['Em'], ['Em']])
    ]
  },

  // -------------------------------------------------------------------------
  // Korn
  // -------------------------------------------------------------------------
  'shoots-and-ladders': {
    bpm: 94,
    note: 'Original uses D standard tuning. This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro', [['C5'], ['Bb5'], ['C5'], ['Bb5']], { repeat: 4 }),
      sec('Verse 1', [['C5'], ['Bb5'], ['F5'], ['Ab5']], { repeat: 8 }),
      sec('Chorus 1', [['C5'], ['Bb5'], ['C5'], ['Bb5']], { repeat: 8 }),
      sec('Verse 2', [['C5'], ['Bb5'], ['F5'], ['Ab5']], { repeat: 6 }),
      sec('Bridge', [['F5'], ['Ab5'], ['Bb5'], ['C5']], { repeat: 4 }),
      sec('Outro', [['C5'], ['Bb5']], { repeat: 3 })
    ]
  },
  'clown': {
    bpm: 80,
    note: 'Original uses a low 7-string tuning. This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro', [['C5'], ['Ab5'], ['Db5'], ['Bb5']], { repeat: 4 }),
      sec('Verse 1', [['C5'], ['Ab5'], ['Db5'], ['Bb5']], { repeat: 8 }),
      sec('Chorus 1', [['C5'], ['Ab5'], ['Db5'], ['Bb5']], { repeat: 6 }),
      sec('Verse 2', [['C5'], ['Ab5'], ['Db5'], ['Bb5']], { repeat: 4 }),
      sec('Outro', [['C5'], ['Ab5'], ['Db5'], ['Bb5']])
    ]
  },
  'make-me-bad': {
    bpm: 110,
    note: 'Original uses a 7-string tuning (A D G C F A D). This chart is a 6-string standard-tuning chord version with no capo.',
    sections: [
      sec('Intro', [['Gm'], ['F#'], ['D'], ['Eb']], { repeat: 4 }),
      sec('Verse 1', [['Gm'], ['F#'], ['D'], ['Eb']], { repeat: 6 }),
      sec('Chorus 1', [['Gm'], ['F#'], ['D'], ['Bb']], { repeat: 6 }),
      sec('Verse 2', [['Gm'], ['F#'], ['D'], ['Eb']], { repeat: 4 }),
      sec('Bridge', [['Bb'], ['A'], ['D'], ['Gm']], { repeat: 4 }),
      sec('Chorus 2', [['Gm'], ['F#'], ['D'], ['Bb']], { repeat: 4 }),
      sec('Outro', [['Gm'], ['F#'], ['D'], ['Gm']], { repeat: 2 })
    ]
  },

  // -------------------------------------------------------------------------
  // Five Finger Death Punch
  // -------------------------------------------------------------------------
  'under-and-over-it': {
    bpm: 152,
    note: 'Original uses a low B tuning. This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro', [['B5'], ['C5'], ['B5'], ['C5']], { repeat: 6 }),
      sec('Verse 1', [['B5'], ['C5'], ['B5'], ['C5']], { repeat: 8 }),
      sec('Chorus 1', [['B5'], ['E5'], ['B5'], ['C5']], { repeat: 8 }),
      sec('Verse 2', [['B5'], ['C5'], ['B5'], ['C5']], { repeat: 6 }),
      sec('Bridge', [['E5'], ['C5'], ['B5'], ['B5']], { repeat: 4 }),
      sec('Chorus 2', [['B5'], ['E5'], ['B5'], ['C5']], { repeat: 2 }),
      sec('Outro', [['B5'], ['C5']], { repeat: 3 })
    ]
  },
  'remember-everything': {
    bpm: 81,
    sections: [
      sec('Intro', [['C#m'], ['A'], ['E'], ['B']], { repeat: 4 }),
      sec('Verse 1', [['C#m'], ['A'], ['E'], ['B']], { repeat: 6 }),
      sec('Chorus 1', [['F#m'], ['G#m'], ['A'], ['B']], { repeat: 6 }),
      sec('Verse 2', [['C#m'], ['A'], ['E'], ['B']], { repeat: 4 }),
      sec('Bridge', [['A'], ['B'], ['C#m'], ['C#m']], { repeat: 2 }),
      sec('Chorus 2', [['C#m'], ['A'], ['E'], ['B']]),
      sec('Outro', [['C#m'], ['A']])
    ]
  },

  // -------------------------------------------------------------------------
  // Foo Fighters
  // -------------------------------------------------------------------------
  'best-of-you': {
    bpm: 126,
    sections: [
      sec('Intro', [['C#m'], ['A'], ['B'], ['F#']], { repeat: 4 }),
      sec('Verse 1', [['C#m'], ['A'], ['B'], ['F#']], { repeat: 6 }),
      sec('Chorus 1', [['C#m'], ['A'], ['B'], ['F#']], { repeat: 6 }),
      sec('Verse 2', [['C#m'], ['A'], ['B'], ['F#']], { repeat: 6 }),
      sec('Chorus 2', [['C#m'], ['A'], ['B'], ['F#']], { repeat: 6 }),
      sec('Bridge', [['A'], ['B'], ['C#m'], ['C#m']], { repeat: 4 }),
      sec('Outro', [['C#m'], ['A'], ['B'], ['F#']]),
      sec('End', [['C#m'], ['C#m']])
    ]
  },
  'the-pretender': {
    bpm: 174,
    sections: [
      sec('Intro', [['Am'], ['D/A'], ['F'], ['G']], { repeat: 6 }),
      sec('Verse 1', [['Am'], ['D/A'], ['F'], ['G']], { repeat: 8 }),
      sec('Chorus 1', [['D'], ['Am'], ['G'], ['D']], { repeat: 8 }),
      sec('Verse 2', [['Am'], ['D/A'], ['F'], ['G']], { repeat: 8 }),
      sec('Chorus 2', [['D'], ['Am'], ['G'], ['D']], { repeat: 8 }),
      sec('Bridge', [['F'], ['G'], ['Am'], ['Am']], { repeat: 6 }),
      sec('Chorus 3', [['Am'], ['D/A'], ['F'], ['G']], { repeat: 4 }),
      sec('Outro', [['Am'], ['D/A']])
    ]
  },
  'times-like-these': {
    bpm: 145,
    sections: [
      sec('Intro', [['D'], ['Am'], ['C'], ['Em']], { repeat: 4 }),
      sec('Verse 1', [['D'], ['Am'], ['C'], ['Em']], { repeat: 8 }),
      sec('Chorus 1', [['D'], ['Am'], ['C'], ['Em']], { repeat: 8 }),
      sec('Verse 2', [['D'], ['Am'], ['C'], ['Em']], { repeat: 6 }),
      sec('Chorus 2', [['D'], ['Am'], ['C'], ['Em']], { repeat: 6 }),
      sec('Bridge', [['C'], ['Em'], ['D'], ['Am']], { repeat: 4 }),
      sec('Outro', [['D'], ['Am'], ['C'], ['Em']], { repeat: 2 })
    ]
  },

  // -------------------------------------------------------------------------
  // The Offspring
  // -------------------------------------------------------------------------
  'pretty-fly': {
    bpm: 143,
    sections: [
      sec('Intro', [['Bm'], ['F#'], ['A'], ['Bm']], { repeat: 4 }),
      sec('Verse 1', [['Bm'], ['F#'], ['A'], ['Bm']], { repeat: 6 }),
      sec('Chorus 1', [['Em'], ['D'], ['F'], ['A']], { repeat: 6 }),
      sec('Verse 2', [['Bm'], ['F#'], ['A'], ['Bm']], { repeat: 4 }),
      sec('Chorus 2', [['Em'], ['D'], ['F'], ['A']], { repeat: 4 }),
      sec('Bridge', [['Bm'], ['F#'], ['A'], ['Bm']], { repeat: 2 }),
      sec('Outro', [['Bm'], ['F#'], ['A'], ['Bm']])
    ]
  },
  'kids-arent-alright': {
    bpm: 168,
    sections: [
      sec('Intro', [['Am'], ['F'], ['C'], ['G']], { repeat: 4 }),
      sec('Verse 1', [['Am'], ['F'], ['C'], ['G']], { repeat: 8 }),
      sec('Chorus 1', [['Am'], ['F'], ['C'], ['G']], { repeat: 6 }),
      sec('Verse 2', [['Am'], ['F'], ['C'], ['G']], { repeat: 6 }),
      sec('Chorus 2', [['Am'], ['F'], ['C'], ['G']], { repeat: 4 }),
      sec('Bridge', [['F'], ['G'], ['Am'], ['Am']], { repeat: 2 }),
      sec('Outro', [['Am'], ['F'], ['C'], ['G']])
    ]
  },
  'come-out-and-play': {
    bpm: 157,
    sections: [
      sec('Intro', [['Bm'], ['D'], ['F#'], ['A']], { repeat: 4 }),
      sec('Verse 1', [['Bm'], ['D'], ['F#'], ['A']], { repeat: 8 }),
      sec('Chorus 1', [['B5'], ['D5'], ['F#5'], ['A5']], { repeat: 6 }),
      sec('Verse 2', [['Bm'], ['D'], ['F#'], ['A']], { repeat: 6 }),
      sec('Chorus 2', [['B5'], ['D5'], ['F#5'], ['A5']], { repeat: 6 }),
      sec('Bridge', [['Bm'], ['D'], ['F#'], ['A']], { repeat: 4 }),
      sec('Outro', [['B5'], ['D5'], ['F#5'], ['A5']], { repeat: 3 })
    ]
  },

  // -------------------------------------------------------------------------
  // Audioslave
  // -------------------------------------------------------------------------
  'cochise': {
    bpm: 140,
    sections: [
      sec('Intro', [['Em'], ['Bm'], ['Em'], ['Bm']], { repeat: 4 }),
      sec('Verse 1', [['Em'], ['Bm'], ['E'], ['D']], { repeat: 6 }),
      sec('Chorus 1', [['Em'], ['Bm'], ['Em'], ['Bm']], { repeat: 6 }),
      sec('Verse 2', [['Em'], ['Bm'], ['E'], ['D']], { repeat: 4 }),
      sec('Bridge', [['A'], ['D'], ['Em'], ['Em']], { repeat: 4 }),
      sec('Solo', [['Em'], ['Bm'], ['E'], ['D']], { repeat: 4 }),
      sec('Chorus 2', [['Em'], ['Bm'], ['Em'], ['Bm']], { repeat: 4 }),
      sec('Outro', [['Em'], ['Em']])
    ]
  },
  'be-yourself': {
    bpm: 116,
    sections: [
      sec('Intro', [['Bm'], ['G'], ['D'], ['A']], { repeat: 4 }),
      sec('Verse 1', [['Bm'], ['G'], ['D'], ['A']], { repeat: 8 }),
      sec('Chorus 1', [['Bm'], ['G'], ['D'], ['A']], { repeat: 8 }),
      sec('Verse 2', [['Bm'], ['G'], ['D'], ['A']], { repeat: 6 }),
      sec('Chorus 2', [['Bm'], ['G'], ['D'], ['A']], { repeat: 6 }),
      sec('Outro', [['Bm'], ['G'], ['D'], ['A']], { repeat: 2 })
    ]
  },
  'i-am-the-highway': {
    bpm: 90,
    sections: [
      sec('Intro', [['C'], ['G'], ['Dm'], ['Am']], { repeat: 4 }),
      sec('Verse 1', [['C'], ['G'], ['Dm'], ['Am']], { repeat: 8 }),
      sec('Chorus 1', [['F'], ['C'], ['G'], ['Am']], { repeat: 6 }),
      sec('Verse 2', [['C'], ['G'], ['Dm'], ['Am']], { repeat: 6 }),
      sec('Chorus 2', [['F'], ['C'], ['G'], ['G']], { repeat: 4 }),
      sec('Solo', [['F'], ['C'], ['G'], ['Am']], { repeat: 4 }),
      sec('Outro', [['C'], ['G'], ['Dm'], ['Am']])
    ]
  },

  // -------------------------------------------------------------------------
  // Tool (Drop D)
  // -------------------------------------------------------------------------
  'schism': {
    bpm: 107,
    note: 'Original uses Drop D tuning. This chart is written in Drop D with power chords.',
    sections: [
      sec('Intro', [['D5'], ['F5'], ['G5'], ['F5']], { repeat: 4 }),
      sec('Verse 1', [['D5'], ['F5'], ['G5'], ['F5']], { repeat: 8 }),
      sec('Pre-Chorus', [['G5'], ['F5'], ['D5'], ['D5']], { repeat: 6 }),
      sec('Chorus 1', [['D5'], ['F5'], ['G5'], ['A5']], { repeat: 8 }),
      sec('Verse 2', [['D5'], ['F5'], ['G5'], ['F5']], { repeat: 6 }),
      sec('Bridge', [['C5'], ['A5'], ['D5'], ['F5']], { repeat: 8 }),
      sec('Chorus 2', [['D5'], ['F5'], ['G5'], ['A5']], { repeat: 4 }),
      sec('Outro', [['D5'], ['F5'], ['G5'], ['D5']])
    ]
  },
  'lateralus': {
    bpm: 86,
    note: 'Original uses Drop D tuning. This chart is written in Drop D with power chords.',
    sections: [
      sec('Intro', [['D5'], ['G5'], ['F5'], ['C5']], { repeat: 8 }),
      sec('Verse 1', [['D5'], ['G5'], ['F5'], ['C5']], { repeat: 10 }),
      sec('Chorus 1', [['D5'], ['G5'], ['F5'], ['D5']], { repeat: 8 }),
      sec('Verse 2', [['D5'], ['G5'], ['F5'], ['C5']], { repeat: 8 }),
      sec('Bridge', [['F5'], ['C5'], ['G5'], ['D5']], { repeat: 10 }),
      sec('Solo', [['D5'], ['G5'], ['F5'], ['C5']], { repeat: 6 }),
      sec('Outro', [['D5'], ['D5']])
    ]
  },
  'the-pot': {
    bpm: 107,
    note: 'Original uses Drop D tuning. This chart is written in Drop D with power chords.',
    sections: [
      sec('Intro', [['E5'], ['C5'], ['G5'], ['D5']], { repeat: 4 }),
      sec('Verse 1', [['E5'], ['C5'], ['G5'], ['D5']], { repeat: 8 }),
      sec('Chorus 1', [['E5'], ['C5'], ['G5'], ['A5']], { repeat: 8 }),
      sec('Verse 2', [['E5'], ['C5'], ['G5'], ['D5']], { repeat: 6 }),
      sec('Bridge', [['E5'], ['D5'], ['C5'], ['Bb5']], { repeat: 8 }),
      sec('Solo', [['E5'], ['C5'], ['G5'], ['D5']], { repeat: 6 }),
      sec('Chorus 2', [['E5'], ['C5'], ['G5'], ['D5']], { repeat: 2 }),
      sec('Outro', [['E5'], ['E5']])
    ]
  },

  // -------------------------------------------------------------------------
  // Staind, Godsmack, Ice Nine Kills
  // -------------------------------------------------------------------------
  'outside': {
    bpm: 90,
    note: 'Original is tuned half a step down (Eb standard). This chart uses standard tuning with power chords and open chords and no capo.',
    sections: [
      sec('Intro', [['E5'], ['D5'], ['G'], ['A']], { repeat: 4 }),
      sec('Verse 1', [['E5'], ['D5'], ['G'], ['A']], { repeat: 8 }),
      sec('Chorus 1', [['E5'], ['D5'], ['G'], ['A']], { repeat: 6 }),
      sec('Verse 2', [['E5'], ['D5'], ['G'], ['A']], { repeat: 4 }),
      sec('Bridge', [['G'], ['A'], ['E5'], ['D5']], { repeat: 4 }),
      sec('Chorus 2', [['E5'], ['D5'], ['G'], ['A']]),
      sec('Outro', [['E5'], ['D5']])
    ]
  },
  'whatever': {
    bpm: 124,
    note: 'Original uses Drop D tuning. This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro', [['C5'], ['F#5'], ['C5'], ['F#5']], { repeat: 4 }),
      sec('Verse 1', [['C5'], ['F#5'], ['F5'], ['Eb5']], { repeat: 8 }),
      sec('Chorus 1', [['C5'], ['F#5'], ['C5'], ['F#5']], { repeat: 6 }),
      sec('Verse 2', [['C5'], ['F#5'], ['F5'], ['Eb5']], { repeat: 4 }),
      sec('Bridge', [['Bb5'], ['F5'], ['C5'], ['C5']], { repeat: 4 }),
      sec('Chorus 2', [['C5'], ['F#5'], ['C5'], ['F#5']], { repeat: 2 }),
      sec('Outro', [['C5'], ['F#5'], ['C5'], ['C5']]),
      sec('End', [['C5'], ['C5']])
    ]
  },
  'welcome-to-horrorwood': {
    bpm: 200,
    note: 'Original uses Drop B tuning. This chart is a standard-tuning chord version with no capo.',
    sections: [
      sec('Intro', [['Cm'], ['G'], ['Ab5'], ['Eb']], { repeat: 6 }),
      sec('Verse 1', [['Cm'], ['G'], ['Ab5'], ['Eb']], { repeat: 8 }),
      sec('Chorus 1', [['Cm'], ['G'], ['Ab5'], ['Bb']], { repeat: 8 }),
      sec('Verse 2', [['Cm'], ['G'], ['Ab5'], ['Eb']], { repeat: 6 }),
      sec('Bridge', [['Ab5'], ['Bb'], ['Cm'], ['Eb']], { repeat: 6 }),
      sec('Chorus 2', [['Cm'], ['G'], ['Ab5'], ['Bb']], { repeat: 6 }),
      sec('Outro', [['Cm'], ['G'], ['Ab5'], ['Cm']], { repeat: 2 })
    ]
  },
  'hip-to-be-scared': {
    bpm: 120,
    sections: [
      sec('Intro', [['C#m'], ['A'], ['E'], ['G#m']], { repeat: 4 }),
      sec('Verse 1', [['C#m'], ['A'], ['E'], ['G#m']], { repeat: 6 }),
      sec('Chorus 1', [['C#m'], ['A'], ['E'], ['B']], { repeat: 6 }),
      sec('Verse 2', [['C#m'], ['A'], ['E'], ['G#m']], { repeat: 4 }),
      sec('Bridge', [['A'], ['B'], ['C#m'], ['G#m']], { repeat: 4 }),
      sec('Chorus 2', [['C#m'], ['A'], ['E'], ['G#m']], { repeat: 4 }),
      sec('Outro', [['C#m'], ['C#m']])
    ]
  }
};
