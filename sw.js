---
permalink: /sw.js
---
{% capture base %}{% include_relative v580-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p581 %}{% include_relative _v581/sw-001-001a.txt %}{% include_relative _v581/sw-001-001b.txt %}{% include_relative _v581/sw-001-001c.txt %}{% include_relative _v581/sw-001-001d.txt %}{% endcapture %}{% assign q581 = p581 | split: '@@V581@@' %}{% assign sw0o = q581[0] %}{% assign sw0n = q581[1] %}{% assign sw1o = q581[2] %}{% assign sw1n = q581[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}