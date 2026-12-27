---
permalink: /js/views/tools.js
---
{% capture base %}{% include_relative v545-views-tools.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/tools.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p549 %}{% include_relative _v549/viewtools-001-001.txt %}{% include_relative _v549/viewtools-001-002.txt %}{% endcapture %}{% assign q549 = p549 | split: '@@V549@@' %}{% assign viewtools0o = q549[0] %}{% assign viewtools0n = q549[1] %}{% assign viewtools1o = q549[2] %}{% assign viewtools1n = q549[3] %}{% assign viewtools2o = q549[4] %}{% assign viewtools2n = q549[5] %}{{ old | replace: viewtools0o, viewtools0n | replace: viewtools1o, viewtools1n | replace: viewtools2o, viewtools2n }}