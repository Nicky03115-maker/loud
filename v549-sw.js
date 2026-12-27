---
permalink: /sw.js
---
{% capture base %}{% include_relative v548-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p549 %}{% include_relative _v549/sw-001-001.txt %}{% endcapture %}{% assign q549 = p549 | split: '@@V549@@' %}{% assign sw0o = q549[0] %}{% assign sw0n = q549[1] %}{% assign sw1o = q549[2] %}{% assign sw1n = q549[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}