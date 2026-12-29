---
permalink: /sw.js
---
{% capture base %}{% include_relative v576-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p577 %}{% include_relative _v577/sw-001-001.txt %}{% endcapture %}{% assign q577 = p577 | split: '@@V577@@' %}{% assign r0o = q577[0] %}{% assign r0n = q577[1] %}{{ old | replace: r0o, r0n }}
