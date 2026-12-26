---
permalink: /sw.js
---
{% capture old %}{% include_relative sw.js %}{% endcapture %}{% capture c536o %}// v536 adds 100 new songs in song batch 225 (song expansion 227): Burundian whisper song and inanga song, Mauritian sega and sega tambour, Seychelles moutya and kontredans, Sierra Leone palm wine music and maringa, and Nubian song.{% endcapture %}{% capture c536n %}// v536 adds 100 new songs in song batch 225 (song expansion 227): Burundian whisper song and inanga song, Mauritian sega and sega tambour, Seychelles moutya and kontredans, Sierra Leone palm wine music and maringa, and Nubian song.
// v537 adds feature 236: Breathe for singing at #/tools/breathe-for-singing and #/breathe-for-singing. It has three breathing patterns, 4, 8 or 12 rounds, an in-memory timer, an optional soft metronome click, a plain result and no new storage key.{% endcapture %}{% capture o225 %}  './js/song-expansion225-defs.js',
{% endcapture %}{% capture n225 %}  './js/song-expansion226-defs.js',
  './js/song-expansion226-charts.js',
  './js/song-expansion225-defs.js',
{% endcapture %}{% capture cssO %}  './css/find-your-range.css',
{% endcapture %}{% capture cssN %}  './css/find-your-range.css',
  './css/breathe-for-singing.css',
{% endcapture %}{% capture jsO %}  './js/find-your-range.js',
{% endcapture %}{% capture jsN %}  './js/find-your-range.js',
  './js/breathe-for-singing.js',
  './js/breathe-for-singing-session.js',
{% endcapture %}{% capture viewO %}  './js/views/find-your-range.js',
{% endcapture %}{% capture viewN %}  './js/views/find-your-range.js',
  './js/views/breathe-for-singing.js',
{% endcapture %}{{ old | replace: 'loud-shell-v536', 'loud-shell-v537' | replace: c536o, c536n | replace: o225, n225 | replace: cssO, cssN | replace: jsO, jsN | replace: viewO, viewN }}