---
permalink: /sw.js
---
{% capture base %}{% include_relative v645-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v646/sw-001-001.txt %}{% include_relative _v646/sw-001-002.txt %}{% include_relative _v646/sw-001-003.txt %}{% include_relative _v646/sw-001-004.txt %}{% include_relative _v646/sw-001-005.txt %}{% include_relative _v646/sw-001-006.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V646@@' %}{% assign sw0o = q630[0] %}{% assign sw0n = q630[1] %}{{ old | replace: sw0o, sw0n }}