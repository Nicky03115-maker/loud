---
permalink: /js/song-full-charts.js
---
{% capture base %}{% include_relative v614-song-full-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-full-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p612 %}{% include_relative _v616/full-001-001.txt %}{% endcapture %}{% assign q612 = p612 | split: '@@V616@@' %}{% assign full0o = q612[0] %}{% assign full0n = q612[1] %}{% assign full1o = q612[2] %}{% assign full1n = q612[3] %}{{ old | replace: full0o, full0n | replace: full1o, full1n }}