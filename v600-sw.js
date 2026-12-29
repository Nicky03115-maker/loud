---
permalink: /sw.js
---
{% capture base %}{% include_relative v599-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p600 %}{% include_relative _v600/sw-001-001.txt %}{% endcapture %}{% assign q600 = p600 | split: '@@V600@@' %}{% assign sw0o = q600[0] %}{% assign sw0n = q600[1] %}{{ old | replace: sw0o, sw0n }}