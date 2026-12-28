---
permalink: /sw.js
---
{% capture base %}{% include_relative v572-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p573 %}{% include_relative _v573/sw-001-001.txt %}{% endcapture %}{% assign q573 = p573 | split: '@@V573@@' %}{% assign sw0o = q573[0] %}{% assign sw0n = q573[1] %}{{ old | replace: sw0o, sw0n }}