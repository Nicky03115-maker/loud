// A small message that pops up above the bottom tab bar for a moment.
// An optional action button can sit inside the toast, such as "Try another".

let hideTimer = 0;

export function showToast(message, tone = 'ok', options = {}) {
  const el = document.getElementById('toast');
  if (!el) return;
  window.clearTimeout(hideTimer);
  el.textContent = '';
  el.dataset.tone = tone;

  const text = document.createElement('span');
  text.className = 'toast-text';
  text.textContent = message;
  el.appendChild(text);

  const actionLabel = options && typeof options.actionLabel === 'string' ? options.actionLabel.trim() : '';
  const onAction = options && typeof options.onAction === 'function' ? options.onAction : null;
  const hasAction = Boolean(actionLabel && onAction);
  if (hasAction) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'toast-action';
    button.dataset.toastAction = '';
    button.textContent = actionLabel;
    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      onAction();
    });
    el.appendChild(button);
  }
  el.classList.toggle('has-action', hasAction);
  el.classList.add('is-show');

  const duration = Number(options && options.duration) > 0
    ? Number(options.duration)
    : (hasAction ? 6000 : 3200);
  hideTimer = window.setTimeout(() => {
    el.classList.remove('is-show');
  }, duration);
}
