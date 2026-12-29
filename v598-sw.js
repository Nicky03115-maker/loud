---
permalink: /sw.js
---
{% capture base %}{% include_relative v597-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p598 %}{% include_relative _v598/sw-001-001.txt %}{% endcapture %}{% assign q598 = p598 | split: '@@V598@@' %}{% assign sw0o = q598[0] %}{% assign sw0n = q598[1] %}{{ old | replace: sw0o, sw0n }}