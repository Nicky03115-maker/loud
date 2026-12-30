---
permalink: /js/song-full-charts.js
---
{% capture base %}{% include_relative v606-song-full-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-full-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p608 %}{% include_relative _v608/full-001-001.txt %}{% endcapture %}{% assign q608 = p608 | split: '@@V587@@' %}{% assign full0o = q608[0] %}{% assign full0n = q608[1] %}{% assign full1o = q608[2] %}{% assign full1n = q608[3] %}{{ old | replace: full0o, full0n | replace: full1o, full1n }}