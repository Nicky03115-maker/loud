---
permalink: /js/song-full-charts.js
---
{% capture base %}{% include_relative v587-song-full-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-full-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p588 %}{% include_relative _v589/full-001-001.txt %}{% endcapture %}{% assign q588 = p588 | split: '@@V589@@' %}{% assign full0o = q588[0] %}{% assign full0n = q588[1] %}{% assign full1o = q588[2] %}{% assign full1n = q588[3] %}{{ old | replace: full0o, full0n | replace: full1o, full1n | strip }}

