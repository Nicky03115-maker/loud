---
permalink: /sw.js
---
{% capture base %}{% include_relative v564-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p565 %}{% include_relative _v565/sw-001.txt %}{% endcapture %}{% assign q565 = p565 | split: '@@V565@@' %}{% assign sw0o = q565[0] %}{% assign sw0n = q565[1] %}{{ old | replace: sw0o, sw0n }}