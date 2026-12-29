---
permalink: /sw.js
---
{% capture base %}{% include_relative v592-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p593 %}{% include_relative _v593/sw-001-001.txt %}{% endcapture %}{% assign q593 = p593 | split: '@@V593@@' %}{% assign sw0o = q593[0] %}{% assign sw0n = q593[1] %}{% assign sw1o = q593[2] %}{% assign sw1n = q593[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}