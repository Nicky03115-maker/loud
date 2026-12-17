// A small message that pops up above the bottom tab bar for a moment.

let hideTimer = 0;

export function showToast(message, tone = 'ok') {
  const el = document.getElementById('toast');
  if (!el) return;
  window.clearTimeout(hideTimer);
  el.textContent = message;
  el.dataset.tone = tone;
  el.classList.add('is-show');
  hideTimer = window.setTimeout(() => {
    el.classList.remove('is-show');
  }, 3200);
}
