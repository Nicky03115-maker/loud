---
permalink: /sw.js
---
{% capture base %}{% include_relative v547-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p548 %}{% include_relative _v548/sw-001-001.txt %}{% endcapture %}{% assign q548 = p548 | split: '@@V548@@' %}{% assign sw0o = q548[0] %}{% assign sw0n = q548[1] %}{% assign sw1o = q548[2] %}{% assign sw1n = q548[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}