---
permalink: /sw.js
---
{% capture base %}{% include_relative v562-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p563 %}{% include_relative _v563/sw-001-001.txt %}{% endcapture %}{% assign q563 = p563 | split: '@@V563@@' %}{% assign sw0o = q563[0] %}{% assign sw0n = q563[1] %}{{ old | replace: sw0o, sw0n }}