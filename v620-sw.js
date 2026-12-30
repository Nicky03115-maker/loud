---
permalink: /sw.js
---
{% capture base %}{% include_relative v619-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p619 %}{% include_relative _v620/sw-001-001.txt %}{% include_relative _v620/sw-001-002.txt %}{% include_relative _v620/sw-001-003.txt %}{% endcapture %}{% assign q619 = p619 | split: '@@V619@@' %}{% assign sw0o = q619[0] %}{% assign sw0n = q619[1] %}{% assign sw1o = q619[2] %}{% assign sw1n = q619[3] %}{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}