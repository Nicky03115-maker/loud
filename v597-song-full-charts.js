---
permalink: /js/song-full-charts.js
---
{% capture base %}{% include_relative v595-song-full-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-full-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p597 %}{% include_relative _v597/full-001-001.txt %}{% endcapture %}{% assign q597 = p597 | split: '@@V597@@' %}{% assign full0o = q597[0] %}{% assign full0n = q597[1] %}{% assign full1o = q597[2] %}{% assign full1n = q597[3] %}{{ old | replace: full0o, full0n | replace: full1o, full1n }}