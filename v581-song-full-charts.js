---
permalink: /js/song-full-charts.js
---
{% capture base %}{% include_relative v578-song-full-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-full-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p581 %}{% include_relative _v581/full-001-001.txt %}{% endcapture %}{% assign q581 = p581 | split: '@@V581@@' %}{% assign full0o = q581[0] %}{% assign full0n = q581[1] %}{% assign full1o = q581[2] %}{% assign full1n = q581[3] %}{{ old | replace: full0o, full0n | replace: full1o, full1n }}