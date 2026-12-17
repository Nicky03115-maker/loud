// Full-song charts for the 79 new songs added in the second big expansion.
// Same shape as FULL_CHARTS in song-full-charts.js. Chords only. No lyrics.

const sec = (name, bars, options = {}) => ({ name, bars: bars.map((bar) => bar.slice()), ...options });

export const EXPANSION2_CHARTS = {
  // -------------------------------------------------------------------------
  // Slipknot
  // -------------------------------------------------------------------------
  'the-heretic-anthem': {
    bpm: 143,
    note: 'Original uses Drop A tuning (A E A D F# B). This chart is written in Drop A with power chords.',
    sections: [
      sec('Intro Riff', [['A5'], ['Bb5'], ['A5'], ['Bb5']], { repeat: 4 }),
      sec('Verse 1', [['A5'], ['Bb5'], ['B5'], ['A5']], { repeat: 4 }),
      sec('Pre-Chorus', [['D5'], ['Eb5'], ['D5'], ['A5']], { repeat: 4 }),
      sec('Chorus 1', [['A5'], ['Bb5'], ['B5'], ['Eb5']], { repeat: 4 }),
      sec('Verse 2', [['A5'], ['Bb5'], ['B5'], ['A5']], { repeat: 4 }),
      sec('Chorus 2', [['A5'], ['Bb5'], ['B5'], ['Eb5']], { repeat: 4 }),
      sec('Bridge', [['D5'], ['Eb5'], ['D5'], ['B5']], { repeat: 4 }),
      sec('Solo', [['A5'], ['Bb5'], ['B5'], ['D5']], { repeat: 4 }),
      sec('Outro', [['A5'], ['A5'], ['Bb5'], ['A5']], { repeat: 4 })
    ]
  },
  'my-plague': {
    bpm: 86,
    note: 'Original uses Drop A tuning (A E A D F# B). This chart is written in Drop A with power chords.',
    sections: [
      sec('Intro', [['A5'], ['A5'], ['A5'], ['A5']], { repeat: 4 }),
      sec('Verse 1', [['A5'], ['A5'], ['C5'], ['A5']], { repeat: 4 }),
      sec('Chorus 1', [['A5'], ['C5'], ['D5'], ['B5']], { repeat: 3 }),
      sec('Verse 2', [['A5'], ['A5'], ['C5'], ['A5']], { repeat: 4 }),
      sec('Chorus 2', [['A5'], ['C5'], ['D5'], ['B5']], { repeat: 3 }),
      sec('Bridge', [['D5'], ['Eb5'], ['D5'], ['C5']], { repeat: 3 }),
      sec('Outro', [['A5'], ['A5'], ['C5'], ['A5']], { repeat: 1 }),
      sec('End', [['A5'], ['A5']])
    ]
  },
  'pulse-of-the-maggots': {
    bpm: 170,
    note: 'Original uses Drop B tuning (B F# B E G# C#). This chart is written in Drop B with power chords.',
    sections: [
      sec('Intro Riff', [['B5'], ['B5'], ['D5'], ['C5']], { repeat: 6 }),
      sec('Verse 1', [['B5'], ['D5'], ['F5'], ['C5']], { repeat: 8 }),
      sec('Pre-Chorus', [['E5'], ['F5'], ['D5'], ['C5']], { repeat: 6 }),
      sec('Chorus 1', [['B5'], ['D5'], ['F5'], ['E5']], { repeat: 8 }),
      sec('Verse 2', [['B5'], ['D5'], ['F5'], ['C5']], { repeat: 8 }),
      sec('Chorus 2', [['B5'], ['D5'], ['F5'], ['E5']], { repeat: 8 }),
      sec('Outro', [['B5'], ['D5'], ['C5'], ['B5']], { repeat: 2 })
    ]
  },
  'killpop': {
    bpm: 158,
    note: 'Original uses Drop B tuning (B F# B E G# C#). This chart is written in Drop B with power chords.',
    sections: [
      sec('Intro', [['C#5'], ['A5'], ['G#5'], ['A5']], { repeat: 4 }),
      sec('Verse 1', [['C#5'], ['A5'], ['G#5'], ['C#5']], { repeat: 6 }),
      sec('Pre-Chorus', [['A5'], ['G#5'], ['A5'], ['B5']], { repeat: 4 }),
      sec('Chorus 1', [['C#5'], ['A5'], ['G#5'], ['A5']], { repeat: 6 }),
      sec('Verse 2', [['C#5'], ['A5'], ['G#5'], ['C#5']], { repeat: 6 }),
      sec('Chorus 2', [['C#5'], ['A5'], ['G#5'], ['A5']], { repeat: 6 }),
      sec('Bridge', [['G#5'], ['A5'], ['B5'], ['C#5']], { repeat: 4 }),
      sec('Outro', [['C#5'], ['A5'], ['G#5'], ['A5']], { repeat: 6 })
    ]
  },
  'spiders': {
    bpm: 142,
    note: 'Standard tuning, no capo. The studio guitar uses barre shapes; the easy version swaps in open shapes.',
    sections: [
      sec('Intro', [['Bm'], ['F#'], ['Bm'], ['F#']], { repeat: 4 }),
      sec('Verse 1', [['Bm'], ['F#'], ['Bm'], ['F#']], { repeat: 4 }),
      sec('Pre-Chorus', [['Em'], ['G'], ['Bm'], ['F#']], { repeat: 4 }),
      sec('Chorus 1', [['Bm'], ['F#'], ['D'], ['Em']], { repeat: 4 }),
      sec('Verse 2', [['Bm'], ['F#'], ['Bm'], ['F#']], { repeat: 4 }),
      sec('Chorus 2', [['Bm'], ['F#'], ['D'], ['Em']], { repeat: 4 }),
      sec('Bridge', [['G'], ['B'], ['A'], ['F#']], { repeat: 4 }),
      sec('Solo', [['Bm'], ['F#'], ['D'], ['A']], { repeat: 4 }),
      sec('Outro', [['Bm'], ['D'], ['Em'], ['F#']], { repeat: 4 })
    ]
  },
  'nero-forte': {
    bpm: 130,
    note: 'Standard tuning, no capo. Some parts use fast palm-muted low notes between the chords.',
    sections: [
      sec('Intro', [['Bm'], ['D'], ['G'], ['F#m']], { repeat: 4 }),
      sec('Verse 1', [['Bm'], ['D'], ['G'], ['F#m']], { repeat: 6 }),
      sec('Pre-Chorus', [['G'], ['A'], ['Bm'], ['F#m']], { repeat: 4 }),
      sec('Chorus 1', [['Bm'], ['G'], ['D'], ['A']], { repeat: 6 }),
      sec('Verse 2', [['Bm'], ['D'], ['G'], ['F#m']], { repeat: 6 }),
      sec('Chorus 2', [['Bm'], ['G'], ['D'], ['A']], { repeat: 6 }),
      sec('Bridge', [['Em'], ['G'], ['A'], ['Bm']], { repeat: 5 }),
      sec('Outro', [['Bm'], ['G'], ['D'], ['A']], { repeat: 6 })
    ]
  },

  // -------------------------------------------------------------------------
  // Rage Against The Machine
  // -------------------------------------------------------------------------
  'wake-up': {
    bpm: 85,
    note: 'Original uses Drop D tuning (D A D G B E). This chart is written in Drop D with power chords.',
    sections: [
      sec('Intro', [['D5'], ['C5'], ['G5'], ['F5']], { repeat: 4 }),
      sec('Verse 1', [['D5'], ['C5'], ['D5'], ['F5']], { repeat: 6 }),
      sec('Pre-Chorus', [['G5'], ['F5'], ['C5'], ['D5']], { repeat: 3 }),
      sec('Chorus 1', [['D5'], ['C5'], ['G5'], ['F5']], { repeat: 5 }),
      sec('Verse 2', [['D5'], ['C5'], ['D5'], ['F5']], { repeat: 6 }),
      sec('Outro', [['D5'], ['C5'], ['G5'], ['D5']], { repeat: 2 })
    ]
  },
  'fistful-of-steel': {
    bpm: 106,
    note: 'Standard tuning, no capo. Power chords keep the low end tight and funky.',
    sections: [
      sec('Intro', [['E5'], ['F#5'], ['G5'], ['E5']], { repeat: 4 }),
      sec('Verse 1', [['E5'], ['G5'], ['A5'], ['C5']], { repeat: 6 }),
      sec('Chorus 1', [['E5'], ['F#5'], ['G5'], ['A5']], { repeat: 4 }),
      sec('Verse 2', [['E5'], ['G5'], ['A5'], ['C5']], { repeat: 6 }),
      sec('Chorus 2', [['E5'], ['F#5'], ['G5'], ['A5']], { repeat: 4 }),
      sec('Bridge', [['C5'], ['A5'], ['G5'], ['E5']], { repeat: 4 }),
      sec('Outro', [['E5'], ['F#5'], ['G5'], ['A5']], { repeat: 3 })
    ]
  },
  'township-rebellion': {
    bpm: 167,
    note: 'Original uses Drop D tuning (D A D G B E). This chart is written in Drop D with power chords.',
    sections: [
      sec('Intro', [['D5'], ['Eb5'], ['D5'], ['F5']], { repeat: 6 }),
      sec('Verse 1', [['D5'], ['Eb5'], ['F5'], ['E5']], { repeat: 8 }),
      sec('Chorus 1', [['G5'], ['F5'], ['Eb5'], ['D5']], { repeat: 8 }),
      sec('Verse 2', [['D5'], ['Eb5'], ['F5'], ['E5']], { repeat: 8 }),
      sec('Chorus 2', [['G5'], ['F5'], ['Eb5'], ['D5']], { repeat: 8 }),
      sec('Bridge', [['Eb5'], ['F5'], ['G5'], ['E5']], { repeat: 6 }),
      sec('Solo', [['D5'], ['Eb5'], ['F5'], ['D5']], { repeat: 6 }),
      sec('Outro', [['D5'], ['Eb5'], ['D5'], ['F5']], { repeat: 4 })
    ]
  },
  'born-of-a-broken-man': {
    bpm: 148,
    note: 'Original uses Drop D tuning (D A D G B E). This chart is written in Drop D with power chords.',
    sections: [
      sec('Intro', [['D5'], ['F5'], ['G5'], ['D5']], { repeat: 5 }),
      sec('Verse 1', [['D5'], ['G5'], ['F5'], ['D5']], { repeat: 6 }),
      sec('Chorus 1', [['D5'], ['F5'], ['G5'], ['A5']], { repeat: 6 }),
      sec('Verse 2', [['D5'], ['G5'], ['F5'], ['D5']], { repeat: 6 }),
      sec('Chorus 2', [['D5'], ['F5'], ['G5'], ['A5']], { repeat: 6 }),
      sec('Bridge', [['F5'], ['G5'], ['A5'], ['C5']], { repeat: 6 }),
      sec('Solo', [['D5'], ['F5'], ['G5'], ['D5']], { repeat: 5 }),
      sec('Outro', [['D5'], ['F5'], ['G5'], ['D5']], { repeat: 3 })
    ]
  },

  // -------------------------------------------------------------------------
  // Metallica
  // -------------------------------------------------------------------------
  'the-memory-remains': {
    bpm: 143,
    note: 'Original uses Eb tuning (Eb Ab Db Gb Bb Eb). This chart is written in Eb with power chords.',
    sections: [
      sec('Intro', [['Eb5'], ['Eb5'], ['Gb5'], ['Eb5']], { repeat: 5 }),
      sec('Verse 1', [['Eb5'], ['Db5'], ['Eb5'], ['Gb5']], { repeat: 6 }),
      sec('Chorus 1', [['Eb5'], ['Gb5'], ['Db5'], ['Bb5']], { repeat: 6 }),
      sec('Verse 2', [['Eb5'], ['Db5'], ['Eb5'], ['Gb5']], { repeat: 6 }),
      sec('Chorus 2', [['Eb5'], ['Gb5'], ['Db5'], ['Bb5']], { repeat: 6 }),
      sec('Solo', [['Eb5'], ['Gb5'], ['Db5'], ['Eb5']], { repeat: 6 }),
      sec('Bridge', [['Ab5'], ['Eb5'], ['Gb5'], ['Db5']], { repeat: 6 }),
      sec('Outro', [['Eb5'], ['Eb5'], ['Gb5'], ['Eb5']])
    ]
  },
  'until-it-sleeps': {
    bpm: 113,
    note: 'Original uses Eb tuning (Eb Ab Db Gb Bb Eb). This chart is written in Eb with power chords.',
    sections: [
      sec('Intro', [['A5'], ['G5'], ['F5'], ['A5']], { repeat: 5 }),
      sec('Verse 1', [['A5'], ['G5'], ['F5'], ['A5']], { repeat: 6 }),
      sec('Chorus 1', [['F5'], ['G5'], ['A5'], ['A5']], { repeat: 6 }),
      sec('Verse 2', [['A5'], ['G5'], ['F5'], ['A5']], { repeat: 6 }),
      sec('Chorus 2', [['F5'], ['G5'], ['A5'], ['A5']], { repeat: 6 }),
      sec('Outro', [['A5'], ['G5'], ['F5'], ['A5']], { repeat: 3 })
    ]
  },

  // -------------------------------------------------------------------------
  // Pantera
  // -------------------------------------------------------------------------
  'im-broken': {
    bpm: 147,
    note: 'Original uses low D standard tuning (D G C F A D). This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro Riff', [['D5'], ['C5'], ['G5'], ['D5']], { repeat: 6 }),
      sec('Verse 1', [['D5'], ['F5'], ['G5'], ['D5']], { repeat: 6 }),
      sec('Pre-Chorus', [['C5'], ['D5'], ['F5'], ['G5']], { repeat: 4 }),
      sec('Chorus 1', [['D5'], ['F5'], ['G5'], ['A5']], { repeat: 6 }),
      sec('Verse 2', [['D5'], ['F5'], ['G5'], ['D5']], { repeat: 6 }),
      sec('Chorus 2', [['D5'], ['F5'], ['G5'], ['A5']], { repeat: 6 }),
      sec('Solo', [['D5'], ['F5'], ['G5'], ['D5']], { repeat: 4 }),
      sec('Outro', [['D5'], ['D5'], ['F5'], ['D5']], { repeat: 2 })
    ]
  },
  'floods': {
    bpm: 76,
    note: 'Original uses Drop Db tuning (Db Ab Db Gb Bb Eb). This chart is written in Drop Db with power chords.',
    sections: [
      sec('Intro', [['Bb5'], ['Db5'], ['F#5'], ['Bb5']], { repeat: 4 }),
      sec('Verse 1', [['Db5'], ['Eb5'], ['F#5'], ['Db5']], { repeat: 5 }),
      sec('Chorus 1', [['Bb5'], ['F#5'], ['Db5'], ['Eb5']], { repeat: 5 }),
      sec('Verse 2', [['Db5'], ['Eb5'], ['F#5'], ['Db5']], { repeat: 5 }),
      sec('Chorus 2', [['Bb5'], ['F#5'], ['Db5'], ['Eb5']], { repeat: 5 }),
      sec('Solo', [['Bb5'], ['Db5'], ['F#5'], ['Bb5']], { repeat: 4 }),
      sec('Bridge', [['F#5'], ['Ab5'], ['Bb5'], ['F#5']], { repeat: 4 }),
      sec('Outro', [['Bb5'], ['Db5'], ['F#5'], ['Bb5']])
    ]
  },

  // -------------------------------------------------------------------------
  // AC/DC
  // -------------------------------------------------------------------------
  'for-those-about-to-rock': {
    bpm: 130,
    note: 'Standard tuning, no capo. Big, stomping open chords.',
    sections: [
      sec('Intro', [['E'], ['E'], ['A'], ['E']], { repeat: 6 }),
      sec('Verse 1', [['E'], ['B'], ['A'], ['E']], { repeat: 6 }),
      sec('Chorus 1', [['A'], ['E'], ['B'], ['E']], { repeat: 6 }),
      sec('Verse 2', [['E'], ['B'], ['A'], ['E']], { repeat: 6 }),
      sec('Chorus 2', [['A'], ['E'], ['B'], ['E']], { repeat: 6 }),
      sec('Solo', [['E'], ['A'], ['B'], ['E']], { repeat: 6 }),
      sec('Chorus 3', [['A'], ['E'], ['B'], ['E']], { repeat: 6 }),
      sec('Outro', [['E'], ['E'], ['A'], ['E']], { repeat: 6 })
    ]
  },
  'whole-lotta-rosie': {
    bpm: 159,
    note: 'Standard tuning, no capo. Fast open chords with a bouncy rockabilly groove.',
    sections: [
      sec('Intro', [['A'], ['A'], ['G'], ['D']], { repeat: 6 }),
      sec('Verse 1', [['A'], ['G'], ['D'], ['A']], { repeat: 8 }),
      sec('Chorus 1', [['A'], ['D'], ['G'], ['E']], { repeat: 6 }),
      sec('Verse 2', [['A'], ['G'], ['D'], ['A']], { repeat: 8 }),
      sec('Chorus 2', [['A'], ['D'], ['G'], ['E']], { repeat: 6 }),
      sec('Solo', [['A'], ['G'], ['D'], ['A']], { repeat: 8 }),
      sec('Verse 3', [['A'], ['G'], ['D'], ['A']], { repeat: 8 }),
      sec('Outro', [['A'], ['G'], ['D'], ['A']], { repeat: 4 })
    ]
  },

  // -------------------------------------------------------------------------
  // Nirvana
  // -------------------------------------------------------------------------
  'blew': {
    bpm: 120,
    note: 'Original uses a low drop tuning. This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro Riff', [['E5'], ['G5'], ['A5'], ['G5']], { repeat: 4 }),
      sec('Verse 1', [['E5'], ['G5'], ['A5'], ['E5']], { repeat: 5 }),
      sec('Chorus 1', [['E5'], ['G5'], ['A5'], ['B5']], { repeat: 5 }),
      sec('Verse 2', [['E5'], ['G5'], ['A5'], ['E5']], { repeat: 5 }),
      sec('Solo', [['E5'], ['G5'], ['A5'], ['C5']], { repeat: 3 }),
      sec('Outro', [['E5'], ['G5'], ['A5'], ['E5']], { repeat: 1 })
    ]
  },
  'school': {
    bpm: 165,
    note: 'Standard tuning, no capo. Power chords with tight stops and starts.',
    sections: [
      sec('Intro Riff', [['C5'], ['A5'], ['Bb5'], ['A5']], { repeat: 6 }),
      sec('Verse 1', [['C5'], ['A5'], ['Bb5'], ['E5']], { repeat: 6 }),
      sec('Chorus 1', [['E5'], ['D5'], ['C5'], ['A5']], { repeat: 6 }),
      sec('Verse 2', [['C5'], ['A5'], ['Bb5'], ['E5']], { repeat: 6 }),
      sec('Solo', [['C5'], ['A5'], ['Bb5'], ['E5']], { repeat: 4 })
    ]
  },

  // -------------------------------------------------------------------------
  // Pearl Jam
  // -------------------------------------------------------------------------
  'given-to-fly': {
    bpm: 101,
    note: 'Standard tuning, no capo. Bright, steady open chords with one barre chord.',
    sections: [
      sec('Intro', [['G'], ['D'], ['C'], ['G']], { repeat: 4 }),
      sec('Verse 1', [['G'], ['D'], ['C'], ['G']], { repeat: 5 }),
      sec('Chorus 1', [['C'], ['G'], ['D'], ['G']], { repeat: 5 }),
      sec('Verse 2', [['G'], ['D'], ['C'], ['G']], { repeat: 5 }),
      sec('Chorus 2', [['C'], ['G'], ['D'], ['G']], { repeat: 5 }),
      sec('Outro', [['G'], ['D'], ['C'], ['G']])
    ]
  },
  'do-the-evolution': {
    bpm: 140,
    note: 'Standard tuning, no capo. Power chords match the heavy studio guitar.',
    sections: [
      sec('Intro', [['G5'], ['G5'], ['C5'], ['C5']], { repeat: 4 }),
      sec('Verse 1', [['G5'], ['Bb5'], ['C5'], ['G5']], { repeat: 6 }),
      sec('Chorus 1', [['G5'], ['C5'], ['D5'], ['Eb5']], { repeat: 6 }),
      sec('Verse 2', [['G5'], ['Bb5'], ['C5'], ['G5']], { repeat: 6 }),
      sec('Chorus 2', [['G5'], ['C5'], ['D5'], ['Eb5']], { repeat: 6 }),
      sec('Bridge', [['Bb5'], ['C5'], ['D5'], ['G5']], { repeat: 4 }),
      sec('Outro', [['G5'], ['G5'], ['C5'], ['G5']], { repeat: 2 })
    ]
  },

  // -------------------------------------------------------------------------
  // Soundgarden
  // -------------------------------------------------------------------------
  'burden-in-my-hand': {
    bpm: 92,
    note: 'Original uses open C tuning. This chart uses standard tuning with capo 3 and open chord shapes, so no special tuning is needed.',
    sections: [
      sec('Intro', [['A'], ['C'], ['G'], ['D']], { repeat: 4 }),
      sec('Verse 1', [['A'], ['C'], ['G'], ['D']], { repeat: 5 }),
      sec('Pre-Chorus', [['C'], ['D'], ['E'], ['G']], { repeat: 3 }),
      sec('Chorus 1', [['A'], ['G'], ['F'], ['C']], { repeat: 4 }),
      sec('Verse 2', [['A'], ['C'], ['G'], ['D']], { repeat: 5 }),
      sec('Chorus 2', [['A'], ['G'], ['F'], ['C']], { repeat: 4 }),
      sec('Outro', [['C'], ['D'], ['E'], ['G']], { repeat: 2 })
    ]
  },
  'the-day-i-tried-to-live': {
    bpm: 134,
    note: 'Standard tuning, no capo. Bright open chords with a heavy bridge.',
    sections: [
      sec('Intro', [['E'], ['C'], ['A'], ['B7']], { repeat: 6 }),
      sec('Verse 1', [['E'], ['C'], ['A'], ['B7']], { repeat: 8 }),
      sec('Chorus 1', [['E'], ['D'], ['C'], ['B7']], { repeat: 6 }),
      sec('Verse 2', [['E'], ['C'], ['A'], ['B7']], { repeat: 8 }),
      sec('Chorus 2', [['E'], ['D'], ['C'], ['B7']], { repeat: 6 }),
      sec('Solo', [['E'], ['C'], ['A'], ['B7']], { repeat: 4 }),
      sec('Bridge', [['C'], ['A'], ['B7'], ['E']], { repeat: 4 }),
      sec('Outro', [['E'], ['C'], ['A'], ['B7']], { repeat: 3 })
    ]
  },

  // -------------------------------------------------------------------------
  // Alice In Chains
  // -------------------------------------------------------------------------
  'we-die-young': {
    bpm: 126,
    note: 'Original uses low C# tuning. This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro Riff', [['C#5'], ['E5'], ['F#5'], ['C#5']], { repeat: 4 }),
      sec('Verse 1', [['C#5'], ['E5'], ['F#5'], ['A5']], { repeat: 4 }),
      sec('Chorus 1', [['C#5'], ['E5'], ['B5'], ['F#5']], { repeat: 4 }),
      sec('Verse 2', [['C#5'], ['E5'], ['F#5'], ['A5']], { repeat: 4 }),
      sec('Solo', [['C#5'], ['E5'], ['F#5'], ['G#5']], { repeat: 3 }),
      sec('Outro', [['C#5'], ['E5'], ['F#5']], { repeat: 1 })
    ]
  },
  'sea-of-sorrow': {
    bpm: 122,
    note: 'Standard tuning with capo 4. Play the chord shapes below the capo; they sound in F# major.',
    sections: [
      sec('Intro', [['D'], ['Bm'], ['G'], ['A']], { repeat: 5 }),
      sec('Verse 1', [['D'], ['Bm'], ['G'], ['A']], { repeat: 6 }),
      sec('Chorus 1', [['G'], ['A'], ['Bm'], ['D']], { repeat: 6 }),
      sec('Verse 2', [['D'], ['Bm'], ['G'], ['A']], { repeat: 6 }),
      sec('Chorus 2', [['G'], ['A'], ['Bm'], ['D']], { repeat: 6 }),
      sec('Bridge', [['Em'], ['G'], ['A'], ['Bm']], { repeat: 6 }),
      sec('Outro', [['D'], ['Bm'], ['G'], ['A']], { repeat: 6 })
    ]
  },

  // -------------------------------------------------------------------------
  // Stone Temple Pilots
  // -------------------------------------------------------------------------
  'sex-type-thing': {
    bpm: 136,
    note: 'Standard tuning, no capo. Raw, fast chords with a simple rock strum.',
    sections: [
      sec('Intro Riff', [['E'], ['A'], ['E'], ['A']], { repeat: 6 }),
      sec('Verse 1', [['E'], ['A'], ['F#m'], ['B']], { repeat: 6 }),
      sec('Chorus 1', [['E'], ['A'], ['B'], ['E']], { repeat: 6 }),
      sec('Verse 2', [['E'], ['A'], ['F#m'], ['B']], { repeat: 6 }),
      sec('Chorus 2', [['E'], ['A'], ['B'], ['E']], { repeat: 6 }),
      sec('Outro', [['E'], ['A'], ['E'], ['A']])
    ]
  },
  'vasoline': {
    bpm: 167,
    note: 'The original guitar is tuned slightly down (about a quarter step). This chart uses standard tuning, so it sounds a little higher than the record.',
    sections: [
      sec('Intro', [['G'], ['F'], ['C'], ['Eb']], { repeat: 6 }),
      sec('Verse 1', [['G'], ['F'], ['C'], ['F']], { repeat: 6 }),
      sec('Chorus 1', [['G'], ['Eb'], ['C'], ['F']], { repeat: 6 }),
      sec('Verse 2', [['G'], ['F'], ['C'], ['F']], { repeat: 6 }),
      sec('Chorus 2', [['G'], ['Eb'], ['C'], ['F']], { repeat: 6 }),
      sec('Outro', [['G'], ['F'], ['C'], ['Eb']], { repeat: 2 })
    ]
  },

  // -------------------------------------------------------------------------
  // Bush
  // -------------------------------------------------------------------------
  'machinehead': {
    bpm: 113,
    note: 'Standard tuning, no capo. Power chords match the driving studio guitar.',
    sections: [
      sec('Intro', [['C#5'], ['D#5'], ['E5'], ['C#5']], { repeat: 5 }),
      sec('Verse 1', [['C#5'], ['D#5'], ['E5'], ['F#5']], { repeat: 5 }),
      sec('Chorus 1', [['E5'], ['B5'], ['C5'], ['A5']], { repeat: 5 }),
      sec('Verse 2', [['C#5'], ['D#5'], ['E5'], ['F#5']], { repeat: 5 }),
      sec('Chorus 2', [['E5'], ['B5'], ['C5'], ['A5']], { repeat: 5 }),
      sec('Bridge', [['C#5'], ['D#5'], ['E5'], ['F#5']], { repeat: 3 })
    ]
  },
  'glycerine': {
    bpm: 114,
    note: 'Standard tuning, no capo. Slow barre chords; the easy version uses open shapes.',
    sections: [
      sec('Intro', [['F'], ['C'], ['Dm'], ['Bb']], { repeat: 4 }),
      sec('Verse 1', [['F'], ['C'], ['Dm'], ['Bb']], { repeat: 6 }),
      sec('Chorus 1', [['Bb'], ['F'], ['C'], ['Dm']], { repeat: 6 }),
      sec('Verse 2', [['F'], ['C'], ['Dm'], ['Bb']], { repeat: 6 }),
      sec('Chorus 2', [['Bb'], ['F'], ['C'], ['Dm']], { repeat: 6 }),
      sec('Outro', [['F'], ['C'], ['Dm'], ['Bb']], { repeat: 4 })
    ]
  },

  // -------------------------------------------------------------------------
  // Silverchair
  // -------------------------------------------------------------------------
  'tomorrow': {
    bpm: 151,
    note: 'Standard tuning, no capo. Bright open chords with a grunge chorus.',
    sections: [
      sec('Intro', [['A'], ['G'], ['D'], ['A']], { repeat: 6 }),
      sec('Verse 1', [['A'], ['G'], ['D'], ['A']], { repeat: 8 }),
      sec('Chorus 1', [['B7'], ['C'], ['A'], ['D']], { repeat: 6 }),
      sec('Verse 2', [['A'], ['G'], ['D'], ['A']], { repeat: 8 }),
      sec('Chorus 2', [['B7'], ['C'], ['A'], ['D']], { repeat: 6 }),
      sec('Solo', [['A'], ['G'], ['D'], ['C']], { repeat: 5 }),
      sec('Outro', [['A'], ['G'], ['D'], ['A']], { repeat: 3 })
    ]
  },
  'anas-song': {
    bpm: 81,
    note: 'Standard tuning, no capo. Slow barre chords; the easy version uses open shapes.',
    sections: [
      sec('Intro', [['Eb'], ['Cm'], ['Gm'], ['Eb']], { repeat: 4 }),
      sec('Verse 1', [['Eb'], ['Cm'], ['Gm'], ['Eb']], { repeat: 5 }),
      sec('Chorus 1', [['E'], ['F#m'], ['A'], ['E']], { repeat: 4 }),
      sec('Verse 2', [['Eb'], ['Cm'], ['Gm'], ['Eb']], { repeat: 5 }),
      sec('Bridge', [['Cm'], ['Gm'], ['Eb'], ['Bb']], { repeat: 2 })
    ]
  },

  // -------------------------------------------------------------------------
  // The Smashing Pumpkins
  // -------------------------------------------------------------------------
  '1979-smashing-pumpkins': {
    bpm: 127,
    note: 'Original uses Eb tuning. This standard-tuning chart uses capo 1 with easy D, G, Em and A shapes, so it sounds in the original key (Eb major).',
    sections: [
      sec('Intro', [['D'], ['G'], ['Em'], ['A']], { repeat: 5 }),
      sec('Verse 1', [['D'], ['G'], ['Em'], ['A']], { repeat: 6 }),
      sec('Chorus 1', [['G'], ['D'], ['A'], ['D']], { repeat: 6 }),
      sec('Verse 2', [['D'], ['G'], ['Em'], ['A']], { repeat: 6 }),
      sec('Chorus 2', [['G'], ['D'], ['A'], ['D']], { repeat: 6 }),
      sec('Bridge', [['Em'], ['G'], ['A'], ['D']], { repeat: 5 }),
      sec('Outro', [['D'], ['G'], ['Em'], ['A']])
    ]
  },
  'tonight-tonight': {
    bpm: 140,
    note: 'Original uses Eb tuning and sounds in Gb major. This standard-tuning chart uses G, Em, C and D shapes with no capo, so it sounds a half step higher than the record.',
    sections: [
      sec('Intro', [['G'], ['Em'], ['C'], ['D']], { repeat: 6 }),
      sec('Verse 1', [['G'], ['Em'], ['C'], ['D']], { repeat: 7 }),
      sec('Chorus 1', [['C'], ['D'], ['G'], ['Em']], { repeat: 6 }),
      sec('Verse 2', [['G'], ['Em'], ['C'], ['D']], { repeat: 7 }),
      sec('Chorus 2', [['C'], ['D'], ['G'], ['Em']], { repeat: 6 }),
      sec('Bridge', [['Em'], ['C'], ['G'], ['D']], { repeat: 5 }),
      sec('Outro', [['G'], ['Em'], ['C'], ['D']])
    ]
  },

  // -------------------------------------------------------------------------
  // Weezer
  // -------------------------------------------------------------------------
  'say-it-aint-so': {
    bpm: 76,
    note: 'Standard tuning with capo 3. Play the chord shapes below the capo; they sound in C minor / Eb major.',
    sections: [
      sec('Intro', [['Am'], ['E'], ['F'], ['C']], { repeat: 4 }),
      sec('Verse 1', [['Am'], ['E'], ['F'], ['C']], { repeat: 5 }),
      sec('Chorus 1', [['F'], ['C'], ['G'], ['Am']], { repeat: 4 }),
      sec('Verse 2', [['Am'], ['E'], ['F'], ['C']], { repeat: 5 }),
      sec('Outro', [['Am'], ['E'], ['F'], ['C']], { repeat: 2 })
    ]
  },
  'undone-sweater-song': {
    bpm: 80,
    note: 'Original uses Eb tuning and sounds in F# major. This standard-tuning chart uses G, C, D and Em shapes with no capo, so it sounds a half step higher than the record.',
    sections: [
      sec('Intro', [['G'], ['C'], ['D'], ['C']], { repeat: 5 }),
      sec('Verse 1', [['G'], ['C'], ['D'], ['C']], { repeat: 6 }),
      sec('Chorus 1', [['Em'], ['G'], ['C'], ['D']], { repeat: 5 }),
      sec('Verse 2', [['G'], ['C'], ['D'], ['C']], { repeat: 6 }),
      sec('Outro', [['G'], ['C'], ['D'], ['C']], { repeat: 3 }),
      sec('End', [['G'], ['G']])
    ]
  },

  // -------------------------------------------------------------------------
  // Red Hot Chili Peppers
  // -------------------------------------------------------------------------
  'scar-tissue': {
    bpm: 89,
    note: 'Standard tuning, no capo. Gentle barre chords; the easy version uses open shapes.',
    sections: [
      sec('Intro', [['F'], ['Dm'], ['C'], ['Em']], { repeat: 5 }),
      sec('Verse 1', [['F'], ['Dm'], ['C'], ['Em']], { repeat: 5 }),
      sec('Chorus 1', [['Dm'], ['F'], ['C'], ['G']], { repeat: 4 }),
      sec('Verse 2', [['F'], ['Dm'], ['C'], ['Em']], { repeat: 5 }),
      sec('Outro', [['F'], ['Dm'], ['C'], ['Em']])
    ]
  },
  'otherside': {
    bpm: 125,
    note: 'Standard tuning, no capo. Flowing open chords with one barre shape.',
    sections: [
      sec('Intro', [['Am'], ['F'], ['C'], ['G']], { repeat: 5 }),
      sec('Verse 1', [['Am'], ['F'], ['C'], ['G']], { repeat: 6 }),
      sec('Chorus 1', [['Em'], ['Am'], ['F'], ['G']], { repeat: 5 }),
      sec('Verse 2', [['Am'], ['F'], ['C'], ['G']], { repeat: 6 }),
      sec('Bridge', [['F'], ['C'], ['G'], ['Am']], { repeat: 5 }),
      sec('Outro', [['Am'], ['F'], ['C'], ['G']], { repeat: 6 })
    ]
  },

  // -------------------------------------------------------------------------
  // Linkin Park
  // -------------------------------------------------------------------------
  'numb': {
    bpm: 111,
    note: 'Standard tuning, no capo. Open chords with one barre chord; the easy version uses open shapes.',
    sections: [
      sec('Intro', [['F#m'], ['D'], ['A'], ['E']], { repeat: 4 }),
      sec('Verse 1', [['F#m'], ['D'], ['A'], ['E']], { repeat: 4 }),
      sec('Chorus 1', [['D'], ['A'], ['E'], ['F#m']], { repeat: 4 }),
      sec('Verse 2', [['F#m'], ['D'], ['A'], ['E']], { repeat: 4 }),
      sec('Chorus 2', [['D'], ['A'], ['E'], ['F#m']], { repeat: 4 }),
      sec('Outro', [['F#m'], ['D'], ['A'], ['E']], { repeat: 2 })
    ]
  },
  'crawling': {
    bpm: 103,
    note: 'Original uses Drop Db tuning. This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro', [['E5'], ['C5'], ['G5'], ['D5']], { repeat: 4 }),
      sec('Verse 1', [['E5'], ['C5'], ['G5'], ['D5']], { repeat: 5 }),
      sec('Chorus 1', [['C5'], ['D5'], ['E5'], ['G5']], { repeat: 5 }),
      sec('Verse 2', [['E5'], ['C5'], ['G5'], ['D5']], { repeat: 5 }),
      sec('Outro', [['E5'], ['C5'], ['G5'], ['D5']], { repeat: 3 })
    ]
  },
  'faint': {
    bpm: 136,
    note: 'Original uses Drop Db tuning. This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro', [['D5'], ['Bb5'], ['C5'], ['A5']], { repeat: 5 }),
      sec('Verse 1', [['D5'], ['Bb5'], ['C5'], ['A5']], { repeat: 5 }),
      sec('Chorus 1', [['Bb5'], ['C5'], ['D5'], ['A5']], { repeat: 5 }),
      sec('Verse 2', [['D5'], ['Bb5'], ['C5'], ['A5']], { repeat: 5 }),
      sec('Outro', [['D5'], ['Bb5'], ['C5'], ['D5']], { repeat: 3 })
    ]
  },

  // -------------------------------------------------------------------------
  // Papa Roach
  // -------------------------------------------------------------------------
  'scars': {
    bpm: 90,
    note: 'Original uses Eb tuning. This standard-tuning chart uses C, G, Dm and F shapes with no capo, so it sounds a half step higher than the record.',
    sections: [
      sec('Intro', [['C'], ['G'], ['Dm'], ['F']], { repeat: 4 }),
      sec('Verse 1', [['C'], ['G'], ['Dm'], ['F']], { repeat: 5 }),
      sec('Chorus 1', [['F'], ['C'], ['G'], ['Am']], { repeat: 5 }),
      sec('Verse 2', [['C'], ['G'], ['Dm'], ['F']], { repeat: 5 }),
      sec('Outro', [['C'], ['G'], ['Dm'], ['F']])
    ]
  },
  'she-loves-me-not': {
    bpm: 119,
    note: 'Standard tuning, no capo. Fast open chords with one barre shape.',
    sections: [
      sec('Intro', [['Am'], ['F'], ['Dm'], ['Em']], { repeat: 4 }),
      sec('Verse 1', [['Am'], ['F'], ['Dm'], ['Em']], { repeat: 5 }),
      sec('Chorus 1', [['C'], ['G'], ['Am'], ['F']], { repeat: 5 }),
      sec('Verse 2', [['Am'], ['F'], ['Dm'], ['Em']], { repeat: 5 }),
      sec('Chorus 2', [['C'], ['G'], ['Am'], ['F']], { repeat: 5 }),
      sec('Outro', [['Am'], ['F'], ['Dm'], ['Em']], { repeat: 2 })
    ]
  },

  // -------------------------------------------------------------------------
  // Puddle of Mudd
  // -------------------------------------------------------------------------
  'blurry': {
    bpm: 79,
    note: 'Original uses Eb tuning and sits in Eb minor. This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro', [['B5'], ['Db5'], ['Eb5'], ['Db5']], { repeat: 4 }),
      sec('Verse 1', [['B5'], ['Db5'], ['Eb5'], ['Db5']], { repeat: 5 }),
      sec('Chorus 1', [['Gb5'], ['Db5'], ['Eb5'], ['B5']], { repeat: 5 }),
      sec('Verse 2', [['B5'], ['Db5'], ['Eb5'], ['Db5']], { repeat: 5 }),
      sec('Outro', [['B5'], ['Db5'], ['Eb5'], ['Db5']], { repeat: 3 })
    ]
  },
  'she-hates-me': {
    bpm: 124,
    note: 'Original uses Eb tuning. This standard-tuning chart uses F, Bb, C and Dm shapes with no capo, so it sounds a half step higher than the record.',
    sections: [
      sec('Intro', [['F'], ['Bb'], ['C'], ['F']], { repeat: 4 }),
      sec('Verse 1', [['F'], ['Bb'], ['C'], ['G']], { repeat: 6 }),
      sec('Chorus 1', [['F'], ['Bb'], ['C'], ['Dm']], { repeat: 5 }),
      sec('Verse 2', [['F'], ['Bb'], ['C'], ['G']], { repeat: 6 }),
      sec('Chorus 2', [['F'], ['Bb'], ['C'], ['Dm']], { repeat: 5 }),
      sec('Outro', [['F'], ['Bb'], ['C'], ['F']])
    ]
  },

  // -------------------------------------------------------------------------
  // Three Days Grace
  // -------------------------------------------------------------------------
  'animal-i-have-become': {
    bpm: 122,
    note: 'Standard tuning, no capo. Dark barre chords with Ab5 power chords for the heavy chorus.',
    sections: [
      sec('Intro', [['Cm'], ['Eb'], ['Ab5'], ['Bb']], { repeat: 4 }),
      sec('Verse 1', [['Eb'], ['Fm'], ['Cm'], ['Bb']], { repeat: 5 }),
      sec('Chorus 1', [['Cm'], ['Bb'], ['Eb'], ['Ab5']], { repeat: 5 }),
      sec('Verse 2', [['Eb'], ['Fm'], ['Cm'], ['Bb']], { repeat: 5 }),
      sec('Chorus 2', [['Cm'], ['Bb'], ['Eb'], ['Ab5']], { repeat: 5 }),
      sec('Bridge', [['Fm'], ['Gm'], ['Ab5'], ['Bb']], { repeat: 5 }),
      sec('Outro', [['Cm'], ['Eb'], ['Ab5'], ['Bb']])
    ]
  },
  'never-too-late': {
    bpm: 150,
    note: 'Original uses Drop D tuning. This chart is a standard-tuning version with no capo.',
    sections: [
      sec('Intro', [['Dm'], ['Bb'], ['Am'], ['C']], { repeat: 5 }),
      sec('Verse 1', [['Dm'], ['Bb'], ['Am'], ['C']], { repeat: 7 }),
      sec('Chorus 1', [['Bb'], ['C'], ['Dm'], ['F']], { repeat: 6 }),
      sec('Verse 2', [['Dm'], ['Bb'], ['Am'], ['C']], { repeat: 7 }),
      sec('Chorus 2', [['Bb'], ['C'], ['Dm'], ['F']], { repeat: 6 }),
      sec('Outro', [['Dm'], ['Bb'], ['Am'], ['C']], { repeat: 2 })
    ]
  },

  // -------------------------------------------------------------------------
  // Breaking Benjamin
  // -------------------------------------------------------------------------
  'breath': {
    bpm: 91,
    note: 'Original uses Drop Bb tuning (Bb F Bb Eb G C). This chart is written in Drop Bb with power chords.',
    sections: [
      sec('Intro', [['F5'], ['Db5'], ['Ab5'], ['Eb5']], { repeat: 4 }),
      sec('Verse 1', [['F5'], ['Db5'], ['Ab5'], ['Eb5']], { repeat: 4 }),
      sec('Chorus 1', [['Db5'], ['Ab5'], ['Eb5'], ['F5']], { repeat: 4 }),
      sec('Verse 2', [['F5'], ['Db5'], ['Ab5'], ['Eb5']], { repeat: 4 }),
      sec('Chorus 2', [['Db5'], ['Ab5'], ['Eb5'], ['F5']], { repeat: 4 }),
      sec('Outro', [['F5'], ['Db5'], ['Ab5'], ['Eb5']])
    ]
  },

  // -------------------------------------------------------------------------
  // Seether
  // -------------------------------------------------------------------------
  'broken-seether': {
    bpm: 124,
    note: 'Original uses Eb tuning. This standard-tuning chart uses Em, C, D and G shapes with no capo, so it sounds a half step higher than the record.',
    sections: [
      sec('Intro', [['Em'], ['C'], ['D'], ['G']], { repeat: 5 }),
      sec('Verse 1', [['Em'], ['C'], ['D'], ['G']], { repeat: 7 }),
      sec('Chorus 1', [['C'], ['D'], ['Em'], ['G']], { repeat: 6 }),
      sec('Verse 2', [['Em'], ['C'], ['D'], ['G']], { repeat: 7 }),
      sec('Chorus 2', [['C'], ['D'], ['Em'], ['G']], { repeat: 6 }),
      sec('Outro', [['Em'], ['C'], ['D'], ['G']], { repeat: 2 })
    ]
  },

  // -------------------------------------------------------------------------
  // Shinedown
  // -------------------------------------------------------------------------
  'sound-of-madness': {
    bpm: 94,
    note: 'Original uses Drop D tuning (D A D G B E). This chart is written in Drop D with power chords.',
    sections: [
      sec('Intro', [['D5'], ['F5'], ['Bb5'], ['C5']], { repeat: 4 }),
      sec('Verse 1', [['D5'], ['F5'], ['Bb5'], ['C5']], { repeat: 5 }),
      sec('Chorus 1', [['Bb5'], ['C5'], ['D5'], ['F5']], { repeat: 5 }),
      sec('Verse 2', [['D5'], ['F5'], ['Bb5'], ['C5']], { repeat: 5 }),
      sec('Outro', [['D5'], ['F5'], ['Bb5'], ['C5']], { repeat: 4 })
    ]
  },

  // -------------------------------------------------------------------------
  // Skillet
  // -------------------------------------------------------------------------
  'monster': {
    bpm: 135,
    note: 'Original uses Drop C tuning (C G C F A D). This chart is written in Drop C with power chords.',
    sections: [
      sec('Intro', [['C5'], ['Eb5'], ['Ab5'], ['F5']], { repeat: 4 }),
      sec('Verse 1', [['C5'], ['Eb5'], ['F5'], ['G5']], { repeat: 5 }),
      sec('Chorus 1', [['Ab5'], ['Bb5'], ['C5'], ['Eb5']], { repeat: 5 }),
      sec('Verse 2', [['C5'], ['Eb5'], ['F5'], ['G5']], { repeat: 5 }),
      sec('Outro', [['C5'], ['Eb5'], ['Ab5'], ['C5']], { repeat: 6 })
    ]
  },

  // -------------------------------------------------------------------------
  // Halestorm
  // -------------------------------------------------------------------------
  'i-miss-the-misery': {
    bpm: 164,
    note: 'Standard tuning, no capo. Fast open chords with one barre shape.',
    sections: [
      sec('Intro', [['Am'], ['C'], ['G'], ['D']], { repeat: 5 }),
      sec('Verse 1', [['Am'], ['C'], ['G'], ['D']], { repeat: 6 }),
      sec('Chorus 1', [['Am'], ['C'], ['G'], ['D']], { repeat: 6 }),
      sec('Verse 2', [['Am'], ['C'], ['G'], ['D']], { repeat: 6 }),
      sec('Chorus 2', [['Am'], ['C'], ['G'], ['D']], { repeat: 6 }),
      sec('Outro', [['F'], ['E'], ['G'], ['Am']], { repeat: 2 })
    ]
  },

  // -------------------------------------------------------------------------
  // Evanescence
  // -------------------------------------------------------------------------
  'bring-me-to-life': {
    bpm: 95,
    note: 'Original uses Drop D on some guitar parts. This chart is a standard-tuning version with no capo.',
    sections: [
      sec('Intro', [['Em'], ['Am'], ['G'], ['D']], { repeat: 4 }),
      sec('Verse 1', [['Em'], ['Am'], ['G'], ['D']], { repeat: 5 }),
      sec('Chorus 1', [['C'], ['D'], ['Em'], ['Bm']], { repeat: 5 }),
      sec('Verse 2', [['Em'], ['Am'], ['G'], ['D']], { repeat: 5 }),
      sec('Chorus 2', [['C'], ['D'], ['Em'], ['Bm']], { repeat: 5 })
    ]
  },

  // -------------------------------------------------------------------------
  // The Pretty Reckless
  // -------------------------------------------------------------------------
  'make-me-wanna-die': {
    bpm: 96,
    note: 'Standard tuning, no capo. Dark open chords with one barre shape.',
    sections: [
      sec('Intro', [['Em'], ['G'], ['A'], ['B7']], { repeat: 4 }),
      sec('Verse 1', [['Em'], ['G'], ['A'], ['C']], { repeat: 5 }),
      sec('Chorus 1', [['Em'], ['G'], ['D'], ['A']], { repeat: 5 }),
      sec('Verse 2', [['Em'], ['G'], ['A'], ['C']], { repeat: 5 }),
      sec('Chorus 2', [['Em'], ['G'], ['D'], ['A']], { repeat: 5 })
    ]
  },

  // -------------------------------------------------------------------------
  // Rise Against
  // -------------------------------------------------------------------------
  'savior': {
    bpm: 112,
    note: 'Original uses Eb tuning and sits in F minor. This standard-tuning chart uses capo 1 with easy Em, G, C and D shapes, so it matches the original key.',
    sections: [
      sec('Intro', [['Em'], ['G'], ['C'], ['D']], { repeat: 5 }),
      sec('Verse 1', [['Em'], ['G'], ['C'], ['D']], { repeat: 6 }),
      sec('Chorus 1', [['C'], ['D'], ['Em'], ['G']], { repeat: 5 }),
      sec('Verse 2', [['Em'], ['G'], ['C'], ['D']], { repeat: 6 }),
      sec('Chorus 2', [['C'], ['D'], ['Em'], ['G']], { repeat: 5 }),
      sec('Outro', [['Em'], ['G'], ['C'], ['D']])
    ]
  },
  'prayer-of-the-refugee': {
    bpm: 188,
    note: 'Original uses Eb tuning and sits in Eb minor. This chart is a standard-tuning power-chord version in E minor with no capo.',
    sections: [
      sec('Intro', [['E5'], ['C5'], ['D5'], ['G5']], { repeat: 6 }),
      sec('Verse 1', [['E5'], ['C5'], ['D5'], ['B5']], { repeat: 8 }),
      sec('Chorus 1', [['C5'], ['D5'], ['E5'], ['G5']], { repeat: 8 }),
      sec('Verse 2', [['E5'], ['C5'], ['D5'], ['B5']], { repeat: 8 }),
      sec('Chorus 2', [['C5'], ['D5'], ['E5'], ['G5']], { repeat: 8 }),
      sec('Outro', [['E5'], ['C5'], ['D5'], ['E5']])
    ]
  },

  // -------------------------------------------------------------------------
  // Sum 41
  // -------------------------------------------------------------------------
  'fat-lip': {
    bpm: 98,
    note: 'Standard tuning, no capo. Fast pop-punk chords with a few barre shapes.',
    sections: [
      sec('Intro Riff', [['E'], ['D'], ['A'], ['E']], { repeat: 4 }),
      sec('Verse 1', [['E'], ['B'], ['A'], ['E']], { repeat: 4 }),
      sec('Chorus 1', [['E'], ['B'], ['C#m'], ['A']], { repeat: 4 }),
      sec('Verse 2', [['E'], ['B'], ['A'], ['E']], { repeat: 4 }),
      sec('Outro', [['E'], ['D'], ['A'], ['E']], { repeat: 2 })
    ]
  },
  'in-too-deep': {
    bpm: 116,
    note: 'Standard tuning, no capo. Bright open chords with one barre chord.',
    sections: [
      sec('Intro', [['E'], ['A'], ['E'], ['A']], { repeat: 4 }),
      sec('Verse 1', [['E'], ['A'], ['E'], ['A']], { repeat: 5 }),
      sec('Chorus 1', [['E'], ['B'], ['C#m'], ['A']], { repeat: 5 }),
      sec('Verse 2', [['E'], ['A'], ['E'], ['A']], { repeat: 5 }),
      sec('Chorus 2', [['E'], ['B'], ['C#m'], ['A']], { repeat: 5 }),
      sec('Outro', [['E'], ['A'], ['E'], ['A']])
    ]
  },

  // -------------------------------------------------------------------------
  // Simple Plan
  // -------------------------------------------------------------------------
  'perfect-simple-plan': {
    bpm: 78,
    note: 'Original uses Eb tuning and sits in Eb major. This standard-tuning chart uses capo 3 with easy C, G, Am and F shapes, so it sounds in the original key.',
    sections: [
      sec('Intro', [['C'], ['F'], ['C'], ['F']], { repeat: 3 }),
      sec('Verse 1', [['C'], ['F'], ['C'], ['F']], { repeat: 5 }),
      sec('Chorus 1', [['C'], ['G'], ['Am'], ['F']], { repeat: 4 }),
      sec('Verse 2', [['C'], ['F'], ['C'], ['F']], { repeat: 5 }),
      sec('Chorus 2', [['C'], ['G'], ['Am'], ['F']], { repeat: 4 }),
      sec('Outro', [['C'], ['G'], ['Am'], ['F']], { repeat: 2 })
    ]
  },

  // -------------------------------------------------------------------------
  // Jimmy Eat World
  // -------------------------------------------------------------------------
  'the-middle': {
    bpm: 162,
    note: 'Standard tuning, no capo. Fast, bright open chords.',
    sections: [
      sec('Intro', [['D'], ['A'], ['G'], ['D']], { repeat: 5 }),
      sec('Verse 1', [['D'], ['A'], ['G'], ['D']], { repeat: 6 }),
      sec('Chorus 1', [['D'], ['A'], ['G'], ['Em']], { repeat: 5 }),
      sec('Verse 2', [['D'], ['A'], ['G'], ['D']], { repeat: 6 }),
      sec('Chorus 2', [['D'], ['A'], ['G'], ['Em']], { repeat: 5 }),
      sec('Outro', [['D'], ['A'], ['G'], ['D']])
    ]
  },

  // -------------------------------------------------------------------------
  // The White Stripes
  // -------------------------------------------------------------------------
  'fell-in-love-with-a-girl': {
    bpm: 172,
    note: 'Standard tuning, no capo. Very fast garage-punk chords.',
    sections: [
      sec('Intro Riff', [['E'], ['A'], ['B'], ['E']], { repeat: 6 }),
      sec('Verse 1', [['E'], ['A'], ['B'], ['E']], { repeat: 6 }),
      sec('Chorus 1', [['A'], ['E'], ['B'], ['D']], { repeat: 5 }),
      sec('Outro', [['E'], ['A'], ['B'], ['E']], { repeat: 4 })
    ]
  },

  // -------------------------------------------------------------------------
  // The Strokes
  // -------------------------------------------------------------------------
  'last-nite': {
    bpm: 104,
    note: 'Standard tuning, no capo. Steady open chords with a light, bouncy strum.',
    sections: [
      sec('Intro', [['C'], ['F'], ['C'], ['G']], { repeat: 4 }),
      sec('Verse 1', [['C'], ['Dm'], ['G'], ['Em']], { repeat: 5 }),
      sec('Chorus 1', [['F'], ['G'], ['F'], ['G']], { repeat: 4 }),
      sec('Verse 2', [['C'], ['Dm'], ['G'], ['Em']], { repeat: 5 }),
      sec('Outro', [['C'], ['F'], ['C'], ['G']], { repeat: 3 })
    ]
  },

  // -------------------------------------------------------------------------
  // Queens of the Stone Age
  // -------------------------------------------------------------------------
  'no-one-knows': {
    bpm: 170,
    note: 'Original uses C standard tuning (C F Bb Eb G C). This chart is a standard-tuning power-chord version with no capo.',
    sections: [
      sec('Intro Riff', [['C5'], ['Eb5'], ['C5'], ['Eb5']], { repeat: 6 }),
      sec('Verse 1', [['C5'], ['Bb5'], ['G5'], ['C5']], { repeat: 8 }),
      sec('Chorus 1', [['C5'], ['Eb5'], ['G5'], ['Eb5']], { repeat: 8 }),
      sec('Verse 2', [['C5'], ['Bb5'], ['G5'], ['C5']], { repeat: 8 }),
      sec('Chorus 2', [['C5'], ['Eb5'], ['G5'], ['Eb5']], { repeat: 8 }),
      sec('Bridge', [['Eb5'], ['F5'], ['G5'], ['Bb5']], { repeat: 6 }),
      sec('Outro', [['C5'], ['Eb5'], ['G5'], ['C5']], { repeat: 5 }),
      sec('End', [['C5'], ['C5']])
    ]
  },

  // -------------------------------------------------------------------------
  // Muse
  // -------------------------------------------------------------------------
  'plug-in-baby': {
    bpm: 136,
    note: 'Standard tuning, no capo. Fast barre chords; the easy version uses open shapes.',
    sections: [
      sec('Intro Riff', [['G'], ['D'], ['F#'], ['Bm']], { repeat: 4 }),
      sec('Verse 1', [['G'], ['D'], ['F#'], ['Bm']], { repeat: 6 }),
      sec('Chorus 1', [['G'], ['Bm'], ['F#'], ['G']], { repeat: 6 }),
      sec('Verse 2', [['G'], ['D'], ['F#'], ['Bm']], { repeat: 6 }),
      sec('Chorus 2', [['G'], ['Bm'], ['F#'], ['G']], { repeat: 6 })
    ]
  },

  // -------------------------------------------------------------------------
  // Radiohead
  // -------------------------------------------------------------------------
  'creep-radiohead': {
    bpm: 92,
    note: 'Standard tuning, no capo. The studio guitar uses barre shapes; the easy version swaps in open shapes.',
    sections: [
      sec('Intro', [['G'], ['B'], ['C'], ['Cm']], { repeat: 4 }),
      sec('Verse 1', [['G'], ['B'], ['C'], ['Cm']], { repeat: 6 }),
      sec('Chorus 1', [['G'], ['B'], ['C'], ['Cm']], { repeat: 5 }),
      sec('Verse 2', [['G'], ['B'], ['C'], ['Cm']], { repeat: 5 }),
      sec('Outro', [['G'], ['B'], ['C'], ['Cm']], { repeat: 2 })
    ]
  },

  // -------------------------------------------------------------------------
  // Led Zeppelin
  // -------------------------------------------------------------------------
  'whole-lotta-love': {
    bpm: 92,
    note: 'Standard tuning, no capo. A heavy, repeating riff with a long middle section.',
    sections: [
      sec('Intro Riff', [['E'], ['E'], ['D'], ['E']], { repeat: 5 }),
      sec('Verse 1', [['E'], ['D'], ['E'], ['D']], { repeat: 6 }),
      sec('Chorus 1', [['E'], ['D'], ['E'], ['D']], { repeat: 6 }),
      sec('Verse 2', [['E'], ['D'], ['E'], ['D']], { repeat: 6 }),
      sec('Solo', [['E'], ['D'], ['A'], ['E']], { repeat: 6 }),
      sec('Outro', [['E'], ['D'], ['E'], ['E']], { repeat: 3 })
    ]
  },

  // -------------------------------------------------------------------------
  // Black Sabbath
  // -------------------------------------------------------------------------
  'iron-man': {
    bpm: 76,
    note: 'Standard tuning, no capo. Slow, heavy power chords.',
    sections: [
      sec('Intro Riff', [['B5'], ['D5'], ['E5'], ['G5']], { repeat: 4 }),
      sec('Verse 1', [['B5'], ['D5'], ['E5'], ['G5']], { repeat: 5 }),
      sec('Chorus 1', [['E5'], ['D5'], ['B5'], ['E5']], { repeat: 5 }),
      sec('Verse 2', [['B5'], ['D5'], ['E5'], ['G5']], { repeat: 5 }),
      sec('Solo', [['B5'], ['D5'], ['E5'], ['G5']], { repeat: 5 }),
      sec('Outro', [['B5'], ['D5'], ['E5'], ['B5']], { repeat: 4 })
    ]
  },

  // -------------------------------------------------------------------------
  // Ozzy Osbourne
  // -------------------------------------------------------------------------
  'mr-crowley': {
    bpm: 94,
    note: 'Standard tuning, no capo. Dark barre chords with a long solo section.',
    sections: [
      sec('Intro', [['Dm'], ['Bb'], ['C'], ['Dm']], { repeat: 5 }),
      sec('Verse 1', [['Dm'], ['Bb'], ['C'], ['Dm']], { repeat: 6 }),
      sec('Chorus 1', [['Dm'], ['C'], ['Bb'], ['A']], { repeat: 5 }),
      sec('Verse 2', [['Dm'], ['Bb'], ['C'], ['Dm']], { repeat: 6 }),
      sec('Solo', [['Dm'], ['Bb'], ['C'], ['Dm']], { repeat: 5 }),
      sec('Outro', [['Dm'], ['C'], ['Bb'], ['A']], { repeat: 2 })
    ]
  },

  // -------------------------------------------------------------------------
  // Iron Maiden
  // -------------------------------------------------------------------------
  'the-trooper': {
    bpm: 160,
    note: 'Standard tuning, no capo. Fast, galloping chords with a huge chorus.',
    sections: [
      sec('Intro Riff', [['Em'], ['D'], ['C'], ['D']], { repeat: 6 }),
      sec('Verse 1', [['Em'], ['D'], ['C'], ['D']], { repeat: 7 }),
      sec('Chorus 1', [['D'], ['Em'], ['D'], ['Em']], { repeat: 6 }),
      sec('Verse 2', [['Em'], ['D'], ['C'], ['D']], { repeat: 7 }),
      sec('Chorus 2', [['D'], ['Em'], ['D'], ['Em']], { repeat: 6 }),
      sec('Bridge', [['Em'], ['D'], ['C'], ['B7']], { repeat: 5 }),
      sec('Outro', [['Em'], ['D'], ['C'], ['D']], { repeat: 5 })
    ]
  },
  'run-to-the-hills': {
    bpm: 164,
    note: 'Standard tuning, no capo. Fast power chords and open chords.',
    sections: [
      sec('Intro Riff', [['G5'], ['C5'], ['D5'], ['G5']], { repeat: 5 }),
      sec('Verse 1', [['G5'], ['C5'], ['D5'], ['Em']], { repeat: 6 }),
      sec('Chorus 1', [['C'], ['D'], ['G'], ['Em']], { repeat: 6 }),
      sec('Verse 2', [['G5'], ['C5'], ['D5'], ['Em']], { repeat: 6 }),
      sec('Chorus 2', [['C'], ['D'], ['G'], ['Em']], { repeat: 6 }),
      sec('Bridge', [['Em'], ['C'], ['D'], ['B5']], { repeat: 5 }),
      sec('Outro', [['G5'], ['C5'], ['D5'], ['G5']], { repeat: 5 })
    ]
  },

  // -------------------------------------------------------------------------
  // Judas Priest
  // -------------------------------------------------------------------------
  'breaking-the-law': {
    bpm: 100,
    note: 'Standard tuning, no capo. Simple, stomping power chords.',
    sections: [
      sec('Intro Riff', [['A5'], ['C5'], ['G5'], ['A5']], { repeat: 4 }),
      sec('Verse 1', [['A5'], ['C5'], ['G5'], ['A5']], { repeat: 4 }),
      sec('Chorus 1', [['A5'], ['A5'], ['C5'], ['G5']], { repeat: 3 }),
      sec('Verse 2', [['A5'], ['C5'], ['G5'], ['A5']], { repeat: 4 }),
      sec('Outro', [['A5'], ['C5'], ['G5'], ['A5']])
    ]
  },

  // -------------------------------------------------------------------------
  // Motörhead
  // -------------------------------------------------------------------------
  'ace-of-spades': {
    bpm: 140,
    note: 'Standard tuning, no capo. Fast, dirty rock and roll power chords.',
    sections: [
      sec('Intro Riff', [['E5'], ['B5'], ['A5'], ['E5']], { repeat: 6 }),
      sec('Verse 1', [['E5'], ['B5'], ['A5'], ['E5']], { repeat: 6 }),
      sec('Chorus 1', [['E5'], ['B5'], ['A5'], ['D5']], { repeat: 5 }),
      sec('Verse 2', [['E5'], ['B5'], ['A5'], ['E5']], { repeat: 6 }),
      sec('Outro', [['E5'], ['B5'], ['A5'], ['E5']])
    ]
  },

  // -------------------------------------------------------------------------
  // Guns N' Roses
  // -------------------------------------------------------------------------
  'sweet-child-o-mine': {
    bpm: 125,
    note: 'Original uses Eb tuning. This standard-tuning chart uses D, C, G, A, Em and Bm shapes with no capo, so it sounds a half step higher than the record.',
    sections: [
      sec('Intro Riff', [['D'], ['C'], ['G'], ['D']], { repeat: 5 }),
      sec('Verse 1', [['D'], ['C'], ['G'], ['D']], { repeat: 8 }),
      sec('Chorus 1', [['A'], ['C'], ['D'], ['A']], { repeat: 6 }),
      sec('Verse 2', [['D'], ['C'], ['G'], ['D']], { repeat: 8 }),
      sec('Chorus 2', [['A'], ['C'], ['D'], ['A']], { repeat: 6 }),
      sec('Solo', [['D'], ['C'], ['G'], ['D']], { repeat: 8 }),
      sec('Bridge', [['Em'], ['G'], ['A'], ['Em']], { repeat: 4 }),
      sec('Outro', [['D'], ['C'], ['G'], ['D']])
    ]
  },
  'welcome-to-the-jungle': {
    bpm: 124,
    note: 'Original uses Eb tuning. This standard-tuning chart uses A, E, C, D and B7 shapes with no capo, so it sounds a half step higher than the record.',
    sections: [
      sec('Intro Riff', [['A'], ['E'], ['C'], ['D']], { repeat: 5 }),
      sec('Verse 1', [['A'], ['E'], ['C'], ['D']], { repeat: 7 }),
      sec('Chorus 1', [['C'], ['D'], ['E'], ['B7']], { repeat: 6 }),
      sec('Verse 2', [['A'], ['E'], ['C'], ['D']], { repeat: 7 }),
      sec('Chorus 2', [['C'], ['D'], ['E'], ['B7']], { repeat: 6 }),
      sec('Solo', [['A'], ['E'], ['C'], ['D']], { repeat: 4 }),
      sec('Outro', [['A'], ['E'], ['C'], ['D']])
    ]
  },

  // -------------------------------------------------------------------------
  // Van Halen
  // -------------------------------------------------------------------------
  'aint-talkin-bout-love': {
    bpm: 139,
    note: 'The original guitar is tuned about a quarter step below standard. This chart uses standard tuning, so it sounds a little higher than the record.',
    sections: [
      sec('Intro Riff', [['Am'], ['G'], ['E5'], ['Am']], { repeat: 6 }),
      sec('Verse 1', [['Am'], ['G'], ['E5'], ['C']], { repeat: 6 }),
      sec('Chorus 1', [['Am'], ['G'], ['C'], ['E5']], { repeat: 6 }),
      sec('Verse 2', [['Am'], ['G'], ['E5'], ['C']], { repeat: 6 }),
      sec('Solo', [['Am'], ['G'], ['E5'], ['Am']], { repeat: 6 }),
      sec('Outro', [['Am'], ['G'], ['E5'], ['Am']], { repeat: 3 })
    ]
  },

  // -------------------------------------------------------------------------
  // Aerosmith
  // -------------------------------------------------------------------------
  'sweet-emotion': {
    bpm: 96,
    note: 'Standard tuning, no capo. Slow, groovy open chords.',
    sections: [
      sec('Intro', [['A'], ['D'], ['A'], ['D']], { repeat: 5 }),
      sec('Verse 1', [['A'], ['C'], ['G'], ['D']], { repeat: 6 }),
      sec('Chorus 1', [['A'], ['D'], ['A'], ['D']], { repeat: 6 }),
      sec('Verse 2', [['A'], ['C'], ['G'], ['D']], { repeat: 6 }),
      sec('Solo', [['A'], ['C'], ['G'], ['D']], { repeat: 4 }),
      sec('End', [['A'], ['A']])
    ]
  },

  // -------------------------------------------------------------------------
  // Everclear
  // -------------------------------------------------------------------------
  'santa-monica': {
    bpm: 100,
    note: 'Standard tuning, no capo. Bright, steady open chords.',
    sections: [
      sec('Intro', [['G'], ['Em'], ['G'], ['Em']], { repeat: 4 }),
      sec('Verse 1', [['G'], ['Em'], ['C'], ['D']], { repeat: 5 }),
      sec('Chorus 1', [['C'], ['D'], ['G'], ['Em']], { repeat: 4 }),
      sec('Verse 2', [['G'], ['Em'], ['C'], ['D']], { repeat: 5 }),
      sec('Outro', [['G'], ['Em'], ['C'], ['D']], { repeat: 2 })
    ]
  },

  // -------------------------------------------------------------------------
  // Lit
  // -------------------------------------------------------------------------
  'my-own-worst-enemy': {
    bpm: 103,
    note: 'Standard tuning, no capo. Fast, bouncy pop-punk chords.',
    sections: [
      sec('Intro Riff', [['E'], ['B'], ['A'], ['B']], { repeat: 4 }),
      sec('Verse 1', [['E'], ['B'], ['A'], ['E']], { repeat: 5 }),
      sec('Chorus 1', [['E'], ['B'], ['A'], ['F#m']], { repeat: 4 }),
      sec('Verse 2', [['E'], ['B'], ['A'], ['E']], { repeat: 5 })
    ]
  },

  // -------------------------------------------------------------------------
  // The Cranberries
  // -------------------------------------------------------------------------
  'zombie': {
    bpm: 84,
    note: 'Standard tuning, no capo. Slow, heavy open chords.',
    sections: [
      sec('Intro', [['Em'], ['C'], ['G'], ['D']], { repeat: 5 }),
      sec('Verse 1', [['Em'], ['C'], ['G'], ['D']], { repeat: 6 }),
      sec('Chorus 1', [['Em'], ['C'], ['G'], ['D']], { repeat: 5 }),
      sec('Verse 2', [['Em'], ['C'], ['G'], ['D']], { repeat: 6 }),
      sec('Chorus 2', [['Em'], ['C'], ['G'], ['D']], { repeat: 5 })
    ]
  },

  // -------------------------------------------------------------------------
  // Hole
  // -------------------------------------------------------------------------
  'celebrity-skin': {
    bpm: 134,
    note: 'Standard tuning, no capo. Bright power chords with a sneaky verse strum.',
    sections: [
      sec('Intro Riff', [['A'], ['C#5'], ['F#5'], ['A']], { repeat: 3 }),
      sec('Verse 1', [['D'], ['A'], ['D'], ['A']], { repeat: 5 }),
      sec('Chorus 1', [['A'], ['C#5'], ['F#5'], ['A']], { repeat: 5 }),
      sec('Verse 2', [['D'], ['A'], ['D'], ['A']], { repeat: 5 }),
      sec('Chorus 2', [['A'], ['C#5'], ['F#5'], ['A']], { repeat: 5 })
    ]
  },

  // -------------------------------------------------------------------------
  // Garbage
  // -------------------------------------------------------------------------
  'i-think-im-paranoid': {
    bpm: 115,
    note: 'Standard tuning, no capo. Dark, smooth chords with a steady groove.',
    sections: [
      sec('Intro', [['Gm'], ['F'], ['Eb'], ['C']], { repeat: 4 }),
      sec('Verse 1', [['Gm'], ['F'], ['Eb'], ['C']], { repeat: 5 }),
      sec('Chorus 1', [['Bb'], ['F'], ['Bb'], ['Dm']], { repeat: 5 }),
      sec('Verse 2', [['Gm'], ['F'], ['Eb'], ['C']], { repeat: 5 }),
      sec('Chorus 2', [['Bb'], ['F'], ['Bb'], ['Dm']], { repeat: 5 }),
      sec('Outro', [['Gm'], ['F'], ['Eb'], ['C']], { repeat: 2 })
    ]
  }
};
