---
permalink: /sw.js
---
{% capture base %}{% include_relative v579-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p580 %}{% include_relative _v580/sw-001-001.txt %}{% endcapture %}{% assign q580 = p580 | split: '@@V580@@' %}{% assign sw0o = q580[0] %}{% assign sw0n = q580[1] %}{{ old | replace: sw0o, sw0n }}