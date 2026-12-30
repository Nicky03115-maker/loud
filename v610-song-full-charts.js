---
permalink: /js/song-full-charts.js
---
{% capture base %}{% include_relative v608-song-full-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-full-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p610 %}{% include_relative _v610/full-001-001.txt %}{% endcapture %}{% assign q610 = p610 | split: '@@V609@@' %}{% assign full0o = q610[0] %}{% assign full0n = q610[1] %}{% assign full1o = q610[2] %}{% assign full1n = q610[3] %}{{ old | replace: full0o, full0n | replace: full1o, full1n }}