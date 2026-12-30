---
permalink: /sw.js
---
{% capture base %}{% include_relative v620-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p621 %}{% include_relative _v621/sw-001-001.txt %}{% include_relative _v621/sw-001-002.txt %}{% include_relative _v621/sw-001-003.txt %}{% endcapture %}{% assign q621 = p621 | split: '@@V620@@' %}{% assign sw0o = q621[0] %}{% assign sw0n = q621[1] %}{{ old | replace: sw0o, sw0n }}