---
permalink: /sw.js
---
{% capture base %}{% include_relative v660-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p661 %}{% include_relative _v661/sw-001-001.txt %}{% include_relative _v661/sw-001-002.txt %}{% include_relative _v661/sw-001-003.txt %}{% include_relative _v661/sw-001-004.txt %}{% endcapture %}{% assign q661 = p661 | split: '@@V658@@' %}{% assign sw0o = q661[0] %}{% assign sw0n = q661[1] %}{{ old | replace: sw0o, sw0n }}