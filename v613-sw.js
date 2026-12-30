---
permalink: /sw.js
---
{% capture base %}{% include_relative v612-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p613 %}{% include_relative _v613/sw-001-001.txt %}{% endcapture %}{% assign q613 = p613 | split: '@@V613@@' %}{% assign sw0o = q613[0] %}{% assign sw0n = q613[1] %}{{ old | replace: sw0o, sw0n }}