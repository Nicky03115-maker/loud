---
permalink: /sw.js
---
{% capture base %}{% include_relative v574-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p575 %}{% include_relative _v575/sw-001-001.txt %}{% endcapture %}{% assign q575 = p575 | split: '@@V575@@' %}{% assign sw0o = q575[0] %}{% assign sw0n = q575[1] %}{{ old | replace: sw0o, sw0n }}