---
permalink: /sw.js
---
{% capture base %}{% include_relative v584-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p583 %}{% include_relative _v585/sw-001-001.txt %}{% include_relative _v585/sw-001-002.txt %}{% endcapture %}{% assign q583 = p583 | split: '@@V585@@' %}{% assign sw0o = q583[0] %}{% assign sw0n = q583[1] %}{% assign sw1o = q583[2] %}{% assign sw1n = q583[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}
