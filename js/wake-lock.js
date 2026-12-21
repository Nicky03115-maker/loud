// Keeps the phone screen on while Nicky practices, when the browser can do it.
// Uses the Screen Wake Lock API. If it is missing or fails, the app works as before.

import { store } from './store.js';

let currentRoute = null;
let lock = null;
let generation = 0;
let pending = false;
let requestFailed = false;
let initialized = false;
const listeners = new Set();

export function wakeLockSupported() {
  return typeof navigator !== 'undefined'
    && Boolean(navigator.wakeLock)
    && typeof navigator.wakeLock.request === 'function';
}

export function isWakeLockRoute(route) {
  if (!route) return false;
  if (route.name === 'practiceTimer' || route.name === 'lesson' || route.name === 'song') return true;
  return route.name === 'tools' && route.tool === 'metronome';
}

export function getWakeLockInfo() {
  return {
    supported: wakeLockSupported(),
    failed: requestFailed,
    active: Boolean(lock && !lock.released)
  };
}

export function subscribeWakeLock(listener) {
  if (typeof listener !== 'function') return () => {};
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notify() {
  const info = getWakeLockInfo();
  for (const listener of [...listeners]) {
    try {
      listener(info);
    } catch {
      // A status listener must never break a practice page.
    }
  }
}

function shouldHold() {
  return wakeLockSupported()
    && store.getKeepAwake()
    && isWakeLockRoute(currentRoute)
    && typeof document !== 'undefined'
    && document.visibilityState === 'visible';
}

function safeRelease(sentinel) {
  if (!sentinel || typeof sentinel.release !== 'function') return;
  try {
    const result = sentinel.release();
    if (result && typeof result.catch === 'function') result.catch(() => {});
  } catch {
    // Ignore a lock that already went away.
  }
}

function releaseLock() {
  const current = lock;
  lock = null;
  safeRelease(current);
}

function stop() {
  generation += 1;
  pending = false;
  releaseLock();
  notify();
}

function startLock() {
  if (!shouldHold() || lock || pending) return;
  pending = true;
  const gen = ++generation;
  let request;
  try {
    request = navigator.wakeLock.request('screen');
  } catch {
    pending = false;
    requestFailed = true;
    notify();
    return;
  }
  Promise.resolve(request).then((sentinel) => {
    if (gen !== generation) {
      safeRelease(sentinel);
      return;
    }
    pending = false;
    if (!shouldHold() || !sentinel) {
      safeRelease(sentinel);
      notify();
      return;
    }
    lock = sentinel;
    requestFailed = false;
    if (typeof lock.addEventListener === 'function') {
      try {
        lock.addEventListener('release', () => {
          if (lock === sentinel) {
            lock = null;
            notify();
          }
        });
      } catch {
        // The lock still works even if release events are not available.
      }
    }
    notify();
  }).catch(() => {
    if (gen !== generation) return;
    pending = false;
    lock = null;
    requestFailed = true;
    notify();
  });
}

export function setWakeRoute(route) {
  const previous = currentRoute;
  currentRoute = route;
  const changed = !previous
    || previous.name !== route?.name
    || (previous.tool || '') !== (route?.tool || '')
    || (previous.id || '') !== (route?.id || '');
  if (!changed) return;
  stop();
  if (shouldHold()) startLock();
}

export function refreshWakeLock() {
  stop();
  if (!store.getKeepAwake()) requestFailed = false;
  if (shouldHold()) startLock();
  else notify();
}

export function initWakeLock() {
  if (initialized || typeof document === 'undefined' || typeof window === 'undefined') return;
  initialized = true;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      stop();
      return;
    }
    stop();
    if (shouldHold()) startLock();
    else notify();
  });
  window.addEventListener('pagehide', () => {
    stop();
  });
  window.addEventListener('pageshow', () => {
    if (document.visibilityState !== 'visible') return;
    stop();
    if (shouldHold()) startLock();
    else notify();
  });
}
