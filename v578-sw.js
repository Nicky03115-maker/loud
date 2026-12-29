---
permalink: /sw.js
---
{% capture base %}{% include_relative v577-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p578 %}{% include_relative _v578/sw-001-001.txt %}{% endcapture %}{% assign q578 = p578 | split: '@@V578@@' %}{% assign sw0o = q578[0] %}{% assign sw0n = q578[1] %}{% assign sw1o = q578[2] %}{% assign sw1n = q578[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}