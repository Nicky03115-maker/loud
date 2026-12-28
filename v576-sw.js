---
permalink: /sw.js
---
{% capture base %}{% include_relative v575-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p576 %}{% include_relative _v576/sw-001-001.txt %}{% endcapture %}{% assign q576 = p576 | split: '@@V576@@' %}{% assign sw0o = q576[0] %}{% assign sw0n = q576[1] %}{% assign sw1o = q576[2] %}{% assign sw1n = q576[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}