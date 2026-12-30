---
permalink: /sw.js
---
{% capture base %}{% include_relative v616-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p617 %}{% include_relative _v617/sw-001-001.txt %}{% include_relative _v617/sw-001-002.txt %}{% endcapture %}{% assign q617 = p617 | split: '@@V617@@' %}{% assign sw0o = q617[0] %}{% assign sw0n = q617[1] %}{{ old | replace: sw0o, sw0n }}