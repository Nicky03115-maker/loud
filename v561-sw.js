---
permalink: /sw.js
---
{% capture base %}{% include_relative v560-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p561 %}{% include_relative _v561/sw-001-001.txt %}{% endcapture %}{% assign q561 = p561 | split: '@@V561@@' %}{% assign sw0o = q561[0] %}{% assign sw0n = q561[1] %}{{ old | replace: sw0o, sw0n }}