---
permalink: /js/song-full-charts.js
---
{% capture base %}{% include_relative v562-song-full-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-full-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p557 %}{% include_relative _v564/full-001-001.txt %}{% endcapture %}{% assign q557 = p557 | split: '@@V564@@' %}{% assign full0o = q557[0] %}{% assign full0n = q557[1] %}{% assign full1o = q557[2] %}{% assign full1n = q557[3] %}{{ old | replace: full0o, full0n | replace: full1o, full1n }}