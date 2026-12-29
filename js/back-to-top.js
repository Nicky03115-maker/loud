// Quiet "Back to top" button for long pages.
// The app shell enables it only on the long list and detail pages.

const SCREENS_BEFORE_SHOW = 1;

export function initBackToTop() {
  const button = document.getElementById('back-to-top');
  if (!button) return { setEnabled() {} };

  let enabled = false;
  let queued = false;

  function sync() {
    queued = false;
    const show = enabled && window.scrollY > window.innerHeight * SCREENS_BEFORE_SHOW;
    if (button.hidden === show) button.hidden = !show;
  }

  function queueSync() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(sync);
  }

  button.addEventListener('click', () => {
    const reduce = typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, left: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  window.addEventListener('scroll', queueSync, { passive: true });
  window.addEventListener('resize', queueSync);

  return {
    setEnabled(value) {
      enabled = Boolean(value);
      if (!enabled) button.hidden = true;
      sync();
    }
  };
}
