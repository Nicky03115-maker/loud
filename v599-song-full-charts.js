---
permalink: /js/song-full-charts.js
---
{% capture base %}{% include_relative v597-song-full-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-full-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p599 %}{% include_relative _v599/full-001-001.txt %}{% endcapture %}{% assign q599 = p599 | split: '@@V599@@' %}{% assign full0o = q599[0] %}{% assign full0n = q599[1] %}{% assign full1o = q599[2] %}{% assign full1n = q599[3] %}{{ old | replace: full0o, full0n | replace: full1o, full1n }}