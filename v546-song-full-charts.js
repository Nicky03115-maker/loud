---
permalink: /js/song-full-charts.js
---
{% capture base %}{% include_relative v544-song-full-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-full-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p546 %}{% include_relative _v546/full-001-001.txt %}{% endcapture %}{% assign q546 = p546 | split: '@@V546@@' %}{% assign full0o = q546[0] %}{% assign full0n = q546[1] %}{% assign full1o = q546[2] %}{% assign full1n = q546[3] %}{{ old | replace: full0o, full0n | replace: full1o, full1n }}
