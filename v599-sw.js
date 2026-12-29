---
permalink: /sw.js
---
{% capture base %}{% include_relative v598-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p599 %}{% include_relative _v599/sw-001-001.txt %}{% endcapture %}{% assign q599 = p599 | split: '@@V599@@' %}{% assign sw0o = q599[0] %}{% assign sw0n = q599[1] %}{% assign sw1o = q599[2] %}{% assign sw1n = q599[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}