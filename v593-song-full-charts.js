---
permalink: /js/song-full-charts.js
---
{% capture base %}{% include_relative v591-song-full-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-full-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p593 %}{% include_relative _v593/full-001-001.txt %}{% endcapture %}{% assign q593 = p593 | split: '@@V593@@' %}{% assign full0o = q593[0] %}{% assign full0n = q593[1] %}{% assign full1o = q593[2] %}{% assign full1n = q593[3] %}{{ old | replace: full0o, full0n | replace: full1o, full1n }}