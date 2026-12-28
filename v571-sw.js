---
permalink: /sw.js
---
{% capture base %}{% include_relative v570-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p557 %}{% include_relative _v571/sw-001-001.txt %}{% endcapture %}{% assign q557 = p557 | split: '@@V571@@' %}{% assign sw0o = q557[0] %}{% assign sw0n = q557[1] %}{{ old | replace: sw0o, sw0n }}