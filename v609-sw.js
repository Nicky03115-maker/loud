---
permalink: /sw.js
---
{% capture base %}{% include_relative v608-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p609 %}{% include_relative _v609/sw-001-001.txt %}{% endcapture %}{% assign q609 = p609 | split: '@@V608@@' %}{% assign sw0o = q609[0] %}{% assign sw0n = q609[1] %}{{ old | replace: sw0o, sw0n }}