---
permalink: /sw.js
---
{% capture base %}{% include_relative v588-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p588 %}{% include_relative _v589/sw-001-001.txt %}{% endcapture %}{% assign q588 = p588 | split: '@@V589@@' %}{% assign sw0o = q588[0] %}{% assign sw0n = q588[1] %}{% assign sw1o = q588[2] %}{% assign sw1n = q588[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}