---
permalink: /sw.js
---
{% capture old %}{% include_relative sw.js %}{% endcapture %}{% capture old225 %}  './js/song-expansion225-defs.js',
{% endcapture %}{% capture new225 %}  './js/song-expansion226-defs.js',
  './js/song-expansion226-charts.js',
  './js/song-expansion225-defs.js',
{% endcapture %}{{ old | replace: 'loud-shell-v533', 'loud-shell-v534' | replace: old225, new225 }}