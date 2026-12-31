---
permalink: /js/song-expansion270-charts.js
---
{% capture base %}{% include_relative v642-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-expansion270-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v644/charts279-001-001.txt %}{% include_relative _v644/charts279-001-002.txt %}{% include_relative _v644/charts279-001-003.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V643@@' %}{% assign charts2790o = q630[0] %}{% assign charts2790n = q630[1] %}{% assign charts2791o = q630[2] %}{% assign charts2791n = q630[3] %}{{ old | replace: charts2790o, charts2790n | replace: charts2791o, charts2791n }}