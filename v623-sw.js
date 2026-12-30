---
permalink: /sw.js
---
{% capture base %}{% include_relative v622-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p619 %}{% include_relative _v623/sw-001-001.txt %}{% include_relative _v623/sw-001-002.txt %}{% endcapture %}{% assign q619 = p619 | split: '@@V619@@' %}{% assign sw0o = q619[0] %}{% assign sw0n = q619[1] %}{{ old | replace: sw0o, sw0n }}