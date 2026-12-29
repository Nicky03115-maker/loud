// Full chord chart for the extra Sing song in song-sing-extra-defs.js.
// Chords only. No lyrics or words. Standard tuning, no capo.

const sec = (name, bars, repeat = 1) => ({
  name,
  bars: bars.map((bar) => [bar]),
  ...(repeat > 1 ? { repeat } : {})
});

export const SING_EXTRA_CHARTS = {
  'everything-i-need': {
    bpm: 75,
    note: "Charted in A minor, two steps below Skylar Grey's original B minor, so the tune sits lower and easier for your voice. Standard tuning, no capo. Chords only, no lyrics.",
    sections: [
      sec('Intro', ['Am', 'F', 'C', 'G']),
      sec('Verse 1', ['Am', 'F', 'C', 'G'], 2),
      sec('Pre-Chorus 1', ['Dm', 'F', 'G', 'Am'], 2),
      sec('Chorus 1', ['Am', 'F', 'C', 'G'], 2),
      sec('Verse 2', ['Am', 'F', 'C', 'G'], 2),
      sec('Pre-Chorus 2', ['Dm', 'F', 'G', 'Am'], 2),
      sec('Chorus 2', ['Am', 'F', 'C', 'G'], 2),
      sec('Bridge', ['Dm', 'F', 'G', 'Am'], 2),
      sec('Chorus 3', ['Am', 'F', 'C', 'G'], 2),
      sec('Outro', ['Am', 'F', 'C', 'G', 'Am'])
    ]
  }
};
