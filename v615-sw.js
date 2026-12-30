---
permalink: /sw.js
---
{% capture base %}{% include_relative v614-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p615 %}{% include_relative _v615/sw-001-001.txt %}{% endcapture %}{% assign q615 = p615 | split: '@@V615@@' %}{% assign sw0o = q615[0] %}{% assign sw0n = q615[1] %}{{ old | replace: sw0o, sw0n }}