---
permalink: /sw.js
---
{% capture base %}{% include_relative v550-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p550 %}{% include_relative _v551/sw-001-001.txt %}{% include_relative _v551/sw-001-002.txt %}{% endcapture %}{% assign q550 = p550 | split: '@@V551@@' %}{% assign sw0o = q550[0] %}{% assign sw0n = q550[1] %}{% assign sw1o = q550[2] %}{% assign sw1n = q550[3] %}{% assign sw2o = q550[4] %}{% assign sw2n = q550[5] %}{% assign sw3o = q550[6] %}{% assign sw3n = q550[7] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n | replace: sw2o, sw2n | replace: sw3o, sw3n }}