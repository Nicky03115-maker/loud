---
permalink: /sw.js
---
{% capture base %}{% include_relative v578-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p579 %}{% include_relative _v579/sw-001-001.txt %}{% endcapture %}{% assign q579 = p579 | split: '@@V579@@' %}{% assign sw0o = q579[0] %}{% assign sw0n = q579[1] %}{% assign sw1o = q579[2] %}{% assign sw1n = q579[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}