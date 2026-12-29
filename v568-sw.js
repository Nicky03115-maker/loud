---
permalink: /sw.js
---
{% capture base %}{% include_relative v567-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p557 %}{% include_relative _v568/sw-001-001.txt %}{% endcapture %}{% assign q557 = p557 | split: '@@V568@@' %}{% assign sw0o = q557[0] %}{% assign sw0n = q557[1] %}{% assign sw1o = q557[2] %}{% assign sw1n = q557[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}