---
permalink: /sw.js
---
{% capture base %}{% include_relative v610-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p611 %}{% include_relative _v611/sw-001-001.txt %}{% endcapture %}{% assign q611 = p611 | split: '@@V610@@' %}{% assign sw0o = q611[0] %}{% assign sw0n = q611[1] %}{{ old | replace: sw0o, sw0n }}