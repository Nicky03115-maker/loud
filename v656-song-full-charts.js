---
permalink: /js/song-full-charts.js
---
{% capture base %}{% include_relative v654-song-full-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-full-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v656/full-001-001.txt %}{% include_relative _v656/full-001-002.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V656@@' %}{% assign full0o = q630[0] %}{% assign full0n = q630[1] %}{% assign full1o = q630[2] %}{% assign full1n = q630[3] %}{{ old | replace: full0o, full0n | replace: full1o, full1n }}