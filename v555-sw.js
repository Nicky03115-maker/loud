---
permalink: /sw.js
---
{% capture base %}{% include_relative v554-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p555 %}{% include_relative _v555/sw-001.txt %}{% endcapture %}{% assign q555 = p555 | split: '@@V555@@' %}{% assign sw0o = q555[0] %}{% assign sw0n = q555[1] %}{{ old | replace: sw0o, sw0n }}