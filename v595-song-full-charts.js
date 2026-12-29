---
permalink: /js/song-full-charts.js
---
{% capture base %}{% include_relative v593-song-full-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-full-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p595a %}{% include_relative _v595/full-001-001.txt %}{% endcapture %}{% assign q595a = p595a | split: '@@V595@@' %}{% assign full0o = q595a[0] %}{% assign full0n = q595a[1] %}{% assign full1o = q595a[2] %}{% assign full1n = q595a[3] %}{{ old | replace: full0o, full0n | replace: full1o, full1n }}