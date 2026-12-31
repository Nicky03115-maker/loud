---
permalink: /js/song-expansion270-charts.js
---
{% capture base %}{% include_relative v634-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-expansion270-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v636/charts275-001-001.txt %}{% include_relative _v636/charts275-001-002.txt %}{% include_relative _v636/charts275-001-003.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V634@@' %}{% assign charts2750o = q630[0] %}{% assign charts2750n = q630[1] %}{% assign charts2751o = q630[2] %}{% assign charts2751n = q630[3] %}{{ old | replace: charts2750o, charts2750n | replace: charts2751o, charts2751n }}