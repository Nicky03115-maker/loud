// Breathe for singing helpers: three plain breathing patterns, rounds and one
// link into the Sing page. No storage. No new sound files.

export const BREATHE_PATTERNS = Object.freeze([
  Object.freeze({
    id: 'calm',
    label: 'Calm',
    inhale: 4,
    hold: 4,
    exhale: 6,
    countsLine: 'Breathe in 4, hold 4, breathe out 6'
  }),
  Object.freeze({
    id: 'ready',
    label: 'Ready to sing',
    inhale: 4,
    hold: 2,
    exhale: 4,
    countsLine: 'Breathe in 4, hold 2, breathe out 4'
  }),
  Object.freeze({
    id: 'long',
    label: 'Long note',
    inhale: 6,
    hold: 2,
    exhale: 8,
    countsLine: 'Breathe in 6, hold 2, breathe out 8'
  })
]);

export const BREATHE_DEFAULT_PATTERN = 'calm';
export const BREATHE_ROUNDS = Object.freeze([4, 8, 12]);
export const BREATHE_DEFAULT_ROUNDS = 8;
export const BREATHE_RESULT_TIP = 'Now sing a song and see if the long notes feel easier.';

export function breathePattern(id) {
  return BREATHE_PATTERNS.find((item) => item.id === id) || BREATHE_PATTERNS[0];
}

export function breatheStepSeconds(pattern, step) {
  const item = pattern || BREATHE_PATTERNS[0];
  if (step === 'hold') return item.hold;
  if (step === 'exhale') return item.exhale;
  return item.inhale;
}

export function breatheResultLine(rounds) {
  return `You did ${rounds} rounds.`;
}

export function breatheRoundLine(round, rounds) {
  return `Round ${round} of ${rounds}`;
}

export function mountBreatheForSingingLink(root) {
  if (!root) return;
  const section = root.querySelector('#sing-pitch');
  if (!section || section.querySelector('[data-breathe-for-singing-link]')) return;
  const singLink = section.querySelector('[data-sing-it-back-link]');
  const rangeLink = section.querySelector('[data-find-your-range-link]');
  const anchor = rangeLink || singLink;
  if (!anchor) return;
  const holder = anchor.closest('.sing-lede') || anchor;
  const line = document.createElement('p');
  line.className = 'sing-lede';
  const link = document.createElement('a');
  link.className = 'inline-link bfs-link';
  link.href = '#/tools/breathe-for-singing';
  link.setAttribute('data-breathe-for-singing-link', '');
  link.textContent = 'Breathe for singing: steady breath for safe singing';
  line.appendChild(link);
  holder.insertAdjacentElement('afterend', line);
}
