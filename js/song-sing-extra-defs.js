// Extra Sing song added for Nicky: "Everything I Need" by Skylar Grey.
// Same tuple shape as the other catalog definitions:
// [id, title, artist, tuning, level, main progression, easy chords, bpm,
//  "what makes this song hard", "learn this first", extra options]
// The chart is in A minor, two steps below the original B minor, with easy
// open chords and no capo so the tune sits lower for a younger voice.

export const SING_EXTRA_KEYS = {
  'everything-i-need': 'A minor'
};

export const SING_EXTRA_DEFS = [
  ['everything-i-need', 'Everything I Need', 'Skylar Grey', 'standard', 2, 'Am F C G | Am F C G | Dm F G Am | Am F C G', 'Am F C G', 75, 'Keeping the slow strum even while changing to F cleanly.', 'Loop Am to F slowly. Use easy F if it feels tight.', {
    key: 'A minor',
    blurb: 'A slow, steady ballad in A minor with open chords. Charted two steps below the original key so the melody sits lower for your voice.'
  }]
];
