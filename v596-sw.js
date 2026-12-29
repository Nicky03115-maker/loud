---
permalink: /sw.js
---
{% capture base %}{% include_relative v595-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p596a %}{% include_relative _v596/sw-001-001.txt %}{% endcapture %}{% assign q596a = p596a | split: '@@V596@@' %}{% assign sw0o = q596a[0] %}{% assign sw0n = q596a[1] %}{{ old | replace: sw0o, sw0n }}