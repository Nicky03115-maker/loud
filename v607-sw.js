---
permalink: /sw.js
---
{% capture base %}{% include_relative v606-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p607 %}{% include_relative _v607/sw-001-001.txt %}{% include_relative _v607/sw-001-002.txt %}{% include_relative _v607/sw-001-003.txt %}{% include_relative _v607/sw-001-004.txt %}{% endcapture %}{% assign q607 = p607 | split: '@@V607@@' %}{% assign sw0o = q607[0] %}{% assign sw0n = q607[1] %}{% assign sw1o = q607[2] %}{% assign sw1n = q607[3] %}{% assign sw2o = q607[4] %}{% assign sw2n = q607[5] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n | replace: sw2o, sw2n }}