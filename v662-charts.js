---
permalink: /js/song-expansion270-charts.js
---
{% capture base %}{% include_relative v660-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-expansion270-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v662/charts-001-001.txt %}{% include_relative _v662/charts-001-002.txt %}{% include_relative _v662/charts-001-003.txt %}{% include_relative _v662/charts-001-004.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V658@@' %}{% assign charts0o = q630[0] %}{% assign charts0n = q630[1] %}{% assign charts1o = q630[2] %}{% assign charts1n = q630[3] %}{{ old | replace: charts0o, charts0n | replace: charts1o, charts1n }}