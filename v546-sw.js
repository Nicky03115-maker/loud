---
permalink: /sw.js
---
{% capture base %}{% include_relative v545-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p546 %}{% include_relative _v546/sw-001-001.txt %}{% endcapture %}{% assign q546 = p546 | split: '@@V546@@' %}{% assign sw0o = q546[0] %}{% assign sw0n = q546[1] %}{% assign sw1o = q546[2] %}{% assign sw1n = q546[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}
