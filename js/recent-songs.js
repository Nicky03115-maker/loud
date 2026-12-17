// Last songs opened on this phone. Only id, title and artist are stored.
// The list is small (max 5) and lives in loud.recentSongs.v1.

const RECENT_KEY = 'loud.recentSongs.v1';
const RECENT_LIMIT = 5;
const MAX_TEXT = 160;

function readList() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const raw = window.localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function cleanText(value) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, MAX_TEXT);
}

function cleanEntry(value) {
  if (!value || typeof value !== 'object') return null;
  const id = cleanText(value.id);
  const title = cleanText(value.title);
  const artist = cleanText(value.artist);
  if (!id || !title || !artist) return null;
  return { id, title, artist };
}

export function getRecentSongs() {
  const out = [];
  const seen = new Set();
  for (const raw of readList()) {
    const entry = cleanEntry(raw);
    if (!entry || seen.has(entry.id)) continue;
    seen.add(entry.id);
    out.push(entry);
    if (out.length >= RECENT_LIMIT) break;
  }
  return out;
}

export function recordRecentSong(song) {
  const id = cleanText(song && song.id);
  const title = cleanText(song && song.title);
  const artist = cleanText(song && song.artist);
  if (!id || !title || !artist) return getRecentSongs();
  const next = [{ id, title, artist }, ...getRecentSongs().filter((item) => item.id !== id)].slice(0, RECENT_LIMIT);
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    }
  } catch {
    // Storage can be off on an old browser. The page still works.
  }
  return next;
}
