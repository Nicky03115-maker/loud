---
permalink: /js/extras.js
---
{% capture old %}{% include_relative js/extras.js %}{% endcapture %}{% capture p2 %}{% include_relative _v543/extras-001.txt %}{% include_relative _v543/extras-002.txt %}{% include_relative _v543/extras-003.txt %}{% endcapture %}{% assign q = p2 | split: '@@V543@@' %}{% assign e0o = q[0] %}{% assign e0n = q[1] %}{% assign e1o = q[2] %}{% assign e1n = q[3] %}{% assign e2o = q[4] %}{% assign e2n = q[5] %}{% assign e3o = q[6] %}{% assign e3n = q[7] %}{{ old | replace: e0o, e0n | replace: e1o, e1n | replace: e2o, e2n | replace: e3o, e3n }}
