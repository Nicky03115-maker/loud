// The full song library and every full chord chart, loaded only by pages
// that show songs, bands, chord unlock counts or chord practice.
// Lessons and chord helpers stay in core-data.js and data.js.

import { CHORDS, STANDARD_TUNING, makeTab } from './core-data.js';
import { createSongLibrary } from './song-library.js';
import { buildCatalogSongs, augmentSong } from './song-catalog.js';

const library = createSongLibrary({ CHORDS, STANDARD_TUNING, makeTab });
const catalogEnv = { CHORDS, STANDARD_TUNING, makeTab, existingSongs: library.SONGS };
const catalogSongs = buildCatalogSongs(catalogEnv);

export const SONGS = [...library.SONGS, ...catalogSongs].map((song) => augmentSong(song, catalogEnv));
export function getSong(id) {
  return SONGS.find((song) => song.id === id) || null;
}
export const RIFF_NOTE = library.RIFF_NOTE;
