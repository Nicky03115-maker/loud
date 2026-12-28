---
permalink: /sw.js
---
{% capture base %}{% include_relative v568-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p569 %}{% include_relative _v569/sw-001-001.txt %}{% endcapture %}{% assign q569 = p569 | split: '@@V569@@' %}{% assign sw0o = q569[0] %}{% assign sw0n = q569[1] %}{{ old | replace: sw0o, sw0n }}