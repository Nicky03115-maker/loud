---
permalink: /sw.js
---
{% capture base %}{% include_relative v555-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p556 %}{% include_relative _v556/sw-001-001.txt %}{% endcapture %}{% assign q556 = p556 | split: '@@V556@@' %}{% assign sw0o = q556[0] %}{% assign sw0n = q556[1] %}{{ old | replace: sw0o, sw0n }}