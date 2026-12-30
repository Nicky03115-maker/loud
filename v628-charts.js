---
permalink: /js/song-expansion270-charts.js
---
{% capture base %}{% include_relative v626-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-expansion270-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p619 %}{% include_relative _v628/charts271-001-001.txt %}{% include_relative _v628/charts271-001-002.txt %}{% endcapture %}{% assign q619 = p619 | split: '@@V619@@' %}{% assign charts2710o = q619[0] %}{% assign charts2710n = q619[1] %}{% assign charts2711o = q619[2] %}{% assign charts2711n = q619[3] %}{{ old | replace: charts2710o, charts2710n | replace: charts2711o, charts2711n }}