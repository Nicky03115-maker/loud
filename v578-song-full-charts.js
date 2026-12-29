---
permalink: /js/song-full-charts.js
---
{% capture base %}{% include_relative v576-song-full-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-full-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p578 %}{% include_relative _v578/full-001-001.txt %}{% endcapture %}{% assign q578 = p578 | split: '@@V578@@' %}{% assign full0o = q578[0] %}{% assign full0n = q578[1] %}{% assign full1o = q578[2] %}{% assign full1n = q578[3] %}{{ old | replace: full0o, full0n | replace: full1o, full1n }}