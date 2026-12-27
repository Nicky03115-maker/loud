---
permalink: /js/song-full-charts.js
---
{% capture base %}{% include_relative v548-song-full-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-full-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p550 %}{% include_relative _v550/full-001-001.txt %}{% endcapture %}{% assign q550 = p550 | split: '@@V550@@' %}{% assign full0o = q550[0] %}{% assign full0n = q550[1] %}{% assign full1o = q550[2] %}{% assign full1n = q550[3] %}{{ old | replace: full0o, full0n | replace: full1o, full1n }}