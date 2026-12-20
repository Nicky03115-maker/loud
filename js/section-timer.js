// Read-only per-section practice timer. It never writes saved data, plays sound
// or awards anything. The existing Loop practice panel stays unchanged.

const TIMER_CHOICES = [60, 90, 120];

function esc(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function roundLabel(count) {
  return `${count} ${count === 1 ? 'round' : 'rounds'}`;
}

function panelMarkup(name, panelId, index) {
  return `
    <div class="section-practice-panel" id="${esc(panelId)}" data-section-practice-panel data-section-practice-index="${index}" role="group" aria-label="Practice timer for ${esc(name)}">
      <div class="sp-head">
        <div class="sp-title">
          <span class="sp-eyebrow">Section timer</span>
          <span class="sp-section-name" data-sp-section-name>${esc(name)}</span>
        </div>
        <button type="button" class="sp-close" data-sp-close>Close</button>
      </div>
      <div class="sp-choice" role="group" aria-label="Timer length in seconds">
        ${TIMER_CHOICES.map((seconds, i) => `<button type="button" class="sp-choice-btn${i === 0 ? ' is-active' : ''}" data-sp-choice="${seconds}" aria-pressed="${i === 0 ? 'true' : 'false'}">${seconds}s</button>`).join('')}
      </div>
      <p class="sp-status" data-sp-status role="status" aria-live="polite">60s left · 0 rounds</p>
      <button type="button" class="sp-round" data-sp-round>Round</button>
      <div class="sp-actions">
        <button type="button" class="btn btn-primary sp-start" data-sp-start>Start</button>
        <button type="button" class="btn btn-stop sp-stop" data-sp-stop disabled>Stop</button>
      </div>
    </div>`;
}

export function bindSectionPractice(view) {
  const buttons = [...view.querySelectorAll('[data-section-practice-btn]')];
  if (!buttons.length) return () => {};

  let active = null;

  function clearActive(options = {}) {
    if (!active) return;
    const { btn, panel } = active;
    if (active.intervalId) {
      window.clearInterval(active.intervalId);
      active.intervalId = 0;
    }
    active = null;
    if (panel && panel.parentNode) panel.parentNode.removeChild(panel);
    if (btn) {
      btn.setAttribute('aria-expanded', 'false');
      btn.classList.remove('is-open');
      if (options.focusButton && btn.isConnected) btn.focus();
    }
  }

  function openPanel(btn) {
    if (active && active.btn === btn) {
      clearActive({ focusButton: true });
      return;
    }
    clearActive();
    const head = btn.closest('[data-wc-section-head]');
    if (!head) return;
    const index = Number(btn.dataset.sectionPracticeBtn) || 0;
    const nameEl = head.querySelector('.wc-section-name');
    const name = nameEl && nameEl.textContent.trim() ? nameEl.textContent.trim() : 'Section';
    const panelId = btn.getAttribute('aria-controls') || `section-practice-${index}`;
    head.insertAdjacentHTML('afterend', panelMarkup(name, panelId, index));
    const panel = head.nextElementSibling;
    if (!panel || !panel.matches('[data-section-practice-panel]')) return;
    btn.setAttribute('aria-expanded', 'true');
    btn.classList.add('is-open');

    const choiceBtns = [...panel.querySelectorAll('[data-sp-choice]')];
    const statusEl = panel.querySelector('[data-sp-status]');
    const roundBtn = panel.querySelector('[data-sp-round]');
    const startBtn = panel.querySelector('[data-sp-start]');
    const stopBtn = panel.querySelector('[data-sp-stop]');
    const closeBtn = panel.querySelector('[data-sp-close]');

    let selected = TIMER_CHOICES[0];
    let rounds = 0;
    let phase = 'idle';
    let remaining = selected;
    let deadline = 0;
    let intervalId = 0;

    const state = { btn, panel, intervalId: 0 };
    active = state;

    function paintChoices() {
      choiceBtns.forEach((choiceBtn) => {
        const on = Number(choiceBtn.dataset.spChoice) === selected;
        choiceBtn.classList.toggle('is-active', on);
        choiceBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
        choiceBtn.disabled = phase === 'running';
      });
    }

    function paintStatus() {
      if (phase === 'timeup') {
        statusEl.textContent = `Time is up · ${roundLabel(rounds)}`;
        return;
      }
      let secondsLeft = remaining;
      if (phase === 'running') {
        secondsLeft = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      }
      statusEl.textContent = `${secondsLeft}s left · ${roundLabel(rounds)}`;
    }

    function paintControls() {
      startBtn.disabled = phase === 'running';
      stopBtn.disabled = phase !== 'running';
      roundBtn.disabled = phase === 'timeup';
      panel.dataset.phase = phase;
      paintChoices();
      paintStatus();
    }

    function clearTick() {
      if (intervalId) {
        window.clearInterval(intervalId);
        intervalId = 0;
        state.intervalId = 0;
      }
    }

    function tick() {
      if (phase !== 'running') return;
      const left = Math.ceil((deadline - Date.now()) / 1000);
      if (left <= 0) {
        remaining = 0;
        phase = 'timeup';
        clearTick();
        roundBtn.disabled = true;
        paintControls();
        return;
      }
      remaining = left;
      paintStatus();
    }

    function startTimer() {
      if (phase === 'running') return;
      clearTick();
      if (phase === 'timeup') rounds = 0;
      phase = 'running';
      remaining = selected;
      deadline = Date.now() + selected * 1000;
      paintControls();
      intervalId = window.setInterval(tick, 200);
      state.intervalId = intervalId;
    }

    function stopTimer() {
      if (phase !== 'running') return;
      clearTick();
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      if (left <= 0) {
        remaining = 0;
        phase = 'timeup';
        roundBtn.disabled = true;
      } else {
        remaining = left;
        phase = 'stopped';
      }
      paintControls();
    }

    function chooseTimer(choiceBtn) {
      if (phase === 'running') return;
      selected = Number(choiceBtn.dataset.spChoice) || TIMER_CHOICES[0];
      remaining = selected;
      rounds = 0;
      phase = 'idle';
      paintControls();
    }

    function tapRound() {
      if (phase === 'timeup') return;
      rounds += 1;
      paintStatus();
    }

    const onClose = () => clearActive({ focusButton: true });
    closeBtn.addEventListener('click', onClose);
    choiceBtns.forEach((choiceBtn) => {
      choiceBtn.addEventListener('click', () => chooseTimer(choiceBtn));
    });
    roundBtn.addEventListener('click', tapRound);
    startBtn.addEventListener('click', startTimer);
    stopBtn.addEventListener('click', stopTimer);
    paintControls();
  }

  const onClick = (event) => {
    const target = event.target && typeof event.target.closest === 'function' ? event.target : null;
    const btn = target ? target.closest('[data-section-practice-btn]') : null;
    if (!btn || !view.contains(btn)) return;
    event.preventDefault();
    event.stopPropagation();
    openPanel(btn);
  };

  view.addEventListener('click', onClick);

  return function cleanupSectionPractice() {
    view.removeEventListener('click', onClick);
    clearActive();
  };
}
