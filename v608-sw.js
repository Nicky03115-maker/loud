---
permalink: /sw.js
---
{% capture base %}{% include_relative v607-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p608 %}{% include_relative _v608/sw-001-001.txt %}{% endcapture %}{% assign q608 = p608 | split: '@@V587@@' %}{% assign sw0o = q608[0] %}{% assign sw0n = q608[1] %}{% assign sw1o = q608[2] %}{% assign sw1n = q608[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}