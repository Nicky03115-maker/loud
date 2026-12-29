---
permalink: /sw.js
---
{% capture base %}{% include_relative v591-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p592 %}{% include_relative _v592/sw-001-001.txt %}{% endcapture %}{% assign q592 = p592 | split: '@@V592@@' %}{% assign sw0o = q592[0] %}{% assign sw0n = q592[1] %}{{ old | replace: sw0o, sw0n }}