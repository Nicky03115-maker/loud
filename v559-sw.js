---
permalink: /sw.js
---
{% capture base %}{% include_relative v558-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p559 %}{% include_relative _v559/sw-001-001.txt %}{% include_relative _v559/sw-001-002.txt %}{% include_relative _v559/sw-001-003.txt %}{% endcapture %}{% assign q559 = p559 | split: '@@V559@@' %}{% assign sw0o = q559[0] %}{% assign sw0n = q559[1] %}{{ old | replace: sw0o, sw0n }}