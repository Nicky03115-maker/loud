---
permalink: /sw.js
---
{% capture base %}{% include_relative v581-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p582 %}{% include_relative _v582/sw-001-001.txt %}{% endcapture %}{% assign q582 = p582 | split: '@@V582@@' %}{% assign sw0o = q582[0] %}{% assign sw0n = q582[1] %}{% assign sw1o = q582[2] %}{% assign sw1n = q582[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}