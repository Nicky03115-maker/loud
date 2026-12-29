---
permalink: /sw.js
---
{% capture old %}{% include_relative sw.js %}{% endcapture %}{% capture old225 %}  './js/song-expansion225-defs.js',
{% endcapture %}{% capture new225 %}  './js/song-expansion226-defs.js',
  './js/song-expansion226-charts.js',
  './js/song-expansion225-defs.js',
{% endcapture %}{{ old | replace: 'loud-shell-v533', 'loud-shell-v534' | replace: old225, new225 | replace: 'v533 adds feature 232: Sing it back at #/tools/sing-it-back and #/sing-it-back. It plays a 3-second tuner reference tone, listens with the shared pitch detection, in-tune range and calibration, gives plain result lines, and keeps everything in memory. No new storage key.', 'v534 adds 100 new songs in song batch 224 (song expansion 226): Ugandan kadongo kamu, Rwandan ikinimba and inanga song, Comorian twarab, Ecuadorian sanjuanito and albazo, and Gujarati garba and raas.' }}