---
permalink: /sw.js
---
{% capture base %}{% include_relative v594-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p595a %}{% include_relative _v595/sw-001-001.txt %}{% endcapture %}{% assign q595a = p595a | split: '@@V595@@' %}{% assign sw0o = q595a[0] %}{% assign sw0n = q595a[1] %}{% assign sw1o = q595a[2] %}{% assign sw1n = q595a[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}