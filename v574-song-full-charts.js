---
permalink: /js/song-full-charts.js
---
{% capture base %}{% include_relative v572-song-full-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-full-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p574 %}{% include_relative _v574/full-001-001.txt %}{% endcapture %}{% assign q574 = p574 | split: '@@V574@@' %}{% assign full0o = q574[0] %}{% assign full0n = q574[1] %}{% assign full1o = q574[2] %}{% assign full1n = q574[3] %}{{ old | replace: full0o, full0n | replace: full1o, full1n }}
