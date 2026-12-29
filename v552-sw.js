---
permalink: /sw.js
---
{% capture base %}{% include_relative v551-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p550 %}{% include_relative _v552/sw-001-001.txt %}{% endcapture %}{% assign q550 = p550 | split: '@@V552@@' %}{% assign sw0o = q550[0] %}{% assign sw0n = q550[1] %}{% assign sw1o = q550[2] %}{% assign sw1n = q550[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}