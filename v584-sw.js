---
permalink: /sw.js
---
{% capture base %}{% include_relative v583-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p584 %}{% include_relative _v584/sw-001-001.txt %}{% endcapture %}{% assign q584 = p584 | split: '@@V584@@' %}{% assign sw0o = q584[0] %}{% assign sw0n = q584[1] %}{{ old | replace: sw0o, sw0n }}