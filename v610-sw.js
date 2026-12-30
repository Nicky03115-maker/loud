---
permalink: /sw.js
---
{% capture base %}{% include_relative v609-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p610 %}{% include_relative _v610/sw-001-001.txt %}{% endcapture %}{% assign q610 = p610 | split: '@@V609@@' %}{% assign sw0o = q610[0] %}{% assign sw0n = q610[1] %}{% assign sw1o = q610[2] %}{% assign sw1n = q610[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}