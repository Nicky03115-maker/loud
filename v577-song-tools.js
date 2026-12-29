---
permalink: /js/song-tools.js
---
{% capture base %}{% include_relative js/song-tools.js %}{% endcapture %}{% capture p577 %}{% include_relative _v577/song-tools-001-001.txt %}{% endcapture %}{% assign q577 = p577 | split: '@@V577@@' %}{% assign r0o = q577[0] %}{% assign r0n = q577[1] %}{% assign r1o = q577[2] %}{% assign r1n = q577[3] %}{{ base | replace: r0o, r0n | replace: r1o, r1n }}