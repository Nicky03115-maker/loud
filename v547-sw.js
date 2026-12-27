---
permalink: /sw.js
---
{% capture base %}{% include_relative v547_remote_v546-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p547 %}{% include_relative _v547/sw-001-001.txt %}{% include_relative _v547/sw-001-002.txt %}{% endcapture %}{% assign q547 = p547 | split: '@@V547@@' %}{% assign sw0o = q547[0] %}{% assign sw0n = q547[1] %}{% assign sw1o = q547[2] %}{% assign sw1n = q547[3] %}{% assign sw2o = q547[4] %}{% assign sw2n = q547[5] %}{% assign sw3o = q547[6] %}{% assign sw3n = q547[7] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n | replace: sw2o, sw2n | replace: sw3o, sw3n }}