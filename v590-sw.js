---
permalink: /sw.js
---
{% capture base %}{% include_relative v589-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p583 %}{% include_relative _v590/sw-001-001.txt %}{% endcapture %}{% assign q583 = p583 | split: '@@V590@@' %}{% assign sw0o = q583[0] %}{% assign sw0n = q583[1] %}{{ old | replace: sw0o, sw0n }}