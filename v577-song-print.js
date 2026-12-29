---
permalink: /js/song-print.js
---
{% capture base %}{% include_relative v569-song-print.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-print.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p577 %}{% include_relative _v577/print-001-001.txt %}{% endcapture %}{% assign q577 = p577 | split: '@@V577@@' %}{% assign r0o = q577[0] %}{% assign r0n = q577[1] %} {% assign r1o = q577[2] %}{% assign r1n = q577[3] %}{{ old | replace: r0o, r0n | replace: r1o, r1n }}
