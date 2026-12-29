---
permalink: /sw.js
---
{% capture base %}{% include_relative v596-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p597 %}{% include_relative _v597/sw-001-001.txt %}{% endcapture %}{% assign q597 = p597 | split: '@@V597@@' %}{% assign sw0o = q597[0] %}{% assign sw0n = q597[1] %}{% assign sw1o = q597[2] %}{% assign sw1n = q597[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}