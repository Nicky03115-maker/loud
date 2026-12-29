---
permalink: /sw.js
---
{% capture base %}{% include_relative v566-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p557 %}{% include_relative _v567/sw-001-001.txt %}{% include_relative _v567/sw-001-002.txt %}{% include_relative _v567/sw-001-003.txt %}{% endcapture %}{% assign q557 = p557 | split: '@@V567@@' %}{% assign sw0o = q557[0] %}{% assign sw0n = q557[1] %}{% assign sw1o = q557[2] %}{% assign sw1n = q557[3] %}{% assign sw2o = q557[4] %}{% assign sw2n = q557[5] %}{% assign sw3o = q557[6] %}{% assign sw3n = q557[7] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n | replace: sw2o, sw2n | replace: sw3o, sw3n }}