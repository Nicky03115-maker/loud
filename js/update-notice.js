// Shows a quiet bar when a new app version is ready to take over.
// The bar never reloads the page on its own. Refresh reloads once; X hides it
// until a newer version is ready.

const DISMISS_KEY = 'loud.updateDismissed.v1';
const MIN_UPDATE_CHECK_MS = 60 * 1000;

let memoryDismissed = '';

function readDismissed() {
  try {
    return window.localStorage.getItem(DISMISS_KEY) || memoryDismissed;
  } catch {
    return memoryDismissed;
  }
}

function writeDismissed(version) {
  memoryDismissed = version;
  try {
    window.localStorage.setItem(DISMISS_KEY, version);
  } catch {
    // Private browsing can block storage. The in-memory value still hides the bar.
  }
}

function askVersion(worker) {
  return new Promise((resolve) => {
    if (!worker || typeof worker.postMessage !== 'function' || typeof MessageChannel === 'undefined') {
      resolve('');
      return;
    }
    const channel = new MessageChannel();
    let done = false;
    const finish = (value) => {
      if (done) return;
      done = true;
      window.clearTimeout(timer);
      channel.port1.onmessage = null;
      try { channel.port1.close(); } catch { /* already closed */ }
      resolve(value);
    };
    const timer = window.setTimeout(() => finish(''), 600);
    channel.port1.onmessage = (event) => {
      const data = event.data || {};
      if (data.type === 'VERSION' && typeof data.version === 'string') finish(data.version);
    };
    try {
      worker.postMessage({ type: 'GET_VERSION' }, [channel.port2]);
    } catch {
      finish('');
    }
  });
}

export function initUpdateNotice() {
  if (!('serviceWorker' in navigator)) return;

  const bar = document.getElementById('update-bar');
  const refreshBtn = bar ? bar.querySelector('[data-update-refresh]') : null;
  const dismissBtn = bar ? bar.querySelector('[data-update-dismiss]') : null;
  if (!bar || !refreshBtn || !dismissBtn) return;

  const sw = navigator.serviceWorker;
  let registration = null;
  let canOffer = Boolean(sw.controller);
  let initialWorker = null;
  let pendingWorker = null;
  let shownVersion = '';
  let showSequence = 0;
  let refreshStarted = false;
  let updateInFlight = null;
  let lastCheckAt = 0;
  const watchedWorkers = new WeakSet();

  function hideBar() {
    bar.hidden = true;
    bar.classList.remove('is-show');
  }

  function watchWorker(worker) {
    if (!worker || watchedWorkers.has(worker)) return;
    watchedWorkers.add(worker);
    worker.addEventListener('statechange', () => {
      if (!canOffer) return;
      if (worker.state === 'installed' || worker.state === 'activated') {
        offerUpdate(worker);
      }
    });
  }

  function inspectRegistration(reg) {
    if (!reg) return;
    if (reg.installing) watchWorker(reg.installing);
    if (reg.waiting) {
      watchWorker(reg.waiting);
      if (canOffer) offerUpdate(reg.waiting);
    }
  }

  async function offerUpdate(worker) {
    if (!canOffer || refreshStarted) return;
    if (worker && worker === initialWorker) return;
    const sequence = ++showSequence;
    let version = await askVersion(worker);
    if (sequence !== showSequence || !canOffer || refreshStarted) return;
    if (!version) version = `worker:${(worker && worker.scriptURL) || 'update'}`;
    pendingWorker = worker || null;
    shownVersion = version;
    if (readDismissed() === version) return;
    bar.dataset.version = version;
    bar.hidden = false;
    bar.classList.add('is-show');
  }

  function checkForUpdate(force) {
    if (!registration || navigator.onLine === false) return Promise.resolve();
    if (updateInFlight) return updateInFlight;
    const now = Date.now();
    if (!force && now - lastCheckAt < MIN_UPDATE_CHECK_MS) return Promise.resolve();
    lastCheckAt = now;
    updateInFlight = registration.update()
      .then(() => inspectRegistration(registration))
      .catch(() => {
        // Offline or a short network drop. The current copy keeps working.
      })
      .finally(() => {
        updateInFlight = null;
      });
    return updateInFlight;
  }

  sw.addEventListener('controllerchange', () => {
    if (!canOffer) {
      canOffer = true;
      initialWorker = (registration && registration.active) || sw.controller;
      return;
    }
    const active = (registration && registration.active) || sw.controller;
    if (active) offerUpdate(active);
  });

  refreshBtn.addEventListener('click', () => {
    if (refreshStarted) return;
    refreshStarted = true;
    refreshBtn.disabled = true;
    const waiting = (registration && registration.waiting)
      || (pendingWorker && pendingWorker.state === 'installed' ? pendingWorker : null);
    let reloaded = false;
    const reloadOnce = () => {
      if (reloaded) return;
      reloaded = true;
      window.location.reload();
    };
    if (waiting) {
      sw.addEventListener('controllerchange', reloadOnce, { once: true });
      try {
        waiting.postMessage({ type: 'SKIP_WAITING' });
      } catch {
        reloadOnce();
        return;
      }
      window.setTimeout(reloadOnce, 1800);
    } else {
      // The existing service worker flow already activated the new copy.
      reloadOnce();
    }
  });

  dismissBtn.addEventListener('click', () => {
    if (shownVersion) writeDismissed(shownVersion);
    hideBar();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') checkForUpdate(false);
  });

  window.addEventListener('load', async () => {
    try {
      const reg = await sw.register('./sw.js');
      registration = reg;
      reg.addEventListener('updatefound', () => {
        const worker = reg.installing || reg.waiting;
        if (!worker) return;
        watchWorker(worker);
        if (canOffer && (worker.state === 'installed' || worker.state === 'activated')) offerUpdate(worker);
      });
      inspectRegistration(reg);
      checkForUpdate(true);
    } catch {
      // The app still works online without the offline cache.
    }
  }, { once: true });
}
