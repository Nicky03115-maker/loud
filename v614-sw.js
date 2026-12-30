---
permalink: /sw.js
---
{% capture base %}{% include_relative v613-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p612 %}{% include_relative _v614/sw-001-001.txt %}{% endcapture %}{% assign q612 = p612 | split: '@@V610@@' %}{% assign sw0o = q612[0] %}{% assign sw0n = q612[1] %}{% assign sw1o = q612[2] %}{% assign sw1n = q612[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}