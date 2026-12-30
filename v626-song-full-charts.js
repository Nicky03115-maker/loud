---
permalink: /js/song-full-charts.js
---
{% capture base %}{% include_relative v624-song-full-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-full-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p619 %}{% include_relative _v626/full-001-001.txt %}{% endcapture %}{% assign q619 = p619 | split: '@@V619@@' %}{% assign full0o = q619[0] %}{% assign full0n = q619[1] %}{% assign full1o = q619[2] %}{% assign full1n = q619[3] %}{{ old | replace: full0o, full0n | replace: full1o, full1n }}