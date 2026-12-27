---
permalink: /js/song-full-charts.js
---
{% capture base %}{% include_relative v546-song-full-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-full-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p548 %}{% include_relative _v548/full-001-001.txt %}{% endcapture %}{% assign q548 = p548 | split: '@@V548@@' %}{% assign full0o = q548[0] %}{% assign full0n = q548[1] %}{% assign full1o = q548[2] %}{% assign full1n = q548[3] %}{{ old | replace: full0o, full0n | replace: full1o, full1n }}