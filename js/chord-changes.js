// One-Minute Chord Change Challenge data and small helpers.
// Eight practice pairs Nicky is learning, plus a random pair picker.
// No microphone is needed. Only the best clean-change score for each pair is saved.

export const CHORD_CHANGES_ROUND_MS = 60000;
export const CHORD_CHANGES_COUNTDOWN_MS = 700;

export const CHORD_CHANGES_PAIRS = Object.freeze([
  { id: 'em-c', a: 'Em', b: 'C', label: 'Em → C', difficulty: 'Easy', difficultyClass: 'easy' },
  { id: 'am-c', a: 'Am', b: 'C', label: 'Am → C', difficulty: 'Easy', difficultyClass: 'easy' },
  { id: 'g-c', a: 'G', b: 'C', label: 'G → C', difficulty: 'Medium', difficultyClass: 'medium' },
  { id: 'g-d', a: 'G', b: 'D', label: 'G → D', difficulty: 'Medium', difficultyClass: 'medium' },
  { id: 'd-a', a: 'D', b: 'A', label: 'D → A', difficulty: 'Easy', difficultyClass: 'easy' },
  { id: 'em-g', a: 'Em', b: 'G', label: 'Em → G', difficulty: 'Easy', difficultyClass: 'easy' },
  { id: 'am-em', a: 'Am', b: 'Em', label: 'Am → Em', difficulty: 'Medium', difficultyClass: 'medium' },
  { id: 'c-am', a: 'C', b: 'Am', label: 'C → Am', difficulty: 'Easy', difficultyClass: 'easy' },
  { id: 'random', a: '', b: '', label: 'Random pair', difficulty: 'Mixed', difficultyClass: 'mixed', random: true }
]);

export const CHORD_CHANGE_PRACTICE_PAIRS = CHORD_CHANGES_PAIRS.filter((pair) => !pair.random);

export function chordChangesPair(id) {
  return CHORD_CHANGES_PAIRS.find((pair) => pair.id === id) || CHORD_CHANGES_PAIRS[0];
}

// Pick one of the eight practice pairs. When possible, avoid the pair just used.
export function randomChordPair(excludeId = '', random = Math.random) {
  const skip = CHORD_CHANGE_PRACTICE_PAIRS.some((pair) => pair.id === excludeId);
  const pool = skip
    ? CHORD_CHANGE_PRACTICE_PAIRS.filter((pair) => pair.id !== excludeId)
    : CHORD_CHANGE_PRACTICE_PAIRS;
  const index = Math.min(pool.length - 1, Math.max(0, Math.floor((Number(random()) || 0) * pool.length)));
  return pool[index];
}

// Short tip tied to the score. US spelling. Simple English.
export function chordChangesTip(score) {
  const count = Math.max(0, Number(score) || 0);
  if (count <= 10) return 'Slow it down. Make one clean change and let both chords ring. Speed comes later.';
  if (count <= 20) return 'Keep going. Your hands are finding the shapes. One more round can lift your score.';
  return 'Try the next pair. You have a steady change now. Pick a new pair and build on it.';
}
