---
permalink: /sw.js
---
{% capture base %}{% include_relative v573-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p574 %}{% include_relative _v574/sw-001-001.txt %}{% endcapture %}{% assign q574 = p574 | split: '@@V574@@' %}{% assign sw0o = q574[0] %}{% assign sw0n = q574[1] %}{% assign sw1o = q574[2] %}{% assign sw1n = q574[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}
