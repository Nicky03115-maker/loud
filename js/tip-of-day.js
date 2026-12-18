// Tip of the Day: one short beginner guitar tip each day.
// The tip depends only on the local date. No storage key is used.

export const GUITAR_TIPS = [
  'Press just behind the fret, not in the middle of it.',
  'Keep your thumb on the back of the neck, not over the top.',
  'Strum from your wrist, not your whole arm.',
  'Tune before you play to help your chords sound clean.',
  'Change chords slowly and evenly. Speed comes later.',
  'Press only as hard as you need for a clean sound.',
  'Keep your fretting fingers close to the strings when you move.',
  'Sit up straight and relax your shoulders while you play.',
  'Keep your fretting hand relaxed between chord changes.',
  'Use the tips of your fingers, not the flat pads, to press one string cleanly.',
  'Let each chord ring before you change to the next one.',
  'Practice the chord change you find hardest for one minute.',
  'Keep your strumming hand moving in time, even if you miss a string.',
  'Count out loud: one, two, three, four. It helps your timing.',
  'Start a new song slowly. Play it clean before you play it fast.',
  'Hold the pick loosely. A tight grip makes your strum stiff.',
  'Rest your picking hand lightly on the guitar for more control.',
  'Play each string one at a time to find buzzes and weak notes.',
  'Warm up your fingers with gentle stretches before a long practice.',
  'Put your capo just behind the fret so the strings ring clearly.',
  'New strings stretch, so check your tuning again after you play.',
  'Listen for a clear note. If it buzzes, move your finger closer to the fret.',
  'Tap your foot on the beat to keep a steady pulse.',
  'Change chords on the beat so the rhythm stays steady.',
  'Short, regular practice sessions help your hands remember chords.',
  'Keep your guitar in a safe spot so you can pick it up more often.',
  'Strum near the sound hole for a warm, full acoustic tone.',
  'Play the easy version of a song first, then add the full shapes.',
  'Look at your fretting hand only when you need to.',
  'Use a slow metronome and play along with it for one minute.',
  'Try a new chord change three times slowly before you speed it up.',
  'End each practice with one thing you can already play well.'
];

export function dayOfYear(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  const year = d.getFullYear();
  const start = Date.UTC(year, 0, 1);
  const today = Date.UTC(year, d.getMonth(), d.getDate());
  return Math.floor((today - start) / 86400000) + 1;
}

export function getTipIndex(date = new Date(), offset = 0) {
  const count = GUITAR_TIPS.length;
  const day = dayOfYear(date);
  const shift = Math.trunc(Number(offset) || 0);
  return (((day - 1 + shift) % count) + count) % count;
}

export function getTipOfDay(date = new Date(), offset = 0) {
  return GUITAR_TIPS[getTipIndex(date, offset)];
}
