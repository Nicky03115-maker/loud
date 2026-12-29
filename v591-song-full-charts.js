---
permalink: /js/song-full-charts.js
---
{% capture base %}{% include_relative v589-song-full-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-full-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p583 %}{% include_relative _v591/full-001-001.txt %}{% endcapture %}{% assign q583 = p583 | split: '@@V591@@' %}{% assign full0o = q583[0] %}{% assign full0n = q583[1] %}{% assign full1o = q583[2] %}{% assign full1n = q583[3] %}{{ old | replace: full0o, full0n | replace: full1o, full1n }}